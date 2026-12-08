import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v57";', 'var BUILD_STAMP="v58";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v57">',
    '<link rel="manifest" href="manifest.webmanifest?v=v58">', 'manifest')

# ---- 2) the home panel: six numbers, one progress bar with the clock beside it, then the buttons
OLD_HOME = '''  <div class="card">
    <div class="grid" id="stats"></div>
    <div id="bar"><i></i></div>
    <p id="status" class="muted"></p>
    <p id="timeLine" class="muted" hidden></p>
    <p id="qLine" class="muted" hidden></p>
    <p id="dailyLine" class="muted" hidden></p>
    <p id="bgNote" class="bgnote" hidden></p>
    <p id="pickInfo" class="muted"></p>
    <p id="batchLine" class="muted"></p>
    <div class="row">
      <button class="pri grow" id="bPick"></button>
      <button class="pri" id="bStart"></button>
      <button class="sm" id="bCopyLast"></button>
      <button id="bPause"></button>
    </div>
    <div class="row">
      <button id="bRetry"></button>
    </div>'''
NEW_HOME = '''  <div class="card homecard">
    <div class="grid" id="stats"></div>
    <div class="progrow"><div id="bar"><i></i></div><span id="timeLine" class="elapsed" hidden></span></div>
    <p id="status" class="statusline"></p>
    <p id="batchLine" class="muted small"></p>
    <p id="pickInfo" class="muted small"></p>
    <p id="qLine" class="muted small" hidden></p>
    <p id="dailyLine" class="muted small" hidden></p>
    <p id="bgNote" class="bgnote" hidden></p>
    <div class="btns"><button class="pri wide" id="bPick"></button></div>
    <div class="btns">
      <button class="pri grow" id="bStart"></button>
      <button class="grow" id="bPause"></button>
      <button class="grow" id="bRetry"></button>
    </div>
    <div class="btns"><button class="sm grow" id="bCopyLast"></button></div>'''
rep(OLD_HOME, NEW_HOME, 'home-markup')

# ---- 3) a phone-first stylesheet, appended so it wins over the old rules
CSS = '''
/* ---- v58: phone-first layout (Redmi 15C and any small screen) ---- */
main{padding:10px 10px 28px}
.card{padding:12px;border-radius:14px;margin-bottom:10px}
#stats.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.stat{padding:10px 4px;border-radius:12px;gap:3px}
.stat b{font-size:20px;line-height:1.05}
.stat span{font-size:11px;line-height:1.3}
.progrow{display:flex;align-items:center;gap:10px;margin-top:12px}
.progrow #bar{flex:1;height:8px;border-radius:99px;overflow:hidden;background:var(--chip);margin:0}
.progrow #bar i{display:block;height:100%;width:0;border-radius:99px;background:var(--pri)}
.elapsed{font-size:12px;color:var(--muted);white-space:nowrap;direction:ltr;unicode-bidi:isolate}
.statusline{margin:10px 0 0;font-size:14px;line-height:1.55;font-weight:600}
p.muted.small,#pickInfo,#batchLine,#qLine,#dailyLine{font-size:12.5px;line-height:1.65;margin:6px 0 0}
.btns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.btns button{min-height:46px;border-radius:12px;font-size:15px;padding:8px 14px}
.btns .wide{flex:1 1 100%}
.btns .grow{flex:1 1 0;min-width:0}
header h1{font-size:16px;line-height:1.2}
nav button{min-height:46px;font-size:14px}
.item{padding:10px;border-radius:12px}
.item .txt button{width:100%;margin-top:6px;min-height:40px;font-size:13px}
.ds{font-size:13px;line-height:1.6}
.kw{font-size:12px;line-height:1.65;overflow-wrap:anywhere}
.thumb{width:72px;height:72px}
.cbody{gap:8px}
#foot{font-size:12px;gap:4px 10px}
@media(min-width:680px){main{max-width:760px;margin:0 auto}.stat b{font-size:24px}}
'''
_i = app.rfind('</style>')
assert _i > 0, 'no style block'
app = app[:_i] + CSS + app[_i:]


# ---- 5) no empty button on the home card: "copy the last 5" moves to the results toolbar
rep('    <div class="btns"><button class="sm grow" id="bCopyLast"></button></div>\n', '', 'copy-last-home')
rep('      <button class="sm" id="bAudit"></button>',
    '      <button class="sm" id="bAudit"></button>\n      <button class="sm" id="bCopyLast"></button>', 'copy-last-results')

# ---- 6) every number inside an Arabic sentence is isolated, so it cannot land on the wrong word
rep('function kwReasonLine(dg,nkw){',
    'function isoNum(n){return "\\u2066"+n+"\\u2069"}\nfunction kwReasonLine(dg,nkw){', 'isonum')
app = app.replace('("الموديل رجّع "+inN+" كلمة · اترفضت "+Math.max(0,inN-(dg.kept|0))+" · الناتج النهائي "+nkw)',
                  '("الموديل رجّع "+isoNum(inN)+" كلمة · اترفضت "+isoNum(Math.max(0,inN-(dg.kept|0)))+" · الناتج النهائي "+isoNum(nkw))')
app = app.replace('(un+" مش مدعومة في الوصف")', '(isoNum(un)+" مش مدعومة في الوصف")')
app = app.replace('(gen+" عامة أو كلمة لوحدها")', '(isoNum(gen)+" عامة أو كلمة لوحدها")')
app = app.replace('(ss+" علامة تجارية أو حساسة")', '(isoNum(ss)+" علامة تجارية أو حساسة")')
app = app.replace('(dup+" مكررة")', '(isoNum(dup)+" مكررة")')
app = app.replace('("كمّلت "+dg.topup+" من وصف الصورة")', '("كمّلت "+isoNum(dg.topup)+" من وصف الصورة")')
app = app.replace('L2("طلبات جوجل للصورة دي: "+it.req,"Google requests for this photo: "+it.req)',
                  'L2("طلبات جوجل للصورة دي: "+isoNum(it.req),"Google requests for this photo: "+it.req)')

# ---- 7) the stale-build bar speaks the page language, and the version sits on its own line
rep('    var ar=String(navigator.language||"").slice(0,2)==="ar";',
    '    var ar=(typeof lang!=="undefined"&&lang==="ar")||String(navigator.language||"").slice(0,2)==="ar";', 'banner-lang')
app = app.replace("#fVer{display:block;opacity:.65;font-size:11px;text-align:center;padding:6px 0 2px}",
                  "#fVer{display:block;flex-basis:100%;opacity:.65;font-size:11px;text-align:center;padding:6px 0 2px}")

# ---- 4) CSP hashes for both scripts and styles after the last edit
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
