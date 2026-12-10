// Feed the SAME model answers through two builds and print what each one keeps.
// node bench/ab62.js <html> <entries.json> <photos.json> <out.json> [port] [dbg]
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const fs = require('fs');
const path = require('path');
const html = path.resolve(process.argv[2]);
const ENTRIES = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const PHOTOS = JSON.parse(fs.readFileSync(process.argv[4], 'utf8'));
const OUT = process.argv[5];
const PORT = parseInt(process.argv[6] || '8311'), DBG = parseInt(process.argv[7] || '9811');

(async () => {
  const rows = [];
  for (let i = 0; i < ENTRIES.length; i++) {
    let b = null, portUsed = 0;
    for (let att = 0; att < 4 && !b; att++) {
      const pn = PORT + i * 4 + att, dn = DBG + i * 4 + att;
      try { b = await C.start(html, pn, dn, [420, 900]); portUsed = pn; }
      catch (e) { await new Promise(r => setTimeout(r, 800)); }
    }
    if (!b) { rows.push({ file: ENTRIES[i].file, started: 'START_FAILED' }); continue; }
    const { ev, sleep, send, waitFor, shot } = b;
    const meta = JSON.stringify([ENTRIES[i]]);
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: MOCK + '\nwindow.__meta=' + meta + ';window.__mkEntry=function(x){return window.__meta[0]};'
    });
    await send('Page.navigate', { url: 'http://localhost:' + portUsed + '/' });
    await sleep(1600);
    await ev("keys.length=0;keys.push({key:'AIzaSyDUMMYdummyDUMMYdummyDUMMYdummy123',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=1;modelsOk=true;__mock.base=60;__mock.perImg=20;1");
    await ev("window.__P=" + JSON.stringify([PHOTOS[i]]) + ";window.__mkF=async function(){const out=[];for(const p of window.__P){const bin=atob(p.b64);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);out.push(new File([u],p.name,{type:'image/jpeg'}))}return out};1");
    const err = await ev("(async()=>{try{const f=await window.__mkF();onPick(f);startRun();return 'ok'}catch(e){return 'ERR '+e.message}})()");
    await waitFor("ctl.reason==='finished'", 90000);
    const r = await ev("JSON.stringify(Array.from(items.values()).filter(function(i){return i.status==='done'}).map(function(i){return {n:i.name,d:i.description,kw:i.keywords,kwn:i.keywords.length,cat:i.category,kwfix:i.kwfix||null,flags:i.flags||[]}}))");
    let row = null;
    try { row = JSON.parse(r)[0] || null; } catch (e) { row = { error: String(r) }; }
    if (i === 1 || i === 6) { try { await shot('/tmp/shot-' + path.basename(html, '.html') + '-' + i + '.png'); } catch (e) {} }
    const errs = b.logs.filter(l => /EXC|Refused|Uncaught|SyntaxError|CSP/.test(l)).slice(0, 4);
    rows.push({ file: ENTRIES[i].file, started: err, errors: errs, before_model: { description: ENTRIES[i].description, keywords: ENTRIES[i].keywords }, row: row });
    b.close();
  }
  fs.writeFileSync(OUT, JSON.stringify(rows, null, 1));
  console.log('wrote ' + OUT + ' rows=' + rows.length);
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
