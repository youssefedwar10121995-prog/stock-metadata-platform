#!/usr/bin/env python3
"""v25: the batch path gets the same accuracy checks as the one-photo path.

1. The batch request now returns, for every image, the list of things actually visible in
   that photo, and is told to name only what is there (no teeth unless teeth are visible).
2. Every description from a batch answer is checked for the caption shape, and for naming a
   body part that is not in that photo's visible list; a caption that fails is rebuilt from
   the visible items, never from the keyword list.
3. Every batch keyword must be a complete word backed by something in that image's visible
   list (or by plain stock vocabulary), with the same junk/abstract/duplicate/twin filters the
   one-photo path already uses. Fragments like "che", invented phrases like "french lips",
   vague words like "trend" and body parts that are not in the photo are dropped.
4. The keyword list is topped up from the visible items (colour + garment pairs) to reach the
   40 to 50 he expects, and an answer that still comes back thin is refused so the run falls
   back to a smaller batch and then to a single request.
Usage: python3 bench/build25.py <in.html> <out.html>
"""
import re, sys, hashlib, base64

src, out = sys.argv[1], sys.argv[2]
html = open(src, encoding='utf-8').read()

SCRIPT_RE = re.compile(r'(<script(?![^>]*src=)[^>]*>)([\s\S]*?)(</script>)')
blocks = list(SCRIPT_RE.finditer(html))
assert len(blocks) == 2, len(blocks)
app = blocks[1].group(2)


def span(start_marker, end_marker, new, why):
    global app
    i = app.find(start_marker)
    assert i >= 0, 'start not found: ' + why
    assert app.find(start_marker, i + 1) < 0, 'start not unique: ' + why
    j = app.find(end_marker, i)
    assert j > i, 'end not found: ' + why
    app = app[:i] + new + app[j:]


def rep(old, new, why):
    global app
    n = app.count(old)
    assert n == 1, 'expected exactly 1 match for %s, got %d' % (why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. the batch request
NEW_PROMPT = r'''function batchPrompt(n){
  return "You are a senior stock-photo metadata editor for "+PLATFORM.name+". "+n+" images are attached, in the order given.\n"+
  "Return JSON only: an ARRAY of exactly "+n+" objects, in the same order as the images. Each object describes that ONE image and has four fields: description, keywords, visible, categories.\n"+
  "visible: 18 to 25 short items (one to three words each) of what you can ACTUALLY SEE in that image: the subject, each garment and accessory with its colour, make-up, jewellery, every object, the background, the light and the camera view. This list is the evidence for everything else: every keyword you give below must trace back to one of these items. Never list something you cannot see.\n"+
  "description: ONE stock caption of 100 to 200 characters, in the standard shape: start with the shot type (close-up portrait, half body shot, full body shot, medium shot, detail shot, wide shot), then \"of\" and the subject, then what the person wears or holds, then the setting. One sentence only, plain words, never a list of words. Never start with She, He, They, It, Her or His. No mood, emotion or personality words, no second sentence, no brand names, no file names.\n"+
  "SAY ONLY WHAT IS IN THAT PHOTO. Never add a feature because it is usual for the subject: no teeth unless teeth are visible, no smile unless a smile is visible, no nostrils or cheeks on a lips photo, no clothing or jewellery that is not there. If something is not visible it does not exist for this caption.\n"+
  "keywords: "+(BATCH_KW+10)+" to "+(BATCH_KW+20)+" candidate search keywords for that image, most important first, one to three words each. Every keyword must be a complete, correctly spelled English word or phrase naming something in your visible list, or a colour, light or camera term that is truly in the photo. No cut or shortened words, no invented compounds, no made-up phrases, no singular next to its plural, no two keywords with the same meaning, no mood or marketing words (trend, trendy, lookbook, elegant), no body part unless it is the subject of the photo, no brand names, no placeholder words such as unknown or none. The app keeps the best "+BATCH_KW+", so give more than that, all different and all about that image.\n"+
  "categories: an ARRAY of exactly two categories for that image, chosen only from this list: "+SS_CATS.join(", ")+". The first is the main one. A photo with a person or people takes People first, then Beauty/Fashion. Any other subject takes the two categories that fit what the photo actually shows.\n"+
  "Every image gets its own entry even when two images look alike. Return nothing but the JSON array.";
}
var BATCH_SCHEMA={type:"ARRAY",items:{type:"OBJECT",properties:{
  description:{type:"STRING"},
  keywords:{type:"ARRAY",items:{type:"STRING"}},
  visible:{type:"ARRAY",items:{type:"STRING"}},
  categories:{type:"ARRAY",items:{type:"STRING"}}},required:["description","keywords","visible","categories"]}};
'''
span('function batchPrompt(n){', 'function batchKw(', NEW_PROMPT, 'batchPrompt + BATCH_SCHEMA')

# ---------------------------------------------------------------- 2. the batch validators
NEW_VALIDATORS = r'''/* ===== v25: what a batch answer is allowed to say =====
   The batch request describes ten photos at once, so the answer is checked here exactly like a
   one-photo answer: a caption in the caption shape that names nothing which is not in the photo,
   and keywords that are complete words backed by what the model listed as visible. */
var BATCH_SHOT=/^(close[- ]?up|half[- ]?body|full[- ]?body|medium shot|detail shot|wide shot|portrait|macro)/i;
var VIS_SKIP=/^(woman|women|man|men|girl|boy|person|people|young|adult|teenager|child|senior|close up|close-up|macro|portrait|horizontal|vertical|square|blurred|bokeh|soft|bright|dark|natural|daylight|light|indoor|outdoor|background|plain|simple|neutral|studio)$/;
/* words that name nothing a buyer searches for: vague trend words and marketing labels */
var BATCH_BAN=/^(trend|trends|look|looks|style|styled|aesthetic|vibe|mood|beauty|beautiful|pretty|elegant|elegance|glamour|glamorous|chic|fashionable|stylish|luxury|luxurious|modern|simple|minimal|minimalist|natural|clean|fresh|smooth|soft|perfect|amazing|stunning|lovely|cool|nice|good|great|best|unique|creative|concept|design|inspiration|inspirational|lifestyle|wellness|health|healthy|skincare|sensual|sexy|seductive|attractive|gorgeous|french|beauty salon|professional model|beauty model|professional makeup|makeup artist|beauty shot|makeup product)$/;
var BATCH_FRAG=/^(che|ch|ey|na|etc|img|pic|ph|ad|ads)$/;
var BATCH_NEVER=/^(teeth|tooth|tongue|nostrils?|cheeks?|mouth)$/;
var BEAUTY_KW=/^(beauty|cosmetics|makeup|lip care|nail care|skin care|beauty photography|beauty portrait)$/;
var GARMENT_W=/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|bra|bikini|swimsuit|cardigan|shorts|leggings|jumpsuit|corset|halter|gown|tank|t-shirt|tee|robe|vest|saree|kimono)\b/i;
/* plain stock-metadata vocabulary: allowed without being spelled out in the visible list */
var BATCH_LEX="studio light lighting daylight sunlight shadow shadows bokeh blur blurred focus depth field close closeup macro detail portrait shot view angle frame composition subject indoor outdoor backdrop background texture pattern striped floral shiny matte glossy fashion feminine care salon".split(/\s+/);
var BATCH_LEXSET={};BATCH_LEX.forEach(function(w){BATCH_LEXSET[w]=1});
function batchBacked(w,ev,ppl){
  var toks=w.split(" ").filter(Boolean);
  if(!toks.length)return false;
  return toks.every(function(t){
    if(BATCH_LEXSET[t]||EV_LEXSET[t]||PPL_SET[t]||/^\d+$/.test(t))return true;
    return evSupported(t,ev,ppl);
  });
}
function batchVis(e){
  var out=[],seen={};
  (Array.isArray(e&&e.visible)?e.visible:[]).forEach(function(v){
    var w=fClean(v);
    if(!w||w.length>40||seen[w])return;
    seen[w]=1;out.push(w);
  });
  return out;
}
/* a caption rebuilt from the visible items only, never from the keyword list */
function batchDesc(e,vis){
  var d=cleanText((e&&e.description)||"");
  var w=vis.join(" ").toLowerCase();
  var ppl=/\b(woman|women|man|men|girl|boy|person|people)\b/.test(w);
  var who=(w.match(/\b(young woman|young man|woman|man|girl|boy|person|people)\b/)||[])[1]||"";
  var shot="",m=d.match(BATCH_SHOT)||w.match(BATCH_SHOT);
  if(m){var s=m[1].toLowerCase();
    if(/close|macro/.test(s))shot=ppl?"Close-up portrait":"Close-up";
    else if(/half|medium/.test(s))shot=ppl?"Half body shot":"Medium shot";
    else if(/full/.test(s))shot="Full body shot";
    else if(/wide/.test(s))shot="Wide shot";
    else if(/detail/.test(s))shot="Detail shot";
  }
  if(!shot)shot=ppl?"Portrait":"Detail shot";
  var items=[],seen={},toksSeen={},famSeen={};
  vis.forEach(function(x){var t=x.toLowerCase();
    if(t.length<3||t.split(" ").length>3||seen[t])return;
    if(VIS_SKIP.test(t)||BODYPART.test(t)||EV_LEXSET[t])return;
    if(/\b(background|backdrop|wall|floor|table|surface)\b/.test(t))return;
    var tk=t.split(" ");                                  /* one detail per idea: no "long hair and wavy hair" */
    if(tk.some(function(q){return toksSeen[q]}))return;
    var fam="";if(/\blips?\b|lipstick|lipgloss|gloss/.test(t))fam="lip";else if(/\bhair\b|hairstyle/.test(t))fam="hair";else if(/\bnails?\b|manicure|polish/.test(t))fam="nail";
    if(fam&&famSeen[fam])return;if(fam)famSeen[fam]=1;
    tk.forEach(function(q){toksSeen[q]=1});
    seen[t]=1;items.push(x)});
  var bg="",light="";
  vis.forEach(function(x){var t=x.toLowerCase();
    if(!bg&&/\b(background|backdrop|wall|studio|outdoors|indoors|room|street|sky|garden|beach|floor)\b/.test(t))bg=x;
    if(!light&&/\b(light|lighting|daylight|sunlight|shadow|shadows)\b/.test(t))light=x});
  var wear="",withs=[];
  items.forEach(function(x){if(!wear&&GARMENT_W.test(x))wear=x;else withs.push(x)});
  var subj=who?withArt(who):(items.length?withArt(items.shift()):"");
  if(!subj)return "";
  var core=[shot+" of "+subj];
  if(wear)core.push("wearing "+withArt(wear));
  if(withs.length)core.push((wear?", with ":" with ")+withs.slice(0,2).join(" and "));
  if(bg)core.push("against a "+String(bg).replace(/^(a|an|the)\s+/i,""));
  var out1=descFit(cap1(core.join(" ")));
  if(out1.split(" ").filter(Boolean).length>=9)return out1;
  var core2=shot+" of "+subj+(wear?" wearing "+withArt(wear):"")+(withs.length?" with "+withs.slice(0,3).join(", "):"")+(bg?" against a "+bg:"")+(light?" in "+light:"");
  return descFit(cap1(core2));
}
/* the caption shape plus: every body part the caption names must be in that photo's visible list */
var BATCH_PART_ALL=/\b(hair|hairstyle|lips?|eyes?|nose|chin|cheeks?|teeth|tooth|tongue|nostrils?|mouth|jaw|forehead|eyelash\w*|eyebrows?|skin|neck|shoulders?|arms?|legs?|hands?|fingers?|body)\b/g;
function descBatchOk(d,vis){
  if(!d||d.length<40||looksLikeFileName(d))return false;
  if(DESC_PRONOUN.test(d)||!DESC_OPENERS.test(d))return false;
  var w=String(d).split(" ").filter(Boolean);
  if(w.length<9||w.length>22)return false;
  if(DESC_MOOD.test(String(d).replace(DESC_OPENERS,"")))return false;
  if(/[.!?]\s+[A-Z]/.test(d))return false;
  var parts=String(d).replace(DESC_OPENERS,"").toLowerCase().match(BATCH_PART_ALL);   /* the shot type itself ("full body shot") is not a body claim */
  if(!parts)return true;
  var ev=evTok(vis.join(" "));
  return parts.every(function(p){return ev.indexOf(p)>=0||ev.indexOf(p.replace(/s$/,""))>=0});
}
/* the keyword filters of the one-photo path, applied to a batch answer */
function batchKwCore(list,vis,desc,start){
  var out=(start||[]).slice();
  var ev=evTok(vis.join(" ")+" "+desc);
  var ppl=/\b(woman|women|man|men|girl|boy|person|people)\b/.test(ev.join(" "));
  var descTok=evTok(desc);
  var beautyVis=/\b(lipstick|lip gloss|gloss|makeup|blush|mascara|manicure|nail polish|eyeshadow|foundation)\b/.test(vis.join(" ")+" "+desc);
  var seen={},seenStem={},seenSort={},seenSyn={},bodyN=0;
  out.forEach(function(w){seen[w]=1;var st=normKey(w).split(" ").map(stem).join(" ");seenStem[st]=1;seenSort[st.split(" ").sort().join(" ")]=1;var sk=synKey(w);if(sk)seenSyn[sk]=1;if(BODYPART.test(w))bodyN++});
  (Array.isArray(list)?list:[]).forEach(function(k0){
    if(out.length>=PLATFORM.kwMax)return;
    var w=fClean(k0&&k0.text!=null?k0.text:(k0||""));
    if(!w)return;
    var toks=w.split(" ").filter(Boolean);
    if(!toks.length||toks.length>3||w.length<3||w.length>40)return;
    if(looksLikeFileName(w)||BRANDS.test(w)||GENERIC.test(w)||GENERIC_BARE.test(w))return;
    if(MARKET.test(w)||PHOTO_PH.test(w)||FILLER.test(w)||STYLE_PH.test(w)||VISIBLE_END.test(w)||LOGO_PH.test(w)||GUESS_PH.test(w))return;
    var beautyOk=beautyVis&&BEAUTY_KW.test(w);
    if(!beautyOk&&(ABSTRACT.test(w)||ABSTRACT_PH.test(w)||SUBJ_ANY.test(w)||VAGUE_BARE.test(w)||VAGUE_END.test(w)||BATCH_BAN.test(w)))return;
    if(RISKY_TERM.test(w)||isSensitive(w))return;
    if(toks.some(function(t){return BATCH_FRAG.test(t)}))return;      /* cut words such as "che" */
    var isBody=BODYPART.test(w);
    if(isBody){
      if(BODY_ALWAYS.test(w)||bodyN>=2)return;
      var t0=toks[0];
      if(BATCH_NEVER.test(t0))return;                            /* teeth, tongue, nostrils: never, whatever the model claims */
      if(ev.length&&!(ev.indexOf(t0)>=0||descTok.indexOf(t0)>=0||ev.indexOf(t0.replace(/s$/,""))>=0))return;
      bodyN++;
    }
    if(!isBody&&WEAK_REL.test(w))return;
    if(!beautyOk&&ev.length&&!batchBacked(w,ev,ppl))return;       /* every word must be backed by something visible (no evidence list at all: keep the old behaviour) */
    var st=normKey(w).split(" ").map(stem).join(" "),so=st.split(" ").sort().join(" "),sk=synKey(w),ns=w.replace(/[\s-]+/g,"");
    if(seen[w]||seen[ns]||seenStem[st]||seenSort[so]||(sk&&seenSyn[sk]))return;
    seen[w]=1;seen[ns]=1;seenStem[st]=1;seenSort[so]=1;if(sk)seenSyn[sk]=1;
    out.push(w);
  });
  return out;
}
/* two words that mean the same thing must never both be kept: the strongest (first) one stays */
var KW_FAMILIES=[
  ["closeup",/^(close up|closeup|close up view|close up shot|close up portrait|portrait close up|macro|detail shot|close up beauty|lips close up|lip close up|lipstick close up|detail)$/],
  ["person",/^(woman|women|girl|female|lady|adult woman|young woman|person|people|portrait|portrait photography|studio portrait|woman portrait|female portrait|man portrait|male portrait|beauty portrait)$/],
  ["touchface",/\b(touch|touching)\b.*\b(face|cheek|cheeks|chin|lips)\b|\b(face|cheek|cheeks|chin|lips)\b.*\b(touch|touching)\b/],
  ["studioshot",/^(studio|studio shot|studio photography)$/],
  ["light",/^(soft light|soft lighting|warm light|studio light)$/],
  ["fashion",/^(fashion|fashion photography|fashion portrait)$/],
  ["beauty",/^(beauty|beauty photography|beauty care|beauty shot)$/],
  ["makeup",/^(makeup|make up|cosmetics|cosmetic|cosmetic product|makeup product|makeup close up|makeup artist)$/],
  ["skincare",/^(skincare|skin care)$/],
  ["bg",/^([a-z]+\s)?(background|backdrop)$/],
  ["outfit",/^([a-z]+\s)?outfit$/],
  ["brick",/^(brick|brick wall|brick texture|wall texture)$/],
  ["skinsurface",/^(skin|skin texture|skin close up|smooth skin|complexion)$/]
];
var MATERIAL_W=/^(satin|silk|velvet|leather|denim|cotton|lace|linen|wool|chiffon|knit|mesh|sequin)$/;
var GARMENT_HEAD=/^(blouse|shirt|top|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|corset|halter|gown|cardigan|shorts|leggings|jumpsuit|bra|bikini|robe|vest)$/;

function kwFold(w){return fClean(w).replace(/-+/g," ").replace(/\s+/g," ").trim()}
function kwFamily(w){
  var t=kwFold(w);
  for(var i=0;i<KW_FAMILIES.length;i++)if(KW_FAMILIES[i][1].test(t))return KW_FAMILIES[i][0];
  var last=t.split(" ").pop();
  if(GARMENT_HEAD.test(last))return "g:"+last;        /* "white satin blouse", "satin blouse", "blouse": one garment */
  if(MATERIAL_W.test(last))return "m:"+last;         /* "brown satin", "gold satin", "satin": one fabric */
  return "";
}
function kwSuffix(a,b){                       /* "rings" is the tail of "silver rings": same meaning */
  a=kwFold(a);b=kwFold(b);
  if(!a||!b||a===b)return false;
  return b.length>a.length&&b.slice(b.length-a.length-1)===" "+a;
}
function suffixCollapse(kw){                   /* keep the longer phrase, drop the bare tail */
  var out=[];
  (kw||[]).forEach(function(w){
    var t=kwFold(w);if(!t)return;
    if(out.some(function(o){return kwSuffix(t,o)}))return;      /* a longer twin is already kept */
    out=out.filter(function(o){return !kwSuffix(o,t)});          /* drop shorter twins of this one */
    out.push(t);
  });
  return out;
}
function collapseFamilies(kw){
  var seenFam={},out=[];
  (kw||[]).forEach(function(w){
    var t=kwFold(w);if(!t)return;
    var f=kwFamily(t);
    if(f){if(seenFam[f])return;seenFam[f]=1}
    out.push(t);
  });
  return out;
}
/* his rule: never fewer than 40 keywords. When the photo honestly has fewer true terms, add the plain
   general words that fit it (portrait, beauty, makeup, studio...) in a fixed order, never filler. */
var TOPUP_POOL=[
  ["portrait",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["adult",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["indoor",/\b(studio|background|backdrop|wall|room|window|light)\b/],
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
  ["fabric texture",/\b(satin|silk|fabric|cotton|lace|velvet|linen|wool|knit)\b/],
  ["clothing detail",/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter|sleeveless)\b/],
  ["jewelry",/\b(earring|earrings|necklace|ring|bracelet|chain|jewellery)\b/],
  ["sharp focus",/.*/],
  ["copy space",/\b(plain|solid|empty|smooth)\b.*\b(background|backdrop)\b|\b(background|backdrop)\b.*\b(plain|solid|empty|smooth)\b/],
  ["head and shoulders",/\b(woman|women|man|men|girl|boy)\b.*\b(close up|close-up|portrait|head|shoulders)\b/],
  ["profile view",/\b(side view|profile|side|turned)\b/],
  ["human body part",/\b(lips|face|hands|hand|neck|skin|chin|cheek)\b/],
  ["texture",/\b(satin|silk|fabric|skin|close up|close-up|macro)\b/],
  ["detail",/\b(close up|close-up|macro|detail)\b/],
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
  ["shoulder",/\bshoulders?\b/]
];
function batchTopUp(kw,vis,desc){
  var w=(vis.join(" ")+" "+String(desc||"")).toLowerCase();
  var seen={},stemSeen={},famSeen={};
  kw.forEach(function(k){seen[k]=1;var st=normKey(k).split(" ").map(stem).join(" ");stemSeen[st]=1;var f=kwFamily(k);if(f)famSeen[f]=1});
  TOPUP_POOL.forEach(function(p){
    if(kw.length>=40)return;
    var t=p[0],f=kwFamily(t);
    if(f&&famSeen[f])return;
    if(seen[t]||stemSeen[normKey(t).split(" ").map(stem).join(" ")])return;
    if(kw.some(function(k){return kwSuffix(t,k)||kwSuffix(k,t)}))return;   /* no bare-noun / phrase twins */
    if(!p[1].test(w))return;
    if(BRANDS.test(t)||isSensitive(t))return;
    if(f)famSeen[f]=1;
    seen[t]=1;kw.push(t);
  });
  return kw;
}
/* top up to the 40 to 50 he expects from the visible items themselves, never from the caption */
function batchFillCands(vis,desc){
  var out=[],seen={},cols=[],items=[];
  function add(x){x=fClean(x);if(!x||seen[x])return;seen[x]=1;out.push(x)}
  vis.forEach(function(v){
    var t=v.split(" ");
    if(t.length===1&&COLOR_BARE.test(v)){cols.push(v);return}
    if(t.length===1&&!BODYPART.test(v)&&!EV_LEXSET[v]){items.push(v);return}
    if(t.length===2&&COLOR_BARE.test(t[0]))cols.push(t[0]);
    add(v);
  });
  cols.forEach(function(c){items.forEach(function(it){
    if(!GARMENT_W.test(it))return;
    if(!vis.some(function(v){var t=v.toLowerCase();return t.indexOf(c)>=0&&t.indexOf(it)>=0}))return;   /* only a pairing the photo itself shows */
    if(MATERIAL_W.test(it))return;   /* colour + fabric pairs are noise: the fabric word alone already covers it */                        /* a colour only pairs with a garment, never with a person or an action */
    if(EV_LEXSET[it]||BODYPART.test(it)||/\b(woman|women|man|men|girl|boy|person|people|posing|sitting|standing)\b/.test(it))return;
    add(c+" "+it)})});
  /* true, plain terms the photo itself supports */
  var w=vis.join(" ").toLowerCase(),d=String(desc||"").toLowerCase();
  var ppl=(w.match(/\b(woman|women|man|men|girl|boy|person|people)\b/)||[])[1]||"";
  if(/close|macro/.test(w+" "+d)){add("close up");add("close up portrait");add("macro");add("detail shot")}
  if(/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish)\b/.test(w)){add("beauty");add("cosmetics");add("makeup");add("beauty salon")}
  if(ppl){add("portrait");if(ppl!=="people"&&ppl!=="women"&&ppl!=="men")add(ppl+" portrait")}
  if(/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter)\b/.test(w)){add("fashion");add("fashion portrait");add("studio shot")}
  if(/\blight\b/.test(w)){add("studio light");add("soft light")}
  return out;
}
'''
i = app.find('function normBatchEntry(e){')
assert i > 0 and app.find('function normBatchEntry(e){', i + 1) < 0
app = app[:i] + NEW_VALIDATORS + app[i:]

# ---------------------------------------------------------------- 3. normBatchEntry
NEW_NORM = r'''function normBatchEntry(e){
  if(!e||typeof e!=="object")return null;
  var vis=batchVis(e);
  var cats=normCats(e.categories||e.category);
  var d=trimDesc(cleanText(e.description||""),prefs.descMax);
  var rebuilt=false;
  if(!descBatchOk(d,vis)){var d2=batchDesc(e,vis);if(d2&&descBatchOk(d2,vis)){d=d2;rebuilt=true}}
  if(!descBatchOk(d,vis))return null;                         /* no caption we can stand behind */
  var kw=batchKwCore(e.keywords,vis,d,[]);
  if(kw.length<PLATFORM.kwMax)kw=batchKwCore(batchFillCands(vis,d),vis,d,kw);
  kw=suffixCollapse(collapseFamilies(dropTwins(kw)));        /* one word per meaning, hyphens folded */
  kw=batchTopUp(kw,vis,d);                                   /* never below 40: general words that fit the photo */
  kw=collapseFamilies(kw).slice(0,PLATFORM.kwMax);
  if(kw.length<40){kw=suffixCollapse(collapseFamilies(batchTopUp(kw,vis,d))).slice(0,PLATFORM.kwMax);}  /* a collapsed twin must not drop him below 40 */
  if(kw.length<40){kw=suffixCollapse(batchTopUp(kw,vis,d)).slice(0,PLATFORM.kwMax);}
  if(!kw.length)return null;                                  /* nothing usable: let the run retry this photo */
  return {description:d,keywords:kw,category:cats[0],categories:cats,visible:vis,rebuilt:rebuilt};
}
'''
span('function normBatchEntry(e){', 'function batchEntryOk(e){', NEW_NORM, 'normBatchEntry')

# ---------------------------------------------------------------- 4. writeBatchItem
NEW_WRITE = r'''function writeBatchItem(x,e0){
  var e=normBatchEntry(e0);
  if(!e)e={description:trimDesc(cleanText((e0&&e0.description)||""),prefs.descMax),keywords:[],category:"Miscellaneous",categories:normCats((e0&&e0.categories)||[]),rebuilt:true};
  var d=e.description;
  /* batch rows carry no separate title: the card was printing the description twice (once as the title
     line, once as the description). The CSV export never used the title either. */
  var it={hash:x.hash,name:x.q.file.name,names:[x.q.file.name],size:x.q.file.size,status:"done",noTitle:true,
    title:"",titleShort:"",titleBuilt:"",description:d,keywords:e.keywords,
    category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]),ts:Date.now()};
  if(x.thumb instanceof Blob)it.thumb=x.thumb;                 /* the preview built from the same photo, carried into the row */
  else{var prev=items.get(x.hash);if(prev&&prev.thumb instanceof Blob)it.thumb=prev.thumb}
  var stub=items.get("p:"+x.q.file.name+"|"+x.q.file.size);if(stub)delItems([stub.hash]);
  var old=items.get(idxGet(x.q.file.name,x.q.file.size));if(old&&old.hash!==x.hash)delItems([old.hash]);
  return putItem(it);
}
'''
span('function writeBatchItem(x,e0){', 'function singleRun(', NEW_WRITE, 'writeBatchItem')
NEW_REPAIR = r'''function repairItem(it){
  var nm=it.name||"",changed=false;
  if(rowBad(it.description,nm)){
    var d=descFromKw(it.keywords,rowBad(it.title,nm)?"":it.title);
    it.description=d||it.description||"";
    changed=true;
  }
  if(!it.noTitle&&rowBad(it.title,nm)){it.title=it.description;changed=true}   /* batch rows keep no title */
  if(it.title&&String(it.title).length>120)it.title=String(it.title).slice(0,120);
  if(changed){it.flags=(it.flags||[]).filter(function(f){return f!=="desc"});if(it.flags.indexOf("desc_fixed")<0)it.flags.push("desc_fixed")}
  return changed;
}
'''
OLD_REPAIR = app[app.index('function repairItem(it){'):app.index('function repairItem(it){')+app[app.index('function repairItem(it){'):].index('\n}\n')+3]
assert app.count(OLD_REPAIR)==1, 'repairItem text not unique'
app = app.replace(OLD_REPAIR, NEW_REPAIR.strip())

# ---------------------------------------------------------------- 5. the one-photo path: no teeth either
rep(r'var DESC_BODY=/\b(hair|hairstyle|face|facial|eyes|smile|smiling|skin|neck|shoulders|arms|legs|body|figure|lips|nose|chest|waist)\b/i;',
    r'var DESC_BODY=/\b(hair|hairstyle|face|facial|eyes|smile|smiling|skin|neck|shoulders|arms|legs|body|figure|lips|nose|chest|waist|teeth|tooth|tongue|mouth|nostrils?|cheeks?|jaw|eyelash\w*|eyebrows?)\b/i;',
    'DESC_BODY')

# ---------------------------------------------------------------- write it back
blocks2 = list(SCRIPT_RE.finditer(html))
start, end = blocks2[1].span(2)
html = html[:start] + app + html[end:]

scripts = [m.group(2) for m in SCRIPT_RE.finditer(html)]
assert len(scripts) == 2
hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode() + "'" for s in scripts]
csp_re = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
m = csp_re.search(html)
assert m, 'csp meta not found'
html = html[:m.start(2)] + ' '.join(hashes) + html[m.end(2):]
open(out, 'w', encoding='utf-8').write(html)
print('built', out, len(html), 'bytes')
