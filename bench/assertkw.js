// node assertkw.js <row.json>  -> prints the four assertions the reviewer asked for
const fs=require('fs');
const r=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const kw=(r.kw||r.keywords||[]).map(k=>String(k).toLowerCase());
const desc=String(r.desc||r.description||'').toLowerCase();
const GROUPS=[["front view","top view","side view","back view","overhead view","flat lay"],["horizontal","vertical"],
 ["round bangle","oval bangle","square bangle"],["open bangle","hinged bangle","closed bangle"],
 ["cuff bracelet","rigid bracelet","bangle bracelet"],["stacked bangles","stacking bangles","bangle stack","stacking bracelet","wrist stack"]];
const CLAIM=["gold plated","gold filled","solid gold","fine jewelry","handmade","handmade style","rigid","cuff",
 "hinged","open bangle","closed","round bangle","oval bangle","square","polished","brushed","metallic finish",
 "smooth finish","high polish","shine","gloss","luxury","elegant","minimalist","statement","classic","gift","everyday"];
const BASE=[["jewelry",3],["bangle",3],["bracelet",3],["finish",3],["polish",3],["metallic",3],["gloss",3],["shine",3],["top",1],["background",1],["close",1],["stack",1]];
let bad=[];
GROUPS.forEach((g,i)=>{const hit=kw.filter(k=>g.includes(k));if(hit.length>1)bad.push('(a) group '+i+' has '+hit.join(' + '))});
CLAIM.forEach(c=>{const hit=kw.filter(k=>k.includes(c));if(hit.length&&!desc.includes(c))bad.push('(b) claim "'+c+'" not in the description: '+hit.join(', '))});
BASE.forEach(([b,cap])=>{const n=kw.filter(k=>k.split(' ').map(x=>x.replace(/s$/,'')).includes(b)).length;if(n>cap)bad.push('(c) base "'+b+'" appears '+n+' times (max '+cap+')')});
console.log(JSON.stringify({n:kw.length,passes45:kw.length>=45,failures:bad,dups:kw.length-new Set(kw).size},null,1));
