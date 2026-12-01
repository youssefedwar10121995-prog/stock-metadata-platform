const C=require('./cdp.js');const path=require('path');const MOCK=require('./mockg.js');
(async()=>{const PORT=8171,DBG=9491;const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),PORT,DBG,[390,844]);const {ev,sleep,send,waitFor}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});await send('Page.navigate',{url:'http://localhost:'+PORT+'/'});await sleep(1500);
 await ev(`(document.querySelector('#langBtns button[lang=ar]')||{click(){}}).click();1`);
 await ev(`keys.length=0;for(let i=0;i<3;i++)keys.push({key:'AIzaSy'+'ABC'[i]+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-2.5-flash-lite';prefs.models=['gemini-2.5-flash-lite'];modelsOk=true;PACE_MS=20;PACE_MIN=20;__m.lat=20;
  window.__lag=0;let last=performance.now();setInterval(()=>{const n=performance.now();window.__lag=Math.max(window.__lag,n-last-100);last=n},100);1`);
 const t0=Date.now();
 const N=+process.argv[2]||10000;
 console.log('creating',N,'files in page:',await ev(`(async()=>{const t=performance.now();const f=await __mkFiles(${N},'big');window.__f=f;return Math.round(performance.now()-t)+'ms'})()`));
 console.log('pick:',await ev(`(()=>{const t=performance.now();onPick(window.__f);window.__f=null;return Math.round(performance.now()-t)+'ms, queue '+ctl.queue.length})()`));
 await ev(`window.__t0=performance.now();startRun();1`);
 const end=Date.now()+60000;let L=[];
 while(Date.now()<end){await sleep(8000);const s=JSON.parse(await ev(`JSON.stringify({t:Math.round((performance.now()-window.__t0)/1000),done:ctl.done,failed:ctl.failed,queue:ctl.queue.length,heapMB:Math.round(performance.memory.usedJSHeapSize/1048576),lagMs:Math.round(window.__lag),speed:Math.round(speedNow()*10)/10,time:document.getElementById('timeLine').textContent,reason:ctl.reason})`));console.log(JSON.stringify(s));await ev('window.__lag=0;1');if(s.reason==='finished')break}
 // UI responsiveness on Results with many items
 console.log('open results:',await ev(`(()=>{const t=performance.now();show('results');return Math.round(performance.now()-t)+'ms'})()`));
 console.log('render list (40 cards):',await ev(`(()=>{const t=performance.now();renderList();return Math.round(performance.now()-t)+'ms, cards '+document.querySelectorAll('#list .item,#list > div').length})()`));
 await b.shot('/tmp/protest/r10k.png');
 b.close();process.exit(0);
})();
