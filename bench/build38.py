import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

HELPERS = '''/* ---------- two photos, two captions ----------
   Shutterstock treats identical descriptions across a batch as duplicates, and a duplicate caption in the
   file hurts the account. A caption already used by another photo in the batch is described from a
   different angle instead: another shot type, another way of saying where the subject sits. */
var SHOT_VARS={
  "Close-up portrait":["Portrait","Head and shoulders shot","Studio portrait","Close-up shot"],
  "Head and shoulders shot":["Portrait","Close-up portrait","Studio portrait","Close-up shot"],
  "Studio portrait":["Portrait","Close-up portrait","Head and shoulders shot","Close-up shot"],
  "Close-up shot":["Close-up","Detail shot","Studio close-up","Close-up portrait"],
  "Close-up":["Detail shot","Close-up shot","Studio close-up","Macro shot"],
  "Studio close-up":["Close-up","Detail shot","Close-up shot","Close-up portrait"],
  "Portrait":["Close-up portrait","Head and shoulders shot","Studio portrait","Close-up shot"],
  "Half body shot":["Medium shot","Waist-up shot","Half length portrait","Portrait"],
  "Medium shot":["Half body shot","Waist-up shot","Medium close-up","Portrait"],
  "Full body shot":["Full length shot","Full length portrait","Wide shot","Full body portrait"],
  "Wide shot":["Full body shot","Full length shot","Wide angle shot","Full length portrait"],
  "Detail shot":["Close-up","Macro shot","Close-up detail","Studio close-up"]
};
var BG_PREP=["on","set against","in front of"];
function descKey(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").replace(/^\\s+|\\s+$/g,"")}
function descVariants(d){
  d=String(d||"");var out=[],shot="",alts=[];
  Object.keys(SHOT_VARS).forEach(function(k){
    if(d.toLowerCase().indexOf(k.toLowerCase()+" of ")!==0)return;
    if(k.length>shot.length){shot=k;alts=SHOT_VARS[k]}
  });
  var bgm=d.match(/\\b(against|in front of|on|set against|with)\\s+(a|an|the)\\s+([^,]+)$/i);
  var head=bgm?d.slice(0,bgm.index):d,tail=bgm?(bgm[2]+" "+bgm[3]):"";
  /* only a variant the repair pass leaves alone: a phrasing it would cut ("in front of a" repeats "of a")
     is no variation at all. The shot type changes first, the background phrasing second. */
  function push(s){s=String(s||"").replace(/\\s+/g," ").trim();
    if(!s||descKey(s)===descKey(d))return;
    if(descKey(fixCaptionSafe(s))!==descKey(s))return;
    out.push(s)}
  alts.forEach(function(a){
    var h2=shot?head.replace(new RegExp("^"+shot,"i"),a):head;
    push(h2+(bgm?" "+bgm[1]+" "+tail:""));
    if(bgm)BG_PREP.forEach(function(p){if(p.toLowerCase()!==bgm[1].toLowerCase())push(h2+" "+p+" "+tail)});
  });
  if(bgm)BG_PREP.forEach(function(p){push(head+p+" "+tail)});
  return out;
}
function descUsed(exceptHash){
  var u={};
  items.forEach(function(it){
    if(it.status!=="done"||it.trash)return;
    if(exceptHash&&it.hash===exceptHash)return;
    var k=descKey(fixCaptionSafe(it.description||""));
    if(k)u[k]=1;
  });
  return u;
}
function uniqDesc(o,used){
  used=used||{};
  var d=fixCaptionSafe(o.description||""),k=descKey(d);
  if(!k)return {description:d,changed:false,dup:false};
  if(!used[k]){used[k]=1;return {description:d,changed:false,dup:false}}
  var vis=(o.visible||[]),cands=descVariants(d);
  for(var i=0;i<cands.length;i++){
    var c=fixCaptionSafe(cands[i]),ck=descKey(c);
    if(!ck||used[ck]||descSuspect(c))continue;
    if(vis.length&&!descBatchOk(c,vis))continue;
    used[ck]=1;
    return {description:c,changed:c!==String(o.description||""),dup:false};
  }
  used[k]=1;
  return {description:d,changed:d!==String(o.description||""),dup:true};
}
function writeBatchItem(x,e0){'''
rep('function writeBatchItem(x,e0){', HELPERS, 'dedupe helpers')

rep('''  var d=e.description;
  /* batch rows carry no separate title''',
    '''  var d=e.description;
  var uq=uniqDesc({description:d,visible:e.visible||[]},descUsed(x.hash));   /* never the same caption twice */
  if(uq.changed)d=uq.description;
  /* batch rows carry no separate title''',
    'batch dedupe')

rep('''  if(x.thumb instanceof Blob)it.thumb=x.thumb;''',
    '''  if(uq.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title")}
  if(x.thumb instanceof Blob)it.thumb=x.thumb;''',
    'batch dup flag')

rep('''    var thb=th.thumb||(old&&old.thumb)||(items.get(hash)&&items.get(hash).thumb);''',
    '''    var uq=uniqDesc({description:r.description,visible:[]},descUsed(hash));
    if(uq.changed)r.description=uq.description;
    if(uq.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title")}
    var thb=th.thumb||(old&&old.thumb)||(items.get(hash)&&items.get(hash).thumb);''',
    'single dedupe')

rep('''    putMany(bad).then(function(){renderAll();renderList();
      banner(n?L2("اتفحصت العناوين: "+n+" عنوان محتاج مراجعة، ظاهرين في تبويب النتائج","Checked the captions: "+n+" need a look, they are in the results tab")
               :L2("اتفحصت العناوين: مفيش ولا عنوان فيه تكرار أو فاعل غلط","Checked the captions: none repeats a word or wears the wrong subject"),"audit",!!n)''',
    '''    /* no two photos in the batch may end up with the same caption */
    var seenD={},dups=0;
    bad.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
    bad.forEach(function(it){
      var u=uniqDesc({description:it.description,visible:it.visible||[]},seenD);
      if(u.changed){it.description=u.description;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});
      if(u.dup){it.flags.push("dup_title");dups++;n++}
    });
    putMany(bad).then(function(){renderAll();renderList();
      var msg=n?L2("اتفحصت العناوين: "+n+" عنوان محتاج مراجعة، ظاهرين في تبويب النتائج","Checked the captions: "+n+" need a look, they are in the results tab")
               :L2("اتفحصت العناوين: مفيش ولا عنوان فيه تكرار أو فاعل غلط","Checked the captions: none repeats a word or wears the wrong subject");
      if(dups)msg=msg+" · "+L2(dups+" عنوان كان مكرر واتعاد بصيغة تانية",dups+" duplicate caption(s) rephrased");
      banner(msg,"audit",!!n)''',
    'audit cross-row pass')

rep('''  var rows=[["Filename","Description","Keywords","Categories","Illustration","Mature Content","Editorial"]],n=0,skipped=0;''',
    '''  var rows=[["Filename","Description","Keywords","Categories","Illustration","Mature Content","Editorial"]],n=0,skipped=0,seenD={};''',
    'shutter seenD')

rep('''    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<BATCH_KW){skipped++;return}''',
    '''    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<BATCH_KW){skipped++;return}
    d=d.replace(/[.\s]+$/,"");                          /* a stock description carries no full stop */
    if(seenD[descKey(d)]){skipped++;return}             /* the same caption twice in one upload reads as duplicate */
    seenD[descKey(d)]=1;''',
    'shutter dup hold-back')

rep('''  var rows=[["Filename","Title","Description","Keywords","needs_review"]],n=0,rev=0,minkw=1e9;''',
    '''  var rows=[["Filename","Title","Description","Keywords","needs_review"]],n=0,rev=0,minkw=1e9,seenD={};''',
    'allrows seenD')

rep('''    var bad=!!descSuspect(d)||validate(it).length>0;''',
    '''    var bad=!!descSuspect(d)||validate(it).length>0;
    if(seenD[descKey(d)])bad=true;                      /* same caption as an earlier row: needs a look */
    seenD[descKey(d)]=1;''',
    'allrows dup flag')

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
