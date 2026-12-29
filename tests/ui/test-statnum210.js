// (2.1.0, fix/stats-numbers, B-10 R4-02, R4-03, R4-05 to R4-08: ChatGPT's fourth review of 12-13) The numbers of the statistics tool, on
// the page itself (not on its lines or its words: the data put in the tool's saved state, the answers read as shown).
//   SN01 R4-02 the smallest k with P(X ≤ k) ≥ q: binomial n = 10001, p = q = ½ → 5000 (was 5001); n = 10000, p = ½, q = 0.999999999999 →
//        5352 (was 10000), its q shown 0.999999999999 (was "1"); n = 100, p = ½, q = 10⁻¹³ → 15 (was 0); n = 1, p = 1, q = 10⁻¹³ → 1 (was 0);
//        Poisson λ = 100, q = 10⁻¹³ → 36 and q = 0.999999999999 → 178 (were 0 and 177; mpmath with 60 digits); n = 100000, p = ½, q = ½ → 50000
//   SN02 R4-03 1e-3 and 2e-3: the sum 0.003 and the mean 0.00150, as 0.001 and 0.002 (were 0 and 0.00); 1e-30 and 2e-30: not 0
//   SN03 R4-05 every x the same (0.1, 0.1, 0.1): no line, "enter different x" (was y = 2, r = 0); every y the same: y = 0.1, r and R²
//        "Undefined: every y is the same" (were 0)
//   SN04 R4-06 y = x + 10¹¹ on x = 1, 2, 3: R² 1.0000, at x = 4 100,000,000,004.00 (were R² −6 and 100,000,000,000), the line y = x + …
//   SN05 R4-07 y = (x − m)², m = 1.7 × 10⁹: degree 2 on 3 points, at x = m + 2: 4 and R² 1 (were 0 and −2); degree 3 (4 points) and 4
//        (5 points) at m + 3: 9; the expression put into the field for the prediction, worked out by the engine: 4
//   SN06 R4-08 sums in any order: 1e16, 1, −1e16 → 1; 1e16, −1e16, 1 → 1; 1e14, 0.01, −1e14 → 0.01 (were 0, 1, 0.02)
//   SN07 (fix/more-7-231) one x far from the others: degree 4 through (1, 3) (2, 5) (3, 4) (4, 8) (1000, 9) is 8.00 at 4, R² 1 (were 7.54 and 0.8425)
//   SN08 (feature/next-31) χ² with 7.5 degrees of freedom: P(X ≤ 16.717) 0.974448, the quantile of 0.95 14.7912 (mpmath; no answer until then); the variance of 5.707e-8, 8.701e-7, 5.704e-7: 1.691 × 10^−13 (was 0.0000000000002)
//   SN--  no page errors
// Usage: node tests/ui/test-statnum210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

// the statistics tool opened with this saved state: its rows { name, small, val } (the results and "More")
async function stats(browser, state, after) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((st) => {
    try {
      if (sessionStorage.getItem('sn')) return; sessionStorage.setItem('sn', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.stats', JSON.stringify(st));
    } catch (e) { }
  }, state);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const t0 = Date.now();
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /^\s*\S*\s*Statistics/.test(b.textContent) || /Statistics/.test(b.textContent)).click();
  });
  let rows = [], msg = '';
  for (let i = 0; i < 60; i++) {
    await sleep(500);
    const got = await page.evaluate(() => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { rows: Array.from(P.querySelectorAll('.geo-row')).map((r) => ({ name: ((r.querySelector('.geo-name') || {}).firstChild || {}).textContent || '', small: (r.querySelector('.geo-name small') || {}).textContent || '', val: (r.querySelector('.geo-val') || {}).textContent || '' })),
        msg: Array.from(P.querySelectorAll('.geo-msg')).map((m) => m.textContent).join(' ') };
    });
    rows = got.rows; msg = got.msg;
    if ((rows.length && rows.every((r) => r.val && r.val !== '…')) || msg) break;
  }
  const ms = Date.now() - t0;
  const extra = after ? await after(page) : null;
  await ctx.close();
  const val = (re) => { const r = rows.find((x) => re.test(x.name)); return r ? r.val : null; };
  return { rows, msg, val, ms, extra };
}
const D = (k, P, q) => ({ mode: 'dist', cols: 1, rows: [['1']], dist: { k, P: { [k]: P }, at: { [k]: { a: '', b: '', q } } } });
const n = (t) => String(t || '').replace(/[\s, ]/g, '');

(async () => {
  const browser = await chromium.launch();
  // SN01
  const K = /Smallest k/;
  const b1 = await stats(browser, D('binom', { n: '10001', p: '0.5' }, '0.5'));
  const b2 = await stats(browser, D('binom', { n: '10000', p: '0.5' }, '0.999999999999'));
  const b3 = await stats(browser, D('binom', { n: '100', p: '0.5' }, '1e-13'));
  const b4 = await stats(browser, D('binom', { n: '1', p: '1' }, '1e-13'));
  const p1 = await stats(browser, D('pois', { lam: '100' }, '1e-13'));
  const p2 = await stats(browser, D('pois', { lam: '100' }, '0.999999999999'));
  const b5 = await stats(browser, D('binom', { n: '100000', p: '0.5' }, '0.5'));
  const k2name = (b2.rows.find((r) => K.test(r.name)) || {}).name || '';
  check('SN01', 'quantiles: ' + [b1, b2, b3, b4, p1, p2, b5].map((r) => r.val(K)).join(', ') + ' (' + k2name + '; n = 100000 in ' + b5.ms + ' ms)',
    b1.val(K) === '5000' && b2.val(K) === '5352' && /0\.999999999999/.test(k2name) && b3.val(K) === '15' && b4.val(K) === '1' && p1.val(K) === '36' && p2.val(K) === '178' && b5.val(K) === '50000',
    [b1, b2, b3, b4, p1, p2, b5].map((r) => r.rows.filter((x) => K.test(x.name))));
  // SN02
  const one = (vals) => ({ mode: 'data', cols: 1, rows: vals.map((v) => [v]) });
  const s1 = await stats(browser, one(['1e-3', '2e-3'])), s2 = await stats(browser, one(['0.001', '0.002'])), s3 = await stats(browser, one(['1e-30', '2e-30']));
  check('SN02', 'exponents: sum ' + s1.val(/^Sum/) + ', mean ' + s1.val(/^Mean/) + ' | ' + s2.val(/^Sum/) + ', ' + s2.val(/^Mean/) + ' | 1e-30: ' + s3.val(/^Sum/) + ', ' + s3.val(/^Mean/),
    s1.val(/^Sum/) === '0.003' && s1.val(/^Mean/) === '0.00150' && s2.val(/^Sum/) === s1.val(/^Sum/) && s2.val(/^Mean/) === s1.val(/^Mean/) && /[1-9]/.test(s3.val(/^Sum/) || '') && /[1-9]/.test(s3.val(/^Mean/) || ''), [s1.rows, s3.rows]);
  // SN03
  const two = (pts, px, model) => ({ mode: 'data', cols: 2, rows: pts.map((p) => p.map(String)), px: px || '', model: model || 'linear' });
  const x1 = await stats(browser, two([[0.1, 1], [0.1, 2], [0.1, 3]])), y1 = await stats(browser, two([[1, 0.1], [2, 0.1], [3, 0.1]]));
  const rr = y1.rows.find((r) => /^Correlation/.test(r.name)) || {}, r2 = y1.rows.find((r) => /^Coefficient of determination/.test(r.name)) || {};
  check('SN03', 'same x: ' + (x1.msg || x1.val(/^Regression/)) + ' | same y: ' + y1.val(/^Regression/) + ', r ' + rr.val + ' (' + rr.small + '), R² ' + r2.val,
    /Every x is the same/.test(x1.msg) && /y = 0\.1$/.test(y1.val(/^Regression/) || '') && rr.val === '—' && r2.val === '—' && /every y is the same/.test(rr.small) && /every y is the same/.test(r2.small), { x1: x1.msg, y1: y1.rows });
  // SN04
  const o1 = await stats(browser, two([[1, '100000000001'], [2, '100000000002'], [3, '100000000003']], '4'));
  check('SN04', 'y = x + 10¹¹: ' + o1.val(/^Regression/) + ', R² ' + o1.val(/^Coefficient of determination/) + ', at 4: ' + o1.val(/^Predicted/),
    /^y = x \+ 100,000,000,000$/.test(o1.val(/^Regression/) || '') && o1.val(/^Coefficient of determination/) === '1.0000' && /^100000000004(\.0+)?$/.test(n(o1.val(/^Predicted/))), o1.rows);
  // SN05
  const m = 1700000000;
  const putPrediction = async (page) => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const r = Array.from(P.querySelectorAll('.geo-row')).find((x) => /^Predicted/.test(x.textContent));
    if (!r) return null;
    r.click(); await wait(600);
    const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Put the expression into the input field/.test(x.textContent));
    if (!b) return null;
    b.click(); await wait(800);
    const e = document.getElementById('expr').value;
    const res = await window.QalcLearn.calc(e);
    return { e, result: res && res.result };
  });
  const q2 = await stats(browser, two([[m - 1, 1], [m, 0], [m + 1, 1]], String(m + 2), 'quad'), putPrediction);
  const q3 = await stats(browser, two([[m - 1, 1], [m, 0], [m + 1, 1], [m + 2, 4]], String(m + 3), 'cubic'));
  const q4 = await stats(browser, two([[m - 2, 4], [m - 1, 1], [m, 0], [m + 1, 1], [m + 2, 4]], String(m + 3), 'quartic'));
  check('SN05', 'x near 1.7 × 10⁹: degree 2 at m + 2 ' + q2.val(/^Predicted/) + ', R² ' + q2.val(/^Coefficient of determination/) + '; degree 3 ' + q3.val(/^Predicted/) + '; degree 4 ' + q4.val(/^Predicted/) + '; the engine: ' + JSON.stringify(q2.extra),
    /^4(\.0+)?$/.test(n(q2.val(/^Predicted/))) && q2.val(/^Coefficient of determination/) === '1.0000' && /^9(\.0+)?$/.test(n(q3.val(/^Predicted/))) && /^9(\.0+)?$/.test(n(q4.val(/^Predicted/))) &&
    !!q2.extra && /^4(\.0*)?$|^≈ ?4/.test(String(q2.extra.result).trim()), { q2: q2.rows, q3: q3.rows, q4: q4.rows, e: q2.extra });
  // SN06
  const c1 = await stats(browser, one(['1e16', '1', '-1e16'])), c2 = await stats(browser, one(['1e16', '-1e16', '1'])), c3 = await stats(browser, one(['1e14', '0.01', '-1e14']));
  check('SN06', 'sums: ' + [c1, c2, c3].map((r) => r.val(/^Sum/)).join(', '), n(c1.val(/^Sum/)) === '1' && n(c2.val(/^Sum/)) === '1' && n(c3.val(/^Sum/)) === '0.01', [c1.rows, c2.rows, c3.rows]);
const far = await stats(browser, two([[1, 3], [2, 5], [3, 4], [4, 8], [1000, 9]], '4', 'quartic'));
  check('SN07', 'one x far from the others: at 4 ' + far.val(/^Predicted/) + ', R² ' + far.val(/^Coefficient of determination/), far.val(/^Predicted/) === '8.00' && far.val(/^Coefficient of determination/) === '1.0000' && /^y = −0\.0013371795/.test(far.val(/^Regression/) || ''), far.rows);
  const c75 = await stats(browser, { mode: 'dist', cols: 1, rows: [['1']], dist: { k: 'chisq', P: { chisq: { df: '7.5' } }, at: { chisq: { a: '0.05', b: '16.717', q: '0.95' } } } }), tiny = await stats(browser, one(['5.707e-08', '8.701e-07', '5.704e-07']));
  check('SN08', 'χ² with 7.5: ' + c75.val(/^P\(X ≤ 1/) + ', ' + c75.val(/^x with/) + '; a small variance ' + tiny.val(/^Variance/), c75.val(/^P\(X ≤ 1/) === '0.974448' && c75.val(/^x with/) === '14.7912' && tiny.val(/^Variance/) === 's²1.691 × 10^−13/σ²1.127 × 10^−13', [c75.rows, tiny.rows]);
  check('SN--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
