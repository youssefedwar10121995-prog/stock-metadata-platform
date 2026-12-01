const C=require('./cdp.js');const path=require('path');const MOCK=require('./mockg.js');
(async()=>{const PORT=8160,DBG=9480;const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),PORT,DBG,[390,844]);const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});const U='http://localhost:'+PORT+'/';
 await send('Page.navigate',{url:U});await sleep(1200);
 const tabs=await (await fetch('http://127.0.0.1:'+DBG+'/json')).json();const me=tabs.find(t=>t.type==='page');
 const nt=await (await fetch('http://127.0.0.1:'+DBG+'/json/new?about:blank',{method:'PUT'})).json();await fetch('http://127.0.0.1:'+DBG+'/json/activate/'+nt.id);await sleep(800);
 console.log('visibilityState of app tab after opening+activating another tab:',await ev('document.visibilityState'));
 async function cfg(label,native,hidden){
  await send('Page.navigate',{url:U});await sleep(1000);
  if(hidden){await fetch('http://127.0.0.1:'+DBG+'/json/activate/'+nt.id);await sleep(500)}else{await fetch('http://127.0.0.1:'+DBG+'/json/activate/'+me.id);await sleep(500)}
  await ev(`(document.querySelector('#langBtns button[lang=ar]')||{click(){}}).click();1`);
  const vs=await ev('document.visibilityState');
  if(native)await ev('TW=false;1');
  await ev(`keys.length=0;['AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q','AIzaSyB1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'].forEach(k=>keys.push({key:k,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0}));prefs.model='gemini-2.5-flash-lite';prefs.models=['gemini-2.5-flash-lite'];modelsOk=true;PACE_MS=150;PACE_MIN=150;__m.lat=30;1`);
  // pure timer probe
  console.log(label,'start, vis',vs);
  const probe=await ev(`(async()=>{const t0=performance.now();for(let i=0;i<12;i++)await new Promise(r=>setTimeout(r,0));const a=performance.now()-t0;const t1=performance.now();for(let i=0;i<12;i++)await sleep(0);return [Math.round(a),Math.round(performance.now()-t1)]})()`);
  await ev(`(async()=>{const f=await __mkFiles(30,'b');const t0=performance.now();window.__t0=t0;onPick(f);startRun();})();1`);
  await waitFor(`ctl.reason==='finished'`,40000);console.log('state',await ev('JSON.stringify({r:ctl.reason,d:ctl.done,a:ctl.active,w:ctl.workers,calls:__m.calls,vis:document.visibilityState})'));
  const ms=await ev(`Math.round(performance.now()-window.__t0)`);const n=await ev(`Array.from(items.values()).filter(i=>i.status==='done').length`);
  console.log(label.padEnd(34),'visibility='+vs,'| 12 chained timers: setTimeout',probe[0]+'ms, worker timer',probe[1]+'ms','| 40 photos in',ms+'ms ('+(n*60000/ms).toFixed(0)+'/min) done',n);
 }
 await cfg('visible, worker timers',false,false);
 await cfg('hidden, worker timers',false,true);
 await cfg('hidden, normal page timers',true,true);
 b.close();process.exit(0);
})();
