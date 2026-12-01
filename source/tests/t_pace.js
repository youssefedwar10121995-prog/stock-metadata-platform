const C=require('./cdp.js');const path=require('path');const MOCK=require('./mockg.js');
// Logic check of adaptive pacing against a mock Google limit. Time is scaled 1/20 (real 60 s window = 3 s). Mock only: real RPM is unknown.
(async()=>{const PORT=8180,DBG=9500;const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),PORT,DBG,[390,844]);const {ev,sleep,send,waitFor}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 async function scen(label,rpm,pace,min,max){
  await send('Page.navigate',{url:'http://localhost:'+PORT+'/'});await sleep(1200);
  await ev(`(document.querySelector('#langBtns button[lang=ar]')||{click(){}}).click();1`);
  await ev(`keys.length=0;for(let i=0;i<3;i++)keys.push({key:'AIzaSy'+'ABC'[i]+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-2.5-flash-lite';prefs.models=['gemini-2.5-flash-lite'];modelsOk=true;
   PACE_MS=${pace};PACE_MIN=${min};PACE_MAX=${max};BACKOFF_MS=250;__m.lat=150;__m.rpm=${rpm};__m.win=3000;__m.kw=55;1`);
  await ev(`(async()=>{const f=await __mkFiles(150,'p'+Math.random().toString(36).slice(2,6));window.__t0=performance.now();onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`,90000);
  const r=JSON.parse(await ev(`JSON.stringify({s:Math.round(performance.now()-window.__t0)/1000,done:Array.from(items.values()).filter(i=>i.status==='done').length,failed:Array.from(items.values()).filter(i=>i.status==='failed').length,calls:ctl.calls,n429:ctl.n429,gaps:keys.map(k=>k.gap),q:document.getElementById('qLine').textContent})`));
  console.log(label.padEnd(44),'time',r.s+'s','photos/s',(r.done/r.s).toFixed(1),'done',r.done,'failed',r.failed,'calls',r.calls,'429s',r.n429,'gaps',JSON.stringify(r.gaps));return r}
 // old behaviour: fixed gap 210 (= 4.2 s real), 2 workers per key
 await scen('A limit 15/min/key, OLD fixed 4.2s gap',15,210,210,210);
 await scen('A limit 15/min/key, NEW adaptive',15,90,45,1000);
 await scen('B limit 40/min/key, OLD fixed 4.2s gap',40,210,210,210);
 await scen('B limit 40/min/key, NEW adaptive',40,90,45,1000);
 await scen('C no limit, NEW adaptive',0,90,45,1000);
 console.log('indicator text sample:',(await ev(`document.getElementById('qLine').textContent`)));
 b.close();process.exit(0);
})();
