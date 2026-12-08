import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    assert app.count(old) == 1, (label, app.count(old))
    app = app.replace(old, new)

# ---- 1) the allowed stock: composition words only. No trade jargon, no invented props.
i = app.index('var KW_OK={};')
tail = '.forEach(function(w){KW_OK[w]=1});'
j = app.index(tail, i) + len(tail)
app = app[:i] + '''var KW_OK={};
["studio shot","close up","close up shot","still life","isolated","copy space","photography","detail",
 "sharp focus","soft light","studio lighting","indoor","texture","reflection","front view","top view",
 "side view","overhead view","flat lay","horizontal","vertical"].forEach(function(w){KW_OK[w]=1});''' + app[j:]

# ---- 2) words about the piece itself, each one only when the photo shows what it needs
PIECE = r'''var KW_PIECE=[
 ["gold tone",/\bgold(en)?\b/],["gold plated",/\bgold(en)?\b/],
 ["polished metal",/\b(gold|metal|silver|steel)\b/],["brushed metal",/\b(gold|metal|silver|steel)\b/],
 ["metallic finish",/\b(gold|metal|silver|steel)\b/],["metallic",/\b(gold|metal|silver|steel)\b/],
 ["shine",/\b(gold|metal|crystal|polished)\b/],["gloss",/\b(gold|metal|crystal|polished)\b/],
 ["faceted crystal",/\bcrystal\b/],["crystal inlay",/\bcrystal\b/],["gemstone setting",/\b(crystal|gem|stone|diamond)\b/],
 ["classic jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["elegant jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["minimalist jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["statement jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["handmade style",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["jewelry gift",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["everyday jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["fine jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["accessory",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/],
 ["round bangle",/\bbangle/],["oval bangle",/\bbangle/],["open bangle",/\bbangle/],["hinged bangle",/\bbangle/],
 ["bangle set",/\bbangle/],["bangle bracelet",/\bbangle/],
 ["cuff bracelet",/\b(bangle|bracelet)/],["rigid bracelet",/\b(bangle|bracelet)/],
 ["stacked bangles",/\bstack/],["stacking bangles",/\bstack/],["bangle stack",/\bbangle/],
 ["stacking bracelet",/\bstack/],["wrist jewelry",/\bwrist/],["cuff bangle",/\bbangle/],
 ["polished finish",/\b(gold|metal|silver|steel)\b/],
 ["smooth finish",/\b(gold|metal|silver|steel)\b/],["high polish",/\b(gold|metal|silver|steel)\b/],
 ["luxury jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/]
];
function kwPieceWords(vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase(),out=[];
  KW_PIECE.forEach(function(p){if(p[1].test(t))out.push(p[0])});
  return out;
}
function kwBuild(base,vis,desc){
  var cand=(base||[]).slice();
  [kwFromPhoto(vis,desc),kwPieceWords(vis,desc),Object.keys(KW_OK)].forEach(function(list){
    (list||[]).forEach(function(k){cand.push(k)});
  });
  return kwPolish(cand,vis,desc).slice(0,PLATFORM.kwMax);   /* real words first, nothing invented, one angle */
}
var KW_ANGLE=["front view","top view","side view","back view","overhead view","flat lay","angled view"];
var KW_ORIENT=["horizontal","vertical"];
var KW_PAIR=[["hands","hand"],["wrists","wrist"],["fingers","finger"],["bracelets","bracelet"],["bangles","bangle"],
 ["cuffs","cuff"],["rings","ring"],["earrings","earring"],["necklaces","necklace"],["stones","stone"]];
var KW_SOFT={"soft":1,"dark":1,"light":1,"deep":1,"bright":1,"studio":1,"shot":1,"close":1,"up":1,"copy":1,
 "space":1,"still":1,"life":1,"isolated":1,"photography":1,"detail":1,"sharp":1,"focus":1,"texture":1,"reflection":1,
 "indoor":1,"horizontal":1,"vertical":1,"view":1,"front":1,"top":1,"side":1,"back":1,"overhead":1,"flat":1,"lay":1,
 "tone":1,"plated":1,"polished":1,"brushed":1,"metallic":1,"finish":1,"shine":1,"gloss":1,
 "jewelry":1,"jewellery":1,"classic":1,"elegant":1,"minimalist":1,"statement":1,"handmade":1,"style":1,"gift":1,
 "everyday":1,"fine":1,"costume":1,"accessory":1,"round":1,"oval":1,"open":1,"hinged":1,"set":1,
 "stacked":1,"stacking":1,"stack":1,
 "bracelet":1,"cuff":1,"rigid":1,"luxury":1,"wide":1,"thin":1,"smooth":1,"high":1,"polish":1,"wrist":1,"hand":1};
function kwPolish(kw,vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase().replace(/\s+/g," ");
  var pool=(kw||[]).map(function(k){return String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var out=[],seen={},angle=false,orient=false;
  pool.forEach(function(k){
    if(kwBanned(k))return;
    KW_PAIR.forEach(function(p){
      if(new RegExp("\\b"+p[0]+"\\b").test(t))return;             /* the photo shows more than one: plural is true */
      k=k.replace(new RegExp("\\b"+p[0]+"\\b","g"),p[1]);         /* one only: say it in the singular */
    });
    if(!k||seen[k])return;
    if(KW_ANGLE.indexOf(k)>=0){if(angle)return;angle=true}        /* one camera angle, the first one said */
    if(KW_ORIENT.indexOf(k)>=0){if(orient)return;orient=true}
    var ok=k.split(" ").every(function(w){return KW_SOFT[w]||new RegExp("\\b"+w+"\\b").test(t)});   /* nothing invented */
    if(!ok)return;
    seen[k]=1;out.push(k);
  });
  return out;
}
'''
rep('function kwTopUp(kw,vis,desc){', PIECE + 'function kwTopUp(kw,vis,desc){', 'piece words + polish')

# ---- 3) the stock top-up uses the piece words first
rep('''  Object.keys(KW_OK).forEach(function(k){if(kw.length<BATCH_KW&&!seen[k]){seen[k]=1;kw.push(k)}});''',
'''  kwPieceWords(vis,desc).forEach(function(k){if(kw.length<BATCH_KW&&!seen[k]){seen[k]=1;kw.push(k)}});
  Object.keys(KW_OK).forEach(function(k){if(kw.length<BATCH_KW&&!seen[k]){seen[k]=1;kw.push(k)}});''', 'topUp piece words')

# ---- 4) every row goes through the polish, on the way in and on the repair pass
rep('  kw=kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis))).slice(0,PLATFORM.kwMax);',
    '''  var k1=kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis)));
  kw=kwBuild(k1,vis,d);''',
    'normBatchEntry polish then top-up')

a = app.index('function repairRowKw(it){')
b = app.index('{', a); depth = 0; k = b
while True:
    if app[k] == '{': depth += 1
    elif app[k] == '}':
        depth -= 1
        if depth == 0: break
    k += 1
app = app[:a] + '''function repairRowKw(it){
  var vis=(it.visible||[]),d=it.description||"";
  var kw=kwClean(it.keywords||[]);
  var core=kwClean(kwGate(kw,vis));                              /* the real words, filtered, never cut for length */
  var extra=kwClean(kwTopUp(core.slice(),vis,d)).filter(function(k){return core.indexOf(k)<0});
  var k1=kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis)));
  return kwBuild(k1,vis,d);
}''' + app[k+1:]

# ---- 5) CSP hashes after the last edit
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
