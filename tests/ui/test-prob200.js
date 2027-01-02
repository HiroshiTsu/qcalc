// QCalc 2.0.0 (group 3, item 17): more probability and statistics (it-prob.js, free); the expected values from SciPy and NumPy (computed when written)
//   PB01 Bayes: P(A) 0.01, P(B|A) 0.9, P(B|¬A) 0.05 → P(A|B) = 2/13 ≈ 0.1538461538 (the engine), 15.38%; 10,000 cases 90 / 10 / 495 / 9405; the tree drawn;
//        P(A|¬B) ≈ 0.001062134
//   PB02 expected value: the lottery → E = 680, V = 4,690,600; a die: 3.5 and V ≈ 2.916666667; counts divided by their total
//   PB03 Markov chain: the weather after 5 steps from sunny → 0.47367 0.31307 0.21326; stationary 0.463415 0.317073 0.219512 (NumPy)
//   PB04 z-test: x̄ 52.1, μ₀ 50, σ 6, n 36 → z = 2.1, p ≈ 0.03572884113 (SciPy 0.035728841…), reject; critical ±1.95996; power at 53 ≈ 0.8508
//   PB05 t-test: one sample t ≈ 2.236068, p ≈ 0.06042742; Welch t ≈ 3.820593, p ≈ 0.002966969 (SciPy)
//   PB06 χ²: fit 48 35 17 against 50:30:20 → 1.363333, p ≈ 0.5057733; independence 30 20 / 15 35 → 9.090909, p ≈ 0.002568832; a die (equal) 4.2, p ≈ 0.520995
//   PB07 correlation r ≈ 0.9994195 (NumPy); smoothing forecast; x̄-R: 2 points out of control (subgroup 7), UCL with A₂ = 0.577; OC n = 50, c = 2: Pa(1%)
//        ≈ 0.9861827 (the engine), Pa(4%) ≈ 0.6767; Monte Carlo π with seed 1 near π (within 0.05) and the same again with the same seed
//   PB08 messages (a probability over 1, rows not adding up to 1, a subgroup of 11); German at 360 px, dark, text 200%: nothing wider; no page errors
// Usage: node test-prob200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
const near = (s, want, tol) => { const m = /-?\d+(?:\.\d+)?(?:e-?\d+)?/i.exec(sp(s).replace(/−/g, '-').replace(/×10\^(−?-?\d+)/, 'e$1')); return m && Math.abs(Number(m[0]) - want) <= tol; };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('prob');
  await H.mode('bayes');
  const b1 = await H.set({ pa: '0.01', pba: '0.9', pbn: '0.05', na: 'ill', nb: 'positive' });
  const tree = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-btree2 :is(.it-bt2-n, .it-bt2-r)').length; }); // (the root is a dot of its own class since 2.6.0)
  check('PB01', 'Bayes: P(ill | positive) ≈ 0.1538461538 (15.38%), 10,000 cases 90/10/495/9405, the tree, P(ill | ¬positive) ≈ 0.001062134',
    /≈ 0\.1538461538/.test(sp(b1.ansV).replace('≈', '≈ ')) && /15\.38%/.test(b1.ans) && JSON.stringify(b1.rows.slice(1, 3).map((r) => r.slice(1).map(sp))) === JSON.stringify([['90', '10', '100'], ['495', '9405', '9900']]) && tree === 7 && b1.notes.some((n) => /≈ 0\.001 ?062 ?134/.test(n.replace(/[  ]/g, ' '))), [b1, tree]);
  await H.mode('exp');
  const e1 = await H.set({ x: '0 0.5\n100 0.3\n1000 0.15\n10000 0.05' });
  const e2 = await H.set({ x: '1 1/6\n2 1/6\n3 1/6\n4 1/6\n5 1/6\n6 1/6' });
  const e3 = await H.set({ x: '0 12\n1 25\n2 8\n3 5' });
  const num = (t) => { const m = /-?\d+(?:\.\d+)?(?:e-?\d+)?/i.exec(sp(t).replace(/−/g, '-')); return m ? Number(m[0]) : NaN; };
  const after = (t, re) => { const k = sp(t).split(re); return k.length > 1 ? num(k[1].replace(/^[=≈]+/, '')) : NaN; }; // (the first match of re: the text after it)
  const close = (x, w, tol) => Math.abs(x - w) <= tol;
  check('PB02', 'E = 680, V = 4,690,600; die 3.5, V ≈ 2.91667; counts divided by 50', sp(e1.ansV) === 'E[X]=680' && /V=4,690,600/.test(sp(e1.ans)) && close(after(e2.ansV, /E\[X\]/), 3.5, 1e-9) && close(after(e2.ans, /V/), 2.916666667, 1e-5) && e3.notes.some((n) => /50/.test(n)), [e1.ans, e2.ans, e3.notes]);
  await H.mode('markov');
  const m1 = await H.set({ P: '0.7 0.2 0.1\n0.3 0.5 0.2\n0.2 0.3 0.5', v: '1 0 0', n: '5', names: 'S C R' });
  check('PB03', 'Markov: after 5 steps S 0.47367 C 0.31307 R 0.21326; stationary ≈ 0.46341 0.31707 0.21951', sp(m1.ansV).replace(/≈/g, '') === 'S0.47367,C0.31307,R0.21326' && m1.notes.some((n) => sp(n).replace(/≈/g, '') === 'Stationary:S0.46341,C0.31707,R0.21951'), [m1.ansV, m1.notes]);
  await H.mode('z');
  const z1 = await H.set({ m: '52.1', mu: '50', s: '6', n: '36', a: '0.05', mu1: '53' });
  check('PB04', 'z = 2.1, p ≈ 0.03572884113, reject, ±1.95996, power ≈ 0.8508', z1.ansV === 'Reject H₀' && close(after(z1.ans, /z/), 2.1, 1e-9) && close(after(z1.ans, /p/), 0.03572884113, 1e-10) && z1.notes.some((n) => /±1\.959 ?96/.test(n.replace(/[  ]/g, ' ')) && close(after(n, /1−β/), 0.8508387683, 1e-4)), [z1.ans, z1.notes]);
  await H.mode('t');
  const t1 = await H.set({ x: '12.1 11.8 12.4 12.6 11.9 12.3 12.7 12.2', y: '', mu: '12', a: '0.05' });
  const t2 = await H.set({ x: '68 72 75 70 74 69 73', y: '64 66 70 65 68 63' });
  check('PB05', 't one sample ≈ 2.2361, p ≈ 0.06042742 (not rejected); Welch ≈ 3.8206, p ≈ 0.002966969 (rejected)',
    t1.ansV === 'H₀ is not rejected' && close(after(t1.ans, /t[=≈]/), 2.236068, 1e-4) && close(after(t1.ans, /p[=≈]/), 0.06042742, 1e-7) && t2.ansV === 'Reject H₀' && close(after(t2.ans, /t[=≈]/), 3.820593, 1e-4) && close(after(t2.ans, /p[=≈]/), 0.002966969, 1e-8), [t1.ans, t2.ans]);
  await H.mode('chi');
  const c1 = await H.set({ o: '48 35 17', e: '50 30 20', a: '0.05' });
  const c2 = await H.set({ o: '30 20\n15 35', e: '' });
  const c3 = await H.set({ o: '8 12 9 11 6 14', e: '' });
  check('PB06', 'χ²: fit 1.3633 p ≈ 0.5057733; independence 9.0909 p ≈ 0.002568832; die 4.2 p ≈ 0.520995 (SciPy)',
    c1.ansV === 'H₀ is not rejected' && close(after(c1.ans, /χ²/), 1.363333, 1e-4) && close(after(c1.ans, /p/), 0.5057733, 1e-6) && c2.ansV === 'Reject H₀' && close(after(c2.ans, /χ²/), 9.090909, 1e-4) && close(after(c2.ans, /p/), 0.002568832, 1e-8) && close(after(c3.ans, /χ²/), 4.2, 1e-9) && close(after(c3.ans, /p/), 0.520995, 1e-6), [c1.ans, c2.ans, c3.ans]);
  // PB07
  await H.mode('corr');
  const r1 = await H.set({ x: '1 2 3 4 5 6 7 8', y: '2.1 3.9 6.2 7.8 10.1 12.2 13.8 16.1' });
  await H.mode('smooth');
  const s1 = await H.set({ x: '120 132 128 141 150 146 158 165 160 172', k: '3', a: '0.3' });
  // the forecast: F₁ = x₁, Fₜ₊₁ = 0.3 xₜ + 0.7 Fₜ
  let F = 120; for (const x of [120, 132, 128, 141, 150, 146, 158, 165, 160, 172]) F = 0.3 * x + 0.7 * F;
  await H.mode('xr');
  const x1 = await H.set({});
  await H.mode('oc');
  const o1 = await H.set({ n: '50', c: '2', p: '1 2 4 6 8 10' });
  await H.mode('mc');
  const mcA = await H.set({ what: 'pi', n: '10000', seed: '1' });
  const mcB = await H.set({ what: 'dice', n: '60000', seed: '7' });
  const mcC = await H.set({ what: 'pi', n: '10000', seed: '1' });
  check('PB07', 'r ≈ 0.999419; smoothing forecast; x̄-R: subgroups 5 and 7 out, A₂ = 0.577; OC Pa(1%) ≈ 0.9861827 (engine), Pa(4%) ≈ 0.67671; Monte Carlo π near π, dice near 1/6, same seed same result',
    close(after(r1.ansV, /r/), 0.9994195, 1e-6) && close(num(s1.ansV.replace(/^\D+/, '')), F, 0.01) && /2 points out of control/.test(x1.ansV) && x1.rows.filter((r) => r[3] === '✗').map((r) => r[0]).join() === '5,7' && x1.steps.some((t) => /A₂ = 0\.577/.test(t)) &&
    close(after(o1.ansV, /%:/), 0.9861827292, 1e-9) && o1.rows.some((r) => /^4%$/.test(r[0]) && close(num(r[1].replace('≈', '')), 0.6767140041, 1e-5)) && close(num(mcA.ansV), Math.PI, 0.05) && close(num(mcB.ansV), 1 / 6, 0.01) && mcA.ansV === mcC.ansV, [r1.ansV, s1.ansV, F, x1.ansV, x1.rows, o1.ansV, o1.rows, mcA.ansV, mcB.ansV]);
  // PB08
  await H.mode('bayes');
  const w1 = await H.set({ pa: '1.5' });
  await H.mode('markov');
  const w2 = await H.set({ P: '0.5 0.6\n0.3 0.7' });
  await H.mode('xr');
  const w3 = await H.set({ x: '1 2 3 4 5 6 7 8 9 10 11\n1 2 3 4 5 6 7 8 9 10 11' });
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('prob');
  const wd = [];
  for (const [m, v] of [['bayes', {}], ['markov', {}], ['z', {}], ['chi', { o: '30 20\n15 35' }], ['xr', {}], ['oc', {}], ['mc', { n: '5000' }]]) { await G.mode(m); if (Object.keys(v).length) await G.set(v); await sleep(300); wd.push([m, await G.wide()]); }
  check('PB08', 'messages: probability over 1, a row adding up to 1.1, a subgroup of 11; German 360 px dark 200%: nothing wider; no page errors',
    /probability from 0 to 1/.test(w1.msg) && /Row 1 must add up to 1/.test(w2.msg) && /2 to 10|up to 10 numbers/.test(w3.msg) && wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [w1.msg, w2.msg, w3.msg, wd, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
