// QCalc core: the calculations of the shopping tools "Price: discount and tax" and "Split the bill" (refactor/pilot-price-split,
// 12-15). Moved out of app.js (openPriceTool, openSplitTool, splitExact); the words, the digits shown and the history stay in app.js, the
// money's decimals are passed in (the core does not read the settings). (fix/pilot-price-split-reading, 12-15) The numbers come in and go
// out as decimals in the engine's form, worked out exactly: no JavaScript Number, every digit kept (P2, P3 of pilot-price-split.md).
import { exactDec, roundExact, decOf, decText, decAdd, decMul, exprText } from './numbers.ts';
import type { Fraction, RoundMode, Dec } from './numbers.ts';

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

export type PriceInput = { add: boolean; price: string; tax: string; off: string; off2: string; mode: RoundMode };
export type PriceAdded = { add: true; total: string; after: string; tax: string; saved: string; totalExpr: string; afterExpr: string };
export type PriceRemoved = { add: false; before: string; tax: string; beforeExpr: string };

/**
 * The price with its discounts and the tax, worked out exactly (fractions of BigInt) and rounded to the money's unit as chosen.
 * The numbers are decimals in the engine's form ("1500", "19.99"); so are the amounts returned. add: the price is before tax (the
 * discounts taken first, then the tax added); else it is with tax (the price before tax found). null when a number is not a decimal.
 */
export function price(q: PriceInput, money: Money): PriceAdded | PriceRemoved | null {
  const u = moneyStepText(money), fn = roundFn(q.mode), m = q.mode, scale = moneyScale(money);
  const P = exactDec(q.price), T = exactDec(q.tax), O = exactDec(q.off), O2 = exactDec(q.off2);
  if (!P || !T || !O || !O2) return null;
  const mul = (a: Fraction, b: Fraction): Fraction => [a[0] * b[0], a[1] * b[1]];
  const less = (p: Fraction): Fraction => [100n * p[1] - p[0], 100n * p[1]];
  const more = (p: Fraction): Fraction => [100n * p[1] + p[0], 100n * p[1]];
  const units = (r: bigint): string => decText({ m: r, e: -money.dec });
  if (q.add) {
    const afterF = mul(mul(P, less(O)), less(O2)), after = roundExact(afterF, m, u).r, total = roundExact(mul(afterF, more(T)), m, u).r;
    const disc = `${exprText(q.price)}${q.off !== '0' ? ` × (1 − ${exprText(q.off)}%)` : ''}${q.off2 !== '0' ? ` × (1 − ${exprText(q.off2)}%)` : ''}`;
    return { add: true, total: units(total), after: units(after), tax: units(total - after), saved: units(roundExact(mul(P, more(T)), m, u).r - total),
      totalExpr: `${fn}(${disc} × (1 + ${exprText(q.tax)}%)${scale}`, afterExpr: `${fn}(${disc}${scale}` };
  }
  const before = roundExact([P[0] * 100n * T[1], P[1] * (100n * T[1] + T[0])], m, u).r;
  const p = decOf(q.price) as Dec;
  return { add: false, before: units(before), tax: decText(decAdd(p, { m: -before, e: -money.dec })),
    beforeExpr: `${fn}(${exprText(q.price)} / (1 + ${exprText(q.tax)}%)${scale}` };
}

export type SplitShares = { up: string; down: string; over: string; short: string; upExpr: string; downExpr: string };

/**
 * Each person's share of the total t among n people (a whole number), rounded up and down to steps of u, exactly; what is paid too
 * much when everyone pays the share rounded up, and what one person pays more when the others pay it rounded down. Decimals in the
 * engine's form; null when one is not.
 */
export function split(t: string, n: string, u: string): SplitShares | null {
  const T = decOf(t), N = decOf(n), U = decOf(u);
  if (!T || !N || !U || N.e < 0 || N.m < 1n || U.m <= 0n) return null;
  const people: Dec = { m: N.m * 10n ** BigInt(N.e), e: 0 };
  const per = decMul(people, U), e = Math.min(T.e, per.e);
  const x = T.m * 10n ** BigInt(T.e - e), y = per.m * 10n ** BigInt(per.e - e);
  const floor = (a: bigint, b: bigint): bigint => (a >= 0n ? a / b : -((-a + b - 1n) / b));
  const downK = floor(x, y), upK = x % y === 0n ? downK : downK + 1n;
  const up = decMul({ m: upK, e: 0 }, U), down = decMul({ m: downK, e: 0 }, U);
  const nT = exprText(decText(people)), uT = exprText(decText(U)), tT = exprText(decText(T));
  return { up: decText(up), down: decText(down), over: decText(decAdd(decMul(up, people), { m: -T.m, e: T.e })), short: decText(decAdd(T, { m: -decMul(down, people).m, e: down.e })),
    upExpr: `ceil(${tT} / ${nT} / ${uT}) × ${uT}`, downExpr: `floor(${tT} / ${nT} / ${uT}) × ${uT}` };
}

export type ExactShares = { total: bigint; share: bigint; more: bigint; people: bigint };

/**
 * The shares that add up to the total exactly, in the smallest unit of the money: the total in that unit (BigInt) divided by the
 * people, the remainder (more) paying one unit more. t and n: decimals in the engine's form. null when the total is not a whole
 * number of that unit, or the people are not a whole number of 1 or more.
 */
export function splitExact(t: string, n: string, money: Money): ExactShares | null {
  const D = money.dec, d = decOf(t), p = decOf(n);
  if (!d || d.m < 0n || !p || p.e < 0 || p.m < 1n) return null;
  const k = d.e + D;
  if (k < 0 && d.m % (10n ** BigInt(-k)) !== 0n) return null;
  const big = k >= 0 ? d.m * 10n ** BigInt(k) : d.m / 10n ** BigInt(-k), N = p.m * 10n ** BigInt(p.e);
  return { total: big, share: big / N, more: big % N, people: N };
}

/** An amount of whole units of the money written out in the engine's form ("3334", "33.34"). */
export function unitsText(a: bigint, money: Money): string {
  const D = money.dec, U = 10n ** BigInt(D);
  return D ? (a / U) + '.' + String(a % U).padStart(D, '0') : String(a);
}
