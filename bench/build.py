#!/usr/bin/env python3
"""Build the v19 speed copy from the live v18.2 index.html.

Patches only the app script, then recomputes the CSP hashes of both inline scripts.
Usage: python3 bench/build.py <live.html> <out.html>
"""
import re, sys, hashlib, base64

src, out = sys.argv[1], sys.argv[2]
html = open(src, encoding='utf-8').read()

SCRIPT_RE = re.compile(r'(<script(?![^>]*src=)[^>]*>)([\s\S]*?)(</script>)')
blocks = list(SCRIPT_RE.finditer(html))
assert len(blocks) == 2, len(blocks)
app = blocks[1].group(2)

def rep(old, new, why):
    global app
    n = app.count(old)
    assert n == 1, 'expected exactly 1 match for %s, got %d' % (why, n)
    app = app.replace(old, new)

# 1. constants
rep('var BATCH_ON=true,BATCH_MAX=10,BATCH_KW=50;   // tuning (tests may shrink the times)',
'''var BATCH_ON=true,BATCH_MAX=10,BATCH_KW=50;   // tuning (tests may shrink the times)
/* v19: an overloaded model (503 / "high demand") is retried with the SAME request and the SAME
   number of photos, waiting a little longer each time. The photo count only comes down when every
   attempt on every light model failed, and it climbs back up as soon as requests succeed again. */
var BUSY_TRIES=4,BUSY_BASE_MS=1200,BUSY_MAX_MS=12000,BUSY_JITTER=0.5,BUSY_MODEL_TRIES=2,BUSY_COOL_MS=6000;''',
'busy constants')

# 2. coolModel takes an optional base duration
rep('function coolModel(m){var f=(modelFails[m]||0)+1;modelFails[m]=f;var ms=Math.min(MODEL_COOL_MAX,MODEL_COOL_MS*Math.pow(2,f-1));modelCool[m]=Date.now()+ms;badModels[m]=1;return ms}',
'function coolModel(m,baseMs){var f=(modelFails[m]||0)+1;modelFails[m]=f;var ms=Math.min(MODEL_COOL_MAX,(baseMs||MODEL_COOL_MS)*Math.pow(2,f-1));modelCool[m]=Date.now()+ms;badModels[m]=1;return ms}',
'coolModel signature')

# 3. helper: the other light model, when it is not cooling
rep('function nextCoolEnd(list){var now=Date.now(),best=0;(list||LIGHT_MODELS).forEach(function(m){var t=modelCool[m]||0;if(t>now&&(!best||t<best))best=t});return best}',
'''function nextCoolEnd(list){var now=Date.now(),best=0;(list||LIGHT_MODELS).forEach(function(m){var t=modelCool[m]||0;if(t>now&&(!best||t<best))best=t});return best}
/* the other light model, when it is not cooling: lets a refused request try again at once */
function lightAlt(cur){var l=(prefs.models&&prefs.models.length?prefs.models:LIGHT_MODELS).filter(function(m){return LIGHT_MODELS.indexOf(m)>=0&&m!==cur&&!modelCooling(m)});return l[0]||""}''',
'lightAlt helper')

# 4. the overload branch
old_503 = '''        if(x.s===503||x.s===502||x.s===500||x.s===529||/high demand|overloaded|UNAVAILABLE|try again later/i.test(m)){
          /* transient overload: bench THIS model for a while (it comes back by itself), never for the session */
          ctl.nbusy=(ctl.nbusy||0)+1;ctl.n5xx=(ctl.n5xx||0)+1;
          var coolMs=coolModel(usedModel);
          ctl.overload={model:usedModel,status:x.s,until:Date.now()+coolMs,at:Date.now()};
          if((ctl.batchSize||BATCH_MAX)>2){ctl.batchSize=Math.max(2,Math.floor((ctl.batchSize||BATCH_MAX)/2));ctl.batchOK=0}
          why="model overloaded (HTTP "+x.s+"), benched "+Math.round(coolMs/1000)+"s";
          renderStatus();renderKeys();
          return loadModels().then(function(){tries=0;return attempt()},function(e){
            var end=(e&&e.cool)||nextCoolEnd()||Date.now()+4000;
            var wait=Math.max(1500,Math.min(60000,end-Date.now()+300));
            why="every free model is overloaded, waiting "+Math.round(wait/1000)+"s";
            return sleep(wait).then(function(){tries=0;return loadModels().then(null,function(){}).then(function(){return attempt()})});
          });
        }'''
new_503 = '''        if(x.s===503||x.s===502||x.s===500||x.s===529||/high demand|overloaded|UNAVAILABLE|try again later/i.test(m)){
          /* A 503 is transient. Retry the SAME request with the SAME photos, waiting a little longer
             each time, instead of parking the worker or sending fewer photos. */
          ctl.nbusy=(ctl.nbusy||0)+1;ctl.n5xx=(ctl.n5xx||0)+1;
          ctl.overload={model:usedModel,status:x.s,at:Date.now(),n:imgs.length};
          busyTries++;
          if(busyTries<=BUSY_TRIES){
            var bwt=Math.round(Math.min(BUSY_MAX_MS,BUSY_BASE_MS*Math.pow(2,busyTries-1))*(1+Math.random()*BUSY_JITTER));
            why="overloaded (HTTP "+x.s+"), retry "+busyTries+"/"+BUSY_TRIES+" with the same "+imgs.length+" photos in "+(bwt/1000).toFixed(1)+"s";
            renderStatus();renderKeys();
            return sleep(bwt).then(attempt);
          }
          /* every retry on this model failed: bench it for a few seconds only and try the other light
             model with the same photos - the photo count does not change yet */
          coolModel(usedModel,BUSY_COOL_MS);
          var altModel=lightAlt(usedModel);
          if(altModel&&busyTries<=BUSY_TRIES+BUSY_MODEL_TRIES){
            why="overloaded on "+usedModel+", trying "+altModel+" with the same "+imgs.length+" photos";
            prefs.model=altModel;renderModels();renderStatus();renderKeys();
            return sleep(BUSY_BASE_MS*2).then(attempt);
          }
          /* real overload on every model: only now send fewer photos per request */
          if((ctl.batchSize||BATCH_MAX)>2){ctl.batchSize=Math.max(2,Math.floor((ctl.batchSize||BATCH_MAX)/2));ctl.batchOK=0}
          busyTries=0;
          why="overloaded on every model, sending "+(ctl.batchSize||BATCH_MAX)+" photos per request";
          renderStatus();renderKeys();
          return sleep(1500+Math.round(Math.random()*2500)).then(attempt);
        }'''
rep(old_503, new_503, '503 branch')

# 5. a success resets the retry counter and raises the batch size faster
rep('warmModel(usedModel);ctl.overload=null;ctl.batchOK=(ctl.batchOK||0)+1;if(ctl.batchOK>=3&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX){ctl.batchSize=Math.min(BATCH_MAX,(ctl.batchSize||BATCH_MAX)+1);ctl.batchOK=0;renderStatus()}',
'warmModel(usedModel);ctl.overload=null;busyTries=0;ctl.batchOK=(ctl.batchOK||0)+1;if(ctl.batchOK>=2&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX){ctl.batchSize=Math.min(BATCH_MAX,(ctl.batchSize||BATCH_MAX)+2);ctl.batchOK=0;renderStatus()}',
'success batch grow')

# 6. retry counter declaration
rep('var tries=0,resumes=0,srvTries=0,why=reason||"first request";',
'var tries=0,resumes=0,srvTries=0,busyTries=0,why=reason||"first request";',
'busyTries declaration')

# 7. parallel batch workers
rep('''    /* two batch workers at most: each request already carries ten photos */
    var nB=Math.min(2,Math.max(1,workerTarget()));''',
'''    /* two or three batch workers, each request already carries up to ten photos */
    var nB=batchWorkerCount();''',
'startRun worker count')

rep('var want=BATCH_ON?Math.min(2,Math.max(1,workerTarget())):Math.min(workerTarget(),ctl.queue.length+ctl.active);',
'var want=BATCH_ON?batchWorkerCount():Math.min(workerTarget(),ctl.queue.length+ctl.active);',
'self-heal worker count')

rep('function workerTarget(){var live=keys.filter(keyAlive).length;return Math.max(1,Math.min(MAX_WORKERS,Math.max(prefs.parallel|0||3,live*KEY_INFLIGHT)))}',
'''function workerTarget(){var live=keys.filter(keyAlive).length;return Math.max(1,Math.min(MAX_WORKERS,Math.max(prefs.parallel|0||3,live*KEY_INFLIGHT)))}
/* how many batch requests run in parallel: 2 normally, 3 when there are enough keys and Google is
   not pushing back. A rate limit drops it back to 2 for a minute, so the app never fights Google. */
function batchWorkerCount(){var live=keys.filter(keyAlive).length,n=live>=3?3:2;if(ctl.rateHit&&Date.now()-ctl.rateHit<60000)n=2;return Math.min(n,Math.max(1,workerTarget()))}''',
'batchWorkerCount')

# 8. a 429 marks the rate-limit window that drops concurrency back to 2
rep('ctl.n429++;ctl.last429=Date.now();', 'ctl.n429++;ctl.last429=Date.now();ctl.rateHit=Date.now();', '429 rateHit')

# 9. only show the "sending fewer photos" line when the count really came down
rep('if(ctl.running&&ctl.overload&&Date.now()-ctl.overload.at<180000)',
'if(ctl.running&&ctl.overload&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX&&Date.now()-ctl.overload.at<60000)',
'q_busy gating')

# write back: rebuild the html with the patched app script
start, end = blocks[1].span(2)
html2 = html[:start] + app + html[end:]

# recompute the two inline-script hashes in the CSP meta
scripts = [m.group(2) for m in SCRIPT_RE.finditer(html2)]
assert len(scripts) == 2
hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode() + "'" for s in scripts]
csp_re = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
m = csp_re.search(html2)
assert m, 'csp meta not found'
old_list = m.group(2)
new_list = ' '.join(hashes)
html2 = html2[:m.start(2)] + new_list + html2[m.end(2):]
open(out, 'w', encoding='utf-8').write(html2)
print('built', out, len(html2), 'bytes; script hashes', old_list, '->', new_list)
