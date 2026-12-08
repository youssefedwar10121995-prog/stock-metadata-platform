// Filename-first matching test for v20.
// 1) run 6 photos, 2) the CSV carries the filename only, 3) re-picking the same names with
// DIFFERENT byte sizes still matches (nothing re-processed), 4) two different photos that share
// one name are never treated as the same photo.
const C = require('../source/tests/cdp.js');
const MOCK = require('./mock.js');
const path = require('path');

(async () => {
  const html = path.resolve(process.argv[2] || '../dist-v20/index.html');
  const b = await C.start(html, 8195, 9605, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  const j = async (expr) => { const s = await ev(expr); try { return JSON.parse(s) } catch (e) { return { raw: String(s) } } };
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:8195/' });
  await sleep(1800);

  await ev(`keys.length=0;['A','B'].forEach(function(c,i){keys.push({key:'AIzaSy'+c+'1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q'+i,status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0})});
    prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite','gemini-3.1-flash-lite'];prefs.parallel=2;modelsOk=true;
    __mock.p503=0;__mock.p429=0;__mock.base=150;__mock.perImg=40;1`);

  await ev(`window.__mk=async function(name,extra){var c=document.createElement('canvas');c.width=64;c.height=48;var x=c.getContext('2d');
    x.fillStyle='rgb('+(extra*40%256)+',120,80)';x.fillRect(0,0,64,48);
    var bl=await new Promise(function(r){c.toBlob(r,'image/jpeg',0.6)});
    var u=new Uint8Array(await bl.arrayBuffer());var ex=new Uint8Array(u.length+extra);ex.set(u);
    for(var i=0;i<extra;i++)ex[u.length+i]=i%251;
    return new File([ex],name,{type:'image/jpeg'})};1`);

  const out = {};

  await ev(`(async()=>{window.__F1=[];for(var i=0;i<6;i++)__F1.push(await __mk('photo_'+i+'.jpg',10+i));onPick(__F1);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`, 60000);
  out.run1 = await j(`JSON.stringify({done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length,items:items.size,calls:ctl.calls,pick:document.getElementById('pickInfo').textContent})`);

  out.csv = await j(`(function(){var P=PLATFORMS.shutterstock;var rows=[];var anySize=[];items.forEach(function(it){(it.names||[it.name]).forEach(function(nm){rows.push(P.csvRow(it,nm));anySize.push(it.size)})});
    var joined=rows.map(function(r){return r.join(' | ')}).join('\\n');
    return JSON.stringify({header:P.csvHeader,rowCount:rows.length,firstColumn:rows.map(function(r){return r[0]}),columnsPerRow:rows[0].length,sizeAppears:anySize.some(function(s){return joined.indexOf(String(s))>=0}),sample:rows[0]})})()`);

  const callsBefore = await ev(`ctl.calls`);
  await ev(`(async()=>{window.__F2=[];for(var i=0;i<6;i++)__F2.push(await __mk('photo_'+i+'.jpg',900+i*7));onPick(__F2)})();1`);
  await sleep(500);
  out.repick = await j(`JSON.stringify({pick:document.getElementById('pickInfo').textContent,queue:ctl.queue.length,calls:ctl.calls,items:items.size,done:Array.from(items.values()).filter(function(i){return i.status==='done'}).length})`);
  out.repick.callsBefore = callsBefore;

  await ev(`(async()=>{window.__D1=await __mk('dup_0.jpg',20);window.__D2=await __mk('dup_0.jpg',40);onPick([window.__D1,window.__D2])})();1`);
  await sleep(400);
  out.dupAfterTwo = await j(`JSON.stringify({pick:document.getElementById('pickInfo').textContent,queue:ctl.queue.length,items:items.size,nameSoloHasDup:nameSolo.has('dup_0.jpg'),count:nameCount.get('dup_0.jpg')||0})`);
  await ev(`(async()=>{window.__D3=await __mk('dup_0.jpg',60);onPick([window.__D3])})();1`);
  await sleep(400);
  out.dupThird = await j(`JSON.stringify({pick:document.getElementById('pickInfo').textContent,queue:ctl.queue.length,items:items.size})`);

  out.logs = b.logs.filter(l => /EXC|CSP|Refused/i.test(l)).slice(0, 5);
  console.log(JSON.stringify(out, null, 1));
  b.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
