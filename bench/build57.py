import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v56";', 'var BUILD_STAMP="v57";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v56">',
    '<link rel="manifest" href="manifest.webmanifest?v=v57">', 'manifest')

# ---- 2) the numbers: their own line, isolated from the Arabic word, never glued to it
rep('.stat{background:var(--bg);border-radius:10px;padding:8px;text-align:center}',
    '.stat{background:var(--bg);border-radius:10px;padding:8px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}', 'stat-box')
rep('.stat b{display:block;font-size:22px}',
    '.stat b{display:block;font-size:22px;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}', 'stat-num')
rep('.stat span{font-size:12px;color:var(--muted)}',
    '.stat span{font-size:12px;color:var(--muted);unicode-bidi:isolate}', 'stat-lbl')
rep('.rcounts b{color:var(--fg,inherit)}',
    '.rcounts b{color:var(--fg,inherit);direction:ltr;unicode-bidi:isolate;margin-inline-end:3px}', 'rcounts-num')
rep('h("b",{text:String(x[1])})," "+t(x[0])',
    'h("b",{text:String(x[1])}),"\\u00A0"+t(x[0])', 'rcounts-space')

# ---- 3) one honest sentence about the request mode, in every language
LINES = {
 'Batch mode: up to {n} photos travel in one Google request, so a run needs about one request per {n} photos.': 'One photo = one Google request.',
 'وضع الدفعات: بيتبعت {n} صور في طلب جوجل واحد، فالتشغيل بياخد طلب واحد لكل {n} صور تقريباً.': 'كل صورة = طلب واحد لجوجل.',
 "Mode par lots : jusqu'à {n} photos dans une seule requête Google, donc environ une requête par {n} photos.": 'Une photo = une requête Google.',
 'Modo por lotes: hasta {n} fotos en una sola petición a Google, así que se necesita una petición por cada {n} fotos.': 'Una foto = una petición a Google.',
 'Stapelmodus: bis zu {n} Fotos in einer Google-Anfrage, also etwa eine Anfrage pro {n} Fotos.': 'Ein Foto = eine Google-Anfrage.',
 'Modalità a lotti: fino a {n} foto in una sola richiesta a Google, quindi circa una richiesta ogni {n} foto.': 'Una foto = una richiesta a Google.',
 'Modo por lotes: até {n} fotos num único pedido ao Google, por isso é cerca de um pedido por cada {n} fotos.': 'Uma foto = um pedido ao Google.',
 'Пакетный режим: до {n} фото в одном запросе к Google, то есть примерно один запрос на каждые {n} фото.': 'Одно фото = один запрос к Google.',
 'Toplu mod: {n} fotoğrafa kadar tek Google isteğinde gider, yani yaklaşık her {n} fotoğraf için bir istek.': 'Bir fotoğraf = bir Google isteği.',
 '批量模式：最多 {n} 张照片放在一个 Google 请求里，因此大约每 {n} 张照片用一个请求。': '一张照片 = 一个 Google 请求。',
 'バッチモード：最大 {n} 枚の写真を 1 回の Google リクエストで送るため、{n} 枚につき約 1 リクエストです。': '写真 1 枚 = Google リクエスト 1 回。',
 '일괄 모드: 최대 {n}장의 사진을 Google 요청 하나로 보내므로 {n}장당 약 1회 요청입니다.': '사진 1장 = Google 요청 1회.',
}
done = 0
for old, new in LINES.items():
    o = '"batch_line":"' + old + '"'
    if app.count(o) == 1:
        app = app.replace(o, '"batch_line":"' + new + '"', 1)
        done += 1
assert done == 12, ('batch_line replaced', done)

# ---- 4) the clock starts on Start, not on picking the photos
rep('  ctl.running=true;ctl.stop=false;ctl.runDone=0;netErrStreak=0;',
    '  ctl.running=true;ctl.stop=false;ctl.runDone=0;netErrStreak=0;\n  if(!ctl.done&&!ctl.failed){ctl.elapsed=0;ctl.runStart=0}   /* a fresh run counts from Start */', 'elapsed-reset')

# ---- 5) CSP hashes after the last edit
SCRIPT_RE = re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>')
_scripts = [m.group(2) for m in SCRIPT_RE.finditer(app)]
assert len(_scripts) == 2, len(_scripts)
_hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in _scripts]
_csp = re.compile(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)')
_m = _csp.search(app)
assert _m, 'csp meta not found'
app = app[: _m.start(2)] + ' '.join(_hashes) + app[_m.end(2):]
# the stylesheet is hashed too: editing the CSS without re-hashing it blocks every style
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
