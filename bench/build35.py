import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. the floor goes back to 40: the title is the real problem, 50 was only ever nice to have
rep('var BATCH_ON=true,BATCH_MAX=10,BATCH_KW=50;',
    'var BATCH_ON=true,BATCH_MAX=10,BATCH_KW=50,KW_FLOOR=40;   // 50 is what the model is asked for; 40 is the floor we insist on',
    'KW_FLOOR')
rep('''  [1,2,3,4,5].forEach(function(budget){
    if(kw.length>=BATCH_KW)return;''',
    '''  [1,2,3,4,5].forEach(function(budget){
    if(kw.length>=KW_FLOOR)return;''',
    'topup floor')
rep('''      if(kw.length>=BATCH_KW)return;
      var t=p[0],f=kwFamily(t);''',
    '''      if(kw.length>=KW_FLOOR)return;
      var t=p[0],f=kwFamily(t);''',
    'topup inner')
rep('''  if(kw.length<BATCH_KW)kw=tailFill(kw,cat);''','''  if(kw.length<KW_FLOOR)kw=tailFill(kw,cat);''','tail fill')
rep('''  var kw=batchKwCore(e.keywords,vis,d,[]);
  if(kw.length<BATCH_KW)kw=batchKwCore(batchFillCands(vis,d),vis,d,kw);''',
    '''  var kw=batchKwCore(e.keywords,vis,d,[]);
  if(kw.length<KW_FLOOR)kw=batchKwCore(batchFillCands(vis,d),vis,d,kw);''',
    'norm fill')
rep('''  if(kw.length<BATCH_KW)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d,cats[0]))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(batchTopUp(kw,vis,d,cats[0])).slice(0,PLATFORM.kwMax);''',
    '''  if(kw.length<KW_FLOOR)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d,cats[0]))).slice(0,PLATFORM.kwMax);
  if(kw.length<KW_FLOOR)kw=kwClean(batchTopUp(kw,vis,d,cats[0])).slice(0,PLATFORM.kwMax);''',
    'norm retry')
rep('''  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */''',
    '''  if(kw.length<KW_FLOOR)return null;                           /* under 40 after every top-up: retry, never save it short */''',
    'reject short')
# the "fewer than 50 keywords" chip he does not want to see
rep('''      short?h("div",{class:"chip warn short",text:t("kw_short",{n:nkw})}):null,
      (short&&dgs)?h("div",{class:"muted small",text:t("kw_reason",{r:dgs.in,u:dgs.unsup,s:dgs.sens+dgs.brand,g:dgs.generic+dgs.len,d:dgs.dup})}):null,''',
    '''      (nkw<PLATFORM.kwMin)?h("div",{class:"chip warn short",text:t("kw_short",{n:nkw})}):null,''',
    'kw badge')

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
