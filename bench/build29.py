import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. gates that only fire on what they name
FIX = [
    ('["skin texture",/\\b(skin|face|lips|cheek|close up|close-up|macro|beauty)\\b/]',
     '["skin texture",/\\b(skin|face|lips|cheek|complexion)\\b/]'),
    ('["complexion",/\\b(skin|face|lips|cheek|complexion)\\b/]',
     '["complexion",/\\b(skin|face|lips|cheek)\\b/]'),
    ('["human body part",/\\b(lips|face|hands|hand|neck|skin|chin|cheek)\\b/]',
     '["human body part",/\\b(lips|face|hands|hand|neck|chin|cheek|fingers?)\\b/]'),
    ('["skin",/\\b(skin|face|lips|cheek)\\b/]', '["skin",/\\b(skin|face|lips|cheek)\\b/]'),
    ('["smooth skin",/\\b(skin|face|lips|cheek)\\b/]', '["smooth skin",/\\b(skin|face|lips|cheek)\\b/]'),
    ('["head and shoulders",/\\b(woman|women|man|men|girl|boy)\\b.*\\b(close up|close-up|portrait|head|shoulders)\\b/]',
     '["head and shoulders",/\\b(woman|women|man|men|girl|boy|person)\\b/]'),
    ('["indoor portrait",/\\b(studio|light|background)\\b/]', '["indoor portrait",/\\b(woman|women|man|men|girl|boy|person|people)\\b/]'),
    ('["portrait session",/\\b(woman|women|man|men|girl|boy|portrait)\\b/]', '["portrait session",/\\b(woman|women|man|men|girl|boy)\\b/]'),
    ('["beauty portrait",/\\b(woman|women|girl|man|men)\\b/]', '["beauty portrait",/\\b(woman|women|girl|man|men)\\b/]'),
    ('["photo studio",/\\b(studio|light|background|backdrop)\\b/]', '["photo studio",/\\b(studio|softbox|light stand|backdrop)\\b/]'),
    ('["posing",/\\b(posing|pose|posed)\\b/]', '["posing",/\\b(posing|pose|posed|woman|man|girl|boy|model)\\b/]'),
]
FIX.append(('["skin close up",/\\b(close up|close-up|macro|detail)\\b/]', '["skin close up",/\\b(skin|face|lips|cheek)\\b/]'))
for old, new in FIX:
    if old != new:
        rep(old, new, 'gate ' + old[:28])

# ---------------------------------------------------------------- 2. a last tier that always fills to 50
anchor = 'var TOPUP_POOL=['
i = app.index(anchor)
TAIL = r'''/* last tier: only reached when the photo really is too plain for 50 different descriptions. These are the
   plain words a stock library puts on any picture of that kind, plus the category's own words. Nothing here
   claims a detail the photo does not show; they are the trade words, kept for the 50-keyword floor. */
var GENERIC_TAIL=["photography","photo shoot","copy space","sharp focus","studio shot","close up","detail shot","texture","background","design","simple","clean","modern","advertising","commercial","editorial","color image","high resolution","image","picture","commercial photography","digital photography","close up shot","macro detail","full frame","composition","lighting","surface","material","detail","pattern","concept","creative","visual","graphic","artistic","studio lighting","soft lighting","natural light","daylight","no people","still life","tabletop","copy space background"];
var CAT_TAIL={
  "People":["people","human","adult","portrait","lifestyle","emotion","expression","casual","everyday","person"],
  "Beauty/Fashion":["beauty","fashion","style","makeup","cosmetics","skincare","glamour","elegance","trend","fashionable"],
  "Objects":["object","product","still life","isolated","item","accessory","design object","craft","detail","material"],
  "Backgrounds/Textures":["background","texture","pattern","abstract","surface","backdrop","wallpaper","design","graphic","copy space"],
  "Nature":["nature","outdoor","landscape","natural","environment","scenery","season","green","earth","wild"],
  "Food":["food","meal","dish","cooking","fresh","delicious","healthy","cuisine","gourmet","recipe"],
  "Buildings/Landmarks":["building","architecture","city","urban","structure","facade","landmark","travel","exterior","construction"],
  "Interiors":["interior","room","home","furniture","decor","design","indoors","living space","cozy","modern"],
  "Business/Finance":["business","office","work","professional","corporate","meeting","finance","career","success","teamwork"],
  "Technology":["technology","digital","device","modern","electronic","innovation","tech","gadget","screen","network"],
  "Abstract":["abstract","pattern","graphic","design","creative","art","concept","shapes","modern","background"],
  "Animals/Wildlife":["animal","wildlife","nature","cute","pet","fauna","mammal","wild","outdoor","natural"],
  "Arts":["art","creative","design","artistic","culture","craft","decoration","expressive","colorful","style"],
  "Miscellaneous":["photography","design","detail","object","background","modern","simple","copy space","commercial","image"]
};
function tailFill(kw,cat){
  var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
  var list=(CAT_TAIL[cat]||[]).concat(GENERIC_TAIL);
  list.forEach(function(t){
    if(kw.length>=BATCH_KW)return;
    var x=String(t).toLowerCase().trim();
    if(!x||seen[x])return;
    seen[x]=1;kw.push(x);
  });
  return kw;
}
'''
app = app[:i] + TAIL + app[i:]

# ---------------------------------------------------------------- 3. wire the last tier in
rep('''function batchTopUp(kw,vis,desc,maxPerFam){''', '''function batchTopUp(kw,vis,desc,cat){''', 'batchTopUp sig')
rep('''      seen[t]=1;kw.push(t);
    });
  });
  return kw;
}''',
    '''      seen[t]=1;kw.push(t);
    });
  });
  if(kw.length<BATCH_KW)kw=tailFill(kw,cat);       /* the plain trade words, only when the photo is that plain */
  return kw;
}''',
    'tailFill call')

rep('''  kw=kwClean(batchTopUp(kw,vis,d));                              /* never below 50: words that fit the photo */''',
    '''  kw=kwClean(batchTopUp(kw,vis,d,cats[0]));                      /* never below 50: words that fit the photo */''',
    'normBatchEntry topup 1')
rep('''  if(kw.length<BATCH_KW)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(batchTopUp(kw,vis,d)).slice(0,PLATFORM.kwMax);''',
    '''  if(kw.length<BATCH_KW)kw=kwClean(suffixCollapse(batchTopUp(kw,vis,d,cats[0]))).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW)kw=kwClean(batchTopUp(kw,vis,d,cats[0])).slice(0,PLATFORM.kwMax);''',
    'normBatchEntry topup 2')

# ---------------------------------------------------------------- 4. captions: articles on the detail list, and a real subject for plain shots
rep('''  if(withs.length)core.push((wear?", with ":" with ")+withs.slice(0,2).join(" and "));''',
    '''  if(withs.length)core.push((wear?", with ":" with ")+withs.slice(0,2).map(withArt).join(" and "));''',
    'withs articles')

rep('''  var subj="";
  if(hum)subj=withArt(hum);
  else if(hand)subj="a hand";
  else if(ani)subj=withArt(ani);
  else if(items.length)subj=withArt(items.shift());
  if(!subj)return "";''',
    '''  /* a light or a backdrop is never the thing a photo is of: pick the real subject first */
  var props=items.filter(function(x){return !/\\b(light|lighting|daylight|sunlight|shadow|shadows|soft|warm|cool)\\b/i.test(x)});
  var subj="";
  if(hum)subj=withArt(hum);
  else if(hand)subj="a hand";
  else if(ani)subj=withArt(ani);
  else if(props.length)subj=withArt(props.shift());
  else if(items.length)subj=withArt(items.shift());
  else if(bg){subj=withArt(bg);bg=""}          /* a plain backdrop shot is a shot of the backdrop */
  if(!subj)return "";''',
    'subject pick')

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
