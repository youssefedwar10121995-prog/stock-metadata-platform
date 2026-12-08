import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

rep('function kwClean(kw){',
r'''/* ---------- keywords that mean something ----------
   The model fills with trade words. A hard list, in code, removes the ones that name nothing a buyer would
   search for, and a coverage rule keeps only words that trace back to what the photo shows. The rest of the
   fifty comes from synonyms and variants of those same visible things, never from filler. */
var KW_BAN={};
["picture","pictures","image","images","high resolution","resolution","color image","colour image","editorial",
 "advertising","commercial","composition","full frame","frame","detail shot","macro detail","digital photography",
 "commercial photography","design object","craft","material","simple","clean","modern","design","item","items",
 "object","objects","background","photo shoot","photo studio","artificial light","unknown","none","n a"].forEach(function(w){KW_BAN[w]=1});
var KW_OK={};
["studio shot","close up","still life","isolated","copy space","photography","detail","front view","top view",
 "side view","horizontal","vertical","sharp focus","soft light","studio lighting","indoor","outdoor","texture",
 "metallic","reflection","pattern","close up shot","flat lay","overhead view","soft shadow","high key","low key",
 "jewelry","jewellery","accessory","luxury","elegant","minimalist","e-commerce","product shot","commercial use",
 "beauty","fashion","style","elegance","glamour","wealth","gift","wedding","engagement","anniversary","self care",
 "skin care","manicure","pedicure","cosmetics","makeup","portrait","close-up","detail","shine","gloss","polish",
 "craftsmanship","handmade","ornate","delicate","statement piece","fine jewelry","costume jewelry"].forEach(function(w){KW_OK[w]=1});
function kwBanned(t){return !!KW_BAN[String(t||"").toLowerCase().replace(/\s+/g," ").trim()]}
var KW_COLOR=/\b(gold|golden|gold tone|gold plated|silver|rose gold|bronze|copper|black|white|grey|gray|beige|brown|red|pink|blue|green|yellow|purple|orange|ivory|cream|navy)\b/;
var KW_MATERIAL=/\b(satin|silk|denim|leather|lace|velvet|knit|linen|wool|metal|pearl|pearls|crystal|diamond|stone|stones|enamel|beads?|rhinestone|wood|ceramic|glass|rhodium|sterling)\b/;
var KW_SYN={
 "ring":["band ring","statement ring","finger ring","stacking ring","gold ring","jewelry ring"],
 "rings":["stacked rings","ring set","stacking rings","ring stack","multiple rings"],
 "bracelet":["bangle","cuff bracelet","wrist band","chain bracelet"],
 "bracelets":["stacked bracelets","bracelet set","bangle set","wrist stack"],
 "bangle":["bangle bracelet","cuff bracelet","rigid bracelet","gold tone bangle","crystal bangle"],
 "bangles":["stacked bangles","bangle set","cuff bracelets","rigid bracelets"],
 "necklace":["chain necklace","pendant necklace","neck jewelry","layered necklace"],
 "chain":["chain necklace","link chain","gold chain","fine chain"],
 "earrings":["ear jewelry","drop earrings","stud earrings","hoop earrings"],
 "pendant":["pendant necklace","charm pendant","small pendant"],
 "hand":["hand jewelry","fingers","wrist","manicure","hand model"],
 "wrist":["hand jewelry","bracelet wrist","wrist stack"],
 "top":["shirt","long sleeved top","fabric","clothing"],
 "background":["backdrop","plain background","neutral background"],
 "beige background":["neutral background","plain backdrop","soft beige background"],
 "grey background":["neutral background","plain backdrop","soft grey background"],
 "black top":["black shirt","dark clothing","black fabric"]
};
function kwFromPhoto(vis,desc){
  var out=[],seen={};
  function add(x){x=String(x||"").toLowerCase().replace(/\s+/g," ").trim();if(!x||seen[x]||kwBanned(x))return;seen[x]=1;out.push(x)}
  (vis||[]).forEach(function(v){
    var t=String(v||"").toLowerCase().trim();if(!t)return;
    add(t);
    var w=t.split(" ").filter(function(q){return q.length>2});
    var col=(t.match(KW_COLOR)||[])[0],mat=(t.match(KW_MATERIAL)||[])[0];
    var head=w.filter(function(q){return !KW_COLOR.test(q)&&!KW_MATERIAL.test(q)}).pop();
    if(col&&head)add(col+" "+head);
    if(mat&&head)add(mat+" "+head);
    if(head&&KW_SYN[head])KW_SYN[head].forEach(add);
    if(head&&head.length>3&&!/s$/.test(head)&&!/^(background|light|backdrop)$/.test(head))add(head+"s");
  });
  Object.keys(KW_SYN).forEach(function(k){if(seen[k])KW_SYN[k].forEach(add)});
  return out;
}
function kwGate(kw,vis){
  var V=(vis||[]).map(function(v){return String(v||"").toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var heads={};
  V.forEach(function(v){heads[v]=1;heads[v.replace(/s$/,"")]=1;var w=v.split(" ");if(w.length>1){heads[w[w.length-1]]=1;heads[w[w.length-1].replace(/s$/,"")]=1}});
  var out=[];
  (kw||[]).forEach(function(k){
    var t=String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim();
    if(!t||kwBanned(t)||out.indexOf(t)>=0)return;
    if(KW_OK[t]||V.indexOf(t)>=0)return out.push(t);
    var w=t.split(" ");
    if(w.length===1){if(heads[t]||KW_COLOR.test(t)||KW_MATERIAL.test(t))out.push(t);return}
    if(!heads[w[w.length-1]])return;
    if(w.every(function(q){return V.some(function(v){return v.indexOf(q)>=0})}))out.push(t);
  });
  return out;
}
function kwTopUp(kw,vis,desc){
  var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
  kwFromPhoto(vis,desc).forEach(function(k){if(kw.length<BATCH_KW&&!seen[k]){seen[k]=1;kw.push(k)}});
  Object.keys(KW_OK).forEach(function(k){if(kw.length<BATCH_KW&&!seen[k]){seen[k]=1;kw.push(k)}});
  return kw;
}
function kwOverlapCap(kw,vis){
  var V=(vis||[]).map(function(v){return String(v||"").toLowerCase().replace(/\s+/g," ").trim()});
  var list=(kw||[]).slice(),out=[];
  list.forEach(function(k){
    if(V.indexOf(String(k).toLowerCase())>=0)return out.push(k);   /* a thing the photo shows is never redundant */
    var kk=" "+String(k).toLowerCase()+" ";
    var covered=list.some(function(o){if(o===k)return false;var oo=" "+String(o).toLowerCase()+" ";return oo.length>kk.length&&oo.indexOf(kk)>=0});
    if(!covered)out.push(k);
  });
  return out;
}
function kwClean(kw){''',
    'keyword rules')

rep('''    var t=String(x==null?"":x).toLowerCase().replace(/\\s+/g," ").trim();
    if(!t||seen[t])return;seen[t]=1;out.push(t);''',
'''    var t=String(x==null?"":x).toLowerCase().replace(/\\s+/g," ").trim();
    if(!t||seen[t]||kwBanned(t))return;seen[t]=1;out.push(t);''',
    'ban inside kwClean')

rep('''  kw=kwClean(batchTopUp(kw,vis,d,cats[0]));                      /* never below 50: words that fit the photo */
  kw=kwClean(suffixCollapse(collapseFamilies(kw))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d,cats[0]))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(batchTopUp(kw,vis,d,cats[0])).slice(0,PLATFORM.kwMax);
  if(!kw.length)return null;                                  /* nothing usable: let the run retry this photo */
  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */''',
'''  var core=kwClean(kwGate(kw,vis));                              /* the model's own words stay, uncapped, first */
  var extra=kwClean(kwTopUp(core.slice(),vis,d)).filter(function(k){return core.indexOf(k)<0});   /* synonyms + allowed stock */
  kw=kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis))).slice(0,PLATFORM.kwMax);
  if(!kw.length)return null;                                  /* only an answer with no words at all goes to salvage */''',
    'real words first')

rep('''  kw=kwClean(batchTopUp(kw,vis,d,cat));
  kw=kwClean(suffixCollapse(collapseFamilies(kw))).slice(0,PLATFORM.kwMax);
  for(var i=0;i<3&&kw.length<BATCH_KW;i++)kw=kwClean(batchTopUp(kw,vis,d,cat)).slice(0,PLATFORM.kwMax);''',
'''  kw=kwOverlapCap(kwClean(kwGate(kw,vis)));                      /* the real words, filtered */
  kw=kwClean(kwTopUp(kw,vis,d));                                 /* synonyms + allowed stock words */
  kw=kwClean(suffixCollapse(collapseFamilies(kw))).slice(0,PLATFORM.kwMax);''',
    'repair path order')
rep('  return kwClean(kw).slice(0,PLATFORM.kwMax);\n}',
    '  return kwOverlapCap(kwClean(kw)).slice(0,PLATFORM.kwMax);\n}',
    'repair path gate')

rep('    e.keywords=repairRowKw({keywords:[],description:e.description,visible:(batchVis(e0)||[]),categories:e.categories});',
    '    e.keywords=repairRowKw({keywords:(e0&&e0.keywords)||[],description:e.description,visible:(batchVis(e0)||[]),categories:e.categories});',
    'salvage keeps real keywords')
rep('var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50;',
    'var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50,KW_MIN_OK=15;   // 50 is the target, never with filler; 15 real is the floor',
    'kw floor')

rep('    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<BATCH_KW){skipped++;return}',
    '    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<KW_MIN_OK){skipped++;return}',
    'export floor')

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
