// Unit tests of core/src/vars.ts (node --test): where the variable stands in an expression, and which argument of a call is it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placesOf, uses, put, putAll, variableIn, readCalls, apart, lettersRead, inCalls, definitionTyped } from '../src/vars.ts';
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
test('VA06 an argument that is a variable', () => {
  for (const [a, v, unknown] of [['x', 'x', false], [' t ', 't', false], ['\\e', 'e', true], ['θ', 'θ', false], ['x_1', 'x_1', false], ['rate', 'rate', false], ['C', 'C', false]] as const) assert.deepEqual(variableIn(a), { v, unknown }, a);
  for (const a of ['e', 'i', 'π', '0', '2x', 'pi', '∞', 'ln', 'mod', 'x²', 'undefined', '', undefined, 'x + 1', 'ans', '日']) assert.equal(variableIn(a), null, String(a));
});
const CALLS: [string, string][] = [
  ['integrate(2x, x)', 'integrate(2x)'], ['integrate(x², x)', 'integrate(x²)'], ['integrate(t², t)', 'integrate(\\t², undefined, undefined, \\t)'], ['integrate(5, x)', 'integrate(5, undefined, undefined, x)'],
  ['integrate(y², x)', 'integrate(y², undefined, undefined, x)'], ['integrate(foo², foo)', 'integrate("foo"², undefined, undefined, "foo")'], ['integrate(x, foo)', 'integrate(x, undefined, undefined, "foo")'], ['integrate(2x, 1)', 'integrate(2x, 1)'],
  ['integrate(2x, x, 0, 3)', 'integrate(2x, 0, 3, x)'], ['integrate(2t, 0, 3, t)', 'integrate(2\\t, 0, 3, \\t)'], ['integrate(2x, a, 3)', 'integrate(2x, a, 3)'], ['integrate(x a, a, 1, x)', 'integrate(x a, a, 1, x)'],
  ['integrate(a t, a, b, t)', 'integrate(a \\t, a, b, \\t)'], ['integrate(\\t a, a, 1, \\t)', 'integrate(\\t a, a, 1, \\t)'], ['integrate(x², x, 0, 3, 1)', 'integrate(x², x, 0, 3, 1)'],
  ['sum(k n, k, 1, n)', 'sum(\\k n, 1, n, \\k)'], ['sum(5, k, 1, n)', 'sum(5, 1, n, \\k)'], ['sum(n², a, 3, n)', 'sum(\\n², a, 3, \\n)'], ['product(x², 1, 4, x)', 'product(x², 1, 4, x)'], ['sum(x n, x, 1, n)', 'sum(x n, 1, n, x)'],
  ['limit(sin(t)/t, t, 0)', 'limit(sin(\\t)/\\t, 0, \\t)'], ['limit(1/t, t, 0, 1)', 'limit(1/\\t, 0, \\t, 1)'], ['limit(1/t, 0, t, 1)', 'limit(1/\\t, 0, \\t, 1)'], ['limit(2y, 1)', 'limit(2y, 1, y)'], ['limit(\\θ², 1)', 'limit(\\θ², 1, \\θ)'], ['limit(2x, 1)', 'limit(2x, 1)'], ['limit(5, 1)', 'limit(5, 1)'],
  ['diff(t², t)', 'diff(\\t², \\t)'], ['diff(t^2, t, 1, 3)', 'diff(\\t^2, \\t, 1, 3)'], ['diff(x², x)', 'diff(x², x)'], ['solve(t² = 4, t)', 'solve(\\t² = 4, \\t)'], ['newtonsolve(t²=2, 1, t)', 'newtonsolve(\\t²=2, 1, \\t)'], ['romberg(t², 1, 2, 6, 20, t)', 'romberg(\\t², 1, 2, 6, 20, \\t)'],
  ['replace(kln(k), k, 2)', 'replace(\\kln(\\k), \\k, 2)'], ['replace(x, a, 2)', 'replace(x, a, 2)'], ['multisolve([t+s=3, t-s=1],[t, s])', 'multisolve([\\t+\\s=3, \\t-\\s=1],[\\t, \\s])'], ['multisolve([1],[2])', 'multisolve([1],[2])'], ['solve2(t+s=3, t-s=1, t, s)', 'solve2(\\t+\\s=3, \\t-\\s=1, \\t, \\s)'],
  ['integrate(diff(t², t), t, 0, 1)', 'integrate(diff(\\t², \\t), 0, 1, \\t)'], ['diff(sum(k t, k, 1, 3), t)', 'diff(sum(\\k \\t, 1, 3, \\k), \\t)'], ['xdiff(t², t)', 'xdiff(\\t², \\t)'], ['xdiffs(t², t)', 'xdiffs(t², t)'], ['\\diff(t², t)', '\\diff(t², t)'], ['integrate(2x, x', 'integrate(2x'],
  ['kln(k) where k = 2', '\\kln(\\k) where \\k = 2'], ['k t where k = 2 and t = 3', '\\k \\t where \\k = 2 and \\t = 3'], ['k t where k = 2, t = 3', '\\k \\t where \\k = 2, \\t = 3'], ['x²y where y = 2', 'x²y where y = 2'], ['x + 1 where k = 2', 'x + 1 where k = 2'], ['nowhere k', 'nowhere k'],
  ['\\s + diff(t², t)', '\\s + diff(\\t², \\t)'], ['∫(2x, x)', 'integrate(2x)'], ['integral(2x, x)', 'integrate(2x)'], ['∫(2, x)', 'integrate(2, undefined, undefined, x)'], ['∫ (2x, x)', 'integrate(2x)'], ['Integral  (2x, x)', 'integrate(2x)'], ['∫ (2x)', 'integrate(2x)'], ['∫(t^2, 1, 3, t)', 'integrate(\\t^2, 1, 3, \\t)'], ['2∫(2x)', '2integrate(2x)'], ['k∫(2x)', 'k integrate(2x)'], ['Integrate(2x, x)', 'integrate(2x)'],
  ['derivative(t², t)', 'diff(\\t², \\t)'], ['Σ(k², k, 1, 4)', 'sum(\\k², 1, 4, \\k)'], ['Π(k, 1, 4, k)', 'product(\\k, 1, 4, \\k)'], ['π(x + 1, x)', 'π(x + 1, x)'], ['montecarlo(t², 0, 1, 100, t)', 'montecarlo(\\t², 0, 1, 100, \\t)'],
  ['for(1, k, k < 5, k + 1, 0, s + k, s)', 'for(1, \\k, \\k < 5, \\k + 1, 0, \\s + \\k, \\s)'], ['foreach([1 2], 0, s + t, s, t)', 'foreach([1 2], 0, \\s + \\t, \\s, \\t)'], ['select([1 2], t > 1, t)', 'select([1 2], \\t > 1, \\t)'], ['process(t², t, [1 2])', 'process(\\t², \\t, [1 2])'],
  ['while(t < 5, 1, t + 1, t)', 'while(\\t < 5, 1, \\t + 1, \\t)'], ['multilimit(t + s, [t s], [1 2])', 'multilimit(\\t + \\s, [\\t \\s], [1 2])'], ['bernoulli(3, t)', 'bernoulli(3, \\t)'], ['myselect(1, t)', 'myselect(1, t)'],
  ['integrate(2x; x)', 'integrate(2x)'], ['sum(k²; k; 1; 4)', 'sum(\\k², 1, 4, \\k)'], ['integrate(2x, x, 3)', 'integrate(2x, x, 3)'], ['e x where e = 2', 'e x where e = 2'],
  ['diff(5, rate)', 'diff(5, "rate")'], ['integrate(a t, a, 1, t) where t = 2', 'integrate(\\a \\t, 1, \\t, \\a) where \\t = 2'],
  ['max([1, 2], (3, 4))', 'max([1, 2], (3, 4))']];
test('VA07 the calls', () => { for (const [s, want] of CALLS) { assert.equal(readCalls(s).expr, want, s); assert.equal(readCalls(want).expr, want, 'read once more: ' + want); } });
test('VA11 a function of the user\'s with such a name is its own', () => { useDefined(() => ['integral', 'mydiff']); try { for (const t of ['integral(2x, x)', 'mydiff(t², t)']) assert.equal(readCalls(t).expr, t); } finally { useDefined(null); } });
test('VA14 a sum or a product to ∞', () => {
  for (const t of ['sum(1/k², k, 1, ∞)', '2 + product(k, 1, infinity, k)', '∑(sum(k, k, 1, +∞), 1, 2)']) assert.equal(readCalls(t).endless, true, t);
  for (const t of ['sum(k, k, 1, 4)', 'integrate(1/x², x, 1, ∞)', 'sum(∞, 1, 2)', '∞', 'sum(k, k, ∞, 2)']) assert.equal(readCalls(t).endless, false, t);
});
test('VA15 a long run of calls, closed or not, in a time that grows with the length', () => {
  const at = (u: string, n: number): number => { const t = u.repeat(Math.ceil(n / u.length)), t0 = performance.now(); readCalls(t); return performance.now() - t0; };
  for (const u of ['diff(', '∏(', 'sum(k, k, 1, 2) + ', 'diff(x, x) ', 'where ']) assert.ok(at(u, 50000) < 1500, u);
});
test('VA08 what was put in another order is said, not an indefinite integral', () => {
  assert.deepEqual(readCalls('sum(k², k, 1, 4) + limit(1/x, x, 2)').read, ['limit', 'sum']);
  for (const s of ['integrate(2x, x)', 'sum(k², 1, 4, k)', 'diff(t², t)', 'solve2(t=1, s=2, t, s)']) assert.deepEqual(readCalls(s).read, [], s);
});
test('VA09 y and z before a function', () => {
  for (const [s, want] of [['yln(y)', 'y ln(y)'], ['2zsin z', '2z sin z'], ['xyln(y)', 'xy ln(y)'], ['ymax(1, 2)', 'y max(1, 2)'], ['yln²(y)', 'y ln²(y)'], ['yasin(y)', 'y asin(y)'], ['ypowmod(2, 3, 5)', 'y powmod(2, 3, 5)']]) assert.equal(apart(s), want, s);
  for (const s of ['xln(x)', 'zcos(z)', 'y ln(y)', 'yl', '\\yln(2)', 'ymax', 'polylog(1, 2)', 'kyln(2)', '2 + 3']) assert.equal(apart(s), s, s);
});
test('VA10 200,000 digits, in time', () => {
  const d = '7'.repeat(200000), t0 = Date.now();
  assert.equal(readCalls(d).expr, d); assert.equal(apart(d + ' × y'), d + ' × y'); assert.equal(readCalls('integrate(' + d + 'x, x)').expr, 'integrate(' + d + 'x)');
  assert.ok(Date.now() - t0 < 2000, (Date.now() - t0) + ' ms');
});
const read = (s: string, except?: string): string => lettersRead(s, except).map((r) => r.c + ':' + r.as).join(' ');
test('VA12 the letters read as units, constants and prefixes, wherever they stand', () => {
  for (const [s, want] of [['a x', 'a:unit'], ['2a x', 'a:unit'], ['ax', 'a:unit'], ['a(x+1)', 'a:unit'], ['a²x', 'a:unit'], ['x+2a', 'a:unit'], ['πa', 'a:unit'], ['a x + b', 'a:unit b:unit'], ['bh', 'b:unit h:unit'], ['cx', 'c:constant'], ['2G', 'G:constant'], ['aln x', 'a:unit'],
    ['2k x', 'k:prefix'], ['2 kx', 'k:prefix'], ['2M²', 'M:prefix'], ['k x', ''], ['x2k', ''], ['2x k', ''], ['a x + a', 'a:unit'], ['\\t a', 'a:unit'], ['\\ta', 'a:unit'], ['2\\k', ''], ['"a" + x', ''],
    ['3 kg', ''], ['2 mm', ''], ['30 °C', ''], ['30 °F', ''], ['amax(x, 1)', 'a:unit'], ['abxy', 'a:unit b:unit'], ['lx', ''], ['sin(x)', ''], ['log(x)', ''], ['e^x', ''], ['i + n', ''], ['a1', ''], ['abcde', ''], ['xyz', ''], ['undefined', ''], ['0x1C', '']] as const) assert.equal(read(s), want, s);
  assert.equal(read('t a', 't'), 'a:unit'); assert.equal(read('t a'), 't:unit a:unit');
  useDefined(() => ['a']); try { assert.equal(read('a x + b'), 'b:unit'); } finally { useDefined(null); }
});
test('VA13 what stands in the calls that take a variable', () => {
  assert.equal(inCalls('5 m + integrate(a x, x) + ∫(sum(b, 1, 2), 1)'), 'a x, x; sum(b, 1, 2), 1'); assert.equal(inCalls('sin(a) + max(1, b)'), ''); assert.equal(inCalls('diff(a x'), 'a x');
  useDefined(() => ['integral']); try { assert.equal(inCalls('integral(a)'), ''); } finally { useDefined(null); }
});
test('VA16 the arguments of a function being defined are unknowns, in it and in its body (NG-32)', () => {
  for (const [s, want] of [
    ['p(r) := r^2 + r!', 'p(\\r) := \\r^2 + \\r!'], ['f(p, q) := p q + pq+2q²', 'f(\\p, \\q) := \\p \\q + \\p\\q+2\\q²'], ['f(k) := 3k²+km', 'f(\\k) := 3\\k²+km'], ['f(rate) := 2rate+1', 'f("rate") := 2"rate"+1'],
    ['f(p;q;r;s;a) := p+a', 'f("p_";"q_";"r_";"s_";"a_") := "p_"+"a_"'], ['f(p) := p + q where q = 2p', 'f(\\p) := \\p + \\q where \\q = 2\\p'],
    ['f(p,q,r) := p r', 'f(\\p,\\q,\\r) := \\p \\r'], ['f(x) := 2x+p', 'f(x) := 2x+p'], ['f(e) := e²', 'f(e) := e²'], ['f() := 2p', 'f() := 2p'], ['f(p) = 2p', 'f(p) = 2p'], ['p := 2p', 'p := 2p']]) {
    const r = readCalls(s).expr;
    assert.equal(r, want, s);
    if (!r.includes('"')) assert.equal(readCalls(r).expr, r, 'twice: ' + s);
  }
});
test('VA17 the function as it was typed, from what the engine writes', () => {
  assert.deepEqual(definitionTyped('f(\\p, x)', "'p'² + (x × 'q')"), { sig: 'f(p, x)', expr: "p² + (x × 'q')" });
  assert.deepEqual(definitionTyped('f("rate","a_")', '2 × "rate" + \'a_\''), { sig: 'f(rate,a)', expr: '2 × rate + a' });
});
