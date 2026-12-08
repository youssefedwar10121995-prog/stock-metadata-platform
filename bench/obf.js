// Obfuscate the app script of a built page, keeping the page's structure and CSP valid.
// node bench/obf.js <in.html> <out.html>
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
const JavaScriptObfuscator = require('/tmp/node_modules/javascript-obfuscator');

const [inp, out] = process.argv.slice(2);
let html = fs.readFileSync(inp, 'utf8');
const SR = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g;
const blocks = [];
let m;
while ((m = SR.exec(html)) !== null) blocks.push({ full: m[0], body: m[1], start: m.index, end: m.index + m[0].length });
if (blocks.length !== 2) throw new Error('expected 2 inline scripts, got ' + blocks.length);

const app = blocks[1].body;
const obf = JavaScriptObfuscator.obfuscate(app, {
  compact: true,
  simplify: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,          // the page's own top-level names stay, so behaviour cannot shift
  renameProperties: false,
  stringArray: true,
  stringArrayThreshold: 0.75,
  rotateStringArray: true,
  shuffleStringArray: true,
  stringArrayEncoding: [],
  stringArrayWrappersCount: 1,
  controlFlowFlattening: false,  // speed first
  deadCodeInjection: false,
  selfDefending: false,
  debugProtection: false,
  disableConsoleOutput: false,
  unicodeEscapeSequence: false,
  transformObjectKeys: false,
}).getObfuscatedCode();

html = html.slice(0, blocks[1].start) + '<script>' + obf + '</script>' + html.slice(blocks[1].end);

// recompute both inline-script hashes for the CSP
const hashes = [];
const re2 = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g;
let k;
while ((k = re2.exec(html)) !== null) hashes.push("'sha256-" + crypto.createHash('sha256').update(k[1], 'utf8').digest('base64') + "'");
const cspRe = /(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;]*)(;)/;
const c = cspRe.exec(html);
if (!c) throw new Error('csp meta not found');
html = html.slice(0, c.index + c[1].length) + hashes.join(' ') + html.slice(c.index + c[1].length + c[2].length);

fs.writeFileSync(out, html);
console.log(JSON.stringify({ out, inBytes: app.length, outBytes: obf.length, saved: app.length - obf.length }));
