import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. keep what the caption was built from
rep('''  var it={hash:x.hash,name:x.q.file.name,names:[x.q.file.name],size:x.q.file.size,status:"done",noTitle:true,
    title:"",titleShort:"",titleBuilt:"",description:d,keywords:e.keywords,''',
    '''  var it={hash:x.hash,name:x.q.file.name,names:[x.q.file.name],size:x.q.file.size,status:"done",noTitle:true,
    title:"",titleShort:"",titleBuilt:"",description:d,keywords:e.keywords,visible:(e.visible||[]).slice(0,40),''',
    'store visible')

# ---------------------------------------------------------------- 2. the safe caption repair + the whole-list export
FEATURE = r'''/* ---------- repairing a caption that is already saved ----------
   Only the safe repairs happen automatically: a word that repeats right next to itself, and a double comma.
   Anything that needs the photo in front of it is marked for review instead of being guessed at. */
function fixCaptionSafe(d){
  var out=String(d||"").replace(/\s+/g," ").replace(/,\s*,+/g,",").replace(/\s+([,.;])/g,"$1");
  var words=out.split(" "),keep=[];
  words.forEach(function(w,i){
    var k=w.toLowerCase().replace(/[^a-z0-9]/g,"");
    var pk=(keep.length?keep[keep.length-1].toLowerCase().replace(/[^a-z0-9]/g,""):"");
    if(k&&k===pk)return;                     /* "sun charm sun charm" next to each other */
    keep.push(w);
  });
  return keep.join(" ").replace(/\s+/g," ").trim();
}
/* ---------- one file for the whole batch ----------
   filename, title, description, keywords, needs_review. UTF-8 with a BOM so Excel on the phone opens the
   accents correctly. needs_review is yes for any row whose caption still repeats a word or says something
   that cannot wear is wearing, and for any row that fails the platform check. */
function batchTitleOf(it){
  var d=cleanText(it.description||"");
  var t=cap1(String(d).replace(DESC_OPENERS,"").replace(/^\s+/,"").replace(/^(of|in|on|at|with)\s+(a|an|the)?\s*/i,"").trim());
  if(!t||t.length<8)t=d;
  if(t.length>70){t=t.slice(0,70);var j=t.lastIndexOf(" ");if(j>40)t=t.slice(0,j)}
  return t.replace(/[\s,;:\-]+$/,"");
}
function exportAllRows(){
  var rows=[["Filename","Title","Description","Keywords","needs_review"]],n=0,rev=0,minkw=1e9;
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  arr.forEach(function(it){
    var nm=(it.names||[it.name])[0];
    var d=fixCaptionSafe(it.description||"");
    var bad=!!descSuspect(d)||validate(it).length>0;
    var kw=(it.keywords||[]).map(function(k){return String(k).toLowerCase().trim()}).filter(Boolean);
    minkw=Math.min(minkw,kw.length);
    rows.push([nm,batchTitleOf(it),d,kw.join(", "),bad?"yes":"no"]);
    n++;if(bad)rev++;
  });
  return {rows:rows,n:n,rev:rev,minkw:n?minkw:0};
}
function exportAllCsv(){
  var r=exportAllRows();
  if(!r.n){banner(L2("مفيش صفوف جاهزة للتصدير","Nothing to export yet"),"exp",true);return}
  var txt="\ufeff"+r.rows.map(function(row){return row.map(csvCell).join(",")}).join("\r\n")+"\r\n";
  download("stock-metadata-all-"+stamp()+".csv",txt,"text/csv;charset=utf-8");
  banner(L2("اتصدّر "+r.n+" صف. محتاج مراجعة: "+r.rev,"Exported "+r.n+" rows. Needs review: "+r.rev),"exp",false);
}
'''
anchor = 'function renderList(){'
i = app.index(anchor)
app = app[:i] + FEATURE + app[i:]

# ---------------------------------------------------------------- 3. the button
rep('''    <div class="row"><button class="pri grow" id="bExport"></button></div>''',
    '''    <div class="row"><button class="pri grow" id="bExport"></button></div>
    <div class="row"><button class="grow" id="bExportAll"></button></div>
    <p class="muted small" id="expAllInfo"></p>''',
    'export all button')

rep('''  $("bExport").onclick=doExport;''',
    '''  $("bExport").onclick=doExport;
  $("bExportAll").onclick=exportAllCsv;
  if($("bExportAll"))$("bExportAll").textContent=L2("تصدير كل الصور (Excel/CSV)","Export every photo (Excel/CSV)");''',
    'export all handler')

# the audit now repairs what is safe, then flags the rest
rep('''      var s=descSuspect(it.description||"");
      it.flags=(it.flags||[]).filter(function(f){return f!=="desc_review"});
      if(s){it.flags.push("desc_review");bad.push(it);n++}''',
    '''      var fixed=fixCaptionSafe(it.description||"");
      if(fixed!==it.description){it.description=fixed;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      var s=descSuspect(it.description||"");
      it.flags=(it.flags||[]).filter(function(f){return f!=="desc_review"});
      if(s){it.flags.push("desc_review");n++}
      bad.push(it);''',
    'audit repair')

# ---------------------------------------------------------------- write it back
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
