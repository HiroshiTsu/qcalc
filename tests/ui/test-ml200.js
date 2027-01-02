// QCalc 2.0.0 (group 3, item 22): AI and machine learning (it-ml.js, free); expected values from scikit-learn 1.9 (f1_score, roc_auc_score, KMeans),
// NumPy and SciPy (softmax); computed when written
//   ML01 confusion 2 × 2: precision 0.875, recall 0.84, F1 = 6/7, accuracy 93%, specificity 0.96; the rare disease: accuracy 95 % but precision 9/58;
//        3 classes: accuracy 0.83, macro F1 ≈ 0.829 (sklearn 0.828959), weighted ≈ 0.8313 (sklearn 0.831345)
//   ML02 ROC: AUC = 0.84 (sklearn), checked over 25 pairs; at 0.5: TPR 0.8, FPR 0.4; with ties AUC ≈ 0.791667 (sklearn 0.7916667) from 9.5 ÷ 12
//   ML03 regression: RMSE ≈ 1.354006401 (engine), R² ≈ 0.869048, MAPE ≈ 9.049%; R² = −19.5 when worse than the mean
//   ML04 standardize: mean 68.5, z of 62 ≈ −0.440657 (NumPy, population σ); min-max 1/3
//   ML05 k-means: the farthest-point start → centres (1.1667, 1.4667), (7.3333, 9), (9, 2.3333), SSE ≈ 18.6467 (sklearn KMeans from the same start);
//        centres given → SSE 4 (sklearn)
//   ML06 gradient descent on (x − 3)²: f′ = 2x − 6 by the engine, x₁ = 0.6, x₂₀ ≈ 2.9654124 (3 − 3·0.8²⁰); η = 1.1 diverges; x⁴ − 3x² + x from 2 → ≈ 1.1309
//   ML07 perceptron: AND learned in 6 rounds, w = (1, 0.5, −1) (the same rule in Python); XOR not learned in 50 rounds
//   ML08 cross-validation: 103 in 4 → 26 / 25; scores → mean 0.82 ± 0.0255, the folds drawn (5 test blocks)
//   ML09 softmax T = 0.5: 0.8638, 0.1169, 0.01932 (SciPy), checked by the engine; entropy split: gain ≈ 0.151836 (NumPy 0.1518355), 3 classes ≈ 0.281774
//   ML10 German at 360 px, dark, text 200%: nothing wider; no page errors
// Usage: node test-ml200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
const num = (t) => { const m = /-?\d+(?:\.\d+)?/.exec(sp(t).replace(/−/g, '-')); return m ? Number(m[0]) : NaN; };
const close = (x, w, tol) => Math.abs(x - w) <= tol;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  const dom = (sel) => page.evaluate((sel) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) ' + sel).length; }, sel);
  const row = (st, k) => (st.rows.find((r) => r[0] === k) || []);
  await H.openTool('ml');
  await H.mode('conf');
  const c1 = await H.set({ m: '42 8\n6 144', names: 'Spam Normal' });
  const c2 = await H.set({ m: '9 1\n49 941', names: 'Ill Healthy' });
  const c3 = await H.set({ m: '30 4 1\n3 25 2\n2 5 28', names: 'Cat Dog Bird' });
  check('ML01', 'confusion: P 0.875, R 0.84, F1 6/7, accuracy 93%, specificity 0.96; rare: 95 % but 9/58; 3 classes 0.83, macro ≈ 0.829, weighted ≈ 0.8313',
    sp(c1.ansV) === 'F1 = 6/7 ≈ 0.857143' && /accuracy 93%/.test(c1.notes[0]) && row(c1, 'Specificity')[2] === '0.96' && row(c1, 'Precision')[2] === '0.875' && /accuracy 95%/.test(c2.notes[0]) && sp(row(c2, 'Precision')[2]) === '9/58 ≈ 0.155172' &&
    c3.ansV === 'Accuracy 0.83' && close(num(row(c3, 'Macro average')[3]), 0.828959, 1e-4) && close(num(row(c3, 'Weighted average')[3]), 0.831345, 1e-4), [c1.ansV, c1.notes, c2.notes, c3.ansV, c3.rows]);
  await H.mode('roc');
  const r1 = await H.set({ x: '0.95 1\n0.88 1\n0.80 0\n0.74 1\n0.66 1\n0.52 0\n0.47 1\n0.33 0\n0.21 0\n0.10 0', t: '0.5' });
  const r2 = await H.set({ x: '0.9 1\n0.7 1\n0.7 0\n0.5 1\n0.5 0\n0.5 0\n0.2 0', t: '' });
  check('ML02', 'AUC 0.84 (25 pairs), TPR 0.8 FPR 0.4 at 0.5; ties ≈ 0.791667 from 9.5 ÷ 12', r1.ansV === 'AUC = 0.84' && /all 25 positive–negative pairs: 21 ÷ 25/.test(r1.notes[0]) && /TPR 0\.8, FPR 0\.4/.test(r1.notes[0]) && /^AUC = 19\/24 ≈ 0\.791667/.test(sp(r2.ansV)) && /9\.5 ÷ 12/.test(r2.notes[0]), [r1.ansV, r1.notes, r2.ansV, r2.notes]);
  await H.mode('reg');
  const g1 = await H.set({ y: '12 15 9 20 17 11', p: '11 16 10 18 17 13' });
  const g2 = await H.set({ y: '5 6 7', p: '9 2 10' });
  check('ML03', 'RMSE ≈ 1.354006401, R² ≈ 0.869048, MAPE ≈ 9.049%; R² −19.5', close(num(g1.ansV.split('RMSE')[1].replace(/^[^\d]+/, '')), 1.35400640077, 1e-9) && /R² ≈ 0\.869048/.test(sp(g1.ans)) && /MAPE ≈ 9\.049%/.test(g1.notes[0]) && /R² = −19\.5/.test(g2.ans), [g1.ans, g1.notes, g2.ans]);
  await H.mode('scale');
  const s1 = await H.set({ x: '62 75 48 90 81 55', sd: 'pop' });
  check('ML04', 'mean 68.5, z ≈ −0.440657, min-max 1/3', /^Mean 68\.5/.test(s1.ansV) && close(num(s1.rows[1][2].replace('≈', '')), -0.4406568684, 1e-6) && close(num(s1.rows[1][3].replace('≈', '')), 1 / 3, 1e-6), [s1.ans, s1.rows]);
  await H.mode('km');
  const k1 = await H.set({ p: '1 2\n1.5 1.8\n5 8\n8 8\n1 0.6\n9 11\n8 2\n10 2\n9 3', k: '3', c: '' });
  const k2 = await H.set({ p: '2 3\n3 3\n2 4\n8 7\n9 8\n8 9', k: '2', c: '2 3; 3 3' });
  check('ML05', 'k-means centres (1.1667, 1.4667) (7.3333, 9) (9, 2.3333), SSE ≈ 18.6467 (sklearn); given start SSE 4', /SSE ≈ 18\.6467/.test(sp(k1.ansV)) && /\(1\.1667, 1\.4667\) 3 points · cluster 2: \(7\.3333, 9\) 3 points · cluster 3: \(9, 2\.3333\) 3 points/.test(sp(k1.notes[0])) && /^2 clusters, SSE 4$/.test(sp(k2.ansV)), [k1.ans, k1.notes, k2.ans]);
  await H.mode('gd');
  const d1 = await H.set({ f: '(x − 3)^2', x0: '0', eta: '0.1', n: '20' });
  const d2 = await H.set({ f: '(x − 3)^2', x0: '0', eta: '1.1', n: '10' });
  const d3 = await H.set({ f: 'x^4 − 3x^2 + x', x0: '2', eta: '0.05', n: '30' });
  check('ML06', 'GD: f′ = 2x − 6, x₁ = 0.6, x₂₀ ≈ 2.9654124; η 1.1 diverges; quartic → ≈ 1.1309', d1.steps[0] === 'f′(x) = 2x − 6' && /= 0\.6$/.test(d1.steps[1]) && close(num(d1.ansV.replace(/^x ≈ /, '')), 2.96541235486, 1e-7) && d2.ansV === 'Diverges' && close(num(d3.ansV.replace(/^x ≈ /, '')), 1.1309, 1e-3), [d1.ansV, d1.steps, d2.ansV, d3.ansV]);
  await H.mode('perc');
  const p1 = await H.set({ d: '0 0 0\n0 1 0\n1 0 0\n1 1 1', eta: '0.5', w: '0 0 0' });
  const p2 = await H.set({ d: '0 0 0\n0 1 1\n1 0 1\n1 1 0', eta: '0.5', w: '0 0 0' });
  check('ML07', 'perceptron AND 6 rounds w = (1, 0.5, −1); XOR not learned', sp(p1.ansV) === 'Learned in 6 rounds: w₁ = 1, w₂ = 0.5, b = −1' && /on its side/.test(p1.notes[0]) && /^Not learned in 50 rounds/.test(p2.ansV), [p1.ansV, p1.notes, p2.ans]);
  await H.mode('cv');
  const v1 = await H.set({ n: '103', k: '4', s: '' });
  const v2 = await H.set({ n: '100', k: '5', s: '0.82 0.79 0.85 0.80 0.84' });
  const tests = await dom('.it-cv-c.test:not(.key)');
  check('ML08', 'CV: 26 / 25; mean 0.82 ± 0.0255; 5 test blocks drawn', v1.ansV === '4 folds of 26 / 25' && sp(v2.ansV) === 'Mean score 0.82 ± 0.0255' && tests === 5, [v1.ansV, v2.ansV, tests]);
  await H.mode('act');
  const a1 = await H.set({ x: '2.0 1.0 0.1', t: '0.5' });
  await H.mode('imp');
  const i1 = await H.set({ p: '9 5', c: '6 1\n3 4' });
  const i2 = await H.set({ p: '10 6 4', c: '8 1 1\n2 5 3' });
  check('ML09', 'softmax 0.8638, 0.1169, 0.01932 (engine); gain ≈ 0.151836, 3 classes ≈ 0.281774', sp(a1.ansV) === 'softmax at T = 0.5: 0.8638, 0.1169, 0.01932' && /Checked by the engine/.test(a1.notes[0]) && /≈ 0\.151836$/.test(sp(i1.ansV)) && /Checked by the engine/.test(i1.notes[0]) && /≈ 0\.281774$/.test(sp(i2.ansV)), [a1.ansV, a1.notes, i1.ansV, i1.notes, i2.ansV]);
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('ml');
  const wd = [];
  for (const m of ['conf', 'roc', 'reg', 'scale', 'km', 'gd', 'perc', 'cv', 'act', 'imp']) { await G.mode(m); await sleep(300); wd.push([m, await G.wide()]); }
  check('ML10', 'German, 360 px, dark, text 200%: nothing wider; no page errors', wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [wd.filter(([m, w]) => w.bad.length || w.sw > w.W + 1), C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
