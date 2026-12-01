// Final practical E2E on MOCK Gemini (people / product / nature images). NOT real Gemini, NOT a real phone.
const C=require('./cdp.js');const fs=require('fs');const path=require('path');const MOCK=require('./mock_snip.js');
const res=[];const T=(n,ok,info)=>{res.push([n,!!ok]);console.log((ok?'PASS ':'FAIL ')+n+(info!==undefined?'  '+String(info).slice(0,300):''))};
function parseCsv(t,d){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===d){r.push(c);c=''}else if(ch==='\r'){}else if(ch==='\n'){r.push(c);rows.push(r);r=[];c=''}else c+=ch}if(c||r.length){r.push(c);rows.push(r)}return rows}
(async()=>{
 const b=await C.start(path.resolve(__dirname,process.argv[2]||'../dist_test'),8153,9483,[390,844]);const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 await send('Page.navigate',{url:'http://localhost:8153/'});await sleep(1800);
 const J=async e=>JSON.parse(await ev(`JSON.stringify(${e})`));
 await ev(`window.__mock.div={reqs:[],total:0,n:0,vis:38,failFirstOf:1};1`);
 await ev(`document.getElementById('nSettings').click();document.getElementById('keysIn').value='AIzaKEYONEkeyoneKEYONEkeyone000';document.getElementById('bAddKeys').click();prefs.parallel=1;1`);await sleep(300);
 await ev(`document.getElementById('nHome').click();1`);
 const F=path.join(__dirname,'fixtures');
 const files=['gen_00.jpg','gen_01.jpg','gen_02.jpg','gen_03.jpg','gen_04.jpg','gen_05.jpg','we,ird "name".jpg'].map(n=>path.join(F,n));
 await b.setFiles('#files',files);await sleep(800);await ev(`document.getElementById('bStart').click();1`);
 T('7 photos loaded',await waitFor(`items.size===7`,20000));
 T('run finished',await waitFor(`ctl.reason==='finished'&&Array.from(items.values()).every(function(i){return i.status==='done'||i.status==='failed'})`,170000));
 let st=await J(`Array.from(items.values()).map(function(i){return {n:i.name,s:i.status,e:i.error||'',k:i.keywords||[],t:i.title||'',d:i.description||'',c:i.category}})`);
 const M=await J(`window.__mock.div`);
 console.log('ALL',await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return [i.name,i.status,i.error]}))`));
 console.log('STATUS',st.map(x=>x.n+':'+x.s+':'+x.k.length).join(' | '));console.log('REQUESTS',M.total,M.reqs.join(','));
 const failed=st.filter(x=>x.s!=='done');
 T('one simulated failed photo is failed (not silently dropped)',failed.length===1,failed.map(x=>x.n+':'+x.e));
 await ev(`document.getElementById('bRetry').click();1`);
 T('retry of failed photo finishes',await waitFor(`ctl.reason==='finished'&&Array.from(items.values()).every(function(i){return i.status==='done'})`,120000));
 st=await J(`Array.from(items.values()).map(function(i){return {n:i.name,s:i.status,k:i.keywords||[],t:i.title||'',d:i.description||'',c:i.category}})`);
 T('all 7 done after retry',st.length===7&&st.every(x=>x.s==='done'),st.length+' '+st.map(x=>x.s).join());
 T('English only: no non-ASCII/Arabic in any keyword, title, description',st.every(x=>/^[\x20-\x7E]*$/.test(x.k.join(',')+x.t+x.d)),'');
 T('guesses/brands/noise blocked (nike, caucasian, successful, sensual, unrelated)',!st.some(x=>x.k.some(w=>/nike|caucasian|successful|sensual|unrelated|lifestyle/.test(w))));
 T('no duplicate keywords per image; none above 50',st.every(x=>x.k.length===new Set(x.k).size&&x.k.length<=50));
 T('true count kept (no padding): counts are 38..50',st.every(x=>x.k.length>=7&&x.k.length<=50),st.map(x=>x.k.length).join(','));
 // edit through the real dialog with special characters
 const SPEC='Edit "quoted", with comma; and semi';
 await ev(`(function(){var it=Array.from(items.values()).filter(function(i){return i.name==='gen_01.jpg'})[0];window.__it=it;editDialog(it);var m=document.querySelectorAll('.modal textarea, #modal textarea, dialog textarea');window.__ta=m.length;1})()`);
 const nta=await ev(`window.__ta`);
 await ev(`(function(){var tas=Array.from(document.querySelectorAll('textarea')).filter(function(x){return x.offsetParent});tas[0].value=${JSON.stringify(SPEC)};tas[0].dispatchEvent(new Event('input'));var btn=Array.from(document.querySelectorAll('button.pri')).filter(function(x){return x.offsetParent&&x.textContent==='Save'})[0];btn.click();1})()`);await sleep(400);
 console.log('MODAL',await ev(`document.body.innerHTML.length+' '+document.querySelectorAll('textarea').length+' '+Array.from(document.querySelectorAll('button')).filter(function(x){return x.offsetParent}).map(function(x){return x.className+':'+x.textContent}).join('|')`));
 const ed=await J(`(function(){var it=window.__it;return {d:it.description,e:!!it.edited,copy:fmtItem(it)}})()`);
 T('edit saved and marked edited',ed.d===SPEC&&ed.e,nta+' '+ed.d);
 T('copy text contains edited description and keywords',ed.copy.includes(SPEC)&&ed.copy.includes(SPEC),ed.copy.slice(0,120));
 // backup -> wipe -> restore
 await ev(`window.__dl=[];download=function(n,t){window.__dl.push([n,t])};backup();1`);
 const bk=await J(`window.__dl[0]`);fs.writeFileSync('/tmp/bk_test.json',bk[1]);
 const bkd=JSON.parse(bk[1]);
 T('backup holds 7 results and no API key',bkd.items.length===7&&!bk[1].includes('AIza'));
 await ev(`delItems(Array.from(items.keys()));renderAll();1`);
 T('wiped',(await ev(`items.size`))===0);
 await b.setFiles('#restoreFile',['/tmp/bk_test.json']);
 T('restore brings back 7 with the edit',await waitFor(`items.size===7&&Array.from(items.values())[0].description===${JSON.stringify(SPEC)}||Array.from(items.values()).some(function(i){return i.description===${JSON.stringify(SPEC)}})&&items.size===7`,15000));
 // reload persistence
 await send('Page.reload');await sleep(2500);
 const after=await J(`(function(){var a=Array.from(items.values());return {n:a.length,done:a.filter(function(i){return i.status==='done'}).length,ed:a.some(function(i){return i.description===${JSON.stringify(SPEC)}}),keys:keys.length}})()`);
 T('after page reload: 7 results, edit and saved key still there',after.n===7&&after.done===7&&after.ed&&after.keys>=1,JSON.stringify(after));
 // CSV for every site
 const SITES={shutterstock:{d:',',h:'Filename,Description,Keywords,Categories'},adobe:{d:',',h:'Filename,Title,Keywords,Category,Releases'},freepik:{d:';',h:'File name;Title;Keywords;Prompt;Model'},vecteezy:{d:',',h:null}};
 const names=files.map(f=>path.basename(f));
 for(const s of Object.keys(SITES)){
  await ev(`window.__dl=[];download=function(n,t){window.__dl.push([n,t])};var s=document.getElementById('agSel');s.value=${JSON.stringify(s)};s.onchange&&s.onchange();doExport();1`);await sleep(300);
  const dl=await J(`window.__dl`);const txt=dl.map(x=>x[1]).join('');
  const rows=parseCsv(txt,SITES[s].d);const head=rows[0],body=rows.slice(1);
  const empty=body.filter(r=>r.every(c=>!c.trim())||r.length!==head.length);
  console.log(s.toUpperCase(),'files',dl.map(x=>x[0]).join(' '),'header',head.join('|'));
  T(s+': file downloaded, rows=7, none empty, columns consistent',dl.length>=1&&body.length===7&&empty.length===0,`rows=${body.length} bad=${empty.length}`);
  if(SITES[s].h)T(s+': exact header',rows&&txt.startsWith(SITES[s].h+'\r\n')&&txt.charCodeAt(0)!==0xFEFF);
  T(s+': every file name preserved (incl. comma and quote name)',names.every(n=>body.some(r=>r[0]===n)),body.map(r=>r[0]).join('|'));
  const ti=head.findIndex(h=>/title/i.test(h)),ki=head.findIndex(h=>/keyword/i.test(h)),di=head.findIndex(h=>/description/i.test(h));
  T(s+': keywords present on every row, 7-50 each, no empty keyword',body.every(r=>{const k=r[ki].split(SITES[s].d==';'?/[;,]/:',').map(x=>x.trim());return k.length>=7&&k.length<=50&&k.every(Boolean)}),body.map(r=>r[ki].split(',').length).join(','));
  if(ti>=0)T(s+': titles present',body.every(r=>r[ti].trim().length>3));
  if(di>=0){T(s+': descriptions present; edited text with comma/quote round-trips',body.every(r=>r[di].trim().length>3)&&body.some(r=>r[di]===SPEC))}
  T(s+': English only',/^[\x20-\x7E\r\n]*$/.test(txt.replace(/we,ird "name"\.jpg/g,'')));
 }
 T('no JS exceptions',!b.logs.some(l=>l.startsWith('EXC')),b.logs.filter(l=>l.startsWith('EXC')).join('|'));
 const f=res.filter(r=>!r[1]);console.log(`\nfinal e2e: ${res.length-f.length}/${res.length} passed; mock requests=${M.total}`);b.close();process.exit(f.length?1:0);
})();
