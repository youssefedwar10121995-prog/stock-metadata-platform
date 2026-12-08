import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

rep('''  if(t.length>70){t=t.slice(0,70);var j=t.lastIndexOf(" ");if(j>40)t=t.slice(0,j)}
  return t.replace(/[\\s,;:\\-]+$/,"");''',
    '''  if(t.length>70){t=t.slice(0,70);var j=t.lastIndexOf(" ");if(j>40)t=t.slice(0,j)}
  var tw=t.split(" ");
  while(tw.length>4&&CAP_DANGLE.test(tw[tw.length-1].toLowerCase()))tw.pop();   /* a title never ends on "against" */
  return tw.join(" ").replace(/[\\s,;:\\-]+$/,"");''',
    'title dangle')

SCRIPT_RE = re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>')
_scripts = [m.group(2) for m in SCRIPT_RE.finditer(app)]
assert len(_scripts) == 2, len(_scripts)
_hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _scripts]
_csp = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
_m = _csp.search(app)
assert _m, 'csp meta not found'
app = app[:_m.start(2)] + ' '.join(_hashes) + app[_m.end(2):]
open(dst, 'w', encoding='utf-8').write(app)
print('built', dst, len(app), 'bytes')
