// QCalc core: reading the number boxes of the tools, and exact decimals and fractions (refactor/pilot-price-split, 12-15).
// Moved out of app.js as they were (boxNum, exactDec, roundExact, unitsValue, decOf): the same answers, the number format passed in
// (the core does not read the settings of the page). Erasable TypeScript only; no ?., ??, # (the syntax level of app.js, D-046 (2)).

/** The number format of the page: the decimal sign and the separator of the groups of three digits. */
export type NumberFormat = { readonly dec: string; readonly group: string };

/** A fraction of BigInt: [numerator, denominator]. */
export type Fraction = [bigint, bigint];

/** A decimal m × 10^e. */
export type Dec = { m: bigint; e: number };

/** A rounded amount: r units (BigInt) of the step, and the amount as a JavaScript number (r × step). */
export type Rounded = { r: bigint; v: number };

export type RoundMode = 'down' | 'near' | 'up';

const FULL_DIGITS = /[０-９]/g;
const halfWidth = (c: string): string => String.fromCharCode(c.charCodeAt(0) - 0xfee0);

/**
 * A number typed in a box: in the number format ("1.500,5" with a decimal comma), with "%" or the Japanese "割" (3割 = 30 %), the
 * Japanese 億・万・千 and 円, the words of shares; groups only between groups of three digits before the decimal sign. NaN when it is
 * not a plain number. asText: the decimal as typed, in the engine's form ("5000.005", every digit), in place of a Number (a % or 割 one,
 * and 1億2000万, as a Number's text).
 */
export function boxNum(t: unknown, nf: NumberFormat, asText?: boolean): number | string {
  let s = String(t || '').trim().replace(/[\s ]/g, '').replace(/[，]/g, ',').replace(/[．]/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-');
  let scale = 1;
  s = s.replace(/円$/, '').replace(/(?:株|shares?|Aktien|Stück|Stk\.?|acciones|actions|주|股)$/i, '');
  if (/割(?:引き?)?$/.test(s)) { s = s.replace(/割(?:引き?)?$/, ''); scale = 10; } else if (/%$/.test(s)) s = s.slice(0, -1);
  const big = /^(?:([\d.,]+)億)?(?:([\d.,]+)万)?(?:([\d.,]+)千)?([\d.,]*)$/.exec(s);
  if (big && /[億万千]/.test(s)) {
    const part = (x: string | undefined): number => (x ? (boxNum(x, nf) as number) : 0);
    const v = part(big[1]) * 1e8 + part(big[2]) * 1e4 + part(big[3]) * 1e3 + part(big[4]);
    return isFinite(v) ? (asText ? String(v * scale) : v * scale) : NaN;
  }
  const dec = nf.dec === ',' ? ',' : '.', grp = nf.dec === ',' ? '.' : ',', at = s.indexOf(dec);
  const ip = at < 0 ? s : s.slice(0, at), fp = at < 0 ? '' : s.slice(at + 1);
  if (fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return NaN;
  if (ip.indexOf(grp) >= 0 && !new RegExp('^-?\\d{1,3}(?:\\' + grp + '\\d{3})+$').test(ip)) return NaN;
  s = ip.split(grp).join('') + (at < 0 ? '' : '.' + fp);
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(s)) return NaN;
  return asText ? (scale === 1 ? s : String(Number(s) * scale)) : Number(s) * scale;
}

/** A number (or its text) as the exact fraction of its shortest decimal: 19.99 is 1999/100; null when it is not such a decimal. */
export function exactDec(v: unknown): Fraction | null {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(v));
  if (!m) return null;
  let n = BigInt(m[2] + (m[3] || '')), d = 10n ** BigInt((m[3] || '').length);
  const e = Number(m[4] || 0);
  if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
  return [m[1] ? -n : n, d];
}

/** n / d in units u rounded as the engine's floor (down), ceil (up) and round (near: half away from 0). */
export function roundExact(f: Fraction, mode: RoundMode, u: unknown): Rounded {
  const U = exactDec(u) as Fraction;
  let N = f[0] * U[1], D = f[1] * U[0];
  if (D < 0n) { N = -N; D = -D; }
  const neg = N < 0n, A = neg ? -N : N;
  let r = mode === 'near' ? (2n * A + D) / (2n * D) : mode === (neg ? 'up' : 'down') ? A / D : (A + D - 1n) / D;
  if (neg) r = -r;
  return { r, v: Number(r * U[0]) / Number(U[1]) };
}

/** r units of u as a JavaScript number. */
export function unitsValue(r: bigint, u: unknown): number {
  const U = exactDec(u) as Fraction;
  return Number(r * U[0]) / Number(U[1]);
}

/** A plain number for an expression ("1500", "0.08"): 12 significant digits at most (the statistics count on them). */
export function exprNum(v: unknown): string {
  return String(+(+(v as number)).toPrecision(12)).replace('-', '−');
}

/** A number typed in a box, written for the engine as it was typed (its shortest decimal). */
export function exprIn(v: unknown): string {
  return String(+(v as number)).replace('-', '−');
}

/** A number of a box as the decimal it was typed as ({ m, e }: m × 10^e), or null. */
export function decOf(x: unknown): Dec | null {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/.exec(String(x));
  if (!m) return null;
  const f = m[3] || '';
  return { m: BigInt(m[1] + m[2] + f), e: (m[4] ? Number(m[4]) : 0) - f.length };
}
