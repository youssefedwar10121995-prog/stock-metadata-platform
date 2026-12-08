import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. three more caption faults: a phrase twice, a dangling last word, "wearing" on a thing
rep('''function descSuspect(d){
  d=String(d||"");
  if(capRepeat(d))return "repeat";
  var m=d.match(/^(.{0,60}?)\\bwearing\\b/i);
  if(m&&!WEARER.test(m[1]))return "subject";
  return "";
}''',
'''function capWords(d){return String(d||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\\s+/).filter(Boolean)}
/* the same two-or-more words twice in one caption: "circular ring design with circular ring design" */
function capPhraseRepeat(d){
  var w=capWords(d);
  for(var n=4;n>=2;n--){
    for(var i=0;i+n<=w.length;i++){
      var g=w.slice(i,i+n).join(" ");
      for(var j=i+n;j+n<=w.length;j++)if(w.slice(j,j+n).join(" ")===g)return g;
    }
  }
  return "";
}
function capDangle(d){
  var w=capWords(d);
  return !!(w.length&&CAP_DANGLE.test(w[w.length-1]));
}
function descSuspect(d){
  d=String(d||"");
  if(capPhraseRepeat(d))return "repeat";
  if(capRepeat(d))return "repeat";
  if(capDangle(d))return "dangle";
  var m=d.match(/^(.{0,60}?)\\bwearing\\b/i);
  if(m&&!WEARER.test(m[1]))return "subject";
  return "";
}
/* ---------- repairing a caption that is already saved ----------
   Only repairs that cannot make a true caption false: cut a dangling last word, drop a phrase that repeats,
   turn "a ring wearing a top" into "a ring with a top". Anything needing the photo is flagged, not guessed. */
function dropPhraseRepeat(d){
  var w=String(d||"").split(/\\s+/).filter(Boolean);
  for(var guard=0;guard<4;guard++){
    var low=w.map(function(x){return x.toLowerCase().replace(/[^a-z0-9]/g,"")});
    var hit=false;
    for(var n=4;n>=2&&!hit;n--){
      for(var i=0;i+n<=w.length&&!hit;i++){
        for(var j=i+n;j+n<=w.length;j++){
          if(low.slice(i,i+n).join(" ")===low.slice(j,j+n).join(" ")){
            w=w.slice(0,j).concat(w.slice(j+n));
            hit=true;break;
          }
        }
      }
    }
    if(!hit)break;
  }
  return w.join(" ")
    .replace(/\\b(with|and|of|in|on|at)\\s+(and|with)\\b/gi,"$1")
    .replace(/\\b(with)\\s+(on|in|at|against|near)\\b/gi,"$2")
    .replace(/\\s*,\\s*,+/g,",").replace(/\\s+([,.;])/g,"$1").replace(/\\s+/g," ").trim();
}
function fixCaptionSafe(d){
  d=dropPhraseRepeat(d);
  var m=d.match(/^(.{0,60}?)\\bwearing\\b/i);
  if(m&&!WEARER.test(m[1]))d=d.replace(/\\bwearing\\b/i,"with");
  var out=String(d||"").replace(/\\s+/g," ").replace(/,\\s*,+/g,",").replace(/\\s+([,.;])/g,"$1");
  var words=out.split(" "),keep=[];
  words.forEach(function(w){
    var k=w.toLowerCase().replace(/[^a-z0-9]/g,"");
    var pk=(keep.length?keep[keep.length-1].toLowerCase().replace(/[^a-z0-9]/g,""):"");
    if(k&&k===pk)return;
    keep.push(w);
  });
  while(keep.length>6&&CAP_DANGLE.test(keep[keep.length-1].toLowerCase().replace(/[^a-z]/g,"")))keep.pop();
  return cap1(keep.join(" ").replace(/\\s+/g," ").trim());
}''',
 'caption faults')

# 1b. the older repair function still sits later in the file and would win: rename it
rep('function fixCaptionSafe(d){\n  var out=String(d||"").replace(/\\s+/g," ")',
    'function fixCaptionSafeLegacy(d){\n  var out=String(d||"").replace(/\\s+/g," ")',
    'legacy fixCaptionSafe')

# 2. a caption that fails any of these is never accepted as the model wrote it
rep('''  if(descSuspect(d))return false;                       /* same word twice, or a thing that cannot wear is said to wear */''',
    '''  if(descSuspect(d))return false;                       /* repeated word or phrase, dangling tail, or a thing that cannot wear */''',
    'descBatchOk')

# 3. nothing is saved that breaks a rule: rebuild, and if it is still wrong, do not save it
rep('''  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */''',
    '''  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */
  if(descSuspect(d))return null;                               /* a caption we cannot stand behind: retry the photo */''',
    'reject bad caption')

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
