#!/usr/bin/env python3
"""Server mode: the page sends Gemini requests through the Apps Script proxy, keys stay on the
server, the slot is chosen by hand and never switches by itself.
Usage: python3 bench/buildproxy.py <in.html> <out.html>
"""
import re, sys, hashlib, base64

src, out = sys.argv[1], sys.argv[2]
html = open(src, encoding='utf-8').read()

SCRIPT_RE = re.compile(r'(<script(?![^>]*src=)[^>]*>)([\s\S]*?)(</script>)')
blocks = list(SCRIPT_RE.finditer(html))
assert len(blocks) == 2, len(blocks)
app = blocks[1].group(2)

def rep(old, new, why):
    global app, html
    n = app.count(old)
    assert n == 1, 'expected exactly 1 match for %s, got %d' % (why, n)
    app = app.replace(old, new)

def rephtml(old, new, why):
    global html
    n = html.count(old)
    assert n == 1, 'expected exactly 1 match for %s, got %d' % (why, n)
    html = html.replace(old, new)

# ---- 1. preferences ----
rep('var lang="en",prefs={lang:"",theme:"auto",parallel:3,model:"",models:[],reviewAI:false,gapReview:false,descMax:200};',
    'var lang="en",prefs={lang:"",theme:"auto",parallel:3,model:"",models:[],reviewAI:false,gapReview:false,descMax:200,proxy:false,slot:1};',
    'prefs')

# ---- 2. the proxy client ----
rep('function callModel(b64,promptText,schema,led,reason,opts){',
'''/* ===== server mode =====
   His Google keys live in the Apps Script web app (Script Properties). The page sends the request
   to that web app with a slot number he picks by hand; nothing switches slots on its own. */
var SRV={url:"https://script.google.com/macros/s/AKfycbx8qmMQ_lgKr1GfXCIS6Cqzt955pmEyS-wQgl5NJUPWulRH6qSarhOEyTkxmkroLY8/exec",token:"sm_1913e38cab8f4831044c6a527b111b2c"};
function proxyOn(){return !!prefs.proxy}
function srvPost(payload){
  return fetch(SRV.url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)}).then(function(r){return r.text()}).then(function(t){
    var j=null;try{j=JSON.parse(t)}catch(e){j=null}
    if(!j)return {status:502,json:function(){return Promise.resolve({})},text:function(){return Promise.resolve(t)}};
    if(j.ok&&j.json)return {status:200,json:function(){return Promise.resolve(j.json)},text:function(){return Promise.resolve(JSON.stringify(j.json))}};
    return {status:j.status||502,json:function(){return Promise.resolve(j)},text:function(){return Promise.resolve(t)}};
  },function(e){var er=new Error("OFFLINE");throw er});
}
function srvGen(bodyStr,model){var b={};try{b=JSON.parse(bodyStr)}catch(e){}return srvPost({action:"gen",token:SRV.token,slot:prefs.slot|0||1,model:model,body:b})}
function srvStatus(){return srvPost({action:"status",token:SRV.token})}
function srvSetup(list){return srvPost({action:"setup",token:SRV.token,keys:list})}
function callModel(b64,promptText,schema,led,reason,opts){''',
    'proxy client')

# ---- 3. the request goes through the proxy when server mode is on ----
rep('''    var n=nextKey();
    if(!n)return Promise.reject(new Error("QUOTA_ALL"));''',
'''    var n=proxyOn()?{k:{key:"proxy",status:"ok",gap:PACE_MS,until:0,inf:0,used:0,usedDay:pacificDay(),fail:0}}:nextKey();
    if(!n)return Promise.reject(new Error("QUOTA_ALL"));''',
    'key pick')

rep('gfetch(API+"models/"+encodeURIComponent(usedModel)+":generateContent",k,{method:"POST",body:body()})',
    '(proxyOn()?srvGen(body(),usedModel):gfetch(API+"models/"+encodeURIComponent(usedModel)+":generateContent",k,{method:"POST",body:body()}))',
    'request')

# ---- 4. no keys needed to start when server mode is on ----
rep('  if(!keys.filter(keyAlive).length){banner(t("err_no_keys"),"nokeys",true);return}',
    '  if(!keys.filter(keyAlive).length&&!proxyOn()){banner(t("err_no_keys"),"nokeys",true);return}',
    'start gate')

# ---- 5. workers in server mode follow the parallel setting, not the key count ----
rep('function batchWorkerCount(){var live=keys.filter(keyAlive).length,',
    'function batchWorkerCount(){var live=proxyOn()?Math.max(1,prefs.parallel|0||3):keys.filter(keyAlive).length,',
    'worker count')

# ---- 6. the settings card ----
rephtml('<section id="v-settings" hidden>',
'''<section id="v-settings" hidden>
  <div class="card" id="srvCard">
    <h2 id="tSrv">سيرفر المفاتيح</h2>
    <p class="muted" id="srvNote">المفاتيح بتتخزن على سيرفرك مرة واحدة، والموقع يبعت الطلبات عليه بدل ما يبعت المفتاح من المتصفح.</p>
    <div class="row"><button class="pri sm" id="bSrvSetup">ارفع مفاتيحك للسيرفر مرة واحدة</button><button class="sm" id="bSrvStatus">حالة السيرفر</button></div>
    <label class="row"><input type="checkbox" id="sSrvOn"> <span id="lSrvOn">استخدم سيرفر المفاتيح</span></label>
    <label for="sSrvSlot" id="lSrvSlot">المسار (سلوت)</label>
    <select id="sSrvSlot"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select>
    <p class="muted" id="srvState"></p>
  </div>''',
    'settings card')

# ---- 7. wire the controls ----
rep('''  $("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};''',
'''  $("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};
  if($("sSrvOn")){
    var srvState=function(txt){if($("srvState"))$("srvState").textContent=txt||""};
    $("sSrvOn").checked=!!prefs.proxy;$("sSrvSlot").value=String(prefs.slot||1);
    $("sSrvOn").onchange=function(){prefs.proxy=this.checked;savePrefs();srvState(prefs.proxy?"الطلبات هتعدي على السيرفر":"الطلبات هتعدي على المفتاح اللي في المتصفح")};
    $("sSrvSlot").onchange=function(){prefs.slot=parseInt(this.value,10)||1;savePrefs();srvState("المسار "+prefs.slot)};
    $("bSrvStatus").onclick=function(){srvState("...");srvStatus().then(function(r){return r.json()}).then(function(j){
      srvState(j&&j.ok?("المسارات المتاحة: "+j.slots+" · الممتلئة: "+((j.filled||[]).join(", ")||"لا شيء")):"مش قادر أوصل للسيرفر")},function(){srvState("مش قادر أوصل للسيرفر")})};
    $("bSrvSetup").onclick=function(){
      var list=keys.map(function(k){return k.key}).filter(Boolean);
      if(!list.length){srvState("مفيش مفاتيح في المتصفح تترفع");return}
      srvState("بيرفع "+list.length+" مفتاح...");
      srvSetup(list).then(function(r){return r.json()}).then(function(j){
        if(j&&j.ok){prefs.proxy=true;if($("sSrvOn"))$("sSrvOn").checked=true;keys=[];saveKeys();renderKeys();savePrefs();
          srvState("تم. المفاتيح بقت على السيرفر، واتشالت من المتصفح.");banner("تم رفع المفاتيح للسيرفر","srv",false)}
        else srvState("السيرفر رفض: "+((j&&(j.error||j.status))||"خطأ"))
      },function(){srvState("مش قادر أوصل للسيرفر")})};
  }''',
    'controls')

# write back the app script, then the html (re-scan: the card edit moved the offsets)
blocks2 = list(SCRIPT_RE.finditer(html))
assert len(blocks2) == 2, len(blocks2)
start, end = blocks2[1].span(2)
html = html[:start] + app + html[end:]

scripts = [m.group(2) for m in SCRIPT_RE.finditer(html)]
assert len(scripts) == 2
hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode() + "'" for s in scripts]
html = html.replace("connect-src https://generativelanguage.googleapis.com;", "connect-src https://generativelanguage.googleapis.com https://script.google.com;")
assert 'https://script.google.com' in html, 'connect-src not widened'
csp_re = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
m = csp_re.search(html)
assert m, 'csp meta not found'
html = html[:m.start(2)] + ' '.join(hashes) + html[m.end(2):]
open(out, 'w', encoding='utf-8').write(html)
print('built', out, len(html), 'bytes')
