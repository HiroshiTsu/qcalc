// QCalc core: the one reading of the words of an expression (2.2.1, K7). No Number for a value.

import { defines, rightOf } from './names.ts';

/** [a, b) and its kind; a text with its quotes. */
export type TokenKind = 'num' | 'name' | 'text' | 'ref' | 'space' | 'op';
export type Token = { readonly k: TokenKind; readonly a: number; readonly b: number };

// ((R2, T2) a name ends as libqalculate 5.13.2 reads it: Calculator::parseSigns (Calculator-parse.cc) makes ⁰…⁹ ⁺ ⁻ a power before
// names are read (budget² is budget squared), and ½ a value (x½ is x × ½, NG-352); ILLEGAL_IN_NAMES (Calculator.cc) ends one. Not followed here (T2b, test-lexkinds221): a word
// the engine does not know is read as the known names in it (zqπ = zq × π), which needs its list of names. handoff/integration/fix-lex-superscript-221.md
const NAME_START = /[\p{L}_]/u, NAME_PART = /[\p{L}\p{N}_]/u, SUPERSCRIPT = /[⁰¹²³⁴⁵⁶⁷⁸⁹¼-¾⅐-⅞↉]/u, DIGIT = /[0-9０-９]/, SPACE = /\s/u;
const VALUE_END = /[\p{L}\p{N}_)\]'"′″]/u;

// the end of a number at i (0x1F, .5, 1.5E+3)
function numberEnd(s: string, i: number): number {
  const base = /^0([xbo])/i.exec(s.slice(i, i + 2));
  if (base) {
    const digits = base[1].toLowerCase() === 'x' ? /[0-9A-Fa-f]/ : base[1].toLowerCase() === 'b' ? /[01]/ : /[0-7]/;
    let j = i + 2;
    while (j < s.length && digits.test(s.charAt(j))) j++;
    if (s[j] === '.' && digits.test(s.charAt(j + 1))) { j++; while (j < s.length && digits.test(s.charAt(j))) j++; } // (0x7B.C is 123.75, 0x.8 is 0.5, NG-209)
    if (j > i + 2) return j;
  }
  let j = i;
  while (j < s.length && DIGIT.test(s.charAt(j))) j++;
  if (s[j] === '.' && (DIGIT.test(s.charAt(j + 1)) || j > i)) { j++; while (j < s.length && DIGIT.test(s.charAt(j))) j++; }
  const e = /^[eE][+\-−]?[0-9]/.exec(s.slice(j, j + 3));
  if (e && j > i) { j += e[0].length; while (j < s.length && DIGIT.test(s.charAt(j))) j++; }
  return j;
}

const SIZES = /^["'] ?x ?\d[\d.,/ ]*["']/;
/** A quote starts a text (to the same quote or the end), but after a value a unit (5'3", x', 3 "), as the engine. */
export function scan(s: string): Token[] {
  const t = String(s == null ? '' : s), out: Token[] = [];
  let i = 0;
  const push = (k: TokenKind, b: number): void => { out.push({ k, a: i, b }); i = b; };
  while (i < t.length) {
    const c = t[i];
    if (SPACE.test(c)) { let j = i + 1; while (j < t.length && SPACE.test(t.charAt(j))) j++; push('space', j); continue; }
    if (c === '"' || c === "'") {
      const close = t.indexOf(c, i + 1), adj = i > 0 && VALUE_END.test(t[i - 1]);
      // (6"x4": two sizes, no text "x4"; 3 " + 4 ": the unit after a space too, where no text starts)
      const size = adj ? /\d/.test(t[i - 1]) && SIZES.test(t.slice(i, i + 40)) : /[\d)][ \u00a0]+$/.test(t.slice(Math.max(0, i - 9), i)) && (/^(?:.$|''|.[+\-−×*·⋅/÷)\],;=<>²³^])/.test(t.slice(i, i + 2)) || (SPACE.test(t.charAt(i + 1)) && (close < 0 || !NAME_START.test(t.slice(i + 1).trimStart().charAt(0)) || SIZES.test(t.slice(i, i + 40)))));
      if (!size && (!adj || (close > i + 1 && NAME_START.test(t.charAt(i + 1))))) { push('text', close < 0 ? t.length : close + 1); continue; }
      push('op', i + 1); continue;
    }
    if (c === '#') { let j = i + 1; if (t[j] === '?') j++; else while (j < t.length && /[0-9]/.test(t.charAt(j))) j++; if (j > i + 1) { push('ref', j); continue; } }
    if (DIGIT.test(c) || (c === '.' && DIGIT.test(t.charAt(i + 1)))) { push('num', numberEnd(t, i)); continue; }
    if (NAME_START.test(c)) { let j = i + 1; while (j < t.length && NAME_PART.test(t.charAt(j)) && !SUPERSCRIPT.test(t.charAt(j))) j++; push('name', j); continue; }
    push('op', i + 1);
  }
  return out;
}

/** s with each text as by (one space). */
export function outsideTexts(s: string, by = ' '): string {
  const t = String(s == null ? '' : s);
  if (!/["']/.test(t)) return t;
  return scan(t).map((k) => (k.k === 'text' ? by : t.slice(k.a, k.b))).join('');
}

/** plain, typed written another way sign for sign, with its texts as they are in typed: code("円") was code("¥"), and code("Ａ") code("A") (A03, 2.4.0). The quotes are those of plain. */
export function typedTexts(typed: string, plain: string): string {
  return plain === typed || plain.length !== typed.length || !/["']/.test(plain) ? plain : scan(plain).map((k) => (k.k === 'text' ? plain[k.a] + typed.slice(k.a + 1, k.b - 1) + plain[k.b - 1] : plain.slice(k.a, k.b))).join('');
}

/** f on each part outside the texts. */
export function mapOutsideTexts(s: string, f: (part: string) => string): string {
  const t = String(s == null ? '' : s), out: string[] = [];
  if (!/["']/.test(t)) return f(t);
  let part = '';
  for (const k of scan(t)) {
    if (k.k === 'text') { out.push(f(part), t.slice(k.a, k.b)); part = ''; } else part += t.slice(k.a, k.b);
  }
  out.push(f(part));
  return out.join('');
}

/** The fraction that t begins with, '' when there is none. 3/4, typed without spaces, is one value for the words beside it: raíz cuadrada de 3/4, 3/4 al cuadrado, 3/4 Milliarden, 1/4의 절반, half of 1,5/2 (DW-3). Not in 1/2/3, 3/4², nor 10/2万, by the 20000. */
const FRACTION = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?(?![\d.,/÷^!%°²³⁰-⁹¼-¾⅐-⅞±十百千万萬億兆십백천만억조]|[eE][+−-]?\d)/;
export const fractionAt = (t: string): string => (FRACTION.exec(t) || [''])[0];
// (a letter that may be of a name with the digits after it, x1 500; not one of Japanese, Chinese or Korean, whose words stand right before a number: ルート1 500 was √(1) × 500, DW-2)
const BEFORE = '(?<![\\d_#.,^]|[^\\P{L}\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー])';
const GROUPS = new RegExp(BEFORE + '\\d{1,3}(?:[ \\u00a0\\u2009\\u202f]\\d{3})+(?!\\d)', 'gu'), MIXED = new RegExp(BEFORE + '\\d+[ \\u00a0\\u2009\\u202f]+\\d+ *[/÷] *\\d', 'u'), HALF = new RegExp(BEFORE + '(\\d+)[ \\u00a0\\u2009\\u202f]+(?=[¼-¾⅐-⅞])', 'gu');
/** The full stop of a sentence after a number is no part of it, as a voice writes it: ルート5., 三 割る 5. 足す 2. A decimal point has a digit after it. */
export const withoutStop = (s: string): string => s.replace(/(?<=\d)[.。．](?=\s*(?:$|[^\d\s.\p{L}'"]|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]))/gu, '');
/**
 * A text in the engine's form, before its words are read (racine carrée de 1 500): a number whose groups stand apart is one number, 1 500 is 1500, as the tree reads it in √1 500 (tree.ts,
 * "groups"; in a matrix a space parts two elements). '' where a number has two decimal signs, 1.500.000: no number, with a word beside it either (DW-2: √(1) × 500 and √1.5 × .000), and
 * for 2 1/4, which is said to be typed 2 + 1/4 as it is without a word (raíz cuadrada de 2 1/4 was √(2) × 1/4, DW-4). 2 ¼ is 2¼, as it is in √2 ¼ (raíz cuadrada de 2 ¼ was √(2) × ¼, DW-5); the narrow and the
 * thin space part the groups too, as they come from an answer or another app (DW-6).
 */
export function wholeNumbers(s: string): string {
  if (/\d\.\d*\.\d/.test(outsideTexts(s, ''))) return '';
  if (s.includes('[')) return s;
  const w = mapOutsideTexts(s, (p) => p.replace(GROUPS, (n) => n.replace(/\D/g, '')).replace(HALF, '$1'));
  let top = outsideTexts(w, ''); // (1,500円足す20: with a "," of a function it is two values, max(1,500); outside of one it was [1 500 ¥] + 20)
  for (let was = ''; was !== top; ) { was = top; top = top.replace(/(?<=[\p{L}_])\([^()]*\)/gu, ''); }
  return MIXED.test(outsideTexts(w, '')) || /(?<![\d.,])\d{1,3}(?:,\d{3})+(?![\d,])/.test(top) ? '' : w;
}

// The names that the engine writes in an answer and that mean something else, or nothing, when they are typed: γ is typed for a letter, θ(x) for θ · x,
// R_☉ for nothing. (aC was read as abcoulomb: mended in the engine, NG-124.) One place for them (NG-113, NG-117): what the engine writes is not what is typed. A letter that is an unknown is in quotes there ('γ').
const ANSWER_FN: Readonly<Record<string, string>> = { 'ℑ': 'im', 'ℜ': 're', 'θ': 'heaviside', 'δ': 'dirac', 'φ': 'totient', 'x\u0304': 'mean' };
const ANSWER_NAME: Readonly<Record<string, string>> = { 'γ': 'euler', 'α': 'fine_structure', 'R_☉': 'solar_radius', 'M_☉': 'solar_mass', 'L_☉': 'solar_luminosity' };
// (since the engine writes the text that is read again with their own names, answer-text in bridge/qalc-engine.cc, this is for the lines kept by 2.2.0 and before, and
// changes nothing in the others: tests/reading/answer-text.cjs)
/** An answer of the engine (the exact form of a line, or its text) as an expression that is typed: the names of ANSWER_FN and ANSWER_NAME by those that are read as they are meant. */
export function fromAnswer(s: string): string {
  if (!/[ℑℜθδφαγ☉°\u0304]|cis/.test(s)) return s;
  return mapOutsideTexts(s, (part) => part.replace(/(?<![\p{L}\p{N}_])(?:[ℑℜθδφ]|x\u0304)(?=\()/gu, (f) => ANSWER_FN[f])
    .replace(/(?<![\p{L}_])[RML]_☉(?![\p{L}\p{Nd}_])/gu, (n) => ANSWER_NAME[n])
    .replace(/(?<![\p{L}_])[παγxyzei]+(?![\p{L}\p{Nd}_])/gu, (run) => (/[αγ]/.test(run) ? Array.from(run, (c) => ANSWER_NAME[c] || c).join(' × ') : run)) // (−γxy, παx: written side by side)
    .replace(/(^|[(/×·−+[,;] ?)°(?![CFR])/g, '$1deg') // (x / °)
    // (1 cis −0.2π rad, (−1 cis 1) rad: the angle is −0.2π rad; read as they stand, the whole is times rad, NG-128)
    .replace(/ cis ([−-]?\d[\d.]*(?:E[−-]?\d+)?π?)(\)?) (rad|gra|°)(?![\p{L}\p{N}_])/gu, ' cis ($1 $3)$2'));
}

/** The name a line defines (x = 5, x := 5, f(x) := x^2; not ans), or null. */
export function defName(s: string): string | null {
  const h = defines(String(s == null ? '' : s));
  return h && h.name;
}

/** s with `by` in the place of a name that stands alone, where the engine reads it as that name: after a number (2s), before a raised digit (s²),
 * before a bracket (s(4 − s)), after π; not inside another name (as, s2), nor in a text. */
export function putName(s: string, name: string, by: string): string {
  const t = String(s == null ? '' : s);
  let out = '';
  for (const k of scan(t)) {
    const w = t.slice(k.a, k.b), pre = k.k === 'name' ? (/^[πθ]*/.exec(w) as RegExpExecArray)[0] : '';
    out += k.k === 'name' && w.slice(pre.length) === name ? pre + by : w;
  }
  return out;
}

/** The names outside the texts, once each (2budget: budget). */
export function namesIn(s: string): string[] {
  const t = String(s == null ? '' : s), seen: string[] = [];
  for (const k of scan(t)) if (k.k === 'name') { const n = t.slice(k.a, k.b); if (seen.indexOf(n) < 0) seen.push(n); }
  return seen;
}

/** The #n outside the texts (digits, or '?'). */
export function refsIn(s: string): string[] {
  const t = String(s == null ? '' : s), out: string[] = [];
  if (t.indexOf('#') < 0) return out;
  for (const k of scan(t)) if (k.k === 'ref') out.push(t.slice(k.a + 1, k.b));
  return out;
}

/** ans … ans9 outside the texts: 1 … 9. */
export function ansIn(s: string): number[] {
  const t = String(s == null ? '' : s), out: number[] = [];
  if (t.indexOf('ans') < 0) return out;
  for (const k of scan(t)) {
    if (k.k !== 'name') continue;
    const m = /^ans([1-9]?)$/.exec(t.slice(k.a, k.b));
    if (m) out.push(m[1] ? m[1].charCodeAt(0) - 48 : 1);
  }
  return out;
}

/** to, another writing of from, with its texts as they are in from: what is in quotes is no expression, and no reader writes it another way (R04, 2.4.0: len("2 million 500") was len("2000500")). null when one of them is gone. */
export function keepTexts(from: string, to: string): string | null {
  if (!/["']/.test(from)) return to;
  const texts = (t: string): string[] => scan(t).filter((k) => k.k === 'text').map((k) => t.slice(k.a, k.b)), a = texts(from), b = texts(to);
  if (!a.length || a.slice().sort().join('\n') === b.slice().sort().join('\n')) return to; // (in another order too)
  let i = 0;
  return a.length === b.length ? scan(to).map((k) => (k.k === 'text' ? a[i++] : to.slice(k.a, k.b))).join('') : null;
}

/** s with each text replaced by a mark that no reading of an expression takes (private-use characters), and the way back. */
export function hideTexts(s: string): { text: string; back: (t: string) => string } {
  const t = String(s == null ? '' : s), texts: string[] = [];
  if (!/["']/.test(t)) return { text: t, back: (x) => x };
  const text = scan(t).map((k) => (k.k === 'text' ? '\uE000' + String.fromCharCode(0xE100 + texts.push(t.slice(k.a, k.b)) - 1) : t.slice(k.a, k.b))).join('');
  return { text, back: (x) => String(x).replace(/\uE000([\uE100-\uF8FF])/g, (m, c: string) => texts[c.charCodeAt(0) - 0xE100]) };
}
/**
 * (K7) What the engine and Giac read apart: [written, the engine's reading, Giac's]. Asked of both 12-22 (the PC builds of K9): x => 2 is
 * x ≥ 2 for the engine, 3=>a a store for Giac; 5%3 is 5 % × 3 = 0.15 and −1 % 3 (mod 3); 'x'+1 a text + 1 and x+1. Giac is not asked.
 */
export const GIAC_APART: readonly (readonly [string, string, string])[] = Object.freeze([
  [':=', 'a definition', 'a store'], ['=> =<', '≥ ≤', 'a store'], ['"', 'a text', 'a string'], ['%', 'per cent', 'modulo'],
  ['#', '#n, a comment', 'a comment'], ['to →', 'a conversion', 'other'], ['° ‰', 'units', 'other'], [';', 'an argument (decimal comma)', 'the end of a command'],
  ['\\', 'an unknown', 'other']
] as const);
const HEX = /[\dA-Fa-f]/, HEX_BEFORE = /(?<![\p{L}\p{N}_.,])0[xX][\dA-Fa-f]*$/u;
/** ((2.2.1, SW-3) Is the sign at i the point of a number of base 16 (0x0.F74A, and 0x0,F74A with the decimal comma)? Until then only one between
 *  decimal digits was written with the comma, 0x6,12DB beside 0x0.F74A, and 0xA,8 typed was a list. */
export const hexPoint = (s: string, i: number): boolean => HEX.test(s.charAt(i + 1)) && HEX_BEFORE.test(s.slice(Math.max(0, i - 400), i));
/** (NG-41) Is the sign at i the point of an answer in a base from 11 to 36 (0.A972, 4.B in base 12)? Its digits are capital letters too, with nothing before
 *  them that says so: a digit in the whole part, or base: the answers are in such a base now (B.A). Not U.S: two words. */
export const basePoint = (s: string, i: number, base: boolean): boolean => /[A-Z]/.test(s.charAt(i + 1)) && (base ? /(?<![\p{L}\p{N}_.,])[0-9A-Z]+$/u : /(?<![\p{L}\p{N}_.,])[A-Z]*[0-9][0-9A-Z]*$/u).test(s.slice(Math.max(0, i - 400), i));
/** (NG-822) In an answer, is the "." at i after a whole part in capital letters, A.2A6 (10.24 in base 12)? An answer has always its whole part (0.5, not .5), so this is one number;
 *  typed, A.2 is a unit and .2. */
export const answerPoint = (s: string, i: number): boolean => /[0-9A-Z]/.test(s.charAt(i + 1)) && /(?<![\p{L}\p{N}_.,])[0-9A-Z]+$/u.test(s.slice(Math.max(0, i - 400), i));
// the cells of a row of a matrix, between "," or spaces as the engine takes them ([1 -2; 3 4] has four); null when it is not sure ([x + 1 2; 3 4])
function cellsOf(row: string): string[] | null {
  const out: string[] = [];
  let depth = 0, a = 0;
  const r = row.trim().replace(/\s*,\s*/g, ',');
  for (let i = 0; i <= r.length; i++) {
    const c = r.charAt(i);
    if (i === r.length || (depth === 0 && /[,\s]/.test(c))) { if (i > a || c === ',') out.push(r.slice(a, i)); a = i + 1; } else depth += '([{'.includes(c) ? 1 : ')]}'.includes(c) ? -1 : 0;
  }
  return out.every((c) => /^[+\-−]?[\p{L}\p{N}(.√∛]/u.test(c) && /[\p{L}\p{N})!]$/u.test(c)) ? out : null;
}
/** The matrices with ";" between the rows ([2 1; 1 3], as the grid of cells writes them) as lists of rows, [[2,1],[1,3]]: Giac reads those. */
export const matrixRows = (s: string): string => s.replace(/\[([^[\]]*;[^[\]]*)\]/g, (all: string, inner: string) => {
  const rows = inner.split(';').map(cellsOf), n = rows[0] ? rows[0].length : 0;
  return n > 1 && rows.every((r) => r !== null && r.length === n) ? '[' + rows.map((r) => '[' + r!.join(',') + ']').join(',') + ']' : all;
});
/** True when Giac is not to be asked for s: GIAC_APART, a text in quotes ('x' too: an unevaluated x for Giac; 5' is feet), a \ left. */
export function giacRefused(s: string): boolean {
  const t = matrixRows(String(s == null ? '' : s)).trim().replace(/\\([A-Za-z])(?![A-Za-z0-9_])/g, '$1'), g = t.replace(/\s+/g, '');
  return GIAC_APART.some(([w]) => w.split(' ').some((x) => (x === 'to' ? /\bto\b/.test(t) : g.indexOf(x) >= 0))) || scan(t).some((k) => k.k === 'text');
}

/** s with each ans … ans9 (a word of its own as the engine reads it, also ans² …: R2 of 12-22) given by f(n, word); texts in quotes kept. */
export function replaceAns(s: string, f: (n: number, word: string) => string): string {
  const t = String(s == null ? '' : s);
  if (t.indexOf('ans') < 0) return t;
  let out = '', at = 0;
  for (const k of scan(t)) {
    if (k.k !== 'name') continue;
    const w = t.slice(k.a, k.b), m = /^ans([1-9]?)$/.exec(w);
    if (!m) continue;
    out += t.slice(at, k.a) + f(m[1] ? m[1].charCodeAt(0) - 48 : 1, w);
    at = k.b;
  }
  return out + t.slice(at);
}

// ---- ((2.2.1, T2b, the owner's decision of 12-22) what a kept line uses: this reading and the engine's ("uses", asked once when kept).
// The engine reads a word it does not know as the known names in it (zqπ = zq × π, ansα = ans × α), which needs its list of names.

/** The text the engine is asked about: a definition's right side, each #n as (1) (# begins a comment there). */
export function usesText(s: string): string {
  const t = rightOf(String(s == null ? '' : s));
  if (t.indexOf('#') < 0) return t;
  let out = '', at = 0;
  for (const k of scan(t)) if (k.k === 'ref') { out += t.slice(at, k.a) + '(1)'; at = k.b; }
  return out + t.slice(at);
}

export type KeptUses = { names?: unknown; ans?: unknown } | null | undefined | false;

/** Both readings together; hidden: the ans the engine reads that the text does not show (no value can be put in the text for them). */
export function lineUses(s: string, kept?: KeptUses): { names: string[]; ans: number[]; refs: string[]; hidden: number[] } {
  const names = namesIn(s), ans = ansIn(s), hidden: number[] = [];
  const k = kept && typeof kept === 'object' ? kept : {};
  for (const n of Array.isArray(k.names) ? k.names : []) if (typeof n === 'string' && n && names.indexOf(n) < 0) names.push(n);
  for (const a of Array.isArray(k.ans) ? k.ans : []) if ([1, 2, 3, 4, 5].indexOf(a) >= 0 && ans.indexOf(a) < 0) { ans.push(a); hidden.push(a); }
  return { names, ans, refs: refsIn(s), hidden };
}

/**
 * With the decimal comma: is a sign "," at i of t the point of a number? With a digit after it, and before it a digit or nothing that ends a value: 1,5 and 2 × ,8, but
 * not π,8 or ),8, two values. The one rule of what is typed, of a file read, and of what is shown (pointShown). And 0x7B,C (hexPoint: until NG-614 a file read did not know it, and 123.75 came back as two values)
 */
export const commaPoint = (t: string, i: number): boolean =>
  (/[0-9]/.test(t.charAt(i + 1)) && (/[0-9]/.test(t.charAt(i - 1)) || !/[\p{L}\p{N}_)\]]/u.test(t.charAt(i - 1)))) || hexPoint(t, i);
/** The point at i of t as it is shown with the decimal comma: with its 0 where "," alone would be read as the sign between two values (π.8: π0,8; NG-614). */
export const pointShown = (t: string, i: number): string => (/[0-9]/.test(t.charAt(i + 1)) && !commaPoint(t, i) ? '0,' : ',');
/** Every number with its 0 before the point, .8 as 0.8: for two texts of one expression compared. */
export const withZeros = (t: string): string => t.replace(/(?<![0-9])\.(?=[0-9])/g, '0.');

// (is the whole of u in one pair of brackets: (50), ((10%)), not (1)+(2))
const inBrackets = (u: string): boolean => {
  let d = 0;
  for (let i = 0; i < u.length; i++) { if (u[i] === '(') d++; else if (u[i] === ')' && --d === 0 && i < u.length - 1) return false; }
  return u[0] === '(' && d === 0;
};
/** The text of a percentage and nothing else (10%, 12.5 %, (50)%, 10‰, (10%)), without the brackets around it; '' for another expression (5%+5%, 10% of 50). NG-625. */
export function percentOnly(text: string): string {
  let t = String(text).trim();
  while (inBrackets(t)) t = t.slice(1, -1).trim();
  const m = /^(.*?)\s*[%‰]$/s.exec(t);
  return m && (/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(m[1]!) || inBrackets(m[1]!)) ? t : '';
}
/** The value v put in for a name or a reference between before and after: in brackets, but a percentage that is a term of a sum as it is written (1200 + 10%, 10% + 10%), since in brackets it is a number (D-137). */
export function putValue(v: string, before: string, after: string): string {
  const p = percentOnly(v);
  return p && /(?:^|[(,;=]|(?:^|[^^\s])\s*[+\-−])\s*$/.test(before) && /^\s*(?:$|[+\-−),;=→]|to\s|where\s)/.test(after) ? p : '(' + v + ')';
}
/** (G-2, 2.4.0) Is the x of an expression a letter in it? diff(2 x 3, x), solve(2 x 3 = 12, x), sum(2 x 3, x, 1, 5), f(x) = 2 x 3, 2 x 3 + x, and what has x where none is said, plot(2 x 3), d/dx (2 x 3): then every x of it is, and
 * none the sign of a product. In 3 x 4 and 10 ft x 12 ft each x stands between two amounts. Asked of the whole text, before its brackets and sides are read one by one: that was where it was lost. */
export function xIsLetter(typed: string): boolean {
  const t = /x/.test(typed) ? outsideTexts(typed, '_') : ''; // (A02: the x of len("x") says nothing of the one in 4 x 5)
  if (!/x/.test(t)) return false;
  if (/(?<![\p{L}\p{N}_])(?:diff|derivative|integrate|integral|solve2?|multisolve|dsolve|plot|limit|lim|extremum|taylor|series|romberg) ?\(|∫|(?<![\p{L}\p{N}_])dx(?![\p{L}\p{N}_])/u.test(t)) return true;
  for (const m of t.matchAll(/(?<![\p{L}_])x(?![\p{L}\p{N}_])/gu)) {
    const a = t.slice(0, m.index), b = t.slice(m.index + 1);
    if (!/[^\s\u00a0([{,;:=<>≤≥≠≈+−\-*/^×÷·⋅|∈→][ \u00a0]+$/u.test(a) || !/^[ \u00a0]+(?:[\d.($€£¥√∛π]|pi(?!\p{L}))/u.test(b)) return true;
  }
  return false;
}
let whole = 0, letter = false;
/** What read gives, with the x of all that it reads part by part known from t, the whole. */
export function wholly<T>(t: string, read: () => T): T {
  if (!whole) letter = xIsLetter(t);
  whole++; try { return read(); } finally { whole--; }
}
/** Is x a letter in this text, a part of the one that is being read or one by itself? */
export const letterX = (t: string): boolean => (whole ? letter : xIsLetter(t));
/** (IP-7) The key of the decimal comma tapped twice before a digit, outside of a text: 1,,5. */
export const commaTwice = (t: string): boolean => /,,[0-9]/.test(outsideTexts(t, '_'));
/** (Q-1, 2.4.0) The ÷ of the key, typed without spaces, as the / that the readers of words know: 1÷2ドル, 1÷2の半分, 1÷2 an hour are of the half as 1/2 is; it was 1 ÷ (2 $). 1 ÷ 2 with its spaces divides by all that comes after it. */
export const oneSlash = (t: string): string => t.replace(/(?<=[^\s×÷*/+−-])[÷∕⁄](?=[^\s×÷*/+−-])/gu, '/');
