// QCalc 2.0.0 (group 3, item 13): predicate logic and logic circuits (it-circ.js, free)
//   CI01 ∀ and ∃: ∀x (x^2 ≥ x) on {1..10} is true for all 10 values, its negation ∃x (x^2 < x); ∀x (prime(x) → odd(x)) on {1..30} is false with the
//        counterexample x = 2; ∀x ∃y (x + y = 10) on {0..10} true but ∃y ∀x (x + y = 10) false (the order matters); ¬∀x (x > 0) on {−2..2} is true,
//        read as ∃x (x ≤ 0) with x = −2
//   CI02 30 random formulas ∀/∃ x ∀/∃ y (…) on {−3..3} agree with Python's all() and any()
//   CI03 gates: NAND of 2 gives 1 1 1 0, XOR of 3 is the parity (1 in 4 of 8 rows), NOT; the symbols drawn; NAND only
//   CI04 a circuit from AB + BC + CA (majority): 4 gates, 1 in 4 of 8 rows, X1–X3 in the table; switches A and B tapped: the lamp lights (Y = 1),
//        the field shows A=1 B=1 C=0, lit wires; the circuit agrees with the truth table in all rows
//   CI05 adders: 1011 + 0110 = 10001 with a carry out (overflow of 4 bits said), the carries bit by bit; 200 + 100 (decimal) = 100101100;
//        the half and full adders drawn
//   CI06 flip-flops: JK 10 00 11 11 01 00 → Q 0110100 (set, hold, turn over …); SR 11 is not allowed (red, Q kept); D 1 0 0 1 → 01001;
//        T 1 1 0 1 → 01001; the timing chart drawn
//   CI07 what is wrong says why: an unknown function, too many cases, a pulse of 3 bits, 7 inputs; nothing breaks
//   CI08 German, 360 px, dark, text 200 %: nothing wider than the screen (the circuit and the chart scroll in their boxes)
//   CI--  no page errors
// Usage: node test-circ200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { execFileSync } = require('child_process');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('circuit');
  await H.mode('pred');
  const p1 = await H.set({ f: '∀x (x^2 ≥ x)', d: '{1..10}' });
  const p2 = await H.set({ f: '∀x (prime(x) → odd(x))', d: '{1..30}' });
  const p3 = await H.set({ f: '∀x ∃y (x + y = 10)', d: '{0..10}' });
  const p4 = await H.set({ f: '∃y ∀x (x + y = 10)', d: '{0..10}' });
  const p5 = await H.set({ f: '¬∀x (x > 0)', d: '{-2..2}' });
  const negOf = (s) => ((s.rows.find((r) => /^Negation/.test(r[0])) || [])[1] || '');
  check('CI01', '∀x (x^2 ≥ x) true for 10 values, negation ∃x (x^2 < x); prime → odd false with x = 2; ∀x ∃y true, ∃y ∀x false; ¬∀x (x > 0) true as ∃x (x ≤ 0), x = −2',
    p1.ansV === 'True' && p1.steps.some((x) => /true for all 10 values/.test(x)) && negOf(p1) === '∃x (x^2 < x)' &&
    p2.ansV === 'False' && /counterexample x = 2/.test(p2.ans) && p2.rows.some((r) => r[0] === '2' && r[1] === 'false') &&
    p3.ansV === 'True' && p4.ansV === 'False' && p5.ansV === 'True' && p5.steps.some((x) => /is the same as ∃x \(x ≤ 0\)/.test(x)) && /for example x = −2/.test(p5.ans), [p1, p2.ans, p3.ans, p4.ans, p5]);
  // CI02
  const ops = ['<', '≤', '=', '≠', '>', '≥'], py = { '<': '<', '≤': '<=', '=': '==', '≠': '!=', '>': '>', '≥': '>=' };
  const L = [];
  for (let i = 0; i < 30; i++) {
    const q1 = i % 2 ? '∀' : '∃', q2 = i % 3 ? '∃' : '∀', a = (i * 7) % 5 - 2, b = (i * 5) % 7 - 3, o = ops[i % 6], o2 = ops[(i * 5) % 6], m = 2 + (i % 3);
    L.push([`${q1}x ${q2}y (x*${a} + y ${o} ${b} ∨ (x + y) mod ${m} ${o2} 1)`, `${q1 === '∀' ? 'all' : 'any'}((${q2 === '∀' ? 'all' : 'any'}((x*${a} + y ${py[o]} ${b}) or ((x + y) % ${m} ${py[o2]} 1) for y in D)) for x in D)`]);
  }
  const want = JSON.parse(execFileSync('python3', ['-c', 'import json,sys\nD=range(-3,4)\nL=json.loads(sys.stdin.read())\nprint(json.dumps([bool(eval(p)) for f,p in L]))'], { input: JSON.stringify(L), encoding: 'utf8' }));
  let agree = 0; const bad = [];
  for (let k = 0; k < L.length; k++) { const r = await H.set({ f: L[k][0], d: '{-3..3}' }); if ((r.ansV === 'True') === want[k] && /^(True|False)$/.test(r.ansV)) agree++; else bad.push([L[k][0], r.ansV, want[k], r.msg]); }
  check('CI02', '30 random formulas with ∀ and ∃ agree with Python', agree === 30, bad.slice(0, 3));
  // CI03
  await H.mode('gates');
  const g1 = await H.set({ g: 'nand', n: '2' });
  const g2 = await H.set({ g: 'xor', n: '3' });
  const g3 = await H.set({ g: 'not' });
  const col = (s) => s.rows.slice(1).filter((r) => r.every((c) => /^[01]$/.test(c))).map((r) => r[r.length - 1]).join('');
  const drawn = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-gate1 .it-gate-b').length; });
  check('CI03', 'gates: NAND 1110, XOR of 3 = parity 01101001 (4 of 8), NOT 10, the symbol drawn, NAND only', col(g1) === '1110' && col(g2) === '01101001' && /1 in 4 of 8 rows/.test(g2.ans) && col(g3) === '10' && drawn >= 2 &&
    g1.rows.some((r) => r[0] === 'NOT A' && r[1] === 'A NAND A'), [col(g1), col(g2), col(g3), drawn, g1.rows]);
  // CI04
  await H.mode('circuit');
  const c1 = await H.set({ x: 'AB + BC + CA', in: '' });
  const tap = async (name) => { await page.evaluate((name) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const sw = p.querySelector('.it-form:not([hidden]) .it-sw[data-v="' + name + '"]'); sw.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, name); await sleep(150); };
  await tap('A'); await tap('B');
  const after = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])'); return { lamp: !!f.querySelector('.it-lamp.on'), lit: f.querySelectorAll('.it-wire.on').length, field: f.querySelector('.it-in[data-k="in"]').value, note: (f.querySelector('.it-out .it-note') || {}).textContent || '' }; });
  const yCol = c1.rows.slice(1).map((r) => r[r.length - 1]).join('');
  check('CI04', 'circuit AB + BC + CA: 4 gates, 1 in 4 of 8 rows (majority 00010111), X1–X3 in the table; A and B tapped: lamp on, A=1 B=1 C=0, wires lit',
    /4 gates, 1 in 4 of 8 rows/.test(c1.ans) && yCol === '00010111' && c1.rows[0].join(' ') === 'A B C X1 X2 X3 Y' && after.lamp && after.lit >= 4 && after.field === 'A=1 B=1 C=0' && /Y = 1/.test(after.note), [c1.ans, yCol, c1.rows[0], after]);
  // CI05
  await H.mode('adder');
  const a1 = await H.set({ a: '1011', b: '0110', base: '2' });
  const a2 = await H.set({ a: '200', b: '100', base: '10' });
  const halves = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-fold .it-circ').length; });
  check('CI05', 'adders: 1011 + 0110 = 10001 (carry, overflow of 4 bits said), carries bit by bit; 200 + 100 = 100101100; half and full adders drawn',
    a1.ansV === '10001' && /= 17 \(11 \+ 6\)/.test(a1.ans) && a1.notes.some((n) => /in 4 bits \(unsigned\) it overflows and 0001 is left/.test(n)) && a1.steps.length === 4 && /Bit 0: 1 \+ 0 \+ 0/.test(a1.steps[0]) &&
    a2.ansV === '100101100' && /= 300/.test(a2.ans) && halves === 2, [a1, a2.ans, halves]);
  // CI06
  await H.mode('ff');
  const f1 = await H.set({ t: 'jk', s: '10 00 11 11 01 00', q: '0' });
  const f2 = await H.set({ t: 'sr', s: '10 00 01 00 11', q: '0' });
  const f3 = await H.set({ t: 'd', s: '1 0 0 1' });
  const f4 = await H.set({ t: 't', s: '1 1 0 1' });
  const chart = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-timing .it-tm-w').length; });
  check('CI06', 'flip-flops: JK → Q 0110100 (set, hold, turn over); SR 11 not allowed (red row); D → 01001; T → 01001; the chart drawn',
    f1.ansV === 'Q: 0110100' && f1.rows[1][5] === 'set' && f1.rows[3][5] === 'turn over' && f2.rows[5] && /not allowed/.test(f2.rows[5][5]) && f2.notes.some((n) => /not allowed/.test(n)) &&
    f3.ansV === 'Q: 01001' && f4.ansV === 'Q: 01001' && chart === 3, [f1.ansV, f1.rows, f2.rows, f3.ansV, f4.ansV, chart]);
  // CI07
  await H.mode('pred');
  const w1 = await H.set({ f: '∀x (P(x))', d: '{1..5}' });
  const w2 = await H.set({ f: '∀x ∀y ∀z (x + y + z ≥ 0)', d: '{1..200}' });
  await H.mode('ff');
  const w3 = await H.set({ t: 'jk', s: '101' });
  await H.mode('circuit');
  const w4 = await H.set({ x: 'A ∧ B ∧ C ∧ D ∧ E ∧ F ∧ G' });
  check('CI07', 'what is wrong says why: unknown P( ), too many cases, a pulse of 3 bits, 7 inputs', /Not known: P/.test(w1.msg) && /Too many cases/.test(w2.msg) && /2 bits \(JK\)/.test(w3.msg) && /Up to 6 inputs/.test(w4.msg), [w1.msg, w2.msg, w3.msg, w4.msg]);
  // CI08
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('circuit');
  const res = [];
  for (const [m, v] of [['pred', { f: '∀x ∃y (x + y = 10)', d: '{0..10}' }], ['gates', { g: 'xnor', n: '3' }], ['circuit', { x: '(¬S ∧ A) ∨ (S ∧ B)' }], ['adder', { a: '1011', b: '0110', base: '2' }], ['ff', { t: 'jk', s: '10 00 11 11 01 00 10 11' }]]) {
    await G.mode(m); await G.set(v); res.push([m, await G.wide()]);
  }
  check('CI08', 'German, 360 px, dark, text 200 %: nothing wider than the screen in the five modes', res.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1), res);
  check('CI--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
