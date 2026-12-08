const C = require('../source/tests/cdp.js');
const path = require('path');
(async () => {
  const html = path.resolve(process.argv[2]);
  const N = parseInt(process.argv[3] || '12', 10);
  const b = await C.start(html, 8442, 9942, [420, 900]);
  const { ev, sleep, send } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: require('./mock.js') });
  await send('Page.navigate', { url: 'http://localhost:8442/' });
  await sleep(1600);
  console.log('boot:', await ev(`JSON.stringify({keys:keys.length,mock:typeof __mock,db:typeof ctl})`));
  await ev(`keys.length=0;for(var i=0;i<9;i++)keys.push({key:'AIzaSyTEST00000000000000000000000000'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=6;prefs.dailyCap=2000;modelsOk=true;
    __mock.base=25;__mock.perImg=10;__mock.p429=0.08;__mock.p503=0.04;__mock.lat503=120;1`);
  console.log('mkfiles start');
  await ev(`(async()=>{window.__f=await __mkFiles(${N},'w');window.__mk=1})();1`);
  for (let i=0;i<40;i++){ await sleep(500); if (await ev(`!!window.__mk`)) break; }
  console.log('mkfiles:', await ev(`window.__mk?(window.__f.length+' files'):'NONE'`));
  await ev(`onPick(window.__f);startRun();1`);
  for (let i=0;i<40;i++){
    await sleep(1000);
    const s = await ev(`JSON.stringify({r:ctl.running,d:ctl.done,f:ctl.failed,q:ctl.queue.length,reason:ctl.reason,calls:(ctl.calls||0),act:ctl.active,wk:ctl.workers})`);
    console.log(i, s);
    const o = JSON.parse(s);
    if (o.d + o.f >= N) break;
  }
  console.log('ERR:', JSON.stringify((b.logs||[]).filter(l=>/EXC|Refused|Uncaught|Error/.test(l)).slice(0,5)));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
