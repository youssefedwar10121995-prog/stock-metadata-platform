const C = require('../source/tests/cdp.js');
const path = require('path');
(async () => {
  const html = path.resolve(process.argv[2]);
  const N = parseInt(process.argv[3] || '12', 10);
  const b = await C.start(html, 8443, 9943, [420, 900]);
  const { ev, sleep, send } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: require('./mock.js') });
  await send('Page.navigate', { url: 'http://localhost:8443/' });
  await sleep(1600);
  await ev(`window.__log=[];var _sr=setReason;setReason=function(r){window.__log.push([Math.round(performance.now()),r,ctl.queue.length,(ctl.done||0),(ctl.failed||0)]);return _sr.apply(null,arguments)};
    keys.length=0;for(var i=0;i<9;i++)keys.push({key:'AIzaSyTEST00000000000000000000000000'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=6;prefs.dailyCap=2000;modelsOk=true;
    __mock.base=25;__mock.perImg=10;__mock.p429=0.08;__mock.p503=0.04;__mock.lat503=120;1`);
  await ev(`(async()=>{window.__f=await __mkFiles(${N},'w');window.__mk=1})();1`);
  for (let i=0;i<40;i++){ await sleep(400); if (await ev(`!!window.__mk`)) break; }
  await ev(`onPick(window.__f);startRun();1`);
  await sleep(14000);
  console.log('LOG', await ev(`JSON.stringify(window.__log)`));
  console.log('ITEMS', await ev(`JSON.stringify((function(){var o={};items.forEach(function(v){o[v.status]=(o[v.status]||0)+1});return o})())`));
  console.log('Q', await ev(`ctl.queue.length+' liveQ '+liveQ.size+' reason '+ctl.reason+' running '+ctl.running+' calls '+ctl.calls+' d '+ctl.done+' f '+ctl.failed`));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
