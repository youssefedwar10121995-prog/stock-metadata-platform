const C=require('./cdp.js');const fs=require('fs');const path=require('path');
const src=fs.readFileSync(__dirname+'/t_main.js','utf8');const MOCK=src.match(/const MOCK=`([\s\S]*?)`;\n\(async/)[1];
(async()=>{
 const R={};const b=await C.start(path.resolve(__dirname,'../dist/index.html'),8126,9445,[390,844]);
 const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 await send('Page.navigate',{url:'https://youssefedwar10121995-prog.github.io/stock-metadata/'});await sleep(1500);
 await ev(`document.querySelector('#langBtns button[lang=en]').click();1`);
 // CSP + external requests
 R.csp_meta=await ev(`document.querySelector('meta[http-equiv=Content-Security-Policy]').content.slice(0,120)`);
 R.csp_inline_attr_blocked=await ev(`(()=>{const d=document.createElement('div');d.setAttribute('onclick','window.__x=1');document.body.append(d);d.click();return !window.__x})()`);
 // languages
 const langs=['ar','en','fr','es','de','it','pt','ru','tr','zh','ja','ko'];R.langs={};
 await ev(`document.getElementById('keysIn').value='AIzaKEYONEkeyoneKEYONEkeyone000';1`);
 for(const l of langs){
  await ev(`setLang('${l}');1`);await sleep(150);
  const out={};
  out.dirlang=await ev(`document.documentElement.lang+'/'+document.documentElement.dir`);
  const texts=[];
  for(const v of ['home','results','settings']){await ev(`show('${v}');1`);texts.push(await ev(`document.body.innerText`))}
  // dynamic strings
  texts.push(await ev(`['status_quota','status_offline','export_info','picked_summary','sel_info','keys_tested','restore_done','confirm_delete'].map(k=>t(k,{n:3,new:1,done:2,bad:0,time:'10:00',skip:1,ok:1,total:2,m:'x',used:1,quota:2,max:150})).join(' ')`));
  const all=texts.join(' ');
  out.rawKeyLeak=(all.match(/\b[a-z]{2,8}_[a-z_0-9]{2,}\b/g)||[]).filter(x=>!/^(image_type)$/.test(x)).slice(0,5);
  out.unreplacedPlaceholders=(all.match(/\{\w+\}/g)||[]).slice(0,3);
  const hasArabic=/[\u0600-\u06FF]/.test(all);
  out.arabicChars=hasArabic;
  if(l==='ar'){const latin=(all.match(/[A-Za-z][A-Za-z0-9\-\/\.]*/g)||[]).filter(w=>!/^(Gemini|CSV|Shutterstock|Google|AI|Studio|AIza|MB|px|Stock|Metadata|API|JPEG|PNG|WebP|HEIC|ID|x|AM|PM|am|pm|[0-9]+)$/i.test(w));out.arLatinWords=[...new Set(latin)].slice(0,20)}
  if(l==='zh'||l==='ja'||l==='ko'){out.cjk=/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(all)}
  R.langs[l]=out;
 }
 // screenshots
 for(const l of ['ar','en','ja','zh','ru']){await ev(`setLang('${l}');show('settings');1`);await sleep(250);await b.shot('/tmp/shot_'+l+'_settings.png')}
 await ev(`prefs.theme='dark';applyTheme();setLang('ar');show('home');1`);await sleep(250);await b.shot('/tmp/shot_ar_home_dark.png');
 await ev(`prefs.theme='light';applyTheme();1`);
 // big batch
 await ev(`setLang('en');document.getElementById('keysIn').value='AIzaKEYONEkeyoneKEYONEkeyone000\\nAIzaKEYTWOkeytwoKEYTWOkeytwo000';document.getElementById('bAddKeys').click();prefs.model='gemini-3.5-flash-lite';prefs.parallel=3;window.__mock.delay=2;window.__mock.record=false;show('home');1`);
 await ev(`(async()=>{const a=[];const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');for(let i=0;i<1500;i++){x.fillStyle='rgb('+(i%256)+','+((i>>8)*40)+','+((i*7)%256)+')';x.fillRect(0,0,64,64);x.fillStyle='#fff';for(let b=0;b<11;b++)if(i>>b&1)x.fillRect(b*5,10,4,40);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',0.9));a.push(new File([bl],'IMG_'+String(i).padStart(5,'0')+'.jpg',{type:'image/jpeg'}))}window.__big=a;onPick(a)})();1`);await sleep(2500);
 R.big_pick=await ev(`document.getElementById('pickInfo').textContent`);
 const h0=await ev(`gc&&gc();performance.memory.usedJSHeapSize`);
 const t0=Date.now();
 await ev(`document.getElementById('bStart').click();1`);
 R.big_finished=await waitFor(`ctl.reason==='finished'`,100000);
 R.big_seconds=(Date.now()-t0)/1000;
 R.big_counts=await ev(`JSON.stringify(counts())`);
 R.big_heap_MB=[Math.round(h0/1048576),await ev(`gc&&gc();Math.round(performance.memory.usedJSHeapSize/1048576)`)];
 R.big_peakheap_note='heap after gc';
 // results view performance
 const rt=await ev(`(()=>{const t=performance.now();show('results');const n=document.querySelectorAll('#list .item').length;const nodes=document.getElementsByTagName('*').length;return {ms:Math.round(performance.now()-t),cards:n,nodes}})()`);R.big_results_view=rt;
 R.big_search=await ev(`(()=>{const t=performance.now();const q=document.getElementById('q');q.value='IMG_00777';q.oninput();return {ms:Math.round(performance.now()-t),cards:document.querySelectorAll('#list .item').length}})()`);
 await ev(`document.getElementById('q').value='';document.getElementById('q').oninput();1`);
 // export size
 R.big_export=await ev(`JSON.stringify({rows:exportRows('all').ok.length,info:document.getElementById('expInfo').textContent})`);
 // reload with 1500 items persisted
 const l0=Date.now();await send('Page.navigate',{url:'https://youssefedwar10121995-prog.github.io/stock-metadata/'});await waitFor(`typeof items!=='undefined'&&items.size>=1500`,20000);
 R.big_reload_ms=Date.now()-l0;R.big_reload_items=await ev(`items.size`);
 R.logs=b.logs.filter(l=>!/404|Manifest|bad HTTP/.test(l)).slice(0,10);
 R.reqs_nonlocal=b.reqs.filter(u=>!u.startsWith('http://localhost')&&!u.startsWith('data:')&&!u.startsWith('blob:'));
 console.log(JSON.stringify(R,null,1));b.close();process.exit(0);
})();
