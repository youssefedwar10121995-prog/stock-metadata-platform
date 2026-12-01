/* Google AdSense loader, shared by the app and the content pages.
   With no publisher ID in the build (CFG.pub empty) this file does nothing: no ad script, no cookies, no consent banner, no request to Google.
   With a publisher ID: the ad script loads only after the visitor presses Accept. Declining loads nothing. */
(function(){
  var CFG=/*ADSCFG*/{pub:"",auto:false,slots:{}};
  var KEY="sm_consent",loaded=false,T=function(k){return typeof window.SM_TXT==="function"?window.SM_TXT(k):k};
  var PUB=/^ca-pub-[0-9]{16}$/.test(CFG.pub||"")?CFG.pub:"";
  function get(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,JSON.stringify({ads:!!v,ts:Date.now()}))}catch(e){}}
  function el(tag,attrs,text){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;return e}
  function slots(){return Array.prototype.slice.call(document.querySelectorAll(".adslot[data-slot]"))}
  function fill(){
    slots().forEach(function(box){
      if(box.getAttribute("data-filled")||box.parentElement.closest("[hidden]"))return;
      var id=(CFG.slots||{})[box.getAttribute("data-slot")];
      if(!/^[0-9]{6,20}$/.test(id||""))return;           // no manual slot id configured: leave the space collapsed (Auto Ads, if enabled, place themselves)
      var lab=el("div",{"class":"adlabel"},T("ad_label"));
      var ins=el("ins",{"class":"adsbygoogle","style":"display:block","data-ad-client":PUB,"data-ad-slot":id,"data-ad-format":"auto","data-full-width-responsive":"true"});
      box.textContent="";box.appendChild(lab);box.appendChild(ins);box.hidden=false;box.setAttribute("data-filled","1");
      try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}
    });
  }
  function load(){
    if(loaded||!PUB)return;loaded=true;
    var s=el("script",{async:"",crossorigin:"anonymous",src:"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+PUB});
    s.onload=function(){fill()};document.head.appendChild(s);
    if(CFG.auto){try{(window.adsbygoogle=window.adsbygoogle||[]).push({google_ad_client:PUB,enable_page_level_ads:true})}catch(e){}}
  }
  var bar=null;
  function closeBar(){if(bar){bar.remove();bar=null}}
  function ask(){
    closeBar();
    bar=el("div",{id:"consent",role:"dialog","aria-live":"polite","class":"consent"});
    bar.appendChild(el("p",{"class":"ctext"},T("consent_text")));
    var row=el("div",{"class":"crow"});
    var yes=el("button",{type:"button","class":"cbtn pri"},T("consent_accept")),no=el("button",{type:"button","class":"cbtn"},T("consent_decline"));
    yes.onclick=function(){set(true);closeBar();load()};
    no.onclick=function(){set(false);closeBar()};
    row.appendChild(yes);row.appendChild(no);bar.appendChild(row);document.body.appendChild(bar);
  }
  function init(){
    var mg=document.getElementById("fAds");
    if(!PUB){if(mg)mg.hidden=true;return}                // ads not configured: nothing to consent to
    if(mg){mg.hidden=false;mg.onclick=function(e){e.preventDefault();ask()}}
    var c=get();
    if(c&&c.ads===true)load();else if(!c)ask();
  }
  window.SMAds={fill:function(){if(loaded)fill()},relabel:function(){if(bar)ask()},enabled:!!PUB,loaded:function(){return loaded}};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
