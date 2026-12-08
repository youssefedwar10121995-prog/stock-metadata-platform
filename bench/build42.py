import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

rep('      <button class="sm" id="bDedupeFiles"></button>',
    '      <button class="sm" id="bDedupeFiles"></button>\n      <button class="sm" id="bRegen"></button>',
    'regen button')

rep('function counts(){',
'''/* ---------- flagged rows, described again ----------
   A row that still fails a caption check needs the photo itself: the app keeps no image bytes, only a 120px
   preview. So this marks the flagged rows pending in place (nothing is deleted, the old text stays until the
   new answer overwrites it) and the next pick of the same photos fills exactly those rows. */
function regenFlagged(){
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.flags||[]).length)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صفوف معلَّمة تحتاج إعادة","Nothing is flagged for a redo"),"rg",false);return}
  var ok=true;
  try{ok=window.confirm(L2("هيتحوّل "+arr.length+" صف لحالة معلّق عشان يتولّدوا من جديد.\\nمفيش حاجة بتتمسح: الوصف والكلمات بيفضلوا لحد ما النتيجة الجديدة تكتب فوقهم.\\nبعدها اختار فولدر الصور مرة واحدة، وهيتولّد المعلّق بس.",
                           "This marks "+arr.length+" rows pending so they are described again.\\nNothing is deleted: the old text stays until the new answer overwrites it.\\nThen pick the photo folder once; only the pending rows run."))}catch(e){}
  if(!ok)return;
  arr.forEach(function(it){it.status="pending";it.error="";it.pendingReason="regen"});
  return putMany(arr).then(function(){renderAll();renderList();
    banner(L2(arr.length+" صف بقوا معلّقين. اختار فولدر الصور مرة واحدة: هيتولّد المعلّق بس والباقي بيتعدى.",
              arr.length+" rows are pending. Pick the photo folder once: only the pending rows run, the rest are skipped"),"rg",false)});
}
function regenPendingCount(){
  var n=0;items.forEach(function(it){if(it.status!=="done"&&it.pendingReason==="regen"&&!it.trash)n++});
  return n;
}
function regenReport(){
  var left=regenPendingCount(),start=ctl.regenAtStart||0;
  if(!start&&!left)return;
  var flagged=0;items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.flags||[]).length)flagged++});
  var done=ctl.regenDone||0;
  ctl.regenAtStart=0;ctl.regenDone=0;
  banner(L2("الإعادة: "+done+" صف اتعاد · "+left+" لسه معلّق (صورته مش في الفولدر) · "+flagged+" صف لسه عليه flag",
            "Redo: "+done+" rows regenerated · "+left+" still pending (photo not in the folder) · "+flagged+" rows still flagged"),"rg",!!left||!!flagged);
}
function counts(){''',
    'regen pass')

rep('  $("bDedupeFiles").onclick=dedupeFiles;',
    '  $("bDedupeFiles").onclick=dedupeFiles;\n  $("bRegen").onclick=regenFlagged;',
    'regen handler')

rep('  if($("bDedupeFiles")){$("bDedupeFiles").textContent=L2("امسح الصور المكررة (نفس الملف بأسماء مختلفة)","Delete duplicate photos (same file, several names)")}',
    '  if($("bDedupeFiles")){$("bDedupeFiles").textContent=L2("امسح الصور المكررة (نفس الملف بأسماء مختلفة)","Delete duplicate photos (same file, several names)")}\n'
    '  if($("bRegen")){$("bRegen").textContent=L2("أعد توليد الصفوف المعلَّمة","Re-describe the flagged rows")}',
    'regen label')

rep('        ctl.recon=0;liveQ.clear();setReason("finished");',
    '        ctl.recon=0;liveQ.clear();setReason("finished");regenReport();',
    'regen report hook')

# count what the redo actually did: a row that comes back written counts as regenerated
rep('  var old=items.get(idxGet(x.q.file.name,x.q.file.size));if(old&&old.hash!==x.hash)delItems([old.hash]);',
    '  var old=items.get(idxGet(x.q.file.name,x.q.file.size));if(old&&old.hash!==x.hash)delItems([old.hash]);\n'
    '  if(old&&old.pendingReason==="regen")ctl.regenDone=(ctl.regenDone||0)+1;',
    'regen counter')

rep('  ctl.total=ctl.total||ctl.queue.length;',
    '  ctl.regenDone=0;ctl.regenAtStart=regenPendingCount();\n'
    '  ctl.total=ctl.total||ctl.queue.length;',
    'regen session')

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
