const C=require('./cdp.js');const fs=require('fs');const path=require('path');
(async()=>{const b=await C.start(path.resolve(__dirname,'../dist_test'),8171,9501,[390,844]);const {ev,sleep,send}=b;
await send('Page.navigate',{url:'http://localhost:8171/'});await sleep(1800);
const items=JSON.parse(fs.readFileSync('/tmp/v158.json','utf8'));let t0=0,t1=0,min=99;const reasons={};
for(const it of items){const r=JSON.parse(await ev(`JSON.stringify(reviewLocal({image_type:'people_portrait',title:${JSON.stringify(it.title)},description:${JSON.stringify(it.desc)},keywords:${JSON.stringify(it.kw)}}))`));
 const rem=r.diag.cleanup||{};const gone=it.kw.filter(k=>!r.keywords.includes(k));t0+=it.kw.length;t1+=r.keywords.length;min=Math.min(min,r.keywords.length);
 console.log(it.file,it.kw.length+'->'+r.keywords.length,'| gender kept:',r.keywords.filter(k=>/\b(woman|man)\b/.test(k)).length,'| removed:',Object.entries(rem).map(([k,v])=>k+': '+v.join(' / ')).join(' ; '),'| other drops:',gone.filter(g=>!Object.values(rem).flat().includes(g)).join(' / '));
 Object.entries(rem).forEach(([k,v])=>reasons[k]=(reasons[k]||0)+v.length)}
console.log('TOTAL',t0,'->',t1,'min',min);console.log(JSON.stringify(reasons,null,1));process.exit(0)})();
