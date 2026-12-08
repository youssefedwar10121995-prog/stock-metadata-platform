const C = require('../source/tests/cdp.js');
const path = require('path'); const fs = require('fs');
(async () => {
  const html = path.resolve(process.argv[2]);
  const b = await C.start(html, 8341, 9841, [420, 900]);
  const { ev, sleep, send } = b;
  await send('Page.navigate', { url: 'http://localhost:8341/' });
  await sleep(1500);
  const entry = fs.readFileSync(process.argv[3], 'utf8');
  const out = await ev(`(function(){var e=JSON.parse(${JSON.stringify(entry)});var r=normBatchEntry(e);
    return JSON.stringify({desc:r.description,kwn:r.keywords.length,kw:r.keywords,diag:r.dg,title:r.title})})()`);
  console.log(out);
  const br = await ev(`JSON.stringify(['gold bangle','gold jewelry','jewelry','luxury','accessory','product photo','copy space','shiny','engraved','elegant','simple design','detail shot','macro','women accessory','gold tone','fashion','no people','close up','hand','wrist','gold','polished metal','beige background','studio background','bangle bracelet','stacked bangles','metal bracelet','thin bangle'].filter(function(t){return BRANDS.test(t)}))`);
  console.log('BRANDS hits', br);
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
