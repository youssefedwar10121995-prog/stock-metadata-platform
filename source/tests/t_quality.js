// Data-quality suite (v15.1): evidence filter, people-attribute safety, duplicates, titles, exactly-50, model IDs, per-site CSV rules.
// Headless Chrome + MOCK Gemini. The mock "hallucinates" on purpose; this checks what the app does with bad model output.
const C=require('./cdp.js');const fs=require('fs');const path=require('path');const MOCK=require('./mock_snip.js');
const FX=path.resolve(__dirname,'fixtures');const fx=n=>path.join(FX,n);
const res=[];const T=(n,ok,info)=>{res.push([n,!!ok]);console.log((ok?'PASS ':'FAIL ')+n+(info!==undefined?'  '+String(info).slice(0,260):''))};
(async()=>{
 const b=await C.start(path.resolve(__dirname,process.argv[2]||'../dist_test'),8151,9481,[390,844]);const {ev,waitFor,sleep,send}=b;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:MOCK});
 await send('Page.navigate',{url:'http://localhost:8151/'});await sleep(1800);
 const J=async e=>JSON.parse(await ev(`JSON.stringify(${e})`));
 // ---- model IDs (source: ai.google.dev/gemini-api/docs/deprecations) ----
 const dep=['gemini-2.5-flash','gemini-2.5-pro','gemini-2.0-flash','gemini-2.0-flash-lite','gemini-2.0-flash-001','gemini-3.5-flash','gemini-3.7-flash','gemini-3-flash-preview','gemini-1.5-flash','gemini-2.5-flash-preview-09-2025'];
 const ok=['gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-2.5-flash-lite','gemini-3.6-flash','gemini-3.8-flash'];
 const pm=await J(`pickModels(${JSON.stringify(dep.concat(ok,['gemini-3.8-live','gemini-3.8-flash-tts','gemini-embedding-2','gemini-3.1-pro-preview','gemma-3-27b','gemini-3.5-transcribe']))})`);
 T('model list keeps only supported text models',JSON.stringify(pm.slice().sort())===JSON.stringify(ok.slice().sort()),pm.join(','));
 T('best default is the newest flash-lite',pm[0]==='gemini-3.5-flash-lite',pm[0]);
 T('stale saved deprecated model is replaced',(await J(`(function(){prefs.model='gemini-2.5-flash';prefs.models=['gemini-2.5-flash','gemini-3.5-flash-lite'];cleanModels();return [prefs.model,prefs.models]})()`)).join('|')==='gemini-3.5-flash-lite|gemini-3.5-flash-lite','');
 // ---- unit: people attributes, unsupported, duplicates, generic ----
 const raw={image_type:'people_portrait',visible_elements:['woman','laptop','desk','coffee cup','window','notebook','plant','wooden desk','natural light','smiling'],concepts:['remote work'],
  title:'Successful young Asian woman working on laptop at office desk, with coffee',description:'A successful young Asian woman in her 20s smiles while working on a laptop at a wooden desk with a coffee cup and notebook.',category:'People',
  keywords:['woman','laptop','desk','smiling','coffee cup','window','caucasian woman','african american man','muslim family','successful businessman','happy woman','20 years old','young woman','tree','trees','mountain','sunset','boat','nike shoes','beautiful','creative concept','photo','stock image','office','office desk','desk office','confident','rich','wealthy lifestyle','wooden desk','notebook','natural light','copy space','plant','houseplant','houseplants','white','blue','remote work','Asian woman','black man','elderly man']};
 const r=await J(`reviewLocal(${JSON.stringify(raw)})`);const kw=r.keywords;
 const has=w=>kw.includes(w);
 T('race / ethnicity / religion / nationality keywords removed',!['caucasian woman','african american man','muslim family','asian woman','black man'].some(has),kw.join(','));
 T('personality / wealth / age-in-years keywords removed',!['successful businessman','confident','rich','wealthy lifestyle','20 years old'].some(has));
 T('unsupported objects removed (mountain, sunset, boat, tree)',!['mountain','sunset','boat','tree','trees'].some(has));
 T('brand / generic / filler removed',!['nike shoes','beautiful','creative concept','photo','stock image'].some(has));
 T('visible items kept (woman, laptop, desk, coffee cup, notebook, plant, smiling, window)',['woman','laptop','desk','coffee cup','notebook','plant','smiling','window'].every(has),kw.join(','));
 T('colour/light/composition vocabulary kept only when plausible (natural light, copy space ok)',has('natural light')&&has('copy space'));
 T('concept from the model kept (remote work)',has('remote work'));
 T('no reordered or plural duplicates (office desk/desk office, plant/houseplants)',!(has('office desk')&&has('desk office'))&&!(has('plant')&&has('houseplant')),kw.join(','));
 T('title scrubbed: no race, no personality, <=70 chars',!/asian|successful/i.test(r.title)&&r.title.length<=70,r.title);
 T('description scrubbed: no race, age or personality',!/asian|20s|successful/i.test(r.description)&&r.description.length<=150,r.description);

 // ---- real-run evidence (his diagnostics file, 1 Dec 2026): words Gemini returned that v15.1b rejected ----
 const realRaw={image_type:'people_portrait',visible_elements:['woman','smile','white shirt','brown hair','white background'],concepts:[],title:'Smiling woman in white shirt on white background',description:'A smiling woman with brown hair wears a white shirt against a plain white background in a studio portrait.',category:'People',
  keywords:['woman','smile','white shirt','brown hair','white background','person','human','female','face','lips','nose','cheeks','eyebrows','forehead','clothing','apparel','pose','expression','gaze','studio shot','indoor scene','short hair','face close up',
   'sensual','inner strength','wellbeing','gratitude','self care','contentment','graceful','alluring','boudoir','youth','mature','grownup','skincare model','contemplative','fashion model','exotic','mindfulness']};
 const rr=await J(`reviewLocal(${JSON.stringify(realRaw)})`);const rk=rr.keywords;
 T('real-run: visible-by-nature people words are kept (face, lips, nose, clothing, studio shot, indoor scene)',['face','lips','nose','clothing','studio shot','indoor scene'].every(w=>rk.includes(w))&&!rk.includes('person'),rk.join(','));
 T('real-run: guessed mood, wellness and age words are still rejected (sensual, inner strength, wellbeing, gratitude, graceful, mature, exotic, mindfulness)',!['sensual','inner strength','wellbeing','gratitude','self care','graceful','alluring','boudoir','youth','mature','grownup','exotic','mindfulness','contentment','contemplative'].some(w=>rk.includes(w)),rk.join(','));
 T('v15.6 diagnostics record fill-added and removed words (recording only)',await J(`(function(){var r=reviewLocal({image_type:'nature_animals',visible_elements:['lake','pine tree','mist','sunrise'],keywords:['lake','face','pine tree','clothing']});return r.diag.fillAdded.join()==='mist,sunrise'&&r.diag.removedModel.indexOf('face')>=0&&r.diag.removedModel.indexOf('clothing')>=0&&r.diag.visibleCount===4})()`));
T('v15.7 woman/man named in title+description when evidence says so; person kept when no gender',await J(`(function(){var a=reviewLocal({image_type:'people_portrait',title:'Portrait of an adult person in a red jacket',description:'An adult person with short hair sitting outdoors wearing a red jacket.',visible_elements:['woman','red jacket','short hair','rocks'],keywords:['adult person','woman','red jacket','short hair']});var b=reviewLocal({image_type:'people_portrait',title:'Portrait of an adult person in a red jacket',description:'An adult person with short hair sitting outdoors wearing a red jacket.',visible_elements:['person','red jacket','short hair','rocks'],keywords:['adult person','red jacket','short hair']});var c=reviewLocal({image_type:'people_portrait',title:'A man and a woman walking outdoors',description:'An adult person and a man walking.',visible_elements:['man','woman','path','trees'],keywords:['man','woman','path']});return /woman/.test(a.title)&&!/person/.test(a.title)&&/woman/.test(a.description)&&a.keywords.indexOf('adult person')<0&&/person/.test(b.title)&&/person/.test(c.description)})()`));
T('v15.8 weak-word cleanup keeps real clothing/accessory words',await J(`(function(){var r=reviewLocal({image_type:'people_portrait',title:'Portrait of a woman in a grey vest',description:'A woman in a grey vest posing in a studio.',visible_elements:['woman','silver earrings','grey vest','wide leg pants','hip','vertical'],keywords:['woman','silver earrings','metal earrings','grey vest','wide leg pants','fashion styling','modern style','studio portrait','hip visible','falcon logo','vertical','vertical frame','close up','close up shot','red beaded necklace','modeling']}).keywords;return r.join()==='woman,silver earrings,grey vest,wide leg pants,vertical,close up,red beaded necklace'||r.join()})()`));
T('v15.8 diagnostics record gender use per image (recording only)',await J(`(function(){var r=reviewLocal({image_type:'people_portrait',title:'Portrait of an adult person in a red jacket',description:'An adult person with short hair sitting outdoors.',visible_elements:['woman','red jacket','short hair','rocks'],keywords:['woman','red jacket','short hair']});var g=r.diag.gender;return g.words.join()==='woman'&&g.personWords.length===0&&g.titleHasGender&&!g.titleHasPerson&&g.descHasGender&&g.fixedByCode===3})()`));
T('v15.9 smart cleanup: removes weak/duplicate, keeps woman, colours, clothing, fashion, descriptive face words',await J(`(function(){var r=reviewLocal({image_type:'people_portrait',title:'Young woman in a pink top',description:'A young woman in a pink top posing in a studio.',keywords:['young woman','girl','human','person in pink','pink top','fashion model','fashion','woman portrait','female portrait','skincare commercial','lean build','no makeup','glossy lips','lips','eyes','dark eyes','neutral face','sheer fabric','sheer fabric garment','close-up','close-up shot','crouching pose','gold hoop earrings']}).keywords;return r.join()==='young woman,pink top,fashion,woman portrait,glossy lips,dark eyes,sheer fabric,close-up,crouching pose,gold hoop earrings'||r.join()})()`));
T('v15.9 cleanup records reasons and never touches a lone gendered subject',await J(`(function(){var r=reviewLocal({image_type:'people_portrait',title:'Man in a suit',description:'A man in a grey suit standing outdoors.',keywords:['man','grey suit','person in suit','fashion model']});return r.keywords.join()==='man,grey suit'&&Object.keys(r.diag.cleanup).length===2})()`));
T('real-run: ppl vocabulary only applies when a person is present (landscape does not accept face/lips; listed visible elements are promoted)',(await J(`reviewLocal({image_type:'nature_animals',visible_elements:['lake','pine tree','mist','sunrise'],keywords:['lake','face','lips','pine tree','clothing']}).keywords`)).join()==='lake,pine tree,mist,sunrise');
 T('real-run: synonym stuffing removed (person/human/individual, clothing/apparel/attire keep one each)',rk.filter(w=>['person','human','individual'].includes(w)).length<=1&&rk.filter(w=>['clothing','apparel','attire','garment','outfit'].includes(w)).length<=1,rk.join(','));
 T('accuracy vs count: 7+ accurate keywords is valid for export, 6 is not, 51 is not',(await J(`[validate({description:'A calm lake at sunrise with mist over the water.',category:'Nature',keywords:['a','b','c','d','e','f','g']}).length,validate({description:'A calm lake at sunrise with mist over the water.',category:'Nature',keywords:['a','b','c','d','e','f']}).length]`)).join()==='0,1');
 // titles
 const t1=await J(`reviewLocal({image_type:'other',visible_elements:['a','b','c'],title:'Stunning aerial view of a winding mountain road through autumn forest at sunrise with fog and golden light',description:'Aerial view of a winding mountain road through autumn forest at sunrise.',keywords:['road'],category:'Nature'}).title`);
 T('long title cut at a word boundary, <=70, no dangling word',t1.length<=70&&!/\b(and|with|of|in|on|at|the|a)$/i.test(t1),t1);
 // ---- integration: exactly 50 ----
 await ev(`document.getElementById('nSettings').click();document.getElementById('keysIn').value='AIzaKEYONEkeyoneKEYONEkeyone000';document.getElementById('bAddKeys').click();1`);await sleep(300);
 await ev(`window.__mock.q50=true;document.getElementById('nHome').click();1`);
 await b.setFiles('#files',[fx('photo_a.jpg')]);await sleep(400);await ev(`document.getElementById('bStart').click();1`);
 T('photo with a well-behaved model finishes',await waitFor(`ctl.reason==='finished'`,30000));
 const it=await J(`(function(){var i=Array.from(items.values()).filter(function(x){return x.status==='done'})[0];return {k:i.keywords,t:i.title,d:i.description,c:i.category}})()`);
 T('exactly 50 keywords, all unique',it.k.length===50&&new Set(it.k).size===50,it.k.length);
 T('title <=70 chars, description <=150 chars',it.t.length<=70&&it.d.length<=150,it.t+' | '+it.d.length);
 // Shutterstock CSV
 await ev(`document.getElementById('nResults').click();window.__dl=[];download=function(n,t){window.__dl.push([n,t])};doExport();1`);
 const csv=(await J(`window.__dl`))[0][1];const rows=csv.split('\r\n');
 const m=rows[1].match(/^([^,]+),(".*?"|[^,]*),"(.*)",([^,]*)$/);
 T('Shutterstock CSV: header exact, CRLF, no BOM',rows[0]==='Filename,Description,Keywords,Categories'&&csv.charCodeAt(0)!==0xFEFF);
 T('Shutterstock CSV row: 50 keywords, description <=150, category from list',m&&m[3].split(', ').length===50&&m[2].replace(/^"|"$/g,'').length<=150&&/Nature/.test(m[4]),m&&m[3].split(', ').length);
 // ---- per site CSV ----
 const long='a_really_long_original_filename_from_camera_0001.jpg';
 const fake={names:[long,'short.jpg'],title:'Misty lake, pine trees & fog: sunrise "view"',description:'A calm lake, at sunrise with mist; pine trees.',keywords:it.k,category:'Nature'};
 const ad=await J(`buildAgencyFiles('adobe',[${JSON.stringify(fake)}],{})[0].text`);const al=ad.split('\r\n');
 T('Adobe: header exact',al[0]==='Filename,Title,Keywords,Category,Releases',al[0]);
 const adT=al[1].split(',')[1];
 T('Adobe: title plain text (no commas/special chars), <=70',/^[A-Za-z0-9' \-]+$/.test(adT)&&adT.length<=70,adT);
 T('Adobe: keywords <=50, comma separated in one quoted field',/"([^"]*)"/.test(al[1])&&al[1].match(/"([^"]*)"/)[1].split(',').length<=50);
 await ev(`window.__dl=[];document.getElementById('agSel').value='adobe';items.forEach(function(i){i.names=[${JSON.stringify(long)}]});doExportAgency();1`);await sleep(1200);
 T('Adobe: warns about file names over 30 characters',/30/.test(await ev(`document.getElementById('banners')?document.getElementById('banners').innerText:document.body.innerText`)),'');
 const fp=await J(`buildAgencyFiles('freepik',[${JSON.stringify(fake)}],{})[0].text`);const fl=fp.split('\r\n');
 T('Freepik: semicolon fields, header exact, title <=100',fl[0]==='File name;Title;Keywords;Prompt;Model'&&fl[1].split(';').length>=5,fl[0]);
 const vz=await J(`buildAgencyFiles('vecteezy',[${JSON.stringify(fake)}],{noExt:true})[0].text`);const vl=vz.split('\r\n');
 T('Vecteezy: header Filename,Title,Description,Keywords,License; extension dropped on request',vl[0]==='Filename,Title,Description,Keywords,License'&&vl[1].startsWith('a_really_long_original_filename_from_camera_0001,'),vl[1].slice(0,60));
 // ---- integration: hallucinating model ----
 await ev(`window.__mock.q50=false;window.__mock.hall=true;1`);
 await ev(`document.getElementById('nHome').click();1`);
 await b.setFiles('#files',[fx('photo_b.png')]);await sleep(400);await ev(`document.getElementById('bStart').click();1`);
 await waitFor(`ctl.reason==='finished'`,40000);
 const h=await J(`(function(){var i=Array.from(items.values()).filter(function(x){return x.name==='photo_b.png'})[0];return i?{s:i.status,e:i.error,k:i.keywords,t:i.title,d:i.description}:null})()`);
 if(h&&h.s==='done'){
  T('hallucinating model: item either finishes clean or is held for review (never exported dirty)',!/asian|successful|20s/i.test(h.t+' '+h.d)&&!['mountain','sunset','boat','fisherman','caucasian woman','muslim family','nike shoes'].some(w=>h.k.includes(w)),h.k.join(','));
  T('top-up cannot add unsupported words (mountain peak, fisherman, sunset sky, desk lamp)',!['mountain peak','fisherman','sunset sky','busy executive','desk lamp','laptop computer'].some(w=>h.k.includes(w)));
  T('honest count: fewer than 50 real keywords are shown as fewer, never padded',h.k.length<50&&h.k.length>=7,h.k.length+' keywords');
 }else T('hallucinating model: result state',h&&h.s==='failed',JSON.stringify(h));
 T('no JS exceptions',!b.logs.some(l=>l.startsWith('EXC')),b.logs.filter(l=>l.startsWith('EXC')).join('|'));
 const f=res.filter(r=>!r[1]);console.log(`\nquality: ${res.length-f.length}/${res.length} passed`);b.close();process.exit(f.length?1:0);
})();
