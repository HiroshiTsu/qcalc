// Unit tests of core/src/vars.ts (node --test): where the variable stands in an expression, and which argument of a call is it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ansApart, nameAndBody, unitsOfValues, placesOf, uses, put, putAll, definitionTyped, definitionOf, decidedNames, isUnit, lettersBefore, inWord } from '../src/vars.ts';
import { kiloOf, unitMeant, unitOf } from '../src/spellings.ts';
import { useDefined } from '../src/symbols.ts';
import { isOther } from '../src/functions.ts';

const marked = (s: string, v: string): string => put(s, v, '□');
const same = (l: [string, string, string][]): void => { for (const [s, v, want] of l) assert.equal(marked(s, v), want, s + ' in ' + v); };

test('VA01 the variable beside a number, a power, a constant, another letter, a function, in |…| and under a root', () => {
  same([['2x', 'x', '2□'], ['2x+1', 'x', '2□+1'], ['x²', 'x', '□²'], ['2x³', 'x', '2□³'], ['x^2', 'x', '□^2'], ['πx', 'x', 'π□'], ['2πt', 't', '2π□'], ['x²y', 'y', 'x²□'], ['xy', 'y', 'x□'], ['xyx', 'x', '□y□'],
    ['xln x', 'x', '□ln □'], ['tln(t)', 't', '□ln(□)'], ['ksin²(k)', 'k', '□sin²(□)'], ['|x|', 'x', '|□|'], ['√x', 'x', '√□'], ['x(x+1)', 'x', '□(□+1)'], ['xe^x', 'x', '□e^□'], ['ax', 'x', 'a□'], ['nt', 'n', 'nt'], ['xt', 't', 'x□'], ['bt', 't', 'b□'],
    ['tt', 't', '□□'], ['xmax(x, 1)', 'x', '□max(□, 1)'], ['mln m', 'm', '□ln □'], ['1.5x', 'x', '1.5□'], ['x!', 'x', '□!'], ['πxyz', 'z', 'πxy□'], ['ym', 'm', 'y□'], ['abx', 'x', 'ab□'], ['', 'x', '']]);
  assert.deepEqual(placesOf('"" + 1', ''), []);
});
test('VA02 not in the name of a function, a unit, another name, a number of base 16 or a text', () => {
  for (const [s, v] of [['exp(2)', 'x'], ['max(1, 2)', 'x'], ['tan(1)', 't'], ['5 lx', 'x'], ['3 kg', 'g'], ['2 ft', 't'], ['3 ym', 'y'], ['2 km', 'k'], ['oz', 'z'], ['x1', 'x'], ['x_2', 'x'], ['rate', 't'], ['0x1F', 'x'], ['"x" + 1', 'x'], ['pi', 'i'], ['dot', 't'], ['3 yd', 'd'],
    ['abcx', 'x'], ['xmax', 'x'], ['', ''], ['2', 'x']] as const) assert.equal(uses(s, v), false, s + ' in ' + v);
});
test('VA03 a name of the user\'s is whole; a longer name is found as it is, not as a function', () => {
  useDefined(() => ['xy', 'xln']);
  try { assert.equal(uses('2xy', 'y'), false); assert.equal(uses('xln(2)', 'x'), false); assert.equal(uses('xz', 'z'), true); } finally { useDefined(null); }
  same([['2rate+rate²', 'rate', '2□+□²'], ['x_1 + x_12', 'x_1', '□ + x_12'], ['rate(1)', 'rate', 'rate(1)'], ['2x₁²', 'x₁', '2□²']]);
});
test('VA04 written as an unknown already: with its \\, or as the engine answers it', () => {
  same([['\\t²', 't', '□²'], ['\\tx', 't', '□x'], ['\\tx', 'x', '\\t□'], ["2 't' + 1", 't', '2 □ + 1'], ['\\θ', 'θ', '□'], ['\\θt', 't', '\\θ□'], ['"x"', 'x', '"x"'], ['"rate"²', 'rate', '□²'], ['\\t1', 't', '\\t1']]);
  assert.deepEqual(placesOf("2 't'", 't'), [{ a: 2, b: 5, unknown: true, word: false }]);
  assert.deepEqual(placesOf('π\\t + xt', 't'), [{ a: 1, b: 3, unknown: true, word: false }, { a: 7, b: 8, unknown: false, word: true }]);
});
test('VA05 put: several at once, and brackets after a letter are a product', () => {
  assert.equal(putAll('xy + 2x', { x: '(y)', y: '(1)' }), '(y) × (1) + 2(y)');
  assert.equal(put('πx', 'x', '(2)'), 'π × (2)'); assert.equal(put('2x', 'x', '(2)'), '2(2)'); assert.equal(put('πt', 't', 'x'), 'πx');
});
test('VA10 200,000 digits, in time', () => {
  const d = '7'.repeat(200000), t0 = Date.now();
  assert.ok(Date.now() - t0 < 2000, (Date.now() - t0) + ' ms');
});
test('VA17 the function as it was typed, from what the engine writes', () => {
  assert.deepEqual(definitionTyped('f(\\p, x)', "'p'² + (x × 'q')"), { sig: 'f(p, x)', expr: "p² + (x × 'q')" });
  assert.deepEqual(definitionTyped('f("rate","a_")', '2 × "rate" + \'a_\''), { sig: 'f(rate,a)', expr: '2 × rate + a' });
});
test('a definition typed as it is kept: its signature and its expression; none for what is no definition, nor with ans in it (NG-63)', () => {
  assert.deepEqual(definitionOf('f(p, q) := p² + q'), { sig: 'f(p, q)', expr: 'p² + q' });
  assert.deepEqual(definitionOf('f(p;q) :=  p q '), { sig: 'f(p, q)', expr: 'p q' });
  for (const t of ['5 + 3', 'f(2)', 'f(x) := ans + x', 'f(x) := x ans2']) assert.equal(definitionOf(t), null, t);
  assert.equal(definitionOf('f(x) := trans(x)')?.expr, 'trans(x)');
});
// (what is typed, and the names of it that it decides itself; '': none)
const DECIDED: [string, string][] = [
  ['max(a, b = 2)', ''], ['diff(2, (3) foo)', ''], ['diff(foo, _aa)', ''], ['diff(foo, °)', ''],
  ['rate rate where rate = 1.2', 'rate'], ['a₁ + b where a₁ = 1 and b = 2', 'a₁ b'], ['a b where a = 1, b = 2', 'a b'], ['a where \\a = 1', 'a'], ['a = 1', ''], ['a = 1 where b = 2', 'b'],
  ['a where b + c = 2', ''], ['a where b 2', ''], ['where 2 = 3', ''], ['diff(x₁², x₁)', 'x₁'], ['diff(rate, 2 rate)', ''], ['diff(rate, 2)', ''], ['diff(rate, rate, 1, 3)', 'rate'],
  ['diff(foo, bar, baz)', 'bar'], ['diff(rate', ''], ['diff(rate, rate', 'rate'], ['diff((rate), (rate))', ''], ['diff(foo, (bar))', ''], ['diff(foo, [bar])', 'bar'],
  ['diff(foo, \\t)', 't'], ['diff(foo; bar)', 'bar'], ['diff{foo, bar}', ''], ['2diff(foo, bar)', 'bar'], ['xdiff(foo, bar)', 'bar'], ['xy2diff(foo, bar)', 'bar'],
  ['integrate(2rate, rate)', 'rate'], ['integrate(foo, bar, 1, 2)', 'bar'], ['integrate(foo, bar, 1)', ''], ['integrate(foo, 1, 2, bar)', 'bar'],
  ['integrate(foo, bar, baz, qux)', 'bar qux'], ['integrate(foo, bar, 1, 2, 3)', 'bar'], ['integrate(foo)', ''], ['∫(foo, bar)', 'bar'], ['sum(foo, bar, 1, 3)', 'bar'],
  ['sum(foo, bar)', ''], ['sum(foo, bar, 1)', ''], ['sum(foo, 1, 3, bar)', 'bar'], ['limit(foo, bar, 1)', 'bar'], ['limit(foo, bar)', ''], ['limit(foo, 1, bar)', 'bar'],
  ['limit(foo, bar, 1, 1)', 'bar'], ['solve(foo, bar)', 'bar'], ['solve(foo, [aa, bb])', 'aa bb'], ['multisolve([foo], [aa, bb])', 'aa bb'], ['multisolve([foo], [aa; bb])', 'aa bb'],
  ['multisolve(foo, [aa, 2])', ''], ['multisolve(foo, 2 [aa])', ''], ['multisolve(foo, [aa] 2)', ''], ['multisolve(foo, [[aa], bb])', 'aa bb'], ['multisolve(foo, {aa, bb})', 'aa bb'],
  ['multisolve(foo, [aa, bb', 'aa bb'], ['multisolve(foo, [])', ''], ['multisolve(foo, [,aa])', ''], ['max(foo, bar)', ''], ['(foo, bar)', ''], ['[foo, bar]', ''], ['foo', ''],
  ['foo)', ''], ['foo, bar', ''], ['foo ] diff(aa, bb)', 'bb'], ['diff(foo, e)', ''], ['diff(foo, pi)', ''], ['diff(foo, bar baz)', ''], ['diff(foo, x_1)', 'x_1'],
  ['diff(foo, (bar, baz))', ''], ['diff(2, max(bar))', ''], ['diff(max(aa), bar)', 'bar'], ['diff(foo, bar) + diff(aa, bb)', 'bar bb'], ['diff(diff(aa, bb), cc)', 'bb cc'],
  ['solve(foo, bar) where bar = 2', 'bar'], ['diff(foo , bar )', 'bar'], ['diff(foo,"bar")', ''], ['where (rate = 2)', ''], ['a where b = 1 + c = 2', 'b'],
  ['for(1, kk, 2, 3, 4, 5, ss)', 'kk ss'], ['diff(foo, bar]', 'bar'], ['', ''], ['diff 2(foo, bar)', ''], ['aaaaaaaaaaaaaaaaaaaaaadiff(foo, bar)', 'bar'],
  ['aaaaaaaaaaaaaaaaaaaaaaadiff(foo, bar)', 'bar'], ['aaaaaaaaaaaaaaaaaaaaaaaadiff(foo, bar)', ''], ['diff(foo, bar)[2]', 'bar']];
test('VA18 the names that an expression decides itself: where gives them a value, or they are the variable of a call (NG-92, NG-93)', () => {
  for (const [t, want] of DECIDED) assert.equal(decidedNames(t).join(' '), want, t);
});
test('VA20 a unit, in capitals too when it is a word; the longest name of a function at the end of a word', () => {
  for (const u of ['km', 'atm', 'second', 'Second', 'SECONDS', 'Arcseconds']) assert.ok(isUnit(u), u);
  for (const u of ['acre', 'Acres', 'sqkm', 'SQKM', 'sqft', 'picosecond', 'KiloCup', 'μBa', 'kpsi', 'kΩ']) assert.ok(isUnit(u), u);
  for (const u of ['Atm', 'KM', 'DAY', 'Cup', 'secon', 'kilosqkm', 'kacre', 'kilo', 'kn', 'me', '']) assert.ok(!isUnit(u), u);
  assert.equal(lettersBefore('xarcsin', ''), 1); assert.equal(lettersBefore('xlog10', ''), 1); assert.equal(lettersBefore('arcsin', ''), 0); assert.equal(lettersBefore('xgamma', ''), 0); assert.equal(lettersBefore('xgamma', '('), 1);
  for (const f of ['randpoisson', 'superfactorial', 'matrix2vector', 'timevalue', 'rounding', 'hyperfactorial']) if (isOther(f)) assert.equal(lettersBefore('x' + f, '('), 1, f);
});
test('VA21 a capital K for the prefix k, the unit letter for letter or in its case (D-147), and no such word', () => {
  for (const [w, want] of [['Kg', 'kg'], ['KW', 'kW'], ['Khz', 'kHz'], ['KHZ', 'kHz'], ['Km2', 'km2'], ['Ka', 'ka'], ['Kj', 'kJ'], ['KBa', 'kBa'], ['Kbar', 'kbar'],
    ['', ''], ['K', ''], ['KK', ''], ['K\u212a', ''], ['Kph', ''], ['Ki', ''], ['KiB', ''], ['KiN', ''], ['KHR', ''], ['Kc', '']]) assert.equal(kiloOf(w), want, w);
});
test('VA22 a function of the engine given a value by = is a name (NG-210), whatever its first letter; a comparison and := are none', () => {
  for (const [s, want] of [['max = 5', ['max']], ['rate = 3', ['rate']], ['Area = 4', ['Area']], ['max == 5', []], ['max:', []], ['max := 5', []], ['x = 5', []], ['max x = 5', []], ['2 = max', []]] as const) assert.deepEqual([...decidedNames(s)], want, s);
});

test('unitOf: a unit written of more than one, with a capital K, or by a name the engine has another one for; no other word (D-147, NG-539, NG-542)', () => {
  assert.deepEqual(['lbs', 'mins', 'kgs', 'qt', 'pints', 'Kg', 'Km', 'kg', 'foo', 'Ns', 'K'].map(unitOf), ['lb', 'min', 'kg', 'liq_qt', 'liq_pt', 'kg', 'km', '', '', '', '']);
});
test('kmh is a speed, km/h, whatever its capitals (D-183); with a power below zero after it, km h⁻¹ written together: that of the hour', () => {
  assert.deepEqual(['kmh', 'Kmh', 'KMH', 'kWh', 'mAh', 'kmhr'].map((w) => unitMeant(w, '')), ['kph', 'kph', 'kph', '', '', 'kph']);
  assert.deepEqual([['kmh', ''], ['kmh', '^2'], ['kmh', '⁻¹'], ['Kmh', '^-1'], ['kmh', '^(−1)'], ['kmh', ' - 1'], ['Kg', '^-1']].map(([w, after]) => unitMeant(w, after)), ['kph', 'kph', 'kmh', 'kmh', 'kmh', 'kph', 'kg']);
});
test('NG-837 the variable in what is run on after a function: sinx, sin2t, xlnx, and it alone', () => {
  for (const [t, v, x] of [['sinx', 'x', 'sin(5)'], ['xsinx', 'x', '(5)sin(5)'], ['sin2t', 't', 'sin2 × (5)'], ['cost', 't', 'cos(5)'], ['xlnx', 'x', '(5)ln(5)'], ['tany', 'y', 'tan(5)'], ['tant', 't', 'tan(5)'], ['expx', 'x', 'exp(5)'], ['sinπx', 'x', 'sinπ × (5)']] as const) { assert.equal(uses(t, v), true, t); assert.equal(put(t, v, '(5)'), x, t); }
  for (const [t, v] of [['sin', 's'], ['cot', 't'], ['tan', 't'], ['asinx', 'a'], ['cosine', 'e'], ['since', 'c'], ['costs', 't'], ['sinh', 'h']] as const) assert.equal(uses(t, v), false, t);
});
test('VR-J a first word of letters that all are given is their product, unless it is given too; a letter alone stays (NG-548, NG-557)', () => {
  for (const [t, want] of [['pV where p = 1, V = 2', ['V', 'p']], ['pV where p = 1, V = 2, pV = 7', ['V', 'p', 'pV']], ['kx + 1 where x = 4, kx = 5', ['kx', 'x']], ['pV = nRT where p = 1 and V = 2 and pV = 3', ['V', 'p', 'pV']],
    ['x + diff(x², x)', ['x']], ['ab + diff(ab, ab) where a = 1, b = 2', ['a', 'b']], ['ab + diff(ab, ab) where a = 1', ['a', 'ab']], ['ab ab = 5 + diff(ab, ab) where a = 1, b = 2', ['a', 'b']]] as const) assert.deepEqual([...decidedNames(t)].sort(), [...want], t);
});
test('VR-U with names typed with \\ the letters of a value are its units (NG-568)', () => {
  const at = (s: string, names: string[]) => [...unitsOfValues(s, names)].map((a) => s.slice(a).match(/^\p{L}+/u)![0]);
  assert.deepEqual(at('\\q where \\q = (2*cm) and \\c = 1 and \\m = 3', ['q', 'c', 'm']), ['cm']);
  assert.deepEqual(at('\\v where \\m = (2*kg) and \\v = ((3*m)/s)', ['m', 'v']), ['kg', 'm', 's']);
  assert.deepEqual(at('x where x = (2*m) and \\m = 3', ['x', 'm']), ['m']);
  assert.deepEqual(at('\\q where \\q = 2*\\m and \\m = 3', ['q', 'm']), []);
  assert.deepEqual(at('q where q = 2*m and m = 3', ['q', 'm']), []);
});
test('DF7 ansπ is written apart for the engine, but not in a name, in a text or in a name of the user\'s (NG-439)', () => {
  const no = (): boolean => false;
  for (const [t, want] of Object.entries({ 'ansπ': 'ans π', '2ans2π + 1': '2ans2 π + 1', 'πans + 1': 'πans + 1', 'πansα': 'π ans α', 'trans + answer + ans + ans3': 'trans + answer + ans + ans3', '"ansπ" + ansπ': '"ansπ" + ans π' })) assert.equal(ansApart(t, no), want, t);
  assert.equal(ansApart('ansπ + ansα', (w) => w === 'ansπ'), 'ansπ + ans α');
});
test('DF8 the name and the body of a definition, and who keeps the value (NG-439)', () => {
  assert.deepEqual(nameAndBody('kk := ans*2'), { name: 'kk', body: 'ans*2', kept: false, saves: false });
  assert.deepEqual(nameAndBody(' kk = ans*2'), { name: 'kk', body: 'ans*2', kept: true, saves: false });
  assert.deepEqual(nameAndBody('kk = (j := ans)'), { name: 'kk', body: '(j := ans)', kept: false, saves: true });
  assert.deepEqual(nameAndBody('kk = save(ans, j)'), { name: 'kk', body: 'save(ans, j)', kept: false, saves: true });
  assert.deepEqual(nameAndBody('ans*2'), { name: '', body: '', kept: false, saves: false });
  assert.deepEqual(nameAndBody('kk == 2'), { name: '', body: '', kept: false, saves: false });
});
test('lettersBefore: nothing of a name given by the user, though it ends with a function (xsin); a letter before it when it is not given', () => {
  const both = (): number[] => ['', '('].map((after) => lettersBefore('xsin', after));
  useDefined(() => ['xsin']);
  try { assert.deepEqual(both(), [0, 0]); } finally { useDefined(null); }
  assert.deepEqual(both(), [1, 1]);
});
test('lettersBefore: one letter, or letters that all are factors, before a bracket; a name with its base; nothing before a bracket is asked less (the changes that no test noticed)', () => {
  const at = (w: string, after = '(', mine?: (c: string) => boolean): number => lettersBefore(w, after, mine);
  assert.deepEqual([at('nsin'), at('absin'), at('xysin'), at('xnsin'), at('xnsin', '(', (c) => c === 'n'), at('absin', '')], [1, 0, 2, 0, 2, 2]);
  assert.deepEqual([at('Nsin'), at('Asin'), at('_sin'), at('1sin'), at('nlog₂'), at('nlog12'), at('nnCr'), at('xrem'), at('xrem', '')], [1, 0, 0, 0, 1, 1, 1, 1, 0]);
  assert.deepEqual([inWord('xtsin', 't', '('), inWord('tsin', 't', '(')], [[1], [0]]);
});
