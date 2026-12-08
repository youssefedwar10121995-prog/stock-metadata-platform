#!/usr/bin/env python3
"""v20: filename-first matching (with a duplicate-name guard) + one batch request per live key.
Usage: python3 bench/build20.py <in.html> <out.html>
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

# ---- 1. filename-first index with a duplicate-name guard ----
rep('var db=null,dbFail=false,items=new Map(),nameIdx=new Map(),fileMap=new Map();',
    'var db=null,dbFail=false,items=new Map(),nameIdx=new Map(),nameSolo=new Map(),nameCount=new Map(),fileMap=new Map();',
    'index maps')

rep('function indexName(it){(it.names||[it.name]).forEach(function(n){nameIdx.set(n+"|"+it.size,it.hash)})}',
'''/* v20: a photo is matched by its FILE NAME first, so a result stays tied to its photo even when the
   bytes change (a re-saved or resized copy). Size stays as the fallback: when two different photos
   share one name the name is ambiguous, and only the exact name+size match is used for it. */
function indexName(it){(it.names||[it.name]).forEach(function(n){nameIdx.set(n+"|"+it.size,it.hash);var c=(nameCount.get(n)||0)+1;nameCount.set(n,c);if(c===1)nameSolo.set(n,it.hash);else nameSolo.delete(n)})}''',
    'indexName')

rep('function unindex(it){(it.names||[it.name]).forEach(function(n){if(nameIdx.get(n+"|"+it.size)===it.hash)nameIdx.delete(n+"|"+it.size)})}',
'''function unindex(it){(it.names||[it.name]).forEach(function(n){
  if(nameIdx.get(n+"|"+it.size)===it.hash)nameIdx.delete(n+"|"+it.size);
  var c=Math.max(0,(nameCount.get(n)||0)-1);
  if(c)nameCount.set(n,c);else nameCount.delete(n);
  if(c===1){var h="";items.forEach(function(x){if(!h&&x.hash!==it.hash&&(x.names||[x.name]).indexOf(n)>=0)h=x.hash});if(h)nameSolo.set(n,h);else nameSolo.delete(n)}
  else nameSolo.delete(n);
})}
/* the one lookup the app uses: exact name+size first, then the name on its own */
function idxGet(n,s){var h=nameIdx.get(n+"|"+s);if(h&&items.has(h))return h;return nameSolo.get(n)}''',
    'unindex')

# ---- 2. every lookup goes through idxGet ----
rep('var key=f.name+"|"+f.size,hs=nameIdx.get(key),ex=hs&&items.get(hs);',
    'var key=f.name+"|"+f.size,hs=idxGet(f.name,f.size),ex=hs&&items.get(hs);',
    'onPick lookup')

rep('var old=items.get(nameIdx.get(x.q.file.name+"|"+x.q.file.size));',
    'var old=items.get(idxGet(x.q.file.name,x.q.file.size));',
    'alias lookup')

rep('var stub=items.get("p:"+file.name+"|"+file.size),old=items.get(nameIdx.get(file.name+"|"+file.size));',
    'var stub=items.get("p:"+file.name+"|"+file.size),old=items.get(idxGet(file.name,file.size));',
    'restore lookup')

rep('if(items.has(it.hash)||nameIdx.get(it.name+"|"+it.size)&&items.get(nameIdx.get(it.name+"|"+it.size)).status==="done"){return}',
    'if(items.has(it.hash))return;var _h0=idxGet(it.name,it.size);if(_h0&&items.get(_h0)&&items.get(_h0).status==="done"){return}',
    'import lookup')

rep('it&&!items.has(it.hash)&&!nameIdx.has(it.name+"|"+it.size)',
    'it&&!items.has(it.hash)&&!idxGet(it.name,it.size)',
    'legacy import lookup')

# ---- 3. one batch request in flight per live key ----
rep('''function batchWorkerCount(){var live=keys.filter(keyAlive).length,n=live>=3?3:2;if(ctl.rateHit&&Date.now()-ctl.rateHit<60000)n=2;return Math.min(n,Math.max(1,workerTarget()))}''',
'''/* v20: one batch request in flight per live key (up to BATCH_WORKER_CAP), because Google's per-minute
   limit is per key. A rate limit halves it for a minute; it climbs back by itself. */
var BATCH_WORKER_CAP=9;
function batchWorkerCount(){var live=keys.filter(keyAlive).length,n=Math.max(2,Math.min(live,BATCH_WORKER_CAP));if(ctl.rateHit&&Date.now()-ctl.rateHit<60000)n=Math.max(2,Math.floor(n/2));return Math.min(n,Math.max(1,workerTarget()))}''',
    'batchWorkerCount')

# write back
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
