import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

rep('      <button class="sm" id="bRepair"></button>',
    '      <button class="sm" id="bRepair"></button>\n      <button class="sm" id="bDedupeFiles"></button>',
    'dedupe button')

rep('function counts(){',
'''/* ---------- one photo, one row ----------
   Picking the same image twice under two names leaves one row carrying two names: the photo then shows up
   twice in the batch and the counters call it a duplicate. This keeps the first name and drops the rest.
   It never runs on its own: deleting a name cannot be undone, so he presses it. */
function dedupeFiles(){
  var arr=[],removed=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.names||[it.name]).length>1)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صور مكررة: كل صورة باسم واحد","No duplicate photos: every photo has one name"),"dd",false);return}
  var list=[];arr.forEach(function(it){(it.names||[]).slice(1).forEach(function(nm){list.push(nm)})});
  var ok=true;
  try{ok=window.confirm(L2("هيتشال "+list.length+" اسم مكرر ويفضل نسخة واحدة لكل صورة:\\n"+list.slice(0,8).join("\\n")+(list.length>8?"\\n…":""),
                           "This removes "+list.length+" duplicate names and keeps one copy of each photo:\\n"+list.slice(0,8).join("\\n")+(list.length>8?"\\n…":"")))}catch(e){}
  if(!ok)return;
  arr.forEach(function(it){
    var keep=(it.names||[it.name])[0],drop=(it.names||[]).slice(1);
    drop.forEach(function(nm){
      removed.push(nm);
      var stub=items.get("p:"+nm+"|"+it.size);
      if(stub){items.delete(stub.hash);delItems([stub.hash])}
    });
    it.names=[keep];it.name=keep;
  });
  return putMany(arr).then(function(){
    reindexAll();renderAll();renderList();
    var names=removed.slice(0,6).join(", ")+(removed.length>6?" …":"");
    banner(L2("اتشال "+removed.length+" اسم مكرر من "+arr.length+" صف، وفضل نسخة واحدة لكل صورة: "+names,
              "Removed "+removed.length+" duplicate names from "+arr.length+" rows, one copy of each photo kept: "+names),"dd",false);
  });
}
function counts(){''',
    'dedupe files')

rep('  $("bRepair").onclick=repairBatchAll;',
    '  $("bRepair").onclick=repairBatchAll;\n  $("bDedupeFiles").onclick=dedupeFiles;',
    'dedupe handler')

rep('  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}',
    '  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}\n'
    '  if($("bDedupeFiles")){$("bDedupeFiles").textContent=L2("امسح الصور المكررة (نفس الملف بأسماء مختلفة)","Delete duplicate photos (same file, several names)")}',
    'dedupe label')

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
