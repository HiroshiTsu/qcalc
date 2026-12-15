// QCalc core: the calculations of the shopping tools "Price: discount and tax" and "Split the bill" (refactor/pilot-price-split,
// 12-15). Moved out of app.js (openPriceTool, openSplitTool, splitExact) as they were: the same numbers and expressions. The words,
// the digits shown and the history stay in app.js; the money's decimals are passed in (the core does not read the settings).
import { exactDec, roundExact, unitsValue, decOf, exprIn, exprNum } from './numbers.ts';
import type { Fraction, RoundMode } from './numbers.ts';

/** What the core needs to know of the money: the decimals of its smallest unit (JPY 0, USD 2). */
export type Money = { readonly dec: number };

/** The step of money as a number (0.01 for 2 decimals, 1 for none). */
export function moneyStep(money: Money): number { return Math.pow(10, -money.dec); }
/** The step of money as text ("0.01", "1"). */
export function moneyStepText(money: Money): string { return money.dec ? '0.' + '0'.repeat(money.dec - 1) + '1' : '1'; }
/** The end of an expression rounded in the steps of money (" × 100) / 100", or ")"). */
export function moneyScale(money: Money): string { return money.dec ? ' × ' + Math.pow(10, money.dec) + ') / ' + Math.pow(10, money.dec) : ')'; }
/** The engine's function of a rounding. */
export function roundFn(mode: RoundMode): string { return mode === 'down' ? 'floor' : mode === 'up' ? 'ceil' : 'round'; }

export type PriceInput = { add: boolean; price: number; tax: number; off: number; off2: number; mode: RoundMode };
export type PriceAdded = { add: true; total: number; after: number; tax: number; saved: number; totalExpr: string; afterExpr: string };
export type PriceRemoved = { add: false; before: number; tax: number; beforeExpr: string };

/**
 * The price with its discounts and the tax, worked out exactly (fractions of BigInt) and rounded to the money's unit as chosen.
 * add: the price is before tax (the discounts taken first, then the tax added); else it is with tax (the price before tax found).
 * null when a number is not a plain decimal.
 */
export function price(q: PriceInput, money: Money): PriceAdded | PriceRemoved | null {
  const u = moneyStep(money), fn = roundFn(q.mode), m = q.mode, scale = moneyScale(money);
  const P = exactDec(q.price), T = exactDec(q.tax), O = exactDec(q.off), O2 = exactDec(q.off2);
  if (!P || !T || !O || !O2) return null;
  const mul = (a: Fraction, b: Fraction): Fraction => [a[0] * b[0], a[1] * b[1]];
  const less = (p: Fraction): Fraction => [100n * p[1] - p[0], 100n * p[1]];
  const more = (p: Fraction): Fraction => [100n * p[1] + p[0], 100n * p[1]];
  if (q.add) {
    const afterF = mul(mul(P, less(O)), less(O2)), after = roundExact(afterF, m, u), total = roundExact(mul(afterF, more(T)), m, u);
    const disc = `${exprIn(q.price)}${q.off ? ` × (1 − ${exprIn(q.off)}%)` : ''}${q.off2 ? ` × (1 − ${exprIn(q.off2)}%)` : ''}`;
    return { add: true, total: total.v, after: after.v, tax: unitsValue(total.r - after.r, u), saved: unitsValue(roundExact(mul(P, more(T)), m, u).r - total.r, u),
      totalExpr: `${fn}(${disc} × (1 + ${exprIn(q.tax)}%)${scale}`, afterExpr: `${fn}(${disc}${scale}` };
  }
  const before = roundExact([P[0] * 100n * T[1], P[1] * (100n * T[1] + T[0])], m, u), whole = roundExact(P, 'near', u);
  return { add: false, before: before.v, tax: q.price === whole.v ? unitsValue(whole.r - before.r, u) : q.price - before.v,
    beforeExpr: `${fn}(${exprIn(q.price)} / (1 + ${exprIn(q.tax)}%)${scale}` };
}

export type SplitShares = { up: number; down: number; over: number; short: number; upExpr: string; downExpr: string };

/** Each person's share of total t among n people, rounded up and down to steps of u. */
export function split(t: number, n: number, u: number): SplitShares {
  const up = Math.ceil(t / n / u - 1e-9) * u, down = Math.floor(t / n / u + 1e-9) * u;
  return { up, down, over: up * n - t, short: t - down * n,
    upExpr: `ceil(${exprNum(t)} / ${exprNum(n)} / ${exprNum(u)}) × ${exprNum(u)}`, downExpr: `floor(${exprNum(t)} / ${exprNum(n)} / ${exprNum(u)}) × ${exprNum(u)}` };
}

export type ExactShares = { total: bigint; share: bigint; more: bigint; people: bigint };

/**
 * The shares that add up to the total exactly, in the smallest unit of the money: the total in that unit (BigInt) divided by the
 * people, the remainder (more) paying one unit more. txt: the decimal as typed (boxNum's text); else t. null when the total is not a
 * whole number of that unit, or the people are not a whole number of 1 or more.
 */
export function splitExact(t: number, n: number, txt: unknown, money: Money): ExactShares | null {
  const D = money.dec, d = decOf(txt !== undefined && txt !== null && txt !== '' ? txt : t);
  if (!d || d.m < 0n || !Number.isSafeInteger(n) || n < 1) return null;
  const k = d.e + D;
  if (k < 0 && d.m % (10n ** BigInt(-k)) !== 0n) return null;
  const big = k >= 0 ? d.m * 10n ** BigInt(k) : d.m / 10n ** BigInt(-k), N = BigInt(n);
  return { total: big, share: big / N, more: big % N, people: N };
}

/** An amount of whole units of the money written out in the engine's form ("3334", "33.34"). */
export function unitsText(a: bigint, money: Money): string {
  const D = money.dec, U = 10n ** BigInt(D);
  return D ? (a / U) + '.' + String(a % U).padStart(D, '0') : String(a);
}
