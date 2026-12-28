// The table of the observed and predicted y of a fit (2.2.0, feature/regression-residuals: J6-05 of ChatGPT's sixth review), on the page.
//   RD01  x 1 … 5, y 2.1 3.9 6.2 7.8 10.1, the line: under "More" a table x, y, ŷ, y − ŷ with the 5 points; ŷ and y − ŷ as the least
//         squares give them (worked out here apart), with the digits of the y
//   RD02  the parabola chosen (degree 2): the table follows the curve chosen (its ŷ, not the line's)
//   RD03  German: the title and the note translated, the numbers with the decimal comma
//   RD--  no page errors
// Usage: node tests/ui/test-residuals220.js [url]
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const stats = async (H, st) => {
  await H.page.evaluate((s) => localStorage.setItem('qalc.stats', JSON.stringify(s)), st);
  await H.page.reload();
  await H.page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await H.tool('stats');
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    const t = await H.page.evaluate(() => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      for (const d of P.querySelectorAll('details')) d.open = true;
      const title = Array.from(P.querySelectorAll('.section-title')).find((x) => /Observed and predicted|実測と予測|Gemessene/.test(x.textContent));
      if (!title) return null;
      const box = title.parentElement, tbl = box.querySelector('table.tool-tbl');
      return { title: title.textContent, head: Array.from(tbl.querySelectorAll('th')).map((x) => x.textContent), rows: Array.from(tbl.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)), note: (box.querySelector('.tool-tbl-note') || {}).textContent || '' };
    });
    if (t) return t;
  }
  return null;
};
const num = (t) => Number(String(t).replace(/−/g, '-').replace(/\s|\u202f/g, '').replace(',', '.'));
const xs = [1, 2, 3, 4, 5], ys = [2.1, 3.9, 6.2, 7.8, 10.1];
const lsq = () => { const n = xs.length, xm = xs.reduce((a, b) => a + b) / n, ym = ys.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (xs[i] - xm) * (ys[i] - ym); sxx += (xs[i] - xm) ** 2; } const b = sxy / sxx; return (x) => ym + b * (x - xm); };
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { lang: 'en' });
    const st = (model, d) => ({ mode: 'data', cols: 2, rows: xs.map((x, i) => [d ? d(String(x)) : String(x), d ? d(String(ys[i])) : String(ys[i])]), px: '', model });
    const t = await stats(H, st('linear')), f = lsq();
    const ok = t && t.head.join('|') === 'x|y|ŷ|y − ŷ' && t.rows.length === 5 && t.rows.every((r, i) => num(r[0]) === xs[i] && num(r[1]) === ys[i] && Math.abs(num(r[2]) - f(xs[i])) <= 0.05 + 1e-9 && Math.abs(num(r[3]) - (ys[i] - f(xs[i]))) <= 0.05 + 1e-9);
    check('RD01', 'the line: x, y, ŷ, y − ŷ for the 5 points, as the least squares give them (to the digits of y)', ok && /ŷ: the y of the fit/.test(t.note) && /rounded to the decimals shown/.test(t.note), t);
    const q = await stats(H, st('quad'));
    // (y = a + b x + c x² by least squares, worked out here with the normal equations)
    const S = (k) => xs.reduce((s, x) => s + x ** k, 0), T = (k) => xs.reduce((s, x, i) => s + ys[i] * x ** k, 0);
    const M = [[S(0), S(1), S(2), T(0)], [S(1), S(2), S(3), T(1)], [S(2), S(3), S(4), T(2)]];
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const r = M[j][i] / M[i][i]; for (let k = i; k < 4; k++) M[j][k] -= r * M[i][k]; }
    const c = M[2][3] / M[2][2], b = (M[1][3] - M[1][2] * c) / M[1][1], a = (M[0][3] - M[0][2] * c - M[0][1] * b) / M[0][0], g = (x) => a + b * x + c * x * x;
    check('RD02', 'the parabola chosen: the table follows it (ŷ of the curve, not of the line)', q && q.rows.length === 5 && q.rows.every((r, i) => Math.abs(num(r[2]) - g(xs[i])) <= 0.05 + 1e-9) && q.rows.some((r, i) => Math.abs(num(r[2]) - f(xs[i])) > 0.001), q && q.rows);
    await H.ctx.close();
    const D = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'auto' });
    const dt = await stats(D, st('linear', (s) => s.replace('.', ',')));
    check('RD03', 'German: the title and the note translated, the numbers with the decimal comma', dt && /Gemessene und vorhergesagte y/.test(dt.title) && /Residuum/.test(dt.note) && /gerundet/.test(dt.note) && /^2,1$/.test(dt.rows[0][1]), dt);
    await D.ctx.close();
  } finally { await browser.close(); }
  check('RD--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  C.done();
  if (C.passed + C.failed !== 4) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
