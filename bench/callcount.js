// Feed the same ten model answers through two builds and print what each one keeps.
// node metatest.js <html> <entries.json> <port> <dbg>
const C = require('../source/tests/cdp.js');
const path = require('path');
const fs = require('fs');
(async () => {
  const html = path.resolve(process.argv[2]);
  const entries = fs.readFileSync(process.argv[3], 'utf8');
  const port = parseInt(process.argv[4] || '8271'), dbg = parseInt(process.argv[5] || '9771');
  const b = await C.start(html, port, dbg, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: require('./mock.js') });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1600);
  await ev(`keys.length=0;keys.push({key:'AIzaSyA1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=1;modelsOk=true;
    __mock.base=120;__mock.perImg=30;__mock.p503=0;__mock.p429=0;
    window.__meta=${entries};
    window.__mkEntry=function(idx){return window.__meta[idx%window.__meta.length]};
    1`);
  await ev(`(async()=>{const f=await __mkFiles(10,'w');onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`, 120000);
  const r = await ev(`JSON.stringify({reason:ctl.reason,done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,calls:__mock.calls,rows:Array.from(items.values()).filter(function(i){return i.status==='done'}).sort(function(a,b){return a.name<b.name?-1:1}).map(function(i){return {n:i.name,d:i.description,kw:i.keywords,kwn:i.keywords.length,f:i.flags}})})`);
  console.log(r);
  const led=await ev(`JSON.stringify((ctl.batchLed||[]).map(function(x){return x.reason}))`);console.log('LEDGER',led);const per=await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return {n:i.name,calls:((i.diagconsole.log('ERRORS:'console.log('ERRORS:'i.diag.calls)||[]).map(function(c){return c.reason})}}))`);console.log('PER',per);console.log('ERRORS:', JSON.stringify(b.logs.filter(l => /EXC|CSP|Refused|Uncaught|SyntaxError/.test(l)).slice(0, 6)));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
