// QCalc core: a value kept for the next calculation (2.2.1, refactor/kept-values-221, NG-119), the one place that says whether it is exact, which of its
// decimals are approximate and how far they are right, with how many digits and from what it was worked out. #n, ans, M+, RPN, a line edited or worked out
// again and the tools take it from here (ofRow, ofReply, ofItem) and give it to the engine with forEngine. Until then each of them guessed it from the text
// (NG-95, 97, 119, 126). The functions of the texts below were in page/app/0120.
import { cutPoint, cutZeros } from './numbers.ts';
import { isName } from './names.ts';
import { parse } from './tree.ts';
import { forEngine as forEngineText } from './write.ts';
import { lastForm, lastPlain, perForm } from './answer.ts';
import { unsure } from './asks.ts';
import { asShown } from './pairs.ts';
import { ansIn, fromAnswer } from './lex.ts';
import { longOf, unitsKept } from './vars.ts';
import { givenNames } from './symbols.ts';
import { bare, bareIn, ends, longIn, nearIn, padSure, spanOf, spreadOf } from './width.ts';

/** A line of the history (its parts: history.ts), as it was kept by any version. */
export type Row = { readonly input?: unknown; readonly result?: unknown; readonly approx?: unknown; readonly base?: unknown; readonly cmp?: unknown; readonly prec?: unknown;
  readonly expr?: unknown; readonly shownRound?: unknown; readonly big?: unknown; readonly cut?: unknown; readonly tool?: unknown; readonly near?: unknown; readonly angle?: unknown };
export const APPROX_DEC = Object.freeze(/^[−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?$/);
const namesAns = (t: unknown): boolean => ansIn(String(t == null ? '' : t)).length > 0;

/** "π² − 4 ≈ 5.869604401" → "π² − 4". */
export function firstPart(result: string): string {
  // "π² − 4 ≈ 5.869604401" -> "π² − 4",  "1/2 = 0.5" -> "1/2"
  const cut = result.split(/ [≈=] /)[0];
  return cut || result;
}

/** A value as one term: in parentheses unless it is a number, a name, a list, a text or one call. */
export function wrapValue(t: string): string {
  if (/^[−-]?(?:\d[\d.]*(?:E[−-]?\d+)?|[\p{L}_][\p{L}\p{N}_]*|\[[^\]]*\]|"[^"]*")$/u.test(t)) return t;
  // (1.16.0, fix/insert-exact) one call of a function, as the exact form of an answer often is (cbrt(2), ln(2), sin(1 rad)):
  // without more parentheses around it
  const f = /^[\p{L}_][\p{L}\p{N}_]*\(/u.exec(t);
  if (f && t[t.length - 1] === ')') {
    let d = 0, i = f[0].length - 1;
    for (; i < t.length; i++) { if (t[i] === '(') d++; else if (t[i] === ')' && --d === 0) break; }
    if (i === t.length - 1) return t;
  }
  return '(' + t + ')';
}

/** The value of a line that has only the displayed text (kept by older versions), or null. */
export function legacyInsertText(h: Row): string | null {
  let t = String(h.result);
  if (/^[−-]?0[xbo][0-9A-Fa-f.\s]+$/.test(t)) return t.replace(/\s/g, '');  // already has a base prefix
  if (h.base !== undefined && Number(h.base) !== 10) { // num-ok: count (a base or an exponent)
    const pre = ({ 16: '0x', 2: '0b', 8: '0o' } as { [base: string]: string })[String(h.base)];
    const digits = t.replace(/\s/g, '');
    if (!pre || !/^[−-]?[0-9A-F.]+$/.test(digits)) return null;
    t = digits.replace(/^([−-]?)/, '$1' + pre);
  } else if (h.cmp) {
    const m = /^[\p{L}_][\p{L}\p{N}_]* = ([^|&<>≤≥≠=]+)$/u.exec(t);
    if (!m || / or | and /.test(m[1])) return null;
    t = m[1];
  } else {
    t = firstPart(t);
    // ((2.0.1, fix/ans-input) "ans \u2248 1.414\u2026" (ans \u00d7 1 after \u221a2, saved before 2.0.1 with the text "ans"): the decimal, not ans)
    if (namesAns(t)) { const l = lastForm(String(h.result)); t = l !== String(h.result) ? l : ''; }
    if (!t || namesAns(t)) return null;
  }
  return wrapValue(unitsKept(fromAnswer(t.replace(/[\u202f\u2009]/g, '')))); // (5 m with a variable m: 5 meter, NG-844)
}

/** The decimal of a value that is approximate with no exact form, or '' ('' for "3/7", "√(2)", and for an exact one). */
export function approxDecimal(text: unknown, approx: unknown): string {
  const t = String(text || '').replace(/^\((.*)\)$/, '$1').replace(/[\s\u202f\u2009]/g, '');
  return approx && APPROX_DEC.test(t) ? t.replace(/^-/, '−') : '';
}

/** The decimal of an approximate line as it is kept, with the zeros at its end that are sure, or ''. */
export function wideDec(h: Row): string { return h && h.input && typeof h.input === 'string' && !h.big && !h.cut && !h.tool ? approxDecimal(h.input, h.approx && !h.shownRound) : ''; }

// (NG-172) atan(2) in degrees is 63.43…, kept as arctan(2): after the angle unit was changed #1 × 2 was 2.21, and #n of ∫₀² 1/(1 + x²) dx, kept as (π × arctan(2)) / 180, another number altogether.
// The value of a line is a number, so arctan(2) of a line of another unit is given with the ratio of the two. unitNow: the unit that what is written will be worked out in ('' : not told)
let unitNow = (): string => '';
/** The angle unit of now is asked of the page. */
export const unitBy = (f: () => string): void => { unitNow = f; };
/** What f writes will be worked out in unit u (a line worked out again, in the unit of its own). */
export function inUnit<T>(u: string, f: () => T): T { const was = unitNow; if (u) unitNow = () => u; try { return f(); } finally { unitNow = was; } }
const RATIO: Readonly<Record<string, string>> = { 'rad deg': '180 / π', 'deg rad': 'π / 180', 'rad gra': '200 / π', 'gra rad': 'π / 200', 'deg gra': '10 / 9', 'gra deg': '9 / 10' };
/**
 * An expression whose value was kept in the unit from, for the unit to: arcsin, arccos and arctan (all that the engine writes: arc and three letters) times the ratio of the two; one that has its ratio already
 * (the memory, turned before) gets the one of the unit it came from.
 */
export function turned(text: string, from: string, to: string): string {
  if (from === to || !RATIO[to + ' ' + from] || !/(?<![\p{L}_])arc[a-z]{3}\(/u.test(text)) return text;
  let out = '', i = 0;
  for (const m of text.matchAll(/(?<![\p{L}_])arc[a-z]{3}\(/gu)) {
    if (m.index < i) continue; // (inside one that is written already)
    let k = m.index + m[0].length, deep = 1;
    for (; k < text.length && deep; k++) deep += text[k] === '(' ? 1 : text[k] === ')' ? -1 : 0;
    out += text.slice(i, m.index); i = k;
    const had = out.endsWith('(') ? ['rad', 'deg', 'gra'].find((u) => u !== from && text.startsWith(' × ' + RATIO[from + ' ' + u] + ')', k)) : undefined, of = had || from, by = RATIO[to + ' ' + of];
    if (had) { out = out.slice(0, -1); i = k + (' × ' + RATIO[from + ' ' + had] + ')').length; }
    const call = m[0] + turned(text.slice(m.index + m[0].length, k), from, to);
    out += by ? '(' + call + ' × ' + by + ')' : call;
  }
  return out + text.slice(i);
}
/** Whether the value of a line is written another way for the unit of now: ans of the engine is worked out in the unit of now, so it is put in. */
export const isTurned = (h: Row): boolean => insertText(h) !== asKept(h);

/** What a line of the history gives as one term, in the engine's form; null when it cannot be used. */
// (AWG 22.375, as the engine writes an amount of Aruban florins, is read as the wire gauge of 22.375: 1000 times it was 588,943 circular mils, CU-2)
export function insertText(h: Row): string | null { const t = asKept(h); return t && forUnit(t, h).replace(/(?<![\p{L}\p{N}_])AWG (\d[\d.]*(?:E[−+-]?\d+)?)/gu, '$1 (AWG)'); }
/** A text of line h (its exact form) for the unit of now. */
export const forUnit = (t: string, h: Row): string => (t.includes('arc') ? turned(t, String(h.angle || ''), unitNow()) : t);

// ---- the number of an answer of a tool, kept with a button (2.5.0, T-3): its number and its unit apart (2.6.0, refactor/history-260). Until then the two went on as one text, which was read again with the names
// of the user's: with byte := 5 the 10584000 byte of #1 were 10584000 × 5 (ChatGPT 12-30, R03), and so they were with GiB := 5, or with byte and bytes both given
const TOOL_DEC = '-?\\d{1,2000}(?:\\.\\d{1,2000})?(?:E-?\\d{1,5})?';
const TOOL_NUM = new RegExp('^(?:(' + TOOL_DEC + '(?:/\\d{1,2000})?)|(' + TOOL_DEC + '|\\(-?\\d{1,2000}/\\d{1,2000}\\)) (byte|[kMGTPE]i?B|bit|s|ms|µs|ns|min|h))$');
/** The number and the unit ('' : none) of a tool's answer, as it is kept, written in a history file and read back; null when a text is not one: a decimal or a fraction, and a unit of the computer. */
export function toolNumber(t: unknown): { readonly num: string; readonly unit: string } | null {
  const m = typeof t === 'string' ? TOOL_NUM.exec(t) : null;
  return m && { num: m[1] || m[2]!, unit: m[3] || '' };
}
const BINARY: Readonly<Record<string, string>> = { k: 'kibi', M: 'mebi', G: 'gibi', T: 'tebi', P: 'pebi', E: 'exbi' };
/** An amount of a tool as one term that is read as that unit whatever names the user has; null when every name of the unit is the user's (byte, bytes and octet: said that it cannot be used, not another number). */
function amountText(num: string, unit: string): string | null {
  const two = /^(.)iB$/.exec(unit), short = two && two[1] === 'k' ? 'KiB' : unit, long = two ? BINARY[two[1]!] + 'byte' : unit === 'byte' || unit === 'bit' ? unit : longOf(unit); // (kiB, as the tools write it, is no unit of the engine: #n × 2 was refused)
  if (givenNames()[Symbol.iterator]().next().done) return '(' + num + ' ' + short + ')';
  for (const u of new Set([short, long, long + 's'])) for (const by of [' ', ' × ']) { // (×: (1/3) seconds with s and second given is read as second·s, and (1/3) × seconds as the unit)
    const t = '(' + num + by + u + ')', tree = parse(t), e = tree.k === 'refused' || tree.k === 'other' ? '' : forEngineText(tree);
    if (typeof e === 'string' && new RegExp('[*(]' + u + '\\)*$').test(e)) return t;
  }
  return null;
}
function asKept(h: Row): string | null {
  if (h.big || h.cut || (h.tool && typeof h.input !== 'string')) return null; // ((2.0.0) a line of a tool of IT: its answer is text; (NG-735) or a number beside it, 1 (true))
  if (typeof h.input === 'string' && /[=<>≤≥≠] ?[^=]* (?:and|or) .*[=<>≤≥≠]/.test(h.input)) return null; // (x = 1 and y = 6: no one value; #n × 3 was 3(x = 1 and y = 6); x = 0 or 2^x × x² = 1: it was 3(x = 1), NG-171)
  const tool = h.tool ? toolNumber(h.input) : null; if (tool && tool.unit) return amountText(tool.num, tool.unit);
  // the engine's text is already the value: for "x = 2" it is 2, for "x = 2 or x = −2" [2  −2]; ((2.0.1, fix/ans-input) not a text
  // that names ans, saved before 2.0.1: the line's decimals, see ansResolved())
  if (wideDec(h)) return bare(String(h.input)); // ((2.2.1, NG-97) without the zeros kept for its width
  if (h.input && !namesAns(h.input)) return wrapValue(unitsKept(fromAnswer(String(h.input))).replace(/'([\p{L}_][\p{L}\p{Nd}_]*)'/gu, '\\$1')); // 't' -> \t
  return legacyInsertText(h);
}

/** Half a unit of the last digit of a decimal: "0.78343051" → "5E-9", "12" → "5E-1", "1.25E7" → "5E4". */
export function halfUlp(dec: unknown): string {
  const m = /^[−-]?\d+(?:\.(\d+))?(?:E([−+-]?\d+))?$/.exec(String(dec));
  if (!m) return '';
  if (!/[1-9]/.test(String(dec).split('E')[0])) return '0'; // ((2.2.1, NG-25) ≈ 0 with no digit after it (0.4! × 0) is a 0, as ans has it, not 0 ± 0.5: #1 + 1/3 was "no digit is sure")
  return '5E' + ((m[2] ? Number(m[2].replace('−', '-')) : 0) - (m[1] ? m[1].length : 0) - 1); // num-ok: count (a base or an exponent)
}

// An approximate decimal of a list (Kept.near): "0.390241861864", known to half a unit of its last digit; or with how far it is known where that is more,
// "34.26896792032~34.2689679203215±5.5E-14" (width.spanOf, NG-603)
const NEAR = /^([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?)(?:~([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?±\d+(?:\.\d+)?(?:E[−+-]?\d+)?))?$/;
const isNear = (t: unknown): t is string => typeof t === 'string' && NEAR.test(t);
/** The decimal of an entry of the list, as it is shown and with its sure zeros. */
export const decOf = (near: unknown): string => (NEAR.exec(String(near || '')) || [])[1] || '';
const spanIn = (near: unknown): string => (NEAR.exec(String(near || '')) || [])[2] || '';

/** The expression with each approximate decimal of the list given its uncertainty (a whole number of its own, not a part of a longer one or of a name). */
export function applyUnc(expr: unknown, unc: unknown): string {
  const e = String(expr);
  if (!Array.isArray(unc) || !unc.length) return e;
  // ((2.2.1, NG-324) all of them in one pass, a digit of an exponent never: one after the other, "16" was found again in the ±5E-16 that the decimal before it had just
  // got, and [0.814920390890472i …, 16.0000000000000] of the memory was sent with ±5E-(16±5E-14): another number, and "E was ignored")
  const to = new Map<string, string>();
  for (const one of new Set(unc.filter(isNear))) {
    const w = decOf(one).replace(/^[−-]/, ''), span = spanIn(one).replace(/^[−-]/, '');
    // ((2.2.1, NG-97) in the list with the zeros that are sure, in the expression without them
    const d = bare(w), put = '(' + (span || d + '±' + halfUlp(w)) + ')';
    for (const q of [w, d]) if (!to.has(q)) to.set(q, put);
  }
  if (!to.size) return e;
  // ((2.2.0, QRF-75) the decimal as it is, every sign escaped: the "+" of 1.23E+4 was a repetition of the pattern, so it was not found)
  const any = Array.from(to.keys()).sort((a, b) => b.length - a.length).map((q) => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return e.replace(new RegExp('(?<![\\p{L}\\p{N}_.±]|\\dE[−+-])(?:' + any + ')(?![\\p{N}.]|E[−+-]?\\d)(?!\\s*±)', 'gu'), (q) => to.get(q)!);
}

/** "1.25E7" → { d: 125n, x: 5 } (125 × 10^5). */
export function decParts(dec: unknown): { d: bigint; x: number; e: string | undefined } | null {
  const m = /^([−-]?)(\d+)(?:\.(\d+))?(?:E([−+-]?\d+))?$/.exec(String(dec || '').trim());
  if (!m) return null;
  const f = m[3] || '';
  return { d: (m[1] ? -1n : 1n) * BigInt(m[2] + f), x: (m[4] ? Number(m[4].replace('−', '-')) : 0) - f.length, e: m[4] }; // num-ok: count (a base or an exponent)
}

/** "0.7834305107" → 10, "1.25E7" → 3, "120" → 3. */
export function sigDigits(dec: unknown): number { const p = decParts(dec); if (!p) return 0; const t = (p.d < 0n ? -p.d : p.d).toString(); return p.d === 0n ? 1 : t.length; }

/** Rounded to k significant digits, and one unit of the last digit. */
export function roundSig(dec: string, k: number): { text: string; ulp: string } {
  const p = decParts(dec);
  if (!p) return { text: dec, ulp: halfUlp(dec) };
  const neg = p.d < 0n, t = (neg ? -p.d : p.d).toString();
  if (t.length <= k) return { text: dec, ulp: halfUlp(dec) };
  const drop = t.length - k, q = 10n ** BigInt(drop), r = ((neg ? -p.d : p.d) + q / 2n) / q, x = p.x + drop;
  const E = p.e ? Number(p.e.replace('−', '-')) : 0, z = x - E, s0 = r.toString(); // num-ok: count (a base or an exponent)
  let s;
  if (z >= 0) s = s0 + '0'.repeat(z);
  else { const s1 = s0.padStart(-z + 1, '0'); s = s1.slice(0, s1.length + z) + '.' + s1.slice(s1.length + z); }
  return { text: (neg ? '−' : '') + s + (p.e ? 'E' + p.e : ''), ulp: '1E' + x };
}

/** Whether two approximate decimals can be the same value (each give or take half a unit of its last digit). */
export function decAgree(a: string, b: string): boolean {
  const A = decParts(a), B = decParts(b);
  if (!A || !B || Math.abs(A.x - B.x) > 4000) return false;
  const x = Math.min(A.x, B.x) - 1, k = (v: bigint, vx: number): bigint => v * 10n ** BigInt(vx - x);
  const diff = k(A.d, A.x) - k(B.d, B.x);
  return (diff < 0n ? -diff : diff) <= k(5n, A.x - 1) + k(5n, B.x - 1);
}

/** Without the zeros at its end. */
export const decNoEndZeros = (d: unknown): string => String(d).replace(/\.\d*0(?=E|$)/, cutPoint).replace(/\.(?=E|$)/, '');

// ((2.3.0, NG-234) two kinds of ± go to the engine: how far an approximate decimal is right, which the page adds (0.78±5E-9) and takes out of the answer again (settleUnc), and
// the one that a value has of its own, 4.5±2.3 m, which is the answer. Until then nothing told them apart, and 4.5±2.3 m, then #1 × 3, had "no digit that is sure". The page's
// own is written a±b, the value's uncertainty(a, b, 0): the same for the engine)
const NUMBER = '\\d+(?:\\.\\d+)?(?:E[−+-]?\\d+)?', SPREAD = new RegExp('(?<![\\p{L}\\p{N}_.])(' + NUMBER + ')±(' + NUMBER + ')', 'gu'), OWN = new RegExp('uncertainty\\((' + NUMBER + '), (' + NUMBER + '), 0(?:E\\d+)?\\)', 'g');
const OWN_SPREAD = new RegExp('([−-]?' + NUMBER + ')±(' + NUMBER + ')');
/** A value kept (its ± is its own) for the engine; line: of which line, as 0E12, which is 0: the same line twice is one source of error (source.ts). */
export const ownSpread = (t: string, line = 0): string => (t.includes('±') && !t.includes('"') ? t.replace(SPREAD, 'uncertainty($1, $2, 0' + (line ? 'E' + line : '') + ')') : t);
/** The value of a name without its ±, where that is only how far the digits of an approximate line are right (a := #1 of 0.84147): what uses it has no ± of its own (NG-578). */
export const withoutWidth = (t: string): string => t.replace(SPREAD, '$1');
/** An approximate value of the memory as it is shown: (5.81285627135378±5E-15) €/kg is 5.81285627135378 €/kg (MK-2: "M ≈ (5.81285627135378"); '' where it has no width, or one of its own. */
export const nearShown = (t: string): string => (t.includes('±') && !measuredText(t) ? withoutWidth(t).replace(/\(([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?)\)(?!\^)/g, '$1') : '');
/** The same as it is shown and typed. */
export const typedSpread = (t: string): string => (t.includes('uncertainty(') ? t.replace(OWN, '$1±$2') : t);

const AMOUNT = /^([−-]?(?:\p{Sc}|\p{Lu}{3} ))(\d+\.\d+)$/u, AMOUNT_OF = /^([−-]?(?:\p{Sc}|\p{Lu}{3} ))(\d{9,})\/(\d{9,})$/u;
/** Made with a rate: ≈, and shown in that money itself, told by its sign ($ × 0x0.0829 in base 16, $3.19E−2). €12345.678 × 1.2345678 on a phone of yen, shown in yen, is exact, and has no width. */
const byRate = (money: string, result: unknown): boolean => { const bare = (x: string): string => x.replace(/^[−-]/, '').trim(); return bare(lastForm(String(result))).startsWith(bare(money)); };
/** How many digits an amount is told with, zeros at its end too: a rate's has those the engine worked with; €12345.678 on a phone of euros, ≈ in base 16 or with two places, was typed. */
const toldDigits = (d: string): number => d.replace(/^0?\.0*|\./g, '').length;
/**
 * What a line keeps of the engine's text of its answer for the next calculation (input): a list in the order of the answer shown (pairs.asShown); an amount of money worked out with a rate with every
 * digit the engine tells, €87.8889084197574 (shown €87.8889, moneyShown), a decimal also where it is told as €1318333626296361/5000000000000 (MK-1, MK-3).
 */
export function inputKept(input0: string, result: unknown, approx: boolean, prec: unknown = 15): string {
  const input = perForm(input0);
  const m = approx ? AMOUNT_OF.exec(input) : null; if (m && byRate(m[1]!, result)) { const n = BigInt(m[2]!), d = BigInt(m[3]!), q = (n / d).toString(), k = 16 - (q === '0' ? 0 : q.length); if (d && k > 0) { const t = (n * 10n ** BigInt(k) / d).toString().padStart(k + 1, '0'); return m[1]! + decNoEndZeros(roundSig(t.slice(0, -k) + '.' + t.slice(-k), 15).text); } }
  const a = approx ? AMOUNT.exec(input) : null; return a && byRate(a[1]!, result) && toldDigits(a[2]!) >= Math.min(15, Number(prec) || 15) ? decNoEndZeros(input) : asShown(input, result); // num-ok: count
}
/** The amounts of money in an expression with 12 digits or more, "87.8889084197574": one of a line by a rate that was tapped or recalled is found by its digits. (11.3480052371202 (AWG): the money whose name is a function too) */
export const moneyLong = (expr: string): string[] => [...expr.matchAll(/(?:\p{Sc}|\p{Lu}{3}(?=[ *(]))[ *(]*(\d+\.\d{3,})(?![\d.E])|(?<![\d.])(\d+\.\d{3,}) ?\*?\(\p{Lu}{3}\)/gu)].map((m) => decNoEndZeros(m[1] || m[2]!)).filter((d) => d.replace(/^0?\.0*|\./g, '').length > 11);
/** A sum of money in two currencies, as the engine writes its width: (¥3633.0263)±(¥0.000000000002321) is ¥3633.0263±0.000000000002321. */
export const moneySpread = (t: string): string => t.replace(/^\(([−-]?)(\p{Sc}|\p{Lu}{3} )(\d+(?:\.\d+)?)\)±\(\2(\d+(?:\.\d+)?(?:E[−-]?\d+)?)\)$/u, '$1$2$3±$4');
/** One amount of money without the width the page gives its decimal: €(87.8889084197574±5E-14) is €87.8889084197574. */
export const moneyBare = (t: string): string => t.replace(/^([−-]?(?:\p{Sc}|\p{Lu}{3} ))\((\d+\.\d+)±\d+(?:\.\d+)?E[−-]\d+\)$/u, '$1$2');
const MONEY_IN = /\p{Sc}|(?<![\p{L}\p{N}_])\p{Lu}{3}(?![\p{L}\p{N}_])/gu;
/** 784.4 ¥/h of 5 $/h: is an answer in a money that is not the one, or not the only one, that was typed? */
export const otherMoney = (answer: string, typed: string): boolean => { const m = answer.match(MONEY_IN); return !!m && (!typed.includes(m[0]) || typed.match(MONEY_IN)!.some((x) => x !== m[0])); };
/** The amounts of a line in a text, €(5.60224089635854±5E-14), without the width that the page gave them: with it the engine gives them in the money of the settings, and the memory of 1000 JPY to € was ¥1000 (BR-4). */
export const moneyPlain = (t: string): string => t.replace(/((?<![\p{L}\p{N}_])(?:\p{Sc}|\p{Lu}{3}(?=[ *])) ?\*?)\((\d+\.\d{5,})±5(?:\.\d+)?E[−-]\d+\)|\((\d+\.\d{5,})±5(?:\.\d+)?E[−-]\d+\)(?= ?\*?\(?(?:\p{Sc}|\p{Lu}{3}(?![\p{L}\p{N}_]))(?!\)* ?\/))/gu, (_, m: string | undefined, a: string, b: string) => (m ? m + a : b));
/** An amount of money worked out with a rate as it is shown: 4 decimals, 2 from 10 000 on, none from a million on (as the engine writes one); 3 digits at least. */
export function moneyShown(t: string): string {
  const m = AMOUNT.exec(t); if (!m) return t;
  const whole = m[2]!.replace(/^0?\..*|\..*/, '').length, d = whole > 6 ? 0 : whole > 4 ? 2 : 4, k = whole ? whole + d : Math.max(3, d - /^0?\.(0*)/.exec(m[2]!)![1]!.length);
  return m[2]!.split('.')[1]!.length <= d ? t : m[1]! + decNoEndZeros(roundSig(m[2]!, k).text);
}

/** The same of a price for each of something, worked out with a rate: 1568.81701529267 ¥/h is shown 1568.817 ¥/h (SC-1: its unit was cut off on a small screen). */
export const priceShown = (t: string): string => t.replace(/^([−-]?)(\d+\.\d{5,}) (\p{Sc}|\p{Lu}{3})(?=\/\S)/u, (_, m: string, d: string, c: string) => m + moneyShown('¥' + d).slice(1) + ' ' + c);

/** A value kept: its text in the engine's form as it is shown; exact, or its approximate decimals, each with the zeros at its end that are sure (their width is half a unit of the last digit); the digits it was worked out with (0: not known) and its expression. */
export type Kept = { readonly text: string; readonly exact: boolean; readonly near: readonly string[]; readonly digits: number; readonly from: string };
/** As a line of the history keeps it: input, and near where it is more than one decimal (1.13 m), or one that is known further than its digits. */
export type Fields = { readonly input: string; readonly near?: readonly string[] };
const digitsOf = (h: Row): number => Number(h.prec) || 0; // num-ok: count

/** The decimal shown of an answer (base 10, not cut), or ''. */
export function shownDecimal(h: Row): string {
  if (h.cut || (h.base !== undefined && String(h.base) !== '10')) return '';
  const t = lastPlain(String(h.result || ''));
  return APPROX_DEC.test(t) ? t : '';
}
/** The same of an answer with a unit, 1.78214867681232E95424 m: its text to be read again, and its decimal; or null (2.6.0, L01: a big one with a unit was "too long, or text", and ans × 3 after it had an answer). */
function shownAmount(h: Row): { readonly text: string; readonly near: string } | null {
  const m = h.cut || (h.base !== undefined && String(h.base) !== '10') ? null : /^(\S+) ([\p{L}°µΩ][\p{L}\p{Nd}°µΩ²³⁴⁵⁶⁷⁸⁹⁻¹⁰^·*/()−-]*)$/u.exec(String(h.result || '').split(' ≈ ').pop()!);
  return m && APPROX_DEC.test(m[1]!) ? { text: wrapValue(unitsKept(m[1]! + ' ' + m[2]!)), near: m[1]! } : null;
}
// the approximate decimals of an input: its one decimal; the list kept with it; else the long ones (kept before 2.2.1, or read from a file)
function partsOf(h: Row): readonly string[] {
  if (!h.approx || h.shownRound) return [];
  const one = wideDec(h) || (h.input ? '' : approxDecimal(insertText(h), true));
  if (one) { const told = Array.isArray(h.near) && h.near.length === 1 ? h.near[0] : ''; return [isNear(told) && decOf(told) === one ? told : one]; }
  if (typeof h.input !== 'string') return [];
  const tool = h.tool ? toolNumber(h.input) : null; if (tool && Array.isArray(h.near)) return [tool.num].filter(isNear); // (an estimate: the line has its whole value there, "3 byte", which is no decimal, and was exact)
  return Array.isArray(h.near) ? h.near.filter(isNear) : longIn(h.input, String(h.expr || ''), digitsOf(h) || 15);
}
/** The value of a line of the history, of any version; null when it gives none. A line too long to keep: the decimal it shows. */
export function ofRow(h: Row): Kept | null {
  const text = insertText(h), long = text === null && h.big ? shownDecimal(h) : '', amount = text === null && h.big && !long ? shownAmount(h) : null;
  if (text === null && !long && !amount) return null;
  const near = long ? [long] : amount ? [amount.near] : partsOf(h);
  return Object.freeze({ text: text === null ? long || amount!.text : text, exact: !near.length, near: Object.freeze(near.slice()), digits: digitsOf(h), from: String(h.expr || '') });
}
/** What is kept of an answer whose exact form is not (own: that form, else ''): the decimal of "2 a ≈ 10.00±0.20", not the name in it; and whether it is approximate (NG-579). */
export const shownForm = (result: string, own: string): { readonly result: string; readonly approx: boolean } => ({ result: own ? result : result.split(' ≈ ').pop()!, approx: !!own && result.includes(' ≈ ') && APPROX_DEC.test(own) });
const widths = (t: string): number => t.split('±').length - 1;
/** 5 m ± 1 cm: the engine's exact form of 5.000±0.010 m is 5.0 m, and M+ and #n had the 5 m as exact; the answer shown is kept then, as in 2.2.0 (NG-733). 10.00±0.20 + 6.00±0.40i with the form 10 + 6.00±0.40i too: each ± counts (ER-5). */
export const widthLost = (result: unknown, input: string, base: unknown): boolean => (String(base || 10) === '10' && widths(String(result).split(' ≈ ').pop()!) > widths(input))
  // (5 °F², 66641.4225 K²: a power of °F is worked out from its zero, and 3 × 5 °F² is not 15 °F²; the answer is kept, NG-570)
  || (/°F[\^²³⁴-⁹⁻]/.test(input) && !String(result).includes('°F'));
/**
 * x ≈ 1.8115900829825 or x = 0, whose text of the engine is again an equation (x = 0 or e^(3 − x) − x² = 0): #n × 3 of it was 3(x = 0), and so was ans × 3 after the line was edited. The solutions
 * as they are shown with prec digits (not rounded to places: x ≈ −19.35 is no value for the next line), each ≈ with its width; one alone, or a list as of x² = 2. null: the engine's text is the value, or no numbers are shown (NG-171).
 */
export function solutions(result: unknown, input: string, base: unknown, prec: unknown): Fields | null {
  if (String(base || 10) !== '10' || !/[=≈≠<>≤≥]/.test(input)) return null;
  const of = String(result).split(' or ').map((t) => /^(\S+) ([=≈]) ([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?(±\d+(?:\.\d+)?(?:E[−+-]?\d+)?)?)$/.exec(t));
  if (!of.every((m) => m && isName(m[1]!) && m[1] === of[0]![1] && (m[2] === '=' || !!m[4] || sigDigits(m[3]!) > Number(prec) - 3))) return null; // num-ok: count
  const near = of.filter((m) => m![2] === '≈' && !m![4]).map((m) => m![3]!), text = of.map((m) => m![3]).join('  ');
  return { input: of.length > 1 ? '[' + text + ']' : text, ...(near.length && of.length > 1 ? { near } : {}) };
}
const ONE = new RegExp('^[−-]?' + NUMBER + '(?=[^±\\d]*$)');
/** 1 m of 1.67±0.12 m: the unit of an answer with one error of its own; '' for any other, and for a sum: 0.09 + 0.0±2.0i was asked as a part of 0.09 + 1i, and M+ kept 0.00803±1.98393i (CI-1). shown: the answer in another base, 0x200.0±0x1.0, whose decimal form 5.1E2 has none. */
export const oneSpread = (answer: string, shown = ''): string => (widths(answer) === 1 && OWN_SPREAD.test(answer) && !/\d/.test(answer.replace(OWN_SPREAD, '').replace(/[\^²³][−-]?\d*/g, '')) ? answer.replace(OWN_SPREAD, '1') : widths(shown) === 1 && !widths(answer) && ONE.test(answer) ? answer.replace(ONE, '1') : '');
/** An answer with one error of its own, 1.67±0.12 m, with more of its digits (width.spreadOf); '' where the engine's value (the event "ans") does not have them. */
export function spreadKept(answer: string, value: string): string {
  const own = widths(answer) === 1 ? OWN_SPREAD.exec(answer) : null, known = own && value.length < 10000 ? /^[^()]*(interval\([^()]*\))[^()]*$/.exec(value) : null, at = known && ends(known[1]!), full = at ? spreadOf(own![1]!, own![2]!, at) : '';
  const bare = (t: string): string => t.replace(/\.\d*0(?=±|E|$)/g, cutPoint).replace(/\.(?=±|E|$)/g, '');
  return full && (bare(full) === bare(own![0]) ? answer : answer.replace(own![0], full)); // (5.00±0.10 has all of its digits: as it is shown)
}
const SPREADS = new RegExp('([−-]?' + NUMBER + ')±(' + NUMBER + ')', 'g'), INTERVALS = /interval\(([^,()]{1,40000}), ([^,()]{1,40000})\)/g;
/** The same of an answer with several, [1.234±0.012  2.00±0.46], 3.142±0.013 + 4i, the solutions of x² = 4±0.1: each with the interval of the value that is its own, in their order; and the value without
 * these (rest): the 4 of 0.429±0.018 + (4/7) × i was taken for the approximate 0.411…0.446, and three times it had ±0.22i (ER-18). null: not each of them is found in the value. */
function spreadsKept(answer: string, value: string): { readonly text: string; readonly rest: string } | null {
  if (!answer.includes('±') || answer.length > 40000 || value.length > 400000) return null;
  const all = [...value.matchAll(INTERVALS)], turned = (t: string): string => (/^[−-]/.test(t) ? t.slice(1) : '-' + t); let next = 0, rest = value, lost = all.length > 200 || widths(answer) > 200;
  const text = lost ? '' : answer.replace(SPREADS, (own: string, mid: string, far: string) => {
    for (let i = next; !lost && i < all.length; i++) {
      const [whole, a, b] = [all[i]![0], all[i]![1]!, all[i]![2]!], full = spreadOf(mid, far, [a, b]) || spreadOf(mid, far, [turned(b), turned(a)]); // (3 − 4.0±0.2i: the sign stands before it)
      if (full) { next = i + 1; rest = rest.replace(whole, '1'); return bareIn(full) === bareIn(own) || widths(full) !== 1 ? own : full; }
    }
    lost = true; return own;
  });
  return lost ? null : { text, rest };
}
const COMPLEX = /^[−\-+\d.()\/ ×E±√π]*i$/;
/** What the engine is asked for the two ends of each error in the answer of ex, where it has several parts, [1.234±0.012  2] or 3.142±0.013 + 4i, and came without its value (M+, whose list had the two digits
 * shown of each, ER-18); '' for any other. */
export function endsAsked(answer: string, ex: string): string {
  if (!answer.includes('±') || answer.length > 2000 || ex.length > 4000) return '';
  const ends2 = (e: string): string => 'lowerEndpoint(' + e + '), upperEndpoint(' + e + ')', n = answer[0] === '[' ? parse(answer) : null;
  if (COMPLEX.test(answer)) return '[' + ends2('re(' + ex + ')') + ', ' + ends2('im(' + ex + ')') + ']';
  const ask = n && n.k === 'matrix' ? n.rows.flatMap((r, i) => r.map((x, k): string | null => {
    const t = answer.slice(x.a, x.b).replace(/^\((.*)\)$/, '$1'), one = t.includes('±') ? oneSpread(t) : '', u = one ? parse(one) : null;
    return !t.includes('±') ? '' : u && u.k !== 'other' && u.k !== 'refused' ? ends2('element(' + ex + ', ' + (i + 1) + ', ' + (k + 1) + ')/(' + String(forEngineText(u)) + ')') : null;
  })) : [];
  return ask.length && ask.length < 200 && !ask.includes(null) ? '[' + ask.filter(Boolean).join(', ') + ']' : '';
}
/** What is kept of that answer, with the ends told: [1.2217  1.2463]. */
export function endsGiven(answer: string, told: string, h: Row): Fields | null {
  const l = /^\[(.*)\]$/.exec(told.trim()), v = l ? l[1]!.trim().split(/\s+/) : [], value = v.map((x, i) => (i % 2 ? '' : 'interval(' + x + ', ' + (v[i + 1] || x) + ')')).filter(Boolean).join(' ');
  return v.length && v.length % 2 === 0 && spreadsKept(answer, value) ? answered(answer, value, h) : null;
}
/** 5.1E2 or 1.5 km, the engine's decimal form of 0x200.0±0x1.0, with the error that value has: 512±1 (base 16: M+ of 512±1 was 510±5, ER-3). With a ± of its own: spreadKept. */
export function spreadBack(input: string, value: string): string {
  if (input.includes('±')) return spreadKept(input, value);
  const m = ONE.exec(input), known = m && /^[^()]*(interval\([^()]*\))[^()]*$/.exec(value), at = known && ends(known[1]!), full = at ? spreadOf(m![0], '', at) : '';
  return full && input.replace(m![0], full);
}
/** The engine's form of an answer; where it has lost an error of it (widthLost), the answer shown with the digits of value, '' when there are none. */
export function notLost(result: unknown, input: string, base: unknown, value: string): string {
  const all = solutions(result, '=', base, 0), last = all ? all.input : String(result).split(' ≈ ').pop()!; // (x² = 4±0.1: both of them; the engine's text of them is [2.0  −2.0], ER-18)
  return !input ? input : widthLost(result, input, base) ? spreadKept(last, value) || (spreadsKept(last, value) || { text: '' }).text : String(base || 10) !== '10' && widths(last) > widths(input) ? spreadBack(input, value) : input;
}
/**
 * What a line keeps of an answer. value: the engine's value with its two ends (the event "ans"); used: the lines whose text was put into input for ans.
 * The one decimal gets its sure zeros; the others are listed where they are approximate (none listed: the text is exact).
 */
export function answered(input: string, value: string, h: Row, used: readonly Row[] = []): Fields {
  input = input.replace(/^\(([−-]?[^()]*±[^()]*)\)$/, '$1'); // (L28: ans + 0 after 15.37±0.01 is ans itself, put in as one term: kept with brackets or without, as the engine's reply came first or the line's own text)
  if (!h.approx) return { input };
  const own = spreadKept(input, value); if (own) return { input: own };
  const each = spreadsKept(input, value); if (each) { const near = used.flatMap((p) => (ofRow(p) || { near: [] }).near).concat(nearIn(each.text, each.rest, digitsOf(h) || 15)); return near.length || longIn(each.text, String(h.expr || ''), digitsOf(h) || 15).length ? { input: each.text, near } : { input: each.text }; }
  const sum = AMOUNT.exec(input); if (sum) return !byRate(sum[1]!, h.result) || sum[2]!.replace(/^0?\.0*|\./g, '').length < 12 ? { input } : { input, near: [sum[2]!] }; // (money by a rate: what is worked out of it is ≈, and shown as money is. One that ends, ¥220368.96, has all its digits: no width)
  // (5 $/kg to ¥/lb, 355.801714031464 ¥/lb: a price by a rate, in the money of the settings, where the engine has no rate left to say so: #n × 3 was "=", BR-4)
  const price = /^[−-]?(\d+\.\d+) (?:\p{Sc}|\p{Lu}{3})(?![\p{L}\p{N}_])/u.exec(input); if (price && toldDigits(price[1]!) > 11) return { input, near: [price[1]!] };
  const prec = digitsOf(h) || 15, d = approxDecimal(input, true);
  if (d) {
    const at = ends(value), dec = at ? padSure(d, at, prec) : '', span = at ? spanOf(dec, at, prec) : '';
    return span ? { input: dec, near: [dec + '~' + span] } : { input: dec || input };
  }
  const near = used.flatMap((p) => (ofRow(p) || { near: [] }).near).concat(nearIn(input, value, prec));
  return near.length || longIn(input, String(h.expr || ''), prec).length ? { input, near } : { input };
}
/** The same of an answer that came without its ends (M+, an edit, a tool): far, how far the value may be from its one decimal ('' when not asked or not known). */
export function replied(input: string, far: string, h: Row): Fields {
  const d = approxDecimal(input, h.approx);
  return { input: d && far ? padSure(d, { err: far }, digitsOf(h) || 15) : input };
}
/** Whether how far it may be is worth asking: one approximate decimal, with fewer digits than it was worked out with. */
export const asksFar = (input: unknown, h: Row): boolean => { const d = approxDecimal(input, h.approx); return !!d && sigDigits(d) < digitsOf(h); };

/**
 * A width that is the value's own (5 ± 0.1 as typed, and what was worked out of it), not one the page gives an approximate decimal: the answers of it keep their ±
 * (NG-734: #1 × 3 was 15 where ans × 3 is 15.00±0.30, and sin of it "no digit is sure"). As a use of the line: text, and plain without the width.
 */
export function measured(k: Kept): Given | null {
  return k.exact && unsure(k.text) ? { text: k.text.replace(/^\(([^()]*)\)$/, '$1'), plain: k.text.replace(/^\(([^()]*)\)$/, '$1').replace(/±\d+(?:\.\d+)?(?:E[−+-]?\d+)?/g, ''), p: 0, low: false } : null;
}
/** The same of a text of the memory: its width is one typed (5.00±0.10) unless it is written as the page writes those of its decimals (±5E-11). */
export const measuredText = (t: string): boolean => /±\d+(?:\.\d+)?(?![\d.]|E)/.test(t);

/** What the engine is given: text, its approximate decimals with their width; plain, without; p, the digits it was worked out with; low: fewer than prec. */
export type Given = { readonly text: string; readonly plain: string; readonly p: number; readonly low: boolean };
/** again: the decimal of it worked out again with more digits, or ''. A decimal with many more digits than prec is rounded (10 more are kept). */
export function forEngine(k: Kept, prec: number, again = ''): Given {
  if (k.exact) return { text: ownSpread(k.text), plain: k.text, p: k.digits, low: false };
  const own = decOf(k.near[0]), span = again ? '' : spanIn(k.near[0]);
  if (!APPROX_DEC.test(k.text)) return { text: applyUnc(ownSpread(k.text), k.near), plain: k.text, p: k.digits, low: k.digits > 0 && k.digits < prec };
  const p = k.digits || sigDigits(own);
  if (span) { const [mid, far] = span.split('±') as [string, string]; return { text: mid + '±' + far, plain: mid, p, low: p < prec }; }
  let use = again || own, u = halfUlp(use);
  if (sigDigits(use) > prec + 10) { const r = roundSig(use, prec + 10); use = r.text; u = r.ulp; }
  return { text: bare(use) + '±' + u, plain: bare(use), p, low: !again && p < prec };
}

/** As the stack of RPN keeps it beside its answer: x, and w where it is more than one decimal. */
export const toItem = (k: Kept): { x: string; w?: readonly string[] } => (!k.exact && APPROX_DEC.test(k.text) ? { x: decOf(k.near[0]) || k.text, ...(spanIn(k.near[0]) ? { w: k.near } : {}) } : k.exact ? { x: k.text } : { x: k.text, w: k.near });
/** The value of an item of the stack; approx: whether its answer was ≈. */
export function ofItem(x: string, approx: boolean, w: unknown, digits: number): Kept {
  const d = approxDecimal(x, approx), told = Array.isArray(w) ? w.filter(isNear) : [], near = d ? [told.length === 1 && decOf(told[0]) === d ? told[0]! : d] : approx && Array.isArray(w) ? told : approx ? longIn(x, '', digits || 15) : [];
  return { text: d ? bare(d) : x, exact: !near.length, near, digits, from: '' };
}
/** 1 and 0 of the answers true and false, '' of any other: 1.5±0.1 > 0 went into the memory as 1±5E−14. */
export const truthOf = (answer: unknown): string => (answer === 'true' ? '1' : answer === 'false' ? '0' : '');
/** An answer in plainer signs: 0 for −0 (−1E−9 with two decimal places), and no ≈ for a power of ten or a number that is shown whole, 1E400001 as it was typed: the engine says
 * "approximate" of every number of which it does not write all the zeros. e: the expression sent. */
export function plainAnswer(e: string, answer: string, approx: boolean): { readonly result: string; readonly approx: boolean } {
  const parts = (t: string): string => { const m = /^(\d+)(?:\.(\d*))?[Ee]\+?(\d+)$/.exec(t); if (!m) return ''; const d = (m[1] + (m[2] || '')).replace(/^0+/, ''), z = cutZeros(d); return z && z + 'E' + (BigInt(m[3]) - BigInt((m[2] || '').length) + BigInt(d.length - z.length)); };
  // (with a unit too, 1E100000 m: 2.6.0, L01)
  const [num, unit] = ((t) => (t ? [t[1]!, t[2]!] : [answer, '']))(/^(\S+)( [\p{L}°µΩ][\p{L}°µΩ²³]*)$/u.exec(answer)), of = unit && e.replace(/\*/g, ' ').endsWith(unit) ? e.slice(0, -unit.length) : e;
  const typed = parts(of.replace(/^10\^\(?(\d+)\)?$/, '1E$1')), whole = approx && typed !== '' && (!unit || of !== e) && parts(num) === typed;
  // (−0 is 0, but −0x4 is −4: NG-168)
  return { result: answer.replace(/(^|[≈=[(;] ?| {2})[−-]0(?![\d.,\p{L}])/gu, '$10'), approx: approx && !whole };
}

/** What is kept for a name that is given an amount (x := 5 ft to cm): the amount as the engine read it back, for the engine; near: it is not exact (the name keeps its width). null where that is no amount with a unit, or is
 *  an equation. (2.6.0, L03: the engine keeps the 5 ft of it, and x × 2 was 10 ft) */
export function forName(input: unknown, approx: boolean, digits: number): { readonly expr: string; readonly near: boolean } | null {
  if (typeof input !== 'string' || !/[\p{L}\p{Sc}°%]/u.test(input) || /[=<>≤≥]/.test(input)) return null;
  const k = ofItem(input, approx, undefined, digits);
  return { expr: '(' + forEngine(k, Infinity).text + ')', near: !k.exact };
}
