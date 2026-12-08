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
PIECE = r'''/* what a keyword is allowed to say. Composition words are free, category words are free,
   and everything else has to be a word the caption or the visible list already carries: no invented shape,
   no invented closure, no invented metal finish, no quality verdict. */
var KW_GROUP=[
 ["front view","top view","side view","back view","overhead view","flat lay"],   /* one camera angle */
 ["horizontal","vertical"],                                                      /* one orientation */
 ["round bangle","oval bangle","square bangle"],                                 /* one shape */
 ["open bangle","hinged bangle","closed bangle"],                                /* one closure */
 ["cuff bracelet","rigid bracelet","bangle bracelet"],                           /* one type claim */
 ["stacked bangles","stacking bangles","bangle stack","stacking bracelet","wrist stack"]
];
var KW_BASE=[["jewelry",3],["jewellery",3],["bangle",3],["bracelet",3],["finish",3],["polish",3],
 ["metallic",3],["gloss",3],["shine",3],["top",1],["background",1],["close",1],["stack",1]];
var KW_PIECE=[
 ["gold tone",/\bgold(en)?\b/],["gold plated",/\bgold(en)?\b/],["gold jewelry",/\bgold(en)?\b/],
 ["polished metal",/\b(gold|metal|silver|steel)\b/],["brushed metal",/\b(gold|metal|silver|steel)\b/],
 ["metallic finish",/\b(gold|metal|silver|steel)\b/],["faceted crystal",/\bcrystal\b/],["crystal inlay",/\bcrystal\b/],
 ["gemstone setting",/\b(crystal|gem|stone|diamond)\b/],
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
 ["bangle set",/\bbangle/],["bangle bracelet",/\bbangle/],["cuff bracelet",/\b(bangle|bracelet)/],
 ["rigid bracelet",/\b(bangle|bracelet)/],["stacked bangles",/\bstack/],["stacking bangles",/\bstack/],
 ["bangle stack",/\bbangle/],["stacking bracelet",/\bstack/],["wrist jewelry",/\bwrist/],
 ["polished finish",/\b(gold|metal|silver|steel)\b/],["smooth finish",/\b(gold|metal|silver|steel)\b/],
 ["high polish",/\b(gold|metal|silver|steel)\b/],["luxury jewelry",/\b(bangle|bracelet|ring|necklace|earring|pendant|jewel)/]
];
function kwPieceWords(vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase(),out=[];
  KW_PIECE.forEach(function(p){if(p[1].test(t))out.push(p[0])});
  return out;
}
var KW_PAIR=[["hands","hand"],["wrists","wrist"],["fingers","finger"],["bracelets","bracelet"],["bangles","bangle"],
 ["cuffs","cuff"],["rings","ring"],["earrings","earring"],["necklaces","necklace"],["stones","stone"]];
var KW_SOFT={"soft":1,"dark":1,"light":1,"deep":1,"bright":1,"studio":1,"shot":1,"close":1,"up":1,"copy":1,
 "space":1,"still":1,"life":1,"isolated":1,"photography":1,"detail":1,"sharp":1,"focus":1,"texture":1,"reflection":1,
 "indoor":1,"horizontal":1,"vertical":1,"view":1,"front":1,"top":1,"side":1,"back":1,"overhead":1,"flat":1,"lay":1,
 "jewelry":1,"jewellery":1,"accessory":1,"bangle":1,"bracelet":1,"hand":1,"wrist":1,"gold":1,"golden":1,
 "stacked":1,"stacking":1,"stack":1,"lighting":1,"black":1,"sleeve":1,"grey":1,"gray":1,"long":1,"sleeved":1};
function kwPolish(kw,vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase().replace(/\s+/g," ");
  var pool=(kw||[]).map(function(k){return String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var seen={},out=[];
  pool.forEach(function(k){
    if(kwBanned(k))return;
    KW_PAIR.forEach(function(p){
      if(new RegExp("\\b"+p[0]+"\\b").test(t))return;             /* more than one in the photo: plural is true */
      k=k.replace(new RegExp("\\b"+p[0]+"\\b","g"),p[1]);         /* one only: say it in the singular */
    });
    if(!k||seen[k])return;
    if(!k.split(" ").every(function(w){return KW_SOFT[w]||new RegExp("\\b"+w+"\\b").test(t)}))return;
    seen[k]=1;out.push(k);
  });
  var used={};
  out=out.filter(function(k){
    for(var i=0;i<KW_GROUP.length;i++){
      if(KW_GROUP[i].indexOf(k)<0)continue;
      if(used["g"+i])return false;                                /* one per group: angle, orientation, shape, closure, type */
      used["g"+i]=1;
    }
    return true;
  });
  var cnt={};
  return out.filter(function(k){
    var w=k.split(" ");
    for(var i=0;i<KW_BASE.length;i++){
      if(w.map(function(x){return x.replace(/s$/,"")}).indexOf(KW_BASE[i][0])<0)continue;
      cnt[KW_BASE[i][0]]=(cnt[KW_BASE[i][0]]||0)+1;
      if(cnt[KW_BASE[i][0]]>KW_BASE[i][1])return false;           /* no base word takes over the row */
    }
    return true;
  });
}
function kwBuild(base,vis,desc){
  var cand=(base||[]).slice();
  [kwFromPhoto(vis,desc),kwPieceWords(vis,desc),Object.keys(KW_OK)].forEach(function(list){
    (list||[]).forEach(function(k){cand.push(k)});
  });
  return kwPolish(cand,vis,desc).slice(0,PLATFORM.kwMax);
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
