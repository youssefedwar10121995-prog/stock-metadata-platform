const MOCK=`
window.__sent=[];window.__calls=0;window.__mock={mode:{},delay:0,offline:false,bad:0,quality:'full'};
const _f=window.fetch;
window.fetch=async function(u,o){u=String(u);
 if(!u.includes('generativelanguage'))return _f(u,o);
 if(window.__mock.offline)throw new TypeError('Failed to fetch');
 const key=(o&&o.headers&&o.headers['x-goog-api-key'])||(u.match(/key=([^&]+)/)||[])[1];
 if(u.includes('/models?')){ if(key==='AIzaBADKEYbadkeybadkeybadkey00')return new Response(JSON.stringify({error:{code:400,message:'API key not valid. API_KEY_INVALID'}}),{status:400});
   return new Response(JSON.stringify({models:[{name:'models/gemini-2.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.5-flash',supportedGenerationMethods:['generateContent']},{name:'models/gemini-2.5-flash-preview-tts',supportedGenerationMethods:['generateContent']},{name:'models/embedding-001',supportedGenerationMethods:['embedContent']}]}),{status:200});}
 window.__calls++;
 const m=window.__mock.mode[key];
 if(m==='day')return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'Quota exceeded for metric: generate_content_free_tier_requests, limit: 1000 PerDay'}}),{status:429});
 if(m==='min'&&!window.__minDone){window.__minDone=1;return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'rate limit',details:[{retryDelay:'1s'}]}}),{status:429})}
 if(window.__mock.delay)await new Promise(r=>setTimeout(r,window.__mock.delay));
 const body=JSON.parse(o.body);const img=body.contents[0].parts[1].inline_data.data;
 let dims=null;if(window.__mock.record!==false){dims=await new Promise(res=>{const im=new Image();im.onload=()=>res([im.naturalWidth,im.naturalHeight]);im.onerror=()=>res(null);im.src='data:image/jpeg;base64,'+img})}
 window.__sent.push({dims,schema:!!body.generationConfig.responseSchema});
 if(window.__mock.bad>0){window.__mock.bad--;return new Response(JSON.stringify({candidates:[{content:{parts:[{text:'not json at all'}]}}]}),{status:200})}
 const kws=['Trees','tree','forest','Photo','image','nike shoes','a very long phrase with too many words','mist','misty morning','lake','still water','sunrise','calm','green','golden light','reflection','scenic','landscape','nature background','outdoor','peaceful','serene','tranquil','wilderness','shoreline','fog','dawn','pine trees','water surface','copy space','horizontal','no people','daylight','morning','travel destination','environment','wild','sky','horizon','early light','natural beauty','mountain lake','calm water','woodland','soft light','hd','4k'];
 kws.push(...'wooden dock,rowing boat,reeds,ripples,moss,rocks,pebbles,fern,birch trees,meadow,grass,hills,clouds,horizon,haze,sunbeams,branches,leaves,woodland,path,bridge,cabin,bench,duck,swan,stones,sand,island,river,stream'.split(','));
 const out={image_type:'nature_animals',visible_elements:kws.filter(k=>!/photo|image|nike|a very long|^hd$|^4k$/i.test(k)),title:'Misty lake at sunrise',description:'A calm lake at sunrise with mist rising over still water and pine trees along the quiet shoreline, offering open copy space.',keywords:kws,category:'Nature'};
 const isMain=!!(body.generationConfig.responseSchema.properties&&body.generationConfig.responseSchema.properties.image_type);
 const Q70='lake,still water,water surface,reflection,pine trees,pine,birch trees,fern,moss,rocks,pebbles,shoreline,wooden dock,rowing boat,mist,fog,sunrise,golden light,soft light,green,blue,orange,sky,clouds,horizon,mountains,hills,forest,meadow,grass,reeds,ripples,calm,peaceful,serene,misty morning,dawn,early morning,tranquil,landscape,scenic,wilderness,woodland,tree line,branches,leaves,sunbeams,haze,copy space,no people,horizontal,outdoors,daylight,natural light,still,quiet,cool tones,warm tones,silhouette,foreground,background,depth,symmetry,nature,calm water,lakeshore,morning light'.split(',');
 if(window.__mock.div){const M=window.__mock.div;const isM=!!(body.generationConfig.responseSchema.properties&&body.generationConfig.responseSchema.properties.image_type);
 const resp=o=>new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(o)}]}}]}),{status:200});
 M.total++;M.reqs.push(isM?'main':'more');
 const V={people_portrait:'woman,face,smile,brown hair,white shirt,shoulders,eyes,lips,nose,eyebrows,white background,studio shot,looking away,neck,collar,sleeves,cheeks,forehead,hands,fingers,necklace,earrings,blazer,desk,laptop,notebook,pen,window,plant,chair,mug,smartphone,glasses,watch,ring,bracelet,cap,scarf,gloves,bag,door,wall,floor,rug,lamp,clock,book,shelf,curtain,sofa'.split(','),
  product:'sneaker,white sole,laces,mesh upper,canvas,stitching,heel tab,tongue,eyelets,insole,rubber outsole,studio shot,white background,shadow,reflection,close up,side view,top view,box,tissue paper,tag,label,logo area,seam,toe cap,ankle,pair,single shoe,floor,table,wood,metal,glass,paper,plastic,fabric,leather,wool,cotton,silk,denim,zipper,button,buckle,strap,hook,loop,pocket,hem,cuff,collar'.split(','),
  nature_animals:'lake,pine tree,mist,fog,sunrise,golden light,reflection,shoreline,wooden dock,rowing boat,reeds,ripples,moss,rocks,pebbles,fern,birch,meadow,grass,hills,clouds,horizon,haze,sunbeams,branches,leaves,forest,woodland,path,bridge,cabin,smoke,bench,bird,duck,swan,lily pads,stones,mud,sand,wave,island,peninsula,cliff,valley,river,stream,waterfall,rapids,boulders'.split(',')};
 const types=['people_portrait','product','nature_animals'];
 M.byImg=M.byImg||{};if(M.byImg[img]===undefined)M.byImg[img]=M.n++;const idx=M.byImg[img];const ty=types[idx%3];const vv=V[ty];
 if(isM){ if(M.failFirstOf===idx&&!M.failed){M.failed=1;return resp({}) }
   const ev=vv.slice(0,M.vis);const noise=['nike shoes','photo','بحيرة','caucasian','successful','lifestyle','sensual','unrelated thing'];
   const kws=ev.slice();noise.forEach((n,i)=>kws.splice(3+i*4,0,n));
   return resp({image_type:ty,visible_elements:ev,concepts:[],title:ty==='product'?'White canvas sneaker on studio background':ty==='people_portrait'?'Smiling woman in white shirt, studio portrait':'Misty lake with pine trees at sunrise',description:'A clear studio style image with simple composition, suitable for stock use and commercial projects.',keywords:kws,category:ty==='product'?'Objects':ty==='people_portrait'?'People':'Nature'})}
 return resp({visible_elements:vv.slice(M.vis,M.vis+20),keywords:vv.slice(M.vis,M.vis+20)});}
 if(window.__mock.r15){const M=window.__mock.r15;const V='lake,pine tree,mist,fog,sunrise,golden light,reflection,shoreline,wooden dock,rowing boat,reeds,ripples,moss,rocks,pebbles,fern,birch,meadow,grass,hills,clouds,horizon,haze,sunbeams,branches,leaves,forest,woodland,path,bridge,cabin,smoke,bench,bird,duck,swan,lily pads,stones,mud,sand,wave,island,peninsula,cliff,valley,river,stream,waterfall,rapids,boulders,pier,lantern,tent,campfire,canoe,paddle,kayak,fishing rod,net,rope,flag,hat,backpack,map,compass,binoculars,camera,tripod,cooler,blanket,chair,table,mug,kettle,stove,pan,bowl,spoon,jar,basket,towel,sandals,jacket,scarf,gloves'.split(',');
 const isM=!!(body.generationConfig.responseSchema.properties&&body.generationConfig.responseSchema.properties.image_type);
 M.total++;
 if(M.fail429.includes(M.total)){M.n429++;return new Response(JSON.stringify({error:{code:429,status:'RESOURCE_EXHAUSTED',message:'rate limit',details:[{retryDelay:'1s'}]}}),{status:429})}
 M.reqs.push(isM?'main':'more');
 const resp=o=>new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(o)}]}}]}),{status:200});
 const noise=['nike shoes','photo','stock image','caucasian man','successful businessman','beautiful','mountain','sunset','car','lake pine tree','pine tree lake','trees','pine trees','lakes','muslim family','20 years old'];
 if(isM){M.byImg=M.byImg||{};const idx=(M.byImg[img]!==undefined)?M.byImg[img]:(M.byImg[img]=M.mainN++);const sup=M.supported[idx%M.supported.length];const ev=V.slice(0,sup);
   M.mainSeen[idx]=sup;
   const kws=[];for(let i=0;i<sup;i++){kws.push(ev[i]);if(i%5===0&&noise[kws.length%noise.length])kws.push(noise[(i/5)%noise.length|0])}
   // ask: 70 candidates; pad with unsupported noise so the model "returns 70"
   let n=0;while(kws.length<70){kws.push('unrelated '+V[60+(n++%30)])}
   return resp({image_type:'nature_animals',visible_elements:ev.concat(['golden hour']),concepts:['tranquility'],title:'Misty lake with pine trees at sunrise',description:'A calm lake at sunrise with mist rising over still water and pine trees along the quiet shoreline, offering open copy space.',keywords:kws,category:'Nature'})}
 else{ // targeted retry: 15+ more supported words beyond what is supported already
   const idx=M.byImg[img];const base=M.supported[idx%M.supported.length];const extra=V.slice(base,base+M.moreGives);return resp({visible_elements:extra,keywords:extra})}
}
 if(window.__mock.q50){if(isMain){out.visible_elements=Q70;out.keywords=Q70}else{return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({keywords:[]})}]}}]}),{status:200})}}
 if(window.__mock.hall){const H=['woman','laptop','desk','smiling','coffee cup','window','caucasian woman','african american man','muslim family','successful businessman','happy woman','20 years old','young woman','tree','trees','mountain','sunset','boat','fisherman','nike shoes','beautiful','creative concept','photo','stock image','morning coffee','office','office desk','desk office','confident','rich','wealthy lifestyle','wooden desk','notebook','natural light','copy space','plant','houseplant','houseplants','white','blue'];
  if(isMain){out.image_type='people_portrait';out.visible_elements=['woman','laptop','desk','coffee cup','window','notebook','plant','wooden desk','natural light','smiling'];out.title='Successful young Asian woman working on laptop at office desk, with coffee';out.description='A successful young Asian woman in her 20s smiles while working on a laptop at a wooden desk with a coffee cup and notebook.';out.keywords=H;out.concepts=['remote work']}else{return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({keywords:['mountain peak','fisherman','sunset sky','busy executive','laptop computer','coffee','desk lamp']})}]}}]}),{status:200})}}
 return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]}}]}),{status:200});
};`;
module.exports=MOCK;
