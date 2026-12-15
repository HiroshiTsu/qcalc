// QCalc core: the calculations of the shopping tools "Price: discount and tax" and "Split the bill" (refactor/pilot-price-split,
// 12-15). Moved out of app.js (openPriceTool, openSplitTool, splitExact); the words, the digits shown and the history stay in app.js, the
// money's decimals are passed in (the core does not read the settings). (fix/pilot-price-split-reading, 12-15) The numbers come in and go
// out as decimals in the engine's form, worked out exactly: no JavaScript Number, every digit kept (P2, P3 of pilot-price-split.md).
// ((ChatGPT's review of 12-15, QRF-06) the rules of the amounts are kept here, not only by app.js: the money (its decimals a whole number
// from 0 to 4), the people (a whole number from 1), a rate (0 to 100 %, the tax below 100), an amount (a decimal from 0), the step of a
// share (a decimal above 0). Each has a type that only its check gives (toMoney, toPeople, …), and the calculations take those types.
import { exactDec, roundExact, decOf, decText, decAdd, decMul, decCmp, exprText, frac, dec } from './numbers.ts';
import type { Fraction, RoundMode, Dec, Amount } from './numbers.ts';

declare const checked: unique symbol;
/** A value that passed the check of its kind (B): only the functions to… below make one. */
type Checked<T, B extends string> = T & { readonly [checked]: B };

/** What the core needs to know of the money: the decimals of its smallest unit (JPY 0, USD 2; a whole number from 0 to 4). */
export type MoneyInput = { readonly dec: number };
export type Money = Checked<MoneyInput, 'money'>;
/** The money checked: its decimals a whole number from 0 to 4 (as currencyDecimals of app.js gives them); else null. */
export function toMoney(m: MoneyInput): Money | null {
  return m && Number.isInteger(m.dec) && m.dec >= 0 && m.dec <= 4 ? Object.freeze({ dec: m.dec }) as Money : null;
}
const mustMoney = (m: MoneyInput): Money => { const c = toMoney(m); if (!c) throw new RangeError('money: decimals 0 to 4, not ' + JSON.stringify(m)); return c; };

/** People: a whole number from 1. */
export type People = Checked<bigint, 'people'>;
export function toPeople(t: string): People | null {
  const d = decOf(t);
  if (!d || d.e < 0) return null;
  const n = d.m * 10n ** BigInt(d.e);
  return n >= 1n ? n as People : null;
}
/** An amount of money: a decimal from 0. */
export type AmountDec = Checked<Dec, 'amount'>;
export function toAmountDec(t: string): AmountDec | null { const d = decOf(t); return d && d.m >= 0n ? d as AmountDec : null; }
/** A rate in %: a decimal from 0 to 100 (below 100 when open: a tax). */
export type Rate = Checked<Dec, 'rate'>;
export function toRate(t: string, open: boolean): Rate | null {
  const d = decOf(t), c = d ? decCmp(d, dec(100n, 0)) : 1;
  return d && d.m >= 0n && (open ? c < 0 : c <= 0) ? d as Rate : null;
}
/** The step of a share: a decimal above 0. */
export type Step = Checked<Dec, 'step'>;
export function toStep(t: string): Step | null { const d = decOf(t); return d && d.m > 0n ? d as Step : null; }

/** The step of money as text ("0.01", "1"). */
export function moneyStepText(money: MoneyInput): string { const m = mustMoney(money); return m.dec ? '0.' + '0'.repeat(m.dec - 1) + '1' : '1'; }
/** The end of an expression rounded in the steps of money (" × 100) / 100", or ")"). */
export function moneyScale(money: MoneyInput): string { const m = mustMoney(money); const p = '1' + '0'.repeat(m.dec); return m.dec ? ' × ' + p + ') / ' + p : ')'; }
/** The engine's function of a rounding. */
export function roundFn(mode: RoundMode): string { return mode === 'down' ? 'floor' : mode === 'up' ? 'ceil' : 'round'; }

/** The boxes of the price as read (readAmount): an empty tax or discount is 0. */
export type PriceInput = { add: boolean; price: Amount; tax: Amount; off: Amount; off2: Amount; mode: RoundMode };
export type PriceAdded = { add: true; total: string; after: string; tax: string; saved: string; totalExpr: string; afterExpr: string };
export type PriceRemoved = { add: false; before: string; tax: string; beforeExpr: string };
/** The box that breaks a rule (in the order app.js says them), or the money. */
export type PriceBad = { bad: 'price' | 'tax' | 'off' | 'off2' | 'money' };

// a decimal text checked before (toAmountDec, toRate) as its fraction; a RangeError if it is not one (never a guess)
const mustFrac = (t: string): Fraction => { const f = exactDec(t); if (!f) throw new RangeError('a box not checked as a decimal'); return f; };
const decOfAmount = (a: Amount): string | null => (a.kind === 'num' ? a.dec : a.kind === 'empty' ? '0' : null);

/**
 * The price with its discounts and the tax, worked out exactly (fractions of BigInt) and rounded to the money's unit as chosen; the
 * amounts are decimals in the engine's form. add: the price is before tax (the discounts taken first, then the tax added); else it is
 * with tax (the price before tax found; the discounts are not used). The rules are checked here: the price a number from 0, the tax from
 * 0 to below 100 %, each discount from 0 to 100 %; the first box that breaks one is said (bad).
 */
export function price(q: PriceInput, money: MoneyInput): PriceAdded | PriceRemoved | PriceBad {
  const M = toMoney(money);
  if (!M) return { bad: 'money' };
  const pt = q.price.kind === 'num' ? q.price.dec : null, P0 = pt === null ? null : toAmountDec(pt);
  if (pt === null || !P0) return { bad: 'price' };
  const tt = decOfAmount(q.tax), T0 = tt === null ? null : toRate(tt, true);
  if (tt === null || !T0) return { bad: 'tax' };
  const ot = q.add ? decOfAmount(q.off) : '0', o2t = q.add ? decOfAmount(q.off2) : '0';
  const O0 = ot === null ? null : toRate(ot, false), O20 = o2t === null ? null : toRate(o2t, false);
  if (!O0 || !O20) return { bad: O0 ? 'off2' : 'off' }; // (a box not read gives no rate)
  const oT = ot as string, o2T = o2t as string; // (both read: a box not read gives no rate)
  const u = moneyStepText(M), fn = roundFn(q.mode), m = q.mode, scale = moneyScale(M);
  const P = mustFrac(pt), T = mustFrac(tt), O = mustFrac(oT), O2 = mustFrac(o2T);
  const mul = (a: Fraction, b: Fraction): Fraction => frac(a[0] * b[0], a[1] * b[1]);
  const less = (p: Fraction): Fraction => frac(100n * p[1] - p[0], 100n * p[1]);
  const more = (p: Fraction): Fraction => frac(100n * p[1] + p[0], 100n * p[1]);
  const units = (r: bigint): string => decText(dec(r, -M.dec));
  if (q.add) {
    const afterF = mul(mul(P, less(O)), less(O2)), after = roundExact(afterF, m, u).r, total = roundExact(mul(afterF, more(T)), m, u).r;
    const disc = `${exprText(pt)}${oT !== '0' ? ` × (1 − ${exprText(oT)}%)` : ''}${o2T !== '0' ? ` × (1 − ${exprText(o2T)}%)` : ''}`;
    return { add: true, total: units(total), after: units(after), tax: units(total - after), saved: units(roundExact(mul(P, more(T)), m, u).r - total),
      totalExpr: `${fn}(${disc} × (1 + ${exprText(tt)}%)${scale}`, afterExpr: `${fn}(${disc}${scale}` };
  }
  const before = roundExact(frac(P[0] * 100n * T[1], P[1] * (100n * T[1] + T[0])), m, u).r;
  return { add: false, before: units(before), tax: decText(decAdd(P0, dec(-before, -M.dec))),
    beforeExpr: `${fn}(${exprText(pt)} / (1 + ${exprText(tt)}%)${scale}` };
}

export type SplitShares = { up: string; down: string; over: string; short: string; upExpr: string; downExpr: string };
export type SplitBad = { bad: 'total' | 'n' | 'unit' };

/**
 * Each person's share of the total among the people, rounded up and down to the step u, exactly (no margin: a share just above a
 * whole number of steps is rounded up); what is paid too much when everyone pays the share rounded up, and what one person pays more
 * when the others pay it rounded down. Decimals in the engine's form. The rules: the total a number from 0, the people a whole number
 * from 1, the step a number above 0; the first broken is said (bad).
 */
export function split(t: Amount, n: Amount, u: string): SplitShares | SplitBad {
  const T = t.kind === 'num' ? toAmountDec(t.dec) : null;
  if (!T) return { bad: 'total' };
  const N = n.kind === 'num' ? toPeople(n.dec) : null;
  if (!N) return { bad: 'n' };
  const U = toStep(u);
  if (!U) return { bad: 'unit' };
  const people: Dec = dec(N, 0);
  const per = decMul(people, U), e = Math.min(T.e, per.e);
  const x = T.m * 10n ** BigInt(T.e - e), y = per.m * 10n ** BigInt(per.e - e);
  const downK = x / y, upK = x % y === 0n ? downK : downK + 1n;
  const up = decMul(dec(upK, 0), U), down = decMul(dec(downK, 0), U);
  const nT = exprText(decText(people)), uT = exprText(decText(U)), tT = exprText(decText(T));
  return { up: decText(up), down: decText(down), over: decText(decAdd(decMul(up, people), dec(-T.m, T.e))), short: decText(decAdd(T, dec(-decMul(down, people).m, down.e))),
    upExpr: `ceil(${tT} / ${nT} / ${uT}) × ${uT}`, downExpr: `floor(${tT} / ${nT} / ${uT}) × ${uT}` };
}

export type ExactShares = { total: bigint; share: bigint; more: bigint; people: bigint };

/**
 * The shares that add up to the total exactly, in the smallest unit of the money: the total in that unit (BigInt) divided by the
 * people, the remainder (more) paying one unit more. t and n: decimals in the engine's form. null when the total is not a whole
 * number of that unit, or breaks the rules of split.
 */
export function splitExact(t: string, n: string, money: MoneyInput): ExactShares | null {
  const M = toMoney(money), d = toAmountDec(t), N = toPeople(n);
  if (!M || !d || !N) return null;
  const k = d.e + M.dec;
  if (k < 0 && d.m % (10n ** BigInt(-k)) !== 0n) return null;
  const big = k >= 0 ? d.m * 10n ** BigInt(k) : d.m / 10n ** BigInt(-k);
  return { total: big, share: big / N, more: big % N, people: N };
}

/** An amount of whole units of the money written out in the engine's form ("3334", "33.34"). */
export function unitsText(a: bigint, money: MoneyInput): string {
  const D = mustMoney(money).dec, U = 10n ** BigInt(D);
  const neg = a < 0n, b = neg ? -a : a;
  return (neg ? '-' : '') + (D ? (b / U) + '.' + String(b % U).padStart(D, '0') : String(b));
}
