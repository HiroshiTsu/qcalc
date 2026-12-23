// Unit tests of core/src/real.ts (node --test): the numbers of the tools, and no value (D-146, NG-116, NG-122).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NONE, isNone, lift, add, sub, mul, neg, div, pow, whole, gcd, lcm, compare, not, all, some, alike, need, ratio, shown, isNoValue, noValue, bisect, newton, type Real, type Truth } from '../src/real.ts';

const eq = (a: unknown, b: unknown, what?: string): void => assert.equal(a, b, what);
test('RL01 no value is no number, not 0, not false; what is worked out from it has none', () => {
  eq(isNone(NONE), true); assert.deepEqual(NONE, { none: true }); eq(isNoValue(new Error('x')), false); eq(isNoValue(null), false); eq(noValue().at, undefined); for (const v of [NaN, null, undefined, 0, false, '', { none: true }]) eq(isNone(v), false);
  for (const f of [add, sub, mul, div, pow] as ((a: Real, b: Real) => Real)[]) { eq(f(NONE, 0), NONE); eq(f(0, NONE), NONE); }
  eq(neg(NONE), NONE); eq(neg(3), -3); eq(add(2, 3), 5); eq(sub(2, 3), -1); eq(mul(2, 3), 6); eq(div(6, 3), 2); eq(pow(2, 3), 8);
});
test('RL02 where a function gives no number or, from finite numbers, ∞, it has no value; what is too large is ∞', () => {
  const ln = lift(Math.log), exp = lift(Math.exp, true);
  eq(ln(-1), NONE); eq(ln(0), NONE); eq(ln(1), 0); eq(ln(Infinity), Infinity); eq(exp(1000), Infinity); eq(div(1, add(1, exp(1000))), 0); eq(lift(Math.cos)(Infinity), NONE);
  eq(div(1, 0), NONE); eq(div(0, 0), NONE); eq(div(1, 1e-320), Infinity); eq(pow(0, -1), NONE); eq(pow(0, 0), 1); eq(pow(NONE, 0), NONE); eq(pow(0, 2), 0); eq(pow(-8, 0.5), NONE); eq(pow(10, 400), Infinity); eq(pow(-2, -1), -0.5);
  eq(sub(Infinity, Infinity), NONE); eq(mul(1e200, 1e200), Infinity); eq(add(1e308, 1e308), Infinity); eq(sub(-1e308, 1e308), -Infinity); eq(neg(Infinity), -Infinity);
});
test('RL03 gcd and lcm of whole numbers, but for the last digits of the computer\'s numbers', () => {
  eq(whole(3311.9999999999995), 3312); eq(whole(2.5), NONE); eq(whole(1e-20), NONE); eq(whole(0), 0); eq(whole(-3), -3); eq(whole(1.000000000000002), NONE);
  eq(lcm(2.5, 2, 2), NONE); eq(lcm(4, 6, 2), 12); eq(lcm(0, 5), 0); eq(lcm(5, 0), 0); eq(lcm(-4, 6), 12); eq(lcm(3311.9999999999995, 2, 2), 3312); eq(lcm(1e200, 1e200 + 1e185), Infinity);
  eq(gcd(12, 8), 4); eq(gcd(-12), 12); eq(gcd(2.5), NONE); eq(gcd(12, 18, 27), 3); eq(gcd(0, 0), 0); eq(lcm(0, 0), 0); eq(gcd(NONE, 2), NONE);
});
test('RL04 a comparison with no value is neither true nor false, and so is what is made from it, unless the rest settles it', () => {
  const T = () => true, F = () => false, N = (): Truth => NONE, less = (a: number, b: number): boolean => a < b;
  eq(compare(1, 2, less), true); eq(compare(2, 1, less), false); eq(compare(NONE, 2, less), NONE); eq(compare(1, NONE, less), NONE);
  eq(not(true), false); eq(not(false), true); eq(not(NONE), NONE);
  eq(all([]), true); eq(all([T, T]), true); eq(all([T, F]), false); eq(all([N, F]), false); eq(all([N, T]), NONE); eq(all([T, N]), NONE);
  eq(some([]), false); eq(some([F, F]), false); eq(some([F, T]), true); eq(some([N, T]), true); eq(some([N, F]), NONE); eq(some([F, N]), NONE);
  let asked = 0; const count = (v: Truth) => () => { asked++; return v; };
  all([count(false), count(true)]); some([count(true), count(true)]); eq(asked, 2);
  eq(alike(true, true), true); eq(alike(false, true), false); eq(alike(false, false), true); eq(alike(NONE, true), NONE); eq(alike(true, NONE), NONE);
});
test('RL05 a number is needed, or a share shown', () => {
  eq(need(3), 3); for (const [v, at] of [[NONE, 2], [NaN, 2], [Infinity, undefined], [-Infinity, undefined]] as const) assert.throws(() => need(v, 2), (e: unknown) => isNoValue(e) && (e as { at?: number }).at === at);
  eq(ratio(1, 4), 0.25); eq(ratio(0, 0), NONE); eq(shown(0.25, String), '0.25'); eq(shown(NONE, String), '—'); eq(shown(Infinity, String), '—'); eq(shown(0, String), '0');
});
const near = (a: number, b: number, d: number): void => assert.ok(Math.abs(a - b) <= d, a + ' for ' + b);
test('RL06 bisection: a root, also at an end, a steep one and that of a cube root; no root where the sign changes by a jump or a pole', () => {
  for (const [f, a, b, x] of [[(q: number) => q * q - 2, 0, 2, Math.SQRT2], [(q: number) => q, 0, 1, 0], [(q: number) => q, -1, 0, 0], [(q: number) => q, -1, 1, 0], [(q: number) => 1e9 * (q - 0.3), 0, 1, 0.3], [(q: number) => Math.cbrt(q - 0.3), 0, 1, 0.3], [(q: number) => 2 - Math.exp(q), 0, 50, Math.LN2]] as [(q: number) => number, number, number, number][]) {
    const r = bisect(f, a, b, 1e-10); eq(r.k, 'root', String(f)); if (r.k === 'root') near(r.x, x, 1e-10);
  }
  for (const [f, a, b, x] of [[(q: number) => div(1, q), -1, 2, 0], [Math.tan, 1, 2, Math.PI / 2], [(q: number) => Math.floor(q) - 0.5, 0, 3, 1]] as [(q: number) => Real, number, number, number][]) for (const tol of [1e-10, 0.1]) {
    const r = bisect(f, a, b, tol); eq(r.k, 'jump', String(f)); if (r.k === 'jump') near(r.x, x, tol);
  }
  // (how small f must be beside its values at the ends: a thousandth of the larger)
  for (const [low, high, k] of [[-1, 0.001, 'root'], [-1, 0.0011, 'jump'], [-10, 0.005, 'root'], [-0.0009, 1, 'root'], [-10, 0.02, 'jump']] as [number, number, string][]) eq(bisect((q) => (q < 1 ? low : high), 0, 3, 0.1).k, k, low + ' ' + high);
  eq(bisect((q) => q * q - 2, 0, 2, 1).k, 'root'); const wide = bisect((q) => q - 0.9, 0, 4, 2); eq(wide.k !== 'same' && wide.steps.length, 2);
  const s = bisect((q) => q + 1, 0, 1, 0.1); assert.deepEqual(s, { k: 'same', fa: 1, fb: 2 });
  assert.throws(() => bisect((q) => div(1, q), -1, 1, 0.1), (e: unknown) => isNoValue(e) && (e as { at: number }).at === 0);
  const t = bisect((q) => q - 1, 0, 4, 1); assert.deepEqual(t.k !== 'same' && t.steps, [[0, 4, 2, 1], [0, 2, 1, 0]]);
  const w = bisect((q) => q - 0.9, 0, 4, 0.6); assert.deepEqual(w.k !== 'same' && [w.x, w.steps.map((q) => q[2])], [0.5, [2, 1, 0.5]]);
  const u = bisect((q) => q - 1 / 3, -1e300, 1e300, 1e-300); eq(u.k !== 'same' && u.steps.length <= 200, true);
});
test('RL07 Newton: a root and its steps; a flat place, no convergence, and no value are told apart', () => {
  const r = newton((q) => q * q - 2, 1, 1e-10); eq(r.k, 'root'); near(r.x, Math.SQRT2, 1e-12); near(r.steps[0][1], -1, 0); near(r.steps[0][2], 2, 1e-6); near(r.steps[0][3], 1.5, 1e-6); eq(r.steps[1][0], r.steps[0][3]);
  assert.deepEqual(newton(() => 1, 5, 0.1), { k: 'flat', x: 5, steps: [] });
  const far = newton((q) => q * q + 1, 2, 1e-10); eq(far.k, 'far'); eq(far.steps.length, 300);
  eq(newton((q) => (q === 7 ? 1e300 : q * 1e-300), 7, 1e-10).k, 'far');
  assert.throws(() => newton((q) => (q > 0 ? Math.log(q) : NONE), 5, 1e-10), isNoValue);
  for (const side of [1, -1]) assert.throws(() => newton((q) => (Math.sign(q - 5) === side ? NONE : q), 5, 1e-10), (e: unknown) => isNoValue(e) && (e as { at: number }).at === 5 + side * 5e-6);
  const step = r.steps[0][3] - 1; eq(newton((q) => q * q - 2, 1, step).steps.length > 1, true); eq(newton((q) => q * q - 2, 1, step * 1.0001).steps.length, 1);
  near(newton((q) => q - 1e8, 1e8 + 3, 1e-3).x, 1e8, 1e-3);
});
