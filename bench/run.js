// Throughput benchmark: fixed 110 s window (or until finished), count photos completed.
// node run.js <label> <htmlPath> <p503> <nImages> [port] [dbg] [windowSec]
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

async function scenario(label, html, p503, N, port, dbg, win) {
  const b = await C.start(path.resolve(html), port, dbg, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1800);
  await ev(`keys.length=0;['A','B','C','D','E','F'].forEach(function(c,i){keys.push({key:'AIzaSy'+c+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0})});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=3;modelsOk=true;__mock.p503=${p503};__mock.seed=987654321;__mock.burst=${process.env.BURST || 0};if(${process.env.BASE||0})__mock.base=${process.env.BASE||0};if(${process.env.PERIMG||0})__mock.perImg=${process.env.PERIMG||0};window.__trace=[];1`);
  const t0 = Date.now();
  await ev(`(async()=>{const f=await __mkFiles(${N},'bench');window.__t0=performance.now();onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`, win * 1000);
  const wall = (Date.now() - t0) / 1000;
  const r = JSON.parse(await ev(`JSON.stringify({reason:ctl.reason,done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,queued:ctl.queue.length,calls:ctl.calls,n429:ctl.n429,nbusy:(ctl.nbusy||0),n5xx:(ctl.n5xx||0),batchSize:(ctl.batchSize||0),imgs:__mock.imgs,reqs:__mock.calls,e503:__mock.e503,e429:__mock.e429,blocked503:__mock.blocked503,perReq:__mock.calls?(Math.round(__mock.imgs/__mock.calls*10)/10):0,q:(document.getElementById('qLine')||{}).textContent||'',trace:window.__trace,active:ctl.active,workers:ctl.workers,reqs:__mock.reqs.slice(-14)})`));
  const row = { label, p503, N, wall_s: Math.round(wall * 10) / 10, per_min: Math.round((r.done / wall) * 600) / 10, finished: r.reason === 'finished', ...r };
  console.log(JSON.stringify(row));
  b.close();
  return row;
}
(async () => {
  const [label, html, p503, N, port, dbg, win] = process.argv.slice(2);
  await scenario(label, html, parseFloat(p503), parseInt(N), parseInt(port || '8190'), parseInt(dbg || '9600'), parseInt(win || '110'));
  process.exit(0);
})().catch((e) => { console.error('FAIL', e && e.message); process.exit(1); });
