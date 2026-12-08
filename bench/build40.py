import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()
def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)

# 1. one vision call per photo: he wants the model to look at each image on its own
rep('var BATCH_ON=true,BATCH_MAX=10,BATCH_KW=50;',
    'var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50;   // one image per request: every photo gets its own vision call',
    'one call per photo')

# 2. the prompt now names the visible part and bans the person/garment-part habit
old_vis = r'''  "visible: 18 to 25 short items (one to three words each) of what you can ACTUALLY SEE in that image: the subject, each garment and accessory with its colour, make-up, jewellery, every object, the background, the light and the camera view. This list is the evidence for everything else: every keyword you give below must trace back to one of these items. Never list something you cannot see.\n"+'''
new_vis = r'''  "visible: 18 to 25 short items (one to three words each) of what you can ACTUALLY SEE in that image. Name the body part by its own name when the photo shows one: hand, wrist, fingers, neck, ear, leg, foot, arm, shoulder, chest. A wrist with a bracelet is \"wrist\", never \"person\". Then the jewellery or object by its exact name (ring, bracelet, necklace, chain, earrings, set), how many there are, their order when stacked, the metal (gold, silver, rose gold, bronze) and any stone (pearl, crystal, diamond) only when the photo shows it. Then the clothing as a garment worn on the body (\"black long-sleeved top\"): sleeve, cuff, hem and collar are parts of a garment and are never a thing anybody wears. Then the background colour and surface, the light, and the camera view. Every keyword below must trace back to one of these items. Never list something you cannot see.\n"+'''
rep(old_vis, new_vis, 'visible rule')

old_desc = r'''  "description: ONE stock caption of 100 to 200 characters, in the standard shape: start with the shot type (close-up portrait, half body shot, full body shot, medium shot, detail shot, wide shot), then \"of\" and the subject, then what the person wears or holds, then the setting. One sentence only, plain words, never a list of words. Never start with She, He, They, It, Her or His. No mood, emotion or personality words, no second sentence, no brand names, no file names.\n"+'''
new_desc = r'''  "description: ONE stock caption of 100 to 200 characters in this exact shape: the framing, then \" of \", then the visible subject (the body part or the object), then \" with \" the jewellery or object, then \" on \" the clothing when the subject is a body part, then \" against a \" and the background. Example: \"Close-up of a hand with stacked gold rings on a black long-sleeved top against a grey background\". One sentence, no full stop at the end, plain words, never a list. Never write person, people or model when the photo shows a body part. Never put sleeve, cuff, hem or collar after wearing. Never start with She, He, They, It, Her or His. No mood words, no second sentence, no brand names, no file names, no words like professional, beauty model or professional makeup.\n"+'''
rep(old_desc, new_desc, 'description shape')

rep('  $("bStart").onclick=startRun;$("bPause").onclick=pause;',
    '  $("bStart").onclick=startRun;$("bCopyLast").onclick=copyLast;$("bPause").onclick=pause;',
    'copy last handler')
rep('  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}',
    '  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}\n'
    '  if($("bCopyLast")){$("bCopyLast").textContent=L2("انسخ أوصاف آخر ٥","Copy the last 5")}',
    'copy last label')

# 3. one tap to copy the descriptions of the last run, so five photos can be checked by eye before a big run
rep('      <button class="pri" id="bStart"></button>',
    '      <button class="pri" id="bStart"></button>\n      <button class="sm" id="bCopyLast"></button>',
    'copy last button')

rep('function copyText(text,okMsg){',
'''function copyLast(){
  var arr=[];items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صور خلصت لسه","Nothing has finished yet"),"cl",true);return}
  var last=arr.slice(-5);
  var txt=last.map(function(it){return (it.names||[it.name])[0]+" :: "+(it.description||"")}).join("\\n");
  copyText(txt,L2("اتنسخ "+last.length+" وصف: اسم الملف :: الوصف","Copied "+last.length+" descriptions: filename :: description"));
}
function copyText(text,okMsg){''',
    'copy last helper')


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
