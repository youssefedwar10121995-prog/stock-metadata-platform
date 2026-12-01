const C=require('./cdp.js');const path=require('path');
(async()=>{const PORT=8161,DBG=9481;const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),PORT,DBG,[390,844]);const {ev,sleep,send}=b;
 await send('Page.navigate',{url:'http://localhost:'+PORT+'/'});await sleep(1200);
 const me=(await (await fetch('http://127.0.0.1:'+DBG+'/json')).json()).find(t=>t.type==='page');
 const nt=await (await fetch('http://127.0.0.1:'+DBG+'/json/new?about:blank',{method:'PUT'})).json();
 const MOCK=require('./mockg.js');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});await send('Page.navigate',{url:'http://localhost:'+PORT+'/'});await sleep(1500);
 await fetch('http://127.0.0.1:'+DBG+'/json/activate/'+nt.id);await sleep(800);
for(const nat of [false,true]){await send('Page.navigate',{url:'http://localhost:'+PORT+'/'});await sleep(1500);await fetch('http://127.0.0.1:'+DBG+'/json/activate/'+nt.id);await sleep(800);await ev('window.__native='+nat+';1');
 console.log(await ev(`(async()=>{await new Promise(r=>setTimeout(r,50));
  keys.length=0;['AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q','AIzaSyB1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'].forEach(k=>keys.push({key:k,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0}));prefs.model='gemini-2.5-flash-lite';prefs.models=['gemini-2.5-flash-lite'];modelsOk=true;PACE_MS=150;PACE_MIN=150;__m.lat=30;
  if(window.__native)TW=false;const f=await __mkFiles(30,'q');const t0=performance.now();window.__log=[];const L=[];const oc=window.fetch;
  onPick(f);startRun();
  const iv=setT(()=>L.push([Math.round(performance.now()-t0),ctl.done,ctl.active,ctl.queue.length,__m.calls,prepBusy]),1000,true);
  await new Promise(r=>{(function c(){if(ctl.reason==='finished')r();else setT(c,200)})()});
  return JSON.stringify({vis:document.visibilityState,native:!!window.__native,total:Math.round(performance.now()-t0),calls:__m.calls})})()`));
 }
 b.close();process.exit(0);
})();
