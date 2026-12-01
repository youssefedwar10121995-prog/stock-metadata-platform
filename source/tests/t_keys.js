const C=require('./cdp');
const URL_=process.argv[2]||'https://youssefedwar10121995-prog.github.io/stock-metadata/';
(async()=>{const b=await C.start(require('path').resolve(__dirname,'../dist/plain.html'),8127,9446,[390,844]);
const K1='AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q',K2='AIzaSyZ9y8X7w6V5u4T3s2R1q0P9o8N7m6L5k4J';
const K3='AQ.Ab8RN6Kq1w2E3r4T5y6U7i8O9p0A1s2D3f4G5h6J7k8L9z0X',K4='AQ.Ab8RN6Zx9c8V7b6N5m4Q3w2E1r0T9y8U7i6O5p4A3s2D1f0G';
const cases={mixed:K1+'\n'+K3,twoAQ:K3+'\n'+K4,aqComma:K3+', '+K4,aqRlm:K3+'\u200f\n'+K4,aqDot:K3+'.\n'+K4+'.',aqQuoted:'"'+K3+'" "'+K1+'"',newline:K1+'\n'+K2,crlf:K1+'\r\n'+K2,space:K1+' '+K2,comma:K1+','+K2,arcomma:K1+'،'+K2,semicolon:K1+';'+K2,nosep:K1+K2,tab:K1+'\t'+K2,nbsp:K1+'\u00a0'+K2,zwsp:K1+'\u200b'+K2,rlm:K1+'\u200f\n'+K2,quotes:'"'+K1+'","'+K2+'"',labels:'key1: '+K1+'\nkey2: '+K2,dup:K1+'\n'+K1+'\n'+K2,trailing:K1+'.\n'+K2+'.',bullets:'1) '+K1+'\n2) '+K2};
await b.send('Page.navigate',{url:URL_});await b.sleep(3000);
await b.ev(`document.querySelector('#langBtns button[lang=en]')&&document.querySelector('#langBtns button[lang=en]').click();1`);
for(const [n,t] of Object.entries(cases)){
 await b.ev(`keys.length=0;saveKeys();renderKeys();1`);
 const r=await b.ev(`(function(){var r=addKeys(${JSON.stringify(t)});return r.found+'/'+r.added+' list='+keys.length+' rows='+document.querySelectorAll('#keyList .keyrow').length})()`);
 console.log(n.padEnd(10),r)}

// sequential UI flow, repeated twice, with reload
await b.ev(`keys.length=0;saveKeys();renderKeys();document.getElementById('nSettings').click();1`);
for(let round=1;round<=2;round++){
 for(const k of [K1,K3]){
  await b.ev(`document.getElementById('keysIn').value=${JSON.stringify(k)};document.getElementById('bAddKeys').click();1`);await b.sleep(400);
  console.log('round',round,'after add',k.slice(-4),'->',await b.ev(`document.querySelectorAll('#keyList .keyrow').length+' rows, keys='+keys.length+' ta='+JSON.stringify(document.getElementById('keysIn').value)`));
 }}
await b.send('Page.navigate',{url:URL_});await b.sleep(3000);
await b.ev(`document.getElementById('nSettings').click();1`);
console.log('after reload',await b.ev(`document.querySelectorAll('#keyList .keyrow').length+' rows, keys='+keys.length`));
b.close();process.exit(0)})();
