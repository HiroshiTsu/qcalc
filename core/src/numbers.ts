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

// ---- (fix/pilot-price-split-reading, 12-15, D-043) the reading of a box in three answers, every digit kept

/** What a box holds: nothing, a number (a decimal in the engine's form, its shortest: "1500", "19.9", "0.001"), or not a number. */
export type Amount = { kind: 'empty' } | { kind: 'num'; dec: string } | { kind: 'bad'; why: 'spaces' | 'chars' };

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
export function decAdd(a: Dec, b: Dec): Dec { const [x, y, e] = alignDec(a, b); return { m: x + y, e }; }
/** a × b, exactly. */
export function decMul(a: Dec, b: Dec): Dec { return { m: a.m * b.m, e: a.e + b.e }; }
/** −1, 0 or 1 as a is below, equal to or above b. */
export function decCmp(a: Dec, b: Dec): number { const [x, y] = alignDec(a, b); return x < y ? -1 : x > y ? 1 : 0; }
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
 * A number typed in a box, read in three answers (D-043): empty, a number, or not a number (never taken as empty). It reads what
 * boxNum reads (the number format, %, 割 as tenths, 億・万・千, 円 and the words of shares, full-width digits, the minus signs), with
 * two differences: every digit is kept (no JavaScript Number: 12345678901234567 stays so, 3.33割 is 33.3), and a space between digits
 * is only the separator of groups of three (1 500); "2 3" is two numbers, not 23. Spaces next to a word or a sign are dropped (1500 円).
 */
export function readAmount(text: unknown, nf: NumberFormat): Amount {
  let s = String(text == null ? '' : text).replace(/[，]/g, ',').replace(/[．]/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-').trim();
  if (!s) return { kind: 'empty' };
  s = s.replace(/([^\d\s .,])[\s ]+/g, '$1').replace(/[\s ]+([^\d\s .,])/g, '$1');
  let shift = 0;
  s = s.replace(/円$/, '').replace(/(?:株|shares?|Aktien|Stück|Stk\.?|acciones|actions|주|股)$/i, '');
  if (/割(?:引き?)?$/.test(s)) { s = s.replace(/割(?:引き?)?$/, ''); shift = 1; } else if (/%$/.test(s)) s = s.slice(0, -1);
  const bad = (): Amount => ({ kind: 'bad', why: /\d[\s ]+\d/.test(s) ? 'spaces' : 'chars' });
  let v: Dec | null;
  const big = /^(?:([\d.,\s ]+)億)?(?:([\d.,\s ]+)万)?(?:([\d.,\s ]+)千)?([\d.,\s ]*)$/.exec(s);
  if (big && /[億万千]/.test(s)) {
    v = { m: 0n, e: 0 };
    const parts: [string | undefined, number][] = [[big[1], 8], [big[2], 4], [big[3], 3], [big[4], 0]];
    for (const [p, k] of parts) {
      if (!p) continue;
      const d = plainDec(p, nf);
      if (!d) return bad();
      v = decAdd(v, { m: d.m, e: d.e + k });
    }
  } else {
    v = plainDec(s, nf);
    if (!v) return bad();
  }
  return { kind: 'num', dec: decText({ m: v.m, e: v.e + shift }) };
}

/** A decimal of the engine's form written for an expression ("−1.5"). */
export function exprText(dec: string): string { return dec.replace('-', '−'); }

// ---- (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-01, QRF-02) exact comparisons and the groups of long numbers

/** A decimal written in the engine's form or as roundDigits writes it ("1648", "-0.05", "1.25E-7", "3e21"), or null. */
export function parseDec(t: string): Dec | null {
  const m = /^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(t).trim());
  if (!m) return null;
  const f = m[3] || '';
  return { m: BigInt((m[1] === '-' ? '-' : '') + m[2] + f), e: (m[4] ? parseInt(m[4], 10) : 0) - f.length };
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
