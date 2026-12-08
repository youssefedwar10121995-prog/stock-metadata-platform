#!/usr/bin/env python3
"""v22: no photo is left pending forever.
1. A photo whose answers keep coming back unusable is marked failed with a readable reason after
   three attempts, instead of being retried without end.
2. At the end of a run, any photo still pending is sent once more; if it still cannot finish it is
   marked failed with that reason. A photo whose file is gone (page reloaded) keeps its
   "choose it again" message.
Usage: python3 bench/build22.py <in.html> <out.html>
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

# 1. readable reasons + the attempt cap
rep('function keepWaiting(q,msg){',
'''/* v22: turn the internal error code into something a person can read in the row */
function whyText(m){m=String(m||"");if(m.indexOf("incomplete")>=0)return t("why_incomplete");if(m.indexOf("empty")>=0)return t("why_empty");if(m.indexOf("parse")>=0)return t("why_parse");return m.slice(0,60)}
var MAX_ITEM_TRIES=3;   /* after this many unusable answers the photo is marked failed with its reason */
function keepWaiting(q,msg){''',
    'whyText')

rep('''    if((m==="empty"||m==="incomplete"||m==="parse")&&!q.auto2){q.auto2=true;ctl.queue.push(q);return}
    if(m==="empty"||m==="incomplete"||m==="parse"){return keepWaiting(q,m).then(function(){progress()})}''',
'''    if((m==="empty"||m==="incomplete"||m==="parse")&&!q.auto2){q.auto2=true;ctl.queue.push(q);return}
    if(m==="empty"||m==="incomplete"||m==="parse"){
      q.att=(q.att||0)+1;
      if(q.att>=MAX_ITEM_TRIES)return failItem(q,whyText(m)).then(function(){ctl.failed++;ctl.done++;noteDone();progress()});
      return keepWaiting(q,m).then(function(){progress()})
    }''',
    'singleRun retry cap')

# 2. end-of-run sweep
rep('''      if(lost.length&&(ctl.recon=(ctl.recon||0)+1)<=3){ctl.queue=ctl.queue.concat(lost);setReason("paused");ctl.autoT=setTimeout(function(){startRun()},400)}
      else{ctl.recon=0;liveQ.clear();setReason("finished");
        var fxN=0,t0=ctl.runT0||0;''',
'''      if(lost.length&&(ctl.recon=(ctl.recon||0)+1)<=3){ctl.queue=ctl.queue.concat(lost);setReason("paused");ctl.autoT=setTimeout(function(){startRun()},400)}
      else{
        /* v22: a run must not end with photos still marked pending. Anything left over that we
           still hold the file for is sent once more; if it cannot finish it becomes failed with
           its reason. A photo whose file is gone (page reloaded) keeps the "choose it again" note. */
        var retry=[],flip=[];
        items.forEach(function(it){
          if(it.status!=="pending")return;
          var f=fileMap.get(it.name+"|"+it.size);
          if(f&&!it.fixTries){it.fixTries=1;retry.push({file:f,key:it.name+"|"+it.size});return}
          if(f){it.status="failed";it.error=it.error&&it.error.indexOf(":")>0?it.error:whyText(it.error||"incomplete");it.flags=(it.flags||[]).concat("stuck");flip.push(it);return}
        });
        if(flip.length)putMany(flip);
        if(retry.length){ctl.queue=retry;ctl.recon=0;setReason("paused");renderAll();ctl.autoT=setTimeout(function(){startRun()},300);return}
        ctl.recon=0;liveQ.clear();setReason("finished");
        if(flip.length)banner(t("run_stuck",{n:flip.length}),"stuck",true);
        var fxN=0,t0=ctl.runT0||0;''',
    'finish block')

# 3. the words
rep('"q_busy":"Google says the model {m} is overloaded (HTTP {s}); the app is switching model and sending {n} photos per request"',
    '"q_busy":"Google says the model {m} is overloaded (HTTP {s}); the app is switching model and sending {n} photos per request","why_incomplete":"Google kept returning an incomplete answer for this photo","why_empty":"Google kept returning an empty answer for this photo","why_parse":"Google\'s answer for this photo could not be read","run_stuck":"{n} photos did not finish and are marked failed with the reason"',
    'en locale')
rep('"q_busy":"جوجل بيقول إن الموديل {m} واقع تحت الضغط (HTTP {s})، والتطبيق بيغيّر الموديل وبيبعت {n} صور في الطلب"',
    '"q_busy":"جوجل بيقول إن الموديل {m} واقع تحت الضغط (HTTP {s})، والتطبيق بيغيّر الموديل وبيبعت {n} صور في الطلب","why_incomplete":"جوجل رجّع رد ناقص للصورة دي كل مرة","why_empty":"جوجل رجّع رد فاضي للصورة دي كل مرة","why_parse":"رد جوجل للصورة دي مش مقروء","run_stuck":"{n} صور ماخلصوش واتعلم عليهم فاشلين مع السبب"',
    'ar locale')

start, end = blocks[1].span(2)
html2 = html[:start] + app + html[end:]

scripts = [m.group(2) for m in SCRIPT_RE.finditer(html2)]
assert len(scripts) == 2
hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode() + "'" for s in scripts]
csp_re = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
m = csp_re.search(html2)
assert m, 'csp meta not found'
html2 = html2[:m.start(2)] + ' '.join(hashes) + html2[m.end(2):]
open(out, 'w', encoding='utf-8').write(html2)
print('built', out, len(html2), 'bytes')
