// Drive the batch rename + trash UI end to end: select, rename (number / find-replace / prefix),
// trash, restore, delete for good, and what the CSV would carry.
// node renametest.js <html> <port> <dbg>
const C = require('../source/tests/cdp.js'); const MOCK = require('./mock.js'); const path = require('path');
(async () => {
  const html = process.argv[2], port = parseInt(process.argv[3] || '8390'), dbg = parseInt(process.argv[4] || '9890');
  const b = await C.start(path.resolve(html), port, dbg, [420, 900]); const { ev, sleep, send, waitFor } = b;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' }); await sleep(1500);
  await ev(`keys.length=0;keys.push({key:'AIzaSyA1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=2;modelsOk=true;__mock.base=60;__mock.perImg=10;1`);
  await ev(`(async()=>{const f=await __mkFiles(5,'rn');onPick(f);startRun()})();1`);
  await waitFor(`ctl.reason==='finished'`,60000);

  const out = {};
  out.before = await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return i.name}).sort())`);
  out.buttons = await ev(`JSON.stringify({rename:!!$("bRename"),trash:!!$("bTrash"),label:$("bRename").textContent,trashLabel:$("bTrash").textContent})`);

  // --- 1. select all, rename with a running number
  await ev(`filtered().forEach(function(it){sel.add(it.hash)});renderList();renameDialog();1`);
  out.modalOpen = await ev(`$("modal").hidden===false`);
  await ev(`(function(){var s=$("sheet"),t=s.querySelectorAll("input[type=text]");t[0].value="woman";t[0].dispatchEvent(new Event("input",{bubbles:true}));
    var prev=s.querySelector("div.muted.small").textContent;window.__prev=prev;
    Array.prototype.filter.call(s.querySelectorAll("button"),function(x){return /نفّذ|Apply/.test(x.textContent)})[0].click();return 1})()`);
  await sleep(900);
  out.preview = await ev(`window.__prev`);
  out.afterSeq = await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return i.name}).sort())`);

  // --- 2. find / replace on the same selection
  await ev(`sel.clear();filtered().forEach(function(it){sel.add(it.hash)});renderList();renameDialog();
    (function(){var s=$("sheet"),sel2=s.querySelector("select");sel2.value="find";sel2.dispatchEvent(new Event("change",{bubbles:true}));
    var t=s.querySelectorAll("input[type=text]");t[1].value="woman";t[2].value="model";
    t[1].dispatchEvent(new Event("input",{bubbles:true}));t[2].dispatchEvent(new Event("input",{bubbles:true}));
    Array.prototype.filter.call(s.querySelectorAll("button"),function(x){return /نفّذ|Apply/.test(x.textContent)})[0].click();return 1})()`);
  await sleep(900);
  out.afterFind = await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return i.name}).sort())`);

  // --- 3. prefix
  await ev(`sel.clear();filtered().forEach(function(it){sel.add(it.hash)});renderList();renameDialog();
    (function(){var s=$("sheet"),sel2=s.querySelector("select");sel2.value="affix";sel2.dispatchEvent(new Event("change",{bubbles:true}));
    var t=s.querySelectorAll("input[type=text]");t[3].value="shoot-";
    t[3].dispatchEvent(new Event("input",{bubbles:true}));
    Array.prototype.filter.call(s.querySelectorAll("button"),function(x){return /نفّذ|Apply/.test(x.textContent)})[0].click();return 1})()`);
  await sleep(900);
  out.afterPrefix = await ev(`JSON.stringify(Array.from(items.values()).map(function(i){return i.name}).sort())`);
  out.csvNames = await ev(`JSON.stringify(exportRows("all").ok.map(function(it){return (it.names||[it.name])[0]}).sort())`);

  // --- 4. trash two of them
  await ev(`sel.clear();filtered().slice(0,2).forEach(function(it){sel.add(it.hash)});renderList();
    Array.prototype.filter.call($("sheet").parentNode.querySelectorAll("button"),function(){});1`);
  await ev(`$("bDelSel").click();1`);
  out.deleteDialog = await ev(`JSON.stringify({open:$("modal").hidden===false,text:$("sheet").textContent.slice(0,160)})`);
  await ev(`(function(){var bs=Array.prototype.filter.call($("sheet").querySelectorAll("button"),function(x){return /سلة|trash/i.test(x.textContent)});bs[0].click();return 1})()`);
  await sleep(900);
  out.afterTrash = await ev(`JSON.stringify({inList:filtered().length,trashed:Array.from(items.values()).filter(function(i){return !!i.trash}).length,exported:exportRows("all").ok.length,label:$("bTrash").textContent})`);

  // --- 5. open the trash, restore one
  await ev(`$("bTrash").click();1`); await sleep(400);
  out.trashView = await ev(`JSON.stringify({shown:filtered().length,names:filtered().map(function(i){return i.name})})`);
  await ev(`sel.clear();filtered().slice(0,1).forEach(function(it){sel.add(it.hash)});renderList();
    Array.prototype.filter.call($("list").querySelectorAll("button"),function(x){return /استرجاع|Restore/.test(x.textContent)})[0].click();1`);
  await sleep(900);
  out.afterRestore = await ev(`JSON.stringify({trashed:Array.from(items.values()).filter(function(i){return !!i.trash}).length,back:filtered().length})`);

  // --- 6. delete the last one for good
  await ev(`sel.clear();filtered().forEach(function(it){sel.add(it.hash)});renderList();$("bDelSel").click();1`);
  out.purgeDialog = await ev(`JSON.stringify({text:$("sheet").textContent.slice(0,140)})`);
  await ev(`(function(){var bs=Array.prototype.filter.call($("sheet").querySelectorAll("button"),function(x){return /نهائي|forever/i.test(x.textContent)});bs[0].click();return 1})()`);
  await sleep(500);
  out.confirm2 = await ev(`JSON.stringify({text:$("sheet").textContent.slice(0,140)})`);
  await ev(`(function(){var bs=Array.prototype.filter.call($("sheet").querySelectorAll("button"),function(x){return x.className.indexOf("danger")>=0});bs[0].click();return 1})()`);
  await sleep(900);
  out.afterPurge = await ev(`JSON.stringify({total:items.size,trashed:Array.from(items.values()).filter(function(i){return !!i.trash}).length})`);

  // --- 7. reload: names and trash survive
  await send('Page.navigate', { url: 'http://localhost:' + port + '/' }); await sleep(1800);
  out.afterReload = await ev(`JSON.stringify({total:items.size,names:Array.from(items.values()).map(function(i){return i.name}).sort()})`);

  console.log(JSON.stringify(out, null, 1));
  console.log('ERRORS:', JSON.stringify(b.logs.filter(l => /EXC|CSP|Refused|Uncaught|SyntaxError/.test(l)).slice(0, 6)));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
