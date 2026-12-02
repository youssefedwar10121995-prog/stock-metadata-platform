"use strict";
/* Stock Metadata v15 (free platform). Single-file browser app. No external libraries, no third-party requests except Google Gemini. */
var LOCALES=/*LOCALES*/{};
var APP_VERSION="15.0";
var COUNTER_URL="/*COUNTER*/";   // Cloudflare Worker counter URL, empty = not connected (a local per-device counter is used)
var DAILY_LIMIT=/*DAILYLIMIT*/2000;   // free photos per day per visitor (platform fair-use limit, not a Google quota)
var LANGS=[["ar","العربية","rtl"],["en","English","ltr"],["fr","Français","ltr"],["es","Español","ltr"],["de","Deutsch","ltr"],["it","Italiano","ltr"],["pt","Português","ltr"],["ru","Русский","ltr"],["tr","Türkçe","ltr"],["zh","简体中文","ltr"],["ja","日本語","ltr"],["ko","한국어","ltr"]];
var API="https://generativelanguage.googleapis.com/v1beta/";
var PACE_MS=2500,PACE_MIN=900,PACE_MAX=20000,KEY_INFLIGHT=3,BACKOFF_MS=5000,REQ_TIMEOUT=70000,STALL_MS=90000,MAX_WORKERS=16,PREP_SLOTS=3;   // tuning (tests may shrink the times)
var $=function(i){return document.getElementById(i)};

/* ================= Platforms (add new stock sites here) ================= */
var SS_CATS=["Abstract","Animals/Wildlife","Arts","Backgrounds/Textures","Beauty/Fashion","Buildings/Landmarks","Business/Finance","Celebrities","Education","Food and Drink","Healthcare/Medical","Holidays","Industrial","Interiors","Miscellaneous","Nature","Objects","Parks/Outdoor","People","Religion","Science","Signs/Symbols","Sports/Recreation","Technology","Transportation","Vintage"];
var PLATFORMS={
  shutterstock:{
    id:"shutterstock",name:"Shutterstock",
    descMax:150,kwMin:7,kwMax:50,categories:SS_CATS,needsCategory:true,
    // Official CSV template (submit.shutterstock.com help 10617486): A Filename, B Description, C Keywords, D Categories. E-G optional and omitted here.
    csvHeader:["Filename","Description","Keywords","Categories"],
    csvRow:function(it,name){return [name,it.description,it.keywords.join(", "),it.category]},
    fileName:"shutterstock-metadata"
  }
  // Pro-only agency formats (used only by the Pro edition export).
  ,adobe:{id:"adobe",name:"Adobe",delim:",",csvHeader:["Filename","Title","Keywords","Category","Releases"],titleMax:70,maxRows:5000,maxBytes:1000000,
    csvRow:function(it,name,o){return [name,agTitle(it,70,true),agKw(it,50).join(","),"",""]}},
  freepik:{id:"freepik",name:"Freepik",delim:";",csvHeader:["File name","Title","Keywords","Prompt","Model"],
    csvRow:function(it,name,o){return [name,agTitle(it,100),agKw(it,50,true).join(", "),"",""]}},
  vecteezy:{id:"vecteezy",name:"Vecteezy",delim:",",csvHeader:["Filename","Title","Description","Keywords","License"],
    csvRow:function(it,name,o){return [o&&o.noExt?name.replace(/\.[A-Za-z0-9]{1,5}$/,""):name,agTitle(it,100),cleanText(it.description),agKw(it,50).join(","),""]}}
  // Future: adobe:{...}, alamy:{...}, istock:{...}, vecteezy:{...}, pixta:{...} with their own limits, header and csvRow.
};
var PLATFORM=PLATFORMS.shutterstock;
var FILEFMT=/^(eps|psd|ai|jpg|jpeg|png|svg|tif|tiff|raw|vector|vector file|raster)$/;
function agTitle(it,max,plain){var s=cleanText(it.title||it.description||"");if(plain)s=s.replace(/[^A-Za-z0-9' \-]+/g," ").replace(/\s{2,}/g," ").trim();if(s.length>max){s=s.slice(0,max);var i=s.lastIndexOf(" ");if(i>max*0.6)s=s.slice(0,i)}return s.replace(/[\s,;:\-]+$/,"")}
function agKw(it,max,freepik){var seen={},out=[];(it.keywords||[]).forEach(function(k){var w=cleanText(String(k).replace(/[,;]+/g," ")).toLowerCase();if(!w||seen[w])return;if(freepik&&(FILEFMT.test(w)||/[^\x20-\x7e]/.test(w)))return;seen[w]=1;out.push(w)});return out.slice(0,max)}
function agCell(s,d){s=String(s==null?"":s);return (s.indexOf(d)>=0||/["\r\n]/.test(s))?'"'+s.replace(/"/g,'""')+'"':s}
function agDate(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
function byteLen(s){return typeof TextEncoder!=="undefined"?new TextEncoder().encode(s).length:unescape(encodeURIComponent(s)).length}
/* Build the CSV files for one agency. Returns [{name,text,rows}]; splits at the agency limits. One agency per file, never mixed. */
function buildAgencyFiles(ag,items2,opts){
  var P=PLATFORMS[ag],d=P.delim,head=P.csvHeader.map(function(x){return agCell(x,d)}).join(d)+"\r\n",files=[],cur=[],curBytes=byteLen(head);
  function flush(){if(cur.length){files.push({name:P.name+"_"+agDate()+"_"+(files.length+1)+".csv",text:head+cur.join(""),rows:cur.length});cur=[];curBytes=byteLen(head)}}
  items2.forEach(function(it){(it.names||[it.name]).forEach(function(nm){
    var line=P.csvRow(it,nm,opts).map(function(c){return agCell(c,d)}).join(d)+"\r\n",lb=byteLen(line);
    if(P.maxRows&&cur.length>=P.maxRows||P.maxBytes&&curBytes+lb>P.maxBytes)flush();
    cur.push(line);curBytes+=lb;
  })});
  flush();return files;
}

var TYPES=["people_portrait","nature_animals","food_drink","architecture","business","technology","health_medical","education","religious","background_pattern","abstract","illustration","render_3d","vintage","product_object","daily_life","travel","agriculture_industry","sports","holidays_events","other"];
var TYPE_HINTS="people_portrait: describe visible age group, gender only if obvious, clothing, action, expression, setting; no names; no ethnicity guesses unless visually unmistakable and relevant. "+
"nature_animals: species only if certain, habitat, season, light. food_drink: dish, ingredients visible, serving, cuisine only if clear. architecture: building type, style, materials, city only if recognisable landmark. "+
"business: roles, office, meeting, concepts such as teamwork only if shown. technology: devices without brand names, screens, networks. health_medical: setting, equipment, care activity. education: classroom, books, learning activity. "+
"religious: objects, buildings, rituals visible, neutral respectful wording. background_pattern: pattern type, colours, texture, empty copy space. abstract: shapes, colours, motion, concept. "+
"illustration: medium and style (vector, watercolor, cartoon), subject, colours. render_3d: say 3D render, objects, materials, lighting. vintage: era look, film grain, sepia, subject. "+
"product_object: object, material, colour, background (isolated or in use). daily_life: activity, place, mood. travel: landmark or scene, season, transport, tourism context. "+
"agriculture_industry: crops, machinery, factory, process. sports: sport, action, equipment, venue. holidays_events: celebration type, decorations, season.";

/* ================= helpers ================= */
function h(tag,props){
  var e=document.createElement(tag),k;
  props=props||{};
  for(k in props){
    var v=props[k];
    if(k==="class")e.className=v;
    else if(k==="text")e.textContent=v;
    else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,"");
    else if(v!==false&&v!=null)e.setAttribute(k,v);
  }
  for(var i=2;i<arguments.length;i++){
    var c=arguments[i];
    if(c==null||c===false)continue;
    if(Array.isArray(c)){c.forEach(function(x){if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(String(x)))});continue}
    e.append(c.nodeType?c:document.createTextNode(String(c)));
  }
  return e;
}
/* Timers that keep running at full speed when the page is in the background: Chrome clamps page timers to >=1s (and about once a minute after 5 min hidden),
   but timers inside a Web Worker are not throttled that way. Falls back to normal timers if a worker cannot start. */
var TW=null,twCb={},twId=0;
function twInit(){if(TW!==null)return;try{var src="var t={};onmessage=function(e){var d=e.data;if(d.c){clearTimeout(t[d.id]);clearInterval(t[d.id]);delete t[d.id];return}var f=function(){postMessage(d.id)};t[d.id]=d.i?setInterval(f,d.ms):setTimeout(f,d.ms)}";TW=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));TW.onmessage=function(e){var o=twCb[e.data];if(!o)return;if(!o.i)delete twCb[e.data];o.f()}}catch(x){TW=false}}
function setT(f,ms,iv){twInit();if(!TW)return {n:iv?setInterval(f,ms):setTimeout(f,ms),iv:iv};var id=++twId;twCb[id]={f:f,i:iv};TW.postMessage({id:id,ms:ms,i:iv?1:0});return {w:id}}
function clrT(h){if(!h)return;if(h.w){delete twCb[h.w];if(TW)TW.postMessage({id:h.w,c:1})}else if(h.iv)clearInterval(h.n);else clearTimeout(h.n)}
function sleep(ms){return new Promise(function(r){setT(r,ms)})}
function throttle(fn,ms){var t=null;return function(){if(t)return;t=setTimeout(function(){t=null;fn()},ms)}}
function pacificDay(){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles"}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
function msToPacificMidnight(){
  try{
    var p=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hour12:false,hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date()),g={};
    p.forEach(function(x){g[x.type]=parseInt(x.value,10)});
    var s=(g.hour%24)*3600+g.minute*60+g.second;
    return (86400-s)*1000+60000;
  }catch(e){return 3600000}
}
function stamp(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"-"+p(d.getHours())+p(d.getMinutes())}

/* ================= i18n ================= */
var lang="en",prefs={lang:"",theme:"auto",parallel:3,model:"",models:[],reviewAI:false,descMax:150};
function t(k,v){
  var s=(LOCALES[lang]&&LOCALES[lang][k]);
  if(s==null)s=(LOCALES.en&&LOCALES.en[k]);
  if(s==null)s=k;
  if(v)s=s.replace(/\{(\w+)\}/g,function(m,n){return v[n]!=null?v[n]:m});
  return s;
}
var STATIC_TEXT={appTitle:"app_name",bPick:"btn_pick",bStart:"btn_start",bPause:"btn_pause",bRetry:"btn_retry_failed",tPriv:"privacy_title",privShort:"privacy_short",
bSelAll:"btn_select_all",bSelNone:"btn_clear_sel",bCopyAll:"btn_copy_all",bDelSel:"btn_delete_sel",tExport:"export_title_pro",lExpAll:"export_all",lExpSel:"export_selected",bExport:"btn_export",bMore:"btn_more",
tGeneral:"set_general",lLang:"set_language",lTheme:"set_theme",lPar:"set_parallel",lDescMax:"set_desc_max",lModel:"set_model",bAutoModel:"btn_auto_model",lReview:"set_review_ai",hReview:"set_review_ai_hint",
tKeys:"keys_title",keysNote:"keys_note",bAddKeys:"btn_add_keys",bTestKeys:"btn_test_keys",tBackup:"backup_title",backNote:"backup_note",bBackup:"btn_backup",bDiag:"btn_diag",bRestore:"btn_restore",
tPrivacy:"privacy_title",privBody:"privacy_body",tCosts:"costs_title",costBody:"costs_body",aboutBody:"about_body",bWipe:"btn_wipe",nHome:"tab_home",nResults:"tab_results",nSettings:"tab_settings",tLang:"choose_lang",dailyNote:"daily_note",lAg:"ag_label",lAgExt:"ag_vec_ext",fAbout:"page_about",fContact:"page_contact",fPrivacy:"page_privacy",fTerms:"page_terms",fHowto:"page_howto",fHelp:"page_help",fAds:"consent_manage"};
function applyLang(){
  var L=LANGS.filter(function(x){return x[0]===lang})[0]||LANGS[1];
  document.documentElement.lang=lang;document.documentElement.dir=L[2];
  for(var id in STATIC_TEXT){var el=$(id);if(el)el.textContent=t(STATIC_TEXT[id])}
  $("q").placeholder=t("search_ph");$("keysIn").placeholder=t("keys_ph");
  document.title=t("app_name");
  fillSelect($("fStatus"),[["all",t("filter_all")],["done",t("filter_done")],["failed",t("filter_failed")],["pending",t("filter_pending")],["review",t("filter_review")]],fState.status);
  fillSelect($("fSort"),[["new",t("sort_new")],["old",t("sort_old")],["name",t("sort_name")]],fState.sort);
  fillSelect($("sTheme"),[["auto",t("theme_auto")],["light",t("theme_light")],["dark",t("theme_dark")]],prefs.theme);
  fillSelect($("sLang"),LANGS.map(function(x){return [x[0],x[1]]}),lang);
  $("netdot").title=navigator.onLine?t("net_on"):t("net_off");
  Array.prototype.forEach.call(document.querySelectorAll("#foot a[data-pg]"),function(a){a.href=a.getAttribute("data-pg")+"?lang="+lang});
  if($("dailyNote"))$("dailyNote").textContent=t("daily_note",{l:DAILY_LIMIT});
  var lb=$("bLang");if(lb){lb.title=t("choose_lang");lb.setAttribute("aria-label",t("choose_lang"))}
  if(window.SMAds)window.SMAds.relabel();
  renderAll();
}
function fillSelect(sel,opts,val){sel.textContent="";opts.forEach(function(o){sel.append(h("option",{value:o[0],text:o[1]}))});if(val!=null)sel.value=val}
function applyTheme(){
  var th=prefs.theme,dark=th==="dark"||(th==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
}

/* ================= storage (IndexedDB) ================= */
var db=null,dbFail=false,items=new Map(),nameIdx=new Map(),fileMap=new Map();
function openDB(){
  return new Promise(function(res){
    try{
      var r=indexedDB.open("stockmeta",2);
      r.onupgradeneeded=function(e){
        var d=r.result;
        if(!d.objectStoreNames.contains("items"))d.createObjectStore("items",{keyPath:"hash"});
        if(!d.objectStoreNames.contains("kv"))d.createObjectStore("kv");
        if(e.oldVersion<2&&d.objectStoreNames.contains("results")){
          var tx=r.transaction,g=tx.objectStore("results").getAll();
          g.onsuccess=function(){
            var st=tx.objectStore("items");
            (g.result||[]).forEach(function(o){var it=fromLegacy(o);if(it)st.put(it)});
            d.deleteObjectStore("results");
          };
        }
      };
      r.onsuccess=function(){db=r.result;db.onversionchange=function(){db.close()};res(true)};
      r.onerror=r.onblocked=function(){dbFail=true;res(false)};
    }catch(e){dbFail=true;res(false)}
  });
}
function fromLegacy(o){
  if(!o||!o.id||!o.name)return null;
  var ok=!o.error&&Array.isArray(o.keywords)&&o.keywords.length;
  return {hash:"legacy:"+o.id,name:String(o.name).slice(0,255),names:[String(o.name).slice(0,255)],size:+o.size||0,status:ok?"done":"failed",
    title:String(o.title||"").slice(0,120),description:String(o.description||"").slice(0,1000),keywords:ok?o.keywords.map(String).slice(0,50):[],
    category:SS_CATS.indexOf(o.category)>=0?o.category:(ok?"Miscellaneous":""),error:ok?"":String(o.error||"").slice(0,200),flags:[],ts:Date.now()};
}
function tx(store,mode,fn){
  return new Promise(function(res){
    if(!db)return res(null);
    try{
      var t=db.transaction(store,mode),out=fn(t.objectStore(store));
      t.oncomplete=function(){res(out&&out.result!==undefined?out.result:true)};
      t.onerror=t.onabort=function(){storeProblem(t.error);res(null)};
    }catch(e){storeProblem(e);res(null)}
  });
}
function storeProblem(e){
  var q=e&&(e.name==="QuotaExceededError"||/quota/i.test(String(e.message)));
  banner(q?t("storage_full"):t("storage_fail"),"storeErr",true);
}
function putItem(it){items.set(it.hash,it);indexName(it);return tx("items","readwrite",function(s){return s.put(it)})}
function putMany(arr){
  arr.forEach(function(it){items.set(it.hash,it);indexName(it)});
  return tx("items","readwrite",function(s){arr.forEach(function(it){s.put(it)})});
}
function delItems(hashes){
  hashes.forEach(function(hs){var it=items.get(hs);if(it)unindex(it);items.delete(hs)});
  return tx("items","readwrite",function(s){hashes.forEach(function(hs){s.delete(hs)})});
}
function kvGet(k){return tx("kv","readonly",function(s){return s.get(k)})}
function kvPut(k,v){return tx("kv","readwrite",function(s){return s.put(v,k)})}
function indexName(it){(it.names||[it.name]).forEach(function(n){nameIdx.set(n+"|"+it.size,it.hash)})}
function unindex(it){(it.names||[it.name]).forEach(function(n){if(nameIdx.get(n+"|"+it.size)===it.hash)nameIdx.delete(n+"|"+it.size)})}
function loadItems(){
  return new Promise(function(res){
    if(!db)return res();
    try{
      var t2=db.transaction("items","readonly"),g=t2.objectStore("items").getAll();
      t2.oncomplete=function(){(g.result||[]).forEach(function(it){if(it&&it.hash){items.set(it.hash,it);indexName(it)}});res()};
      t2.onerror=t2.onabort=function(){res()};
    }catch(e){res()}
  });
}
function savePrefs(){
  try{localStorage.setItem("sm_prefs",JSON.stringify({lang:prefs.lang,theme:prefs.theme}))}catch(e){}
  return kvPut("prefs",prefs);
}

/* ================= keys ================= */
var keys=[]; // {key,status:'untested'|'ok'|'invalid',exDay:'',until:0,used:0,fail:0}
var KEYRE=/^(AIza[0-9A-Za-z_\-]{20,60}|AQ\.[0-9A-Za-z_.\-]{20,200})$/;
function mask(k){return k.slice(0,4)+"…"+k.slice(-4)}
function saveKeys(){return kvPut("keys",keys.map(function(k){return {key:k.key,status:k.status,exDay:k.exDay,used:k.used,usedDay:k.usedDay}}))}
function keyAlive(k){return k.status!=="invalid"&&k.exDay!==pacificDay()}
function refreshKeyDay(k){var d=pacificDay();if(k.usedDay!==d){k.usedDay=d;k.used=0}}
function addKeys(text){
  var found=[];String(text||"").replace(/[^0-9A-Za-z_.\-]+/g," ").split(" ").forEach(function(tok){tok=tok.replace(/^[.\-_]+|[.\-_]+$/g,"");if(/^AQ\./.test(tok)){if(KEYRE.test(tok))found.push(tok);return}tok.split(/(?=AIza)/).forEach(function(x){x=x.replace(/[.\-_]+$/,"");if(KEYRE.test(x))found.push(x)})});var added=0;
  found.forEach(function(s){if(!keys.some(function(k){return k.key===s})){keys.push({key:s,status:"untested",exDay:"",until:0,used:0,usedDay:pacificDay(),fail:0});added++}});
  saveKeys();renderKeys();return {found:found.length,added:added};
}
function nextKey(){
  var now=Date.now(),live=keys.filter(keyAlive);
  if(!live.length)return null;
  var ready=live.filter(function(k){return k.until<=now&&(k.inf||0)<KEY_INFLIGHT});
  if(!ready.length){var free=live.filter(function(k){return (k.inf||0)<KEY_INFLIGHT});return {wait:free.length?Math.max(100,Math.min.apply(null,free.map(function(k){return k.until}))-now):250}}
  ready.sort(function(a,b){return a.until-b.until||a.used-b.used});
  return {k:ready[0]};
}

/* ================= Gemini ================= */
var headerAuth=true,noSchema=false,netErrStreak=0;
function gfetch(url,k,opts){
  opts=opts||{};
  var sep=url.indexOf("?")>=0?"&":"?";
  function go(useHeader){
    var o={method:opts.method||"GET",headers:{}},ac=typeof AbortController!=="undefined"?new AbortController():null,tm=null;
    if(ac){o.signal=ac.signal;ctl.aborts.add(ac);tm=setT(function(){ac.__t=1;ac.abort()},opts.timeout||REQ_TIMEOUT)}
    if(opts.body){o.body=opts.body;o.headers["Content-Type"]="application/json"}
    var u=url;
    if(useHeader)o.headers["x-goog-api-key"]=k.key;else u=url+sep+"key="+encodeURIComponent(k.key);
    var fin=function(){if(ac){clrT(tm);ctl.aborts.delete(ac)}ctl.lastAct=Date.now()};
    return fetch(u,o).then(function(r){fin();return r},function(e){fin();if(ac&&ac.__t){var te=new Error(ac.__t===2?"RESUME":"TIMEOUT");te.timeout=ac.__t===1;te.resume=ac.__t===2;throw te}throw e});
  }
  return go(headerAuth).catch(function(e){
    if(e&&(e.timeout||e.resume))throw e;
    // Some browsers/proxies reject the custom header. Retry once with the key in the query string and remember.
    if(headerAuth&&navigator.onLine){headerAuth=false;return go(false)}
    throw e;
  });
}
function readErr(r){return r.json().catch(function(){return {}}).then(function(j){return {s:r.status,j:j,msg:JSON.stringify(j.error||{})}})}
function testKey(k){
  return gfetch(API+"models?pageSize=1",k).then(readErr0).then(function(x){
    if(x.s===200){k.status="ok";return "ok"}
    if(x.s===429){k.status="ok";return "ok"}
    if(x.s===400||x.s===401||x.s===403){k.status="invalid";return "invalid"}
    return "error";
  },function(){return "network"});
}
function readErr0(r){return r.status===200?Promise.resolve({s:200}):readErr(r)}
var DEPRECATED_MODEL=/^gemini-(1\.|2\.0|2\.5-pro|2\.5-flash$|2\.5-flash-(?!lite)|3-|3\.5-flash$|3\.7-flash$|3\.0)/i;
var DEFAULT_MODEL="gemini-3.5-flash-lite";
var badModels={},modelsOk=false;
function loadModels(){
  var k=keys.filter(keyAlive)[0];
  if(!k)return Promise.reject(new Error("no_keys"));
  return gfetch(API+"models?pageSize=200",k).then(function(r){return r.json().then(function(j){return {s:r.status,j:j}})}).then(function(x){
    if(x.s!==200)throw new Error("bad_key");
    var names=(x.j.models||[]).filter(function(m){return (m.supportedGenerationMethods||[]).indexOf("generateContent")>=0}).map(function(m){return m.name.replace(/^models\//,"")});
    var list=pickModels(names);
    if(!list.length)throw new Error("no_models");
    prefs.models=list;var good=list.filter(function(m){return !badModels[m]});if(!good.length)throw new Error("no_models");if(!prefs.model||list.indexOf(prefs.model)<0||badModels[prefs.model])prefs.model=good[0];
    savePrefs();renderModels();
    return list;
  });
}
function pickModels(names){
  var ok=names.filter(function(n){return /^gemini/.test(n)&&!DEPRECATED_MODEL.test(n)&&!/(preview|exp|tts|image|embed|live|thinking|audio|transcribe|translate|robotics|computer|learnlm|gemma|aqa|imagen|veo|latest|pro|-\d{3}$)/i.test(n)});
  var ver=function(n){var m=n.match(/(\d+(?:\.\d+)?)/);return m?parseFloat(m[1]):0};
  var lite=ok.filter(function(n){return /flash-lite/.test(n)}),fl=ok.filter(function(n){return /flash/.test(n)&&!/lite/.test(n)});
  var s=function(a,b){return ver(b)-ver(a)};lite.sort(s);fl.sort(s);
  return lite.concat(fl);
}
var KW_TARGET=40,TOPUP_MAX=1,KW_SCHEMA={type:"OBJECT",properties:{visible_elements:{type:"ARRAY",items:{type:"STRING"}},keywords:{type:"ARRAY",items:{type:"STRING"}}},required:["keywords"]};
var SCHEMA={type:"OBJECT",properties:{
  image_type:{type:"STRING",enum:TYPES},
  visible_elements:{type:"ARRAY",items:{type:"STRING"}},
  concepts:{type:"ARRAY",items:{type:"STRING"}},
  title:{type:"STRING"},description:{type:"STRING"},
  keywords:{type:"ARRAY",items:{type:"STRING"}},
  category:{type:"STRING",enum:SS_CATS}
},required:["image_type","visible_elements","description","keywords","category"]};
function promptMain(){
  return "You are a senior stock-photo metadata editor for "+PLATFORM.name+". Analyse the image and return JSON only.\n"+
  "EVIDENCE RULE (most important): only state what you can actually SEE in this image. Never guess, never assume. If unsure, leave it out.\n"+
  "PEOPLE RULE: when a person is clearly a woman, girl, man or boy by how they look, write exactly that (for example young woman, man, girl) in the title, description, visible_elements and keywords. Never write person, adult person or individual for such a person; use person only when it is truly not visible. For people describe only what is visible: number of people, age group (child, teenager, young adult, adult, senior), clothing, pose, action, expression, setting. NEVER state or guess race, ethnicity, nationality, religion, skin colour, sexual orientation, health, disability, wealth, job success, personality, name, or exact age.\n"+
  "Step 1: pick image_type from the allowed list. List visible_elements: 40 to 55 short distinct items (1 to 3 words each) you clearly see, in this priority: (1) the person: age group, hair style and colour, make-up, jewellery and each accessory, every garment with colour, material, pattern, neckline, sleeves; (2) pose, expression, visible action; (3) every object and prop; (4) background, place, light, time of day, weather, camera angle, composition; (5) a concept only if the image truly shows it. One fact per item, never the same fact worded twice. Be exhaustive here, because keywords are checked against this list. Put abstract ideas the image clearly shows in concepts (max 6, only if obvious, e.g. teamwork only when people are visibly working together).\n"+
  "Step 2: title: a commercial search-engine title, 5 to 12 words and at most 70 characters, plain words, no commas, no colons, no quotes, no brand names. Start with the main subject, then the most searchable specifics (action, setting, key detail). It must be a natural phrase, not a keyword list. Example: Golden retriever puppy running on green grass in sunny park.\n"+
  "Step 3: description: ONE natural, factual English sentence, 100 to "+Math.min(prefs.descMax,PLATFORM.descMax+50)+" characters, never more than "+prefs.descMax+". Main subject first, then key visible elements, and place only if clearly identifiable (landmark or sign). No hype, no brand names, no people names, nothing that is not visible. Do not repeat the title word for word.\n"+
  "Step 4: keywords: return 90 unique English keywords or short phrases (max 3 words), most important first. Every keyword must be something visible, or a colour/light/composition term that is truly visible in this image, or one of your concepts. Do NOT list mood or abstract words (calm, elegance, confidence, wellness, skincare, health, chic, serene, simplicity), and do not list body parts one by one: at most 3 body-part words and only when they are the subject. Use only ONE background word, ONE hair-type word, ONE hair-colour word. Order: main subject, secondary objects, specific details, setting, colours, light, camera angle and composition, then clearly supported concepts and buyer search terms. Do not include the same idea twice (no singular and plural twins, no reordered phrases). Forbidden: brand names, logos, people names, race or nationality of people, age in years, vague filler (photo, image, stock, hd, beautiful, nice, creative, concept, design, background alone), and anything that is not in the image.\n"+
  "Step 5: category: the single best "+PLATFORM.name+" category.\n"+
  "Adapt to the image type. Guidance per type: "+TYPE_HINTS+"\nIf the image is unclear, describe only what you are sure of. Never invent places, people, activities or objects.";
}
function promptReview(draft){
  return "You are a strict reviewer of stock-photo metadata for "+PLATFORM.name+". Compare this draft with the image. Remove or correct any description detail or keyword that is not clearly visible or is misleading, remove duplicates, keep the order of importance, do not add invented items, and keep the description under "+prefs.descMax+" characters. Return the same JSON structure. Draft: "+JSON.stringify(draft);
}
function callModel(b64,promptText,schema){
  var parts=[{text:promptText},{inline_data:{mime_type:"image/jpeg",data:b64}}];
  var tries=0,resumes=0;
  function body(){
    var g={responseMimeType:"application/json",temperature:0.3,maxOutputTokens:3072};
    if(!noSchema)g.responseSchema=schema||SCHEMA;
    return JSON.stringify({contents:[{parts:parts}],generationConfig:g});
  }
  function attempt(){
    if(ctl.stop)return Promise.reject(new Error("stopped"));
    var n=nextKey();
    if(!n)return Promise.reject(new Error("QUOTA_ALL"));
    if(n.wait!==undefined)return sleep(Math.min(n.wait,4000)).then(attempt);
    var k=n.k;refreshKeyDay(k);k.gap=k.gap||PACE_MS;k.until=Date.now()+k.gap;k.inf=(k.inf||0)+1;ctl.calls++;var _rel=false,relInf=function(){if(!_rel){_rel=true;k.inf=Math.max(0,(k.inf||1)-1)}};
    cleanModels();var usedModel=prefs.model||DEFAULT_MODEL;return gfetch(API+"models/"+encodeURIComponent(usedModel)+":generateContent",k,{method:"POST",body:body()}).then(function(r){relInf();
      netErrStreak=0;
      if(r.status===200)return r.json().then(function(j){k.used++;k.fail=0;k.status="ok";k.ok=(k.ok||0)+1;if(k.ok%6===0)k.gap=Math.max(PACE_MIN,Math.round(k.gap*0.9));ctl.lastAct=Date.now();return j});
      return readErr(r).then(function(x){
        var m=x.msg;
        if((x.s===429||/RESOURCE_EXHAUSTED/.test(m))&&!/limit:\s*0\b/.test(m)){
          if(/PerDay|per day|daily/i.test(m)){k.exDay=pacificDay();saveKeys();renderKeys();return attempt()}
          var d=m.match(/retry(?:Delay)?\D{0,12}(\d+(?:\.\d+)?)s/i);
          k.fail=Math.min((k.fail||0)+1,6);k.ok=0;k.gap=Math.min(PACE_MAX,Math.round((k.gap||PACE_MS)*1.6));ctl.n429++;ctl.last429=Date.now();
          k.until=Date.now()+Math.max(d?parseFloat(d[1])*1000:0,Math.min(60000,BACKOFF_MS*Math.pow(2,k.fail-1)))+300;
          renderKeys();return attempt();
        }
        if(x.s===401||x.s===403||(x.s===400&&/API[_ ]?KEY/i.test(m))){k.status="invalid";saveKeys();renderKeys();return attempt()}
        if(x.s===400&&!noSchema&&/schema|responseSchema|enum|Unknown name|Invalid JSON/i.test(m)){noSchema=true;return attempt()}
        if(x.s===404||(x.s===429&&/limit:\s*0\b/.test(m))||(x.s===400&&/not (found|supported)|no longer available/i.test(m)&&/model/i.test(m))){if(prefs.model===usedModel)badModels[usedModel]=1;else return attempt();return loadModels().then(function(){tries=0;return attempt()},function(){throw new Error("model_404")})}
        if(x.s===400&&/image|unsupported|mime/i.test(m))throw new Error("bad_image");
        if(x.s>=500||x.s===408){if(tries++<3)return sleep(1500*tries).then(attempt);throw new Error("server")}
        throw new Error("api_"+x.s);
      });
    },function(e){
      relInf();
      if(e&&e.resume){if(resumes++<8)return attempt();throw new Error("timeout")}
      if(e&&e.timeout){if(tries++<2)return attempt();throw new Error("timeout")}
      if(!navigator.onLine)throw new Error("OFFLINE");
      if(++netErrStreak>=3)throw new Error("OFFLINE");
      if(tries++<2)return sleep(1500*tries).then(attempt);
      throw new Error("network");
    });
  }
  return attempt();
}
function modelText(j){
  var c=j&&j.candidates&&j.candidates[0];
  if(!c||!c.content)throw new Error(c&&c.finishReason==="SAFETY"?"blocked":"empty");
  var tx2=(c.content.parts||[]).map(function(p){return p.text||""}).join("").replace(/^\s*```(?:json)?\s*|\s*```\s*$/g,"").trim();
  try{return JSON.parse(tx2)}catch(e){var m=tx2.match(/\{[\s\S]*\}/);if(!m)throw new Error("parse");try{return JSON.parse(m[0])}catch(e2){throw new Error("parse")}}
}

/* ================= local review (stage 2, always on) ================= */
var BRANDS=/\b(nike|adidas|puma|apple|iphone|ipad|macbook|google|android|samsung|huawei|xiaomi|sony|canon|nikon|gopro|microsoft|windows|amazon|facebook|instagram|whatsapp|tiktok|youtube|twitter|netflix|disney|lego|coca[- ]?cola|pepsi|mcdonald'?s|starbucks|kfc|ikea|bmw|mercedes|audi|toyota|honda|ford|tesla|ferrari|porsche|rolex|gucci|prada|louis vuitton|chanel|shutterstock|adobe|getty|photoshop|canva|nutella|oreo|red bull|nescafe|lays|pringles|visa|mastercard|paypal)\b/i;
var GENERIC=/^(image|images|photo|photos|photograph|photography|picture|pictures|stock|stock photo|stock image|jpeg|jpg|png|hd|4k|8k|high quality|high resolution|nice|good|great|best|perfect|top|unique|special|amazing|awesome|stunning|lovely|pretty|cool|beautiful|beautiful image|background image|wallpaper image|wallpaper|digital|shot|view|scene|things|thing|stuff|item|items|object image|creative|design|art|artwork|concept|idea|ideas|content|media|visual|graphic|graphics|professional|quality|modern|style|stylish|composition|day|time|world|life|natural beauty|beauty|nature photo|nature photography|royalty free|free|download|premium)$/i;
/* People/attribute safety: never guess race, ethnicity, nationality, religion, age in years, health, status or personality from a photo. */
var NAT="asian|east asian|south asian|southeast asian|african|african american|european|arab|arabic|arabian|middle eastern|latino|latina|latin|hispanic|indian|chinese|japanese|korean|egyptian|russian|american|british|french|german|italian|spanish|mexican|turkish|persian|iranian|jewish|muslim|christian|hindu|buddhist|sikh|catholic|orthodox|islamic|black|white|brown|yellow|caucasian|ethnic|indigenous|native american";
var PERSON="man|men|woman|women|person|people|boy|girl|child|children|kid|kids|couple|family|guy|guys|lady|ladies|teen|teens|teenager|teenagers|male|female|businessman|businesswoman|student|students|worker|workers|couple|baby|toddler|grandmother|grandfather|mother|father|parents|friends|group|team|customer|doctor|nurse|chef|farmer";
var SENS_NAT=new RegExp("\\b("+NAT+")\\s+(?:young\\s+|old\\s+|elderly\\s+|happy\\s+)?("+PERSON+")\\b","i");
var SENS_BARE=/\b(caucasian|ethnicity|ethnic|racial|race|multiracial|mixed[- ]race|biracial|people of colou?r|african[- ]american|hispanic|latino|latina|muslim|jewish|christian|hindu|sikh|atheist|gay|lesbian|transgender|homosexual|heterosexual|disabled|handicapped|retarded|obese|fat|skinny|ugly|sexy|handsome|attractive|poor|poverty|rich|wealthy|homeless|refugee|immigrant|illegal|criminal|terrorist|dangerous|lazy|intelligent|smart|genius|clever|successful|ambitious|trustworthy|honest|confident|depressed|sick|ill|diseased|addict|addicted|alcoholic|drunk|divorced|married|single mom|single mother|middle[- ]aged|years? old|year[- ]old|y\/o|\d{1,2}\s*s|in (?:his|her|their) \d0s|\d{1,3}\s*(?:years?|yrs?))\b/i;
function scrubText(x){
  x=String(x||"");
  x=x.replace(new RegExp("\\b("+NAT+")\\s+((?:young\\s+|old\\s+|elderly\\s+|happy\\s+)?(?:"+PERSON+"))\\b","gi"),"$2");
  x=x.replace(/\b(caucasian|ethnicity|ethnic|racial|multiracial|mixed[- ]race|biracial|african[- ]american|hispanic|latino|latina|middle[- ]aged|years? old|year[- ]old|aged \d+|\d{1,2}\s*y\/o|in (?:his|her|their) \d0s)\b/gi,"");
  x=x.replace(new RegExp("\\b(successful|wealthy|rich|poor|homeless|lazy|intelligent|smart|clever|ambitious|confident|trustworthy|honest|attractive|handsome|sexy|ugly)\\s+(?=(?:young\\s+|old\\s+|elderly\\s+)?(?:"+PERSON+")\\b)","gi"),"");
  return x.replace(/\s{2,}/g," ").replace(/\s+([,.;:])/g,"$1").replace(/^[\s,;:\-]+/,"").trim();
}
function isSensitive(w){return SENS_NAT.test(w)||SENS_BARE.test(w)}
/* Evidence: a keyword must be backed by what the model listed as visible (or by the title/description), or be plain colour/light/composition/mood vocabulary. */
var EV_STOP=/^(a|an|the|of|in|on|at|and|with|for|to|by|from|over|under|into|near|its|is|are)$/;
var EV_LEX="red orange yellow green blue purple pink brown black white gray grey golden gold silver beige turquoise teal cyan magenta violet maroon navy colorful colourful colors colours color colour pastel bright dark light lighting lit warm cool soft hard natural artificial shadow shadows silhouette backlit bokeh blur blurred blurry sharp focus shallow depth field macro close closeup up top aerial overhead flat lay wide angle low high view panoramic panorama horizontal vertical square symmetrical symmetry centered minimal minimalist minimalism simple empty plain copy space copyspace background isolated cutout nobody no people outdoors outdoor indoors indoor daytime texture textured pattern patterned detail details composition horizon reflection reflections contrast vibrant vivid muted monochrome black-and-white sepia calm peaceful serene tranquil quiet relaxed relaxing cozy cosy happy joyful cheerful fun playful romantic dramatic moody mysterious energetic dynamic elegant luxury clean fresh cold hot sunny cloudy rainy foggy misty stormy still motion movement style space tone tones hue shades shade gradient".split(/\s+/);
var EV_LEXSET={};EV_LEX.forEach(function(w){EV_LEXSET[w]=1});
var PPL_LEX="person people human individual female male woman man girl boy adult face head eye eyes eyebrow eyebrows lip lips mouth nose cheek cheeks chin forehead skin hair neck shoulder shoulders collarbone arm arms hand hands finger fingers body torso expression gaze pose posing posture portrait headshot clothing clothes apparel attire garment outfit wear short long curly wavy straight sleeveless bare shot studio scene interior room front side profile angle crop framing looking grayscale solid backdrop neutral camera upper hairstyle ears legs feet".split(/\s+/);
var PPL_SET={};PPL_LEX.forEach(function(w){PPL_SET[w]=1});
var PPL_EV=/^(person|people|woman|women|man|men|girl|boy|child|human|female|male|portrait|couple|family|baby|teen|lady|guy)$/;
var SYN_GROUPS=["person human individual","woman female lady","man male guy","clothing apparel attire garment outfit clothes","portrait headshot","photo photograph picture","smile smiling","studio shot studio photo studio portrait studio style","indoor indoors interior","closeup close-up","pose posing","gaze stare","teenager teen","kid child","adult grownup"];
var SYN_MAP={};SYN_GROUPS.forEach(function(g,i){g.split(" ").forEach(function(w){SYN_MAP[w]="g"+i})});
function synKey(w){var t0=w.split(" ");if(t0.length===1&&SYN_MAP[t0[0]])return SYN_MAP[t0[0]];var full=SYN_MAP[w];return full||""}
function evTok(str){return String(str||"").toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\s-]/g," ").split(/[\s-]+/).filter(function(x){return x&&!EV_STOP.test(x)})}
function evMatch(a,b){
  if(a===b)return true;
  var n=Math.min(a.length,b.length);if(n<4)return a.replace(/s$/,"")===b.replace(/s$/,"");
  var cp=0;while(cp<n&&a.charCodeAt(cp)===b.charCodeAt(cp))cp++;
  return cp>=4&&cp>=n-1&&Math.abs(a.length-b.length)<=4;
}
function evSupported(w,ev,ppl){
  var toks=evTok(w);if(!toks.length)return false;
  return toks.every(function(t0){
    if(EV_LEXSET[t0]||/^\d+$/.test(t0)||(ppl&&PPL_SET[t0]))return true;
    for(var i=0;i<ev.length;i++)if(evMatch(t0,ev[i]))return true;
    return false;
  });
}
function cleanText(s){
  return String(s==null?"":s).replace(/[\u0000-\u001f\u007f]/g," ").replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+\-@]+\s*/,"");
}
function trimDesc(s,max){
  s=cleanText(s);
  if(s.length<=max)return s;
  var cut=s.slice(0,max),p=Math.max(cut.lastIndexOf(". "),cut.lastIndexOf(", "),cut.lastIndexOf(" "));
  cut=p>max*0.6?cut.slice(0,p):cut;
  return cut.replace(/[,;:\s\-]+$/,"").replace(/\.$/,"")+".";
}
function stem(w){return w.replace(/(ies)$/,"y").replace(/(es|s)$/,"")}
function limitTitle(t0,max){
  t0=cleanText(t0);if(t0.length<=max)return t0.replace(/[\s,;:\-]+$/,"");
  var c=t0.slice(0,max),p=c.lastIndexOf(" ");if(p>max*0.5)c=c.slice(0,p);
  return c.replace(/[\s,;:\-&]+$/,"").replace(/\b(and|with|of|in|on|at|for|the|a|an|to)$/i,"").replace(/[\s,;:\-]+$/,"");
}
/* v15.3 final polish: no mood/abstract guesses, no body-part filler, one word per synonym family. */
var ABSTRACT=/^(serenity|serene|elegance|elegant|confidence|confident|simplicity|calm|calmness|wellness|skincare|skin care|health|healthy|youthful|chic|cheerful|relaxed|relaxation|peaceful|tranquil|tranquility|freshness|fresh|glowing|dewy|smooth|clean|simple|minimal|bright|neutral|stylish|sophisticated|luxury|glamour|glamorous|beauty|natural|happy|joy|joyful|lifestyle|wellbeing|well-being|vibe|mood|attractive|gorgeous|sensual|seductive|intimate|sexy)$/;
var ABSTRACT_PH=/\b(glowing|dewy|smooth|clear|fresh|healthy|flawless|perfect|soft)\s+(skin|face|complexion)\b|\b(dark|light|fair|pale|brown|black|white|olive|tan)\s+skin\b|\bskin\s*(tone|colou?r)\b/;
var BODYPART=/^(skin|shoulder|shoulders|arm|arms|leg|legs|foot|feet|torso|thigh|thighs|finger|fingers|nose|lips|lip|hand|hands|waist|hips|hip|neck|ear|ears|eye|eyes|collarbone|body|head|teeth|mouth|chin|cheek|cheeks|forehead|eyebrow|eyebrows|chest|back|stomach|belly|abdomen|knees|knee|ankles|ankle|wrist|wrists)$/;
var BODY_ALWAYS=/^(skin|body|torso|thigh|thighs|hips|hip|waist|stomach|belly|abdomen|chest|fingers|finger|back)$/;
var SUBJ_ANY=/\b(elegant|elegance|stylish|youthful|youth|strength|strong|slender|graceful|sophisticated|glamorous|trendy|fashionable|pretty|gorgeous|beauty|bare|toned|curvy|thin|skinny|muscular|physique|figure|complexion|skin|serene|calm|confident|confidence|chic)\b/;
var VAGUE_END=/\b(detail|details|setting|framing|tone|tones|shade|shades|hue|hues|space|form|forms|aesthetic|vibe|look|feel)$/;
var VAGUE_BARE=/^(background|framing|angle|detail|details|tone|shade|hue|space|form|setting|room|hair|studio|shot|view)$/;
var ANGLE_OK=/\b(low|high|wide|eye level|aerial|overhead|side|front|three quarter|camera|top|dutch) (angle|view)$/;
var COLOR_BARE=/^(red|orange|yellow|green|blue|purple|pink|brown|black|white|gray|grey|beige|olive|silver|gold|golden|teal|navy|cream|tan)$/;
var FASH_SET={};"fashion apparel clothing style wear garment outfit design model pose posing focus styling look attire".split(" ").forEach(function(x){FASH_SET[x]=1});
var FASH_OK=/^(fashion model|fashion portrait|fashion editorial|fashion shoot|editorial style|fashion styling|model pose|sharp focus|soft focus|clothing)$/;
var GUESS_PH=/\b(sneakerhead|text overlay|text element|cupids? bow|nostrils?|nostril|outdoorsy|individual|repose|tabletop|surface|quiet|plain|vibrant|draped|ears?lobe|earlobe)\b|^person (head|shoulders|portrait)\b|\b(white|grey|gray|black|metallic|silver|gold|golden|red|blue|green|brown|pink|orange|yellow) colou?r$|^cool colou?r$/;
var GENERIC_BARE=/^(expression|gaze|pose|posture|focus|shadow|shadows|contrast|texture|color|colour|light|lighting|accessories|accessory|metal|fabric|garment|clothing style|posed|still|sharp|female|male|model|studio style|face side|eye gaze)$/;
function normKey(w){return w.replace(/\blighting\b/g,"light").replace(/portraiture/g,"portrait").replace(/\bposing\b/g,"pose").replace(/\bposed\b/g,"pose").replace(/jewellery/g,"jewelry").replace(/\bheadshot\b/g,"portrait head")}
var FILLER=/^(wear|wearing|look|looks|styling|body|apparel|attire|outfit style|person look)$/;
var SENSITIVE_WEAR=/\b(lingerie|underwear|bikini|swimwear|swimsuit|bra|bra and|underwear|panties|nude|topless|undressed)\b/i;
function grpKey(w){
  if(/\bbackground$/.test(w)&&!/^(blurred|blurry|bokeh|out of focus|defocused)\b/.test(w))return "bg";
  if(/\b(hair|hairstyle|afro|curls|curly|braids|braid|ponytail|bun)\b/.test(w)){
    if(/\b(curly|afro|wavy|straight|textured|curls|natural|hairstyle|texture|braids|braid|braided|coiled|curled|locs|dreadlocks)\b/.test(w))return "hairtype";
    if(/\b(black|dark|brown|blonde|blond|red|gray|grey|white|silver|auburn)\b/.test(w))return "haircolor";
    if(/\b(short|long|medium|shoulder|cropped|bob|bald)\b/.test(w))return "hairlen";
    return "hairtype";
  }
  if(w==="afro"||w==="curly")return "hairtype";
  return "";
}
/* v15.7: phrases that sound like keywords but describe nothing: style/fashion labels, "X visible" body notes, logos */
var STYLE_PH=/^((high |haute )?fashion|modern|minimalist|minimal|classic|casual|contemporary|editorial|commercial|trendy|chic|urban|street|studio|fitness|sport|sporty)\s+(styling|style|portrait|portraiture|photography|photoshoot|shoot|look|attire|outfit|wear|vibe|aesthetic|session)$|^(modeling|modelling|styling|fashion shoot|photo shoot|photoshoot|editorial photography|fashion photography|portrait photography|studio photography)$/;
var VISIBLE_END=/\b(visible|exposed|showing)$/;
var LOGO_PH=/\b(logo|logotype|watermark|trademark)s?$/;
/* near twins among kept keywords: metal vs silver/gold item, bare orientation vs "vertical frame", shot/view suffixes */
function dropTwins(kw){var out=[];var set={};kw.forEach(function(k){set[k]=1});
  kw.forEach(function(k){var m,drop=false;
    if((m=k.match(/^(metal|metallic)\s+(.+)$/))){drop=["silver","gold","golden","bronze","copper","steel","brass"].some(function(c){return set[c+" "+m[2]]})}
    else if((m=k.match(/^(silver|gold|golden|bronze|copper|steel|brass)\s+(.+)$/))){drop=set["metal "+m[2]]&&out.indexOf("metal "+m[2])>=0?false:false}
    if(!drop&&/^(vertical|horizontal)\s+(frame|composition|format|orientation)$/.test(k)&&set[k.split(" ")[0]])drop=true;
    if(!drop&&k==="portrait orientation"&&(set.vertical||set["vertical frame"]||set["vertical composition"]))drop=true;
    if(!drop&&(m=k.match(/^(.+)\s+(shot|view)$/))&&set[m[1]]&&/^(close up|closeup|full length|half body|head and shoulders|upper body|side profile|profile|front|back|three quarter)$/.test(m[1]))drop=true;
    if(!drop&&k==="side profile view"&&(set["profile view"]||set["side profile"]))drop=true;
    if(!drop)out.push(k)});
  /* metal X kept first, then silver X: remove the earlier metal X */
  return out.filter(function(k){var m=k.match(/^(metal|metallic)\s+(.+)$/);return !(m&&["silver","gold","golden","bronze","copper","steel","brass"].some(function(c){return out.indexOf(c+" "+m[2])>=0}))})}
/* v15.9 smart cleanup: each rule needs a reason, nothing is removed in bulk. Returns kept list and removed words by reason. */
function smartClean(kw){var rem={};function R(r,w){(rem[r]=rem[r]||[]).push(w)}
  var has={};kw.forEach(function(k){has[k]=1});
  var GEN=/\b(woman|man|girl|boy|women|men)\b/;var hasGen=kw.some(function(k){return GEN.test(k)&&!/^(girl|boy)$/.test(k)});
  var hasPortrait=!!has.portrait,gpSeen=false;
  var out=kw.filter(function(k){var m;
    if(/^(fashion model|model pose|model posing|professional model|posing model)$/.test(k)){R("occupation guess (model), not visible",k);return false}
    if(hasGen&&/^(person|individual|human|people)\s+(in|looking|with|wearing|standing|sitting|posing|against|on|at)\b/.test(k)){R("weak person-phrase, gender word already present",k);return false}
    if(hasGen&&/^(human|female|male|lady|guy)$/.test(k)){R("duplicate of the woman/man word",k);return false}
    if(hasGen&&/^(girl|boy)$/.test(k)&&kw.some(function(x){return /\b(young )?(adult )?(woman|man)\b/.test(x)})&&!kw.some(function(x){return /^(child|kid|teen|teenager|children)$/.test(x)})){R("duplicate of the woman/man word",k);return false}
    if(/^(woman|man|female|male|women|men)\s+portrait$|^(female|male)\s+portrait$/.test(k)){if(hasPortrait||gpSeen){R("duplicate of portrait or another gender-portrait",k);return false}gpSeen=true}
    if(/^(skincare|beauty|cosmetic|cosmetics|makeup|haircare|wellness|health|lifestyle|advertising|marketing)\s+(commercial|advertising|ad|ads|campaign|marketing|advert)$/.test(k)){R("commercial use not supported by the image",k);return false}
    if(/\b(lean|slim|slender|athletic|muscular|thin|curvy|petite|skinny)\s+(build|body|figure|physique|frame)$/.test(k)){R("body-type guess",k);return false}
    if(/^(no|without)\s+\w+/.test(k)&&!/^(no people)$/.test(k)){R("describes something absent",k);return false}
    if(/^(modern|contemporary|bold|trendy|stylish|chic|designer|casual|sporty|activewear|urban|street)\s+fashion$/.test(k)&&has.fashion){R("twin of bare fashion",k);return false}
    if(/^fashion\s+(expression|look|pose|moment|statement)$/.test(k)){R("vague fashion phrase",k);return false}
    if(/^(focus on|neutral|natural)\s+face$/.test(k)||/^face (focus|detail)$/.test(k)){R("vague face phrase",k);return false}
    if((m=k.match(/^(.+)\s+(garment|clothing|fabric|material)$/))&&has[m[1]]&&/^(sheer|ribbed|knit|knitted|textured|silk|satin|leather|cotton|denim|lace|mesh)$/.test(m[1])===false&&has[m[1]]&&false){return true}
    if((m=k.match(/^(sheer|ribbed|knit|knitted|silk|satin|leather|cotton|denim|lace|mesh|textured)\s+(fabric)\s+garment$/))&&has[m[1]+" "+m[2]]){R("twin of shorter phrase",k);return false}
    if((m=k.match(/^(.+)\s+garment$/))&&has[m[1]]){R("twin of shorter phrase",k);return false}
    if((m=k.match(/^(close[- ]?up|closeup)\s+shot$/))&&(has["close-up"]||has["close up"]||has.closeup)){R("twin of shorter phrase",k);return false}
    if(/^(vertical|horizontal)\s+portrait$/.test(k)&&has[k.split(" ")[0]]){R("twin of orientation word",k);return false}
    return true});
  /* bare face parts: keep only when no more descriptive phrase for the same part is kept */
  out=out.filter(function(k){if(!/^(eyes|eye|nose|lips|lip|mouth|cheeks|chin|forehead)$/.test(k))return true;var part=k.replace(/s$/,"");var re=new RegExp("\\b"+part+"s?\\b");if(out.some(function(x){return x!==k&&x.split(" ").length>1&&re.test(x)&&!/^(face|portrait)\b/.test(x)})){R("bare face part, a descriptive phrase is kept",k);return false}return true});
  return {kw:out,removed:rem}}
function reviewLocal(o){
  var flags=[],desc=trimDesc(scrubText(cleanText(o.description)),prefs.descMax),kwIn=Array.isArray(o.keywords)?o.keywords:String(o.keywords||"").split(",");
  if(BRANDS.test(desc))flags.push("brand");
  var title=scrubText(cleanText(o.title));
  if(BRANDS.test(title))title=title.replace(BRANDS,"").replace(/\s{2,}/g," ").trim();
  title=limitTitle(title,70);
  if(title.split(" ").length<2||title.toLowerCase()===desc.toLowerCase())title=limitTitle(desc.split(/[.,;:]/)[0],70);
  var evSrc=(o.evid||(o.visible_elements||[]).concat(o.concepts||[])).map(function(x){return cleanText(x)}).filter(Boolean).slice(0,120);
  var useEv=evSrc.length>=3;var gfix=0;
  /* v15.7: a clearly visible woman/man must not stay "person" in title and description when the listed evidence names exactly one gender */
  (function(){var t=evSrc.concat(kwIn.map(function(x){return cleanText(x)})).join(" ").toLowerCase();var f=/\b(woman|women|girl|lady)\b/.test(t),m=/\b(man|men|boy|guy)\b/.test(t);if(f===m)return;var fm=/\b(girl)\b/.test(t)&&!/\bwoman\b/.test(t)?"girl":"woman",w=f?fm:"man";if(/\b(women|men|people|persons|couple|family|group)\b/.test(t))return;var fix=function(x){return x.replace(/\b(an?|the)\s+(adult|young|young adult)\s+(person|individual)\b/gi,function(_,ar,ag){var g=ag.toLowerCase()==="young"||ag.toLowerCase()==="young adult"?"young "+w:w;return(/^[aeiou]/.test(g)?"an ":"a ")+g}).replace(/\b(an?|the)\s+(person|individual)\b/gi,function(){return"a "+w}).replace(/\b(adult|young adult)\s+(person|individual)\b/gi,w)};var t0=title,d0=desc;title=fix(title);desc=fix(desc);gfix=(t0!==title?1:0)+(d0!==desc?2:0)})();
  var ev=[];evSrc.concat([title,desc,String(o.category||"").replace(/\//g," ")]).forEach(function(x){evTok(x).forEach(function(t0){ev.push(t0)})});
  var ppl=/^people/.test(String(o.image_type||""))||ev.some(function(t0){return PPL_EV.test(t0)});
  var gbare=[],seenGrp={},bodyN=0,wearSens=SENSITIVE_WEAR.test(title+" "+desc+" "+kwIn.join(" ")),seenSyn={},seen={},seenStem={},seenSort={},kw=[],dg={in:kwIn.length,abs:0,body:0,grp:0,len:0,generic:0,brand:0,sens:0,unsup:0,dup:0,unsupSample:[],sensSample:[],useEv:useEv,evN:evSrc.length,ppl:ppl};
  /* v15.6: after the model's own keywords, the elements it listed as visible are tried too (same filters, no synonyms, no extra request). */
  kwIn.concat(useEv?evSrc.filter(function(x){return x.split(/\s+/).length<=3&&x.length<=30}):[]).forEach(function(x){
    var w=cleanText(x).toLowerCase().replace(/^[\s"'.,;:!?()\-]+|[\s"'.,;:!?()\-]+$/g,"");
    if(!w||w.length<2||w.length>40||w.split(" ").length>3){dg.len++;return}
    if(GENERIC.test(w)){dg.generic++;return}
    if(BRANDS.test(w)){dg.brand++;return}
    if(isSensitive(w)){dg.sens++;if(dg.sensSample.length<8)dg.sensSample.push(w);return}
    if(ABSTRACT.test(w)||ABSTRACT_PH.test(w)||FILLER.test(w)||SUBJ_ANY.test(w)||VAGUE_BARE.test(w)||(VAGUE_END.test(w)&&!/^(copy|negative) space$/.test(w))){dg.abs++;return}
    if(/\bangle$/.test(w)&&!ANGLE_OK.test(w)){dg.abs++;return}
    if(GUESS_PH.test(w)){dg.abs++;return}
    if(STYLE_PH.test(w)||VISIBLE_END.test(w)||LOGO_PH.test(w)){dg.abs++;return}
    var ft=w.split(" ");if(ft.length>=2&&ft.every(function(x){return FASH_SET[x]})&&!FASH_OK.test(w)){dg.abs++;return}
    if(GENERIC_BARE.test(w)){gbare.push(w);return}
    if(/\bwall$/.test(w)){if(seenGrp.wall){dg.grp++;return}seenGrp.wall=1}
    if(BODYPART.test(w)){if(BODY_ALWAYS.test(w)||wearSens||bodyN>=2){dg.body++;return}bodyN++}
    var gk=grpKey(w);if(gk){if(seenGrp[gk]){dg.grp++;return}seenGrp[gk]=1}
    if(useEv&&!evSupported(w,ev,ppl)){dg.unsup++;if(dg.unsupSample.length<25)dg.unsupSample.push(w);return}
    var st=normKey(w).split(" ").map(stem).join(" "),so=st.split(" ").sort().join(" ");
    var sk=synKey(w);
    if(seen[w]||seenStem[st]||seenSort[so]||(sk&&seenSyn[sk])){dg.dup++;return}
    if(sk)seenSyn[sk]=1;
    seen[w]=1;seenStem[st]=1;seenSort[so]=1;kw.push(w);
  });
  if(kw.some(function(k){return /\b(woman|man|girl|boy|child|baby|toddler)\b/.test(k)}))kw=kw.filter(function(k){return !/^(adult person|adult|person|people|individual)$/.test(k)});
  kw=dropTwins(kw);
  var sc=smartClean(kw);kw=sc.kw;dg.cleanup=sc.removed;
  kw=kw.filter(function(k){return !(COLOR_BARE.test(k)&&kw.some(function(o){return o!==k&&o.split(" ").indexOf(k)>=0}))});
  dg.kept=Math.min(kw.length,PLATFORM.kwMax);kw=kw.slice(0,PLATFORM.kwMax);
  /* v15.6 recording only: words added from visible elements, and model words removed by the filters */
  (function(){var inS={};kwIn.forEach(function(x){inS[cleanText(x).toLowerCase().replace(/^[\s"'.,;:!?()\-]+|[\s"'.,;:!?()\-]+$/g,"")]=1});var outS={};kw.forEach(function(k){outS[k]=1});dg.fillAdded=kw.filter(function(k){return !inS[k]});dg.removedModel=Object.keys(inS).filter(function(k){return k&&!outS[k]}).slice(0,70);dg.visibleCount=evSrc.length})();
  dg.gender={words:kw.filter(function(k){return /\b(woman|women|man|men|girl|boy|lady|guy)\b/.test(k)}),personWords:kw.filter(function(k){return /\b(person|people|individual)\b/.test(k)}),titleHasGender:/\b(woman|women|man|men|girl|boy)\b/i.test(title),titleHasPerson:/\b(person|people|individual)\b/i.test(title),descHasGender:/\b(woman|women|man|men|girl|boy)\b/i.test(desc),descHasPerson:/\b(person|people|individual)\b/i.test(desc),fixedByCode:gfix,title:title,desc:desc};
  var cat=SS_CATS.filter(function(c){return c.toLowerCase()===String(o.category||"").toLowerCase()})[0]||"Miscellaneous";
  var type=TYPES.indexOf(o.image_type)>=0?o.image_type:"other";
  if(desc.split(" ").length<5)flags.push("desc");
  if(kw.length<PLATFORM.kwMin)flags.push("kw");
  return {title:title,description:desc,keywords:kw,category:cat,imageType:type,flags:flags,evid:evSrc,diag:dg};
}

/* ================= image handling ================= */
function imgDims(buf){
  try{
    var v=new DataView(buf);
    if(v.getUint16(0)===0xFFD8){
      var p=2;
      while(p<v.byteLength-9){
        if(v.getUint8(p)!==0xFF){p++;continue}
        var mk=v.getUint8(p+1);
        if(mk===0xFF){p++;continue}
        if(mk>=0xC0&&mk<=0xCF&&mk!==0xC4&&mk!==0xC8&&mk!==0xCC)return {h:v.getUint16(p+5),w:v.getUint16(p+7)};
        if(mk===0xD8||mk===0x01||(mk>=0xD0&&mk<=0xD7)){p+=2;continue}
        p+=2+v.getUint16(p+2);
      }
    }else if(v.getUint32(0)===0x89504E47){return {w:v.getUint32(16),h:v.getUint32(20)}}
    else if(v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57454250){
      var f=v.getUint32(12);
      if(f===0x56503820)return {w:v.getUint16(26,true)&0x3fff,h:v.getUint16(28,true)&0x3fff};
      if(f===0x5650384C){var b=v.getUint32(21,true);return {w:(b&0x3fff)+1,h:((b>>14)&0x3fff)+1}}
      if(f===0x56503858)return {w:(v.getUint8(24)|(v.getUint8(25)<<8)|(v.getUint8(26)<<16))+1,h:(v.getUint8(27)|(v.getUint8(28)<<8)|(v.getUint8(29)<<16))+1};
    }
  }catch(e){}
  return null;
}
function fallbackHash(u8){
  var h1=0xdeadbeef^u8.length,h2=0x41c6ce57^u8.length;
  for(var i=0;i<u8.length;i++){var c=u8[i];h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return "j"+u8.length.toString(16)+(h2>>>0).toString(16)+(h1>>>0).toString(16);
}
function hashBuf(buf){
  if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
    return crypto.subtle.digest("SHA-256",buf).then(function(d){return "s"+Array.from(new Uint8Array(d)).map(function(b){return b.toString(16).padStart(2,"0")}).join("")},function(){return fallbackHash(new Uint8Array(buf))});
  }
  return Promise.resolve(fallbackHash(new Uint8Array(buf)));
}
var MAXSIDE=1024;
var THUMB=120,thumbUrls=[];
function makeThumb(src,out){
  try{var sc=Math.min(1,THUMB/Math.max(src.width,src.height)),tc=document.createElement("canvas");tc.width=Math.max(1,Math.round(src.width*sc));tc.height=Math.max(1,Math.round(src.height*sc));tc.getContext("2d").drawImage(src,0,0,tc.width,tc.height);
    return new Promise(function(res){tc.toBlob(function(b){if(b&&b.size<60000)out.thumb=b;tc.width=tc.height=0;res()},"image/jpeg",0.6)});
  }catch(e){return Promise.resolve()}
}
function prepare(file,buf,out){
  var dm=imgDims(buf),opt={};
  if(dm&&Math.max(dm.w,dm.h)>MAXSIDE){if(dm.w>=dm.h)opt.resizeWidth=MAXSIDE;else opt.resizeHeight=MAXSIDE}
  return createImageBitmap(new Blob([buf],{type:file.type||"image/jpeg"}),opt).catch(function(){
    return createImageBitmap(new Blob([buf],{type:file.type||"image/jpeg"}));
  }).then(function(bm){
    var w=bm.width,hh=bm.height,sc=Math.min(1,MAXSIDE/Math.max(w,hh)),c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(w*sc));c.height=Math.max(1,Math.round(hh*sc));
    c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    if(bm.close)bm.close();
    return (out?makeThumb(c,out):Promise.resolve()).then(function(){return new Promise(function(res,rej){c.toBlob(function(b){
      if(!b){c.width=c.height=0;return rej(new Error("bad_image"))}
      var fr=new FileReader();
      fr.onload=function(){c.width=c.height=0;res(String(fr.result).split(",")[1])};
      fr.onerror=function(){c.width=c.height=0;rej(new Error("bad_image"))};
      fr.readAsDataURL(b);
    },"image/jpeg",0.82)})});
  },function(){throw new Error("bad_image")});
}

/* ================= processing engine ================= */
var restoredRun=false;
var ctl={running:false,stop:false,reason:"",queue:[],total:0,done:0,failed:0,dups:0,wake:null,autoT:null,inflight:new Map(),aborts:new Set(),calls:0,n429:0,last429:0,topups:0,lastAct:0,workers:0,active:0,elapsed:0,runStart:0,samples:[],rate:0,stalled:false,st:null,tick:null};
var OKEXT=/\.(jpe?g|png|webp|heic|heif)$/i;
function hasSession(){return ctl.total>0}
function onPick(list){
  var files=Array.from(list),bad=0,known=0,add=[],stubs=[],thumbJobs=[],qk=new Set(ctl.queue.map(function(q){return q.key}));
  files.forEach(function(f){
    if(!(OKEXT.test(f.name)||/^image\/(jpeg|png|webp|heic|heif)$/.test(f.type))){bad++;return}
    var key=f.name+"|"+f.size,hs=nameIdx.get(key),ex=hs&&items.get(hs);
    if(ex&&ex.status==="done"){known++;if(!ex.thumb)thumbJobs.push({file:f,it:ex});return}
    fileMap.set(key,f);
    if(!qk.has(key)){qk.add(key);add.push({file:f,key:key})}
    if(!ex)stubs.push({hash:"p:"+key,name:f.name,names:[f.name],size:f.size,status:"pending",title:"",description:"",keywords:[],category:"",error:"",flags:[],ts:Date.now()});
  });
  if(stubs.length)putMany(stubs);
  ctl.queue=ctl.queue.concat(add);
  ctl.total=ctl.done=ctl.failed=ctl.dups=0;ctl.total=ctl.queue.length;ctl.calls=ctl.n429=ctl.topups=0;
  if(restoredRun)restoredRun=false;else{ctl.elapsed=0;saveRun()}
  $("pickInfo").textContent=t("picked_summary",{n:files.length,new:add.length,done:known,bad:bad});
  $("bar").firstChild.style.width="0";
  renderAll();
  fillThumbs(thumbJobs);
}
function fillThumbs(jobs){
  // only builds the small preview for results that have none; never changes their text
  var i=0;function one(){var j=jobs[i++];if(!j)return Promise.resolve();
    return j.file.arrayBuffer().then(function(buf){var dm=imgDims(buf),opt={};if(dm&&Math.max(dm.w,dm.h)>THUMB*4){if(dm.w>=dm.h)opt.resizeWidth=THUMB*2;else opt.resizeHeight=THUMB*2}
      return createImageBitmap(new Blob([buf],{type:j.file.type||"image/jpeg"}),opt).catch(function(){return createImageBitmap(new Blob([buf],{type:j.file.type||"image/jpeg"}))})}).then(function(bm){var o={};return makeThumb(bm,o).then(function(){if(bm.close)bm.close();if(o.thumb&&items.get(j.it.hash)){j.it.thumb=o.thumb;return putItem(j.it)}})}).catch(function(){}).then(function(){if(i%10===0)renderListSoon();return one()})}
  if(jobs.length)Promise.all([one(),one()]).then(function(){renderListSoon()});
}
function setReason(r){ctl.reason=r;renderStatus()}
function lockScreen(){try{if(navigator.wakeLock&&!ctl.wake)navigator.wakeLock.request("screen").then(function(l){ctl.wake=l;l.addEventListener&&l.addEventListener("release",function(){if(ctl.wake===l)ctl.wake=null})}).catch(function(){})}catch(e){}}
function unlockScreen(){try{if(ctl.wake){ctl.wake.release();ctl.wake=null}}catch(e){}}
function startRun(){
  if(ctl.running||!ctl.queue.length)return;
  if(!modelsOk&&keys.filter(keyAlive).length){modelsOk=true;ctl.running=true;renderStatus();loadModels().then(null,function(){}).then(function(){ctl.running=false;startRun()});return}
  if(!keys.filter(keyAlive).length){banner(t("err_no_keys"),"nokeys",true);return}
  if(!prefs.model){banner(t("err_no_model"),"nomodel",true);return}
  clearTimeout(ctl.autoT);ctl.autoT=null;
  ctl.running=true;ctl.stop=false;netErrStreak=0;setReason("running");lockScreen();
  ctl.total=ctl.total||ctl.queue.length;
  var st={quota:false,offline:false,fatal:false,plimit:false},ws=[];ctl.st=st;ctl.lastAct=Date.now();bg.lastTick=Date.now();ctl.runStart=Date.now();ctl.samples=[];ctl.rate=0;ctl.stalled=false;
  for(var i=0;i<workerTarget();i++)ws.push(spawn(st));
  startTick();
  Promise.all(ws).then(function(){waitWorkers().then(function(){
    ctl.running=false;unlockScreen();stopTick();
    if(st.plimit){setReason("plimit");ctl.autoT=setTimeout(function(){startRun()},(cnt.resetSec||secToUtcMidnight())*1000+5000)}
    else if(st.offline){setReason("offline")}
    else if(st.quota){
      setReason("quota");
      var ms=msToPacificMidnight();
      ctl.autoT=setTimeout(function(){keys.forEach(function(k){if(k.exDay!==pacificDay())k.exDay=""});saveKeys();renderKeys();startRun()},ms);
    }else if(ctl.stop)setReason("paused");
    else setReason("finished");
    renderAll();
  })});
}
/* workers: N is auto (about 2 per live key), the per-key pacing in callModel keeps each key under its rate limit */
function workerTarget(){var live=keys.filter(keyAlive).length;return Math.max(1,Math.min(MAX_WORKERS,Math.max(prefs.parallel|0||3,live*KEY_INFLIGHT)))}
function spawn(st){ctl.workers++;return worker(st).then(function(){ctl.workers--},function(){ctl.workers--})}
function waitWorkers(){return new Promise(function(res){(function chk(){if(ctl.workers<=0&&ctl.active<=0)res();else setT(chk,100)})()})}
function abortAll(){ctl.aborts.forEach(function(ac){try{ac.__t=2;ac.abort()}catch(e){}})}
/* background / freeze handling: the page can be frozen by Chrome when the user switches apps or the screen sleeps. On return we cut stuck requests (they retry), restart dead workers and show a clear note. */
var bg={hidAt:0,lastTick:0,note:null};
function onHidden(){bg.hidAt=Date.now()}
function onResume(why){
  var now=Date.now(),gap=bg.hidAt?now-bg.hidAt:0;bg.hidAt=0;
  if(ctl.running){
    lockScreen();
    if(gap>3000||why==="frozen"){bg.note={gap:Math.max(gap,why==="frozen"?5000:0),until:now+40000};ctl.stalled=false}
    if(gap>3000||why==="frozen"||now-ctl.lastAct>15000){if(ctl.active>0)abortAll();ctl.lastAct=now}
    tickRun();
  }
  renderAll();
}
/* watchdog + clock */
function startTick(){if(ctl.tick)clrT(ctl.tick);ctl.tick=setT(tickRun,1000,true);ctl.tickN=0;ctl.runStart=ctl.runStart||Date.now()}
function stopTick(){if(ctl.tick){clrT(ctl.tick);ctl.tick=null}if(ctl.runStart){ctl.elapsed+=Date.now()-ctl.runStart;ctl.runStart=0}saveRun();renderTime()}
function saveRun(){try{kvPut("runstat",{elapsed:ctl.elapsed+(ctl.runStart?Date.now()-ctl.runStart:0),ts:Date.now()})}catch(e){}}
function tickRun(){
  if(!ctl.running)return;
  var now=Date.now();ctl.tickN++;
  if(bg.lastTick&&now-bg.lastTick>6000&&!document.hidden){bg.lastTick=now;onResume("frozen");return}   // timers were starved: the page was frozen
  bg.lastTick=now;
  // watchdog: nothing happened for STALL_MS while work is in flight -> abort the hung requests, they retry by themselves
  if(!ctl.stop&&ctl.active>0&&now-ctl.lastAct>STALL_MS){ctl.stalled=true;abortAll();ctl.lastAct=now;renderStatus()}
  // self-heal: if workers died while there is still work, start new ones
  if(!ctl.stop&&ctl.st&&!ctl.st.quota&&!ctl.st.offline&&!ctl.st.fatal&&!ctl.st.plimit&&ctl.queue.length){var want=Math.min(workerTarget(),ctl.queue.length+ctl.active);while(ctl.workers<want)spawn(ctl.st)}
  if(ctl.tickN%10===0)saveRun();
  renderTime();
}
function noteDone(){var n=Date.now();ctl.samples.push(n);if(ctl.samples.length>400)ctl.samples.splice(0,ctl.samples.length-400);ctl.lastAct=n;ctl.stalled=false}
function fmtDur(ms){var s=Math.max(0,Math.round(ms/1000)),hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60,p=function(n){return String(n).padStart(2,"0")};return hh?hh+":"+p(mm)+":"+p(ss):mm+":"+p(ss)}
function runElapsed(){return ctl.elapsed+(ctl.runStart?Date.now()-ctl.runStart:0)}
function speedNow(){
  if(!ctl.running||!ctl.runStart)return 0;
  var now=Date.now(),win=120000,from=now-win,n=0,first=now;
  for(var i=ctl.samples.length-1;i>=0;i--){if(ctl.samples[i]<from)break;n++;first=ctl.samples[i]}
  if(n<3)return ctl.rate||0;
  var span=Math.max(5000,Math.min(win,now-Math.max(ctl.runStart,first-0)));
  var raw=n/span*60000;ctl.rate=ctl.rate?0.7*ctl.rate+0.3*raw:raw;return ctl.rate;
}
function bgText(){return bg.note&&Date.now()<bg.note.until?t("status_bg",{t:fmtDur(bg.note.gap)}):""}
function timeText(){
  if(!ctl.total&&!ctl.elapsed)return "";
  var sp=speedNow(),left=ctl.queue.length+(ctl.running?ctl.active:0),s=t("time_elapsed",{t:fmtDur(runElapsed())});
  if(ctl.running){
    s+=" · "+(sp>0?t("time_speed",{n:sp>=10?Math.round(sp):sp.toFixed(1)})+" · "+(left?t("time_left",{t:fmtDur(left/sp*60000)}):""):t("time_calc"));
  }
  return s.replace(/ · $/,"");
}
function quotaText(){
  if(!ctl.calls)return "";
  var live=keys.filter(keyAlive),g=live.length?Math.round(live.reduce(function(s,k){return s+(k.gap||PACE_MS)},0)/live.length/100)/10:0,done=Math.max(1,ctl.done-ctl.failed);
  var s=t("q_line",{c:ctl.calls,p:(ctl.calls/done).toFixed(1),r:ctl.n429,g:g});
  if(ctl.running&&ctl.last429&&Date.now()-ctl.last429<20000)s+=" · "+t("q_wait");
  return s;
}
function renderTime(){var qe=$("qLine");if(qe){var qt=quotaText();qe.textContent=qt;qe.hidden=!qt}var bt=bgText(),be=$("bgNote");if(be){be.textContent=bt;be.hidden=!bt}var s=timeText();["timeLine","rTime"].forEach(function(id){var el=$(id);if(el){el.textContent=s;el.hidden=!s}})}
function pause(){if(ctl.running){ctl.stop=true;setReason("pausing")}}
function worker(st){
  function next(){
    if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit)return Promise.resolve();
    var q=ctl.queue.shift();
    if(!q)return Promise.resolve();
    ctl.active++;
    return processOne(q).then(function(){ctl.active--;ctl.done++;noteDone();progress();return next()},function(e){
      ctl.active--;
      var m=e&&e.message;
      if(m==="QUOTA_ALL"){st.quota=true;ctl.queue.unshift(q);return}
      if(m==="PLATFORM_LIMIT"){st.plimit=true;ctl.queue.unshift(q);return}
      if(m==="stopped"){ctl.queue.unshift(q);return}
      if(m==="OFFLINE"){st.offline=true;ctl.stop=true;ctl.queue.unshift(q);return}
      if(m==="model_404"){st.fatal=true;ctl.stop=true;ctl.queue.unshift(q);banner(t("err_model_404"),"m404",true);return}
      return failItem(q,m||"error").then(function(){ctl.failed++;ctl.done++;noteDone();progress();return next()});
    });
  }
  return next();
}
function failItem(q,msg){
  var ex=items.get(nameIdx.get(q.key))||items.get("p:"+q.key);
  if(ex&&ex.status==="done")return Promise.resolve();   // never overwrite a finished result with a failure
  var it={hash:ex?ex.hash:"p:"+q.key,name:q.file.name,names:ex&&ex.names?ex.names:[q.file.name],size:q.file.size,status:"failed",title:"",description:"",keywords:[],category:"",error:String(msg).slice(0,60),flags:[],ts:Date.now()};
  return putItem(it);
}
var prepBusy=0,prepWait=[];
function prepAcquire(){return new Promise(function(res){if(prepBusy<PREP_SLOTS){prepBusy++;res()}else prepWait.push(res)})}
function prepRelease(){var n=prepWait.shift();if(n)n();else prepBusy--}
function processOne(q){
  var file=q.file,buf,hash,rel=false,release=function(){if(!rel){rel=true;prepRelease()}};
  return prepAcquire().then(function(){return file.arrayBuffer()}).then(function(b){buf=b;return hashBuf(b)}).then(function(hs){
    hash=hs;
    var ex=items.get(hash);
    if(ex&&ex.status==="done"){release();return alias(ex,file)}
    if(ctl.inflight.has(hash)){release();return ctl.inflight.get(hash).then(function(){var e2=items.get(hash);if(e2&&e2.status==="done")return alias(e2,file)},function(){throw new Error("dup_failed")})}
    var pr=analyse(file,buf,hash,release);
    ctl.inflight.set(hash,pr);
    var done=function(){ctl.inflight.delete(hash)};
    pr.then(done,done);
    return pr;
  }).catch(function(e){release();throw e});
}
function alias(ex,file){
  if(ex.names.indexOf(file.name)<0){
    ex.names.push(file.name);nameIdx.set(file.name+"|"+file.size,ex.hash);
    ctl.dups++;
    // remove the pending stub for this name, if any
    var stub=items.get("p:"+file.name+"|"+file.size);if(stub)delItems([stub.hash]);
    return putItem(ex);
  }
  return Promise.resolve();
}
function promptMore(r,n){
  return "You are a stock-photo keyword editor for "+PLATFORM.name+". Look at the image carefully. Title: "+r.title+"\nDescription: "+r.description+"\nThings already confirmed as visible: "+JSON.stringify((r.evid||[]).slice(0,60))+"\nKeywords already chosen (do not repeat them, no plural or singular twins, no reordered phrases): "+JSON.stringify(r.keywords)+"\nTask: find "+n+" MORE keywords, each a DIFFERENT real visible thing, never a synonym or rewording of a chosen keyword. Check these areas in this order and add only what is clearly there and not yet covered: (1) the person: age group, hair style, hair colour, visible make-up, jewellery and each accessory, and every garment with its colour, material, pattern, neckline, sleeves and fit; (2) pose, expression and visible action; (3) every object and prop; (4) background, place, light and composition when they describe the image; (5) a commercial use or concept only if the image truly shows it. Prefer specific 2 to 3 word phrases such as item plus colour or material (for example gold hoop earrings, ribbed white top). Return JSON with \"visible_elements\" (the new things you found) and \"keywords\" (the same new things as English keywords or short phrases, max 3 words, most important first). Forbidden: brand names, people names, race, ethnicity, nationality, religion, age in years, health, personality, body-part lists, mood or abstract words, style or fashion synonyms (style, wear, apparel, look), generic filler (photo, image, stock, focus, expression, gaze, pose, contrast, texture, colour on its own), guesses, and anything not in the image. If fewer than "+n+" real ones exist, return fewer. Never invent.";
}
function callMeta(kind,j){var c=j&&j.candidates&&j.candidates[0],u=j&&j.usageMetadata||{};return {kind:kind,model:prefs.model||DEFAULT_MODEL,finish:c&&c.finishReason||"",promptTok:u.promptTokenCount||0,outTok:u.candidatesTokenCount||0,thoughtTok:u.thoughtsTokenCount||0,total:u.totalTokenCount||0}}
function topUp(b64,r,round){
  if(r.keywords.length>=KW_TARGET||round>=TOPUP_MAX)return Promise.resolve(r);
  var need=PLATFORM.kwMax-r.keywords.length;
  ctl.topups++;return callModel(b64,promptMore(r,need+15),KW_SCHEMA).then(function(j){
    r.calls=(r.calls||[]).concat([callMeta("topup",j)]);
    var o=modelText(j),more=Array.isArray(o.keywords)?o.keywords:[];
    var ve=Array.isArray(o.visible_elements)?o.visible_elements.map(function(x){return String(x)}).slice(0,60):[];var m=reviewLocal({image_type:r.imageType,title:r.title,description:r.description,category:r.category,evid:(r.evid||[]).concat(ve),keywords:r.keywords.concat(more)});m.evid=(r.evid||[]).concat(ve);m.calls=r.calls;m.stages=(r.stages||[]).concat([m.diag]);m.diag0=r.diag0;
    m.flags=r.flags.concat(m.flags.filter(function(f){return r.flags.indexOf(f)<0}));
    if(m.keywords.length<=r.keywords.length)return r;
    return topUp(b64,m,round+1);
  }).catch(function(e){if(e.message==="OFFLINE"||e.message==="QUOTA_ALL"||e.message==="stopped")throw e;return r});
}
function analyse(file,buf,hash,release){
  var b64,th={};
  return prepare(file,buf,th).then(function(x){b64=x;buf=null;if(release)release();return counterTake().then(function(ok){if(!ok)throw new Error("PLATFORM_LIMIT");return callModel(b64,promptMain())})},function(e){if(release)release();throw e}).then(function(j){
    var raw=modelText(j),r=reviewLocal(raw);
    r.calls=[callMeta("main",j)];r.raw={keywords:(raw.keywords||[]).length,visible:(raw.visible_elements||[]).length,concepts:(raw.concepts||[]).length,titleLen:String(raw.title||"").length,descLen:String(raw.description||"").length,type:raw.image_type||""};r.diag0=r.diag;r.stages=[r.diag];
    return r;
  }).then(function(r){
    return topUp(b64,r,0);
  }).then(function(r){
    if(!prefs.reviewAI||r.flags.indexOf("kw")>=0)return r;
    return callModel(b64,promptReview({description:r.description,keywords:r.keywords,category:r.category})).then(function(j3){
      var r3=reviewLocal(Object.assign({image_type:r.imageType,title:r.title},modelText(j3)));
      return r3.keywords.length>=PLATFORM.kwMin?r3:r;
    }).catch(function(e){if(e.message==="OFFLINE"||e.message==="QUOTA_ALL"||e.message==="stopped")throw e;return r});
  }).then(function(r){
    b64=null;
    if(r.flags.indexOf("desc")>=0)throw new Error("few_keywords");
    var stub=items.get("p:"+file.name+"|"+file.size),old=items.get(nameIdx.get(file.name+"|"+file.size));
    var names=[file.name];
    if(stub){delItems([stub.hash])}
    if(old&&old.hash!==hash&&old.names){names=old.names.slice();if(names.indexOf(file.name)<0)names.push(file.name);if(old.status==="failed"||old.hash.indexOf("legacy:")===0||old.hash[0]==="p")delItems([old.hash])}
    var it={hash:hash,name:file.name,names:names,size:file.size,status:"done",title:r.title,description:r.description,keywords:r.keywords,category:r.category,imageType:r.imageType,error:"",flags:r.flags.filter(function(f){return f!=="kw"&&f!=="desc"}),diag:{n:file.name,kw:r.keywords.slice(),model:prefs.model||DEFAULT_MODEL,calls:r.calls||[],raw:r.raw||null,stages:r.stages||[],final:r.keywords.length},ts:Date.now(),edited:false};
    var thb=th.thumb||(old&&old.thumb)||(items.get(hash)&&items.get(hash).thumb);if(thb)it.thumb=thb;
    return putItem(it);
  });
}
function progress(){
  var pct=ctl.total?Math.round(ctl.done/ctl.total*100):0;
  $("bar").firstChild.style.width=pct+"%";
  renderStatsSoon();renderStatus();renderListSoon();
}

/* ================= rendering ================= */
var fState={status:"all",sort:"new",q:"",shown:40},sel=new Set(),view="home";
function counts(){
  var c={total:0,done:0,failed:0,pending:0,dups:0,review:0};
  items.forEach(function(it){
    c.total++;
    if(it.status==="done"){c.done++;c.dups+=Math.max(0,(it.names||[]).length-1);if(it.flags&&it.flags.length)c.review++}
    else if(it.status==="failed")c.failed++;else c.pending++;
  });
  return c;
}
function renderStats(){
  var c=counts(),el=$("stats");el.textContent="";
  [["stat_total",c.total],["stat_done",c.done],["stat_failed",c.failed],["stat_pending",ctl.queue.length||c.pending],["stat_dups",c.dups],["stat_keys",keys.filter(keyAlive).length]].forEach(function(x){
    el.append(h("div",{class:"stat"},h("b",{text:String(x[1])}),h("span",{text:t(x[0])})));
  });
  var rp=$("rProg");if(rp){var pend=ctl.queue.length||c.pending,fin=c.done+c.failed,tot=Math.max(c.total,fin+pend);rp.querySelector("i").style.width=(tot?Math.round(fin/tot*100):0)+"%";$("rCounts").textContent="";[["stat_total",tot],["stat_done",c.done],["stat_pending",pend],["stat_failed",c.failed]].forEach(function(x){$("rCounts").append(h("span",{},h("b",{text:String(x[1])})," "+t(x[0])))});rp.hidden=!tot;document.documentElement.style.setProperty("--hh",document.querySelector("header").offsetHeight+"px")}
  $("bStart").disabled=ctl.running||!ctl.queue.length;
  $("bPause").disabled=!ctl.running;
  $("bPick").disabled=ctl.running;
  $("bRetry").disabled=ctl.running||!c.failed;
  $("bRetry").textContent=t("btn_retry_failed")+(c.failed?" ("+c.failed+")":"");
  $("bStart").textContent=(ctl.reason==="paused"||ctl.reason==="quota"||ctl.reason==="offline")?t("btn_resume"):t("btn_start");
}
var renderStatsSoon=throttle(renderStats,250);
function renderStatus(){
  var m={running:"status_running",pausing:"status_pausing",paused:"status_paused",offline:"status_offline",quota:"status_quota",plimit:"status_plimit",finished:"status_finished","":"status_ready"}[ctl.reason||""]||"status_ready";
  var left=ctl.queue.length,s=t(m,{done:ctl.done,total:ctl.total,failed:ctl.failed,left:left,l:cnt.limit,reset:resetText(),time:new Date(Date.now()+msToPacificMidnight()).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  if(ctl.stalled&&ctl.running)s=t("status_stalled");
  var el=$("status");el.textContent=s+(ctl.total?"  ("+ctl.done+"/"+ctl.total+(ctl.failed?", "+ctl.failed+" ✗":"")+")":"");
  renderTime();
  el.className="muted "+(ctl.reason==="quota"||ctl.reason==="offline"||ctl.reason==="plimit"?"bad":ctl.reason==="finished"?"ok":"");
}
function flagText(it){return (it.flags||[]).map(function(f){return t("flag_"+f)}).join(" · ")}
function filtered(){
  var q=fState.q.trim().toLowerCase(),arr=[];
  items.forEach(function(it){
    var st=fState.status;
    if(st==="done"&&it.status!=="done")return;
    if(st==="failed"&&it.status!=="failed")return;
    if(st==="pending"&&it.status!=="pending")return;
    if(st==="review"&&!(it.status==="done"&&validate(it).length))return;
    if(q){var hay=((it.names||[]).join(" ")+" "+it.title+" "+it.description+" "+(it.keywords||[]).join(" ")).toLowerCase();if(hay.indexOf(q)<0)return}
    arr.push(it);
  });
  if(fState.sort==="name")arr.sort(function(a,b){return a.name<b.name?-1:a.name>b.name?1:0});
  else if(fState.sort==="old")arr.sort(function(a,b){return a.ts-b.ts});
  else arr.sort(function(a,b){return b.ts-a.ts});
  return arr;
}
function validate(it){
  var p=[];
  if(!it.description||it.description.length>prefs.descMax||it.description.split(" ").length<5)p.push("desc");
  if(!it.keywords||it.keywords.length<PLATFORM.kwMin||it.keywords.length>PLATFORM.kwMax)p.push("kw");
  if(SS_CATS.indexOf(it.category)<0)p.push("cat");
  return p;
}
function renderList(){
  thumbUrls.forEach(function(u){URL.revokeObjectURL(u)});thumbUrls=[];
  var list=$("list"),arr=filtered();list.textContent="";
  if(!arr.length){list.append(h("p",{class:"muted",text:t("no_results")}))}
  arr.slice(0,fState.shown).forEach(function(it){list.append(card(it))});
  $("bMore").hidden=arr.length<=fState.shown;
  $("bMore").textContent=t("btn_more")+" ("+(arr.length-fState.shown)+")";
  $("selInfo").textContent=t("sel_info",{n:sel.size,total:arr.length});
  renderExportInfo();
}
var renderListSoon=throttle(function(){if(view==="results")renderList()},500);
function card(it){
  var st=it.status==="done"?h("span",{class:"chip ok",text:t("chip_done")}):it.status==="failed"?h("span",{class:"chip bad",text:t("chip_failed")}):h("span",{class:"chip",text:t("chip_pending")});
  var cb=h("input",{type:"checkbox",class:"sel","aria-label":t("btn_select_all")});cb.checked=sel.has(it.hash);
  cb.addEventListener("change",function(){if(cb.checked)sel.add(it.hash);else sel.delete(it.hash);$("selInfo").textContent=t("sel_info",{n:sel.size,total:filtered().length});renderExportInfo()});
  var probs=it.status==="done"?validate(it):[];
  var nkw=(it.keywords||[]).length,short=it.status==="done"&&nkw<PLATFORM.kwMax;var dgs=it.diag&&it.diag.stages&&it.diag.stages.length?it.diag.stages[it.diag.stages.length-1]:null;
  var th=null;if(it.thumb instanceof Blob){var u=URL.createObjectURL(it.thumb);thumbUrls.push(u);th=h("img",{class:"thumb",src:u,alt:(it.name||""),width:84,height:84,loading:"lazy",decoding:"async"})}else th=h("div",{class:"thumb ph","aria-hidden":"true",text:"\u25A3"});
  var d=h("div",{class:"item"},
    h("div",{class:"row"},cb,h("span",{class:"fn grow",text:(it.names||[it.name]).join("  |  ")}),st),
    it.status==="done"?h("div",{class:"cbody"},th,h("div",{class:"txt"},
      it.title?h("div",{class:"muted en",text:it.title}):null,
      h("div",{class:"ds en",text:it.description}),
      h("div",{class:"kw en",text:(it.category||"-")+" | "+nkw+" "+t("lbl_keywords_short")+" | "+it.description.length+" "+t("lbl_chars")}),
      short?h("div",{class:"chip warn short",text:t("kw_short",{n:nkw})}):null,
      (short&&dgs)?h("div",{class:"muted small",text:t("kw_reason",{r:dgs.in,u:dgs.unsup,s:dgs.sens+dgs.brand,g:dgs.generic+dgs.len,d:dgs.dup})}):null,
      h("div",{class:"kw en",text:(it.keywords||[]).join(", ")}),
      (probs.length||(it.flags&&it.flags.length))?h("div",{class:"chip warn",text:probs.map(function(f){return t("prob_"+f)}).concat((it.flags||[]).map(function(f){return t("flag_"+f)})).join(" · ")}):null
    )):(it.status==="failed"?h("div",{class:"muted bad",text:t("err_"+(it.error||"generic"))==="err_"+(it.error||"generic")?t("err_generic"):t("err_"+it.error)}):h("div",{class:"muted",text:t("pending_hint")})),
    h("div",{class:"row"},
      it.status==="done"?h("button",{class:"sm",text:t("btn_copy_one"),onclick:function(){copyText(fmtItem(it),t("copied_one"))}}):null,
      it.status==="done"?h("button",{class:"sm",text:t("btn_edit"),onclick:function(){editDialog(it)}}):null,
      h("button",{class:"sm danger",text:t("btn_delete"),onclick:function(){confirmBox(t("confirm_delete",{n:1}),function(){sel.delete(it.hash);delItems([it.hash]);renderAll()})}})
    ));
  return d;
}
function fmtItem(it){return (it.names||[it.name])[0]+"\nDescription: "+it.description+"\nKeywords: "+it.keywords.join(", ")+"\nCategory: "+it.category}
function renderKeys(){
  var el=$("keyList");el.textContent="";
  if(!keys.length)el.append(h("p",{class:"muted",text:t("keys_none")}));
  keys.forEach(function(k){
    refreshKeyDay(k);
    var stx=k.status==="invalid"?[t("key_invalid"),"bad"]:k.exDay===pacificDay()?[t("key_exhausted"),"bad"]:k.until>Date.now()?[t("key_cooldown"),"warn"]:k.status==="ok"?[t("key_ok"),"ok"]:[t("key_untested"),""];
    el.append(h("div",{class:"keyrow"},h("code",{text:mask(k.key)}),h("span",{class:"chip "+stx[1],text:stx[0]}),h("span",{class:"muted grow",text:t("key_used",{n:k.used})}),
      h("button",{class:"sm danger",text:t("btn_remove"),onclick:function(){keys=keys.filter(function(x){return x!==k});saveKeys();renderKeys();renderStats()}})));
  });
  renderStatsSoon();
}
function cleanModels(){
  if(prefs.model&&DEPRECATED_MODEL.test(prefs.model))prefs.model="";
  prefs.models=(prefs.models||[]).filter(function(m){return !DEPRECATED_MODEL.test(m)});
  if(!prefs.model&&prefs.models.length)prefs.model=prefs.models[0];
}
function renderModels(){cleanModels();fillSelect($("sModel"),(prefs.models.length?prefs.models:[prefs.model||DEFAULT_MODEL]).map(function(m){return [m,m]}),prefs.model)}
function renderSettings(){
  $("sLang").value=lang;$("sTheme").value=prefs.theme;$("sPar").value=prefs.parallel;$("sDescMax").value=prefs.descMax;$("sReview").checked=!!prefs.reviewAI;renderModels();renderKeys();
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){
    $("storeInfo").textContent=t("storage_info",{used:Math.round((e.usage||0)/1048576),quota:Math.round((e.quota||0)/1048576)});
    if(e.quota&&e.usage/e.quota>0.9)banner(t("storage_full"),"storeFull",true);
  });
}
function renderExportInfo(){
  var mode=document.querySelector("input[name=expMode]:checked").value,rows=exportRows(mode);
  $("expInfo").textContent=t("export_info",{n:rows.ok.length,skip:rows.skip});
  $("bExport").disabled=!rows.ok.length;
  proExportNote(rows);
}
function renderAll(){renderStats();renderStatus();renderKeys();if(view==="results")renderList();if(view==="settings")renderSettings()}
function show(v){
  view=v;["home","results","settings"].forEach(function(x){$("v-"+x).hidden=x!==v;$("n"+x[0].toUpperCase()+x.slice(1)).setAttribute("aria-current",String(x===v))});
  if(v==="results"){fState.shown=40;renderList()}if(v==="settings")renderSettings();window.scrollTo(0,0);
}

/* ================= banners / dialogs ================= */
var banners={};
function banner(msg,id,err){
  if(banners[id])banners[id].remove();
  var b=h("div",{class:"b"+(err?" err":"")},h("span",{text:msg}),h("button",{class:"sm",text:"✕","aria-label":"x",onclick:function(){b.remove();delete banners[id]}}));
  banners[id]=b;$("banner").append(b);
}
function openModal(nodes){var s=$("sheet");s.textContent="";nodes.forEach(function(n){s.append(n)});$("modal").hidden=false}
function closeModal(){$("modal").hidden=true;$("sheet").textContent=""}
function confirmBox(msg,yes){
  openModal([h("p",{text:msg}),h("div",{class:"row"},h("button",{class:"danger grow",text:t("btn_yes"),onclick:function(){closeModal();yes()}}),h("button",{class:"grow",text:t("btn_cancel"),onclick:closeModal}))]);
}
function editDialog(it){
  var d=h("textarea",{class:"en"});d.value=it.description;
  var k=h("textarea",{class:"en"});k.value=it.keywords.join(", ");
  var ti=h("input",{type:"text",class:"en"});ti.value=it.title||"";
  var c=h("select",{});SS_CATS.forEach(function(x){c.append(h("option",{value:x,text:x}))});c.value=it.category||"Miscellaneous";
  var info=h("p",{class:"muted"});
  function upd(){var ks=parseKw(k.value);info.textContent=d.value.length+" "+t("lbl_chars")+" (max "+prefs.descMax+") | "+ks.length+" "+t("lbl_keywords_short")}
  d.addEventListener("input",upd);k.addEventListener("input",upd);upd();
  openModal([h("h2",{text:t("btn_edit")}),h("label",{text:t("lbl_description")}),d,h("label",{text:t("lbl_keywords")}),k,h("label",{text:t("lbl_title_internal")}),ti,h("label",{text:t("lbl_category")}),c,info,
    h("div",{class:"row"},h("button",{class:"pri grow",text:t("btn_save"),onclick:function(){
      var desc=cleanText(d.value),ks=parseKw(k.value);
      if(desc.length>prefs.descMax){info.textContent=t("edit_too_long",{max:prefs.descMax});info.className="bad";return}
      it.description=desc;it.keywords=ks;it.category=c.value;it.title=cleanText(ti.value).slice(0,100);it.edited=true;it.flags=(it.flags||[]).filter(function(f){return f!=="brand"}).concat(BRANDS.test(desc)?["brand"]:[]);
      putItem(it);closeModal();renderAll();
    }}),h("button",{class:"grow",text:t("btn_cancel"),onclick:closeModal}))]);
}
function parseKw(s){var seen={},out=[];String(s).split(/[,\n;]+/).forEach(function(x){var w=cleanText(x).toLowerCase();if(w&&w.length<=40&&!seen[w]){seen[w]=1;out.push(w)}});return out.slice(0,PLATFORM.kwMax)}
function copyText(text,okMsg){
  function fb(){var a=h("textarea",{});a.value=text;document.body.append(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok}
  var p=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(text).then(function(){return true},fb):Promise.resolve(fb());
  p.then(function(ok){banner(ok?okMsg:t("copy_fail"),"copy",!ok)});
}

/* ================= export / backup ================= */
function csvCell(s){s=String(s==null?"":s);return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function exportRows(mode){
  var src=[];
  if(mode==="sel"){sel.forEach(function(h2){var it=items.get(h2);if(it)src.push(it)})}
  else items.forEach(function(it){src.push(it)});
  var ok=[],skip=0;
  src.forEach(function(it){if(it.status!=="done")return;if(validate(it).length){skip++;return}ok.push(it)});
  return {ok:ok,skip:skip};
}
function download(name,text,mime){
  var b=new Blob([text],{type:mime}),a=h("a",{href:URL.createObjectURL(b),download:name});
  document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},5000);
}
function doExport(){
  if($("agSel")&&$("agSel").value!=="shutterstock")return doExportAgency();
  var mode=document.querySelector("input[name=expMode]:checked").value,r=exportRows(mode);
  if(!r.ok.length)return;
  var rows=[PLATFORM.csvHeader.join(",")],n=0,seenNames={},dupNames=0;
  r.ok.forEach(function(it){(it.names||[it.name]).forEach(function(nm){
    if(seenNames[nm])dupNames++;seenNames[nm]=1;
    rows.push(PLATFORM.csvRow(it,nm).map(csvCell).join(","));n++;
  })});
  // No BOM: the official header must start exactly with "Filename".
  download(PLATFORM.fileName+"-"+stamp()+".csv",rows.join("\r\n")+"\r\n","text/csv;charset=utf-8");
  banner(t("export_done",{n:n})+(dupNames?" "+t("export_dupnames",{n:dupNames}):""),"exp",false);
}
function downloadDiag(){
  var arr=[];items.forEach(function(it){arr.push({file:it.name,status:it.status,error:it.error||"",keywordsFinal:(it.keywords||[]).length,diag:it.diag||null})});
  var data={app:"stock-metadata",kind:"diagnostics",at:new Date().toISOString(),model:prefs.model||DEFAULT_MODEL,requestsThisRun:ctl.calls,rateLimitHits:ctl.n429,topups:ctl.topups,items:arr};
  download("stock-diagnostics-"+stamp()+".json",JSON.stringify(data,null,1),"application/json");
}
function backup(){
  var arr=[];items.forEach(function(it){if(it.status==="done"){var c=Object.assign({},it);delete c.thumb;arr.push(c)}});
  var data={app:"stock-metadata",v:2,at:new Date().toISOString(),items:arr};
  download("stock-backup-"+stamp()+".json",JSON.stringify(data),"application/json");
  banner(t("backup_done",{n:arr.length}),"bk",false);
}
function sanitizeItem(o){
  if(!o||typeof o!=="object")return null;
  var name=typeof o.name==="string"?o.name.replace(/[\u0000-\u001f]/g,"").slice(0,255):"";
  if(!name)return null;
  var names=Array.isArray(o.names)?o.names.filter(function(x){return typeof x==="string"&&x}).map(function(x){return x.replace(/[\u0000-\u001f]/g,"").slice(0,255)}).slice(0,50):[name];
  if(names.indexOf(name)<0)names.unshift(name);
  var kws=Array.isArray(o.keywords)?o.keywords.filter(function(x){return typeof x==="string"}).map(function(x){return cleanText(x).toLowerCase().slice(0,40)}).filter(Boolean).slice(0,50):[];
  var status=o.status==="done"?"done":"failed";
  var hash=typeof o.hash==="string"&&/^[sj]?[0-9a-f]{8,70}$|^legacy:.{1,300}$/.test(o.hash)?o.hash:null;
  if(!hash)return null;
  return {hash:hash,name:name,names:names,size:Math.max(0,+o.size||0),status:status,title:cleanText(o.title).slice(0,100),description:cleanText(o.description).slice(0,400),keywords:kws,
    category:SS_CATS.indexOf(o.category)>=0?o.category:(status==="done"?"Miscellaneous":""),error:typeof o.error==="string"?o.error.replace(/[^\w ]/g,"").slice(0,40):"",
    flags:Array.isArray(o.flags)?o.flags.filter(function(f){return f==="brand"}).slice(0,2):[],ts:+o.ts||Date.now(),edited:!!o.edited,imageType:TYPES.indexOf(o.imageType)>=0?o.imageType:"other"};
}
function restore(file){
  if(file.size>300*1048576){banner(t("restore_bad"),"rs",true);return}
  file.text().then(function(txt){
    var d;try{d=JSON.parse(txt)}catch(e){throw 0}
    var src=Array.isArray(d)?d:(d&&Array.isArray(d.items)?d.items:(d&&Array.isArray(d.results)?d.results:null));
    if(!src||src.length>200000)throw 0;
    var fresh=[],skipped=0;
    src.forEach(function(o){
      var it=sanitizeItem(o);
      if(!it&&o&&o.id&&o.name)it=fromLegacy(o);   // v12/v13 backups
      if(!it){skipped++;return}
      if(items.has(it.hash)||nameIdx.get(it.name+"|"+it.size)&&items.get(nameIdx.get(it.name+"|"+it.size)).status==="done"){return}
      fresh.push(it);
    });
    return putMany(fresh).then(function(){banner(t("restore_done",{n:fresh.length,skip:skipped})+(d&&d.keys?" "+t("restore_keys_ignored"):""),"rs",false);renderAll()});
  }).catch(function(){banner(t("restore_bad"),"rs",true)});
}

/* ================= init ================= */
function migrateLegacy(){
  // v13 stored keys + model in kv "settings" and a copy of results in localStorage. Keep the user's data.
  return kvGet("settings").then(function(s){
    var p=[];
    if(s&&typeof s.keys==="string"&&!keys.length){addKeys(s.keys);}
    if(s&&s.model&&!prefs.model){prefs.model=String(s.model);if(Array.isArray(s.models))prefs.models=s.models.map(String).slice(0,60)}
    if(s&&typeof s.keys==="string"){delete s.keys;p.push(kvPut("settings",s))}
    try{
      var raw=localStorage.getItem("sm_results");
      if(raw){
        var arr=JSON.parse(raw),fresh=[];
        arr.forEach(function(o){var it=fromLegacy(o);if(it&&!items.has(it.hash)&&!nameIdx.has(it.name+"|"+it.size))fresh.push(it)});
        if(fresh.length)p.push(putMany(fresh));
      }
      var ps=localStorage.getItem("sm_settings");
      if(ps){var o2=JSON.parse(ps);if(o2&&typeof o2.keys==="string"&&!keys.length)addKeys(o2.keys)}
      return Promise.all(p).then(function(){localStorage.removeItem("sm_results");localStorage.removeItem("sm_settings")});
    }catch(e){return Promise.all(p)}
  });
}
function wire(){
  window.SM_TXT=function(k){return t(k)};if($("bLang"))$("bLang").onclick=function(){chooseLang(lang)};
  $("nHome").onclick=function(){show("home")};$("nResults").onclick=function(){show("results")};$("nSettings").onclick=function(){show("settings")};
  $("bPick").onclick=function(){$("files").value="";$("files").click()};
  $("files").onchange=function(){onPick(this.files);this.value=""};
  $("bStart").onclick=startRun;$("bPause").onclick=pause;
  $("bRetry").onclick=function(){
    var fails=[];items.forEach(function(it){if(it.status==="failed")fails.push(it)});
    var q=[],missing=0;
    fails.forEach(function(it){var f=fileMap.get(it.name+"|"+it.size);if(f&&!ctl.queue.some(function(x){return x.key===it.name+"|"+it.size}))q.push({file:f,key:it.name+"|"+it.size});else if(!f)missing++});
    ctl.queue=ctl.queue.concat(q);ctl.total=ctl.queue.length;ctl.done=ctl.failed=0;
    if(missing)banner(t("retry_missing",{n:missing}),"retry",true);
    if(q.length)startRun();else renderAll();
  };
  $("q").oninput=function(){fState.q=this.value;fState.shown=40;renderList()};
  $("fStatus").onchange=function(){fState.status=this.value;fState.shown=40;renderList()};
  $("fSort").onchange=function(){fState.sort=this.value;renderList()};
  $("bMore").onclick=function(){fState.shown+=40;renderList()};
  $("bSelAll").onclick=function(){filtered().forEach(function(it){sel.add(it.hash)});renderList()};
  $("bSelNone").onclick=function(){sel.clear();renderList()};
  $("bCopyAll").onclick=function(){
    var arr=(sel.size?filtered().filter(function(it){return sel.has(it.hash)}):filtered()).filter(function(it){return it.status==="done"});
    if(!arr.length){banner(t("nothing_to_copy"),"copy",true);return}
    copyText(arr.map(fmtItem).join("\n\n"),t("copied_n",{n:arr.length}));
  };
  $("bDelSel").onclick=function(){
    if(!sel.size)return;
    confirmBox(t("confirm_delete",{n:sel.size}),function(){delItems(Array.from(sel));sel.clear();renderAll()});
  };
  Array.prototype.forEach.call(document.querySelectorAll("input[name=expMode]"),function(r){r.onchange=renderExportInfo});
  $("bExport").onclick=doExport;
  $("sLang").onchange=function(){setLang(this.value)};
  $("sTheme").onchange=function(){prefs.theme=this.value;applyTheme();savePrefs()};
  $("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};
  $("sDescMax").onchange=function(){prefs.descMax=Math.max(100,Math.min(200,parseInt(this.value,10)||150));this.value=prefs.descMax;savePrefs()};
  $("sModel").onchange=function(){prefs.model=this.value;savePrefs()};
  $("sReview").onchange=function(){prefs.reviewAI=this.checked;savePrefs()};
  $("bAutoModel").onclick=function(){loadModels().then(function(l){banner(t("model_ok",{m:l[0]}),"mdl",false)},function(e){banner(e.message==="no_keys"?t("err_no_keys"):t("model_fail"),"mdl",true)})};
  $("bAddKeys").onclick=function(){var r=addKeys($("keysIn").value);$("keysIn").value="";if(r.added){Promise.all(keys.filter(function(k){return k.status==="untested"}).map(testKey)).then(function(){saveKeys();renderKeys();return loadModels()}).then(function(){modelsOk=true;renderModels()},function(){})}banner(r.found?t("keys_added",{n:r.added,total:r.found}):t("keys_none_found"),"keys",!r.found)};
  $("bTestKeys").onclick=function(){
    if(!keys.length){banner(t("keys_none"),"keys",true);return}
    Promise.all(keys.map(testKey)).then(function(r){saveKeys();renderKeys();banner(t("keys_tested",{ok:r.filter(function(x){return x==="ok"}).length,total:r.length}),"keys",false);if(!prefs.models.length)loadModels().catch(function(){})});
  };
  $("bBackup").onclick=backup;$("bDiag").onclick=downloadDiag;
  $("bRestore").onclick=function(){$("restoreFile").value="";$("restoreFile").click()};
  $("restoreFile").onchange=function(){if(this.files[0])restore(this.files[0])};
  $("bWipe").onclick=function(){
    confirmBox(t("confirm_wipe"),function(){
      delItems(Array.from(items.keys()));sel.clear();keys=[];saveKeys();ctl.queue=[];ctl.total=ctl.done=ctl.failed=0;renderAll();
    });
  };
  window.addEventListener("online",function(){$("netdot").className="";$("netdot").title=t("net_on");if(ctl.reason==="offline")startRun()});
  window.addEventListener("offline",function(){$("netdot").className="off";$("netdot").title=t("net_off")});
  document.addEventListener("visibilitychange",function(){if(document.hidden){onHidden();return}onResume("visible")});
  window.addEventListener("pageshow",function(e){if(e.persisted)onResume("frozen")});
  document.addEventListener("resume",function(){onResume("frozen")});
  document.addEventListener("freeze",function(){onHidden()});
  if(window.matchMedia)try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyTheme)}catch(e){}
}
function setLang(l){lang=LOCALES[l]?l:"en";prefs.lang=lang;savePrefs();applyLang()}
function chooseLang(pre){
  var box=$("langBtns");box.textContent="";
  LANGS.forEach(function(L){box.append(h("button",{lang:L[0],dir:L[2],class:L[0]===pre?"pri":"",text:L[1],onclick:function(){$("overlay").hidden=true;setLang(L[0])}}))});
  $("overlay").hidden=false;
}

/* ================= agency exports (free for everyone) ================= */
function agOpts(){return {noExt:!!($("agNoExt")&&$("agNoExt").checked)}}
function proExportNote(rows){
  var ag=$("agSel").value,n=$("agNote"),ext=$("agExtRow");if(!n)return;
  ext.hidden=ag!=="vecteezy";
  var msg="";
  if(ag==="freepik")msg=t("ag_freepik_note");
  if(ag==="adobe"&&rows.ok.length){var f=buildAgencyFiles("adobe",rows.ok,agOpts());if(f.length>1)msg=t("ag_split",{n:f.length})}
  n.textContent=msg;
}
function doExportAgency(){
  var mode=document.querySelector("input[name=expMode]:checked").value,r=exportRows(mode),ag=$("agSel").value;
  if(!r.ok.length)return;
  var files=buildAgencyFiles(ag,r.ok,agOpts()),n=0;
  files.forEach(function(f,i){n+=f.rows;setTimeout(function(){download(f.name,f.text,"text/csv;charset=utf-8")},i*700)});
  var longN=0;if(ag==="adobe")r.ok.forEach(function(it){(it.names||[it.name]).forEach(function(nm){if(nm.length>30)longN++})});
  banner(t("export_done_files",{f:files.length,n:n})+(longN?" "+t("ag_long_names",{n:longN}):""),"exp",false);
}

/* ================= platform daily counter =================
   Counts photos (not keys). Sends only {n}. The Worker keys the count on a day-salted hash of the visitor IP.
   Gemini keys never leave the browser. If the Worker is not connected or unreachable, a per-device counter is used. */
var cnt={mode:COUNTER_URL?"server":"local",limit:DAILY_LIMIT,used:0,resetSec:0,credit:0,fallback:false,lastErr:0};
function utcDay(){return new Date().toISOString().slice(0,10)}
function secToUtcMidnight(){var n=new Date();return Math.max(60,Math.round((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1)-n.getTime())/1000))}
function localCount(){var o=null;try{o=JSON.parse(localStorage.getItem("sm_cnt")||"null")}catch(e){}if(!o||o.day!==utcDay())o={day:utcDay(),n:0};return o}
function localTake(n){
  var o=localCount();
  if(o.n+n>cnt.limit){n=Math.max(0,cnt.limit-o.n);if(!n){cnt.used=o.n;cnt.resetSec=secToUtcMidnight();return {ok:false,got:0}}}
  o.n+=n;try{localStorage.setItem("sm_cnt",JSON.stringify(o))}catch(e){}
  cnt.used=o.n;cnt.resetSec=secToUtcMidnight();return {ok:true,got:n};
}
function serverTake(n){
  var ac=typeof AbortController==="function"?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},8000);
  return fetch(COUNTER_URL.replace(/\/+$/,"")+"/use",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({n:n}),cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:ac?ac.signal:undefined}).then(function(r){
    clearTimeout(tm);
    return r.json().then(function(j){
      if(j&&typeof j.limit==="number"){cnt.limit=j.limit;cnt.used=j.used|0;cnt.resetSec=j.resetSec|0}
      if(r.status===200&&j&&j.ok)return {ok:true,got:j.got|0};
      if(r.status===429)return {ok:false,got:0};
      throw new Error("counter_"+r.status);
    });
  },function(e){clearTimeout(tm);throw e});
}
/* returns a promise: true = one photo allowed, false = platform limit reached */
var cntBusy=null;
function counterTake(){
  if(cnt.credit>0){cnt.credit--;return Promise.resolve(true)}
  if(cntBusy)return cntBusy.then(function(){return counterTake()});
  var want=Math.max(1,Math.min(25,ctl.queue.length+1)),pr;
  if(cnt.mode==="server"&&Date.now()-cnt.lastErr>60000){
    pr=serverTake(want).catch(function(){cnt.lastErr=Date.now();cnt.fallback=true;renderCounter();return localTake(want)});
  }else{if(cnt.mode==="server")cnt.fallback=true;pr=Promise.resolve(localTake(want))}
  cntBusy=pr.then(function(r){cntBusy=null;renderCounter();if(r.ok&&r.got>0){cnt.credit+=r.got-1;return true}return false},function(){cntBusy=null;return true});
  return cntBusy;
}
function renderCounter(){
  var el=$("dailyLine");if(!el)return;
  el.textContent=t("daily_used",{u:cnt.used,l:cnt.limit})+(cnt.fallback?" · "+t("counter_fallback"):"");
  el.hidden=!(cnt.used>0||cnt.fallback);
}
function resetText(){var sec=cnt.resetSec||secToUtcMidnight();return fmtDur(sec*1000)}

function init(){
  wire();
  var early={};try{early=JSON.parse(localStorage.getItem("sm_prefs")||"{}")}catch(e){}
  if(early.theme)prefs.theme=early.theme;
  try{var ql=new URLSearchParams(location.search).get("lang");if(ql&&LOCALES[ql]){early.lang=ql;localStorage.setItem("sm_prefs",JSON.stringify({lang:ql,theme:early.theme||"auto"}))}}catch(e){}
  if(early.lang&&LOCALES[early.lang]){lang=early.lang;prefs.lang=lang}
  applyTheme();
  if(!prefs.lang)lang="en";   // English is the default; the visitor can change it with the globe button or in Settings
  applyLang();show("home");
  if(location.protocol==="file:"||location.protocol==="content:"||location.protocol==="blob:")banner(t("store_warn_file"),"origin",false);
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  openDB().then(function(ok){
    if(!ok){banner(t("storage_fail"),"storeErr",true);return}
    return Promise.all([kvGet("prefs"),kvGet("keys"),loadItems(),kvGet("runstat")]).then(function(r){
      if(r[3]&&r[3].elapsed>0){var pn=0;items.forEach(function(it){if(it.status==="pending")pn++});if(pn){ctl.elapsed=r[3].elapsed;restoredRun=true}}
      if(r[0]&&typeof r[0]==="object"){
        ["theme","parallel","model","reviewAI","descMax"].forEach(function(k){if(r[0][k]!=null)prefs[k]=r[0][k]});
        if(Array.isArray(r[0].models))prefs.models=r[0].models.map(String).slice(0,60);
        if(r[0].lang&&LOCALES[r[0].lang])prefs.lang=r[0].lang;
      }
      if(Array.isArray(r[1]))keys=r[1].filter(function(k){return k&&KEYRE.test(k.key)}).map(function(k){return {key:k.key,status:k.status||"untested",exDay:k.exDay||"",until:0,used:k.used||0,usedDay:k.usedDay||pacificDay(),fail:0}});
      return migrateLegacy();
    });
  }).then(function(){
    applyTheme();
    if(prefs.lang&&LOCALES[prefs.lang]){lang=prefs.lang;applyLang()}
    else{lang="en";applyLang()}
    var pend=0;items.forEach(function(it){if(it.status==="pending")pend++});
    if(pend)$("pickInfo").textContent=t("pending_restored",{n:pend});
    savePrefs();renderAll();
  });
  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){navigator.serviceWorker.register("sw.js").catch(function(){})}
}
function boot(){init();wirePro()}
function wirePro(){var s=$("agSel");if(!s)return;s.onchange=renderExportInfo;$("agNoExt").onchange=renderExportInfo;
  Array.prototype.forEach.call(document.querySelectorAll("input[name=expMode]"),function(r){r.addEventListener("change",renderExportInfo)});
  $("lAg").textContent=t("ag_label");$("lAgExt").textContent=t("ag_vec_ext");renderExportInfo()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
