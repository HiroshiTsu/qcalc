// QCalc core: an expression as it is typed, read once, from the left, into one tree (2.2.1, D-133, handoff/plan/one-parser-221.md). What goes to the engine
// (write.ts) is written from the tree, with every bracket and every ×, so that nothing is left for the engine to guess. The rules are those decided:
// tests/reading/decided.cjs. A form not read yet is given back as k 'other' with why, and the whole expression goes the old way (forms.ts).
import { fromAnswer, mapOutsideTexts, scan, letterX } from './lex.ts';
import { ENGINE_GREEK, GREEK_FN, barsOf, givenNames, own, ownFunction, ownValue, keptValue, withTwins } from './symbols.ts';
import { unclearInverse } from './forms.ts';
import { SPELT, schoolName, CALL_NAMES, REST_NAMES, INFIX_NAMES, TEXT_NAMES, TEXT_GIVING, NUMBER_TEXTS, DIGIT_NAMES, OBJECT_NAMES, CIRCULAR, isBare, isOfExpression, isOther, isPowered, takingOf } from './functions.ts';
import type { Taking } from './functions.ts';
import { badCut, gate, isStop } from './gate.ts';
import type { Passed } from './gate.ts';
import { OTHER_NAME, LIMITS, VARIABLE_AT, inWord, isConstant, isEngineWord, isUnit as longUnit, lettersBefore, valuesThen, nameOf, ownTyped as typedName, decidedNames } from './vars.ts';
import { EITHER, eitherScale, kiloOf, unitMeant, unitOf } from './spellings.ts';
import { ALIAS, degreesIn, functionOf, meaningOf, saidOf, isAlgebra, isKnownName, isKnownWord, isWhole, isForeign, isUnitWord } from './meaning.ts';
import { runTogether } from './mixed.ts';
import { has, argsOf, headOf, isTypedName, isWord, wordNamed } from './names.ts';
import { scopeOf } from './scope.ts';
import { FIXED, MONEY, SHORT } from './units.ts';
import { isCode } from './unitcase.ts';
import { isUnits, measureOf, usualFor } from './measures.ts';

/** [a, b): the place in the text that was typed. */
export type At = { readonly a: number; readonly b: number; readonly plus?: true; readonly cut?: string }; // (plus: a + is typed before it, +5; cut, of the whole: the signs at its end that were left out, 5 +)
export type Term = { readonly sign: '+' | '−'; readonly v: Tree };
export type Factor = { readonly op: string; readonly v: Tree; readonly typed?: '÷' | '%' | '·' }; // (typed: the sign, where another one is meant too: ÷ for /, % for rem, the · of a unit, N·m, for ×)
export type Tree = At & (
  | { readonly k: 'num'; readonly text: string } // as typed, without the spaces of its groups; never a Number (200,000 digits)
  | { readonly k: 'name'; readonly name: string; readonly as: 'const' | 'unknown' | 'own' | 'word' | 'ans'; readonly quoted?: boolean; readonly unit?: true; readonly said?: string } // word: a unit, or letters the engine knows; said: the word typed was another one, gm, and what is told of it: g
  | { readonly k: 'text' | 'date' | 'ref'; readonly text: string }
  | { readonly k: 'call'; readonly name: string; readonly args: readonly Tree[]; readonly bare: boolean; readonly inverse?: boolean; readonly base?: string; readonly sure?: true } // sure: the variable is last, as a layout says it (∫ … dt), never guessed
  | { readonly k: 'pow'; readonly base: Tree; readonly exp: Tree }
  | { readonly k: 'prod'; readonly side: boolean; readonly x: readonly Factor[] } // side: side by side, no sign between them; the first has the op ''
  | { readonly k: 'sum'; readonly x: readonly Term[] }
  | { readonly k: 'neg'; readonly x: Tree }
  | { readonly k: 'time'; readonly text: string } // 10:30, 1:30:15.5
  | { readonly k: 'hole'; readonly open?: true } // (open: not typed yet, in the textbook input; else a box □) nothing where a value is needed: 5 +, ×3, sin(; and □ (parse, open)
  | { readonly k: 'post'; readonly op: string; readonly x: Tree; readonly bare?: true } // ! !! % ‰ ° ′ ″, and arcmin, arcsec after a ° (bare: typed without its sign, 5°26, texread.ts)
  | { readonly k: 'rel' | 'bits' | 'range'; readonly op: string; readonly l: Tree; readonly r: Tree; readonly asks?: true } // bits: << >>
  | { readonly k: 'logic'; readonly op: string; readonly x: readonly Tree[] } // and, or, xor, nand, nor, & and |: all of one kind in a row
  | { readonly k: 'not'; readonly op: string; readonly x: Tree }
  | { readonly k: 'group'; readonly x: Tree }
  | { readonly k: 'list'; readonly x: readonly Tree[]; readonly open?: boolean } // (1, 2), and 1, 2 without brackets (open)
  | { readonly k: 'matrix'; readonly rows: readonly (readonly Tree[])[] }
  | { readonly k: 'to'; readonly x: Tree; readonly to: string; readonly said?: readonly { readonly word: string; readonly read: string }[] }
  | { readonly k: 'where'; readonly x: Tree; readonly by: readonly Tree[] }
  | { readonly k: 'define'; readonly head: string; readonly x: Tree }
);
export type Unread = { readonly k: 'other'; readonly why: string };
/** An expression that is not worked out, by decision, and why (the page says it): 'value': text is no value (0xG, 10%%); 'bars': text can be read in two ways, first or
 * second; 'digits': a space between two numbers, first: joined, second: multiplied; 'target': text is nothing to convert to; 'inverse': ln⁻¹;
 * 'name': text is a word of an expression, no name (to := 5; to × 2 with a variable to of an earlier version: NG-357);
 * 'word': a word that is not known (text), first: as a product, k·w, when it is short;
 * 'hole': a value is missing at text (8 + %, 7 ×× 3, max(5,)), open: at the end, more may come, first: 'd/dx' when it is what is to be differentiated; 'unread': text is no form that is read (D-140: nothing goes to the engine unread). */
export type Refused = { readonly k: 'refused'; readonly why: 'value' | 'name' | 'bars' | 'digits' | 'target' | 'inverse' | 'hole' | 'unread' | 'word' | 'function'; readonly text: string; readonly first: string; readonly second: string; readonly open?: boolean };
function refuse(why: Refused['why'], text: string, first = '', second = '', open?: boolean): never { throw Object.assign(new Error('refused: ' + why), { refused: Object.assign({ k: 'refused', why, text, first, second }, open ? { open } : {}) }); }
// ---------------------------------------------------------------- readings that the owner has decided (D-181)
// (⊕ is xor, of the bits as ∧ and ∨ are: 5 ⊕ 3 is 6; D-181. 6:2 is asked about, a time or a quotient)
// is all of t one call of a function that gives a text, its first bracket closed at the end? char(87), not char(5) & char(6)
const GIVING = new RegExp('^(?:' + TEXT_GIVING.join('|') + ')\\s*\\(');
const oneCall = (t: string): boolean => { if (!GIVING.test(t)) return false; let d = 0; for (let i = t.indexOf('('); i < t.length; i++) { if ('([{'.includes(t[i])) d++; else if (')]}'.includes(t[i]) && --d === 0) return i === t.length - 1; } return false; };
/** Throws: a form that is not read into a tree, and which. */
export function other(form: string): never { throw Object.assign(new Error('other: ' + form), { form }); }
/** What is given back for an error thrown by other, or by the stack that a deep expression filled. */
export function unread(e: unknown): Unread | Refused {
  if (e instanceof Error && (e as { refused?: Refused }).refused) return (e as unknown as { refused: Refused }).refused;
  if (e instanceof RangeError) return { k: 'other', why: DEEPER };
  if (e instanceof Error && typeof (e as { form?: unknown }).form === 'string') return { k: 'other', why: (e as unknown as { form: string }).form };
  throw e;
}

// ---------------------------------------------------------------- the words
const EXPONENT = /^[ \u00a0]*[ᴇE][ \u00a0]*([+\-−]?)[ \u00a0]*(\d+)(?![\d.])/; // (after a number)
type Kind = 'time' | 'frac' | 'num' | 'name' | 'fn' | 'sup' | 'text' | 'date' | 'ref' | 'op';
// gcd (4 + 4): a function that needs two values, a space and brackets with one in them
const shutOff = (c: Call, s: string): boolean => c.args.length === 1 && c.args[0].k !== 'hole' && /^[\p{L}\d_]+ +\($/u.test(s.slice(c.a, c.args[0].a).trimEnd()) && (takingOf(c.name) || { kind: '' }).kind === 'two';
type Call = Extract<Tree, { readonly k: 'call' }>;
// the factorial that e ends with, or that its power is of: 2!, -2!, 2^-1!, 2!², 2x!; null: none
const factorialOf = (e: Tree): Extract<Tree, { readonly k: 'post' }> | null => (e.k === 'post' ? (/^!/.test(e.op) ? e : null) : e.k === 'neg' ? factorialOf(e.x) : e.k === 'pow' ? factorialOf(e.exp) || (e.base.k === 'post' ? factorialOf(e.base) : null) : e.k === 'prod' ? factorialOf(e.x[e.x.length - 1].v) : null);
// the function without brackets in e that would take what stands after a comma behind e; null: none (all is in brackets, or no function there takes more than one value)
function goesOn(e: Tree, s: string): Call | null {
  const last = (l: readonly Tree[]): Call | null => { for (const x of l) { const c = goesOn(x, s); if (c) return c; } return null; };
  switch (e.k) {
    case 'call': return !e.bare ? (shutOff(e, s) ? e : null) : e.base === undefined && !e.inverse && takingOf(e.name) ? e : last(e.args);
    case 'pow': return last([e.base, e.exp]);
    case 'prod': case 'sum': return last(e.x.map((q) => q.v));
    case 'neg': case 'post': case 'not': return goesOn(e.x, s);
    case 'rel': case 'bits': case 'range': return last([e.l, e.r]);
    case 'logic': return last(e.x);
    default: return null;
  }
}
type Tok = { readonly k: Kind; readonly v: string; readonly a: number; b: number; readonly sp: boolean; readonly unk?: boolean; readonly side?: 1 | -1; readonly base?: string; by?: boolean; readonly word?: boolean; readonly run?: boolean; readonly many?: number; readonly quoted?: boolean; readonly mine?: boolean; readonly unit?: boolean; readonly said?: string; readonly of?: true }; // (of: the word, as ×; mine: a name that the expression decides itself)

const SUP: Readonly<Record<string, string>> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+' };
const subDigits = (s: string): string => Array.from(s).map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).filter((d) => d >= 0).join('');
const CALLS: ReadonlySet<string> = new Set(CALL_NAMES), RESTS: ReadonlySet<string> = new Set(REST_NAMES), INFIX: ReadonlySet<string> = new Set(INFIX_NAMES);
const CONST: ReadonlySet<string> = new Set(['pi', 'π', 'e', 'i', 'inf', 'infinity', '∞', 'undefined', 'true', 'false']);
// (the functions that the engine works out with no value in their brackets: the time now, a random number, the day of today)
const NO_VALUE: ReadonlySet<string> = new Set(['time', 'rand', 'randnorm', 'timestamp', 'timevalue', 'weekday', 'yearday', 'daysInMonth', 'lunarphase']);
// one sign that is a unit, as a Japanese keyboard has them (℃ ㎏ ㎡ ㎤ ㏄ ㎐, NG-404): the name of the unit and its power; null: none (㎧ is a quotient, ㌔ of what is not said)
export function unitSign(c: string): readonly [string, string] | null {
  if (c === '℧' || c === '℔') return [c === '℧' ? 'S' : 'lb', ''];
  const m = /^[℃℉㍱-㏟㏿]$/.test(c) ? /^(°?\p{L}+)([23]?)$/u.exec(c.normalize('NFKC')) : null;
  return m && (m[1][0] === '°' || SHORT.has(m[1]) || isUnit(m[1])) ? [m[1], m[2]] : null;
}
// m°C is a thousandth of a degree (50 m°C, 10 m°C/W); after a slash, or in brackets after one, a metre times °C, as people write it there (W/m°C, J/(kg m°C)). One reading for what is worked
// out, for the unit after "to" and for an answer put in again (NG-175: 10 K/W to m°C/W was 10000 m°C/W, and the next calculation took that for metres)
const perMetre = (s: string, at: number): boolean => {
  const h = s.slice(0, at), g = h.replace(/\([^()]*\)/g, (x) => ' '.repeat(x.length)).lastIndexOf('(');
  return /[/÷][^/÷×*·⋅+,;=−-]*$/.test(h.slice(g + 1)) || (g > 0 && /[/÷]\s*$/.test(h.slice(0, g)));
};
/** What is put behind a word that is not to be read by its letters (localwords.ts; the page leaves it out where it names the word). */
export const UNREAD = 'ʼ';
/** A unit, m and h among them (longUnit of vars.ts: without the letters alone). */
export const isUnit = (w: string): boolean => /^[ABCFHJKLNSTVWabdghlmst]$/.test(w) || longUnit(w);
// … of a whole word: those too that are no unit of the engine's by that name (Wh is W · h), or that only a whole word is taken for: °C, €, $, EUR, Ω, dB (NG-521: kWh^√4 was
// refused, as a function kWh with a power)
const isMeasure = (w: string): boolean => isUnit(w) || SHORT.has(w) || /^(?:[mµμ]?°.|[kMGTmµμ]?(?:Wh|VA|Ah|VAr)|[€$£¥₩₹G]|[A-Z]{3})$/.test(w);
// (a number is said with it: 4 million)
const SCALE = /^(?:hundred|thousand|million|billion|trillion|quadrillion|dozen|lakh|crore)$/; // (√9 percent is 3 %)
// functions of one number, without brackets only before a space or a number right after them (max2.5 may go on: max2.5, 3)
/** The words that are a number and no unit: whole, whatever letters the user has given a value (a unit is kept by the number before it). */
const NUMBER_WORD = /^(?:inf|true|false|million|billion|trillion|percent)$/;
const ONE_VALUE: ReadonlySet<string> = new Set('erf erfc erfi erfinv zeta gamma digamma Si Ci Ei Li li Shi Chi lambertw bernoulli heaviside sgn arg conj re im frac trunc totient'.split(' '));
const FACTORS = /^(?:pi|[xyzπei])/, TORN = /^(?:pi|[xyzπei]){2,}$/, GREEK_SMALL = /^[α-ορ-ωϕϑϵϱ]/u;
const GREEK_NAME = new RegExp('^(?:' + ENGINE_GREEK.slice().sort((a, b) => b.length - a.length).join('|') + ')');
// a function that may stand before "(" only (a unit too: min, psi), or whose operand may come without brackets

// a logarithm with its base after _: what stands before it, and the base: a number, e or π, also in { } or, before the bracket of its argument, in ( )
const LOG_BASE = /^([\p{L}\p{N}]*?)log_(?:(\d+(?:\.\d+)?|(?:e|π|pi)(?![\p{L}\d_]))|\{ *(\d+(?:\.\d+)?|e|π|pi) *\}|\( *(\d+(?:\.\d+)?|e|π|pi) *\)(?= *\())/u;

function tokens(s: string, given: readonly string[] = []): Tok[] { // (given: the arguments of the function that is defined, names there: f(rate))
  const L = scan(s), S = scopeOf(s, L, given), { all, dec, names, set: ownSet, letters, here, ofLetters, unitAt } = S, decided = (u: string): boolean => dec.some((n) => u.startsWith(n));
  const out: Tok[] = [];
  const bars = new Map<number, { side: 1 | -1; norm: boolean }>();
  if (s.includes('|')) {
    const B = barsOf(L.map((t) => (t.k === 'text' || (t.k === 'name' && dec.includes(s.slice(t.a, t.b))) ? 'x'.repeat(t.b - t.a) : s.slice(t.a, t.b))).join(''));
    if (B.unclear) other('bars');
    for (const p of B.pairs) { bars.set(p.a, { side: 1, norm: p.norm }); if (p.b >= 0) bars.set(p.norm ? p.b - 1 : p.b, { side: -1, norm: p.norm }); }
  }
  const nest: string[] = [], commas = commaRows(L, s);
  let line = -1; // (the row of the matrix that is read; -1: in none)
  const lines: number[] = [], opens: number[] = [];
  let powered = false; // (the last word is the ")" of a function's power: ln^(2) 0xF)
  // (in a row of a matrix without a comma, a space parts two elements: no groups there)
  const row = (): boolean => nest[nest.length - 1] === '[' && !commas.has(line);
  let sp = false;
  const last = (): Tok | undefined => out[out.length - 1];
  const ofPart = (): boolean => { const x = last(), o = out[out.length - 2]; return !!x && ((x.k === 'num' && !!o && isOp(o, '/')) || (x.k === 'name' && /^per(?:cent|mille)$/.test(x.v)) || isOp(x, '%') || (isOp(x, ')') && /\([^()]*(?:[%/½¼¾⅓⅔]|percent)[^()]*\)$/.test(s.slice(0, x.b)))); }; // (2/3, 10 percent, 10%, (8%) of 200)
  // (a Greek letter alone is an unknown, decided here or not)
  const markOf = (n: string): Partial<Tok> | undefined => (!dec.includes(n) ? undefined : /^[α-ορ-ωϕϑϵϱ]$/u.test(n) ? { mine: true, unk: true } : { mine: true });
  const raising = { v: '', a: -1, b: -1 }; // (the square and the unit that it is of)
  const push = (k: Kind, v: string, a: number, b: number, more?: Partial<Tok>): void => { out.push(Object.assign({ k, v, a, b, sp }, more)); sp = false; };
  const isOp = (t: Tok | undefined, v: string): boolean => !!t && t.k === 'op' && t.v === v;
  // the ^ of a function (sin^2 300: the number after it is not of its group)
  const ofPower = (): boolean => { const n = out.length - (isOp(last(), '−') ? 2 : 1), f = out[n - 1]; return n > 0 && isOp(out[n], '^') && f.k === 'fn'; };

  // is a, an or each, which ends at b, for each of the unit after it? What is before it is a unit, money, a percentage, or a number of times
  const perEach = (b: number): boolean => {
    const w = /^[ \u00a0]+([a-z]{3,})(?![\p{L}\p{N}_(])/u.exec(s.slice(b, b + 40)), k = last()!.k === 'sup' ? out.length - 2 : out.length - 1, u = out[k], q = out[k - 1], coin = (x: Tok | undefined): boolean => !!x && x.k === 'name' && !own(x.v) && /^(?:\p{Sc}|[A-Z]{3})$/u.test(x.v) && isMeasure(x.v), money = (n: string): boolean => MONEY.has(n) || /^(?:\p{Sc}|[A-Z]{3})$/u.test(n);
    if (!w || ownSet.has(w[1]) || meaningOf(w[1]).is !== 'unit' || manyOf(u.v, w[1])) return false;
    if (u.k === 'name') return !u.unk && !u.mine && !own(u.v) && !CONST.has(u.v) && !'xyz'.includes(u.v) && u.v !== w[1] && (isMeasure(u.v) || MONEY.has(u.v.toLowerCase()) || /^per(?:cent|mille)$/.test(u.v)) && !(money(u.v) && money(w[1]));
    return isOp(u, '%') || (/^(?:num|frac)$/.test(u.k) && coin(q) && !money(w[1])) || ((/^(?:num|frac)$/.test(u.k) || isOp(u, ')')) && /^(?:second|minute|hour|day|week|month|year)$/.test(w[1]));
  };

  // letters typed on without a space, taken apart as they are meant: xln x, πr², 2xy, ln2.5x, log₂7log₂9
  // (and one at least here, the others the user's own: g = 4, then f(G) := Gg, NG-552; a longer name of the user's among them too: at1 where a = 3 is a · t1, nRT0, NG-553)
  const factorsOf = (w: string): string[] | null => {
    const l: string[] = [];
    for (let i = 0; i < w.length; i += l[l.length - 1].length) { const n = names.find((x) => w.startsWith(x, i) && !/[\d₀-₉]/.test(w.charAt(i + x.length))) || (here(w[i]) ? w[i] : ''); if (!n) return null; l.push(n); }
    // (letters that all are the user's own, spelled as a unit: dd with d = 4 is d · d, but 5 Pa and 6ft, right after a number or ×, stay the unit, as the engine's text 5*Pa is read again for M+, NG-554)
    return l.some(here) || (l.length > 1 && /\d/.test(w)) || (isMeasure(w) && !(last() && last()!.k === 'num') && !isOp(last(), '×')) ? l : null;
  };
  const dx = s.includes('∫') || /integra(?:l|te) /i.test(s), longOwn = names.length ? names[0].length : 0;
  const word = (w: string, a: number, next: string): void => {
    let i = 0;
    const stem = typedName(w);
    if (stem !== w && names.includes(stem)) { push('name', stem, a, a + w.length); return; } // (m__v, a text of the engine read again: the user's m, NG-844)
    const l = last(), units = l && l.k === 'num' && l.b === a && !sp && !ownSet.has(w) ? runTogether(w, l.v) : null; // (1h30m, 6ft2in: NG-537)
    if (units) { // (h a variable: 2 · h · 30)
      const own1 = !unitAt(a) && units.some((u) => ownSet.has(w.slice(u.a, u.b)) || letters().has(w.slice(u.a, u.b)));
      for (const { v, a: p, b } of units) if (!own1 || b > p) push(/^\d/.test(v) ? 'num' : 'name', own1 ? w.slice(p, b) : v, a + p, a + b);
      return;
    }
    if (w === 'oz' && l && l.k === 'name' && l.v === 'fl' && !ownSet.has('fl') && !ownSet.has(w) && /^\s+$/.test(s.slice(l.b, a))) { out.pop(); push('name', 'fl_oz', l.a, a + 2); return; } // (8 fl oz: femtolitre · ounce, NG-542)
    // runs[j]: what begins at j is a function's name, or factors and then one; ends[j]: factors to the end, or to digits at the end
    let runs: boolean[] | null = null, ends: boolean[] = [];
    const look = (): void => {
      runs = new Array<boolean>(w.length + 1).fill(false); ends = new Array<boolean>(w.length + 1).fill(false); ends[w.length] = true;
      for (let j = w.length - 1; j >= 0; j--) {
        const u = w.slice(j, j + 24), whole = w.length - j < 24, m = FACTORS.exec(u) || (letters().has(u[0]) ? /^./u.exec(u) : null), f = m !== null && FACTORS.test(u);
        runs[j] = (whole && ((next === '(' && (CALLS.has(u) || TIMES.has(u))) || functionOf(u) !== '')) || (next === '(' && functionsOwn && usersFunction(w.slice(j))) || /^log[₀-₉]/.test(u) || longest(u) !== '' || decided(u) || (m !== null && runs[j + m[0].length]);
        ends[j] = m !== null && f ? ends[j + m[0].length] : /[0-9]/.test(u[0]) && (j + 1 === w.length || (ends[j + 1] && /[0-9]/.test(w[j + 1])));
      }
    };
    const functionsOwn = w.length < 200;
    while (i < w.length) {
      const r = w.length - i > 64 ? w.slice(i, i + 64) : w.slice(i), whole = r.length === w.length - i, only = i === 0 && whole, at = a + i; // (no name is longer than 64, but the user's)
      const put = (k: Kind, n: number, v?: string, more?: Partial<Tok>): void => { push(k, v === undefined ? r.slice(0, n) : v, at, at + n, more); i += n; }, unit = (): void => { put('name', r.length, undefined, all.length && unitAt(at) ? { unit: true } : undefined); };
      let m: RegExpExecArray | null;
      if (dx && i === 0 && (m = /^((?:pi|[xyzπei])+)d\p{L}$/u.exec(w))) { word(m[1], a, ' '); push('name', w.slice(-2), a + m[1].length, a + w.length); return; } // (∫ xdx)
      if (dx && only && /^d[a-z]$/.test(r) && !ownSet.has(r)) { put('name', 2); continue; } // (∫ x dx beside a variable d: it was the integral times d × x)
      // (USD100, EUR2 as EUR2.50: money written with its code first, where no number is before it. Refused as a word of 2.3.1's until its full test; try1 and all1 stay names that nobody gave)
      if (only && (m = /^(?:[A-Z]{3}|usd|eur|gbp|jpy)(?=\d+$)/.exec(r)) && isCode(m[0]) && !ownSet.has(r) && !dec.includes(r) && next !== '(' && !(last() && (/^(?:num|name|sup)$/.test(last()!.k) || /^[)\]!%]$/.test(last()!.v)))) { put('name', 3); continue; }
      // (a function of the user's before its bracket, or its power and bracket: before every word that the app knows, whatever comes to be known later. OF-1: sen(3) was the sine; OF-2: pct²(3) percent²)
      if (only && /^(?:\^[-−]?\d+|[⁻¹²³⁰-⁹]+)?\(/.test(s.slice(a + r.length, a + r.length + 8)) && usersFunction(r)) { put(next === '(' ? 'fn' : 'name', r.length, r, markOf(r)); continue; }
      if (only && next !== '(' && ((/^[A-Z]{3}$/.test(r) && isCode(r)) || /^(?:dollar|euro)s?$/.test(r)) && !ownSet.has(r) && names.some((n) => n.length > 1 && n.length < r.length && r.includes(n))) { unit(); continue; } // (100 USD beside a variable US, 5 EUR beside EU: the money, no US and a D; 2.4.0)
      if (only && NUMBER_WORD.test(r) && !ownSet.has(r)) { put('name', r.length); continue; } // (inf with variables n and f was i × n × f, 5 million with m, l, o and n seven letters)
      if (whole && /^ans[1-9]?$/.test(r) && !ownSet.has(r) && (i === 0 || (last() && last()!.k === 'fn') || /^(?:[πθxyz\d]|pi|ans)+$/.test(w.slice(0, i)))) { put('name', r.length); continue; } // (the last answer, whatever the variables are: with n and s it was a × n × s; sinans, πans, xans)
      // (tg·t*price with t and g of the user's: t · g, as 2.2.0 had it; tg(2) is the tangent, and tg 2 may be either)
      if (only && SPELT.has(r) && next !== '(' && !ownSet.has(r) && !usersFunction(r) && !longUnit(r) && !isMeasure(r) && !(r in EITHER) && Array.from(r).every((c) => here(c) || letters().has(c))) {
        const l = Array.from(r);
        if (!NO_OPERAND.test(s.slice(a + r.length, a + r.length + 12))) refuse('bars', r, SPELT.get(r)!, l.join(' × '));
        l.forEach((c, k) => push('name', c, a + k, a + k + 1, markOf(c))); return;
      }
      if (only && next === '(' && !ownSet.has(r) && !usersFunction(r) && !dec.includes(r)) { const f = schoolName(r, s.slice(a + r.length)); if (f) { put('fn', r.length, f); continue; } } // (mcd(12, 8), raíz(9))
      if (only && SPELT.has(r) && !ownSet.has(r) && !usersFunction(r) && !dec.includes(r) && (!longUnit(r) || /^(?:\^\d|[⁻¹²³]+)?\(/.test(s.slice(a + r.length, a + r.length + 4)))) { put('fn', r.length, SPELT.get(r)); continue; }
      // (S-01 to S-05 of handoff/reviews/similar-231.md) a word before a bracket that begins or ends as a function, with letters that are none of a formula: sind(30) was sin(30 d), loge(2) ln(2e), nint(2.6) 2n: a name that is not known. sinx(…), xsin(…) and nsin(2) stay
      if (only && next === '(' && !ownSet.has(r) && !usersFunction(r) && noFunction(r, longest(r), (c) => letters().has(c))) { put('name', r.length); continue; }
      // (laplace(t, t, s), expand (x+1)^2, partfrac(…) with values for all of their letters: the functions of Giac, as until 2.3.0; a product, R-03)
      if (only && GIACS.test(r) && !/^(?:root4?|abs_)$/.test(r) && !ownSet.has(r) && (r === 'expand' ? /^ ?[^ =:]/ : /^ ?\(/).test(s.slice(a + r.length))) { put('name', r.length); continue; }
      // (7850 kg/m3, 9.8 m/s2, 5 m2 with an m or s of the user's: the square and the cube of the unit, as until 2.3.0; it was 7850 kg/(m × 3), without a word, R-01. m2 alone and 2m2 are asked, as x2 is)
      if (only && POWERED.test(r) && !ownSet.has(r) && (unitAt(a) || isOp(last(), '/') || (sp && !!last() && last()!.k === 'num'))) { put('name', 2, undefined, { unit: true }); continue; }
      const R = whole || w.length - i > longOwn ? r : w.slice(i);
      if (whole && next === '(' && /^L[Nn]$/.test(r) && !ownSet.has(r)) { put('fn', 2, 'ln'); continue; } // (LN(5), as a spreadsheet writes it; not LN01)
      if ((whole || R !== r) && (ownSet.has(R) || ((next === '(' || (whole && functionOf(r) !== r && functionOf(r) !== '')) && usersFunction(R)))) { // (sen(x) := x + 1 of the user's, sen²(3) and sen 3 too: it was the sine, OF-1)
        put(usersFunction(R) && next === '(' ? 'fn' : 'name', R.length, R, markOf(R)); continue; }
      // (15% of (3), 2/3 of (9), square root of (9) with an o and an f of the user's: the word, as without them; it was o × f, W-8 of fix-last-4-231.md and D-204)
      if (/^of$/i.test(r) && only && sp && last() && /^\s+[^\s)\]},;]/.test(s.slice(a + 2))) {
        if (isOp(last(), '%')) { put('name', 2, 'of'); continue; }
        if (ofPart()) { put('op', 2, '×', { of: true }); continue; }
        if (letters().has('o') || letters().has('f')) refuse('word', r); // (else the first word that is not known is said: speed of light)
      }
      const mine = names.find((n) => (n.length > 1 || dec.includes(n)) && w.startsWith(n, i) && (!/[\d₀-₉]/.test(w.charAt(i + n.length)) || (TORN.test(n) && /\d/.test(w.charAt(i + n.length))))); // (xy2 with xy := 8 is xy · 2, as ab2: it was x · y · 2, NG-426)
      // (a word the engine knows is not cut: abs with ab := 3, sinx with si, min with mi; NG-74; hrs with hr, pts with pt, oRa with oR; NG-443)
      const known = mine && ((whole && (functionOf(r) !== '' || (next === '(' && CALLS.has(r)) || INFIX.has(r) || CONST.has(r) || longUnit(r) || (SHORT.has(r) && SHORT.has(mine) && /^[as]$/.test(r.slice(mine.length))))) || longest(r).length > mine.length);
      if (mine && !known) { put('name', mine.length, undefined, markOf(mine)); continue; }
      // (ansb, ans2m, ansx: the answer times what somebody gave, or x. Not answer)
      if (only && (m = /^(ans[1-9]?)([A-Za-z]+)$/.exec(r)) && (ownSet.has(m[2]) || Array.from(m[2]).every((c) => 'xyz'.includes(c) || letters().has(c)))) { put('name', m[1].length); continue; }
      if ((m = /^(?:0x[\dA-Fa-f]+|0b[01]+|0o[0-7]+|\d+(?:[eE]\d+)?)/.exec(r))) { put('num', m[0].length, undefined, { run: true }); continue; }
      if (only && /[α-ωΑ-Ω]/u.test(r) && ENGINE_GREEK.includes(r.replace('_', ''))) { put('name', r.length); continue; } // (sin2θ_W, NG-78)
      if (i === 0 && /^k(?:pi|[xyzπ])/.test(r) && last() && last()!.k === 'num' && (last()!.b === a || sp) && !(whole && longUnit(r))) { put('name', 1); continue; } // (2kx and 2 kx are 2000 x, NG-207; 2 kyd is the dollar of the Cayman Islands, NG-132)
      // (log3(9): the logarithm to the base 3, as log2(8) and log₃(9), not of 3 · 9, NG-224; log23, log3 x: the operand)
      if (whole && next === '(' && !functionOf(r) && (m = /^log([1-9]\d*)$/.exec(r))) { put('fn', r.length, 'log', { base: m[1] }); continue; }
      // (erf2%, zeta2!, erf2.5: of the number, as sin2% and erf 2%; for the engine erf2 was one word, NG-319)
      if (only && next !== '(' && !functionOf(r) && (m = /^([A-Za-z]{2,}?)\d+$/.exec(r)) && !longUnit(m[1])) { const f = functionOf(m[1]); if (ONE_VALUE.has(f)) { put('fn', m[1].length, f); continue; } }
      if ((m = /^log([₀-₉]+)/.exec(r))) { put('fn', m[0].length, 'log', { base: subDigits(m[1]) }); continue; }
      // (20 m÷1.2 square meters, 3 cubic feet: of the unit after it, as m² is; square(…) and square 5 stay the function, WR-11)
      if (i === 0 && whole && !ownSet.has(r) && (m = /^(?:(square|sq)|cubic|cu)$/i.exec(r))) {
        const u = /^[ \u00a0]+([A-Za-z]+)(?![\p{L}\p{N}_(])/u.exec(s.slice(a + r.length, a + r.length + 40));
        if (u && !ownSet.has(u[1]) && isMeasure(u[1]) && !/^[ \u00a0]*(?:\^|[²³⁻])/.test(s.slice(a + r.length + u[0].length))) { raising.v = m[1] ? '2' : '3'; raising.a = a; raising.b = a + r.length + u[0].length; i += r.length; continue; }
      }
      // (4 L a minute, €10 a liter × 300 m², 5% a year, 5 a day: for each of them, wherever it stands; spoken.ts has them only where the whole text is words. 4 L × are × minute, without a word, WR-5)
      if (i === 0 && whole && sp && last() && /^(?:an?|each|every)$/.test(r) && !ownSet.has(r) && !(r === 'an' && (HALF_OF.test(s.slice(0, a)) || (letters().has('a') && letters().has('n')))) /* (half of one; a · n of the user's, R-10) */ && perEach(a + r.length)) { put('op', r.length, '/'); continue; }
      if (i === 0 && whole && sp && !ownSet.has(r) && (m = /^(?:(squared)|cubed)$/i.exec(r)) && last() && (/^(?:num|name|sup)$/.test(last()!.k) || isOp(last(), ')')) && !(out.length > 1 && out[out.length - 2].k === 'fn') && ONE_BEFORE.test(s.slice(0, a)) && !/^[ \u00a0]+(?:[\d.(]|(?!(?:plus|minus|times|divided|multiplied|per|to|in|where|mod|and|or)\b)\p{L})/u.test(s.slice(a + r.length, a + r.length + 14))) { put('sup', r.length, m[1] ? '2' : '3'); continue; } // (9.8 meters per second squared)
      // (3 times (6), 100 minus (25%), 8 dollars divided by ½ hour: a bracket and a fraction after it as a number: 5 $ ÷ 3 times (6) was 5 $ ÷ (3 × 6), the others no word that is known, WR-4; ×(a, b) stays the function)
      if (i === 0 && whole && !ownSet.has(r) && (sp || !last()) && (m = /^(?:(plus)|(minus)|(times)|(over)|(divided)|multiplied)$/i.exec(r)) && (last() || m[1] || m[2]) && !(last() && last()!.k === 'op' && !/^[)\]}!%°′″]$/.test(last()!.v) && !m[1] && !m[2])) {
        const by = m[1] || m[2] || m[3] || m[4] ? /^\s*(?=\((?![^()]*[,;]))|^\s+(?=[^\s)\]},;])/.exec(s.slice(a + r.length, a + r.length + 400)) : /^\s+by(?:\s*(?=\()|\s+(?=[^\s)\]},;]))/i.exec(s.slice(a + r.length, a + r.length + 400));
        if (by) { put('op', r.length, m[1] ? '+' : m[2] ? '−' : m[4] || m[5] ? '÷' : '×', m[4] ? { word: true } : m[1] || m[2] || m[3] ? undefined : { by: true, word: !!m[5] }); continue; }
      }
      if (i === 0 && whole && /^by$/i.test(r) && last() && last()!.by) { last()!.b = a + r.length; delete last()!.by; i += r.length; continue; }
      // (5 by 3, 5 m by 3 m: times, or divided by; 5 per 3: for an Italian times. 5 km per h and 60 km per 2 h are a quotient; S-25, U-07)
      if (only && /^(?:by|per)$/i.test(r) && !ownSet.has(r)) {
        const l = /(?<![\p{L}\p{N}_.,])[\d.,]+(?:[ \u00a0]?(?:\p{L}+|\p{Sc}))?(?=[ \u00a0]+$)/u.exec(s.slice(0, a)), n = /^[ \u00a0]+([\d.,]+(?:[ \u00a0]?\p{L}+)?)[ \u00a0]*(?=$|[-+−×÷*/)=,;<>≤≥≠])/u.exec(s.slice(a + r.length));
        if (l && n && (/b/i.test(r) || /^[\d., \u00a0]+$/.test(l[0] + n[1]))) refuse('bars', l[0] + ' ' + r + ' ' + n[1], l[0] + ' × ' + n[1], l[0] + ' ÷ ' + n[1]);
        if (/b/i.test(r) && sp && last() && !letters().has(r[0]) && /^[ \u00a0]+[\d.(\p{L}]/u.test(s.slice(a + r.length))) refuse('bars', r, '×', '÷'); // (60 km/h by 2 h: it was b · y, R-06)
      }
      // (6 plus 2, 5 km per h: a sign written as a word, between two spaces, as the engine reads it, NG-216; 2 + minus 3; and of after a part, 2/3 of 9, 10 percent of 200: it was 6 bytes)
      if (only && /\s/.test(next) && (sp || !last()) && (m = /^(?:(plus)|(minus)|(times|of)|per)$/i.exec(r)) && (!/^of$/i.test(r) || ofPart()) && /* (OF: of is read above) */ /[^\s)\]},;]/.test(s.slice(a + r.length, a + r.length + 40)) && (m[1] || m[2] || last())) { put('op', r.length, m[1] ? '+' : m[2] ? '−' : m[3] ? '×' : '/'); continue; }
      if (whole && (INFIX.has(r) || (r === r.toUpperCase() && INFIX.has(r.toLowerCase())))) { put('name', r.length, r.toLowerCase()); continue; } // (A NAND B too)
      // (nsin(2), Asin(2) with an A of one's own, ansintegrate(x, x, 0, 2): the letter, the name, and the function; nsin 2 and nsqrt 4 too, NG-159. A unit stays, nsec(3); mln is a million, and m · ln where m is a variable and no number is before it, integrate(mln m, m))
      if (whole && r.length < 28 /* (ans and the longest name) */ && !CALLS.has(r)) {
        const rest = s.slice(a + w.length, a + w.length + 24), call = /^(?:[ \u00a0]*\^[ \u00a0]*(?:[−-]?(?:\d+|\p{L})|\([^()]{1,12}\)|\{[^{}]{1,12}\})|[⁻¹²³⁰-⁹]+)?\(/u.test(rest); // (nsin²(2), nsin^2(2), nsin^(2)(3), nsin^{2}(3) too; 5 mpsi²(3) is the unit)
        const alone = !call && /^(?:[⁻¹²³⁰-⁹]+(?=[ \u00a0√])|\^\([^()]{1,12}\))?(?:[ \u00a0]*[\d√]|[ \u00a0]+(?!(?:to|in|and|or|xor|per|plus|minus|times|mod|where|of)\b)(?:\\?\p{L}|\())/u.test(rest) && !(unitMeant(r, '') && (!letters().has(r[0]) || (last() && (last()!.k === 'num' || /^[)\]!%]$/.test(last()!.v))))) && !longUnit(r) && !isConstant(r) && (!functionOf(r) || (r !== functionOf(r) && own(r[0])));
        const k = call || alone ? lettersBefore(r, call ? '(' : '', (c) => letters().has(c)) : 0;
        if (k && (call || k === 1) && !(k === 1 && FACTORS.test(r)) && !(rest[0] !== '(' && /(?:min|psi|rem|arcsec)$/.test(r))) { word(r.slice(0, k), at, ' '); i += k; continue; }
      }
      if (whole && functionOf(r) && !(next !== '(' && (r.length === 1 || (r !== functionOf(r) && longUnit(r))))) { put('fn', r.length, functionOf(r)); continue; }
      if (whole && CALLS.has(r) && next === '(') { put('fn', r.length); continue; }
      // (NG-197) a unit as it is spelled stays whole, 5 Kg is 5 kg (D-147), also with one letter of it a variable: after a number or another value, (5) Ft, ans Ft, or in three letters or more. 5 mps with s := 3 was 5 mp · s, 5 ml with m := 2
      // 10 litres · 1, 5 Ft with t := 3 farads. Not where all its letters are (g = 4, f(G) := Gg), nor a pair of letters that
      // the expression itself gives a value (Km where m = 3); one with nothing before it that it is the unit of is asked: ma after m := 2 is mA, or m × a
      const some = only && !(dx && /^d[a-z]$/.test(r)) /* (∫ 2 db) */ ? mixed(r, (c) => letters().has(c)) : 2;
      const L1 = out[out.length - 2], L0 = last(), value = !!L0 && (L0.k === 'op' ? /^[)\]!%]$/.test(L0.v) : L0.k !== 'fn'), alone = some === 1 && r.length < 3 && !value; // (nothing that it is the unit of)
      if (some < 2 && !(alone && Array.from(r).some((c) => here(c)))) {
        const ask = (u: string): void => { if (alone) refuse('bars', r, '1 ' + u, Array.from(r).join(' × '), a + r.length >= s.trimEnd().length); };
        const at0 = a + r.length, k = next === '(' || (/\d/.test(r) && factorsOf(r)) /* (gm2 with a g and an m2 of the user's: it was g², grams) */ || (!last() && /^\s*=/.test(s.slice(at0, at0 + 20))) ? '' : unitMeant(r, s.slice(at0, at0 + 8));
        if (k) { ask(k); put('name', r.length, k, { said: saidOf(r, k), ...(some ? { unit: true } : {}) }); continue; }
        if ((some || (r === 'pie' && !!last() && last()!.k === 'num')) && next !== '(' && isUnitWord(r)) { ask(r); put('name', r.length, undefined, { unit: true }); continue; }
      }
      if (whole && next === '(' && CALLS.has(nameOf(r))) { put('fn', r.length, nameOf(r)); continue; } // (Taylor, as Solve: the names of vars.ts in capitals too, VN04)
      if (/^[ℯⅇⅈⅉ]/.test(r)) { put('name', 1, /^[ℯⅇ]/.test(r) ? 'e' : 'i'); continue; }
      // ((NG-548) ma where m = 2 and a = 3, solve(ma = 6, a) where m = 2, f(a, t) := ½at²: letters that all are variables are their product, not a unit written with them; but a unit of a value, NG-549)
      const parts = whole && r.length < 24 ? factorsOf(r) : null; // (a function before its bracket has gone back already)
      if (parts && !(i === 0 && unitAt(at))) { let k = at; for (const n of parts) { push('name', n, k, k + n.length, markOf(n)); k += n.length; } return; }
      if (only && longUnit(r) && (!/^[xyz]/.test(r) || r.length > 5)) { unit(); continue; }
      // (one place for a unit with its power after it: second2, section3, abΩ2 are second², section³, abΩ², asked before a function or a Greek letter is taken out of the word (sec and
      // ond2, ab and Ω and 2, NG-567). Not where the unit is a function too, sec2 of 2, nor a letter that has a value)
      const u = only ? /^\p{L}{2,}(?=\d+$)/u.exec(r) : null;
      if (u && !functionOf(u[0]) && isMeasure(u[0]) && (longUnit(u[0]) || !Array.from(u[0]).some((c) => letters().has(c)))) { unit(); continue; }
      // the name of a function at the start, its operand run on: sinx, ln2 (before a number or |), log2x
      const f = longest(r);
      if (f && ((whole && r.length === f.length) || !whole || !longUnit(r)) && !(whole && INFIX.has(r.slice(f.length)))) { // (expand( is no exp and (, NG-208)
        // (Asinωt, AsinB: an amplitude times the sine, or asin as a keyboard begins it with a capital; it was asin(ωt), without a word. Asin 0.5 and Asin(0.5) are asin)
        if (r === 'loge') refuse('bars', r, 'ln', 'log(e)'); // (loge 2: ln 2, or log(e) × 2)
        if (/^A(?:sin|cos|tan)$/.test(f) && r.length > f.length && !/^\d/.test(r.slice(f.length))) refuse('bars', r, 'A × ' + r.slice(1), 'a' + r.slice(1));
        put('fn', f.length, functionOf(f)); continue; }
      // x, y, z, e, i, π as factors: all that is left, or what is before a function or a number (x2 is x · 2)
      m = FACTORS.exec(r);
      if (!m && only && next !== '(' && letters().has(r[0]) && isEngineWord(r)) { unit(); continue; } // (5 are, 5 forint, score: NG-367)
      if (!m && letters().has(r[0])) { if (!runs) look(); if (runs![i + 1]) { put('name', 1); continue; } } // (tln t where t = 1.2: t · ln t, NG-77)
      if (m) {
        if (!runs) look();
        if (m[0] === 'π' || ends[i + m[0].length] || runs![i + m[0].length]) { put('name', m[0].length); continue; }
      }
      if ((m = GREEK_NAME.exec(r))) { put('name', m[0].length); continue; }
      if (GREEK_SMALL.test(r) && !/^μ[A-Za-z]/.test(r) && !/^.[₀-₉]/u.test(r) && !r.includes('_')) { const c = Array.from(r)[0]; put('name', c.length, c, { unk: true }); continue; }
      // ((NG-306) a Greek letter after others, aθ, 2kα: a letter of its own there too, as αx; the engine read a × heaviside, and α as the fine structure constant)
      const rest = w.slice(i), g = /_|(?![α-ορ-ωϕϑϵϱπ])\p{Script=Greek}/u.test(rest) ? null : /[α-ορ-ωϕϑϵϱ](?![₀-₉]|(?<=μ)[A-Za-z])/u.exec(rest);
      if (g && !Array.from(rest.slice(0, g.index)).some((c, j) => GREEK_NAME.test(rest.slice(j)))) { if (/^[A-Za-z]{2,}$/.test(rest.slice(0, g.index))) { word(rest.slice(0, g.index), at, rest.charAt(g.index)); i += g.index; } else put('name', g.index); continue; } // (3 lbsθ: the word as anywhere; it went out whole and was pound × second, U-21)
      // (nx²: n · x²; the engine reads the letters of a word it does not know as factors, and the power belongs to the last)
      // ((NG-546) mv² where m = 2 and v = 3, ∫ rv² dr: of the last letter too where a letter of the word is a variable, m · v²; it was (m · v)²)
      // (not a unit or a value of three letters or more with one letter of it the user's: 3 thm^2 with an m was 3 th · m², U-05)
      if (/[\^²³⁰-⁹⁻!]/.test(next) && whole && r.length > 1 && !(r.length > 2 && isEngineWord(r) && !Array.from(r).some((c) => dec.includes(c)) && mixed(r, (c) => letters().has(c)) < 2) && ((/[xyz]$/.test(r) && inWord(r, r[r.length - 1], '').includes(r.length - 1)) || ofLetters(r))) { put('name', r.length - 1); continue; }
      // (aα, aπ, xℯ: a letter of its own after others, a × α; the engine reads α there as its constant, NG-206)
      if ((m = /^[A-Za-z]+(?=[α-λν-ωϕϑϵϱℯⅇⅈⅉ])/u.exec(r)) && !r.includes('_') && !/[₀-₉]/.test(r)) { const n = m[0].length; word(m[0], at, r.charAt(n)); i += n; continue; }
      // (ax, xyt, kx: the letters of a formula one by one, a · x. Until 2.3.0 such a word went to the engine whole and was cut there: xyt was x · 10⁻²⁴ t, a yoctotonne, abx attobits, D-189)
      if (whole && r.length > 1 && r.length < 8 && /^[A-Za-z][A-Za-z\d]*$/.test(r) && Array.from(r).some((c) => 'xyz'.includes(c) || letters().has(c)) && !(/^(?:d[xyz])+$/.test(r) && (dx || !ownSet.has('d'))) && inLetters(r, (c) => letters().has(c)) && !(all.length && unitAt(at)) && !(r.length === 2 && isUnit(r) && !!L0 && (L0.k === 'num' || (sp && value) || (L0.v === '/' && !!L1 && L1.k === 'name' && isUnit(L1.v)))) /* (3 zC, 160x zC, 5 YHz/zg) */) { put('name', 1); continue; }
      put('name', w.length - i, w.slice(i), i === 0 && all.length && unitAt(a) ? { unit: true } : undefined);
    }
  };
  const texts = TEXT_NAMES.some((f) => s.includes(f)) || NUMBER_TEXTS.some((f) => s.includes(f)); // (asked once: most expressions have none)
  // the function whose name, or whose power (len²(2x), len^2 20%), ends at out[i]
  const functionAt = (i: number): Tok | undefined => { const f = out[isOp(out[i - 1], '^') && out[i].k === 'num' ? i - 2 : out[i] && out[i].k === 'sup' ? i - 1 : i]; return f && f.k === 'fn' ? f : undefined; };
  // the argument of a function of texts that begins at L[n]: its last token and its end; null: another, or one that is read as it is
  const textOf = (n: number): { readonly n: number; readonly b: number } | null => {
    let i = out.length - 1;
    const bare = functionAt(i) !== undefined; // (hex 20%, len 2x: up to the next space or sign)
    while (!bare && i > 0 && (isOp(out[i], ',') || (out[i].k !== 'op' && isOp(out[i - 1], ',')))) i--;
    if (!bare && !isOp(out[i], '(')) i--;
    const f = bare ? functionAt(i) : isOp(out[i], '(') ? functionAt(i - 1) : undefined, number = !!f && NUMBER_TEXTS.includes(f.v);
    if (!f || !(TEXT_NAMES.includes(f.v) || (number && (bare || isOp(last(), '('))))) return null; // (of these the first argument alone is a text)
    let q = n, deep = 0;
    for (; q < L.length; q++) { const w = s.slice(L[q].a, L[q].b); if (bare) { if (/^(?:num|name)$/.test(L[q].k) || /^[%‰‱°′″]$/.test(w)) continue; break; } if ('([{'.includes(w)) deep++; else if (')]}'.includes(w) && deep-- === 0) break; else if (deep === 0 && (w === ',' || w === ';')) break; }
    while (q > n && L[q - 1].k === 'space') q--;
    const text = q > n ? s.slice(L[n].a, L[q - 1].b) : '';
    return !text || (number && /\p{L}/u.test(text)) || /["'#□]|\bans\b|^[\d.]+$/.test(text) || (/^[A-Za-z_]\w*$/.test(text) && functionOf(text) === '') || oneCall(text) ? null : { n: q - 1, b: L[q - 1].b };
  };
  // what was read ends at to: the last token that begins before it; what that one has after it is a word of its own (1.5ᴇ2ln(5): the ln, NG-142)
  const upTo = (n: number, to: number): number => { while (n + 1 < L.length && L[n + 1].a < to) n++; if (L[n].b > to) word(s.slice(to, L[n].b), to, s.charAt(L[n].b)); return n; };
  for (let n = 0; n < L.length; n++) {
    const t = L[n], v = s.slice(t.a, t.b), c = s[t.b] || '';
    if (t.k === 'space') { sp = true; continue; }
    if (t.k === 'ref') { push('ref', v, t.a, t.b); continue; }
    const dg = v === '°' || /^[Dd]eg/.test(v) ? degreesIn(s.slice(t.a, t.a + 40)) : null;
    if (dg && !(v === '°' && dg.n === 2) && (!dg.alone || (!ownSet.has(dg.alone) && !!last() && last()!.k === 'num'))) { push('name', dg.unit, t.a, t.a + dg.n, v === '°' ? undefined : { said: dg.unit }); while (L[n + 1] && L[n + 1].b <= t.a + dg.n) n++; continue; }
    if (v === '#') break; // (5 + 3 # total: what is after it is a note, as the engine has it)
    if (t.k === 'text') {
      const q = /^'(\p{L}[\p{L}\p{N}_]*)'$/u.exec(v);
      if (v.length < 2 || v[v.length - 1] !== v[0]) other('open quotes');
      if (q && !'xyz'.includes(q[1])) push('name', q[1], t.a, t.b, { unk: true, quoted: true }); else push('text', v, t.a, t.b);
      continue;
    }
    // (len(2x), characters(1+2i), code(+): a text as it was typed, not as it would be written for a calculation, NG-412; a name, a number, a line and ans as they are)
    const of = texts && out.length && /^(?:fn|sup|num|op)$/.test(last()!.k) ? textOf(n) : null;
    if (of) { push('text', '"' + s.slice(t.a, of.b) + '"', t.a, of.b); n = of.n; continue; }
    // (hex(1F), hex 1F, base(1F, 16): digits of another base, not 1 × F, NG-205; in brackets with the spaces of their groups: bin(1010 1100), hex(1F 2), NG-413)
    if (t.k === 'num' || t.k === 'name') {
      const open = isOp(last(), '('), by = open ? out[out.length - 2] : last(), digits = by && by.k === 'fn' ? DIGIT_NAMES[by.v] : undefined;
      if (digits) {
        let q = n;
        const more = (i: number): boolean => i < L.length && /^(?:num|name)$/.test(L[i].k);
        while (more(q + 1) || (open && L[q + 1] && L[q + 1].k === 'space' && more(q + 2))) q++;
        const d = s.slice(t.a, L[q].b), spaced = /\s/.test(d);
        if (q > n && digits.test(d.replace(/\s/g, ''))) { push(spaced ? 'text' : 'num', spaced ? '"' + d + '"' : d, t.a, L[q].b); n = q; continue; }
      }
    }
    if (t.k === 'name' && OBJECT_NAMES.includes(v) && !ownSet.has(v) && !dec.includes(v) && L[n + 2] && L[n + 1].k === 'space' && L[n + 2].k === 'name') { // (atom Fe: atom(Fe), NG-414)
      const w = L[n + 2];
      push('fn', v, t.a, t.b); push('op', '(', t.b, w.a); word(s.slice(w.a, w.b), w.a, ')'); n += 2;
      // (atom Fe, weight: atom(Fe, weight), as the other functions of two values, NG-235)
      const o = opens[opens.length - 1], rest = nest.length === 0 || (nest[nest.length - 1] === '(' && !(o !== undefined && out[o - 1] && out[o - 1].k === 'fn')) ? L.slice(n + 1, n + 5).filter((y) => y.k !== 'space') : [];
      if (rest.length > 1 && /^[,;]$/.test(s.slice(rest[0].a, rest[0].b)) && rest[1].k === 'name') { push('op', ',', rest[0].a, rest[0].b); word(s.slice(rest[1].a, rest[1].b), rest[1].a, ')'); n = L.indexOf(rest[1]); }
      push('op', ')', L[n].b, L[n].b);
      continue;
    }
    // (10 divided by 1/2 is 20, as by one half and by ½; 10 ÷ 1/2 stays from the left, WR-7)
    if (t.k === 'num' && last() && last()!.word && /^\d+$/.test(v)) { const m = /^\d+\/\d+(?![\d./,\p{No}])/u.exec(s.slice(t.a, t.a + 40)); if (m) { push('frac', m[0], t.a, t.a + m[0].length); n = upTo(n, t.a + m[0].length); continue; } }
    if (t.k === 'num') {
      const L1 = last(), more = !!L1 && L1.k === 'num' && L1.b === t.a;
      if (sp && L1 && L1.k === 'num' && !row() && !ofPower() && /^0[xbo]/i.test(v) && !/^0[xbo]/i.test(L1.v)) refuse('unread', L1.v + ' ' + v); // (2 0xF, as 1 2; joined it is no number, and 20xF was offered: LF-1)
      if (v === '0' && /^x[\p{L}\d_]/iu.test(s.slice(t.b, t.b + 3))) { const w = /^0[\p{L}\p{N}_]*/u.exec(s.slice(t.a, t.a + 40)); refuse('value', w ? w[0] : v); } // (0xG: digits of base 16 are meant; 0x + 1 and 0x² are 0 · x)
      if (more) { // (the .5 of ln2.5x)
        if (!/^\.\d/.test(v) || L1!.v.includes('.')) other('numbers');
        out.pop(); out.push(Object.assign({}, L1, { v: L1!.v + v, b: t.b })); continue;
      }
      const h = /^\d{1,9}$/.test(v) && c === ':' && s[t.a - 1] !== ':' ? /^\d+:\d{1,2}(?::\d{1,2})?(?:\.\d+)?(?![\d:.\p{L}_])/u.exec(s.slice(t.a, t.a + 40)) : null;
      // (6:2, one figure after ":": a time has two there, a quotient is written so in some countries: asked, not 6.033; not while it is still being typed, nor in [1:3]; D-181)
      if (h && /^\d+:\d$/.test(h[0]) && !nest.includes('[')) refuse('bars', h[0], h[0].replace(':', ':0'), h[0].replace(':', ' ÷ '), !s.slice(t.a + h[0].length).trim());
      if (h) { push('time', h[0], t.a, t.a + h[0].length); while (n + 1 < L.length && L[n + 1].a < t.a + h[0].length) n++; continue; }
      const d = /^\d{4}$/.test(v) && !/[\d."\p{L}_]/u.test(s.charAt(t.a - 1)) ? dateIn(s.slice(t.a, t.a + 11)) : null;
      if (d) {
        push('date', d[1], t.a, t.a + d[0].length);
        while (n + 1 < L.length && L[n + 1].a < t.a + d[0].length) n++;
        continue;
      }
      // (groups: 1 000, 0xF e; not in the row of a matrix, nor after the power of a function; a narrow space joins everywhere)
      let text = v, b = t.b, point = v.includes('.'), ended = /e/i.test(v), tail = ''; // (ended: an exponent is written, 1 000e3; asked of each group, not of the text that grows)
      if (sp && L1 && L1.k === 'num' && L1.run && !row() && /^\d+$/.test(L1.v) && /^\d{3}(?:\.\d*)?$/.test(v)) { L1.b = b; out[out.length - 1] = Object.assign({}, L1, { v: L1.v + v, b }); sp = false; continue; } // (log₂4 067)
      const based = /^0[xbo]/i.test(v), root = out.length > 0 && (last()!.k === 'fn' || /^[√∛∜]$/.test(last()!.v) || (powered && isOp(last(), ')')));
      while (n + 2 < L.length && L[n + 1].k === 'space') {
        let to = n + 2;
        if (based) while (to + 1 < L.length && L[to + 1].a === L[to].b && /^(?:num|name)$/.test(L[to].k) && (L[to + 1].k === 'num' || (L[to + 1].k === 'name' && /^[\dA-Fa-f]/.test(s.slice(L[to + 1].a, L[to + 1].b))))) to++; // (0x5F 4D, NG-75)
        // (0xAF F6x, 0x31 F4arg(6): the digits, then x or a function)
        const xs = based && L[n + 2] ? digitsThen(s.slice(L[n + 2].a, L[to].b), s.charAt(L[to].b) === '(') : null;
        const gap = s.slice(L[n + 1].a, L[n + 1].b), w = { k: L[n + 2].k, a: L[n + 2].a, b: L[to].b - (xs ? xs.length : 0) }, g = s.slice(w.a, w.b), narrow = /^[\u202f\u2009]+$/.test(gap);
        if (!narrow && (row() || (based && root) || (!based && ofPower()))) break;
        const x = based ? (/^0x/i.test(v) ? /^(?:[\dA-Fa-f]*\d|[\dA-Fa-f]+)$/ : /^0b/i.test(v) ? /^[01]+$/ : /^[0-7]+$/) : /^\d+(?:\.\d*)?(?:[eE][+\-−]?\d+)?$/;
        if (!(w.k === 'num' || (based && w.k === 'name')) || !x.test(g) || (based && SUP[s.charAt(w.b)] !== undefined && w.k === 'name')) break;
        if (based && /[\p{L}\p{N}_.]/u.test(s.charAt(w.b)) && !xs && !(/^\d+$/.test(g) && /[^\p{N}_.A-Fa-f]/u.test(s.charAt(w.b)))) break; // (0x75 42π is 0x7542 · π)
        if (!based && !narrow && (!/^\d{3}(?:\.\d*)?(?:[eE][+\-−]?\d+)?$/.test(g) && !(point && /^\d{1,3}$/.test(g)))) other('digits');
        const p = g.includes('.');
        if (!based && ((point && p) || ended)) other('points'); // (1 000e3 000)
        point = point || p; ended = ended || /e/i.test(g);
        text += g; b = w.b; n = to;
        if (xs) { tail = xs; break; }
      }
      push('num', text, t.a, b);
      if (tail) { word(tail, b, s.charAt(b + tail.length)); continue; }
      // (1.5ᴇ3, 1.5ᴇ−3; 1.5 E 3 and 1.5E −3, a number of the E key with spaces in it, NG-516)
      const e = ended || based || row() || (s.charAt(b) !== 'ᴇ' && (own('E') || given.includes('E'))) ? null : EXPONENT.exec(s.slice(b, b + 40));
      if (e) {
        const to = b + e[0].length;
        out.pop(); push('num', text + 'E' + e[1].replace('−', '-') + e[2], t.a, to);
        n = upTo(n, to);
      }
      continue;
    }
    // (R_∞ and R_☉, as an answer is shown and copied: rydberg, solar_radius, NG-218)
    if (t.k === 'name' && /^[RML]_$/.test(s.slice(t.a, t.b)) && '∞☉'.includes(s.charAt(t.b) || ' ')) { const w = s.slice(t.a, t.b + 1), of = w === 'R_∞' ? 'rydberg' : fromAnswer(w); if (of !== w) { push('name', of, t.a, t.b + 1); n++; continue; } }
    if (t.k === 'name') {
      const L1 = last();
      // (log_3(9), log_0.5 x, log_{3}(9), log_e(9): the logarithm to that base, as log₃(9), and never of 3 · 9, NG-313. log_e(x) = 2 defines nothing, log_a(x) := … does)
      const based = v.includes('log_') && !(ownSet.has(v) && (s.includes(':=') || Array.from(givenNames()).includes(v))), B = based ? LOG_BASE.exec(s.slice(t.a, t.a + 90)) : null;
      if (B) {
        const to = t.a + B[0].length, base = B[2] || B[3] || B[4];
        if (B[1]) word(B[1], t.a, 'l');
        push('fn', 'log', t.a + B[1].length, to, { base: base === 'pi' ? 'π' : base.replace(/^0+(?=\d)/, '') });
        n = upTo(n, to); // (log_3x)
        continue;
      }
      if (based) other('_ after'); // (log_x(9), log_b(9): a base that is not a number was 0, NG-315)
      if (L1 && L1.k === 'op' && L1.v === '\\' && L1.b === t.a) { // (\t: an unknown; \tx is t · x)
        const tex = TEX.exec(s.slice(L1.a));
        if (tex && (TEX_WORD.test(tex[1]) || isBare(tex[1]) || tex[1] === 'lim')) refuse('unread', tex[0]); // (LaTeX in the field: \pi was i · p, \neg x the letters n, e, g beside x; pasted, it is read as LaTeX. NG-328)
        const m = /^(?:\p{L}[₀-₉]*(?:_[\p{L}\p{N}_]+)?|[\p{L}_][\p{L}\p{N}_]*)/u.exec(v)!, one = m[0];
        out.pop(); sp = L1.sp; push('name', one, L1.a, t.a + one.length, { unk: true });
        if (one.length < v.length) word(v.slice(one.length), t.a + one.length, c);
        continue;
      }
      // (π E 3, (2)E−3, ans E 3: the key ×10ⁿ after what is no plain number)
      const E3 = /^E(?:\d+\p{L}+)?$/u.test(v) && !row() && !own('E') && !given.includes('E') ? EXPONENT.exec(s.slice(t.a, t.a + 40)) : null;
      if (E3) {
        const to = t.a + E3[0].length;
        push('num', '1E' + E3[1].replace('−', '-') + E3[2], t.a, to);
        n = upTo(n, to);
        continue;
      }
      const H = /^([CPH])([₀-₉]+|ᵣ)$/.exec(v);
      if (H && L1 && L1.k === 'op' && /^[₀-₉]+$/.test(L1.v) && L1.b === t.a) { // (₅C₂)
        const N = subDigits(L1.v), R = subDigits(H[2]);
        out.pop(); sp = L1.sp; push('fn', H[1], L1.a, t.b, { base: N + ',' + R }); continue;
      }
      const C = /^n([CP])r(\d*)$/.exec(v);
      if (C && L1) { push('name', 'n' + C[1] + 'r', t.a, t.a + 3); if (C[2]) push('num', C[2], t.a + 3, t.b); continue; }
      // (ln5e-2, log₃5e+1: the number run into the name goes on with its exponent)
      const o = L[n + 1], q = L[n + 2], D = digitsAt(v, v.length), X = /[eE]$/.test(v) ? digitsAt(v, v.length - 1) : null;
      if (D && o && o.a === t.b && o.k === 'num' && s[o.a] === '.') { word(D[0], t.a, '0'); push('num', D[1] + s.slice(o.a, o.b), t.a + D[0].length, o.b, { run: true }); n++; continue; } // (T2.5, ln2.5x)
      if (X && o && q && o.a === t.b && q.a === o.b && q.k === 'num' && /^[+\-−]$/.test(s.slice(o.a, o.b)) && /^\d+$/.test(s.slice(q.a, q.b))) {
        word(X[0], t.a, '0');
        if (last() && last()!.k === 'fn') { push('num', X[1] + 'E' + s.slice(o.a, o.b).replace('−', '-') + s.slice(q.a, q.b), t.a + X[0].length, q.b); n += 2; continue; }
        other('number');
      }
      const F = v.search(FRACTION);
      if (F >= 0) { // (x½)
        if (F) word(v.slice(0, F), t.a, '½');
        push('frac', v.charAt(F).normalize('NFKD').split('\u2044').join('/'), t.a + F, t.a + F + 1);
        if (F + 1 < v.length) word(v.slice(F + 1), t.a + F + 1, c);
        continue;
      }
      if (v[0] === '_' && last() && last()!.k === 'num' && last()!.b === t.a) { // (5_000 is 5000)
        const m = /^_\d+(?:_\d+)*(?![\d_])/.exec(v);
        if (!m) other('_ after');
        const g = m![0], rest = v.slice(g.length), e = /^[eE]\d+/.exec(rest), n1 = g.length + (e ? e[0].length : 0);
        out[out.length - 1] = Object.assign({}, last(), { v: last()!.v + g.replace(/_/g, '') + (e ? e[0] : ''), b: t.a + n1 });
        if (n1 < v.length) word(v.slice(n1), t.a + n1, c); // (5_000km, 9_933x; NG-114)
        continue;
      }
      word(v, t.a, c === ' ' || c === '\u00a0' ? (/^[ \u00a0]*\(/.test(s.slice(t.b, t.b + 8)) ? '(' : c) : c);
      if (raising.v && last() && last()!.b === raising.b) { const u = out.pop()!; push(u.k, u.v, raising.a, u.b, { ...u, a: raising.a }); push('sup', raising.v, raising.b, raising.b); raising.v = ''; }
      continue;
    }
    // the signs, those of two characters together
    const two = v + c, L1 = last(), tight = !!L1 && L1.k === 'op' && L1.b === t.a;
    // (a run of ², of ₂ or of ! is taken at once: one at a time, 50,000 of them took the square of the time, NG-112)
    const run = (is: (c: string) => boolean): string => { let m = n; while (m + 1 < L.length && L[m + 1].a === L[m].b && is(s.slice(L[m + 1].a, L[m + 1].b))) m++; const w = s.slice(t.a, L[m].b); n = m; return w; };
    if (SUP[v] !== undefined) { const w = run((d) => SUP[d] !== undefined); push('sup', Array.from(w, (d) => SUP[d]).join(''), t.a, t.a + w.length); continue; }
    if (/[₀-₉]/.test(v)) { const w = run((d) => /^[₀-₉]$/.test(d)); push('op', w, t.a, t.a + w.length); continue; }
    // (5!!=15: a double factorial and =, as the engine reads it; x!=6 and 5! != 6 are ≠)
    if (v === '!' && (c === '!' || (c !== '=' && L1 && L1.k === 'op' && L1.v[0] === '!'))) {
      const w = run((d) => d === '!'), more = L1 && L1.k === 'op' && L1.v[0] === '!';
      if (more) { out.pop(); out.push(Object.assign({}, L1, { v: L1!.v + w, b: t.a + w.length })); } else push('op', w, t.a, t.a + w.length);
      continue;
    }
    const PAIR: Readonly<Record<string, string>> = { '**': '^', '->': '→', '<=': '≤', '>=': '≥', '!=': '≠', '==': '=', '=<': '≤', '=>': '≥', ':=': ':=', '&&': 'and', '^^': 'xor', '<<': '<<', '>>': '>>', '//': '//', '.*': '.*', './': './', '.^': '.^' };
    if (PAIR[two] && !(two === '==' && s[t.b + 1] === '=')) { push('op', PAIR[two], t.a, t.b + 1); n++; continue; }
    if (v === '|') {
      const B = bars.get(t.a);
      if (!B) { if (c === '|') { push('op', 'or', t.a, t.b + 1); n++; } else push('op', '|', t.a, t.b); continue; }
      const long = B.norm ? 2 : 1;
      push('op', B.norm ? '‖' : '|', t.a, t.a + long, { side: B.side });
      if (B.norm) n++;
      continue;
    }
    if ('([{'.includes(v)) { opens.push(out.length); nest.push(v); lines.push(line); if (v === '[') line = t.a; } else if (')]}'.includes(v)) { const o = opens.pop(); powered = o !== undefined && o > 1 && isOp(out[o - 1], '^') && out[o - 2].k === 'fn'; nest.pop(); line = lines.length ? lines.pop()! : -1; } else if (v === ';' && nest[nest.length - 1] === '[') line = t.a;
    if (ALIAS[v]) { push('fn', ALIAS[v], t.a, t.b); continue; }
    if (v === '∞') { push('name', v, t.a, t.b); continue; }
    { const f = FRACTION.test(v) ? v.normalize('NFKD').split('\u2044') : null; if (f) { push('frac', f.join('/'), t.a, t.b); continue; } }
    if (v === '‼') { push('op', '!!', t.a, t.b); continue; }
    if (/[√∛∜]/.test(v) && tight === false && L1 && L1.k === 'sup' && L1.b === t.a && /^\d+$/.test(L1.v) && v === '√' && (out.length < 2 || L1.sp || (out[out.length - 2].k === 'op' && !/^[)\]}|!%°′″]/.test(out[out.length - 2].v)))) { out.pop(); push('fn', 'root', L1.a, t.b, { base: L1.v, sp: L1.sp }); continue; } // (³√27; 3³√8 is 27 · √8)
    if (v === '⨯') { push('name', 'cross', t.a, t.b); continue; } // (the engine's sign of the cross product)
    if (v === '-' || v === '﹣') { push('op', '−', t.a, t.b); continue; }
    if (v === '﹢') { push('op', '+', t.a, t.b); continue; }
    if ('*·⋅∙∗'.includes(v)) { push('op', '×', t.a, t.b); continue; }
    if (/\p{Sc}/u.test(v)) { if (/\p{L}/u.test(s.charAt(t.a - 1))) other('a currency'); push('name', v, t.a, t.b); continue; }
    if (v === '∧' || v === '∨') { push('op', v === '∧' ? '&' : '|', t.a, t.b); continue; } // (as the engine has them: 5 ∧ 3 is 1, 5 ∨ 3 is 7)
    if (v === '⁄' || v === '∕') { push('op', '/', t.a, t.b); continue; }
    if (v === '≦' || v === '≧') { push('op', v === '≦' ? '≤' : '≥', t.a, t.b); continue; }
    if (v === ';' && nest[nest.length - 1] !== '[') { push('op', ',', t.a, t.b); continue; }
    { const u = unitSign(v); if (u) { push('name', u[0], t.a, t.b); if (u[1]) push('sup', u[1], t.a, t.b); continue; } }
    if (v === '°' && s.startsWith('Ra', t.b) && L[n + 1].b === t.b + 2) { push('name', '°R', t.a, t.b + 2); n++; continue; }
    if (v === '°' && c === 'K' && !ownSet.has('K') && L[n + 1] && L[n + 1].b === t.b + 1 && last() && last()!.k === 'num') { push('name', 'K', t.a, t.b + 1); n++; continue; } // (5 °K: kelvins, it was degrees of an angle times kelvins)
    if (v === '°' && /^[CFR]$/.test(c) && L[n + 1] && L[n + 1].b === t.b + 1) {
      const m = last(), milli = m && m.k === 'name' && m.b === t.a && /^[mµμ]$/.test(m.v) && !ownSet.has(m.v) && !perMetre(s, m.a);
      if (milli) { out.pop(); sp = m.sp; }
      push('name', (milli ? m.v : '') + '°' + c, milli ? m.a : t.a, t.b + 1); n++; continue;
    }
    if (v === "'" || v === '′') {
      // (5'' and 5'3'': two of them are the sign of the inches; it was 5 ft × ft)
      const p = last(), q = out[out.length - 2];
      if (p && isOp(p, '′') && p.b === t.a && q && (q.k === 'num' || isOp(q, ')'))) { out[out.length - 1] = { ...p, v: '″', b: t.b }; continue; }
      push('op', '′', t.a, t.b); continue;
    }
    if (v === '"') { push('op', '″', t.a, t.b); continue; }
    push('op', v, t.a, t.b);
    if (v !== ')') powered = false;
  }
  return rows(meant(counted(out)), ownSet);
}
// "(" with several values in it (many)
function counted(t: Tok[]): Tok[] {
  const st: number[] = [];
  t.forEach((x, j) => {
    if (x.k !== 'op' || x.v.length !== 1) return;
    if ('([{'.includes(x.v)) st.push(j); else if (')]}'.includes(x.v)) st.pop();
    else if (x.v === ',' && st.length) { const o = t[st[st.length - 1]]; t[st[st.length - 1]] = { ...o, many: (o.many || 1) + 1 }; }
  });
  return t;
}
// d/dx, ∂/∂x, d²/dx², d^2/dx^2 at t[j] with something to differentiate after it, in one place (NG-133): its variable and order. Not a word of the user's, nor days per
// decimetre (3 d/dm 2: dm is a unit, and no m comes after it)
function derivative(t: Tok[], j: number): { readonly v: string; readonly n: string; readonly b: number; readonly last: number } | null {
  const op = (k: number, v: string): boolean => !!t[k] && t[k].k === 'op' && t[k].v === v, partial = (k: number): boolean => !!t[k] && t[k].k === 'fn' && t[k].v === 'diff' && t[k].b - t[k].a === 1;
  const order = (k: number): readonly [string, number] => (t[k] && t[k].k === 'sup' ? [t[k].v, k + 1] : op(k, '^') && t[k + 1] && t[k + 1].k === 'num' ? [t[k + 1].v, k + 2] : ['1', k]);
  const x = t[j], round = partial(j);
  if (!round && !(x.k === 'name' && x.v === 'd' && !x.unk && !x.mine)) return null;
  const [n, k] = order(j + 1);
  if (!op(k, '/') || !t[k + 1]) return null;
  const y = t[k + 1], apart = !round && y.k === 'name' && !y.unk && !y.mine && y.v === 'd', z = round || apart ? t[k + 2] : y; // (dx² is d, x, ²)
  if (round || apart ? (round && !partial(k + 1)) || !z || z.k !== 'name' || !/^\p{L}$/u.test(z.v) || z.a !== y.b : y.k !== 'name' || y.unk || y.mine || !/^d\p{L}$/u.test(y.v)) return null;
  const v = round || apart ? z!.v : y.v.slice(1), [m, last] = order(k + (round || apart ? 3 : 2)), f = t[last];
  if (n !== m || !/^[1-9]\d?$/.test(n)) return null;
  const begins = !!f && (f.k === 'num' || (f.k === 'name' && !(!f.unk && !f.mine && (INFIX.has(f.v) || !!LOGIC[f.v]))) || f.k === 'fn' || (f.k === 'op' && (f.side !== undefined ? f.side === 1 : /^[([{√∛∜⌊⌈□]$/.test(f.v) || (/^[−+]$/.test(f.v) && !(f.sp && t[last + 1] && t[last + 1].sp)))));
  if (!begins || (!round && isUnit('d' + v) && !op(last, '(') && !t.slice(last).some((q) => (q.k === 'name' || q.k === 'fn') && q.v.includes(v)))) return null;
  return { v, n, b: t[last - 1].b, last: last - 1 };
}
// what a word is meant for, from what is after it: d/dy( … ) is a derivative; min²(1, 2) and psi²(6) functions (min²(3) is 3 square minutes)
function meant(t: Tok[]): Tok[] {
  const is = (j: number, v: string): boolean => !!t[j] && t[j].k === 'op' && t[j].v === v, out: Tok[] = [];
  for (let j = 0; j < t.length; j++) {
    const x = t[j];
    const D = derivative(t, j);
    if (D) { out.push({ ...x, k: 'fn', v: 'diff', b: D.b, base: 'd' + D.v + (D.n === '1' ? '' : '^' + D.n) }); j = D.last; continue; }
    // (nCr(5, 2) and 2nCr(5, 2): the function; 5 nCr 2 is read by expr)
    // ((NG-823) with its power too, mean(2, nCr²(2, 1)), 3 + nCr^2(4, 2): alone it was read, and in another expression refused)
    const o = t[j + 1] && t[j + 1].k === 'sup' ? j + 2 : is(j + 1, '^') && t[j + 2] && t[j + 2].k === 'num' ? j + 3 : j + 1;
    if (x.k === 'fn' && x.v === 'nCr') { out.push(is(o, '(') && t[o].many === 2 ? { ...x, v: 'comb' } : { ...x, k: 'name', v: 'nCr' }); continue; } // (5 choose 2, choose(5, 2): D-195)
    if (x.k === 'name' && /^n[CP]r$/.test(x.v) && is(o, '(') && t[o].many === 2) { out.push({ ...x, k: 'fn', v: x.v === 'nCr' ? 'comb' : 'perm' }); continue; }
    if (x.k === 'name' && x.unk && x.b - x.a === 1 && is(j + 1, '(')) { // (ζ(s), ψ(x), β(a, b): functions, with as many values as they have; not \ζ)
      const g = has(GREEK_FN, x.v) ? GREEK_FN[x.v] : null;
      if (g && g.args.includes(t[j + 1].many || 1)) { out.push({ ...x, k: 'fn', v: g.name, unk: undefined }); continue; }
    }
    // (2 rem, rem + 1, 5 rem + 1 rem: the unit, for no value is after it)
    if (x.k === 'name' && x.v === 'rem' && !x.mine && !(t[j + 1] && (t[j + 1].k === 'op' ? /^[([{√∛∜⌊⌈−□]$/.test(t[j + 1].v) || t[j + 1].side === 1 || (t[j + 1].v === '^' && (is(j + 2, '(') || is(j + 3, '('))) : t[j + 1].k === 'sup' ? is(j + 2, '(') : t[j + 1].v !== 'to'))) { out.push({ ...x, mine: true }); continue; }
    if (x.k === 'name' && !x.unk && (CALLS.has(x.v) || TIMES.has(x.v))) {
      if (o > j + 1 && is(o, '(') && (t[o].many || /^(?:psi|phi|li|lb|Ci)$/.test(x.v))) { out.push({ ...x, k: 'fn' }); continue; }
    }
    out.push(x);
  }
  return out;
}
// 1.5 + 2.25 /, max(5, , 2 × ( : the signs at the end that something is still to come after are taken away (D-144), as is typed: what is worked out is what
// is before them, and the page says which were left out (cut). '' when there are none, or nothing but them
// (a sign that is none of the calculation, sin 30˚ with a ring for a degree, 5©: 2.2.0 said so and gave no answer; left out, the sine was that of 30 radians, NG-340)
const COMING = '.&*+-−/^|‖~\\?∈∉∌∖∠∩⊆⊇⊋⊖□([{,;:=<>¬±·×÷•‹›⁄⁽⁾→∕∙∧∨∪≠≤≥≦≧⊕⊻⊼⊽⋅➕➖➗⨯…√∛∜∫∬∮∑∏∞\'"`_';
function opened(t: Tok[], s: string): string {
  let n = t.length;
  if (t.some((x) => x.k === 'name' && x.v === 'where')) return '';
  const at = t.findIndex((x) => x.v === 'to' || x.v === '→'), value = (i: number): boolean => i > 1 && /^(?:num|name)$/.test(t[i - 2].k), to = (i: number): boolean => at >= 0 && at < i - 1; // (to hex: a word there is a form of the answer)
  // (3E, the key ×10ⁿ and nothing after it: a number that is not typed to its end, no 3; NG-346)
  if (n > 1 && t[n - 1].k === 'name' && t[n - 1].v === 'E' && t[n - 2].k === 'num' && !own('E')) refuse('hole', s.slice(t[n - 2].a).trim(), '', '', true);
  while (n > 0) {
    const x = t[n - 1];
    if (x.k === 'op' && x.v.length === 1 && !COMING.includes(x.v)) break;
    if (x.k === 'fn' ? n > 1 && !to(n) && !NO_VALUE.has(x.v) && x.v !== 'arcsec' && !(x.base && (x.v === 'diff' || x.base.includes(','))) : x.k === 'name' ? !x.unk && !x.mine && !to(n) && (INFIX.has(x.v) || !!LOGIC[x.v] || /^(?:n[CP]r|to)$/.test(x.v)) : x.k === 'op' && (x.v === '‖' ? t.slice(0, n).filter((y) => y.v === '‖').length % 2 === 1 : x.v === '|' ? x.side !== -1 && (value(n) ? !t.some((y) => y !== x && y.v === '|') : n > 1) : x.side === undefined ? !/^(?:[)\]}%‰‱°′″⌋⌉⊤□=:@$₀-₉]+|!+)$/.test(x.v) : x.side === 1)) n--; else break;
  }
  if (n === t.length || n === 0) return '';
  const cut = s.slice(t[n].a).trim(), x = t[n]!, p = t[n - 1]!;
  // (5 mod, 5 nCr, 7 xor: a word between two values with only one; it was left out, and 5 was the answer: D-227. A sign, 5 +, and to are typed on to: they are left out and said)
  if (x.k === 'name' && x.v !== 'to' && !own(x.v)) refuse('hole', (/^(?:num|name)$/.test(p.k) ? s.slice(p.a) : s).trim());
  t.length = n;
  return cut;
}
// what follows the digits of base 16 that w begins with, when that is x, y, z, π or the name of a function; null: something else
function digitsThen(w: string, call: boolean): string | null {
  for (let i = Math.min(w.length, 64) - 1; i > 0; i--) {
    const d = w.slice(0, i), r = w.slice(i);
    if (/^[\dA-Fa-f]+$/.test(d) && (/\d/.test(d) || !/[a-f]/.test(d)) && (/^[xyzπ]+$/.test(r) || (call && (CALLS.has(r) || functionOf(r) !== '')))) return r;
  }
  return null;
}
// 3 sec, 5 m/sec with nothing after it: the secant has no value, and seconds are meant: s is said (NG-125; 3 sec was 3, 5 m/sec 5 m)
function seconds(t: Tok[], s: string): void {
  t.forEach((x, j) => {
    const p = t[j - 1], n = t[j + 1];
    // (S-21, 9.8 m/sec2 was 9.8 m by the secant of 2)
    if (x.k === 'fn' && x.v === 'sec' && p && p.v === '/' && j > 1 && n && n.k === 'num' && n.a === x.b && /^[23]$/.test(n.v)) refuse('bars', s.slice(t[j - 2].a, n.b), s.slice(t[j - 2].a, p.b) + 's' + (n.v === '2' ? '²' : '³'), s.slice(t[j - 2].a, x.b) + '(' + n.v + ')');
    const pw = t[j + 2], over = !!n && n.v === '^' && !!pw && pw.k === 'num' && !(t[j + 3] && /^(?:name|num|fn)$/.test(t[j + 3].k)) && !(t[j + 3] && t[j + 3].v === '(');
    if (x.k === 'fn' && x.v === 'sec' && p && p.v === '/' && j > 1 && over) refuse('bars', s.slice(t[j - 2].a, pw!.b), s.slice(t[j - 2].a, p.b) + 's^' + pw!.v, s.slice(t[j - 2].a, x.b) + '(…)^' + pw!.v); // (m/sec^2)
    if (x.k !== 'fn' || x.v !== 'sec' || !/^sec$/i.test(s.slice(x.a, x.b)) || !p || !(p.k === 'num' || p.k === 'frac' || p.v === ')' || (p.k === 'name' && isUnit(p.v)) || (p.k === 'op' && p.v === '/'))) return;
    if (n && !(n.k === 'sup' && !(t[j + 2] && t[j + 2].v === '(')) && !(n.k === 'op' && !/^[([{√∛∜|‖⌊⌈^□]$/.test(n.v)) && !(n.k === 'name' && (n.v === 'to' || n.v === 'where' || INFIX.has(n.v)))) return;
    let k = p.v === '/' && j > 1 ? j - 2 : j - 1; // (½ sec was ½, 2½ sec, (3) sec too: WR-8)
    if (t[k].v === ')') for (let d = 0; k > 0; k--) { if (t[k].v === ')') d++; else if (t[k].v === '(' && --d === 0) break; } else if (t[k].k === 'frac' && k > 0 && t[k - 1].k === 'num') k--;
    const q = t[k], b = s.slice(q.a, p.b), gap = p.v === '/' ? '' : ' ';
    refuse('bars', s.slice(q.a, x.b), b + gap + 's', b + gap + 'sec(…)');
  });
}
// (1 (AWG)), 100 AWG to JPY: the Aruban florin, a unit alone in its brackets or converted to a currency; the wire gauge has no value there, and was refused (CU-2). 12 AWG stays the gauge
function florins(t: Tok[], s: string): void {
  t.forEach((x, j) => {
    const p = t[j - 1], n = t[j + 1], y = t[j + 2];
    if (x.k !== 'fn' || s.slice(x.a, x.b) !== 'AWG' || !n) return;
    if ((n.v === ')' && !!p && p.v === '(') || ((n.v === 'to' || n.v === '→') && !!y && (/^\p{Sc}$/u.test(y.v) || FIXED.has(s.slice(y.a, y.b))))) t[j] = { ...x, k: 'name', v: 'AWG' };
  });
}
// w up to end, as what is before the digits it ends with, and the digits; null: no digits, or nothing before them
function digitsAt(w: string, end: number): readonly [string, string] | null {
  let i = end;
  while (i > 0 && w[i - 1] >= '0' && w[i - 1] <= '9') i--;
  return i === end || i === 0 ? null : [w.slice(0, i), w.slice(i, end)];
}
// the rows of the matrices that have a comma, by where they begin (their "[" or ";")
function commaRows(L: readonly { readonly k: string; readonly a: number; readonly b: number }[], s: string): ReadonlySet<number> {
  const out = new Set<number>(), st: number[] = [];
  for (const t of L) {
    if (t.k !== 'op') continue;
    const v = s.charAt(t.a), n = st.length - 1;
    if (v === '[') st.push(t.a); else if (v === '(' || v === '{') st.push(-1); else if (v === ')' || v === ']' || v === '}') st.pop();
    else if (v === ',' && n >= 0 && st[n] >= 0) out.add(st[n]); else if (v === ';' && n >= 0 && st[n] >= 0) st[n] = t.a;
  }
  return out;
}
// the name of a function read without brackets that w starts with, the longest (ln of lnx, log2 of log2x)
function longest(w: string): string {
  for (let n = Math.min(w.length, 7); n > 1; n--) { const h = w.slice(0, n), f = functionOf(h); if (f !== '' && isBare(f) && !(/\d$/.test(h) && /^\d/.test(w.slice(n))) && !(SPELT.has(h) && (usersFunction(h) || longUnit(h) || !/^[xyzπθ\d]/.test(w.slice(n))))) return h; } // (senx, tg2x; send and tgv are words)
  return '';
}

// a matrix written with spaces, [1 2; 3 4]: a space between two elements of a row parts them as "," does, when the row has none ([1, 2 3] is 1 and 23). A unit
// stays with its number ([5 m 3 m]); a sign right before an element begins it ([1 -2]), one with a space after it does not ([1 - 2])
const NO_OPERAND = /^(?:[⁻¹²³]+|\^\d+)?[ \u00a0]*(?:$|[-+−–·⋅×*÷/)\]},;=<>≤≥!%]|(?:where|to|and|or|xor|mod)\b)/;
const NO_UNIT = /^(?:[cefijknpqrvwxyzEGIMOQXYZπ]|pi|phi)$/;
function rows(t: Tok[], own: ReadonlySet<string>): Tok[] {
  if (!t.some((x) => x.k === 'op' && x.v === '[')) return t;
  const rowOf = new Array<number>(t.length).fill(-1), comma: boolean[] = [], st: { k: string; row: number }[] = [];
  const op = (x: Tok | undefined, l: string): boolean => !!x && x.k === 'op' && x.v.length === 1 && l.includes(x.v);
  t.forEach((x, j) => {
    const top = st[st.length - 1];
    if (op(x, '[')) { if (top && top.k === '[') rowOf[j] = top.row; st.push({ k: '[', row: comma.push(false) - 1 }); return; }
    if (op(x, '({')) { if (top && top.k === '[') rowOf[j] = top.row; st.push({ k: '(', row: -1 }); return; }
    if (op(x, ')]}')) { st.pop(); return; }
    if (!top || top.k !== '[') return;
    if (op(x, ';')) { top.row = comma.push(false) - 1; return; }
    if (op(x, ',')) comma[top.row] = true;
    rowOf[j] = top.row;
  });
  const out: Tok[] = [];
  let unitBefore = false;
  const ends = (x: Tok): boolean => x.k !== 'op' ? x.k !== 'fn' : op(x, ')}]°′″') || (x.k === 'op' && /^!+$/.test(x.v)) || (op(x, '%‰‱') && !x.sp) || (x.v === '|' && x.side === -1);
  const starts = (x: Tok | undefined): boolean => !!x && (x.k !== 'op' ? x.k !== 'sup' : op(x, '({[√∛∜') || x.side === 1);
  // (does a value begin right after the sign at j: [1 -2], [7 --3]; 7 --3 was 7 + 3, NG-559)
  // ([5 nCr 2], [7 mod 3]: one value; rem is a unit too)
  const between = (x: Tok): boolean => x.k === 'name' && !x.unk && !own.has(x.v) && x.v !== 'rem' && (INFIX.has(x.v) || !!LOGIC[x.v] || /^n[CP]r$/.test(x.v));
  // ([mod(7, 3)  mod(7, 4)], as the answer of 7 mod [3 4] is written: two elements, the function with both its values in brackets, not 1 × 3, NG-572)
  const calledAt = (j: number): boolean => {
    if (!op(t[j + 1], '(') || t[j + 1].sp) return false;
    for (let i = j + 1, d = 0; i < t.length; i++) if (op(t[i], '([{')) d++; else if (op(t[i], ')]}')) { if (--d === 0) return false; } else if (d === 1 && op(t[i], ',')) return true;
    return false;
  };
  const signed = (j: number): boolean => { const q = t[j + 1]; return op(t[j], '−+!') && !!q && !q.sp && (starts(q) || signed(j + 1)); };
  t.forEach((x0, j) => {
    const p = out[out.length - 1], q = t[j + 1];
    // ([30 min (3)]: 30 minutes and 3, not 30 and min(3), NG-563)
    const x: Tok = x0.k === 'fn' && !!p && p.k === 'num' && rowOf[j] >= 0 && !comma[rowOf[j]] && op(q, '(') && q!.sp && longUnit(x0.v) && !own.has(x0.v) ? { ...x0, k: 'name', v: x0.v === 'sec' ? 's' : x0.v } : x0;
    // ([1  ¥500], [3  A.2]: the sign of a currency, or a unit, right before a number is of that number (NG-722: [3 A.2] had become 3 A × 0.2, [2 km5] 2 × 5 km; m2 and m3 are powers); [1  euler]: a constant is an element, NG-213)
    // ([3 m*2 4] is 3, 2 m and 4, as in 2.2.0: a sign and a number right after the name, with no space, are of it; NG-729)
    const unit = !!p && (p.k === 'num' || unitBefore) && !(op(q, '×·*/÷−-+') && !q!.sp && t[j + 2] && t[j + 2].k === 'num' && !t[j + 2].sp) && x.k === 'name' && !x.unk && !isConstant(x.v) && !(q && q.k === 'num' && !q.sp) && !NO_UNIT.test(x.v) && !/^\p{L}+(?:[014-9]|\d\d+)$/u.test(x.v) && !own.has(x.v) && !(op(q, '(') && !q.sp);
    unitBefore = unit;
    if (p && x.sp && rowOf[j] >= 0 && !comma[rowOf[j]] && ends(p) && !between(p) && (!between(x) || calledAt(j)) && ((starts(x) && !unit) || signed(j))) out.push({ k: 'op', v: ',', a: x.a, b: x.a, sp: false });
    out.push(x);
  });
  return out;
}

// ---------------------------------------------------------------- the grammar
// (while it is read: what a divisor after it takes in, see over)
type Made = Tree & { spaced?: boolean; lone?: boolean; wide?: boolean };
// what is done to an expression, and no unit and no form of an answer: x^2 to solve (the engine took it for the letters s o l v e)
// (2.3.1, D-187) the time of a country by its short name, now to JST, for the engine utc+9: those that mean one time everywhere and all the year (not CST, IST, BST, PST, MST, AST, GST, which are two or three; CET, UTC, GMT the engine has)
const ZONE: ReadonlyMap<string, string> = new Map(Object.entries({ JST: '+9', KST: '+9', HKT: '+8', SGT: '+8', WITA: '+8', WIB: '+7', CEST: '+2', ART: '-3', BRT: '-3', EDT: '-4', EST: '-5', PET: '-5', COT: '-5',
  WET: '+0', WEST: '+1', WAT: '+1', CAT: '+2', EET: '+2', SAST: '+2', EAT: '+3', EEST: '+3', MSK: '+3', TRT: '+3', PKT: '+5', NPT: '+5:45', ICT: '+7', AWST: '+8', MYT: '+8', PHT: '+8', WIT: '+9', ACST: '+9:30', AEST: '+10', ACDT: '+10:30', AEDT: '+11', NZST: '+12', NZDT: '+13',
  UYT: '-3', CLST: '-3', BOT: '-4', CLT: '-4', VET: '-4', MDT: '-6', PDT: '-7', AKDT: '-8', AKST: '-9', HST: '-10' }));
// … and those of two places, asked for with both (item 13): North America and China, India and Israel, London and Dhaka, the Pacific and the Philippines, the mountains and Malaysia, the Atlantic and Arabia
const ZONES: ReadonlyMap<string, readonly [string, string]> = new Map(Object.entries({ CST: ['-6', '+8'], IST: ['+5:30', '+2'], BST: ['+1', '+6'], PST: ['-8', '+8'], MST: ['-7', '+8'], AST: ['-4', '+3'] }));
const OF_TIME = /(?<![\p{L}_])(?:now|today|tomorrow|yesterday)(?![\p{L}_])|\d:\d|\d{4}-\d/u;
const NO_TARGET = /^(?:the\b.*|simplify|collect|solve|diff|integrate|limit|plot|graph|sum|product|evaluate|choose|ncr)$/i; // (nPr is by itself: NPR, 100 USD to NPR, is the Nepalese rupee, and was refused as the permutations, CU-1)
// is it a unit, or a form of an answer: h + min, m/s, base 7, 1/8; not m + 3, m × 2 (NG-68). What is not read is left to the engine
function target(t: readonly Tok[], to: string): boolean {
  if (!t.some((x) => x.k === 'op' && /^[+−×]$/.test(x.v))) return true;
  const n = readOnce(to), unit = (x: Tree): boolean => (x.k === 'name' ? x.as !== 'const' : x.k === 'prod' ? x.x.some((q) => unit(q.v)) : x.k === 'pow' ? unit(x.base) : x.k === 'group' || x.k === 'neg' ? unit(x.x) : x.k !== 'num');
  return n.k === 'sum' ? n.x.every((q) => unit(q.v)) : n.k === 'prod' && !n.side ? n.x.every((q, i) => !i || q.op !== '×' || unit(q.v)) : true;
}
// factor 360, factorize x²−1, expand (x+1)²: words before an expression that say what is done to it, as (…) to factors does after it (NG-134)
const COMMAND = /^[ \u00a0]*(factor(?:i[sz]e)?|expand)[ \u00a0]+(?=[^ \u00a0+×*·/÷^=<>!%)\],;])/i;
// words of LaTeX, after \; the names of functions are its as well (\sin, \ln)
const TEX = /^\\([a-zA-Z]{2,})/, TEX_WORD = /^(?:d?frac|pi|times|cdot|div|neg|lnot|land|lor|left|right|pm|alpha|beta|delta|theta|lambda|sigma|phi|omega|infty|int|sum|prod|math[a-z]+|text|to|le|ge|leq|geq|ne|circ|degree|cup|cap|begin|end|Re|Im|max|min|gcd|det|arg|deg|dim|ker|lg|quad|qquad|displaystyle|textstyle|limits|lt|gt|neq|approx|equiv|ast|bmod|pmod|mod|wedge|vee|dot|rightarrow|longrightarrow|mapsto|operatorname|mbox|overline|partial|binom|lbrack|lbrace|Vert|lVert|rVert|vert|lvert|rvert|lfloor|lceil|rfloor|rceil|prime|ldots|cdots|dots|sim|hat|leqq|geqq|leqslant|geqslant|ll|gg|propto|emptyset|varnothing|in|notin|subset|subseteq|supset|supseteq|setminus|complement|mid|forall|exists|oplus|Rightarrow|implies|iff|therefore|gamma|Gamma|iint|oint|nabla|Delta|vec|langle|rangle|otimes|bar|mu|angle|varepsilon|epsilon|zeta|eta|iota|kappa|nu|xi|rho|tau|upsilon|varphi|chi|psi|Theta|Lambda|Sigma|Xi|Pi|Phi|Psi|Omega|not)$/; // (5 \bmod 3, 3 \ast 2, 5 \neq 3 were 5 × 'b' mod 3, 3 × 'a' × st2, 5 × 'n' × eq3: NG-581)
const FRACTION = /[¼-¾⅐-⅞↉]/u;
const DEEP = 1000;
// (nested too deeply: the engine takes fewer levels than are read here)
const DEEPER = 'too deep';
// (nor a tree that grew deep without brackets, 5″″″… and 1±1±1…: what walks through it afterwards has a stack too, NG-140. 2 levels for each one read: sin²sin²x)
const shallow = (n: Tree): Tree => {
  const rest: [object, number][] = [[n, 0]];
  for (let at = rest.pop(); at; at = rest.pop()) {
    const d = at[1] + ('k' in at[0] ? 1 : 0);
    if (d > 2 * DEEP + 100) return other(DEEPER);
    for (const x of Object.values(at[0])) if (x && typeof x === 'object') rest.push([x as object, d]);
  }
  return n;
};
const RELATIONS = '=≠<>≤≥∈∉', LOGIC: Readonly<Record<string, string>> = { and: 'and', or: 'or', xor: 'xor', '⊻': 'xor', '⊕': 'xor', nand: 'nand', nor: 'nor' };
const TIMES: ReadonlySet<string> = new Set(['mod', 'rem', 'div', 'cross', 'dot', 'hadamard', 'xor', 'nand', 'nor']);

class Reader {
  private p = 0;
  private deep = 0;
  private t: readonly Tok[]; // (a dx in the brackets of its ∫ is moved: outOfBrackets)
  private readonly s: string;
  private readonly holes: boolean;
  // (the words that passed their gate, and no others: gated)
  constructor(t: Passed<Tok[], 'word'>, s: string, holes = false) { this.t = t; this.s = s; this.holes = holes; }
  private hole(): Made { const x = this.peek(), i = x ? x.a : this.s.length; return { k: 'hole', a: i, b: i }; }
  // nothing where a value is needed: said with the signs around it, not left to the engine, which goes on without it (8 + %, 7 ×× 3, max(5,), (= 70); D-140)
  private missing(): Made { if (!this.holes) { const w = this.peek(-1), x = this.peek(); refuse('hole', this.s.slice(w ? w.a : x ? x.a : 0, x ? x.b : w ? w.b : undefined).trim(), '', '', !x); } return this.hole(); }

  private stop = Infinity; // (the dx of the integral that is read)
  private peek(n = 0): Tok | undefined { return this.p + n < this.stop ? this.t[this.p + n] : undefined; }
  // ∫ and its dx, in one place (NG-120), for the whole text: a dx is that of the nearest ∫ before it, in the same brackets, that has none yet; brackets with several
  // values right after an ∫, ∫(2x, x), are its arguments, as those of integrate(…), ∑(…), ∏(…), ∂(…), lim(…): it has no dx of its own, the one after it is that of
  // an ∫ before it (∫ ∫(2, 2, 5, y) da). None before it: two ways, said (∫(2x, x) dx, ∫(0, 1) x² dx). integral(2x, x) dx too (dx, dy, dz there; dm is a unit)
  private ofSign: Map<number, number> | null = null;
  private pairs(): Map<number, number> {
    type Level = { open: number[]; full: number; word: number };
    const of = new Map<number, number>(), start = (): Level => ({ open: [], full: -1, word: -1 }), st: Level[] = [start()], t = this.t;
    t.forEach((x, k) => {
      const top = st[st.length - 1], sign = x.k === 'fn' && x.v === 'integrate' && this.s.charAt(x.a) === '∫';
      if (x.k === 'op') {
        if ('([{'.includes(x.v)) st.push(start()); else if (')]}'.includes(x.v)) { if (st.length > 1) st.pop(); } else if (x.v === ',' || x.v === ';') st[st.length - 1] = start();
      } else if (x.k === 'fn' && x.v === 'integrate' && (!sign || (t[k + 1] && t[k + 1].many !== undefined))) { if (t[k + 1] && t[k + 1].many !== undefined) top.full = k; else if (!top.open.length) top.word = k; } else if (sign) { top.open.push(k); top.full = -1; } else if (x.k === 'name' && /^d\p{L}$/u.test(x.v) && k > 0) {
        const o = top.open.length ? top.open[top.open.length - 1] : -1;
        if (o >= 0) { of.set(o, k); top.open.pop(); } else if (top.word >= 0 && /^d[xyzt]$/.test(x.v) && this.itsOwn(top.word, k)) { of.set(top.word, k); top.word = -1; } else if (top.full >= 0 && (this.s.charAt(t[top.full].a) === '∫' || /^d[xyz]$/.test(x.v)) && !this.holes) this.twoWays(top.full, k);
      }
    });
    return of;
  }
  // (integral x² dx, the word: its dx (dx, dy, dz, dt; dm is a unit) as that of ∫, NG-146: it was multiplied, (x⁴/3 + Cx) d. Not in integral(x²) + 3 dx, nor of x² × dx)
  private itsOwn(f: number, k: number): boolean {
    const t = this.t, sign = (i: number): string => (t[i].k === 'op' ? t[i].v : ''), whole = sign(f + 1) === '(' && !t[f + 1].sp;
    if (/^[×*·]$/.test(sign(k - 1))) return false;
    for (let i = f + 1, d = 0; whole && i < k; i++) { if (/^[([{]$/.test(sign(i))) d++; else if (/^[)\]}]$/.test(sign(i))) d--; else if (!d && /^[+−]$/.test(sign(i))) return false; }
    return true;
  }
  // (A′ = 3, y′ = 2x)
  private primed(left: Tree): void {
    let n = left, marks = 0;
    for (; n.k === 'post' && (n.op === '′' || n.op === '″'); n = n.x) marks += n.op === '′' ? 1 : 2;
    if (n.k === 'name') refuse('bars', this.s.slice(left.a, left.b), n.name + ' × 1' + (marks === 1 ? '′' : '″'), n.name === 'y' ? 'dsolve(diff(y, x' + (marks === 1 ? '' : ', 2') + ') = …)' : n.name + '_2');
  }
  // ∫(2x, x) dx, ∫(0, 1) x² dx: what is meant is asked
  private twoWays(f: number, k: number): never {
    const t = this.t, s = this.s;
    let c = f + 1, d = 0;
    for (; c < k; c++) { const v = t[c].k === 'op' ? t[c].v : ''; if ('([{'.includes(v || ' ')) d++; else if (')]}'.includes(v || ' ')) { if (--d === 0) break; } }
    const list = s.slice(t[f + 1].b, t[c].a).trim(), body = s.slice(t[c].b, t[k].a).trim(), v = t[k].v.slice(1);
    refuse('bars', s.slice(t[f].a, t[k].b), 'integrate(' + (body ? body + ', ' + v + ', ' : '') + list + ')', body ? '∫ [' + list + '] × ' + body + ' ' + t[k].v : '∫ [' + list + '] ' + t[k].v);
  }
  private op(v: string, n = 0): boolean { const x = this.peek(n); return !!x && x.k === 'op' && x.v === v; }
  // (D-204) by a part of something, 10 ÷ 10% of 200, 10/10 percent of 200, 10 ÷ 1/3 of 9: by the 20 and the 3, as in the words of the other languages; it was 10 ÷ 10% × 200, which stays as it is
  private partOf(b: Made): Made {
    const from = b.a, isOf = (n: number): boolean => { const x = this.peek(n); return !!x && (!!x.of || (x.v === 'of' && this.word('of', n) && this.op('%', n - 1))); };
    let part = !this.peek(-1) || this.peek(-1)!.k !== 'num'; // (2/3 of 9 is no 2 by 3 of 9)
    if (b.k === 'num' && this.op('/') && this.peek(1) && this.peek(1)!.k === 'num' && isOf(2)) { part = true; this.p++; b = over(product(b, '/', this.expr(UNDER), false, from), false, false); }
    if (!part || !isOf(0)) return b;
    this.p++;
    return over(product(b, '×', this.partOf(this.expr(20)), false, from), false, false);
  }
  private word(v: string, n = 0): boolean { const x = this.peek(n); return !!x && x.k === 'name' && !x.unk && x.v === v; }
  // 2 hadamard([1 2 3]): the function of one list, the product of its elements, after a number, a constant or a unit and right before its brackets; a hadamard b is of two (NG-415)
  private ofOne(n: number): boolean {
    const x = this.peek(n), w = this.peek(n - 1), o = this.peek(n + 1);
    return !!x && x.v === 'hadamard' && !!o && !o.sp && !!w && (w.k === 'num' || (w.k === 'name' && !w.unk && !w.mine));
  }
  private starts(x: Tok | undefined, n = -1): boolean { if (x && n >= 0 && x.k === 'name' && !x.unk && !x.mine && TIMES.has(x.v) && this.op('(', n + 1) && !this.peek(n + 1)!.sp && (this.several(n + 1) || this.ofOne(n))) return true; return !!x && (x.k === 'op' ? /^[([{√∛∜⌊⌈]$/.test(x.v) || (x.v === '□' && this.holes) || x.side === 1 || (x.v === '‖' && x.side === undefined && !this.inNorm) || /^[₀-₉]+$/.test(x.v) : x.k !== 'sup' && !(x.k === 'name' && !x.unk && !x.mine && (INFIX.has(x.v) || /^n[CP]r$/.test(x.v)))); }
  private inNorm = false;
  private wrong(form: string): never { if (!this.holes && form !== DEEPER) { const x = this.peek(); if (!x) { const w = this.peek(-1); refuse('hole', w ? this.s.slice(w.a, w.b) : this.s.trim(), '', '', true); } refuse('unread', this.s.slice(x!.a, x!.b)); } return other(form); }
  private put<T extends object>(n: T, from: number): T & At { return Object.assign(n, this.at(from)); }
  private at(from: number): At { return { a: from, b: this.p > 0 ? this.t[this.p - 1].b : from }; }

  // are there several values in the brackets that open n words on?
  private several(n: number): boolean { const x = this.peek(n); return !!x && x.many !== undefined; }
  // is the word at p an operator in words between two values (7 mod 3, (7)rem(5)), not the function rem(7, 5) nor the unit rem?
  private between(): boolean {
    const x = this.peek(), n = this.peek(1);
    if (!x || (x.k !== 'name' && x.k !== 'fn') || x.unk || x.mine || !TIMES.has(x.v) || !n) return false;
    if (this.op('(', 1)) return !(this.several(1) || this.ofOne(0)) || (n.sp && x.sp);
    return this.starts(n, 1) || (this.op('−', 1) && this.starts(this.peek(2), 2));
  }

  read(): Tree {
    const from = this.t.length ? this.t[0].a : 0, word = COMMAND.exec(this.s);
    if (word) while (this.p < this.t.length && this.t[this.p].a < word[0].length) this.p++;
    this.taking = 'row';
    let e: Tree = this.expr(0);
    if (this.op(',')) { const l = [e]; while (this.op(',')) { this.p++; l.push(this.expr(0)); } this.rowOf(l); e = this.put({ k: 'list' as const, x: l, open: true }, from); }
    this.taking = '';
    for (;;) {
      if (this.word('to') || this.op('→')) {
        // (up to a where: x to hex where x = 255)
        const x = this.t[this.p++], from2 = this.p;
        while (this.peek() && !this.word('where')) this.p++;
        const end = this.peek();
        const told: { word: string; read: string }[] = []; // (5 m to FT: the answer says ft; 5 J to KWH)
        e = { k: 'to', x: e, to: raised(this.s.slice(x.b, end ? end.a : undefined).trim()).replace(/^[A-Z]{3,4}$/, (w) => (!own(w) && ZONE.has(w) ? 'utc' + ZONE.get(w) : w)).replace(/[ \u00a0]+(?=[^"']*$)/g, ' ').replace(/(\/ ?\d+) (?=\p{L})/gu, '$1').replace(/(?<![\p{L}\p{N}_])(?:fl oz|\p{L}+[23]?)(?![\p{L}\p{N}_(])/gu, (w, at, all) => { const u = w === 'fl oz' ? 'fl_oz' : unitMeant(w, all.slice(at + w.length)); if (kiloOf(w)) told.push({ word: w, read: saidOf(w, u) }); return u || w; }).replace(/(?<![\p{L}\p{N}_])(?:°|[Dd]eg)[^°]*/gu, (w) => { const d = degreesIn(w); return d ? d.unit + w.slice(d.n) : w; }).replace(/(\/ ?)?(?<![\p{L}\p{N}_])([mµμ])(°[CF])(?![\p{L}\p{N}_])/gu, (w, bar, m, c, at, all) => (!perMetre(all, at + (bar || '').length) ? w : bar ? bar + '(' + m + '*' + c + ')' : m + '*' + c)).replace(/[℃℉℧℔㍱-㏟㏿]/g, (c) => { const u = unitSign(c); return u ? u[0] + (u[1] && '^' + u[1]) : c; }).replace(/^\d.*$/, (m) => { const d = dateIn(m); return d && d[0] === m ? d[1] : m; }), a: from, b: end ? this.t[this.p - 1].b : this.s.length };
        if (told.length) e = { ...e, said: told };
        { const z = own(e.to) ? undefined : ZONES.get(e.to); if (z && OF_TIME.test(this.s.slice(0, x.a))) refuse('bars', e.to, 'utc' + z[0], 'utc' + z[1]); } // (now to CST)
        if (e.to === '' && !this.holes) this.wrong('to');
        const X = given1(e.x); if (X.k === 'call' && X.name === 'limit' && X.args.length < 2) refuse('unread', '→'); // (lim x→0 sin(x)/x)
        // (5 M to mol/L: a molar solution, 5 mol/L, and told; five millions are converted to no concentration)
        if (MOLAR.test(e.to) && !own('M')) e = { ...e, x: mapped(e.x, function molar(n: Tree): Tree { return n.k !== 'name' || n.name !== 'M' || n.quoted ? mapped(n, molar) : { k: 'group', a: n.a, b: n.b, x: { k: 'prod', side: false, a: n.a, b: n.b, x: [{ op: '', v: { ...n, name: 'mol', said: 'mol/L' } }, { op: '/', v: { ...n, name: 'L' } }] } }; }) };
        if (/^[CF]$/i.test(e.to) && measureOf(X) === 'K') e = { ...e, to: '°' + e.to.toUpperCase() }; // (a temperature is never converted to coulombs or farads, S-23)
        if (!this.holes) unitLeftOut(this.s, { x: X, to: e.to });
        if (NO_TARGET.test(e.to) || e.to === 'nPr' || (this.p > from2 && !target(this.t.slice(from2, this.p), e.to))) refuse('target', e.to);
      } else if (this.word('where')) {
        const by = this.values(true);
        e = this.put({ k: 'where' as const, x: e, by }, from);
      } else break;
    }
    if (this.p < this.t.length) { const x = this.t[this.p]; if (!this.holes && /^[:|₀-₉]$/.test(x.v)) refuse('value', this.s.slice(x.a).trim()); this.wrong('left: ' + x.v); }
    if (!word) return e;
    const done = /^e/i.test(word[1]) ? 'expand' : 'factors';
    return e.k === 'to' ? { ...e, to: done + ' to ' + e.to } : { k: 'to', x: e, to: done, a: from, b: e.b };
  }

  // 30°15′20″ and 5′3″: one value, the sum of its parts
  private minutes(l: Made, v: string, from: number): Made {
    // (5°30, 5°30'20: the minutes and the seconds without their sign, as 5'6 is; 5° 30 is asked in parseIn. It was 5° × 30)
    const bare = (k: number): string => { const n = this.peek(k), z = this.peek(k + 1); return n && n.k === 'num' && !n.sp && /^[1-5]?\d$/.test(n.v) && (!z || (z.k === 'op' && '+-−×*÷/·)]},;=<>≤≥≠'.includes(z.v)) || z.v === 'to' || z.v === 'where') ? n.v : ''; };
    const x: Term[] = [{ sign: '+', v: l }];
    for (const [m, op] of v === '°' ? [['′', 'arcmin'], ['″', 'arcsec']] : v === '′' ? [['″', '″']] : []) {
      const n = this.peek(), s = this.peek(1);
      if (v === '°' && l.k === 'post' && l.x.k === 'num' && !l.x.text.includes('.') && x.length === (op === 'arcmin' ? 1 : 2) && bare(0)) { this.p++; x.push({ sign: '+', v: { k: 'post', op, x: { k: 'num', text: n!.v, a: n!.a, b: n!.b }, a: n!.a, b: n!.b } }); break; }
      if (n && n.k === 'num' && s && s.k === 'op' && s.v === m) { this.p += 2; x.push({ sign: '+', v: { k: 'post', op, x: { k: 'num', text: n.v, a: n.a, b: n.b }, a: n.a, b: s.b } }); }
    }
    // (5'2, 5'11 to cm: the inches without their sign, as a height is written and as 2.2.0 read it, NG-339. 5'6', 5' 1/2, 5'2 m and 1'234 are not one height: said)
    const i = v === '′' && x.length === 1 ? this.peek() : undefined;
    if (i && i.k === 'num') {
      const z = this.peek(1);
      if (l.k !== 'post' || l.x.k !== 'num' || /^\d{3}/.test(i.v) || (z && !(z.k === 'op' && '+-−×*·)]},;=<>≤≥≠'.includes(z.v)) && z.v !== 'to' && z.v !== 'where')) this.wrong('feet');
      this.p++; x.push({ sign: '+', v: { k: 'post', op: '″', x: { k: 'num', text: i.v, a: i.a, b: i.b }, a: i.a, b: i.b } });
    }
    return x.length === 1 ? l : this.put({ k: 'group' as const, x: this.put({ k: 'sum' as const, x }, from) }, from);
  }
  // l op r, in the row of values with the same sign that l is
  private row(l: Made, op: string, r: Tree, from: number): Made {
    if (/^(?:and|or)$/.test(LOGIC[op] || op)) { l = logical(l, this.s); r = logical(r, this.s); }
    if (l.k === 'logic') { if ((LOGIC[l.op] || l.op) === (LOGIC[op] || op)) { (l.x as Tree[]).push(r); (l as { b: number }).b = r.b; return l; } if (/^n/.test(l.op) || /^n/.test(op)) { if (this.holes) other('and or'); refuse('unread', this.s.slice(l.a, r.b)); } } // (nand and nor beside another: no order is known)
    return { k: 'logic', op, x: [l, r], a: from, b: r.b };
  }
  private unit(n: number): boolean { const x = this.peek(n); return !!x && x.k === 'name' && !x.unk && ((x.unit && (isMeasure(x.v) || POWERED.test(x.v))) || !own(x.v) && !CONST.has(x.v) && !'xyz'.includes(x.v) && (isMeasure(x.v) || MONEY.has(x.v.toLowerCase()))); }
  // a number (or a letter) and a unit after it, at p
  // (or after a sign: 6 m/s // -2 m/s, NG-550)
  // ($100 ÷ $20/h and 100 dollars ÷ 20 dollars/hour are 5 h, as 100 $ ÷ 20 $/h is; they were 5/h, VO-6)
  // (USD 100 ÷ USD 20/h, 10 L ÷ ½ L/min and 2½ L/min too, WR-1)
  private quantity(): boolean {
    const n = this.op('−') || this.op('+') ? 1 : 0, x = this.peek(n), y = this.peek(n + 1);
    if (!x || !y) return false;
    if (x.k === 'num' && y.k === 'frac') return this.unit(n + 2);
    if (x.k === 'num' && this.unitsIn(n + 1)) return true; // (2 (m/s))
    // (100 km ÷ 60±5 km/h: by the 60±5 km/h together, as by 60 km/h; it was by 60±5 km and then by h, ER-6)
    if (x.k === 'num' && y.v === '±') { const z = this.peek(n + 2); return !!z && (z.k === 'num' || z.k === 'frac') && (this.unit(n + 3) || this.unitsIn(n + 3)); }
    if (this.op('(', n)) { let k = n + 1; for (; this.peek(k) && !this.op(')', k); k++) if (!/^(?:num|frac)$/.test(this.peek(k)!.k) && !/^[+−×/÷±%]$/.test(this.peek(k)!.v)) return false; return k > n + 1 && this.unit(k + 1); } // (10 m ÷ (1/2) m/s)
    return x.k === 'name' && COIN.test(x.v) && this.unit(n) ? y.k === 'num' || y.k === 'frac' : (x.k === 'num' || x.k === 'frac' || (x.k === 'name' && (CONST.has(x.v) || 'xyz'.includes(x.v)))) && this.unit(n + 1);
  }
  // 9 m and the ± at p, with what is after it
  private spread(left: Made, from: number): Made {
    this.p++;
    const q = measured(left), per = this.quantity(), whole = q.l.k === 'prod' && !q.l.side && q.l.x.length > 1;
    let r = this.tens(this.expr(AFTER), AFTER);
    const like = measureOf(q.l); // (9 m ± 1 cm/s and $1.5 ± $0.1/h: all of it by the s, for a length has no error of a speed; the engine had no value for it, ER-12)
    if (!(like && like === measureOf(r)) && (per || (r.k === 'prod' && !r.side && isQuantity(r))) && (whole || (this.peek() && !this.peek()!.sp))) r = this.perUnits(r, true); // (5 (m/s) ± 1 m/s too; 9 m ± 1 cm / s is all of it by the s)
    this.unitless(q.l, r);
    const n = this.put(uncertain(q.l, r), q.l.a);
    return q.before.length ? oneNumber(q.before.concat({ op: '×', v: n }), from) as Made : n;
  }
  // 5 kg ± 0.1, 90 min ± 5: so many kg, or per cent of it? The engine had no value for it, "(5 kg)±0.1" (ER-8)
  private unitless(l: Tree, r: Tree): void {
    let n = l, end = l.b; while (n.k === 'group') { n = n.x; end = n.b; } // ((5 kg) ± 0.1 too)
    if (n.k === 'sum') n = n.x[n.x.length - 1]!.v;
    const m = r.k === 'group' ? r.x : r;
    if (!this.holes && n.k === 'num' && isMoney(m) && this.s[l.a - 1] !== ',') { const x = this.s.slice(l.a, l.b), y = this.s.slice(m.a, m.b), c = (m as Extract<Tree, { k: 'prod' }>).x[0]!.v; refuse('bars', x + ' ± ' + y, this.s.slice(c.a, c.b) + x + ' ± ' + y, x + ' ± ' + y.slice(c.b - c.a).trim(), !this.peek()); } // (100 ± $5, ER-11)
    // (90°±1, 5° 30′ ± 1: of a degree or per cent, as 90 deg ± 1; it stayed (90°)±1, ER-17)
    const d = n.k === 'prod' && n.side ? n.x[n.x.length - 1]!.v : n;
    if (!this.holes && r.k === 'num' && d.k === 'post' && /[°′″'"]/.test(this.s[d.b - 1]!) && d.x.k === 'num') { const by = this.s.slice(l.a, l.b) + ' ± ' + r.text; refuse('bars', this.s.slice(l.a, r.b).trim(), by + this.s[d.b - 1]!, by + '%', !this.peek()); }
    if (this.holes || r.k !== 'num' || n.k !== 'prod' || !isQuantity(n)) return;
    while (n.k === 'prod') n = n.x[0]!.v;
    if (n.k !== 'num' || (l.k === 'group' && /[\d×*]/.test(this.s.slice(n.b, end).replace(/\^\d/g, '')) && !/^[ \u00a0]*\p{L}+[ \u00a0]+[\d.,]+[ \u00a0]*\p{L}+$/u.test(this.s.slice(n.b, end)))) return; // ((3 kg × 2) ± 1 stays)
    const t = this.s.slice(l.a, l.b), by = t + ' ± ' + r.text, u = /\d[ \u00a0]*\p{L}+[ \u00a0]+[\d.,]+[ \u00a0]*(\p{L}+)$/u.exec(this.s.slice(l.a, end)); // (1 h 30 min ± 5: min)
    refuse('bars', this.s.slice(l.a, r.b).trim(), by + ' ' + (u ? u[1]! : this.s.slice(n.b, end).trim()), by + '%', !this.peek());
  }
  // is it name²( or name^2( at p? (a power, then brackets)
  // (near: no space before the brackets, rydberg² (6π) is a product)
  private poweredCall(near = false): boolean { const x = this.peek(); if (x && x.k === 'sup') return this.op('(', 1) && !(near && this.peek(1)!.sp); if (!this.op('^')) return false; let k = 1; if (this.op('(', 1)) { for (let d = 0; this.peek(k); k++) { if (this.op('(', k)) d++; else if (this.op(')', k) && --d === 0) break; } } else if (this.op('−', 1)) k = 2; if (this.peek(k) && this.peek(k)!.k === 'fn') return false; return this.op('(', k + 1) && !(near && this.peek(k + 1)!.sp); }
  // (x + 1 where x = 2) − 0, sin(x where x = 2): a where inside brackets: its values are put in there (NG-500). In a text being typed it stays, to be drawn
  private inside(e: Tree, from: number): Tree {
    if (!this.word('where')) return e;
    const by = this.values();
    if (this.holes) return this.put({ k: 'where' as const, x: e, by }, from);
    const l = whereGives(by);
    return (l.length === by.length ? l : [null]).reduce((x: Tree, y) => (y && valued(x, y.l.name, { k: 'group', x: y.r, a: y.a, b: y.b })) || refuse('unread', this.s.slice(from, this.at(from).b)), e);
  }
  // where x = 2, y = 3 and z = 4 (a comma that no name and = follow is not of it: max(x where x = 1, 3))
  private values(all = false): Tree[] {
    const by: Tree[] = [];
    const taking = this.taking;
    this.taking = '';
    this.p++;
    // (a = 2 = 3, a = 2 m == 3 m: two values for one letter; the last one was taken without a word)
    const one = (): Tree => { const y = this.expr(4); if (y.k === 'logic' && y.x.length > 1 && y.x.every((q) => q.k === 'rel' && q.op === '=') && y.x[0].k === 'rel' && y.x[0].l.k === 'name' && !this.holes) refuse('unread', this.s.slice(y.a, y.b)); return y; };
    do { by.push(one()); } while ((this.word('and') || (this.op(',') && (all || (!!this.peek(1) && this.peek(1)!.k === 'name' && this.op('=', 2))))) && ++this.p > 0);
    this.taking = taking;
    return by;
  }
  private args(): Tree[] {
    const out: Tree[] = [];
    if (this.op(')')) { const h = this.hole(); this.p++; return [h]; }
    for (;;) {
      const at = this.peek() ? this.peek()!.a : 0;
      out.push(this.inside(this.expr(0), at));
      if (this.op(',')) { this.p++; continue; }
      if (this.op(')')) { this.p++; return out; }
      if (!this.peek()) return out;
      this.wrong('call');
    }
  }
  private matrix(from: number): Tree {
    const all: Tree[][] = [[]], taking = this.taking;
    this.taking = '';
    if (this.op(']') && !this.holes) { this.p++; this.taking = taking; return this.put({ k: 'matrix' as const, rows: [] }, from); } // ([]: no value in it, union([], [1 2]))
    for (;;) {
      all[all.length - 1].push(this.expr(0));
      if (this.op(',')) { this.p++; continue; }
      if (this.op(';')) { this.p++; all.push([]); continue; }
      if (this.op(']')) this.p++; else if (this.peek()) this.wrong('in [: ' + this.peek()!.v);
      this.taking = taking;
      return this.put({ k: 'matrix' as const, rows: all }, from);
    }
  }

  // r, or r × 10^3 where that stands: one number after ±, as before it (NG-512)
  private tens(r: Made, level: number): Made {
    const x = this.peek(1), y = this.peek(2);
    if (!isNumber(r) || !this.op('×') || !x || x.k !== 'num' || x.v !== '10' || !y || !(y.k === 'sup' || this.op('^', 2))) return r;
    this.p++;
    return product(r, '×', this.expr(level), false, r.a);
  }
  private primary(rbp: number, tight: boolean, root: boolean): Made {
    const x = this.peek(), w = this.peek(-1);
    if (!x && !this.holes && w && w.v === '|' && this.t.some((q, i) => i < this.p - 1 && q.v === '|')) refuse('value', this.s.trim()); // (|5|3|: a bar with nothing after it)
    if ((!x || (x.k === 'op' && !this.starts(x, 0) && !/^[−+¬~!#:.@$∠]$/.test(x.v))) && !(x && x.v === '□')) return this.missing();
    if (!x) return this.missing();
    if (x.v === '□' && this.holes) { this.p++; return { k: 'hole', a: x.a, b: x.b }; }
    this.p++;
    const at = { a: x.a, b: x.b };
    if (x.k === 'num' || x.k === 'frac') { // (½, and 2½ is 2 + ½)
      const n: Made = { k: 'num', text: x.v, ...at }, f = x.k === 'frac' ? x : this.peek();
      const z = this.peek(1), sign = z && (z.k === 'sup' ? '^' : z.k === 'op' ? z.v.charAt(0) : '');
      if (f && f.k === 'name' && !own(f.v) && (/^[kM]$/.test(f.v) ? !f.sp && sign === '!' : SCALE.test(f.v) && (root || sign === '!' || sign === '^'))) { this.p++; return this.put({ k: 'prod' as const, side: true, x: [{ op: '', v: n }, { op: '×', v: this.letter(f) }] }, x.a); } // (2k! is 2000!, NG-91; √4 million, ln 2 million, round 2.7 thousand, 2 million^2, 5 thousand!, √25 percent: the word is of the number, SD-3)
      if (!f || f.k !== 'frac' || (f !== x && !/^\d+$/.test(x.v))) return n;
      if (f !== x) this.p++;
      const [u, d] = f.v.split('/').map((t): Tree => ({ k: 'num', text: t, a: f.a, b: f.b })), q: Tree = { k: 'group', x: { k: 'prod', side: false, x: [{ op: '', v: u }, { op: '/', v: d }], a: f.a, b: f.b }, a: f.a, b: f.b };
      return f === x ? q : this.put({ k: 'group' as const, x: this.put({ k: 'sum' as const, x: [{ sign: '+' as const, v: n }, { sign: '+' as const, v: q }] }, x.a) }, x.a);
    }
    if (x.k === 'text' || x.k === 'date' || x.k === 'ref' || x.k === 'time') return { k: x.k, text: x.v, ...at };
    if (x.k === 'sup') return this.wrong('no base');
    if (x.k === 'fn') return this.called(x);
    if (x.k === 'name') {
      if (x.unk) return x.quoted ? { k: 'name', name: x.v, as: 'unknown', quoted: true, ...at } : { k: 'name', name: x.v, as: 'unknown', ...at };
      if (x.v === 'not' && this.holes && !this.peek()) return this.letters(x);
      if (x.v === 'not') return this.put({ k: 'not' as const, op: '!', x: this.expr(4.75) as Tree }, x.a); // (not 1 > 2 is not (1 > 2); not 1 ∧ 0 is (not 1) ∧ 0, as not 1 and 0, NG-317)
      // (taylor e^x, x, 3; min 3, 5 is the smaller one, D-181, but 5 min + 3, 5 has minutes)
      if (this.taking && !x.mine && CALLS.has(x.v) && takingOf(x.v) && !(x.v === 'min' && this.peek(-2) && (this.peek(-2)!.k === 'num' || this.peek(-2)!.k === 'name')) && this.peek() && this.peek()!.sp && this.commaAt(false)) return this.called(x);
      if (INFIX.has(x.v) && !x.mine) return TIMES.has(x.v) && ((this.taking && takingOf(x.v) && this.peek() && this.peek()!.sp && this.commaAt(false)) || this.op('(') || (this.peek() && this.peek()!.k === 'sup' && this.op('(', 1)) || (this.op('^') && this.op('(', 2))) ? this.called(x) : this.wrong(x.v);
      if (/^n[CP]r$/.test(x.v)) return this.wrong(x.v);
      const as = /^ans[1-9]?$/.test(x.v) ? 'ans' as const : CONST.has(x.v) && !(x.v === 'π' && own('π')) ? 'const' as const : own(x.v) ? 'own' as const : 'word' as const;
      if (x.mine && CALLS.has(x.v) && this.op('(') && (this.peek()!.many || 0) > 1) return this.called(x); // (min(1, 2) where min = 3)
      if (as === 'word' && !x.mine && x.v.length > 1 && ((this.op('(') && !this.peek()!.sp) || (!isMeasure(x.v) && this.poweredCall(true)))) return this.called(x); // (a function that is not the engine's: laplace( … ), foo²(3), tr([ … ]))
      const said = x.said || (as === 'word' || x.unit ? saidOf(x.v, '') : ''), more = said ? { said, ...at } : at;
      return x.unit ? { k: 'name', name: x.v, as: 'word', unit: true, ...more } : { k: 'name', name: x.v, as, ...more }; // (unit: of a value of where, never the variable of that name)
    }
    switch (x.v) {
      case '(': case '{': {
        const shut = x.v === '(' ? ')' : '}', inNorm = this.inNorm;
        this.inNorm = false;
        const l: Tree[] = [], taking = this.taking;
        this.taking = 'row';
        do { if (l.length) this.p++; const at = this.peek() ? this.peek()!.a : x.b; l.push(this.inside(this.expr(0), at)); } while (this.op(','));
        this.taking = taking; this.inNorm = inNorm;
        if (l.length > 1) this.rowOf(l);
        if (this.op(shut)) this.p++; else if (this.peek()) this.wrong('in (: ' + this.peek()!.v);
        if (x.v === '{' && l.length > 1) { // (a set: a row, as the engine has it; of pairs, {(1, 2), (3, 4)}, a row for each, NG-219)
          return this.put(setOf(l), x.a);
        }
        return l.length === 1 ? this.put({ k: 'group' as const, x: l[0] }, x.a) : this.put({ k: 'list' as const, x: l }, x.a);
      }
      case '[': return this.matrix(x.a);
      case '⌊': case '⌈': {
        const e = this.expr(0), shut = x.v === '⌊' ? '⌋' : '⌉';
        if (this.op(shut)) this.p++; else if (this.peek()) this.wrong('in ' + x.v);
        return this.put({ k: 'call' as const, name: x.v === '⌊' ? 'floor' : 'ceil', args: [e], bare: false }, x.a);
      }
      case '|': case '‖': {
        if (x.side === -1) this.wrong('a bar');
        const was = this.inNorm;
        if (x.side === undefined) this.inNorm = true;
        const taking = this.taking;
        this.taking = 'bars'; // (|log 8, 2| is |log(8, 2)|)
        const e = this.expr(0), c = this.peek();
        this.taking = taking; this.inNorm = was;
        if (c && c.k === 'op' && c.v === x.v && c.side !== 1) this.p++; else if (c) this.wrong('a bar');
        if (x.v === '|' && e.k === 'matrix') { const m = this.s.slice(e.a, e.b); refuse('bars', this.s.slice(x.a, this.at(x.a).b), 'abs(' + m + ')', 'norm(' + m + ')'); } // (|[3, 4]|: of each element, or the length)
        return this.put({ k: 'call' as const, name: x.v === '|' ? 'abs' : 'norm', args: [e], bare: false }, x.a);
      }
      case '∠': return product(this.put({ k: 'num' as const, text: '1' }, x.a), '∠', this.expr(20), false, x.a); // (∠30: 1∠30, its angle in the unit set; cis(30) is of radians whatever is set, NG-347)
      case '√': case '∛': case '∜': return this.called({ ...x, k: 'fn', v: x.v === '√' ? 'sqrt' : x.v === '∛' ? 'cbrt' : 'root4' });
      case '−': case '+': {
        const e = this.expr(Math.max(22, rbp), tight, root, true);
        return over(x.v === '+' ? { ...e, a: x.a, plus: true } : this.put({ k: 'neg' as const, x: e as Tree }, x.a), e.spaced, e.lone);
      }
    }
    if (x.v === '!') return this.put({ k: 'not' as const, op: '!', x: this.expr(25) as Tree }, x.a);
    if (x.v === '¬' || x.v === '~') { // (¬ of a comparison is false or true, of a number or a letter its bits turned over, as ~: the engine's ¬, and its ∨ is |)
      const e = this.expr(24), y = e.k === 'group' ? e.x : e, logic = y.k === 'rel' || y.k === 'logic' || (y.k === 'not' && y.op !== '~') || (y.k === 'name' && /^(?:true|false)$/.test(y.name));
      return this.put({ k: 'not' as const, op: x.v === '¬' && logic ? '!' : '~', x: e as Tree }, x.a);
    }
    if (!this.holes && /^[₀-₉]$/.test(x.v)) refuse('value', this.s.slice(0, x.b).trim());
    return this.wrong('a sign: ' + x.v);
  }

  // the power of a function before its operand: sin^2 x, sin^n(1), sin^(n+1) x (a number, a letter, or simple brackets that nothing goes on)
  private powerOf(): Tree | null {
    const from = this.p, x0 = this.peek();
    const minus = this.op('−') ? this.t[this.p++] : null, x = this.peek();
    let b: Tree | null = null;
    if (x && x.k === 'num' && !/[eE]/.test(x.v)) { this.p++; b = { k: 'num', text: x.v, a: x.a, b: x.b }; }
    else if (x && !minus && x.k === 'name' && Array.from(x.v).length === 1) { this.p++; b = this.letter(x); }
    else if (x && !minus && this.op('(')) {
      let k = this.p + 1;
      for (; k < this.t.length && !(this.t[k].k === 'op' && this.t[k].v === ')'); k++) { const y = this.t[k]; if (!(y.k === 'num' || (y.k === 'name' && Array.from(y.v).length === 1) || (y.k === 'op' && '+−×÷/'.includes(y.v)))) { this.p = from; return null; } }
      if (k >= this.t.length || k === this.p + 1) { this.p = from; return null; }
      b = this.primary(29, false, false);
    }
    const n = this.peek();
    if (!b || (n && (n.k === 'sup' || (n.k === 'op' && /^[\^%]$|^!/.test(n.v))))) { this.p = from; return null; }
    return minus ? { k: 'neg', x: b, a: x0!.a, b: b.b } : b;
  }
  private letter(x: Tok): Tree { return { k: 'name', name: x.v, as: x.unk ? 'unknown' : CONST.has(x.v) ? 'const' : own(x.v) ? 'own' : 'word', a: x.a, b: x.b }; }

  // (a function's name with nothing after it yet)
  private letters(x: Tok): Tree { return { k: 'name', name: this.s.slice(x.a, x.b), as: 'word', a: x.a, b: x.b }; }
  // ln⁻¹(2): 1/ln(2) or e²? Said, not guessed (NG-71)
  private twice(x: Tok, end: number): never {
    const f = this.s.slice(x.a, end), name = this.s.slice(x.a, x.b);
    if (this.holes) return this.wrong('⁻¹ of ' + x.v);
    const u = unclearInverse(f + '(x)');
    return refuse('inverse', f, '1/' + name + '(x)', u ? u.inverse : '');
  }
  // √[3]8, √[n](x): a root with its index (NG-71); √[4] alone is of the matrix
  private index(): Tree | null {
    const from = this.p, x = this.peek();
    if (!this.op('[') || x!.sp) return null;
    this.p++;
    const m = this.op(']') ? null : this.matrix(x!.a) as Extract<Tree, { k: 'matrix' }>, n = this.peek();
    if (m && m.rows.length === 1 && m.rows[0].length === 1 && n && this.starts(n, 0)) return m.rows[0][0];
    this.p = from;
    return null;
  }
  // d/dx(f), d/dx(f, 2): as a function; d/dx f and d/dx (f) …: of the whole product after it, as 2.2.0 had it. d/dx x² + 1: two ways, said
  private derived(x: Tok, base: string): Made {
    const [w, n] = base.slice(1).split('^') as [string, string?], by: Tree[] = [{ k: 'name', name: w, as: 'word', a: x.a, b: x.b }], q = this.peek();
    if (n) { const k = this.s.slice(x.a, x.b).indexOf('^' + n), a = k < 0 ? x.a : x.a + k + 1; by.push({ k: 'num', text: n, a, b: k < 0 ? x.b : a + n.length }); }
    if (q && this.op('(') && (!q.sp || q.many !== undefined)) { this.p++; return this.put({ k: 'call' as const, name: 'diff', args: this.args().concat(by), bare: false }, x.a); }
    const from = q ? q.a : x.b, f = this.expr(10);
    if (!this.holes && f.k !== 'group' && (this.op('+') || this.op('−'))) {
      const end = f.b, head = this.s.slice(x.a, x.b);
      while (this.op('+') || this.op('−')) { this.p++; this.expr(10); }
      const b = this.t[this.p - 1].b;
      refuse('bars', this.s.slice(x.a, b), head + '(' + this.s.slice(from, end).trim() + ')' + this.s.slice(end, b), head + '(' + this.s.slice(from, b).trim() + ')');
    }
    return this.put({ k: 'call' as const, name: 'diff', args: [(f.k === 'group' ? f.x : f) as Tree, ...by], bare: false }, x.a);
  }
  // ∫(x dx), ∫(dx/x), ∫(t² dt, 0, 1): the dx in the brackets of the ∫ before p is put where it is read, after them or as the last value (NG-529); false: none is there
  private outOfBrackets(): boolean {
    const t = this.t, own = new Set(this.ofSign!.values());
    let d = 0, at = -1, end = -1, commas = 0;
    for (let i = this.p; i < t.length; i++) {
      const v = t[i].k === 'op' ? t[i].v : '';
      if ('([{'.includes(v || ' ')) d++; else if (')]}'.includes(v || ' ')) { if (--d === 0) { end = i; break; } } else if (d === 1 && (v === ',' || v === ';')) commas++;
      else if (d === 1 && !commas && at < 0 && t[i].k === 'name' && !t[i].unk && /^d\p{L}$/u.test(t[i].v) && !own.has(i)) at = i;
    }
    if (at < 0 || end < 0 || (commas !== 0 && commas !== 2)) return false;
    const dx = t[at], alone = at === this.p + 1, back: Tok[] = commas ? [{ ...dx, k: 'op', v: ',' }, { ...dx, k: 'name', v: dx.v.slice(1) }] : [];
    const x = t.slice(this.p, end), rest = [...x.slice(0, at - this.p), ...(alone ? [{ ...dx, k: 'num' as const, v: '1' }] : []), ...x.slice(at - this.p + 1), ...back, t[end], ...(commas ? [] : [dx])];
    this.t = [...t.slice(0, this.p), ...rest, ...t.slice(end + 1)];
    return true;
  }
  // ∫₀¹, ∫_0^1, ∫_{0}^{2π}, ∫_-1^1: its limits, at p; null: none (NG-529)
  private limits(): [Tree, Tree] | null {
    const x = this.peek(), y = this.peek(1), num = (q: Tok, text: string): Tree => ({ k: 'num', text, a: q.a, b: q.b });
    if (!x || !y) return null;
    if (x.k === 'op' && /^[₀-₉]+$/.test(x.v) && y.k === 'sup') { this.p += 2; return [num(x, subDigits(x.v)), supOf(y)]; }
    if (x.k !== 'name' || x.v[0] !== '_') return null;
    const was = this.p, no = (): null => { this.p = was; return null; }, one = (): Tree => { const n = this.primary(35, false, false); return n.k === 'group' ? n.x : n; };
    let low: Tree;
    this.p++;
    if (x.v.length > 1) { const w = x.v.slice(1); if (/^\d+$/.test(w)) low = num(x, w); else if (/^\p{L}+$/u.test(w)) low = { k: 'name', name: w, as: nameAs(w), a: x.a + 1, b: x.b }; else return no(); } else low = one();
    if (!this.op('^')) return no();
    this.p++;
    return [low, one()];
  }
  private called(x: Tok): Made {
    const v = x.v, base = x.base, from = this.p;
    if (base !== undefined && /^[CPH]$/.test(v)) { // (₅C₂)
      const [n, r] = base.split(',').map((d): Tree => ({ k: 'num', text: d, a: x.a, b: x.b }));
      if (v === 'H') { const one: Tree = { ...n, k: 'num', text: '1' }; return { k: 'call', name: 'comb', args: [{ k: 'sum', x: [{ sign: '+', v: n }, { sign: '+', v: r }, { sign: '−', v: one }], a: x.a, b: x.b }, r], bare: false, a: x.a, b: x.b }; }
      return { k: 'call', name: v === 'C' ? 'comb' : 'perm', args: [n, r], bare: false, a: x.a, b: x.b };
    }
if (base !== undefined && v === 'diff') return this.derived(x, base);
    if (v === 'integrate' && !this.ofSign) this.ofSign = this.pairs();
    if (v === 'integrate' && !this.ofSign!.has(this.p - 1) && this.s.charAt(x.a) === '∫' && this.op('(') && this.outOfBrackets()) this.ofSign = this.pairs();
    const k = v === 'integrate' ? this.ofSign!.get(this.p - 1) || 0 : 0;
    if (k) {
      const was = this.stop, w = this.t[k];
      this.stop = k;
      const ends = this.s.charAt(x.a) === '∫' ? this.limits() : null;
      const f = this.p === k ? this.put({ k: 'num' as const, text: '1' }, w.a) : this.expr(0); // (∫ dx is x + C)
      if (this.p !== k) this.wrong('∫');
      this.stop = was; this.p = k + 1;
      // (∫ dx/x and ∫ x dx/(1 + x²): what divides the dx divides what is integrated, NG-530)
      let of: Tree = f;
      while (this.op('/') || this.op('÷')) { this.p++; const from = of.a; of = this.put(product(this.put({ k: 'group' as const, x: of }, from), '/', this.expr(24), false, from), from); }
      return this.put({ k: 'call' as const, name: v, args: [of, ...(ends || []), { k: 'name' as const, name: w.v.slice(1), as: 'word' as const, a: w.a + 1, b: w.b }], bare: false }, x.a);
    }
    const index = v === 'sqrt' && this.s.charAt(x.a) === '√' ? this.index() : null;
    let power: Tree | null = null, inverse = false;
    const n0 = this.peek();
    if (n0 && n0.k === 'sup') { this.p++; const e = supOf(n0); if (n0.v === '−1') { if (!isPowered(v)) this.twice(x, n0.b); inverse = true; } else power = e; }
    else if (this.op('^')) {
      this.p++;
      power = this.powerOf();
      if (!power) this.wrong('power');
      const one = power!.k === 'group' ? power!.x : power!;
      if (one.k === 'neg' && one.x.k === 'num' && one.x.text === '1') { if (!isPowered(v)) this.twice(x, power!.b); inverse = true; power = null; }
    }
    const n = this.peek(), mine = (a: Tree[], bare: boolean): Made => {
      if (index || (v === 'root' && base !== undefined)) { const r = this.put({ k: 'call' as const, name: 'root', args: a.concat(index || { k: 'num', text: base!, a: x.a, b: x.a + base!.length }), bare }, x.a); return power ? this.put({ k: 'pow' as const, base: r as Tree, exp: power }, x.a) : r; }
      const f: Tree = this.put(Object.assign({ k: 'call' as const, name: v, args: a, bare }, inverse ? { inverse } : {}, base !== undefined ? { base } : {}), x.a);
      return power ? this.put({ k: 'pow' as const, base: f, exp: power }, x.a) : f;
    };
    const takes = this.taking && base === undefined && !inverse && !index ? takingOf(v) : undefined, ofExpression = isOfExpression(v);
    if (takes && takes.kind === 'two' && n && n.sp && n.many === undefined && this.op('(') && this.commaAt(false) && (ofExpression || !this.rowHere())) return mine(this.taken(takes, ofExpression, x.a), true);
    if (this.op('(')) { this.p++; const was = this.inNorm; this.inNorm = false; const taking = this.taking; this.taking = ''; const a = this.args(); this.inNorm = was; this.taking = taking; if (base !== undefined && v === 'log' && a.length > 1) refuse('value', this.s.slice(x.a, this.t[this.p - 1].b)); return mine(a, false); } // (log₂(12, 3): the 3 was left out, NG-815)
    const root = /^(?:sqrt|cbrt|root4)$/.test(v) && /^[√∛∜]$/.test(this.s.charAt(x.a));
    if (NO_VALUE.has(v) && !inverse && !this.starts(n, 0) && (!n || n.k !== 'op' || (n.v !== '□' && n.v !== '|'))) return mine([this.put({ k: 'hole' as const }, x.a)], false); // (time, 2 × rand)
    if (v === 'arcsec' && !this.starts(n, 0)) { this.p = from; return { k: 'name', name: v, as: 'word', a: x.a, b: x.b }; } // (3600 arcsec: the unit; its power is read after it, 5 arcsec², NG-202)
    if (!(isBare(v) || root || (v === 'root' && base !== undefined) || (n && ((n.k === 'op' && (n.v === '|' || n.v === '‖') && n.side !== -1) || (n.sp ? RESTS.has(v) || isOther(v) || takes !== undefined : n.k === 'num' && ONE_VALUE.has(v)))))) { this.p = from; return this.holes ? this.letters(x) : this.wrong('()'); }
    // (log2 + 1, sin · 3, ln!: the value of the function is missing, not taken from what stands after the sign, NG-320; sin alone may go on. √∠30 has one, NG-348)
    if (!this.starts(n, 0) && !(this.op('∠') && this.starts(this.peek(1), 1)) && !((this.op('−') || (root && this.op('+'))) && this.starts(this.peek(1), 1) && !this.peek(1)!.sp)) { if (!this.holes && (n || (base !== undefined && !root))) return this.missing(); if (root || !this.holes) return mine([this.hole()], true); this.p = from; return this.letters(x); }
    // (an absolute value as the operand takes its powers alone, as brackets do: ln|x|y is ln(|x|) · y)
    if (takes) return mine(this.taken(takes, ofExpression, x.a), true);
    let e = this.expr(24, false, true, false, root);
    // (SD-1: sin 30 degrees, cos60度: the unit of an angle after a space is of the angle, not of the sine; it was sin(30) × 1°, 0.5°)
    const u = this.peek();
    if (!inverse && CIRCULAR.includes(v) && turn(u) && !((z) => z && (z.k === 'sup' || z.v === '^'))(this.peek(1))) { this.p++; e = product(e, '×', { k: 'name', name: u!.v, as: 'word', a: u!.a, b: u!.b }, true, e.a); if (this.peek() && this.peek()!.k === 'num') this.wrong(''); }
    return mine([e], true);
  }

  // ---- the values after a comma of a function without brackets, gcd 12, 18 (NG-235): of the function outermost, at the top and in brackets alone, not in a call or [ ]
  // ('bars': in | | itself, where a row is no value: |log 8 + 1, 2| is of 8 + 1, NG-424)
  private taking: '' | 'row' | 'bars' = '';
  // is there a comma after the value that begins here, nothing between them? (whole: no space in it: round 10/3, 2)
  private commaAt(tight: boolean): boolean {
    for (let i = this.p, d = 0; i < this.t.length && i !== this.stop; i++) {
      const x = this.t[i], v = x.k === 'op' ? x.v : '';
      if (d === 0 && v === ',') return i > this.p;
      if (d === 0 && ((tight && i > this.p && x.sp) || (x.k === 'name' && !x.unk && (x.v === 'to' || x.v === 'where')) || v === '→')) return false;
      if (v && ('([{'.includes(v) || x.side === 1)) d++; else if (v && (')]}'.includes(v) || x.side === -1) && --d < 0) return false;
    }
    return false;
  }
  // the ( here closes behind a row, gcd (12, 18) + 1, 5: the values are in it
  private rowHere(): boolean {
    for (let i = this.p, d = 0; i < this.t.length; i++) { const v = this.t[i].k === 'op' ? this.t[i].v : ''; if (v && '([{'.includes(v)) d++; else if (v && ')]}'.includes(v) && --d === 0) return false; else if (v === ',' && d === 1) return true; }
    return false;
  }
  private taken(f: Taking, ofExpression: boolean, from: number): Tree[] {
    const a: Tree[] = [], was = this.taking, alone = f.kind === 'two' || was === 'bars';
    this.taking = '';
    for (;;) {
      const whole = a.length + 1 < f.most && (a.length === 0 && (ofExpression || alone) ? this.commaAt(false) : f.kind !== 'all' && this.commaAt(true)); // (gcd 12 + 6, 18: of 12 + 6, gcd 12 alone is nothing, NG-424)
      a.push(whole ? this.expr(0) : this.expr(24, false, true));
      if (!this.op(',') || a.length >= f.most || !this.peek(1)) break;
      this.p++;
    }
    this.taking = was;
    // (log 8, 2! was log(8, 2)! in 2.2.0, and log 8! is log(8!); so -2!, 2^-1! and 2!², NG-425)
    const last = a[a.length - 1];
    const f1 = a.length > 1 && !this.holes ? factorialOf(last) : null;
    if (f1) this.two(a, a.slice(0, -1).map((e) => this.s.slice(e.a, e.b)).concat(this.s.slice(last.a, f1.x.b)).join(', '), f1.x.b);
    if (a.length > 1) this.rowOf(a, from); // (log log 100, 10: of the first or of the second?)
    return a;
  }
  // l is a row: none of its values but the last may go on into the next one, max 1 + 2, 5: max(1 + 2, 5) or max(1) + 2, 5
  private rowOf(l: readonly Tree[], from = l[0].a): void {
    if (this.holes) return;
    for (const e of l.slice(0, -1)) {
      const c = goesOn(e, this.s);
      if (!c) continue;
      const f = takingOf(c.name)!, s = this.s, end = l[l.length - 1].b, name = c.bare ? s.slice(c.a, c.args[0].a).trim() : c.name, first = c.bare ? c.args[0].a : s.indexOf('(', c.a), given = c.bare ? c.args[c.args.length - 1].b : c.b, head = s.slice(from, c.a);
      if (c.args.length >= f.most) refuse('bars', s.slice(from, end), head + name + '(' + s.slice(first, given) + ')' + s.slice(given, end), head + name + '(' + (f.kind === 'two' ? s.slice(first, given) + ')' + s.slice(given, e.b) : s.slice(first, c.args[0].b) + ')' + s.slice(c.args[0].b, end))); // (div 5, 3, 2: div(5) alone is nothing; div(5, 3) as 2.2.0, which left the 2 out)
      refuse('bars', s.slice(from, end), head + name + '(' + s.slice(first, end) + ')', head + name + (c.bare ? '(' + s.slice(first, given) + ')' : s.slice(first, given)) + s.slice(given, end));
    }
  }
  // the last value of the function is e!: of it alone, or of the function
  private two(a: readonly Tree[], inner: string, to: number): never {
    const s = this.s, last = a[a.length - 1], from = a[0].a, name = s.slice(0, from).trim(), rest = s.slice(last.b);
    refuse('bars', s.trim(), name + '(' + s.slice(from, last.b) + ')' + rest, name + '(' + inner + ')' + s.slice(to, last.b) + rest);
  }

  // is there the · of a unit at p, N·m? * and × too, without a space, where the ÷ before the number has its spaces (tight): 10 J ÷ 2 N*m, but 10J÷2N×m from the left (WR-2)
  private dot(tight: boolean): boolean { const x = this.peek(), y = this.peek(1); return !!x && !!y && this.op('×') && (/[·⋅∙]/.test(this.s.charAt(x.a)) || (tight && !x.sp && !y.sp)) && this.unit(1) && !this.money(1); }
  // $ 20 at p + n (a unit before its number)
  private money(n: number): boolean { const x = this.peek(n), y = this.peek(n + 1); return this.unit(n) && COIN.test(x!.v) && !!y && (y.k === 'num' || y.k === 'frac'); }
  // 5 USD at n?
  private coined(n: number): boolean { const x = this.peek(n), y = this.peek(n + 1); return !!x && x.k === 'num' && this.unit(n + 1) && COIN.test(y!.v); }
  // x/5 s where x = 3 cm: is n, or a factor of it, a name that the where after it gives a number with a unit?
  private given(n: Tree): boolean {
    if (n.k === 'group') return this.given(n.x);
    if (n.k === 'prod') return n.x.some((f) => this.given(f.v));
    if (n.k !== 'name') return false;
    const w = this.t.findIndex((x) => x.k === 'name' && x.v === 'where');
    return w >= 0 && this.t.some((x, i) => i > w && x.k === 'name' && x.v === n.name && !!this.t[i + 1] && this.t[i + 1].v === '=' && this.sized(i + 2 - this.p));
  }
  // 3 cm, ½ h, $3 at p + n
  private sized(n: number): boolean { const x = this.peek(n); return this.money(n) || (!!x && (x.k === 'num' || x.k === 'frac') && (this.unit(n + 1) || (!!this.peek(n + 1) && this.peek(n + 1)!.k === 'frac' && this.unit(n + 2)))); }
  // is there a unit in brackets after the / at p, /(m·K)? (12 m ÷ 2 W/(m·K): by all of it, as W/m/K is; it was 12 m ÷ (2 W) ÷ (m·K), WR-10)
  private unitsIn(at = 1): boolean {
    if (!this.op('(', at)) return false;
    let n = at + 1, some = false;
    for (; !this.op(')', n); n++) { const x = this.peek(n); if (this.unit(n)) some = true; else if (!x || !(x.k === 'sup' || this.op('×', n) || this.op('/', n) || this.op('^', n) || (this.op('−', n) && this.op('^', n - 1)) || (x.k === 'num' && (this.op('^', n - 1) || this.op('^', n - 2))))) return false; }
    return some;
  }
  // 2 m and the /s after it; 2 N and the ·m: 10 J ÷ 2 N·m is 5, as the app itself writes N·m (WR-2; × multiplies what was worked out before it)
  private perUnits(b: Made, tight = false): Made {
    for (let by; (by = (this.op('/') || this.op('÷')) && ((this.unit(1) && !this.money(1)) || this.unitsIn()) ? '/' : this.dot(tight) ? '×' : ''); ) { const at = this.peek(-1)!.a; this.p++; b = product(b, by, this.expr(24, true), false, at, by === '×' ? '·' : undefined); }
    return b;
  }
  // what stands after mod, rem, //: 7 m/s mod 2 m/s is of the 2 m/s (NG-520)
  private divisor(): Made { const q = this.quantity(), b = this.expr(20); return this.partOf(q ? this.perUnits(b) : b); }

  // (root: the operand of a function or a root without brackets, it ends at a space; radical: of a root, it ends at a ! too: √5! is (√5)!, ln 5! ln(5!), D-137)
  private flip(n: Made, from: number): Made { return this.put({ k: 'call' as const, name: 'transpose', args: [inner(n)], bare: false }, from); }
  private expr(rbp: number, tight = false, root = false, signed = false, radical = false): Made {
    const barred = root && !signed && this.peek() !== undefined && (this.op('|') || this.op('‖'));
    if (++this.deep > DEEP) this.wrong(DEEPER);
    const from = this.peek() ? this.peek()!.a : 0;
    let left = this.primary(rbp, tight, root && !barred);
    for (;;) {
      const x = this.peek();
      if (!x) break;
      if (barred && x.k !== 'sup' && !(x.k === 'op' && (x.v === '^' || (/^!/.test(x.v) && !x.sp && !radical)))) break;
      if (root && (x.sp || (radical && x.k === 'op' && /^!/.test(x.v)))) break;
      if (x.k === 'sup') { if (rbp >= 40) break; this.p++; left = this.put({ k: 'pow' as const, base: left as Tree, exp: supOf(x) }, from); continue; }
      if (!(x.k === 'name' && LOGIC[x.v]) && this.between()) {
        if (rbp >= 20) break;
        this.p++;
        const b = this.divisor();
        left = over(product(left, x.v, b, false, from), left.spaced || b.spaced, b.lone);
        continue;
      }
      if (x.k === 'name' && !x.unk && /^n[CP]r$/.test(x.v)) {
        const b = this.peek(1);
        if (left.k !== 'num' || this.peek(-1)!.run || !b || b.k !== 'num' || !/^\d+(?:\.\d+)?$/.test(left.text) || !/^\d+(?:\.\d+)?$/.test(b.v) || rbp > 25) this.wrong(x.v);
        this.p++;
        const r = this.expr(29), n = this.peek(); // (5 nCr 2² is 5 nCr (2²), NG-71)
        if (n && !n.sp && (n.k !== 'op' || !/^[+−×÷/),;\]]$/.test(n.v))) this.wrong(x.v);
        left = this.put({ k: 'call' as const, name: x.v === 'nCr' ? 'comb' : 'perm', args: [left as Tree, r as Tree], bare: false }, from);
        continue;
      }
      if (x.k === 'name' && !x.unk && x.v === 'of' && this.peek(-1) && this.peek(-1)!.k === 'op' && this.peek(-1)!.v === '%') { if (rbp >= 20) break; // (2 × 10% of 50 too, NG-70)
        this.p++; left = over(product(left, '×', this.expr(20), false, from), false, false); continue; }
      const logic = !x.unk && (x.k === 'name' || x.k === 'op') ? LOGIC[x.v] : undefined;
      if (logic && !(x.k === 'name' && this.starts(x, 0))) {
        const n = logic === 'xor' ? 4.2 : logic === 'and' ? 3.2 : 3; // (and before or, as in mathematics; the engine has or first) (5 xor 3 & 1 is 5 xor (3 & 1), 5 xor 3 | 2 (5 xor 3) | 2)
        if (rbp >= n) break;
        this.p++;
        left = this.row(left, x.v === '⊕' ? 'xor' : x.v, this.expr(n), from);
        continue;
      }
      if (x.k === 'name' && !x.unk && (x.v === 'to' || x.v === 'where')) break;
      if (x.k === 'op') {
        const v = x.v;
        if (v === '%' || v === '‰' || v === '‱') {
          // (% with an operand after it is the remainder: 5%3, ln 2%(x); 3!%2 is 3!% · 2)
          // (10% €200, 5% 3 m: a number and an amount with a unit have no remainder: the part of it. 10% 200, the % on its number and a space after it: the part or the remainder? asked; it was 10)
          const inUnit = (k: number): boolean => { const q = this.peek(k); return this.unit(k) || (!!q && q.k === 'name' && !q.mine && !own(q.v) && !!measureOf({ k: 'name', name: q.v, as: 'word', a: q.a, b: q.b } as Tree)); };
          const y = this.peek(1), amount = v === '%' && measureOf(left as Tree) === '' && (inUnit(1) || (!!y && y.k === 'num' && inUnit(2)));
          if (v === '%' && !this.holes && !amount && !x.sp && left.k === 'num' && y && y.sp && this.starts(y) && (y.k !== 'name' || CONST.has(y.v) || 'xyz'.includes(y.v) || own(y.v) || y.v === 'ans')) { const n = this.s.slice(left.a, left.b), w = this.peek(2), z = /^(?:num|name)$/.test(y.k) && (!w || (w.k === 'op' && '%+-−×*/÷)]},;=<>'.includes(w.v))) ? this.s.slice(y.a, w && w.v === '%' ? w.b : y.b) : '…'; refuse('bars', n + '% ' + z, n + '% × ' + z, n + ' mod ' + z); }
          if (v === '%' && !amount && this.starts(this.peek(1)) && !(left.k === 'post' && /^!/.test(left.op) && !x.sp) && !(this.peek(1)!.k === 'name' && this.peek(1)!.v === 'of')) {
            if (rbp >= 20) break;
            this.p++;
            const b = this.divisor();
            left = over(product(left, 'rem', b, false, from, '%'), left.spaced || b.spaced, b.lone);
            continue;
          }
          if (rbp >= 29 || (tight && x.sp)) break;
          if (left.k === 'post' && left.op === v) refuse('value', this.s.slice(left.a, x.b));
          this.p++; left = this.put({ k: 'post' as const, op: v, x: left as Tree }, from); continue;
        }
        if (/^!/.test(v)) { if (rbp >= 40) break; this.p++; left = this.put({ k: 'post' as const, op: v, x: left as Tree }, from); continue; }
        if (v === '°' || v === '′' || v === '″') {
          if (rbp >= 29) break;
          this.p++; left = this.put({ k: 'post' as const, op: v, x: left as Tree }, from);
          left = this.minutes(left, v, from);
          continue;
        }
        if (RELATIONS.includes(v)) {
          if (rbp >= 5) break;
          // (A′ = 3, y′ = x: ′ after a name before = is another name or a derivative to the one who writes it, and a foot to the engine; 2.2.0 left ′ out of A′ = 3. Said, NG-326)
          if (v === '=' && !this.holes && left.k === 'post' && (left.op === '′' || left.op === '″')) this.primed(left);
          this.p++;
          const r = this.expr(5);
          // (1 < 2 < 3: 1 < 2 and 2 < 3)
          const last = left.k === 'logic' && left.op === 'and' ? left.x[left.x.length - 1] : left;
          if (last.k === 'rel') { left = this.row(left, 'and', { k: 'rel', op: v, l: last.r, r, a: last.r.a, b: r.b }, from); continue; }
          left = this.put({ k: 'rel' as const, op: v, l: left as Tree, r: r as Tree, ...(v === '=' && x.b - x.a === 2 ? { asks: true as const } : {}) }, from); // (asks: typed as ==, which gives nothing a value: x == 3 made x 3, NG-580)
          continue;
        }
        if ((v === '|' && x.side === undefined) || v === '&') {
          const n = v === '|' ? 4 : 4.5;
          if (rbp >= n) break;
          this.p++;
          const r: Tree = this.expr(n), sign = /[∧∨]/.test(this.s.slice(x.a, x.b)) && isTruth(left) && isTruth(r); // (0 ∨ ¬1 is 0, 5 ∨ 2 is 7, NG-318)
          left = this.row(sign ? truth(left) as Made : left, v, sign ? truth(r) : r, from);
          continue;
        }
        // (1 << 2 + 1 is 1 << 3, and 1 << 2 << 1 is 1 << 4, as the engine reads them)
        if (v === '<<' || v === '>>') { if (rbp >= 8) break; this.p++; left = this.put({ k: 'bits' as const, op: v, l: left as Tree, r: this.expr(7) as Tree }, from); continue; }
        // (of each element: [1 2] .* [3 4] is [3 8]; .^ before it, as ^)
        if (v === '.*' || v === './' || v === '.^') { const n = v === '.^' ? 30 : 20; if (rbp >= n) break; this.p++; left = over(product(left, v, this.expr(n === 30 ? 29 : 20), false, from), false, false); continue; }
        // (± after a number is of that number, before all but its powers: 12±2π is (12±2) · π, 2^3±1 8±1 and 5±3^2 5±9 (NG-512); 12±5% is 5 % of the 12, and 12±5 % is (12±5) %. After
        // (5 ± 0.1 ± 0.02 m: a second one is of the number too, (5 ± 0.1 ± 0.02) m, as in 2.2.0, NG-819)
        // anything else it is of all that stands side by side: 9 m ± 1 cm is (9 m)±(1 cm), 2x±1 (2x)±1, 2^x±1 (2^x)±1, and 2 m/s ± 0.1 m/s of the 2 m/s: NG-510. 1.5×10^3 is one number)
        if (v === '±' && !isMeasuredNumber(left)) {
          if (rbp >= AFTER || (rbp >= 20 && unitsOnly(left))) break; // (5 N·m ± 0.1 N·m: of the 5 N·m, not of the m; it was (5 J)±(500 W·g·m/s), ER-9)
          left = this.spread(left, from);
          continue;
        }
        if (v === '±' || v === '…') { // (1…5: the numbers from 1 to 5)
          if (rbp >= 29 || (v === '±' && rbp === AFTER)) break;
          // ($100 ± $5: ($100)±($5), as 100 $ ± 5 $ is; it was $ × (100±$) × 5. 100 ± $5 is asked about, ER-11)
          if (v === '±' && (this.money(1) || this.coined(1))) {
            let i = this.p - 1; while (i > 0 && this.t[i]!.a > left.a) i--;
            const coin = (k: number): boolean => { const w = this.t[k]; return !!w && w.k === 'name' && COIN.test(w.v); };
            if (coin(i - 1) ? rbp >= AFTER : rbp >= 20 && isTens(left) && coin(i - 3)) break; // ($1.5×10^3 ± $20 too)
            if (this.money(1) && rbp < AFTER) { left = this.spread(left, from); continue; }
          }
          this.p++;
          let r: Tree = v === '±' ? this.tens(this.expr(29), 29) : this.expr(29); // (1…2^2 to 4, NG-814)
          const of = this.peek();
          if (v === '±' && of && of.k === 'op' && PARTS_OF.has(of.v) && !of.sp && !(of.v === '%' && this.starts(this.peek(1), 1))) { this.p++; r = this.put({ k: 'post' as const, op: of.v, x: r }, r.a); }
          if (v === '±') this.unitless(left, r);
          left = this.put(v === '±' ? uncertain(left, r) : { k: 'range' as const, op: v, l: left as Tree, r }, from);
          continue;
        }
        if (v === '+' || v === '−') {
          if (rbp >= 10) break;
          this.p++;
          const r: Term = { sign: v, v: this.expr(10) };
          if (left.k === 'sum') (left.x as Term[]).push(r); else left = this.put({ k: 'sum' as const, x: [{ sign: '+' as const, v: left as Tree }, r] }, from);
          (left as { b: number }).b = r.v.b;
          continue;
        }
        // (9//2 g is (9//2) g, as 9/2 g is (9/2) g, NG-314)
        if (v === '×' || v === '÷' || v === '/' || v === '//' || v === '\\') {
          if (rbp >= 20) break;
          const dot = this.dot(true);
          this.p++;
          const n = this.peek(), apart = x.sp || (!!n && n.sp), q = v !== '×' && this.quantity() && (apart || ((!left.lone || isMoney(left) || (left.k === 'prod' && isMoney(left.x[left.x.length - 1].v))) && (paid(left) || ((isQuantity(left) || this.given(left)) && !timesNumber(left))))), was = left.spaced;
          const coin = this.money(0); // (100/USD 20: by the 20 USD)
          let b = this.expr(v === '×' ? 20 : UNDER, !q && !coin && v !== '×' && !apart && (!left.wide || this.unit(0)));
          if (q) { b = this.perUnits(b, apart); if (this.op('±') && isQuantity(b)) b = this.spread(b, b.a); } // (6 m / 2 m/s: the 2 m/s together, and 2 m/s ± 0.1 m/s)
          if (v !== '×') b = this.partOf(b);
          left = over(product(left, v === '×' ? '×' : v === '÷' || v === '/' ? '/' : '//', b, false, from, v === '÷' ? v : dot ? '·' : undefined), was || (v === '×' && b.spaced), v === '×' && b.lone);
          if (v === '×' && beginsMeasured(b)) left = oneNumber((left as Extract<Tree, { k: 'prod' }>).x, from);
          continue;
        }
        if (v === '^') {
          if (rbp >= 30) break;
          const T = this.peek(1);
          if (inner(left).k === 'matrix' && T && T.k === 'name' && !T.unk && T.v === 'T' && !own('T') && !this.op('(', 2)) { this.p += 2; left = this.flip(left, from); continue; } // ([1, 2; 3, 4]^T)
          this.p++; left = this.put({ k: 'pow' as const, base: left as Tree, exp: this.expr(29, false, root, false, radical) as Tree }, from); continue;
        }
        if (v === '⊤' && inner(left).k === 'matrix') { this.p++; left = this.flip(left, from); continue; }
        if (v === '∩' || v === '∖' || v === '∪') { const n = v === '∪' ? 5.4 : v === '∩' ? 5.5 : 5.7; if (rbp >= n) break; this.p++; left = over(product(left, v, this.expr(n), false, from), false, false); continue; }
        if (v === '∠') { if (rbp >= 20) break; this.p++; left = over(product(left, v, this.expr(20), false, from), false, false); continue; }
        if (!this.starts(x)) break;
      }
      if (x.k === 'name' && x.v === 'ᵀ' && inner(left).k === 'matrix') { this.p++; left = this.flip(left, from); continue; }
      if (this.starts(x, 0)) {
        if (rbp >= 25 || (tight && x.sp)) break;
        if (turn(x) && sine(left)) this.wrong(''); // (SD-1: sin(30) deg, sin 1/2 deg, sin 30 deg², (2 sin 30) deg: 0.5° or worse; it is said)
        const quotient = left.k === 'prod' && !left.side && /^\/\/?$/.test(left.x[left.x.length - 1].op), was = left.spaced, b = this.expr(25, false, root, false, radical);
        left = over(product(left, '×', b, true, from), was || (x.sp && !quotient && !isPercent(b)), x.sp && b.k === 'num' && /^\d+(?:[eE][+\-−]?\d+)?$/.test(b.text));
        continue;
      }
      break;
    }
    this.deep--;
    return left;
  }
}
// (SD-1) a unit of an angle, typed as a word; a sine, or a power, a product, brackets with one (0.409 sin(2 x) rad stays: so much of a sine)
const turn = (u?: Tok): boolean => !!u && u.k === 'name' && !u.mine && /^(?:deg|degrees?|rad|radians?|gra|gradians?|gon|arcmin|mrad)$/.test(u.v);
const sine = (n: Tree): boolean => (n.k === 'call' ? !n.inverse && (n.bare || n.args[0].k === 'num') && CIRCULAR.includes(n.name) : n.k !== 'sum' && parts(n).some(sine));
// is it true or false: 0, 1, a comparison, a sign of logic between or before such? (¬ of a number that is neither turns its bits over)
function isTruth(n: Tree): boolean {
  switch (n.k) {
    case 'num': return /^[01]$/.test(n.text);
    case 'name': return /^(?:true|false)$/.test(n.name);
    case 'group': return isTruth(n.x);
    case 'not': return n.op === '!' || isTruth(n.x);
    case 'rel': return true;
    case 'logic': return !/^[&|]$/.test(n.op) || n.x.every(isTruth);
    default: return false;
  }
}
// it with each ¬ as "not"
function truth(n: Tree): Tree {
  if (n.k === 'not') return isTruth(n.x) ? { ...n, op: '!', x: truth(n.x) } : n;
  if (n.k === 'group') return { ...n, x: truth(n.x) };
  return n.k === 'logic' ? { ...n, x: n.x.map(truth) } : n;
}
// (d/2 h where d is 100 km, ans/2 h and #1/2 h after 100 km: by the 2 h, as 100 km/2 h; it was half of it times an hour, WR-13)
let inside = 0;
function holdsQuantity(name: string): boolean {
  const v = inside > 3 ? null : /^(?:#|ans\d?$)/.test(name) ? keptValue(name) : ownValue(name);
  if (!v) return false;
  inside++;
  try { const t = readOnce(v.replace(/\d{40,}/g, '1'), true); return t.k !== 'other' && t.k !== 'refused' && isQuantity(t); } finally { inside--; }
}
const asksQuantity = (name: string): boolean => { const r = holdsQuantity(name); asking.push([name, r, holdsQuantity]); return r; };
// has a value a unit, 6 m, 6 m/s, 3 × 4 m² / 2? (6 m + 2 m), (6 m)² and $6 too: (15 mL)/3 min was 5 mL × min (WR-3)
export function isQuantity(n: Tree): boolean {
  if (n.k === 'group') return isQuantity(n.x);
  if (n.k === 'pow') return isQuantity(n.base);
  if (n.k === 'sum') return n.x.some((q) => isQuantity(q.v));
  if (n.k === 'neg') return isQuantity(n.x);
  if (n.k === 'range' && n.op !== '…') return isQuantity(n.l);
  if (n.k === 'call' && n.name === 'uncertainty') return n.args.length > 0 && isQuantity(n.args[0]!); // (12 m ± 1 m, as the page writes it)
  if (n.k === 'ref') return asksQuantity(n.text);
  if (n.k === 'name') return (n.as === 'own' || n.as === 'ans') && asksQuantity(n.name);
  if (isMoney(n)) return true;
  if (n.k === 'prod') return n.x.some((f, i) => (isQuantity(f.v) || (i > 0 && unitsOnly(f.v) && !hasUnit(n.x[0].v) && !isPercent(f.v))));
  return false;
}
// (15 percent of 1/4 MB is of the ¼ MB, as 15% is, WR-7)
const isPercent = (n: Tree): boolean => n.k === 'name' && /^per(?:cent|mille|myriad)$/.test(n.name);
// 60km/h × 1: a number after ×, no space in what is before it. 60km/h × 1/2 h is 60 km/h × (1/2 h), as in 2.2.0 (NG-547); with spaces, 60 km/h × 1/2 h, it is by the 2 h there and here
// ($20: a quantity, as 20 $ is; $100/$20/h is 5 h, VO-6)
// (5 m² to square feet, 5 L to cubic inches: ft^2, in^3, WR-11)
// (what squared is of: one value that begins at a sign, a bracket or a word of one, or the unit after per. Not of the 4 of 2½ minus 3/4 squared, of the million of 3 million squared, of the km of 5 km squared nor of the h of 5 km/h squared, nor of the sine of 2sin(30) squared: the value beside a word is taken whole, spoken.ts, or refused, DW-3)
const ONE_BEFORE = /(?:^|(?<!\^)[-+−×÷*=(,;][ \u00a0]*|(?<!\p{L})(?:plus|minus|times|by|over|of|where|and)[ \u00a0]+)(?!(?:thousand|[mbtr]+illion|dozen)(?!\p{L}))(?:π|[^\P{L}π]+|\([^()]*\)|[\d.]+|[¼-¾⅐-⅞])[ \u00a0]*$|(?:(?<!\p{L})per[ \u00a0]+\p{L}+|\/ ?\p{L}{4,})[ \u00a0]*$/iu;
const raised = (t: string): string => t.replace(/(?<![\p{L}\p{N}_])(?:(square|sq)|cubic|cu)[ \u00a0]+([A-Za-z]+)(?![\p{L}\p{N}_(^²³])|(?<![\p{L}\p{N}_])([A-Za-z]+)[ \u00a0]+(?:(squared)|cubed)(?![\p{L}\p{N}_])/giu, (w, q: string | undefined, u: string | undefined, v: string | undefined, d: string | undefined) => (isMeasure((u || v)!) && !own((u || v)!) ? (u || v) + (q || d ? '^2' : '^3') : w));
const POWERED = /^[ms][23]$/; // (m3, s2: the cube and the square of the unit, R-01)
const COIN = /^(?:\p{Sc}|[A-Z]{3})$/u;
/** m, m/s², (kg·m): nothing but units. */
export const unitsOnly = (n: Tree): boolean => (n.k === 'group' ? unitsOnly(n.x) : n.k === 'prod' ? n.x.every((f) => unitsOnly(f.v)) : hasUnit(n));
/** $, EUR: what is written before a number too. */
export const isCoin = (n: Tree): boolean => n.k === 'name' && COIN.test(n.name) && hasUnit(n);
const isMoney = (n: Tree): boolean => n.k === 'prod' && n.x.length === 2 && isCoin(n.x[0].v) && (n.x[1].v.k === 'num' || isShare(n.x[1].v));
// ½, 2½
const isShare = (n: Tree): boolean => n.k === 'group' && (properFraction(n.x) !== '' || (n.x.k === 'sum' && n.x.x.length === 2 && n.x.x[0].v.k === 'num' && isShare(n.x.x[1].v)));
// (so many of a money at the end of it: 2×$2, 8 ÷ $5, 4 dollars)
const paid = (n: Tree): boolean => n.k === 'prod' && (isMoney(n) || (n.x.length > 1 && (paid(n.x[n.x.length - 1].v) || ((u, k) => u.k === 'name' && u.as === 'word' && MONEY.has(u.name.toLowerCase()) && k.k === 'num')(n.x[n.x.length - 1].v, n.x[n.x.length - 2].v))));
const timesNumber = (n: Made): boolean => { if (n.k !== 'prod' || n.side || n.spaced) return false; const f = n.x[n.x.length - 1]; return f.op === '×' && !hasUnit(f.v) && !isQuantity(f.v); };
// ---- a ± b (the field and the notation, texread.ts)
const UNDER = 20.5; // (the level of a divisor: as of a factor, but a ± after the unit in 2 m/s ± 0.1 m/s is of all of it)
const AFTER = 24.5; // (the level of what stands after ±: all that is side by side; a second ± is of the two)
const PARTS_OF: ReadonlySet<string> = new Set(['%', '‰', '‱']);
/** A number, or one with its ±: 5, #1, 5 ± 0.1, 5 ± 1%. What stands after the next ± is of the number, and a unit after that of all of it. */
export const isMeasuredNumber = (n: Tree): boolean => n.k === 'num' || isTens(n) || n.k === 'ref' || n.k === 'time' || (n.k === 'range' && n.op !== '…' && isMeasuredNumber(n.l));
/** l ± r: with r in %, ‰ or ‱ so much of l (op '±%', '±‰', '±‱'). */
export function uncertain(l: Tree, r: Tree): { k: 'range'; op: string; l: Tree; r: Tree } {
  return r.k === 'post' && PARTS_OF.has(r.op) ? { k: 'range', op: '±' + r.op, l, r: r.x } : { k: 'range', op: '±', l, r };
}
/** The row of factors x with a ± last, where 1.5×10^3 is one number (NG-512): 1.5×(10^3 ± 5) is (1.5×10^3) ± 5. */
export function oneNumber(x: readonly Factor[], a: number): Tree {
  const f = x[x.length - 1], g = x[x.length - 2], c = g && isMoney(g.v) && f.op === '×' ? g.v as Extract<Tree, { k: 'prod' }> : null, m = c && tenTimes(c.x[1]!.v, f.v); // ($1.5×10^3 ± 20 is $(1500 ± 20), ER-11)
  if (m) return oneNumber(x.slice(0, -2).concat({ op: g.op, v: { ...c!, x: [c!.x[0]!, { ...c!.x[1]!, v: m }], b: f.v.b } }), a);
  const n = g && f.op === '×' && (g.op === '' || g.op === '×') && isNumber(g.v) ? tenTimes(g.v, f.v) : null;
  const y = n ? [...x.slice(0, -2), { op: g.op, v: n }] : x;
  return y.length === 1 ? y[0].v : { k: 'prod', side: false, x: y, a, b: f.v.b };
}
/** 1.5, −1.5. */
export const isNumber = (n: Tree): boolean => n.k === 'num' || (n.k === 'neg' && n.x.k === 'num');
// l times n where n begins with a power of 10 (10^3, 10^3 m/s, 10^3 ± 5), l with that power; null: it does not
const isTens = (n: Tree): boolean => n.k === 'pow' && n.base.k === 'num' && n.base.text === '10';
/** Does what stands after × begin with a number and its ±: 10^3 ± 5, (10^3 ± 5) m of 1.5×10^3 ± 5 m (NG-820)? The number before × is part of it then: oneNumber. */
export const beginsMeasured = (n: Tree): boolean => (n.k === 'prod' ? n.side && beginsMeasured(n.x[0].v) : n.k === 'range' && n.op !== '…');
function tenTimes(l: Tree, n: Tree): Tree | null {
  if (n.k === 'range') { const q = n.op === '…' ? null : tenTimes(l, n.l); return q && { ...n, l: q, a: l.a }; }
  const u = n.k === 'prod' ? n.x[0].v : n;
  if (n.k === 'prod' && beginsMeasured(n)) { const q = tenTimes(l, u); return q && { ...n, x: [{ op: '', v: q }, ...n.x.slice(1)], a: l.a }; }
  if (n.k === 'prod' && !n.side) { const q = tenTimes(l, u); return q && q.k === 'prod' ? { ...n, x: [...q.x, ...n.x.slice(1)], a: l.a } : null; }
  return isTens(u) ? { k: 'prod', side: false, x: [{ op: '', v: l }, { op: '×', v: n }], a: l.a, b: n.b } : null;
}
/** The value at the end of a row of factors that a ± after it is of: of 3 × 2 m/s the 2 m/s, of 3 × 2 N·m the 2 N·m, with what stands before it. */
export function measured(n: Tree): { readonly before: Factor[]; readonly l: Tree } {
  if (n.k !== 'prod' || n.side) return { before: [], l: n };
  let k = n.x.length - 1;
  while (k > 0 && (n.x[k].op === '/' || n.x[k].op === '×') && unitsOnly(n.x[k].v)) k--;
  if (k > 0 && isTens(n.x[k].v) && isMoney(n.x[k - 1].v)) k--;
  if (k <= 0 || n.x[k].op !== '×') return { before: [], l: n };
  const v = n.x[k].v;
  return { before: n.x.slice(0, k), l: k === n.x.length - 1 ? v : { k: 'prod', side: false, x: [{ op: '', v }, ...n.x.slice(k + 1)], a: v.a, b: n.b } };
}
/** m, s², a name of a unit alone. */
export const isUnitName = (n: Tree): boolean => hasUnit(n);
/** '1/2' for a fraction of two whole numbers below 1, what stands beside the whole number in 1½ (D-197); '' for anything else. */
export function properFraction(n: Tree): string {
  if (n.k !== 'prod' || n.side || n.x.length !== 2 || n.x[1].op !== '/') return '';
  const [a, b] = n.x.map((f) => (f.v.k === 'num' && /^\d+$/.test(f.v.text) ? f.v.text : ''));
  return a && b && BigInt(a) > 0n && BigInt(a) < BigInt(b) ? a + '/' + b : '';
}
function hasUnit(n: Tree): boolean {
  if (n.k === 'pow') return hasUnit(n.base);
  return n.k === 'name' && n.as === 'word' && (isMeasure(n.name) || (!!n.unit && POWERED.test(n.name)) || MONEY.has(n.name.toLowerCase())); // (15 euros/25 euros/km, WR-1)
}
// 90° − 30′: beside an angle, ′ and ″ are its minutes and seconds, not feet and inches (NG-69)
function angle(n: Tree): boolean {
  switch (n.k) {
    case 'post': return /^(?:°|arcmin|arcsec)$/.test(n.op);
    case 'neg': case 'group': return angle(n.x);
    case 'prod': return n.x.some((f) => angle(f.v)) && !n.x.some((f) => f.op === '/' && angle(f.v));
    case 'sum': return n.x.some((q) => angle(q.v));
    case 'range': return n.op !== '…' && (angle(n.l) || angle(n.r));
    case 'name': return n.as === 'word' && /^(?:deg|degrees?|arcmin|arcsec|rad|radians?)$/.test(n.name);
    default: return false;
  }
}
function turned(n: Tree): Tree {
  switch (n.k) {
    case 'post': return n.op === '′' ? { ...n, op: 'arcmin' } : n.op === '″' ? { ...n, op: 'arcsec' } : n;
    case 'range': return n.op === '…' ? n : { ...n, l: turned(n.l), r: turned(n.r) };
    case 'neg': case 'group': { const x = turned(n.x); return x === n.x ? n : { ...n, x }; }
    case 'prod': case 'sum': { const l: readonly { readonly v: Tree }[] = n.x, x = l.map((q) => { const v = turned(q.v); return v === q.v ? q : { ...q, v }; }); return x.every((q, i) => q === l[i]) ? n : { ...n, x } as unknown as Tree; }
    default: return n;
  }
}
/** ′ and ″ beside an angle in a sum, a quotient or a relation as minutes and seconds, in the whole of n. */
export function angles(n: Tree): Tree {
  const m = mapped(n, angles), of = (l: readonly Tree[]): boolean => l.some(angle);
  if (m.k === 'sum') return of(m.x.map((q) => q.v)) ? { ...m, x: m.x.map((q) => ({ ...q, v: turned(q.v) })) } : m;
  if (m.k === 'prod') return m.x.some((q) => q.op === '/') && of(m.x.map((q) => q.v)) ? turned(m) : m;
  if (m.k === 'rel' || (m.k === 'range' && m.op !== '…')) return of([m.l, m.r]) ? { ...m, l: turned(m.l), r: turned(m.r) } : m;
  return m;
}
// n with f of each of its parts
export function mapped(n: Tree, f: (x: Tree) => Tree): Tree {
  switch (n.k) {
    case 'call': return { ...n, args: n.args.map(f) };
    case 'pow': return { ...n, base: f(n.base), exp: f(n.exp) };
    case 'prod': return { ...n, x: n.x.map((q) => ({ op: q.op, v: f(q.v) })) };
    case 'sum': return { ...n, x: n.x.map((q) => ({ sign: q.sign, v: f(q.v) })) };
    case 'neg': case 'post': case 'not': case 'group': case 'to': return { ...n, x: f(n.x) };
    case 'where': return { ...n, x: f(n.x), by: n.by.map(f) };
    case 'rel': case 'bits': case 'range': return { ...n, l: f(n.l), r: f(n.r) };
    case 'logic': case 'list': return { ...n, x: n.x.map(f) };
    case 'matrix': return { ...n, rows: n.rows.map((r) => r.map(f)) };
    default: return n;
  }
}
// what a call has for its variable (write.ts puts it in its place, valued goes by it)
export const letter = (n: Tree | undefined): { v: string; unknown: boolean } | null => {
  if (!n || n.k !== 'name' || n.as === 'const' || n.as === 'ans') return null;
  return /^[a-zA-Zα-ορ-ωϕϑϵϱ_]/u.test(n.name) ? { v: n.name, unknown: n.as === 'unknown' } : null;
};
export const parts = (n: Tree): readonly Tree[] => { switch (n.k) {
  case 'call': return n.args; case 'pow': return [n.base, n.exp]; case 'prod': case 'sum': return n.x.map((q: { readonly v: Tree }) => q.v); case 'neg': case 'post': case 'not': case 'group': case 'to': case 'define': return [n.x];
  case 'rel': case 'bits': case 'range': return [n.l, n.r]; case 'logic': case 'list': return n.x; case 'matrix': return n.rows.flat(); case 'where': return [n.x].concat(n.by); default: return [];
} };
export const uses = (n: Tree, v: string): boolean => (n.k === 'name' ? n.name === v && n.as !== 'const' : parts(n).some((x) => uses(x, v)));
/** Is the letter after the expression its variable (integrate(f, x, 0, 1)), not a limit (integrate(f, 0, 1, x))? */
export function variableFirst(f: string, args: readonly Tree[], n: number, keep: readonly string[]): boolean {
  const A = letter(args[1]), F = args[0];
  if (!A || args.length < n + 2 || args.length > (f === 'limit' ? 4 : n + 2) || args[1 + n].k === 'text') return false; // ("x__", a name of the engine's, is the variable)
  // (x, y and z are written without the sign of an unknown)
  const B = letter(args[1 + n]), a = uses(F, A.v), b = !!B && uses(F, B.v), told = (l: { v: string; unknown: boolean }): boolean => l.unknown && !keep.includes(l.v) && !'xyz'.includes(l.v);
  // (integrate(x y, y, 0, x) is over y, from 0 to x, as in 2.2.0: x was the variable of every expression with both, and the answer −y³/2, NG-336; integrate(a t, a, b, t) from a to b)
  return !B ? true : told(A) !== told(B) ? told(A) : a !== b ? a : n === 1 || !letter(args[2]) || 'xyz'.includes(A.v);
}
const lettered = (n: Tree, v: string): boolean => { let y = n.k === 'name' && n.name === v; mapped(n, (z) => { y = y || lettered(z, v); return z; }); return y; };
// n with the value of the name v put in; of a derivative by v its value there; null: v is the variable of an integral without limits, and what is meant is not known
/** n with x in every place of the variable v; null: it is not put in there (the variable of an integral). */
export function valued(n: Tree, v: string, x: Tree): Tree | null {
  if (n.k === 'name') {
    if (n.name === v) return x;
    return n;
  }
  const is = (q: Tree | undefined): boolean => !!q && q.k === 'name' && q.name === v;
  if (n.k === 'call' && VARIABLE_AT[n.name] && n.args.length && (uses(n.args[0], v) || n.args.slice(1).some(is))) {
    // which argument is its variable, as write.ts orders them (null: none is written, and x is it where the expression has one). v is that of the call only when it is that one, else a
    // letter like any other, a limit too: (integrate(m x, x, 0, m) where m = 2) kept its m, without a word, 0.5 m³ (NG-841); 1 + (∫₀^y x dx where y = 2) was refused (NG-732)
    const c = n.args.length, at = VARIABLE_AT[n.name], first = LIMITS[n.name] !== undefined && variableFirst(n.name, n.args, LIMITS[n.name], []);
    const of = (first || (n.name === 'integrate' && c === 2) ? [1] : at).filter((k) => k < c && letter(n.args[k])), lim = of.length ? !of.some((k) => is(n.args[k])) : !uses(n.args[0], v) || (v !== 'x' && lettered(n.args[0], 'x'));
    const [f, ...rest] = n.args, own = !lim && of.length > 0, one: Tree = { k: 'num', text: '1', a: n.a, b: n.b };
    if (n.name === 'diff' && !lim && (own ? is(rest[0]) : !rest.length)) return rest.length < 3 ? { ...n, args: [f, own ? rest[0] : { k: 'name', name: v, as: 'word', a: n.a, b: n.b }, rest[1] || one, x] } : null;
    if (!lim && (own ? n.name === 'integrate' && rest.length < 3 : n.name === 'integrate' || !rest.some((q) => q.k === 'name'))) return null;
    // (sum(n, 1, n) where n = 3: the n of the sum, and its end 3)
    if (own || (!lim && LIMITS[n.name] !== undefined)) { const l = rest.map((q, i) => (is(q) && of.includes(i + 1) ? q : valued(q, v, x))); return l.includes(null) ? null : { ...n, args: [f, ...(l as Tree[])] }; }
  }
  let ok = true;
  const m = mapped(n, (q) => { const y = valued(q, v, x); if (!y) ok = false; return y || q; });
  return ok ? m : null;
}
const inner = (n: Tree): Tree => (n.k === 'group' ? n.x : n);
const bareOf = (n: Tree): Tree => (n.k === 'group' ? bareOf(n.x) : n);
/** Is n one value, and no row or what may be one? ([1, 2, 3, 4], 25 are two things: in [ ] the engine makes one row of the five, NG-332) */
export function single(n: Tree): boolean {
  if (n.k === 'matrix' || n.k === 'list' || n.k === 'ref' || (n.k === 'range' && n.op === '…') || (n.k === 'name' && (n.as === 'own' || n.as === 'ans')) || (n.k === 'call' && !isBare(n.name))) return false;
  let one = true;
  mapped(n, (x) => { one = one && single(x); return x; });
  return one;
}
/** {a, b, …}: a row; of rows of the same length a row for each; with a row or a matrix beside something else each stays itself, {(1, 2), 3}, as in 2.2.0 (NG-219, NG-325, NG-818). */
export function setOf(l: readonly Tree[]): { k: 'matrix'; rows: readonly (readonly Tree[])[] } | { k: 'list'; x: readonly Tree[] } {
  const pairs = l.map(bareOf).map((e) => (e.k === 'list' ? e.x : e.k === 'matrix' && e.rows.length === 1 ? e.rows[0] : [])), n = pairs[0].length;
  if (n > 1 && pairs.every((p) => p.length === n && p.every(single))) return { k: 'matrix', rows: pairs };
  return l.every(single) ? { k: 'matrix', rows: [l] } : { k: 'list', x: l };
}
/** A word of an expression where a value stands (2 to, to + 1), with a variable of that name, that an earlier version let be saved; '' when there is none: 3 km to m is the conversion. */
export function wordForName(s: string): string {
  if (!Array.from(givenNames()).some(isWord)) return '';
  const l = scan(s).filter((k) => k.k !== 'space').map((k) => ({ k: k.k, v: s.slice(k.a, k.b) })), ends = (x: string): boolean => /^[)\]}!%°²³|′″'"]$/.test(x), starts = (x: string): boolean => /^[([{|√∛¬~−-]$/.test(x);
  const x = l.find(({ k, v }, i) => k === 'name' && isWord(v) && own(v) && (l[i + 1] || { v: '' }).v !== '(' && (v === 'undefined' || !l[i + 1] || (l[i + 1].k === 'op' && !starts(l[i + 1].v)) || (v !== 'not' && (!l[i - 1] || (l[i - 1].k === 'op' && !ends(l[i - 1].v))))));
  return x ? x.v : '';
}
// a date that s begins with, 2026-12-31 or 2026/12/31: as typed, and for the engine
function dateIn(s: string): readonly [string, string] | null {
  const d = /^(\d{4})([-/])(\d{1,2})\2(\d{1,2})(?![\d."\p{L}_])/u.exec(s);
  return d && Number(d[3]) >= 1 && Number(d[3]) <= 12 && Number(d[4]) >= 1 && Number(d[4]) <= 31 ? [d[0], '"' + d[1] + '-' + d[3].padStart(2, '0') + '-' + d[4].padStart(2, '0') + '"'] : null; // num-ok: index (a month and a day)
}
// a ) with no ( before it closes all that is before it, as the engine has it: 2)+3)*2 is ((2)+3)*2
function closed(t: Tok[]): Tok[] {
  let open = 0, more = 0, at = 0; // (at: after the "=" that is before it, vol = 2+3) × 2; it was (vol = 2+3) × 2)
  for (const [i, x] of t.entries()) {
    if (x.k !== 'op') continue;
    if (/^[[{|\]}]$/.test(x.v)) return t;
    if (x.v === '=' && !open && !more) at = i + 1;
    if (x.v === '(') open++;
    else if (x.v === ')') { if (open) open--; else more++; }
  }
  return more ? t.slice(0, at).concat(Array.from({ length: more }, (): Tok => ({ k: 'op', v: '(', a: at ? t[at]!.a : 0, b: at ? t[at]!.a : 0, sp: false })), t.slice(at)) : t; // num-ok: count
}
// a run of raised signs is one exponent: x²⁻¹ is x^(2 − 1)
const supOf = (x: Tok): Tree => {
  let p = x.a;
  const at = { a: x.a, b: x.b }, all: readonly string[] = x.v.match(/[−+]?\d+/g) || [];
  if (all.join('') !== x.v || !all.length) other('a power: ' + x.v);
  const n = (t: string): Tree => { const text = t.replace(/^[−+]/, ''), a = p + t.length - text.length; p += t.length; return { k: 'num', text, a, b: p }; };
  if (all.length > 1) return { k: 'sum', x: all.map((t): Term => ({ sign: t[0] === '−' ? '−' : '+', v: n(t) })), ...at };
  return all[0][0] === '−' ? { k: 'neg', x: n(all[0]), ...at } : n(all[0]);
};
// What a divisor after n takes in (wide): with a space between two factors of n, all up to the next sign: 2 x/3 π is (2 x)/(3 π), 2x/3 π is (2x/3) · π. Not when
// the last factor is a whole number right after a space: x 9/x y is (x 9/x) · y (as mathview.js, MV-11, DR-2)
function over(n: Made, spaced?: boolean, lone?: boolean): Made { n.spaced = !!spaced; n.lone = !!lone; n.wide = !!spaced && !lone; return n; }
// l op r, added to the row of factors that l is (from the left), when it is of the same kind
function product(l: Made, op: string, r: Made, side: boolean, from: number, typed?: '÷' | '%' | '·'): Made {
  const f: Factor = typed ? { op, v: r, typed } : { op, v: r };
  if (l.k === 'prod' && l.side === side) { (l.x as Factor[]).push(f); (l as { b: number }).b = r.b; return l; }
  return { k: 'prod', side, x: [{ op: '', v: l }, f], a: from, b: r.b };
}

/** The tree of an expression as it is typed (the decimal sign "."; the width of the characters made one); k 'other': a form that is not read yet, and why; k 'refused': one
 * that is not worked out. holes: of a text that is still being typed, for its drawing: □ is a hole too, a name with
 * nothing after it is letters, and no form is refused for having no value. */
// ((2.2.1, NG-421) read once: the page asks for the same expression about ten times for one key and ten for = (what is said of it, its calls, the text for the engine, its
// drawing), each time from its text. The last few are kept with all that the reading took from outside the text: the names of the user's variables, and what was asked of
// the user's functions, and whether a name, ans or #1 holds a value with a unit (asked). When one of these is another now, it is read again. A tree is not changed after it is read
type Kept = { t: string; h: boolean; names: string; asked: [string, boolean, (n: string) => boolean][]; n: Tree | Unread | Refused };
let before: Kept[] = [], asking: Kept['asked'] = [];
const usersFunction = (n: string): boolean => { const r = ownFunction(n); asking.push([n, r, ownFunction]); return r; };
export function parse(t: string, h = false): Tree | Unread | Refused {
  const names = Array.from(givenNames()).join();
  let k = before.find((q) => q.t === t && q.h === h && q.names === names && q.asked.every(([n, r, f]) => f(n) === r));
  if (!k) k = { t, h, names, asked: asking = [], n: readOnce(t, h) };
  before = [k, ...before.filter((q) => q !== k)].slice(0, 6);
  return k.n;
}
// (a reading inside another one, the unit after "to", is this: what it asks belongs to the one around it)
function readOnce(typed: string, holes = false): Tree | Unread | Refused {
  try {
    // (2 hours 15 dollars, 5 euros 5: what phrases.ts asks about)
    if (typed.endsWith('ʼʼ')) { const h = headOf(typed); if (h) return readOnce(h.body, holes); }
    const m = typed.endsWith('ʼʼ') ? /^(([\d.]+) (\S+)) ([\d.]+)(?: (\S+))?ʼʼ$/.exec(typed) : null;
    if (m) refuse('bars', typed.slice(0, -2), m[1] + ' × ' + m[4] + (m[5] ? ' ' + m[5] : ''), !m[5] ? m[2] + '.0' + m[4] + ' ' + m[3] : MONEY.has(m[3]!.toLowerCase()) || isCode(m[3]!) || /^\p{Sc}$/u.test(m[3]!) ? m[1] + '/(' + m[4] + ' ' + m[5] + ')' : m[4] + ' ' + m[5] + '/(' + m[1] + ')');
    // (3と9の差, the difference the other way round: the text, and its two readings)
    const q = typed.endsWith('ʼʼ') ? typed.split('ʼʼ') : [];
    if (q.length === 4) refuse('bars', q[0]!, q[1]!, q[2]!);
    return parseIn(typed, holes);
  } catch (e) {
    const n = unread(e), w = holes || n.k !== 'refused' ? '' : wordForName(String(typed));
    if (w) return { k: 'refused', why: 'name', text: w, first: '', second: '' };
    if (n.k === 'refused' && /[\ud800-\udbff]$/.test(n.text)) return { ...n, text: n.text + String(typed).charAt(String(typed).indexOf(n.text) + n.text.length) }; // (IP-5: half of 😀 was named, a box with a question mark)
    return holes || n.k !== 'other' || n.why === DEEPER ? n : { k: 'refused', why: 'unread', text: String(typed).trim(), first: '', second: '' }; }
}
// (x1 = 5, x₁ = 5, xy = 6: with "=" and nothing else before it, a name that is made, as in 2.2.0; it was the equation x · 1 = 5, "x = 5", and 2x1 was 2x, without a word: NG-826. cost = 80 too, cos(t) = 80 until then; sinx = 0.5, sin2x = 0.5 and ln2 = 1 stay equations: NG-828. expense = 5, expert, second1, cost_1 are names, as in 2.2.0: the x of exp is no x: NG-627)
// (the gate of gate.ts: the words of s that were cut otherwise than a formula is are said, whatever the reader made of them)
function gated(t: Tok[], s: string, holes: boolean, names: readonly string[] = []): Passed<Tok[], 'word'> {
  const r = gate('word', t, () => {
    if (holes) return null; // (the text of a tree read back while a box is empty: typed.ts)
    // (what stands after "to" is a form or a unit, looked at in strangers)
    const at = t.findIndex((x) => x.k === 'name' && x.v === 'to' && !x.mine && !/\p{L}/u.test(s[x.a - 1] || '')), end = at < 0 ? undefined : t.slice(at).find((x) => x.k === 'name' && x.v === 'where'), all = at < 0 ? s : s.slice(0, t[at].a) + (end ? ' '.repeat(end.a - t[at].a) + s.slice(end.a) : '');
    // (5 + 3 # total: a note)
    const note = Array.from(all.matchAll(/#/g)).find((m) => !t.some((x) => x.a <= m.index && m.index < x.b)), of = note ? all.slice(0, note.index) : all;
    const given = new Set(decidedNames(s).concat(names)), c = badCut(of, t, (n) => given.has(n) || own(n));
    if (c) return { what: c.word };
    // (pace(2, 3) with values for p, a, c and e: letters are not multiplied by several values, it is a function that is not known, R-03)
    const f = t.findIndex((x, k) => k > 1 && x.v === '(' && (x.many || 0) > 1 && t[k - 1].k === 'name' && t[k - 1].b - t[k - 1].a === 1 && t[k - 1].b === x.a && t[k - 2].k === 'name' && t[k - 2].b === t[k - 1].a), l = f < 0 ? null : /[A-Za-z]{3,}$/.exec(s.slice(0, t[f].a));
    if (l && !own(l[0])) return { what: l[0] };
    // (x2: the square of x, its 2 not raised, as a text copied from a page has it, or 2x; and x1, y12 are names that nobody gave. It was 2x and x · 1, without a word)
    const i = t.findIndex((x, k) => k > 0 && x.k === 'num' && !!x.run && /^\d+$/.test(x.v) && t[k - 1].k === 'name' && ((/^[xyz]$/.test(t[k - 1].v) && !t[k - 1].mine) || (/^\p{L}$/u.test(t[k - 1].v) && own(t[k - 1].v))) /* (R1 and R2 with an R of the user's: they were R × 1 and R × 2) */ && t[k - 1].b === x.a && (at < 0 || k < at || (!!end && x.a > end.a))), y = t[i]; // (5 to hex16, to fp32 with an h or p of the user's: a form)
    if (i < 0) return null;
    const n = i > 1 && t[i - 2].k === 'num' && t[i - 2].b === y.a - 1 ? t[i - 2] : null, from = s.slice(n ? n.a : y.a - 1, y.a);
    // (2x3: 2x³, or 2 × 3 with the letter for the sign; 1920x1080 too)
    if (/^[2-9]$/.test(y.v)) return { what: from + y.v, first: from + '^' + y.v, second: (n && /x$/.test(from) ? from.slice(0, -1) : from) + ' × ' + y.v };
    return { what: from + y.v, first: (n && /x$/.test(from) ? from.slice(0, -1) + ' × ' : from + '·') + y.v };
  });
  return isStop(r) ? refuse(r.second ? 'bars' : 'word', r.what, r.first, r.second, s.trimEnd().endsWith(r.what)) : r;
}
// (the letters that stand in w beside x, y, z and those that somebody gave a value)
const foreign = (w: string, mine: (c: string) => boolean): string => Array.from(new Set(w)).filter((c) => !/[xyz\d]/.test(c) && !mine(c)).join(''); // (axa: one)
// (w is one letter and x, y, z: ax, kxy, xyt; no unit or value as it stands, lx, oz, but ys and zm, which are y · s and z · m where no number is before them)
const inLetters = (w: string, mine: (c: string) => boolean): boolean => foreign(w, mine).length < 2 && isAlgebra(w, mine) && ((/^[yz].$/.test(w) && !SHORT.has(w)) || (!isEngineWord(w) && (Array.from(w).every(mine) || (w.length === 2 && !/^pi$/i.test(w) /* (3 Pi with a P: as a keyboard begins it) */ && Array.from(w).some(mine)))) || !(isWhole(w) || functionOf(w) !== '' || unitMeant(w, '') !== ''));
// (1/2 an hour, (1/2) an hour: half of one, phrases.ts; an is no "for each" there, AN-2)
const HALF_OF = /(?<![\p{L}\p{N}_.,^/)] ?)\(?(?:\d+\/\d+|[¼-¾⅐-⅞])\)?[ \u00a0]+$/u;
const newName = (n: string): boolean => { if (!isTypedName(n)) return false; if (SPELT.has(n)) return true; const t = tokens(n); return (t.length > 1 || (t.length === 1 && t[0].k === 'name' && /[₀-₉]$/.test(n))) && !(t[0].k === 'fn' && (t[0].v === n || /^[xyz\d₀-₉]*$/.test(n.slice(t[0].b)))) && !unitOf(n) && !isConstant(n); };
const otherwise = (w: string): boolean => { const m = meaningOf(w, ''); return m.is === 'unit' && (m.said !== '' || w.startsWith('sq')); }; // (a unit that the engine does not know by this word)
const knownCall = (w: string): boolean => functionOf(w) !== '' || CALLS.has(w);
// “ ” „ « » ‘ ’ and •, as a page or a keyboard has them: they are " and ' and ·, as for the engine (“2026-12-23” + 3 days, 5’3”, 5•2; NG-137). One sign for one
const plain = (s: string): string => (/[“”„‟«»‘’‚‛•ħ]/.test(s) ? mapOutsideTexts(s, (p) => p.replace(/[“”„‟«»]/g, '"').replace(/[‘’‚‛]/g, "'").replace(/•/g, '·').replace(/ħ/g, own('ħ') ? 'ħ' : 'ℏ')) : s); // (ħ, the letter of Maltese, for the ℏ of physics; ħω)
// integral_0^1 x² dx, int₀¹ x dx, the word with its limits as the sign ∫ has them (NG-546's list, 2.3.0): the sign in its place, and spaces, so that every place in the text stays (integral_ was an unknown).
// Not a name of the user's, int_0 := 5
const LIMITED = /(?<![\p{L}\p{N}_\\])(?:integral|integrate|int)(?=[ \u00a0]?(?:_ ?(?:\([^()]*\)|\{[^{}]*\}|[-−+]?[\p{L}\p{N}.∞]+?) ?|₋?[₀-₉]+)[\^⁰¹²³⁴-⁹⁻])/giu;
const signed = (s: string): string => s.replace(LIMITED, (w, at: number) => (own((/^[\p{L}\p{N}_]+/u.exec(s.slice(at)) || [''])[0]) ? w : '∫' + ' '.repeat(w.length - 1)));
/** Is w more than one of a unit (miles, feet, and min, AN-3) that measures what u does? 5 km a miles is no "for each" but the "to" of Spanish, Italian and Portuguese. */
export const manyOf = (u: string, w: string): boolean => {
  if (!/^(?:feet|inches|min)$/.test(w) && !(/s$/.test(w) && w.length > 3 && meaningOf(w.slice(0, -1)).is === 'unit')) return false;
  const [a, b] = [u, w].map((n) => { const t = readOnce('1 ' + n, true); return t.k === 'other' || t.k === 'refused' ? null : measureOf(t as Tree); });
  return !!a && a === b;
};
// (the 5 ft of len = 5 ft to cm: what is converted, DF-1)
const given1 = (n: Tree): Tree => (n.k === 'where' && n.x.k === 'name' ? given1(whereGives(n.by).find((y) => y.l.name === (n.x as { name: string }).name) || n.x) : n.k === 'rel' && n.op === '=' && n.l.k === 'name' ? n.r : n);
// 9 to cm: 9 of what? It was 9 m, 900 cm, and 9 to kg was 9 kg, without a word. Asked: 9 m to cm, or 9 cm (D-181)
function unitLeftOut(s: string, e: { readonly x: Tree; readonly to: string }): void {
  const plainNumber = (n: Tree): boolean => (n.k === 'name' ? n.as === 'const' || /^[kM]$/.test(n.name) /* (5k, 2M: a thousand, a million, S-16) */ : !/^(?:ref|time|text|date|matrix|list|rel|logic|hole)$/.test(n.k) && !(n.k === 'post' && /^[°′″]|arc/.test(n.op)) && !(n.k === 'call' && !isBare(n.name)) /* (√2, sin 1, ln 5 are numbers; dewpoint(20, 50) and uptime() have a unit, and f(2) of the user's may) */ && parts(n).every(plainNumber));
  if (/^[\d.]/.test(e.to) || !plainNumber(e.x)) return;
  const u = readOnce(e.to, true), from = u.k === 'other' || u.k === 'refused' ? '' : usualFor(measureOf(u as Tree), e.to), x = s.slice(e.x.a, e.x.b).trim(), v = e.x.k === 'sum' ? '(' + x + ')' : x;
  if (from) refuse('bars', x + ' to ' + e.to, v + ' ' + from + ' to ' + e.to, v + ' ' + e.to);
}
// A word that is meant otherwise than the engine has it, by what stands around it (D-181). 5 ft in cm: "in" between two amounts that measure the same is "to", not the inch (it was a volume;
// 12 in, 5 in cm and 5 kg in cm stay inches).
// The same word in the other languages of the app: 5 m a cm was 5 m · are · cm, 5 m en cm an unknown (U-02); the words that are asked about and told are these, asks.ts.
const MOLAR = /^[\p{L}µμ]{0,2}mol ?\/ ?(?:[\p{L}µμ]?[Ll]|(?:[dcm]?m)(?:³|\^?3))$/u;
const MEANS_TO = 'in|a|à|en|em|para|zu|nach|ke', IS_TO = new RegExp('^(?:to|' + MEANS_TO + ')\\s'), TO_ = '[ \\u00a0]+(?:to|' + MEANS_TO + ')[ \\u00a0]+';
// (AN-1, 2.3.2) 3 m a s with a := 2 was 3 minutes in seconds, 5 ft in cm with a variable named in a conversion: a name of the user's is that name before it is a word. All that is read as "to" by a word is asked here
const saysTo = (w: string): boolean => IS_TO.test(w + ' ') && !own(w);
/** The place of such a word in an expression: before it, the word, after it. */
const toWord = (s: string): { readonly a: number; readonly b: number }[] => [...s.matchAll(new RegExp('(?<=[\\s\\u00a0])(?:' + MEANS_TO + ')(?=[\\s\\u00a0]+\\S)', 'g'))].filter((m) => saysTo(m[0])).map((m) => ({ a: m.index, b: m.index + m[0].length }));
// (IN-1, 2.3.2) 100 usd in eur was 71 km·¥², 20 °C in F 508 mF·K·m, 5 V in mV 127 V·mV·mm: the unit after "to" is read in any case, and what measures it is not known of every unit. The inch stays
// where both are known and measure something else (5 kg in cm).
const LAST = /(?:°[CF]|[\p{L}µ]+[23²³]?|[°\p{Sc}])(?:\/(?:[\p{L}µ]+[23²³]?))?$/u, read1 = (n: Tree | Unread | Refused): Tree | null => (n.k === 'other' || n.k === 'refused' ? null : n as Tree);
const cash = (w: string): boolean => w !== 'all' && (/^\p{Sc}$/u.test(w) || FIXED.has(w) || (isCode(w) && !longUnit(w)) || MONEY.has(w.toLowerCase().replace(/s$/, ''))); // (5 dollars in all)
/** Is the word between left and right "to"? 5 ft in cm, 100 usd in eur, 5 Liter in ml. */
export function meantTo(left: string, right: string): boolean {
  const w = right.trim(), a = LAST.exec(left.trim()), b = LAST.exec(w), l = read1(readOnce(left, true)), r = read1(readOnce(right, true));
  // (Mbit, Ω and ° have no measure of their own in measures.ts)
  const of = (n: Tree, u: string): string | null => measureOf(n) || (/^[kMGTP]?i?bits?$/.test(u.split('/')[0]!) ? (u.includes('/') ? 'D T-1' : 'D') : null);
  if (!l) return false;
  // (ans in km, #1 in EUR: the answer before has its unit; it was ans × an inch × km, RF-2)
  if (/^(?:ans|#\d+|\((?:ans|#\d+)\))$/.test(left.trim())) return !own('ans') && !own(w) && (cash(w) || (!!r && isUnits(r)));
  const m = of(l, a ? a[0] : ''), known = (u: string): boolean => isUnit(u.replace(/[23²³]$/, '')) || /^(?:[mkMG]?[ΩΩ]|°)$/.test(u);
  if (m && r && isUnits(r) && measureOf(r) === m) return true;
  if (/^l\/100 ?km$/i.test(w) || (w === 'mpg' && /l\/100 ?km$/i.test(left.trim()))) return m === 'L-2' || m === 'L2'; // (30 mpg in L/100km)
  if (!b || b[0] !== w || own(w) || (a && own(a[0]))) return false;
  if ((!m || m === '$') && ((a && cash(a[0])) || /^\s*[-−]?\p{Sc}/u.test(left))) return cash(w);
  if (/^°[cf]$/.test(w)) return m === 'K';
  if (w === '°') return !!a && /^(?:rad(?:ian)?s?|grad|gon|deg(?:ree)?s?|revolutions?)$/.test(a[0]);
  if (!m && /\)\s*$/.test(left) && r && isUnits(r) && /[^A]/.test(measureOf(r) || '')) return true; // (√(9 m²) in cm; sin(30) in radians is no angle)
  const q = readOnce(left + ' to ' + w, true), t = q.k === 'to' ? read1(readOnce(q.to, true)) : null, n = t && of(t, w);
  const z = !m && n && a ? read1(readOnce(a[0], true)) : null; if (z && of(z, a![0]) === n) return true; // (x ft in cm, x + 5 ft in cm: what the last unit measures, DF-2)
  // (5 teaspoons in ml, 1 fathom in feet, 60 rpm in Hz: the measure of one of them is not in measures.ts, and it is a word of three letters or more. Of two that are known to be of different kinds it is an inch: 5 kg in cm, D-181)
  const long = (u: string): boolean => /^[\p{L}_]{3,}$/u.test(u), all = (u: string): boolean => u.split('/').every(known);
  return !!t && (m && n ? n === m || (m === 'L3' && w === 'oz') : !!a && isUnits(t) && l.k !== 'sum' && (m ? long(w) : (!n || long(/[\p{L}_]*$/u.exec(left.trim())![0])) && all(a[0])) && (!!n || all(q.k === 'to' ? q.to : '')));
}
const BIG: Readonly<Record<string, string>> = Object.freeze({ B: 'e9', T: 'e12' });
const OF_LENGTH = /^(?:[kcdmµμn]?m|in|ft|yd|mi|inch(?:es)?|feet|foot|yards?)$/;
// ($100 USD, $5 CAD, $5 million USD, €5 EUR, 100 $ USD, USD $100, AU $5: the sign and the code are one money, that of the code. They were multiplied, $100 USD was 2461186 ¥². €100 USD is asked about, MD-1)
const CODES: Readonly<Record<string, RegExp>> = Object.freeze({ $: /^(?:\$|(?:USD|CAD|AUD|NZD|SGD|HKD|TWD|MXN|ARS|CLP|COP|BRL|UYU|DOP|CUP|JMD|BSD|BBD|BZD|XCD|FJD)|dollars?)$/i, '€': /^(?:€|EUR|euros?)$/i, '£': /^(?:£|GBP|EGP|LBP)$/i, '¥': /^(?:¥|JPY|CNY|yen)$/i, '₩': /^(?:₩|KRW|won)$/i, '₹': /^(?:₹|INR)$/i, '₽': /^(?:₽|RUB)$/i, '₺': /^(?:₺|TRY)$/i, '₪': /^(?:₪|ILS)$/i, '₫': /^(?:₫|VND)$/i, '฿': /^(?:฿|THB)$/i, '₱': /^(?:₱|PHP)$/i });
const sameMoney = (a: string, b: string): boolean => (CODES[a] || /(?!)/).test(b) || a === b;
function oneMoney(t: Tok[], s: string): void {
  const name = (x: Tok | undefined): x is Tok => !!x && x.k === 'name' && !x.mine && !own(x.v), num = (x: Tok | undefined): boolean => !!x && (x.k === 'num' || x.k === 'frac');
  const money = (x: Tok | undefined): boolean => { if (!name(x)) return false; const is = measureOf({ k: 'name', name: x.v, as: 'word', a: x.a, b: x.b } as Tree); return is === '$' || (!is && isCode(x.v)); }; // (5 cup is no Cuban money)
  for (let j = 0; j < t.length; j++) {
    if (/^(?:Rs|₨)$/.test(t[j]!.v) && name(t[j]) && (num(t[j - 1]) || num(t[j + 1]))) t[j] = { ...t[j]!, v: 'INR' }; // (Rs 500: rupees, as 500 rupees is; it was 10²⁷ seconds)
    const x = t[j]!, au = x.v === 'AU' && name(x);
    if (!au && !money(x) && !(/^pounds?$/.test(x.v) && name(x))) continue;
    // n: the number before x, at: the sign or the other name of the money beside it
    const n = num(t[j - 1]) ? j - 1 : name(t[j - 1]) && num(t[j - 2]) && /^(?:thousand|million|billion|trillion|[kM])$/.test(t[j - 1]!.v) ? j - 2 : 0;
    const at = money(t[j + 1]) && num(t[j + 2]) && !num(t[j - 1]) ? j + 1 : n > 0 && money(t[n - 1]) && !num(t[n - 2]) && !num(t[j + 1]) ? n - 1 : money(t[j - 1]) && num(t[j - 2]) ? j - 1 : -1;
    if (at < 0 || (at > j && !CODES[t[at]!.v])) continue;
    const sign = t[at]!.v;
    if (au) { if (at > j && sign === '$') t[j] = { ...x, v: 'AUD' }; else continue; }
    else if (!sameMoney(sign, x.v)) { if (at > j) continue; const p = t[j - 2]!, y = at < n ? s.slice(t[n]!.a, t[j - 1]!.b) : s.slice(p.a, p.b); refuse('bars', s.slice(at < n ? t[at]!.a : p.a, x.b), at < n ? sign + y : s.slice(p.a, t[at]!.b), y + ' ' + x.v, j === t.length - 1); }
    else if (at === j - 1) t[j] = { ...x, a: t[at]!.a, sp: t[at]!.sp }; // (100 USD USD: one word of the two)
    t.splice(at, 1); j--;
  }
}
/** The conversions in one place that has a value of its own. */
function converts(t: Tok[], s: string): Tok[] {
  if (t.length < 3 || !s.split(/[\s\u00a0]+/).some(saysTo)) return t;
  // (20 C to F, 100 F in C, 20 C to K: temperatures, for a charge is no capacitance; "in" was the inch there. $5B was bytes, $2T teslas)
  const deg = new RegExp('\\d[ \\u00a0]*([CF])' + TO_ + '(°?[CF]|K)\\s*$').exec(s), Z = t[t.length - 1];
  // (90 m in h, 90 m to h: minutes, for a length has no hours; "in" was the inch)
  if (t.length > 3 && new RegExp('^[−\\-]?[\\d.,/ \\u00a0]+m' + TO_ + '(?:h|hrs?|hours?|s|secs?|seconds?|d|days?)\\s*$').test(s.trim()) && !own('m') && !own(Z.v)) {
    const i = t.findIndex((x) => x.k === 'name' && x.v === 'm' && !x.mine);
    if (i > 0) t.splice(i, t.length, { ...t[i], v: 'min' }, { ...t[i + 1], k: 'name', v: 'to' }, Z);
  }
  // (5 km in %: no inch times per cent, and no per cent; said)
  const v = t.length > 3 && /[ \u00a0]in[ \u00a0]+%\s*$/.test(s) ? t[t.length - 2] : null;
  if (v && v.v === 'in' && !v.mine && t[t.length - 3].k === 'name') t[t.length - 2] = { ...v, v: 'to' };
  if (deg && deg[1] !== deg[2] && !own(deg[1]) && !own(deg[2])) {
    const i = t.findIndex((x) => x.k === 'name' && !x.mine && x.v === deg[1] && x.a > deg.index);
    if (i === 1 || (i === 2 && t[0]!.v === '−')) t.splice(i, t.length, { ...t[i], v: '°' + deg[1] }, { ...t[i + 1], k: 'name', v: 'to' }, { ...Z, v: /^[CF]$/.test(Z.v) ? '°' + Z.v : Z.v });
  }
  const at = toWord(s);
  if (at.length && !t.some((x) => x.k === 'name' && x.v === 'to' && !x.unk && !x.mine)) for (const { a, b } of at.reverse()) {
    const i = t.findIndex((x) => x.a === a), k = i > 0 ? t.findIndex((x) => x.b === b) : -1;
    if (k < i || !t[k + 1] || t.slice(i, k + 1).some((x) => x.k !== 'name' || x.unk || x.mine)) continue;
    if (MOLAR.test(s.slice(b).trim()) && /\d[ \u00a0]*M\s*$/.test(s.slice(0, a)) && !own('M')) { t.splice(i, k - i + 1, { ...t[i], b, v: 'to' }); break; } // (5 M a mol/L was 5 million ares × mol/L)
    const u = s.slice(b), v = u.replace(/[ \u00a0]*[+−×÷*-].*$/, ''); // (5 ft in cm + 3 cm: "to", which is refused there)
    if (meantTo(s.slice(0, a), u) || (v !== u && meantTo(s.slice(0, a), v))) { t.splice(i, k - i + 1, { ...t[i], b, v: 'to' }); break; }
  }
  return t;
}
function asMeant(t: Tok[], s: string): Tok[] {
  oneMoney(t, s);
  // (1 h 30', 2h30', 2 h 30' 15": after hours ′ and ″ are minutes and seconds; it was 60 ft·h. 30 C°: the degree written after its letter, it was coulombs)
  for (let j = 2; j < t.length; j++) {
    const x = t[j], p = t[j - 1], q = t[j - 2], u = t[j - 3], after = (n: RegExp): boolean => p.k === 'num' && q.k === 'name' && !q.mine && !own(q.v) && n.test(q.v) && !!u && u.k === 'num';
    if (x.k !== 'op') continue;
    if (x.v === '′' && p.k === 'name' && p.v === 'min' && p.a === p.b) t.splice(j--, 1);
    else if (x.v === '′' && after(/^(?:h|hrs?|hours?)$/)) t[j] = { ...x, k: 'name', v: 'min' };
    else if (x.v === '″' && after(/^min$/)) t[j] = { ...x, k: 'name', v: 's' };
    else if (x.v === '°' && x.a === p.b && p.k === 'name' && /^[CF]$/.test(p.v) && !p.mine && !own(p.v) && q.k === 'num' && !(t[j + 1] && t[j + 1].k === 'num')) t.splice(--j, 2, { ...p, v: '°' + p.v, b: x.b });
  }
  for (let j = 2; j < t.length; j++) {
    const x = t[j], n = t[j - 1], m = t[j - 2], e = x.k === 'name' && x.a === n.b && !x.mine && !own(x.v) ? BIG[x.v] : undefined;
    if (e && n.k === 'num' && /^[\d.]+$/.test(n.v) && m.k === 'name' && /^[€$£]$/.test(m.v) && m.b === n.a && !(t[j + 1] && t[j + 1].k !== 'op')) t.splice(--j, 2, { ...n, v: n.v + e, b: x.b });
  }
  // (6" x 4", 3 m x 4 m: between two sizes the letter is the sign of a product; it was 24x)
  if (!own('x') && !letterX(s)) for (let j = 1; j < t.length - 1; j++) {
    const x = t[j], size = (q: Tok | undefined): boolean => !!q && ((q.k === 'op' && /^[′″]$/.test(q.v)) || (q.k === 'name' && !q.mine && !own(q.v) && OF_LENGTH.test(q.v)));
    if (x.k === 'name' && x.v === 'x' && !x.mine && t[j + 1].k === 'num' && size(t[j - 1]) && size(t[j + 2])) t[j] = { ...x, k: 'op', v: '×' };
  }
  // (len = 5 ft in cm, x > 5 ft in cm, 2 x where x = 100 F to C and y = 5 ft in cm, (5 ft in cm) × 2: each place that has a value of its own as it is read alone; it was 5 ft × in × cm, DF-1, DF-2)
  // (edge: 1 an opening bracket, 2 a closing one, 3 a sign or a word between two such places)
  const edge = (x: Tok): number => (x.k === 'op' ? (/^[([{]$/.test(x.v) ? 1 : /^[)\]}]$/.test(x.v) ? 2 : /^(?:[,;<>≤≥≠≈]|[=!<>]?=)$/.test(x.v) ? 3 : 0) : x.k === 'name' && !x.mine && /^(?:where|and|or)$/.test(x.v) ? 3 : 0);
  for (let i = t.length - 1; --i > 0;) {
    if (i >= t.length || t[i].k !== 'name' || !IS_TO.test(s.slice(t[i].a, t[i].a + 5)) || own(/^[^\s\u00a0]+/.exec(s.slice(t[i].a, t[i].a + 5))![0]) || /^[-+−×÷*/]$/.test(t[i - 1].v)) continue;
    let l = i, r = i + 1, d = 0, e;
    for (; l && (e = edge(t[l - 1]), d || !(e % 2)); l--) d += e === 2 ? 1 : e === 1 ? -1 : 0;
    for (d = 0; r < t.length && (e = edge(t[r]), d || e < 2); r++) d += e === 1 ? 1 : e === 2 ? -1 : 0;
    const from = l ? t[l - 1].b : 0;
    t.splice(l, r - l, ...converts(t.slice(l, r), ' '.repeat(from) + s.slice(from, t[r] ? t[r].a : undefined)));
  }
  return t;
}
const SAID_TO = new RegExp('^([\\s)]*)(?<=\\s)(?:' + MEANS_TO + ')\\s+');
/** What stands after the left side of a conversion, with "to" for such a word; empty where there was none. */
export const withTo = (rest: string): string => (SAID_TO.test(rest) ? rest.replace(SAID_TO, (_, q: string) => q.trim() + ' to ').trimEnd() : '');
// (S-07) 5:15 pm is 17:15, and 12:30 am 0:30: the letters were picometres and attometres. As long as it was: every place in the text stays
const NOON: Readonly<Record<string, string>> = Object.freeze({ 1: '13', 2: '14', 3: '15', 4: '16', 5: '17', 6: '18', 7: '19', 8: '20', 9: '21', 10: '22', 11: '23' });
const ofTheDay = (s: string): string => s.replace(/(?<![\d:.,])(1[0-2]|0?[1-9])(:[0-5]\d(?::[0-5]\d)?)([ \u00a0]?(?:[ap]m|[AP]M|[ap]\.m\.))(?![\p{L}\p{N}_])/gu, (w, h: string, rest: string, half: string) => {
  const n = h.replace(/^0/, ''), pm = /p/i.test(half); // (12 pm is 12, 12 am 0)
  return ((n === '12' ? (pm ? '12' : '0') : pm ? NOON[n] : n) + rest).padEnd(w.length);
});
// (CU-3) 100 usd to sek, 100 mnt to €, 100 kzt to jpy: with money on the other side the word is the money too, not to be asked back (s or SEK, min or MNT) nor kilo-zeptotonnes; they were converted until
// 2.3.0. The same letters as capitals, so that each stands where it was typed. Not cup and kgs, which are units that many write: refused, with the currency offered
const PAIR = /^(\s*[-−]?[\d.,\s]*)(\p{L}+|\p{Sc})([\d.,\s]*(?:\bto\b|\bin\b|→)\s*)(\p{L}+|\p{Sc})\s*$/iu, DOUBLED = /^(?:sek|mnt|kzt)$/i;
function moneyPair(t: string): string {
  const m = PAIR.exec(t), sure = (w: string): boolean => /^\p{Sc}$/u.test(w) || FIXED.has(w) || (isCode(w) && !DOUBLED.test(w) && !longUnit(w));
  if (!m || (!DOUBLED.test(m[2]) && !DOUBLED.test(m[4])) || own(m[2]) || own(m[4])) return t;
  const [a, b] = [m[2], m[4]].map((w, i, l) => (DOUBLED.test(w) && sure(l[1 - i]) ? w.toUpperCase() : w));
  return m[1] + a + m[3] + b + t.slice(m[0].trimEnd().length);
}
function parseIn(typed: string, holes: boolean): Tree {
  typed = String(typed == null ? '' : typed); { const h = headOf(typed); typed = h ? h.head + moneyPair(h.body) : moneyPair(typed); }
  // (the E of the key ×10ⁿ after a digit is E, also where the number is run into a name: ln1.5ᴇ2, π2ᴇ3, x2.5ᴇ−3; NG-813)
  const t0 = String(typed == null ? '' : typed), h0 = headOf(t0), s = ofTheDay(signed(plain(withTwins(t0, h0 && h0.args ? h0.args.split(/[,;]/).map((x) => x.trim()) : [])))).replace(own('E') ? /(?!)/ : /(?<=\d\.?)ᴇ(?=[+\-−]?\d)/g, 'E').replace(/(?<=[\d)\p{L}] ?)\.\.\.(?=[ \d(\-−\p{L}])/gu, '\u00a0…\u00a0'), h = headOf(s), d = h && h.body ? h : null;
  const odd = /[\p{L}\p{N})]?(?:[ⁿ∬]|̄)/u.exec(s);
  if (odd && !holes && !/["“”]/.test(s)) refuse('value', odd[0]);
  if (odd) other('a sign');
  const word = h && !holes ? wordNamed(h) : '';
  if (word && (h!.sign === ':=' || h!.args === null || !knownCall(h!.name))) refuse('name', word); // (mod(5, 3) = 2 is a comparison)
  // (its expression read at its own place in the text: the names were cut out of f(x) := 1 + integrate(…) 7 letters late, “egrate” is not a function, NG-737)
  const body = d ? d.head.replace(/[^]/g, ' ') + d.body : '';
  // (sum(k, k, 1, 10) = 55 is a comparison: a function of the engine is not given a value by =, NG-215)
  if (d && (d.sign === ':=' || (d.args !== null && !knownCall(d.name) && !/^log[_\d₀-₉]/.test(d.head.trimStart())))) return { k: 'define', head: d.head.trim(), x: readAll(body, holes, d.name, argsOf(d.args)), a: 0, b: s.length };
  const name = d && !holes && d.args === null ? d.name : '';
  if (name && !/=|[,;]/.test(d!.body) && d!.body.trim() && !own(name) && (/[\d₀-₉]$/.test(name) || (name.length > 1 && !/[xyz]/.test(d!.body))) && newName(name)) return { k: 'define', head: d!.head.trim(), x: readAll(body, holes, d!.name), a: 0, b: s.length };
  return readAll(s, holes);
}
// an expression, or what a name is given (made: the name, params: those of a function): the one way for both. a := 2h30', a := $5B and a := 5 ft 6 were read without what a word is meant as beside
// others and without what is asked about, 2 h × 30 min × ft, kilobits times money and 30 ft² (DF-1, 2.3.2)
function readAll(s: string, holes: boolean, made?: string, params: readonly string[] = []): Tree {
  const t = gated(asMeant(closed(tokens(s, params.filter((v) => /^\p{L}[\p{L}\d_₀-₉]*$/u.test(v)))), s), s, holes, params), Z = t[t.length - 1];
  if (!holes && t.length > 1 && Z.k === 'op' && Z.v === '=' && s.slice(Z.a, Z.b) === '=' && !t.some((x) => x.v === 'where' || (x !== Z && x.v === '='))) t.pop(); // (2 + 3 =, as on a calculator)
  // (brackets with nothing in them, and the name undefined alone, are no value: ( was 0)
  if (!holes && t.length && (t.every((x) => x.k === 'op' && /^[()[\]{}|]$/.test(x.v)) || (t.length === 1 && t[0].v === 'undefined')) && !/^\s*\[\s*\]\s*$/.test(s)) refuse('value', s.trim());
  // (a letter with a number below it that nobody gave a value, and that is no variable, H₃, m₁: the engine leaves the number out, NG-71)
  if (!holes) for (const x of t) if (!x.mine && x.k === 'name' && !x.unk && /[₀-₉]$/.test(x.v) && !own(x.v)) refuse('value', x.v);
  // (d/dx and dy/dx with nothing to differentiate, which the engine gives as 0; 1E-31.5, where it leaves the .5 out: NG-541)
  if (!holes && t.length < 6 && /^(?:[^=]+=)?\s*d\p{L}?\s*[/÷]\s*d(?![mlLgB])\p{L}\s*$/u.test(s)) refuse('hole', s.replace(/^.*=/, '').trim(), 'd/dx', '', true);
  if (!holes) t.forEach((x, j) => {
    const y = t[j + 2], name = (q: Tok | undefined): boolean => !!q && q.k === 'name' && !q.unk && !q.mine;
    // (5 d/dx, d/dx + 1: the same beside something else, it was 5/x and 1/x + 1, NG-329)
    // (f'(2) where f is the user's: a derivative to the one who writes it, and f · 1 ft · 2 to the engine, without a word: said, NG-832)
    if (x.k === 'name' && usersFunction(x.v) && t[j + 1] && t[j + 1].k === 'op' && /^['′″]$/.test(t[j + 1].v) && y && y.k === 'op' && y.v === '(') refuse('unread', s.slice(x.a, t[j + 1].b));
    if (name(x) && /^d[xyz]?$/.test(x.v) && t[j + 1] && t[j + 1].v === '/' && name(y) && /^d[xyz]$/.test(y.v)) refuse('hole', s.slice(x.a, y.b), 'd/dx', '', !t[j + 3]);
  });
  if (!holes) for (const x of t) if (x.k === 'num' && /^[^x]*e[^x]*\./i.test(x.v)) refuse('value', x.v);
  // (S-06, S-22: 5 ft 6 was 5 ft × 6, and 5 h 30 thirty times 5 h: the smaller unit left out, or a product? S-08, 5C2 was 5 C², coulombs)
  if (!holes) t.forEach((x, j) => {
    // (S-18, S-19: x² at x = 3, 5 km as m, 5 at 3 €: a word between two values, no attotonne and no attosecond; 5 as alone is one)
    if (x.k === 'name' && /^(?:at|as)$/.test(x.v) && !x.mine && !own(x.v) && x.sp && t[j + 1] && t[j + 1].sp && /^(?:num|name|fn)$/.test(t[j + 1].k) && !/^(?:to|where|and|or|per)$/.test(t[j + 1].v)) refuse('word', x.v);
  });
  if (!holes) t.forEach((x, j) => {
    // (5° 30, with a space: 5° 30′ or 5° × 30?)
    if (x.k === 'num' && t[j - 1] && t[j - 1].k === 'op' && t[j - 1].v === '°' && t[j - 2] && t[j - 2].k === 'num' && x.sp && /^[1-5]?\d$/.test(x.v) && !(t[j + 1] && !(t[j + 1].k === 'op' && '+-−×*÷/)]},;=<>'.includes(t[j + 1].v)) && t[j + 1].v !== 'to' && t[j + 1].v !== 'where')) { const d = s.slice(t[j - 2].a, t[j - 1].b); refuse('bars', d + ' ' + x.v, d + x.v + '′', d + ' × ' + x.v); }
    const u = t[j + 1], y = t[j + 2], z = t[j + 3], n = s.slice(x.a, x.b), unit = !!u && u.k === 'name' && !u.mine && !own(u.v);
    if (x.k !== 'num' || !unit) return;
    const main = SPELT_OUT.get(u.v.toLowerCase()) || u.v, less = LESS[main], c = u.a === x.b && /^\d+$/.test(n) ? /^([CP])(\d+)$/.exec(u.v) : null;
    if (less && y && y.k === 'num' && LEFT_OUT.test(main + ' ' + y.v) && y.sp && y.a > u.b && !(z && ((z.k === 'name' && !/^(?:to|where)$/.test(z.v)) || z.k === 'fn' || (z.a === y.b && !/^[)\]}|]$/.test(z.v)) || /^[/(,;^]$/.test(z.v)))) refuse('bars', s.slice(x.a, y.b), s.slice(x.a, y.b) + ' ' + less, s.slice(x.a, u.b) + ' × ' + s.slice(y.a, y.b));
    // (2 m 30 s: minutes or metres? 2m30s was asked already; it was 60 m·s)
    if (u.v === 'm' && y && y.k === 'num' && /^[1-5]?\d$/.test(y.v) && z && z.k === 'name' && /^s(?:ec(?:ond)?s?)?$/.test(z.v) && !z.mine && !own(z.v) && !(t[j + 4] && (t[j + 4].k === 'sup' || /^[\^/]$/.test(t[j + 4].v))) && !(t[j - 1] && t[j - 1].k === 'name')) refuse('bars', s.slice(x.a, z.b), `${n} min ${y.v} s`, `${n} m × ${y.v} s`);
    // (5 d 30 m, 2 years 6 m: minutes and months, or metres? €5m: a million, or metres?)
    if (y && y.k === 'num' && z && z.k === 'name' && z.v === 'm' && !z.mine && !own('m') && !(t[j + 4] && !/^(?:[+\-−)\]},;=<>≤≥≠]|to|where|and|or)$/.test(t[j + 4].v)) && (/^d(?:ays?)?$/.test(u.v) ? /^[1-5]?\d$/ : /^(?:years?|yrs?)$/.test(u.v) ? /^(?:\d|1[01])$/ : /(?!)/).test(y.v)) { const d = s.slice(x.a, u.b); refuse('bars', s.slice(x.a, z.b), `${d} ${y.v} ${u.v[0] === 'd' ? 'min' : 'months'}`, `${d} × ${y.v} m`); }
    if (u.v === 'm' && u.a === x.b && t[j - 1] && /^[€$£]$/.test(t[j - 1].v) && t[j - 1].b === x.a) refuse('bars', s.slice(t[j - 1].a, u.b), s.slice(t[j - 1].a, x.b) + 'M', s.slice(t[j - 1].a, x.b) + ' × m');
    // (5 min 30′: the sign of the minutes after minutes)
    if (u.v === 'min' && y && y.k === 'num' && z && z.k === 'op' && z.v === '′') refuse('bars', s.slice(x.a, z.b), `${s.slice(x.a, u.b)} ${y.v} s`, `${s.slice(x.a, u.b)} × ${y.v} ft`);
    // (5€50 was 5 € × 50)
    if (/^[€$£]$/.test(u.v) && u.a === x.b && y && y.k === 'num' && y.a === u.b && /^\d\d$/.test(y.v) && /^\d+$/.test(n)) refuse('bars', s.slice(x.a, y.b), `${n}.${y.v} ${u.v}`, `${n} ${u.v} × ${y.v}`);
    if (c && !own(c[1])) refuse('bars', n + u.v, (c[1] === 'C' ? 'comb(' : 'perm(') + n + (s.includes(';') ? '; ' : ', ') + c[2] + ')', n + ' ' + c[1] + '^' + c[2]);
  });
  florins(t, s);
  if (!holes) seconds(t, s);
  const cut = holes ? '' : opened(t, s); if (cut && made !== undefined) refuse('hole', cut); // (w := 5 + is not typed to its end)
  const r = shallow(new Reader(t, s, holes).read()), n = /[′″'"]/.test(s) ? angles(r) : r;
  if (!holes) strangers(n, s, params, made);
  return cut ? { ...n, cut } : n;
}
// (D-184) A word that is no unit, no value and no name is not taken apart into units of one letter each and worked out: 5 choose 2 was 27.18 s·ch·B², 5 gm grams times metres, most of them without a word. It is said, with what a
// product is written as when it is short (k·w); and one that is written for two units is asked, 5 Mb. open: it stands at the end, more letters may come (5 gra).
const NO_WORDS: ReadonlySet<string> = new Set([...TEXT_NAMES, ...TEXT_GIVING, ...NUMBER_TEXTS, ...OBJECT_NAMES]);
const noFunction = (w: string, f: string, mine: (c: string) => boolean): boolean => {
  if (functionOf(w) || CALLS.has(w) || TIMES.has(w) || valuesThen(w)) return false;
  if (f) return !Array.from(w.slice(f.length)).every((c, _, l) => /[\d₀-₉⁰¹²³⁴-⁹⁻._xyzπα-ωϕϑϵϱ]/.test(c) || l.join('') === 'pi' || mine(c)) && !functionOf(w.slice(f.length));
  const g = functionOf(w.slice(1)); // (one letter before it: of a formula with sin, ln, exp or a root only)
  return /^[A-Za-z]/.test(w) && !/^[xyz]/.test(w) && !mine(w[0]) && !!g && (!isBare(g) || /^(?:abs|floor|ceil|round)$/.test(g));
};
// (the letters of a word that are the user's: 0 none, 1 some, 2 all)
const mixed = (w: string, mine: (c: string) => boolean): number => { const l = Array.from(w).filter((c) => /\p{L}/u.test(c)), n = l.filter(mine).length; return !n ? 0 : n < l.length ? 1 : 2; };
// (names of the user's and answers run on: bqub, ansub, ansb, ans2b)
const GIACS = /^(?:eigenvalues|eigenvectors|i?laplace|invlaplace|partfrac|expand|abs_|root4?)$/; // (worked out by Giac or the page)
const ownRow = (w: string): boolean => { const at = [0]; for (let i = 1; i <= w.length && w.length < 60; i++) if (at.some((a) => { const p = w.slice(a, i); return own(p) || /^ans[1-9]?$/.test(p); })) at.push(i); return at.length > 1 && at.includes(w.length); };
// (the forms that the engine takes after "to": Calculator-calculate.cc of libqalculate 5.13.2; what else stands there is a unit: now to JST was × J·S·T, 5 m to apples a number)
const FORM = /^(?:base|bases|b26|bcd|bijective|(?:bin(?:ary)?|oct(?:al)?|hex(?:adecimal)?|dec(?:imal)?|fp)\d*|calendars|cartesian|cis|decimals|dms|do(?:uble|z|zenal)|duo(?:decimal)?|eng(?:ineering)?|exp(?:and|onential)?|factor(?:s|i[sz]e)?|float|fraction|partial|(?:super)?golden|ratio|angle|phasor|latex|l(?:at|ong)itude2?|mixed|optimal|p(?:i|olar|refix)|rect(?:angular)?|roman|sci(?:entific)?|sexa(?:gesimal|[23])?|simple|sqrt2?|t(?:o|ime)|unicode|units|(?:utc|gmt)\d*|cet)$/i;
const LESS: Readonly<Record<string, string>> = Object.freeze({ ft: 'in', lb: 'oz', h: 'min', hr: 'min', min: 's', m: 'cm', d: 'h', yd: 'ft', km: 'm', kg: 'g', t: 'kg', L: 'mL', l: 'ml' });
// (2 hours 30 was 60 hours and 5 feet 6 30 feet, where 2 h 30 and 5 ft 6 are asked about, LN-1)
const SPELT_OUT = new Map([['foot feet', 'ft'], ['pound pounds lbs', 'lb'], ['hour hours hrs', 'h'], ['minute minutes mins', 'min'], ['meter meters metre metres', 'm'], ['day days', 'd'], ['yard yards', 'yd'], ['kilometer kilometers kilometre kilometres', 'km'], ['kilogram kilograms kilo kilos', 'kg'], ['liter liters litre litres', 'L'], ['tonne tonnes ton tons', 't']].flatMap(([l, u]) => l!.split(' ').map((w) => [w, u!] as const)));
// (5 km 300 was 1,500 km, 2 kg 500 1,000 kg: what is left out is said with as many digits as it has)
const LEFT_OUT = /^(?:m [1-9]\d|(?:km|kg|t|[lL]) [1-9]\d\d|yd [12]|d (?:1?\d|2[0-3])|(?:ft|lb|hr?|min) .*)$/;
const CALENDAR = /^(?:gregorian|julian|milankovic|hebrew|islamic|persian|indian|chinese|coptic|ethiopian|egyptian)$/i;
function strangers(n: Tree, s: string, names: readonly string[] = [], made = ''): void { // (made: the function that is defined, no factor of a word: the f of oft)
  const end = s.trimEnd().length, letters = new Set(decidedNames(s).concat(names)), given = new Set(letters).add(made), mine = (c: string): boolean => letters.has(c) || own(c); // (rate where rate = 3, diff(rate², rate))
  // (5 mil to mm, 5 ch to m: the length, by what it is converted to; U-03)
  const goal = n.k === 'to' ? measureOf(readOnce(n.to, true) as Tree) : null, told = goal !== null && measureOf(given1((n as { x: Tree }).x)) === goal;
  const look = (x: Tree, from: Tree | null): void => {
    if (x.k === 'name') {
      if (x.as === 'word' && !x.quoted && !given.has(x.name) && !ownRow(x.name) && isForeign(x.name)) {
        const call = from && from.k === 'call' && from.bare ? s.slice(from.a, from.b) : '', typed = s.slice(x.a, x.b) || x.name;
        refuse('word', /^[\p{L}\p{N}_]+$/u.test(call) && call.endsWith(typed) ? call : typed, '', '', x.b >= end);
      }
      const either = has(EITHER, x.name) && !own(x.name) && !told, scale = x.quoted || given.has(x.name) || own(x.name) ? null : eitherScale(s.slice(x.a, x.b));
      const before = (n: number): string => s.slice(Math.max(0, x.a - n), x.a), numbered = (): string => (/(?<![\d.,])\d[\d.,]*(?:[eE][-+−]?\d+)?[ \u00a0]?$/.exec(before(60)) || [''])[0];
      if (scale) { const n = numbered(), [one, two] = scale.map((u) => (n ? n.trim() + ' × ' : '') + u); refuse('bars', n + s.slice(x.a, x.b), one, two, x.b >= end); }
      if (x.as !== 'word' || x.quoted || given.has(x.name) || !/^[A-Za-zµμ_][\wµμ]+$/.test(x.name) || /^E\d+$/.test(x.name) || (!either && (knownCall(x.name) || ownRow(x.name) || (/^\D+$/.test(x.name) && isAlgebra(x.name, mine) && foreign(x.name, mine).length < 2 && !/^d[xyz]$/.test(x.name))))) return; // (E3 is 10³, the key ×10ⁿ alone; mab where m = 2, ea with a in the notes; at12 is a name)
      const typed = s.slice(x.a, x.b), open = x.b >= end;
      // (written for two units: with the number before it, 5 Mb)
      if (typed === x.name && either) {
        const n = numbered(), [one, two] = EITHER[typed].map((u) => (/^10\^/.test(u) && n ? n.trim() + ' × ' : n) + u.replace('*', '·'));
        refuse('bars', n + typed, one, two, open);
      }
      // (two letters beside x, y, z or a letter with a value: abx, mgx, xcm. It was attobits, milligrams and centimetres times x, whatever was meant)
      const w0 = typed.replace(/\d/g, ''), f = /^[A-Za-z]+$/.test(w0) && isAlgebra(typed, mine) && !/^(?:d[xyz])+$/.test(typed) && !isWhole(w0) && !knownCall(w0) && !unitMeant(w0, '') ? foreign(typed, mine) : '', letters = Array.from(typed).join('·');
      if (typed !== w0 && isCode(w0)) refuse('word', typed, '', '', open); // (try1 was a lira, try3 three)
      if (/^d[xyz]$/.test(typed) && !(typed === 'dz' && /\d[ \u00a0]?$/.test(before(3))) /* (3 dz: three dozen) */) refuse('word', typed, letters, '', open); // (x dx without its ∫: it was x × d × x, d a day)
      if (f.length > 1 && typed.includes(f) && isUnit(f)) refuse('bars', typed, letters, typed.replace(f, '·' + f + '·').replace(/^·|·$/g, ''));
      if (f.length > 1) refuse('word', typed, letters, '', open);
      const call = from && from.k === 'call' && from.bare ? s.slice(from.a, from.b) : '', whole = /^\w+$/.test(call) && call.endsWith(typed) ? call : typed; // (length is len(gth) for the engine, cotton cot(ton))
      if ((whole === typed || !isKnownWord(typed) || isAlgebra(typed)) && isKnownName(x.name, !(from && from.k === 'call') && /[\d\p{L}/÷·*×)][ \u00a0]*$/u.test(before(12)))) return;
      if (s[x.b] === '(') refuse('hole', typed + '(', '', '', /^[\s([{]*$/.test(s.slice(x.b))); // (foo(: what is in its brackets is missing)
      if (/^[A-Za-z]e$/.test(typed) && /^[ \u00a0]?(?:\^|[⁰¹²³⁴-⁹⁻])/.test(s.slice(x.b, x.b + 2))) return; // (Pe^(0.05 × 3), Ae²: a letter, and e to its power, as the engine reads it)
      const m = /^m(\d+)s$/.exec(typed), n = m && /(?<!\d)\d+[ \u00a0]?$/.exec(before(60)); // (5m30s: 5 min 30 s, or 5 m × 30 s; it was 150 m·s)
      if (n) refuse('bars', n[0] + typed, n[0].trim() + ' min ' + m![1] + ' s', n[0].trim() + ' m × ' + m![1] + ' s');
      refuse('word', whole, /^[^\WoO\d_]{2,3}$/.test(whole) ? Array.from(whole).join('·') : '', '', open);
    }
    if (x.k === 'call' && x.bare && x.name === 'for') refuse('word', 'for'); // (ms for 16,000)
    if (x.k === 'call' && x.args.length < 2 && /^(?:add|subtract|multiply|divide)$/.test(x.name) && (x.bare || (/^(?:num|sum|prod|pow|group|neg)$/.test(x.args[0].k) && s.charAt(x.b - 1) === ')' && (/^[^(]*\s\(/.test(s.slice(x.a, x.b)) || /(?<![a-z])(?:(?:and|from|by)(?![a-z])|to\s*[\d(])/i.test(s.slice(x.b)))))) refuse('unread', s.slice(x.a, x.b)); // (add 5 and 6 cm, add (1+3) km and 7 km, which was 1: a sentence that spoken.ts has no reading of, not add(5) and add(5)(2), the function, AD-1)
    // (foo(3), sind(30): a name before a bracket that is no function. It was letters multiplied, which = told and a graph did not)
    if (x.k === 'call' && /^(?:\w|[\u00c0-\u024f]){2,}$/.test(x.name) /* (raíz(9), máximo(3, 4), as people of other languages write them, too: they were r · a · í · z of 9) */ && x.name !== made && !knownCall(x.name) && !isOther(x.name) && nameOf(x.name) === '' && !GIACS.test(x.name) && (!isKnownName(x.name, false) || otherwise(x.name)) /* (ftlb(2) was ft · lb(2), a logarithm; sqm(2) 4 m²) */ && !usersFunction(x.name) && !own(x.name) && !given.has(x.name)) refuse('function', x.name, '', '', !s.slice(x.a).includes(')'));
    if (x.k === 'call' && (x.name === 'date' || NO_WORDS.has(x.name))) { x.args.forEach((y, i) => { if (y.k !== 'name' || (x.name === 'date' && !(i === 3 && CALENDAR.test(y.name)))) look(y, x); }); return; } // (atom(Fe), planet(earth, mass); date(2026, 1, 1, julian): the calendar)
    // (what stands after it is read as anywhere, as the unit of a number: 1 MB to Mb and 3 m to dry are asked, 5 m to apples stops; not the forms of the engine)
    // ((2.3.2, LO-3) a form stands there alone or first: pi to 4 decimals was 4 × 7.85E21 dm·aL·s, 1/7 to decimal places its letters too. With a number before it, and what stands beside a form, as anywhere)
    const goals = x.k === 'to' ? x.to.match(/[A-Za-z_]\w*/g) || [] : [], formed = goals.some((w) => FORM.test(w)), strange = formed && goals.length > 1 ? goals.find((w) => !FORM.test(w) && !given.has(w) && readOnce('1 ' + w, false).k === 'refused') || '' : '';
    if (x.k === 'to' && !goals.some((w) => given.has(w)) && (!formed || strange || /^\d[\d.,]*[ \u00a0]*[A-Za-z]/.test(x.to)) && !/["']/.test(x.to)) {
      const t = readOnce(strange ? '1 ' + strange : (/^\d/.test(x.to) ? '' : '1 ') + x.to, false), last = s.trimEnd().endsWith(x.to);
      const to = (u: string): string => (t.k === 'refused' && t.why === 'bars' && u ? 'to ' : '') + u.replace(/^1 /, '');
      if (t.k === 'refused' && /^(?:word|bars|function)$/.test(t.why)) refuse(t.why, to(t.text), to(t.first), to(t.second), last);
    }
    if (x.k === 'rel' && x.op === '=') { if (x.l.k !== 'name') look(x.l, x); look(x.r, x); return; } // (rate = 5: the name that is given, on the left alone; 1 = ABC was 1 = A · B · C, false)
    parts(x).forEach((y) => look(y, x));
  };
  look(n, null);
}
/**
 * ¬ beside "and" and "or" is their "not", not the bits turned over: ¬1 and 1 is 0. The engine did so for a whole expression only: 3 × (¬1 and 1) was 3, and the memory
 * of ¬1 and 1 too (NG-335). s: what was typed, ~ stays as it is.
 */
export const logical = <T extends Tree>(n: T, s = ''): T => (n.k === 'group' ? { ...n, x: logical(n.x, s) } : n.k === 'not' && n.op === '~' && (!s || s.charAt(n.a) === '¬') ? { ...n, op: '!' } : n);
type Given = { readonly k: 'rel'; readonly op: '='; readonly l: Extract<Tree, { k: 'name' }>; readonly r: Tree; readonly a: number; readonly b: number };
/** What the where of a tree gives a value: x = 2 and rate = 3; the one reading of it (words.ts, asks.ts, write.ts, and the where in brackets here). */
export const whereGives = (by: readonly Tree[]): readonly Given[] => (by as readonly Given[]).filter((y) => y.k === 'rel' && y.op === '=' && y.l.k === 'name');
/** What a name is (\\t, an unknown, is told by its sign). */
export const nameAs = (n: string): 'const' | 'own' | 'word' | 'ans' => (/^ans[1-9]?$/.test(n) ? 'ans' : CONST.has(n) ? 'const' : own(n) ? 'own' : 'word');
/** (NG-427) A function without brackets takes the values after a comma, and its first begins with an answer: log #1, 2, max ans², 5. The answer put in in its brackets, log (8), 2, would close it; and ln (3)² of ln #1² is (ln 3)² (NG-349). */
export function takesAnswer(t: string): boolean {
  const n = /#|ans/.test(t) ? parse(t) : null;
  let found = false;
  const look = (x: Tree): Tree => { if (x.k === 'call' && x.bare && x.args[0] && (x.args.length > 1 || !/^(?:ref|name)$/.test(x.args[0].k)) && /^(?:#|ans)/.test(t.slice(x.args[0].a))) found = true; return mapped(x, look); };
  if (n && n.k !== 'other' && n.k !== 'refused') look(n);
  return found;
}
/**
 * ((2.3.1, D-195) An empty bracket or argument that is still being filled in: sin(), √(), gcd(12,), log(, 2), x^(), as the keys put it there with the caret inside. While
 * typing it is no fault; "=" says what is missing. A function that takes no value (now(), rand()) has its answer, and is not asked here.
 */
export function awaits(s: string): boolean {
  const n = parse(s);
  if (n.k === 'refused') return n.why === 'hole' && /^[([,;]\s*[,;)\]]$/.test(n.text);
  let empty = false;
  const look = (x: Tree): Tree => { if (x.k === 'call' && x.args.length === 1 && x.args[0].k === 'hole') empty = true; return mapped(x, look); };
  if (n.k !== 'other') look(n);
  return empty;
}
const LETTER = /[\p{L}\d_]/u;
/**
 * ((2.3.2, LO-1) The function that s ends with, with nothing after it: 9 square root, 100 log, 30 sin( as its key leaves it. It is no sign that is still to come (5 +, D-144): left out,
 * 9 was the answer. name; cut: all that is left out (+ sin); way: how it is written when it is of the one value before it, square root(9), else ''. null: s ends otherwise.
 */
export function leftName(s: string): { readonly cut: string; readonly name: string; readonly way: string } | null {
  const n = parse(s), cut = (n.k !== 'refused' && n.k !== 'other' && n.cut) || '';
  if (n.k === 'refused' || n.k === 'other' || !cut || !s.endsWith(cut)) return null;
  const c = cut.endsWith('(') ? cut.slice(0, -1).trimEnd() : cut, call = (f: string): boolean => parse(f + '(1)').k === 'call';
  let i = c.length;
  while (i > 0 && LETTER.test(c.charAt(i - 1))) i--;
  const two = / root$/.test(c) ? c.slice(0, -5).search(/(?:square|cube)$/) : -1, name = c.slice(two >= 0 ? two : i < c.length ? i : Math.max(0, i - 1));
  if (!name || INFIX.has(name) || /^n[CP]r$/.test(name) || !call(name)) return null;
  const v = s.slice(0, s.length - cut.length).trim(), inner = n.k === 'group' && v.startsWith('(') ? v.slice(1, -1) : v, way = name + '(' + inner + ')';
  const one = c === name && /^(?:num|name|ref|call|group|post|pow|matrix)$/.test(n.k) && (isBare(name) || two >= 0 || name === 'factorial' || !LETTER.test(name));
  return { cut, name, way: one && parse(way).k === 'call' ? way : '' };
}
