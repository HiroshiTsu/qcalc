// Unit tests of core/src/vars.ts (node --test): where the variable stands in an expression, and which argument of a call is it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placesOf, uses, put, putAll, definitionTyped, definitionOf } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';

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
