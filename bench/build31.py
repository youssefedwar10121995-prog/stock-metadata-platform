import sys, re, base64, hashlib

src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()


def rep(old, new, why, count=1):
    global app
    n = app.count(old)
    assert n == count, 'expected %d of %s, found %d' % (count, why, n)
    app = app.replace(old, new)


# ---------------------------------------------------------------- 1. what the two copy buttons put on the clipboard
FEATURE = r'''/* ---------- one tap, ready for Shutterstock ----------
   The first button copies the title, a blank line, the caption, a blank line, then the keywords separated by
   commas. The second copies the keywords alone, because that is its own field on the site. Both are big
   buttons: he works from the phone, and a 32px target is a miss. */
function copyBlockOf(it){
  var d=fixCaptionSafe(it.description||"");
  var t=batchTitleOf(it);
  var kw=(it.keywords||[]).join(", ");
  return t+"\n\n"+d+"\n\n"+kw;
}
function copyKeywordsOf(it){
  return (it.keywords||[]).map(function(k){return String(k).toLowerCase().trim()}).filter(Boolean).join(", ");
}
'''
anchor = 'function renderList(){'
i = app.index(anchor)
app = app[:i] + FEATURE + app[i:]

# ---------------------------------------------------------------- 2. two big buttons on every row
rep('''      it.status==="done"?h("button",{class:"sm",text:t("btn_copy_one"),onclick:function(){copyText(fmtItem(it),t("copied_one"))}}):null,''',
    '''      it.status==="done"?h("button",{class:"pri",text:L2("نسخ العنوان والوصف والكلمات","Copy all three"),onclick:function(){copyText(copyBlockOf(it),L2("اتنسخ: العنوان + الوصف + الكلمات","Copied: title, caption and keywords"))}}):null,
      it.status==="done"?h("button",{text:L2("نسخ الكلمات بس","Copy keywords only"),onclick:function(){copyText(copyKeywordsOf(it),L2("اتنسخت الكلمات","Keywords copied"))}}):null,''',
    'card copy buttons')

# ---------------------------------------------------------------- 3. the audit rebuilds a caption it can rebuild
rep('''      var fixed=fixCaptionSafe(it.description||"");''',
    '''      if(it.visible&&it.visible.length){                    /* the photo's own visible list: rebuild it properly */
        var nd=batchDesc({description:it.description,visible:it.visible},it.visible);
        if(nd&&!descSuspect(nd)&&descBatchOk(nd,it.visible)&&nd!==it.description){it.description=nd;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      }
      var fixed=fixCaptionSafe(it.description||"");''',
    'audit rebuild')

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
