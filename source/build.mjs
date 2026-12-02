// Stock Metadata v15 build. Usage: node build.mjs            -> dist/ (release build, reads settings/site.settings.json)
//   TEST_PACE=1 TEST_ADS=1 OUT=dist_test node build.mjs      -> test build (fast pacing, fake ad ids). NEVER ship a test build.
import fs from 'fs';import path from 'path';import crypto from 'crypto';import {execSync} from 'child_process';
const OUT=process.env.OUT||'dist';
execSync('python3 src/build_locales_extra.py && python3 src/pages/dump.py && python3 src/final_patch.py',{stdio:'pipe'});
const langs=['en','ar','fr','es','de','it','pt','ru','tr','zh','ja','ko'];
const rtl={ar:1};
const loc={};for(const l of langs)loc[l]=JSON.parse(fs.readFileSync(`src/locales/${l}.json`,'utf8'));
const extra=JSON.parse(fs.readFileSync('src/locales_extra.json','utf8'));
for(const k in extra)for(const l of langs)loc[l][k]=extra[k][l];
const DROP=/^(gate_|lic_|pro_)/;for(const l of langs)for(const k of Object.keys(loc[l]))if(DROP.test(k))delete loc[l][k];
const PG=JSON.parse(fs.readFileSync('src/pages/pages.json','utf8'));
const css=fs.readFileSync('src/style.css','utf8');
const sha=s=>"'sha256-"+crypto.createHash('sha256').update(s,'utf8').digest('base64')+"'";
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// ---------- settings ----------
const S=JSON.parse(fs.readFileSync('settings/site.settings.json','utf8'));
const E=process.env;
const cfg={pub:E.SM_PUBLISHER_ID??S.publisherId??'',auto:(E.SM_AUTO_ADS??String(S.autoAds))==='true',
 slots:{home:E.SM_SLOT_HOME??S.slots?.home??'',results:E.SM_SLOT_RESULTS??S.slots?.results??'',help:E.SM_SLOT_HELP??S.slots?.help??''},
 verify:E.SM_VERIFY_META??S.verificationMeta??'',email:E.SM_CONTACT_EMAIL??S.contactEmail??'',repo:E.SM_REPO_URL??S.repoUrl??'',site:(E.SM_SITE_URL??S.siteUrl??'').replace(/\/+$/,''),
 counter:(E.SM_COUNTER_URL??S.counterUrl??'').replace(/\/+$/,''),limit:parseInt(E.SM_DAILY_LIMIT??S.dailyLimit??2000,10)||2000};
const TEST_ADS=!!E.TEST_ADS;
if(TEST_ADS){cfg.pub='ca-pub-0000000000000000';cfg.slots={home:'1111111111',results:'2222222222',help:'3333333333'}}   // TEST ONLY, never shipped
const errs=[];
if(cfg.pub&&!/^ca-pub-[0-9]{16}$/.test(cfg.pub))errs.push('publisherId must look like ca-pub-0000000000000000 (16 digits)');
for(const k in cfg.slots)if(cfg.slots[k]&&!/^[0-9]{6,20}$/.test(cfg.slots[k]))errs.push('slot '+k+' must be digits only');
if(cfg.verify&&!/^[A-Za-z0-9_\-]{10,120}$/.test(cfg.verify))errs.push('verificationMeta must be the content value only (letters, digits, - _)');
if(cfg.email&&!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(cfg.email))errs.push('contactEmail is not a valid email');
if(/\d{9,}/.test(cfg.email.replace(/\D+/g,'')===cfg.email?cfg.email:''))errs.push('contactEmail looks like a phone number');
if(cfg.repo&&!/^https:\/\/github\.com\/[\w.\-]+\/[\w.\-]+$/.test(cfg.repo))errs.push('repoUrl must be https://github.com/owner/repo');
if(cfg.site&&!/^https:\/\/[\w.\-]+(\/[\w.\-\/]*)?$/.test(cfg.site))errs.push('siteUrl must be an https URL');
if(cfg.counter&&!/^https:\/\/[\w.\-]+(:\d+)?(\/[\w.\-\/]*)?$/.test(cfg.counter)&&!(TEST_ADS||E.TEST_PACE)&&!/^http:\/\/localhost/.test(cfg.counter))errs.push('counterUrl must be an https URL');
if(errs.length){console.error('SETTINGS ERRORS:\n - '+errs.join('\n - '));process.exit(1)}
const adsOn=!!cfg.pub;
const GAD={script:'https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.google.com https://*.doubleclick.net https://*.adtrafficquality.google https://www.googletagservices.com https://partner.googleadservices.com',
 frame:'https://*.googlesyndication.com https://*.google.com https://*.doubleclick.net https://*.adtrafficquality.google',img:'https:',connect:'https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google'};
function csp({scripts,self,connect=[],ads,styleCss=css}){
  const a=[`default-src 'none'`,`script-src ${scripts.map(sha).join(' ')}${ads?' '+GAD.script:''}`,(ads?"style-src 'unsafe-inline'":`style-src ${sha(styleCss)}`),
   `img-src data: blob: 'self'${ads?' '+GAD.img:''}`,`connect-src ${connect.join(' ')}${ads?' '+GAD.connect:''}`.trim(),`manifest-src 'self'`,`worker-src 'self' blob:`,`base-uri 'none'`,`form-action 'none'`];
  if(ads)a.push(`frame-src ${GAD.frame}`);
  return a.join('; ');
}
function metas(){let m='';if(adsOn)m+=`<meta name="google-adsense-account" content="${esc(cfg.pub)}">\n`;if(cfg.verify)m+=`<meta name="google-site-verification" content="${esc(cfg.verify)}">\n`;return m}
const adsSrc=fs.readFileSync('src/ads.js','utf8').replace('/*ADSCFG*/{pub:"",auto:false,slots:{}}',()=>JSON.stringify({pub:cfg.pub,auto:cfg.auto&&adsOn,slots:cfg.slots}));
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
// ---------- app ----------
let js=fs.readFileSync('src/app.js','utf8').replace('/*LOCALES*/{}',()=>JSON.stringify(loc))
 .replace('"/*COUNTER*/"',()=>JSON.stringify(cfg.counter)).replace('/*DAILYLIMIT*/2000',String(cfg.limit))
 .replace('var PACE_MS=2500,PACE_MIN=900,PACE_MAX=20000,KEY_INFLIGHT=3,BACKOFF_MS=5000',E.TEST_PACE?'var PACE_MS=100,PACE_MIN=100,PACE_MAX=20000,KEY_INFLIGHT=3,BACKOFF_MS=300':'var PACE_MS=2500,PACE_MIN=900,PACE_MAX=20000,KEY_INFLIGHT=3,BACKOFF_MS=5000');
const connectApp=['https://generativelanguage.googleapis.com'];if(cfg.counter){try{connectApp.push(new URL(cfg.counter).origin)}catch(e){}}
let t=fs.readFileSync('src/template.html','utf8').replace('__CSP__',csp({scripts:[adsSrc,js],connect:connectApp,ads:adsOn})).replace('__METAS__',()=>metas().trim())
 .replace('/*CSS*/',()=>css).replace('/*ADSJS*/',()=>adsSrc).replace('/*JS*/',()=>js);
fs.writeFileSync(path.join(OUT,'index.html'),t);console.log('built index.html',t.length,'bytes');
// ---------- static pages ----------
const FILES={about:'about.html',contact:'contact.html',privacy:'privacy.html',terms:'terms.html',howto:'how-to-use.html',help:'help.html'};
const today=new Date().toISOString().slice(0,10);
const L=PG.labels;
const pageCss=css+`
body.pg h1,body.pg main{overflow-wrap:anywhere}body.pg main{padding:0}body.pg header h1{font-size:18px;margin:0;flex:1}body.pg{max-width:760px;margin:0 auto;padding:12px 16px 40px}.pg header{position:static;margin:0 -16px 12px}.pg h2{font-size:18px;margin:22px 0 6px}.pg p,.pg li{line-height:1.65}.pg section[hidden]{display:none}.pg .tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0 14px}.pg .tools select{min-height:44px}.pg a{color:var(--pri)}#foot{margin-top:30px}.pg .contactbox{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:12px 0}`;
const pageJs=`(function(){var L=${JSON.stringify(langs)},R={ar:1},d="en";try{var q=new URLSearchParams(location.search).get("lang");var p=JSON.parse(localStorage.getItem("sm_prefs")||"{}");d=(q&&L.indexOf(q)>=0)?q:(p.lang&&L.indexOf(p.lang)>=0?p.lang:"en");if(q&&L.indexOf(q)>=0)localStorage.setItem("sm_prefs",JSON.stringify({lang:q,theme:p.theme||"auto"}))}catch(e){}
function set(l){document.documentElement.lang=l;document.documentElement.dir=R[l]?"rtl":"ltr";Array.prototype.forEach.call(document.querySelectorAll("section[data-l]"),function(s){s.hidden=s.getAttribute("data-l")!==l});Array.prototype.forEach.call(document.querySelectorAll("[data-t]"),function(e){var m=JSON.parse(e.getAttribute("data-t"));e.textContent=m[l]||m.en});Array.prototype.forEach.call(document.querySelectorAll("a[data-pg]"),function(a){a.href=a.getAttribute("data-pg")+"?lang="+l});var s=document.getElementById("pl");if(s)s.value=l;var T=window.SM_L||{};document.title=(T.title&&T.title[l])||document.title;window.__lang=l;if(window.SMAds)window.SMAds.fill()}
window.SM_TXT=function(k){var m=(window.SM_C||{})[k];return m?(m[window.__lang]||m.en):k};
var s=document.getElementById("pl");if(s)s.onchange=function(){set(s.value);try{var p=JSON.parse(localStorage.getItem("sm_prefs")||"{}");p.lang=s.value;localStorage.setItem("sm_prefs",JSON.stringify(p))}catch(e){}};set(d)})();`;
const LANGNAMES={en:'English',ar:'العربية',fr:'Français',es:'Español',de:'Deutsch',it:'Italiano',pt:'Português',ru:'Русский',tr:'Türkçe',zh:'中文',ja:'日本語',ko:'한국어'};
const tmap=(key)=>{const o={};langs.forEach((l,i)=>o[l]=loc[l][key]);return o};
const consentData=`window.SM_C=${JSON.stringify({consent_text:tmap('consent_text'),consent_accept:tmap('consent_accept'),consent_decline:tmap('consent_decline'),consent_manage:tmap('consent_manage'),ad_label:tmap('ad_label')})};`;
function pageHtml(key){
  const P=PG[key];const secs=[];
  langs.forEach((l,i)=>{const txt=P.text[i];let body='',li=[],ol=[];const flush=()=>{if(li.length){body+='<ul>'+li.join('')+'</ul>';li=[]}if(ol.length){body+='<ol>'+ol.join('')+'</ol>';ol=[]}};
   P.types.forEach((ty,j)=>{const v=txt[j+1];
    if(ty==='li'){li.push('<li>'+esc(v)+'</li>');return}if(ty==='ol'){ol.push('<li>'+esc(v)+'</li>');return}flush();
    if(ty==='p')body+='<p>'+esc(v)+'</p>';else if(ty==='h')body+='<h2>'+esc(v)+'</h2>';
    else if(ty==='@updated')body+='<p class="muted">'+esc(L.updated[i].replace('{d}',today))+'</p>';
    else if(ty==='@ad')body+=`<div class="adslot" data-slot="help" hidden></div>`;
    else if(ty==='@contact'){const rows=[];if(cfg.email)rows.push(`<p><strong>${esc(PG.contact_labels.email[i])}:</strong> <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>`);
      if(cfg.repo)rows.push(`<p><a href="${esc(cfg.repo)}/issues" rel="noopener noreferrer" target="_blank">${esc(PG.contact_labels.issues[i])}</a></p>`);
      if(rows.length)body+='<div class="contactbox">'+rows.join('')+'</div>'}});
   flush();secs.push(`<section data-l="${l}" lang="${l}" dir="${rtl[l]?'rtl':'ltr'}" hidden><h1>${esc(txt[0])}</h1>${body}</section>`)});
  const titles={};langs.forEach((l,i)=>titles[l]=P.text[i][0]+' - Stock Metadata');
  const inl1=`window.SM_L={title:${JSON.stringify(titles)}};${consentData}`;
  const scripts=[inl1,adsSrc,pageJs];
  const opts=langs.map(l=>`<option value="${l}">${LANGNAMES[l]}</option>`).join('');
  const foot=['about','howto','help','privacy','terms','contact'].map(k=>`<a data-pg="${FILES[k]}" href="${FILES[k]}" data-t='${esc(JSON.stringify(tmap('page_'+k))).replace(/'/g,'&#39;')}'>${esc(loc.en['page_'+k])}</a>`).join(' ');
  const back=JSON.stringify(Object.fromEntries(langs.map((l,i)=>[l,L.back[i]]))).replace(/"/g,'&quot;');
  const lab=JSON.stringify(Object.fromEntries(langs.map((l,i)=>[l,L.lang[i]]))).replace(/"/g,'&quot;');
  return `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${esc(csp({scripts,connect:[],ads:adsOn,styleCss:pageCss}))}">
<meta name="color-scheme" content="light dark"><meta name="referrer" content="no-referrer">
${metas()}<link rel="icon" href="icons/icon-192.png"><title>${esc(titles.en)}</title><style>${pageCss}</style></head>
<body class="pg"><header><h1>Stock Metadata</h1></header>
<div class="tools"><a href="index.html" data-pg="index.html" data-t="${back}">${esc(L.back[0])}</a><label><span data-t="${lab}">${esc(L.lang[0])}</span> <select id="pl">${opts}</select></label></div>
<main>${secs.join('\n')}</main>
<footer id="foot">${foot} <a href="#" id="fAds" hidden data-t='${esc(JSON.stringify(tmap('consent_manage'))).replace(/'/g,'&#39;')}'>${esc(loc.en.consent_manage)}</a></footer>
<script>${inl1}</script>
<script>${adsSrc}</script>
<script>${pageJs}</script>
</body></html>`;
}
// the page order of inline scripts must match the hashes: [inl1, adsSrc, pageJs]; consent text is read through SM_TXT
for(const k in FILES){fs.writeFileSync(path.join(OUT,FILES[k]),pageHtml(k))}
console.log('built',Object.values(FILES).join(' '));
// ---------- other files ----------
fs.cpSync('icons',path.join(OUT,'icons'),{recursive:true});
fs.copyFileSync('manifest.webmanifest',path.join(OUT,'manifest.webmanifest'));
const allPages=['./','./index.html',...Object.values(FILES).map(f=>'./'+f)];
const buildId=crypto.createHash('sha256').update(t).digest('hex').slice(0,8);
let sw=fs.readFileSync('sw.js','utf8').replace(/const C='[^']*'/,`const C='stockmeta-v15-${buildId}'`).replace(/\[[^\]]*\.\/icons\/icon-512\.png'\]/,JSON.stringify([...allPages,'./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png']).replace(/"/g,"'"));
fs.writeFileSync(path.join(OUT,'sw.js'),sw);
fs.writeFileSync(path.join(OUT,'robots.txt'),'User-agent: *\nAllow: /\n'+(cfg.site?`Sitemap: ${cfg.site}/sitemap.xml\n`:''));
if(cfg.site)fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['',...Object.values(FILES)].map(f=>`<url><loc>${cfg.site}/${f}</loc></url>`).join('\n')}\n</urlset>\n`);
if(adsOn&&!TEST_ADS)fs.writeFileSync(path.join(OUT,'ads.txt'),`google.com, ${cfg.pub.replace('ca-','')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(OUT,'.nojekyll'),'');
// ---------- release check ----------
const gaps=[];
if(!cfg.pub)gaps.push('No Publisher ID set: ads off, no ads.txt, no google-adsense-account meta. (Expected until the owner provides it.)');
if(cfg.pub&&!cfg.slots.home&&!cfg.slots.results&&!cfg.slots.help&&!cfg.auto)gaps.push('Publisher ID set but no manual slot ids and Auto Ads off: no ad will show.');
if(!cfg.email&&!cfg.repo)gaps.push('BLOCKS REVIEW: the Contact page has no contact method (set contactEmail or repoUrl).');
if(!cfg.site)gaps.push('siteUrl empty: no sitemap.xml.');
if(!cfg.counter)gaps.push('counterUrl empty: the daily counter runs per device only (no central counter).');
if(cfg.pub&&!cfg.verify)gaps.push('No verificationMeta set (only needed if AdSense asks for the meta-tag method).');
if(TEST_ADS||E.TEST_PACE)gaps.unshift('THIS IS A TEST BUILD. Do not publish it.');
fs.writeFileSync(path.join(OUT,'BUILD-INFO.json'),JSON.stringify({version:'15.4',test:!!(TEST_ADS||E.TEST_PACE),adsEnabled:adsOn,autoAds:cfg.auto&&adsOn,counter:!!cfg.counter,dailyLimit:cfg.limit,gaps},null,1));
console.log('release check:\n - '+gaps.join('\n - '));
