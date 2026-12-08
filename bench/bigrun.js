const C = require('../source/tests/cdp.js');
const path = require('path');
const N = parseInt(process.argv[3] || '120', 10);
(async () => {
  const html = path.resolve(process.argv[2]);
  const b = await C.start(html, 8444, 9944, [420, 900]);
  const { ev, sleep, send } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: require('./mock.js') });
  await send('Page.navigate', { url: 'http://localhost:8444/' });
  await sleep(1600);
  await ev("window.__log=[];var _sr=setReason;setReason=function(r){window.__log.push([Math.round(performance.now()),r,ctl.queue.length,(ctl.done||0),(ctl.failed||0)]);return _sr.apply(null,arguments)};"
    + "keys.length=0;for(var i=0;i<9;i++)keys.push({key:'AIzaSyTEST00000000000000000000000000'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});"
    + "prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=6;prefs.dailyCap=2000;modelsOk=true;"
    + "__mock.base=25;__mock.perImg=8;__mock.p429=0.08;__mock.p503=0.04;__mock.lat503=120;1");
  await ev("(async()=>{window.__f=await __mkFiles(" + N + ",'w');window.__mk=1})();1");
  for (let i = 0; i < 60; i++) { await sleep(400); if (await ev("!!window.__mk")) break; }
  console.log('files', await ev("window.__mk?window.__f.length:'NONE'"));
  await ev("onPick(window.__f);startRun();1");
  const t0 = Date.now();
  let was = true, stops = 0, locked = false, done = 0, failed = 0;
  for (let i = 0; i < 420; i++) {
    const s = JSON.parse(await ev("JSON.stringify({r:ctl.running,d:ctl.done,f:ctl.failed,q:ctl.queue.length,reason:ctl.reason,calls:ctl.calls,n429:ctl.n429,n5xx:ctl.n5xx})"));
    if (was && !s.r && (s.d + s.f) < N) stops++;
    was = s.r; done = s.d; failed = s.f;
    if (!locked && s.d >= Math.floor(N / 3)) { locked = true; await ev("onHidden();bg.hidAt=Date.now()-150000;onResume('visible');1"); console.log('locked at', s.d); }
    if (i % 20 === 0) console.log(i, JSON.stringify(s));
    if (s.d + s.f >= N) { console.log('END', JSON.stringify(s)); break; }
    await sleep(250);
  }
  const log = JSON.parse(await ev("JSON.stringify(window.__log)"));
  const reasons = {};
  log.forEach(x => { reasons[x[1]] = (reasons[x[1]] || 0) + 1; });
  const items = await ev("JSON.stringify((function(){var o={};items.forEach(function(v){o[v.status]=(o[v.status]||0)+1});return o})())");
  console.log('RESULT', JSON.stringify({ N, done, failed, stops, seconds: Math.round((Date.now() - t0) / 1000), reasons, items }));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
