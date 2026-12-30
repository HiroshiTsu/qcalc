// Unit tests of core/src/lex.ts (2.2.1 stage 4, K7): the one reading of the words of an expression, and I5 (the readers read as the
// engine reads). The engine's readings below were asked of the engine of the app (bridge/qalc-engine.cc, libqalculate 5.13.2, the PC
// build of refactor/k9-engine-table-221) with preview: its "parsed" text shows a text in quotes as "…" or '…'.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fractionAt, percentOnly, putValue, scan, outsideTexts, mapOutsideTexts, namesIn, refsIn, ansIn, hideTexts, giacRefused, hexPoint, matrixRows, GIAC_APART, replaceAns, putName, basePoint, answerPoint, fromAnswer, commaPoint, pointShown, withZeros, wholeNumbers, withoutStop, keepTexts, oneSlash, typedTexts, xIsLetter } from '../src/lex.ts';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const kinds = (s: string): string => scan(s).filter((k) => k.k !== 'space').map((k) => k.k + ':' + s.slice(k.a, k.b)).join(' ');

test('scan: numbers, names, references, operators, every character covered once', () => {
  assert.equal(kinds('1.5E+3 + 0x1F − .5 * 2e−7'), 'num:1.5E+3 op:+ num:0x1F op:− num:.5 op:* num:2e−7');
  assert.equal(kinds('a_b + ans2 + 2budget'), 'name:a_b op:+ name:ans2 op:+ num:2 name:budget');
  assert.equal(kinds('#12 + #? + # 3'), 'ref:#12 op:+ ref:#? op:+ op:# num:3');
  assert.equal(kinds('１２＋３'), 'num:１２ op:＋ num:３');
  assert.equal(kinds('2e'), 'num:2 name:e');
  assert.equal(kinds('0x 0b 0o7 0b102 0o78 0xG'), 'num:0 name:x num:0 name:b num:0o7 num:0b10 num:2 num:0o7 num:8 num:0 name:xG');
  assert.equal(kinds("2'' + 1. + .5e"), "num:2 op:' op:' op:+ num:1. op:+ num:.5 name:e");
  for (const s of ['', 'x', '5\'3"', "max(1, 'a')", '"unclosed + #1', 'f(x) := x^2']) {
    const t = scan(s);
    assert.equal(t.map((k) => s.slice(k.a, k.b)).join(''), s);
    t.forEach((k, i) => assert.ok(k.b > k.a && (i === 0 ? k.a === 0 : k.a === t[i - 1].b)));
  }
});

// I5: the texts in quotes as the engine reads them ("parsed" of the engine for each expression, asked 12-21)
const ENGINE: [string, string, string[]][] = [
  // [expression, the engine's parsed text, the texts the page reads]
  ["'budget' + 1", '"budget" + 1', ["'budget'"]],
  ['"budget" + 1', '"budget" + 1', ['"budget"']],
  ['len("budget")', 'len("budget")', ['"budget"']],
  ["5'3\"", '(5 feet) + (3 inches)', []],
  ["x'", 'x feet', []],
  ["(2)'", '2 feet', []],
  ['2"', '2 inches', []],
  ["2'm'", "2 × 'm'", ["'m'"]],
  ["2 'm'", "2 × 'm'", ["'m'"]],
  ["x 'y'", "x × 'y'", ["'y'"]],
  ["(2) '3'", "2 × '3'", ["'3'"]],
  ['2 "abc"', '2 × "abc"', ['"abc"']],
  ["max(1, 'a')", "max([1  'a'])", ["'a'"]],
  ["'#1' + 2", '"#1" + 2', ["'#1'"]],
  ['"#1" + 2', '"#1" + 2', ['"#1"']],
  ["'ans' + 1", '"ans" + 1', ["'ans'"]],
  ["'x' + 'y'", "'x' + 'y'", ["'x'", "'y'"]],
  ["3 + 'abc def'", '3 + "abc def"', ["'abc def'"]],
  ["'#3 + 1", '"#3 + 1"', ["'#3 + 1"]],
  ["'a' + 5'", "'a' + 5", ["'a'"]]
];
test('I5 the texts in quotes are those the engine reads (20 expressions)', () => {
  for (const [s, parsed, texts] of ENGINE) {
    assert.deepEqual(scan(s).filter((k) => k.k === 'text').map((k) => s.slice(k.a, k.b)), texts, s + ' (the engine: ' + parsed + ')');
  }
});
// (where the engine's own reading is odd, the page reads the quote after a value as a unit, so that what follows is not hidden in a text:
// a dependency is counted, a reference kept. The engine: 5' + 2' → 5 × " + 2"; x' + 'y' → x × " + " × y; 5'3" + 'a' → feet, inches, and
// 'a' as foot·are·foot; 1 + 'unterminated → units)
test('I5 the quotes the engine reads oddly: a unit after a value, the rest outside a text', () => {
  assert.deepEqual(refsIn("5' + #2 + 2'"), ['2']);
  assert.deepEqual(namesIn("x' + 'y'"), ['x']);
  assert.deepEqual(namesIn('5\'3" + budget'), ['budget']);
});

test('the readers: references, ans, names, the parts outside the texts', () => {
  assert.deepEqual(refsIn('#1 + "#2" + \'#3\' + #4 + #?'), ['1', '4', '?']);
  assert.deepEqual(refsIn('#12345678901'), ['12345678901']);
  assert.deepEqual(ansIn('ans + ans2 + "ans3" + ans12 + answer + ans0'), [1, 2]);
  assert.deepEqual(namesIn('len("budget") + 2budget + budget_2 + f(x)'), ['len', 'budget', 'budget_2', 'f', 'x']);
  assert.deepEqual(namesIn('a + b + a'), ['a', 'b']);
  assert.equal(outsideTexts('a + "b c" + \'d\''), 'a +   +  ');
  assert.equal(mapOutsideTexts('#1 + "#1"', (p) => p.replace(/#1/g, '(5)')), '(5) + "#1"');
  assert.equal(mapOutsideTexts('', (p) => p + 'x'), 'x');
});

test('hideTexts: the texts as marks no reading takes, and back the same (the rest kept); none: as it is', () => {
  const s = 'len("inf") + \'a b\' + inf + "#1"', H = hideTexts(s);
  assert.ok(!/["']/.test(H.text) && /inf\b/.test(H.text.replace(/[\uE000-\uF8FF]/g, '')), H.text);
  assert.equal(H.text.split('\uE000').length, 4);
  assert.equal(H.back(H.text), s);
  assert.equal(H.back(H.text.replace(' inf', ' ∞')), s.replace(' inf', ' ∞'));
  const N = hideTexts('5\'3" + x');
  assert.equal(N.text, '5\'3" + x'); assert.equal(N.back('y'), 'y');
});
test('giacRefused: what Giac is not asked for (the rule of toGiac and casKind)', () => {
  for (const s of ['a := 3', 'x => 2', 'x = > 2', 'x =< 2', "laplace('t', t, s)", 'len("a")', '#1 + 2', '3 to m', '30°', '5%', 'a; b', '\\alpha + 1', '1 → 2']) assert.equal(giacRefused(s), true, s);
  for (const s of ['integrate(x^2, x)', 'laplace(\\t, \\t, s)', 'x >= 2', "f'(x)", 'eigenvalues([[2,1],[1,2]])', '']) assert.equal(giacRefused(s), false, s);
});
test('matrixRows: a matrix with ";" between its rows as Giac reads it; not when its cells are not sure', () => {
  for (const [s, want] of [['eigenvalues([2 1;1 3])', 'eigenvalues([[2,1],[1,3]])'], ['[2, 1; 1, 3]', '[[2,1],[1,3]]'], ['[1 -2; −3 4]', '[[1,-2],[−3,4]]'], ['[ 1  2 ; 3  4 ]', '[[1,2],[3,4]]'], ['[(1 + 2) f(x, 1); √2 .5]', '[[(1 + 2),f(x,1)],[√2,.5]]'], ['[1 2;3 4]·[5 6;7 8]', '[[1,2],[3,4]]·[[5,6],[7,8]]'], ['[x! 2; 3 4]', '[[x!,2],[3,4]]']]) assert.equal(matrixRows(s), want, s);
  for (const s of ['[1 2 3]', '[1; 2]', '[1 2; 3]', '[1 + 2 3; 4 5]', '[1 2; 3 4;]', '[1 2; 3 4%]', '[1,,2; 3 4 5]', 'a; b', '[[1,2],[3,4]]', '[1 - 2; 3 4]', '']) assert.equal(matrixRows(s), s, s);
  assert.equal(giacRefused('eigenvalues([2 1;1 3])'), false); assert.equal(giacRefused('eigenvalues([1 + 2 3; 4 5])'), true);
});
test('hexPoint: the point of a number of base 16, with either sign', () => {
  for (const [s, i] of [['0x0.F7', 3], ['0x0,F7', 3], ['1+0Xa.b', 5], ['0x.8', 2]] as const) assert.equal(hexPoint(s, i), true, s);
  for (const [s, i] of [['x1.A', 2], ['0x1.', 3], ['0x1.g', 3], ['a0x1.A', 4], ['0x1.2.3', 5], ['1.5', 1], ['0b1.1', 3], ['0x' + '1'.repeat(500) + '.A', 502]] as const) assert.equal(hexPoint(s, i), false, s.slice(0, 20));
});
test('GIAC_APART: each writing of the table is refused, alone in an expression', () => {
  assert.ok(Object.isFrozen(GIAC_APART) && GIAC_APART.length === 9);
  for (const [w] of GIAC_APART) for (const x of w.split(' ')) assert.equal(giacRefused('integrate(x ' + x + ' 2, x)'), true, x);
  assert.equal(giacRefused('integrate(total, x)'), false);
});

// ((2.2.1, R2 of QCalc実装2's review of 12-22, the owner's decision) a superscript after a name is a power, as the engine reads it: a name
// ends before ⁰…⁹. The engine of the app (dev_server /engine, d545fd6f), with budget := 3 and ans 3: budget² → parsed "budget²", 9;
// budget² + 1 → 10; 2budget² → "2 × budget²", 18; budget³ → 27; ans² → "ans²", 9; x2² (x2 := 4) → 16; budget²yy (yy := 5) → "budget² × yy", 45;
// and, nothing defined, x³ + 1 → "x³ + 1". Until then
// the page read "budget²" as a name of its own, and a line budget² + 1 was not worked out again when budget was edited (nor ans² + 0)
const SUPERSCRIPTS: [string, string, string[], number[]][] = [
  // [expression, the engine's parsed text, the names the page reads, the ans it reads]
  ['budget²', 'budget²', ['budget'], []],
  ['budget² + 1', 'budget² + 1', ['budget'], []],
  ['2budget²', '2 × budget²', ['budget'], []],
  ['budget³', 'budget³', ['budget'], []],
  ['x³ + 1', 'x³ + 1', ['x'], []],
  ['ans²', 'ans²', ['ans'], [1]],
  ['ans2² + ans⁰', 'ans2² + ans⁰', ['ans2', 'ans'], [2, 1]],
  ['x2²', 'x2²', ['x2'], []],
  ['budget²yy', 'budget² × yy', ['budget', 'yy'], []]
];
test('I5 a superscript after a name is a power: the name ends before it, as the engine reads it (R2)', () => {
  for (const [s, parsed, names, ans] of SUPERSCRIPTS) {
    assert.deepEqual(namesIn(s), names, s + ' (the engine: ' + parsed + ')');
    assert.deepEqual(ansIn(s), ans, s + ' (the engine: ' + parsed + ')');
  }
});

// ((R2) replaceAns: the ans words given by f, as ansIn reads them; the texts in quotes and other words as they are)
test('replaceAns gives each ans word (also ans², ans2) to f and leaves the rest', () => {
  const f = (n: number, w: string): string => '<' + n + ':' + w + '>';
  assert.equal(replaceAns('ans² + ans2 + 2ans', f), '<1:ans>² + <2:ans2> + 2<1:ans>');
  assert.equal(replaceAns("'ans' + answer + ans0 + ans10", f), "'ans' + answer + ans0 + ans10");
  assert.equal(replaceAns('1 + 2', f), '1 + 2');
});

// ((2.2.1, T2b of refactor-prevention-221 appendix C, the owner's decision of 12-22) what a kept line uses: the core's reading of its text
// and the engine's, asked once when the line was kept (the command "uses"), together
test('defName: the name a line defines (x = 5, x := 5, f(x) := x^2), not ans; usesText: the right side, each #n as (1)', async () => {
  const L = await import('../src/lex.ts') as Record<string, unknown> & { defName: (s: string) => string | null; usesText: (s: string) => string };
  assert.equal(L.defName('zq := 7'), 'zq');
  assert.equal(L.defName('f(x) := x^2'), 'f');
  assert.equal(L.defName(' y = 3'), 'y');
  assert.equal(L.defName('x == 3'), null);
  assert.equal(L.defName('ans := 3'), null);
  assert.equal(L.defName('2 + 3'), null);
  assert.equal(L.usesText('zq := 7 + zqπ'), ' 7 + zqπ');
  assert.equal(L.usesText('#3 × zq + #?'), '(1) × zq + (1)');
  assert.equal(L.usesText('"#3" + 1'), '"#3" + 1');
  assert.equal(L.usesText('ans := 3'), 'ans := 3');
});

test('lineUses: the core reading and the engine kept with the line, together; hidden: the ans the engine reads that the text does not show', async () => {
  const L = await import('../src/lex.ts') as Record<string, unknown> & { lineUses: (s: string, kept?: unknown) => { names: string[]; ans: number[]; refs: string[]; hidden: number[] } };
  assert.deepEqual(L.lineUses('zqπ + bq', null), { names: ['zqπ', 'bq'], ans: [], refs: [], hidden: [] });
  assert.deepEqual(L.lineUses('zqπ + bq', { names: ['zq', 'π', 'pi', 'bq'], ans: [] }), { names: ['zqπ', 'bq', 'zq', 'π', 'pi'], ans: [], refs: [], hidden: [] });
  assert.deepEqual(L.lineUses('ansα + ans2 + #4', { names: ['α'], ans: [1, 2] }), { names: ['ansα', 'ans2', 'α'], ans: [2, 1], refs: ['4'], hidden: [1] });
  // (what is not the engine's answer is left: not a list, not a name, not ans 1 to 5)
  assert.deepEqual(L.lineUses('zq', { names: 'zq', ans: [0, 6, '1', 1.5] }), { names: ['zq'], ans: [], refs: [], hidden: [] });
  assert.deepEqual(L.lineUses('zq', false), { names: ['zq'], ans: [], refs: [], hidden: [] });
  assert.deepEqual(L.lineUses('zq', { names: [7, 'q'] }), { names: ['zq', 'q'], ans: [], refs: [], hidden: [] });
  // (a name or an ans both readings have, the first of the list among them: once)
  assert.deepEqual(L.lineUses('zq + 1', { names: ['zq', 'q'] }), { names: ['zq', 'q'], ans: [], refs: [], hidden: [] });
  assert.deepEqual(L.lineUses('ans + 1', { names: [], ans: [1] }), { names: ['ans'], ans: [1], refs: [], hidden: [] });
});

test('putName: a letter wherever it stands alone (GR-16: A(s) of a cross section)', () => {
  for (const [t, want] of [['2s', '2#'], ['3s²', '3#²'], ['s(4 − s)', '#(4 − #)'], ['πs', 'π#'], ['sin(2s)', 'sin(2#)'], ['1.5s/2', '1.5#/2'], ['s^2', '#^2'], ['as + s2 + sin(1)', 'as + s2 + sin(1)'], ['"s" + s', '"s" + #'], ['', '']]) assert.equal(putName(t!, 's', '#'), want);
});
test('the point of an answer in base 11 to 36: before a digit that is a letter, after digits; as in answer.test AN6 (the mutants of this file are tried with this file)', () => {
  const at = (t: string, base = true): boolean => basePoint(t, t.indexOf('.'), base);
  for (const t of ['0.A972', '4.B', 'B.A', '1A.B3']) assert.equal(at(t), true, t);
  for (const t of ['A.1', '1.5', '4.', 'x.A']) assert.equal(at(t), false, t);
  assert.equal(at('B.A', false), false); assert.equal(at('4.B', false), true);
});
test('LX (NG-113, NG-117) an answer of the engine as it is typed: its γ, ℑ(, θ(, R_☉ by the names that are read so; a letter in quotes is left', () => {
  for (const [s, want] of [['−γ', '−euler'], ["−3'γ' + γ", "−3'γ' + euler"], ['ℑ((−1)^(1/5))^2', 'im((−1)^(1/5))^2'], ['√(ℜ(x)² + ℑ(x)²)', '√(re(x)² + im(x)²)'], ['1 + 2 × θ(x)', '1 + 2 × heaviside(x)'], ['δ(x) φ(y)', 'dirac(x) totient(y)'],
    ['x\u0304(x, 2)', 'mean(x, 2)'], ['x R_☉', 'x solar_radius'], ['ln(1 M_☉) / L_☉', 'ln(1 solar_mass) / solar_luminosity'], ['x / aC', 'x / aC'], ['x / °', 'x / deg'], ['30°', '30°'], ['x / °C', 'x / °C'], ['γ_e', 'γ_e'], ['aCx', 'aCx'], ["'θ'(x)", "'θ'(x)"], ['θ × 2', 'θ × 2'],
    // (powers, signs, brackets: NG-127, NG-128)
    ['2γ²', '2euler²'], ['γ^2', 'euler^2'], ['−γ³', '−euler³'], ['(γ)²', '(euler)²'], ['R_☉²', 'solar_radius²'], ['2 aC⁻¹', '2 aC⁻¹'], ['ℑ(x)²', 'im(x)²'], ['γ2', 'γ2'], ['−γπ', '−euler × π'], ['α²x', 'fine_structure²x'], ['παx', 'π × fine_structure × x'], ['−γxy²', '−euler × x × y²'], ['πxy', 'πxy'], ['1 cis −0.2π rad', '1 cis (−0.2π rad)'], ['x + 2 cis −0.5π rad', 'x + 2 cis (−0.5π rad)'], ['(−1 cis 1) rad', '(−1 cis (1 rad))'], ['5 cis (arctan(4/3) × rad)', '5 cis (arctan(4/3) × rad)'], ['5 cis 30 °', '5 cis (30 °)'], ['3 cis 2', '3 cis 2']] as const)
    assert.equal(fromAnswer(s), want, s);
});
test('the point of a number of base 16, 8 or 2: with a digit after it', () => {
  assert.equal(kinds('0x7B.C'), 'num:0x7B.C'); assert.equal(kinds('0x7B.CAFE+1'), 'num:0x7B.CAFE op:+ num:1'); assert.equal(kinds('0b1.01'), 'num:0b1.01'); assert.equal(kinds('0x7B+C'), 'num:0x7B op:+ name:C');
  for (const [t, first] of [['0x7B.', 'num:0x7B'], ['0x7B.g', 'num:0x7B'], ['0b1.2', 'num:0b1']]) assert.ok(kinds(t).startsWith(first + ' '), t + ': ' + kinds(t));
  assert.equal(kinds('0x.5'), 'num:0x.5'); assert.ok(!kinds('0x.g').startsWith('num:0x.')); assert.equal(kinds('0x.7.'), 'num:0x.7 op:.'); assert.equal(kinds('0x7.7.'), 'num:0x7.7 op:.'); // (0x.8 is 0.5, NG-209)
});
test('the point with the decimal comma: read, shown, and read again as the same (NG-614)', () => {
  const read = (t: string): string => Array.from(t, (c, i) => (c === ',' && commaPoint(t, i) ? '.' : c)).join(''), shown = (t: string): string => Array.from(t, (c, i) => (c === '.' ? pointShown(t, i) : c)).join('');
  for (const [a, b] of [['π.8', 'π0,8'], ['1/π.5', '1/π0,5'], ['(2).5^2', '(2)0,5^2'], ['[1 2].5', '[1 2]0,5'], ['2*.8', '2*,8'], ['.8+1', ',8+1'], ['1.5', '1,5'], ['5!.5', '5!,5'], ['x_1.5', 'x_1,5'], ['50%.5', '50%,5'], ['0x7B.C', '0x7B,C'], ['0xB.5', '0xB,5']] as const) { assert.equal(shown(a), b); assert.equal(withZeros(read(b)), withZeros(a)); }
  assert.equal(read('π,8'), 'π,8'); assert.equal(read('),8'), '),8'); assert.equal(withZeros('.8 + 1.5 − x.25'), '0.8 + 1.5 − x0.25');
  // (the same value: with the space 1 / π 0.5 is (1 / π) × 0.5)
  for (const t of ['π.8', '1/π.5', 'ln.5^2', '(2).5^2', '1/(2).5', 'x.5!', '2^π.5', '1/2π.5', 'ans.5', '5 km.5', 'π.5e3']) assert.equal(withZeros(String(forEngine(parse(t) as Tree))), withZeros(String(forEngine(parse(withZeros(t)) as Tree))), t);
});
test('answerPoint: the point of an answer in a base over 10 after letters, A.2A6 (NG-822)', () => {
  const at = (t: string): boolean => answerPoint(t, t.indexOf('.'));
  for (const t of ['A.2A6', '−B.5', '1A.5', '[AA.2', 'A.B', '10.2', 'Z'.repeat(300) + '.5']) assert.equal(at(t), true, t);
  for (const t of ['π.8', 'xA.2', 'a.2', 'A.', 'A.x', '.5', ').5', '1.A.2'.slice(1), 'πA.2']) assert.equal(at(t), false, t);
});

test('NG-625 a percentage that a name, #n or ans stands for: a term of a sum as it is written, else in brackets', () => {
  for (const t of ['10%', '12.5 %', '.5%', '(50)%', '((10%))', ' 10‰ ', '(2+3)%']) assert.ok(percentOnly(t), t);
  for (const t of ['5%+5%', '10% of 50', '10', '10/100', '(1)+(2)%', 'x%', '%', '']) assert.equal(percentOnly(t), '', t);
  for (const [v, a, b, want] of [['10%', '(1200) + ', '', '10%'], ['(10%)', '(1200)-', ' + 5', '10%'], ['10%', '', ' + 10%', '10%'], ['10%', 'max((1200) + ', ', 1)', '10%'], ['10%', '(1200) + ', ' to JPY', '10%'],
    ['10%', '(1200) + ', '*2', '(10%)'], ['10%', '(1200) × ', '', '(10%)'], ['10%', '2', '', '(10%)'], ['10%', '(1200) + ', ' tons', '(10%)'], ['10', '5 + ', '', '(10)'], ['10%', '2^-', '', '(10%)'], ['10%', 'e^ − ', '', '(10%)'], ['10%', '-', '', '10%']] as const) assert.equal(putValue(v, a, b), want, a + '#' + b);
});
test('LX-H ½ is no part of a name (NG-352)', () => { assert.deepEqual(namesIn('a½ + b²'), ['a', 'b']); });
test('LX-I a number in groups is one number before the words are read, one with two decimal signs none (DW-2)', () => {
  for (const [t, want] of [['racine carrée de 1 500', 'racine carrée de 1500'], ['1 500の平方根', '1500の平方根'], ['12\u00a0000 000.5 の半分', '12000000.5 の半分'], ['2 mil 500', '2 mil 500'], ['1 5000', '1 5000'], ['[1 500; 2 300]', '[1 500; 2 300]'], ['#3 500', '#3 500'], ['x1 500', 'x1 500'],
    ['2^2 500', '2^2 500'], ['a "1 500" b', 'a "1 500" b'], ['√1.500.000', ''], ['1.5.3 の半分', ''], ['1.5, 2.5', '1.5, 2.5'], ['ルート1 500', 'ルート1500'], ['7割る1 500の平方根', '7割る1500の平方根'], ['루트1 500', '루트1500'], ['é1 500', 'é1 500'],
    ['raíz de 2 ¼', 'raíz de 2¼'], ['1,500円足す20', ''], ['(1,500 + 3)の半分', ''], ['max(1,500)の半分', 'max(1,500)の半分'], ['1,5の半分', '1,5の半分'], ['2 ½ horas y 30 minutos', '2½ horas y 30 minutos'], ['raíz de 1\u202f500', 'raíz de 1500'], ['raíz de 1\u2009500 ½', 'raíz de 1500½'], ['x1 ½', 'x1 ½'], ['raíz de 2 1/4', ''], ['ルート2 1/4', ''], ['3 500/2 の半分', '3500/2 の半分'], ['#2 1/4', '#2 1/4'], ['', '']]) assert.equal(wholeNumbers(t!), want, t);
});
test('LX-J the full stop of a sentence is no part of the number before it; a decimal point is (ルート5.)', () => {
  for (const [t, want] of [['ルート5.', 'ルート5'], ['三 割る 5. 足す 2', '三 割る 5 足す 2'], ['raíz de 16. ', 'raíz de 16 '], ['5。', '5'], ['1.5', '1.5'], ['1.5.', '1.5'], ['5. 3', '5. 3'], ['5.E3', '5.E3'], ['5. m', '5. m'], ['.5', '.5'], ['x.', 'x.']]) assert.equal(withoutStop(t!), want, t);
});
test('LX-K (MUTANTS-65) a quote after a number is feet or inches, also with a space between; before a name it begins a text', () => {
  for (const [t, want] of [['6"x4"', 'num:6 op:" name:x4 op:"'], ['x"x4"', 'name:x text:"x4"'], ['6"abc"', 'num:6 text:"abc"'], ['6"x4', 'num:6 op:" name:x4'], ['x"a', 'name:x op:" name:a'], ['5""', 'num:5 op:" op:"'],
    ['3 "', 'num:3 op:"'], ["5 ''", "num:5 op:' op:'"], ['3 "+4 "', 'num:3 op:" op:+ num:4 op:"'], ['3 " + 4 "', 'num:3 op:" op:+ num:4 op:"'], ['3 " + ab "', 'num:3 op:" op:+ name:ab text:"'], ['3 " x4"', 'num:3 op:" name:x4 op:"'], ['3 " 4', 'num:3 op:" num:4'], ['3 " abc', 'num:3 op:" name:abc'],
    ['3 " abc"', 'num:3 text:" abc"'], ['3 "x4 "', 'num:3 text:"x4 "'], ['3 "abc"', 'num:3 text:"abc"'], ['6 "a', 'num:6 text:"a'], ['x "ab"', 'name:x text:"ab"'], ['abc def ghi 5 "+3 "', 'name:abc name:def name:ghi num:5 op:" op:+ num:3 op:"']] as const) assert.equal(kinds(t), want, t);
  const far = 'a'.repeat(50); assert.equal(kinds(far + ' 6"x4"'), 'name:' + far + ' num:6 op:" name:x4 op:"'); assert.equal(kinds(far + ' 6 " x4"'), 'name:' + far + ' num:6 op:" name:x4 op:"');
});
test('LX-L (MUTANTS-65) fractionAt: 3/4 at the beginning, and nothing when there is none', () => {
  for (const [t, want] of [['3/4 al cuadrado', '3/4'], ['1.5/2', '1.5/2'], ['x', ''], ['', ''], ['1/2/3', ''], ['3/4²', ''], ['a 3/4', '']] as const) assert.equal(fractionAt(t), want, t);
});
test('R04 (2.4.0): what is in quotes is what was typed, however the rest is read (len("2 million 500") was len("2000500"))', () => {
  for (const [from, to, want] of [['len("2 million 500")', 'len("2000500")', 'len("2 million 500")'], ['len("2 x 3") + 2 x 3', 'len("2 × 3") + 2 × 3', 'len("2 x 3") + 2 × 3'], ["'a  b'+1", "'a b'+1", "'a  b'+1"], ['half of len("a")', '(len("a")) ÷ 2', '(len("a")) ÷ 2'], ['len("1 x 2") × len("b")', 'len("1 × 2") × len("b")', 'len("1 x 2") × len("b")'],
    ['len("a") − len("b")', 'len("b") − len("a")', 'len("b") − len("a")'], ['len("a")', 'len(1)', null], ['len("a")', '', null], ['6" x 4"', '6″ × 4″', '6″ × 4″'], ['2 x 3', '2 × 3', '2 × 3']] as const) assert.equal(keepTexts(from, to), want, from);
});
test('Q-1 (2.4.0): the ÷ of the key without spaces is the / of a fraction for the readers of words; with spaces it stays', () => {
  for (const [t, want] of [['1÷2 USD and 50 cents', '1/2 USD and 50 cents'], ['x÷2÷3', 'x/2/3'], ['(1+3)÷2', '(1+3)/2'], ['1÷$2', '1/$2'], ['1⁄2', '1/2'], ['1 ÷ 2 USD', '1 ÷ 2 USD'], ['÷2', '÷2'], ['5×÷3', '5×÷3'], ['2÷×3', '2÷×3'], ['2÷', '2÷']] as const) assert.equal(oneSlash(t), want, t);
});
test('A02, A03 (2.4.0): what is in quotes says nothing of the x outside, and stays as it was typed', () => {
  assert.equal(xIsLetter('(4 x 5) + len("x")'), false); assert.equal(xIsLetter('(4 x 5) + len("diff(")'), false); assert.equal(xIsLetter('diff(2 x 3, x)'), true); assert.equal(xIsLetter('len("a") + x'), true);
  assert.equal(typedTexts('code("円") + ５円', 'code("¥") + 5¥'), 'code("円") + 5¥'); assert.equal(typedTexts('code(＂Ａ＂)', 'code("A")'), 'code("Ａ")'); assert.equal(typedTexts('５円', '5¥'), '5¥'); assert.equal(typedTexts('ab', 'abc'), 'abc');
});
