import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. a sleeve is part of a garment, not something anyone wears
rep('var WEARER=/\\b(woman|women|man|men|girl|boy|person|people|child|kid|baby|dog|puppy|cat|kitten|bird|horse|rabbit)\\b/i;',
    'var WEARER=/\\b(woman|women|man|men|girl|boy|person|people|child|kid|baby|dog|puppy|cat|kitten|bird|horse|rabbit)\\b/i;\n'
    '/* the parts of a garment are never the thing somebody wears: "a person wearing a black fabric sleeve" */\n'
    'var GARMENT_PART=/\\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\\b/i;',
    'garment part list')

# 2. when nothing in the photo is a face, the hand is the subject, not a person
rep('  var hum=(w.match(HUMANISH)||[])[0]||"",hand=(w.match(HANDISH)||[])[0]||"",ani=(w.match(ANIMALISH)||[])[0]||"";',
    '  var hum=(w.match(HUMANISH)||[])[0]||"",hand=(w.match(HANDISH)||[])[0]||"",ani=(w.match(ANIMALISH)||[])[0]||"";\n'
    '  /* a wrist and a bracelet are not a person: with no face in the photo the hand is the subject */\n'
    '  if(hand&&hum&&!/\\b(face|faces|head|hair|eyes?|lips?|mouth|smile|smiling|makeup|lipstick|blush|nose|chin|cheeks?|forehead|eyebrow\\w*|eyelash\\w*|teeth|tongue|portrait)\\b/.test(w))hum="";',
    'hand beats person')

# 2b. a caption that has somebody wearing a sleeve is a wrong subject, so the row gets rebuilt
rep('  if(m&&!WEARER.test(m[1]))return "subject";',
    '  if(m&&!WEARER.test(m[1]))return "subject";\n'
    '  if(/\\bwearing\\b[^,]*\\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\\b/i.test(d))return "subject";   /* a sleeve is part of a garment, never worn */',
    'suspect garment worn')
rep('  if(m&&!WEARER.test(m[1]))d=d.replace(/\\bwearing\\b/i,"with");',
    '  if(m&&!WEARER.test(m[1]))d=d.replace(/\\bwearing\\b/i,"with");\n'
    '  if(/\\bwearing\\b/i.test(d)&&GARMENT_PART.test(d))d=d.replace(/\\bwearing\\b/i,"with");   /* "with a black fabric sleeve", never worn */',
    'fix garment worn')

# 3. and a garment part never reaches "wearing"
rep('  if(wear&&hand&&!hum){withs.unshift(wear);wear=""}                  /* a hand does not wear a blouse either */',
    '  if(wear&&hand&&!hum){withs.unshift(wear);wear=""}                  /* a hand does not wear a blouse either */\n'
    '  if(wear&&GARMENT_PART.test(wear)){withs.unshift(wear);wear=""}      /* a sleeve is a part of a garment, never worn */',
    'garment part never worn')

# 4. a garment part on a hand reads "on a black sleeve", not "with a black fabric sleeve"
rep('  var out1=descFit(capBuild(shot,subj,wear,withs,bg));',
    '  var out1=descFit(capBuild(shot,subj,wear,withs,bg));\n'
    '  if(!hum)out1=out1.replace(/\\b(wearing|with) (a|an|the) ([^,]*?)\\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\\b/i,function(m0,prep,a1,mid,part){\n'
    '    if(/\\band\\b/i.test(mid))return m0;\n'
    '    return "on "+a1+" "+mid+part});',
    'garment part phrasing')

# 5. the repair pass: every saved row goes back through the same rules
rep('function counts(){',
'''/* ---------- re-checking rows that were saved before the rules existed ----------
   A row in the browser was checked by whatever version wrote it. This pass puts every saved row back
   through the current rules: the caption is rebuilt when it breaks one, the keywords are cleaned, deduped
   and topped up to exactly fifty, and a caption another photo already uses is described from another angle. */
var REPAIR_TAIL=["photography","photo shoot","copy space","sharp focus","studio shot","close up","detail shot","texture",
"background","design","simple","clean","modern","advertising","commercial","editorial","color image","high resolution",
"image","picture","visual","concept","style","minimal","minimalist","elegant","luxury","classic","lifestyle","creative",
"quality","print","poster","banner","marketing","promotion","media","content","stock image","royalty free","framing",
"frame","empty space","smooth","light and shadow","tone","composition","full frame","pattern","surface","material"];
function repairRowKw(it){
  var vis=(it.visible||[]),d=it.description||"",cats=normCats(it.categories||it.category),cat=(cats&&cats[0])||"Miscellaneous";
  var kw=kwClean(it.keywords||[]);
  kw=kwClean(suffixCollapse(collapseFamilies(dropTwins(kw))));
  kw=kwClean(batchTopUp(kw,vis,d,cat));
  kw=kwClean(suffixCollapse(collapseFamilies(kw))).slice(0,PLATFORM.kwMax);
  for(var i=0;i<3&&kw.length<BATCH_KW;i++)kw=kwClean(batchTopUp(kw,vis,d,cat)).slice(0,PLATFORM.kwMax);
  if(kw.length<BATCH_KW){                       /* the last resort: plain trade words, never a short row */
    var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
    REPAIR_TAIL.forEach(function(t){if(kw.length>=BATCH_KW)return;var x=String(t).toLowerCase();if(seen[x])return;seen[x]=1;kw.push(x)});
  }
  return kwClean(kw).slice(0,PLATFORM.kwMax);
}
function repairRow(it){
  if(!it||it.status!=="done")return false;
  if(it.visible&&it.visible.length&&(descSuspect(it.description)||!descBatchOk(it.description,it.visible))){
    var nd=batchDesc({description:it.description,visible:it.visible},it.visible);
    if(nd&&!descSuspect(nd)&&descBatchOk(nd,it.visible))it.description=nd;
  }
  it.description=fixCaptionSafe(it.description||"");
  it.keywords=repairRowKw(it);
  var fl=(it.flags||[]).filter(function(f){return ["desc_review","kw_short","kw_dup","dup_title"].indexOf(f)<0});
  if(descSuspect(it.description))fl.push("desc_review");
  if((it.keywords||[]).length<BATCH_KW)fl.push("kw_short");
  it.flags=fl;
  return true;
}
function repairBatchAll(){
  var arr=[];items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  var seenD={},rephrased=0,short=0,rev=0,kwdup=0,multi=0,multiNames=[];
  arr.forEach(function(it){
    repairRow(it);
    var u=uniqDesc({description:it.description,visible:it.visible||[]},seenD);
    if(u.changed){it.description=u.description;rephrased++}
    if(u.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title");rephrased++}
    var seenK={};(it.keywords||[]).forEach(function(k){var x=String(k).toLowerCase();if(seenK[x])kwdup++;seenK[x]=1});
    if((it.keywords||[]).length<BATCH_KW){short++;if((it.flags||[]).indexOf("kw_short")<0)it.flags.push("kw_short")}
    if(it.flags&&it.flags.length)rev++;
    if((it.names||[]).length>1){multi++;if(multiNames.length<3)multiNames.push((it.names||[])[0])}
  });
  return putMany(arr).then(function(){renderAll();renderList();
    banner(L2("اتصلحوا: "+arr.length+" صف · عناوين اتعادت: "+rephrased+" · كلمات مكررة: "+kwdup+" · صفوف أقل من 50: "+short+" · نفس الملف متكرر في: "+multi+(multiNames.length?" ("+multiNames.join(", ")+")":"")+" · محتاج مراجعة: "+rev,
              "Fixed: "+arr.length+" rows · captions rephrased: "+rephrased+" · duplicate keywords: "+kwdup+" · rows under 50: "+short+" · same file twice in: "+multi+(multiNames.length?" ("+multiNames.join(", ")+")":"")+" · need a look: "+rev),"repair",!!rev)});
}
function counts(){''',
    'repair pass')

# 6. a salvaged answer is never saved short either
rep('  if(!e)e={description:trimDesc(cleanText((e0&&e0.description)||""),prefs.descMax),keywords:[],category:"Miscellaneous",categories:normCats((e0&&e0.categories)||[]),rebuilt:true};',
    '  if(!e){e={description:trimDesc(cleanText((e0&&e0.description)||""),prefs.descMax),keywords:[],category:"Miscellaneous",categories:normCats((e0&&e0.categories)||[]),rebuilt:true};\n'
    '    e.keywords=repairRowKw({keywords:[],description:e.description,visible:(batchVis(e0)||[]),categories:e.categories});}   /* salvaged, but never short */',
    'salvage repair')

# 7. a photo that is a copy of an old row does not inherit its old metadata unchecked
rep('        if(ex&&ex.status==="done"){rl();return alias(ex,q.file).then(function(){return null})}',
    '        if(ex&&ex.status==="done"){rl();repairRow(ex);return alias(ex,q.file).then(function(){return null})}',
    'alias repair')

# 8. the button
rep('      <button class="sm" id="bAudit"></button>',
    '      <button class="sm" id="bAudit"></button>\n      <button class="sm" id="bRepair"></button>',
    'repair button')
rep('  $("bTrash").onclick=function(){trashView=!trashView;sel.clear();renderList()};',
    '  $("bRepair").onclick=repairBatchAll;\n  $("bTrash").onclick=function(){trashView=!trashView;sel.clear();renderList()};',
    'repair handler')
rep('  if($("bAudit")){$("bAudit").textContent=L2("فحص العناوين","Check captions")}',
    '  if($("bAudit")){$("bAudit").textContent=L2("فحص العناوين","Check captions")}\n'
    '  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}',
    'repair label')

# 9. the counter that reads "duplicate" counts duplicate photos, so say so
rep('"stat_dups":"Duplicates"', '"stat_dups":"Duplicate photos"', 'dups label en')
rep('"stat_dups":"مكرر"', '"stat_dups":"صور مكررة"', 'dups label ar')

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
