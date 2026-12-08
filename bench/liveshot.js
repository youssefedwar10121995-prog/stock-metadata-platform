const C = require('../source/tests/cdp.js');
const fs = require('fs');
(async () => {
  const url = process.argv[2], out = process.argv[3];
  const b = await C.start('about:blank', 8431, 9931, [380, 900]);
  const { ev, sleep, send } = b;
  await send('Emulation.setDeviceMetricsOverride', { width: 380, height: 900, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url });
  await sleep(3500);
  await ev(`(function(){try{var o=document.getElementById('overlay');if(o)o.hidden=true;lang='ar';applyLang();window.scrollTo(0,0);}catch(e){}return 1})()`);
  await sleep(4500);
  const vOld = await ev(`!!document.getElementById('vOld')`);
  console.log('vOld bar present:', vOld);
  const h = await ev(`Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)`);
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 380, height: Math.min(h, 1800), scale: 2 } });
  fs.writeFileSync(out, Buffer.from((r.result || r).data, 'base64'));
  console.log(JSON.stringify({ h, w: 380, md5: await ev(`document.querySelector('meta[name=build]')?document.querySelector('meta[name=build]').content:''`), ver: await ev(`(document.getElementById('fVer')||{}).textContent||''`) }));
  b.close(); process.exit(0);
})().catch(e => { console.error('FAIL', e && e.message); process.exit(1); });
