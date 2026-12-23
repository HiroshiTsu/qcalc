// QalcCore.asks: what the page asks about an expression (2.2.1, S5 of handoff/plan/one-parser-221.md)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angled, asked, bitwise, calls, giacKind, integral, notices, uses } from '../src/asks.ts';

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
  assert.deepEqual([...N('foo(3) + 2sni²(x) + km²(3)').calls], [['foo', true], ['sni', false], ['km', false]]); assert.equal(N('ln x').calls.size, 0);
});
test('AS-n a name is asked for only when it is written as one: ₅C₂, ₃H₂, |x| and ∑ are none', () => {
  for (const t of ['₅C₂', '₅P₂ + 1', '₃H₂', '5 nCr 2', '|x|', '∑(k, 1, 3, k)', '⌊2.5⌋']) assert.equal(notices(t)!.calls.size, 0, t);
  assert.deepEqual([...notices('foo(3) + ₅C₂')!.calls], [['foo', true]]);
});
