// QCalc 2.0.0 (group 3, item 20): OR, projects and accounting (it-mgmt.js, free); expected values from Python (SciPy linprog, brentq, norm; Fraction;
// computed when written)
//   MG01 LP: max 3x + 2y → 11 at (3, 1), 4 corners, the simplex tables (x in, s3 out first), the region and 4 corners drawn; min 40x + 60y with ≥ → 240 at (3, 2);
//        3 variables → 13 at (2, 0, 1) by simplex and corners; unbounded (SciPy too); infeasible; the same best at 2 corners said
//   MG02 games: [3 −1; −2 4] → v = 1, p 0.6 : 0.4, q 0.5 : 0.5 (SciPy 0.6, 0.4); saddle point 3 at (3, 2); rock-paper-scissors 0 with 1/3 each; 3 × 2 → 3.5
//   MG03 decisions: expected value → Big (28); maximin None, Laplace Small 25, Hurwicz 0.6 Small 27, minimax regret Small 15; without probabilities: maximin C,
//        Hurwicz 0.5 a tie A, B
//   MG04 decision trees: Extend 380; two steps: Test 146 (Launch 280 inside); probabilities adding up to 0.9 said
//   MG05 EOQ 1000, yearly cost 120,000, order point ≈ 279.424 (SciPy 279.4240362); 600 and order point 100 without safety stock
//   MG06 ABC: A 2 (68 %), B 2 (22 %), C 4 (10 %); 3000 items: classes counted, the first 200 rows shown and said
//   MG07 three-point: te = 74/3 ≈ 24.67, σ ≈ 2.728451, P(26) ≈ 68.75 % (SciPy 0.68747); EVM: behind schedule, over budget, SPI 0.875, EAC 1200, TCPI ≈ 1.12069
//   MG08 FP: UFP 91 × 1.07 = 97.37; Japanese type names → 41.82; COCOMO organic 32 KLOC ≈ 91.331 PM, ≈ 13.899 months; embedded 50 KLOC × 1.15 ≈ 452.65
//   MG09 break-even 3750, margin of safety 25 %, 5750 for 800; a unit: 800 units, 960,000; depreciation straight 200,000 × 5; declining 0.4: 400,000, 240,000,
//        144,000, 86,400, 129,600; with salvage 135,000 a year
//   MG10 NPV ≈ 164.6353970 (engine), IRR ≈ 15.32214 % (engine), payback 2.6 years; even flows ≈ 318.9257562, IRR ≈ 7.71385 %; two IRRs 10 % and 20 %
//   MG11 ratios: ROE 15 % = 4.8 % × 1.25 × 2.5, equity ratio 40 %, current 150 % ○, fixed 137.5 % △
//   MG12 German (0,5x as a coefficient; "; " between the numbers of a list) at 360 px, dark, text 200 %: nothing wider; no page errors
// Usage: node test-mgmt200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
const num = (t) => { const m = /-?\d+(?:\.\d+)?(?:e-?\d+)?/i.exec(sp(t).replace(/−/g, '-').replace(/,(?=\d{3})/g, '')); return m ? Number(m[0]) : NaN; };
const close = (x, w, tol) => Math.abs(x - w) <= tol;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  const dom = (sel) => page.evaluate((sel) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) ' + sel).length; }, sel);
  await H.openTool('mgmt');
  await H.mode('lp');
  const l1 = await H.set({ obj: 'max 3x + 2y', cons: 'x + y <= 4\nx + 3y <= 6\n2x + y <= 7' });
  const draw = [await dom('.it-lp-r'), await dom('.it-lp-v'), await dom('.it-lp-v.best'), await dom('.it-simplex')];
  const l2 = await H.set({ obj: 'min 40x + 60y', cons: '2x + y >= 8\nx + 3y >= 9\nx + y >= 5' });
  const l3 = await H.set({ obj: 'max 5a + 4b + 3c', cons: '2a + 3b + c <= 5\n4a + b + 2c <= 11\n3a + 4b + 2c <= 8' });
  const tabs3 = await dom('.it-simplex');
  const l4 = await H.set({ obj: 'max x + y', cons: 'x - y <= 2\n-x + y <= 3' });
  const l5 = await H.set({ obj: 'max x + y', cons: 'x + y <= 4\nx + y >= 6' });
  const l6 = await H.set({ obj: 'max 2x + 2y', cons: 'x + y <= 4\nx <= 3' });
  check('MG01', 'LP: 11 at (3, 1), 4 corners, simplex (x in, s3 out), drawn; min 240 at (3, 2); 13 at (2, 0, 1); unbounded; infeasible; a tie of 2 corners',
    sp(l1.ans) === 'max z = 11 (x = 3, y = 1)' && /all 4 corners/.test(l1.notes[0]) && /picks row s3/.test(l1.steps[0]) && JSON.stringify(draw) === '[1,4,1,3]' &&
    sp(l2.ans) === 'min z = 240 (x = 3, y = 2)' && sp(l3.ans) === 'max z = 13 (a = 2, b = 0, c = 1)' && tabs3 === 3 && /best z = 13/.test(l3.steps.join(' ')) && /^Unbounded/.test(l4.ans) && /no positive number/.test(l4.steps.join(' ')) &&
    l5.ansV === 'No feasible solution' && /same best value at 2 corners/.test(l6.notes[0]), [l1.ans, l1.notes, l1.steps, draw, l2.ans, l3.ans, tabs3, l4.ans, l4.steps, l5.ansV, l6.notes]);
  await H.mode('game');
  const g1 = await H.set({ m: '3 -1\n-2 4' });
  const g2 = await H.set({ m: '4 2 5\n3 1 2\n6 3 4' });
  const g3 = await H.set({ m: '0 -1 1\n1 0 -1\n-1 1 0' });
  const g4 = await H.set({ m: '2 5\n6 1\n4 3' });
  check('MG02', 'games: v 1 (0.6 : 0.4, 0.5 : 0.5); saddle 3 at (3, 2); RPS 0 with 1/3; 3 × 2 → 3.5',
    sp(g1.ans) === 'Value of the game = 1 (rows 0.6 : 0.4; columns 0.5 : 0.5)' && /\(4 − \(−2\)\) ÷ 10 = 0\.6/.test(g1.steps.join(' ')) && sp(g2.ans) === 'Value of the game = 3 (saddle point (3, 2): pure strategies)' &&
    sp(g3.ans) === 'Value of the game = 0 (rows 1/3 : 1/3 : 1/3; columns 1/3 : 1/3 : 1/3)' && g4.ansV === 'Value of the game = 3.5', [g1.ans, g1.steps, g2.ans, g3.ans, g4.ans]);
  await H.mode('decide');
  const d1 = await H.set({ m: '50 30 -10\n35 25 15\n20 20 20', names: 'Big Small None', p: '0.3 0.5 0.2', a: '0.6' });
  const d2 = await H.set({ m: '80 20 -40\n40 30 0\n10 10 10', names: 'A B C', p: '', a: '0.5' });
  check('MG03', 'decisions: EV Big 28; maximin None, Laplace Small, Hurwicz Small, regret Small; without probabilities maximin C, Hurwicz A, B',
    sp(d1.ans) === 'Expected value: Big (28)' && /Maximin → None · Laplace → Small · Hurwicz α = 0\.6 → Small · Minimax regret → Small/.test(d1.notes[0]) && d1.rows[2][3] === '25' && sp(d2.ans) === 'Maximin: C (10)' && /Hurwicz α = 0\.5 → A, B/.test(d2.notes[0]), [d1.ans, d1.notes, d1.rows, d2.ans, d2.notes]);
  await H.mode('tree');
  const t1 = await H.set({ t: 'New plant: -500\n  Boom 0.6: 1200\n  Slump 0.4: 300\nExtend: -200\n  Boom 0.6: 700\n  Slump 0.4: 400\nNothing: 0' });
  const t2 = await H.set({ t: 'Test: -50\n  Good 0.7:\n    Launch: -300\n      Hit 0.6: 900\n      Flop 0.4: 100\n    Stop: 0\n  Bad 0.3: 0\nLaunch now: -300\n  Hit 0.4: 900\n  Flop 0.6: 100' });
  const t3 = await H.set({ t: 'A: 0\n  Up 0.5: 10\n  Down 0.4: 0' });
  check('MG04', 'trees: Extend 380; Test 146 with Launch 280; probabilities 0.9 said', sp(t1.ans) === 'Extend: 380 (expected value)' && sp(t2.ansV) === 'Test: 146' && t2.steps.some((x) => /Launch: −300 \+ 0\.6×900 \+ 0\.4×100 = 280/.test(x)) && /add up to 0\.9/.test(t3.msg), [t1.ans, t2.ansV, t2.steps, t3.msg]);
  await H.mode('eoq');
  const e1 = await H.set({ D: '12000', S: '5000', H: '120', days: '240', L: '5', sd: '8', svc: '95 %' });
  const e2 = await H.set({ D: '3600', S: '2000', H: '40', days: '360', L: '10', sd: '', svc: '' });
  check('MG05', 'EOQ 1000, cost 120,000, order point ≈ 279.424; 600 and 100', sp(e1.ans) === 'EOQ = 1000 (yearly cost 120,000)' && close(num(e1.notes[0].split('point')[1]), 279.4240362, 1e-3) && sp(e2.ansV) === 'EOQ = 600' && /Order point 100 /.test(e2.notes[0]), [e1.ans, e1.notes, e2.ansV, e2.notes]);
  await H.mode('abc');
  const a1 = await H.set({ x: 'P01 4200\nP02 2600\nP03 1500\nP04 700\nP05 450\nP06 300\nP07 150\nP08 100', cut: '70 90' });
  const big = Array.from({ length: 3000 }, (z, i) => 'I' + (i + 1) + ' ' + (3000 - i)).join('\n');
  const t0 = Date.now();
  const a2 = await H.set({ x: big, cut: '70 90' });
  const ms = Date.now() - t0;
  check('MG06', 'ABC: A 2 (68 %), B 2 (22 %), C 4 (10 %); 3000 items in a few seconds, 200 rows shown and said',
    sp(a1.ansV) === 'A: 2 (68 %) · B: 2 (22 %) · C: 4 (10 %)' && a1.rows[3][5] === 'B' && /^A: \d+/.test(a2.ansV) && a2.rows.length === 201 && a2.notes.some((n) => /first 200 of 3000/.test(sp(n).replace(/,/g, ''))) && ms < 8000, [a1.ansV, a1.rows, a2.ansV, a2.rows.length, a2.notes, ms]);
  await H.mode('three');
  const p1 = await H.set({ x: 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', due: '26' });
  await H.mode('evm');
  const v1 = await H.set({ bac: '1000', pv: '400', ev: '350', ac: '420' });
  check('MG07', 'three-point 74/3 ≈ 24.67, σ ≈ 2.72845, P ≈ 68.75 %; EVM behind, over, SPI 0.875, EAC 1200, TCPI ≈ 1.12069',
    /^te = 74\/3 ≈ 24\.666/.test(sp(p1.ansV)) && close(num(p1.ans.split('σ')[1]), 2.728450924, 1e-5) && /probability ≈ 68\.75 %/.test(p1.notes[0]) && sp(v1.ans).startsWith('behind schedule, over budget (SPI = 0.875') && /EAC = 1200/.test(v1.notes[0]) && close(num((v1.rows.find((r) => r[0] === 'TCPI') || [])[1]), 1.1206896552, 1e-8),
    [p1.ans, p1.notes, v1.ans, v1.notes, v1.rows]);
  await H.mode('fp');
  const f1 = await H.set({ x: 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', tdi: '42', prod: '10' });
  const f2 = await H.set({ x: '外部入力 5 0 0\n外部出力 3 0 0\n内部論理ファイル 2 0 0', tdi: '3 3 2 4 1 0 5 3 2 3 4 1 2 4', prod: '' });
  await H.mode('cocomo');
  const c1 = await H.set({ kloc: '32', mode: 'org', eaf: '1' });
  const c2 = await H.set({ kloc: '50', mode: 'emb', eaf: '1.15' });
  check('MG08', 'FP 97.37 (UFP 91), 41.82; COCOMO ≈ 91.331 PM, ≈ 13.899 months; embedded ≈ 452.65',
    sp(f1.ans) === 'FP = 97.37 (UFP = 91)' && /9\.737 person-months/.test(f1.notes[0]) && f2.ansV === 'FP = 41.82' && close(num(c1.ansV.replace(/^\D+/, '')), 91.3311064322, 1e-2) && close(num(c1.ans.split('time')[1]), 13.8987301144, 1e-2) && close(num(c2.ansV.replace(/^\D+/, '')), 452.6518986125, 0.01),
    [f1.ans, f1.notes, f2.ansV, c1.ans, c2.ans]);
  await H.mode('bep');
  const b1 = await H.set({ by: 'total', s: '5000', v: '3000', f: '1500', q: '', tp: '800' });
  const b2 = await H.set({ by: 'unit', s: '1200', v: '700', f: '400000', q: '1000', tp: '' });
  await H.mode('dep');
  const s1 = await H.set({ c: '1000000', n: '5', sal: '0', m: 'sl', r: '' });
  const s2 = await H.set({ c: '1000000', n: '5', sal: '0', m: 'db', r: '0.4' });
  const s3 = await H.set({ c: '600000', n: '4', sal: '60000', m: 'sl', r: '' });
  const col = (st) => st.rows.slice(1).map((r) => sp(r[2])).join(' ');
  check('MG09', 'BEP 3750, MOS 25 %, 5750; 800 units, 960,000; straight 200,000 × 5; declining 400,000 … 129,600; salvage 135,000',
    sp(b1.ansV) === 'Break-even sales = 3750' && /margin of safety 25 %/.test(b1.notes[0]) && /800: 5750/.test(b1.notes[0]) && sp(b2.ans) === 'Break-even sales = 960,000 (800 units)' &&
    col(s1) === '200,000 200,000 200,000 200,000 200,000' && col(s2) === '400,000 240,000 144,000 86,400 129,600' && col(s3) === '135,000 135,000 135,000 135,000', [b1.ans, b1.notes, b2.ans, col(s1), col(s2), col(s3)]);
  await H.mode('npv');
  const n1 = await H.set({ cf: '-1000 300 400 500 200', r: '8 %' });
  const n2 = await H.set({ cf: '-5000 1500 1500 1500 1500', r: '5 %' });
  const n3 = await H.set({ cf: '-100 230 -132', r: '10 %' });
  check('MG10', 'NPV ≈ 164.635397, IRR ≈ 15.3221 % (engine), payback 2.6; ≈ 318.9257562, 7.71385 %; IRRs 10 % and 20 %',
    close(num(n1.ansV.replace(/^\D+/, '')), 164.6353969679, 1e-6) && /the engine: ≈ 15\.322 ?13/.test(n1.notes[0].replace(/[  ]/g, ' ')) && /Payback 2\.6 years/.test(n1.notes[0]) && close(num(n2.ansV.replace(/^\D+/, '')), 318.9257562435, 1e-6) && /7\.713 ?85 %/.test(n2.notes[0].replace(/[  ]/g, ' ')) &&
    /IRR ≈ 10 %, ≈ 20 %/.test(n3.notes[0]) && /230\/1\.1 − 132\/1\.1\^2/.test(n3.steps[0]), [n1.ansV, n1.notes, n2.ansV, n2.notes, n3.notes, n3.steps]);
  await H.mode('fin');
  const r1 = await H.set({ sales: '50000', op: '4000', net: '2400', assets: '40000', eq: '16000', ca: '18000', cl: '12000', fa: '22000' });
  const rv = (k) => (r1.rows.find((r) => r[0] === k) || []).slice(2).join(' ');
  check('MG11', 'ratios: ROE 15 % = 4.8 % × 1.25 × 2.5, equity 40 %, current 150 % ○, fixed 137.5 % △',
    sp(r1.ans) === 'ROE = 15 % (equity ratio 40 %)' && /4\.8 % × 1\.25 × 2\.5 = 15 %/.test(r1.steps[0]) && rv('Current ratio') === '150 % ○' && rv('Fixed ratio') === '137.5 % △', [r1.ans, r1.steps, r1.rows]);
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('mgmt');
  await G.mode('lp');
  const gl = await G.set({ obj: 'max 0,5x + y', cons: 'x + y <= 4\nx <= 3' });
  const wd = [];
  for (const m of ['lp', 'game', 'decide', 'tree', 'eoq', 'abc', 'three', 'evm', 'fp', 'cocomo', 'bep', 'dep', 'npv', 'fin']) { await G.mode(m); await sleep(300); wd.push([m, await G.wide()]); }
  check('MG12', 'German: max 0,5x + y → 4 at (x = 0; y = 4), "; " between numbers; 360 px, dark, text 200 %: nothing wider; no page errors', /^max z = 4 \(x = 0; y = 4\)/.test(sp(gl.ans)) && wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [gl.ans, wd.filter(([m, w]) => w.bad.length || w.sw > w.W + 1), C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
