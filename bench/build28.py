import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. the keyword floor keeps widening until 50
rep('[1,2,3].forEach(function(budget){', '[1,2,3,4,5].forEach(function(budget){', 'kw budget')

# ---------------------------------------------------------------- 2. caption guards
GUARDS = r'''/* ---------- caption guards ----------
   He caught a real one: "Close-up of a sun charm wearing a white long-sleeved top". The sentence has to
   start with the thing that can act: a person, a hand, an animal, then what it wears or holds. A charm
   does not wear a top. And no word may repeat inside one caption. */
var WEARER=/\b(woman|women|man|men|girl|boy|person|people|child|kid|baby|dog|puppy|cat|kitten|bird|horse|rabbit)\b/i;
var HUMANISH=/\b(woman|women|man|men|girl|boy|person|people|child|kid|baby)\b/i;
var HANDISH=/\b(hand|hands|finger|fingers|wrist|arm|arms)\b/i;
var ANIMALISH=/\b(dog|puppy|cat|kitten|bird|horse|rabbit)\b/i;
var CAP_STOP={a:1,an:1,the:1,of:1,in:1,on:1,at:1,with:1,and:1,against:1,for:1,to:1,by:1,from:1,close:1,up:1,shot:1,portrait:1,photo:1,image:1,studio:1,light:1,background:1,plain:1,view:1,style:1};
function capRepeat(d){
  var seen={},rep="";
  String(d||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\s+/).forEach(function(w){
    if(!w||w.length<3||CAP_STOP[w])return;
    if(seen[w]&&!rep)rep=w;
    seen[w]=1;
  });
  return rep;
}
/* "repeat" = the same word twice in one caption, "subject" = something that cannot wear is said to wear */
function descSuspect(d){
  d=String(d||"");
  if(capRepeat(d))return "repeat";
  var m=d.match(/^(.{0,60}?)\bwearing\b/i);
  if(m&&!WEARER.test(m[1]))return "subject";
  return "";
}
'''
anchor = 'function batchDesc(e,vis){'
i = app.index(anchor)
app = app[:i] + GUARDS + app[i:]

# ---------------------------------------------------------------- 2b. a bad caption is rejected, so it gets rebuilt
rep('''function descBatchOk(d,vis){
  if(!d||d.length<40||looksLikeFileName(d))return false;''',
    '''function descBatchOk(d,vis){
  if(!d||d.length<40||looksLikeFileName(d))return false;
  if(descSuspect(d))return false;                       /* same word twice, or a thing that cannot wear is said to wear */''',
    'descBatchOk')

# ---------------------------------------------------------------- 3. batchDesc: right subject, no repeats
rep('''  var wear="",withs=[];
  items.forEach(function(x){if(!wear&&GARMENT_W.test(x))wear=x;else withs.push(x)});
  var subj=who?withArt(who):(items.length?withArt(items.shift()):"");
  if(!subj)return "";''',
    '''  var wear="",withs=[];
  items.forEach(function(x){if(!wear&&GARMENT_W.test(x))wear=x;else withs.push(x)});
  /* the subject is whoever can act: person, then hand, then animal, then the object itself */
  var hum=(w.match(HUMANISH)||[])[0]||"",hand=(w.match(HANDISH)||[])[0]||"",ani=(w.match(ANIMALISH)||[])[0]||"";
  var subj="";
  if(hum)subj=withArt(hum);
  else if(hand)subj="a hand";
  else if(ani)subj=withArt(ani);
  else if(items.length)subj=withArt(items.shift());
  if(!subj)return "";
  if(wear&&!WEARER.test(hum||ani)){withs.unshift(wear);wear=""}      /* a charm does not wear a blouse */
  if(wear&&hand&&!hum){withs.unshift(wear);wear=""}                  /* a hand does not wear a blouse either */
  var subjTok=subj.toLowerCase().replace(/^(a|an|the)\\s+/,"").split(" ");
  withs=withs.filter(function(x){
    var tk=x.toLowerCase().split(" ");
    if(tk.some(function(q){return q.length>2&&subjTok.indexOf(q)>=0}))return false;   /* not the subject again */
    return true;
  });''',
    'batchDesc subject')

rep('''  var out1=descFit(cap1(core.join(" ")));
  if(out1.split(" ").filter(Boolean).length>=9)return out1;''',
    '''  var out1=descFit(cap1(core.join(" ")));
  if(descSuspect(out1)==="repeat"){
    core=[shot+" of "+subj];
    if(wear)core.push("wearing "+withArt(wear));
    if(bg)core.push("against a "+String(bg).replace(/^(a|an|the)\\s+/i,""));
    out1=descFit(cap1(core.join(" ")));
  }
  if(out1.split(" ").filter(Boolean).length>=9)return out1;''',
    'batchDesc repeat')

# ---------------------------------------------------------------- 4. flag a caption at save time
rep('''category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]),ts:Date.now()};''',
    '''category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]).concat(descSuspect(d)?["desc_review"]:[]),ts:Date.now()};''',
    'writeBatchItem flag')

# ---------------------------------------------------------------- 5. the flag shows on the row and counts as "needs a look"
rep('''var renderListSoon=''','''var EXTRA_FLAGS={desc_review:{en:"check the caption",ar:"راجع الوصف"}};
var renderListSoon=''','extra flags')

rep('''(it.flags||[]).forEach(function(f){var v=t("flag_"+f);if(v&&v!=="flag_"+f&&parts.indexOf(v)<0)parts.push(v)})''',
    '''(it.flags||[]).forEach(function(f){var v=(EXTRA_FLAGS[f]?EXTRA_FLAGS[f][lang==="ar"?"ar":"en"]:t("flag_"+f));if(v&&v!=="flag_"+f&&parts.indexOf(v)<0)parts.push(v)})''',
    'flag chip')

rep('''    if(st==="review"&&!(it.status==="done"&&validate(it).length))return;''',
    '''    if(st==="review"&&!(it.status==="done"&&(validate(it).length||(it.flags||[]).indexOf("desc_review")>=0)))return;''',
    'review filter')

# ---------------------------------------------------------------- 6. a button that audits the captions already in the list
rep('''      <button class="sm" id="bRestore" hidden></button>''',
    '''      <button class="sm" id="bRestore" hidden></button>
      <button class="sm" id="bAudit"></button>''',
    'audit button')

rep('''  $("bRestore").onclick=restoreSelected;''',
    '''  $("bRestore").onclick=restoreSelected;
  $("bAudit").onclick=function(){
    var bad=[],n=0;
    items.forEach(function(it){
      if(it.status!=="done")return;
      var s=descSuspect(it.description||"");
      it.flags=(it.flags||[]).filter(function(f){return f!=="desc_review"});
      if(s){it.flags.push("desc_review");bad.push(it);n++}
    });
    putMany(bad).then(function(){renderAll();renderList();
      banner(n?L2("اتفحصت العناوين: "+n+" عنوان محتاج مراجعة، ظاهرين في تبويب النتائج","Checked the captions: "+n+" need a look, they are in the results tab")
               :L2("اتفحصت العناوين: مفيش ولا عنوان فيه تكرار أو فاعل غلط","Checked the captions: none repeats a word or wears the wrong subject"),"audit",!!n)});
  };''',
    'audit handler')

rep('''  if($("bRestore")){$("bRestore").hidden=!trashView;''',
    '''  if($("bAudit")){$("bAudit").textContent=L2("فحص العناوين","Check captions")}
  if($("bRestore")){$("bRestore").hidden=!trashView;''',
    'audit label')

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
