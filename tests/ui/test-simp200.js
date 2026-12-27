// QCalc 2.0.0 (group 1, item 3): simplifying logic expressions (it.js, free)
//   SI01 Σm(0, 2, 5, 7, 8, 10, 13, 15) of A, B, C, D: the smallest sum B̄D̄ + BD (2 terms, 4 letters, ✓); the Karnaugh map of 4 × 4 with frames
//        (the four corners in parts), the canonical forms
//   SI02 600 random functions of 2 to 5 variables (some with don't-cares): the sum and the product agree with the function on every row; the
//        number of terms is the smallest (a search over every set of prime implicants, for up to 4 variables)
//   SI03 AB + A̅C + BC: BC is not needed (AB + A̅C); the steps with the names of the laws each ✓; Σm(1, 3, 7) + d(5) = C (the don't-care used)
//   SI04 ΠM(0, 3, 5, 6) of A, B, C: the same function as A ⊕ B ⊕ C; Quine–McCluskey shows the rounds, the primes ✱ and the chart with ◎
//   SI05 what is wrong: 9 variables (up to 8 since item 26 of the review of 12-07 16:10), a number too large for the variables; a bit string: said where to go
//   SI06 German, dark, 360 px, large text: nothing wider than the screen, the map fits
//   SI--  no page errors
// Usage: node test-simp200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('simp200');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('si')) return; sessionStorage.setItem('si', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, it_sym: 'exam' }, o.dark ? { appearance: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('simplify')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(500); };
  H.set = async (ex, vars) => {
    await page.evaluate(([ex, vars]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = p.querySelectorAll('.it-in'); ins[0].value = ex; if (vars !== undefined) ins[1].value = vars; ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, [ex, vars]);
    await sleep(600);
    return page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { ans: Array.from(p.querySelectorAll('.it-ans')).map((x) => x.textContent), notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent), msg: (p.querySelector('.it-msg') || {}).textContent || '',
        map: !!p.querySelector('.it-kmap'), cells: p.querySelectorAll('.it-kmap .it-k-c').length, frames: p.querySelectorAll('.it-kmap .it-k-g').length, steps: Array.from(p.querySelectorAll('.it-step')).map((s) => [s.querySelector('.it-why').textContent, s.querySelector('.it-sx').textContent]),
        bad: p.querySelectorAll('.it-bad').length, tbls: Array.from(p.querySelectorAll('.it-tbl')).map((tb) => Array.from(tb.querySelectorAll('tr')).map((r) => Array.from(r.cells).map((x) => x.textContent))) };
    });
  };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, { settings: { it_sym: 'math' } });
  const { page } = H;
  await H.openTool();
  // SI01
  const r1 = await H.set('Σm(0, 2, 5, 7, 8, 10, 13, 15)', 'A, B, C, D');
  check('SI01', 'Σm(0, 2, 5, 7, 8, 10, 13, 15): (¬B ∧ ¬D) ∨ (B ∧ D), 2 terms 4 letters ✓; a 4 × 4 map with frames; the canonical forms',
    /\(¬B ∧ ¬D\) ∨ \(B ∧ D\)|\(B ∧ D\) ∨ \(¬B ∧ ¬D\)|¬B ∧ ¬D ∨ B ∧ D|B ∧ D ∨ ¬B ∧ ¬D/.test(r1.ans[0]) && /✓/.test(r1.ans[0]) && r1.notes.some((n) => /2 terms, 4 letters/.test(n)) && r1.cells === 16 && r1.frames >= 5 && r1.bad === 0 && r1.tbls[0][1][1] === 'ΠM(1, 3, 4, 6, 9, 11, 12, 14)', { ans: r1.ans, frames: r1.frames, notes: r1.notes, t: r1.tbls[0] });
  // SI02
  await seedPage(page, SEED);
  const fz = await page.evaluate(() => {
    const Sm = window.QIT._.simp, L = window.QIT._.logic, R = (a, b) => a + Math.floor(RND() * (b - a + 1));
    let bad = [], notMin = [], n2 = 0;
    for (let i = 0; i < 600; i++) {
      const n = R(2, 5), N = 1 << n, ones = [], dcs = [];
      for (let m = 0; m < N; m++) { const r = RND(); if (r < 0.45) ones.push(m); else if (r < 0.52 && i % 3 === 0) dcs.push(m); }
      const vars = ['A', 'B', 'C', 'D', 'E'].slice(0, n);
      const Q = Sm.qm(n, ones, dcs);
      const sop = Sm.sumTree(Q.cover.map((p) => Sm.impTree(p, vars, n)));
      for (let m = 0; m < N; m++) {
        if (dcs.indexOf(m) >= 0) continue;
        const env = {}; vars.forEach((v, k) => { env[v] = m >> (n - 1 - k) & 1; });
        if (L.logEval(sop, env) !== (ones.indexOf(m) >= 0 ? 1 : 0)) { bad.push({ n, ones, dcs, m }); break; }
      }
      // the smallest number of terms: every set of primes (up to 4 variables, up to 16 primes)
      if (n <= 4 && Q.primes.length <= 16 && ones.length) {
        n2++;
        let best = 99;
        for (let s = 1; s < 1 << Q.primes.length; s++) {
          let c = 0; for (let k = 0; k < Q.primes.length; k++) if (s >> k & 1) c++;
          if (c >= best) continue;
          const sel = Q.primes.filter((p, k) => s >> k & 1);
          if (ones.every((x) => sel.some((p) => (x & ~p.m) === p.b))) best = c;
        }
        if (best !== Q.cover.length) notMin.push({ n, ones, dcs, best, got: Q.cover.length });
      }
      if (bad.length > 3 || notMin.length > 3) break;
    }
    return { bad, notMin, n2 };
  });
  check('SI02', '600 random functions of 2–5 variables: every row agrees; the fewest terms (' + fz.n2 + ' checked against every set of primes)', fz.bad.length === 0 && fz.notMin.length === 0 && fz.n2 > 200, fz);
  // SI03
  const r3 = await H.set('AB + ĀC + BC');
  const r3b = await H.set('Σm(1, 3, 7) + d(5)', 'A, B, C');
  check('SI03', 'AB + A̅C + BC = (A ∧ B) ∨ (¬A ∧ C) (BC not needed); the steps with laws each ✓; Σm(1, 3, 7) + d(5) = C',
    /^\(A ∧ B\) ∨ \(¬A ∧ C\)|^\(¬A ∧ C\) ∨ \(A ∧ B\)/.test(r3.ans[0]) && r3.steps.length >= 2 && r3.steps.every((s) => /✓$/.test(s[1])) && r3.steps.some((s) => /Distributive/.test(s[0])) && /^C ✓/.test(r3b.ans[0]), { a: r3.ans, steps: r3.steps, b: r3b.ans });
  // SI04
  const r4 = await H.set('ΠM(0, 3, 5, 6)', 'A, B, C');
  const parity = await page.evaluate(() => { const L = window.QIT._.logic; const t = L.logTable(L.logParse('A ⊕ B ⊕ C')); return t.ones.join(','); });
  const qmT = r4.tbls.find((t) => t[0] && t[0][0] === 'Round') || [];
  const chartT = r4.tbls.find((t) => t[0] && t[0][0] === 'Prime implicant') || [];
  check('SI04', 'ΠM(0, 3, 5, 6) = A ⊕ B ⊕ C (Σm(1, 2, 4, 7)); the rounds with ✱ and the chart with ◎', r4.tbls[0][0][1] === 'Σm(' + parity.replace(/,/g, ', ') + ')' && qmT.length > 1 && qmT.some((r) => r[3] === '✱') && chartT.some((r) => r.indexOf('◎') >= 0), { t0: r4.tbls[0], parity, qm: qmT.slice(0, 3), chart: chartT.slice(0, 3) });
  // SI05
  const e1 = await H.set('a ∧ b ∧ c ∧ d ∧ e ∧ f ∧ g ∧ h ∧ i'), e2 = await H.set('Σm(1, 9)', 'A, B, C'), e3 = await H.set('1011 ∧ 0110');
  check('SI05', '9 variables (up to 8: the review of 12-07 16:10, 26), a number too large for 3 variables… (here 4 are taken), a bit string: each said', /Up to 8 variables/.test(e1.msg) && (e2.msg === '' && e2.map) && /Logic and truth tables/.test(e3.msg), [e1.msg, e2.msg, e3.msg]);
  await H.ctx.close();
  // SI06
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.set('Σm(0, 2, 5, 7, 8, 10, 13, 15)', 'A, B, C, D');
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const k = p.querySelector('.it-kmap'); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth, k: k ? Math.round(k.getBoundingClientRect().width) : 0 }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'simp200-de.png') });
  await D.ctx.close();
  check('SI06', 'German, dark, 360 px, large text: nothing wider; the map fits', lay.sw <= 360 && lay.bw <= lay.cw + 1 && lay.k > 150 && lay.k <= 340, lay);
  check('SI--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
