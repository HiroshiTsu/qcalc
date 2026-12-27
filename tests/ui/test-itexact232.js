// QCalc 2.3.2 (fix/more-7g-231): the tools of linear algebra, probability and machine learning, where doubles gave another answer with no word.
//   IE01 (M7-7) eigenvalues: over 10⁶ (3 × 3: 10⁷, 3·10⁷, 5·10⁷ were 1,000,000 and two complex ones), a triple root (2, not 2.0000036 ± 0.0000062i), both vectors of 2·I
//   IE02 (M7-8) numbers that are all equal (0.1 0.1 0.1): no t-test, no correlation, no z values; R² none, V = 0 (a t-test gave "Reject H₀, t = −10¹⁶")
//   IE03 (M7-9) χ² with a ratio under 0 refused (p was 341), a row of 0 said
//   IE04 the usual ones as before: Welch, r of an exact line, x with an offset of 10⁹
//   IE-- no page errors
// Run: node tests/ui/test-itexact232.js http://127.0.0.1:PORT/
const { chromium, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8787/', C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/(\d) (?=\d)/g, '$1');
(async () => {
  const b = await chromium.launch(), asked = async (tool, list) => {
    const H = await open(b, BASE, C); await H.openTool(tool);
    const out = [];
    for (const [mode, v] of list) { await H.mode(mode); const r = await H.set(v); out.push({ a: sp(r.ans), e: r.err, n: sp((r.notes || []).join(' ')), rows: r.rows }); }
    await H.page.context().close();
    return out;
  };
  const E = await asked('linalg', ['10000000 1 0\n2 30000000 1\n1 1 50000000', '2 1 0\n0 2 1\n0 0 2', '2 0\n0 2', '1 2 2\n2 1 2\n2 2 1', '10000000000 0 0\n0 1 0\n0 0 2'].map((m) => ['eig', { m }]));
  check('IE01', 'eigenvalues', E[0].a === 'λ ≈ 50,000,000, ≈ 30,000,000, ≈ 10,000,000' && E[1].a === 'λ = 2, 2, 2' && E[2].rows.length === 3 && E[3].a === 'λ = 5, −1, −1' && E[3].rows.length === 4 && E[4].a === 'λ = 10000000000, 2, 1', E.map((x) => [x.a, x.rows]));
  const P = await asked('prob', [['t', { x: '0.1 0.1 0.1', y: '', mu: '0.2', a: '0.05' }], ['t', { x: '0.1 0.1 0.1', y: '0.7 0.7 0.7', mu: '' }], ['corr', { x: '1 2 3', y: '0.1 0.1 0.1' }], ['exp', { x: '0.1 0.3\n0.1 0.7' }],
    ['chi', { o: '3 4 5', e: '1 -1 3', a: '0.05' }], ['chi', { o: '0 0\n3 4', e: '' }], ['t', { x: '68 72 75 70 74 69 73', y: '64 66 70 65 68 63' }], ['corr', { x: '0.1 0.2 0.3 0.4', y: '0.3 0.5 0.7 0.9' }], ['corr', { x: '1000000001 1000000002 1000000003 1000000005', y: '1 2 3 4' }]]);
  const M = await asked('ml', [['scale', { x: '0.1 0.1 0.1', sd: 'pop' }], ['reg', { y: '0.1 0.1 0.1', p: '0.1 0.2 0.3' }]]);
  check('IE02', 'numbers all equal', /no spread/.test(P[0].e) && /no spread/.test(P[1].e) && /no correlation/.test(P[2].e) && /V = 0, σ = 0/.test(P[3].a) && /same/.test(M[0].e) && /MAE = 0\.1, R² = —/.test(M[1].a), [P.slice(0, 4), M]);
  check('IE03', 'χ²', !P[4].a && !!P[4].e && !P[5].a && !!P[5].e, P.slice(4, 6));
  check('IE04', 'the usual ones', /t ≈ 3\.8206, p ≈ 0\.002966969/.test(P[6].a) && /^r = 1 R² = 1/.test(P[7].a) && /r ≈ 0\.982708/.test(P[8].a), P.slice(6));
  check('IE--', 'no page errors', !C.errors || !C.errors.length, C.errors);
  await b.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
