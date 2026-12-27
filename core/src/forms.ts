// QCalc core: the forms that libqalculate reads as no textbook does, written so that it reads them as one does (2.2.1, C1 to C6 of
// tests/reading, the owner's decision of 12-22 15:1x). The text only: no number is read. One pass from the right, linear, as symbols.ts.
import { CALL_NAMES, CALL_START, OTHER_NAMES, POWERED_NAMES, oneOf } from './functions.ts';
import { BARE, type BarPair, POWER, ownBody, barsOf } from './symbols.ts';

// a text without any of them is given back as it is (the 800 problems, a number of 200,000 digits)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
// a root sign, or the name of a function (after a letter it is part of a longer name; after a number it is a factor: 2ln x), and the power
// right after it: ln², ln⁻², or after ^ a number, a letter or simple brackets (sin^2 x, sin^n(1), sin^(n+1) x; the owner's decision of 12-22 16:15:
// (sin x)²). Not a name that goes on with a number and its bracket: atan2(5e-1, 2) is a function of its own (it was atan(2(5e-1, 2))), and so is a
// log3(x) of the user's; the others (ln2(3)) the engine reads by itself
// (right after x, e, i or π too: CALL_START, BG-1)
// (the other functions, gamma²(5), max^2(1, 2), only with their brackets; before the others: atan2²(1, 2) is of atan2)
const CALLED = '(?:' + oneOf(CALL_NAMES) + '|' + oneOf(OTHER_NAMES) + ')(?=(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')[ \\u00a0]*\\()';
// each |x| written abs(…), to say how bars that pair in two ways may be typed: 2(abs(…)) after a letter, which abs would run into; after the name of a function
// a space (ln abs(x)²). ‖v‖ in brackets, or its bars are taken for "or" (2||2|| − 2 was 1: NG-22)
function bars(s: string, list: readonly BarPair[]): string {
  const at = new Map<number, string>();
  for (const b of list) {
    const letter = /[\p{L}_]/u.test(s.charAt(b.a - 1)), run = letter && !b.head && !b.norm;
    at.set(b.a, b.norm ? '(|' : (run ? '(' : letter ? ' ' : '') + 'abs(');
    at.set(b.b, b.norm ? '|)' : run ? '))' : ')');
  }
  return s.replace(/\|/g, (c, i: number) => at.get(i) || c);
}

// ln^-1(x), ln⁻¹ x, log₂⁻¹(8), √⁻¹(4): 1/ln(x) or the inverse, eˣ? The engine read ln(−x). Only sin, cos, tan and theirs have the inverse so
const INVERSE = new RegExp('(?:[√∛∜]|' + CALL_START + '(?:log[₀-₉]+|(?!(?:' + oneOf(POWERED_NAMES) + ')(?![\\p{L}_]))(?:' + BARE + '|' + CALLED + ')(?![\\p{L}_₀-₉])))(?=(⁻¹(?![' + SUP + '])|[ \\u00a0]*\\^[ \\u00a0]*(?:[\\-−][ \\u00a0]*1(?![\\d.])|\\([ \\u00a0]*[\\-−][ \\u00a0]*1[ \\u00a0]*\\)))[ \\u00a0]*[\\p{L}\\d(√∛∜.|\\\\#])', 'u');
const INVERSES = new Map([['ln', 'e^x'], ['log10', '10^x'], ['log2', '2^x'], ['exp', 'ln(x)'], ['√', 'x^2'], ['sqrt', 'x^2'], ['∛', 'x^3'], ['cbrt', 'x^3'], ['∜', 'x^4'], ['log₂', '2^x'], ['log₁₀', '10^x']]);
/** The first function with ⁻¹ that can be read in two ways (texts in quotes hidden): as typed, and the two to type instead (inverse '' when it has no plain form); null when there is none. */
export function unclearInverse(s: string): { typed: string; reciprocal: string; inverse: string } | null {
  const m = INVERSE.exec(s);
  return m && { typed: m[0] + m[1].replace(/[ \u00a0]/g, ''), reciprocal: '1/' + m[0] + '(x)', inverse: INVERSES.get(m[0]) || '' };
}
export function bodyOf(n: string): { params: string[]; expr: string } | null {
  const b = ownBody(n);
  if (!b) return null;
  const expr = b.body || b.expr, XYZ = ['x', 'y', 'z'], given = b.sig === undefined ? null : valuesOf(b.sig.replace(/^[^(]*\(|\)\s*$/g, '').replace(/;/g, ','));
  const used = Array.from(expr.matchAll(/\p{L}[\p{L}\p{N}_]*/gu), (m) => m[0]);
  return { params: given === null ? XYZ.filter((p) => used.includes(p)) : b.body ? XYZ.slice(0, given.length) : given, expr };
}
// the values in the brackets of a call
function valuesOf(s: string): string[] {
  const out: string[] = [];
  let depth = 0, from = 0;
  for (const m of s.matchAll(/[([{)\]},]/g)) { if ('([{'.includes(m[0])) depth++; else if (m[0] !== ',') depth--; else if (depth === 0) { out.push(s.slice(from, m.index).trim()); from = m.index + 1; } }
  return out.concat(s.slice(from).trim());
}
/** The bars of an expression (its texts in quotes hidden) that pair in two ways of another value: as typed, and the two with abs( ) to type instead; null when there are none. */
export function unclearBars(s: string): { typed: string; first: string; second: string } | null {
  const b = barsOf(s);
  // (what is left of x||y||z is "or", in a word)
  return b.unclear ? { typed: s, first: bars(s, b.pairs), second: bars(s, b.other).replace(/[ \u00a0]*(?<!\()\|\|(?!\))[ \u00a0]*/g, ' or ') } : null;
}

/** √(1 / (4 − x²)) as (1 / √(4 − x²)), which the engine integrates exactly; t: a text of the engine. Only where 1 / … is all that is under the root: √(1 / e^(2x) + 1) was made 1 / √(e^(2x) + 1), and the
 * length of e^(−x) from 0 to 1.5 and the surfaces that it makes were those of another curve (fix/more-7d-231). */
export function reciprocalRoots(t: string): string {
  let out = '', i = 0;
  for (let at; (at = t.indexOf('√(1 / ', i)) >= 0;) {
    let d = 0, j = at + 1, alone = true;
    for (; j < t.length; j++) {
      const c = t[j];
      if (c === '(') d++; else if (c === ')' && --d === 0) break;
      if (d === 1 && j > at + 5 && /[\s+\-−×*/·÷=<>|,;]/.test(c)) alone = false;
    }
    if (j >= t.length || !alone || !t.slice(at + 6, j)) { out += t.slice(i, at + 6); i = at + 6; continue; }
    out += t.slice(i, at) + '(1 / √(' + reciprocalRoots(t.slice(at + 6, j)) + '))'; i = j + 1;
  }
  return out + t.slice(i);
}
