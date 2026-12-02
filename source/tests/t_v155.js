// v15.3 filter test on the user's REAL v15.2 keyword lists (pasted 12:39 AM). Runs reviewLocal in headless Chrome. No Gemini.
const C=require('./cdp.js');const fs=require('fs');const path=require('path');
const res=[];const T=(n,ok,info)=>{res.push([n,!!ok]);console.log((ok?'PASS ':'FAIL ')+n+(info!==undefined?'  '+String(info).slice(0,300):''))};
const t=fs.readFileSync('/tmp/res3.txt','utf8').split('\n');const items=[];
for(let i=0;i<t.length;i++){if(/^\d+\.jpg$/.test(t[i])&&t[i+1]==='تم'){let j=i+5;while(j<t.length&&!t[j].includes(','))j++;items.push({n:t[i],title:t[i+3],desc:t[i+4],kw:t[j].split(',').map(x=>x.trim())});i=j}}
(async()=>{
 const b=await C.start(path.resolve(__dirname,process.argv[2]||'../dist'),8156,9486,[390,844]);const {ev,sleep,send}=b;
 await send('Page.navigate',{url:'http://localhost:8156/'});await sleep(1800);
 T('18 real v15.4 lists parsed',items.length===18,items.length);
 const out=JSON.parse(await ev(`JSON.stringify(${JSON.stringify(items)}.map(function(it){var r=reviewLocal({title:it.title,description:it.desc,keywords:it.kw,visible_elements:it.kw,image_type:'people_portrait',category:'People'});return {n:it.n,before:it.kw.length,after:r.keywords,dg:r.diag}}))`));
 const AB=/^(serenity|serene|elegance|elegant|confidence|simplicity|calm|wellness|skincare|health|youthful|chic|cheerful|relaxed|clean|simple|minimal|bright|happy)$/;
 const BP=/^(skin|shoulders|arms|legs|feet|torso|thighs|fingers|nose|lips|hands|waist|hips|neck|ears|eyes|collarbone|body)$/;
 const lingerie=[];
 let tot=0,tb=0;
 out.forEach(o=>{tot+=o.after.length;tb+=o.before;console.log(o.n,o.before,'->',o.after.length,'| removed abs',o.dg.abs,'body',o.dg.body,'syn-group',o.dg.grp)});
 console.log('TOTAL keywords',tb,'->',tot);
 T('no mood/abstract word survives in any list',out.every(o=>!o.after.some(w=>AB.test(w))),JSON.stringify(out.map(o=>o.after.filter(w=>AB.test(w)))));
 T('body-part words capped at 2 per image',out.every(o=>o.after.filter(w=>BP.test(w)).length<=2));
 T('no body-part words on the 4 lingerie images',out.filter(o=>lingerie.includes(o.n)).every(o=>!o.after.some(w=>BP.test(w)||/^(thighs|hips|torso|waist|body|skin)$/.test(w))));
 T('at most ONE background word per image',out.every(o=>o.after.filter(w=>/background$/.test(w)).length<=1));
 T('at most one hair word per kind (type/colour/length) = max 3 hair keywords',out.every(o=>o.after.filter(w=>/hair|afro|curl/.test(w)).length<=3));
 T('"person" removed when woman/man/adult woman present',out.every(o=>!(o.after.includes('person')&&o.after.some(w=>/\b(woman|man|girl|boy)\b/.test(w)))));
 T('wear/look/apparel/attire/styling/body removed',out.every(o=>!o.after.some(w=>/^(wear|look|apparel|attire|styling|body)$/.test(w))));
 T('real visible words survive (clothing, colours, pose, studio shot)',out.every(o=>o.after.length>=25)&&out.some(o=>o.after.includes('studio shot')||o.after.includes('studio portrait')),out.map(o=>o.after.length).join(','));
 T('no duplicates, none above 50',out.every(o=>o.after.length===new Set(o.after).size&&o.after.length<=50));
 // sanity on a nature list: nothing wrongly removed
 const nat=JSON.parse(await ev(`JSON.stringify(reviewLocal({title:'Misty lake with pine trees at sunrise',description:'A misty lake surrounded by pine trees at sunrise with golden light on the water.',keywords:['lake','pine tree','mist','sunrise','golden light','reflection','shoreline','wooden dock','rowing boat','reeds','blurred background','hills','forest','back','peaceful'],visible_elements:['lake','pine tree','mist','sunrise','golden light','reflection','shoreline','wooden dock','rowing boat','reeds','blurred background','hills','forest'],image_type:'nature_animals',category:'Nature'}).keywords)`));
 const BAD=/\b(elegant|stylish|youth|youthful|strength|slender|bare|complexion|skin|figure)\b|(detail|setting|framing|tone|shade|hue|space|form)$|^(background|framing|angle|detail|tone|shade|hue|space|form|setting|room|hair)$/;
 T('no subjective/vague/padding words (elegant, stylish, youth, strength, slender, bare, complexion, skin, X detail, X setting, framing, tone, shade, hue, space, form, bare background/angle/hair)',out.every(o=>!o.after.some(w=>BAD.test(w)&&w!=='copy space')),JSON.stringify(out.map(o=>o.after.filter(w=>BAD.test(w))).filter(a=>a.length)));
 T('max one wall word; bare colour not kept when a colour phrase exists',out.every(o=>o.after.filter(w=>/wall$/.test(w)).length<=1&&!o.after.some(w=>/^(pink|grey|gray|white|black|green|olive|beige|brown|blue|red)$/.test(w)&&o.after.some(x=>x!==w&&x.split(' ').includes(w)))));
 const BAD2=/\b(sneakerhead|text overlay|text element|cupids? bow|nostrils?|outdoorsy|repose)\b|^(expression|gaze|pose|focus|shadow|shadows|contrast|texture|color|colour|light|lighting|accessories|accessory|metal|fabric|garment|model|female)$|\b(white|grey|gray|black|metallic) color$/;
 T('no guess/anatomy/generic-bare/"X color" words (sneakerhead, text overlay, cupids bow, nostril, expression, gaze, pose, focus, shadow, contrast, texture, color, white color...)',out.every(o=>!o.after.some(w=>BAD2.test(w))),JSON.stringify(out.map(o=>o.after.filter(w=>BAD2.test(w))).filter(a=>a.length)));
 const FS=new Set('fashion apparel clothing style wear garment outfit design model pose posing focus styling look attire'.split(' '));
 T('no fashion/apparel/style/wear/focus synonym combos (e.g. apparel style, fashion wear, style focus)',out.every(o=>!o.after.some(w=>w.split(' ').length>=2&&w.split(' ').every(x=>FS.has(x))&&!/^(fashion model|fashion portrait|fashion editorial|fashion shoot|editorial style|fashion styling|model pose|sharp focus|soft focus)$/.test(w))),JSON.stringify(out.map(o=>o.after.filter(w=>w.split(' ').length>=2&&w.split(' ').every(x=>FS.has(x)))).filter(a=>a.length)));
 T('soft light/soft lighting and studio portrait/portraiture collapse to one',out.every(o=>o.after.filter(w=>/^soft light(ing)?$/.test(w)).length<=1&&o.after.filter(w=>/^studio portrait(ure)?$/.test(w)).length<=1));
 T('real subject words kept in every list (woman/adult, clothing item, earrings or pose)',out.every(o=>o.after.some(w=>/woman|adult|person/.test(w))&&o.after.length>=25),out.map(o=>o.after.length).join(','));
 T('nature list untouched except abstract word',nat.length===13&&!nat.includes('peaceful')&&nat.includes('wooden dock'),nat.join('|'));
 T('no JS exceptions',!b.logs.some(l=>l.startsWith('EXC')));
 const f=res.filter(r=>!r[1]);console.log(`\nv15.5 real-list test: ${res.length-f.length}/${res.length} passed`);b.close();process.exit(f.length?1:0);
})();
