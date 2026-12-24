// QCalc 2.2.1 (NG-116, NG-122): the tools do not take a missing value (NaN) as 0 or false, nor give an answer where there is none.
//   NV01 f(x) of the numerical tools: lcm and gcd of a number that is not whole have no value (lcm(2.5, 2, 2) was 0); of whole numbers they have
//   NV02 bisection: a sign that changes where f jumps or goes to infinity is no root (1/x: x ≈ 2.9 × 10^−11, tan x: π/2); a real root is found, also a steep one
//   NV03 Newton: a start from which it does not converge is said (x² + 1: x ≈ −1.58), and a point where f has no value (ln x)
//   NV04 a set {x ∈ U | 6/x > 1} and a formula ∃x (1/x > 5) for x = 0: a comparison with no value is neither true nor false, nor is ¬ of it, and the x is said
//   NV05 the sentence of NV02 in 10 languages     NV-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-novalue221.js
const { chromium, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter(), check = C.check;
const value = (t) => Number(t.replace(/^x ≈\s*/, '').replace(/\s/g, '').replace('×10^', 'e').replace(/−/g, '-'));
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C), { page } = H;
  await H.openTool('linalg');
  await H.mode('integ');
  const fx = async (f) => { const r = await H.set({ f, a: '1', b: '2', n: '1' }); return r.ansV || r.msg; };
  const i = [await fx('lcm(x + 0.5, 2, 2)'), await fx('gcd(x + 0.5, 0)'), await fx('gcd(x + 0.5)'), await fx('lcm(4, 6, 2)'), await fx('gcd(12, 8)'), await fx('lcm(x/(x/3312), 2, 2)'), await fx('sqrt(-x)^0')];
  check('NV01', 'no value for what is not whole; 12, 4 and 3312', [0, 1, 2, 6].every((k) => /not defined/.test(i[k])) && /12$/.test(i[3]) && / 4$/.test(i[4]) && /3 ?312$/.test(i[5].replace(/[\u2009\u202f\u00a0]/g, ' ')), i);
  await H.mode('root');
  const root = async (m, f, a, b, tol) => { const r = await H.set({ f, m, a, b: b || '0', tol: tol || '1e-10' }); return r.ansV || r.msg; };
  const no = [await root('bis', '1/x', '-1', '2'), await root('bis', 'tan(x)', '1', '2'), await root('bis', 'floor(x) - 0.5', '0', '3'), await root('bis', '1/x', '-1', '2', '0.1')];
  const yes = [await root('bis', 'x^2 - 2', '0', '2'), await root('bis', 'cbrt(x - 0.3)', '0', '1'), await root('bis', 'exp(x) - 2', '0', '50'), await root('bis', 'x', '-1', '1'), await root('bis', 'x', '0', '1'), await root('bis', '10^9 (x - 0.3)', '0', '1')];
  check('NV02', 'jumps and poles are no roots; roots are', no.every((t) => /is not 0 there/.test(t)) && [Math.SQRT2, 0.3, Math.LN2, 0, 0, 0.3].every((w, k) => /^x ≈/.test(yes[k]) && Math.abs(value(yes[k]) - w) < 1e-9), [no, yes]);
  const n = [await root('newton', 'x^2 + 1', '2'), await root('newton', 'x^3 - 2x + 2', '0'), await root('newton', 'ln(x)', '5'), await root('newton', 'x^2 - 2', '1'), await root('newton', 'x^3', '1')];
  check('NV03', 'Newton: not converging and no value are said', /does not converge/.test(n[0]) && /does not converge/.test(n[1]) && /not defined/.test(n[2]) && /1\.414/.test(n[3]) && /^x ≈/.test(n[4]), n);
  const G = await open(browser, BASE, C);
  await G.openTool('circuit');
  await G.mode('pred');
  const p = [];
  // (1: true; 0: false; '': neither, and the x is said)
  for (const [f, w] of [['∃x (1/x > 5)', ''], ['∀x (6/x ≠ 100)', ''], ['∀x ¬(1/x > 5)', ''], ['∃x (x mod 0 ≠ 1)', ''], ['∃x (gcd(x/2, 4) = 4 ∧ odd(x))', ''], ['∀x (x ≠ 0 → 6/x ≠ 100)', 1], ['∃x (6/x = 3)', 1], ['∀x (6/x = 3)', 0], ['∃x (gcd(x, 4) = 2)', 1], ['∃x (x > 5 ∧ 1/x > 0)', 0]]) {
    const r = await G.set({ f, d: '{0..3}' }), got = /^(?:True|T)/.test(r.ansV) ? 1 : /^(?:False|F)/.test(r.ansV) ? 0 : /For x = \d the condition has no value/.test(r.msg) ? '' : null;
    if (got !== w) p.push([f, r.ansV, r.msg]);
  }
  const s = await page.evaluate(() => { const r = (t) => { try { const q = window.QIT.calc('sets', t, window.QIT.h.A(), true); return q.answer + '  ' + q.note; } catch (e) { return 'E ' + (e.en || e.message || e); } }; return ['{x ∈ {0, 1, 2, 7} | 6/x > 1}', '{x ∈ {0, 1, 2} | 6/x ≠ 6}', '{x ∈ {0, 1, 2} | not (6/x > 4)}', '{x ∈ {1, 2} | 6/x > 4}'].map(r); });
  check('NV04', 'a comparison with no value is neither true nor false, and so is said', !p.length && /^\{1, 2\} .*For x = 0 the condition has no value/.test(s[0]) && /^\{2\} .*For x = 0/.test(s[1]) && /^\{2\} .*For x = 0/.test(s[2]) && /^\{1\}\s*$/.test(s[3]), [p, s]);
  const said = await page.evaluate(async () => { const out = []; for (const l of ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) { const t = await (await fetch('i18n-' + l + '-tools.js')).text(); out.push([l, (/"t\.the-sign-changes-at-x-but-f\.5ead70": "([^"]*)"/.exec(t) || [])[1] || '']); } return out; });
  check('NV05', 'the sentence in the languages', said.every((q) => /\{0\}/.test(q[1]) && /f\(x\)/.test(q[1])), said);
  check('NV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 4));
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
