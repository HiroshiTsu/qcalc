// QCalc 2.1.0 (fix/stats-tolerance; ChatGPT's fourth review of 12-13, I-08) Properties of the statistics tool that must hold whatever the
// data, checked on the page with random data (a fixed seed; the first cases that break one are shown): the data put in the tool's saved
// state, the answers read as shown. With the fixes of fix/stats-numbers (R4-02, R4-03, R4-07, R4-08) and R4-14.
//   SP01 the sum and the mean do not depend on the order: 12 lists of big numbers that cancel (±10¹⁵ … 10¹⁶) and small decimals, in 3
//        orders each: the same sum, and it is the exact sum of the small ones (fractions of BigInts)
//   SP02 a number written with an exponent is the same number: 10 lists, as decimals and as 1.23e-4: every row of the answer the same
//   SP03 moving x moves the prediction: 8 sets of points (x, y with 10 decimals) with x shifted by c (10³ … 1.7 × 10⁹) and the x of
//        the prediction too: the same predicted y, for the line and the curve of degree 2, and its exact value (fractions of BigInts)
//   SP04 the table written as a CSV file (Save as CSV) and read again (Import a CSV file): the same rows, with one column and with x, y
//   SP05 the binomial quantile: the smallest k with P(X ≤ k) ≥ q, 25 random n (1 … 400), p = a/b and q: F(k − 1) < q ≤ F(k) by exact
//        fractions
//   SP07 the expression of the prediction (put into the input field and worked out by the engine): the line on times (1.7 × 10⁹) and
//        near 123456, the curve of degree 2 near 1000: within 10⁻¹⁰ of the exact value
//   SP08 the x typed for the prediction with 13 significant digits (1,700,000,007.125): its label, its expression worked out by the
//        engine at it; the start of the histogram of such x, all their digits (N2-02)
//   SP06 the histogram: the counts add up to n, and each bin holds the values the decimals put in it (10 random sets, R4-14)
//   SP--  no page errors
// Usage: node tests/ui/test-statprop210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
// (ONLY=SP03,SP07 runs only those)
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), want = (id) => !ONLY.length || ONLY.includes(id);
let seed = 81213;
const rnd = (n) => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return Math.floor(n * seed / 4294967296); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plain = (t) => String(t || '').replace(/[\s,  ]/g, '').replace(/−/g, '-');
// exact decimals: [BigInt m, decimals]
const dec = (t) => { const s = String(t); const neg = s[0] === '-', [i, f = ''] = s.replace('-', '').split('.'); return { m: BigInt((neg ? '-' : '') + i + f), d: f.length }; };
const decText = (m, d) => { const neg = m < 0n, s = (neg ? -m : m).toString().padStart(d + 1, '0'); const t = d ? s.slice(0, -d) + '.' + s.slice(-d) : s; return (neg ? '-' : '') + t.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'en' });
  // the tool with this saved state (the page loaded again): its rows, its message, the caption of the chart, the bars of the histogram
  await H.page.addInitScript(() => {
    window.__bars = [];
    const f = CanvasRenderingContext2D.prototype.fillRect;
    CanvasRenderingContext2D.prototype.fillRect = function (x, y, w, h) { if (this.canvas.classList.contains('st-chart') && Math.abs(this.globalAlpha - 0.75) < 1e-9) window.__bars.push([x, y, w, h]); return f.call(this, x, y, w, h); };
    const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
    Object.defineProperty(HTMLCanvasElement.prototype, 'width', { get() { return d.get.call(this); }, set(v) { if (this.classList.contains('st-chart')) window.__bars = []; d.set.call(this, v); }, configurable: true });
  });
  const stats = async (state) => {
    await H.page.evaluate((st) => { localStorage.setItem('qalc.stats', JSON.stringify(st)); }, state);
    await H.page.reload();
    await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await H.tool('stats');
    let got = null;
    for (let i = 0; i < 40; i++) {
      await sleep(300);
      got = await H.page.evaluate(() => {
        const P = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (x) => (x ? x.textContent : '');
        const c = P.querySelector('canvas.st-chart');
        return { rows: Array.from(P.querySelectorAll('.geo-row')).map((r) => ({ name: t((r.querySelector('.geo-name') || {}).firstChild), val: t(r.querySelector('.geo-val')) })), msg: Array.from(P.querySelectorAll('.geo-msg')).map(t).join(' ').trim(),
          cap: t(P.querySelector('.stat-cap')), bars: window.__bars.map((b) => [b[0], b[3]]), W: c ? c.getBoundingClientRect().width : 0, table: Array.from(P.querySelectorAll('.stat-tbl input, .sec-2 input, [role="columnheader"] ~ input')).map((i) => i.value) };
      });
      if ((got.rows.length && got.rows.every((r) => r.val && r.val !== '…')) || got.msg) break;
    }
    got.val = (re) => { const r = got.rows.find((x) => re.test(x.name)); return r ? r.val : null; };
    return got;
  };
  const one = (vals) => ({ mode: 'data', cols: 1, rows: vals.map((v) => [v]) });
  if (want('SP01')) {
  seed = 81213; // (each property its own data, whichever run)
  // SP01
  const bad1 = [];
  for (let k = 0; k < 12; k++) {
    const small = Array.from({ length: 2 + rnd(5) }, () => ((rnd(2) ? -1 : 1) * rnd(100000) / 100).toFixed(2));
    const big = String((1 + rnd(9)) * 10 ** (15 + rnd(2)));
    const vals = small.concat([big, '-' + big]);
    const D = 2, exact = decText(small.reduce((t, v) => t + dec(v).m * 10n ** BigInt(D - dec(v).d), 0n), D);
    const sums = [], means = [];
    for (const order of [vals, shuffle(vals), shuffle(vals)]) { const r = await stats(one(order)); sums.push(plain(r.val(/^Sum/))); means.push(plain(r.val(/^Mean/))); }
    if (!(sums.every((s) => s === sums[0]) && means.every((m) => m === means[0]) && Number(sums[0]) === Number(exact))) bad1.push({ vals, exact, sums, means });
    if (bad1.length >= 3) break;
  }
  check('SP01', '(I-08, R4-08) the sum and the mean in 3 orders the same, and the sum exact (12 lists with ±10¹⁵ … 10¹⁶)', !bad1.length, { bad: bad1 });
  }
  if (want('SP02')) {
  seed = 81214; // (each property its own data, whichever run)
  // SP02
  const bad2 = [];
  for (let k = 0; k < 10; k++) {
    const vals = Array.from({ length: 3 + rnd(5) }, () => (1 + rnd(999)) * (rnd(2) ? 1 : -1));
    const e = -(3 + rnd(8));
    const asDec = vals.map((v) => (v * 10 ** e).toFixed(-e + 3).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')), asExp = vals.map((v) => String(v / 1000).replace(/(\.\d*?)0+$/, '$1') + 'e' + (e + 3));
    const a = await stats(one(asDec)), b = await stats(one(asExp));
    const ra = a.rows.map((r) => r.name + '=' + r.val).join('|'), rb = b.rows.map((r) => r.name + '=' + r.val).join('|');
    if (ra !== rb || !a.rows.length) bad2.push({ asDec, asExp, a: a.rows.slice(0, 4), b: b.rows.slice(0, 4) });
    if (bad2.length >= 3) break;
  }
  check('SP02', '(I-08, R4-03) 10 lists as decimals and with exponents (1.23e-4): every row the same', !bad2.length, { bad: bad2 });
  }
  const exactLine = (X, Y, P) => { // X, Y, P integers (x in tenths, y in 10⁻¹⁰): ŷ·10¹⁰ = (ΣY·D + (nΣXY − ΣXΣY)(nP − ΣX)) / (nD)
    const n = BigInt(X.length), sX = X.reduce((a, b) => a + b, 0n), sY = Y.reduce((a, b) => a + b, 0n), sXX = X.reduce((a, b) => a + b * b, 0n), sXY = X.reduce((a, b, i) => a + b * Y[i], 0n), D = n * sXX - sX * sX;
    return { num: sY * D + (n * sXY - sX * sY) * (n * P - sX), den: n * D };
  };
  const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const exactQuad = (X, Y, P) => { // ŷ = (d2 P² + d1 P + d0) / d by Cramer's rule on the normal equations, in the units of X and Y
    const S = [0, 1, 2, 3, 4].map((k) => X.reduce((a, x) => a + x ** BigInt(k), 0n)), T = [0, 1, 2].map((k) => X.reduce((a, x, i) => a + x ** BigInt(k) * Y[i], 0n));
    const M = [[S[4], S[3], S[2]], [S[3], S[2], S[1]], [S[2], S[1], S[0]]], R = [T[2], T[1], T[0]], d = det3(M);
    const di = [0, 1, 2].map((j) => det3(M.map((row, i) => row.map((v, k) => (k === j ? R[i] : v)))));
    const num = di[0] * P * P + di[1] * P + di[2];
    return d < 0n ? { num: -num, den: -d } : { num, den: d };
  };
  const yText = (Y) => { const neg = Y < 0n, t = (neg ? -Y : Y).toString().padStart(11, '0'); return (neg ? '-' : '') + t.slice(0, -10) + '.' + t.slice(-10); };
  if (want('SP03')) {
  seed = 81215; // (each property its own data, whichever run)
  // SP03 (y with 10 decimals, as results of QCalc often are, so that the prediction is shown with 12; x with one decimal, the shift c a
  // whole number, so that x + c is written exactly). The line is checked also against its exact value (fractions of BigInts): the shown
  // value within 1 of its last decimal (the curve of degree 2 too)
  const bad3 = [];
  for (let k = 0; k < 8; k++) {
    const n = 4 + rnd(4), X = Array.from({ length: n }, (_, i) => BigInt(10 * i + 5 * rnd(3))), Y = Array.from({ length: n }, () => BigInt(rnd(2000000) - 1000000) * 10000n + BigInt(1 + rnd(9)));
    const c = [1000, 123456, 10 ** 7, 1.7e9][k % 4], P = BigInt(10 * n + 5);
    const xT = (v, sh) => { const t = (v + BigInt(sh) * 10n).toString().padStart(2, '0'); return t.slice(0, -1) + (t.slice(-1) === '0' ? '' : '.' + t.slice(-1)); };
    for (const model of ['linear', 'quad']) {
      const st = (sh) => ({ mode: 'data', cols: 2, rows: X.map((x, i) => [xT(x, sh), yText(Y[i])]), px: xT(P, sh), model });
      const a = await stats(st(0)), b = await stats(st(c)), Pr = /^Predicted y/;
      let ok = !!a.val(Pr) && a.val(Pr) === b.val(Pr), off = null;
      {
        const E = model === 'linear' ? exactLine(X, Y, P) : exactQuad(X, Y, P);
        for (const r of [a, b]) {
          const t = plain(r.val(Pr)), m = /^(-?)(\d+)\.(\d{12})$/.exec(t);
          if (!m) { ok = false; off = t; continue; }
          const S = BigInt(m[1] + m[2] + m[3]), d = S * E.den - E.num * 100n; // (shown in 10⁻¹², exact in 10⁻¹⁰)
          if ((d < 0n ? -d : d) > E.den) { ok = false; off = t + ' (exact ' + (Number(E.num * 10n ** 12n / E.den) / 1e22).toFixed(12) + ')'; }
        }
      }
      if (!ok) bad3.push({ model, c, x: st(c).rows.map((r) => r[0]).join(' '), y: st(0).rows.map((r) => r[1]).join(' '), px: st(c).px, a: a.val(Pr), b: b.val(Pr), off });
    }
    if (bad3.length >= 4) break;
  }
  check('SP03', '(I-08, R4-07) x and the x of the prediction moved by c (10³ … 1.7 × 10⁹), y with 10 decimals: the same prediction, line and degree 2, and its exact value', !bad3.length, { bad: bad3 });
  }
  if (want('SP07')) {
  seed = 81216; // (each property its own data, whichever run)
  // SP07 the expression of the prediction (tapped, "Put the expression into the input field", =) worked out by the engine: x as times
  // (1.7 × 10⁹ + 0 … 6) and near 123456 for the line, near 1000 for the curve of degree 2, y between −1 and 1 with 10 decimals: within
  // 10⁻¹⁰ of the exact value (the expression keeps 12 digits of its coefficients, exprNum: so not every digit the engine shows is the fit's)
  const bad7 = [];
  for (const [k, c, model] of [[0, 1700000000, 'linear'], [1, 1700000000, 'linear'], [2, 123456, 'linear'], [3, 1000, 'quad'], [4, 1000, 'quad']]) {
    const n = 5 + (k % 3), X = Array.from({ length: n }, (_, i) => BigInt(10 * i)), Y = Array.from({ length: n }, () => BigInt(rnd(2000000) - 1000000) * 10000n + BigInt(1 + rnd(9))), P = BigInt(10 * n + 20);
    const xT = (v) => (v / 10n + BigInt(c)).toString();
    await stats({ mode: 'data', cols: 2, rows: X.map((x, i) => [xT(x), yText(Y[i])]), px: xT(P), model });
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('.geo-row')).find((r) => /Predicted y/.test(r.textContent)).click(); });
    await sleep(600);
    await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /^Put the expression/.test(x.textContent)); if (b) b.click(); });
    await sleep(600);
    const ex = await H.page.evaluate(() => (document.getElementById('expr') || {}).value || '');
    const r = await H.calc(ex);
    const E = model === 'linear' ? exactLine(X, Y, P) : exactQuad(X, Y, P), t = plain(String(r.shown || r.result || '').replace(/^.*[=≈]\s*/, '')), m = /^(-?)(\d+)\.(\d+)$/.exec(t);
    let ok = !!m;
    if (m) { const k10 = BigInt(m[3].length), S = BigInt(m[1] + m[2] + m[3]), d = S * E.den * 10n ** 10n - E.num * 10n ** k10; ok = (d < 0n ? -d : d) <= E.den * 10n ** k10; } // (within 10⁻¹⁰: the expression keeps 12 digits of each coefficient, and the engine shows its exact value)
    if (!ok) bad7.push({ model, ex, got: r.shown || r.result, msg: r.msg, exact: (Number(E.num * 10n ** 12n / E.den) / 1e22).toFixed(12) });
  }
  check('SP07', '(I-08) the expression of the prediction worked out by the engine (the line on times 1.7 × 10⁹ and near 123456, degree 2 near 1000): within 10⁻¹⁰ of the exact value', !bad7.length, { bad: bad7 });
  }
  if (want('SP08')) {
  seed = 81220; // (each property its own data, whichever run)
  // SP08 the x typed for the prediction is the x of the prediction: its label with all its digits, its expression worked out at it by
  // the engine; the start of the histogram with all its digits (x as times, 1.7 × 10⁹ + …, with 3 decimals: 13 significant digits)
  const X = [0n, 1000n, 2500n, 4000n, 5250n], Y = [3n, 9n, 14n, 22n, 27n].map((v) => v * 1000000000n + 1n), P = 7125n, c = 1700000000;
  const xT = (v) => { const t = (v + BigInt(c) * 1000n).toString(); return t.slice(0, -3) + '.' + t.slice(-3); };
  await stats({ mode: 'data', cols: 2, rows: X.map((x, i) => [xT(x), yText(Y[i])]), px: xT(P), model: 'linear' });
  const label = await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), r = Array.from(P.querySelectorAll('.geo-row')).find((x) => /Predicted y/.test(x.textContent)); return r ? r.querySelector('.geo-name').firstChild.textContent : ''; });
  await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('.geo-row')).find((r) => /Predicted y/.test(r.textContent)).click(); });
  await sleep(600);
  await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /^Put the expression/.test(x.textContent)); if (b) b.click(); });
  await sleep(600);
  const ex = await H.page.evaluate(() => (document.getElementById('expr') || {}).value || '');
  const r = await H.calc(ex), E = exactLine(X, Y, P), t = plain(String(r.shown || r.result || '').replace(/^.*[=≈]\s*/, '')), m = /^(-?)(\d+)\.(\d+)$/.exec(t);
  let ok = !!m;
  if (m) { const k10 = BigInt(m[3].length), S = BigInt(m[1] + m[2] + m[3]), d = S * E.den * 10n ** 10n - E.num * 10n ** k10; ok = (d < 0n ? -d : d) <= E.den * 10n ** k10; }
  const h = await stats({ mode: 'data', cols: 1, rows: [['1700000001.5'], ['1700000002'], ['1700000003.25']], chart: 'hist', bw: '0.5' });
  check('SP08', '(N2-02) x = 1,700,000,007.125 for the prediction: so in its label, the expression at it within 10⁻¹⁰ of the exact value; the histogram from 1,700,000,001.5',
    /x = 1,700,000,007\.125\b/.test(label) && ok && /from 1,700,000,001\.5\b/.test(h.cap), { label, ex, got: r.shown || r.result, exact: (Number(E.num * 10n ** 12n / E.den) / 1e22).toFixed(12), cap: h.cap });
  }
  if (want('SP04')) {
  seed = 81217; // (each property its own data, whichever run)
  // SP04 Save as CSV, then Import a CSV file with that file
  const round = async (state) => {
    await stats(state);
    const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 15000 }), H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('button')).find((b) => /^Save as CSV/.test(b.textContent)).click(); })]);
    const file = await (async () => { const s = await dl.createReadStream(); const parts = []; for await (const ch of s) parts.push(ch); return Buffer.concat(parts); })();
    // another table first, so that the one read is seen
    await stats({ mode: 'data', cols: state.cols, rows: [['9', '9'], ['8', '8']] });
    const [fc] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 15000 }), H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('button')).find((b) => /^Import a CSV file/.test(b.textContent)).click(); })]);
    await fc.setFiles({ name: 'statistics.csv', mimeType: 'text/csv', buffer: file });
    await sleep(1200);
    // (x, y: the column of x chosen, the first)
    // ((2.1.0, feature/stats-input-guard, B-10 I-02) the columns chosen and the rows read confirmed in one sheet ("Read n rows"), as
    // test-statcsv210; before it a sheet for each column, the file read at once: "(column 1)")
    await H.page.evaluate(() => {
      const sels = Array.from(document.querySelectorAll('#sheet.open .stat-read-col select')), go = document.querySelector('#sheet.open .stat-read-go');
      if (go) {
        sels.forEach((x, i) => { x.value = String(i); x.dispatchEvent(new Event('change', { bubbles: true })); });
        go.click();
        return;
      }
      const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /\(column 1\)/.test(x.textContent)); if (b) b.click();
    });
    await sleep(1500);
    const rows = await H.page.evaluate(() => { const s = localStorage.getItem('qalc.stats'); const t = s && s.charCodeAt(0) === 1 ? s.slice(s.indexOf('\u0001', 2) + 1) : s; return JSON.parse(t || '{}').rows; });
    return { csv: file.toString('utf8').slice(0, 200), rows: (rows || []).map((r) => r.slice(0, state.cols)) };
  };
  const s1 = { mode: 'data', cols: 1, rows: [['1.5'], ['-2'], ['0.000001'], ['1e-3'], ['12345.678']] }, s2 = { mode: 'data', cols: 2, rows: [['1', '2.5'], ['2', '-3'], ['3.25', '1e-3'], ['10', '20']] };
  const c1 = await round(s1), c2 = await round(s2);
  const same = (st, c) => JSON.stringify(c.rows) === JSON.stringify(st.rows.map((r) => r.slice(0, st.cols)));
  check('SP04', '(I-08) Save as CSV and Import a CSV file: the same rows (one column; x and y)', same(s1, c1) && same(s2, c2), { c1, c2 });
  }
  if (want('SP05')) {
  seed = 81218; // (each property its own data, whichever run)
  // SP05
  const bad5 = [];
  const Fexact = (n, a, b) => { const F = []; let t = 0n, c = 1n; for (let i = 0; i <= n; i++) { t += c * a ** BigInt(i) * (b - a) ** BigInt(n - i); F.push(t); c = c * BigInt(n - i) / BigInt(i + 1); } return { F, den: b ** BigInt(n) }; };
  for (let k = 0; k < 25; k++) {
    const n = 1 + rnd(400), b = [2, 3, 4, 5, 8, 10, 20][rnd(7)], a = 1 + rnd(b - 1), qd = 3 + rnd(4), qm = 1 + rnd(10 ** qd - 1), q = (qm / 10 ** qd).toFixed(qd);
    const r = await stats({ mode: 'dist', cols: 1, rows: [['1']], dist: { k: 'binom', P: { binom: { n: String(n), p: String(+(a / b).toFixed(12)) } }, at: { binom: { a: '', b: '', q } } } });
    const kk = Number(plain(r.val(/^Smallest k/)));
    // p as the tool reads it: the decimal of a/b with 12 decimals (a/b itself when it ends sooner)
    const pd = dec(String(+(a / b).toFixed(12))), P = Fexact(n, pd.m, 10n ** BigInt(pd.d)), qq = dec(q);
    // F(k) ≥ q ⇔ F·10^qd ≥ qm·den
    const ge = (i) => (i < 0 ? false : i >= n ? true : P.F[i] * 10n ** BigInt(qq.d) >= qq.m * P.den);
    if (!(Number.isInteger(kk) && ge(kk) && !ge(kk - 1))) bad5.push({ n, p: a + '/' + b, q, k: r.val(/^Smallest k/), msg: r.msg });
    if (bad5.length >= 3) break;
  }
  check('SP05', '(I-08, R4-02) 25 binomial quantiles: F(k − 1) < q ≤ F(k) by exact fractions', !bad5.length, { bad: bad5 });
  }
  if (want('SP06')) {
  seed = 81219; // (each property its own data, whichever run)
  // SP06
  const bad6 = [];
  for (let k = 0; k < 10; k++) {
    const w = ['0.1', '0.5', '1', '0.25', '2'][k % 5], vals = Array.from({ length: 5 + rnd(10) }, () => ((rnd(60) - 20) * Number(w) / (rnd(3) ? 1 : 2)).toFixed(3).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''));
    const r = await stats(Object.assign(one(vals), { chart: 'hist', bw: w }));
    const m = /(\d+) bins of width/.exec(r.cap), nb = m ? Number(m[1]) : 0, sum = r.bars.reduce((t, b) => t + b[1], 0);
    const got = new Array(nb).fill(0);
    r.bars.forEach(([x, h]) => { got[Math.round((x - 31) / ((r.W - 38) / nb))] += Math.round(h / sum * vals.length); });
    // the decimals: start = the largest multiple of w not above the smallest
    const D = 3, W = dec(w).m * 10n ** BigInt(D - dec(w).d), xs = vals.map((v) => dec(v).m * 10n ** BigInt(D - dec(v).d)), fl = (p, q) => (p >= 0n ? p / q : -((-p + q - 1n) / q));
    const lo = xs.reduce((a, b) => (b < a ? b : a)), k0 = fl(lo, W), want = new Array(nb).fill(0);
    for (const x of xs) { const i = Number(fl(x, W) - k0); if (i >= 0 && i < nb) want[i]++; else want.push('out'); }
    if (got.reduce((t, c) => t + c, 0) !== vals.length || got.join() !== want.join()) bad6.push({ w, vals, got, want, cap: r.cap });
    if (bad6.length >= 3) break;
  }
  check('SP06', '(I-08, R4-14) 10 histograms: the counts add up to n and are those of the decimals', !bad6.length, { bad: bad6 });
  }
  await H.ctx.close();
  check('SP--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
