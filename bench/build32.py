import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. articles that fit the noun
GUARDS = r'''/* ---------- articles that fit the noun ----------
   "a lipstick" and "a long hair" and "a arms raised" are the kind of English that made him stop the upload.
   Mass nouns and plurals take no article; only a countable singular thing gets "a" or "an". */
var MASS_HEAD=/^(lipstick|makeup|blush|gloss|hair|skin|jewelry|jewellery|fabric|satin|silk|denim|leather|polish|eyeshadow|mascara|foundation|nails|highlights|manicure|arms|hands|fingers|rings|earrings|bracelet|necklace|water|coffee|food|freckles|head|face|lips|eyes|shoulders|legs)$/;
function art(x){
  x=String(x||"").trim();
  if(!x)return x;
  if(/^(a|an|the|one|two|three|four|five|several|many|some|\d+)\b/i.test(x))return x;
  var toks=x.toLowerCase().split(" "),head=toks[toks.length-1];
  var GARM=/^(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|corset|halter|gown|cardigan|shorts|leggings|jumpsuit|bra|bikini|robe|vest|necklace|ring|bracelet|earring|scarf|hat|bag)$/;
  if(GARM.test(head))return withArt(x);                /* a countable thing: "a silver satin top" */
  var mass=toks.some(function(t){return MASS_HEAD.test(t)||(/[^s]s$/.test(t)&&!/^(glass|dress|grass|class|canvas)$/.test(t))});
  if(mass)return x;                                    /* "lipstick", "long hair", "arms raised", "head tilted back" */
  return withArt(x);
}
/* the caption is assembled, then shortened until it fits without cutting a phrase in half */
var CAP_DANGLE=/^(against|with|and|in|on|of|at|a|an|the|by|from|near|over|under|to)$/i;
function capAssemble(shot,subj,wear,withs,bg){
  var parts=[shot+" of "+subj];
  if(wear)parts.push("wearing "+art(wear));
  if(withs.length)parts.push((wear?", with ":"with ")+withs.map(art).join(" and "));
  if(bg)parts.push("against a "+String(bg).replace(/^(a|an|the)\s+/i,""));
  var out=parts.join(" ").replace(/\s+/g," ").trim();
  var w=out.split(" ");
  while(w.length&&CAP_DANGLE.test(w[w.length-1]))w.pop();
  return cap1(w.join(" "));
}
function capBuild(shot,subj,wear,withs,bg){
  var bgShort=bg?String(bg).split(" ").slice(-1)[0]:"";        /* "dark brown background" -> "background" */
  var tries=[[withs.slice(0,2),bg],[withs.slice(0,1),bg],[withs.slice(0,2),bgShort],[withs.slice(0,1),bgShort],[[],bg],[],[]];
  for(var i=0;i<tries.length;i++){
    var pair=tries[i]||[];
    var out=capAssemble(shot,subj,wear,pair[0]||[],pair[1]===undefined?bg:pair[1]);
    var wc=out.split(" ").filter(Boolean).length;
    if(wc>=9&&wc<=19&&!CAP_DANGLE.test(out.split(" ").pop()))return out;
  }
  return capAssemble(shot,subj,wear,withs.slice(0,1),bg);
}
'''
anchor = 'function batchDesc(e,vis){'
i = app.index(anchor)
app = app[:i] + GUARDS + app[i:]

# ---------------------------------------------------------------- 2. batchDesc uses them
rep('''  var core=[shot+" of "+subj];
  if(wear)core.push("wearing "+withArt(wear));
  if(withs.length)core.push((wear?", with ":" with ")+withs.slice(0,2).map(withArt).join(" and "));
  if(bg)core.push("against a "+String(bg).replace(/^(a|an|the)\\s+/i,""));
  var out1=descFit(cap1(core.join(" ")));''',
    '''  var out1=descFit(capBuild(shot,subj,wear,withs,bg));''',
    'batchDesc assemble')

rep('''  if(descSuspect(out1)==="repeat"){
    core=[shot+" of "+subj];
    if(wear)core.push("wearing "+withArt(wear));
    if(bg)core.push("against a "+String(bg).replace(/^(a|an|the)\\s+/i,""));
    out1=descFit(cap1(core.join(" ")));
  }''',
    '''  if(descSuspect(out1)==="repeat")out1=descFit(capBuild(shot,subj,wear,[],bg));''',
    'batchDesc repeat')

rep('''  var core2=shot+" of "+subj+(wear?" wearing "+withArt(wear):"")+(withs.length?" with "+withs.slice(0,3).join(", "):"")+(bg?" against a "+bg:"")+(light?" in "+light:"");
  return descFit(cap1(core2));''',
    '''  var core2=shot+" of "+subj+(wear?" wearing "+art(wear):"")+(withs.length?" with "+withs.slice(0,2).map(art).join(" and "):"")+(bg?" against a "+bg:"")+(light?" in "+light:"");
  return descFit(cap1(core2));''',
    'batchDesc fallback')

# ---------------------------------------------------------------- 3. nothing is saved that breaks his three rules
rep('''  if(!kw.length)return null;                                  /* nothing usable: let the run retry this photo */''',
    '''  if(!kw.length)return null;                                  /* nothing usable: let the run retry this photo */
  if(kw.length<BATCH_KW)return null;                           /* under 50 after every top-up: retry, never save it short */''',
    'reject short')


rep(r'''  var props=items.filter(function(x){return !/\b(light|lighting|daylight|sunlight|shadow|shadows|soft|warm|cool)\b/i.test(x)});
  var subj="";''',
    r'''  var props=items.filter(function(x){return !/\b(light|lighting|daylight|sunlight|shadow|shadows|soft|warm|cool)\b/i.test(x)});
  items=props;                                                   /* a light is never the thing the photo is of */
  var subj="";''',
    'light is never the subject')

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
