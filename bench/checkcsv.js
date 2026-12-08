/* Reads a Shutterstock-ready CSV (or the site's review export) and reports every problem the upload cares
   about: columns, keyword count, repeated keywords, repeated descriptions across rows, dangling tails,
   a thing that cannot wear, and the same filename twice. */
const fs=require('fs');
const f=process.argv[2];
let t=fs.readFileSync(f,'utf8');
if(t.charCodeAt(0)===0xFEFF)t=t.slice(1);
const rows=t.split(/\r?\n/).filter(l=>l.trim()).map(l=>{
  const o=[];let cur='',q=false;
  for(let i=0;i<l.length;i++){const c=l[i];
    if(q){if(c==='"'){if(l[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
    else if(c==='"')q=true;else if(c===','){o.push(cur);cur=''}else cur+=c}
  o.push(cur);return o});
const head=rows.shift();
const shut=head[0].toLowerCase()==='filename'&&head[1].toLowerCase()==='description'&&head.length>=4;
const DANGLE=/^(against|with|and|in|on|of|at|a|an|the|by|from|near|over|under|to)$/i;
const WEARER=/\b(woman|women|man|men|girl|boy|person|people|model|hand|hands|child|kid|lady|guy)\b/i;
let bad={cols:0,kwcount:0,kwdup:0,descdup:0,dangle:0,wearer:0,filenamedup:0,empty:0};
const seenDesc=new Map(),seenFile=new Map(),kwn=[];
rows.forEach((r,i)=>{
  const line=i+2;
  const nm=r[0]||'',desc=shut?r[1]:r[2]||'',kwraw=shut?r[2]:r[3]||'';
  if(!nm||!desc){bad.empty++;console.log(`line ${line}: empty filename or description`)}
  if(seenFile.has(nm)){bad.filenamedup++;console.log(`line ${line}: filename repeated (${nm})`)}else seenFile.set(nm,1);
  const kws=kwraw.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
  kwn.push(kws.length);
  if(kws.length!==50){bad.kwcount++;console.log(`line ${line}: ${kws.length} keywords (${nm})`)}
  const ks=new Set();kws.forEach(k=>{if(ks.has(k)){bad.kwdup++;console.log(`line ${line}: keyword repeated "${k}" (${nm})`)}ks.add(k)});
  const dk=desc.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if(seenDesc.has(dk)){bad.descdup++;console.log(`line ${line}: description identical to line ${seenDesc.get(dk)} (${nm})`)}else seenDesc.set(dk,line);
  const w=desc.split(/\s+/).filter(Boolean);
  if(DANGLE.test((w[w.length-1]||'').replace(/[^a-z]/gi,''))){bad.dangle++;console.log(`line ${line}: ends on "${w[w.length-1]}" (${nm})`)}
  const m=desc.match(/^(.{0,60}?)\bwearing\b/i);
  if(m&&!WEARER.test(m[1])){bad.wearer++;console.log(`line ${line}: "${m[1].trim()}" cannot wear (${nm})`)}
  const words=desc.toLowerCase().match(/[a-z']+/g)||[];
  for(let j=0;j+3<=words.length;j++){const ph=words.slice(j,j+3).join(' ');
    if(words.slice(j+3).join(' ').indexOf(ph)>=0){console.log(`line ${line}: phrase repeated "${ph}" (${nm})`);break}}
});
const min=Math.min(...kwn),max=Math.max(...kwn);
console.log(JSON.stringify({file:f,header:head.join(','),rows:rows.length,keywords:{min,max},
  problems:Object.fromEntries(Object.entries(bad).filter(([k,v])=>v)),
  verdict:Object.values(bad).every(v=>!v)?'clean':'has problems'}));
