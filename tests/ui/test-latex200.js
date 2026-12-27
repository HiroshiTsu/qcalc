// QCalc 2.0.0 (0-C, the review of 12-06): "Copy as LaTeX"
//   LT01 an answer with functions, (√(π) × erf(1)) / 2 (integrate(e^(−x²), 0, 1)): math TeX (\frac, \sqrt{\pi}, \operatorname{erf}), not
//        \text{…}; then \approx 0.746…
//   LT02 <, > and | in a text: \textless{}, \textgreater{}, \textbar{} (x^2 < 4 and abs(x) > 2: the answers as text), never a bare < > |
//        inside \text{}
//   LT03 "#n" of an expression: the value of that line (3/7 → \frac{3}{7}; its expression when the value cannot be put in); no \# left
//   LT--  no page errors
// Usage: node test-latex200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
const balanced = (t) => { let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '\\') { i++; continue; } if (t[i] === '{') d++; else if (t[i] === '}' && --d < 0) return false; } return d === 0; };
// the text inside each \text{…}
const texts = (t) => { const out = []; let i = 0; while ((i = t.indexOf('\\text{', i)) >= 0) { let d = 0, j = i + 5; for (; j < t.length; j++) { if (t[j] === '\\') { j++; continue; } if (t[j] === '{') d++; else if (t[j] === '}' && --d === 0) break; } out.push(t.slice(i + 6, j)); i = j; } return out; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
    try {
      if (sessionStorage.getItem('lt')) return; sessionStorage.setItem('lt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, keep_eq: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const calc = async (e) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1600);
  };
  const tex = async () => {
    await page.evaluate(() => { const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); }); await sleep(600);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => /LaTeX/.test(x.textContent)); if (b) b.click(); }); await sleep(500);
    const got = await page.evaluate(() => window.__copied.slice(-1)[0] || null);
    await page.evaluate(() => { window.__copied = []; });
    return got;
  };
  // LT01
  await calc('integrate(e^(-x^2), 0, 1)');
  const a = await tex();
  check('LT01', 'an answer with functions as math TeX: ' + a, !!a && /= \\frac\{\\sqrt\{\\pi\}.*\\operatorname\{erf\}\\left\(1\\right\)\}\{2\}/.test(a) && !/\\text\{\(√/.test(a) && /\\approx 0\.746/.test(a) && balanced(a), a);
  // LT02
  await calc('x^2 < 4');
  const b1 = await tex();
  await calc('abs(x) > 2');
  const b2 = await tex();
  const inText = texts(b1 || '').concat(texts(b2 || ''));
  check('LT02', '< > | in a text as \\textless{} \\textgreater{} \\textbar{}: ' + [b1, b2].join('  ||  '), !!b1 && !!b2 && inText.length > 0 && inText.every((t) => !/[<>|]/.test(t.replace(/\\text(less|greater|bar)\{\}/g, ''))) && /\\textless\{\}/.test(b1 + b2) && balanced(b1) && balanced(b2), { b1, b2, inText });
  // LT03
  await calc('3/7');
  const n7 = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').pop().n);
  await calc('#' + n7 + ' × 10');
  const c = await tex();
  check('LT03', '"#' + n7 + ' × 10": the value of #' + n7 + ' (3/7): ' + c, !!c && /^(\\left\()?\\frac\{3\}\{7\}(\\right\))? \\times 10 = \\frac\{30\}\{7\}/.test(c) && !/\\#/.test(c) && balanced(c), c);
  check('LT--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
