// Batch-aware mock Gemini for the speed benchmark.
// window.__mock controls: p503, p429, base, perImg, seed, lat503.
module.exports = `
window.__mock={p503:0,p429:0,badEntry:0,poisonSingles:0,base:4000,perImg:6000,lat503:350,seed:987654321,calls:0,imgs:0,e503:0,e429:0,reqs:[],burst:0,burstMs:20000,burstP:0.85,burstUntil:0,blocked503:0};
window.__mrand=function(){var m=window.__mock;m.seed=(m.seed*1103515245+12345)&0x7fffffff;return m.seed/0x7fffffff};
window.__mwait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
window.__ADJ=['golden','silver','white','navy','black','beige','pastel','marble','wooden','glass','linen','cotton','vintage','modern','minimal','bright','soft','warm','cool','matte'];
window.__NOUN=['earrings','blouse','trousers','jacket','scarf','bracelet','necklace','ring','watch','camera','plant','chair','table','window','curtain','lamp','vase','cushion','rug','shelf'];
window.__PLACE=['studio','loft','garden','cafe','kitchen','office','balcony','terrace','workshop','library'];
window.__mkKws=function(idx){var A=window.__ADJ,N=window.__NOUN,out=[],seen={};
 for(var k=0;k<65;k++){var w=A[k%20]+' '+N[Math.floor(k/20)];if(!seen[w]){seen[w]=1;out.push(w)}}
 return out};
window.__mkDesc=function(idx){var A=window.__ADJ,P=window.__PLACE;
 return 'Close-up portrait of a young woman wearing a '+A[idx%20]+' shirt in a bright '+P[idx%10]+' with a plain '+A[(idx+3)%20]+' background and soft daylight'};
window.__mkEntry=function(idx){return {description:window.__mkDesc(idx),keywords:window.__mkKws(idx),visible:window.__mkKws(idx).slice(0,18),categories:['People','Beauty/Fashion']}};
const _f=window.fetch;
window.fetch=async function(u,o){u=String(u);
 if(u.indexOf('script.google.com/macros')>=0){
   var pxP={};try{pxP=JSON.parse(o.body||'{}')}catch(e){}
   window.__mock.srv=(window.__mock.srv||0)+1;
   if(pxP.action==='status')return new Response(JSON.stringify({ok:true,status:200,slots:6,filled:[1,2,3],setup:true}),{status:200});
   if(pxP.action==='setup'){window.__mock.setupKeys=(pxP.keys||[]).length;return new Response(JSON.stringify({ok:true,status:200,slots:6,filled:[1,2,3]}),{status:200})}
   if(pxP.action==='gen'){
     var pxM=window.__mock,pxIn=pxP.body||{},pxParts=(pxIn.contents&&pxIn.contents[0]&&pxIn.contents[0].parts)||[];
     var pxN=pxParts.filter(function(x){return x.inline_data}).length||1;
     pxM.calls++;pxM.imgs+=pxN;pxM.slotUsed=pxP.slot;pxM.modelUsed=pxP.model;
     await window.__mwait(pxM.base+pxM.perImg*pxN);
     var pxSc=pxIn.generationConfig&&pxIn.generationConfig.responseSchema,pxArr=!!(pxSc&&pxSc.type==='ARRAY');
     var pxBase=(pxM.imgSeq=(pxM.imgSeq||0)),pxOut;
     if(pxArr){pxOut=[];for(var pxI=0;pxI<pxN;pxI++)pxOut.push(window.__mkEntry(pxBase+pxI));pxM.imgSeq=pxBase+pxN}
     else{var pxE=window.__mkEntry(pxBase);pxM.imgSeq=pxBase+1;pxOut={image_type:'people_portrait',visible_elements:pxE.keywords.slice(0,50),concepts:[],title:pxE.description,category:'People',description:pxE.description,keywords:pxE.keywords}}
     return new Response(JSON.stringify({ok:true,json:{candidates:[{content:{parts:[{text:JSON.stringify(pxOut)}]},finishReason:'STOP'}],usageMetadata:{promptTokenCount:1000,candidatesTokenCount:800}}}),{status:200});
   }
   return new Response(JSON.stringify({ok:false,status:400,error:'unknown action'}),{status:200});
 }
 if(u.indexOf('generativelanguage')<0)return _f(u,o);
 if(u.indexOf('/models?')>=0)return new Response(JSON.stringify({models:[{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.1-flash-lite',supportedGenerationMethods:['generateContent']}]}),{status:200});
 const m=window.__mock;
 let body={};try{body=JSON.parse(o.body||'{}')}catch(e){}
 const parts=(body.contents&&body.contents[0]&&body.contents[0].parts)||[];
 const n=parts.filter(function(p){return p.inline_data}).length||1;
 m.calls++;
 const r1=window.__mrand(),r2=window.__mrand();
 var pB=(m.burst&&Date.now()<m.burstUntil)?Math.max(m.p503,m.burstP):m.p503;
 if(r1<pB){m.e503++;m.blocked503+=n;if(m.burst)m.burstUntil=Date.now()+m.burstMs;m.reqs.push('503x'+n);await window.__mwait(m.lat503);
   return new Response(JSON.stringify({error:{code:503,status:'UNAVAILABLE',message:'The model is overloaded. Please try again later.'}}),{status:503})}
 if(r2<m.p429){m.e429++;m.reqs.push('429x'+n);await window.__mwait(m.lat503);
   return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'You exceeded your current quota, please check your plan and billing details. rate limit',details:[{retryDelay:'2s'}]}}),{status:429})}
 m.imgs+=n;m.reqs.push('okx'+n);
 await window.__mwait(m.base+m.perImg*n);
 const sc=body.generationConfig&&body.generationConfig.responseSchema;
 const isArr=!!(sc&&sc.type==='ARRAY');
 if(isArr&&m.badBatch>0){m.badBatch--;m.reqs.push('badx'+n);await window.__mwait(m.base+m.perImg*n);
   return new Response(JSON.stringify({candidates:[{content:{parts:[{text:'{"note":"not an array"}'}]},finishReason:'STOP'}]}),{status:200})}
 if(!isArr&&m.poisonSingles>0){m.reqs.push('poisonx'+n);await window.__mwait(m.base+m.perImg*n);
   return new Response(JSON.stringify({candidates:[{content:{parts:[{text:'{"note":"unusable"}'}]},finishReason:'STOP'}]}),{status:200})}
 const base=(window.__mock.imgSeq=(window.__mock.imgSeq||0));
 let out;
 if(isArr){out=[];for(var i=0;i<n;i++)out.push(window.__mkEntry(base+i));window.__mock.imgSeq=base+n;if(m.badEntry>0){out[0]={note:'bad entry'}}}
 else{var e=window.__mkEntry(base);window.__mock.imgSeq=base+1;
   out={image_type:'people_portrait',visible_elements:e.keywords.slice(0,50),concepts:[],title:e.description,category:'People',description:e.description,keywords:e.keywords}}
 return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]},finishReason:'STOP'}],usageMetadata:{promptTokenCount:1000,candidatesTokenCount:800}}),{status:200});
};
window.__mkFiles=async function(n,tag){const out=[];const salt='bench1';const c=document.createElement('canvas');c.width=64;c.height=48;const x=c.getContext('2d');
 for(let i=0;i<n;i++){x.fillStyle='rgb('+(i*37%256)+','+(i*91%256)+','+(i*53%256)+')';x.fillRect(0,0,64,48);x.fillStyle='#fff';x.fillRect(i%60,(i>>3)%44,4,4);x.fillStyle='rgb('+((i>>8)%256)+','+((i>>4)%256)+','+(i%256)+')';x.fillRect(10,10,8,8);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',0.7));const u=new Uint8Array(await b.arrayBuffer());const ex=new Uint8Array(u.length+12);ex.set(u);const s=String(i).padStart(6,'0');for(let j=0;j<6;j++)ex[u.length+j]=s.charCodeAt(j);for(let j=0;j<6;j++)ex[u.length+6+j]=salt.charCodeAt(j);
  out.push(new File([ex],(tag||'img')+'_'+i+'.jpg',{type:'image/jpeg'}));}
 return out};
`;
