import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v58";', 'var BUILD_STAMP="v59";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v58">',
    '<link rel="manifest" href="manifest.webmanifest?v=v59">', 'manifest')

# ---- 2) the stale-build bar: only when the published version is really newer
OLD_CHECK = '''      t=String(t||"").trim();
      if(!t)return;
      if(t===BUILD_STAMP){try{sessionStorage.removeItem("stamp_reload")}catch(e){}return}
      if(sessionStorage.getItem("stamp_reload")===t){showOldVersion(t);return}   /* reloaded once already: say it out loud */'''
NEW_CHECK = '''      t=String(t||"").trim();
      if(!t)return;
      /* only a real version stamp counts: "v58", "58", "V58". A 404 page, an empty body or any other
         text is not a newer build, and an equal or older one is not either. */
      if(!/^v?[0-9]+$/i.test(t))return;
      var rv=parseInt(t.replace(/[^0-9]/g,""),10),cv=parseInt(String(BUILD_STAMP).replace(/[^0-9]/g,""),10);
      if(!(rv>cv)){try{sessionStorage.removeItem("stamp_reload")}catch(e){}return}
      if(sessionStorage.getItem("stamp_reload")===t){showOldVersion(t);return}   /* reloaded once already: say it out loud */'''
rep(OLD_CHECK, NEW_CHECK, 'version-compare')

# ---- 3) the results toolbar: the daily three stay, everything else moves into one "tools" panel
OLD_TOOLBAR = '''    <div class="row">
      <button class="sm" id="bSelAll"></button>
      <button class="sm" id="bSelNone"></button>
      <button class="sm" id="bCopyAll"></button>
      <button class="sm" id="bRename"></button>
      <button class="sm danger" id="bDelSel"></button>
      <button class="sm" id="bTrash"></button>
      <button class="sm" id="bRestore" hidden></button>
      <button class="sm" id="bAudit"></button>
      <button class="sm" id="bCopyLast"></button>
      <button class="sm" id="bRepair"></button>
      <button class="sm" id="bDedupeFiles"></button>
      <button class="sm" id="bRegen"></button>
    </div>'''
NEW_TOOLBAR = '''    <div class="row">
      <button class="sm" id="bSelAll"></button>
      <button class="sm" id="bCopyAll"></button>
      <button class="sm danger" id="bDelSel"></button>
    </div>
    <details class="tools" id="toolsBox">
      <summary><span id="bTools">أدوات</span></summary>
      <div class="row">
        <button class="sm" id="bSelNone"></button>
        <button class="sm" id="bRename"></button>
        <button class="sm" id="bTrash"></button>
        <button class="sm" id="bRestore" hidden></button>
        <button class="sm" id="bAudit"></button>
        <button class="sm" id="bCopyLast"></button>
        <button class="sm" id="bRepair"></button>
        <button class="sm" id="bDedupeFiles"></button>
        <button class="sm" id="bRegen"></button>
      </div>
    </details>'''
rep(OLD_TOOLBAR, NEW_TOOLBAR, 'toolbar')

# the panel speaks the page language
rep('  $("q").placeholder=t("search_ph");$("keysIn").placeholder=t("keys_ph");',
    '  $("q").placeholder=t("search_ph");$("keysIn").placeholder=t("keys_ph");\n  if($("bTools"))$("bTools").textContent=L2("أدوات","Tools");', 'tools-label')

CSS = '''
/* ---- v59: one tools panel instead of a wall of buttons ---- */
details.tools{margin-top:8px;border-top:1px solid var(--line);padding-top:8px}
details.tools>summary{list-style:none;cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;
  font-size:14px;color:var(--muted);padding:0 4px}
details.tools>summary::-webkit-details-marker{display:none}
details.tools>summary::after{content:"▾";margin-inline-start:auto;font-size:12px;opacity:.7}
details.tools[open]>summary::after{content:"▴"}
details.tools .row{margin-top:8px}
'''
_i = app.rfind('</style>')
assert _i > 0, 'no style block'
app = app[:_i] + CSS + app[_i:]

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
