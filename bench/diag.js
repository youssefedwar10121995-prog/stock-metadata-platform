const C=require('../source/tests/cdp.js');const path=require('path');
(async()=>{const b=await C.start(path.resolve('bench/base-live.html'),8210,9710,[420,900]);const {ev,sleep,send}=b;
await send('Page.navigate',{url:'http://localhost:8210/'});await sleep(1500);
console.log('timer test:',await ev(`(async()=>{const t0=Date.now();await new Promise(r=>setTimeout(r,5000));return Date.now()-t0})()`));
console.log('visible:',await ev(`JSON.stringify({hidden:document.hidden,vis:document.visibilityState})`));
console.log('mock lat test:',await ev(`(async()=>{const t0=Date.now();const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/x:generateContent',{method:'POST',headers:{'x-goog-api-key':'AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'},body:JSON.stringify({contents:[{parts:[{text:'hi'},{inline_data:{mime_type:'image/jpeg',data:'AAA'}}]}],generationConfig:{responseSchema:{type:'ARRAY'}}})});const j=await r.json();return JSON.stringify({ms:Date.now()-t0,status:r.status,arr:Array.isArray(j.candidates?0:0),head:JSON.stringify(j).slice(0,80)})})()`));
b.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
