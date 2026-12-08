import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version stamp
rep('var BUILD_STAMP="v55";', 'var BUILD_STAMP="v56";', 'stamp')

# ---- 2) a visible version in the footer
rep('</footer>', '<span id="fVer" class="muted small vfoot"></span></footer>', 'footer-ver')

# ---- 3) css for the version line and the stale-build bar
CSS = ("#vOld{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#b3261e;color:#fff;"
       "padding:10px 14px;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;gap:10px;"
       "align-items:center;justify-content:space-between;box-shadow:0 -2px 10px rgba(0,0,0,.25)}\n"
       "#vOld button{background:#fff;color:#b3261e;border:0;border-radius:8px;padding:8px 14px;font-weight:700;font-size:14px}\n"
       "#fVer{display:block;opacity:.65;font-size:11px;text-align:center;padding:6px 0 2px}\n")
_i = app.rfind('</style>')
assert _i > 0, 'no style block'
app = app[: _i] + CSS + app[_i:]

# ---- 4) the build check: one reload, then a visible bar instead of silence
OLD_BUILD = r'''var BUILD_STAMP="v56";
(function(){
  try{
    fetch("version.txt?cb="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){
      t=String(t||"").trim();
      if(!t)return;
      if(t===BUILD_STAMP){try{sessionStorage.removeItem("stamp_reload")}catch(e){}return}
      if(sessionStorage.getItem("stamp_reload")===t)return;    /* one reload per build, never a loop */
      sessionStorage.setItem("stamp_reload",t);
      location.replace(location.pathname+"?v="+encodeURIComponent(t));
    }).catch(function(){});
  }catch(e){}
})();
'''
NEW_BUILD = r'''var BUILD_STAMP="v56";
function showOldVersion(t){
  try{
    var ar=String(navigator.language||"").slice(0,2)==="ar";
    var d=document.getElementById("vOld");
    if(!d){d=document.createElement("div");d.id="vOld";(document.body||document.documentElement).appendChild(d)}
    d.textContent="";
    var s=document.createElement("span");
    s.textContent=ar?("النسخة المفتوحة "+BUILD_STAMP+" وفيه نسخة أحدث ("+t+"). اضغط تحديث.")
                   :("This page is "+BUILD_STAMP+" and a newer build ("+t+") is out. Press refresh.");
    var b=document.createElement("button");
    b.textContent=ar?"تحديث":"Refresh";
    b.onclick=function(){try{sessionStorage.removeItem("stamp_reload")}catch(e){}
      location.replace(location.pathname+"?v="+encodeURIComponent(t)+"&r="+Date.now())};
    d.appendChild(s);d.appendChild(b);
  }catch(e){}
}
(function(){
  try{
    fetch("version.txt?cb="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){
      t=String(t||"").trim();
      if(!t)return;
      if(t===BUILD_STAMP){try{sessionStorage.removeItem("stamp_reload")}catch(e){}return}
      if(sessionStorage.getItem("stamp_reload")===t){showOldVersion(t);return}   /* reloaded once already: say it out loud */
      sessionStorage.setItem("stamp_reload",t);
      location.replace(location.pathname+"?v="+encodeURIComponent(t));
    }).catch(function(){});
  }catch(e){}
})();
(function(){function vf(){var e=document.getElementById("fVer");if(e)e.textContent=BUILD_STAMP;}
  if(document.readyState!=="loading")vf();else document.addEventListener("DOMContentLoaded",vf);})();
'''
rep(OLD_BUILD, NEW_BUILD, 'build-block')

# ---- 5) the keyword target, and a counter that says where the words went
DIAG = r'''var KW_TARGET=20;
var KWDIAG={in:0,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0};
function kwReasonLine(dg,nkw){
  dg=dg||{};
  var ar=lang==="ar";
  var inN=dg.in|0, un=dg.unsup|0, gen=(dg.generic|0)+(dg.len|0), dup=dg.dup|0, ss=(dg.sens|0)+(dg.brand|0);
  var head=ar?("الموديل رجّع "+inN+" كلمة · اترفضت "+Math.max(0,inN-(dg.kept|0))+" · الناتج النهائي "+nkw)
             :("Model returned "+inN+" · rejected "+Math.max(0,inN-(dg.kept|0))+" · final "+nkw);
  var why=[];
  if(un)why.push(ar?(un+" مش مدعومة في الوصف"):(un+" not in the caption"));
  if(gen)why.push(ar?(gen+" عامة أو كلمة لوحدها"):(gen+" generic or a bare word"));
  if(ss)why.push(ar?(ss+" علامة تجارية أو حساسة"):(ss+" brand or sensitive"));
  if(dup)why.push(ar?(dup+" مكررة"):(dup+" duplicates"));
  if(dg.topup)why.push(ar?("كمّلت "+dg.topup+" من وصف الصورة"):("topped up "+dg.topup+" from the caption"));
  return head+(why.length?" — "+why.join(" · "):"");
}
'''
rep('function kwValidate(', DIAG + 'function kwValidate(', 'diag-block')

# ---- 6) the validator reads the caption AND the visible list, and counts every refusal
rep('''function kwValidate(desc,proposed){
  var D=kwWords(desc);
  var hasJewel=KW_JEWEL.test(D);
  var metal=kwMetalOf(D);
  var toks=D.split(" ").map(function(w){return w.replace(/s$/,"")});
  var out=[];''',
'''function kwValidate(desc,proposed,vis){
  var D=kwWords(desc);
  var VV=(vis||[]).map(kwWords).filter(Boolean).join(" ");   /* what the photo shows, in the model's own words */
  var hasJewel=KW_JEWEL.test(D)||KW_JEWEL.test(VV);
  var metal=kwMetalOf(D);
  var toks=(D+" "+VV).split(" ").map(function(w){return w.replace(/s$/,"")});
  var out=[];
  KWDIAG={in:0,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0};''', 'kwvalidate-head')

rep('    if(!t||t.length<3||kwBanned(t))return;',
    '    KWDIAG.in++;\n    if(!t||t.length<3){KWDIAG.len++;return}\n    if(kwBanned(t)){KWDIAG.generic++;return}', 'kwvalidate-len')
rep('    if(!hasJewel&&KW_JEWEL.test(t))return;', '    if(!hasJewel&&KW_JEWEL.test(t)){KWDIAG.unsup++;return}', 'kwvalidate-jewel')
rep('    if(m&&metal&&m!==metal)return;', '    if(m&&metal&&m!==metal){KWDIAG.unsup++;return}', 'kwvalidate-metal')
rep('    if(m&&!metal)return;', '    if(m&&!metal){KWDIAG.unsup++;return}', 'kwvalidate-metal2')
rep('      if(KW_BARE.test(W[0]))return;', '      if(KW_BARE.test(W[0])){KWDIAG.generic++;return}', 'kwvalidate-bare')
rep('      if(/ed$/.test(W[0])&&toks.indexOf(W[0])<0)return;', '      if(/ed$/.test(W[0])&&toks.indexOf(W[0])<0){KWDIAG.unsup++;return}', 'kwvalidate-ed')
rep('      if(/ing$/.test(W[0])&&toks.indexOf(W[0])<0)return;', '      if(/ing$/.test(W[0])&&toks.indexOf(W[0])<0){KWDIAG.unsup++;return}', 'kwvalidate-ing')
rep('    if(!ok)return;', '    if(!ok){KWDIAG.unsup++;return}', 'kwvalidate-ok')
rep('    if(out.indexOf(t)<0)out.push(t);', '    if(out.indexOf(t)<0)out.push(t);else KWDIAG.dup++;', 'kwvalidate-dup')

# ---- 7) one word, other ending: polished/polish, textured/texture
rep('''  var fam=KW_NEAR[s]||KW_NEAR[String(w||"")];
  if(!fam)return false;''',
'''  if(s.length>=5){
    var p5=s.slice(0,5);
    for(var j=0;j<toks.length;j++){var tk=toks[j];if(tk.length>=5&&tk.slice(0,5)===p5)return true}
  }
  var fam=KW_NEAR[s]||KW_NEAR[String(w||"")];
  if(!fam)return false;''', 'kwSupported-stem')

# ---- 8) the batch path: keep the numbers, top up to the target
rep('  kw=kwValidate(d,e.keywords);                                /* the model proposes, the caption decides */',
    '''  kw=kwValidate(d,e.keywords,vis);                             /* the model proposes, the caption and the visible list decide */
  var dg={in:KWDIAG.in,unsup:KWDIAG.unsup,sens:KWDIAG.sens,brand:KWDIAG.brand,generic:KWDIAG.generic,len:KWDIAG.len,dup:KWDIAG.dup};''', 'norm-validate')
rep('''  kw=kwPolish(kw,vis,d).slice(0,PLATFORM.kwMax);
  if(!kw.length)return null;''',
'''  kw=kwPolish(kw,vis,d).slice(0,PLATFORM.kwMax);
  dg.kept=kw.length;
  if(kw.length<KW_TARGET){                                     /* short of the target: the photo's own words, never another photo's */
    var add=kwPolish(batchFillCands(vis,d).concat(kwDerive(d,vis)),vis,d);
    add.forEach(function(w){if(kw.length<KW_TARGET&&kw.indexOf(w)<0)kw.push(w)});
  }
  dg.final=kw.length;dg.topup=Math.max(0,dg.final-dg.kept);
  if(!kw.length)return null;''', 'norm-topup')
rep('  return {description:d,keywords:kw,category:cats[0],categories:cats,visible:vis,rebuilt:rebuilt};',
    '  return {description:d,keywords:kw,category:cats[0],categories:cats,visible:vis,rebuilt:rebuilt,dg:dg};', 'norm-return')

# ---- 9) the row carries its own numbers and the build that made it
rep('    category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]).concat(descSuspect(d)?["desc_review"]:[]),ts:Date.now()};',
    '    category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]).concat(descSuspect(d)?["desc_review"]:[]),ts:Date.now(),bv:BUILD_STAMP,diag:{stages:[e.dg||{}],final:(e.keywords||[]).length}};', 'item-diag')

# ---- 10) the card says why, in numbers, and marks rows from an older build
rep('  var nkw=(it.keywords||[]).length,short=it.status==="done"&&nkw<PLATFORM.kwMax;',
    '  var nkw=(it.keywords||[]).length,short=it.status==="done"&&nkw<KW_TARGET;', 'card-short')
rep('      (short&&dgs)?h("div",{class:"muted small",text:t("kw_reason",{r:dgs.in,u:dgs.unsup,s:dgs.sens+dgs.brand,g:dgs.generic+dgs.len,d:dgs.dup})}):null,',
    '''      (dgs)?h("div",{class:"muted small",text:kwReasonLine(dgs,nkw)}):null,
      (it.status==="done"&&it.bv!==BUILD_STAMP)?h("div",{class:"chip warn",text:L2("من نسخة أقدم — أعد اختيار الصورة عشان تتولد من جديد","From an older build — re-pick the photo to regenerate")}):null,''', 'card-reason')

# ---- 11) two richer-caption attempts, then keep the best
rep('  if(e&&(e.keywords||[]).length>=20)return writeBatchItem(g.x,e);', '  if(e&&(e.keywords||[]).length>=KW_TARGET)return writeBatchItem(g.x,e);', 'retry-target')
rep('''  if(g.x.q.descRetry)return writeBatchItem(g.x,e||g.e);
  g.x.q.descRetry=true;''',
'''  if((g.x.q.descRetry||0)>=2)return writeBatchItem(g.x,e||g.e);
  g.x.q.descRetry=(g.x.q.descRetry||0)+1;''', 'retry-count')

# ---- 12) cache-busting on the manifest too
rep('<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="manifest.webmanifest?v=v56">', 'manifest-bust')


# ---- 12b) the version check could never run: connect-src had no 'self', so the fetch was blocked
rep('connect-src https://generativelanguage.googleapis.com https://script.google.com;',
    "connect-src 'self' https://generativelanguage.googleapis.com https://script.google.com;", 'csp-self')

# ---- 12c) the short-keyword message counts to the new target, in every language
app = re.sub(r'"kw_short":"((?:[^"\\]|\\.)*)"', lambda m: '"kw_short":"' + m.group(1).replace('50', '20') + '"', app)

# ---- 12d) a topped-up word that is only the tail of a longer one is noise, never a keyword
rep('    add.forEach(function(w){if(kw.length<KW_TARGET&&kw.indexOf(w)<0)kw.push(w)});',
    '    add.forEach(function(w){if(kw.length<KW_TARGET&&kw.indexOf(w)<0&&!kw.some(function(o){return kwSuffix(w,o)}))kw.push(w)});', 'topup-tail')

# ---- 12e) one request per photo, one retry at most, and no waiting between keys
rep('var PACE_MS=1500,PACE_MIN=900,PACE_MAX=6000,KEY_INFLIGHT=3,',
    'var PACE_MS=0,PACE_MIN=0,PACE_MAX=6000,KEY_INFLIGHT=6,', 'pace')
rep('  if((g.x.q.descRetry||0)>=2)return writeBatchItem(g.x,e||g.e);',
    '  if((g.x.q.descRetry||0)>=1)return writeBatchItem(g.x,e||g.e);', 'retry-one')

SALVAGE = """function salvageAll(list,st){
  /* the fallback used to re-describe the photo with six or seven more requests. One photo, one request:
     whatever came back is written, with the reason shown on the row. */
  return list.reduce(function(p,x){return p.then(function(){
    var src=(x&&x.e)||null,e=null;
    try{e=normBatchEntry(src||{})}catch(err){}
    if(!e)e={description:trimDesc(cleanText((src&&src.description)||""),prefs.descMax),keywords:[],
      category:"Miscellaneous",categories:normCats((src&&src.categories)||[]),rebuilt:true,
      dg:{in:((src&&src.keywords)||[]).length,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0,kept:0,final:0,topup:0}};
    return writeBatchItem(x&&x.x?x.x:x,e).then(function(){ctl.done++;noteDone();progress()},
      function(){ctl.failed++;ctl.done++;noteDone();progress()});
  })},Promise.resolve());
}
"""
rep('function singleAll(list,st){', SALVAGE + 'function singleAll(list,st){', 'salvage-def')
rep('      if(!Array.isArray(arr))return singleAll(todo,st);',
    '      if(!Array.isArray(arr))return salvageAll(todo.map(function(x){return {x:x}}),st);', 'salv1')
rep('            if(!Array.isArray(a2))return singleAll(bad,st);',
    '            if(!Array.isArray(a2))return salvageAll(bad.map(function(x){return {x:x}}),st);', 'salv2')
rep('              return singleAll(still,st);',
    '              return salvageAll(still.map(function(x){return {x:x}}),st);', 'salv3')
rep('        ctl.batchFall=(ctl.batchFall||0)+bad.length;\n        return singleAll(bad,st);',
    '        ctl.batchFall=(ctl.batchFall||0)+bad.length;\n        return salvageAll(bad.map(function(x){return {x:x}}),st);', 'salv4')
rep('      return singleAll(solo.map(function(q){return {q:q}}),st);',
    '      return salvageAll(solo.map(function(q){return {x:{q:q}}}),st);', 'salv5')

# ---- 12f) the row says how many requests it cost
rep('ts:Date.now(),bv:BUILD_STAMP,diag:{stages:[e.dg||{}],final:(e.keywords||[]).length}};',
    'ts:Date.now(),bv:BUILD_STAMP,req:1+((x.q&&x.q.descRetry)||0),diag:{stages:[e.dg||{}],final:(e.keywords||[]).length}};', 'item-req')
rep('      (it.status==="done"&&it.bv!==BUILD_STAMP)?h("div",{class:"chip warn",text:L2("من نسخة أقدم — أعد اختيار الصورة عشان تتولد من جديد","From an older build — re-pick the photo to regenerate")}):null,',
    '      (it.status==="done"&&it.bv!==BUILD_STAMP)?h("div",{class:"chip warn",text:L2("من نسخة أقدم — أعد اختيار الصورة عشان تتولد من جديد","From an older build — re-pick the photo to regenerate")}):null,\n      (it.status==="done"&&it.req)?h("div",{class:"muted small",text:L2("طلبات جوجل للصورة دي: "+it.req,"Google requests for this photo: "+it.req)}):null,', 'card-req')

# ---- 12g) the simple path: one request, the model's own answer, cleaned and nothing else
NEW_NORM = """function normBatchEntry(e){
  /* One request, one answer. The model writes the title, the description and 20-30 keywords;
     the app only cleans punctuation, drops repeats, and drops a name it may not print. */
  if(!e||typeof e!==\"object\")return null;
  var d=finishSentence(trimDesc(cleanText(e.description||\"\"),prefs.descMax));
  if(!d)return null;
  var vis=batchVis(e);
  var kw=[],raw=Array.isArray(e.keywords)?e.keywords:[];
  raw.forEach(function(x){
    var t=String(x==null?\"\":x).toLowerCase().replace(/[^a-z0-9\\s-]/g,\" \").replace(/-/g,\" \").replace(/\\s+/g,\" \").trim();
    if(!t||t.length<2)return;
    if(BRANDS.test(t))return;                     /* a brand or a person's name never ships */
    if(kw.indexOf(t)>=0)return;                   /* a repeat */
    kw.push(t);
  });
  if(kw.length>30)kw=kw.slice(0,30);
  var cats=normCats(e.categories||e.category);
  return {description:d,title:cleanText(e.title||\"\"),keywords:kw,category:cats[0],categories:cats,visible:vis,rebuilt:false,
    dg:{in:raw.length,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0,kept:kw.length,final:kw.length,topup:0}};
}
"""
_i = app.index('function normBatchEntry(e){')
_j = app.index('function batchEntryOk(')
app = app[:_i] + NEW_NORM + app[_j:]

NEW_PROMPT = """function batchPrompt(n){
  return \"Describe each attached photo for Shutterstock. Reply with JSON only: an array of exactly \"+n+\" objects, in the same order as the photos, each with the keys title, description, keywords, category.\\n\"+
  \"title: 5 to 8 words in English, what the photo shows.\\n\"+
  \"description: 2 to 3 sentences in English, 30 to 50 words, only what is visible: the subject, the colours, the materials, the background, the light.\\n\"+
  \"keywords: 20 to 30 keywords in English, lowercase, single words or 2 to 3 word phrases, the most important first, only things that are visible in THIS photo. No brand names, no people's names, no camera settings, no full sentences.\\n\"+
  \"category: exactly one of: \"+SS_CATS.join(\", \")+\".\\n\"+
  \"English only. Nothing outside the JSON.\";
}
"""
_i = app.index('function batchPrompt(n){')
_j = app.index('var BATCH_SCHEMA=')
app = app[:_i] + NEW_PROMPT + app[_j:]
_i = app.index('function batchPromptRich(n){')
_j = app.index('function writeWithRetry(')
app = app[:_i] + 'function batchPromptRich(n){return batchPrompt(n)}\n' + app[_j:]

NEW_SCHEMA = """var BATCH_SCHEMA={type:\"ARRAY\",items:{type:\"OBJECT\",properties:{
  title:{type:\"STRING\"},
  description:{type:\"STRING\"},
  keywords:{type:\"ARRAY\",items:{type:\"STRING\"}},
  visible:{type:\"ARRAY\",items:{type:\"STRING\"}},
  categories:{type:\"ARRAY\",items:{type:\"STRING\"}}},required:[\"title\",\"description\",\"keywords\",\"categories\"]}};
"""
_i = app.index('var BATCH_SCHEMA=')
_j = app.index('function batchKw(')
app = app[:_i] + NEW_SCHEMA + app[_j:]

# a real answer is never second-guessed: one retry only when the reply was empty or not JSON
rep('  if(e&&(e.keywords||[]).length>=KW_TARGET)return writeBatchItem(g.x,e);',
    '  if(e)return writeBatchItem(g.x,e);            /* an answer we can read is never re-asked */', 'retry-only-bad')

# the row carries the model's own title
rep('status:\"done\",noTitle:true,\n    title:\"\",titleShort:\"\",titleBuilt:\"\",',
    'status:\"done\",noTitle:false,\n    title:(e.title||\"\"),titleShort:(e.title||\"\"),titleBuilt:(e.title||\"\"),', 'item-title')


# ---- 12h) a stored row is never re-filtered either: the model's list stays
NEW_REPAIR = """function repairRowKw(it){
  /* v56: the model's own list is kept. Only repeats, punctuation and a brand name go. */
  var out=[],seen={};
  (it.keywords||[]).forEach(function(x){
    var t=String(x==null?"":x).toLowerCase().replace(/[^a-z0-9\\s-]/g," ").replace(/-/g," ").replace(/\\s+/g," ").trim();
    if(!t||seen[t]||BRANDS.test(t))return;seen[t]=1;out.push(t);
  });
  return out;
}
"""
_i = app.index('function repairRowKw(it){')
_j = app.index('\n}', _i) + 2
app = app[:_i] + NEW_REPAIR + app[_j:]


# ---- 12i) the repair pass keeps the model's caption instead of writing its own
rep("""  if(it.visible&&it.visible.length&&(descSuspect(it.description)||!descBatchOk(it.description,it.visible))){
    var nd=batchDesc({description:it.description,visible:it.visible},it.visible);
    if(nd&&!descSuspect(nd)&&descBatchOk(nd,it.visible))it.description=nd;
  }""",
"""  /* v56: the caption stays the one the model wrote. This pass only cleans it. */""", 'repair-nodesc')

# ---- 13) CSP hashes after the last edit
SCRIPT_RE = re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>')
_scripts = [m.group(2) for m in SCRIPT_RE.finditer(app)]
assert len(_scripts) == 2, len(_scripts)
_hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _scripts]
_csp = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
_m = _csp.search(app)
assert _m, 'csp meta not found'
app = app[: _m.start(2)] + ' '.join(_hashes) + app[_m.end(2):]
open(dst, 'w', encoding='utf-8').write(app)
print('built', dst, len(app), 'bytes')
