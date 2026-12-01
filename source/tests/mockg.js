// shared mock Gemini for stall/throughput tests. window.__m controls behaviour.
module.exports=`
window.__m={hang:0,hangAll:false,lat:30,rpm:0,win:60000,kw:70,calls:0,hung:0,r429:0,perKey:{}};
const _f=window.fetch;
window.fetch=async function(u,o){u=String(u);
 if(!u.includes('generativelanguage'))return _f(u,o);
 const key=(o&&o.headers&&o.headers['x-goog-api-key'])||'k';
 if(u.includes('/models?'))return new Response(JSON.stringify({models:[{name:'models/gemini-2.5-flash-lite',supportedGenerationMethods:['generateContent']}]}),{status:200});
 const m=window.__m;m.calls++;
 const hangIt=()=>new Promise((res,rej)=>{m.hung++;if(o.signal)o.signal.addEventListener('abort',()=>rej(new DOMException('aborted','AbortError')))});
 if(m.hangAll)return hangIt();
 if(m.hang>0){m.hang--;return hangIt()}
 if(m.rpm){const now=Date.now(),a=(m.perKey[key]=(m.perKey[key]||[]).filter(t=>now-t<m.win));if(a.length>=m.rpm){m.r429++;return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'rate limit'}}),{status:429})}a.push(now)}
 await (window.sleep?window.sleep(m.lat):new Promise(r=>setTimeout(r,m.lat)));
 const body=JSON.parse(o.body);const sc=body.generationConfig.responseSchema;const topup=sc&&sc.properties&&!sc.properties.description;
 const n=topup?20:m.kw;const kws=[];for(let i=0;i<n;i++)kws.push('kw'+Math.random().toString(36).slice(2,7).replace(/[0-9]/g,'x')+String.fromCharCode(97+i%26)+String.fromCharCode(97+(i*7)%26));
 const out=topup?{keywords:kws}:{image_type:'nature_animals',visible_elements:['a'],title:'A calm lake at sunrise',description:'A calm lake at sunrise with mist rising over still water and pine trees along the quiet shoreline.',keywords:kws,category:'Nature'};
 return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]}}]}),{status:200});
};
window.__mkFiles=async function(n,tag){const out=[];const salt=Math.random().toString(36).slice(2,8).padEnd(6,'x');const c=document.createElement('canvas');c.width=64;c.height=48;const x=c.getContext('2d');
 for(let i=0;i<n;i++){x.fillStyle='rgb('+(i*37%256)+','+(i*91%256)+','+(i*53%256)+')';x.fillRect(0,0,64,48);x.fillStyle='#fff';x.fillRect(i%60,(i>>3)%44,4,4);x.fillStyle='rgb('+((i>>8)%256)+','+((i>>4)%256)+','+(i%256)+')';x.fillRect(10,10,8,8);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',0.7));const u=new Uint8Array(await b.arrayBuffer());const ex=new Uint8Array(u.length+12);ex.set(u);const s=String(i).padStart(6,'0');for(let j=0;j<6;j++)ex[u.length+j]=s.charCodeAt(j);for(let j=0;j<6;j++)ex[u.length+6+j]=salt.charCodeAt(j);
  out.push(new File([ex],(tag||'img')+'_'+i+'.jpg',{type:'image/jpeg'}));}
 return out};
`;
