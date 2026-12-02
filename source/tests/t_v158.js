// v15.8: run reviewLocal over the final keyword lists of his real v15.6 run (diagnostics file) and report drops.
const C=require('./cdp.js');const fs=require('fs');const path=require('path');
(async()=>{const b=await C.start(path.resolve(__dirname,'../dist_test'),8161,9491,[390,844]);const {ev,sleep,send}=b;
await send('Page.navigate',{url:'http://localhost:8161/'});await sleep(1800);
const d=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let tot0=0,tot1=0,min=99;const rows=[];
for(const it of d.items){const kw=it.diag.kw;const r=JSON.parse(await ev(`JSON.stringify(reviewLocal({image_type:'people_portrait',title:'Portrait of a woman in a grey top',description:'A woman in a grey top posing in a studio.',keywords:${JSON.stringify(kw)}}).keywords)`));
 const gone=kw.filter(k=>!r.includes(k));tot0+=kw.length;tot1+=r.length;min=Math.min(min,r.length);rows.push(it.file+' '+kw.length+'->'+r.length+' dropped: '+gone.join(' | '))}
console.log(rows.join('\n'));console.log('TOTAL',tot0,'->',tot1,'min',min);process.exit(0)})();
