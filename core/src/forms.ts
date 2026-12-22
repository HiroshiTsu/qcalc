// QCalc core: the forms that libqalculate reads as no textbook does, written so that it reads them as one does (2.2.1, C1 to C6 of
// tests/reading, the owner's decision of 12-22 15:1x). The text only: no number is read. One pass from the right, linear, as symbols.ts.
import { CALL_NAMES, CALL_START, CIRCULAR, OTHER_NAMES, POWERED_NAMES, REST_NAMES, isBare, isOther, isPowered, isWhole, oneOf } from './functions.ts';
import { BARE, type BarPair, POWER, givenNames, hasTopComma, ownBody, ownFunction, ownWhole, barsOf, operandAt, ownWord, powersEnd } from './symbols.ts';

// a text without any of them is given back as it is (the 800 problems, a number of 200,000 digits)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const NEEDS = new RegExp('subtract|[√∛%‰|' + SUP + '^]|\\*\\*|[\\p{L}\\p{N}_][ \\u00a0]+\\(|[)\\]!\\d][ \\u00a0]*(?:mod|rem|div|x?or|n?and|nor|to|cross)|[ \\u00a0](?:mod|rem|div|xor|cross)\\(|\\d[eE][+\\-−]\\d+!|(?:log|round)[xyzeiπ]|(?:' + BARE + '|' + oneOf(REST_NAMES) + ')[ \\u00a0\\d.]', 'u');
// a root sign, or the name of a function (after a letter it is part of a longer name; after a number it is a factor: 2ln x), and the power
// right after it: ln², ln⁻², or after ^ a number, a letter or simple brackets (sin^2 x, sin^n(1), sin^(n+1) x; the owner's decision of 12-22 16:15:
// (sin x)²). Not a name that goes on with a number and its bracket: atan2(5e-1, 2) is a function of its own (it was atan(2(5e-1, 2))), and so is a
// log3(x) of the user's; the others (ln2(3)) the engine reads by itself
// (right after x, e, i or π too: CALL_START, BG-1)
// (the other functions, gamma²(5), max^2(1, 2), only with their brackets; before the others: atan2²(1, 2) is of atan2)
const CALLED = '(?:' + oneOf(CALL_NAMES) + '|' + oneOf(OTHER_NAMES) + ')(?=(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')[ \\u00a0]*\\()';
const REST = '(?:' + oneOf(REST_NAMES) + ')(?=[ \\u00a0]+[^ \\u00a0(])';
const HEAD = new RegExp('(?:([√∛])|' + CALL_START + '(' + CALLED + '|' + REST + '|' + BARE + ')(?![\\p{L}_₀-₉]|\\d+\\())(?:(⁻?[' + SUP + ']+)|\\^[ \\u00a0]*(' + POWER + '))?', 'gu');
// those with a second value, log(x, base) and round(x, places): without brackets the engine takes what follows up to it, and "log 100 + 1" was
// log(100 +) · 1, 1 less without a word (2.2.0 too): always with brackets.
// So do sgn, zeta and the others of REST_NAMES. Not log2x (log₂ x for the engine), nor "log 8, 2" outside all brackets (the engine's log(8, 2))
const TWO = new RegExp('^(?:log|round|' + oneOf(REST_NAMES) + ')$'), NOT_TWO = /^log(?:2|10)/;
function taken(s: string, heads: readonly RegExpMatchArray[]): (h: number, end: number) => boolean {
  let depth: Int32Array | null = null;
  return (h, end) => {
    const m = heads[h] as RegExpMatchArray & { index: number };
    if (!TWO.test(m[2]) || NOT_TWO.test(s.slice(m.index, m.index + 5))) return false;
    if (!/[,;]/.test(s.charAt(skip(s, end)))) return true;
    if (!depth) { depth = new Int32Array(s.length); for (let i = 0; i !== s.length; i++) depth[i + 1] = depth[i] + ('([{'.includes(s[i]) ? 1 : ')]}'.includes(s[i]) ? -1 : 0); }
    return depth[m.index] > 0;
  };
}
// what is read otherwise after a root or a name with no brackets: 5e-2 (as 5e − 2), 0x1E-6 (as a number), 2e3², 50%²
const ODD = new RegExp('\\d\\.?[eE](?:[+\\-−]\\d|\\d+[ \\u00a0]?[' + SUP + '⁺⁻])|%[ \\u00a0]*(?:[' + SUP + '⁺⁻]|\\^)|0[xX][\\dA-Fa-f]*[eE](?=[+\\-−])', 'gu');
const MORE = new RegExp('[!^' + SUP + '⁺⁻]', 'u');
const digits = (s: string): string => { let o = ''; for (const c of s) o += c === '⁻' ? '-' : SUP.indexOf(c); return o; };
const SPACE = /[ \u00a0]*/y;
const skip = (s: string, i: number): number => { SPACE.lastIndex = i; SPACE.test(s); return SPACE.lastIndex; };

// ((NG-17, high, 2.2.1) 1 000%² → 1000%²: a number written with its groups is one number for every form below, which saw its last group alone (1 · (000%)²).
// The engine joins the digits itself, but in [ ], where a space parts the elements
const GROUPED = /[([{)\]}]|(?<![\p{L}\p{M}\p{Nd}₀-₉_.\\#])\d[\d.]*(?:[ \u00a0\u202f\u2009]+\d[\d.]*)+/gu;
function joined(s: string): string {
  const open: string[] = [];
  return s.replace(GROUPED, (m) => {
    if ('([{'.includes(m)) open.push(m); else if (')]}'.includes(m)) open.pop(); else if (open[open.length - 1] !== '[') return m.replace(/[^\d.]+/g, '');
    return m;
  });
}
// the bracket that closes each opening one, and the one that opens each closing one; −1 where there is none
function pairs(s: string): Int32Array {
  const out = new Int32Array(s.length).fill(-1), open: number[] = [];
  for (const m of s.matchAll(/[([{)\]}]/g)) {
    if ('([{'.includes(m[0])) { open.push(m.index); continue; }
    const k = open.pop();
    if (k !== undefined) { out[k] = m.index; out[m.index] = k; }
  }
  return out;
}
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

// logx → log x, roundx → round x: the engine takes the name apart from the letters after it, but then the rest as well (logx + 1 was ln x)
const GLUED = new RegExp(CALL_START + '(log|round)(?=[xyzeiπ]+(?![\\p{L}\\p{N}_(]))', 'gu');
const parted = (s: string): string => s.replace(GLUED, (all: string, name: string, at: number) => (ownWord(s, at) ? all : name + ' '));

// gcd (12, 8) + 1 → gcd(12, 8) + 1: with a space the engine takes all that follows for the first of the values, gcd([12 8] + 1), 1 without a word. Only
// brackets with more than one value, and not an operator in words between two values (5 xor (2, 3)); and those of a function that may be the operand of
// another without brackets: ln sin (3) was ln(sin()) · 3, with a notice (sin (3) x and sin(3) x are the same to the engine)
const SPACED = /[\p{L}\p{Nd}_]([ \u00a0]+)\(/gu, NO_CALL = /^(?:and|or|not|to|where)$/, INFIX_CALL = /^(?:mod|rem|div|xor|nand|nor|dot|cross|hadamard)$/, STARTS = /(?:^|[+\-−×*·⋅/÷^([{,;=])[ \u00a0]*$/;
// the word that ends at i, without the digits in front of it ('' for a number, or an unknown, \x); of a long one the end alone
const WORD_CHAR = /[\p{L}\p{M}\p{Nd}_]/u;
function wordAt(s: string, i: number): string {
  let a = i;
  while (a > i - 40 && WORD_CHAR.test(s.charAt(a - 1))) a--;
  return s.charAt(a - 1) === '\\' ? '' : s.slice(a, i).replace(/^\d+/, '');
}
// the brackets with a "," or ";" of their own
function several(s: string): Set<number> {
  const out = new Set<number>(), open: number[] = [];
  for (const m of s.matchAll(/[([{)\]},;]/g)) { if ('([{'.includes(m[0])) open.push(m.index); else if (!',;'.includes(m[0])) open.pop(); else if (open.length) out.add(open[open.length - 1]); }
  return out;
}
// ((NG-13, 2.2.1) (3)mod 2, 3!mod 2, 3mod 2 → (3) mod 2: with no space before it the engine took the word for a function, mod(2), or for units: (7)rem 5 was
// 35 rem, (7)and 5 35 na·d, (7)or 8 7 B, without a word. And 5 mod(3) → 5 mod (3); with several values in its brackets it is the function, 5mod(7, 3))
const INFIX_AT = /([)\]!%⁰¹²³⁴⁵⁶⁷⁸⁹]|[\p{L}_](?=[ \u00a0])|(?<![\p{L}\p{M}\p{N}_.\\])[\d.]+)([ \u00a0]*)(mod|rem|div|xor|nand|nor|and|or|to|cross)(?![\p{L}\p{M}\p{N}_])(?=[ \u00a0]*([([]?))/gu;
function apart(s: string): string {
  let comma: Set<number> | null = null;
  return s.replace(INFIX_AT, (all: string, before: string, gap: string, word: string, call: string, at: number) => {
    const end = at + all.length, k = skip(s, end), w = wordAt(s, at + 1);
    if ((call === '(' && (comma = comma || several(s)).has(k)) || isBare(w) || WORDS.test(w)) return all;
    return before + (gap || ' ') + word + (call && k === end ? ' ' : '');
  });
}
function spaced(s: string): string {
  const hits = Array.from(s.matchAll(SPACED)).filter((m) => {
    const w = wordAt(s, m.index + 1), at = m.index + 1 - w.length;
    return w !== '' && !NO_CALL.test(w) && (!INFIX_CALL.test(w) || STARTS.test(s.slice(Math.max(0, at - 8), at)));
  });
  if (!hits.length) return s;
  const close = pairs(s), starts = new Map<number, Put>();
  const comma = several(s);
  for (const m of hits) { const b = m.index + m[0].length - 1; if (close[b] !== -1 && (comma.has(b) || isBare(wordAt(s, m.index + 1)))) starts.set(b - m[1].length, { ins: '', to: b }); }
  return put(s, starts, new Map());
}
// |x| is written abs(…): after a root or the name of a function without brackets (√|-16|, ln|x|) the engine took nothing for the operand, √0 − 16, and
// the bars for the operator "or"; it left the ! of |-8|! out, and read |x| ÷x 5 as no other operand. After a name it is in the brackets of the name,
// with the powers right after it (ln|x|² is ln(|x|²), as ln x²). ‖v‖ stays, the norm; 5|3, 2|3|4 and 2 | x | 1 too, the operator (symbols.ts, barsOf)
function bars(s: string, list: readonly BarPair[] = barsOf(s).pairs): string {
  const starts = new Map<number, Put>(), ends = new Map<number, string>();
  const run = (a: number): boolean => /[\p{L}_]/u.test(s.charAt(a - 1)); // (x|y|: abs would run into the name; tight as typed, 1/x|2| is 1/(2x))
  for (const b of list) {
    // (not closed yet, ln|x: nor are the brackets, which the engine closes at the end)
    if (b.b === -1 && skip(s, b.a + 1) === s.length) continue;
    if (b.b === -1) { starts.set(b.a, { ins: (b.head || run(b.a) ? '(' : '') + 'abs(', to: b.a + 1 }); continue; }
    if (b.norm && !b.head && !/^!(?!=)/.test(s.slice(skip(s, b.b + 1)))) continue;
    starts.set(b.a, { ins: (b.head || run(b.a) ? '(' : '') + (b.norm ? '(|' : 'abs('), to: b.a + 1 });
    starts.set(b.b, { ins: (b.norm ? '|)' : ')') + (run(b.a) && !b.head ? ')' : ''), to: b.b + 1 });
    if (b.head) { const end = powersEnd(s, b.b + 1); ends.set(end, (ends.get(end) || '') + ')'); }
  }
  return starts.size ? put(s, starts, ends) : s;
}

// the brackets not closed yet closed at the end, as the engine does
function closed(s: string): string {
  const close = pairs(s);
  let o = s;
  for (const m of Array.from(s.matchAll(/[([{]/g)).reverse()) if (close[m.index] === -1) o += m[0] === '(' ? ')' : m[0] === '[' ? ']' : '}';
  return o;
}
/** ln²(x) → ln(x)^(2); √5e-2 → √(5e-2); ln sin x → ln(sin x); log2 8(5) → log2(8(5)). */
function calls(s: string): string {
  const heads = Array.from(s.matchAll(HEAD)).filter((m) => !/[xeiπz]/.test(s.charAt(m.index - 1)) || !ownWord(s, m.index));
  if (!heads.length) return s;
  const close = pairs(s), known = new Map<number, number>(), starts = new Map<number, Put>(), ends = new Map<number, string>();
  const two = taken(s, heads), next = heads.map((m) => skip(s, m.index + m[0].length));
  // (ln²(5 not closed yet was ln(2 · 5), with a notice)
  if (next.some((k) => s[k] === '(' && close[k] === -1)) { const c = closed(s), r = calls(c); return r === c ? s : r; }
  // (odd[i]: how many of the forms above, and of the names without brackets, start before i: whether an operand holds one is a subtraction)
  const odd = new Int32Array(s.length + 1);
  for (const m of s.matchAll(ODD)) odd[m.index + 1]++;
  heads.forEach((m, h) => { if (m[2] && s[next[h]] !== '(') odd[m.index + 1]++; });
  for (let i = 0; i !== s.length; i++) odd[i + 1] += odd[i];
  for (let h = heads.length - 1; h >= 0; h--) {
    const m = heads[h], k = next[h], p = (m[3] ? digits(m[3]) : (m[4] || '').replace(/^\(|\)$/g, '')).trim();
    // (min²(1, 2) is a function's; min²(3), with one value, square minutes, as km²(3))
    if (m[2] && CALL_NAMES.includes(m[2]) && !hasTopComma(s, k, close[k])) continue;
    // (sin^-1 and sin⁻¹ are the inverse: written as typed)
    const inv = /^[\-−][ \u00a0]*1$/.test(p), n = inv ? '' : p, name = inv ? m[0] : m[1] || m[2];
    const call = s[k] === '(', pow = n !== '' && !(isPowered(m[2]) && (m[3] ? n.charAt(0) !== '-' : call && /\^\d/.test(m[0])));
    let from = k, end = -1;
    if (call) end = close[k] + 1;
    else if (!m[4] || !/[+\-−]/.test(s.charAt(k))) { const op = operandAt(s, k, close, known); if (op) [from, end] = op; } // (sin^2 - x: no argument)
    known.set(m.index, end);
    // (ln ln²(8)^2: what comes in brackets for its power is not the whole argument: those of the outer name are put too)
    const shut = (starts.get(from) || { ins: '' }).ins.charAt(0) === '(';
    if (end === -1 || !(pow || (!call && (shut || two(h, end) || inv && m[4] && /\d$/.test(m[0]) || odd[end] - odd[from] > 0 || (/\d$/.test(m[2]) && /[\d.]/.test(s[from])))))) continue;
    // (ln² 4! is ((ln 4)²)!, as ln 4! is (ln 4)!, and ln²(x)^3 the third power of the square: they would be of the exponent)
    const more = n !== '' && MORE.test(s.charAt(skip(s, end)));
    starts.set(m.index, { ins: (more ? '(' : '') + name + (call ? '' : '('), to: from });
    ends.set(end, (ends.get(end) || '') + (call ? '' : ')') + (n ? '^(' + n + ')' : '') + (more ? ')' : ''));
  }
  return put(s, starts, ends);
}

// 2e3² → (2e3)²: the engine takes the ² to the 3 (2e3^2 is (2 × 10³)²)
const E_POW = new RegExp('(?<![\\p{L}\\p{N}_.])((?:\\d+(?:\\.\\d*)?|\\.\\d+)[eE][+\\-−]?\\d+)(?=[ \\u00a0]?[' + SUP + '⁺⁻])', 'gu');
// 50%², 50%^2 → (50%)², (50%)^2: the engine takes the power to the % alone (50 · %²). What is before the %: a number, a name, brackets (with
// the name before them), a factorial; not one that is itself an exponent (2^50%²: left as it is)
// ((2.2.1, SL-4) and 20% mod 3, 20% rem 3: the engine left the % out, 20 mod 3, for rem without a word)
const PC_POW = new RegExp('[ \\u00a0]?%(?=[ \\u00a0]*(?:[' + SUP + '⁺⁻]|\\^|!(?!=)|(?:mod|rem|div)(?![\\p{L}\\p{N}_])))', 'gu');
const PART = new RegExp('[^' + SUP + '\\P{L}]|[\\p{Nd}_.\\\\₀-₉]', 'u');
// where the operand that ends at i starts: a number, a name, brackets (with the name before them), its factorials; i itself when there is none, or
// when it is an exponent (2^50%²; in tan²50% mod 6 the number after the ² is one of its own)
function operandStart(s: string, i: number, open: Int32Array): number {
  let a = i;
  while (s.charAt(a - 1) === '!') a--;
  if (s.charAt(a - 1) === ')') { if (open[a - 1] === -1) return i; a = open[a - 1]; }
  while (PART.test(s.charAt(a - 1))) a--;
  // (2e-3%²: a number with a signed exponent)
  if (/\d[eE][+\-−]$/.test(s.slice(Math.max(0, a - 3), a)) && /\d/.test(s.charAt(a))) { a -= 2; while (/[\d.]/.test(s.charAt(a - 1))) a--; }
  return s.charAt(a - 1) === '^' ? i : a;
}
// each hit in brackets with its operand: [where the operand ends, where the bracket closes]
function wrapped(s: string, hits: readonly (readonly [number, number])[], base?: RegExp): string {
  if (!hits.length) return s;
  const open = pairs(s), starts = new Map<number, Put>(), ends = new Map<number, string>();
  for (const [i, end] of hits) {
    let a = operandStart(s, i, open);
    if (a === i) continue;
    const b = base ? base.exec(s.slice(a, i)) : null;
    if (b) a += b.index;
    const st = starts.get(a);
    starts.set(a, { ins: '(' + (st ? st.ins : ''), to: a });
    ends.set(end, ')');
  }
  return put(s, starts, ends);
}
const percents = (s: string): string => wrapped(s, Array.from(s.matchAll(PC_POW), (m) => [m.index, m.index + m[0].length] as const));
// 3²! → (3²)!: the engine takes the factorial to the exponent, 3^(2!); as it is drawn, the square comes first (the owner, 12-22 18:06)
const SUP_FACT = new RegExp('(?<![' + SUP + '⁺⁻])[⁺⁻]?[' + SUP + ']+(?=!(?!=))', 'gu');
const NAME_END = new RegExp(CALL_START + '(?:' + BARE + ')$', 'u');
// (the base of the power: 2x² is 2 · x², 2e3² (2e3)²)
const BASE = /(?:(?<![\p{L}\p{N}_.])(?:\d+(?:\.\d*)?|\.\d+)[eE][+\-−]?\d+|\\?[\p{L}_][\p{L}\p{N}_]*)$/u;
// 5e-1! → (5e-1)!: the engine takes the factorial to the exponent, and leaves its sign out: 5 · 1! (1e1! it reads well)
const E_FACT = /(?<![\p{L}\p{N}_.])((?:\d{1,3}(?:[ \u00a0\u202f\u2009]\d{3})+|\d+(?:\.\d*)?|\.\d+)[eE][+\-−]\d+)(?=!(?!=))/gu;
const factorials = (s: string): string => wrapped(s, Array.from(s.matchAll(SUP_FACT)).filter((m) => !NAME_END.test(s.slice(Math.max(0, m.index - 8), m.index))).map((m) => [m.index, m.index + m[0].length] as const), BASE);
// x 2% → x (2%): a factor before a number with %, with a space or after brackets. The engine took both as one percentage, (2x)%, and A − B% (and + B%)
// followed another rule than for 3×2% (the owner, 12-22 18:06: one rule, A − B% is A × (1 − B%)). Not after a function (ln 2%) or an operator in words
const PC_FACTOR = /(?:([\p{L}\p{Nd}_])[ \u00a0]+|[)\]!⁰¹²³⁴⁵⁶⁷⁸⁹][ \u00a0]*)((?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+\-−]?\d+)?%)(?=[ \u00a0]*(?:$|[+\-−×*·⋅÷/)\]},;=<>≤≥≠]))/gu;
const WORDS = new RegExp('^(?:' + BARE + '|mod|rem|div|cross|to|and|or|xor|nand|nor|not|where)$', 'u');
const factors = (s: string): string => s.replace(PC_FACTOR, (all: string, word: string | undefined, pc: string, at: number) => {
  const w = word === undefined ? '' : wordAt(s, at + word.length);
  return word !== undefined && (w === '' || WORDS.test(w)) ? all : all.slice(0, -pc.length) + '(' + pc + ')';
});

// 2^+x → 2^x, x^+(2) → x^(2): the engine leaves the sign out, and the power with it (2 · x); 2^+3 it reads (the owner, D-121)
const PLUS = /(?:\^|\*\*)[ \u00a0]*\+[ \u00a0]*(?=[\p{L}\d.([{√∛∜\\|#∞])/gu;

const ARC_H = new RegExp(CALL_START + 'arc((?:' + oneOf(CIRCULAR) + ')h)(?![\\p{L}_₀-₉])', 'gu');

/**
 * An expression (its texts in quotes hidden: lex.hideTexts) with the forms that the engine reads as no textbook does written so that it does:
 * the power of a function is on its value (ln²(x), arcsin^2(x), √²(x), as sin²(x)); 5e-2 is one number also right after √ or a name; 2e3² is (2e3)²
 * and 50%² (50%)²; a function without brackets may be the operand of another (ln sin x); log2 8(5) is log₂(8 · 5). Given to itself: the same.
 */
export function readForms(src: string): string {
  const s = String(src || '');
  // (arcsinh(2): the engine has arsinh and asinh, and read arcsin(2 h); so is sinh⁻¹ of the textbook input sent)
  const t = s.replace(ARC_H, 'ar$1');
  if (!NEEDS.test(t)) return t;
  return subtracts(percentArgs(factors(factorials(percents(joined(calls(parted(spaced(apart(bars(t))).replace(PLUS, '^')).replace(E_FACT, '($1)')))))).replace(E_POW, '($1)')));
}

// ln^-1(x), ln⁻¹ x, log₂⁻¹(8), √⁻¹(4): 1/ln(x) or the inverse, eˣ? The engine read ln(−x). Only sin, cos, tan and theirs have the inverse so
const INVERSE = new RegExp('(?:[√∛∜]|' + CALL_START + '(?:log[₀-₉]+|(?!(?:' + oneOf(POWERED_NAMES) + ')(?![\\p{L}_]))(?:' + BARE + '|' + CALLED + ')(?![\\p{L}_₀-₉])))(?=(⁻¹(?![' + SUP + '])|[ \\u00a0]*\\^[ \\u00a0]*(?:[\\-−][ \\u00a0]*1(?![\\d.])|\\([ \\u00a0]*[\\-−][ \\u00a0]*1[ \\u00a0]*\\)))[ \\u00a0]*[\\p{L}\\d(√∛∜.|\\\\#])', 'u');
const INVERSES = new Map([['ln', 'e^x'], ['log10', '10^x'], ['log2', '2^x'], ['exp', 'ln(x)'], ['√', 'x^2'], ['sqrt', 'x^2'], ['∛', 'x^3'], ['cbrt', 'x^3'], ['∜', 'x^4'], ['log₂', '2^x'], ['log₁₀', '10^x']]);
/** The first function with ⁻¹ that can be read in two ways (texts in quotes hidden): as typed, and the two to type instead (inverse '' when it has no plain form); null when there is none. */
export function unclearInverse(s: string): { typed: string; reciprocal: string; inverse: string } | null {
  const m = INVERSE.exec(s);
  return m && { typed: m[0] + m[1].replace(/[ \u00a0]/g, ''), reciprocal: '1/' + m[0] + '(x)', inverse: INVERSES.get(m[0]) || '' };
}

// the factorial of a number that is not whole is a value of the gamma function (the engine leaves factorial(0.5) as it is): 0.5! → gamma(0.5 + 1), and so
// (0.5)!, (5e-1)!. After the name of a function or a root it is of the function's value (as ln 4! is): sin(0.5)! and sin 0.5! → gamma((sin(0.5)) + 1); until
// 2.2.1 sin(0.5!), 0.77 for 0.89
const NUM = '(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+\\-−]?\\d+)?';
const FACT = new RegExp('(?:(?<![\\p{Nd}₀-₉.]|(?<!\\d)0[xX][\\da-fA-F.]*)(' + NUM + ')|(π|pi|e)(?<![\\p{L}_\\\\]\\d*(?:π|pi|e))|\\))([ \\u00a0]*)!(?![!=])', 'gu');
// ((NG-19, 2.2.1) normdist(2, 2%, 2) → normdist(2, (2/100), 2): the engine works a function out by a formula with the text of its values, and x − 2% in it was
// x · 0.98; so in rect_perimeter, sln, trapezoid … (10 of them) and the user's own. Another value with a percentage of its own, sin(1)% or (2%)^2, has "+0" after
// it, which makes it a number too. Not those that take a text (base, code)
const ONLY_PC = new RegExp('^[ \\u00a0]*[+\\-−]?' + NUM + '(?=[ \\u00a0]*%[ \\u00a0]*$)', 'u'), TEXT_CALL = /^(?:base|code|atom|planet)$/;
function percentArgs(s: string): string {
  if (!/[%‰]/.test(s)) return s;
  const many = several(s), starts = new Map<number, Put>(), ends = new Map<number, string>();
  // (at: where the value starts; pc: has it a percentage of its own; rel: a relation is left as it is)
  type Frame = { call: boolean; round: boolean; at: number; pc: boolean; rel: boolean };
  const open: Frame[] = [];
  const done = (f: Frame, end: number): void => {
    if (!f.call || !f.pc || f.rel) return;
    const text = s.slice(f.at, end), m = ONLY_PC.exec(text);
    if (!m) { ends.set(end, '+0'); return; }
    const at = skip(s, f.at);
    starts.set(at, { ins: '(', to: at });
    starts.set(s.indexOf('%', f.at), { ins: '/100)', to: end });
  };
  for (const m of s.matchAll(/[([{)\]},;%‰=<>≤≥≠]/g)) {
    const c = m[0], i = m.index, f = open[open.length - 1];
    if ('([{'.includes(c)) { const w = c === '(' ? wordAt(s, i) : ''; open.push({ call: ownFunction(w) || (many.has(i) && isFunction(w) && !TEXT_CALL.test(w)), round: c === '(' && !isFunction(w), at: i + 1, pc: false, rel: false }); continue; }
    if (!f) continue;
    if (c === '%' || c === '‰') f.pc = true;
    else if (c === ',' || c === ';') { done(f, i); f.at = i + 1; f.pc = f.rel = false; }
    else if (')]}'.includes(c)) { done(f, i); open.pop(); if (f.round && !f.call && f.pc && open.length) open[open.length - 1].pc = true; }
    else f.rel = true;
  }
  if (open.length) done(open[open.length - 1], s.length);
  return put(s, starts, ends);
}
// subtract(5, x) → ((5)-(x)): with an unknown the engine did not find its second value, and diff(subtract(5, x), x) was 0
const SUBTRACT = new RegExp(CALL_START + 'subtract[ \\u00a0]*(?=\\()', 'gu');
function subtracts(s: string): string {
  const heads = new Map(Array.from(s.matchAll(SUBTRACT), (m) => [m.index + m[0].length, m.index] as const));
  if (!heads.size) return s;
  const many = several(s), close = pairs(s), starts = new Map<number, Put>(), open: boolean[] = [];
  for (const m of s.matchAll(/[([{)\]},]/g)) {
    const c = m[0], i = m.index, at = heads.get(i);
    if ('([{'.includes(c)) { const on = at !== undefined && many.has(i) && close[i] !== -1; if (on) starts.set(at!, { ins: '((', to: i + 1 }); open.push(on); continue; }
    if (!open[open.length - 1]) { if (c !== ',') open.pop(); continue; }
    starts.set(i, { ins: c === ',' ? ')-(' : '))', to: i + 1 });
    if (c !== ',') open.pop();
  }
  return put(s, starts, new Map());
}
const LETTERS = /\p{L}[\p{L}\p{Nd}_]*/gu, PART_NUM = new RegExp('(?<![\\p{L}\\p{N}_.])' + NUM, 'gu'), UNDER = /\^[ \u00a0]*\(?[ \u00a0]*[\-−]|⁻/;
// is it whole? 25e-1 is not, 5.0 and 2.5e1 are
function whole(num: string): boolean {
  const m = /^(\d*)(?:\.(\d*))?(?:[eE]([+\-−]?\d+))?$/.exec(num)!, after = m[2] || '';
  const places = after.length - Number((m[3] || '0').replace('−', '-')), n = (m[1] + after).replace(/^0+/, ''); // num-ok: count (places)
  let zeros = 0; // (at the end; not /0*$/, whose time grows with the square of a run of zeros)
  while (n[n.length - 1 - zeros] === '0') zeros++;
  return n === '' || zeros >= places;
}
// Is the value of a text a whole number for sure (true), or not for sure (false: a quotient, a root, a decimal, sin(1), a function of the user's)? null: it is
// not a number (an unknown, a unit, a list …). degrees: ° is of an angle inside a function
const VALUE = new RegExp('^[\\p{L}\\p{Nd}_ \\u00a0.,;[\\]+\\-−×*·⋅÷/^()!%√∛∜⁻' + SUP + ']*$', 'u'), QUOTIENT = /^\(?[ \u00a0]*(\d+)[ \u00a0]*[÷/][ \u00a0]*(\d+)[ \u00a0]*\)?$/;
const isFunction = (n: string): boolean => isBare(n) || isOther(n) || CALL_NAMES.includes(n) || ownFunction(n);
function valueOf(text: string, degrees: boolean): boolean | null {
  const t = degrees ? text.replace(/°/g, '') : text;
  if (t.length > 1000 || !VALUE.test(t)) return null;
  let sure = !/[÷/%√∛∜]/.test(t) && !UNDER.test(t) && t === text;
  for (const m of t.replace(PART_NUM, ' ').matchAll(LETTERS)) {
    const n = (BARE_FIRST.exec(m[0]) || m)[0]; // (sin0.5)
    if (/^(?:π|pi|e)$/.test(n)) sure = false;
    else if (isFunction(n)) sure = sure && isWhole(n) && !ownFunction(n);
    else { let own = false; for (const g of givenNames()) own = own || g === n; if (!own) return null; sure = sure && ownWhole(n); }
  }
  if (!sure) { const q = QUOTIENT.exec(t); return q !== null && BigInt(q[2]) !== 0n && BigInt(q[1]) % BigInt(q[2]) === 0n; }
  return (t.match(PART_NUM) || []).every((n) => whole(n) && !/^\d+\.\d+$/.test(n));
}
// The functions of s with what they take, by where that ends: end → where the outermost one that ends there starts. A factorial right after it is of its value,
// as the engine reads ln 4!, ln 2(3)! and √2√3! (sin(2)(3)! is sin(2) · 3!). x, e, i, π and pi before a name are factors
const WORD = /[√∛∜]|(?<![\p{L}_\\])\p{L}[\p{L}\p{Nd}_]*/gu, BARE_FIRST = new RegExp('^(?:' + BARE + ')(?=\\d)', 'u'), A_POWER = new RegExp('(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')?[ \\u00a0]*', 'uy');
function functionEnds(s: string, close: Int32Array, known = new Map<number, number>()): Map<number, number> {
  const out = new Map<number, number>();
  for (const m of Array.from(s.matchAll(WORD)).reverse()) {
    let at = m.index, w = m[0], name = '';
    for (let f: RegExpExecArray | null = null; ; at += f[0].length, w = w.slice(f[0].length)) {
      name = /^[√∛∜]/.test(w) || isFunction(w) ? w : (BARE_FIRST.exec(w) || [''])[0];
      if (name !== '' || (f = /^(?:[xeiπ]|pi)/.exec(w)) === null || ownWord(s, at)) break;
    }
    if (name === '') continue;
    A_POWER.lastIndex = at + name.length;
    A_POWER.test(s);
    const k = A_POWER.lastIndex, spaced = k !== at + name.length, call = s[k] === '(';
    // (arcsec: the unit; without brackets the other functions take what is after a space, gamma 3)
    const takes = call || /[√∛∜]/.test(name) || (name !== 'arcsec' && (isBare(name) || (spaced && isOther(name))));
    if (!takes || (spaced && INFIX_CALL.test(name))) continue;
    const op = call ? null : operandAt(s, k, close, known), end = call ? close[k] + 1 : Math.max(op ? op[1] : 0, known.get(skip(s, k)) || 0); // (known: ln log (3))
    known.set(at, end || -1);
    if (end) out.set(end, at);
  }
  return out;
}
// ((NG-18, high, 2.2.1) the engine has (x + 1)! for x! in the derivative of x!, digamma(x + 1) · (x + 1)!, without a word; that of gamma(x + 1) is right.
// Where s is differentiated: 1 in the first value of diff( and of what is worked out with it; null: nowhere)
const DIFF = new RegExp(CALL_START + '(?:diff|derivative|extremum|elasticity)[ \\u00a0]*\\(', 'gu'), FACT_CALL = new RegExp(CALL_START + 'factorial[ \\u00a0]*\\(', 'gu');
function derived(s: string): Uint8Array | null {
  const heads = new Set(Array.from(s.matchAll(DIFF), (m) => m.index + m[0].length - 1));
  if (!heads.size) return null;
  const out = new Uint8Array(s.length), open: number[] = []; // (open: 1 in such a value, 0 after its first ",")
  for (let i = 0; i !== s.length; i++) {
    const c = s[i], now = open.length ? open[open.length - 1] : 0;
    out[i] = now ? 1 : 0;
    if (c === '(' || c === '[' || c === '{') open.push(heads.has(i) ? 2 : now ? 1 : 0);
    else if (c === ')' || c === ']' || c === '}') open.pop();
    else if (c === ',' && now === 2) open[open.length - 1] = 0;
  }
  return out;
}
// (h(x) := x!, and diff(h(x), x): the engine differentiates what h stands for, so it is written out where it has a factorial. An h of another h too, a few deep)
const CALL_AT = /(?<![\p{L}\p{M}_\\])(\p{L}[\p{L}\p{N}_]*)[ \u00a0]*\(/gu, FACTORIAL = /!|factorial/;
function bodyOf(n: string): { params: string[]; expr: string } | null {
  const b = ownBody(n);
  if (!b) return null;
  const expr = b.body || b.expr, XYZ = ['x', 'y', 'z'], given = b.sig === undefined ? null : valuesOf(b.sig.replace(/^[^(]*\(|\)\s*$/g, '').replace(/;/g, ','));
  const used = Array.from(expr.matchAll(/\p{L}[\p{L}\p{N}_]*/gu), (m) => m[0]);
  return { params: given === null ? XYZ.filter((p) => used.includes(p)) : b.body ? XYZ.slice(0, given.length) : given, expr };
}
function writtenOut(s: string, zone: (t: string) => Uint8Array | null = derived, wants = FACTORIAL): string {
  let t = s;
  for (let deep = 0; deep !== 8 && t.length < 20000; deep++) {
    const w = zone(t), close = pairs(t), starts = new Map<number, Put>();
    let last = 0;
    for (const m of w ? t.matchAll(CALL_AT) : []) {
      const k = m.index + m[0].length - 1, body = w![m.index] && m.index >= last && close[k] !== -1 ? bodyOf(m[1]) : null;
      if (!body || !(wants.test(body.expr) || Array.from(body.expr.matchAll(CALL_AT)).some((c) => ownBody(c[1]) !== null))) continue;
      const values = valuesOf(t.slice(k + 1, close[k]));
      if (values.length !== body.params.length) continue;
      last = close[k];
      const expr = body.expr.replace(/(?<![\p{L}\p{M}\p{N}_])\\?(\p{L}[\p{L}\p{N}_]*)/gu, (n, p: string) => { const at = body.params.indexOf(p); return at === -1 ? n : '(' + values[at] + ')'; });
      starts.set(m.index, { ins: '(' + expr + ')', to: last + 1 });
    }
    if (!starts.size) return t;
    t = put(t, starts, new Map());
  }
  return t;
}
// the values in the brackets of a call
function valuesOf(s: string): string[] {
  const out: string[] = [];
  let depth = 0, from = 0;
  for (const m of s.matchAll(/[([{)\]},]/g)) { if ('([{'.includes(m[0])) depth++; else if (m[0] !== ',') depth--; else if (depth === 0) { out.push(s.slice(from, m.index).trim()); from = m.index + 1; } }
  return out.concat(s.slice(from).trim());
}
/** 0.5!, (1/2)! and sin(1)! as the gamma function, for the engine. What is whole for sure, 3000! or gcd(4, 6)!, and what has an unknown stay. */
export function gammas(typed: string): string {
  const src = writtenOut(typed);
  // (factorial(x) is x! too)
  const w0 = derived(src), s1 = w0 ? src.replace(FACT_CALL, (m, at: number) => (w0[at] ? 'gamma(1 + ' : m)) : src;
  if (!s1.includes('!')) return s1;
  const s = joined(s1), wrt = w0 && derived(s);
  // [where the value starts, where it ends, after the !]
  const hits = new Map<number, readonly [number, number]>(), brackets: (readonly [number, number])[] = [];
  for (const m of s.matchAll(FACT)) { const end = m.index + m[0].length, e = end - 1 - m[3].length; if (m[1] || m[2]) hits.set(e, [m.index, end]); else brackets.push([e, end]); }
  // (the user's variables: q!, when its value is no whole number)
  for (const n of givenNames()) if (!ownWhole(n)) for (let i = s.indexOf(n); i !== -1; i = s.indexOf(n, i + n.length)) {
    const e = i + n.length, k = skip(s, e);
    if (s[k] === '!' && !/[!=]/.test(s.charAt(k + 1)) && ownWord(s, i) && s[i - 1] !== '\\') hits.set(e, [i, k + 1]);
  }
  // ((NG-18) an unknown: x!, \k!, and y of xy!; it stays where nothing is differentiated)
  if (wrt) for (const m of s.matchAll(/(?:\\\p{L}+|\p{L}(?:_[\p{L}\p{N}]+)?)(?=([ \u00a0]*)!(?![!=]))/gu)) {
    const e = m.index + m[0].length;
    if (m[0].includes('_') || !hits.has(e)) hits.set(e, [m.index, e + m[1].length + 1]);
  }
  const close = pairs(s), starts = new Map<number, Put>(), ends = new Map<number, string>(), of = functionEnds(s, close);
  for (const [e, end] of brackets) if (close[e - 1] !== -1) hits.set(e, [close[e - 1], end]);
  for (const e of of.keys()) { const k = skip(s, e); if (s[k] === '!' && !/[!=]/.test(s.charAt(k + 1))) hits.set(e, [of.get(e)!, k + 1]); }
  for (const [e, [i, end]] of hits) {
    const own = of.has(e), from = own ? of.get(e)! : i, text = s.slice(from, e);
    // (whole(…): a number of any length)
    const number = !own && /^[\d.]/.test(text), sure = number ? whole(text) && !/^\d+\.\d+$/.test(text) : valueOf(text, own);
    if (sure === true || (sure === null && !(wrt && wrt[from]))) continue;
    const run = !own && /[\p{L}_]/u.test(s.charAt(from - 1)); // (x(0.5)!: gamma would run into the name)
    starts.set(from, { ins: (run ? '(' : '') + 'gamma(' + (own ? '(' : ''), to: from }); // (each hit has a start and an end of its own)
    ends.set(e, (own ? ')' : '') + ' + 1)' + (run ? ')' : ''));
    starts.set(e, { ins: '', to: end }); // (the ! itself)
  }
  return put(s, starts, ends);
}
/** The bars of an expression (its texts in quotes hidden) that pair in two ways of another value: as typed, and the two with abs( ) to type instead; null when there are none. */
export function unclearBars(s: string): { typed: string; first: string; second: string } | null {
  const b = barsOf(s);
  return b.unclear ? { typed: s, first: bars(s, b.pairs), second: bars(s, b.other) } : null;
}

// ((NG-27, NG-28, high, 2.2.1) with the angle in degrees the engine gives atan(2) as 63.43, but compares it, and finds its sign, as 1.107 (MathStructure::compare
// works in radians whatever the setting): max(2, atan(2)) was 2, and |2 − atan(2)| the exact form 2 − arctan(2), −61.43 in the next line. Written uncertainty(…, 0)
// it is a number before it is compared, with all the digits asked for; the exact form is lost, so only where something looks at a size or a sign)
const ANGLE = '(?:(?:a|arc)(?:sin|cos|tan|sec|csc|cot)|a(?:rc)?tan2|arg)(?![\\p{L}\\p{N}_])|(?:sin|cos|tan|sec|csc|cot)(?:⁻¹|[ \\u00a0]*\\^[ \\u00a0]*(?:[\\-−]1|\\([\\-−]1\\))(?!\\d))';
const ANGLED = new RegExp(CALL_START + '(?:' + ANGLE + ')|cauchydist', 'u'), ANGLE_HEAD = new RegExp('^(?:' + ANGLE + ')', 'u');
// (what looks at none: + − × ÷, whole powers, the trigonometric functions; every other function and sign may)
const PLAIN = /^(?:a|ar|arc)?(?:sin|cos|tan|sec|csc|cot)h?$/, LOOKS = /[√∛∜|<>≤≥≠!⁻]|(?:\^|\*\*)(?![ \u00a0]*\d+(?![\d.]|[ \u00a0]*\/))/;
// (there a function of an unknown is worked with as it is, not as a number; save( keeps the function of the user as it was written)
const SYMBOLIC = /(?<![\p{L}_\\])(?:diff|derivative|integrate|integral|limit|\p{L}*solve\p{L}*|taylor|extremum|elasticity|laplace|ilaplace|save)[ \u00a0]*\(|∫/u, NAMES = /\\?\p{L}[\p{L}\p{N}_]*/gu;
/** Does a text give an angle: arctan(2), arg(z)? */
export const hasAngle = (s: string): boolean => ANGLED.test(s);
/** An expression for the engine with the angle not in radians: what gives an angle a number where it is compared. angled: is ans (ans2 …) one? */
export function degrees(typed: string, angled: (n: string) => boolean = () => false): string {
  // (f(x) := …: kept as it is written, and written out where it is used)
  if (/^[ \u00a0]*\p{L}[\p{L}\p{N}_]*[ \u00a0]*\([^()]*\)[ \u00a0]*:?=(?!=)/u.test(typed)) return typed;
  const s = withBodies(typed, ANGLED).replace(/(?<![\p{L}_])ans[1-5]?(?![\p{L}\p{N}_])/gu, (n) => (angled(n) ? '\uE001' + n : n));
  if (!ANGLED.test(s) && !s.includes('\uE001')) return typed;
  const out = compared(cauchy(s));
  return out === s ? typed : out.replace(/\uE001/g, '');
}
// the user's functions and variables that have such a name in them written out
function withBodies(typed: string, wants: RegExp): string {
  let s = writtenOut(typed, (t) => new Uint8Array(t.length).fill(1), wants);
  for (let deep = 0; deep !== 8; deep++) {
    const t = s.replace(NAMES, (n, at: number) => { const b = s[at + n.length] === '(' || !ownWord(s, at) ? null : ownBody(n); return b && wants.test(b.expr) ? '(' + b.expr + ')' : n; });
    if (t === s) break;
    s = t;
  }
  return s;
}
// A graph takes the sign of a function of x as it stands, before x is a number: there the whole expression is written for radians, sin((x)*pi/180) and atan(x)*180/pi.
const TRIG = new RegExp(CALL_START + '(?:(?:a|arc)?(?:sin|cos|tan|sec|csc|cot)|a(?:rc)?tan2|arg)(?![\\p{L}])', 'u'), DIRECT = /^(?:sin|cos|tan|sec|csc|cot)(?![\p{L}\p{N}_])/u;
const UNIT = /[°′″∠]|(?<![\p{L}_])(?:rad|radians?|deg|degrees?|gra|grad|gradians?|turns?|arcmin|arcsec)(?![\p{L}_])/u, BY_MODE = /∠|(?<![\p{L}_])(?:ans|deftorad|radtodef|cis)(?![\p{L}_])/u;
/** Expressions of a graph with the angle not in radians, written for radians (turn: the units of half a turn, 180); null: they stay, nothing in them compares an angle. */
export function forRadians(typed: readonly string[], turn: string): string[] | null {
  const all = typed.map((s) => withBodies(s, TRIG));
  if (all.some((s) => BY_MODE.test(s)) || !all.some((s) => looked(s))) return null;
  return all.map((s) => radians(s, turn));
}
function radians(s: string, turn: string): string {
  const known = new Map<number, number>(), close = pairs(s), starts = new Map<number, Put>(), ends = new Map<number, string>();
  functionEnds(s, close, known);
  for (const [a, end] of known) {
    if (end < 1) continue;
    const inverse = ANGLE_HEAD.test(s.slice(a, a + 24)), head = DIRECT.exec(s.slice(a, a + 4));
    if (inverse) { starts.set(a, { ins: '(' + (starts.get(a) || { ins: '' }).ins, to: a }); ends.set(end, '*' + turn + '/pi)' + (ends.get(end) || '')); continue; }
    if (!head) continue;
    A_POWER.lastIndex = a + head[0].length;
    A_POWER.test(s);
    const k = A_POWER.lastIndex;
    if (UNIT.test(s.slice(k, end))) continue;
    starts.set(k, { ins: '((' + (starts.get(k) || { ins: '' }).ins, to: k });
    ends.set(end, (ends.get(end) || '') + ')*pi/' + turn + ')');
  }
  return put(s, starts, ends);
}
/** |X| of a graph, X with rem or frac: the engine takes those for not negative, and drew |(x − 8) rem 1| below 0 (NG-24). */
export function plotted(s: string): string {
  const close = pairs(s), starts = new Map<number, Put>();
  for (const m of s.matchAll(new RegExp(CALL_START + 'abs\\(', 'gu'))) {
    const k = m.index + 3;
    if (close[k] !== -1 && /(?<!\p{L})(?:rem|frac)(?!\p{L})|%/u.test(s.slice(k, close[k]))) { starts.set(m.index, { ins: 'sqrt((', to: k + 1 }); starts.set(close[k], { ins: ')^2)', to: close[k] + 1 }); }
  }
  return starts.size ? put(s, starts, new Map()) : s;
}
// cauchydist(x, a, b, 1), 1/2 + arctan((x − a)/b)/π, had its arctan in degrees: −5.37 for a probability (im(ln(1 + i u)) is arctan u in radians)
function cauchy(s: string): string {
  const close = pairs(s), starts = new Map<number, Put>();
  for (const m of s.matchAll(/cauchydist[ \u00a0]*\(/g)) {
    const k = m.index + m[0].length - 1, v = close[k] === -1 ? [] : valuesOf(s.slice(k + 1, close[k]));
    if (v.length === 4 && v[3] !== '0') starts.set(m.index, { ins: 'if((' + v[3] + ') != 0, im(ln(1 + i*(((' + v[0] + ') - (' + v[1] + '))/(' + v[2] + '))))/pi + 1/2, cauchydist(' + v.slice(0, 3).join(', ') + '))', to: close[k] + 1 });
  }
  return put(s, starts, new Map());
}
// the parts of s that give an angle: [where it starts, where what it takes starts, where it ends], and does what is around them look at a size or a sign?
function angles(s: string): { all: (readonly [number, number, number])[]; looks: boolean } {
  const known = new Map<number, number>(), all: (readonly [number, number, number])[] = [];
  functionEnds(s, pairs(s), known);
  let last = 0, rest = '';
  for (const [a, end] of Array.from(known).sort((x, y) => x[0] - y[0])) {
    const h = a < last || end < 1 ? null : ANGLE_HEAD.exec(s.slice(a, a + 24));
    if (!h) continue;
    all.push([a, a + h[0].length, end]); rest += s.slice(last, a) + '1'; last = end;
  }
  rest += s.slice(last);
  return { all, looks: LOOKS.test(rest) || Array.from(rest.matchAll(NAMES)).some((m) => /^(?:mod|rem)$/.test(m[0]) || (isFunction(m[0]) && !PLAIN.test(m[0]))) };
}
const looked = (s: string): boolean => { const { all, looks } = angles(s); return (looks && all.length > 0) || s.includes('cauchydist') || all.some((p) => looked(s.slice(p[1], p[2]))); };
function compared(s: string): string {
  const { all, looks } = angles(s), known = (text: string): boolean => Array.from(text.matchAll(NAMES)).every((m) => isFunction(m[0]) || /^(?:pi|π|e|i)$/.test(m[0]) || ownWord(text, m.index));
  let o = '', last = 0;
  for (const [a, k, end] of all) {
    const text = s.slice(a, k) + compared(s.slice(k, end));
    o += s.slice(last, a) + (looks && (!SYMBOLIC.test(s) || known(text)) ? 'uncertainty(' + text + ', 0)' : text);
    last = end;
  }
  o += s.slice(last);
  return looks ? o.replace(/\uE001(ans[1-5]?)/g, 'uncertainty($1, 0)') : o;
}
/** What the engine says of such an expression, as it was typed: uncertainty(arctan(2), 0) → arctan(2). */
export function asTyped(s: string): string {
  const close = pairs(s), starts = new Map<number, Put>();
  for (const m of s.matchAll(/uncertainty\(/g)) {
    const end = close[m.index + 11];
    if (/,\s*0$/.test(s.slice(Math.max(0, end - 4), end))) { starts.set(m.index, { ins: '', to: m.index + 12 }); starts.set(s.lastIndexOf(',', end), { ins: '', to: end + 1 }); }
  }
  return starts.size ? put(s, starts, new Map()) : s;
}
