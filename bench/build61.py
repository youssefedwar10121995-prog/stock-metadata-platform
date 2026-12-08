import sys, re, base64, hashlib
src, dst = sys.argv[1], sys.argv[2]
app = open(src, encoding='utf-8').read()

def rep(old, new, label):
    global app
    n = app.count(old)
    assert n == 1, ('PATCH FAILED: ' + label, n)
    app = app.replace(old, new, 1)

# ---- 1) version
rep('var BUILD_STAMP="v60";', 'var BUILD_STAMP="v61";', 'stamp')
rep('<link rel="manifest" href="manifest.webmanifest?v=v60">',
    '<link rel="manifest" href="manifest.webmanifest?v=v61">', 'manifest')

# ---- 2) the run never ends by itself: a self-heal tick restarts the pump whenever work is left
rep('function boot(){init();wirePro()}',
'''function boot(){init();wirePro();autoHeal()}
/* v61: the batch finishes on its own. If the pump is ever idle with photos still queued, and the user
   did not press pause, it starts again. Nothing here needs a button. */
function autoHeal(){
  if(ctl.heal)return;
  ctl.heal=setInterval(function(){
    try{
      if(ctl.userPaused||ctl.stop)return;
      if(ctl.running)return;
      var pend=0;items.forEach(function(it){if(it.status==="pending")pend++});
      if(!pend)return;
      if(!keys.filter(keyAlive).length&&!proxyOn())return;
      startRun();
    }catch(e){}
  },4000);
}''', 'autoleal')

# a user pause is the only thing that may hold a run
rep('function pause(){if(ctl.running){ctl.stop=true;setReason("pausing")}}',
    'function pause(){if(ctl.running){ctl.stop=true;ctl.userPaused=true;setReason("pausing")}}', 'pause')
rep('  ctl.running=true;ctl.stop=false;ctl.runDone=0;netErrStreak=0;',
    '  ctl.running=true;ctl.stop=false;ctl.userPaused=false;ctl.runDone=0;netErrStreak=0;', 'start-clears-pause')

# ---- 3) the daily cap is a note, never a stop
rep('    if((ctl.runDone||0)>=(prefs.dailyCap||50)){ctl.stop=true;setReason("daily cap");renderStatus();return Promise.resolve()}',
    '    /* v61: reaching the cap no longer stops the batch. The counter is shown, the run keeps going. */', 'dailycap')
rep('descMax:200,dailyCap:50,proxy:false,slot:1}', 'descMax:200,dailyCap:2000,proxy:false,slot:1}', 'prefs-cap')
rep('descMax:400,dailyCap:50,kwMin:7', 'descMax:400,dailyCap:2000,kwMin:7', 'platform-cap')

# ---- 4) no key free right now: wait, do not end the run
rep('''    if(!n)return Promise.reject(new Error("QUOTA_ALL"));
    if(n.wait!==undefined)return sleep(Math.min(n.wait,4000)).then(attempt);''',
'''    if(!n){                                     /* every key is out for today: wait for the reset, keep the batch */
      if(keys.some(function(k){return k.status!=="invalid"})){setReason("waiting");return sleep(5000).then(attempt)}
      return Promise.reject(new Error("QUOTA_ALL"));
    }
    if(n.wait!==undefined)return sleep(Math.min(n.wait,5000)).then(attempt);''', 'quota-wait')

# ---- 5) a lost connection waits for the network instead of ending the run
rep('''      if(++netErrStreak>=3)throw new Error("OFFLINE");''',
'''      if(++netErrStreak>=3){setReason("offline");return sleep(8000).then(attempt)}   /* v61: wait for the network, never end the batch */''', 'offline-wait')

# ---- 6) leftovers are re-run for as long as it takes, not three times
rep('''      var lost=[];liveQ.forEach(function(q){if(ctl.queue.indexOf(q)<0)lost.push(q)});
      if(lost.length&&(ctl.recon=(ctl.recon||0)+1)<=3){ctl.queue=ctl.queue.concat(lost);setReason("paused");ctl.autoT=setTimeout(function(){startRun()},400)}''',
'''      var lost=[],pend=0;liveQ.forEach(function(q){if(ctl.queue.indexOf(q)<0)lost.push(q)});
      items.forEach(function(it){if(it.status==="pending")pend++});
      if(lost.length&&pend&&(ctl.recon=(ctl.recon||0)+1)<=50){ctl.queue=ctl.queue.concat(lost);ctl.autoT=setTimeout(function(){startRun()},400)}''', 'recon')

# ---- 7) coming back from a locked phone: keep the run alive instead of cutting it
rep('    if(gap>3000||why==="frozen"||now-ctl.lastAct>15000){if(ctl.active>0)abortAll();ctl.lastAct=now}',
    '    if(gap>120000||(why==="frozen"&&now-ctl.lastAct>60000)){if(ctl.active>0)abortAll();ctl.lastAct=now}', 'resume-abort')
rep('''    tickRun();
  }
  renderAll();
}''',
'''    tickRun();
  }else if(ctl.queue.length&&!ctl.userPaused){startRun()}   /* came back with work left: carry on by itself */
  renderAll();
}''', 'resume-restart')

# ---- 8) CSP hashes for scripts and styles after the last edit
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
