// A photo that cannot finish: does the run end with it pending, or is it retried and then marked?
// node stucktest.js <html> <badEntry> <poisonSingles> <port> <dbg>
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

(async () => {
  const html = path.resolve(process.argv[2]);
  const badEntry = parseInt(process.argv[3] || '0'), poison = parseInt(process.argv[4] || '0');
  const port = parseInt(process.argv[5] || '8281'), dbg = parseInt(process.argv[6] || '9781');
  const b = await C.start(html, port, dbg, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1800);
  await ev(`keys.length=0;['A','B','C'].forEach(function(c,i){keys.push({key:'AIzaSy'+c+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0})});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=3;modelsOk=true;
    __mock.base=150;__mock.perImg=40;__mock.p503=0;__mock.p429=0;__mock.badEntry=${badEntry};__mock.poisonSingles=${poison};1`);
  await ev(`(async()=>{const f=await __mkFiles(10,'st');onPick(f);startRun()})();1`);
  const ok = await waitFor(`ctl.reason==='finished'`, 90000);
  await sleep(1200);
  const r = JSON.parse(await ev(`JSON.stringify({reason:ctl.reason,done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,pending:Array.from(items.values()).filter(function(i){return i.status==='pending'}).length,requests:__mock.calls,statuses:Array.from(items.values()).map(function(i){return i.status}).join(','),errs:Array.from(items.values()).filter(function(i){return i.error}).map(function(i){return i.error}).slice(0,2),banner:(document.querySelector('.banner,#banner')||{}).textContent||''})`));
  console.log(JSON.stringify({ build: path.basename(path.dirname(html)), badEntry, poison, finished: ok === true, ...r }));
  console.log('ERRORS:', JSON.stringify(b.logs.filter(l => /EXC|CSP|Refused|Uncaught/.test(l)).slice(0, 4)));
  b.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
