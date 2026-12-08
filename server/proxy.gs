/**
 * Stock Metadata proxy (Apps Script web app).
 * The site never sees a Gemini key: keys live in Script Properties here.
 * POST body is JSON (sent as text/plain so the browser sends no preflight):
 *   {action:"gen",   slot:0, model:"gemini-3.5-flash-lite", body:{...Gemini request...}}
 *   {action:"models",slot:0}
 *   {action:"setup", token:"...", keys:["AIza...","AQ..."]}
 *   {action:"status"}
 * Answer: {ok:true, status:200, json:{...}} or {ok:false, status:429, error:"..."}
 */
var PROP = PropertiesService.getScriptProperties();
var API = 'https://generativelanguage.googleapis.com/v1beta/';
var MAX_SLOTS = 8;
var TOKEN = 'sm_1913e38cab8f4831044c6a527b111b2c';   // shared with the site; a filter, not a real secret (a static page cannot keep one)
var DAY_CAP = 3000;  // hard cap per day so a leaked token cannot burn the whole quota


function doPost(e) {
  var req = {};
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { req = {}; }
  var out;
  try { out = handle(req); } catch (err) { out = { ok: false, status: 500, error: String((err && err.message) || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  var req = { action: p.action || 'status', token: p.token, slot: Number(p.slot || 0), model: p.model };
  if (p.body) { try { req.body = JSON.parse(p.body); } catch (err) {} }
  var out;
  try { out = handle(req); } catch (err) { out = { ok: false, status: 500, error: String((err && err.message) || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function handle(req) {
  if (String(req.token || '') !== TOKEN) return { ok: false, status: 403, error: 'forbidden' };
  var action = req.action || 'status';
  if (action === 'gen' || action === 'models') {
    var c = bump();
    if (c > DAY_CAP) return { ok: false, status: 429, error: 'day_cap', used: c };
  }
  if (action === 'setup') return setup(req);
  if (action === 'status') return status();
  if (action === 'models') return models(req);
  if (action === 'gen') return gen(req);
  return { ok: false, status: 400, error: 'unknown action' };
}

function bump() {
  var d = Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd');
  var raw = PROP.getProperty('DAY') || '';
  var n = 0;
  if (raw.indexOf(d + ':') === 0) n = Number(raw.split(':')[1]) || 0;
  n++;
  PROP.setProperty('DAY', d + ':' + n);
  return n;
}

function getKeys() {
  try { return JSON.parse(PROP.getProperty('KEYS') || '[]'); } catch (err) { return []; }
}

function setup(req) {
  if (getKeys().length) return { ok: false, status: 409, error: 'keys already set' };
  var list = (req.keys || []).map(function (k) { return String(k || '').trim(); })
    .filter(function (k) { return /^(AIza[0-9A-Za-z_\-]{20,60}|AQ\.[0-9A-Za-z_.\-]{20,200})$/.test(k); });
  var seen = {}, out = [];
  list.forEach(function (k) { if (!seen[k]) { seen[k] = 1; out.push(k); } });
  if (!out.length) return { ok: false, status: 400, error: 'no valid keys' };
  PROP.setProperty('KEYS', JSON.stringify(out.slice(0, MAX_SLOTS)));
  return { ok: true, status: 200, count: out.length, slots: Math.min(out.length, MAX_SLOTS) };
}

function status() {
  var keys = getKeys();
  return {
    ok: true, status: 200, slots: Math.min(keys.length, MAX_SLOTS),
    filled: keys.slice(0, MAX_SLOTS).map(function (k) { return k.slice(0, 4) + '…' + k.slice(-4); }),
    setup: getKeys().length === 0
  };
}

function pick(req) {
  var keys = getKeys();
  if (!keys.length) return { error: 'no_key', status: 0 };
  var i = Number(req.slot || 0);
  if (isNaN(i) || i < 0) i = 0;
  i = i % keys.length;
  return { key: keys[i], slot: i };
}

function models(req) {
  var p = pick(req);
  if (!p.key) return { ok: false, status: 0, error: 'no_key' };
  var res = UrlFetchApp.fetch(API + 'models?pageSize=200', { method: 'get', headers: { 'x-goog-api-key': p.key }, muteHttpExceptions: true });
  var code = res.getResponseCode(), txt = res.getContentText();
  return { ok: code === 200, status: code, slot: p.slot, json: safe(txt), error: code === 200 ? '' : txt.slice(0, 300) };
}

function gen(req) {
  var p = pick(req);
  if (!p.key) return { ok: false, status: 0, error: 'no_key' };
  var model = req.model || 'gemini-3.5-flash-lite';
  var payload = JSON.stringify(req.body || {});
  var url = API + 'models/' + encodeURIComponent(model) + ':generateContent';
  var t0 = Date.now();
  var res = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': p.key },
    payload: payload, muteHttpExceptions: true
  });
  var code = res.getResponseCode(), txt = res.getContentText();
  return {
    ok: code === 200, status: code, slot: p.slot, ms: Date.now() - t0,
    json: code === 200 ? safe(txt) : null,
    error: code === 200 ? '' : txt.slice(0, 300)
  };
}

function safe(txt) { try { return JSON.parse(txt); } catch (err) { return null; } }
