// (2.1.0, fix/stats-review6, B-10 R6-07 to R6-12 and J6-06: ChatGPT's sixth review of 12-14) The statistics tool and its distributions,
// on the page itself (the data put in the tool's saved state, the answers read as shown, the expressions put into the input field and
// worked out by the engine).
//   SR07 R6-07 the values with every digit typed: 1000000000001 and −1000000000000 → the sum 1, and its expression worked out by the
//        engine 1 (was total([1000000000000, −1000000000000]) = 0); the normal quantile for 0.9999999999999 → 7.3488 (mpmath
//        7.3487961028), its expression normdistinv(0.9999999999999, 0, 1) (was normdistinv(1, 0, 1), "—")
//   SR08 R6-08 the exponential with the years as x (2024, 2025, 2026; 1, 2, 4): at 2025 → 2, R² 1.0000, the equation
//        y = 2 e^(0.6931471806 (x − 2025)) and its expression worked out by the engine at 2025 → 2 (were NaN, NaN, y = 0 e^(…));
//        the power on the same data: a number at 2025; the exponential on x = 1, 2, 3 keeps y = 0.5 e^(0.6931471806x)
//   SR09 R6-09 0.1, 0.1, 0.1: the standard deviations and variances 0 (was 1.39 × 10⁻¹⁷); 0.1, 0.1, 0.100001: not 0
//   SR10 R6-10 x = y = 10⁹⁰, 2 × 10⁹⁰, 3 × 10⁹⁰ and 10⁻⁹⁰ …: r 1.0000 (were 0 and Infinity); r = −1.0000 for y = −x
//   SR11 R6-11 binomial n = 2, p = ½: [1.0000000001, 2] → P(2 ≤ X ≤ 2) = 0.25 (was P(1 ≤ X ≤ 2) = 0.75), the bar of 2 shaded, not
//        the bar of 1; [0, 0.9999999999] → P(0 ≤ X ≤ 0) = 0.25 (was 0.75); [0.5, 0.9] → probability 0, nothing shaded; the expression
//        put into the field worked out by the engine as shown
//   SR12 R6-12 a = 1.2.3: "a is not a number", no row of the range, the box marked, a button to it that puts the cursor there (was
//        P(X ≤ 1) as for an empty a); b = 1.2.3 the same; an empty a still P(X ≤ 1)
//   SR13 J6-06 the range as typed and its whole numbers, under it: [1.0000000001, 2] → only 2; [1, 3] → 1, 2, 3; [0.5, 0.9] → none (the
//        probability is 0); Poisson [3, ] → 3 and above; binomial n = 10 [0, ] → 0 to 10 (11 numbers); a continuous distribution: none
//        shown. Japanese words too
//   SR--  no page errors
// Usage: node tests/ui/test-statsreview6.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

// the statistics tool opened with this saved state: its rows { name, small, val }, the messages, the hint under the range (J6-06)
async function stats(browser, state, after, lang) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript(([st, lg]) => {
    try {
      if (sessionStorage.getItem('sr')) return; sessionStorage.setItem('sr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lg)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.stats', JSON.stringify(st));
    } catch (e) { }
  }, [state, lang || 'en']);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Statistics|統計/.test(b.textContent)).click();
  });
  let got = { rows: [], msg: '' };
  for (let i = 0; i < 60; i++) {
    await sleep(500);
    got = await page.evaluate(() => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { rows: Array.from(P.querySelectorAll('.geo-row')).filter((r) => r.offsetParent).map((r) => ({ name: ((r.querySelector('.geo-name') || {}).firstChild || {}).textContent || '', small: (r.querySelector('.geo-name small') || {}).textContent || '', val: (r.querySelector('.geo-val') || {}).textContent || '' })),
        msg: Array.from(P.querySelectorAll('.geo-msg')).filter((m) => m.offsetParent).map((m) => m.textContent).join(' '),
        info: Array.from(P.querySelectorAll('.stat-rinfo')).map((m) => m.textContent).join(' ') };
    });
    if ((got.rows.length && got.rows.every((r) => r.val && r.val !== '…')) || got.msg) break;
  }
  await sleep(300);
  const extra = after ? await after(page) : null;
  await ctx.close();
  const val = (re) => { const r = got.rows.find((x) => re.test(x.name)); return r ? r.val : null; };
  return { rows: got.rows, msg: got.msg, info: got.info, val, extra };
}
// a row's expression, put into the input field and worked out by the engine
const putExpr = (re) => async (page) => page.evaluate(async (src) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  const r = Array.from(P.querySelectorAll('.geo-row')).filter((x) => x.offsetParent).find((x) => new RegExp(src).test(x.textContent));
  if (!r) return null;
  r.click(); await wait(600);
  const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Put the expression into the input field/.test(x.textContent));
  if (!b) return { none: true };
  b.click(); await wait(800);
  const e = document.getElementById('expr').value;
  const res = await window.QalcLearn.calc(e);
  return { e, result: res && res.result };
}, re.source);
// the bars of a discrete distribution, left to right: the colour of each (just above the axis)
const bars = async (page) => page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  const c = Array.from(P.querySelectorAll('.stat-dist canvas')).pop();
  if (!c) return null;
  const g = c.getContext('2d'), k = c.width / c.clientWidth, y = Math.round((c.clientHeight - 20 - 3) * k);
  const d = g.getImageData(0, y, c.width, 1).data, runs = [], bg = [d[0], d[1], d[2], d[3]].join(',');
  let cur = null;
  // (a pixel not of the background, the first of the row)
  for (let x = 0; x < c.width; x++) {
    const p = [d[4 * x], d[4 * x + 1], d[4 * x + 2], d[4 * x + 3]], on = p.join(',') !== bg;
    if (on && !cur) cur = { from: x };
    if (!on && cur) { runs.push([cur.from, x]); cur = null; }
  }
  if (cur) runs.push([cur.from, c.width]);
  // the colour in the middle of each bar (its edges are blended)
  return runs.map(([a, b]) => { const m = (a + b) >> 1; return [d[4 * m], d[4 * m + 1], d[4 * m + 2]].join(','); });
});
// the box for a, after the button to it was tapped
const goA = async (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  const box = P.querySelector('.stat-range input'), b = Array.from(P.querySelectorAll('.geo-msg button')).pop();
  const invalid = Array.from(P.querySelectorAll('.stat-range input')).map((i) => i.getAttribute('aria-invalid'));
  if (!b) return { button: false, invalid };
  b.click(); await wait(300);
  return { button: b.textContent, focused: document.activeElement === box, invalid };
});
const D = (k, P, a, b, q) => ({ mode: 'dist', cols: 1, rows: [['1']], dist: { k, P: { [k]: P }, at: { [k]: { a: a || '', b: b || '', q: q || '' } } } });
const n = (t) => String(t || '').replace(/[\s, ]/g, '');
const one = (vals) => ({ mode: 'data', cols: 1, rows: vals.map((v) => [v]) });
const two = (pts, px, model) => ({ mode: 'data', cols: 2, rows: pts.map((p) => p.map(String)), px: px || '', model: model || 'linear' });

(async () => {
  const browser = await chromium.launch();
  // SR07
  const s1 = await stats(browser, one(['1000000000001', '-1000000000000']), putExpr(/^Sum/));
  const nq = await stats(browser, D('norm', { mu: '0', sd: '1' }, '', '', '0.9999999999999'), putExpr(/^x with P/));
  const Q = /^x with P/;
  check('SR07', 'typed digits: sum ' + s1.val(/^Sum/) + ', its expression ' + JSON.stringify(s1.extra) + ' | quantile ' + nq.val(Q) + ', ' + JSON.stringify(nq.extra),
    n(s1.val(/^Sum/)) === '1' && !!s1.extra && /1000000000001/.test(s1.extra.e) && /^1$/.test(String(s1.extra.result).trim()) &&
    /^7\.3488/.test(nq.val(Q) || '') && !!nq.extra && /0\.9999999999999/.test(nq.extra.e) && /^≈? ?7\.3487961/.test(String(nq.extra.result).trim()), { s1: s1.rows, nq: nq.rows });
  // SR08
  const R = /^Regression/, PR = /^Predicted/, R2 = /^Coefficient of determination/;
  const e1 = await stats(browser, two([[2024, 1], [2025, 2], [2026, 4]], '2025', 'exp'), putExpr(PR));
  const p1 = await stats(browser, two([[2024, 1], [2025, 2], [2026, 4]], '2025', 'power'), putExpr(PR));
  const e2 = await stats(browser, two([[1, 1], [2, 2], [3, 4]], '4', 'exp'));
  check('SR08', 'years as x: ' + e1.val(R) + ', at 2025 ' + e1.val(PR) + ', R² ' + e1.val(R2) + ', the engine ' + JSON.stringify(e1.extra) + ' | power ' + p1.val(R) + ' at 2025 ' + p1.val(PR) + ' ' + JSON.stringify(p1.extra) + ' | x = 1, 2, 3: ' + e2.val(R) + ' at 4 ' + e2.val(PR),
    e1.val(R) === 'y = 2 e^(0.6931471806 (x − 2025))' && /^2(\.0+)?$/.test(n(e1.val(PR))) && e1.val(R2) === '1.0000' && !!e1.extra && /^≈? ?2(\.0*)?$/.test(String(e1.extra.result).trim()) &&
    /^\d/.test(n(p1.val(PR))) && !/NaN/.test(p1.val(PR) || 'NaN') && !!p1.extra && /^≈? ?2\.000228/.test(String(p1.extra.result).trim()) &&
    e2.val(R) === 'y = 0.5 e^(0.6931471806x)' && /^8(\.0+)?$/.test(n(e2.val(PR))), { e1: e1.rows, p1: p1.rows, e2: e2.rows });
  // SR09
  const v1 = await stats(browser, one(['0.1', '0.1', '0.1'])), v2 = await stats(browser, one(['0.1', '0.1', '0.100001']));
  const spread = (s) => s.rows.filter((r) => /deviation|^Variance/.test(r.name));
  check('SR09', 'same values: ' + spread(v1).map((r) => r.name + ' ' + r.val).join('; ') + ' | 0.100001: ' + spread(v2).map((r) => r.val).join('; '),
    spread(v1).length >= 2 && spread(v1).every((r) => !/[1-9]/.test(r.val)) && v1.val(/^Mean/) && /^0\.10*$/.test(n(v1.val(/^Mean/))) &&
    spread(v2).length >= 2 && spread(v2).every((r) => /[1-9]/.test(r.val)), { v1: v1.rows, v2: v2.rows });
  // SR10
  const C = /^Correlation/;
  const big = await stats(browser, two([['1e90', '1e90'], ['2e90', '2e90'], ['3e90', '3e90']])), tiny = await stats(browser, two([['1e-90', '1e-90'], ['2e-90', '2e-90'], ['3e-90', '3e-90']]));
  const neg = await stats(browser, two([['1e90', '-1e90'], ['2e90', '-2e90'], ['3e90', '-3e90']]));
  check('SR10', 'r with 10⁹⁰: ' + big.val(C) + ', 10⁻⁹⁰: ' + tiny.val(C) + ', y = −x: ' + neg.val(C), big.val(C) === '1.0000' && tiny.val(C) === '1.0000' && neg.val(C) === '−1.0000', { big: big.rows, tiny: tiny.rows, neg: neg.rows });
  // SR11
  const both = async (page) => ({ expr: await putExpr(/^P\(/)(page), bars: null });
  const shade = async (page) => ({ bars: await bars(page) });
  const b1 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '1.0000000001', '2'), shade), b1e = await stats(browser, D('binom', { n: '2', p: '0.5' }, '1.0000000001', '2'), both);
  const b2 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '0', '0.9999999999'), shade), b2e = await stats(browser, D('binom', { n: '2', p: '0.5' }, '0', '0.9999999999'), both);
  const b3 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '0.5', '0.9'), shade);
  const main = (s) => s.rows.find((r) => /shaded/.test(r.small)) || {};
  const same = (r, i, j) => !!r && r.length === 3 && r[i] === r[j];
  check('SR11', 'integer ends: ' + [b1, b2, b3].map((s) => (main(s).name || '') + ' = ' + main(s).val + ' bars ' + JSON.stringify(s.extra.bars)).join(' | ') + ' | the engine ' + JSON.stringify([b1e.extra.expr, b2e.extra.expr]),
    main(b1).name === 'P(2 ≤ X ≤ 2)' && main(b1).val === '0.25' && same(b1.extra.bars, 0, 1) && !same(b1.extra.bars, 1, 2) &&
    main(b2).name === 'P(0 ≤ X ≤ 0)' && main(b2).val === '0.25' && same(b2.extra.bars, 1, 2) && !same(b2.extra.bars, 0, 1) &&
    /^0(\.0+)?$/.test(main(b3).val || '') && same(b3.extra.bars, 0, 1) && same(b3.extra.bars, 1, 2) &&
    !!b1e.extra.expr && /^(1\/4|0\.25)$/.test(String(b1e.extra.expr.result).replace(/^≈ ?/, '').trim()) && !!b2e.extra.expr && /^(1\/4|0\.25)$/.test(String(b2e.extra.expr.result).replace(/^≈ ?/, '').trim()),
    { b1: b1.rows, b2: b2.rows, b3: b3.rows, e: [b1e.extra, b2e.extra] });
  // SR12
  const i1 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '1.2.3', '1', '0.5'), goA), i2 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '1', '1.2.3'));
  const i3 = await stats(browser, D('binom', { n: '2', p: '0.5' }, '', '1')), ij = await stats(browser, D('binom', { n: '2', p: '0.5' }, '1.2.3', '1'), null, 'ja');
  const rangeRows = (s) => s.rows.filter((r) => /^P\(/.test(r.name));
  check('SR12', 'a = 1.2.3: ' + i1.msg + ' ' + JSON.stringify(i1.extra) + ', rows ' + rangeRows(i1).length + ' (the quantile ' + i1.val(/^Smallest k/) + ') | b = 1.2.3: ' + i2.msg + ', rows ' + rangeRows(i2).length + ' | a empty: ' + (rangeRows(i3)[0] || {}).name + ' | ja: ' + ij.msg,
    /a is not a number/.test(i1.msg) && rangeRows(i1).length === 0 && !!i1.extra && i1.extra.focused === true && i1.extra.invalid[0] === 'true' && i1.val(/^Smallest k/) === '1' &&
    /b is not a number/.test(i2.msg) && rangeRows(i2).length === 0 && (rangeRows(i3)[0] || {}).name === 'P(X ≤ 1)' && /範囲の a が数ではありません/.test(ij.msg),
    { i1: i1.rows, i2: i2.rows, i3: i3.rows, ij: ij.msg });
  // SR13
  const w1 = await stats(browser, D('binom', { n: '10', p: '0.5' }, '1', '3')), w2 = await stats(browser, D('binom', { n: '10', p: '0.5' }, '0.5', '0.9'));
  const w3 = await stats(browser, D('pois', { lam: '4' }, '3', '')), w4 = await stats(browser, D('binom', { n: '10', p: '0.5' }, '0', ''));
  const w5 = await stats(browser, D('norm', { mu: '0', sd: '1' }, '1', '3')), wj = await stats(browser, D('binom', { n: '10', p: '0.5' }, '1', '3'), null, 'ja');
  check('SR13', 'whole numbers: ' + [b1, w1, w2, w3, w4].map((s) => s.info).join(' | ') + ' | normal: "' + w5.info + '" | ja: ' + wj.info,
    b1.info === 'Whole numbers from 1.0000000001 to 2: 2' && w1.info === 'Whole numbers from 1 to 3: 1, 2, 3' && w2.info === 'Whole numbers from 0.5 to 0.9: none (the probability is 0)' &&
    w3.info === 'Whole numbers from 3: 3 and above' && w4.info === 'Whole numbers from 0: 0 to 10 (11 numbers)' && w5.info === '' && wj.info === '1〜3 に含まれる整数：1、2、3',
    [b1.info, w1.info, w2.info, w3.info, w4.info, w5.info, wj.info]);
  check('SR--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
