// QCalc core: reading the number boxes of the tools, and exact decimals and fractions (refactor/pilot-price-split, 12-15).
// Moved out of app.js as they were (exactDec, roundExact, unitsValue, decOf; boxNum, exprNum, exprIn now in legacy.ts): the number format passed in
// (the core does not read the settings of the page). Erasable TypeScript only; no ?., ??, # (the syntax level of app.js, D-046 (2)).

/** The number format of the page: the decimal sign and the separator of the groups of three digits. */
export type NumberFormat = { readonly dec: string; readonly group: string };

/** A fraction of BigInt: [numerator, denominator]. */
// ((ChatGPT's review of 12-15, QRF-06) a fraction and a decimal keep their rules by their types: only frac() and dec() below (and the
// functions of this file, which use them or keep the rules by how they work) make one, so code that calls the core cannot pass a fraction
// with a denominator of 0, or a decimal whose exponent is not a whole number.
declare const checked: unique symbol;
export type Fraction = readonly [bigint, bigint] & { readonly [checked]: 'fraction' };
/** A decimal m × 10^e: m a BigInt, e a whole number (a count of places, not a value). */
export type Dec = { readonly m: bigint; readonly e: number } & { readonly [checked]: 'dec' };
/** n / d as a Fraction, its denominator above 0 (a minus sign moved to n); a RangeError for a denominator of 0, a TypeError when not BigInts. */
export function frac(n: bigint, d: bigint): Fraction {
  if (typeof n !== 'bigint' || typeof d !== 'bigint') throw new TypeError('frac: two BigInts, not ' + typeof n + ' and ' + typeof d);
  if (d === 0n) throw new RangeError('frac: a denominator of 0');
  return (d < 0n ? [-n, -d] : [n, d]) as unknown as Fraction;
}
/** m × 10^e as a Dec; a TypeError when m is not a BigInt, a RangeError when e is not a whole number. */
export function dec(m: bigint, e: number): Dec {
  if (typeof m !== 'bigint') throw new TypeError('dec: m must be a BigInt, not ' + typeof m);
  if (!Number.isSafeInteger(e)) throw new RangeError('dec: e must be a whole number, not ' + String(e));
  return { m, e } as Dec;
}
// (the functions of this file make their results with mk: m is a BigInt and e a whole number by how they are worked out)
const mk = (m: bigint, e: number): Dec => ({ m, e }) as Dec;

/** A rounded amount: r units (BigInt) of the step. ((QRF-04) the amount as a JavaScript number, v, was dropped: none of numbers.ts gives one) */
export type Rounded = { r: bigint };

export type RoundMode = 'down' | 'near' | 'up';

// ((fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-05) the limits of a number read or written as a decimal: at most
// 200,000 significant digits (the most QCalc works with: a number of 200,000 digits is never refused) and an exponent of ±400,000 (so
// that 0.000…1 with 200,000 digits written out is read). Beyond them a text is not a number (null, or "bad" with why "size"): a power of
// ten made from "1e999999999" would take minutes and the memory of the phone.
export const LIMITS = Object.freeze({ digits: 200000, exponent: 400000 });
// whether digits (all the digits of a number as written) and an exponent (its text, or a number) are within the limits: at most
// LIMITS.digits significant digits (without the zeros in front and at the end), at most LIMITS.exponent digits in all (the zeros of
// 0.000…1, or "7.00" kept for the screen), and the exponent
function withinLimits(digits: string, exp: string | number): boolean {
  if (digits.length > LIMITS.exponent) return false;
  let a = 0, b = digits.length;
  while (a < b && digits.charCodeAt(a) === 48) a++;
  while (b > a && digits.charCodeAt(b - 1) === 48) b--;
  if (b - a > LIMITS.digits) return false;
  if (typeof exp === 'string') { const t = exp.replace(/^[+-]/, ''); if (t.replace(/^0+/, '').length > 7) return false; exp = parseInt(exp, 10); }
  return Math.abs(exp) <= LIMITS.exponent;
}

const FULL_DIGITS = /[０-９]/g;
const halfWidth = (c: string): string => String.fromCharCode(c.charCodeAt(0) - 0xfee0);

/** A number (or its text) as the exact fraction of its shortest decimal: 19.99 is 1999/100; null when it is not such a decimal. */
export function exactDec(v: unknown): Fraction | null {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(v));
  if (!m || !withinLimits(m[2] + (m[3] || ''), m[4] || '0')) return null; // (the decimals are counted among the digits: at most LIMITS.exponent)
  let n = BigInt(m[2] + (m[3] || '')), d = 10n ** BigInt((m[3] || '').length);
  const e = parseInt(m[4] || '0', 10);
  if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
  return frac(m[1] ? -n : n, d);
}

/**
 * n / d in units u rounded as the engine's floor (down), ceil (up) and round (near: half away from 0). ((QRF-06) a RangeError when the
 * unit is not a decimal above 0, the rounding is not one of the three, or f is not a fraction made by frac: never a guess.)
 */
export function roundExact(f: Fraction, mode: RoundMode, u: string): Rounded {
  const U = exactDec(u);
  if (!U || U[0] <= 0n) throw new RangeError('roundExact: the unit must be a decimal above 0, not ' + JSON.stringify(u));
  if (mode !== 'down' && mode !== 'near' && mode !== 'up') throw new RangeError('roundExact: no rounding ' + JSON.stringify(mode));
  if (!f || typeof f[0] !== 'bigint' || typeof f[1] !== 'bigint' || f[1] <= 0n) throw new RangeError('roundExact: not a fraction of BigInts with a denominator above 0');
  const N = f[0] * U[1], D = f[1] * U[0];
  const neg = N < 0n, A = neg ? -N : N;
  let r = mode === 'near' ? (2n * A + D) / (2n * D) : mode === (neg ? 'up' : 'down') ? A / D : (A + D - 1n) / D;
  if (neg) r = -r;
  return { r };
}

/** A number of a box as the decimal it was typed as ({ m, e }: m × 10^e), or null. */
export function decOf(x: unknown): Dec | null {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/.exec(String(x));
  if (!m || !withinLimits(m[2] + (m[3] || ''), m[4] || '0')) return null;
  const f = m[3] || '', e = (m[4] ? parseInt(m[4], 10) : 0) - f.length;
  if (Math.abs(e) > LIMITS.exponent) return null;
  return mk(BigInt(m[1] + m[2] + f), e);
}

// ---- (fix/pilot-price-split-reading, 12-15, D-043) the reading of a box in three answers, every digit kept

/** What a box holds: nothing, a number (a decimal in the engine's form, its shortest: "1500", "19.9", "0.001"), or not a number. */
export type Amount = { kind: 'empty' } | { kind: 'num'; dec: string } | { kind: 'bad'; why: 'spaces' | 'chars' | 'size' };

/** The shortest text of m × 10^e in the engine's form: "1500", "14.6", "-0.05", "0". */
export function decText(d: Dec): string {
  let m = d.m, e = d.e;
  if (m === 0n) return '0';
  while (e < 0 && m % 10n === 0n) { m /= 10n; e += 1; }
  const neg = m < 0n, s = (neg ? -m : m).toString();
  if (e >= 0) return (neg ? '-' : '') + s + '0'.repeat(e);
  const k = -e, t = s.padStart(k + 1, '0');
  return (neg ? '-' : '') + t.slice(0, t.length - k) + '.' + t.slice(t.length - k);
}

const alignDec = (a: Dec, b: Dec): [bigint, bigint, number] => {
  const e = Math.min(a.e, b.e);
  return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e];
};
/** a + b, exactly. */
export function decAdd(a: Dec, b: Dec): Dec { const [x, y, e] = alignDec(a, b); return mk(x + y, e); }
/** a × b, exactly. */
export function decMul(a: Dec, b: Dec): Dec { return mk(a.m * b.m, a.e + b.e); }
/** The answer of a comparison: −1, 0 or 1 (not a value: QRF-04 allows it by this name). */
export type Sign = -1 | 0 | 1;
/** −1, 0 or 1 as a is below, equal to or above b. */
export function decCmp(a: Dec, b: Dec): Sign { const [x, y] = alignDec(a, b); return x < y ? -1 : x > y ? 1 : 0; }
/** A decimal of the engine's form ("1500", "-0.5", "2e3"), or null. */
export function decOfText(t: string): Dec | null { return decOf(t); }

// a plain number in the number format: groups of three only before the decimal sign, with the format's separator or with spaces
// (1 500, the format "space"); returns its decimal, or null
function plainDec(s: string, nf: NumberFormat): Dec | null {
  const dec = nf.dec === ',' ? ',' : '.', grp = nf.dec === ',' ? '.' : ',', at = s.indexOf(dec);
  let ip = at < 0 ? s : s.slice(0, at);
  const fp = at < 0 ? '' : s.slice(at + 1);
  if (/[\s ]/.test(fp) || fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return null;
  if (/[\s ]/.test(ip)) {
    if (ip.indexOf(grp) >= 0 || !/^-?\d{1,3}(?:[\s ]\d{3})+$/.test(ip)) return null;
    ip = ip.replace(/[\s ]/g, '');
  } else if (ip.indexOf(grp) >= 0) {
    if (!new RegExp('^-?\\d{1,3}(?:\\' + grp + '\\d{3})+$').test(ip)) return null;
    ip = ip.split(grp).join('');
  }
  const t = ip + (at < 0 ? '' : '.' + fp);
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(t)) return null;
  return decOf(t.replace(/^(-?)\./, '$10.'));
}

/**
 * (ChatGPT's review of 12-15, FieldPolicy) what a box may hold besides a number: % and 割 (a rate), 億・万・千 (Japanese large numbers),
 * 円 at the end (money), the words of shares at the end. A box reads only what its policy allows (a price "10%" is not a number).
 */
export type FieldPolicy = { readonly percent: boolean; readonly bigWords: boolean; readonly currency: boolean; readonly shares: boolean };
export const POLICY = Object.freeze({
  /** a sum of money: 1500, 1500円, 1億2000万 */
  money: Object.freeze({ percent: false, bigWords: true, currency: true, shares: false }),
  /** a rate in %: 10, 10%, 3割 */
  rate: Object.freeze({ percent: true, bigWords: false, currency: false, shares: false }),
  /** a count: 3, 1.5万 */
  count: Object.freeze({ percent: false, bigWords: true, currency: false, shares: false }),
  /** everything boxNum reads (the boxes of the tools not moved yet) */
  any: Object.freeze({ percent: true, bigWords: true, currency: true, shares: true })
});

/**
 * A number typed in a box, read in three answers (D-043): empty, a number, or not a number (never taken as empty). It reads what
 * boxNum reads (the number format, %, 割 as tenths, 億・万・千, 円 and the words of shares, full-width digits, the minus signs), with
 * two differences: every digit is kept (no JavaScript Number: 12345678901234567 stays so, 3.33割 is 33.3), and a space between digits
 * is only the separator of groups of three (1 500); "2 3" is two numbers, not 23. Spaces next to a word or a sign are dropped (1500 円).
 */
export function readAmount(text: unknown, nf: NumberFormat, policy: FieldPolicy = POLICY.any): Amount {
  let s = String(text == null ? '' : text).replace(/[，]/g, ',').replace(/[．]/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-').trim();
  if (!s) return { kind: 'empty' };
  // ((QRF-05) more than 200,000 significant digits: not read (one of 200,000 is)
  if (!withinLimits(s.replace(/\D/g, ''), 0)) return { kind: 'bad', why: 'size' };
  s = s.replace(/([^\d\s .,])[\s ]+/g, '$1').replace(/[\s ]+([^\d\s .,])/g, '$1');
  let shift = 0;
  if (policy.currency) s = s.replace(/円$/, '');
  if (policy.shares) s = s.replace(/(?:株|shares?|Aktien|Stück|Stk\.?|acciones|actions|주|股)$/i, '');
  if (policy.percent) { if (/割(?:引き?)?$/.test(s)) { s = s.replace(/割(?:引き?)?$/, ''); shift = 1; } else if (/%$/.test(s)) s = s.slice(0, -1); }
  const bad = (): Amount => ({ kind: 'bad', why: /\d[\s ]+\d/.test(s) ? 'spaces' : 'chars' });
  let v: Dec | null;
  const big = /^(?:([\d.,\s ]+)億)?(?:([\d.,\s ]+)万)?(?:([\d.,\s ]+)千)?([\d.,\s ]*)$/.exec(s);
  if (big && /[億万千]/.test(s)) {
    if (!policy.bigWords) return bad();
    v = mk(0n, 0);
    const parts: [string | undefined, number][] = [[big[1], 8], [big[2], 4], [big[3], 3], [big[4], 0]];
    for (const [p, k] of parts) {
      if (!p) continue;
      const d = plainDec(p, nf);
      if (!d) return bad();
      v = decAdd(v, mk(d.m, d.e + k));
    }
  } else {
    v = plainDec(s, nf);
    if (!v) return bad();
  }
  return { kind: 'num', dec: decText(mk(v.m, v.e + shift)) };
}

/** A decimal of the engine's form written for an expression ("−1.5"). */
export function exprText(dec: string): string { return dec.replace('-', '−'); }

// ---- (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-01, QRF-02) exact comparisons and the groups of long numbers

/** A decimal written in the engine's form or as roundDigits writes it ("1648", "-0.05", "1.25E-7", "3e21"), or null. */
export function parseDec(t: string): Dec | null {
  const m = /^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(t).trim());
  if (!m || !withinLimits(m[2] + (m[3] || ''), m[4] || '0')) return null;
  const f = m[3] || '', e = (m[4] ? parseInt(m[4], 10) : 0) - f.length;
  if (Math.abs(e) > LIMITS.exponent) return null;
  return mk(BigInt((m[1] === '-' ? '-' : '') + m[2] + f), e);
}

/** Whether two decimal texts are the same number (1648 and 1648.00; 1.6E3 and 1600), exactly; false when one is not a decimal. */
export function decEq(a: string, b: string): boolean {
  const x = parseDec(a), y = parseDec(b);
  return !!x && !!y && decCmp(x, y) === 0;
}

/** The digits of a whole part in groups of three with sep, in linear time (the regular expression with a look-ahead takes the square). */
export function groupThree(digits: string, sep: string): string {
  if (!sep || digits.length <= 3) return digits;
  const head = digits.length % 3 || 3, parts = [digits.slice(0, head)];
  for (let k = head; k < digits.length; k += 3) parts.push(digits.slice(k, k + 3));
  return parts.join(sep);
}
