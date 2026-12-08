const C = require('../source/tests/cdp.js');
const path = require('path'), fs = require('fs');
(async () => {
  const html = path.resolve(process.argv[2]);
  const meta = fs.readFileSync(process.argv[3], 'utf8');
  const tag = process.argv[4] || 'v58';
  const b = await C.start(html, 8421, 9921, [380, 1400]);
  const { ev, sleep, send } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: require('./mock.js') });
  await send('Emulation.setDeviceMetricsOverride', { width: 380, height: 900, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'http://localhost:8421/' });
  await sleep(1600);
  await ev(`lang='ar';applyLang();
    keys.length=0;keys.push({key:'AIzaSyA1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=3;modelsOk=true;
    __mock.base=80;__mock.perImg=20;__mock.p503=0;__mock.p429=0;
    window.__meta=${meta};window.__mkEntry=function(idx){return window.__meta[idx%window.__meta.length]};
    (async()=>{const f=await __mkFiles(3,'w');onPick(f);startRun()})();1`);
  for (let i = 0; i < 40; i++) { const st = await ev(`ctl.running`); if (!st) break; await sleep(500); }
  await sleep(800);
  async function full(file) {
    await ev(`window.scrollTo(0,0);1`); await sleep(250);
    const h = await ev(`Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)`);
    const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 380, height: Math.min(h, 2000), scale: 2 } });
    fs.writeFileSync(file, Buffer.from((r.result || r).data, 'base64'));
  }
  await ev(`$("nHome").click();1`); await sleep(500); await full('/downloads/' + tag + '-home.png');
  await ev(`$("nResults").click();1`); await sleep(700); await full('/downloads/' + tag + '-results.png');
  console.log(await ev(`JSON.stringify({done:ctl.done,failed:ctl.failed,calls:ctl.calls,home:document.getElementById('v-home').offsetHeight})`));
  console.log('ERRORS:', JSON.stringify(b.logs.filter(l => /EXC|CSP|Refused|Uncaught|SyntaxError/.test(l)).slice(0, 4)));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
