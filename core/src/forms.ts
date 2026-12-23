// QCalc core: the forms that libqalculate reads as no textbook does, written so that it reads them as one does (2.2.1, C1 to C6 of
// tests/reading, the owner's decision of 12-22 15:1x). The text only: no number is read. One pass from the right, linear, as symbols.ts.
import { CALL_NAMES, CALL_START, OTHER_NAMES, POWERED_NAMES, oneOf } from './functions.ts';
import { BARE, type BarPair, POWER, ownBody, barsOf, powersEnd } from './symbols.ts';

// a text without any of them is given back as it is (the 800 problems, a number of 200,000 digits)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
// a root sign, or the name of a function (after a letter it is part of a longer name; after a number it is a factor: 2ln x), and the power
// right after it: ln², ln⁻², or after ^ a number, a letter or simple brackets (sin^2 x, sin^n(1), sin^(n+1) x; the owner's decision of 12-22 16:15:
// (sin x)²). Not a name that goes on with a number and its bracket: atan2(5e-1, 2) is a function of its own (it was atan(2(5e-1, 2))), and so is a
// log3(x) of the user's; the others (ln2(3)) the engine reads by itself
// (right after x, e, i or π too: CALL_START, BG-1)
// (the other functions, gamma²(5), max^2(1, 2), only with their brackets; before the others: atan2²(1, 2) is of atan2)
const CALLED = '(?:' + oneOf(CALL_NAMES) + '|' + oneOf(OTHER_NAMES) + ')(?=(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')[ \\u00a0]*\\()';
const SPACE = /[ \u00a0]*/y;
const skip = (s: string, i: number): number => { SPACE.lastIndex = i; SPACE.test(s); return SPACE.lastIndex; };
// s with ins put in at each place, and what is from the place to to left out (the end of one thing before the start of the next)
type Put = { ins: string; to: number };
function put(s: string, starts: ReadonlyMap<number, Put>, ends: ReadonlyMap<number, string>): string {
  let o = '', last = 0;
  for (const p of Array.from(new Set(Array.from(starts.keys()).concat(Array.from(ends.keys())))).sort((a, b) => a - b)) {
    const st = starts.get(p);
    o += s.slice(last, p) + (ends.get(p) || '') + (st ? st.ins : '');
    last = st ? st.to : p;
  }
  return o + s.slice(last);
}
// |x| is written abs(…): after a root or the name of a function without brackets (√|-16|, ln|x|) the engine took nothing for the operand, √0 − 16, and
// the bars for the operator "or"; it left the ! of |-8|! out, and read |x| ÷x 5 as no other operand. After a name it is in the brackets of the name,
// with the powers right after it (ln|x|² is ln(|x|²), as ln x²). ‖v‖ is the norm, in brackets: with an operand on
// both sides the engine took its bars for "or" (2||2|| - 2 was 1: NG-22); 5|3, 2|3|4 and 2 | x | 1 too, the operator (symbols.ts, barsOf)
function bars(s: string, list: readonly BarPair[] = barsOf(s).pairs): string {
  const starts = new Map<number, Put>(), ends = new Map<number, string>();
  const run = (a: number): boolean => /[\p{L}_]/u.test(s.charAt(a - 1)); // (x|y|: abs would run into the name; tight as typed, 1/x|2| is 1/(2x))
  for (const b of list) {
    // (not closed yet, ln|x: nor are the brackets, which the engine closes at the end)
    if (b.b === -1 && skip(s, b.a + 1) === s.length) continue;
    if (b.b === -1) { starts.set(b.a, { ins: (b.head || run(b.a) ? '(' : '') + 'abs(', to: b.a + 1 }); continue; }
    if (b.norm && s.charAt(b.a - 1) === '(' && s.charAt(b.b + 1) === ')') continue; // (its own brackets: the text may come here twice)
    starts.set(b.a, { ins: (b.head || (run(b.a) && !b.norm) ? '(' : '') + (b.norm ? '(|' : 'abs('), to: b.a + 1 });
    starts.set(b.b, { ins: (b.norm ? '|)' : ')') + (run(b.a) && !b.head && !b.norm ? ')' : ''), to: b.b + 1 });
    if (b.head) { const end = powersEnd(s, b.b + 1); ends.set(end, (ends.get(end) || '') + ')'); }
  }
  return starts.size ? put(s, starts, ends) : s;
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
