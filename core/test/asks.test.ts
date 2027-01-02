// QalcCore.asks: what the page asks about an expression (2.2.1, S5 of handoff/plan/one-parser-221.md)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solutions, solveSaid, unbased, constantIn, bodyShown, definedAs, angled, asked, bitwise, calls, giacKind, integral, lettersAt, notices, readings, unsure, uses, type Notice, converted, spread, spreadShown, unsolved, otherOrders, oneLimit, decimalOnly, laidOut } from '../src/asks.ts';
import { widthsGiven, widthsKept, widthsTyped } from '../src/engine.ts';
import { useDefined } from '../src/symbols.ts';
import { afterValue, typedText, sameText } from '../src/typed.ts';
import { readTeX } from '../src/texread.ts';

const ONLY = ['laplace', 'partfrac'];
test('AK01 who works it out', () => {
  for (const [t, want] of [['integrate(x)', 'fallback'], ['∫(x², x)', 'fallback'], ['2laplace(t, t, s)', 'only'], ['integrate(e^-x, 0, ∞)', 'first'], ['integrate(e^-x, x, 0, inf)', 'first'], ['sum(k, k, 1, n)', 'first'], ['sum(x, 1, 5)', 'fallback'],
    ['integrate(ln(sin(x)), 0, π)', 'rule'], ['integrate(ln sin 2x, 0, π)', 'rule'], ['integrate(ln(1+x)/x, 0, 1)', 'rule'], ['integrate(ln(1+x)/x)', 'fallback'], ['integrate(ln(2+x)/x, 0, 1)', 'fallback'], ['lim(sin(x)/x, x, 0)', 'fallback'], ['sin(x)+1', null], ['"integrate(x)"', null], ['2 3', null]] as [string, string | null][]) assert.equal(giacKind(t, ONLY), want, t);
});
test('AK02 the integral and its limits, as the engine orders them', () => {
  assert.deepEqual(integral('integrate(t^2, t, 0, 1)'), { f: 't^2', v: 't', from: '0', to: '1', definite: true, text: 'integrate(t^2, t, 0, 1)' });
  assert.deepEqual(integral('integrate(x^2)'), { f: 'x^2', v: 'x', from: '', to: '', definite: false, text: 'integrate(x^2)' });
  assert.equal(integral('integrate(t^2, t)')!.definite, false); assert.equal(integral('integrate(t^2, t)')!.v, 't');
  assert.equal(integral('integrate(x) + 1'), null); assert.equal(integral('integrate(x) + 1', true)!.f, 'x'); assert.equal(integral('1 + integrate(x)', true), null);
});
test('AK03 angles, bits, decimals, names', () => {
  for (const t of ['sin x', 'sin²(x)', 'arctan(2)', 'atan2(1, 2)', '2cos 3']) assert.ok(angled(t), t);
  for (const t of ['sinh(1)', 'arsinh 1', 'asinh(1)', 'ln 2']) assert.ok(!angled(t), t);
  for (const t of ['5 & 3', '~5', '5 xor 3', '5 << 1']) assert.ok(bitwise(t), t);
  assert.ok(!bitwise('|x|')); assert.ok(asked('0.5x')!.decimal && !asked('5x')!.decimal); assert.ok(uses('√(1 + i x)', 'i') && !uses('sin(x)', 'i'));
  assert.equal(calls('tan(pi/2) + 1', 'tan')[0].text, 'tan(pi/2)');
});
test('AK04 what is worth a line', () => {
  const N = (t: string) => notices(t)!;
  assert.deepEqual(N('sin(30)').angle, ['sin(30)', '30']); assert.deepEqual(N('2cos -45').angle, ['cos(−45)', '−45']); assert.equal(N('sin(30°)').angle, null); assert.equal(N('sin(31)').angle, null); assert.equal(N('arcsin(30)').angle, null);
  assert.deepEqual(N('(-8)^(1/3)').root, ['8', '3']); assert.equal(N('(-8)^(1/2)').root, null); assert.equal(N('8^(1/3)').root, null);
  assert.deepEqual(N('5!!').many, { n: '5', op: '!!' }); assert.deepEqual(N('(n)!!!').many, { n: '', op: '!!!' }); assert.equal(N('5!').many, null);
  assert.deepEqual([N('1,000 + 500').list, N('1,000 + 500').thousands], [true, '1,000']); assert.deepEqual([N('1, 2').list, N('1, 2').thousands], [true, '']); assert.equal(N('max(1, 2)').list, false);
  // (the "," of a value to be converted, defined, or put in: it was not said, NG-723)
  assert.deepEqual(['1,234.5 USD to JPY', 'k := 20,000', '2,5 km → m', '2,5 x where x = 3', 'total 1,000', '1,000 to hex', 'log 8, 2', 'x where x = 2,5', '(2,5) to m', 'max(1,000)', '[1,000] to hex'].map((t) => [notices(t)!.list, notices(t)!.thousands].join(' ')),
    ['true 1,234', 'true 20,000', 'true ', 'true ', 'true 1,000', 'true 1,000', 'false ', 'false ', 'false ', 'false ', 'false ']);
  assert.deepEqual([...N('tr(3) + km²(3)').calls], [['tr', true], ['km', false]]); assert.equal(notices('foo(3) + 1'), null); // (refused: no function, D-189) assert.equal(N('ln x').calls.size, 0);
});
test('AK05 a temperature below absolute zero (NG-755)', () => {
  const cold = ['−300 °C', '-300 °C to K', '−300 °C to °F', '(−300) °C', '−500 °F to °C', '−273.16 °C', '(−300 °C)'], well = ['−273.15 °C to K', '−459.67 °F', '−459 °F', '300 °C to K', '−5 K', '−300 K', '20 °C − 300 °C', '−300', '−300 m', '−300 / °C'];
  assert.deepEqual(cold.filter((t) => !notices(t)!.cold), []); assert.deepEqual(well.filter((t) => notices(t)!.cold), []);
});
test('AS-n a name is asked for only when it is written as one: ₅C₂, ₃H₂, |x| and ∑ are none', () => {
  for (const t of ['₅C₂', '₅P₂ + 1', '₃H₂', '5 nCr 2', '|x|', '∑(k, 1, 3, k)', '⌊2.5⌋']) assert.equal(notices(t)!.calls.size, 0, t);
  assert.deepEqual([...notices('tr(3) + ₅C₂')!.calls], [['tr', true]]);
});
// Each line is the shortest text that a mutant of asks.ts reads otherwise (tests/refactor/mutate-core.mjs; the texts were looked for at random, and the answers read over)
test('what is asked of an expression, at the edges of each rule', () => {
  const said = (n: Notice | null): string | null => n && [n.list ? 'list' : '', n.thousands, Array.from(n.calls, (c) => c.join(':')).join(' '), n.root ? n.root.join(' ') : ''].filter(Boolean).join(' ');
  const F: Record<string, (t: string) => unknown> = {
    calls: (t) => (asked(t) || { calls: [] }).calls.map((c) => [c.name, c.args.join(';'), c.whole, c.first, c.text, c.named].join(':')).join(' | '), giacKind: (t) => giacKind(t, ['laplace']), bitwise,
    lettersAt: (t) => lettersAt(t).map((l) => l.name + l.a + '-' + l.b).join(' '), notices: (t) => said(notices(t)), readings: (t) => readings(t).map((r) => r.kind + ':' + r.part + (r.name ? '=' + r.name : '')).join(' | ') };
  const T: Record<string, readonly (readonly [string, unknown])[]> = {
    calls: [
      ["|1 m| to cm", "abs:1 m:false:true:|1 m|:"], ["|1| to m", ""], ["1!", ""],
    ],
    giacKind: [
      ["integrate(1, 1, a)", "fallback"], ["integrate(ln(1+t)/t, 0, 1)", "rule"], ["integrate(ln(1+t)/x, 0, 1)", "fallback"], ["integrate(ln(cos x), 0, 1)", "rule"],
      ["integrate(ln(tant), π, a, θ)", "fallback"], ["sum(1, 1)", "fallback"], ["integrate(2ln(1+x)/x, 0, 1)", "rule"], ["integrate(exp(sin(x)), 0, 1)", "fallback"],
    ],
    bitwise: [
      ["1!", false], ["1 or 1", false], ["1 & 3", true], ["not 1", false], ["~1", true], ["|1|", false], ["bitset(1,2)", true],
    ],
    lettersAt: [
      ["1!", ""], ["1e", ""], ["1a", "a1-2"], ["a\\a", "a0-1"], ["aπa", "a0-1 a2-3"], ["a1", ""], ["ex", "x1-2"],
      ["ax", "a0-1 x1-2"], ["xa²", "x0-1 a1-2"], ["mx+b", "m0-1 x1-2 b3-4"], ["xsina", "x0-1 a4-5"], ["sen x", "x4-5"], ["tg x", "x3-4"], ["sem x", ""], ["ab", ""], ["km x", "x3-4"], ["xa(x)", "x0-1 x3-4"], ["sum(kx, k, 1, 3)", "x5-6"], // (NG-839)
      ["(−x)^(1/2)−rate^x integrate(ln(x)/x, undefined, π)", "x2-3 x16-17 x31-32 x34-35"],
    ],
    notices: [
      ["1 1", null], ["(1,00)", ""], ["f(1)", ""], ["aπ×(x)", ""], ["a2 (kθ)", null], ["m2 (kθ)", "m2:false"], ["a2θ", null], ["m2θ", ""], ["ab(limit(i, ab, 2k))", "limit:true ab:true"],
      ["(−8)^(1/3)", "8 3"], ["1²", ""], ["1^(1/3)", ""], ["(1)²", ""], ["(−8)^(1/2)", ""],
    ],
    readings: [
      ["|rate|+10 nCr 2^x", ""], ["θ% (∞)", "greek:θ"], ["1/2 π", "spaced-div:1/2 π"], ["1/x π", ""], ["¬¬30", "not-bits:30 | not-bits:¬30"],
    ],
  };
  for (const [f, rows] of Object.entries(T)) for (const [t, want] of rows) assert.deepEqual(F[f](t), want, f + ' ' + t);
  assert.deepEqual(integral('integrate(1, 2)'), { f: '1', v: 'x', from: '2', to: '', definite: false, text: 'integrate(1, 2)' }); assert.equal(asked('1 1'), null);
});
test('the readings in the order they are said, and what has an uncertainty', () => {
  assert.deepEqual(readings('αlb(¬(3))').map((r) => r.kind), ['greek', 'not-bits', 'lb-log']);
  for (const t of ['9 ± 1', 'uncertainty(9, 1)', 'interval(1, 2)']) assert.equal(unsure(t), true, t);
  for (const t of ['>', '9 + 1', 'max(1, 2)']) assert.equal(unsure(t), false, t);
});

test('converted: what is done to all of an expression apart from what it is done to, for M+ (NG-327)', () => {
  assert.deepEqual(converted('3*km to m'), ['', '3*km', ' to m']);
  assert.deepEqual(converted('3*km to m to cm'), ['', '3*km', ' to m to cm']);
  assert.deepEqual(converted('expand (x+1)^2'), ['expand ', '(x+1)^2', '']);
  assert.deepEqual(converted('2+3'), ['', '2+3', '']);
  assert.deepEqual(converted('3 percent'), ['', '3 (1/100)', '']);
  assert.deepEqual(converted('3 permille'), ['', '3 (1/1000)', '']);
  assert.deepEqual(converted('3 permyriad'), ['', '3 (1/10000)', '']);
  // (after a + or a − it is a part of what is before it: 100 − 20 percent is 80, NG-341)
  for (const t of ['100-(20*percent)', '100 - 20 percent', '2*(100-(20*percent))', '100+(5+3)*percent']) assert.deepEqual(converted(t), ['', t, '']);
  assert.deepEqual(converted('(3*percent)+5'), ['', '(3*(1/100))+5', '']); assert.deepEqual(converted('((3-1)*percent) to hex'), ['', '((3-1)*(1/100))', ' to hex']); assert.deepEqual(converted('5+sqrt(4*percent)'), ['', '5+sqrt(4*(1/100))', '']);
});
test('converted: each of several, and after what is done to all of it; 1.5×10-3 is said, as the subtraction that it is (NG-343)', () => {
  assert.deepEqual(converted('max(3 percent, 4 permille, 5 percent)'), ['', 'max(3 (1/100), 4 (1/1000), 5 (1/100))', '']);
  assert.deepEqual(converted('expand max(3 percent, 4 permille) to hex'), ['expand ', 'max(3 (1/100), 4 (1/1000))', ' to hex']);
  assert.deepEqual(converted('3 percent to percent'), ['', '3 (1/100)', ' to percent']); assert.deepEqual(converted('max(3 percent, * 2)'), ['', 'max(3 percent, * 2)', '']);
  assert.deepEqual(converted('expand 3 percent'), ['expand ', '3 (1/100)', '']);
  const said = (t: string) => readings(t).map((r) => [r.kind, r.part, r.name]);
  assert.deepEqual(said('1.5×10-3'), [['minus-ten', '1.5×10-3', '1.5×10 − 3']]); assert.deepEqual(said('2*(6.02×10−23)'), [['minus-ten', '6.02×10−23', '6.02×10 − 23']]);
  for (const t of ['1.5×10 - 3', '1.5×10^-3', '15×10-3', '5×10-2', '1.5×10+3', '1.5×10-300', '1.5×10', '2+1.5×10-3']) assert.deepEqual(said(t), [], t);
});
test('NG-234 whose ± an answer has: typed, of a line, of a name of the user; not of how far a decimal is right', () => {
  assert.deepEqual(['4.5±2.3', '9 ± 1%', '3', '#1 * 3'].map((t) => spread(t)), [true, true, false, false]);
  assert.deepEqual([spread('#1*3', '(uncertainty(4.5, 2.3, 0)*m)*3'), spread('#1*3', '(1.13±5E-15)*3')], [true, false]);
  // (MK-2: an approximate value of the memory, put into the field with the width that the page gave it: half a unit of its last digit; a ± typed is the value's own)
  const OF = ['(1.63186960841805±5E-15) × 3', '((5.81285627135378±5E-15) €/kg) × 3', '(34.2689679203215±5.5E-14) + 1', '(1.6318696±5E-8) × 3', '[(1.63186960841805±5E-15)  2]', '(1.63186960841805E−20±5E−35) × 3'];
  assert.deepEqual([OF[3], '1.2345678±5E-8', '0.7834305107±5E-11 + 1'].map((t) => spreadShown(t as string)), [true, true, true]); // (typed by a person: their ± stays, PM-1)
  assert.deepEqual(OF.filter((_, i) => i !== 3).map((t) => spreadShown(t)), [false, false, false, false, false]); // (14 digits or more: the page's, after a restart too)
  for (const t of ['1.6318696±5E-8']) widthsGiven(t);
  assert.deepEqual(OF.map((t) => spreadShown(t)), OF.map(() => false)); // (the values of the memory)
  assert.deepEqual(['(5.00±5E-3) × 3', '(1.602176634E-19±5E-30) × 3', '(1.63186960841805±0.1) × 3', '(1.63186960841805±5E-15) × (2±0.1)', '(9.1093837139E-31±2.8E-40)', '(299792.458±5E-3)'].map((t) => spreadShown(t)), [true, true, true, true, true, true]);
  // (PM-2: 14 digits or more: the page's by the form, until the user is seen to type it)
  const W = '1.23456789012345±5E-15';
  assert.deepEqual([spreadShown(W), widthsTyped('2 × 1.63186960841805±5E-15', ''), spreadShown(W)], [false, ['1.63186960841805±5E-15'], false]);
  assert.deepEqual([widthsTyped(W + ' + 1', W + ' + '), widthsTyped('x + ' + W, 'x + 1.23456789012345±5E-1'), widthsTyped(W, ''), spreadShown(W + ' × 3')], [null, ['1.63186960841805±5E-15', W], null, true]);
  widthsKept(['9.87654321098765±5E-15', 7]); assert.equal(spreadShown('9.87654321098765±5E-15'), true);
  assert.deepEqual([spread('(0.7834305107±5E-11) + (1)'), spreadShown('#1*3', '(uncertainty(4.5, 2.3, 0)*m)*3')], [true, true]); // (the ± of the memory in an M+: no digits lost)
  const V: Record<string, string> = { a: '4.5±2.3', b: '1.13±5E-15', c: 'interval(1, 2)' };
  useDefined(() => Object.keys(V), () => false, () => null, (n) => V[n] || null);
  try { assert.deepEqual(['a*3', 'b*3', 'c+1', 'a+b', '2'].map((t) => spread(t)), [true, false, true, true, false]); } finally { useDefined(null); }
});
test('AK-U π in a sine, cosine or tangent, for the note with degrees set: sin(π/6) is of 0.52° there (S-29)', () => {
  const at = (t: string) => { const n = notices(t); return n && n.pi; };
  assert.deepEqual(['sin(π/6)', '2cos(2pi/3) + 1', 'tan(−π/4)', 'sin π'].map(at), [['sin(π/6)', 'π/6'], ['cos(2pi/3)', '2pi/3'], ['tan(−π/4)', '−π/4'], ['sin π', 'π']]);
  assert.deepEqual(['sin(30)', 'sin((π/6) rad)', 'sin(πx)', 'asin(π/6)', 'π sin(30)', 'ln(π)', 'sin(π°)'].map(at), Array(7).fill(null));
});
test('AK-T a “,” right between digits in a function of one value, or beside a “;”, is said: sin(0,5), max(1,5;2,5) (S-27)', () => {
  const at = (t: string) => { const n = notices(t); return n && n.apart; };
  assert.deepEqual(['sin(0,5)', '1 + √(2,25)', 'max(1,5;2,5)', 'ln(2,5)'].map(at), [{ name: 'sin', n: 2 }, { name: '√', n: 2 }, { name: 'max', n: 4 }, { name: 'ln', n: 2 }]);
  assert.deepEqual(['max(1,5)', 'log(2,5)', 'round(2,5)', 'sin(0, 5)', 'gcd(12;8)', 'max([1,5; 2,5])', 'sin(0.5)', 'atan2(1,2)', 'root(8,3)'].map(at), Array(9).fill(null));
});
test('AK-S one “,” right between digits after a function without brackets is said: total 100,01 is 101 (2.3.0)', () => {
  const at = (t: string): unknown => { const n = notices(t); return n && n.apart; };
  assert.deepEqual(['total 100,01', 'mean 2,5; 3,5', 'max 1,5'].map(at), [{ name: 'total', n: 2 }, { name: 'mean', n: 4 }, { name: 'max', n: 2 }]);
  for (const t of ['total 1,2,3', 'total 2, 5', 'log 8,2', 'gcd 12,18', 'total(1,5)', 'total 1,000', '[1,5]']) assert.equal(at(t), null, t);
});
test('AK-C the C of an answer is the constant only where an integral without limits or a differential equation is in it; else it is coulombs (NG-731, NG-738)', () => {
  for (const t of ['∫x² dx', 'integrate(x^2)', 'integrate(x^2, x) + 1', 'dsolve(diff(y, x) = y)', '3 ∫x dx']) assert.equal(constantIn(t), true, t);
  for (const t of ['(4/3) C', 'sqrt(2) C', '2 A × 1 s / 3', 'integrate(2 C x, x, 0, 1)', '#1 × 3', 'ans + 1']) assert.equal(constantIn(t), false, t);
});
test('AK-U the base an answer is written in is left out of what it is worth', () => {
  assert.deepEqual(['0.1 to hex', '(1/3 + 1) to base 12', '3 km to m', '5'].map(unbased), ['0.1', '(1/3 + 1)', '3 km to m', '5']);
});
test('AS-D the value of a definition, as = answers it: with x defined too (NG-566)', () => {
  for (const [t, want] of Object.entries({ 'x = 3': '3', 'x := 2+3': '2+3', 'd = 5 km to m': '5 km to m', 'v = 2x where x = 3': '2x where x = 3', '(d = 5 km) to m': '', ' rate = 5% ': '5%', 'a = 2 m': '2 m', 'x = 2x + 1': '', 'xy = 6': '6', 'x == 3': '', 'f(x) := 2x': '', 'x = 3 = 3': '', 'x =': '', '3 = x': '', '2+3': '', 'x = 3, y = 4': '' })) assert.equal(definedAs(t), want, t);
});
test('AS-B a function that is defined answers its body as typed (NG-584)', () => {
  assert.deepEqual([['f(t) := t^2 × 110%', '"\\x^2*(110*(10^2)^-1)"'], ['"a\\x"', '"a\\x"'], ['f(2)', '4'], ['x := 3', '3'], ['f(x) := 5', "'5'"], ['f(x) := 1/3', '"−0001-03-01"'], ['d := 2030-01-01', '"2030-01-01"']].map(([t, a]) => bodyShown(t, a)), ['t^2 × 110%', '', '', '', '5', '1/3', '']); // (FD-E4: 1/3 as a date)
});
test('AS-I "in" read as "to" is said with both texts, the "in" that was meant (D-181); not with "to", nor of the inch', () => {
  const said = (t: string): string => readings(t).filter((r) => r.kind === 'in-to').map((r) => r.part + ' | ' + r.name).join('; ');
  assert.deepEqual(['5 ft in cm', ' 5 ft 6 in in cm ', '2 ft in in', '1:30 in min', '100 m² in ft²'].map(said),
    ['5 ft in cm | 5 ft to cm', '5 ft 6 in in cm | 5 ft 6 in to cm', '2 ft in in | 2 ft to in', '1:30 in min | 1:30 to min', '100 m² in ft² | 100 m² to ft²']);
  assert.deepEqual(['3 L in quarts', '30 mph in kmh', '60 km/h in (m/s) '].map(said), ['3 L in quarts | 3 L to quarts', '30 mph in kmh | 30 mph to kmh', '60 km/h in (m/s) | 60 km/h to (m/s)']);
  assert.deepEqual(['5 in to cm', '5 kg in cm', '12 in', '5 ft to cm', '5 in cm'].map(said), ['', '', '', '', '']);
  // (IN-1: 100 usd in eur was a product with inches, as was every unit after "in" that is typed in small letters or that measures.ts does not know)
  assert.deepEqual(['100 usd in eur', '20 °C in F', '5 V in mV', '90 deg in rad', '5 L in ml', '5 dollars in all'].map(said), ['100 usd to eur', '20 °C to F', '5 V to mV', '90 deg to rad', '5 L to ml', ''].map((x, i) => (x ? ['100 usd in eur', '20 °C in F', '5 V in mV', '90 deg in rad', '5 L in ml'][i] + ' | ' + x : '')));
});
test('AK-L the letters run on with x, y and z, with their places inside of the word: not a function’s before a bracket, none where two others stand together', () => {
  const at = (t: string): string => lettersAt(t).map((l) => l.name + l.a + '-' + l.b).join(' ');
  assert.deepEqual(['2 + xya', '2 + ya (3)', '3 xa(2)', 'xax(2)', 'aax', 'a ya', 'ab', '5 + xab', 'abπθ'].map(at), ['x4-5 y5-6 a6-7', 'y4-5', 'x2-3', 'x0-1 a1-2', 'a0-1 a1-2 x2-3', 'a0-1 a3-4', '', '', '']);
});
test('AK-N a name before a bracket after × is no call; in a list and of a set no “,” is said a second time', () => {
  const of = (t: string): unknown => { const n = notices(t)!; return [n.list, n.apart, [...n.calls]]; };
  assert.deepEqual(['km × (3)', 'km(3)', '2 km (3)'].map(of), [[false, null, []], [false, null, [['km', true]]], [false, null, [['km', false]]]]);
  assert.deepEqual(['sin(1,5), 3', '(1,5), sin(2,5)', 'abs({1,5})', 'total sin(1,5)'].map(of), [[true, null, [['sin', true]]], [true, null, [['sin', true]]], [false, null, [['abs', true]]], [false, { name: 'total', n: 2 }, [['sin', true]]]]);
});
test('AS-D197 a whole number beside a fraction below 1, 1\\frac12 of the textbook input and of a copied formula, is times it, and said; what is meant so is not', () => {
  const field = (latex: string): string => typedText(readTeX(latex)), said = (t: string) => notices(t)?.mixed;
  for (const [latex, typed, times, sum] of [['1\\frac12', '1 (1/2)', '1 × 1/2', '1 + 1/2'], ['2\\frac{3}{4}+1', '2 (3/4)+1', '2 × 3/4', '(2 + 3/4)'], ['2\\dfrac{1}{2}\\,\\mathrm{km}', '2 (1/2)km', '2 × 1/2', '(2 + 1/2)'],
    ['6\\div1\\frac12', '6/(1 (1/2))', '1 × 1/2', '(1 + 1/2)'], ['1\\frac{1}{2}^2', '1 (1/2)^2', '1 × 1/2', '(1 + 1/2)'], ['1\\frac12+2\\frac34', '1 (1/2)+2 (3/4)', '1 × 1/2', '(1 + 1/2)'], ['12\\frac{9}{10}', '12 (9/10)', '12 × 9/10', '12 + 9/10']]) {
    assert.equal(field(latex), typed); assert.deepEqual(said(typed), [times, sum], typed);
  }
  for (const [latex, typed] of [['1\\left(\\frac12\\right)', '1(1/2)'], ['1\\cdot\\frac12', '1×(1/2)'], ['3\\frac54', '3(5/4)'], ['3\\frac55', '3(5/5)'], ['3\\frac05', '3(0/5)'], ['1.5\\frac12', '1.5(1/2)'], ['1\\frac{x}{2}', '1(x/2)'], ['x\\frac12', 'x (1/2)'], ['2^3\\frac12', '2^3 (1/2)']]) {
    assert.equal(field(latex), typed); assert.equal(said(typed), null, typed);
  }
  for (const t of ['2 (3 + 4)', '2 (1/2/3)', '2 (1×2)', '2 (3)', '2 (1.5/2)', '2 (1/2.5)', '2 × (1/2)', '2 / (1/2)', '(1/2) 3 (4/5 + 1)']) assert.equal(said(t), null, t);
  assert.deepEqual(said('v := 1 (1/2)'), ['1 × 1/2', '1 + 1/2']); assert.deepEqual(said('1 (1/2) to %'), ['1 × 1/2', '1 + 1/2']); assert.deepEqual(said('x where x = 1 (1/2)'), ['1 × 1/2', '(1 + 1/2)']);
  assert.ok(sameText('1(1/2)', '1 (1/2)'));
});
test('EQ1 an equation with no real solution, or left as it is: said, with the solve(…) that has more to say (next version, item 30)', () => {
  const u = (t: string, r: string): string => { const x = unsolved(t, r); return x ? x.why + ' ' + x.ask : ''; };
  assert.equal(u('x^2+2x+5 = 0', 'false'), 'none solve(x^2+2x+5 = 0)');
  assert.equal(u('y^2+1 = 0', 'false'), 'none solve(y^2+1 = 0, y)');
  assert.equal(u('ln(x)+ln(x+3) = 3', 'ln(x) + ln(x + 3) = 3'), 'left solve(ln(x)+ln(x+3) = 3)');
  assert.equal(u('e^(2x)-2e^x+1 = 0', '7.38905609893065^x − 2 × 2.71828182845905^x ≈ −1'), 'left solve(e^(2x)-2e^x+1 = 0)');
  // controls: solved, no unknown, two of them, an inequality, an answer that is a number
  for (const [t, r] of [['x^2 = 4', 'x = 2 or x = −2'], ['e^x = 6', 'x = ln(6) ≈ 1.79175946922806'], ['2x = 4', 'x = 2'], ['5 = 6', 'false'], ['x+y = 3', 'x = 3 − y'], ['x^2 < -1', 'false'], ['2+3', '5']]) assert.equal(u(t, r), '', t);
});
test('EQ2 the equations of multisolve in another order, the letters as they are', () => {
  const o = otherOrders('multisolve([x+y+z = 6, x+y-z = 0, x-y+z = 2], [x, y, z])');
  assert.equal(o.length, 5); assert.equal(o[0], 'multisolve([x+y+z = 6, x-y+z = 2, x+y-z = 0], [x, y, z])');
  assert.ok(o.every((t) => t.endsWith('], [x, y, z])')) && new Set(o).size === 5);
  assert.equal(otherOrders('multisolve([a = 1, b = 2, c = 3, d = 4, x = 5], [a, b, c, d, x])').length, 23);
  assert.deepEqual([otherOrders('solve(x = 2)'), otherOrders('2 + 3')], [[], []]);
});
test('AK-S1 the answer of an equation as it is seen: x = 3, x = 2 (D-228)', () => {
  const same = (x: string): string => x;
  for (const [t, a, want] of [['solve(x^2-5x+6=0)', '= [3  2]', ['x = 3', 'x = 2']], ['solve(x^2-5x+6)', '= [3  2]', ['x = 3', 'x = 2']], ['solve(t^2=4, t)', '= [2  −2]', ['t = 2', 't = −2']], ['solve(x^2+2x+1=0)', '= −1', ['x = −1']],
    ['solve(x^2=x+1)', '= [((√(5) + 1) / 2)  (1/2 − √(5) / 2)] ≈ [1.618  −0.618]', ['x = (√(5) + 1) / 2 ≈ 1.618', 'x = 1/2 − √(5) / 2 ≈ −0.618']], ['solve(6x^2=x+1)', '= [1/2  −1/3] ≈ [0,5  −0,333]', ['x = 1/2 = 0,5', 'x = −1/3 ≈ −0,333']],
    ['solve(4y^2=1, y)', '= [1/2  −1/2] = [0.5  −0.5]', ['y = 1/2 = 0.5', 'y = −1/2 = −0.5']], ['solve(x^2=9 m^2)', '= [(3 m)  (−3 m)]', ['x = 3 m', 'x = −3 m']], ['solve(x^3=x+1)', '≈ 1.32', ['x ≈ 1.32']],
    ['multisolve([x+y=3, x-y=1], [x, y])', '= [2  1]', ['x = 2', 'y = 1']], ['solve((x+1)(x-2)=0)', '= [(−1)  2]', ['x = −1', 'x = 2']], ['solve(x^2=1, "x")', '= [1  −1]', ['x = 1', 'x = −1']], ['solve(16x^2=9)', '= [3/4  −3/4] ≈ [0.75  −0.75]', ['x = 3/4 = 0.75', 'x = −3/4 = −0.75']],
    ['solve(x^2=9)', '= [6/2  −3/4] ≈ [3  −0.74]', ['x = 6/2 = 3', 'x = −3/4 ≈ −0.74']], ['solve(x^2=9)', '= [40/2  3] ≈ [21  3]', ['x = 40/2 ≈ 21', 'x = 3']], ['solve(x^2=3)', '= [(1 + √(2))(3)  (4)(5)]', ['x = (1 + √(2))(3)', 'x = (4)(5)']]] as const) assert.deepEqual(solutions(t, same, a), want, t);
  for (const [t, a] of [['solve(x^2<4)', '−2 < x < 2'], ['2solve(x=3)', '= 6'], ['solve(x=3) + 1', '= 4'], ['x^2=9', 'x = 3 or x = −3'], ['3 + 4', '= 7'], ['multisolve([x+y=3, x-y=1], [x, y])', '= 2'], ['solve(x^2=4)', '= [2  −2] ≈ [2]'], ['solve(x^99=1)', '= [1  2 …'], ['x = [3  2]', '= [3  2]'], ['solve(x=[1  2])', '= [[1  2]  3]'], ['solve(x=1)', '= [a]b']]) assert.equal(solutions(t, same, a), null, t);
});
test('AK-S2 solve … in words: all of it is solved', () => {
  const none = (): string => '';
  for (const [t, want] of [['solve x^2-5x+6=0', 'solve(x^2-5x+6=0)'], ['solve 3t=6 for t', 'solve(3t=6, t)'], ['solve 3x=6 for x', 'solve(3x=6)'], ['solve (x+1)(x-2)=0', 'solve((x+1)(x-2)=0)'], ['solve x+y=3, x-y=1', 'multisolve([x+y=3, x-y=1], [x, y])'], ['solve x+y=3 and x-y=1 for y, x', 'multisolve([x+y=3, x-y=1], [y, x])'],
    ['solve x+y+z=3, x-y=1', 'solveʼ x+y+z=3, x-y=1'], ['solve (x^2=4)', ''], ['solve(x^2=4) + 1', ''], ['solve 5', ''], ['solver x=3', '']]) assert.equal(solveSaid(t, none), want, t);
});
// ((2.3.1) what the mutation test found that no test asked: MUTANTS-65.txt of coord/2.2.0)
test('US-3 an integral with one limit alone: what is typed, without the limit and with the other', () => {
  for (const [t, whole, without, both] of [['∫(x, x²)', '∫(x, x²)', '∫(x)', '∫(x, x², □)'], ['integrate(x^2, 0)', 'integrate(x^2, 0)', 'integrate(x^2)', 'integrate(x^2, 0, □)'], ['1 + integrate((x+1)(x+2), -1)·2', 'integrate((x+1)(x+2), -1)', 'integrate((x+1)(x+2))', 'integrate((x+1)(x+2), -1, □)'], ['integral(x^2, sin(1))', 'integral(x^2, sin(1))', 'integral(x^2)', 'integral(x^2, sin(1), □)']] as const) assert.deepEqual(oneLimit(t), [whole, without, both], t);
  // both limits, none, the variable, a list, a text; without its brackets, or not closed yet; no integral
  for (const t of ['integrate(x^2, 0, 1)', 'integrate(x^2)', 'integrate(t^2, t)', 'integrate(x^2, x)', 'integrate(x^2, a)', 'integrate(x^2, [1])', 'integrate(x^2, "x")', 'integrate x^2, 0', 'integrate x^2, (0)', 'integrate(x^2, 0', 'sin(3)', '2 + 3', 'x = = 3']) assert.equal(oneLimit(t), null, t);
});
test('EQ1 a unit in an equation is no unknown of it; what cannot be read is no equation', () => {
  for (const [t, ask] of [['x^2 + 1 m^2 = 0', 'solve(x^2 + 1 m^2 = 0)'], ['y^2 + 3 = 0 kg', 'solve(y^2 + 3 = 0 kg, y)']] as const) assert.deepEqual(unsolved(t, 'false'), { why: 'none', ask }, t);
  for (const [t, r] of [['x = = 3', 'false'], ['2 +* 3 = x', 'false'], ['x^2+1 = 0', 'x = = 3']] as const) assert.equal(unsolved(t, r), null, t + ' | ' + r);
  // (an answer with an "or" in it is taken for solutions, x = 2 or x = −2: nothing is offered, not where the engine left an "or" of the equation's own either, as it does here)
  assert.equal(unsolved('x + (x > 2 or x < 1) = 5', 'x + (x > 2 or x < 1) = 5'), null); assert.deepEqual(unsolved('x + (x > 2) = 5', 'x + (x > 2) = 5'), { why: 'left', ask: 'solve(x + (x > 2) = 5)' });
});
test('EQ2 two equations have one other order', () => {
  assert.deepEqual(otherOrders('multisolve([x+y = 3, x-y = 1], [x, y])'), ['multisolve([x-y = 1, x+y = 3], [x, y])']); assert.deepEqual(otherOrders('multisolve([x = 1], [x])'), []);
});
test('AK-N the name that a function is asked for by: the engine’s of a word of another language, the typed one when only its capitals differ; an integral is not asked for', () => {
  for (const [t, name] of [['mcd(12, 8)', 'gcd'], ['choose(5, 2)', 'comb'], ['sin(3)', 'sin'], ['SIN(3)', 'SIN'], ['Sqrt(4)', 'Sqrt']] as const) assert.deepEqual(Array.from(notices(t)!.calls), [[name, true]], t);
  assert.equal(notices('integrate(x^2)')!.calls.size, 0);
});
test('1+2) is said to be worked out as (1+2), and what ×10ⁿ goes on from (2.4.0)', () => {
  for (const [t, want] of [['1+2)', '(1+2)'], ['(1+2))×3', '((1+2))×3'], ['2)+(3', '(2)+(3)'], ['1+2))', '((1+2))']] as const) assert.deepEqual(readings(t).filter((r) => r.kind === 'unopened'), [{ kind: 'unopened', part: t, name: want }]);
  for (const t of ['(1+2)', '(1+2', '1+2', 'len(")")']) assert.ok(!readings(t).some((r) => r.kind === 'unopened'), t);
  for (const t of ['ans', '(1+2)', 'π', '5² ', '10%', '[1 2]']) assert.ok(afterValue(t), t);
  for (const t of ['25', '2×', '1.', '', '5+(']) assert.ok(!afterValue(t), t);
});

test('K-5 (2.5.0) an answer that ends, of an expression with a decimal or %: its decimal alone', () => {
  const both = '= 2138 + 2/5 = 2138.4';
  for (const [t, shown, want] of [['1980+8%', both, '= 2138.4'], ['1980.0+2/5', both, '= 2138.4'], ['1e-3*4', '= 1/250 = 0.004', '= 0.004'], ['2x=7%', 'x = 7/200 = 0.035', 'x = 0.035'], ['30% off 4501', '= 3150 + 7/10 = 3150.7', '= 3150.7'],
    ['5 permille*7', '= 7/200 = 0.035', '= 0.035'], ['1980+8%', '= 2138 + 2/5 = 2138,4', '= 2138,4'], ['[8%, 2]', '= [2/25  2] = [0.08  2]', '= [0.08  2]'], ['8%*7 km/h', '= (14/25) km/h = 0.56 km/h', '= 0.56 km/h'],
    // (typed as a fraction, a decimal without an end, one form only, several values, a root: as they are)
    ['1980+2/5', both, both], ['8%/3', '= 2/75 ≈ 0.0266666666666667', '= 2/75 ≈ 0.0266666666666667'], ['1980+10%', '= 2178', '= 2178'], ['8% to fraction', '= 2/25', '= 2/25'], ['x^2=8%', 'x = 1/5 = 0.2 or x = 2/5 = 0.4', 'x = 1/5 = 0.2 or x = 2/5 = 0.4'], ['"8%"&1/2', '= "1/2 = 0.5"', '= "1/2 = 0.5"'],
    ['0.5*x', '= x/2 = 1/2 x', '= x/2 = 1/2 x'], ['percentile(1/2)', '= 1/2 = 0.5', '= 1/2 = 0.5']] as const) assert.equal(decimalOnly(t, shown), want, t);
});

test('K-6: the spaces and the roots of an expression as it is shown', () => {
  for (const [t, want] of Object.entries({
    '1/3+1/4': '1/3 + 1/4', '1/3 + 1/4': '1/3 + 1/4', '12+34×5': '12 + 34 × 5', '6*7': '6 × 7', '6÷7': '6 ÷ 7', 'sqrt(2)*3': '√2 × 3', '√(2)×3': '√2 × 3', '√(x)': '√x', 'cbrt(8)+1': '∛8 + 1',
    '√(2)^2': '√(2)^2', '√(2+1)': '√(2 + 1)', '√(2)x': '√(2)x', '√(12)!': '√(12)!', '-5+3': '−5 + 3', '5-3': '5 − 3', '5--3': '5 − −3', '2^(n-1)+1': '2^(n−1) + 1', '2^-3': '2^−3', '1e-3+1': '1e-3 + 1',
    '5 km/h+3 km/h': '5 km/h + 3 km/h', '2026-12-30': '2026-12-30', '2026-12-30-5': '2026-12-30 − 5', '"a+b"': '"a+b"', '#1+#2': '#1 + #2', 'x:=5+3': 'x := 5 + 3', '12345': '12345', '': '',
  })) assert.equal(laidOut(t), want, t);
  // (a call of another name, of two values or of none, and √ twice: read by what stands before and after the value)
  for (const [t, want] of Object.entries({ 'sin(2)+1': 'sin(2) + 1', 'root(8, 3)+1': 'root(8, 3) + 1', 'sqrt( 2 )+1': '√2 + 1', 'rand()+1': 'rand() + 1', '-√(2)+1': '−√2 + 1', '√(√(2))+1': '√(√2) + 1' })) assert.equal(laidOut(t), want, t);
  // (a very long one is left as it is: 600 characters are laid out, 601 are not)
  const long = (n: number): string => 'x' + '+1'.repeat((n - 1 >> 1) - 1) + '+' + '1'.repeat(n - 2 * (n - 1 >> 1));
  assert.deepEqual([long(600).length, long(601).length, long(600) === laidOut(long(600)), long(601) === laidOut(long(601))], [600, 601, false, true]);
  // (what is shown is read as what was typed, ChatGPT 12-30: 100÷5 km is 20 km, 100 ÷ 5 km 20 1/km; √(2) 345 is not √2345)
  for (const [t, want] of Object.entries({ '100÷5 km': '100÷5 km', '100÷5 km+1 km': '100÷5 km + 1 km', '√x÷5 USD': '√x÷5 USD', '√(2) 345': '√(2) 345', '√(4)±1': '√(4)±1', 'x=100÷5 km': 'x = 100÷5 km', '√(3) x': '√3 x', 'x*5 USD': 'x × 5 USD', '12 km÷3 h': '12 km ÷ 3 h' })) assert.equal(laidOut(t), want, t);
  // (the short way of plain sums gives what the reading gives: (…) makes it take the long one)
  for (const t of ['1+2', '1 +2×3', '12.5÷4*3', '1.08*1.1*2500', '0.5 + 0.25']) assert.equal('(' + laidOut(t) + ')', laidOut('(' + t + ')'), t);
});
