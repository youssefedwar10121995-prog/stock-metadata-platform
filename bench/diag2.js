const C=require('../source/tests/cdp.js');const MOCK=require('./mock.js');const path=require('path');
(async()=>{const b=await C.start(path.resolve('bench/base-live.html'),8211,9711,[420,900]);const {ev,sleep,send}=b;
await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
await send('Page.navigate',{url:'http://localhost:8211/'});await sleep(1500);
console.log('mock installed:',await ev(`typeof window.__mock`));
console.log('single fetch:',await ev(`(async()=>{const t0=Date.now();const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/x:generateContent',{method:'POST',headers:{'x-goog-api-key':'AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'},body:JSON.stringify({contents:[{parts:[{text:'hi'},{inline_data:{mime_type:'image/jpeg',data:'AAA'}}]}],generationConfig:{responseSchema:{type:'ARRAY'}}})});const j=await r.json();return JSON.stringify({ms:Date.now()-t0,status:r.status,isArr:Array.isArray(JSON.parse(j.candidates[0].content.parts[0].text)),mock:window.__mock.calls})})()`));
console.log('logs:',b.logs.slice(0,5));
b.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
