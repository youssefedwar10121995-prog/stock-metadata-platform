#!/usr/bin/env python3
"""v21: a rejected batch answer costs one extra batch request, not one request per photo,
and the switch to single requests is shown on screen instead of happening silently.
Usage: python3 bench/build21.py <in.html> <out.html>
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

# 1. processBatch takes a flag so the retry does not loop
rep('function processBatch(qs,st){', 'function processBatch(qs,st,noRetry){', 'processBatch signature')

# 2. an unusable batch answer gets one more try with the same photos
rep('      if(!Array.isArray(arr))return singleAll(todo,st);',
'''      if(!Array.isArray(arr)){
        /* v21: a truncated or malformed batch answer used to cost one request per photo.
           Send the same photos once more first; only if that fails too, go one by one. */
        if(!noRetry){ctl.nBadBatch=(ctl.nBadBatch||0)+1;why="batch answer was not usable, sending the same "+todo.length+" photos again";renderStatus();renderKeys();return processBatch(qs,st,true)}
        ctl.batchFall=(ctl.batchFall||0)+todo.length;
        return singleAll(todo,st);
      }''',
    'non-array branch')

# 3. show the fallback on the status line instead of hiding it
rep('''  if(ctl.running&&ctl.overload&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX&&Date.now()-ctl.overload.at<60000)s+=" · "+t("q_busy",{m:ctl.overload.model,s:ctl.overload.status,n:ctl.batchSize||BATCH_MAX});''',
'''  if(ctl.running&&ctl.overload&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX&&Date.now()-ctl.overload.at<60000)s+=" · "+t("q_busy",{m:ctl.overload.model,s:ctl.overload.status,n:ctl.batchSize||BATCH_MAX});
  if(ctl.running&&(ctl.batchFall||0)>0)s+=" · "+t("q_batchfall",{n:ctl.batchFall});''',
    'q line')

# 4. the two locale strings
rep('"q_busy":"Google says the model {m} is overloaded (HTTP {s}); the app is switching model and sending {n} photos per request"',
    '"q_busy":"Google says the model {m} is overloaded (HTTP {s}); the app is switching model and sending {n} photos per request","q_batchfall":"Google did not accept the grouped answer, so {n} photos are being sent one by one"',
    'en locale')
rep('"q_busy":"جوجل بيقول إن الموديل {m} واقع تحت الضغط (HTTP {s})، والتطبيق بيغيّر الموديل وبيبعت {n} صور في الطلب"',
    '"q_busy":"جوجل بيقول إن الموديل {m} واقع تحت الضغط (HTTP {s})، والتطبيق بيغيّر الموديل وبيبعت {n} صور في الطلب","q_batchfall":"جوجل ماقبلش الرد المجمّع، فبيتبعت {n} صور واحدة واحدة"',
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
