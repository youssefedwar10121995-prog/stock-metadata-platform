// node dbgmeta.js <html> <entries.json> <idx> <port> <dbg>
const C=require('../source/tests/cdp.js');const fs=require('fs');const path=require('path');
(async()=>{
 const html=path.resolve(process.argv[2]);const entries=fs.readFileSync(process.argv[3],'utf8');
 const idx=parseInt(process.argv[4]||'0');const port=parseInt(process.argv[5]||'8281'),dbg=parseInt(process.argv[6]||'9781');
 const b=await C.start(html,port,dbg,[420,900]);const {ev,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:require('./mock.js')});
 await send('Page.navigate',{url:'http://localhost:'+port+'/'});await sleep(1500);
 await ev(`window.__meta=${entries};1`);
 const r=await ev(`(function(){var e=__meta[${idx}];var vis=batchVis(e);var d=e.description;var out={visN:vis.length,descLen:d.length,descOk:descBatchOk(d,vis),kwIn:e.keywords.length,kwOut:batchKwCore(e.keywords,vis,d,[]).length,fillN:batchFillCands(vis).length,d2:batchDesc(e,vis)};
   out.d2ok=out.d2?descBatchOk(out.d2,vis):false;
   out.kwKept=batchKwCore(e.keywords,vis,d,[]);
   out.fillKept=batchKwCore(batchFillCands(vis),vis,d,[]).slice(0,60);
   out.norm=!!normBatchEntry(e);
   return JSON.stringify(out)})()`);
 console.log(r);b.close();process.exit(0);
})().catch(e=>{console.error('FAIL',e&&e.message);process.exit(1)});
