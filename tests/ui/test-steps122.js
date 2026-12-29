// QCalc 1.22.0 (the owner's request of 12-05, 8): more steps of the working — fractions (a common denominator, reducing), expanding
// and factoring, simple integrals (polynomials, the basic functions, a substitution u = ax + b, integration by parts); every line is
// checked with the engine; what cannot be written is not written. The values were worked out by hand and with the engine.
//   SX01 1/3 + 1/4: "Steps" in the row under the answer; the lines 1/3 + 1/4, 4/12 + 3/12 (the common denominator 12), 7/12
//   SX02 2/3 × 9/4 = 3/2 ((2 × 9) / (3 × 4), 18/12, reduced by 6); 3/4 ÷ 9/8 as the engine reads it ((3/4)/9)/8 = 1/96, with the
//        reciprocal; 6/8 reduced to 3/4
//   SX03 expanding (x + 1)(x − 2): each term by each term, x² − 2x + x − 2, x² − x − 2; (2x + 3)²: the formula, 4x² + 12x + 9
//   SX04 factoring: x² − 5x + 6 and then "Factor" in the row: the two numbers −2 and −3, (x − 2)(x − 3); factor(6x² + 9x) = 3x(2x + 3)
//   SX05 a cubic: factor(2x³ − 3x² − 3x + 2): the factor theorem P(−1) = 0, (x + 1)(2x² − 5x + 2), (x + 1)(2x − 1)(x − 2)
//   SX06 an integral: integrate(3x² + 2x − 1): the sum, the constant factors, the table, x³ + x² − x + C
//   SX07 the substitution: integrate(sin(3x + 1)): u = 3x + 1, (1/3) ∫ sin(u) du, −(1/3) cos(3x + 1) + C (every line checked)
//   SX08 by parts: integrate(x e^x) = x eˣ − eˣ + C; integrate(ln(x)) = x ln(x) − x + C
//   SX09 definite: integrate(x^2, 0, 1): the limits, the value 1/3; integrate(sin(x), 0, pi): 2
//   SX10 not written: integrate(x / (x^2 + 1)) and x² + 1 (no "Steps"); the expression typed alone stays a calculation
//   SX11 every line of SX01–SX09 checked and none left out; Keep in the history: the lines of a fraction worked out (7/12), lines
//        with ∫ not kept
//   SX12 German at 360 px: the reasons in German, nothing wider than the screen
//   SX--  no page errors
// Usage: node test-steps122.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
const left = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: o.h || 915 }, hasTouch: true, isMobile: true, locale: o.lang === 'de' ? 'de-DE' : 'en-US' });
  await ctx.addInitScript(([l]) => {
    try {
      if (sessionStorage.getItem('sx')) return;
      sessionStorage.setItem('sx', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify({ angle: 'rad', natural: false }));
    } catch (e) { }
  }, [o.lang || 'en']);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => window.QalcSteps && /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const A = { ctx, page };
  A.calc = async (e) => {
    await page.evaluate((e) => { const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new Event('input', { bubbles: true })); }, e);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await sleep(1600);
    return page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip')).map((c) => c.dataset.step));
  };
  A.ready = () => page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'), m = document.querySelector('#sheet .st-msg'); return (b && !b.disabled) || (m && !/…$/.test(m.textContent)); }, null, { timeout: 60000 }).catch(() => {});
  A.steps = async () => { await page.evaluate(() => document.querySelector('#history .h-steps .step-chip[data-step="steps"]').click()); await A.ready(); await page.evaluate(() => { const b = document.querySelector('#sheet .st-all'); if (b && !b.disabled && !b.parentNode.hidden) b.click(); }); await sleep(300); };
  A.lines = () => page.evaluate(() => Array.from(document.querySelectorAll('#sheet .st-line')).map((l) => ({ m: l.querySelector('.st-math').textContent, w: l.querySelector('.st-why').textContent, ans: l.classList.contains('st-ans') })));
  A.msg = () => page.evaluate(() => (document.querySelector('#sheet .st-msg') || {}).textContent || '');
  A.close = async () => { await page.evaluate(() => { const b = document.querySelector('#sheet .st-close'); if (b) b.click(); }); await sleep(300); };
  // the steps of one expression: { chips, lines, msg }
  A.run = async (e) => {
    const chips = await A.calc(e);
    if (chips.indexOf('steps') < 0) return { chips, lines: [], msg: '' };
    await A.steps();
    const r = { chips, lines: await A.lines(), msg: await A.msg() };
    if (/left out|could not/.test(r.msg)) left.push([e, r.msg]);
    await A.close();
    return r;
  };
  return A;
}
const ms = (r) => r.lines.map((l) => l.m);
const last = (r) => (r.lines.length ? r.lines[r.lines.length - 1].m : '');

(async () => {
  const browser = await chromium.launch();
  const A = await open(browser);
  const { page } = A;
  // SX01
  const r1 = await A.run('1/3 + 1/4');
  check('SX01', '1/3 + 1/4: "Steps"; 1/3 + 1/4, 4/12 + 3/12, 7/12', r1.chips.indexOf('steps') >= 0 && ms(r1).join(' | ') === '1 / 3 + 1 / 4 | 4 / 12 + 3 / 12 | 7 / 12' && /common denominator 12/.test(r1.lines[1].w), r1);
  // SX02
  const r2a = await A.run('2/3 × 9/4'), r2b = await A.run('3/4 ÷ 9/8'), r2c = await A.run('6/8');
  check('SX02', '2/3 × 9/4 = 3/2 (18/12 reduced by 6); 3/4 ÷ 9/8 = 1/96 (as the engine reads it, with the reciprocal); 6/8 = 3/4',
    ms(r2a).indexOf('(2 × 9) / (3 × 4)') > 0 && ms(r2a).indexOf('18 / 12') > 0 && last(r2a) === '3 / 2' && /by 6/.test(r2a.lines[r2a.lines.length - 1].w)
    && last(r2b) === '1 / 96' && r2b.lines.some((l) => /reciprocal/.test(l.w)) && ms(r2c).join(' | ') === '6 / 8 | 3 / 4', { r2a: ms(r2a), r2b: ms(r2b), r2c: ms(r2c) });
  // SX03
  const r3a = await A.run('(x + 1)(x − 2)'), r3b = await A.run('(2x + 3)^2');
  check('SX03', 'expanding: (x + 1)(x − 2) → x · x + x · (−2) + 1 · x + 1 · (−2), x² − 2x + x − 2, x² − x − 2; (2x + 3)² → 4x² + 12x + 9',
    ms(r3a).join(' | ') === '(x + 1)(x − 2) | x · x + x · (−2) + 1 · x + 1 · (−2) | x² − 2x + x − 2 | x² − x − 2' && /\(a \+ b\)²/.test(r3b.lines[1].w) && last(r3b) === '4x² + 12x + 9', { r3a: ms(r3a), r3b: ms(r3b) });
  // SX04
  await A.calc('x^2 − 5x + 6');
  await page.evaluate(() => { const b = document.querySelector('#history .h-steps .step-chip[data-step="factor"]'); if (b) b.click(); });
  await sleep(2000);
  const chips4 = await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip')).map((c) => c.dataset.step));
  let r4a = { lines: [] };
  if (chips4.indexOf('steps') >= 0) { await A.steps(); r4a = { lines: await A.lines(), msg: await A.msg() }; await A.close(); }
  const r4b = await A.run('factor(6x^2 + 9x)');
  check('SX04', 'factoring: x² − 5x + 6, then "Factor": the two numbers −2 and −3, (x − 2)(x − 3); factor(6x² + 9x) = 3x(2x + 3)',
    last(r4a) === '(x − 2)(x − 3)' && r4a.lines.some((l) => /−2 and −3/.test(l.w)) && last(r4b) === '3x(2x + 3)' && /common factor 3x/.test(r4b.lines[r4b.lines.length - 1].w), { chips4, r4a: ms(r4a), r4b: ms(r4b) });
  // SX05
  const r5 = await A.run('factor(2x^3 − 3x^2 − 3x + 2)');
  check('SX05', 'a cubic: the factor theorem P(−1) = 0, (x + 1)(2x² − 5x + 2), (x + 1)(2x − 1)(x − 2)',
    ms(r5).indexOf('P(−1) = 0') > 0 && ms(r5).indexOf('(x + 1)(2x² − 5x + 2)') > 0 && last(r5) === '(x + 1)(2x − 1)(x − 2)', ms(r5));
  // SX06
  const r6 = await A.run('integrate(3x^2 + 2x − 1)');
  check('SX06', 'integrate(3x² + 2x − 1): the sum, the constant factors, the table: x³ + x² − x + C',
    r6.chips.indexOf('steps') >= 0 && r6.lines.length === 4 && /Sum and difference/.test(r6.lines[1].w) && /constant factor/.test(r6.lines[2].w) && last(r6) === 'x³ + x² − x + C', ms(r6));
  // SX07
  const r7 = await A.run('integrate(sin(3x + 1))');
  check('SX07', 'the substitution u = 3x + 1: (1/3) ∫ sin(u) du, −(1/3) cos(u), −(1/3) cos(3x + 1) + C', ms(r7).indexOf('(1/3) ∫ sin(u) du') > 0 && ms(r7).indexOf('−(1/3) cos(u)') > 0 && last(r7) === '−(1/3) cos(3x + 1) + C' && r7.lines.length === 5, ms(r7));
  // SX08
  const r8a = await A.run('integrate(x e^x)'), r8b = await A.run('integrate(ln(x))');
  check('SX08', 'by parts: x eˣ − ∫ eˣ dx, x eˣ − eˣ + C; ln(x): x ln(x) − ∫ 1 dx, x ln(x) − x + C',
    ms(r8a).indexOf('x e^x − ∫ e^x dx') > 0 && last(r8a) === 'x e^x − e^x + C' && last(r8b) === 'x ln(x) − x + C' && /by parts/.test(r8b.lines[1].w), { r8a: ms(r8a), r8b: ms(r8b) });
  // SX09
  const r9a = await A.run('integrate(x^2, 0, 1)'), r9b = await A.run('integrate(sin(x), 0, pi)');
  check('SX09', 'definite: ∫₀¹ x² dx: the limits, the value 1/3; ∫₀^π sin(x) dx = 2', /limits/.test((r9a.lines[r9a.lines.length - 2] || {}).w || '') && /^1\/3\b/.test(last(r9a)) && /^2\b/.test(last(r9b)), { r9a: ms(r9a), r9b: ms(r9b) });
  // SX10
  const c10a = await A.calc('integrate(x / (x^2 + 1))'), c10b = await A.calc('x^2 + 1');
  check('SX10', 'not written: integrate(x / (x² + 1)), x² + 1: no "Steps"', c10a.indexOf('steps') < 0 && c10b.indexOf('steps') < 0, { c10a, c10b });
  // SX11
  await A.calc('1/3 + 1/4'); await A.steps();
  const nh = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length);
  await page.evaluate(() => document.querySelector('#sheet .st-keep').click()); await sleep(2500);
  const kept = await page.evaluate((n) => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').slice(n).map((h) => [h.expr, h.result]), nh);
  await A.calc('integrate(x e^x)'); await A.steps();
  const nh2 = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length);
  await page.evaluate(() => document.querySelector('#sheet .st-keep').click()); await sleep(2500);
  const kept2 = await page.evaluate((n) => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').slice(n).map((h) => h.expr), nh2);
  check('SX11', 'every line checked, none left out; Keep: the fraction lines worked out (7/12), no line with ∫ kept', left.length === 0 && kept.length === 3 && kept.every((k) => /7\/12|0\.58333/.test(k[1])) && kept2.length >= 1 && kept2.every((e) => !/∫/.test(e)), { left, kept, kept2 });
  await A.ctx.close();
  // SX12
  {
    const G = await open(browser, { lang: 'de', w: 360, h: 780 });
    const chips = await G.calc('integrate(x sin(x))');
    let lines = [], lay = {};
    if (chips.indexOf('steps') >= 0) {
      await G.steps();
      lines = await G.lines();
      lay = await G.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, wide: Array.from(document.querySelectorAll('#sheet *')).filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length }));
    }
    check('SX12', 'German, 360 px: the reasons in German (partielle Integration …), nothing wider than the screen', lines.length >= 3 && /partielle Integration/i.test(lines[1].w) && !lines.some((l) => /Integration by parts|table of integrals/.test(l.w)) && lay.sw <= 360 && lay.wide === 0, { chips, lines: lines.map((l) => l.w + ' → ' + l.m), lay });
    await G.ctx.close();
  }
  check('SX--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
