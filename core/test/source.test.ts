// The errors of a ± b, each one source (core/src/source.ts, width.spreadOf, value.spreadKept; 2.3.2, fix/more-3h-232, ER).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answered as shown, onceEach, isWide, marked, unmarked } from '../src/source.ts';
import { useDefined } from '../src/symbols.ts';
import { spreadOf } from '../src/width.ts';
import { answered, notLost, oneSpread, ownSpread, spreadBack, solutions, typedSpread, widthLost } from '../src/value.ts';
import { spread } from '../src/asks.ts';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { ownTyped } from '../src/vars.ts';

const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k + ' ' + (n.k === 'refused' ? n.first + ' | ' + n.second : '') : String(forEngine(n)); };

test('ER01 an error that would be put in twice as text has a name of its own; what the engine keeps as one number goes as it is', () => {
  for (const [t, want] of [
    ['(x*sqrt(x)) where x = ((12*m)±(1*m))', '(x*sqrt(x)) where x = (((12*m)+err1*(1*m))) and err1 = (0±1)'],
    ['(x*x) where x = (3+(12±1))', '(x*x) where x = (3+(err1)) and err1 = (12±1)'],
    ['(x*x) where x = (uncertainty(12*m, 10/100)) to cm^2', '(x*x) where x = (((12*m)+err1*((12*m)*(10/100)))) and err1 = (0±1) to cm^2'],
    ['("rate"*"rate") where "rate" = ((12*m)±(1*m))', '(err1*err1) where err1 = (((12*m)+err2*(1*m))) and err2 = (0±1)'], ['(inverse(["k1", 2; 3, 4])) where "k1" = (1±0.1)', '(inverse([err1, 2; 3, 4])) where err1 = (1±0.1)'],
    ['inverse([1±0.1, 2; 3, 4])', '(inverse([err1, 2; 3, 4])) where err1 = (1±0.1)'],
    ['abs((18±1)*(9±0.1))', '(sqrt(re((err1)*(err2))^2+im((err1)*(err2))^2)) where err1 = (18±1) and err2 = (9±0.1)'],
    // (typed by the user, of ten digits: measured, PM-1; the width that the page gave has 14 digits or more)
    ['x*2 where x = ((0.7834305107±5E-11)+1)', 'x*2 where x = ((err1)+1) and err1 = (0.7834305107±5E-11)'], ['x*2 where x = ((0.783430510734567±5E-16)+1)', 'x*2 where x = ((0.783430510734567±5E-16)+1)'],
    ...['(5±0.1)*(3±0.2)', '(x*sqrt(x)) where x = (12±1)', 'abs(5±0.1)', '(12*m)±(1*m)', 'x := (12*m)±(1*m)', '("rate"*"rate") where "rate" = (12±1)', '1+1', 'a*a'].map((t) => [t, t]),
  ] as const) assert.equal(onceEach(t), want, t);
});
test('ER02 the same line of the history twice is one source, two lines with the same answer are two', () => {
  const a = ownSpread('12±1', 3), b = ownSpread('12±1', 4);
  assert.equal(a, 'uncertainty(12, 1, 0E3)'); assert.equal(unmarked(a), 'uncertainty(12, 1, 0)'); assert.equal(typedSpread(a), '12±1');
  assert.equal(onceEach('(' + a + ')*(' + a + ')'), '((err1)*(err1)) where err1 = (' + a + ')');
  assert.equal(onceEach('(' + a + ')*(' + b + ')'), '(' + a + ')*(' + b + ')');
});
test('ER03 a variable with an error in it is put in with a name for the error, also one made of another', () => {
  const V = new Map([['a', '(12 m)±(1 m)'], ['p', '3 + 12±1'], ['q', 'p + 1'], ['b', '12±1'], ['c', '5']]);
  useDefined(() => V.keys(), undefined, undefined, (n) => V.get(n) || null);
  try {
    assert.equal(onceEach('a*a'), '((((12*m)+err1*(1*m)))*(((12*m)+err1*(1*m)))) where err1 = (0±1)');
    assert.equal(onceEach('q*p'), '(((3+(err1))+1)*(3+(err1))) where err1 = (12±1)');
    for (const t of ['b*b', 'c*c', 'b*c']) assert.equal(onceEach(t), t); // (b is a number for the engine)
    assert.equal(spread('3*a'), true); assert.equal(spread('3*c'), false); // (3a had no answer: "lost its digits")
  } finally { useDefined(null); }
});
test('ER04 the width of a determinant and of |…| as the engine has them is said to be wide', () => {
  assert.equal(isWide('det([1±0.1, 2; 3, 4])', true), false); assert.equal(isWide('det([1±0.1, 2; 3, 4])', false), true); // (worked out by its steps, ER-21: the width is right then)
 assert.equal(isWide('det([1, 2; 3, 4])', false), false);
  assert.equal(isWide('abs((5±1)-(5±0.1))', false), true); assert.equal(isWide('abs((5±1)-(5±0.1))', true), false); assert.equal(isWide('abs(5±1)', false), false);
});
test('ER05 a line keeps six digits of the width of its answer, not the two shown', () => {
  for (const [mid, far, lo, hi, want] of [['1.67', '0.12', '1.550663261012105', '1.782670072321228', '1.666667±0.116003'], ['12.0', '1.0', '11.000000000', '13.00000000', '12±1'], ['−1.67', '0.12', '−1.782670072321228', '−1.550663261012105', '−1.666667±0.116003'],
    ['3.33E−15', '0.24E−15', '3.10132652202421E−15', '3.5653401446424567E−15', '3.333333E−15±0.232007E−15'], ['41.6', '1.0', '40639.99999999999999999999', '42640.00000000000000000000', '41.64±1'], ['32.9', '1.6', '31255.0', '34545.0', '32.9±1.645'], ['90.3', '1.8', '5306.7', '5523.3', '90.25±1.805'], ['1.50', '0.10', '5040', '5760', '1.5±0.1'], ['1.67', '0.12', '2.0', '2.2', ''], ['1.67', '0.12', '1.0', '1.0', '']] as const) assert.equal(spreadOf(mid, far, [lo, hi]), want, mid + '±' + far);
  assert.deepEqual(answered('1.67±0.12 m', 'interval(1.550663261012105, 1.782670072321228) m', { approx: true, result: '1.67±0.12 m' }), { input: '1.666667±0.116003 m' });
  assert.equal(notLost('5.000±0.010 m', '5.0 m', 10, 'interval(4.99, 5.01) m'), '5.000±0.010 m');
  // (base 16: the engine's decimal form of 0x200.0±0x1.0 is 5.1E2, and M+ of 512±1 was 510±5)
  assert.equal(notLost('0x200.0±0x1.0', '5.1E2', 16, 'interval(511, 513)'), '512±1'); assert.equal(notLost('0x1.800±0x0.014 × km', '1.5 km', 16, 'interval(1495, 1505) m'), '1.5±0.005 km'); assert.equal(notLost('0x200', '512', 16, ''), '512');
  assert.equal(oneSpread('0.09 + 0.0±2.0i'), ''); assert.equal(oneSpread('5 ft + 3.0±0.1 in'), ''); assert.equal(oneSpread('1.67±0.12 m²'), '1 m²'); assert.equal(oneSpread('1.67±0.12 kg·m²·s^−2'), '1 kg·m²·s^−2'); assert.equal(oneSpread('5.1E2', '0x200.0±0x1.0'), '1'); assert.equal(oneSpread('1.5 km', '0x1.800±0x0.014 × km'), '1 km'); assert.equal(oneSpread('1.5 km'), ''); assert.equal(spreadBack('1.5 km', 'interval(2, 3) m'), '');
});
test('ER06 the form of the engine that lost one error of two is not used', () => {
  assert.equal(widthLost('10.00±0.20 + 6.00±0.40i', '10 + 6.00±0.40i', 10), true); assert.equal(widthLost('5.00±0.10 + 3.00±0.20i', '5.00±0.10 + 3.00±0.20i', 10), false); assert.equal(widthLost('x² ≈ 225±30', '225±30', 10), false);
  assert.deepEqual(solutions('x ≈ 2.000±0.025 or x ≈ −2.000±0.025', 'x = 2 or x = −2', 10, 15), { input: '[2.000±0.025  −2.000±0.025]' });
});
test('ER07 ± after a unit of several parts is of the value, and a value ± after ÷ is one', () => {
  for (const [t, want] of [['5 N·m ± 0.1 N·m', '((5*N)*m)±((0.1*N)*m)'], ['5N*m±0.1N*m', '((5*N)*m)±((0.1*N)*m)'], ['5 W/(m·K) ± 2%', 'uncertainty((5*W)/(m*K), 2/100)'], ['2×5 N·m ± 1 N·m', '2*(((5*N)*m)±((1*N)*m))'], ['2 m × 3 m ± 1 m', '(2*m)*((3*m)±(1*m))'],
    ['100 km ÷ 60±5 km/h', '(100*km)/(((60±5)*km)/h)'], ['100 km ÷ 60 km/h ± 5 km/h', '(100*km)/(((60*km)/h)±((5*km)/h))'], ['10 J ÷ 2±0.1 N·m', '(10*J)/(((2±0.1)*N)*m)'], ['100 km ÷ (60±5) km/h', '(100*km)/(((60±5)*km)/h)'], ['1/2±0.1', '1/(2±0.1)']] as const) assert.equal(sent(t), want, t);
});
test('ER08 a value with a unit ± a number alone is asked about: so much of the unit, or per cent', () => {
  for (const [t, want] of [['5 kg ± 0.1', 'refused 5 kg ± 0.1 kg | 5 kg ± 0.1%'], ['5 m/s ± 0.1', 'refused 5 m/s ± 0.1 m/s | 5 m/s ± 0.1%'], ['1 h 30 min ± 5', 'refused 1 h 30 min ± 5 min | 1 h 30 min ± 5%'], ['5 kg·m ± 1', 'refused 5 kg·m ± 1 kg·m | 5 kg·m ± 1%']] as const) assert.equal(sent(t), want, t);
  for (const t of ['5 ± 0.1', '2π ± 0.1', '5 kg ± 1%', 'x ± 1']) assert.ok(!sent(t).startsWith('refused'), t);
});
test('ER09 a value given to a name is kept with its errors as one source', () => {
  const a = ownSpread('12±1', 3);
  assert.equal(onceEach('vol = (' + a + ')*(' + a + ')'), 'save(((err1)*(err1)), "vol", "Temporary", "", 1) where err1 = (' + a + ')');
  assert.equal(onceEach('vol = 12±1'), 'vol = 12±1');
});
test('ER10 the names of the user as they were typed, also before a small figure and after a number', () => {
  for (const [t, want] of [['t__v² ≈ 144±24', 't² ≈ 144±24'], ['4.4±3.2t__v', '4.4±3.2t'], ['m__v × a__v', 'm × a'], ['x2t__v', 'x2t'], ['t__v2', 't__v2'], ['len__v³ + 1', 'len³ + 1']] as const) assert.equal(ownTyped(t), want, t);
});
test('ER11 the answer is shown without the names of the errors, and what was read as it was typed', () => {
  for (const [t, r, want] of [['a*a+a', 'x + xx ≈ 240±31', '240±31'], ['x^2 = a', 'x ≈ 2.0±0.1 or x ≈ −2.0±0.1', 'x ≈ 2.0±0.1 or x ≈ −2.0±0.1'], ['x*2 = a', 'x ≈ 2.0±0.1', 'x ≈ 2.0±0.1'], ['a*a', '144±24 m²', '144±24 m²']] as const) assert.equal(shown({ result: r, parsed: 'err1 × err1' }, 'a × a', t).result, want);
  assert.deepEqual(shown({ result: 'xx ≈ 1±1', parsed: 'err1 × err1', approx: false }, 'a × a', 'a*a'), { result: '1±1', parsed: 'a × a', approx: true });
  assert.equal(shown({ result: '144±24', parsed: 'save(err1 × err1, "v", "Temporary", "", 1)' }, '', 'v = a*a').parsed, 'save(err1 × err1, "v", "Temporary", "", 1)');
});
test('ER12 the value of a name in the calculation notes: its error is the same one wherever the name is put in', () => {
  const w = marked('12 m ± 1 m', 'w'), v = marked('12 m ± 1 m', 'v');
  assert.match(w, /^uncertainty\(12 m, 1 m, 0E\d+\)$/); assert.notEqual(w, v); assert.equal(marked(w, 'q'), w); assert.equal(marked('1200 × 3', 'w'), '1200 × 3');
  assert.match(marked('(5±10%)/(3±0.2)', 'q'), /^\(uncertainty\(5, \(5\)\*\(10\/100\), 0E\d+\)\)\/\(uncertainty\(3, 0\.2, 0E\d+\)\)$/);
  const e = sent('(' + w + ')·(' + w + ')'); assert.match(unmarked(onceEach(e)), /^\(\(\(\(12\*m\)\+err1\*\(1\*m\)\)\)\*\(\(\(12\*m\)\+err1\*\(1\*m\)\)\)\) where err1 = \(0±1\)$/, onceEach(e));
  assert.equal(onceEach(sent('(' + w + ')·(' + v + ')')).includes('err'), false);
  assert.match(sent('(' + w + ')/2 m'), /\/\(2\*m\)$/); // (by the 2 m, as 12 m ± 1 m / 2 m)
});
