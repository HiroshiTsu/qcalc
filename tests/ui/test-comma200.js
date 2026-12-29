// QCalc 2.0.0 (0-C, the review of 12-06): the decimal comma with "." between the groups of digits (German): an answer is shown 1.000.000,25,
// and the same typed was refused. Now a number whose reading is certain is taken; the message of one that is not has the number typed as
// its example.
//   CM01 German: 1.000.000,25 + 1 = → 1.000.001,25 (the answer as shown: the same form); 1.000,5 × 2 → 2001; 1.000.000 / 4 → 250.000
//   CM02 German: 1.000 + 1 (1000 or 1,0?) and 12.34,5 are refused, the example "1000" / "1,5"; 1.5 + 1 refused with "1,5"; no line made
//   CM03 French (groups with spaces): 1.5 + 1 refused with "1,5"; 1,5 + 1 = 2,5
//   CM--  no page errors
// Usage: node test-comma200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
async function open(browser, lang, locale) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale });
  await ctx.addInitScript((l) => {
    try {
      if (sessionStorage.getItem('cm')) return; sessionStorage.setItem('cm', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, keep_eq: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(lang + ': ' + e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(600);
  const H = { ctx, page };
  H.eq = async (e) => {
    const n0 = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length);
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    // ((2.1.0, fix/test-waits) the line or the message waited for (1.5 s was too short with the engine under qemu): the message of before
    // and the busy state looked at, = then its line, or its message once the page is no longer busy (QalcBusy, the test server's page)
    await page.evaluate(() => { document.getElementById('msg').textContent = ''; Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); });
    await page.waitForFunction((n0) => {
      const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]');
      return h.length > n0 || (!(window.QalcBusy && window.QalcBusy()) && document.getElementById('msg').textContent);
    }, n0, { timeout: 120000, polling: 50 });
    await sleep(300);
    return page.evaluate((n0) => {
      const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]');
      const r = Array.from(document.querySelectorAll('#history .h-item .h-res')).pop();
      return { added: h.length - n0, shown: h.length > n0 && r ? r.textContent.replace(/[\s   ]+/g, ' ').trim() : '', msg: document.getElementById('msg').textContent };
    }, n0);
  };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const D = await open(browser, 'de', 'de-DE');
  const a = await D.eq('1.000.000,25 + 1'), b = await D.eq('1.000,5 × 2'), c = await D.eq('1.000.000 / 4');
  check('CM01', 'German: 1.000.000,25 + 1 = 1.000.001,25; 1.000,5 × 2 = 2001 (4 digits: no group); 1.000.000 / 4 = 250.000', a.added === 1 && a.shown === '= 1.000.001,25' && b.added === 1 && b.shown === '= 2001' && c.added === 1 && c.shown === '= 250.000', { a, b, c });
  // ((2.3.1, S-28) 12.34,5 may be 12.345 or 1234.5: the example is 1,5, no guess at the number; until then it was 1234,5)
  const d = await D.eq('1.000 + 1'), e = await D.eq('12.34,5 + 1'), f = await D.eq('1.5 + 1');
  check('CM02', 'German: 1.000 + 1 refused with "1000", 12.34,5 with "1,5", 1.5 + 1 with "1,5"; no line', d.added === 0 && / 1000 /.test(d.msg) && e.added === 0 && / 1,5 /.test(e.msg) && f.added === 0 && / 1,5 /.test(f.msg), { d, e, f });
  await D.ctx.close();
  const F = await open(browser, 'fr', 'fr-FR');
  const g = await F.eq('1.5 + 1'), h = await F.eq('1,5 + 1');
  check('CM03', 'French: 1.5 + 1 refused with "1,5"; 1,5 + 1 = 2,5', g.added === 0 && /1,5/.test(g.msg) && h.added === 1 && h.shown === '= 2,5', { g, h });
  await F.ctx.close();
  check('CM--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
