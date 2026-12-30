// QCalc 1.22.0 (the owner's choice of 12-05, 2): "Copy as LaTeX" in the menu of a line of the history (⋯), made from the TeX that draws
// the math notation; = and ≈ as shown (both when both are there); free
//   LX01 the menu of a line has "Copy as LaTeX" (under "Others" since 2.4.0, D-236) after "Copy expression", for everyone (no QCalc Pro)
//   LX02 1/3 + 1/6: \frac{1}{3} + \frac{1}{6} = \frac{1}{2} = 0.5 (both lines of the answer, as shown)
//   LX03 sqrt(2) (exact and approximate): \sqrt{2} = … \approx 1.414…, both
//   LX04 integrate(x^2*sin(x), 0, pi) + 1/3: the integral sign with its limits, = π² − 11/3 and ≈ 6.2029…
//   LX05 2^10 / 3 and a power: ^{10}; a matrix typed with its rows in brackets ([[1, 2], [3, 4]] × 2): one \begin{bmatrix} on each side
//   LX06 German (decimal comma): 1,5 + 2,25 → 1{,}5 + 2{,}25 = 3{,}75 (no \char)
//   LX07 units as \mathrm{…}, "to" as an arrow: 5 km to m → 5\,\mathrm{km} \;\rightarrow\; \mathrm{m} = 5000\,\mathrm{m}; 9.8 m/s^2 × 3 s →
//        9.8\,\mathrm{m}/\mathrm{s}^{2} \cdot 3\,\mathrm{s} = 29.4\,\mathrm{m}/\mathrm{s}
//   LX08 what the notation cannot read stays text (\text{…}); the LaTeX has no command of the screen only (\htmlClass, \htmlData,
//        \char, \displaystyle) and its braces are balanced, for each case above
//   LX--  no page errors
// Usage: node test-latex122.js <url> [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const J = LANG === 'ja';
const T = (en, ja) => (J ? ja : en);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
async function open(browser, lang, pro) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, hasTouch: true, isMobile: true, locale: lang === 'de' ? 'de-DE' : lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((l) => {
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
    try {
      if (sessionStorage.getItem('lx')) return; sessionStorage.setItem('lx', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const H = { ctx, page };
  H.calc = async (e) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  };
  // the menu of the newest line: its items, then "Copy as LaTeX" chosen; what was copied
  H.menu = async () => {
    await page.evaluate(() => { const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); });
    await sleep(600);
    return page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).map((b) => b.textContent.trim()));
  };
  H.tex = async () => {
    const items = await H.menu();
    await page.evaluate(() => { const b = document.querySelector('#sheet button[data-key="copy-tex"]'); if (b) b.click(); });
    await sleep(500);
    const got = await page.evaluate(() => window.__copied.slice(-1)[0] || null);
    await page.evaluate(() => { window.__copied = []; });
    return { items, tex: got };
  };
  return H;
}
const balanced = (t) => { let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '\\') { i++; continue; } if (t[i] === '{') d++; else if (t[i] === '}' && --d < 0) return false; } return d === 0; };
const clean = (t) => !!t && !/\\(htmlClass|htmlData|char|displaystyle)/.test(t) && balanced(t);

(async () => {
  const browser = await chromium.launch();
  const all = [];
  {
    const H = await open(browser, LANG, false);
    await H.calc('1/3 + 1/6');
    const a = await H.tex();
    const ci = a.items.findIndex((x) => /(Copy expression|式をコピー)/.test(x)), li = a.items.findIndex((x) => /^(Copy as LaTeX|LaTeX でコピー)$/.test(x));
    check('LX01', 'the menu: "' + T('Copy as LaTeX', 'LaTeX でコピー') + '" after "' + T('Copy expression', '式をコピー') + '", without QCalc Pro', ci >= 0 && li > ci && a.items[li] === T('Copy as LaTeX', 'LaTeX でコピー'), a.items);
    check('LX02', '1/3 + 1/6: \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2} = 0.5 (as shown)', a.tex === '\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2} = 0.5', a.tex);
    all.push(a.tex);
    await H.calc('sqrt(2)');
    const b = await H.tex();
    check('LX03', 'sqrt(2): \\sqrt{2}, then = and \\approx 1.414… (both)', !!b.tex && /^\\sqrt\{2\} = .*\\approx 1\{?\.\}?414/.test(b.tex) || /^\\sqrt\{2\} \\approx 1\{?\.\}?414/.test(b.tex || ''), b.tex);
    all.push(b.tex);
    await H.calc('integrate(x^2*sin(x), 0, pi) + 1/3');
    const c = await H.tex();
    check('LX04', 'the integral with its limits, = π² − 11/3, ≈ 6.2029…', !!c.tex && /\\int_\{0\}\^\{\\pi\}/.test(c.tex) && /= \\pi\^\{2\} - \\frac\{11\}\{3\}/.test(c.tex) && /\\approx 6\.202\\,937/.test(c.tex), c.tex);
    all.push(c.tex);
    await H.calc('2^10 / 3');
    const d1 = await H.tex();
    await H.calc('[[1, 2], [3, 4]] * 2');
    const d2 = await H.tex();
    check('LX05', 'a power ^{10}; a matrix \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}', !!d1.tex && /2\^\{10\}/.test(d1.tex) && !!d2.tex && d2.tex === '\\begin{bmatrix}1 & 2 \\\\ 3 & 4\\end{bmatrix} \\times 2 = \\begin{bmatrix}2 & 4 \\\\ 6 & 8\\end{bmatrix}', [d1.tex, d2.tex]);
    all.push(d1.tex, d2.tex);
    await H.calc('5 km to m');
    const g = await H.tex();
    check('LX07', 'units: 5 km to m', !!g.tex && /\\mathrm\{km\}/.test(g.tex) && /\\rightarrow/.test(g.tex) && g.tex === '5\\,\\mathrm{km} \\;\\rightarrow\\; \\mathrm{m} = 5000\\,\\mathrm{m}', g.tex);
    all.push(g.tex);
    await H.calc('9.8 m/s^2 * 3 s');
    const g2 = await H.tex();
    all.push(g2.tex);
    check('LX07b', '9.8 m/s² × 3 s: = 29.4\\,\\mathrm{m}/\\mathrm{s}', !!g2.tex && g2.tex === '9.8\\,\\mathrm{m}/\\mathrm{s}^{2} \\cdot 3\\,\\mathrm{s} = 29.4\\,\\mathrm{m}/\\mathrm{s}', g2.tex);
    await H.calc('today');
    const h = await H.tex();
    all.push(h.tex);
    check('LX08', 'what the notation cannot read stays text; no command of the screen only, braces balanced: ' + all.length + ' cases', !!h.tex && /\\text\{/.test(h.tex) && all.every(clean), all);
    await H.ctx.close();
  }
  {
    const H = await open(browser, 'de', true);
    await H.calc('1,5 + 2,25');
    const a = await H.tex();
    check('LX06', 'German: 1{,}5 + 2{,}25 = 3{,}75', a.tex === '1{,}5 + 2{,}25 = 3{,}75', a.tex);
    await H.ctx.close();
  }
  check('LX--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
