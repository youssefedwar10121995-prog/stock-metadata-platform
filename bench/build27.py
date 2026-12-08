import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. the top-up list
start = app.index('var TOPUP_POOL=[')
end = app.index('];', start) + 2
NEW_POOL = r'''var TOPUP_POOL=[
  /* the photo's own subject first */
  ["portrait",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["adult",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["indoor",/\b(studio|background|backdrop|wall|room|window|light|interior)\b/],
  ["outdoor",/\b(outdoor|outside|street|sky|field|beach|garden|park|mountain|forest)\b/],
  ["skin texture",/\b(skin|face|lips|cheek|close up|close-up|macro|beauty)\b/],
  ["skin close up",/\b(close up|close-up|macro|detail)\b/],
  ["complexion",/\b(skin|face|lips|cheek|complexion)\b/],
  ["facial feature",/\b(face|lips|eyes|eye|nose|mouth|eyebrow|cheek|chin)\b/],
  ["natural beauty",/\b(woman|women|girl|makeup|lips|skin|natural)\b/],
  ["beauty routine",/\b(makeup|lips|lipstick|skin|cosmetic|skincare)\b/],
  ["cosmetic product",/\b(lipstick|lip gloss|gloss|makeup|blush|foundation|eyeshadow|mascara)\b/],
  ["makeup detail",/\b(makeup|lipstick|lips|blush|eyeshadow)\b/],
  ["lip gloss",/\b(gloss|lip gloss|glossy)\b/],
  ["lipstick shade",/\b(lipstick)\b/],
  ["hair texture",/\bhair\b/],
  ["hair styling",/\b(hair|hairstyle|hairdo)\b/],
  ["fabric texture",/\b(satin|silk|fabric|cotton|lace|velvet|linen|wool|knit|denim|leather)\b/],
  ["clothing detail",/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter|sleeveless)\b/],
  ["jewelry",/\b(earring|earrings|necklace|ring|rings|bracelet|chain|jewellery|gem|gemstone|pearl)\b/],
  ["sharp focus",/.*/],
  ["copy space",/\b(plain|solid|empty|smooth|clean)\b.*\b(background|backdrop)\b|\b(background|backdrop)\b.*\b(plain|solid|empty|smooth|clean)\b/],
  ["head and shoulders",/\b(woman|women|man|men|girl|boy)\b.*\b(close up|close-up|portrait|head|shoulders)\b/],
  ["profile view",/\b(side view|profile|side|turned)\b/],
  ["human body part",/\b(lips|face|hands|hand|neck|skin|chin|cheek)\b/],
  ["texture",/\b(satin|silk|fabric|skin|close up|close-up|macro|wood|stone|wall|brick|pattern)\b/],
  ["beauty industry",/\b(makeup|lips|lipstick|skincare|skin|cosmetic)\b/],
  ["glamour",/\b(woman|women|girl)\b.*\b(makeup|lipstick|fashion|gloss)\b/],
  ["skin",/\b(skin|face|lips|cheek)\b/],
  ["photography",/.*/],
  ["studio",/\blight\b|studio/],
  ["studio shot",/\blight\b|studio/],
  ["soft light",/\blight\b/],
  ["fashion",/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter|denim)\b/],
  ["beauty",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation|lips)\b/],
  ["makeup",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation)\b/],
  ["cosmetics",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation)\b/],
  ["skincare",/\b(lipstick|makeup|blush|skin)\b/],
  ["lip care",/\b(lipstick|lip gloss|gloss|lips)\b/],
  ["nail care",/\b(manicure|nails?|nail polish)\b/],
  ["hair care",/\bhair\b/],
  ["natural makeup",/\b(lipstick|makeup|blush)\b/],
  ["beauty photography",/\b(lipstick|makeup|blush|manicure)\b/],
  ["beauty portrait",/\b(woman|women|girl|man|men)\b/],
  ["close up portrait",/\b(close up|close-up|macro|detail)\b/],
  ["portrait photography",/\b(woman|women|man|men|girl|boy)\b/],
  ["lips close up",/\blips\b/],
  ["lipstick close up",/\b(lipstick|lip gloss)\b/],
  ["studio light",/\blight\b|studio/],
  ["soft lighting",/\blight\b/],
  ["close up",/\b(close up|close-up|macro|detail)\b/],
  ["macro",/\b(close up|close-up|macro|detail)\b/],
  ["detail shot",/\b(close up|close-up|macro|detail)\b/],
  ["lip makeup",/\b(lipstick|lip gloss|lips)\b/],
  ["beauty care",/\b(lipstick|makeup|blush|manicure|skin)\b/],
  ["makeup close up",/\b(lipstick|makeup|blush)\b/],
  ["portrait close up",/\b(woman|women|man|men|girl|boy)\b/],
  ["people",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["human",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["one person",/\b(woman|women|man|men|girl|boy)\b/],
  ["female",/\b(woman|women|girl)\b/],
  ["adult woman",/\b(woman|women)\b/],
  ["female portrait",/\b(woman|women|girl)\b/],
  ["woman portrait",/\b(woman|women|girl)\b/],
  ["young woman",/\b(woman|women|girl)\b/],
  ["indoor portrait",/\b(studio|light|background)\b/],
  ["studio portrait",/\b(woman|women|man|men)\b/],
  ["photo shoot",/.*/],
  ["photo studio",/\b(studio|light|background|backdrop)\b/],
  ["smooth skin",/\b(skin|face|lips|cheek)\b/],
  ["beauty product",/\b(makeup|lipstick|lips|skin|cosmetic|gloss)\b/],
  ["beauty treatment",/\b(makeup|skin|lips|lipstick)\b/],
  ["body care",/\b(skin|nails?|hands?|body)\b/],
  ["hand care",/\b(nails?|hands?|manicure)\b/],
  ["cosmetic industry",/\b(makeup|lipstick|cosmetic|skin)\b/],
  ["wall texture",/\b(wall|brick)\b/],
  ["flash photography",/\bflash\b/],
  ["artificial light",/\b(flash|studio light|softbox)\b/],
  ["natural light",/\b(daylight|natural light|sunlight|window)\b/],
  ["daylight",/\b(daylight|natural light|sunlight)\b/],
  ["wellness",/\b(skin|spa|massage|natural)\b/],
  ["wall",/\b(wall|brick)\b/],
  ["fabric",/\b(satin|silk|denim|leather|cotton|lace|velvet|fabric)\b/],
  ["manicure",/\b(nails?|manicure|nail polish)\b/],
  ["jeans",/\b(jeans|denim)\b/],
  ["posing",/\b(posing|pose|posed)\b/],
  ["portrait session",/\b(woman|women|man|men|girl|boy|portrait)\b/],
  ["beauty concept",/\b(makeup|lips|lipstick|skin|beauty)\b/],
  ["body",/\b(skin|body|shoulders?)\b/],
  ["eyebrow",/\beyebrows?\b/],
  ["eyelashes",/\beyelashes?\b/],
  ["neck",/\bneck\b/],
  ["shoulder",/\bshoulders?\b/],
  /* the rest of the catalogue: these only fire when the photo is that kind of photo */
  ["background",/\b(background|backdrop)\b/],
  ["pattern",/\b(pattern|geometric|stripe|stripes|dot|dots|lines)\b/],
  ["minimal",/\b(minimal|simple|plain|clean|empty)\b/],
  ["colorful",/\b(colou?rful|vibrant|bright)\b/],
  ["flat lay",/\b(flat lay|flatlay|top view|overhead)\b/],
  ["still life",/\b(still life|table|bowl|plate|cup|vase|bottle)\b/],
  ["food",/\b(food|dish|meal|fruit|vegetable|coffee|cake|bread|dessert)\b/],
  ["drink",/\b(drink|coffee|tea|juice|water|cocktail|glass of)\b/],
  ["nature",/\b(tree|trees|leaf|leaves|flower|flowers|grass|forest|sky|mountain|sea|ocean|beach|landscape|plant)\b/],
  ["landscape",/\b(landscape|mountain|sea|ocean|beach|field|forest|sunset|sunrise)\b/],
  ["sky",/\bsky\b/],
  ["plant",/\b(plant|flower|leaf|leaves|tree|green)\b/],
  ["wood",/\b(wood|wooden|timber)\b/],
  ["metal",/\b(metal|metallic|steel|iron|aluminum)\b/],
  ["glass",/\bglass\b/],
  ["water",/\b(water|liquid|drop|drops)\b/],
  ["technology",/\b(phone|laptop|computer|device|screen|keyboard)\b/],
  ["business",/\b(business|office|desk|meeting|suit|tie)\b/],
  ["interior",/\b(room|interior|furniture|sofa|chair|table)\b/],
  ["architecture",/\b(building|architecture|facade|window|door)\b/],
  ["product",/\b(product|bottle|packaging|jar|box|package)\b/],
  ["object",/\b(object|item|tool|instrument)\b/]
];'''
app = app[:start] + NEW_POOL + app[end:]

# ---------------------------------------------------------------- 2. top up to 50, widening the families only if it has to
start = app.index('function batchTopUp(kw,vis,desc){')
end = app.index('\n}\n', start) + 3
NEW_TOPUP = r'''function batchTopUp(kw,vis,desc,maxPerFam){
  var w=(vis.join(" ")+" "+String(desc||"")).toLowerCase();
  var seen={},stemSeen={},famCount={};
  function key(x){return normKey(x).split(" ").map(stem).join(" ")}
  kw.forEach(function(k){seen[k]=1;stemSeen[key(k)]=1;var f=kwFamily(k);if(f)famCount[f]=(famCount[f]||0)+1});
  /* his rule now: never fewer than 50. One word per meaning first; if the photo is too plain for 50
     different meanings, allow a second and then a third form of the same meaning rather than stop short. */
  [1,2,3].forEach(function(budget){
    if(kw.length>=BATCH_KW)return;
    TOPUP_POOL.forEach(function(p){
      if(kw.length>=BATCH_KW)return;
      var t=p[0],f=kwFamily(t);
      if(f&&(famCount[f]||0)>=budget)return;
      if(seen[t]||stemSeen[key(t)])return;
      if(kw.some(function(k){return kwSuffix(t,k)||kwSuffix(k,t)}))return;   /* no bare-noun / phrase twins */
      if(!p[1].test(w))return;
      if(BRANDS.test(t)||isSensitive(t))return;
      if(f)famCount[f]=(famCount[f]||0)+1;
      seen[t]=1;kw.push(t);
    });
  });
  return kw;
}
/* case-insensitive, trimmed, counted after cleaning: the same word twice is never allowed */
function kwClean(kw){
  var seen={},out=[];
  (kw||[]).forEach(function(x){
    var t=String(x==null?"":x).toLowerCase().replace(/\s+/g," ").trim();
    if(!t||seen[t])return;seen[t]=1;out.push(t);
  });
  return out;
}
'''
app = app[:start] + NEW_TOPUP + app[end:]

# ---------------------------------------------------------------- 3. normBatchEntry: target 50, count after cleaning
old_norm = '''  var kw=batchKwCore(e.keywords,vis,d,[]);
  if(kw.length<PLATFORM.kwMax)kw=batchKwCore(batchFillCands(vis,d),vis,d,kw);
  kw=suffixCollapse(collapseFamilies(dropTwins(kw)));        /* one word per meaning, hyphens folded */
  kw=batchTopUp(kw,vis,d);                                   /* never below 40: general words that fit the photo */
  kw=collapseFamilies(kw).slice(0,PLATFORM.kwMax);
  if(kw.length<40){kw=suffixCollapse(collapseFamilies(batchTopUp(kw,vis,d))).slice(0,PLATFORM.kwMax);}  /* a collapsed twin must not drop him below 40 */
  if(kw.length<40){kw=suffixCollapse(batchTopUp(kw,vis,d)).slice(0,PLATFORM.kwMax);}'''
new_norm = '''  var kw=batchKwCore(e.keywords,vis,d,[]);
  if(kw.length<BATCH_KW)kw=batchKwCore(batchFillCands(vis,d),vis,d,kw);
  kw=kwClean(suffixCollapse(collapseFamilies(dropTwins(kw))));   /* one word per meaning, hyphens folded */
  kw=kwClean(batchTopUp(kw,vis,d));                              /* never below 50: words that fit the photo */
  kw=kwClean(suffixCollapse(collapseFamilies(kw))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(batchTopUp(kw,vis,d)).slice(0,PLATFORM.kwMax);'''
rep(old_norm, new_norm, 'normBatchEntry')

# ---------------------------------------------------------------- 4. the single-photo path counts after cleaning too
rep('''function topUpKw(kw,desc){
  var out=[],seen={};''',
    '''function topUpKw(kw,desc){
  kw=kwClean(kw);
  var out=[],seen={};''',
    'topUpKw')

# ---------------------------------------------------------------- write it back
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
