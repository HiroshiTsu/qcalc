// QCalc 2.1.0 (fix/interval-answer; the final evaluation of 12-14, final-eval-20261214.md: 3 wrong answers of 200) An answer the engine
// lost its digits in (a definite integral whose exact value cancels with the 15 digits of the setting): not shown as it came ("a±b"
// with b over a, ≈ 0, a few digits), worked out again with more digits and shown with the digits of the setting, or "Could not
// calculate exactly". The true values: mpmath (quad, 60 digits) on a PC.
// Real engine (and Giac) on the test server <url>; IA07, IA08: the simulation of an engine that loses every digit at every precision
// (tests/server/lossy_engine.py as DEV_QEMU, no Giac) on <url2>; IA09: the same with Giac on <url3>.
//   IA01 the reviewer's four examples and six of the same kind (x^k · e^x, cos x, sin x, cosh x, e^(−x), ln(1 + x), ln(2 + x) from 0 to
//        1): the line's decimal is the true value with 15 digits, no "±", the answer not ≈ 0 (before: −1.1E37±2.2E37, 0, 0.0084816 …)
//   IA02 after ∫₀¹ x⁹⁰·ln(1 + x) dx: ans × 2 and #n × 2 are 0.0151139090732678
//   IA03 answers that lost nothing are as before: ∫₀¹ x² dx, ∫₀¹ x³⁰·e^(2x) dx (the engine's 15 digits), ∫₋₁¹ sin(x³) dx (a numerical
//        integral: 0), ∫₀¹ e^(x²) dx, Σ 1/n² to 10, √2, 1/3, ∫₀¹ x⁷·ln(1 + x) dx (Giac's exact form)
//   IA04 the preview while ∫₀¹ x⁶⁰·eˣ dx is typed: no "±" (not shown: "…" or nothing)
//   IA05 "Always approximate": ∫₀^{2π} sin x dx stays ≈ 0; ∫₀¹ x⁹⁰·ln(1 + x) dx is ≈ 0.00755695453663391
//   IA06 4 decimals: ∫₀¹ x⁶⁰·eˣ dx is ≈ 0.0439 (the interval was shown, "−1.1E37±2.2E37")
//   IA07 (simulation) no digit found with up to 1,380 digits: "Could not calculate exactly … also with 1380 digits", no line; past the
//        time limit: "… took longer than the time limit"; ans then as before them (none: said, no line. ((2.2.1, 12-23) until
//        fix/random-walk-221, RW-1, the line "ans = undefined": the expected value changed with it, there is still no ans))
//   IA08 (simulation) the message in Japanese and German
//   IA09 (simulation, with Giac) the engine finds no digit, Giac answers ∫₀¹ x⁶⁰·eˣ dx and ∫₀¹ x⁸⁰·cos x dx as "[exact, its numerical
//        value]" (its own sign that the exact value cancels): not shown as a vector with an interval in it ("[−1.1E37±2.2E37  0.0438…]");
//        the exact value with its digits right, or no line
//   IA10  (2.3.0, NG-460) ∫₂³ sin x · ln(x − 3) dx, for which Giac gives two values that differ (4.91i and 1.80i): not both as a vector
//   IA11  (2.3.0, NG-461) the eigenvalues Giac gives as decimals are ≈, not =
//   IA12  (2.3.0, NG-462) dsolve(x·y′ = 2y) is C·x², not 0
//   IA--  no page errors
// (IA03's texts are the lines as integration ab2deaa0 keeps them: √2 as its decimal, 1/3 with its fraction since 2.3.1 (D-196), the sum as a mixed fraction)
// Usage: node tests/ui/test-intervalanswer210.js <url> <url2> <url3>   (QCALC_TIME_LIMIT: the time limit in seconds, default the app's 20)
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787), SIM = ARGS.base2('', 1), SIMG = ARGS.base2('', 2);
const LIMIT = Number(process.env.QCALC_TIME_LIMIT) || 0;
const C = counter(), check = C.check;
// the true values (mpmath quad, 60 digits), with 15 significant digits and no 0 at the end
const TRUE = {
  'integrate(x^60*e^x, 0, 1)': '0.0438544883412709', 'integrate(x^80*cos(x), 0, 1)': '0.00679609012870399',
  'integrate(x^90*ln(1+x), 0, 1)': '0.00755695453663391', 'integrate(x^80*ln(1+x), 0, 1)': '0.00848163508763462',
  'integrate(x^70*ln(2+x), 0, 1)': '0.0154079060020154', 'integrate(x^100*ln(1+x), 0, 1)': '0.00681407120505629',
  'integrate(x^100*e^(-x), 0, 1)': '0.00367843028136749', 'integrate(x^50*sin(x), 0, 1)': '0.0162897836201958',
  'integrate(x^64*cosh(x), 0, 1)': '0.0234710719507545', 'integrate(x^40*e^x, 0, 1)': '0.064756890445344'
};
(async () => {
  const browser = await chromium.launch();
  const settings = (more) => Object.assign({}, LIMIT ? { timeLimit: LIMIT } : {}, more || {});
  const page = async (url, lang, more) => {
    const H = await open(browser, url, C, { lang: lang || 'en', locale: lang === 'ja' ? 'ja-JP' : lang === 'de' ? 'de-DE' : 'en-US', numfmt: 'auto', store: more || LIMIT ? { settings: settings(more) } : undefined });
    const hist = () => H.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
    // = and the end of the work (Giac and the checks included: up to 120 s), the line added or the message
    H.eq = async (e) => {
      const n0 = (await hist()).length, t = Date.now();
      await H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
      await sleep(400);
      await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
      await sleep(500);
      for (let i = 0; i < 240 && await H.page.evaluate(() => !!(window.QalcBusy && window.QalcBusy())); i++) await sleep(500);
      const h = await hist(), line = h.length > n0 ? h[h.length - 1] : null;
      return { e, ms: Date.now() - t, n: line && line.n, result: line ? String(line.result) : null, approx: line ? !!line.approx : null, msg: await H.page.evaluate(() => ((document.getElementById('msg') || {}).textContent || '').trim()) };
    };
    return H;
  };
  const decOf = (r) => String(r.result || '').split(' ≈ ').pop().replace(/[\s  ]/g, '');
  const brief = (r) => ({ result: String(r.result || '').length > 90 ? '…' + String(r.result).slice(-60) : r.result, msg: r.msg, ms: r.ms });
  const H = await page(BASE);
  // IA01
  const f1 = {};
  for (const e of Object.keys(TRUE)) f1[e] = await H.eq(e);
  const bad1 = Object.entries(f1).filter(([e, r]) => !r.result || /±/.test(r.result) || decOf(r) !== TRUE[e]);
  check('IA01', '(final evaluation) the four examples and six of the same kind: the true value with 15 digits, no ±', !bad1.length,
    Object.fromEntries(Object.entries(f1).map(([e, r]) => [e.replace(/^integrate\(|, 0, 1\)$/g, ''), brief(r)])));
  // IA02
  const a = await H.eq('integrate(x^90*ln(1+x), 0, 1)'), b = await H.eq('ans*2'), c = await H.eq('#' + a.n + '*2');
  check('IA02', 'after ∫₀¹ x⁹⁰·ln(1 + x) dx: ans × 2 and #n × 2 = 0.0151139090732678', decOf(b) === '0.0151139090732678' && decOf(c) === '0.0151139090732678', { ans2: brief(b), ref2: brief(c) });
  // IA03
  const want3 = {
    'integrate(x^2, 0, 1)': '1/3 ≈ 0.333333333333333', 'integrate(x^30*e^(2x), 0, 1)': '0.224311989051645', 'integrate(sin(x^3), -1, 1)': '0',
    'integrate(e^(x^2), 0, 1)': '(√(π) × erfi(1)) / 2 ≈ 1.46265174590718', 'sum(1/n^2, n, 1, 10)': '1 + 698249/1270080 ≈ 1.54976773116654',
    'sqrt(2)': '1.4142135623731', '1/3': '1/3 ≈ 0.333333333333333', 'integrate(x^7*ln(1+x), 0, 1)': '533/6720 ≈ 0.0793154761904762'
  };
  const f3 = {};
  for (const e of Object.keys(want3)) f3[e] = await H.eq(e);
  check('IA03', 'answers that lost nothing as before (exact forms, the engine\'s own 15 digits, a numerical integral 0, Giac\'s exact form)',
    Object.entries(want3).every(([e, w]) => f3[e].result === w), Object.fromEntries(Object.entries(f3).map(([e, r]) => [e, r.result])));
  // IA10 ((2.3.0, NG-460) two values of Giac that are not the same, with i: neither is shown as the answer, nor both as a vector
  { const r = await H.eq('integrate(sin(x)*ln(x-3), 2, 3)'), t = String(r.result || ''); check('IA10', 'the integral from 2 to 3 of sin x · ln(x − 3): −0.370923 + 1.802789i, or no line', r.result === null || (!/\[/.test(t) && /0[.]370923\d* \+ 1[.]802789\d*i/.test(t)), brief(r)); }
  // IA11 ((2.3.0, NG-461) Giac's decimals are approximate: ≈, not =; an exact list stays =
  { const a = await H.eq('eigenvalues([1, 3, 0; 3, 4, 5; 0, 5, 4])'), b = await H.eq('eigenvalues([2, 1; 1, 2])'); check('IA11', 'eigenvalues as decimals of Giac: approximate; [1 3]: exact', a.approx === true && /−2[.]464735/.test(a.result) && b.approx === false && /^\[1\s+3\]$/.test(b.result), [brief(a), a.approx, brief(b), b.approx]); }
  // IA12 ((2.3.0, NG-462) x·y′ = 2y: C·x², not 0 (which the engine gives for x = 0 alone)
  { const a = await H.eq('dsolve(x*diff(y, x) = 2y)'), b = await H.eq('dsolve(diff(y, x) = 2y)'); check('IA12', 'x·y′ = 2y: ' + a.result + '; y′ = 2y: ' + b.result, /C₁\D* × x²/.test(a.result) && /^e\^\(2x\) × C/.test(b.result), [brief(a), brief(b)]); }
  // IA04: the preview
  await H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, 'integrate(x^60*e^x, 0, 1)');
  let pv = '';
  for (let i = 0; i < 20; i++) { await sleep(300); pv = await H.page.evaluate(() => (document.getElementById('preview') || {}).textContent || ''); if (pv.trim()) break; }
  await sleep(1500);
  pv = await H.page.evaluate(() => (document.getElementById('preview') || {}).textContent || '');
  check('IA04', 'the preview of ∫₀¹ x⁶⁰·eˣ dx: no ±', !/±/.test(pv), { preview: pv });
  await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  await H.ctx.close();
  // IA05: "Always approximate"
  const A = await page(BASE, 'en', { approx: 'approx' });
  const z = await A.eq('integrate(sin(x), 0, 2pi)'), y = await A.eq('integrate(x^90*ln(1+x), 0, 1)');
  check('IA05', '"Always approximate": ∫₀^{2π} sin x dx ≈ 0; ∫₀¹ x⁹⁰·ln(1 + x) dx ≈ 0.00755695453663391', z.result === '0' && decOf(y) === '0.00755695453663391' && y.approx, { zero: brief(z), ln: brief(y) });
  await A.ctx.close();
  // IA06: 4 decimals
  const D = await page(BASE, 'en', { max_decimals: 4 });
  const d4 = await D.eq('integrate(x^60*e^x, 0, 1)');
  check('IA06', '4 decimals: ∫₀¹ x⁶⁰·eˣ dx ≈ 0.0439', decOf(d4) === '0.0439' && !/±/.test(d4.result || ''), brief(d4));
  await D.ctx.close();
  if (SIM) {
    // IA07 (simulation)
    const S = await page(SIM);
    const s1 = await S.eq('integrate(x^60*e^x, 0, 1)'), s2 = await S.eq('integrate(x^80*cos(x), 0, 1)'), s3 = await S.eq('ans');
    check('IA07', '(simulation) "Could not calculate exactly … also with 1380 digits", no line; past the time limit said so; no ans',
      s1.result === null && s1.msg === 'Could not calculate exactly: the answer lost its digits, also with 1380 digits' && s2.result === null &&
      s2.msg === 'Could not calculate exactly: the answer lost its digits, and working it out with more digits took longer than the time limit' && s3.result === null && s3.msg === 'There is no answer for “ans” yet', { s1: brief(s1), s2: brief(s2), ans: brief(s3) });
    await S.ctx.close();
    // IA08 (simulation)
    const words = {};
    for (const lang of ['ja', 'de']) { const L = await page(SIM, lang); words[lang] = (await L.eq('integrate(x^60*e^x, 0, 1)')).msg; await L.ctx.close(); }
    check('IA08', '(simulation) Japanese and German', words.ja === '正確に計算できませんでした（1380 桁まで上げても、正しいと確かめられる桁が残りませんでした）' && /^Nicht genau berechenbar: /.test(words.de || '') && /1380/.test(words.de || ''), words);
  }
  if (SIMG) {
    // IA09 (simulation, with Giac)
    const G = await page(SIMG);
    const g1 = await G.eq('integrate(x^60*e^x, 0, 1)'), g2 = await G.eq('integrate(x^80*cos(x), 0, 1)');
    const okG = (r, v) => r.result === null ? !!r.msg : !/±|^\[/.test(r.result) && decOf(r) === v;
    check('IA09', '(simulation, with Giac) Giac\'s [exact, value]: not a vector with an interval; its value right, or no line',
      okG(g1, TRUE['integrate(x^60*e^x, 0, 1)']) && okG(g2, TRUE['integrate(x^80*cos(x), 0, 1)']), { g1: brief(g1), g2: brief(g2) });
    await G.ctx.close();
  }
  check('IA--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
