// QCalc core: where a number that is typed begins and ends: its digits, its point and its groups of three. One place for it (2.6.0, tidying 1 of the review of 2.5.0): the end of a text (the number that a
// fraction or the button of the last number takes, typed.ts) and digits with spaces between them that are no number (said by the page) each had a rule of their own. What the reader joins is in tree.ts ("groups").
import { isBare, outsideTextCalls, SPELT } from './functions.ts';
import { outsideTexts } from './lex.ts';
import type { NumberFormat } from './numbers.ts';

// The one rule of the groups: do n digits after a gap go on with the number before it? As the reader joins them (tree.ts): three before the point, one to three after it ...
const joins = (n: number, decimals: boolean): boolean => (decimals ? n <= 3 : n === 3);
// ... and is it written as numbers are, 1 234 567.891 2: the first group of three at most, and no gap after decimals that are not three (before: the digits of the first group, or the decimals before the gap)
const regular = (before: number, n: number, decimals: boolean): boolean => joins(n, decimals) && (decimals ? before === 3 : before <= 3);
const digitsBack = (s: string, i: number): number => { while (i > 0 && s[i - 1]! >= '0' && s[i - 1]! <= '9') i--; return i; };
const digitsEnd = (s: string, i: number): number => { while (s[i]! >= '0' && s[i]! <= '9') i++; return i; };
const gapBack = (s: string, i: number): number => { while (i > 0 && ' \u00a0\u2009\u202f'.includes(s[i - 1]!)) i--; return i; };
/** The bracket that s ends in: '' none is open, '(', '[' a row of a matrix without a comma ([1 234), where a space parts two elements, or ',' one with. */
export function openAt(s: string, comma: boolean): '' | '(' | '[' | ',' {
  let n = 0, one = true, row = true; // (one: no comma yet in the row; row: still in it, from its end)
  for (let i = s.length - 1; i >= 0; i--) {
    const c = s[i]!;
    if (c === ')' || c === ']') n++;
    else if ((c === '(' || c === '[') && n-- === 0) return c === '(' ? c : one ? c : ',';
    else if (n === 0 && row && c === (comma ? ';' : ',')) one = false;
    else if (n === 0 && c === ';') row = false;
  }
  return '';
}
/**
 * Where the number that ends at end begins, or −1: its digits in groups, its point, 5. and .5 too (each sign is looked at once: 20,000 digits before an x are nothing to try again and again). The same rule as in tree.ts ("groups"):
 * groups of three, after the point of one to three, too, and none in a row of a matrix, but a narrow space joins everywhere; no group with a comma in brackets. What stands so that no number is read there (12 3456) is none here either, never a part of it.
 */
function numberFrom(s: string, end: number, comma: boolean): number {
  const point = comma ? ',' : '.', open = openAt(s.slice(0, end), comma), row = open === '[';
  // the digits before e, with the groups before them: [where they begin, are all of three (the first aside), of three at most]
  const groups = (e: number): readonly [number, boolean, boolean] => {
    let a = digitsBack(s, e), three = true, few = true;
    for (let g = gapBack(s, a); a < e && g < a; g = gapBack(s, a)) {
      const b = digitsBack(s, g), narrow = /^[\u2009\u202f]+$/.test(s.slice(g, a));
      if (b === g || (row && !narrow) || s[b - 1] === '#') break;
      if (/[\p{L}_]/u.test(s[b - 1] || '')) return [a, false, false]; // (x2 345: the reader asks whether x · 2345 is meant)
      const n = digitsEnd(s, a) - a;
      if (!narrow && !joins(n, false)) three = false;
      if (!narrow && !joins(n, true)) few = false;
      a = b;
    }
    return [a, three, few];
  };
  const [a, three, few] = groups(end), dot = s[a - 1] === point && s[a - 2] !== point;
  if (!dot && a < end && !three) return -1; // (12 3456)
  if (dot && !few) return -1; // (0.12 3456)
  const whole = dot ? a - 1 : end;
  let [from, ok] = whole === end ? [a, true] : groups(whole);
  if (!ok) return -1;
  if (from === whole) return dot && a < end ? whole : -1;
  const sep = comma ? '.' : open ? '' : ','; // (max(900,500: two values, as everywhere in brackets)
  for (let len = digitsEnd(s, from) - from; len === 3 && sep && s[from - 1] === sep;) {
    const b = digitsBack(s, from - 1);
    len = from - 1 - b;
    if (len < 1) break;
    from = Math.max(b, from - 4); // (2514,840 is no number in groups: there is a digit before it, and who asks takes none)
  }
  return from;
}
// (digits right after one of these are of a name, a power, a time or an angle: x2, 2³4, 12:30, 5'3)
const STUCK = /[\p{L}_\d²³⁰¹⁴-⁹°'"″′:]/u;
// (a number of base 16, 2 or 8 with all its groups: 0x12 34 56 is one, as the engine joins them)
const BASED = '(?<![\\p{L}\\p{N}_])0[xbo][0-9a-f]+(?: +[0-9a-f]+)*', basedAll = new RegExp(BASED, 'giu'), basedEnd = [new RegExp(BASED + '(?:\\.[0-9a-f]+)?$', 'iu'), new RegExp(BASED + '(?:,[0-9a-f]+)?$', 'iu')] as const; // (0xA.8 is 10.5)
/** Where the number of base 16, 2 or 8 that a text ends with begins (0xF 12: the 0 in front); −1: it ends with none. (2.6.0, L10) */
export function basedAtEnd(s: string, comma: boolean): number {
  let a = s.length;
  while (a > 0 && /[\da-fxo .,]/i.test(s[a - 1]!)) a--;
  a = Math.max(0, a - 1); // (with the sign before it: of a name, x0b1, it is none)
  const at = s.slice(a).search(basedEnd[comma ? 1 : 0]);
  return at < 0 ? -1 : a + at;
}
/** Where the number that a text ends with begins, 1.2E−5 one number; −1: it ends with none. */
export function numberAtEnd(s: string, comma: boolean): number {
  const d = digitsBack(s, s.length), e = '+-−'.includes(s[d - 1] || '?') ? d - 1 : d;
  const from = d < s.length && 'eEᴇ'.includes(s[e - 1] || '?') ? numberFrom(s, e - 1, comma) : -1, a = from >= 0 ? from : numberFrom(s, s.length, comma);
  return a < 0 || STUCK.test(s[a - 1] || '') ? -1 : a;
}
/** The number that the place at is in, or beside, as [start, end); null: none (2.6.0, I2: one tap to its first or last figure). Its end is looked for in front of the place, a group or the decimals at a time, never between two digits (L61: in 12 3456, which is no number, 12 345 was taken, and in #0,100 the 1). */
export function numberAround(s: string, at: number, comma: boolean): readonly [number, number] | null {
  const m = /^(?:[\d.,]|[ \u00a0\u2009\u202f](?=\d))*(?:[eEᴇ][+\-−]?\d+)?/.exec(s.slice(at));
  let end = at + (m ? m[0].length : 0);
  for (let k = 0; k < 24 && end >= at; k++) { // (a dozen pieces, each its digits and the sign before them)
    const a = numberAtEnd(s.slice(0, end), comma);
    if (a >= 0 && a <= at && s[a - 1] !== '#') return [a, end];
    // (the last piece is of another number, or of none: without it, all its digits or the sign at its end)
    const e = digitsBack(s, end);
    end = e < end ? e : end - 1;
  }
  return null;
}
/** Digits with spaces that are no number: as typed, as the engine joins them, and how to write them apart; frac: 2 3/4, a mixed number. */
export interface Spaced { readonly typed: string; readonly joined: string; readonly write: string; readonly frac: boolean }
// ((fix/input-hist-220, N-1) digits with a space between them that are not a number written with its groups of three: { typed, joined,
// write, frac } of the first, or null. Not looked at: what is in quotes, what is in [ ] (the elements of a matrix or a vector are written
// with spaces: [1 2; 3 4], as the answers are), and digits right after a letter, a digit or "_" (a1 2)
// ((fix/input-hist-ih, QCalc実装2's review IH-1 to IH-4, D-073) nor, as before N-1: a [ not yet closed, to the end ([1 2; 3 4 and
// det([1 2; 3 4 are worked out, the engine closes them; while a matrix is typed nothing is said), a number of base 16, 2 or 8 with all its
// groups (0x12 34 56, 0b1010 1010 1111: the third group was looked at as decimal digits), a line's #n (#1 2 is #1 × 2). Digits after a
// decimal sign are quoted with the number they belong to: "1.5 2" would be 1.52, or 1.5 × 2 (it said "5 2" would be 52)
// ((fix/next-ih-low, QCalc実装2's two LOW notes) the run is of whole numbers, each with its decimals and, in the format 1.234,5, its
// group dots: what is quoted is what the engine joins. "1 234.5 6" was quoted "234.5 6" (the engine reads 1234.56), "0.5 0.5" as
// "0.5 0" would be 0.50 (the engine leaves out a second decimal sign: 0.505), "1234 567.5" without its ".5". To multiply, the numbers
// written with their groups stay whole: 1 234.5 × 6
export function digitSpaces(raw: unknown, nf: NumberFormat): Spaced | null {
  // ((2.2.1 stage 4, K7) the texts as the core reads them (QalcCore.lex): the feet of 5' … 2' are units, the digits between them read)
  let t = outsideTexts(String(raw).replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[\u00a0\u202f\u2009\u3000]/g, ' '), '§');
  t = t.replace(/(\p{L}+\d{0,2}) *(?:\^|\*\*) *[-−]?\d+(?:[.,]\d+)?(?= )/gu, (w, f: string) => (Array.from(f).some((c, k, l) => (!k || /^(?:[xyzeiπ]|pi)+$/.test(l.slice(0, k).join(''))) && ((n: string) => isBare(n) || SPELT.has(n))(l.slice(k).join(''))) ? w + '§' : w)); // ((2.2.1, fix/reading-calc-221) sin^2 30, xsin^2 3: the power of the function, and its argument)
  t = outsideTextCalls(t, '§'); // ((2.2.1, NG-412, NG-413) len(12 34), bin(1010 1100): a text, not a number with a space)
  const { dec, group } = nf, gd = group === '.' ? /\./g : /$^/; // (gd: the group dots of the format 1.234,5)
  // ((2.3.0, NG-564) a row with commas has no elements parted by spaces: [234 .5, 7] was [117, 7] and [1:30 2, 7] was [3, 7], without a word, and 234 .5 alone is asked about)
  // (a comma of its own: that of [1, 2] in [7 4 [1, 2]] or of max(1, 4) in [7 4 max(1, 4)] is not the row's, NG-571)
  const hasComma = (q: string): boolean => { for (let k = 0; k < 20 && /[({]/.test(q); k++) q = q.replace(/\([^(){}]*\)|\{[^(){}]*\}/g, ''); return q.includes(','); };
  const rowsOf = (_: string, inside: string): string => (dec === ',' ? '§' : '(' + inside.split(';').map((q) => (hasComma(q) ? q : '§')).join(';') + ')');
  for (let k = 0; k < 20 && /\[[^[\]]*\]/.test(t); k++) t = t.replace(/\[([^[\]]*)\]/g, rowsOf);
  t = t.replace(/\[[\s\S]*$/, '§').replace(basedAll, '§').replace(/#(?:\d+|\?)/g, '§');
  const D = dec === ',' ? ',' : '\\.', num = '(?:\\d+' + (group === '.' ? '(?:\\.\\d{3})*' : '') + '(?:' + D + '\\d+)*|' + D + '\\d+)';
  for (const m of t.matchAll(new RegExp('(?<![\\p{N}_]|[^\\P{L}\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー])(?<!\\d' + D + ')' + num + '(?: +' + num + ')+', 'gu'))) {
    const g = m[0].split(/ +/), at = m.index || 0;
    if (groupedRun(g, 0, dec, gd) === g.length) continue;
    const fr = /^\d+ \d+$/.test(m[0]) ? /^ *\/ *\d+/.exec(t.slice(at + m[0].length)) : null; // ("2 3/4": a mixed number as it is often written)
    if (fr) return { typed: m[0] + fr[0], joined: g.join('') + fr[0].replace(/ /g, ''), write: g[0] + ' + ' + g[1] + fr[0].replace(/ /g, ''), frac: true };
    // (joined as the engine reads it: without the group dots, and a decimal sign after the first left out)
    const all = g.join('').replace(gd, ''), p = all.indexOf(dec);
    const joined = p < 0 ? all : all.slice(0, p + 1) + all.slice(p + 1).split(dec).join('');
    const nums: string[] = [];
    for (let i = 0; i < g.length && nums.length < 7;) { const k = groupedRun(g, i, dec, gd), w = g.slice(i, i + k).join(' '); nums.push(w.length > 24 ? w.slice(0, 20) + '…' : w); i += k; }
    return { typed: m[0].length > 40 ? m[0].slice(0, 40) + '…' : m[0], joined: joined.slice(0, 40), write: nums.slice(0, 6).join(' × ') + (nums.length > 6 ? ' × …' : ''), frac: false };
  }
  return null;
}
// how many of the numbers of a run (g, from i; dec: the decimal sign, gd: the group dots) make one number written with its groups of
// three, at least 1: the integer groups (the first of 1 to 3 digits, the others of 3), then the decimals (groups of 3 but the last,
// 0.333 333 3). In one pass: an answer of 200,000 digits written with its groups is a run of 66,000 numbers
function groupedRun(g: readonly string[], i: number, dec: string, gd: RegExp): number {
  const first = g[i].replace(gd, '').length;
  let k = i, frac = -1; // (frac: the length of the last group of decimals, -1 before the decimal sign)
  for (; k < g.length; k++) {
    const x = g[k].replace(gd, ''), d = x.split(dec);
    if (d.length > 2) return k === i ? 1 : k - i;
    if (k > i && !(frac >= 0 ? d.length === 1 && regular(frac, x.length, true) : regular(first, d[0].length, false))) break;
    if (d.length > 1) frac = d[1].length; else if (frac >= 0) frac = x.length;
  }
  return k - i; // (k > i: the first number is always taken)
}
