// Does a row saved by the old build get cleaned at startup, with no new request?
const C = require('../source/tests/cdp.js');
const path = require('path');
(async () => {
  const b = await C.start(path.resolve('dist-v62/index.html'), 8611, 9611, [420, 900]);
  const { ev, sleep, send, waitFor } = b;
  await send('Page.navigate', { url: 'http://localhost:8611/' });
  await sleep(1800);
  const dirty = {
    hash: 'old1', name: 'old-photo.jpg', names: ['old-photo.jpg'], size: 1, status: 'done', title: 'Five different metallic gold rings are arranged on a flat beige background',
    description: 'Five different metallic gold rings are arranged on a flat beige background. The items display various open band shapes and wire patterns under bright studio light, casting soft shadows downwards.',
    keywords: ['gold ring','gold jewelry','beige background','metal ring','jewelry piece','ring band','gold color','metallic surface','accessory','fashion accessory','gold accessory','metal jewelry','flat surface','studio light','small object','ornament','metallic sheen','open ring','loop','circle','copy space'],
    visible: ['five gold rings','thin band','open band','wire pattern','beige background','flat surface','studio light','soft shadows','metallic gold','small size','circular shape','arranged in a row','minimalist design','gold metal','plain background','product shot','close up','stackable rings','delicate'],
    category: 'Beauty/Fashion', categories: ['Beauty/Fashion'], imageType: 'photo', error: '', flags: [], ts: Date.now(), bv: 'v61'
  };
  const w = await ev("(function(){try{tx('items','readwrite',function(s){return s.put(" + JSON.stringify(dirty) + ")});return 'written'}catch(e){return 'ERR '+e.message}})()");
  console.log('write:', w);
  await send('Page.reload');
  await sleep(2500);
  const r = await ev("JSON.stringify((function(){var it=items.get('old1');return it?{n:it.keywords.length,kw:it.keywords,d:it.description,kwpol:it.kwpol||0,kwfix:it.kwfix||null}:null})())");
  console.log('after reload:', r);
  const errs = b.logs.filter(l => /EXC|Refused|Uncaught|SyntaxError|CSP/.test(l)).slice(0, 5);
  console.log('ERRORS:', JSON.stringify(errs));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
