const C=require('./cdp.js');const path=require('path');const MOCK=require('./mockg.js');
const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(x?'  '+x:''));
const SEC=process.argv[2]||'ABCD';(async()=>{const PORT=8150;const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),PORT,9470,[390,844]);const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});const U='http://localhost:'+PORT+'/';
 async function fresh(){await send('Page.navigate',{url:U});await sleep(1200);await ev(`(document.querySelector('#langBtns button[lang=ar]')||{click(){}}).click();1`);
  await ev(`keys.length=0;['AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q','AIzaSyB1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'].forEach(k=>keys.push({key:k,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0}));prefs.model='gemini-2.5-flash-lite';prefs.models=['gemini-2.5-flash-lite'];modelsOk=true;1`);}
 const run=async(n)=>{await ev(`(async()=>{const f=await __mkFiles(${n},'t');onPick(f);startRun();})();1`)};
 const stat=()=>ev(`JSON.stringify({done:Array.from(items.values()).filter(i=>i.status==='done').length,failed:Array.from(items.values()).filter(i=>i.status==='failed').length,reason:ctl.reason,calls:__m.calls,hung:__m.hung,active:ctl.active,workers:ctl.workers})`).then(JSON.parse);
 if(SEC.includes('A')){
 // A. request timeout: first 4 requests hang forever, REQ_TIMEOUT 1200ms -> retried, nothing fails
 await fresh();await ev(`REQ_TIMEOUT=1200;STALL_MS=999999;__m.hang=4;1`);await run(12);
 await waitFor(`ctl.reason==='finished'`,60000);let s=await stat();
 ok('A hung requests: per-request timeout + retry, all 12 done, 0 failed',s.done===12&&s.failed===0,JSON.stringify(s));
 }
 if(SEC.includes('B')){
 // B. watchdog: hung requests, long timeout, short STALL_MS -> watchdog aborts and resumes; status text shows stalled
 await fresh();await ev(`REQ_TIMEOUT=999999;STALL_MS=2000;__m.hang=3;window.__sawStall=false;setInterval(()=>{if(ctl.stalled&&document.getElementById('status').textContent.includes('تلقائيا'))window.__sawStall=true},200);1`);await run(10);
 await waitFor(`ctl.reason==='finished'`,60000);s=await stat();
 ok('B watchdog resumes hung requests, all 10 done, 0 failed',s.done===10&&s.failed===0,JSON.stringify(s));
 ok('B "stalled, resuming" state was visible in Arabic',await ev(`window.__sawStall===true`));
 }
 if(SEC.includes('C')){
 // C. background/freeze: everything hangs while page "hidden" for 3s, then visible
 await fresh();await ev(`REQ_TIMEOUT=999999;STALL_MS=999999;__m.lat=600;1`);await run(14);await sleep(1500);
 await ev(`Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));__m.hangAll=true;1`);await sleep(3500);
 const midDone=(await stat()).done;
 await ev(`__m.hangAll=false;Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'));1`);await sleep(600);
 ok('C background note shown on return (Arabic) with the paused duration',await ev(`!document.getElementById('bgNote').hidden&&document.getElementById('bgNote').textContent.includes('الخلفية')`),await ev(`document.getElementById('bgNote').textContent.slice(0,60)`));
 await b.shot('/tmp/protest/bg_note.png');
 await waitFor(`ctl.reason==='finished'`,60000);s=await stat();
 ok('C after return: resumes by itself, all 14 done, 0 failed',s.done===14&&s.failed===0,JSON.stringify(s)+' doneWhileHidden='+midDone);
 }
 if(SEC.includes('D')){
 // D. dead workers self-heal: kill workers (simulate by emptying counter) -> watchdog tick restarts
 await fresh();await ev(`REQ_TIMEOUT=999999;STALL_MS=999999;__m.lat=150;1`);await run(30);await sleep(800);
 await ev(`ctl.workers=0;1`);await sleep(100);
 ok('D worker count dropped to 0 then restored by self-heal',!!await waitFor(`ctl.workers>0`,5000));
 await waitFor(`ctl.reason==='finished'`,60000);s=await stat();ok('D all 30 done, 0 failed',s.done===30&&s.failed===0,JSON.stringify(s));
 }
 // E. wake lock requested while running and released at the end (mock API)
 await send('Page.navigate',{url:'about:blank'});
 console.log(R.join('\n'));console.log('console errors:',JSON.stringify(b.logs.filter(l=>/EXC/.test(l))));b.close();process.exit(0);
})();
