// QCalc 2.0.0 (0-C, the review of 12-06): a line of the steps that shows the same as the line before it is left out
//   SP01 −1/3 + 1/4 and (−2/3) × (9/4): the sheet of the steps has no line twice in a row (until then "A division as a fraction" gave −1/3
//        again), the last line the answer (−1/12, −3/2)
//   SP02 1,000 random fractions (+ − × ÷ with negative fractions and parentheses), equations, expansions: no two lines in a row the same
//        (QalcSteps.text), each way of working with two lines at least
//   SP--  no page errors
// Usage: node test-steps200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('steps200');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('sp')) return; sessionStorage.setItem('sp', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify({ angle: 'rad', natural: false, keep_eq: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(600);
  const run = async (e) => {
    await page.evaluate((e) => { const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new Event('input', { bubbles: true })); }, e);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await sleep(1800);
    const has = await page.evaluate(() => !!document.querySelector('#history .h-steps .step-chip[data-step="steps"]'));
    if (!has) return { lines: [], has };
    await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip[data-step="steps"]')).pop().click());
    await page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'), m = document.querySelector('#sheet .st-msg'); return (b && !b.disabled) || (m && !/…$/.test(m.textContent)); }, null, { timeout: 60000 }).catch(() => {});
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-all'); if (b && !b.disabled) b.click(); }); await sleep(800);
    const r = await page.evaluate(() => ({ lines: Array.from(document.querySelectorAll('#sheet .st-line .st-math')).map((l) => l.textContent), whys: Array.from(document.querySelectorAll('#sheet .st-line .st-why')).map((l) => l.textContent) }));
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-close'); if (b) b.click(); }); await sleep(300);
    return Object.assign({ has }, r);
  };
  const a = await run('−1/3 + 1/4'), b = await run('(−2/3) × (9/4)');
  const twice = (ls) => ls.some((l, i) => i > 0 && l === ls[i - 1]);
  check('SP01', '−1/3 + 1/4 and (−2/3) × (9/4): no line twice in a row, the answers −1/12 and −3/2',
    a.has && b.has && !twice(a.lines) && !twice(b.lines) && /−1\/12$|−\s*1\s*\/\s*12$/.test(a.lines[a.lines.length - 1] || '') && /−3\/2$|−\s*3\s*\/\s*2$/.test(b.lines[b.lines.length - 1] || '') && !a.whys.some((w) => /division as a fraction/.test(w)), { a, b });
  // (2.2.1, S4: what is typed is read by the tree of the calculator for the steps too: until then sin²(x) had none, and √2x was read as √2 · x)
  const s1 = await run('diff(sin²(x))'), s2 = await run('diff(√2x)');
  check('SP03', 'the steps of diff(sin²(x)) and diff(√2x)', s1.has && s2.has && s1.lines.length > 1 && s2.lines.length > 1 && /sin/.test(s1.lines[s1.lines.length - 1]), { s1, s2 });
  await seedPage(page, SEED);
  const fz = await page.evaluate(() => {
    const R = (lo, hi) => lo + Math.floor(RND() * (hi - lo + 1));
    const fr = () => { const p = R(-9, 9) || 1, q = R(1, 9); const t = q === 1 ? String(p) : p + '/' + q; return p < 0 ? '(' + t.replace('-', '−') + ')' : t; };
    const exprs = [];
    for (let i = 0; i < 700; i++) { const k = R(2, 3); let e = fr(); for (let j = 1; j < k; j++) e += [' + ', ' − ', ' × ', ' ÷ '][R(0, 3)] + fr(); exprs.push(e.replace(/^\((−[^)]*)\)/, '$1')); }
    for (let i = 0; i < 200; i++) exprs.push(R(1, 5) + 'x + ' + R(-9, 9) + ' = ' + R(-9, 9));
    for (let i = 0; i < 100; i++) exprs.push('(x + ' + R(-5, 5) + ')(x − ' + R(1, 5) + ')');
    let built = 0, bad = [], short = [];
    for (const e of exprs) {
      let r = null;
      try { r = window.QalcSteps.build(e); } catch (x) { bad.push([e, 'throw ' + x.message]); continue; }
      if (!r) continue;
      built++;
      for (const k of r.order) {
        const ls = r.methods[k];
        if (!Array.isArray(ls)) continue;
        if (ls.length < 2) short.push([e, k]);
        const t = ls.map((L) => (L.text !== undefined ? '\u0000' + L.text : window.QalcSteps.text(L)));
        for (let i = 1; i < t.length; i++) if (t[i] === t[i - 1]) { bad.push([e, k, t[i]]); break; }
      }
    }
    return { n: exprs.length, built, bad: bad.slice(0, 5), nbad: bad.length, short: short.slice(0, 5) };
  });
  check('SP02', fz.n + ' random fractions, equations and expansions (' + fz.built + ' with steps): no two lines in a row the same, two lines at least', fz.nbad === 0 && fz.short.length === 0 && fz.built > 600, fz);
  check('SP--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
