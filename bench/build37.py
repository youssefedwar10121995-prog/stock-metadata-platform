import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. speed: a widening pass that adds nothing is the last one
rep('''  [1,2,3,4,5].forEach(function(budget){
    if(kw.length>=BATCH_KW)return;
    TOPUP_POOL.forEach(function(p){''',
    '''  for(var bi=0;bi<5;bi++){
    var budget=bi+1;
    if(kw.length>=BATCH_KW)break;
    var before=kw.length;
    TOPUP_POOL.forEach(function(p){''',
    'budget loop head')
rep('''      seen[t]=1;kw.push(t);
    });
  });
  if(kw.length<BATCH_KW)kw=tailFill(kw,cat);''',
    '''      seen[t]=1;kw.push(t);
    });
    if(kw.length===before)break;                 /* another pass would add nothing: stop instead of rescanning */
  }
  if(kw.length<BATCH_KW)kw=tailFill(kw,cat);''',
    'budget loop tail')

# 2. the upload-ready Shutterstock file: columns A to G exactly, only rows that pass the checks
rep('''function exportAllCsv(){''',
    '''/* Shutterstock's own template (help article 10617486, updated 8 Sep 2026): A Filename, B Description,
   C Keywords, D Categories (one or two, comma separated, from their list), E Illustration, F Mature Content,
   G Editorial. Only rows that pass every check go in, so the file can be uploaded as it is. */
function exportShutterCsv(){
  var rows=[["Filename","Description","Keywords","Categories","Illustration","Mature Content","Editorial"]],n=0,skipped=0;
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  arr.forEach(function(it){
    var d=fixCaptionSafe(it.description||"");
    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<BATCH_KW){skipped++;return}
    var cats=(it.categories&&it.categories.length?it.categories:[it.category]).slice(0,2).join(", ");
    rows.push([(it.names||[it.name])[0],d,(it.keywords||[]).join(", "),cats,"No","No","No"]);
    n++;
  });
  if(!n){banner(L2("مفيش صفوف عدّت الفحص، شوف تبويب النتائج","No row passed the checks, see the results tab"),"exp",true);return}
  var txt=""+rows.map(function(r){return r.map(csvCell).join(",")}).join("\\r\\n")+"\\r\\n";
  download("shutterstock-upload-"+stamp()+".csv",txt,"text/csv;charset=utf-8");
  banner(L2("اتصدّر "+n+" صف جاهز للرفع"+(skipped?"، و"+skipped+" صف مستبعد للمراجعة":""),
            "Exported "+n+" upload-ready rows"+(skipped?", "+skipped+" held back for review":"")),"exp",!skipped);
}
function exportAllCsv(){''',
    'shutterstock csv')

rep('''    <div class="row"><button class="grow" id="bExportAll"></button></div>''',
    '''    <div class="row"><button class="pri grow" id="bExportShutter"></button></div>
    <div class="row"><button class="grow" id="bExportAll"></button></div>''',
    'export button')

rep('''  $("bExportAll").onclick=exportAllCsv;''',
    '''  $("bExportAll").onclick=exportAllCsv;
  $("bExportShutter").onclick=exportShutterCsv;
  if($("bExportShutter"))$("bExportShutter").textContent=L2("تصدير ملف شاترستوك (CSV جاهز للرفع)","Shutterstock CSV (ready to upload)");''',
    'export handler')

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
