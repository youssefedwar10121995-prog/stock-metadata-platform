const C=require('./cdp.js');const path=require('path');const fx=n=>path.resolve(__dirname,'fixtures',n);
const MOCK=`
window.__sent=[];window.__calls=0;window.__mock={mode:{},delay:0,offline:false,bad:0,quality:'full'};
const _f=window.fetch;
window.fetch=async function(u,o){u=String(u);
 if(!u.includes('generativelanguage'))return _f(u,o);
 if(window.__mock.offline)throw new TypeError('Failed to fetch');
 const key=(o&&o.headers&&o.headers['x-goog-api-key'])||(u.match(/key=([^&]+)/)||[])[1];
 if(u.includes('/models?')){ if(key==='AIzaBADKEYbadkeybadkeybadkey00')return new Response(JSON.stringify({error:{code:400,message:'API key not valid. API_KEY_INVALID'}}),{status:400});
   return new Response(JSON.stringify({models:[{name:'models/gemini-2.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash',supportedGenerationMethods:['generateContent']},{name:'models/gemini-2.5-flash-preview-tts',supportedGenerationMethods:['generateContent']},{name:'models/embedding-001',supportedGenerationMethods:['embedContent']}]}),{status:200});}
 window.__calls++;const mm=(u.match(/models\\/([^:?]+):/)||[])[1];(window.__tried=window.__tried||[]).push(mm);if((window.__dead||[]).includes(mm))return new Response(JSON.stringify({error:{code:404,message:'models/'+mm+' is not found for API version v1beta',status:'NOT_FOUND'}}),{status:404});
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
(async()=>{const U=process.argv[2];const b=await C.start(path.resolve(__dirname,'../dist/plain.html'),8128,9447,[390,844]);
const {ev,waitFor,sleep,send}=b;await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK+`;window.__dead=['gemini-2.5-flash-lite','gemini-3.5-flash-lite']`});
await send('Page.navigate',{url:U});await sleep(1500);
await ev(`document.querySelector('#langBtns button[lang=en]').click();1`);
// scenario: stored default model is dead; user adds an AIza key and an AQ key one by one, never taps test
await ev(`document.getElementById('nSettings').click();1`);
for(const k of ['AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q','AQ.Ab8RN6Kq1w2E3r4T5y6U7i8O9p0A1s2D3f4G5h6J7k8L9z0X']){
 await ev(`document.getElementById('keysIn').value=${JSON.stringify(k)};document.getElementById('bAddKeys').click();1`);await sleep(600)}
console.log('dbg',await ev(`gfetch(API+'models?pageSize=1',keys[0]).then(r=>r.status+' '+r.url)`));console.log('keys',await ev(`keys.length+' '+keys.map(k=>k.status).join(',')`),'model',await ev(`prefs.model+' | list: '+prefs.models.join(',')`));
// force the bad default as if saved from an old build
await ev(`prefs.model='gemini-2.5-flash-lite';modelsOk=false;savePrefs();1`);
await ev(`document.getElementById('nHome').click();1`);
await b.setFiles('#files',[fx('photo_a.jpg'),fx('photo_b.png'),fx('photo_c.webp')].filter(f=>require('fs').existsSync(f)));await sleep(500);
console.log('pick',await ev(`document.getElementById('pickInfo').textContent`));
await ev(`document.getElementById('bStart').click();1`);
console.log('finished',await waitFor(`ctl.reason==='finished'`,20000));
console.log('counts',await ev(`JSON.stringify(Array.from(items.values()).map(i=>i.status))`),'model now',await ev(`prefs.model`),'tried',await ev(`JSON.stringify(window.__tried)`));
console.log('banners',await ev(`Array.from(document.querySelectorAll('.banner')).map(x=>x.textContent).join(' || ')`));
b.close();process.exit(0)})();
