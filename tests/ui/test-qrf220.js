// QCalc 2.2.0, ChatGPT's review (handoff/reviews/chatgpt-20261220-2.2.0/review.md): the items of QCalc実装2 that need the page and the
// engine (the others are in tests/refactor/qrf-symbols.cjs, in CI). Each case failed before its fix.
//   Q36 ¬ and comparisons in the calculation field: the preview and = give the same answer by the same way: ¬0 = −1, ¬1 = −2, ¬(10) = −11,
//       ¬5 = −6 (the inversion of the bits, D-059 ②), ¬(π>2) = 0 and ¬(1>2) = 1 (not), by the engine; ¬p and 1∧0 by the tool of logic
//   Q--  no page errors
// Usage: node test-qrf220.js <url>
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 860 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('qrf')) return; sessionStorage.setItem('qrf', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); if (o.settings) localStorage.setItem('qalc.settings', JSON.stringify(o.settings));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push((o.lang || 'en') + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const P = { ctx, page };
  P.type = (s) => page.evaluate((s) => { const e = document.getElementById('expr'); e.focus(); e.value = s; e.setSelectionRange(s.length, s.length); e.dispatchEvent(new Event('input', { bubbles: true })); }, s);
  P.pv = () => page.evaluate(() => document.getElementById('preview').textContent.replace(/[\s\u202f\u00a0]+/g, ' ').trim());
  P.last = () => page.evaluate(() => { const h = JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^\u0001[^\u0001]*\u0001/, '') || '[]'); return h[h.length - 1] || null; });
  P.commit = async () => { await page.focus('#expr'); await page.keyboard.press('Enter'); };
  return P;
}

(async () => {
  const browser = await chromium.launch();
  // Q36
  const P = await open(browser);
  const want = { '¬0': /−1\b/, '¬1': /−2\b/, '¬(10)': /−11\b/, '¬5': /−6\b/, '¬(π>2)': /(^|\D)0\b|false/i, '¬(1>2)': /(^|\D)1\b|true/i, '¬p': /rows?|true|false/i, '1∧0': /0|false/i };
  const got = {};
  for (const [x, re] of Object.entries(want)) {
    await P.type(x);
    let pv = '';
    for (let i = 0; i < 30; i++) { await sleep(200); pv = await P.pv(); if (pv) break; }
    const n0 = (await P.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length));
    await P.commit();
    let h = null;
    for (let i = 0; i < 40; i++) { await sleep(250); const n = await P.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length); if (n !== n0) { h = await P.last(); break; } }
    const res = h ? String(h.result || '') : '', tool = h ? h.tool || '' : '';
    got[x] = { pv, res, tool, ok: re.test(pv) && re.test(res) };
  }
  await P.ctx.close();
  const viaTool = (x) => got[x].tool === 'logic';
  check('Q36', '¬ before numbers: the inversion of the bits; ¬(comparison): not; by the engine in the preview and with =; ¬p and 1∧0 by the tool of logic',
    Object.values(got).every((g) => g.ok) && ['¬0', '¬1', '¬(10)', '¬5', '¬(π>2)', '¬(1>2)'].every((x) => !viaTool(x)) && viaTool('¬p') && viaTool('1∧0'), got);
  check('Q--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
