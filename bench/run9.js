// v20 concurrency bench: KEYS keys, BATCH photos per request, realistic per-request latency.
// node run9.js <label> <html> <p503> <N> <KEYS> <BATCH> <port> <dbg> <windowSec>
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

const KEYPAT = '1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q';

(async () => {
  const [label, html, p503, N, KEYS, BATCH, port, dbg, win] = process.argv.slice(2);
  const nK = parseInt(KEYS), nB = parseInt(BATCH), n = parseInt(N);
  const b = await C.start(path.resolve(html), parseInt(port), parseInt(dbg), [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1800);
  const letters = 'ABCDEFGHI'.slice(0, nK).split('');
  await ev(`keys.length=0;${JSON.stringify(letters)}.forEach(function(c,i){keys.push({key:'AIzaSy'+c+'${KEYPAT}'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0})});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=3;modelsOk=true;
    BATCH_MAX=${nB};__mock.p503=${p503};__mock.p429=0;__mock.seed=987654321;
    __mock.base=${process.env.BASE || 60000};__mock.perImg=${process.env.PERIMG || 12000};1`);
  const t0 = Date.now();
  await ev(`(async()=>{const f=await __mkFiles(${n},'bench');window.__t0=performance.now();onPick(f);startRun()})();1`);
  // time to first finished photo
  let firstAt = null;
  const t1 = Date.now();
  while (Date.now() - t1 < parseInt(win) * 1000) {
    const d = await ev(`ctl.done`);
    if (typeof d === 'number' && d >= 1) { firstAt = (Date.now() - t0) / 1000; break; }
    const fin = await ev(`ctl.reason==='finished'`);
    if (fin === true) break;
    await sleep(1000);
  }
  const ok = await waitFor(`ctl.reason==='finished'`, parseInt(win) * 1000);
  const wall = (Date.now() - t0) / 1000;
  const r = JSON.parse(await ev(`JSON.stringify({done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,queued:ctl.queue.length,calls:ctl.calls,n429:ctl.n429,nbusy:(ctl.nbusy||0),n5xx:(ctl.n5xx||0),batchSize:(ctl.batchSize||0),imgs:__mock.imgs,reqs:__mock.calls,perReq:__mock.calls?(Math.round(__mock.imgs/__mock.calls*10)/10):0,workers:ctl.workers,q:(document.getElementById('qLine')||{}).textContent||''})`));
  const row = { label, keys: nK, batch: nB, n, wall_s: Math.round(wall), finished: ok === true, first_s: firstAt === null ? null : Math.round(firstAt), per_min: Math.round((r.done / wall) * 600) / 10, ...r };
  console.log(JSON.stringify(row));
  b.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
