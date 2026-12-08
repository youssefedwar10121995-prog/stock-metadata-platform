// Server mode: the page must work with no keys in the browser, sending every request through the
// proxy with the slot he picked, and the setup call must hand the keys over once.
// node proxytest.js <html> <port> <dbg>
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

(async () => {
  const html = path.resolve(process.argv[2]);
  const port = parseInt(process.argv[3] || '8341'), dbg = parseInt(process.argv[4] || '9841');
  const b = await C.start(html, port, dbg, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  const j = async (e) => { const s = await ev(e); try { return JSON.parse(s) } catch (x) { return { raw: String(s) } } };
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' });
  await sleep(1800);

  const out = {};
  // no keys at all in the browser, server mode on, slot 3
  await ev(`keys.length=0;saveKeys();prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=3;modelsOk=true;
    prefs.proxy=true;prefs.slot=3;savePrefs();__mock.base=150;__mock.perImg=40;__mock.p503=0;__mock.p429=0;1`);
  await ev(`(async()=>{const f=await __mkFiles(10,'px');onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`, 90000);
  out.run = await j(`JSON.stringify({done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,failed:Array.from(items.values()).filter(function(i){return i.status==='failed'}).length,pending:Array.from(items.values()).filter(function(i){return i.status==='pending'}).length,genCalls:__mock.calls,srvCalls:__mock.srv||0,slotUsed:__mock.slotUsed||0,modelUsed:__mock.modelUsed||'',kw:(Array.from(items.values())[0]||{}).keywords?Array.from(items.values())[0].keywords.length:0,cats:(Array.from(items.values())[0]||{}).categories||[],keysInBrowser:keys.length,googleDirect:(__mock.reqs||[]).length})`);

  // setup: hand over keys once
  out.setup = await j(`(async()=>{var r=await srvSetup(['AIzaSyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1','AIzaSyBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB2']);var jj=await r.json();return JSON.stringify({status:r.status,ok:!!jj.ok,keysSent:__mock.setupKeys||0})})()`);

  // the status call
  out.status = await j(`(async()=>{var r=await srvStatus();var jj=await r.json();return JSON.stringify({status:r.status,slots:jj.slots,filled:jj.filled})})()`);

  out.errors = b.logs.filter(l => /EXC|CSP|Refused|Uncaught/.test(l)).slice(0, 4);
  console.log(JSON.stringify(out, null, 1));
  b.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
