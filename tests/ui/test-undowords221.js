// (2.2.1, fix/undo-words-221, the owner's decisions of 12-22) with the page and the app's engine
//   UW01 a copy for Undo at its last start, one function that cannot be made and the notes not held: what is lost is said, with its value; "Copy"
//        copies it; the variable that could be made is back; the copy is gone after "OK", and nothing is said at the next start
//   UW02 (DL-b) 5, ansπ, 100: ansπ with 30 digits is 5π, the engine's ans is 100 after it; the line edited: no preview, "=" gives 5π + 1
//   UW03 ln(2.5), ansπ, 100: no "Work it out with other digits" (the digits of that ans are not known); transpose([1, 2]) has it
//   UW--  no page errors
// Usage: node test-undowords221.js <url>
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0, appNo = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1000) : '')); }
async function open(browser, seed, stop) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  await ctx.addInitScript(([app, seed]) => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage && k === 'qalc.notes' && String(v).indexOf('kept memo') >= 0) throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
      return set.call(this, k, v);
    };
    if (sessionStorage.getItem('uw')) return;
    sessionStorage.setItem('uw', '1'); localStorage.clear(); localStorage.setItem('qalc.dev.app', app);
    const all = Object.assign({ lang: 'en', moved112: true, news: '9.99', defaults115: true, angle221: true, try3d: '2026-11-01', skintip: '2026-12-01', backuptip: '2026-12-01', settings: { natural: false, auto_rates: false } }, seed);
    for (const k of Object.keys(all)) localStorage.setItem('qalc.' + k, JSON.stringify(all[k]));
  }, ['uw221-' + Date.now() + '-' + (++appNo), seed || {}]);
  const page = await ctx.newPage(), H = { page, ctx };
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/__dev/send*', async (route) => {
    let o = null;
    try { o = JSON.parse(route.request().postData() || 'null'); } catch (e) { /* (not a request of the page) */ }
    if (!(o && stop && stop(o))) return route.continue();
    // (the server keeps the order of the requests: another question goes in its place)
    await route.continue({ postData: JSON.stringify({ id: 'none', cmd: 'user_defs' }) });
    page.evaluate((id) => window.QalcBridge.receiveText(JSON.stringify({ id, ok: false, code: 'cancelled', error: 'The calculation was stopped' })), o.id).catch(() => { });
    return undefined;
  });
  H.ready = async () => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1000); };
  H.put = (e) => page.evaluate((e) => { const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new Event('input', { bubbles: true })); }, e);
  H.enter = async (e) => { if (e) { await H.put(e); await sleep(500); } await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(2300); };
  H.menu = async (text) => { await page.evaluate((text) => { const b = Array.from(document.querySelectorAll('#history .h-more')).find((x) => x.parentNode.textContent.indexOf(text) >= 0); b.scrollIntoView(); const r = b.getBoundingClientRect(), o = { bubbles: true, clientX: r.x + 5, clientY: r.y + 5, pointerId: 1, button: 0 }; b.dispatchEvent(new PointerEvent('pointerdown', o)); b.dispatchEvent(new PointerEvent('pointerup', o)); b.click(); }, text); await sleep(1500); return page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).map((b) => b.textContent)); };
  H.tap = async (t) => { const ok = await page.evaluate((t) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent.indexOf(t) === 0); if (b) b.click(); return !!b; }, t); await sleep(900); return ok; };
  H.shown = () => page.evaluate(() => ['expr', 'preview', 'msg'].map((i) => { const x = document.getElementById(i); return x.value || x.innerText || ''; }));
  H.hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => [h.expr, h.result]); });
  await page.goto(BASE); await H.ready();
  return H;
}
(async () => {
  const browser = await chromium.launch();
  {
    const at = Date.now(), defs = { variables: [{ name: 'kv', value: '2.5' }], functions: [{ name: 'fq', sig: 'fq(x)', expr: 'x^2 + 1' }] };
    const H = await open(browser, { resetundo: { at, tries: 3, keys: ['qalc.notes'], data: { 'qalc.notes': { memos: [{ id: 1, title: 'M', lines: ['kept memo'] }], cur: 1 } }, defs, put: null, parts: ['notes', 'defs'] }, resetstep: { at, open: true } }, (o) => o.cmd === 'define_func' && o.name === 'fq');
    await H.page.waitForSelector('#sheet.open .stitle', { timeout: 30000 }).catch(() => { }); await sleep(500);
    const said = await H.page.evaluate(() => { const t = document.querySelector('#sheet.open .stitle');
      if (!t) return ['', false];
      const r = t.getBoundingClientRect(); return [t.textContent, r.left >= 0 && r.right <= innerWidth && t.scrollWidth <= t.clientWidth + 1]; });
    if (process.env.SHOT) await H.page.screenshot({ path: process.env.SHOT });
    await H.tap('Copy');
    const copied = await H.page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
    await H.tap('OK');
    const left = await H.page.evaluate(() => ['qalc.resetundo', 'qalc.resetstep'].map((k) => localStorage.getItem(k)).filter((x) => x && !/\u0001$/.test(x)).length);
    await H.put('kv + 0'); await sleep(1500);
    const kv = await H.shown();
    await H.page.reload(); await H.ready(); await sleep(2500);
    const again = await H.page.evaluate(() => !!document.querySelector('#sheet.open'));
    check('UW01', 'what is lost is said, copied, and said once', /fq\(x\) = x\^2 \+ 1/.test(said[0]) && !/kv/.test(said[0]) && /Calculation notes/.test(said[0]) && said[1] && copied === 'fq(x) = x^2 + 1' && !left && /2\.5/.test(kv[1]) && !again, { said, copied, left, kv, again });
    await H.ctx.close();
  }
  {
    const H = await open(browser);
    for (const e of ['5', 'ansπ', '100']) await H.enter(e);
    await H.menu('ansπ'); await H.tap('Work it out'); await H.tap('30'); await sleep(3000);
    const digits = await H.page.evaluate(() => (document.querySelector('#sheet.open') || { innerText: '' }).innerText.replace(/[\u200b\n]/g, ' '));
    await H.tap('Cancel');
    await H.menu('ansπ'); await H.tap('Edit exp'); await H.put('ansπ + 1'); await sleep(2500);
    const live = await H.shown();
    await H.enter(); const h1 = await H.hist();
    await H.enter('ans + 0'); const h2 = await H.hist();
    check('UW02', 'ansπ with 30 digits and edited: with the ans of its line', /= 5π/.test(digits) && !/\d/.test(live[1]) && h1.some((h) => h[0] === 'ansπ + 1' && /^5π \+ 1/.test(h[1])) && h2[h2.length - 1][1] === '100', { digits: digits.slice(0, 120), live, h1, last: h2[h2.length - 1] });
    await H.ctx.close();
  }
  {
    const H = await open(browser);
    for (const e of ['ln(2.5)', 'ansπ', 'transpose([1, 2])', '100']) await H.enter(e);
    const has = (m) => m.some((x) => /^Work it out with/.test(x)), a = await H.menu('ansπ'); await H.tap('Cancel'); const b = await H.menu('transpose');
    check('UW03', 'not offered when the ans of the line has no exact value', a.length > 5 && !has(a) && has(b), { a: a.length, b: b.length });
    await H.ctx.close();
  }
  check('UW--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 4 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
