// QCalc core: what an answer of the engine says (2.2.1, fix/answer-forms-221, NG-42 to NG-44): the one place that tells from its text whether the
// engine worked it out, and why not. The page puts the reason in words (undoneMessage). The text only: nothing is worked out here.
import { cutZeros } from './numbers.ts';
import { sameOrder } from './pairs.ts';
import { hasZeroPow } from './symbols.ts';
import { pmRight, settlePM } from './engine.ts';
import { FIXED } from './units.ts';

/** Why there is no answer; '' when there is one. call: the function it is about, as the engine wrote it; name: its name. */
export type Undone = { why: '' | 'zero' | 'slope' | 'sizes' | 'negfact' | 'zeropow' | 'notdefined' | 'pole' | 'large' | 'none' | 'integral' | 'sum' | 'limit' | 'matpower' | 'evenroot'; call?: string; name?: string };
/** How it was asked: exact: "Always exact" (what stays a function is then the answer, cos(2)); angle: the unit of the angles without one; base: of the numbers. */
export type Asked = { exact?: boolean; angle?: string; base?: number };

/** How it was asked, from the settings sent with it. */
export const askedAs = (o: { approx?: unknown; angle?: unknown; base?: unknown }): Asked => ({ exact: o.approx === 'exact', angle: String(o.angle || 'rad'), base: Number(o.base) || 10 }); // num-ok: count

/** The last form of an answer ("tan(π / 2) ≈ tan(1.57…)": what is after the last = or ≈). */
export const lastForm = (t: string): string => t.split(/ [=≈] /).pop() || '';

// the end of the brackets that open at i, or −1
function closing(t: string, i: number): number {
  let d = 0;
  for (let k = i; k < t.length; k++) { if (t[k] === '(') d++; else if (t[k] === ')' && --d === 0) return k; }
  return -1;
}

/**
 * The text without the angles of complex numbers in polar form, "5(cos(a) + i × sin(a))" (setting "Complex number form": Polar): "5(polar)". Its cos and sin
 * are the way the number is written, not functions left undone: every complex answer was refused, 3 + 4i and √(−4) too (NG-42).
 */
export function withoutPolar(t: string): string {
  let out = '', from = 0;
  for (let i = t.indexOf('cos('); i >= 0; i = t.indexOf('cos(', i + 1)) {
    if (i < from || /[\p{L}\p{N}_]/u.test(t[i - 1] || '')) continue;
    const e = closing(t, i + 3);
    if (e < 0) break;
    const m = /^\s*([+−-])\s*(?:i\s*×?\s*)?sin\(/.exec(t.slice(e + 1, e + 24));
    if (!m) continue;
    const s = e + 1 + m[0].length - 1, e2 = closing(t, s);
    if (e2 < 0 || t.slice(s, e2 + 1) !== t.slice(i + 3, e + 1) || !(/i/.test(m[0].replace('sin', '')) || /^\s*×?\s*i(?![\p{L}\p{N}_])/u.test(t.slice(e2 + 1, e2 + 8)))) continue;
    out += t.slice(from, i) + 'polar'; from = e2 + 1;
  }
  return out + t.slice(from);
}

/** Whether a function of the calculus is still there (the engine or Giac gave the question back): the answer cannot be used. */
export const leftCall = (t: string): boolean => /∫|[Σ∏]\(|(?:^|[^\p{L}\p{N}_])(?:integrate|limit|solve|dsolve|desolve|diff|derivative|taylor|sum|product)\(/u.test(t);

/** Whether the function of any name is still there with its bracket (sin(5 kg), sin²(5 kg)). */
export const hasCall = (t: string): boolean => /[\p{L}²³]\(/u.test(t);

const REAL = '[−-]?\\d[\\d.]*(?:E[−+-]?\\d+)?';
const APART = new RegExp('(?<![\\p{L}\\p{N}_.])(' + REAL + ') × cos\\((' + REAL + ')\\) \\+ \\1i × sin\\(\\2\\)', 'gu');
const ERROR_PER = /(?<![\p{L}\p{N}_.(])([−-]?\d[\d.]*(?:E[−+-]?\d+)?±\d[\d.]*(?:E[−+-]?\d+)?)(?=[%‰‱])/gu, TIMES_PER = /(^| = )([^=≈%‰‱"]+) × (?=[%‰‱](?: [=≈] |$))/g;
/**
 * A percentage as it is read again: 12.0±1.0% is 12 with an error of 1 % of it, so that tapping the answer of 0.12±0.01 to % gave 12.00±0.12, a hundred times the value: (12.0±1.0)%; and 100 × √(2) × %,
 * where a value was missing: (100 × √(2))% (EQ-2).
 */
export const perForm = (t: string): string => (/[%‰‱]/.test(t) ? t.replace(ERROR_PER, '($1)').replace(TIMES_PER, '$1($2)') : t);
/**
 * The answer as it is to be read, where the engine's own writing of a complex number is another value or no number any more:
 * cis: its angle in brackets of its own: "1 cis (−5/6) × π" is 1 cis ((−5/6) × π) (NG-44: read again, it was (1 cis −5/6) × π);
 * polar, with few digits: "5.5242 × cos(2.0355) + 5.5242i × sin(2.0355)" as the others, 5.5242(cos(2.0355) + i × sin(2.0355));
 * polar with the angle 0, "(cos(0) + i × sin(0)) × gamma(1.2)": the real number itself;
 * a difference of 0 worked out with decimals has no angle: "(0 + 0i)(cos(1.57±(√(…δ(…" is 0;
 * the exact and the approximate form of a list, in one order (pairs.ts).
 */
export function answerForm(t0: string): string {
  const t = perForm(sameOrder(t0));
  if (!/cis|cos\(|δ/.test(t)) return t;
  if (/δ/.test(t) && /^(?:0|\(0 [+−-] 0i\))(?:\s?cis |\(cos\(|(?: ×)? ?e\^)/.test(t)) return '0';
  return t.replace(/((?:^|[^\p{L}\p{N}_])cis )(\([−-]?\d+(?:\/\d+)?\) × π)(?![\p{L}\p{N}_^²³])/gu, '$1($2)').replace(APART, '$1(cos($2) + i × sin($2))')
    .replace(/(?<![/^] ?|[\p{L}\p{N}_])\(cos\(0\) \+ i × sin\(0\)\)(?: × |(?=\())/gu, '').replace(/(?<=[)\d])\(cos\(0\) \+ i × sin\(0\)\)(?!\^)/g, '');
}

/**
 * The answer without an exact form that has ans in it: ans + #1, #1 being π, is 9.42477796076938, not "π + ans ≈ 9.42477796076938" (2.3.1, LB-2). In the history, or
 * copied, that ans is the one of another day. The engine leaves the name in the form when ans is a decimal and a value beside it is exact.
 */
export const withoutAns = (t: string): string => t.replace(/(^| = )[^=≈"]*(?<![\p{L}\p{N}_])ans[1-5]?(?![\p{L}\p{N}_])[^=≈"]* ≈ /gu, '$1');

/**
 * Whether "Always exact" kept the engine from the answer, so that the same is asked with decimals: an argument refused as no number of its range (π is none
 * then), or an ans that is a decimal left as its name, or an approximate value left with its width, (3 (0.0872664625997165) rad)±(1.5E−16 rad) for #1 × 3 (NG-726),
 * or a measured constant with nounit( ) about it, which no one can read: 3 u to kg was ((56794887 × nounit(R_∞ / electron_u)) / (…α²)) kg.
 */
export const refusedExact = (r: { messages?: unknown; result?: unknown }): boolean => /(?<![\p{L}\p{N}_])nounit\(/u.test(String(r.result || '')) || /±/.test(String(r.result || '')) && /\([−-]?\d+\.\d{8,}(?:E[−+-]?\d+)?\)/.test(String(r.result)) || /(?:^|[^\p{L}\p{N}_])ans[2-5]?(?![\p{L}\p{N}_])/u.test(String(r.result || ''))
  || (Array.isArray(r.messages) && r.messages.some((m) => m && m.type === 'error' && /^Argument \d+, .* must be an? (?:real |rational )?(?:number|integer)/.test(String(m.text || ''))));

/** The answer without the unit C of its coulombs (24 C, 3 J/C, 2 A·C): what is still a C is the constant, x² + C, 2C, x × C, 1 / (x + C). (NG-720, NG-721) */
export const noCoulombs = (t: string): string => t.replace(/(?<=\d[\s\u202f]|[/·])C(?![\p{L}\p{Nd}_])/gu, '1');
/** The answer with its constant as an unknown, to go on with: x² + C typed again is x² and a coulomb, and 3 × that was 3x² + 3 C (NG-731). */
export const constantKept = (t: string): string => (/'C'|"C"|\\C/.test(t) ? t : t.replace(/(?<![\p{L}_°\\'"/·]|\d[\s\u202f])C(?=[xyz]{0,3}(?![\p{L}\p{N}_'"]))/gu, '\\C'));
/** Whether a definite integral was answered with an antiderivative: "… + C". A digit C (base 13 and more, 0x7B.C) is no constant. */
export const withConstant = (text: string, base = 10): boolean => { const t = noCoulombs(text); return /[+−-]\s*C\s*$|^\s*C\s*[−+-]/u.test(t) || (base < 13 && /(?:^|[^\p{L}\p{N}_.,])C\s*$/u.test(t)); };

const NUM = '[−-]?(?:\\d[\\d.]*(?:E[−+-]?\\d+)?)', ARG = '\\(?(?:' + NUM + '\\s*×?\\s*π|[−-]?π|' + NUM + ')\\)?(?:\\s*\\/\\s*\\d+)?\\s*(?:°)?';
const LEFT = new RegExp('(?:^|[^\\p{L}\\p{N}_])(factorial|factorial2|multifactorial|gamma|lgamma|digamma|beta|zeta|tan|sin|cos|sec|csc|cot|mod|rem|fibonacci|lucas|root|erfinv|arg|bessely|igamma|lambertw|binomial|even|odd|powmod|Li)\\(\\s*(' + ARG + ')\\s*(?:,\\s*(' + ARG + ')\\s*)?\\)', 'gu');
// the number an argument is, near enough to know a whole number and a pole ("0.5π", "(3π) / 2", "−1", "1E30")
function value(t: string): number {
  const m = /^\(?([−-]?)([\d.]*(?:E[−+-]?\d+)?)\s*×?\s*(π?)\)?(?:\s*\/\s*(\d+))?\s*°?$/.exec(t.trim());
  if (!m || (!m[2] && !m[3])) return NaN;
  return (m[1] ? -1 : 1) * (m[2] ? Number(m[2].replace('−', '-')) : 1) * (m[3] ? Math.PI : 1) / (m[4] ? Number(m[4]) : 1); // num-ok: index (which of a few points it is: a whole number, a pole; never shown nor worked with)
}
/** What the number of an argument is, on its digits: sign −1, 0 or 1; whole, even; one; over: is its size more than 1. As a double 9007199254740993 is even and 1.0000000000000001 is 1 (R12, 2.4.0). null: with π, or no number. */
type Exact = { readonly sign: number; readonly whole: boolean; readonly even: boolean; readonly one: boolean; readonly over: boolean };
function exactly(t: string): Exact | null {
  const m = /^\(?([−-]?)(\d+)(?:\.(\d*))?(?:E([−+-]?\d+))?\)?(?:\s*\/\s*(\d+))?$/.exec(t.trim());
  if (!m) return null;
  const all = (m[2]! + (m[3] || '')).replace(/^0+/, ''), digits = cutZeros(all), den = BigInt(m[5] || '1');
  if (!digits) return { sign: 0, whole: true, even: true, one: false, over: false };
  if (den === 0n) return null;
  const e = Number((m[4] || '0').replace('−', '-')) - (m[3] || '').length + all.length - digits.length; // num-ok: index (the place of the last digit)
  const size = digits.length + e, far = m[5] ? m[5].length : 1; // (the places before the point)
  // (digits × 10^e over den: e < 0 is no whole number, the last digit is no 0)
  const twice = 2n * den, ten = (): bigint => { let r = 1n, b = 10n % twice; for (let k = e; k > 0; k = Math.floor(k / 2)) { if (k % 2) r = (r * b) % twice; b = (b * b) % twice; } return r; }; // (10^e, by squares)
  const left = e < 0 ? 1n : (BigInt(digits) % twice) * ten() % twice, whole = e >= 0 && left % den === 0n;
  const near = size <= far + 1 && size >= far - 1, a = near ? BigInt(digits) * (e > 0 ? 10n ** BigInt(e) : 1n) : 0n, b = near ? den * (e < 0 ? 10n ** BigInt(-e) : 1n) : 0n;
  return { sign: m[1] ? -1 : 1, whole, even: whole && left === 0n, one: near && !m[1] && a === b, over: near ? a > b : size > far };
}
// a point where a function has no value
function pole(f: string, a: number, x0: Exact | null, x1: Exact | null, arg: string, angle: string): boolean {
  const down = (x: Exact | null): boolean => !!x && x.whole && x.sign <= 0;
  if (/^(?:gamma|lgamma|digamma)$/.test(f)) return down(x0);
  if (f === 'factorial') return down(x0) && x0!.sign < 0;
  if (f === 'zeta') return !!x0 && x0.one;
  if (f === 'beta') return down(x0) || down(x1);
  if (!/^(?:tan|sec|cot|csc)$/.test(f)) return false;
  // ((A14, 2.4.0) a number of degrees is 90 + 180 k or it is not: tan(89.99999999°) is 5729577951.3 and was "a point with no value". Of radians, whose poles have π in them, the decimals to 13 digits)
  const turn = /°/.test(arg) || angle === 'deg' ? 180 : angle === 'gra' ? 200 : 0, half = /^(?:tan|sec)$/.test(f), n = turn ? exactly(arg.replace(/\s*°\s*$/, '')) : null;
  if (n && Math.abs(a) < 1e15) return n.whole && Math.abs(a) % turn === (half ? turn / 2 : 0);
  const x = a * (turn ? Math.PI / turn : 1);
  return Math.abs(half ? Math.cos(x) : Math.sin(x)) < 1e-12 * Math.max(1, Math.abs(x)) && Math.abs(x) < 1e6;
}

// (2.3.2, EQ-1) functions that came back as they were typed, root(−16, 4) = root(−16, 4), and were a line: why there is no value, '' where "Always exact" keeps the one that there is
const OUTSIDE = /^(?:root|erfinv|arg|bessely|igamma|lambertw|binomial|even|odd|powmod|Li)$/;
const outside = (f: string, a: Exact | null, b: Exact | null): '' | 'evenroot' | 'pole' => (f === 'root' && !!a && a.sign < 0 && !!b && b.sign !== 0 && b.even ? 'evenroot' : (f === 'arg' && !!a && !a.sign) || (f === 'erfinv' && !!a && a.over) || (f === 'bessely' && !!b && !b.sign) ? 'pole' : '');

/** Whether the answer is one, and why not. Until 2.2.1 this was in the page, on the text alone: what stays a function is the answer with "Always exact". */
export function undone(result: string, asked: Asked = {}): Undone {
  const all = withoutPolar(result), t = all.split(' ≈ ')[0] || '', last = lastForm(all), exact = !!asked.exact, angle = asked.angle || 'rad';
  if (/\]\s*[+−-]\s*\[/.test(t)) return { why: 'sizes' };
  if (/^factorial\(\s*[−-]\s*\d+\s*\)$|^\(\s*[−-]\s*\d+\s*\)!$/.test(t)) return { why: 'negfact' };
  if (/^interval\([a-z]+\(/.test(last)) return { why: 'slope' }; // (geodistance(35±0.1, …): the engine has no width for it, and gave two of the call, each with its values)
  if (/±\(.*\d \/ (?:√\()?0(?![\d.])/.test(last)) return { why: /^[^±]*\/ 0/.test(last) ? 'zero' : 'slope' }; // (√(0 ± 0.1), arcsin(1 ± 0.1): the error is multiplied by the slope there, 1/√0; the engine's formula of it was shown, ER-15; nothing that was typed divides by zero, ER-16)
  if (hasZeroPow(last)) return { why: 'zeropow' };
  if (/∞\)?\s*[−+-]\s*\(?[+−-]?∞/.test(last) || /(^|[^\d., ])0⁰/.test(last) || /∞\)?\s*\/\s*\(?[+−-]?∞/.test(last) || /(^|[^\d.,])0\s*×\s*\(?[+−-]?∞|∞\)?\s*×\s*0(?![\d.,])/.test(last)) return { why: 'notdefined' };
  // a function of numbers left as it is: why, where it can be told. With "Always exact" one that has a value is the exact answer: cos(2), ζ(3), Γ(1.2)
  // for 0.2! (NG-43: they were "no answer", "a point with no value", "too large")
  for (const m of last.matchAll(LEFT)) {
    const f = m[1] || '', arg = m[2] || '', a = value(arg), x0 = exactly(arg), x1 = m[3] === undefined ? null : exactly(m[3]), trig = /^(?:tan|sin|cos|sec|csc|cot)$/.test(f);
    const at = { call: m[0].replace(/^[^\p{L}]+/u, ''), name: f };
    if ((f === 'mod' || f === 'rem') && x1 && !x1.sign) return { why: 'zero' };
    if (OUTSIDE.test(f)) { const no = outside(f, x0, x1); if (LETTERS.test(noCoulombs(last)) || (exact && !no)) continue; return { why: no || 'none', ...at }; }
    // (1/7 of π and the like: the engine gives the decimals beside it, but with "Always exact")
    if (!exact && !/^[−-]?(?:\d[\d.]*(?:E[−+-]?\d+)?|π)$/.test(arg.trim()) && !pole(f, a, x0, x1, arg, angle)) continue;
    // ((2.3.1, NG-183) those that stay with "Always exact" whatever their size: rem(10^30 π, π) was "too large")
    const stays = exact && (trig || /^(?:zeta|digamma|beta|mod|rem)$/.test(f));
    if (!stays && (!Number.isFinite(a) || Math.abs(a) >= 1e15)) return { why: 'large' };
    if (pole(f, a, x0, x1, arg, angle)) return { why: 'pole', ...at };
    // (2.3.0, NG-456: taylor(cos(x), x, 1, 3) = cos(1) − sin(1)(x − 1) − …: with an unknown beside it sin(1) is the exact number, not one left. It was "no answer was found", and tan(1) "a point with no value")
    if (trig && LETTERS.test(noCoulombs(last))) continue;
    const whole = !!x0 && x0.whole;
    if (stays || (exact && ((/^(?:factorial|gamma|lgamma)$/.test(f) && !whole) || (/^(?:factorial2|multifactorial)$/.test(f) && whole && a >= -1)))) continue;
    // (tan(1.5707963267949): the decimals of a point with no value)
    if (/^(?:tan|sec|cot|csc)$/.test(f)) return { why: 'pole', ...at };
    if (/^(?:factorial|gamma|lgamma|fibonacci|lucas)$/.test(f) && (f !== 'factorial' || whole)) return { why: 'large' };
    return { why: 'none' };
  }
  const bang = /(?<![\d.])(\d[\d.]*)((?:E[−+-]?\d+)?)\)?\s*!(?!=)/.exec(all);
  if (bang && !(exact && /\./.test(bang[1] || '') && !bang[2])) return { why: 'large' };
  if (/∫\(|(?:^|[^\p{L}\p{N}_])integrate\(/u.test(last)) return { why: 'integral' };
  if (/[Σ∏]\(|(?:^|[^\p{L}\p{N}_])(?:sum|product)\(/u.test(last)) return { why: 'sum' };
  if (/(?:^|[^\p{L}\p{N}_])limit\(/u.test(last)) return { why: 'limit' };
  if (/√\(\s*\[|\]\s*\)?\s*\^\s*\(?[−-]?\d*\.\d/.test(last)) return { why: 'matpower' };
  return { why: '' };
}

// ---- the kind of a reply (2.2.1, refactor/reply-kinds-221, R5 and R6 of handoff/quality/root-causes-221.md) ------------------------------------------
// What a reply of the engine is, told once here and used everywhere by its kind: until then each place looked at the text of the answer, at the English of
// the messages and at the time-out by itself, and "no answer came" was the same null, NaN, '' or false as "it has no value".

/** A reply as the bridge gives it (Bridge.send, Bridge.giac), as much of it as is looked at here. */
export type Reply = { readonly ok?: unknown; readonly timeout?: unknown; readonly restart?: unknown; readonly refused?: unknown; readonly code?: unknown; readonly error?: unknown; readonly result?: unknown;
  readonly approx?: unknown; readonly deferred?: unknown; readonly asked?: Asked; readonly messages?: readonly ({ readonly type?: string; readonly text?: unknown } | null | undefined)[] };
/** Why nothing came: late: the time limit; stopped: by the user, or the engine started again; lost: no engine, no reply; later: not worked out yet (deferred). */
export type Absent = 'late' | 'stopped' | 'lost' | 'later';
/** Why it has no value, besides what undone says: error: the engine refused it, with message; refused: it was not sent; unsure: no digit of it is certain; empty. */
export type NoValue = Exclude<Undone['why'], '' | 'large' | 'integral' | 'sum' | 'limit' | 'none' | 'matpower'> | 'error' | 'refused' | 'unsure' | 'empty';
/** text: all of the answer; first: its first form (the exact one, when there are two); last: its last (the decimals). exact: is first exact, not decimals that were
 * rounded; numeric: an integral, or a part of it, was worked out by numbers ; byZero: the engine divided by 0 on the way; notAt: the x that the engine says it must not be ("x != 2"). */
export type Answered = { readonly text: string; readonly first: string; readonly last: string; readonly approx: boolean; readonly exact: boolean; readonly numeric: boolean; readonly byZero: boolean; readonly notAt: readonly string[] };
export type Kind =
  | ({ readonly kind: 'value' } & Answered) // a number, a unit, true, a matrix or a list of them
  | ({ readonly kind: 'form' } & Answered) // an expression with letters: 2x + C, x = 3
  | { readonly kind: 'left'; readonly why: 'integral' | 'sum' | 'limit' | 'none' | 'matpower'; readonly call?: string; readonly name?: string } // not worked out: asked again another way it may be
  | { readonly kind: 'novalue'; readonly why: NoValue; readonly message?: string; readonly call?: string; readonly name?: string }
  | { readonly kind: 'large' }
  | { readonly kind: 'absent'; readonly why: Absent };

const STOPPED = new Set(['cancelled', 'crash']);
const text = (v: unknown): string => String(v === null || v === undefined ? '' : v);
// letters that are no unit and no number of their own: x, y, z, n, the constant C (not °C; the coulombs are taken out before), a name in quotes or with \ (not "2026-12-23", a date)
const LETTERS = /(?<![\p{L}_.°])(?:[xyz]{1,3}|[nC]|\\\p{L}|"\p{L}[\p{L}\p{N}_]*")(?![\p{L}\p{Nd}_])/u;

/**
 * The kind of a reply. want: the digits that are needed: a value with fewer that are certain (a±b) is unsure (else its certain digits). The settings it was asked with
 * are taken from the reply (asked, put by the bridge).
 */
export function kindOf(r: Reply | null | undefined, want = 0): Kind {
  if (!r) return { kind: 'absent', why: 'lost' };
  if (r.timeout || r.code === 'timeout') return { kind: 'absent', why: 'late' };
  if (!r.ok) {
    if (r.restart || STOPPED.has(text(r.code))) return { kind: 'absent', why: 'stopped' };
    // (not sent, by the page: with its reason and an empty list of messages; a line that has no answer; a function Giac may not be asked)
    if (r.refused || r.code === 'ref' || r.code === 'refused' || (!r.code && r.error && Array.isArray(r.messages))) return { kind: 'novalue', why: 'refused', message: text(r.error) };
    return { kind: 'absent', why: 'lost' };
  }
  if (r.deferred) return { kind: 'absent', why: 'later' };
  const messages = r.messages || [], t0 = text(r.result).trim(), error = messages.find((m) => !!m && m.type === 'error');
  if (noted(messages, 'overflow') && !/^[≈\s]*[−-]?[\d.\s]+(?:E[−+-]?\d+)?$/.test(lastForm(t0))) return { kind: 'large' };
  if (error) return { kind: 'novalue', why: 'error', message: text(error.text) };
  if (!t0) return { kind: 'novalue', why: 'empty' };
  if (t0.includes('±') && want && pmRight(t0) < want) return { kind: 'novalue', why: 'unsure' };
  const t = t0.includes('±') && want ? settlePM(t0) : t0, u = undone(t, r.asked);
  const at = u.call === undefined ? {} : { call: u.call, name: u.name || '' };
  if (u.why !== 'slope' && noted(messages, 'zero') && /\/\s*0(?![\d.,])/.test(t)) return { kind: 'novalue', why: 'zero' };
  if (u.why === 'large') return { kind: 'large' };
  if (u.why === 'integral' || u.why === 'sum' || u.why === 'limit' || u.why === 'none' || u.why === 'matpower') return { kind: 'left', why: u.why, ...at };
  if (u.why) return { kind: 'novalue', why: u.why, ...at };
  if (leftCall(t.split(' ≈ ').pop() || '')) return { kind: 'left', why: 'none' };
  const forms = t.replace(/^≈\s*/, '').split(/ [=≈] /), first = (forms[0] || '').trim(), last = (forms[forms.length - 1] || '').trim();
  const approx = !!r.approx || t !== t0, said = messages.map((m) => text(m && m.text));
  const notAt = said.flatMap((m) => (/must be true:\s*(.*?)\.?\s*$/.exec(m) || ['', ''])[1]!.split(' and ')).flatMap((q) => (/^x\s*(?:!=|≠)\s*(.+)$/.exec(q.trim()) || []).slice(1)).map((q) => q.trim());
  return { kind: LETTERS.test(noCoulombs(t)) ? 'form' : 'value', text: t, first, last, approx, exact: !approx || t.includes(' ≈ '), numeric: said.some((m) => /integrate|approximated/i.test(m)), byZero: said.some((m) => /division by zero|undefined/i.test(m)), notAt };
}

/** The number that an answer is, for a graph, a table, a tool; or why there is none, a complex number and a form among them; or that no answer came. */
export type Num = { readonly kind: 'number'; readonly x: number } | { readonly kind: 'novalue'; readonly why: NoValue | 'left' | 'large' | 'complex' | 'form' } | { readonly kind: 'absent'; readonly why: Absent };
export function numberOf(k: Kind): Num {
  if (k.kind === 'absent') return k;
  if (k.kind === 'novalue') return { kind: 'novalue', why: k.why };
  if (k.kind === 'left' || k.kind === 'large') return { kind: 'novalue', why: k.kind };
  const t = k.last.replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/^\((.*)\)$/, '$1');
  if (/^[+-]?∞$/.test(t)) return { kind: 'novalue', why: 'notdefined' };
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[+-]?\d+)?$/i.test(t)) return { kind: 'novalue', why: /(?:^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_])|cis/u.test(t) ? 'complex' : 'form' };
  const x = Number(t); // num-ok: index (a place on a graph, a row of a tool; the answer itself stays a text)
  return Number.isFinite(x) ? { kind: 'number', x } : { kind: 'novalue', why: 'large' };
}

/** What is done with each kind. All of them must be given: a place that forgets that no answer may come does not pass the check of the types. */
export type OfKind<T> = { readonly value: (a: Answered, form: boolean) => T; readonly none: (k: Exclude<Kind, { kind: 'value' | 'form' | 'absent' }>) => T; readonly absent: (why: Absent) => T };
export function ofReply<T>(k: Kind, on: OfKind<T>): T { return k.kind === 'value' || k.kind === 'form' ? on.value(k, k.kind === 'form') : k.kind === 'absent' ? on.absent(k.why) : on.none(k); }
/** The number of a reply; none: what stands for it where there is no value; absent: what is done where no answer came (always given: without it the types say so). */
export function numberOr<A, B>(n: Num, none: A, absent: (why: Absent) => B): number | A | B { return n.kind === 'number' ? n.x : n.kind === 'novalue' ? none : absent(n.why); }

/** The text of an answer to go on with, its first form (√(2), not 1.41…); one that was not worked out has none. */
export type Txt = { readonly kind: 'text'; readonly text: string } | Exclude<Num, { kind: 'number' }>;
export function textOf(k: Kind): Txt { return ofReply<Txt>(k, { value: (a) => ({ kind: 'text', text: a.first }), none: (x) => ({ kind: 'novalue', why: x.kind === 'novalue' ? x.why : x.kind }), absent: (why) => ({ kind: 'absent', why }) }); }
export function textOr<A, B>(t: Txt, none: A, absent: (why: Absent) => B): string | A | B { return t.kind === 'text' ? t.text : t.kind === 'novalue' ? none : absent(t.why); }

/** The cells of a row that was asked, "[f(1), f(2), …]": their last forms, each by itself: one of them without a value is no fault of the others. error: the engine said one. */
export type Cells = { readonly kind: 'cells'; readonly cells: readonly string[]; readonly error: boolean } | { readonly kind: 'absent'; readonly why: Absent };
export function cellsOf(r: Reply | null | undefined): Cells {
  const k = r && r.ok && !r.timeout ? null : kindOf(r);
  if (k && k.kind === 'absent') return k;
  const t = ((text(r && r.result).split(' ≈ ').pop() || '').split(' = ').pop() || '').trim(), error = !(r && r.ok) || (r.messages || []).some((m) => !!m && m.type === 'error');
  return { kind: 'cells', cells: t.startsWith('[') && t.endsWith(']') ? t.slice(1, -1).trim().split(/\s{2,}/) : t ? [t] : [], error };
}

/** Whether a text came at all, whatever it says: for a reply that is passed on (kept as ans, worked out again, its notes looked for); what it says is told by kindOf. */
export const came = (r: Reply | null | undefined): boolean => !!r && !!r.ok && !r.timeout && !r.deferred && !!r.result;
/** The first form of an answer ("√(2) ≈ 1.41…": √(2)), of a line kept; the last is lastForm. */
export const firstForm = (t: string): string => t.split(' ≈ ')[0]!.split(' = ')[0]!.trim();
/** The last form with no space inside its number: "≈ 1 234.5" is 1234.5. */
export const lastPlain = (t: string): string => lastForm(t.replace(/^[≈=]\s*/, '')).replace(/[\s\u202f\u2009]/g, '');
/** What the messages of the engine are about: its English is read here only (a number of each message from the engine itself would take the place of this table). */
const NOTES = {
  ratio: /^Logarithmic ratio/, numbers: /^Definite integral was approximated/, limit: /^limit\(\) is incomplete/, zero: /^Division by zero/, onlyAt: /^The solution requires that x = /, overflow: /^Floating point (?:overflow|underflow)/,
  few: /^You need at least \d+ arguments? /, bits: /in shift\(\) must be an integer/, dfact: /in (?:factorial2|multifactorial)\(\)/, unnamed: /Empty expression in parentheses/, taken: /deactivated/, left: / ignored\b/, probable: /probabl/i, rates: /since the exchange rates last were updated/, isolate: /^Unable to isolate /
} as const;
export type Noted = keyof typeof NOTES;
/** Whether a message is of this kind; whether a reply (or its messages) has one. */
export const isNote = (m: { readonly text?: unknown } | null | undefined, what: Noted): boolean => !!m && NOTES[what].test(text(m.text));
export const noted = (r: Reply | Reply['messages'] | null | undefined, what: Noted): boolean => ((Array.isArray(r) ? r : r && (r as Reply).messages) || []).some((m: { readonly text?: unknown } | null | undefined) => isNote(m, what));
/** What the engine says of a comparison: true or false; null: neither, or no answer came (nothing is known of it then). */
export function truthOf(r: Reply | null | undefined): boolean | null { const k = kindOf(r); return k.kind !== 'value' ? null : k.text === 'true' || k.text === '1' ? true : k.text === 'false' || k.text === '0' ? false : null; }
/** The sign or the text that a message says was left out of the expression ('Misplaced operator(s) "*" ignored'); null: another message. */
export function leftOut(m: { readonly text?: unknown } | null | undefined): string | null { const x = /^Misplaced operator\(s\) "(.+)" ignored\.?$|^Misplaced '(.+)' ignored\.?$/.exec(text(m && m.text)); return x ? x[1] || x[2] || '' : null; }
/** The double root of e^(2x) − 12e^x + 36 = 0 is found from both its sides, "x ≈ 1.79176 or x ≈ 1.791759": one solution, with the digits it is known to. Only those of about half the digits asked for (a double root
 * has no more) that agree to the last digit of the shorter: two that are close to each other have all their digits. */
export function doubleRoot(result: string, digits: number): string {
  const m = result.split(' or ').map((t) => /^(\S+) ≈ ([−-]?)(\d+)(?:\.(\d+))?$/.exec(t)), p = m[0], q = m[1];
  if (m.length !== 2 || !p || !q || p[1] !== q[1] || p[2] !== q[2] || p[3] !== q[3]) return result;
  const [short, long] = (p[4] || '').length <= (q[4] || '').length ? [p, q] : [q, p], n = (short[4] || '').length, l = long[4] || '';
  if (l.length + long[3]!.length > digits * 0.7 || l.length === n) return result;
  const unit = 10n ** BigInt(l.length - n), far = BigInt(long[3]! + l) - BigInt(short[3]! + (short[4] || '')) * unit;
  return (far < 0n ? -far : far) <= unit ? long[0] : result;
}
/** (2.3.0, NG-750) Whether an answer was worked out with a rate of exchange: two currencies in what was asked and in what came (100 USD to EUR = €87.89). */
export const exchanged = (expr: string, r: { result?: unknown }): boolean => moneyIn(String(expr) + ' ' + String(r.result || '').slice(0, 400)).length > 1;
/** The money of an answer that is amounts of one money and nothing else, by its code: ¥25101.07, [$10 $12], $60±3; '' for 5 km, 784 ¥/h, ¥², true, [0.03  €5]. */
export function onlyMoney(result: string): string {
  const got = moneyIn(result), rest = result.replace(/\p{Sc}|(?<![\p{L}_])[A-Z]{3}(?![\p{L}_])/gu, '').replace(/(?<=\d)E(?=[−+-]?\d)/g, '');
  // (as many amounts as signs of money: [0.03  €5] is no list of money)
  const n = rest.replace(/(?<=\d)[ \u00a0\u2009\u202f](?=\d{3}(?!\d))|[±/] ?[\d.]+(?:E?[−+-]?\d+)?/g, '').match(/\d[\d.]*(?:E?[−+-]\d+)?/g) || [], m = result.match(/\p{Sc}|(?<![\p{L}_])[A-Z]{3}(?![\p{L}_])/gu) || [];
  return got.length !== 1 || n.length !== m.length || /[^\d\s.,;/()[\]±−+-]/u.test(rest) || /(?:\p{Sc}|[A-Z]{3}) ?[⁰¹²³⁻^*/]|\/ ?(?:\p{Sc}|[A-Z]{3})/u.test(result) ? '' : got[0]!;
}
/** The currencies that are named in a text, each once by its code: $5 + 3 dollars USD. */
export function moneyIn(t: string): string[] {
  const signs: Record<string, string> = { $: 'USD', '€': 'EUR', '£': 'GBP', '¥': 'JPY', '円': 'JPY', '₩': 'KRW', '₹': 'INR', '₱': 'PHP', '₫': 'VND', '₺': 'TRY', '₪': 'ILS', '฿': 'THB', dollar: 'USD', dollars: 'USD', euro: 'EUR', euros: 'EUR', yen: 'JPY', cent: 'USD', cents: 'USD', '¢': 'USD', US_cent: 'USD', eurocent: 'EUR', eurocents: 'EUR' }, names = new Set<string>(); // (SC-4: 10 dollars/hour was not taken for an exchange)
  for (const m of t.matchAll(/\p{Sc}|円|(?<![\p{L}_])(?:[A-Z]{3}|dollars?|euros?|yen|(?:US_|euro)?cents?)(?![\p{L}_])/gu)) { const c = signs[m[0]] || m[0]; if (FIXED.has(c)) names.add(c); }
  return Array.from(names);
}

/**
 * One number pasted as it was copied elsewhere, its digits in groups: 1,234.5 and ¥1,234 where the decimal mark is ".", 1’234.5, 1.234,50 €. Typed, a "," between values separates them ([1 234.5]); a text that is one
 * number and nothing else is that number, written for the mark of now without its groups (IP-1, 2.4.0). null: any other text (1,2,3 and 1,23 are values; 1,234 where "," is the decimal mark is 1.234).
 */
export function pastedNumber(text: string, mark: string): string | null {
  const m = /^\s*([−+-]?)\s*((?:\p{Sc}|\p{Lu}{3}(?=[ \u00a0\d]))?)[ \u00a0]?([−-]?)([1-9]\d{0,2}(?:([,.'’\u202f\u2009\u00a0 ])\d{3}(?:\5\d{3})*)?)(?:([.,])(\d+))?((?:\s?(?:[^\s\d.,;=+×÷*/^()[\]{}<>−-]|(?<=\p{L})(?:[²³]|\/(?=\p{L})))+)?)\s*$/u.exec(text);
  if (!m || !m[5] || (m[1] && m[3]) || m[6] === m[5]) return null;
  if (!m[6] && m[5] === mark) return null; // (1,234 where "," is the decimal mark)
  if ((m[5] === '.' ? mark === ',' : /\s/.test(m[5])) && (!m[6] || m[6] === mark)) return null; // (1.234,5 where "," is the decimal mark, 1 234.5: read as it is)
  return m[1]! + m[3]! + m[2]! + (/\p{Lu}/u.test(m[2]!) ? ' ' : '') + m[4]!.replace(/\D/g, '') + (m[6] ? mark + m[7]! : '') + m[8]!;
}
/**
 * An answer of QCalc in its two forms, copied and pasted back (AS-1): "27/32 = 0.84375" is 27/32, "7/12 ≈ 0.583333333333333" 7/12, "1 + 27/64 = 1.421875" 1 + 27/64. As they stand they are a
 * comparison (= true), or refused (≈). null for any other text: x = 5, 1/2 = 0.6, 3 + 4 = 7, two of them. With "=" only a fraction whose decimal is that number; mark: the decimal mark of now.
 */
export function pastedAnswer(text: string, mark: string): string | null {
  const one = pastedNumber(text, mark); if (one !== null) return one;
  const m = /^\s*([^=≈<>≤≥≠:"\r\n]+?)\s*([=≈])\s*([−-]?(?:\p{Sc}|\p{Lu}{3} )?\d[\d.,\u202f\u2009\u00a0 '’]*)((?:E[−+-]?\d+)?(?:\s?[^\d\s=≈<>≤≥≠"].*)?)\s*$/u.exec(text);
  if (!m || /[=≈<>≤≥≠"]/.test(m[4]!)) return null;
  const first = m[1]!.trim(), unit = m[4]!.trim();
  if (m[2] === '≈') return /[\d√π]/.test(first) && !/(?<!\p{L})[xyz](?!\p{L})/u.test(first) ? first : null;
  // (a fraction, or a whole number and one, with the same unit as the decimal)
  const q = /^([−-]?)(?:(\d+) ([+−]) )?(\d+)\/(\d+)(?:\s?(\D.*))?$/u.exec(first.replace(mark === ',' ? /(?<=\d)[ \u202f\u2009\u00a0.](?=\d{3}(?!\d))/g : /(?<=\d)[ \u202f\u2009\u00a0,](?=\d{3}(?!\d))/g, ''));
  if (!q || (q[6] || '').trim() !== unit) return null;
  const d = m[3]!.replace(/[\s\u202f\u2009\u00a0'’]/g, '').split(mark === ',' ? '.' : ',').join('').replace(',', '.').replace('−', '-'), c = /^(-?)(\d+)(?:\.(\d+))?$/.exec(d), den = BigInt(q[5]!);
  if (!c || !den) return null;
  // (−1 − 1/2 is written with its sign on both: the sign of the whole)
  const whole = BigInt(q[2] || '0') * den, part = BigInt(q[4]!), num = (q[1] ? -whole : whole) + (q[2] ? (q[3] === '+' ? part : -part) : q[1] ? -part : part), k = (c[3] || '').length;
  return num * 10n ** BigInt(k) === (c[1] ? -1n : 1n) * BigInt(c[2]! + (c[3] || '')) * den ? first : null;
}
/** The solutions of an equation or an inequality in per cent: x = 2 or x = −2 is x = 200% or x = −200%, (x > 1/8) = (x > 0.125) is x > 12.5%; '' where one is no number (x > 3 m). Only what is shown: #n of the line stays
 * [2  −2], which is the same. (2.6.0, L04: "to %" after them was left out without a word) */
export function inShare(result: string, sign: '%' | '‰'): string {
  const all = result.split(/( (?:or|and) )/), out = all.map((t, i) => {
    if (i % 2) return t;
    const last = t.split(/\) = \(/).pop()!.replace(/^\(|\)$/g, ''), m = /^(\p{L}[\p{L}\p{N}_]*) ([=≈<>≤≥≠]) (.*)$/u.exec(last), d = m && /(?:^|^.* ([=≈]) )([−-]?)(\d+)(?:\.(\d+))?$/.exec(m[3]!);
    if (!m || !d) return '';
    const by = sign === '%' ? 2 : 3, part = (d[4] || '').padEnd(by, '0'), whole = (d[3]! + part.slice(0, by)).replace(/^0+(?=\d)/, ''), rest = d[4] && d[4].length > by ? '.' + d[4].slice(by) : '';
    return m[1] + ' ' + (d[1] === '≈' && m[2] === '=' ? '≈' : m[2]) + ' ' + d[2] + whole + rest + sign;
  });
  return out.some((t) => !t) ? '' : out.join('');
}
