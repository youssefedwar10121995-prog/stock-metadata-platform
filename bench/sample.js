// Build the same export the new button makes, from the ten real photos (Woman 439-448) and the model answers
// they were tested with, so the file he gets as a sample has his own file names in it.
const C=require('../source/tests/cdp.js');const path=require('path'),fs=require('fs');
(async()=>{const port=8430,dbg=9930;
const b=await C.start(path.resolve(process.argv[2]),port,dbg,[430,940]);const {ev,sleep,send,waitFor}=b;
await send('Page.addScriptToEvaluateOnNewDocument',{source:require('./mock.js')});
await send('Page.navigate',{url:'http://localhost:'+port+'/'});await sleep(1600);
await ev(`keys.length=0;keys.push({key:'AIzaSyA1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q',status:'ok',exDay:'',until:0,used:0,usedDay:pacificDay(),fail:0});prefs.model='gemini-3.5-flash-lite';prefs.models=['gemini-3.5-flash-lite'];prefs.parallel=2;modelsOk=true;__mock.base=80;__mock.perImg=20;
window.__meta=${fs.readFileSync('/tmp/meta10.json','utf8')};window.__mkEntry=function(i){return window.__meta[i%window.__meta.length]};1`);
await ev(`(async()=>{const f=await __mkFiles(10,'w');onPick(f);startRun()})();1`);
await waitFor(`ctl.reason==='finished'`,90000);
await ev(`(function(){var a=Array.from(items.values()).filter(function(i){return i.status==='done'}).sort(function(x,y){return x.name<y.name?-1:1});
 a.forEach(function(it,i){it.names=['Woman ('+(439+i)+').jpg'];it.name=it.names[0]});
 reindexAll();putMany(a);return 1})()`);
await sleep(600);
const csv=await ev(`(function(){var r=exportAllRows();return JSON.stringify({n:r.n,rev:r.rev,minkw:r.minkw,txt:"\\ufeff"+r.rows.map(function(x){return x.map(csvCell).join(",")}).join("\\r\\n")+"\\r\\n"})})()`);
const o=JSON.parse(csv);
fs.writeFileSync('/downloads/stock-metadata-sample-10.csv',o.txt,'utf8');
console.log('rows',o.n,'needs_review',o.rev,'min keywords',o.minkw);
console.log(o.txt.split('\r\n').slice(0,3).join('\n').slice(0,900));
console.log('ERRORS:',JSON.stringify(b.logs.filter(l=>/EXC|CSP/.test(l)).slice(0,3)));
b.close();process.exit(0)})().catch(e=>{console.error('FAIL',e&&e.message);process.exit(1)});
