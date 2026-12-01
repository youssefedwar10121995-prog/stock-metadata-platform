const C=require('./cdp.js');const fs=require('fs');const path=require('path');
const FX=path.resolve(__dirname,'fixtures');const fx=n=>path.join(FX,n);
const MOCK=`
window.__sent=[];window.__calls=0;window.__mock={mode:{},delay:0,offline:false,bad:0,quality:'full'};
const _f=window.fetch;
window.fetch=async function(u,o){u=String(u);
 if(!u.includes('generativelanguage'))return _f(u,o);
 if(window.__mock.offline)throw new TypeError('Failed to fetch');
 const key=(o&&o.headers&&o.headers['x-goog-api-key'])||(u.match(/key=([^&]+)/)||[])[1];
 if(u.includes('/models?')){ if(key==='AIzaBADKEYbadkeybadkeybadkey00')return new Response(JSON.stringify({error:{code:400,message:'API key not valid. API_KEY_INVALID'}}),{status:400});
   return new Response(JSON.stringify({models:[{name:'models/gemini-2.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash',supportedGenerationMethods:['generateContent']},{name:'models/gemini-2.5-flash-preview-tts',supportedGenerationMethods:['generateContent']},{name:'models/embedding-001',supportedGenerationMethods:['embedContent']}]}),{status:200});}
 window.__calls++;
 const m=window.__mock.mode[key];
 if(m==='day')return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'Quota exceeded for metric: generate_content_free_tier_requests, limit: 1000 PerDay'}}),{status:429});
 if(m==='min'&&!window.__minDone){window.__minDone=1;return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'rate limit',details:[{retryDelay:'1s'}]}}),{status:429})}
 if(window.__mock.delay)await new Promise(r=>setTimeout(r,window.__mock.delay));
 const body=JSON.parse(o.body);const img=body.contents[0].parts[1].inline_data.data;
 let dims=null;if(window.__mock.record!==false){dims=await new Promise(res=>{const im=new Image();im.onload=()=>res([im.naturalWidth,im.naturalHeight]);im.onerror=()=>res(null);im.src='data:image/jpeg;base64,'+img})}
 window.__sent.push({dims,schema:!!body.generationConfig.responseSchema});
 if(window.__mock.bad>0){window.__mock.bad--;return new Response(JSON.stringify({candidates:[{content:{parts:[{text:'not json at all'}]}}]}),{status:200})}
 const kws=['Trees','tree','forest','Photo','image','nike shoes','a very long phrase with too many words','mist','misty morning','lake','still water','sunrise','calm','green','golden light','reflection','scenic','landscape','nature background','outdoor','peaceful','serene','tranquil','wilderness','shoreline','fog','dawn','pine trees','water surface','copy space','horizontal','no people','daylight','morning','travel destination','environment','wild','sky','horizon','early light','natural beauty','mountain lake','calm water','woodland','soft light','hd','4k'];
 const out={image_type:'nature_animals',visible_elements:['lake','trees','mist'],title:'Misty lake at sunrise',description:'A calm lake at sunrise with mist rising over still water and pine trees along the quiet shoreline, offering open copy space.',keywords:kws,category:'Nature'};
 return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]}}]}),{status:200});
};`;
(async()=>{
 const R=new Proxy({},{set(o,k,v){console.log(k,JSON.stringify(v).slice(0,170));o[k]=v;return true}});const b=await C.start(path.resolve(__dirname,'../dist/plain_test.html'),8125,9444,[390,844]);
 const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 await send('Page.navigate',{url:'http://localhost:8125/'});await sleep(1500);
 // A first run language
 R.A_overlay_visible=await ev(`!document.getElementById('overlay').hidden`);
 await b.shot('/tmp/s_lang.png');
 await ev(`Array.from(document.querySelectorAll('#langBtns button')).find(x=>x.lang==='ar').click();1`);await sleep(300);
 R.A_ar=await ev(`document.documentElement.lang+' '+document.documentElement.dir+' '+document.getElementById('nHome').textContent`);
 // B keys
 await ev(`document.getElementById('nSettings').click();1`);
 await ev(`document.getElementById('keysIn').value='AIzaKEYONEkeyoneKEYONEkeyone000\\nAIzaKEYTWOkeytwoKEYTWOkeytwo000\\nAIzaBADKEYbadkeybadkeybadkey00\\nnot-a-key';document.getElementById('bAddKeys').click();1`);
 await ev(`document.getElementById('bTestKeys').click();1`);await sleep(800);
 R.B_keys=await ev(`document.getElementById('keyList').innerText.replace(/\\n/g,' | ')`);
 R.B_model=await ev(`document.getElementById('sModel').value+' ['+Array.from(document.getElementById('sModel').options).map(o=>o.value).join(',')+']'`);
 R.B_keyTexts_masked=await ev(`!document.body.innerText.includes('KEYONEkeyone')`);
 await b.shot('/tmp/s_settings_ar.png');
 // C run
 await ev(`window.__mock.mode={AIzaKEYONEkeyoneKEYONEkeyone000:'day',AIzaKEYTWOkeytwoKEYTWOkeytwo000:'min'};document.getElementById('nHome').click();1`);
 const files=fs.readdirSync(FX).map(fx);
 await b.setFiles('#files',files);await sleep(400);
 R.C_pick=await ev(`document.getElementById('pickInfo').textContent`);
 await ev(`document.getElementById('bStart').click();1`);
 R.C_finished=await waitFor(`ctl.reason==='finished'`,40000);
 R.C_counts=await ev(`JSON.stringify(counts())`);
 R.C_status=await ev(`document.getElementById('status').textContent`);
 R.C_dims=await ev(`JSON.stringify(window.__sent.map(s=>s.dims))`);
 R.C_schemaUsed=await ev(`window.__sent.every(s=>s.schema)`);
 R.C_keyState=await ev(`keys.map(k=>k.status+'/'+(k.exDay?'exhausted':'ok')).join(',')`);
 R.C_items=await ev(`JSON.stringify(Array.from(items.values()).map(i=>[i.names.join('+'),i.status,i.keywords.length,i.error]))`);
 // D results / xss
 await ev(`document.getElementById('nResults').click();1`);await sleep(300);
 R.D_imgsInList=await ev(`document.querySelectorAll('#list img:not(.thumb), #list script').length+' foreign; thumbs with non-blob src: '+Array.from(document.querySelectorAll('#list img.thumb')).filter(i=>!i.src.startsWith('blob:')||i.hasAttribute('onerror')).length`);
 R.D_dialogs=b.logs.filter(l=>l.startsWith('DIALOG')).length;
 R.D_kwSample=await ev(`JSON.stringify(Array.from(items.values()).find(i=>i.status==='done').keywords.slice(0,12))+' count='+Array.from(items.values()).find(i=>i.status==='done').keywords.length`);
 R.D_descLen=await ev(`Array.from(items.values()).filter(i=>i.status==='done').map(i=>i.description.length).join(',')`);
 await b.shot('/tmp/s_results_ar.png');
 // E csv
 const CSVJS=`(async()=>{let cap;const oc=URL.createObjectURL;URL.createObjectURL=bl=>{cap=bl;return 'blob:x'};HTMLAnchorElement.prototype.click=function(){};doExport();URL.createObjectURL=oc;return cap?await cap.text():null})()`;
 const csv=await ev(CSVJS);R.E_csv_head=csv.split('\r\n').slice(0,2).join(' // ').slice(0,240);
 fs.writeFileSync('/tmp/export.csv',csv);
 // F reload persistence
 await send('Page.navigate',{url:'http://localhost:8125/'});await sleep(1800);
 R.F_reload=await ev(`JSON.stringify({overlay:!document.getElementById('overlay').hidden,lang:document.documentElement.lang,items:items.size,keys:keys.length,model:prefs.model,done:counts().done})`);
 // G repick same
 await b.setFiles('#files',files);await sleep(500);
 R.G_repick=await ev(`document.getElementById('pickInfo').textContent+' queue='+ctl.queue.length`);
 await ev(`document.getElementById('bStart').click();1`);await waitFor(`ctl.reason==='finished'`,20000);
 R.G_after=await ev(`JSON.stringify(counts())`);
 // H offline
 await ev(`window.__mock.offline=true;Object.defineProperty(navigator,'onLine',{get:()=>false,configurable:true});window.dispatchEvent(new Event('offline'));
   (async()=>{const a=[];for(let i=0;i<5;i++){const c=document.createElement('canvas');c.width=400;c.height=300;const x=c.getContext('2d');x.fillStyle='hsl('+(i*60+7)+',60%,50%)';x.fillRect(0,0,400,300);x.fillStyle='#fff';x.fillText('off'+i,20,20+i*3);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg'));a.push(new File([bl],'off'+i+'.jpg',{type:'image/jpeg'}))}window.__offFiles=a;onPick(a)})();1`);await sleep(600);
 await ev(`document.getElementById('bStart').click();1`);
 R.H_paused=await waitFor(`ctl.reason==='offline'`,15000);
 R.H_queueKept=await ev(`ctl.queue.length`);
 R.H_status=await ev(`document.getElementById('status').textContent`);
 await ev(`window.__mock.offline=false;Object.defineProperty(navigator,'onLine',{get:()=>true,configurable:true});window.dispatchEvent(new Event('online'));1`);
 R.H_resumed=await waitFor(`ctl.reason==='finished'`,15000);
 R.H_done=await ev(`Array.from(items.values()).filter(i=>i.names[0].startsWith('off')&&i.status==='done').length`);
 // I quota
 await ev(`window.__mock.mode={AIzaKEYONEkeyoneKEYONEkeyone000:'day',AIzaKEYTWOkeytwoKEYTWOkeytwo000:'day'};keys.forEach(k=>{k.exDay='';k.until=0});
   (async()=>{const a=[];for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='hsl('+(i*70+11)+',60%,40%)';x.fillRect(0,0,300,200);x.fillRect(10,10,i*9+3,50);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg'));a.push(new File([bl],'q'+i+'.jpg',{type:'image/jpeg'}))}onPick(a)})();1`);await sleep(600);
 await ev(`document.getElementById('bStart').click();1`);
 R.I_quota=await waitFor(`ctl.reason==='quota'`,15000);
 R.I_state=await ev(`'queue='+ctl.queue.length+' autoTimer='+(!!ctl.autoT)+' status='+document.getElementById('status').textContent`);
 await ev(`clearTimeout(ctl.autoT);1`);
 // J retry failed after quota ok
 await ev(`window.__mock.mode={};keys.forEach(k=>{k.exDay='';k.until=0});document.getElementById('bStart').click();1`);
 R.J_after_quota=await waitFor(`ctl.reason==='finished'`,15000);
 R.J_q_done=await ev(`Array.from(items.values()).filter(i=>i.names[0].startsWith('q')&&i.status==='done').length`);
 // bad json then retry
 await ev(`window.__mock.bad=6;(async()=>{const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d');x.fillStyle='#a33';x.fillRect(0,0,320,240);x.fillRect(5,5,99,9);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg'));onPick([new File([bl],'badjson.jpg',{type:'image/jpeg'})])})();1`);await sleep(500);
 await ev(`document.getElementById('bStart').click();1`);await waitFor(`ctl.reason==='finished'`,15000);
 R.J_failed_state=await ev(`JSON.stringify(Array.from(items.values()).filter(i=>i.names[0]==='badjson.jpg').map(i=>[i.status,i.error]))`);
 await ev(`window.__mock.bad=0;document.getElementById('bRetry').click();1`);await waitFor(`ctl.reason==='finished'&&Array.from(items.values()).some(i=>i.names[0]==='badjson.jpg'&&i.status==='done')`,15000);
 R.J_retry_result=await ev(`JSON.stringify(Array.from(items.values()).filter(i=>i.names[0]==='badjson.jpg').map(i=>[i.status,i.error]))`);
 // K backup/restore
 const BK=`(async()=>{let cap;const oc=URL.createObjectURL;URL.createObjectURL=bl=>{cap=bl;return 'blob:x'};HTMLAnchorElement.prototype.click=function(){};backup();URL.createObjectURL=oc;return await cap.text()})()`;
 const bk=await ev(BK);R.K_backup_has_keys=/AIza/.test(bk);R.K_backup_items=JSON.parse(bk).items.length;fs.writeFileSync('/tmp/backup.json',bk);
 R.K_before=await ev(`items.size`);
 await ev(`delItems(Array.from(items.keys()));1`);await sleep(300);R.K_after_delete=await ev(`items.size`);
 await ev(`(async()=>{const f=new File([${JSON.stringify(bk)}],'b.json');restore(f)})();1`);await sleep(800);
 R.K_restored=await ev(`items.size`);
 // malicious backup
 const evil=JSON.stringify({items:[{hash:'s'+'a'.repeat(64),name:'<script>alert(1)</script>.jpg',names:['x'.repeat(5000)],status:'done',description:'=HYPERLINK("http://evil")  '+'z'.repeat(5000),keywords:['<b>x</b>',123,null,'ok'],category:'Hacking',size:'NaN',flags:['brand','__proto__']},{hash:'../../etc',name:'a'},{__proto__:{x:1},name:5},'str',null]});
 await ev(`(async()=>{restore(new File([${JSON.stringify(evil)}],'e.json'))})();1`);await sleep(800);
 R.K_evil=await ev(`JSON.stringify(Array.from(items.values()).filter(i=>i.hash==='s'+'a'.repeat(64)).map(i=>({name:i.name.slice(0,40),names:i.names.map(n=>n.length),desc:i.description.slice(0,30)+'|'+i.description.length,kw:i.keywords,cat:i.category,flags:i.flags})))`);
 await ev(`restore(new File(['{not json'],'x.json'));1`);await sleep(400);
 R.K_badjson_banner=await ev(`document.getElementById('banner').innerText.slice(0,80)`);
 R.logs=b.logs.slice(0,15);
 R.reqs_nonlocal=b.reqs.filter(u=>!u.startsWith('http://localhost')&&!u.startsWith('data:')&&!u.startsWith('blob:'));
 console.log(JSON.stringify(R,null,1));
 b.close();process.exit(0);
})();
