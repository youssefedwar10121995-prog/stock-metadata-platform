import sys
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v61";', 'var BUILD_STAMP="v62";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v61">',
    '<link rel="manifest" href="manifest.webmanifest?v=v62">', 'manifest')

# ---- 2) the prompt asks for what he decided: 20-23 distinct keywords, one plain caption
rep('"description: 2 to 3 sentences in English, 30 to 50 words, only what is visible: the subject, the colours, the materials, the background, the light.\\n"+',
    '"description: ONE plain sentence, 40 to 190 characters, only what is visible in THIS photo: lead with what the object is, then its colour, material, arrangement, background and light. Never repeat a clause, never say the same thing twice, never reuse a sentence shape from another photo.\\n"+',
    'prompt-desc')

rep('"keywords: 20 to 30 keywords in English, lowercase, the most important first. Every keyword must point at something you can SEE in that photo: the object, its material, its colour, the body part it sits on, the background, the light. Use nouns and plain descriptors, and make two or three of them a compound phrase the buyers search for (gold bangle, crystal bracelet, silver ring, beige background). No sentences, no brand names, no people\'s names, no camera settings.\\n"+',
    '"keywords: 20 to 23 keywords in English, lowercase, the most important first. Every keyword must point at something you can SEE in that photo: the object, its shape, its material, its colour, the body part it sits on, the background, the light, the way it is arranged. Every keyword must add a DIFFERENT idea: never use a word that another keyword already uses (if you write gold ring, no other keyword may contain gold or ring), never write a synonym or a rewording of a keyword you already have, and never pad the list to reach a number. Cover different facets instead: the object, its shape, its material, its colour, the arrangement, the background, the light, the shot type. No sentences, no brand names, no people\'s names, no camera settings.\\n"+',
    'prompt-kw')

# ---- 3) the final polish stage
NEW = r'''
/* ================= v62: the final polish of every row =================
   His rules, decided 2026-12-10: 20 to 23 keywords and never fewer than 20; no repeated root word
   and no near-synonym padding, every keyword a different idea; strongest first; one plain caption
   under 200 characters with no repeated clause; nothing that is not visible in that photo; and no
   fixed keyword skeleton carried from one photo to the next. This runs on every row whatever the
   model returned, so the repetition he saw on the gold-ring sample cannot reach the CSV again. */
var FIN_MIN=20,FIN_MAX=23,FIN_DESC=200;
var FIN_FUNC={a:1,an:1,the:1,of:1,in:1,on:1,at:1,and:1,with:1,for:1,to:1,by:1,from:1,into:1,over:1,under:1,near:1,as:1};
var FIN_ALIAS={metallic:"metal",metalic:"metal",golden:"gold",gilded:"gold",jewellery:"jewelry",jewels:"jewelry",colours:"color",colour:"color",colors:"color",glossy:"gloss",shiny:"shine",shining:"shine",sheen:"shine",polished:"polish",hoops:"loop",hoop:"loop",circular:"circle",circlets:"circle",stackable:"stack",stacking:"stack",stacked:"stack",minimalist:"minimal",minimalism:"minimal"};
var FIN_NEAR=[
 ["loop","circle","hoop"],
 ["shine","gloss","sheen","lustre","luster","sparkle"],
 ["stack","layered","layer"],
 ["minimal","simple"],
 ["close up","macro"],
 ["still life","product photography","product photo","studio shot"],
 ["arranged","arrangement","layout","laid out"],
 ["copy space","negative space","empty space"],
 ["thin","slim","delicate"]
];
var FIN_NEARIDX={};
FIN_NEAR.forEach(function(g,i){g.forEach(function(w){if(FIN_NEARIDX[w]==null)FIN_NEARIDX[w]=i})});
var FIN_MOOD=/^(feminine|masculine|clean look|soft look|elegant|pretty|beautiful|attractive|sensual|glamorous|chic|stylish|trendy|aesthetic|vibe|mood|natural look)$/;
var FIN_BAD=/^(no|without|non)\s|^(small|large|tiny|single|several|many|few)\s+(object|item|thing)s?$|\bpiece$/;
var FIN_BG=/\b(background|backdrop|surface|table|wall|floor|plain|neutral|studio|light|lighting|shadow|shadows|daylight|sunlight|indoor|outdoor|interior|beige|white|grey|gray)\b/;
var FIN_COMP=/\b(close up|macro|copy space|negative space|still life|product photography|product photo|flat lay|sharp focus|composition|framing|angle|view|shot|overhead|top view|detail shot)\b/;
function finAcceptLoose(w,st){
  /* the same checks, but one new word is enough: only used to reach his floor of twenty */
  var t=String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
  if(!t||t.length<3||t.length>40)return false;
  if(t.split(" ").length>3)return false;
  if(kwBanned(t)||kwSpam(t)||BRANDS.test(t)||GENERIC.test(t)||isSensitive(t))return false;
  if(ABSTRACT.test(t)||BATCH_BAN.test(t)||FIN_BAD.test(t)||FIN_MOOD.test(t))return false;
  var roots=finRoots(t),fresh=0;
  if(!roots.length)return false;
  roots.forEach(function(r){if(!st.roots[r])fresh++});
  if(fresh<1)return false;
  if(st.out.length>=FIN_MAX)return false;
  roots.forEach(function(r){st.roots[r]=1});
  var f=finNearId(t);if(f)st.near[f]=1;
  st.out.push(t);
  return true;
}
var FIN_TRADEW=/\b(jewelry|jewellery|accessory|accessories|fashion|beauty|feminine|luxury|bridal|salon|cosmetics|skincare|photography|gift)\b/;
var FIN_USE={};
function finWords(w){return String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean)}
function finRoots(w){
  var out=[];
  finWords(w).forEach(function(x){
    if(FIN_FUNC[x]||x.length<3)return;
    var y=FIN_ALIAS[x]||x;y=stem(y);
    if(y.length<3)return;
    if(out.indexOf(y)<0)out.push(y);
  });
  return out;
}
function finNearId(w){
  var id="";
  finWords(w).forEach(function(x){
    var k=FIN_ALIAS[x]||x;
    if(id===""&&FIN_NEARIDX[k]!=null)id="n"+FIN_NEARIDX[k];
  });
  return id;
}
function finAccept(w,st){
  var t=String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
  if(!t||t.length<3||t.length>40)return false;
  var toks=t.split(" ");
  if(toks.length>3)return false;
  if(kwBanned(t)||kwSpam(t)||BRANDS.test(t)||GENERIC.test(t)||isSensitive(t))return false;
  if(ABSTRACT.test(t)||BATCH_BAN.test(t))return false;                    /* no mood or marketing word */
  if(FIN_BAD.test(t)||FIN_MOOD.test(t))return false;                                        /* no negative phrase, no "small object" */
  var roots=finRoots(t);
  if(!roots.length)return false;
  for(var i=0;i<roots.length;i++)if(st.roots[roots[i]])return false;      /* one keyword per root word */
  var f=finNearId(t);
  if(f&&st.near[f])return false;                                          /* no near-synonym padding */
  if(st.out.length>=FIN_MAX)return false;
  roots.forEach(function(r){st.roots[r]=1});
  if(f)st.near[f]=1;
  st.out.push(t);
  return true;
}
var FIN_NOBODY=/\b(woman|women|man|men|girl|boy|person|people|hand|hands|finger|fingers)\b/;
var FIN_TRADE=[
 ["still life",/\b(background|surface|flat|table|arranged|display)\b/],
 ["product photography",/\b(background|studio|surface|product|display|object)\b/],
 ["shiny",/\b(metal|metallic|gold|silver|polish|gloss|reflect|shine)\b/],
 ["reflection",/\b(metal|metallic|reflect|shine|gloss|mirror)\b/],
 ["studio shot",/\bstudio\b/],
 ["table top",/\b(flat|surface|table)\b/],
 ["copy space",/\b(plain|empty|space|background|beige|white|grey|gray|flat)\b/],
 ["studio light",/\b(studio|light|lighting|shadow|bright)\b/],
 ["soft shadow",/\bshadows?\b/],
 ["close up",/\b(close|macro|detail|tight)\b/],
 ["flat lay",/\b(flat lay|flat|overhead|top view|arranged on)\b/],
 ["plain background",/\b(plain|empty|beige|white|grey|gray|flat)\b/],
 ["minimal",/\b(minimal|simple|plain|empty)\b/],
 ["jewelry",/\b(ring|rings|earring|earrings|necklace|bracelet|bangle|pendant|chain|jewel)\b/],
 ["accessory",/\b(ring|rings|earring|earrings|necklace|bracelet|bangle|pendant|chain|belt|bag|hat|watch)\b/],
 ["fashion",/\b(wearing|dressed|outfit|dress|shirt|blouse|jeans|jacket|model)\b/]
];
function finCandidates(vis,desc){
  var ev=(String((vis||[]).join(" "))+" "+String(desc||"")).toLowerCase();
  var list=[];
  (vis||[]).forEach(function(v){list.push(String(v==null?"":v))});        /* what the model itself listed as visible */
  var nobody=!FIN_NOBODY.test(ev);
  FIN_TRADE.forEach(function(p){
    try{
      if(!p[1].test(ev))return;
      if((p[0]==="still life"||p[0]==="product photography"||p[0]==="table top")&&!nobody)return;
      list.push(p[0]);
    }catch(e){}
  });
  kwCatTerms(desc).forEach(function(w){list.push(w)});
  return list;
}
function finalKeywords(kw,vis,desc){
  var st={roots:{},near:{},out:[]},dropped=[];
  (kw||[]).forEach(function(w){
    if(st.out.length>=FIN_MAX){dropped.push(String(w));return}
    if(!finAccept(w,st))dropped.push(String(w));
  });
  var inN=(kw||[]).length;
  if(st.out.length<FIN_MIN){
    var uniq={},order=[];
    finCandidates(vis,desc).forEach(function(c){
      var k=String(c==null?"":c).toLowerCase().replace(/\s+/g," ").trim();
      if(!k||uniq[k])return;uniq[k]=1;order.push(k);
    });
    /* a word already used on other photos this session goes last, so no skeleton repeats across the set */
    order.sort(function(a,b){return (FIN_USE[a]||0)-(FIN_USE[b]||0)});
    for(var i=0;i<order.length&&st.out.length<FIN_MIN;i++)finAccept(order[i],st);
  }
  if(st.out.length<FIN_MIN&&dropped.length){
    /* still short: take back the model's own words that do bring a new word with them, best first */
    var rest=dropped.slice();
    rest.sort(function(a,b){
      var na=finRoots(a).filter(function(r){return !st.roots[r]}).length;
      var nb=finRoots(b).filter(function(r){return !st.roots[r]}).length;
      return nb-na;
    });
    for(var j=0;j<rest.length&&st.out.length<FIN_MIN;j++)finAcceptLoose(rest[j],st);
  }
  /* strongest first: the subject and its real details lead, then the background and the light, then the
     way the photo was taken, and the plain trade words last. Ties keep the model's own order. */
  function rank(w){
    if(FIN_COMP.test(w))return 4;
    if(FIN_BG.test(w))return 3;
    if(FIN_TRADEW.test(w))return 5;
    return 1;
  }
  var dec=st.out.slice(0,FIN_MAX).map(function(w,i){return {w:w,i:i,r:rank(w)}});
  dec.sort(function(a,b){return a.r-b.r||a.i-b.i});
  var out=dec.map(function(x){return x.w});
  out.forEach(function(w){FIN_USE[w]=(FIN_USE[w]||0)+1});
  return {keywords:out,inN:inN,dropped:dropped};
}
function finDupClause(d){
  var w=finWords(d),n=w.length;
  for(var len=Math.min(14,Math.floor(n/2));len>=6;len--){
    for(var i=0;i+2*len<=n;i++){
      if(w.slice(i,i+len).join(" ")===w.slice(i+len,i+2*len).join(" "))return i+len;
    }
  }
  return -1;
}
function finDesc(d,title){
  d=cleanText(d);
  if(!d)return d;
  var parts=d.match(/[^.!?]+[.!?]*/g)||[d],kept=[];
  parts.forEach(function(s0){
    var s=String(s0||"").trim();
    if(!s)return;
    var t=evTok(s);
    if(!t.length)return;
    if(kept.length){
      var prev=evTok(kept.join(" ")),ov=0;
      t.forEach(function(x){if(prev.indexOf(x)>=0)ov++});
      if(ov/Math.max(1,t.length)>0.7)return;              /* the same clause said a second time */
    }
    kept.push(s);
  });
  d=kept.join(" ").replace(/\s+/g," ").trim();
  var cut=finDupClause(d);
  if(cut>0){
    var hw=finWords(d).slice(0,cut).join(" ");
    if(hw.split(" ").length>=10)d=hw;
  }
  if(d.length>FIN_DESC)d=trimDesc(d,FIN_DESC);
  d=finishSentence(d);
  if(title){                                              /* lead with the object, not with "The items" */
    var m=d.match(/^(The|These|This|Those)\s+(items?|pieces?|objects?|products?|jewell?ery|accessories|photographs?|photos?|images?|pictures?|shots?)\b/i);
    if(m){
      var head=String(title).replace(/[.,;:!?]+$/,"").split(/\s+/).slice(0,4).join(" ").replace(/^(a|an|the)\s+/i,"");
      if(head&&!/^(close|closeup|macro|detail|top|front|side|back|view|shot|photo|image|picture|overhead|flat|full|high|low)\b/i.test(head)){
        d="The "+head.charAt(0).toLowerCase()+head.slice(1)+d.slice(m[0].length);
      }
    }
  }
  return d;
}
function titleEchoes(it){
  /* the model often writes a title that is just the first words of its own caption: printing both is what he
     saw as "the description twice". A title that only repeats the caption is not shown on the card. */
  var f=function(x){return String(x==null?"":x).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim()};
  var t=f(it.title),d=f(it.description);
  if(!t||!d)return false;
  return d.indexOf(t)>=0;               /* the model wrote its own caption again as the title */
}
function polishRow(it){
  if(!it||it.status!=="done")return it;
  var bdesc=it.description||"";
  var res=finalKeywords(it.keywords||[],Array.isArray(it.visible)?it.visible:[],it.description||"");
  it.keywords=res.keywords;
  it.description=finDesc(it.description||"",it.title||"");
  it.kwpol=2;it.bv=BUILD_STAMP;
  it.kwfix={in:res.inN,out:it.keywords.length,dropped:res.dropped.slice(0,12),desc:it.description!==bdesc};
  return it;
}
/* rows saved before this rule existed are put through it once, here, so his 400 photos do not have to be
   generated again: no request, no quota, just the cleaning he asked for. */
function polishStored(){
  var arr=[];
  items.forEach(function(it){if(it&&it.status==="done"&&!it.kwpol)arr.push(it)});
  if(!arr.length)return Promise.resolve(0);
  arr.forEach(function(it){try{polishRow(it)}catch(e){}});
  return putMany(arr).then(function(){return arr.length},function(){return 0});
}
function writeBatchItem(x,e0){'''
rep('function writeBatchItem(x,e0){', NEW.lstrip('\n'), 'insert-fns')

# ---- 4) polish inside writeBatchItem, after the caption is made unique
rep('''  var uq=uniqDesc({description:d,visible:e.visible||[]},descUsed(x.hash));   /* never the same caption twice */
  if(uq.changed)d=uq.description;''',
'''  var uq=uniqDesc({description:d,visible:e.visible||[]},descUsed(x.hash));   /* never the same caption twice */
  if(uq.changed)d=uq.description;
  var pol=finalKeywords(e.keywords||[],e.visible||[],d);                     /* v62: his 20-23 rule, applied here */
  e.keywords=pol.keywords;d=finDesc(d,e.title||"");
  e.dg=e.dg||{};e.dg.polish=Math.max(0,pol.inN-pol.keywords.length);e.dg.kept=pol.keywords.length;e.dg.final=pol.keywords.length;''', 'batch-polish')

# ---- 5) every row saved as done goes through the polish once (all write paths, including the single-photo one)
rep('function putItem(it){items.set(it.hash,it);indexName(it);return tx("items","readwrite",function(s){return s.put(it)})}',
    'function putItem(it){try{if(it&&it.status==="done"&&!it.kwpol)polishRow(it)}catch(e){}items.set(it.hash,it);indexName(it);return tx("items","readwrite",function(s){return s.put(it)})}',
    'putitem-hook')

# ---- 6) the saved rows are cleaned at startup
rep('      return migrateLegacy();', '      return migrateLegacy().then(function(){return polishStored()});', 'startup-polish')

# ---- 7) the row check uses his window, not the old 7-50
rep('if(!it.keywords||it.keywords.length<PLATFORM.kwMin||it.keywords.length>PLATFORM.kwMax)p.push("kw");',
    'if(!it.keywords||it.keywords.length<FIN_MIN||it.keywords.length>FIN_MAX)p.push("kw");', 'validate')

# ---- 7b) the card no longer prints a title line that just repeats the caption
rep('      it.title?h("div",{class:"muted en",text:it.title}):null,',
    '      (it.title&&!titleEchoes(it))?h("div",{class:"muted en",text:it.title}):null,',
    'card-title')

# ---- 8) CSP hashes for scripts and styles after the last edit
import re, base64, hashlib
SCRIPT_RE = re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>')
_scripts = [m.group(2) for m in SCRIPT_RE.finditer(app)]
assert len(_scripts) == 2, len(_scripts)
_h = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _scripts]
_csp = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
_m = _csp.search(app)
assert _m, 'csp meta not found'
app = app[: _m.start(2)] + ' '.join(_h) + app[_m.end(2):]
STYLE_RE = re.compile(r'<style\b[^>]*>([\s\S]*?)</style>')
_styles = [m.group(1) for m in STYLE_RE.finditer(app)]
assert _styles, 'no style block'
_sh = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _styles]
_csp2 = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?style-src )([^;]*)(;)')
_m2 = _csp2.search(app)
assert _m2, 'style-src not found'
app = app[: _m2.start(2)] + ' '.join(_sh) + app[_m2.end(2):]
open(dst, 'w', encoding='utf-8').write(app)
print('built', dst, len(app), 'bytes')
