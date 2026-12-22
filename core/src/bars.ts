// QCalc core: which bars | of an expression are the two of an absolute value (2.2.1, fix/draw-bars-221; the texts in quotes hidden: lex.hideTexts). One
// answer for the drawing (app/assets/mathview.js) and for what is sent to the engine, which takes a bar after a number or a name for "or" of the bits when
// something follows the second one (2|-3|+1 was 2 or −3 or 1, AB-2) and none for the argument of ln|x| (AB-1).
import { BARE_NAMES, CALL_START, oneOf } from './functions.ts';

const SKIP = /[ \u00a0]/;
// after these a value begins: a bar there opens
const CALLS = new RegExp(CALL_START + '(?:' + oneOf(BARE_NAMES) + ')(?:⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\^[\\-−]?\\d+)?$|(?<![\\p{L}_\\\\])(?:mod|rem|and|or|xor|not|to|where)$', 'u');
const END = /[\p{L}\p{N}_.)\]}!%°′'"∞□⁰¹²³⁴⁵⁶⁷⁸⁹]/u;
const WHOLE = /^[ \u00a0]*(?:\d+|0[xX][\dA-Fa-f]+|0[bB][01]+)[ \u00a0]*$/;
const NUMBER_BEFORE = /(?:^|[^\p{L}\p{N}_.])(?:\d+|0[xX][\dA-Fa-f]+|0[bB][01]+)[ \u00a0]*$/u, NUMBER_AFTER = /^[ \u00a0]*\d/;

/**
 * The pairs [opening bar, closing bar] in the order of the opening ones; the closing one −1 when it is not typed yet (|x). Empty when there are no bars;
 * null when they are not those of absolute values: x|y and 5|3|1 (whole numbers alone: or), x||y (or), ||x|| (the norm), or bars that do not pair.
 */
export function barPairs(s: string): [number, number][] | null {
  if (!s.includes('|')) return [];
  const out: [number, number][] = [], levels: { open: number[]; factor: boolean[] }[] = [{ open: [], factor: [] }];
  let last = -1; // (the last character that is no space)
  let shut = -1; // (the last closing bar)
  for (let i = 0; i !== s.length; i++) {
    const c = s[i], top = levels[levels.length - 1];
    if (SKIP.test(c)) continue;
    if ('([{'.includes(c)) levels.push({ open: [], factor: [] });
    else if (')]}'.includes(c)) { if (top.open.length || levels.length < 2) return null; levels.pop(); }
    else if (c === '|') {
      const value = last >= 0 && (last === shut || (END.test(s[last]) && !CALLS.test(s.slice(Math.max(0, last - 23), last + 1))));
      if (value && top.open.length) {
        const k = top.open.pop() as number, p = out[k];
        // (a factor right before the bar: 5|3|1 of whole numbers is "or"; 5||3 too)
        if (top.factor.pop() && WHOLE.test(s.slice(p[0] + 1, i)) && NUMBER_BEFORE.test(s.slice(Math.max(0, p[0] - 40), p[0])) && NUMBER_AFTER.test(s.slice(i + 1, i + 40))) return null;
        p[1] = i; shut = i;
      } else {
        if (value && s[i + 1] === '|') return null;
        top.open.push(out.length); top.factor.push(value); out.push([i, -1]);
      }
    }
    last = i;
  }
  // (a bar not closed yet is one only where a value begins: x|y is "or")
  if (levels.some((l) => l.factor.some(Boolean))) return null;
  // (nothing between two bars, and the norm ||x||)
  for (let k = 0; k < out.length; k++) {
    const [a, b] = out[k], n = out[k + 1];
    if (!s.slice(a + 1, b === -1 ? a + 50 : Math.min(b, a + 50)).trim()) return null;
    if (n && n[0] === a + 1 && n[1] === b - 1) return null;
  }
  return out;
}

const FUNCTION = new RegExp(CALL_START + '(?:' + oneOf(BARE_NAMES) + ')(?:⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?$', 'u');
/**
 * |x| → abs(x), each pair, so that the engine reads no "or" of the bits: 2|-3|+1 is 2abs(-3)+1. Right after a name in brackets, x(abs(y)) and ln(abs(x)):
 * a space would change what a / before it divides by. ln|x|² and ln|x|y with a space: the bars are not all of the argument (forms.ts reads it on).
 * As it is when the bars are not those of absolute values.
 */
export function readBars(s: string): string {
  const pairs = barPairs(s);
  if (!pairs || !pairs.length) return s;
  const at = new Map<number, string>();
  for (const [a, b] of pairs) {
    const name = /[\p{L}_⁰¹²³⁴⁵⁶⁷⁸⁹]/u.test(s.charAt(a - 1)) ? s.slice(Math.max(0, a - 24), a) : '', call = FUNCTION.test(name), on = b !== -1 && /[^ \u00a0)\]},;+\-−*×·÷/=<>≤≥≠%|]/u.test(s.charAt(b + 1));
    const [l, r] = call && on ? [' ', ''] : call || /[\p{L}_]$/u.test(name) ? ['(', ')'] : ['', ''];
    at.set(a, l + 'abs(');
    if (b !== -1) at.set(b, ')' + r);
  }
  let o = '', from = 0;
  for (const i of Array.from(at.keys()).sort((x, y) => x - y)) { o += s.slice(from, i) + at.get(i); from = i + 1; }
  return o + s.slice(from);
}
