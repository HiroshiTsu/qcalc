// QCalc core: what an answer of the engine says (2.2.1, fix/answer-forms-221, NG-42 to NG-44): the one place that tells from its text whether the
// engine worked it out, and why not. The page puts the reason in words (undoneMessage). The text only: nothing is worked out here.
import { hasZeroPow } from './symbols.ts';

/** Why there is no answer; '' when there is one. call: the function it is about, as the engine wrote it; name: its name. */
export type Undone = { why: '' | 'zero' | 'sizes' | 'negfact' | 'zeropow' | 'notdefined' | 'pole' | 'large' | 'none' | 'integral' | 'sum' | 'limit' | 'matpower'; call?: string; name?: string };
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

const REAL = '[−-]?\\d[\\d.]*(?:E[−+-]?\\d+)?';
const APART = new RegExp('(?<![\\p{L}\\p{N}_.])(' + REAL + ') × cos\\((' + REAL + ')\\) \\+ \\1i × sin\\(\\2\\)', 'gu');
/**
 * The answer as it is to be read, where the engine's own writing of a complex number is another value or no number any more:
 * cis: its angle in brackets of its own: "1 cis (−5/6) × π" is 1 cis ((−5/6) × π) (NG-44: read again, it was (1 cis −5/6) × π);
 * polar, with few digits: "5.5242 × cos(2.0355) + 5.5242i × sin(2.0355)" as the others, 5.5242(cos(2.0355) + i × sin(2.0355));
 * polar with the angle 0, "(cos(0) + i × sin(0)) × gamma(1.2)": the real number itself;
 * a difference of 0 worked out with decimals has no angle: "(0 + 0i)(cos(1.57±(√(…δ(…" is 0.
 */
export function answerForm(t: string): string {
  if (!/cis|cos\(|δ/.test(t)) return t;
  if (/δ/.test(t) && /^(?:0|\(0 [+−-] 0i\))(?:\s?cis |\(cos\(|(?: ×)? ?e\^)/.test(t)) return '0';
  return t.replace(/((?:^|[^\p{L}\p{N}_])cis )(\([−-]?\d+(?:\/\d+)?\) × π)(?![\p{L}\p{N}_^²³])/gu, '$1($2)').replace(APART, '$1(cos($2) + i × sin($2))')
    .replace(/(?<![/^] ?|[\p{L}\p{N}_])\(cos\(0\) \+ i × sin\(0\)\)(?: × |(?=\())/gu, '').replace(/(?<=[)\d])\(cos\(0\) \+ i × sin\(0\)\)(?!\^)/g, '');
}

const DEC = '[−-]?\\d[\\d.]*(?:E[−+-]?\\d+)?';
const SHOWN = new RegExp('cos\\((' + DEC.replace('[\\d.]*', '*\\.\\d+') + ' ?(?:rad|gra|°))\\) \\+ i × sin\\(\\1\\)', 'u'), INTERVAL = new RegExp('interval\\((' + DEC + '), ' + DEC + '\\)', 'gu');
// 5.000 → 5, 1.250 → 1.25
const trimmed = (t: string): string => { let k = t.length; while (t[k - 1] === '0') k--; return t.slice(0, t[k - 1] === '.' ? k - 1 : k); };
/**
 * What #n and "ans" are given of an answer. input: the engine's text of it, exact where it can be; value: its value with all the digits of the precision.
 * In polar form some of them were written with the digits shown only, "7.2900(cos(1.3636 rad) + i × sin(1.3636 rad))", and #n went on with 5 digits: these
 * are made of the value. Only a number in polar form whose angle is not exact: cos(1.7 rad) is an exact form (NG-95: it was made −0.1288… with 33 digits, and
 * the lines of RPN went on with ±5E−14), and so is cos(1.7 rad) + i × sin(1.7 rad), typed.
 */
export function fullInput(input: string, value: string): string {
  if (!SHOWN.test(input) || !value.includes('sin(interval(')) return input;
  return value.replace(INTERVAL, '$1').replace(/(?<!\d)\d+\.\d+/g, trimmed).replace(/(?<![\d.])1\*(?=[ik]\*)/g, '')
    .replace(/\bdeg\b/g, '°').replace(/i\*(sin\([^()]*\))\+(cos\([^()]*\))/g, '$2 + i*$1').replace(/\*(?=\(cos\()/g, '').replace(/\*/g, ' × ').replace(/(?<!E)-/g, '−');
}

/**
 * Whether "Always exact" kept the engine from the answer, so that the same is asked with decimals: an argument refused as no number of its range (π is none
 * then), or an ans that is a decimal left as its name.
 */
export const refusedExact = (r: { messages?: unknown; result?: unknown }): boolean => /(?:^|[^\p{L}\p{N}_])ans[2-5]?(?![\p{L}\p{N}_])/u.test(String(r.result || ''))
  || (Array.isArray(r.messages) && r.messages.some((m) => m && m.type === 'error' && /^Argument \d+, .* must be an? (?:real |rational )?(?:number|integer)/.test(String(m.text || ''))));

/** Whether a definite integral was answered with an antiderivative: "… + C". A digit C (base 13 and more, 0x7B.C) is no constant. */
export const withConstant = (t: string, base = 10): boolean => /[+−-]\s*C\s*$|^\s*C\s*[−+-]/u.test(t) || (base < 13 && /(?:^|[^\p{L}\p{N}_.,])C\s*$/u.test(t));

const NUM = '[−-]?(?:\\d[\\d.]*(?:E[−+-]?\\d+)?)', ARG = '\\(?(?:' + NUM + '\\s*×?\\s*π|[−-]?π|' + NUM + ')\\)?(?:\\s*\\/\\s*\\d+)?\\s*(?:°)?';
const LEFT = new RegExp('(?:^|[^\\p{L}\\p{N}_])(factorial|factorial2|multifactorial|gamma|lgamma|digamma|beta|zeta|tan|sin|cos|sec|csc|cot|mod|rem|fibonacci|lucas)\\(\\s*(' + ARG + ')\\s*(?:,\\s*(' + ARG + ')\\s*)?\\)', 'gu');
// the number an argument is, near enough to know a whole number and a pole ("0.5π", "(3π) / 2", "−1", "1E30")
function value(t: string): number {
  const m = /^\(?([−-]?)([\d.]*(?:E[−+-]?\d+)?)\s*×?\s*(π?)\)?(?:\s*\/\s*(\d+))?\s*°?$/.exec(t.trim());
  if (!m || (!m[2] && !m[3])) return NaN;
  return (m[1] ? -1 : 1) * (m[2] ? Number(m[2].replace('−', '-')) : 1) * (m[3] ? Math.PI : 1) / (m[4] ? Number(m[4]) : 1); // num-ok: index (which of a few points it is: a whole number, a pole; never shown nor worked with)
}
// a point where a function has no value
function pole(f: string, a: number, b: number, arg: string, angle: string): boolean {
  if (/^(?:gamma|lgamma|digamma)$/.test(f)) return Number.isInteger(a) && a <= 0;
  if (f === 'factorial') return Number.isInteger(a) && a < 0;
  if (f === 'zeta') return a === 1;
  if (f === 'beta') return (Number.isInteger(a) && a <= 0) || (Number.isInteger(b) && b <= 0);
  if (!/^(?:tan|sec|cot|csc)$/.test(f)) return false;
  const u = /°/.test(arg) || (angle === 'deg') ? Math.PI / 180 : angle === 'gra' ? Math.PI / 200 : 1, x = a * u;
  return Math.abs(/^(?:tan|sec)$/.test(f) ? Math.cos(x) : Math.sin(x)) < 1e-9 && Math.abs(x) < 1e6;
}

/** Whether the answer is one, and why not. Until 2.2.1 this was in the page, on the text alone: what stays a function is the answer with "Always exact". */
export function undone(result: string, asked: Asked = {}): Undone {
  const all = withoutPolar(result), t = all.split(' ≈ ')[0] || '', last = lastForm(all), exact = !!asked.exact, angle = asked.angle || 'rad';
  if (/\]\s*[+−-]\s*\[/.test(t)) return { why: 'sizes' };
  if (/^factorial\(\s*[−-]\s*\d+\s*\)$|^\(\s*[−-]\s*\d+\s*\)!$/.test(t)) return { why: 'negfact' };
  if (hasZeroPow(last)) return { why: 'zeropow' };
  if (/∞\)?\s*[−+-]\s*\(?[+−-]?∞/.test(last) || /(^|[^\d., ])0⁰/.test(last) || /∞\)?\s*\/\s*\(?[+−-]?∞/.test(last) || /(^|[^\d.,])0\s*×\s*\(?[+−-]?∞|∞\)?\s*×\s*0(?![\d.,])/.test(last)) return { why: 'notdefined' };
  // a function of numbers left as it is: why, where it can be told. With "Always exact" one that has a value is the exact answer: cos(2), ζ(3), Γ(1.2)
  // for 0.2! (NG-43: they were "no answer", "a point with no value", "too large")
  for (const m of last.matchAll(LEFT)) {
    const f = m[1] || '', arg = m[2] || '', a = value(arg), b = m[3] === undefined ? NaN : value(m[3]), trig = /^(?:tan|sin|cos|sec|csc|cot)$/.test(f);
    const at = { call: m[0].replace(/^[^\p{L}]+/u, ''), name: f };
    if ((f === 'mod' || f === 'rem') && b === 0) return { why: 'zero' };
    // (1/7 of π and the like: the engine gives the decimals beside it, but with "Always exact")
    if (!exact && !/^[−-]?(?:\d[\d.]*(?:E[−+-]?\d+)?|π)$/.test(arg.trim()) && !pole(f, a, b, arg, angle)) continue;
    if (!(exact && trig) && (!Number.isFinite(a) || Math.abs(a) >= 1e15)) return { why: 'large' };
    if (pole(f, a, b, arg, angle)) return { why: 'pole', ...at };
    const whole = Number.isInteger(a);
    if (exact && (trig || /^(?:zeta|digamma|beta|mod|rem)$/.test(f) || (/^(?:factorial|gamma|lgamma)$/.test(f) && !whole) || (/^(?:factorial2|multifactorial)$/.test(f) && whole && a >= -1))) continue;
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
