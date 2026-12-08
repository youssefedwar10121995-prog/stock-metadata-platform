// A batch answer the app cannot use: how many Google requests does it cost?
// node badbatch.js <html> <howManyBadBatchAnswers> <port> <dbg>
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

(async () => {
  const html = path.resolve(process.argv[2]);
  const bad = parseInt(process.argv[3] || '1');
  const port = parseInt(process.argv[4] || '8261'), dbg = parseInt(process.argv[5] || '9761');
  const b = await C.start(html, port, dbg, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1800);
  await ev(`keys.length=0;['A','B','C'].forEach(function(c,i){keys.push({key:'AIzaSy'+c+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0})});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=3;modelsOk=true;
    __mock.base=150;__mock.perImg=40;__mock.p503=0;__mock.p429=0;1`);
  const set = await ev('__mock.badBatch=' + bad + ';1');
  await ev(`(async()=>{const f=await __mkFiles(10,'bb');onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`, 90000);
  const r = JSON.parse(await ev(`JSON.stringify({done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,googleRequests:__mock.calls,imgs:__mock.imgs,batchFall:(ctl.batchFall||0),nBadBatch:(ctl.nBadBatch||0),q:(document.getElementById('qLine')||{}).textContent||'',queue:ctl.queue.length,active:ctl.active,workers:ctl.workers,reason:ctl.reason,err:(ctl.errText||'').slice(0,80),statuses:Array.from(items.values()).map(function(i){return i.status}).join(',')})`));
  console.log(JSON.stringify({ build: path.basename(path.dirname(html)), badAnswers: bad, set, ...r }));
  console.log('ERRORS:', JSON.stringify(b.logs.filter(l=>/BADBATCH|SINGLES|BATCHREADY|ENTER|FAIL|EXC/.test(l))));
  b.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
