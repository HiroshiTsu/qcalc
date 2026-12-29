// QCalc 2.0.0 (group 3, item 18): linear algebra and numerical analysis (it-la.js, free); expected values from NumPy and Python (when written)
//   LA01 Gauss–Jordan: [2 1 −1 | 8; −3 −1 2 | −11; −2 1 2 | −3] → x = 2, y = 3, z = −1, the row operations listed, checked exactly, det(A) = −1 by the
//        engine; [1 2 | 1; 3 4 | 2] → x = 0, y = 1/2; no solution; infinitely many (rank 2 < 3)
//   LA02 determinant −9 (Sarrus) and the engine; the inverse of [4 7; 2 6] = [3/5 −7/10; −1/5 2/5] checked exactly; singular: no inverse; 4 × 4: 30
//        (NumPy 30.0); the transpose; the rank of a singular 3 × 3 is 2
//   LA03 eigenvalues: [4 1; 2 3] → 5 and 2 with eigenvectors; the symmetric 3 × 3 → ≈ 3.414213562, 2, ≈ 0.5857864376 (NumPy); [0 −1; 1 0] → ±i
//   LA04 cosine similarity of (1, 2, 3) and (2, 4, 5) ≈ 0.9960238411 (NumPy) by the engine; orthogonal vectors 0 and θ = 90°
//   LA05 roots: Newton on x³ − 2x − 5 from 2 → 2.0945514815 (the engine's newtonsolve agrees); bisection on [2, 3]; cos x − x → 0.7390851332;
//        f(a), f(b) of the same sign said
//   LA06 Lagrange through (1, 1), (2, 8), (4, 64) at 3 → 29 exactly (Python's Fraction), P(x) = 7x² − 14x + 8; linear 10–30 at 18
//   LA07 Euler y′ = x + y, y(0) = 1, h = 0.1 → y(1) ≈ 3.18748492, Heun ≈ 3.428161693, exact 2e − 2 ≈ 3.436563657 (Python)
//   LA08 e^(−x²) on [0, 1], n = 4: trapezoid ≈ 0.7429840978, Simpson ≈ 0.7468553798 (Python), exact ≈ 0.7468241328 by the engine; x³ on [0, 2], n = 2:
//        Simpson exactly 4
//   LA09 German at 360 px, dark, text 200 %: nothing wider; no page errors
// Usage: node test-la200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
const num = (t) => { const m = /-?\d+(?:\.\d+)?(?:e-?\d+)?/i.exec(sp(t).replace(/−/g, '-')); return m ? Number(m[0]) : NaN; };
const close = (x, w, tol) => Math.abs(x - w) <= tol;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('linalg');
  await H.mode('gauss');
  const g1 = await H.set({ m: '2 1 -1 | 8\n-3 -1 2 | -11\n-2 1 2 | -3' });
  const g2 = await H.set({ m: '1 2 | 1\n3 4 | 2' });
  const g3 = await H.set({ m: '1 1 | 2\n2 2 | 5' });
  const g4 = await H.set({ m: '1 2 3 | 6\n2 4 6 | 12\n1 1 1 | 3' });
  const ops = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-op')).map((x) => x.textContent); });
  check('LA01', 'Gauss–Jordan: x = 2, y = 3, z = −1 (row operations, checked, det −1 by the engine); x = 0, y = 1/2; no solution; infinitely many',
    g1.ansV === 'x = 2, y = 3, z = −1' && g1.notes.some((n) => /Checked/.test(n) && /det\(A\) = −1/.test(n)) && g2.ansV === 'x = 0, y = 1/2' && g3.ansV === 'No solution' && g4.ansV === 'Infinitely many solutions' && /rank 2 < 3/.test(g4.ans), [g1, g2.ansV, g3.ansV, g4.ans, ops.slice(0, 3)]);
  await H.mode('mat');
  const m1 = await H.set({ m: '2 1 3\n0 -1 4\n1 2 0', op: 'det' });
  const m2 = await H.set({ m: '4 7\n2 6', op: 'inv' });
  const m3 = await H.set({ m: '1 2 3\n4 5 6\n7 8 9', op: 'inv' });
  const m4 = await H.set({ m: '1 0 2 -1\n3 0 0 5\n2 1 4 -3\n1 0 5 0', op: 'det' });
  const m5 = await H.set({ m: '1 2 3\n4 5 6', op: 'tr' });
  const m6 = await H.set({ m: '1 2 3\n4 5 6\n7 8 9', op: 'rank' });
  check('LA02', 'det −9 (Sarrus; engine −9); inverse [3/5 −7/10; −1/5 2/5] checked; singular: none; 4 × 4 det 30; transpose; rank 2',
    m1.ansV === 'det = −9' && m1.notes.some((n) => /The engine: −9/.test(n)) && m1.steps.some((s) => /Sarrus/.test(s)) && sp(m2.ansV).replace(/\s/g, '') === '3/5−7/10−1/52/5' && m2.notes.some((n) => /Checked/.test(n)) && /No inverse/.test(m3.ansV) && m4.ansV === 'det = 30' && sp(m5.ansV).replace(/\s/g, '') === '142536' && m6.ansV === 'Rank 2', [m1, m2.ansV, m3.ansV, m4.ansV, m5.ansV, m6.ansV]);
  await H.mode('eig');
  const e1 = await H.set({ m: '4 1\n2 3' });
  const e2 = await H.set({ m: '2 1 0\n1 2 1\n0 1 2' });
  const e3 = await H.set({ m: '0 -1\n1 0' });
  const lam = (s) => sp(s.ansV).replace(/^λ[=≈]/, '').split(',').map((x) => x.replace('≈', ''));
  check('LA03', 'eigenvalues 5, 2 with eigenvectors; symmetric 3.414213562, 2, 0.5857864376 (NumPy); [0 −1; 1 0] → ±i',
    JSON.stringify(lam(e1).map(Number).sort()) === JSON.stringify([2, 5]) && e1.rows.length === 3 && lam(e2).map(Number).sort((a, b) => a - b).every((x, i) => close(x, [0.5857864376, 2, 3.414213562][i], 1e-8)) && /0\+1i,0−1i|0 \+ 1i/.test(sp(e3.ansV)) && /i/.test(e3.ansV), [e1, e2.ansV, e3.ansV]);
  await H.mode('cos');
  const c1 = await H.set({ a: '1 2 3', b: '2 4 5' });
  const c2 = await H.set({ a: '1 0 2', b: '0 3 0' });
  check('LA04', 'cos ≈ 0.9960238411 (engine); orthogonal 0, 90°', close(num(c1.ansV.split('θ')[1]), 0.9960238411, 1e-9) && /cos θ = 0$/.test(c2.ansV) && /90°/.test(c2.ans), [c1.ansV, c2.ans]);
  await H.mode('root');
  const r1 = await H.set({ f: 'x^3 - 2x - 5', m: 'newton', a: '2', b: '3', tol: '1e-10' });
  const r2 = await H.set({ m: 'bis' });
  const r3 = await H.set({ f: 'cos(x) - x', m: 'newton', a: '0', b: '1' });
  const r4 = await H.set({ f: 'x^2 + 1', m: 'bis', a: '0', b: '1' });
  check('LA05', 'Newton 2.0945514815 (engine newtonsolve agrees); bisection the same; cos x − x 0.7390851332; same signs said',
    close(num(r1.ansV), 2.0945514815, 1e-10) && r1.notes.some((n) => /2\.094551481/.test(n)) && close(num(r2.ansV), 2.0945514815, 1e-9) && r2.rows.length > 20 && close(num(r3.ansV), 0.7390851332, 1e-10) && /opposite signs/.test(r4.msg), [r1.ansV, r1.notes, r2.ansV, r2.rows.length, r3.ansV, r4.msg]);
  await H.mode('interp');
  const i1 = await H.set({ p: '1 1\n2 8\n4 64', x: '3' });
  const i2 = await H.set({ p: '10 20\n30 50', x: '18' });
  check('LA06', 'Lagrange P(3) = 29, P(x) = 7x^2 − 14x + 8; linear at 18 → 32', i1.ansV === 'P(3) = 29' && i1.notes.some((n) => n === 'P(x) = 7x^2 − 14x + 8') && i2.ansV === 'P(18) = 32', [i1, i2.ansV]);
  await H.mode('euler');
  const u1 = await H.set({ f: 'x + y', x0: '0', y0: '1', h: '0.1', xe: '1', ex: '2exp(x) - x - 1' });
  const lastRow = u1.rows[u1.rows.length - 1];
  check('LA07', 'Euler y(1) ≈ 3.18748492, Heun ≈ 3.428161693, exact ≈ 3.436563657', close(num(u1.ansV.split('≈')[1]), 3.1874849202, 1e-7) && close(num(lastRow[3]), 3.42816169321645, 1e-7) && close(num(lastRow[4]), 3.43656365691809, 1e-7), [u1.ansV, lastRow]);
  await H.mode('integ');
  const t1 = await H.set({ f: 'exp(-x^2)', a: '0', b: '1', n: '4' });
  const t2 = await H.set({ f: 'x^3', a: '0', b: '2', n: '2' });
  const rowOf = (s, re) => (s.rows.find((r) => re.test(r[0])) || []);
  check('LA08', 'trapezoid ≈ 0.7429840978, Simpson ≈ 0.7468553798, exact ≈ 0.7468241328 (engine); x³: Simpson 4 exactly',
    close(num(rowOf(t1, /^Trapezoid/)[1]), 0.7429840978003812, 1e-10) && close(num(rowOf(t1, /^Simpson/)[1]), 0.7468553797909873, 1e-10) && /≈ ?0\.746 ?824 ?132 ?8/.test(rowOf(t1, /^Exact/)[1].replace(/[  ]/g, ' ')) && sp(rowOf(t2, /^Simpson/)[1]) === '4' && sp(rowOf(t2, /^Exact/)[1]) === '4', [t1.rows, t2.rows]);
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('linalg');
  const wd = [];
  for (const m of ['gauss', 'mat', 'eig', 'root', 'interp', 'euler', 'integ']) { await G.mode(m); await sleep(300); wd.push([m, await G.wide()]); }
  check('LA09', 'German, 360 px, dark, text 200 %: nothing wider; no page errors', wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [wd, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
