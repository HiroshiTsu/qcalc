// 2.3.2, fix/more-3c-231: what the tools for IT show, found by comparing them with Python (tests/it-review/shown/)
//   ES01 int32 2000000000 + 2000000000 and int64 with a b of 19 figures: an answer (EM-1: "Maximum BigInt size exceeded")
//   ES02 IIR with α = 1 and a sampling frequency: an answer, no cut-off (EM-2: "no value")
//   ES03 DFT: samples of 10⁻¹⁰ are not "All zero"; those of 10⁷ show 0 where it is 0, and a phase of 180° (EM-3)
//   ES04 Q31: the rounding error to its 6 figures (EM-4); × 2 in Q8 says that 2 is held at 255/256 (EM-5)
//   ES05 PID with neither dead time nor Ki nor Kd: the rise and settling times of the formula (1 + K Kp first order), to 4 figures (EM-6)
//   ES06 the history's line of the COCOMO has one ≈
//   ES07 the picture in steps of a rotation: a term of 0 has no sign
// Usage: node test-itshown232.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787), C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[\s\u202f\u2009\u00a0]/g, '').replace(/,/g, '').replace(/−/g, '-');
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { w: 412, h: 900 });
  await H.openTool('emb'); await H.mode('ovf');
  const a = await H.set({ t: 'int32', a: '2000000000', op: '+', b: '2000000000' }), b = await H.set({ t: 'int64', a: '-57', op: '-', b: '2804099352407719954' });
  check('ES01', 'int32 2000000000 + 2000000000 is stored as −294967296; int64 −57 − 2804099352407719954', sp(a.ans) === 'Overflow:4000000000isstoredas-294967296' && sp(b.ans).includes('=-2804099352407720011'), [a.ans, a.err, b.ans, b.err]);
  await H.mode('filt');
  const f = await H.set({ x: '1 5 3', n: '2', a: '1', fs: '100 Hz' });
  check('ES02', 'α = 1: the output is the input, the cut-off is —', /IIR 3/.test(f.ans) && f.notes.some((x) => /fc = —/.test(x)), [f.ans, f.notes, f.err]);
  await H.mode('dft');
  const d1 = await H.set({ x: '1e-10 2e-10 3e-10 4e-10', fs: '' }), d2 = await H.set({ x: '1e7 -1e7 -1e7 1e7 1e7 -1e7', fs: '' });
  check('ES03', 'samples of 10⁻¹⁰: |X[0]| = 10⁻⁹; of 10⁷: 0 and 180° where it is so', /k = 0/.test(d1.ans) && /10/.test(d1.rows[1][3]) && !/All zero/.test(d1.ans) && d2.rows.slice(1).every((r) => !/10\D*[−-]\d|10⁻/.test(r.join(' ')) && !/^−180/.test(r[4])), [d1.ans, d1.rows, d2.rows]);
  await H.mode('q');
  const q = await H.set({ x: '0.22', f: 'Q28', y: '' }), q2 = await H.set({ x: '-0.29299', f: 'Q8', y: '2' }), row = (s, k) => (s.rows.find((r) => r[0] === k) || [])[1];
  // round(0.22 × 2²⁸) = 59055800; 59055800 ÷ 2²⁸ − 0.22 = −1.19209289…×10⁻⁹
  check('ES04', 'the rounding error of 0.22 in Q28 is −1.19209 × 10⁻⁹; × 2 in Q8: held at 255', /^-1\.19209×10/.test(sp(row(q, 'Rounding error'))) && q2.notes.some((x) => /× 2.*held at 255/.test(x)), [row(q, 'Rounding error'), q2.notes]);
  await H.mode('pid');
  // y′ = (K Kp (sp − y) − y)/τ: the time constant is τ/(1 + K Kp); from 10 to 90 % ln 9 of them, to 2 % ln 50, the final value K Kp/(1 + K Kp)
  const K = 2.68, tau = 14.96, Kp = 1.941, T = tau / (1 + K * Kp), p = await H.set({ K: String(K), tau: tau + ' s', L: '0', kp: String(Kp), ki: '0', kd: '0', sp: '1', lim: '' });
  const four = (x) => String(Number(x.toPrecision(4))) + 's';
  check('ES05', 'P only, no dead time: rise ' + four(T * Math.log(9)) + ', settling ' + four(T * Math.log(50)), sp(row(p, 'Rise time (10 → 90%)')) === four(T * Math.log(9)) && sp(row(p, 'Settling time (±2%)')) === four(T * Math.log(50)) && sp(row(p, 'Steady-state error')) === String(Number((1 / (1 + K * Kp)).toPrecision(4))), p.rows);
  const H2 = await open(browser, BASE, C, { w: 412, h: 900 });
  await H2.openTool('mgmt'); await H2.mode('cocomo'); await H2.set({ kloc: '32', mode: 'org', eaf: '1' });
  const kept = await H2.page.evaluate(async () => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); Array.from(f.querySelectorAll('.it-abtn'))[1].click(); await new Promise((r) => setTimeout(r, 900)); const l = Array.from(document.querySelectorAll('#history .h-item')); return l.length ? l[l.length - 1].textContent : ''; });
  check('ES06', 'COCOMO kept in the history: one ≈ before each value', /E ≈ 91/.test(kept.replace(/[\u202f\u00a0]/g, ' ')) && !/≈\s*≈/.test(kept), kept);
  const H3 = await open(browser, BASE, C, { w: 412, h: 900 });
  await H3.openTool('gfx'); await H3.mode('xf3');
  const g = await H3.set({ ops: 'Rz 90\nT 0 0 1', p: '1 0 0' });
  check('ES07', 'P1′ = M · (1, 0, 0, 1) without −0', g.steps.some((x) => /M · /.test(x)) && !g.steps.some((x) => /[(\s]−0(?![.\d])/.test(x)), g.steps);
  check('ES08', 'no page errors', !C.errors.length, C.errors);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
