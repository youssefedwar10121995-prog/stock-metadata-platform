import sys, re

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. trash flag + view
rep('var fState={status:"all",sort:"new",q:"",shown:40},sel=new Set(),view="home";',
    'var fState={status:"all",sort:"new",q:"",shown:40},sel=new Set(),view="home",trashView=false;',
    'fState')

rep('''  items.forEach(function(it){
    var st=fState.status;''',
    '''  items.forEach(function(it){
    if(!!it.trash!==trashView)return;                          /* the batch list and the trash can are two lists */
    var st=fState.status;''',
    'filtered')

# trashed photos never reach the CSV
rep('''  if(mode==="sel"){sel.forEach(function(h2){var it=items.get(h2);if(it)src.push(it)})}
  else items.forEach(function(it){src.push(it)});''',
    '''  if(mode==="sel"){sel.forEach(function(h2){var it=items.get(h2);if(it&&!it.trash)src.push(it)})}
  else items.forEach(function(it){if(!it.trash)src.push(it)});''',
    'exportRows')

# ---------------------------------------------------------------- 2. toolbar buttons
rep('''      <button class="sm" id="bCopyAll"></button>
      <button class="sm danger" id="bDelSel"></button>''',
    '''      <button class="sm" id="bCopyAll"></button>
      <button class="sm" id="bRename"></button>
      <button class="sm danger" id="bDelSel"></button>
      <button class="sm" id="bTrash"></button>
      <button class="sm" id="bRestore" hidden></button>''',
    'toolbar')

# ---------------------------------------------------------------- 3. row buttons
rep('''      h("button",{class:"sm danger",text:t("btn_delete"),onclick:function(){confirmBox(t("confirm_delete",{n:1}),function(){sel.delete(it.hash);delItems([it.hash]);renderAll()})}})''',
    '''      it.trash?h("button",{class:"sm",text:L2("استرجاع","Restore"),onclick:function(){restoreOne(it)}}):null,
      it.trash?h("button",{class:"sm danger",text:L2("حذف نهائي","Delete forever"),onclick:function(){confirmBox(L2("حذف نهائي لـ"+((it.names||[it.name]).join(" | "))+"؟ مش هيرجع.","Delete "+((it.names||[it.name]).join(" | "))+" for good? This cannot be undone."),function(){sel.delete(it.hash);delItems([it.hash]);renderAll()})}}):null,
      !it.trash?h("button",{class:"sm danger",text:t("btn_delete"),onclick:function(){trashOne(it)}}):null''',
    'card delete')

# ---------------------------------------------------------------- 4. list footer labels
rep('''  $("selInfo").textContent=t("sel_info",{n:sel.size,total:arr.length});
  renderExportInfo();''',
    '''  $("selInfo").textContent=t("sel_info",{n:sel.size,total:arr.length});
  var tn=0;items.forEach(function(it){if(it.trash)tn++});
  if($("bTrash")){$("bTrash").textContent=trashView?L2("رجوع للدفعة","Back to the batch"):L2("سلة المهملات","Trash")+" ("+tn+")";$("bTrash").className="sm"+(trashView?"":"")}
  if($("bRename")){$("bRename").textContent=L2("إعادة تسمية المحدد","Rename selected")+(sel.size?" ("+sel.size+")":"");$("bRename").disabled=!sel.size||trashView}
  if($("bRestore")){$("bRestore").hidden=!trashView;$("bRestore").textContent=L2("استرجاع المحدد","Restore selected")+(sel.size?" ("+sel.size+")":"")}
  if($("bDelSel")){$("bDelSel").textContent=trashView?L2("حذف نهائي للمحدد","Delete selected for good"):L2("حذف المحدد","Delete selected")}
  renderExportInfo();''',
    'selInfo')

# ---------------------------------------------------------------- 5. handlers
rep('''  $("bDelSel").onclick=function(){
    if(!sel.size)return;
    confirmBox(t("confirm_delete",{n:sel.size}),function(){delItems(Array.from(sel));sel.clear();renderAll()});
  };''',
    '''  $("bDelSel").onclick=function(){if(trashView)purgeDialog();else deleteDialog()};
  $("bRename").onclick=renameDialog;
  $("bRestore").onclick=restoreSelected;
  $("bTrash").onclick=function(){trashView=!trashView;sel.clear();renderList()};''',
    'handlers')

# ---------------------------------------------------------------- 6. the feature itself
FEATURE = r'''
/* ================= batch: rename the selection, and a trash can =================
   He picks the photos he wants with the checkboxes, then either renames them all in one go (a running
   number, a find and replace, or a prefix / suffix, always with the old name shown next to the new one)
   or deletes them. Delete goes to a trash can first and can be undone; the final delete cannot.
   Both act on this list only: no file on Drive is renamed, moved or removed. */
function L2(ar,en){return lang==="ar"?ar:en}
function splitName(n){n=String(n||"");var i=n.lastIndexOf(".");return i>0?{base:n.slice(0,i),ext:n.slice(i)}:{base:n,ext:""}}
function safeBase(s){return String(s==null?"":s).replace(/[\\/:*?"<>|]+/g,"-").replace(/\s+/g," ").replace(/^[ .\-]+|[ .\-]+$/g,"").slice(0,90)}
function padNum(n,w){var s=String(n);while(s.length<w)s="0"+s;return s}
function reindexAll(){nameIdx=new Map();nameCount=new Map();nameSolo=new Map();items.forEach(function(x){indexName(x)})}
function selectedItems(){return filtered().filter(function(it){return sel.has(it.hash)})}
function commonBaseOf(arr){
  var bases=arr.map(function(it){return splitName((it.names||[it.name])[0]).base});
  if(!bases.length)return "image";
  var p=bases[0];
  bases.forEach(function(b){var i=0;while(i<p.length&&i<b.length&&p.charAt(i)===b.charAt(i))i++;p=p.slice(0,i)});
  p=p.replace(/[ _-]+$/,"").replace(/[^A-Za-z0-9 _-]+$/,"");
  return safeBase(p)||"image";
}
function renamePlan(arr,cfg){
  var used={},plan=[];
  items.forEach(function(x){if(!x.trash)(x.names||[x.name]).forEach(function(n){used[n]=1})});
  arr.forEach(function(it,i){
    var sp=splitName((it.names||[it.name])[0]),base=sp.base;
    if(cfg.mode==="seq")base=cfg.base+"-"+padNum(cfg.start+i,cfg.digits);
    else if(cfg.mode==="find"){
      if(cfg.find){var lit=cfg.find.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");base=base.replace(new RegExp(lit,"gi"),cfg.repl)}
    } else base=cfg.pre+base+cfg.suf;
    base=safeBase(base)||sp.base;
    var nm=base+sp.ext,k=2;
    while(used[nm]){nm=base+"-"+k+sp.ext;k++}
    used[nm]=1;
    plan.push({it:it,from:(it.names||[it.name]).join(" | "),to:nm});
  });
  return plan;
}
function renameApply(plan){
  var arr=[];
  plan.forEach(function(p){var it=p.it;it.names=[p.to];it.name=p.to;it.renamedFrom=it.renamedFrom||p.from;arr.push(it)});
  reindexAll();
  return putMany(arr);
}
function renameDialog(){
  var arr=selectedItems();
  if(!arr.length){banner(L2("علّم على صورة واحدة على الأقل الأول","Tick at least one photo first"),"rename",true);return}
  var mode=h("select",{});
  [["seq",L2("ترقيم متسلسل","Running number")],
   ["find",L2("تبديل كلمة بكلمة","Find and replace")],
   ["affix",L2("بادئة أو لاحقة","Prefix or suffix")]].forEach(function(o){mode.append(h("option",{value:o[0],text:o[1]}))});
  var base=h("input",{type:"text",class:"en",placeholder:L2("مثال: woman","e.g. woman")});base.value=commonBaseOf(arr);
  var start=h("input",{type:"number"});start.value="1";start.min="1";
  var digits=h("select",{});[2,3,4].forEach(function(d){digits.append(h("option",{value:String(d),text:String(d)}))});digits.value="3";
  var find=h("input",{type:"text",class:"en",placeholder:L2("مثال: Woman","e.g. Woman")});
  var repl=h("input",{type:"text",class:"en",placeholder:L2("مثال: Model","e.g. Model")});
  var pre=h("input",{type:"text",class:"en",placeholder:L2("مثال: shoot1-","e.g. shoot1-")});
  var suf=h("input",{type:"text",class:"en",placeholder:L2("مثال: -final","e.g. -final")});
  var boxSeq=h("div",{},h("label",{text:L2("اسم البداية","Base name")}),base,
    h("div",{class:"row"},h("label",{class:"grow",text:L2("أول رقم","Start at")}),start,h("label",{text:L2("خانات","Digits")}),digits));
  var boxFind=h("div",{hidden:true},h("label",{text:L2("الكلمة القديمة","Find")}),find,h("label",{text:L2("الكلمة الجديدة","Replace with")}),repl);
  var boxAff=h("div",{hidden:true},h("label",{text:L2("بادئة","Prefix")}),pre,h("label",{text:L2("لاحقة","Suffix")}),suf);
  var prev=h("div",{class:"muted small"});prev.style.whiteSpace="pre-line";
  function cfg(){return {mode:mode.value,base:safeBase(base.value)||"image",start:Math.max(1,parseInt(start.value,10)||1),digits:parseInt(digits.value,10)||3,find:find.value,repl:repl.value,pre:pre.value,suf:suf.value}}
  function show(){
    boxSeq.hidden=mode.value!=="seq";boxFind.hidden=mode.value!=="find";boxAff.hidden=mode.value!=="affix";
    var plan=renamePlan(arr,cfg());
    prev.textContent=plan.slice(0,12).map(function(p){return p.from+"  →  "+p.to}).join("\n")+(plan.length>12?"\n... ("+plan.length+" "+L2("صورة","photos")+")":"");
  }
  [mode,base,start,digits,find,repl,pre,suf].forEach(function(el){el.addEventListener("input",show);el.addEventListener("change",show)});
  show();
  openModal([h("h2",{text:L2("إعادة تسمية "+arr.length+" صورة","Rename "+arr.length+" photos")}),
    mode,boxSeq,boxFind,boxAff,prev,
    h("p",{class:"muted small",text:L2("الأسماء دي هي اللي بتطلع في الـCSV. الملف نفسه على درايف مش بيتغير اسمه.","These names are what the CSV carries. The file on Drive keeps its own name.")}),
    h("div",{class:"row"},
      h("button",{class:"pri grow",text:L2("نفّذ","Apply"),onclick:function(){
        var plan=renamePlan(arr,cfg());
        renameApply(plan).then(function(){closeModal();sel.clear();renderAll();renderList();banner(L2("اتسمّت "+plan.length+" صورة","Renamed "+plan.length+" photos"),"rename",false)},
          function(){banner(L2("مش قادر أحفظ الأسماء الجديدة","Could not save the new names"),"rename",true)});
      }}),
      h("button",{class:"grow",text:L2("إلغاء","Cancel"),onclick:closeModal}))]);
}
function trashOne(it){it.trash=1;it.trashAt=Date.now();sel.delete(it.hash);putItem(it);renderAll();renderList();banner(L2("اتنقلت لسلة المهملات","Moved to trash"),"trash",false)}
function restoreOne(it){delete it.trash;delete it.trashAt;putItem(it);renderAll();renderList();banner(L2("رجعت للدفعة","Back in the batch"),"trash",false)}
function trashSelected(){
  var arr=selectedItems();if(!arr.length)return;
  arr.forEach(function(it){it.trash=1;it.trashAt=Date.now()});
  putMany(arr).then(function(){sel.clear();renderAll();renderList();banner(L2("اتنقلت "+arr.length+" صورة لسلة المهملات","Moved "+arr.length+" photos to trash"),"trash",false)});
}
function restoreSelected(){
  var arr=selectedItems();if(!arr.length)return;
  arr.forEach(function(it){delete it.trash;delete it.trashAt});
  putMany(arr).then(function(){sel.clear();renderAll();renderList();banner(L2("رجعت "+arr.length+" صورة للدفعة","Restored "+arr.length+" photos"),"trash",false)});
}
function purgeNow(arr){
  var hs=arr.map(function(it){return it.hash});
  hs.forEach(function(h2){sel.delete(h2)});
  delItems(hs).then(function(){renderAll();renderList();banner(L2("اتحذفت "+hs.length+" صورة نهائي","Deleted "+hs.length+" photos for good"),"trash",false)});
}
function deleteDialog(){
  var arr=selectedItems();if(!arr.length)return;
  openModal([h("h2",{text:L2("حذف "+arr.length+" صورة","Delete "+arr.length+" photos")}),
    h("p",{text:L2("هتتحذف "+arr.length+" صورة من القايمة. مفيش حاجة بتتحذف من درايف.","This removes "+arr.length+" photos from the list. Nothing is deleted from Drive.")}),
    h("p",{class:"muted small",text:L2("سلة المهملات بترجع منهم. الحذف النهائي لأ.","The trash can bring them back. The final delete cannot.")}),
    h("div",{class:"row"},
      h("button",{class:"grow",text:L2("نقل لسلة المهملات","Move to trash"),onclick:function(){closeModal();trashSelected()}}),
      h("button",{class:"danger grow",text:L2("حذف نهائي","Delete forever"),onclick:function(){closeModal();
        confirmBox(L2("حذف نهائي لـ"+arr.length+" صورة؟ مش هينفع ترجعهم.","Delete "+arr.length+" photos for good? They cannot come back."),function(){purgeNow(arr)})}})),
    h("div",{class:"row"},h("button",{class:"grow",text:L2("إلغاء","Cancel"),onclick:closeModal}))]);
}
function purgeDialog(){
  var arr=selectedItems();if(!arr.length)return;
  confirmBox(L2("حذف نهائي لـ"+arr.length+" صورة؟ مش هينفع ترجعهم.","Delete "+arr.length+" photos for good? They cannot come back."),function(){purgeNow(arr)});
}
'''
anchor = 'function renderList(){'
i = app.index(anchor)
app = app[:i] + FEATURE + '\n' + app[i:]

import base64, hashlib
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
