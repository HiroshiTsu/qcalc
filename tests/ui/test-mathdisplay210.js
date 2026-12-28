// (2.1.0, feature/math-display, PoC-2 and the owner's choice of 12-13) The formulas of the answers: the words a screen reader gets, in the
// page's language (QCalc's own, not KaTeX's MathML), and MathJax 4 for an answer too wide for its line (drawn again in lines).
//   MD01 English: x^2 + 1/3 = … drawn by KaTeX, hidden from a screen reader (aria-hidden), with the words "equals x squared plus 1 over 3"
//        (.sr-only); no MathML
//   MD02 Japanese: the same answer, 「イコール x の 2 乗 たす 3 分の 1」
//   MD03 the words of 14 formulas in English (½, √2, x³, ∫ with limits, Σ, Π, lim from the right, d/dx of order 2, a matrix, 2 × 10⁻³,
//        a root of a sum in brackets, cos(x)³, y″ of a differential equation, ≈)
//   MD04 the 10 languages: "= 1/2" in each, in its own words
//   MD05 answers that fit stay KaTeX's: MathJax is not read (window.MathJax not set)
//   MD06 an answer too wide for 360 px ((x⁹ + 2x⁸ + … + 7x³)^(1/3)): drawn again by MathJax 4.1.3 in lines, now within its line; the
//        words kept, MathJax's drawing hidden from a screen reader; no file of MathJax missing
//   MD07 √(x⁷ + 2x⁶ + … + 8), whose first drawing by MathJax was 16 px too wide in the history: within its line in the history
//   MD08 the line kept after the next calculation in the history: drawn again in the history's width, within it
//   MD09 the phone turned (360 → 740 px wide): the lines drawn again in the new width
//   MD10 with "Wrap: Never (scroll sideways)": not drawn again (it scrolls, as the setting says); MathJax not read
//   MD11 the list "Technologies in use": the row "Long formulas" (MathJax 4.1.3) available before, in use after (with the number of formulas)
//   MD12 a decimal comma (German, 1.234,5): the words say the number with its comma ("1,5"); a wide answer drawn again by MathJax too
//   MD--  no page errors
// "Within its line": at most 3 px wider than the line (KaTeX's drawing of a root ends with a strut 2 px wide; MathJax's lines of a root may
// be 2 px wider than the width it breaks at), as app.js fitLines and mjRedraw allow.
// Usage: node tests/ui/test-mathdisplay210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [], missing = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

const WIDE = '(x^9 + 2x^8 + 3x^7 + 4x^6 + 5x^5 + 6x^4 + 7x^3)^(1/3)';
const ROOT = 'sqrt(x^7 + 2x^6 + 3x^5 + 4x^4 + 5x^3 + 6x^2 + 7x + 8)';

async function open(browser, o) {
  o = Object.assign({ lang: 'en', settings: {}, width: 360 }, o || {});
  const ctx = await browser.newContext({ viewport: { width: o.width, height: 780 }, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('md')) return; sessionStorage.setItem('md', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings)));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => { if (/mathjax/.test(r.url())) missing.push(r.url().split('/assets/').pop()); });
  page.on('response', (r) => { if (/mathjax/.test(r.url()) && r.status() >= 400) missing.push(r.status() + ' ' + r.url().split('/').slice(-3).join('/')); });
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => window.qalcMathWords && /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).length; });
  // = and the answer kept in the field: its lines (class, widths, the words, MathML, MathJax, hidden from a screen reader)
  const lines = (sel) => page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).map((l) => ({
    cls: l.className, w: l.clientWidth, sw: l.scrollWidth, words: (l.querySelector(':scope > .sr-only') || {}).textContent || '',
    mml: !!l.querySelector('.katex-mathml'), katex: !!l.querySelector('.katex'), mj: !!l.querySelector('mjx-container'),
    hidden: Array.from(l.querySelectorAll(':scope > .katex, :scope > .mj-box')).every((x) => x.getAttribute('aria-hidden') === 'true')
  })), sel);
  const calc = async (e, wait) => {
    const n0 = await hist();
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(500);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 60 && (await hist()) === n0; i++) await sleep(200);
    await sleep(wait || 600);
    return lines('#preview > .r-line');
  };
  return { ctx, page, calc, lines };
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  // MD01
  let r = await P.calc('x^2 + 1/3');
  check('MD01', 'English: ' + JSON.stringify(r[0] && r[0].words), r.length === 1 && /math/.test(r[0].cls) && r[0].katex && r[0].hidden && !r[0].mml && r[0].words === 'equals x squared plus 1 over 3', r);
  // MD03
  const W3 = [
    ['= 1/2', 'equals 1 over 2'], ['= √(2)', 'equals the square root of 2'], ['x^3', 'x cubed'],
    ['integrate(x^2, 0, 1)', 'the integral from 0 to 1 of x squared d x'], ['sum(1/k^2, 1, ∞, k)', 'the sum of 1 over k squared for k from 1 to infinity'],
    ['product(k, 1, n, k)', 'the product of k for k from 1 to n'], ['limit(1/x, 0, x, 1)', 'the limit of 1 over x as x approaches 0 from the right'],
    ['diff(sin(x), x, 2)', 'the derivative of order 2 of sine of x with respect to x'], ['[1 2; 3 4]', 'the 2 by 2 matrix; row 1: 1, 2; row 2: 3, 4'],
    ['2E-3', '2 times 10 to the power of minus 3'], ['sqrt(x^2 + 1)', 'the square root of open bracket x squared plus 1 close bracket'],
    ['cos(x)^3', 'open bracket cosine of x close bracket cubed'], ['dsolve(diff(y, x) = y, 2, 1)', 'the solution of the differential equation y prime equals y with y of 1 equal to 2'], ['dsolve(diff(y, x, 2) = −y)', 'the solution of the differential equation y prime prime equals minus y'],
    ['= π/2 ≈ 1.5707963267949', 'equals pi over 2 is approximately 1.5707963267949']];
  const got3 = await P.page.evaluate((W) => W.map(([t]) => window.qalcMathWords(t)), W3);
  const bad3 = W3.filter((w, i) => got3[i] !== w[1]).map((w, i) => [w[0], got3[W3.indexOf(w)]]);
  check('MD03', 'the words of ' + W3.length + ' formulas in English: ' + (W3.length - bad3.length) + ' as expected', !bad3.length, bad3);
  // MD05
  await P.calc('integrate(x^2, 0, 1)'); await P.calc('sqrt(8)'); await P.calc('x^2 + 2x + 1');
  const mj5 = await P.page.evaluate(() => typeof window.MathJax);
  check('MD05', 'answers that fit stay KaTeX\'s: window.MathJax is ' + mj5, mj5 === 'undefined');
  // MD11 (before)
  const techRow = async (Q) => {
    await Q.page.evaluate(() => window.qalcOpen('calc')); await sleep(300);
    await Q.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await Q.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
    await Q.page.evaluate(() => document.querySelector('.panel.open .tech-row-link').click());
    await Q.page.waitForFunction(() => { const ps = document.querySelectorAll('.panel.open'); const b = ps[ps.length - 1].querySelector('.panel-body'); return b && b.dataset.tech; }, null, { timeout: 20000 });
    const row = await Q.page.evaluate(() => { const x = document.querySelector('.panel.open .tech-row[data-id="mathjax"]'); return x ? { state: x.dataset.state, ver: x.querySelector('.tech-ver').textContent, why: x.querySelector('.tech-why').textContent } : null; });
    await Q.page.evaluate(() => window.qalcOpen('calc')); await sleep(400);
    return row;
  };
  const before = await techRow(P);
  // MD06
  r = await P.calc(WIDE, 2500);
  const mjv = await P.page.evaluate(() => window.MathJax && window.MathJax.version);
  check('MD06', 'too wide: drawn by MathJax ' + mjv + ', ' + (r[0] && r[0].sw) + ' of ' + (r[0] && r[0].w) + ' px, the words kept, no file missing',
    r.length === 1 && /\bmj\b/.test(r[0].cls) && r[0].mj && !r[0].katex && r[0].sw <= r[0].w + 3 && r[0].hidden && /^equals open bracket x to the power of 9 plus/.test(r[0].words) && mjv === '4.1.3' && !missing.length, { r, missing });
  // MD07, MD08
  await P.calc(ROOT, 2500);
  await P.calc('1+1', 2500);
  const h = await P.lines('#history .h-res > .r-line.mj');
  check('MD07', 'the root of a sum and the line before in the history: ' + h.map((x) => x.sw + '/' + x.w).join(', ') + ' px',
    h.length === 2 && h.every((x) => x.mj && x.sw <= x.w + 3 && x.hidden && x.words), h);
  check('MD08', 'in the history\'s width (' + (h[0] && h[0].w) + ' px, the field\'s ' + (r[0] && r[0].w) + ')', h.length === 2 && h[0].w !== r[0].w && h[0].sw <= h[0].w + 3, h);
  // MD09
  await P.page.setViewportSize({ width: 740, height: 400 });
  await sleep(2500);
  const h9 = await P.lines('#history .h-res > .r-line.mj');
  check('MD09', 'turned (740 px): ' + h9.map((x) => x.sw + '/' + x.w).join(', ') + ' px', h9.length === 2 && h9.every((x) => x.mj && x.sw <= x.w + 3 && x.w !== h[0].w), h9);
  await P.page.setViewportSize({ width: 360, height: 780 });
  await sleep(1500);
  // MD11 (after)
  const after = await techRow(P);
  check('MD11', 'the list: Long formulas ' + (before && before.state) + ' → ' + (after && after.state) + ' (' + (after && after.ver) + '; ' + (after && after.why) + ')',
    !!before && before.state === 'ok' && !!after && after.state === 'use' && after.ver === 'MathJax 4.1.3' && /^\d+ formulas of this session/.test(after.why), { before, after });
  await P.ctx.close();
  // MD02
  P = await open(browser, { lang: 'ja' });
  r = await P.calc('x^2 + 1/3');
  check('MD02', '日本語：' + (r[0] && r[0].words), r.length === 1 && r[0].words === 'イコール x の 2 乗 たす 3 分の 1' && r[0].hidden && !r[0].mml, r);
  await P.ctx.close();
  // MD04
  const W4 = { en: 'equals 1 over 2', ja: 'イコール 2 分の 1', de: 'gleich 1 durch 2', es: 'igual a 1 entre 2', fr: 'égale 1 sur 2', it: 'uguale 1 fratto 2',
    'pt-BR': 'igual a 1 sobre 2', id: 'sama dengan 1 per 2', ko: '이퀄 2 분의 1', 'zh-TW': '等於 2 分之 1' };
  const got4 = {};
  for (const lang of Object.keys(W4)) {
    const Q = await open(browser, { lang });
    got4[lang] = await Q.page.evaluate(() => window.qalcMathWords('= 1/2'));
    await Q.ctx.close();
  }
  const bad4 = Object.keys(W4).filter((l) => got4[l] !== W4[l]);
  check('MD04', 'the 10 languages: ' + Object.keys(W4).map((l) => l + ' «' + got4[l] + '»').join(', '), !bad4.length, bad4);
  // MD10
  P = await open(browser, { settings: { wrap: 'none' } });
  r = await P.calc(WIDE, 2500);
  const mj10 = await P.page.evaluate(() => typeof window.MathJax);
  check('MD10', '"Never (scroll sideways)": ' + (r[0] && r[0].sw) + ' of ' + (r[0] && r[0].w) + ' px, KaTeX, window.MathJax ' + mj10, r.length === 1 && r[0].katex && !r[0].mj && r[0].sw > r[0].w && mj10 === 'undefined', r);
  await P.ctx.close();
  // MD12
  P = await open(browser, { lang: 'de', settings: { numfmt: 'comma' } });
  const w12 = await P.page.evaluate(() => window.qalcMathWords('x^2 + 1.5'));
  r = await P.calc('(x^9 + 2,5x^8 + 3x^7 + 4x^6 + 5x^5 + 6x^4 + 7x^3)^(1/3)', 2500);
  check('MD12', 'decimal comma: «' + w12 + '»; the wide answer: ' + (r[0] && r[0].sw) + '/' + (r[0] && r[0].w) + ' px, «' + (r[0] && r[0].words.slice(0, 60)) + '»',
    w12 === 'x Quadrat plus 1,5' && r.length === 1 && r[0].mj && r[0].sw <= r[0].w + 3 && /2,5 x hoch 8/.test(r[0].words), { w12, r });
  await P.ctx.close();
  check('MD--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
