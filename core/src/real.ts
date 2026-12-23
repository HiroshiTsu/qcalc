// QCalc core: the numbers that a tool works out itself (f(x) of the numerical tools, the conditions of sets and of ∀ and ∃), and "no value" (2.2.1, D-146).
// Until then no value was NaN, which JavaScript takes as false (lcm(2.5, 2, 2) = 0), as 1 to the power 0, and as "not true" in a comparison, so that ¬ and ≠ made
// it true (6/x ≠ 1 for x = 0): NG-116, NG-122. Here it is NONE, an object, never a number: what is worked out from it is NONE (lift), what is compared with it has no
// truth (compare, not, all …), and a tool that needs a number asks need(), which throws noValue. ±∞ is kept for what is too large (exp(1000), so that 1/(1 + exp(1000)) is 0).
// core/tools/ratchet.mjs (toolNaN) stops a NaN of its own in the scripts of the tools.

/** No value: a division by 0, ln(−1), a pole, lcm of a number that is not whole. */
export type None = { readonly none: true };
export type Real = number | None;
/** Whether something is so: true, false, or no value (a comparison with one that has none). To be asked with === true, === false or isNone. */
export type Truth = boolean | None;

export const NONE: None = Object.freeze({ none: true as const });
export const isNone = (v: unknown): v is None => v === NONE;

/** f of real numbers for Reals: NONE of a NONE; also where f gives no number (√(−1)) or, from finite numbers, ±∞ (ln 0, 1/0), but for the functions that grow so (large). */
export function lift(f: (...x: number[]) => number, large = false): (...x: Real[]) => Real {
  return (...x) => {
    if (x.some(isNone)) return NONE;
    const r = f(...(x as number[]));
    return Number.isFinite(r) || (!Number.isNaN(r) && (large || !(x as number[]).every(Number.isFinite))) ? r : NONE;
  };
}
export const add = lift((a, b) => a + b, true), sub = lift((a, b) => a - b, true), mul = lift((a, b) => a * b, true), neg = lift((a) => -a);
const quotient = lift((a, b) => a / b, true), powered = lift(Math.pow, true);
export const div = (a: Real, b: Real): Real => (b === 0 ? NONE : quotient(a, b));
export const pow = (a: Real, b: Real): Real => (a === 0 && !isNone(b) && b < 0 ? NONE : powered(a, b));

/** The whole number that x is but for the last digits of the computer's numbers (3311.9999999999995), or NONE. */
export const whole = lift((x) => { const r = Math.round(x); return Math.abs(x - r) <= 1e-15 * Math.abs(x) ? r : NaN; }); // num-ok: count (a whole number of the computer's numbers, for gcd and lcm)
const divisor = (a: number, b: number): number => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
const overWhole = (f: (a: number, b: number) => number, from: number) => (...x: Real[]): Real => lift((...w) => w.reduce(f, from), true)(...x.map((v) => whole(v)));
export const gcd = overWhole(divisor, 0);
export const lcm = overWhole((a, b) => Math.abs(a * b) / (divisor(a, b) || 1), 1);

/** Whether f says so of a and b; NONE when one of them has no value. */
export const compare = (a: Real, b: Real, f: (a: number, b: number) => boolean): Truth => (isNone(a) || isNone(b) ? NONE : f(a, b));
export const not = (a: Truth): Truth => (isNone(a) ? NONE : !a);
/** All of them: false when one is false, whatever the others are; else NONE when one is NONE. They are asked in their order, up to a false one. */
export function all(of: Iterable<() => Truth>): Truth { let r: Truth = true; for (const f of of) { const t = f(); if (t === false) return false; if (isNone(t)) r = NONE; } return r; }
/** One of them at least: true when one is true; else NONE when one is NONE. */
export function some(of: Iterable<() => Truth>): Truth { let r: Truth = false; for (const f of of) { const t = f(); if (t === true) return true; if (isNone(t)) r = NONE; } return r; }
/** a and b alike (↔); NONE when one is NONE. */
export const alike = (a: Truth, b: Truth): Truth => (isNone(a) || isNone(b) ? NONE : a === b);

/** What need throws, and the writer of numbers of the tools: there is no number. at: the x where f has none. */
export const noValue = (at?: number): Error & { noValue: true; at: number | undefined } => Object.assign(new Error('no value'), { noValue: true as const, at });
export const isNoValue = (e: unknown): boolean => e instanceof Error && (e as { noValue?: boolean }).noValue === true;
/** v as a finite number, or noValue is thrown: with the x where f has none, and without it for what is too large (f is defined there, its number is not one here). */
export function need(v: Real, at?: number): number { if (isNone(v) || Number.isNaN(v)) throw noValue(at); if (!Number.isFinite(v)) throw noValue(); return v; }
/** a / b, or NONE when b is 0: a share, a mean. */
export const ratio = (a: number, b: number): Real => div(a, b);
/** What write says of v, or the sign of no value. */
export const shown = (v: Real, write: (x: number) => string): string => (isNone(v) || !Number.isFinite(v) ? '—' : write(v));

/** A step of bisect: [a, b, the middle, f there]; of newton: [x, f(x), f′(x), the next x]. */
export type Step = readonly [number, number, number, number];
export type Bisected = { readonly k: 'root' | 'jump'; readonly x: number; readonly steps: readonly Step[] } | { readonly k: 'same'; readonly fa: number; readonly fb: number };
/**
 * The root of f between a and b by halving, down to a width of tol. 'same': f(a) and f(b) have one sign. 'jump': the sign changes at x where f jumps or goes to
 * infinity (1/x, tan x, floor(x) − 0.5), which is no root (NG-122): halved on to the last digits, f is near 0 at a root. noValue where f has no value at a middle.
 */
export function bisect(f: (x: number) => Real, a: number, b: number, tol: number): Bisected {
  const at = (x: number): number => need(f(x), x), steps: Step[] = [];
  let fa = at(a), fb = at(b), x = a, there = false;
  const changes = (p: number, q: number): boolean => p === 0 || Math.sign(p) !== Math.sign(q);
  if (!changes(fa, fb)) return { k: 'same', fa, fb };
  const most = Math.max(Math.abs(fa), Math.abs(fb));
  const half = (): number => { x = (a + b) / 2; const fx = at(x); if (changes(fa, fx)) { b = x; fb = fx; } else { a = x; fa = fx; } return fx; };
  while (steps.length !== 200 && !there) { const from = a, to = b, fx = half(); steps.push([from, to, x, fx]); there = fx === 0; if (b - a < tol) break; }
  const root = x;
  for (let k = 0; k !== 200 && !there; k++) there = half() === 0;
  return { k: there || Math.min(Math.abs(fa), Math.abs(fb)) <= 1e-3 * most ? 'root' : 'jump', x: root, steps };
}
export type Stepped = { readonly k: 'root' | 'flat' | 'far'; readonly x: number; readonly steps: readonly Step[] };
/** Newton's method from x, with f′ by a small difference. 'flat': f′ is 0 at x; 'far': it does not converge in 300 steps, or goes to infinity (NG-122). */
export function newton(f: (x: number) => Real, x: number, tol: number): Stepped {
  const steps: Step[] = [];
  while (steps.length !== 300) {
    const at = x, fx = need(f(at), at), h = 1e-6 * Math.max(1, Math.abs(at)), d = (need(f(at + h), at + h) - need(f(at - h), at - h)) / (2 * h);
    if (d === 0) return { k: 'flat', x: at, steps };
    x = at - fx / d; steps.push([at, fx, d, x]);
    if (!Number.isFinite(x)) break;
    if (Math.abs(x - at) < tol) return { k: 'root', x, steps };
  }
  return { k: 'far', x, steps };
}
