// QCalc 2.4.0 (fix/q4-240, Q-4 of the review of 2.4.0): y far larger than the differences between them (2⁵², 2⁵² + 1, …). The prediction shown and the equation that goes
// to the history (its value at the same x, by the app's engine with 40 digits) are the same, for the line and every curve, and right (worked out with exact fractions here).
//   SL01 the line: the value by hand, shown and by the history's equation      SL02 the curve of degree 2, 3
//   SL03 exponential, logarithmic, power: the equation gives the prediction     SL04 every y the same
//   SL05 (a control) ordinary data: the equations written as before             SL-- no page errors
// Run: node tests/ui/test-statslarge240.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787), C = counter(), B = 4503599627370496n, big = (k) => String(B + BigInt(k));
const engine = async (expr) => JSON.parse(await (await fetch(BASE + 'engine', { method: 'POST', body: JSON.stringify({ cmd: 'calc', expr, opts: { precision: 40, approx: 'approx', angle: 'rad', fraction: 'decimal', grouping: false }, timeout: 8000 }) })).text()).result;
// (the value less off, a whole number: a JavaScript number does not hold the whole)
const less = (t, off) => { const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(t).replace(/[,\s]/g, '').replace('−', '-')); return m ? Number(BigInt(m[1] + m[2]) - off) + (m[1] ? -1 : 1) * Number('0.' + (m[3] || 0)) : NaN; };
(async () => {
  const browser = await chromium.launch(), bad = {}, n = {};
  const five = [1, 3, 7, 9, 17], four = [1, 4, 9, 11], E11 = 100000000000n;
  const D5 = five.map((k, i) => [String(i + 1), big(k)]), D4 = four.map((k, i) => [String(i + 1), String(E11 + BigInt(k))]), low = five.map((k, i) => [String(i + 1), '-' + big(k)]);
  const plain = [['1', '2.1'], ['2', '4.2'], ['3', '7.9'], ['4', '17']], same = [['1', big(1)], ['2', big(1)], ['3', big(1)]];
  // want: the prediction less off; tol: what the shown value may be off by (a Number near 2⁵² has steps of 1, and the logarithms of it a few)
  for (const [id, rows, px, model, off, want, tol, eq] of [
    ['SL01', D5, '3.5', 'linear', B, 9.3, 0.001], ['SL01', D4, '2.5', 'linear', E11, 6.25, 0.001], ['SL01', low, '3.5', 'linear', -B, -9.3, 0.001], ['SL01', [['1', big(0)], ['2', big(1)]], '1.5', 'linear', B, 0.5, 0.001],
    ['SL02', D5, '3.5', 'quad', B, 8.05, 0.001], ['SL02', D4, '2.5', 'quad', E11, 6.5625, 0.01], ['SL02', D4, '2.5', 'cubic', E11, 6.5625, 0.01],
    ['SL03', D5, '3.5', 'exp', B, null, 2], ['SL03', D5, '3.5', 'log', B, null, 2], ['SL03', D5, '3.5', 'power', B, null, 2], ['SL03', D4, '2.5', 'exp', E11, null, 0.02], ['SL03', D4, '2.5', 'log', E11, null, 0.02], ['SL03', D4, '2.5', 'power', E11, null, 0.02],
    ['SL04', same, '2.5', 'linear', B, 1, 0.001],
    ['SL05', plain, '2.5', 'linear', 0n, 7.8, 0.001, '4.84x − 4.3'], ['SL05', plain, '2.5', 'quad', 0n, 5.6125, 0.001, '1.75x² − 3.91x + 4.45'], ['SL05', plain, '2.5', 'exp', 0n, null, 0.001, '1.043805256 e^(0.6905606232x)'], ['SL05', plain, '2.5', 'power', 0n, null, 0.001, '1.856337688 x^1.448268649']]) {
    const S = await open(browser, BASE, C, { lang: 'en', store: { stats: { mode: 'data', cols: 2, rows, px, model } } });
    await S.page.evaluate(() => { window.QalcDev = window.QalcDev || {}; window.QalcDev.rows = []; });
    await S.tool('stats'); await sleep(900);
    const r = (await S.page.evaluate(() => window.QalcDev.rows.filter((x) => x.tool === 'stats' && /^(Regression|Predicted)/.test(x.name)))).slice(-2), P = r[1] || {}, Q = r[0] || {};
    const shown = less(P.value, off), hist = less(await engine(String(P.expr).replace(/−/g, '-')), off);

    n[id] = (n[id] || 0) + 1;
    if (!(Math.abs(shown - hist) <= tol && (want === null || Math.abs(hist - want) <= 1e-6 && Math.abs(shown - want) <= tol) && (!eq || Q.value === 'y = ' + eq))) (bad[id] = bad[id] || []).push([model, Q.value, P.value, P.expr, hist, want]);
    await S.page.close();
  }
  for (const [id, what] of [['SL01', 'the line'], ['SL02', 'the polynomials'], ['SL03', 'the curves on the logarithms'], ['SL04', 'every y the same'], ['SL05', 'ordinary data']]) C.check(id, what + ' (' + n[id] + ')', !bad[id], bad[id]);
  C.check('SL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
