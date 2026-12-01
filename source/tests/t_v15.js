// v15 test suite: headless Chrome + mock Gemini. NOT a real phone, NOT real Gemini, NOT real AdSense, NOT a deployed Worker.
const C=require('./cdp.js');const fs=require('fs');const path=require('path');const MOCK=require('./mock_snip.js');
const FX=path.resolve(__dirname,'fixtures');const fx=n=>path.join(FX,n);
const D=process.argv[2]||'../dist';const MODE=process.argv[3]||'release';
const LANGS=['en','ar','fr','es','de','it','pt','ru','tr','zh','ja','ko'];
const res=[];const T=(n,ok,info)=>{res.push([n,!!ok]);console.log((ok?'PASS ':'FAIL ')+n+(info!==undefined?'  '+String(info).slice(0,200):''))};
(async()=>{
 const b=await C.start(path.resolve(__dirname,D),8131,9461,[390,844]);const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 await send('Page.navigate',{url:'http://localhost:8131/'});await sleep(1800);
 const KEY1='AIzaKEYONEkeyoneKEYONEkeyone000',KEY2='AIzaKEYTWOkeytwoKEYTWOkeytwo000';
 const googleAd=()=>b.reqs.filter(u=>/googlesyndication|doubleclick|adtrafficquality|googleadservices|pagead/.test(u));
 if(MODE==='release'){
  T('no exceptions on load',!b.logs.some(l=>l.startsWith('EXC')),b.logs.filter(l=>l.startsWith('EXC')).join('|'));
  T('English default, no first-run overlay',(await ev(`document.documentElement.lang`))==='en'&&(await ev(`document.getElementById('overlay').hidden`))===true);
  const body=await ev(`document.body.innerText+' '+document.documentElement.outerHTML`);
  T('no buy / plan / licence / whatsapp UI',!/licen[sc]e|WhatsApp|wa\.me|Pro plan|Upgrade|Buy |\$\d|checkout|subscription/i.test(await ev(`document.body.innerText`)),'');
  T('no payment code left in page source',!/wa\.me|PBKDF2|pro-keys|WA_NUMBER|EDITION/.test(body));
  T('no AdSense script, request or meta without Publisher ID',googleAd().length===0&&!/adsbygoogle\.js|google-adsense-account/.test(await ev(`document.documentElement.outerHTML.replace(/var PUB=[^\\n]*/,'')`).then(s=>s.replace(/pagead2[^"]*adsbygoogle\.js\?client="\+PUB/,''))));
  T('no consent banner without Publisher ID',(await ev(`!document.getElementById('consent')`))===true);
  T('ad slots hidden and empty',(await ev(`Array.from(document.querySelectorAll('.adslot')).every(e=>e.hidden||e.offsetHeight===0)`))===true);
  T('footer links to 6 pages',(await ev(`document.querySelectorAll('#foot a[data-pg]').length`))>=6);
  T('no horizontal overflow at 390px',(await ev(`document.documentElement.scrollWidth<=390`))===true);
  // 12 languages in app
  let bad=[];
  for(const l of LANGS){await ev(`setLang('${l}');1`);await sleep(120);
   const r=await ev(`JSON.stringify({d:document.documentElement.dir,l:document.documentElement.lang,e:Array.from(document.querySelectorAll('[id]')).filter(e=>e.children.length===0&&e.tagName!=='INPUT'&&/^[a-z]+(_[a-z0-9]+)+$/.test(e.textContent.trim())).map(e=>e.id),h:document.getElementById('nHome').textContent,ov:document.documentElement.scrollWidth>390})`);
   const o=JSON.parse(r);if(o.l!==l||o.d!==(l==='ar'?'rtl':'ltr')||o.e.length||!o.h||o.ov)bad.push(l+':'+r)}
  T('12 languages: lang/dir set, no raw keys shown, no overflow',bad.length===0,bad.join(' || '));
  const missing=await ev(`(()=>{const en=Object.keys(LOCALES.en),out=[];for(const l in LOCALES){const m=en.filter(k=>!LOCALES[l][k]);if(m.length)out.push(l+':'+m.slice(0,5))}return out.join(' ; ')})()`);
  let ph=[];
  for(const tab of ['nHome','nResults','nSettings']){await ev(`document.getElementById('${tab}').click();1`);
   for(const l of LANGS){await ev(`setLang('${l}');1`);await sleep(60);const m=await ev(`(document.body.innerText.match(/\\{\\w+\\}/g)||[]).join()`);if(m)ph.push(tab+'/'+l+':'+m)}}
  await ev(`setLang('en');document.getElementById('nHome').click();1`);
  T('no unreplaced {placeholders} on 3 tabs x 12 languages',ph.length===0,ph.slice(0,4).join(' | '));
  T('globe button is an SVG (no emoji glyph)',(await ev(`!!document.querySelector('#bLang svg')&&document.getElementById('bLang').textContent.trim()===''`))===true);
  T('all locale keys complete in all 12 languages',missing==='',missing);
  const lw=await ev(`(()=>{const o=[];for(const l in LOCALES)if(Object.keys(LOCALES[l]).some(k=>/^(gate_|lic_|pro_|buy)/.test(k)))o.push(l);return o.join()})()`);
  T('no gate/licence/buy locale keys',lw==='',lw);
  await ev(`setLang('en');1`);
  // keys
  await ev(`document.getElementById('nSettings').click();1`);
  await ev(`document.getElementById('keysIn').value='${KEY1}\\n${KEY2}';document.getElementById('bAddKeys').click();1`);await sleep(300);
  T('keys added and masked',(await ev(`keys.length`))===2&&(await ev(`!document.body.innerText.includes('KEYONEkeyone')`))===true);
  // single photo
  await ev(`document.getElementById('nHome').click();1`);
  await b.setFiles('#files',[fx('photo_a.jpg')]);await sleep(400);
  await ev(`document.getElementById('bStart').click();1`);
  T('single photo analysed',await waitFor(`ctl.reason==='finished'`,30000),await ev(`JSON.stringify(counts())`));
  T('daily counter line visible after first use',(await ev(`!document.getElementById('dailyLine').hidden&&document.getElementById('dailyLine').textContent.length>5`))===true,await ev(`document.getElementById('dailyLine').textContent`));
  const c1=JSON.parse(await ev(`localStorage.getItem('sm_cnt')||'null'`)||'null');
  T('counter counted 1 photo (local fallback, no server configured)',c1&&c1.n>=1,JSON.stringify(c1));
  // batch
  const files=fs.readdirSync(FX).map(fx);
  await b.setFiles('#files',files);await sleep(500);
  await ev(`document.getElementById('bStart').click();1`);
  T('batch finished',await waitFor(`ctl.reason==='finished'`,60000),await ev(`JSON.stringify(counts())`));
  const itm=JSON.parse(await ev(`JSON.stringify(Array.from(items.values()).filter(i=>i.status==='done').map(i=>[i.keywords.length,i.description.length,i.title.length]))`));
  T('batch results: >=1 done, desc<=150, keywords<=50',itm.length>=3&&itm.every(x=>x[1]<=150&&x[0]<=50),JSON.stringify(itm));
  T('XSS file names stay inert',(await ev(`document.querySelectorAll('#list script').length`))===0&&b.logs.filter(l=>l.startsWith('DIALOG')).length===0);
  // all 4 CSV types
  await ev(`document.getElementById('nResults').click();1`);await sleep(300);
  const cap=`window.__dl=[];download=function(n,t,m){window.__dl.push([n,t])};1`;await ev(cap);
  await ev(`doExport();1`);let ss=JSON.parse(await ev(`JSON.stringify(window.__dl)`));
  const s0=ss[0]&&ss[0][1];
  T('Shutterstock CSV: header, CRLF, no BOM',s0&&s0.startsWith('Filename,Description,Keywords,Categories\r\n')&&s0.charCodeAt(0)!==0xFEFF,s0&&s0.split('\r\n')[0]);
  for(const ag of ['adobe','freepik','vecteezy']){
   await ev(`window.__dl=[];document.getElementById('agSel').value='${ag}';document.getElementById('agSel').dispatchEvent(new Event('change'));doExportAgency();1`);await sleep(2200);
   const d=JSON.parse(await ev(`JSON.stringify(window.__dl)`));
   T('agency CSV free, '+ag+': file produced with rows',d.length>=1&&d[0][1].split('\r\n').length>=2&&d[0][1].length>100,d.length?d[0][0]+' | '+d[0][1].split(/\r?\n/)[0].slice(0,100):'none');}
  T('all exports reachable without licence UI',(await ev(`!!document.getElementById('agSel')&&!document.getElementById('agSel').closest('[hidden]')`))===true);
  // projects: save + reload
  await send('Page.navigate',{url:'http://localhost:8131/'});await sleep(1800);
  T('saved project survives reload',(await ev(`items.size`))>=3&&(await ev(`keys.length`))===2,await ev(`items.size+' items, '+keys.length+' keys'`));
  // 429 handling
  await ev(`window.__mock.mode={${KEY1}:'day',${KEY2}:'min'};1`);
  await ev(`(async()=>{const a=[];for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='hsl('+(i*70+11)+',60%,40%)';x.fillRect(0,0,300,200);x.fillRect(10,10,i*9+33,50);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg'));a.push(new File([bl],'r'+i+'.jpg',{type:'image/jpeg'}))}const dt=new DataTransfer();a.forEach(f=>dt.items.add(f));const inp=document.getElementById('files');inp.files=dt.files;inp.dispatchEvent(new Event('change'))})()`);await sleep(800);
  await ev(`document.getElementById('bStart').click();1`);
  T('429: day-limited key rotated, minute 429 retried, run finishes',await waitFor(`ctl.reason==='finished'`,40000),await ev(`ctl.n429+' 429s; '+JSON.stringify(counts())`));
  // platform limit
  await ev(`window.__mock.mode={};localStorage.setItem('sm_cnt',JSON.stringify({day:new Date().toISOString().slice(0,10),n:DAILY_LIMIT-1}));cnt.used=DAILY_LIMIT-1;cnt.credit=0;
  (async()=>{const a=[];for(let i=0;i<3;i++){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='hsl('+(i*50+101)+',60%,40%)';x.fillRect(0,0,300,200);x.fillRect(10,10,i*13+23,50);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg'));a.push(new File([bl],'p'+i+'.jpg',{type:'image/jpeg'}))}const dt=new DataTransfer();a.forEach(f=>dt.items.add(f));const inp=document.getElementById('files');inp.files=dt.files;inp.dispatchEvent(new Event('change'))})()`);await sleep(800);
  await ev(`document.getElementById('bStart').click();1`);
  T('daily platform limit stops the run with a clear message',await waitFor(`ctl.reason==='plimit'`,20000),await ev(`document.getElementById('status').textContent`));
  const st=await ev(`document.getElementById('status').textContent`);
  T('limit message shows a reset time and the no-guarantee note',/\d/.test(st)&&(await ev(`document.getElementById('dailyNote').textContent.length>20`)),st);
  // no key leakage
  const leak=b.reqs.filter(u=>u.includes('KEYONE')||u.includes('KEYTWO'));
  T('no Gemini key in any request URL',leak.length===0,leak.join(',').slice(0,100));
  T('requests only to the page itself and Gemini',b.reqs.filter(u=>!/^(http:\/\/localhost|data:|blob:|about:)/.test(u)&&!u.includes('generativelanguage.googleapis.com')).length===0,b.reqs.filter(u=>!/^(http:\/\/localhost|data:|blob:|about:)/.test(u)).slice(0,3).join(','));
  // pages
  const PAGES=['about','contact','privacy','terms','how-to-use','help'];let pb=[];
  for(const p of PAGES)for(const l of LANGS){await send('Page.navigate',{url:`http://localhost:8131/${p}.html?lang=${l}`});await sleep(250);
   const r=JSON.parse(await ev(`JSON.stringify({ph:(document.body.innerText.match(/\\{\\w+\\}/g)||[]).length,v:Array.from(document.querySelectorAll('section[data-l]')).filter(s=>!s.hidden).map(s=>s.dataset.l),h1:(document.querySelector('section:not([hidden]) h1')||{}).textContent,len:(document.querySelector('section:not([hidden])')||{innerText:''}).innerText.length,dir:document.documentElement.dir,ov:document.documentElement.scrollWidth>390})`));
   if(r.ph||r.v.length!==1||r.v[0]!==l||!r.h1||r.len<(p==='contact'?60:150)||r.dir!==(l==='ar'?'rtl':'ltr')||r.ov)pb.push(p+'/'+l+JSON.stringify(r))}
  let csp=b.logs.filter(l=>/Content Security Policy/i.test(l));
  for(const p of PAGES){await send('Page.navigate',{url:`http://localhost:8131/${p}.html`});await sleep(300)}
  csp=b.logs.filter(l=>/Content Security Policy|violates/i.test(l));
  T('no CSP violations on app or any page',csp.length===0,csp.slice(0,2).join('|'));
  await send('Page.navigate',{url:'http://localhost:8131/contact.html'});await sleep(400);
  T('static pages are styled (app font/colors applied)',(await ev(`getComputedStyle(document.body).backgroundColor!=='rgba(0, 0, 0, 0)'&&getComputedStyle(document.body).fontFamily.indexOf('Times')<0`))===true,await ev(`getComputedStyle(document.body).fontFamily`));
  await send('Page.navigate',{url:'http://localhost:8131/'});await sleep(800);
  await ev(`window.scrollTo(0,document.body.scrollHeight);1`);await sleep(200);
  T('app footer links not hidden behind the bottom nav',(await ev(`(()=>{const a=Array.from(document.querySelectorAll('#foot a')).filter(x=>x.offsetParent);const l=a[a.length-1].getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect();return l.bottom<=n.top+1})()`))===true);
  T('6 pages x 12 languages: one visible language section, text present, RTL for ar, no overflow',pb.length===0,pb.slice(0,3).join(' || '));
  await send('Page.navigate',{url:'http://localhost:8131/privacy.html?lang=en'});await sleep(400);
  const pv=await ev(`document.body.innerText`);
  T('privacy page states photos/keys/ads/cookies facts',/1024/.test(pv)&&/key/i.test(pv)&&/cookie/i.test(pv)&&/AdSense|Google/i.test(pv));
  T('no exceptions during whole run',!b.logs.some(l=>l.startsWith('EXC')),b.logs.filter(l=>l.startsWith('EXC')).join('|').slice(0,200));
 } else { // TEST_ADS build: fake publisher id, layout and consent
  await ev(`document.getElementById('bLang')&&1`);
  T('consent banner shown before any ad request',(await ev(`!!document.getElementById('consent')`))===true&&googleAd().length===0,googleAd().join(','));
  T('ad slots still empty before consent',(await ev(`Array.from(document.querySelectorAll('.adslot')).every(e=>e.hidden)`))===true);
  await ev(`document.querySelector('#consent .cbtn:not(.pri)').click();1`);await sleep(800);
  T('Decline: no Google ad request',googleAd().length===0&&(await ev(`!document.getElementById('consent')`))===true);
  await send('Page.navigate',{url:'http://localhost:8131/'});await sleep(1200);
  T('Declined choice remembered: no banner, no ad request',(await ev(`!document.getElementById('consent')`))===true&&googleAd().length===0);
  await ev(`document.getElementById('fAds').click();1`);await sleep(300);
  T('"Ad settings" link reopens consent',(await ev(`!!document.getElementById('consent')`))===true);
  await ev(`document.querySelector('#consent .cbtn.pri').click();1`);await sleep(1200);
  T('Accept: ad script requested (network blocked in sandbox, request attempt only)',googleAd().some(u=>u.includes('adsbygoogle.js')),googleAd().slice(0,2).join(','));
  // simulate filled slots to test layout: insert tall ins in slots
  await ev(`document.querySelectorAll('.adslot').forEach(s=>{s.hidden=false;const i=document.createElement('div');i.className='adsbygoogle';i.style.cssText='display:block;height:280px;background:#fc0';s.appendChild(i)});1`);await sleep(300);
  const lay=JSON.parse(await ev(`(()=>{const r=e=>e.getBoundingClientRect();const slots=Array.from(document.querySelectorAll('.adslot')).filter(s=>!s.hidden);const btns=Array.from(document.querySelectorAll('button,input[type=file],label.btn')).filter(e=>e.offsetParent&&!e.closest('nav')&&getComputedStyle(e.closest('nav,header,div')||e).position!=='fixed'&&!e.closest('.adslot')&&!e.closest('#consent'));let ov=[];slots.forEach(s=>{const a=r(s);btns.forEach(x=>{const q=r(x);if(q.width&&a.bottom>q.top&&a.top<q.bottom&&a.right>q.left&&a.left<q.right)ov.push(s.dataset.slot+'~'+(x.id||x.textContent.slice(0,12)))})});const gaps=slots.map(s=>{const a=r(s);let mn=1e9;btns.forEach(x=>{const q=r(x);if(!q.width)return;const d=Math.min(Math.abs(q.top-a.bottom),Math.abs(a.top-q.bottom));if(d<mn&&(q.top>=a.bottom||q.bottom<=a.top))mn=d});return s.dataset.slot+':'+Math.round(mn)});return JSON.stringify({n:slots.length,ov,gaps,sw:document.documentElement.scrollWidth})})()`));
  T('ad slots overlap no button (home view)',lay.ov.length===0&&lay.sw<=390,JSON.stringify(lay));
  await b.shot('/tmp/ads_home.png');
  for(const p of ['help','how-to-use','about']){await send('Page.navigate',{url:`http://localhost:8131/${p}.html`});await sleep(3000);
   const n=await ev(`Array.from(document.querySelectorAll('.adslot[data-slot]')).filter(s=>!s.parentElement.closest('[hidden]')&&!s.hidden).length+'/'+document.documentElement.scrollWidth`);
   T(`${p}.html slots/overflow ok`,p==='about'?n.startsWith('0/'):n.startsWith('1/')&&+n.split('/')[1]<=390,n);}
  T('no exceptions',!b.logs.some(l=>l.startsWith('EXC')),b.logs.filter(l=>l.startsWith('EXC')).join('|').slice(0,200));
 }
 const f=res.filter(r=>!r[1]);console.log(`\n${MODE}: ${res.length-f.length}/${res.length} passed`);
 fs.writeFileSync(`/tmp/result_${MODE}.json`,JSON.stringify(res));b.close();process.exit(f.length?1:0);
})();
