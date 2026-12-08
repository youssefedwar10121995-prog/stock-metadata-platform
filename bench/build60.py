import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v59";', 'var BUILD_STAMP="v60";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v59">',
    '<link rel="manifest" href="manifest.webmanifest?v=v60">', 'manifest')

# ---- 2) the prompt: every keyword needs something visible, the filler is named and refused
OLD_PROMPT = '''function batchPrompt(n){
  return "Describe each attached photo for Shutterstock. Reply with JSON only: an array of exactly "+n+" objects, in the same order as the photos, each with the keys title, description, keywords, category.\\n"+
  "title: 5 to 8 words in English, what the photo shows.\\n"+
  "description: 2 to 3 sentences in English, 30 to 50 words, only what is visible: the subject, the colours, the materials, the background, the light.\\n"+
  "keywords: 20 to 30 keywords in English, lowercase, single words or 2 to 3 word phrases, the most important first, only things that are visible in THIS photo. No brand names, no people's names, no camera settings, no full sentences.\\n"+
  "category: exactly one of: "+SS_CATS.join(", ")+".\\n"+
  "English only. Nothing outside the JSON.";
}'''
NEW_PROMPT = '''function batchPrompt(n){
  return "Describe each attached photo for Shutterstock. Reply with JSON only: an array of exactly "+n+" objects, in the same order as the photos, each with the keys title, description, keywords, category.\\n"+
  "title: 5 to 8 words in English, what the photo shows.\\n"+
  "description: 2 to 3 sentences in English, 30 to 50 words, only what is visible: the subject, the colours, the materials, the background, the light.\\n"+
  "keywords: 20 to 30 keywords in English, lowercase, the most important first. Every keyword must point at something you can SEE in that photo: the object, its material, its colour, the body part it sits on, the background, the light. Use nouns and plain descriptors, and make two or three of them a compound phrase the buyers search for (gold bangle, crystal bracelet, silver ring, beige background). No sentences, no brand names, no people's names, no camera settings.\\n"+
  "NEVER write these, they are filler that describes no photo: no people, detail shot, simple design, style, adornment, refined, simple, elegant, beautiful, composition, lighting, concept, background texture.\\n"+
  "Write \\"copy space\\" only if a large empty area really is visible in that photo. Write \\"macro\\" only if the photo really is an extreme close-up. Otherwise leave both out.\\n"+
  "category: exactly one of: "+SS_CATS.join(", ")+".\\n"+
  "English only. Nothing outside the JSON.";
}'''
rep(OLD_PROMPT, NEW_PROMPT, 'prompt')

# ---- 3) the same ban, enforced after the reply (a prompt can be ignored, this cannot)
BAN = '''var KW_SPAM=["no people","detail shot","simple design","style","adornment","refined","simple","elegant","beautiful",
 "composition","lighting","concept","background texture","photography","photo","image","picture","close up shot","closeup"];
var KW_SPAM_MAP={};KW_SPAM.forEach(function(w){KW_SPAM_MAP[w]=1});
function kwSpam(t){return !!KW_SPAM_MAP[String(t||"").toLowerCase().replace(/\\s+/g," ").trim()]}
'''
rep('function normBatchEntry(e){', BAN + 'function normBatchEntry(e){', 'spam-def')
rep('''    if(!t||t.length<2)return;
    if(BRANDS.test(t))return;                     /* a brand or a person's name never ships */''',
'''    if(!t||t.length<2)return;
    if(BRANDS.test(t))return;                     /* a brand or a person's name never ships */
    if(kwSpam(t))return;                          /* filler that describes no photo */''', 'spam-norm')
rep('''    if(!t||seen[t]||BRANDS.test(t))return;seen[t]=1;out.push(t);''',
'''    if(!t||seen[t]||BRANDS.test(t)||kwSpam(t))return;seen[t]=1;out.push(t);''', 'spam-repair')

# ---- 4) CSP hashes for scripts and styles after the last edit
SCRIPT_RE = re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>')
_scripts = [m.group(2) for m in SCRIPT_RE.finditer(app)]
assert len(_scripts) == 2, len(_scripts)
_h = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _scripts]
_csp = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
_m = _csp.search(app)
assert _m, 'csp meta not found'
app = app[: _m.start(2)] + ' '.join(_h) + app[_m.end(2):]
STYLE_RE = re.compile(r'<style\b[^>]*>([\s\S]*?)</style>')
_styles = [m.group(1) for m in STYLE_RE.finditer(app)]
assert _styles, 'no style block'
_sh = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _styles]
_csp2 = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?style-src )([^;]*)(;)')
_m2 = _csp2.search(app)
assert _m2, 'style-src not found'
app = app[: _m2.start(2)] + ' '.join(_sh) + app[_m2.end(2):]
open(dst, 'w', encoding='utf-8').write(app)
print('built', dst, len(app), 'bytes')
