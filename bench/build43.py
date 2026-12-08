import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. the process words he named are never keywords again: one filter inside kwClean, which every path uses
rep('function kwClean(kw){',
'''/* Words that describe the trade, not the photo. They are banned outright: a caption filler is not a keyword. */
var KW_BAN={};
["picture","pictures","image","images","photo","photos","photograph","photographs","photography","digital photography",
 "commercial photography","color image","colour image","high resolution","resolution","editorial","advertising","commercial",
 "composition","full frame","frame","detail","detail shot","close up shot","copy space","design","design object","simple",
 "clean","modern","craft","material","item","object","product","still life","isolated","background","studio shot",
 "studio light","studio lighting","artificial light","photo shoot","photo studio","macro detail","horizontal","front view",
 "indoor","sharp focus","fashion","concept","creative","visual","graphic","artistic","lifestyle","emotion","expression",
 "casual","everyday","people","person","human body part","clothing detail","body care","hand care","surface","pattern",
 "texture","soft lighting","close up portrait","natural light","daylight"].forEach(function(w){KW_BAN[w]=1});
function kwBanned(t){return !!KW_BAN[String(t||"").toLowerCase().replace(/\\s+/g," ").trim()]}
/* one meaning, one keyword: the longer phrase wins and the bare noun goes ("gold chain bracelet" beats "gold chain") */
function kwOverlapCap(kw){
  var out=[],list=(kw||[]).slice();
  list.forEach(function(k){
    var kk=" "+String(k).toLowerCase()+" ";
    var covered=list.some(function(o){if(o===k)return false;var oo=" "+String(o).toLowerCase()+" ";return oo.length>kk.length&&oo.indexOf(kk)>=0});
    if(!covered)out.push(k);
  });
  return out;
}
function kwGate(kw,vis){
  var V=(vis||[]).map(function(v){return String(v||"").toLowerCase().replace(/\\s+/g," ").trim()}).filter(Boolean);
  var heads={};
  V.forEach(function(v){heads[v]=1;var w=v.split(" ");if(w.length>1)heads[w[w.length-1]]=1});
  var out=[];
  (kw||[]).forEach(function(k){
    var t=String(k==null?"":k).toLowerCase().replace(/\\s+/g," ").trim();
    if(!t||kwBanned(t)||out.indexOf(t)>=0)return;
    if(V.indexOf(t)>=0)return out.push(t);
    var w=t.split(" ");
    if(w.length===1){
      if(heads[t]||KW_COLOR.test(t)||KW_MATERIAL.test(t))out.push(t);
      return;
    }
    if(!heads[w[w.length-1]])return;
    var ok=w.every(function(q){return V.some(function(v){return v.indexOf(q)>=0})});
    if(ok)out.push(t);
  });
  return out;
}
function kwClean(kw){''',
    'keyword ban')

rep('''    var t=String(x==null?"":x).toLowerCase().replace(/\\s+/g," ").trim();
    if(!t||seen[t])return;seen[t]=1;out.push(t);''',
'''    var t=String(x==null?"":x).toLowerCase().replace(/\\s+/g," ").trim();
    if(!t||seen[t]||kwBanned(t))return;seen[t]=1;out.push(t);''',
    'ban inside kwClean')

# 2. the top-up now builds only from what the photo shows: colour + item, material + item, and synonyms of the item
rep('var TOPUP_POOL=[',
'''/* Top-up from the photo itself: a colour or material the model listed, paired with an item it listed, and the
   everyday search synonym of that item. Never a process word, never something the photo does not show. */
var KW_SYN={
 "ring":["band","statement ring","finger ring","stacking ring"],
 "rings":["stacked rings","ring set","stacking rings"],
 "bracelet":["bangle","cuff bracelet","wrist band"],
 "bracelets":["stacked bracelets","bracelet set","bangles"],
 "bangle":["cuff bracelet","rigid bracelet","bangle bracelet"],
 "bangles":["stacked bangles","bangle set","cuff bracelets"],
 "necklace":["chain necklace","pendant","neck jewelry"],
 "chain":["chain necklace","link chain"],
 "earrings":["ear jewelry","drop earrings","stud earrings"],
 "pendant":["pendant necklace","charm"],
 "ring set":["stacked rings","ring stack"],
 "bracelet set":["stacked bracelets","bangle set"]
};
var KW_COLOR=/\\b(gold|golden|silver|rose gold|bronze|copper|black|white|grey|gray|beige|brown|red|pink|blue|green|yellow|purple|orange|ivory|cream|navy)\\b/;
var KW_MATERIAL=/\\b(satin|silk|denim|leather|lace|velvet|knit|linen|wool|metal|pearl|crystal|diamond|stone|enamel|beads?|rhinestone|wood|ceramic|glass)\\b/;
function kwFromPhoto(vis,desc){
  var out=[],seen={};
  function add(x){x=String(x||"").toLowerCase().replace(/\\s+/g," ").trim();if(!x||seen[x]||kwBanned(x))return;seen[x]=1;out.push(x)}
  var items=[];
  (vis||[]).forEach(function(v){
    var t=String(v||"").toLowerCase().trim();
    if(!t)return;
    add(t);
    var w=t.split(" ").filter(function(q){return q.length>2});
    var col=(t.match(KW_COLOR)||[])[0],mat=(t.match(KW_MATERIAL)||[])[0];
    var head=w.filter(function(q){return !KW_COLOR.test(q)&&!KW_MATERIAL.test(q)}).pop();
    if(head)items.push(head);
    if(col&&head)add(col+" "+head);
    if(mat&&head)add(mat+" "+head);
    if(KW_SYN[head])KW_SYN[head].forEach(add);
    if(head&&head.length>3&&!/s$/.test(head))add(head+"s");
  });
  var d=String(desc||"").toLowerCase();
  items.forEach(function(it){
    var col=(d.match(KW_COLOR)||[])[0],mat=(d.match(KW_MATERIAL)||[])[0];
    if(col)add(col+" "+it);
    if(mat)add(mat+" "+it);
    if(KW_SYN[it])KW_SYN[it].forEach(add);
  });
  return out;
}
var TOPUP_POOL=[''',
    'keyword source')

# 3. tailFill and the repair tail draw from the photo, not from a trade list
rep('''function tailFill(kw,cat){
  var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
  var list=(CAT_TAIL[cat]||[]).concat(GENERIC_TAIL);''',
'''function tailFill(kw,cat){
  var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
  var list=(CAT_TAIL[cat]||[]).concat(GENERIC_TAIL).filter(function(t){return !kwBanned(t)});''',
    'tailFill ban')

# 4. forty real keywords beat fifty with filler: the floor drops, the badge stays
rep('  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */',
    '  kw=kwGate(kw,vis);\n'
    '  if(kw.length<KW_MIN_OK)return null;                          /* under the real-keyword floor: retry, never save it empty */',
    'floor in normBatchEntry')
rep('var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50;',
    'var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50,KW_MIN_OK=10;   // 50 is the target; 40 real words beat 50 with filler',
    'kw floor constant')
rep('    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<BATCH_KW){skipped++;return}',
    '    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<KW_MIN_OK){skipped++;return}',
    'export floor')

# 5. the overlap cap runs after the list is built
rep('  return kwClean(kw).slice(0,PLATFORM.kwMax);\n}',
    '  return kwOverlapCap(kwClean(kw)).slice(0,PLATFORM.kwMax);\n}',
    'repair overlap cap')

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
