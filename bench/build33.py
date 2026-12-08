import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

rep('''function renderExportInfo(){
  var mode=document.querySelector("input[name=expMode]:checked").value,rows=exportRows(mode);''',
    '''function renderExportInfo(){
  /* the three numbers he asks for, on screen without opening anything: rows, rows that still need a look,
     and the fewest keywords any single photo got */
  if($("expAllInfo")){
    var an=0,ar=0,amk=999;
    items.forEach(function(it){
      if(it.status!=="done"||it.trash)return;
      an++;
      if(descSuspect(fixCaptionSafe(it.description||""))||validate(it).length)ar++;
      amk=Math.min(amk,(it.keywords||[]).length);
    });
    $("expAllInfo").textContent=an?(L2("كل الصور: "+an+" صف · محتاجة مراجعة: "+ar+" · أقل عدد كلمات: "+(amk===999?0:amk),
      "All photos: "+an+" rows · needs review: "+ar+" · fewest keywords: "+(amk===999?0:amk))):"";
  }
  var mode=document.querySelector("input[name=expMode]:checked").value,rows=exportRows(mode);''',
    'export info counts')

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
