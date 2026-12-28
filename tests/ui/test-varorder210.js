// (2.1.0, fix/var-backslash) The variable of integrate, sum, product, limit and diff written with a backslash (\t, as the letters of the
// x key put it) or a letter that is a unit or a constant for the engine (t the tonne, k the Boltzmann constant) in the engine's order:
// an unknown, in the expression as well. Up to now integrate(\t^2, \t, 0, 3) was read with \t as the lower limit (Giac then gave −t³),
// sum(\k, \k, 1, 10) gave 2k − k², limit(sin(\t)/\t, \t, 0) stayed as it was, diff(t^3, t) was an error and integrate(t^2, 0, 3, t) was
// 3 t² (t the tonne).
//   VO01 integrate(\t^2, \t, 0, 3) = 9, said to be read in the order integrate(expression, lower limit, upper limit, variable)
//   VO02 sum(\k, \k, 1, 10) = 55
//   VO03 limit(sin(\t)/\t, \t, 0) = 1
//   VO04 integrate(\t^2, \t) = t³/3 + C
//   VO05 sum(\i^2, \i, 1, 4) = 30 (\i a variable; i alone stays the imaginary unit)
//   VO06 diff(t^3, t) = 3t², diff(\t^3, \t, 2) = 6t
//   VO07 the engine's order: integrate(t^2, 0, 3, t) = 9 without the note on the tonne; sum(k^2, 1, 10, \k) = 385; product(j, 1, 5, j) = 120
//   VO08 as before: integrate(t^2, t, 0, 3) = 9, sum(k, k, 1, 10) = 55, integrate(x^2, x, 0, 1) = 1/3, diff(x^3, x) = 3x², 5 t to kg = 5000 kg,
//        sum(n^2, 1, 10, n) = 385, i^2 = −1
//   VO09 the letter t of the x key (touched and held) in ∫: integrate(□) with t typed from the letters, 0 and 3 = 9
//   VO--  no page errors
// Usage: node tests/ui/test-varorder210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 600) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('vo')) return; sessionStorage.setItem('vo', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const lines = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).length);
  // the expression typed into the field and =: the answer of the line (its text: the drawn formula's words left out) and the message
  const calc = async (e) => {
    const n0 = await lines();
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(300);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 60 && (await lines()) === n0; i++) await sleep(200);
    await sleep(400);
    return page.evaluate(() => {
      const it = Array.from(document.querySelectorAll('#history .h-item')).pop();
      const r = it ? it.querySelector('.h-res').cloneNode(true) : null;
      if (r) r.querySelectorAll('.sr-only, .katex-mathml, .katex-html').forEach((x) => x.remove());
      // (a formula as its TeX: KaTeX's annotation, or data-tex where the MathML is left out)
      const tex = it ? Array.from(it.querySelectorAll('.h-res [data-tex], .h-res annotation')).map((x) => x.dataset.tex || x.textContent) : [];
      return { res: r ? r.textContent.replace(/\s+/g, ' ').trim() : null, tex, note: it ? ((it.querySelector('.h-note') || {}).textContent || '') : '', msg: document.getElementById('msg').textContent };
    });
  };
  const ans = (r) => ((r && r.res) || '') + ' ' + ((r && r.tex) || []).join(' ');
  const said = (r) => ((r && r.note) || '') + ' ' + ((r && r.msg) || '');
  let r = await calc('integrate(\\t^2, \\t, 0, 3)');
  check('VO01', 'integrate(\\t^2, \\t, 0, 3) = 9', /(^|[^\d])9(\s|$)/.test(ans(r)) && /Read in the order integrate/.test(said(r)), r);
  r = await calc('sum(\\k, \\k, 1, 10)');
  check('VO02', 'sum(\\k, \\k, 1, 10) = 55', /\b55\b/.test(ans(r)), r);
  r = await calc('limit(sin(\\t)/\\t, \\t, 0)');
  check('VO03', 'limit(sin(\\t)/\\t, \\t, 0) = 1', /(^|[^\d])1(\s|$)/.test(ans(r)) && !/incomplete/.test(said(r)), r);
  r = await calc('integrate(\\t^2, \\t)');
  check('VO04', 'integrate(\\t^2, \\t) = t³/3 + C', /\\frac\{t\^\{3\}\}\{3\}\s*\+\s*C|t\^\{3\}.*3.*C/.test(ans(r)), r);
  r = await calc('sum(\\i^2, \\i, 1, 4)');
  check('VO05', 'sum(\\i^2, \\i, 1, 4) = 30', /\b30\b/.test(ans(r)), r);
  const d1 = await calc('diff(t^3, t)'), d2 = await calc('diff(\\t^3, \\t, 2)');
  check('VO06', 'diff(t^3, t) = 3t², diff(\\t^3, \\t, 2) = 6t', /3\s*t\^\{2\}|3t²/.test(ans(d1)) && /6\s*t\b|6t/.test(ans(d2)), { d1, d2 });
  const e1 = await calc('integrate(t^2, 0, 3, t)'), e2 = await calc('sum(k^2, 1, 10, \\k)'), e3 = await calc('product(j, 1, 5, j)');
  check('VO07', "the engine's order: 9, 385, 120, no note on the tonne", /(^|[^\d])9(\s|$)/.test(ans(e1)) && !/Ton/.test(said(e1)) && /\b385\b/.test(ans(e2)) && /\b120\b/.test(ans(e3)), { e1, e2, e3 });
  const B = [['integrate(t^2, t, 0, 3)', /(^|[^\d])9(\s|$)/], ['sum(k, k, 1, 10)', /\b55\b/], ['integrate(x^2, x, 0, 1)', /\\frac\{1\}\{3\}|1\/3/], ['diff(x^3, x)', /3\s*x\^\{2\}|3x²/],
    ['5 t to kg', /5[\s, ]*000\s*kg/], ['sum(n^2, 1, 10, n)', /\b385\b/], ['i^2', /−1|-1/]];
  const bad = [];
  for (const [e, re] of B) { const x = await calc(e); if (!re.test(ans(x))) bad.push([e, x]); }
  check('VO08', 'as before (7 expressions)', !bad.length, bad);
  // VO09: ∫ key, then t from the letters of the x key (touched and held), ^2, the limits typed in the field
  await page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#toolbar .key')).find((b) => b.textContent.trim() === 'x'); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
  await sleep(600);
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#toolbar .key')).find((b) => b.textContent.trim() === 'x'); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
  await sleep(200);
  const t = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#varpop .key')).find((x) => x.textContent === 't'); if (!b) return null; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); return document.getElementById('expr').value; });
  r = await calc('integrate(' + (t || '?') + '^2, ' + (t || '?') + ', 0, 3)');
  check('VO09', 'the letter t of the x key (' + JSON.stringify(t) + ') in ∫: 9', t === '\\t' && /(^|[^\d])9(\s|$)/.test(ans(r)), { t, r });
  check('VO--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
