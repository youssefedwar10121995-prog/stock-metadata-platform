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
 window.__calls++;{const bb=JSON.parse(o.body);const sc=bb.generationConfig.responseSchema;const pr=bb.contents[0].parts[0].text;(window.__log=window.__log||[]).push(sc&&sc.properties&&!sc.properties.description?'topup':'main');if(sc&&sc.properties&&!sc.properties.description){if(window.__morefail)return new Response(JSON.stringify({error:{code:500,message:'x'}}),{status:500});const n=(window.__moreN||30);const kws=[];for(let i=0;i<n;i++)kws.push('extra term '+String.fromCharCode(97+i%26)+String.fromCharCode(97+(i*7)%26)+(i>25?'x':''));return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({keywords:kws})}]}}]}),{status:200})}if(window.__short!==undefined){const k=[];for(let i=0;i<window.__short;i++)k.push('base word '+String.fromCharCode(97+i)+String.fromCharCode(110+i));return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({image_type:'nature_animals',visible_elements:['a'],title:'t',description:'A calm lake at sunrise with mist rising over still water and pine trees along the quiet shoreline.',keywords:k,category:'Nature'})}]}}]}),{status:200})}}const mm=(u.match(/models\\/([^:?]+):/)||[])[1];(window.__tried=window.__tried||[]).push(mm);if((window.__dead||[]).includes(mm))return new Response(JSON.stringify({error:{code:404,message:'models/'+mm+' is not found for API version v1beta',status:'NOT_FOUND'}}),{status:404});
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
const {ev,waitFor,sleep,send}=b;await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK+``});
await send('Page.navigate',{url:U});await sleep(1500);
await ev(`document.querySelector('#langBtns button[lang=en]').click();1`);


const files=['photo_a.jpg','photo_b.png','photo_c.webp','photo_d.jpeg','rotated_exif6.jpg','big_6000x4000.jpg'].map(fx);
await send('Page.navigate',{url:U});await sleep(1500);
await ev(`(document.querySelector('#langBtns button[lang=en]')||{click(){}}).click();1`);
await ev(`keys.length=0;keys.push({key:'AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];modelsOk=true;window.__short=15;window.__moreN=8;1`);
await ev(`document.getElementById('nResults').click();1`);
console.log('progress strip before run:',await ev(`document.getElementById('rProg').hidden+' | '+document.getElementById('rCounts').textContent`));
await ev(`document.getElementById('nHome').click();1`);
await b.setFiles('#files',files);await sleep(500);
await ev(`document.getElementById('bStart').click();1`);
await sleep(250);await ev(`document.getElementById('nResults').click();1`);
console.log('progress mid-run:',await ev(`document.getElementById('rCounts').textContent+' bar='+document.querySelector('#rProg i').style.width`));
await waitFor(`ctl.reason==='finished'`,30000);await sleep(800);
console.log('progress end:',await ev(`document.getElementById('rCounts').textContent+' bar='+document.querySelector('#rProg i').style.width`));
console.log('thumbs stored:',await ev(`JSON.stringify(Array.from(items.values()).map(i=>[i.name,i.status,i.thumb instanceof Blob?i.thumb.size:null,i.keywords.length]))`));
console.log('imgs in results:',await ev(`(function(){var im=Array.from(document.querySelectorAll('#list img.thumb'));return im.length+' imgs, loaded='+im.filter(i=>i.complete&&i.naturalWidth>0).length+', natural='+im.map(i=>i.naturalWidth+'x'+i.naturalHeight).join(',')+', cards='+document.querySelectorAll('#list .item').length})()`));
await b.shot('/tmp/thumb_results.png');
for(let y=0;y<3000;y+=300){await ev(`window.scrollTo(0,${y});1`);await sleep(120)}console.log('after scrolling, loaded:',await ev(`Array.from(document.querySelectorAll('#list img.thumb')).filter(i=>i.complete&&i.naturalWidth>0).length+'/'+document.querySelectorAll('#list img.thumb').length`));await ev(`window.scrollTo(0,0);1`);await sleep(200);await b.shot('/tmp/thumb_results.png');
// short marker: make one item short artificially via mock off topup
console.log('short chips:',await ev(`document.querySelectorAll('#list .chip.short').length`));
// sticky strip
await ev(`window.scrollTo(0,400);1`);await sleep(300);
console.log('sticky strip top vs header bottom:',await ev(`Math.round(document.getElementById('rProg').getBoundingClientRect().top)+' vs '+Math.round(document.querySelector('header').getBoundingClientRect().bottom)`));
await b.shot('/tmp/thumb_scrolled.png');
// reload persistence
await send('Page.navigate',{url:U});await sleep(2500);
await ev(`document.getElementById('nResults').click();1`);await sleep(800);
console.log('after reload imgs:',await ev(`(function(){var im=Array.from(document.querySelectorAll('#list img.thumb'));return im.length+' imgs, loaded='+im.filter(i=>i.complete&&i.naturalWidth>0).length})()`));
// failItem never destroys a done result
console.log('failItem on done item:',await ev(`(async()=>{var it=Array.from(items.values()).find(i=>i.status==='done');var n=it.keywords.length;await failItem({key:it.name+'|'+it.size,file:{name:it.name,size:it.size}},'x');var a=items.get(it.hash);return a.status+' kw='+a.keywords.length+' (was '+n+')'})()`));
// backup has no thumbs and no keys
console.log('backup:',await ev(`(function(){var arr=[];items.forEach(function(it){if(it.status==='done'){var c=Object.assign({},it);delete c.thumb;arr.push(c)}});var j=JSON.stringify(arr);return 'bytes='+j.length+' hasAIza='+/AIza/.test(j)+' hasThumb='+/thumb/.test(j)})()`));
// re-pick done files that lack thumbs: previews are rebuilt, text untouched
console.log('strip thumbs:',await ev(`(async()=>{var d0={};items.forEach(function(it){d0[it.hash]=it.description+'|'+it.keywords.join(',');delete it.thumb});window.__d0=d0;return Object.keys(d0).length})()`));
await ev(`window.__calls=0;1`);
await ev(`document.getElementById('nHome').click();1`);
await b.setFiles('#files',files);await sleep(2500);
console.log('re-pick:',await ev(`document.getElementById('pickInfo').textContent+' | api calls='+window.__calls+' | thumbs back='+Array.from(items.values()).filter(i=>i.thumb instanceof Blob).length+' | text unchanged='+Array.from(items.values()).every(i=>window.__d0[i.hash]===i.description+'|'+i.keywords.join(','))`));
console.log('nonlocal reqs:',JSON.stringify(b.reqs.filter(u=>!u.startsWith('http://localhost')&&!u.startsWith('data:')&&!u.startsWith('blob:'))));
b.close();process.exit(0)})();
