// node bench/shot62.js <html> <entries.json> <photos.json> <idx> <out.png>
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const fs = require('fs'), path = require('path');
const html = path.resolve(process.argv[2]);
const ENTRIES = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const PHOTOS = JSON.parse(fs.readFileSync(process.argv[4], 'utf8'));
const IDX = parseInt(process.argv[5] || '0'), OUT = process.argv[6];
(async () => {
  const b = await C.start(html, 8711, 9711, [420, 1000]);
  const { ev, sleep, send, waitFor, shot } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: MOCK + '\nwindow.__meta=' + JSON.stringify([ENTRIES[IDX]]) + ';window.__mkEntry=function(){return window.__meta[0]};'
  });
  await send('Page.navigate', { url: 'http://localhost:8711/' });
  await sleep(1600);
  await ev("keys.length=0;keys.push({key:'AIzaSyDUMMYdummyDUMMYdummyDUMMYdummy123',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=1;modelsOk=true;__mock.base=60;__mock.perImg=20;1");
  await ev("window.__P=" + JSON.stringify([PHOTOS[IDX]]) + ";window.__mkF=async function(){const p=window.__P[0];const bin=atob(p.b64);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return [new File([u],p.name,{type:'image/jpeg'})]};1");
  await ev("(async()=>{const f=await window.__mkF();onPick(f);startRun()})();1");
  await waitFor("ctl.reason==='finished'", 90000);
  await ev("show('results');renderList();1");
  await sleep(900);
  const txt = await ev("(document.querySelector('.item')||{}).innerText||'no card'");
  console.log('CARD:', JSON.stringify(txt));
  const rect = await ev("(function(){var e=document.querySelector('.item');if(!e)return '';e.scrollIntoView();var r=e.getBoundingClientRect();return JSON.stringify({x:Math.max(0,r.x+window.scrollX-6),y:Math.max(0,r.y+window.scrollY-6),width:Math.min(r.width+12,420),height:r.height+12})})()");
  await sleep(400);
  try {
    const rc = JSON.parse(rect);
    const sh = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: rc.x, y: rc.y, width: rc.width, height: rc.height, scale: 2 } });
    fs.writeFileSync(OUT, Buffer.from(sh.result.data, 'base64'));
  } catch (e) { await shot(OUT); }
  console.log('shot', OUT, 'errors', JSON.stringify(b.logs.filter(l => /EXC|Refused|Uncaught|CSP/.test(l)).slice(0, 4)));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
