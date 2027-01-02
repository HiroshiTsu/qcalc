// QCalc core: reading the number boxes of the tools, and exact decimals and fractions (refactor/pilot-price-split, 12-15).
// Moved out of app.js as they were (exactDec, roundExact, unitsValue, decOf; boxNum, exprNum and exprIn went to legacy.ts, which D-060 and D-061 removed): the number format passed in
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
/** m × 10^e as a Dec; a TypeError when m is not a BigInt, a RangeError when e is not a whole number or the value is beyond LIMITS. */
export function dec(m: bigint, e: number): Dec {
  if (typeof m !== 'bigint') throw new TypeError('dec: m must be a BigInt, not ' + typeof m);
  if (!Number.isSafeInteger(e)) throw new RangeError('dec: e must be a whole number, not ' + String(e));
  if (!valueWithin(m.toString().replace(/^-/, ''), e)) throw new RangeError('dec: beyond the limits of a decimal (LIMITS)');
  return { m, e } as Dec;
}
// (the functions of this file make their results with mk: m is a BigInt and e a whole number by how they are worked out)
const mk = (m: bigint, e: number): Dec => ({ m, e }) as Dec;

/** A rounded amount: r units (BigInt) of the step. ((QRF-04) the amount as a JavaScript number, v, was dropped: none of numbers.ts gives one) */
export type Rounded = { r: bigint };

export type RoundMode = 'down' | 'near' | 'up';

// ((ChatGPT's reviews of 12-15: QRF-05, and QRF-21, QRF-23 of the final review) the limits, apart for what is typed and what is worked
// out. A box takes a number of at most LIMITS.input (200,000) significant digits, the most QCalc works with (readAmount: "bad", why
// "size"). The decimals the core reads, makes and compares (dec, exactDec, decOf, parseDec, so decEq) keep one rule, with room for the
// answers of such inputs (a price of 200,000 nines with 10 % of tax has 200,001 digits; a product of two inputs 400,000): at most
// LIMITS.digits significant digits, and the exponent of the last digit (and of the last significant one) within ±LIMITS.exponent. Beyond
// it a text is not a number (null) and dec throws: a power of ten made from "1e999999999" would take minutes and the memory of the phone.
// (The arithmetic itself, decAdd, decMul and the fractions of shop.ts, has no limit of its own: its size comes from its inputs.)
export const LIMITS = Object.freeze({ input: 200000, digits: 1000000, exponent: 1000000 });
// the span of the significant digits of digits (a text of digits): [a, b), without the zeros in front and at the end
function sigSpan(digits: string): [number, number] {
  let a = 0, b = digits.length;
  while (a < b && digits.charCodeAt(a) === 48) a++;
  while (b > a && digits.charCodeAt(b - 1) === 48) b--;
  return [a, b];
}
// whether the decimal of digits (|m| as written, zeros included) × 10^e is within the limits of a value (above): the text itself at most
// LIMITS.digits + LIMITS.exponent long, its significant digits at most LIMITS.digits, the exponent of its last digit and of its last
// significant digit within ±LIMITS.exponent
function valueWithin(digits: string, e: number): boolean {
  if (!Number.isSafeInteger(e) || digits.length > LIMITS.digits + LIMITS.exponent) return false;
  const [a, b] = sigSpan(digits);
  return b - a <= LIMITS.digits && Math.abs(e) <= LIMITS.exponent && Math.abs(e + (digits.length - b)) <= LIMITS.exponent;
}
// an exponent written in a text ("+12", "-007") as a number, or NaN when it has more than 7 digits (it is then beyond LIMITS.exponent)
function expOf(t: string | undefined): number {
  if (!t) return 0;
  return t.replace(/^[+-]/, '').replace(/^0+/, '').length > 7 ? Number.NaN : parseInt(t, 10); // num-ok: count (7 digits at most)
}

const FULL_DIGITS = /[０-９]/g;
const halfWidth = (c: string): string => String.fromCharCode(c.charCodeAt(0) - 0xfee0);

/** A number (or its text) as the exact fraction of its shortest decimal: 19.99 is 1999/100; null when it is not such a decimal. */
export function exactDec(v: unknown): Fraction | null {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(v));
  if (!m) return null;
  const f = m[3] || '', x = expOf(m[4]);
  if (!valueWithin(m[2] + f, x - f.length)) return null;
  let n = BigInt(m[2] + f), d = 10n ** BigInt(f.length);
  if (x > 0) n *= 10n ** BigInt(x); else if (x < 0) d *= 10n ** BigInt(-x);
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
  if (!m) return null;
  const f = m[3] || '', e = expOf(m[4]) - f.length;
  if (!valueWithin(m[2] + f, e)) return null;
  return mk(BigInt(m[1] + m[2] + f), e);
}

// ---- (fix/pilot-price-split-reading, 12-15, D-043) the reading of a box in three answers, every digit kept

/** What a box holds: nothing, a number (a decimal in the engine's form, its shortest: "1500", "19.9", "0.001"), or not a number. */
export type Amount = { kind: 'empty' } | { kind: 'num'; dec: string } | { kind: 'bad'; why: 'spaces' | 'chars' | 'size' };

/** A text without the zeros at its end (or without what else is in also). From its end: the pattern 0+$ tries every zero of every run as a start, and the answer
 * of 10^199999 + 1 held the page for 12 s each time it was looked at (2.4.0, Q-8; tests/perf/regex-scan.cjs finds such patterns). */
export function cutZeros(t: string, also = '0'): string {
  let k = t.length;
  while (k > 0 && also.includes(t.charAt(k - 1))) k--;
  return k === t.length ? t : t.slice(0, k);
}
/** ".500" → ".5", ".00" → "": the decimals of a number, for replace(/\.\d*0(?=E|$)/, cutPoint): the first ones that end with a 0, 0.50 of 5.1E3±0.50 (with \d+ it was the .1, and no more). */
export const cutPoint = (x: string): string => { const y = cutZeros(x); return y === '.' ? '' : y; };

/** The shortest text of m × 10^e in the engine's form: "1500", "14.6", "-0.05", "0". */
export function decText(d: Dec): string {
  if (d.m === 0n) return '0';
  // ((ChatGPT's 2.1.1 review of 12-15, QRF-29) the zeros at the end taken off the text at once, as many as there are decimals (one at a
  // time with BigInt took the square: 200,000 of them 24 s)
  const neg = d.m < 0n, all = d.m.toString().replace(/^-/, ''), [, b] = sigSpan(all), cut = d.e < 0 ? Math.min(all.length - b, -d.e) : 0;
  const s = all.slice(0, all.length - cut), e = d.e + cut;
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
// (a decimal of the page: QC.num's are not branded as the core's)
type Plain = { readonly m: bigint; readonly e: number };
/** Whether d stands so to x (a whole number of the code: 0, 1, 100); false when there is no number (d null): the check of a box, on the decimal typed. */
export function decIs(d: Plain | null, op: '>' | '>=' | '<' | '<=' | '=', x: number | Plain): boolean {
  if (!d) return false;
  const s = decCmp(d as Dec, typeof x === 'number' ? mk(BigInt(x), 0) : x as Dec);
  return op === '=' ? s === 0 : (s === 0 && op.length === 2) || (op[0] === '>' ? s > 0 : s < 0);
}
/** Whether d is a whole number; false when there is none. */
export function decWhole(d: Plain | null): boolean { return !!d && (d.e >= 0 || d.m % 10n ** BigInt(-d.e) === 0n); }
/**
 * ((2.2.0, D-060【３】: the tools' values worked out in decimal) a / b written with n decimals, cut towards 0, and a last digit 1 after
 * them when something is left over ("0.33333…3" + "1"): rounded to fewer decimals or significant digits (roundDigits of the page, down,
 * up or half), it gives the exact rounding of a / b, as QC.num.decDivText does for a whole b. A RangeError for b = 0 or n not a whole
 * number from 0 (never a guess).
 */
export function decQuotText(a: Dec, b: Dec, n: number): string {
  if (b.m === 0n) throw new RangeError('decQuotText: a division by 0');
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('decQuotText: n must be a whole number from 0, not ' + String(n));
  const neg = (a.m < 0n) !== (b.m < 0n);
  let num = a.m < 0n ? -a.m : a.m, den = b.m < 0n ? -b.m : b.m;
  const k = a.e - b.e + n; // (num × 10^k / den is the quotient × 10^n)
  if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);
  const q = (num / den).toString().padStart(n + 1, '0'), left = num % den !== 0n;
  const t = n ? q.slice(0, q.length - n) + '.' + q.slice(q.length - n) + (left ? '1' : '') : q + (left ? '.1' : '');
  return (neg && (left || /[1-9]/.test(q)) ? '-' : '') + t;
}

// ((2.2.1, NG-711) the first group does not begin with 0: 0.125 with the decimal comma was 125)
// a plain number in the number format: groups of three only before the decimal sign, with the format's separator or with spaces
// (1 500, the format "space"); returns its decimal, or null. ((QRF-24) a space is one of the spaces of Unicode (Zs: the space, the no-break
// and narrow no-break spaces, the thin spaces, the ideographic space): a tab, a new line or another control is not, and "1<tab>500" is not
// a number; until then \s took them too)
function plainDec(s: string, nf: NumberFormat): Dec | null {
  const dec = nf.dec === ',' ? ',' : '.', grp = nf.dec === ',' ? '.' : ',', at = s.indexOf(dec);
  let ip = at < 0 ? s : s.slice(0, at);
  const fp = at < 0 ? '' : s.slice(at + 1);
  if (/[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/.test(fp) || fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return null;
  if (/[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/.test(ip)) {
    if (ip.indexOf(grp) >= 0 || !/^-?[1-9]\d{0,2}(?:[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]\d{3})+$/.test(ip)) return null;
    ip = ip.replace(/[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g, '');
  } else if (ip.indexOf(grp) >= 0) {
    if (!new RegExp('^-?[1-9]\\d{0,2}(?:\\' + grp + '\\d{3})+$').test(ip)) return null;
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
  /** (2.2.0, refactor/field-policy) shares or a trading unit: 100, 100株, 100 shares, 1万株 */
  shares: Object.freeze({ percent: false, bigWords: true, currency: false, shares: true }),
  /** (2.2.0, refactor/field-policy) a fee: an amount (500, 500円) or a share of the trade (0.1%, 1割) */
  fee: Object.freeze({ percent: true, bigWords: true, currency: true, shares: false }),
  /** (2.2.0, refactor/field-policy) a value of the statistics' table: a number, 3万, 1500円, 100株; not a % */
  data: Object.freeze({ percent: false, bigWords: true, currency: true, shares: true }),
  /** everything a box can hold (what the old boxNum read): the default */
  any: Object.freeze({ percent: true, bigWords: true, currency: true, shares: true })
});

/**
 * A number typed in a box, read in three answers (D-043): empty, a number, or not a number (never taken as empty). It reads what
 * the old boxNum read (the number format, %, 割 as tenths, 億・万・千, 円 and the words of shares, full-width digits, the minus signs), with
 * two differences: every digit is kept (no JavaScript Number: 12345678901234567 stays so, 3.33割 is 33.3), and a space between digits
 * is only the separator of groups of three (1 500); "2 3" is two numbers, not 23. Spaces next to a word or a sign are dropped (1500 円).
 */
export function readAmount(text: unknown, nf: NumberFormat, policy: FieldPolicy = POLICY.any): Amount {
  let s = String(text == null ? '' : text).replace(/[，]/g, ',').replace(/[．]/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-').trim();
  if (!s) return { kind: 'empty' };
  // (2.6.0, D-278: a loss of −12万, −1億2000万: the sign is of the whole sum. Only -1,500 was read)
  if (policy.bigWords && /^- ?\d[^-]*[億万千]/.test(s)) { const r = readAmount(s.slice(1), nf, policy); return r.kind === 'num' && r.dec !== '0' ? { kind: 'num', dec: '-' + r.dec } : r; }
  // ((QRF-05, QRF-21) more than LIMITS.input (200,000) significant digits typed: not read (200,000 are); the digits written, zeros
  // included, at most twice that (0.000…1 with 200,000 digits written out is read)
  const all = s.replace(/\D/g, ''), [a0, b0] = sigSpan(all);
  if (b0 - a0 > LIMITS.input || all.length > 2 * LIMITS.input) return { kind: 'bad', why: 'size' };
  s = s.replace(/([^\d \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000.,])[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+/g, '$1').replace(/[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+([^\d \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000.,])/g, '$1');
  let shift = 0;
  if (policy.currency) s = s.replace(/円$/, '');
  if (policy.shares) s = s.replace(/(?:株|shares?|Aktien|Stück|Stk\.?|acciones|actions|주|股)$/i, '');
  if (policy.percent) s = s.replace(/^(\d+)割(\d)分(?:引き?)?$/, '$1$2'); // (2.6.0, SCREENS 35: 3割5分 is 35 %)
  if (policy.percent) { if (/割(?:引き?)?$/.test(s)) { s = s.replace(/割(?:引き?)?$/, ''); shift = 1; } else if (/%$/.test(s)) s = s.slice(0, -1); }
  const bad = (): Amount => ({ kind: 'bad', why: /\d[ \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+\d/.test(s) ? 'spaces' : 'chars' });
  let v: Dec | null;
  const big = /^(?:([\d., \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+)億)?(?:([\d., \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+)万)?(?:([\d., \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]+)千)?([\d., \u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]*)$/.exec(s);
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

// ---- (2.2.1, R20 and R8 of handoff/quality/root-causes-221.md) one number in a box of a tool that works its answer out itself (it-*.js)

/** What a box asks of its number: from min to max (both taken), a whole number. */
export type FieldRule = { readonly min?: number; readonly max?: number; readonly int?: boolean };
/** What readField gives: empty, the number as typed in the engine's form (its zeros kept: "1.50"), or what is wrong with it. */
export type Field = { kind: 'empty' } | { kind: 'num'; dec: string } | { kind: 'bad'; why: 'chars' | 'size' | 'low' | 'high' | 'whole' };
const PLAIN: FieldPolicy = Object.freeze({ percent: false, bigWords: false, currency: false, shares: false });
// (a "." between a digit and exactly three more, the first digit not 0: the groups of a number written with a decimal comma)
const GROUPED = /(?<![\p{L}\p{N}_.,])([1-9]\d{0,2}(?:\.\d{3})+)(?![\p{L}\p{N}_.]|,\d+[.,])/gu;
/**
 * A text of a tool with the decimal comma: the "." between groups of three digits taken out (1.000 → 1000, 1.500,5 → 1500,5), so that what the tool
 * makes of the rest (its decimal comma, an expression, a number with its unit) is the number typed. Any other "." stays (3.14: read with a point,
 * as the examples of the tools are written; 192.168.1.1). Unchanged with the decimal point.
 */
export function withoutGroups(t: string, nf: NumberFormat): string {
  return nf.dec === ',' ? t.replace(GROUPED, (g) => g.replace(/\./g, '')) : t;
}
/** One number typed in a box, against the rule of the box: read by readAmount (with +, _ and a power of ten: 1.5e3), compared as decimals. */
export function readField(text: unknown, nf: NumberFormat, rule: FieldRule = {}): Field {
  let s = String(text == null ? '' : text).replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-').replace(/，/g, ',').replace(/．/g, '.').trim();
  if (!s) return { kind: 'empty' };
  s = withoutGroups(s.replace(/^\+\s*/, '').replace(/(\d)_(?=\d)/g, '$1'), nf);
  const m = /^(.*?)(?:[eE]([+-]?\d+))?$/s.exec(s)!, sign = nf.dec === ',' && m[1].indexOf(',') >= 0 ? ',' : '.';
  // (the decimals in groups of three, 0.333 333 3; a decimal sign at the end, 5.)
  const at = m[1].indexOf(sign), tail = at < 0 ? '' : m[1].slice(at + 1);
  const mant = at < 0 ? m[1] : m[1].slice(0, at) + (tail ? sign + (/^\d{3}(?:\s\d{3})*\s\d{1,3}$/.test(tail) ? tail.replace(/\s/g, '') : tail) : '');
  const r = /^-?\s*[\d.,]/.test(mant) ? readAmount(mant, sign === ',' ? nf : { dec: '.', group: ',' }, PLAIN) : { kind: 'bad' as const, why: 'chars' as const };
  if (r.kind !== 'num') return { kind: 'bad', why: r.kind === 'bad' && r.why === 'size' ? 'size' : 'chars' };
  const typed = mant.replace(/\s/g, '').split(sign === ',' ? '.' : ',').join('').replace(',', '.').replace(/^(-?)\./, '$10.');
  const v = parseDec(typed + (m[2] ? 'e' + m[2] : '')), above = (x: number): boolean => decCmp(v!, parseDec(String(x))!) > 0;
  if (!v || above(Number.MAX_VALUE) || !above(-Number.MAX_VALUE)) return { kind: 'bad', why: 'size' };
  if (rule.min !== undefined && decCmp(v, parseDec(String(rule.min))!) < 0) return { kind: 'bad', why: 'low' };
  if (rule.max !== undefined && above(rule.max)) return { kind: 'bad', why: 'high' };
  if (rule.int && !decWhole(v)) return { kind: 'bad', why: 'whole' };
  return { kind: 'num', dec: typed + (m[2] ? 'e' + m[2] : '') };
}

/**
 * (2.2.1 stage 4a: statPlain of the page, moved) a cell of a table of data as the decimal typed: '' empty, null not a number. readAmount
 * with POLICY.data; the decimal as typed (1.500, −0) when it is one, else the value read (3万); else a number with an exponent.
 */
export function readCell(t: unknown, nf: NumberFormat): string | null {
  const s = String(t || '').trim();
  if (!s) return '';
  const r = readAmount(s, nf, POLICY.data);
  if (r.kind === 'num') {
    const x = s.replace(/[\s\u00a0\u202f]/g, '').replace(/，/g, ',').replace(/．/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-');
    const sign = nf.dec === ',' ? ',' : '.', at = x.indexOf(sign), ip = at < 0 ? x : x.slice(0, at);
    const typed = ip.split(sign === ',' ? '.' : ',').join('') + (at < 0 ? '' : '.' + x.slice(at + 1));
    return /^-?(\d+(?:\.\d*)?|\.\d+)$/.test(typed) && decEq(typed, r.dec) ? typed : r.dec;
  }
  // ((§4) a power of ten written as the table copy reads it: 1.5 × 10⁵, 4.2E7 → 1.5E+5, 4.2E+7)
  const m = s.replace(/[−–]/g, '-'), e = writtenPowers(nf.dec === ',' ? m.replace(',', '.') : m);
  return /^-?(\d+(?:\.\d*)?|\.\d+)(e[+-]?\d+)?$/i.test(e) ? e : null;
}

// ---- (2.2.1 stage 4, §4 of ChatGPT's plan, K7) a number as an answer or a table writes it, read one way by the table copy (sheetNumber),
// the CSV's column of numbers (plainNumber) and the statistics (readCell): until then two copies of the same regular expressions
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** The powers of ten of t written E-3 / E+5: × 10^−3, × 10³, × 10⁻³ (not × 100: a product), and E3, E−3 with a sign; − as -. */
export function writtenPowers(t: string): string {
  return String(t)
    .replace(/\s*×\s*10(?:\s*\^\s*([−+-]?\d+)|([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))/g, (m: string, plain: string, sup: string) => {
      const d = (plain || sup).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => String(SUPS.indexOf(c))).replace(/[⁻−]/, '-').replace('⁺', '+');
      return 'E' + (d[0] === '-' ? '-' : '+') + d.replace(/^[-+]/, '');
    })
    .replace(/(\d)E([−+-]?)(\d+)/g, (m: string, a: string, sg: string, d: string) => a + 'E' + (sg === '-' || sg === '−' ? '-' : '+') + d)
    .replace(/−/g, '-');
}
/** t as one number in the engine's form (-1.5, 1.0E+5), or null: a unit, a text, another base (0x10), a product. */
export function writtenNumber(t: string): string | null {
  const s = writtenPowers(String(t == null ? '' : t).replace(/[\u202f\u2009]/g, '').trim());
  return /^-?\d+(?:\.\d+)?(?:E[+-]\d+)?$/.test(s) ? s : null;
}

/** A decimal of the engine's form written for an expression ("−1.5"). */
export function exprText(dec: string): string { return dec.replace('-', '−'); }

// ---- (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-01, QRF-02) exact comparisons and the groups of long numbers

/** A decimal written in the engine's form or as roundDigits writes it ("1648", "-0.05", "1.25E-7", "3e21"), or null. */
export function parseDec(t: string): Dec | null {
  const m = /^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(t).trim());
  if (!m) return null;
  const f = m[3] || '', e = expOf(m[4]) - f.length;
  if (!valueWithin(m[2] + f, e)) return null;
  return mk(BigInt((m[1] === '-' ? '-' : '') + m[2] + f), e);
}

/** Whether two decimal texts are the same number (1648 and 1648.00; 1.6E3 and 1600), exactly; false when one is not a decimal. */
export function decEq(a: string, b: string): boolean {
  const x = parseDec(a), y = parseDec(b);
  return !!x && !!y && decCmp(x, y) === 0;
}

/** The decimal t with n significant digits at most, half away from 0 (0.99840064995 with 10: 0.99840065, where the JavaScript number is a hair below); t when it is no decimal. */
export function sigText(t: string, n: number): string {
  const d = parseDec(t);
  if (!d) return t;
  const a = d.m < 0n ? -d.m : d.m, cut = a.toString().length - n;
  if (cut <= 0) return decText(d);
  const p = 10n ** BigInt(cut), r = (2n * a + p) / (2n * p);
  return decText(mk(d.m < 0n ? -r : r, d.e + cut));
}

/** The digits of a whole part in groups of three with sep, in linear time (the regular expression with a look-ahead takes the square). */
export function groupThree(digits: string, sep: string): string {
  if (!sep || digits.length <= 3) return digits;
  const head = digits.length % 3 || 3, parts = [digits.slice(0, head)];
  for (let k = head; k < digits.length; k += 3) parts.push(digits.slice(k, k + 3));
  return parts.join(sep);
}

// ---- (ChatGPT's final review of 12-15, QRF-22) a value kept from a tool against the answer shown, as decimals

/** How a number shown was rounded: to the nearest (half away from 0), down (toward 0: the digits cut) or up (away from 0). */
export type ShownHow = 'near' | 'down' | 'up';

/**
 * Whether value (a decimal of the engine's form) is the answer shown (a decimal, perhaps "1.4E24") within its rounding, worked out
 * exactly. The unit is that of the last digit shown (an integer shown with fewer significant digits ends in zeros: 1600 of 1648 has
 * units of 100). how: to the nearest (the default), the value within half a unit; down (toward 0), the value as large as the number
 * shown or larger in size, by less than a unit; up (away from 0), as large or smaller in size, by less than a unit ((fix/result-rounding,
 * QRF-30) the digits chosen may round down or up: until then only the nearest was taken, and a value kept so was dropped when read
 * back). The rule of histValueFits (app.js) without JavaScript numbers, so without its slack: a value of 200,001 digits is compared digit
 * by digit, and one a last digit apart from an answer shown in full is not taken. False when either is not a decimal.
 */
export function fitsShown(value: string, shown: string, how: ShownHow = 'near'): boolean {
  const v = parseDec(value), m = /^-?(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(shown), r = m ? parseDec(shown) : null;
  if (!v || !m || !r) return false;
  const [, b] = sigSpan(m[1]), zeros = m[2] || b === 0 ? 0 : m[1].length - b;
  const ue = expOf(m[3]) - (m[2] || '').length + zeros, unit = mk(1n, ue);
  if (how === 'near') {
    const d = decAdd(v, mk(-r.m, r.e)), ad = d.m < 0n ? mk(-d.m, d.e) : d;
    return decCmp(decMul(ad, mk(2n, 0)), unit) <= 0;
  }
  // (down and up: the sizes compared, and the signs the same unless the number shown is 0)
  if (r.m !== 0n && (v.m < 0n) !== (r.m < 0n)) return false;
  const av = v.m < 0n ? mk(-v.m, v.e) : v, ar = r.m < 0n ? mk(-r.m, r.e) : r;
  const d = how === 'down' ? decAdd(av, mk(-ar.m, ar.e)) : decAdd(ar, mk(-av.m, av.e));
  return d.m >= 0n && decCmp(d, unit) < 0;
}

/** The value of a slider of a graph: as typed (typed; the owner, 12-22: 3.14159 stays 3.14159 whatever the step), or where the finger left it. */
export type SliderValue = { readonly v: number; readonly step: number; readonly min: number; readonly typed?: boolean };
const placesOf = (x: number): number => { const d = decOf(x); return d && d.e < 0 ? -d.e : 0; };
// d with k places at most (half away from 0)
const toPlaces = (d: Dec, k: number): Dec => {
  if (d.e >= -k) return d;
  const p = 10n ** BigInt(-k - d.e), a = d.m < 0n ? -d.m : d.m, r = (2n * a + p) / (2n * p);
  return mk(d.m < 0n ? -r : r, -k);
};
/** The value of a slider for the engine, in plain digits: one typed whole; one the finger left with the places of the step (12 at most),
 * and those of the start of the range when it has 4 or fewer (0.5, 1.5, 2.5 … for 0.5 to 5 in steps of 1). */
export function sliderText(o: SliderValue): string {
  const d = decOf(o.v), m = placesOf(o.min);
  if (!d) return String(o.v);
  return decText(o.typed ? d : toPlaces(d, Math.max(Math.min(12, placesOf(o.step)), m <= 4 ? m : 0)));
}
/** The value of a slider beside it: 8 digits at most, "≈ 0.33333333" when there are more. */
export function sliderShort(o: SliderValue): string {
  const t = sliderText(o), d = decOf(t);
  if (!d) return t;
  const n = d.m.toString().replace('-', '').length, r = n > 8 ? toPlaces(d, -(d.e + n - 8)) : d, s = decText(r);
  return s === t ? t : '≈ ' + s;
}
