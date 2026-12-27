// (2.1.0, feature/cas-verify, B-7, PoC-10, D-024) The check of an answer only Giac gives: one the check contradicts is not shown, one
// that cannot be checked is shown as before ("Calculated with Giac"), one that passes is shown too (its state kept with the line, h.cas.check;
// D-024 leaves a mark "checked" undecided, so the page shows none). Wrong answers of Giac are made by the test: the page's request to Giac
// for that expression answered here (page.route on the test server's __dev/giac), the rest by Giac itself.
//   CV01 answers Giac gives and the check passes (verified): ∫ 1/(1 + eˣ) dx (F′ = f), solve(ln x + ln(x − 1) = ln 6) = 3 (put in),
//        eigenvalues([[2,1],[1,2]]) = [1 3] (det(A − λI) = 0), y″ + y = 0 (put in), partfrac(1/(x² − 1)) (values), Σ x² to n (n = 1 … 5)
//   CV02 answers that could not be checked until 2.2.1, shown as before: Σ 1/x² to ∞ = π²/6 (NG-418: what the partial sums come to), laplace(sin t) = 1/(s² + 1) (verified since 2.2.1, CA-8: its integral is looked at)
//   CV03 a wrong antiderivative (x − ln(eˣ + 1) + x): not shown, "the answer found did not pass its check", no line
//   CV04 solutions with one outside the domain ([3, −2] for ln x + ln(x − 1) = ln 6): not shown
//   CV05 wrong eigenvalues ([1 4]): not shown
//   CV06 a wrong solution of y″ + y = 0 (C₁ cos x + C₂ eˣ): not shown
//   CV07 a wrong partial fraction (1/(x − 1) − 1/(x + 1), the ½ left out): not shown
//   CV08 a wrong Σ x² to n (n³/3 + n²/2): not shown
//   CV09 Japanese: 「計算できませんでした（求めた答えが検算で合いませんでした）」
//   CV10 Giac's own answer 0 for ∫₀¹ 1/(x − ½) dx (its principal value; the ordinary integral does not exist): not shown (the singular point
//        ½ inside, where Giac's antiderivative ln|2x − 1| goes to −∞). ((2.1.0, fix/cas-wrong) "The integral diverges (x = 1/2 is a pole
//        inside the interval)", D-031 and B-10 H07: the pole is looked for before Giac is asked; until then "did not pass its check")
//   CV11 verified: y″ − 28y′ + 196y = 0 (put in at x = 2.71 its terms are about 10¹⁹), ∫₀^∞ sin x / x dx (Si(x) from 0 to ∞)
//   CV--  no page errors
// Usage: node tests/ui/test-casverify210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
// Giac's request (its expression, as cas.js writes it) → the wrong answer given in its place
// ((2.2.1, CA-1) the text for Giac has the parentheses of every operand: 1/((x^2)-1))
const WRONG = [
  [/^integrate\(1\/\(1\+exp\(x\)\),x\)$/, 'x-ln(exp(x)+1)+x'],
  [/^solve\(ln\(x\)\+ln\(x-1\)-ln\(6\)=0,x\)$/, 'list[3,-2]'],
  [/^eigenvals\(\[\[2,1\],\[1,2\]\]\)$/, '1,4'],
  [/^desolve\(diff\(y\(x\),x,2\)\+y\(x\)=0,x,y\)$/, 'c_0*cos(x)+c_1*exp(x)'],
  [/^partfrac\(1\/\(\(?x\^2\)?-1\),x\)$/, '1/(x-1)-1/(x+1)'],
  [/^sum\(x\^2,x,1,n\)$/, 'n^3/3+n^2/2']
];

async function open(browser, o) {
  o = Object.assign({ lang: 'en', wrong: false }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const asked = [];
  await ctx.route('**/__dev/giac?sid=**', async (route) => {
    const q = route.request();
    if (q.method() !== 'POST') return route.continue();
    let body = null;
    try { body = JSON.parse(q.postData() || ''); } catch (e) { body = null; }
    if (body && body.expr) asked.push(body.expr);
    const w = o.wrong && body && body.expr ? WRONG.find(([re]) => re.test(body.expr)) : null;
    if (w) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: body.id, ok: true, result: w[1], ms: 1 }) });
    return route.continue();
  });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('cv')) return; sessionStorage.setItem('cv', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  // = for e: the new line ({ result, check, giac }) or the message under the field
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await key('=');
    let out = null;
    for (let i = 0; i < 300; i++) {
      await sleep(200);
      const h = await hist();
      const msg = await page.evaluate(() => { const m = document.getElementById('msg'); return m && /error/.test(m.className) ? m.textContent : ''; });
      if (h.length > n0) { const l = h[h.length - 1]; out = { line: String(l.result), check: l.cas ? l.cas.check : null, giac: !!l.cas, lines: h.length - n0 }; break; }
      if (msg && i > 6) { out = { line: null, msg, lines: (await hist()).length - n0 }; break; }
    }
    await key('AC'); await sleep(200);
    return out || { line: null, msg: 'no answer' };
  };
  return { ctx, page, calc, asked };
}
const NOPASS = /Could not calculate: the answer found did not pass its check/;

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  // CV01
  const v = {};
  for (const [k, e] of [['int', 'integrate(1/(1+exp(x)))'], ['solve', 'solve(ln(x)+ln(x-1)-ln(6)=0, x)'], ['eig', 'eigenvalues([[2,1],[1,2]])'], ['ode', 'dsolve(diff(y, x, 2)+y = 0)'], ['pf', 'partfrac(1/(x^2-1), x)'], ['sum', 'sum(x^2, 1, n)']]) v[k] = await P.calc(e);
  check('CV01', 'verified and shown: ' + Object.entries(v).map(([k, r]) => k + ' ' + r.line + ' (' + r.check + ')').join('; '),
    Object.values(v).every((r) => r.line && r.giac && r.check === 'verified') && /x − ln\(e\^x \+ 1\)/.test(v.int.line) && v.solve.line === '3' && /^\[1\s+3\]$/.test(v.eig.line), v);
  // CV02
  const u1 = await P.calc('sum(1/x^2, 1, ∞)'), u2 = await P.calc('laplace(sin(t), t, s)');
  check('CV02', 'checked since 2.2.1 (the sum, the transform), shown as before: ' + u1.line + ' (' + u1.check + '); ' + u2.line + ' (' + u2.check + ')', /^π² \/ 6 ≈ 1\.6449/.test(u1.line) && u1.check === 'verified' && u1.giac && /1 \/ \('s'² \+ 1\)/.test(u2.line) && u2.check === 'verified', { u1, u2 });
  // CV10, CV11
  const pv = await P.calc('integrate(1/(x-1/2), 0, 1)');
  check('CV10', '∫₀¹ 1/(x − ½) dx (Giac: 0, the principal value; the integral does not exist): ' + (pv.msg || pv.line), pv.line === null && pv.msg === 'The integral diverges (x = 1/2 is a pole inside the interval)' && pv.lines === 0, pv);
  const big = await P.calc('dsolve(diff(y, x, 2)-28*diff(y, x)+196*y = 0)'), d4 = await P.calc('integrate(sin(x)/x, 0, ∞)');
  check('CV11', 'y″ − 28y′ + 196y = 0 (terms of 10¹⁹ where it is put in): ' + big.line + ' (' + big.check + '); ∫₀^∞ sin x / x dx = ' + d4.line + ' (' + d4.check + ')', big.check === 'verified' && /e\^\(14x\)/.test(big.line) && d4.check === 'verified' && /^π \/ 2/.test(d4.line), { big, d4 });
  await P.ctx.close();
  // CV03 … CV08
  P = await open(browser, { wrong: true });
  const w = {};
  for (const [k, e] of [['int', 'integrate(1/(1+exp(x)))'], ['solve', 'solve(ln(x)+ln(x-1)-ln(6)=0, x)'], ['eig', 'eigenvalues([[2,1],[1,2]])'], ['ode', 'dsolve(diff(y, x, 2)+y = 0)'], ['pf', 'partfrac(1/(x^2-1), x)'], ['sum', 'sum(x^2, 1, n)']]) w[k] = await P.calc(e);
  const no = (r) => !!r && r.line === null && NOPASS.test(r.msg) && r.lines === 0;
  check('CV03', 'a wrong antiderivative: ' + (w.int.msg || w.int.line), no(w.int), w.int);
  check('CV04', 'a solution outside the domain: ' + (w.solve.msg || w.solve.line), no(w.solve), w.solve);
  check('CV05', 'wrong eigenvalues: ' + (w.eig.msg || w.eig.line), no(w.eig), w.eig);
  check('CV06', 'a wrong solution of y″ + y = 0: ' + (w.ode.msg || w.ode.line), no(w.ode), w.ode);
  check('CV07', 'a wrong partial fraction: ' + (w.pf.msg || w.pf.line), no(w.pf), w.pf);
  check('CV08', 'a wrong Σ x² to n: ' + (w.sum.msg || w.sum.line), no(w.sum), w.sum);
  const madeWrong = P.asked.filter((e) => WRONG.some(([re]) => re.test(e))).length;
  await P.ctx.close();
  // CV09
  P = await open(browser, { lang: 'ja', wrong: true });
  const j = await P.calc('eigenvalues([[2,1],[1,2]])');
  check('CV09', '日本語：' + (j.msg || j.line), j.line === null && j.msg === '計算できませんでした（求めた答えが検算で合いませんでした）', j);
  await P.ctx.close();
  check('CV--', 'no page errors (wrong answers given in place of Giac\'s: ' + madeWrong + ')', !errors.length && madeWrong >= 6, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
