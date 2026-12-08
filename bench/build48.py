import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, label):
    global app
    assert app.count(old) == 1, (label, app.count(old))
    app = app.replace(old, new)

# ---- 1) the ban list: filler that must never be generated, on any path
i = app.index('["picture","pictures"')
j = app.index('.forEach(function(w){KW_BAN[w]=1});', i) + len('.forEach(function(w){KW_BAN[w]=1});')
app = app[:i] + '''["picture","pictures","image","images","high resolution","resolution","color image","colour image","editorial",
 "advertising","commercial","composition","full frame","frame","detail shot","macro detail","digital photography",
 "commercial photography","design object","craft","material","simple","clean","modern","design","item","items",
 "object","objects","background","photo shoot","photo studio","photography","artificial light","unknown","none","n a",
 "beauty industry","beauty care","beauty routine","beauty product","beauty treatment","beauty concept",
 "natural beauty","skincare","skin care","body care","cosmetic industry","wellness","wellbeing",
 "well-being","human body part","body","body part","people","human","adult","portrait","lifestyle","fashion",
 "pedicure","skin texture","fabric texture","clothing detail","texture","close up shot",
 "photography of","stock photo","stock image","high quality","professional","concept","closeup"].forEach(function(w){KW_BAN[w]=1});''' + app[j:]

# ---- 2) no global stock list at all: every row is built from its own caption
i = app.index('var KW_OK={};')
j = app.index('.forEach(function(w){KW_OK[w]=1});', i) + len('.forEach(function(w){KW_OK[w]=1});')
app = app[:i] + 'var KW_OK={};' + app[j:]

# ---- 3) keywords derived from this row's caption and this row's visible list, nothing else
DERIVE = r'''/* ---------- keywords come from the row itself ----------
   A keyword is a word or a short phrase the caption or the visible list of THIS photo already contains.
   No shared list, no tail: a row whose caption names no jewellery cannot carry a jewellery word, and a row
   that says silver never carries gold. */
var KW_PAIR=[["hands","hand"],["wrists","wrist"],["fingers","finger"],["bracelets","bracelet"],["bangles","bangle"],
 ["rings","ring"],["chains","chain"],["pendants","pendant"],["charms","charm"],["crystals","crystal"],["pearls","pearl"],
 ["earrings","earring"],["necklaces","necklace"]];
var KW_GROUP=[
 ["front view","top view","side view","back view","overhead view","flat lay"],
 ["horizontal","vertical"],
 ["round","oval","square"],
 ["open","hinged","closed"]
];
var KW_BASE=[["jewelry",3],["jewellery",3],["bangle",3],["bracelet",3],["ring",3],["chain",3],["close",1],["background",1],["top",1]];
var KW_SOFT={close:1,up:1};   /* every other word has to be in the caption */
function kwPolish(kw,vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase().replace(/\s+/g," ");
  var pool=(kw||[]).map(function(k){return String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var seen={},out=[];
  pool.forEach(function(k){
    if(kwBanned(k))return;
    KW_PAIR.forEach(function(p){
      if(new RegExp("\\b"+p[0]+"\\b").test(t))return;
      k=k.replace(new RegExp("\\b"+p[0]+"\\b","g"),p[1]);
    });
    if(!k||seen[k])return;
    if(!k.split(" ").every(function(w){return KW_SOFT[w]||new RegExp("\\b"+w+"\\b").test(t)}))return;
    seen[k]=1;out.push(k);
  });
  var used={};
  out=out.filter(function(k){
    for(var i=0;i<KW_GROUP.length;i++){
      if(KW_GROUP[i].indexOf(k)<0)continue;
      if(used["g"+i])return false;
      used["g"+i]=1;
    }
    return true;
  });
  var cnt={};
  return out.filter(function(k){
    var w=k.split(" ").map(function(x){return x.replace(/s$/,"")});
    for(var i=0;i<KW_BASE.length;i++){
      if(w.indexOf(KW_BASE[i][0])<0)continue;
      cnt[KW_BASE[i][0]]=(cnt[KW_BASE[i][0]]||0)+1;
      if(cnt[KW_BASE[i][0]]>KW_BASE[i][1])return false;
    }
    return true;
  });
}
var KW_STOP={of:1,with:1,on:1,a:1,an:1,the:1,and:1,in:1,at:1,for:1,to:1,against:1,from:1,by:1,its:1,is:1,as:1,or:1,
 near:1,over:1,into:1,up:1,while:1,that:1,this:1,her:1,his:1,their:1,some:1,two:1,three:1,four:1,five:1};
var KW_END_ADJ=/^(long|short|sleeved|stacked|thin|thick|wide|small|large|round|oval|plain|soft|flat|close|shiny|polished|black|white|grey|gray|gold|golden|silver|beige|brown|red|blue|green|pink|vertical|horizontal)$/;
var KW_JEWEL=/\b(ring|rings|chain|chains|charm|charms|pearl|pearls|crystal|crystals|pendant|pendants|bracelet|bracelets|bangle|bangles|necklace|necklaces|earring|earrings|jewelry|jewellery|band|bands|diamond|diamonds|gem|gems|brooch|anklet|cufflink|cufflinks)\b/;
var KW_METAL=[["gold",/\bgold(en)?\b/],["silver",/\bsilver\b/],["rose gold",/\brose gold\b/],["bronze",/\bbronze\b/],
 ["copper",/\bcopper\b/],["steel",/\bsteel\b/],["platinum",/\bplatinum\b/],["brass",/\bbrass\b/]];
function kwWords(s){
  return String(s||"").toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim();
}
function kwMetalOf(k){
  for(var i=0;i<KW_METAL.length;i++)if(KW_METAL[i][1].test(k))return KW_METAL[i][0];
  return "";
}
function kwDerive(desc,vis){
  var D=kwWords(desc);
  var V=(vis||[]).map(kwWords).filter(Boolean);
  var hasJewel=KW_JEWEL.test(D);                       /* the caption names a piece, or it does not */
  var metal=kwMetalOf(D);                              /* one metal, the one the caption states */
  var out=[];
  function ok(k){
    k=String(k||"").replace(/\s+/g," ").trim();
    if(!k||k.length<3)return false;
    if(kwBanned(k))return false;
    if(!hasJewel&&KW_JEWEL.test(k))return false;
    var m=kwMetalOf(k);
    if(m&&metal&&m!==metal)return false;
    if(m&&!metal)return false;                         /* a metal the caption never mentions */
    return true;
  }
  function add(k){if(!ok(k))return;if(out.indexOf(k)<0)out.push(k)}
  /* the caption is the only source: anything else is another photo's idea of this one */
  var SEG=D.split(/[.,;:]/).map(function(x){return x.trim()}).filter(Boolean);
  var W=D.split(" ").filter(Boolean);
  W.forEach(function(w){if(w.length>2&&!KW_STOP[w])add(w)});
  SEG.forEach(function(seg){                                  /* phrases never cross a comma */
    var X=seg.split(" ").filter(Boolean);
    for(var i=0;i+1<X.length;i++){
      var pair=X[i]+" "+X[i+1];
      if(pair==="close up"){add(pair);continue}
      if(KW_STOP[X[i]]||KW_STOP[X[i+1]])continue;
      if(KW_END_ADJ.test(X[i+1]))continue;
      add(pair);
    }
    for(var j=0;j+2<X.length;j++){
      if(KW_STOP[X[j]]||KW_STOP[X[j+1]]||KW_STOP[X[j+2]])continue;
      if(KW_END_ADJ.test(X[j+2]))continue;
      add(X[j]+" "+X[j+1]+" "+X[j+2]);
    }
  });
  return kwPolish(out,V,desc);
}
/* a caption ends as a sentence, never on a dangling modifier */
function finishSentence(s){
  s=String(s||"").replace(/\s+/g," ").trim();
  if(!s)return s;
  var words=s.replace(/[.!?]+$/,"").split(" ");
  while(words.length>4){
    var last=words[words.length-1].toLowerCase().replace(/[^a-z-]/g,"");
    if(KW_STOP[last]||KW_END_ADJ.test(last)||/ed$/.test(last)||/ing$/.test(last))words.pop();
    else break;
  }
  s=words.join(" ").replace(/[,;:\-]+$/,"");
  return s.charAt(0).toUpperCase()+s.slice(1)+".";
}
'''
rep('function kwTopUp(kw,vis,desc){', DERIVE + 'function kwTopUp(kw,vis,desc){', 'kwDerive')

# ---- 4) the batch row and the repair pass both build from the caption alone
rep('''  var core=kwClean(kwGate(kw,vis));                              /* the model's own words stay, uncapped, first */
  var extra=kwClean(kwTopUp(core.slice(),vis,d)).filter(function(k){return core.indexOf(k)<0});   /* synonyms + allowed stock */
  kw=kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis))).slice(0,PLATFORM.kwMax);''',
'''  kw=kwDerive(d,vis);                                         /* from this row's caption and this row's visible list */
  kw=kwPolish(kw,vis,d).slice(0,PLATFORM.kwMax);''', 'normBatchEntry derive')

a = app.index('function repairRowKw(it){'); b = app.index('{', a); depth = 0; k = b
while True:
    if app[k] == '{': depth += 1
    elif app[k] == '}':
        depth -= 1
        if depth == 0: break
    k += 1
app = app[:a] + '''function repairRowKw(it){
  return kwDerive(it.description||"",it.visible||[]);           /* never the stored words: no leak from another row */
}''' + app[k+1:]

# ---- 5) a full sentence, on the way in and on the repair pass
rep('  var d=trimDesc(cleanText(e.description||""),prefs.descMax);',
    '  var d=finishSentence(trimDesc(cleanText(e.description||""),prefs.descMax));', 'desc sentence in')
rep('  return cap1(keep.join(" ").replace(/\\s+/g," ").trim());',
    '  return finishSentence(cap1(keep.join(" ").replace(/\\s+/g," ").trim()));', 'desc sentence repair')


# ---- 7) a cap the user sets: the run stops after N photos, no mixing to save quota
rep('descMax:200,kwMin:7,kwMax:50','descMax:200,dailyCap:50,kwMin:7,kwMax:50','cap default')
rep('descMax:200,proxy:false','descMax:200,dailyCap:50,proxy:false','cap pref')
rep('<label id="lDescMax" for="sDescMax"></label><input type="number" id="sDescMax" min="100" max="200" inputmode="numeric">',
    '<label id="lDescMax" for="sDescMax"></label><input type="number" id="sDescMax" min="100" max="200" inputmode="numeric">\n    <label id="lCap" for="sCap"></label><input type="number" id="sCap" min="1" max="2000" inputmode="numeric">','cap field')
rep('$("sPar").value=prefs.parallel;$("sDescMax").value=prefs.descMax;',
    '$("sPar").value=prefs.parallel;$("sDescMax").value=prefs.descMax;$("sCap").value=prefs.dailyCap;$("lCap").textContent=(lang==="ar"?"\u0635\u0648\u0631 \u0641\u064a \u0627\u0644\u062f\u0641\u0639\u0629":"Photos per run");','cap wire')
rep('$("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};',
    '$("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};\n  $("sCap").onchange=function(){prefs.dailyCap=Math.max(1,Math.min(2000,parseInt(this.value,10)||50));this.value=prefs.dailyCap;savePrefs()};','cap change')
rep('    if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit||!ctl.queue.length)return Promise.resolve();',
    '    if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit||!ctl.queue.length)return Promise.resolve();\n    if((ctl.runDone||0)>=(prefs.dailyCap||50)){ctl.stop=true;setReason("daily cap");renderStatus();return Promise.resolve()}','cap stop')
rep('    var qs=ctl.queue.splice(0,Math.min(ctl.batchSize||BATCH_MAX,ctl.queue.length));',
    '    var qs=ctl.queue.splice(0,Math.min(ctl.batchSize||BATCH_MAX,ctl.queue.length));\n    ctl.runDone=(ctl.runDone||0)+qs.length;','cap count')
rep('ctl.running=true;ctl.stop=false;','ctl.running=true;ctl.stop=false;ctl.runDone=0;','cap reset')


# ---- 8) the tail dies at the source: the synonym map, the photo expander, the top-up, the repair tail.
#          They stay as empty stubs so nothing that still calls them can crash; they can no longer add a word.
def _stub_func(txt, name, body):
    a = txt.index('function %s(' % name)
    b = txt.index('{', a); d = 0; k = b
    while True:
        if txt[k] == '{': d += 1
        elif txt[k] == '}':
            d -= 1
            if d == 0: break
        k += 1
    params = txt[a+len('function '):txt.index(')', a)].split('(',1)[1]
    return txt[:a] + 'function %s(%s){%s}' % (name, params, body) + txt[k+1:]

def _empty_var(txt, decl, empty):
    a = txt.index(decl)
    b = txt.index('[', a); d = 0; k = b
    while True:
        if txt[k] == '[': d += 1
        elif txt[k] == ']':
            d -= 1
            if d == 0: break
        k += 1
    k += 1
    if k < len(txt) and txt[k] == ';': k += 1
    return txt[:a] + empty + txt[k:]

for _f, _body in [('kwFromPhoto', 'return []'), ('kwPieceWords', 'return []'), ('kwTopUp', 'return kw')]:
    if ('function %s(' % _f) in app:
        app = _stub_func(app, _f, _body)
def _empty_obj(txt, decl, empty):
    a = txt.index(decl)
    b = txt.index('{', a); d = 0; k = b
    while True:
        if txt[k] == '{': d += 1
        elif txt[k] == '}':
            d -= 1
            if d == 0: break
        k += 1
    k += 1
    if k < len(txt) and txt[k] == ';': k += 1
    return txt[:a] + empty + txt[k:]

if 'var KW_SYN=' in app:
    app = _empty_obj(app, 'var KW_SYN=', 'var KW_SYN={};')
for _v, _e in [('var KW_PIECE=[', 'var KW_PIECE=[];'), ('var REPAIR_TAIL=', 'var REPAIR_TAIL=[];')]:
    if _v in app:
        app = _empty_var(app, _v, _e)
app = app.replace('gold tone|gold plated|', '')
app = app.replace('accessory:1,', '')
app = app.replace('var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50,KW_MIN_OK=15', 'var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50,KW_MIN_OK=5')


# ---- 9) no bare colour or bare modifier: a colour travels with its thing
s_marker = 'var KW_STOP={of:1'
s_bare = """var KW_BARE=/^(black|white|grey|gray|gold|golden|silver|bronze|copper|brass|steel|beige|brown|red|blue|green|pink|purple|orange|yellow|ivory|cream|navy|long|short|sleeved|stacked|thin|thick|wide|small|large|round|oval|shiny|polished|soft|dark|light|close|up|set|pair|multiple|five|four|three|two|background|shot|detail)$/;
"""
app = app.replace(s_marker, s_bare + s_marker, 1)
old_single = "  W.forEach(function(w){if(w.length>2&&!KW_STOP[w])add(w)});"
new_single = "  W.forEach(function(w){if(w.length>2&&!KW_STOP[w]&&!KW_BARE.test(w))add(w)});   /* a colour alone is not a keyword */"
app = app.replace(old_single, new_single, 1)

# ---- 10) the caption itself has to be rich (prompt rewrite below)

_i = app.index('"description: ONE stock caption')
_j = app.index('\n  "', _i)
_new_desc = '"description: THREE or FOUR sentences of 35 to 60 words that describe this one photo in detail, ending with a full stop. Say the framing and the visible subject (the body part or the object); the clothing with type, colour, sleeve and texture; the metal or material with colour and kind; the background colour and kind; the light and the direction and the composition; the details that show (how many, the shape, the ornament, the nails, the skin). Write it as plain description, never a list, and say only what is in that photo: if it is not visible it is not written. Name the trade word for what you see when the photo really shows it (a manicure, nail polish, nail art, cosmetics) because that is the same thing by another name. Never write person, people or model when the photo shows a body part. Never start with She, He, They, It, Her or His. No mood words, no brand names, no file names, no words like professional, beauty model or professional makeup."'

app = app[:_i] + _new_desc + app[_j:]

# ---- 11) the model proposes the keywords, the code validates them against its own caption
VALID = r"""function kwValidate(desc,proposed){
  var D=kwWords(desc);
  var hasJewel=KW_JEWEL.test(D);
  var metal=kwMetalOf(D);
  var toks=D.split(" ").map(function(w){return w.replace(/s$/,"")});
  var out=[];
  (proposed||[]).forEach(function(k0){
    var raw=String(k0==null?"":k0);
    var t=raw.toLowerCase().replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();
    if(!t||t.length<3||kwBanned(t))return;
    if(!hasJewel&&KW_JEWEL.test(t))return;                    /* no piece named in the caption */
    var m=kwMetalOf(t);
    if(m&&metal&&m!==metal)return;                            /* one metal only */
    if(m&&!metal)return;
    var W=t.split(" ");
    if(W.length===1){
      if(KW_BARE.test(W[0]))return;                           /* a colour or a modifier on its own */
      if(/ed$/.test(W[0])&&toks.indexOf(W[0])<0)return;
      if(/ing$/.test(W[0])&&toks.indexOf(W[0])<0)return;
    }
    var ok=W.every(function(w){return KW_STOP[w]||KW_SOFT[w]||toks.indexOf(w.replace(/s$/,""))>=0});
    if(!ok)return;                                            /* a word the caption never used */
    if(out.indexOf(t)<0)out.push(t);
  });
  return kwPolish(out,[],desc);
}
"""
app = app.replace('function kwTopUp(', VALID + 'function kwTopUp(', 1)
_old1 = '  kw=kwDerive(d,vis);                                         /* from this row\'s caption and this row\'s visible list */'
_new1 = '''  kw=kwValidate(d,e.keywords);                                /* the model proposes, the caption decides */
  if(kw.length<5)kw=kwDerive(d,vis);                          /* nothing usable proposed: the caption alone */'''
app = app.replace(_old1, _new1, 1)
_old2 = '  return kwDerive(it.description||"",it.visible||[]);           /* never the stored words: no leak from another row */'
_new2 = '''  var kw=kwValidate(it.description||"",it.keywords||[]);      /* the stored words must still trace to the caption */
  return kw.length?kw:kwDerive(it.description||"",it.visible||[]);'''
app = app.replace(_old2, _new2, 1)

# ---- 12) the model proposes 25 to 35 real phrases, the validator keeps the ones the caption backs
_i2 = app.index('"keywords: "+(BATCH_KW+10)')
_j2 = app.index('\n  "', _i2)
_new_kw = '"keywords: 25 to 35 real search keywords of your own, one to three words each, most important first: the kind of thing, the material, the colour, the shape, the use and the mood of the photo, the way a buyer would search for it. Every phrase must name something your own description of that image also says: the visible part, the clothing, the metal or material, the colour together with its thing, the background, the light, the composition, the details of the piece. No single generic word, no colour on its own, the trade word for what the photo shows when the description says it (manicure, nail polish, nail art, cosmetics, beauty), no finish or quality nobody can see, no phrase that would fit any other photo."'
app = app[:_i2] + _new_kw + app[_j2:]

# ---- 13) one retry for a thin caption, and a cache-busting stamp
RETRY = r"""function batchPromptRich(n){
  return batchPrompt(n)+" RICHER: that caption came back too thin. Describe the SAME image again in 35 to 40 words, one sentence with a full stop, naming every visible thing: the body part or the object, the clothing with type, colour, sleeve and texture, the metal or material with colour and kind, the background colour and kind, the light and the direction and the composition, the details of the piece, the nails or the skin. Nothing that is not visible.";
}
function writeWithRetry(g,st){
  var e=normBatchEntry(g.e);
  if(e&&(e.keywords||[]).length>=15)return writeBatchItem(g.x,e);
  if(g.x.q.descRetry)return writeBatchItem(g.x,e||g.e);
  g.x.q.descRetry=true;                                       /* one retry per photo, never more: quota */
  return callModel([g.x.b64],batchPromptRich(1),BATCH_SCHEMA,ctl.batchLed,"richer caption for one photo").then(function(j3){
    var a3=null;try{a3=modelText(j3)}catch(err){a3=null}
    var e3=(Array.isArray(a3)&&a3[0])?normBatchEntry(a3[0]):null;
    if(e3&&(!e||(e3.keywords||[]).length>(e.keywords||[]).length))return writeBatchItem(g.x,e3);
    return writeBatchItem(g.x,e||g.e);
  },function(){return writeBatchItem(g.x,e||g.e)});
}
"""
app = app.replace('function writeBatchItem(', RETRY + 'function writeBatchItem(', 1)
app = app.replace('        return writeBatchItem(g.x,g.e).then(function(){ctl.done++;noteDone();progress();',
                  '        return writeWithRetry(g,st).then(function(){ctl.done++;noteDone();progress();', 1)
BUILD = r"""var BUILD_STAMP="v55";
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
"""
app = app.replace('var lang="en",prefs={', BUILD + 'var lang="en",prefs={', 1)

# ---- 14) meaning-level support for a keyword, a caption long enough to carry 25 of them
_near = open('bench/near_js.txt').read()
app = app.replace('function kwValidate(', _near + 'function kwValidate(', 1)
app = app.replace('    var ok=W.every(function(w){return KW_STOP[w]||KW_SOFT[w]||toks.indexOf(w.replace(/s$/,""))>=0});',
                  '    var ok=W.every(function(w){return KW_STOP[w]||kwSupported(w,toks)});   /* meaning, not a literal slice */', 1)
app = app.replace('|background|shot|detail)$/;',
                  '|background|shot|detail|top|down|view|clear|plain|side|front|back|edge|full|empty|whole|single|piece|part|type|kind|look|style|shape|colour|color)$/;', 1)
app = app.replace('descMax:200,kwMin:7,kwMax:50', 'descMax:400,kwMin:7,kwMax:50', 1)
app = app.replace('descMax:200,dailyCap:50', 'descMax:400,dailyCap:50', 1)
app = app.replace('id="sDescMax" min="100" max="200"', 'id="sDescMax" min="100" max="400"', 1)
app = app.replace('  if(e&&(e.keywords||[]).length>=15)return writeBatchItem(g.x,e);',
                  '  if(e&&(e.keywords||[]).length>=20)return writeBatchItem(g.x,e);', 1)

app = app.replace('    if(!k.split(" ").every(function(w){return KW_SOFT[w]||new RegExp("\\b"+w+"\\b").test(t)}))return;',
                  '    var _toks=t.split(" ").map(function(x){return x.replace(/s$/,"")});\n    if(!k.split(" ").every(function(w){return KW_SOFT[w]||kwSupported(w,_toks)}))return;   /* meaning, not a literal slice */', 1)

_old_pol = 'KW_SOFT[w]||new RegExp('
_new_pol = 'KW_SOFT[w]||kwSupported(w,t.split(" ").map(function(x){return x.replace(/s$/,"")}))||new RegExp('
assert app.count(_old_pol)==1, app.count(_old_pol)
app = app.replace(_old_pol, _new_pol, 1)   # the polish step accepts a synonym of a caption word too

app = app.replace('    var d=fixCaptionSafe(it.description||"");',
 '    var d=fixCaptionSafe(it.description||"");\n    if(d.length>200)d=trimDesc(d,200);                     /* the Shutterstock description column stops at 200 characters */', 1)
# ---- 15) category terms, gated by the caption and appended after validation
_cat = open('bench/catterms_js.txt').read()
app = app.replace('function kwValidate(', _cat + 'function kwValidate(', 1)
_oldret = '  return kwPolish(out,[],desc);'
_newret = '  var pol=kwPolish(out,[],desc);\n  kwCatTerms(desc).forEach(function(w){if(pol.indexOf(w)<0&&!kwBanned(w))pol.push(w)});\n  return pol;'
app = app.replace(_oldret, _newret, 1)
# ---- 6) CSP hashes after the last edit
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
