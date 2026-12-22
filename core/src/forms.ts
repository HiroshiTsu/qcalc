// QCalc core: the forms that libqalculate reads as no textbook does, written so that it reads them as one does (2.2.1, C1 to C6 of
// tests/reading, the owner's decision of 12-22 15:1x). The text only: no number is read. One pass from the right, linear, as symbols.ts.
import { CALL_START, CIRCULAR, OTHER_NAMES, POWERED_NAMES, REST_NAMES, isBare, isOther, isPowered, oneOf } from './functions.ts';
import { BARE, type BarPair, POWER, barsOf, operandAt, ownWord, powersEnd } from './symbols.ts';

// a text without any of them is given back as it is (the 800 problems, a number of 200,000 digits)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const NEEDS = new RegExp('[√∛%|' + SUP + '^]|\\*\\*|[\\p{L}\\p{N}_][ \\u00a0]+\\(|\\d[eE][+\\-−]\\d+!|(?:log|round)[xyzeiπ]|(?:' + BARE + '|' + oneOf(REST_NAMES) + ')[ \\u00a0\\d.]', 'u');
// a root sign, or the name of a function (after a letter it is part of a longer name; after a number it is a factor: 2ln x), and the power
// right after it: ln², ln⁻², or after ^ a number, a letter or simple brackets (sin^2 x, sin^n(1), sin^(n+1) x; the owner's decision of 12-22 16:15:
// (sin x)²). Not a name that goes on with a number and its bracket: atan2(5e-1, 2) is a function of its own (it was atan(2(5e-1, 2))), and so is a
// log3(x) of the user's; the others (ln2(3)) the engine reads by itself
// (right after x, e, i or π too: CALL_START, BG-1)
// (the other functions, gamma²(5), max^2(1, 2), only with their brackets; before the others: atan2²(1, 2) is of atan2)
const CALLED = '(?:' + oneOf(OTHER_NAMES) + ')(?=(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')[ \\u00a0]*\\()';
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
// brackets with more than one value (sin (x) y is another question), and not an operator in words between two values (5 xor (2, 3))
const SPACED = /(?<![\p{L}\p{M}_\\])(?!(?:(?<![+\-−×*·⋅/÷^([{,;=][ \u00a0]*|^[ \u00a0]*)(?:mod|rem|div|xor|nand|nor|dot|cross|hadamard)|and|or|not|to|where)[ \u00a0])[\p{L}_][\p{L}\p{Nd}_]*([ \u00a0]+)\(/gu;
function spaced(s: string): string {
  const hits = Array.from(s.matchAll(SPACED));
  if (!hits.length) return s;
  const close = pairs(s), starts = new Map<number, Put>();
  const comma = new Set<number>(), open: number[] = []; // (comma: the brackets with a "," of their own)
  for (const m of s.matchAll(/[([{)\]},]/g)) { if ('([{'.includes(m[0])) open.push(m.index); else if (m[0] !== ',') open.pop(); else if (open.length) comma.add(open[open.length - 1]); }
  for (const m of hits) { const b = m.index + m[0].length - 1; if (close[b] !== -1 && comma.has(b)) starts.set(b - m[1].length, { ins: '', to: b }); }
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

/** ln²(x) → ln(x)^(2); √5e-2 → √(5e-2); ln sin x → ln(sin x); log2 8(5) → log2(8(5)). */
function calls(s: string): string {
  const heads = Array.from(s.matchAll(HEAD)).filter((m) => !/[xeiπz]/.test(s.charAt(m.index - 1)) || !ownWord(s, m.index));
  if (!heads.length) return s;
  const close = pairs(s), known = new Map<number, number>(), starts = new Map<number, Put>(), ends = new Map<number, string>();
  const two = taken(s, heads), next = heads.map((m) => skip(s, m.index + m[0].length));
  // (odd[i]: how many of the forms above, and of the names without brackets, start before i: whether an operand holds one is a subtraction)
  const odd = new Int32Array(s.length + 1);
  for (const m of s.matchAll(ODD)) odd[m.index + 1]++;
  heads.forEach((m, h) => { if (m[2] && s[next[h]] !== '(') odd[m.index + 1]++; });
  for (let i = 0; i !== s.length; i++) odd[i + 1] += odd[i];
  for (let h = heads.length - 1; h >= 0; h--) {
    const m = heads[h], k = next[h], p = (m[3] ? digits(m[3]) : (m[4] || '').replace(/^\(|\)$/g, '')).trim();
    // (sin^-1 and sin⁻¹ are the inverse: written as typed)
    const inv = /^[\-−][ \u00a0]*1$/.test(p), n = inv ? '' : p, name = inv ? m[0] : m[1] || m[2];
    const call = s[k] === '(', pow = n !== '' && !(isPowered(m[2]) && (m[3] ? n.charAt(0) !== '-' : call && /\^\d/.test(m[0])));
    let from = k, end = -1;
    if (call) end = close[k] === -1 ? -1 : close[k] + 1;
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
const PC_POW = new RegExp('[ \\u00a0]?%(?=[ \\u00a0]*(?:[' + SUP + '⁺⁻]|\\^|(?:mod|rem|div)(?![\\p{L}\\p{N}_])))', 'gu');
const EXPONENT = new RegExp('[\\^' + SUP + ']', 'u');
const PART = new RegExp('[^' + SUP + '\\P{L}]|[\\p{Nd}_.\\\\₀-₉]', 'u');
// where the operand that ends at i starts: a number, a name, brackets (with the name before them), its factorials; i itself when there is none, or
// when it is an exponent
function operandStart(s: string, i: number, open: Int32Array): number {
  let a = i;
  while (s.charAt(a - 1) === '!') a--;
  if (s.charAt(a - 1) === ')') { if (open[a - 1] === -1) return i; a = open[a - 1]; }
  while (PART.test(s.charAt(a - 1))) a--;
  // (2e-3%²: a number with a signed exponent)
  if (/\d[eE][+\-−]$/.test(s.slice(Math.max(0, a - 3), a)) && /\d/.test(s.charAt(a))) { a -= 2; while (/[\d.]/.test(s.charAt(a - 1))) a--; }
  return EXPONENT.test(s.charAt(a - 1)) ? i : a;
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
const E_FACT = /(?<![\p{L}\p{N}_.])((?:\d+(?:\.\d*)?|\.\d+)[eE][+\-−]\d+)(?=!(?!=))/gu;
const factorials = (s: string): string => wrapped(s, Array.from(s.matchAll(SUP_FACT)).filter((m) => !NAME_END.test(s.slice(Math.max(0, m.index - 8), m.index))).map((m) => [m.index, m.index + m[0].length] as const), BASE);
// x 2% → x (2%): a factor before a number with %, with a space or after brackets. The engine took both as one percentage, (2x)%, and A − B% (and + B%)
// followed another rule than for 3×2% (the owner, 12-22 18:06: one rule, A − B% is A × (1 − B%)). Not after a function (ln 2%) or an operator in words
const PC_FACTOR = /(?:([\p{L}_][\p{L}\p{N}_]*)[ \u00a0]+|[)\]!⁰¹²³⁴⁵⁶⁷⁸⁹][ \u00a0]*)((?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+\-−]?\d+)?%)(?=[ \u00a0]*(?:$|[+\-−×*·⋅÷/)\]},;=<>≤≥≠]))/gu;
const WORDS = new RegExp('^(?:' + BARE + '|mod|rem|to|and|or|xor|nand|nor|not|where)$', 'u');
const factors = (s: string): string => s.replace(PC_FACTOR, (all: string, name: string | undefined, pc: string) => (name && WORDS.test(name) ? all : all.slice(0, -pc.length) + '(' + pc + ')'));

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
  return factors(factorials(percents(calls(parted(spaced(bars(t)).replace(PLUS, '^')).replace(E_FACT, '($1)'))))).replace(E_POW, '($1)');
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
const FACT = new RegExp('(?:(?<![\\p{Nd}₀-₉.]|(?<!\\d)0[xX][\\da-fA-F.]*)(' + NUM + ')|\\))!(?![!=])', 'gu');
const OWNER = new RegExp('(?:[√∛]|(?<![\\p{L}_\\\\])(\\p{L}[\\p{L}\\p{N}_]*?))(?:⁻?[' + SUP + ']+|\\^[ \\u00a0]*' + POWER + ')?[ \\u00a0]*$', 'u');
// (in brackets: numbers and functions of them, one of them not whole: (0.5)!, (5*10^(-1))!, ((sin(0.5))^(2))!; not (x + 0.5)!, nor (3)!)
const LETTERS = /\p{L}[\p{L}\p{N}_]*/gu, PART_NUM = new RegExp('(?<![\\p{L}\\p{N}_.])' + NUM, 'gu'), UNDER = /\^[ \u00a0]*\(?[ \u00a0]*[\-−]|⁻/;
// is it whole? 25e-1 is not, 5.0 and 2.5e1 are
function whole(num: string): boolean {
  const m = /^(\d*)(?:\.(\d*))?(?:[eE]([+\-−]?\d+))?$/.exec(num)!, after = m[2] || '';
  const places = after.length - Number((m[3] || '0').replace('−', '-')), n = (m[1] + after).replace(/^0+/, ''); // num-ok: count (places)
  let zeros = 0; // (at the end; not /0*$/, whose time grows with the square of a run of zeros)
  while (n[n.length - 1 - zeros] === '0') zeros++;
  return n === '' || zeros >= places;
}
const isValue = (name: string): boolean => name === 'π' || name === 'pi' || name === 'e' || isBare(name) || isOther(name);
function partial(inner: string): boolean {
  if (inner.length > 200 || inner.includes('∞') || (inner.replace(PART_NUM, ' ').match(LETTERS) || []).some((w) => !isValue(w))) return false;
  return UNDER.test(inner) || (inner.match(PART_NUM) || []).some((n) => !whole(n) || /^\d+\.\d+$/.test(n));
}
/** 0.5! and sin(0.5)! as the gamma function, for the engine. */
export function gammas(s: string): string {
  if (!s.includes('!')) return s;
  const hits = Array.from(s.matchAll(FACT)), open = hits.length ? pairs(s) : null, starts = new Map<number, Put>(), ends = new Map<number, string>();
  for (const m of hits) {
    const num = m[1], end = m.index + m[0].length - 1, at = num ? m.index : open![end - 1];
    if (at === -1 || (num ? whole(num) && !/^\d+\.\d+$/.test(num) : !partial(s.slice(at + 1, end - 1)))) continue;
    const f = OWNER.exec(s.slice(Math.max(0, at - 60), at)), own = f && (!f[1] || isBare(f[1]) || (!num && isOther(f[1]))), from = own ? at - f[0].length : at;
    const st = starts.get(from);
    starts.set(from, { ins: 'gamma(' + (own ? '(' : '') + (st ? st.ins : ''), to: from });
    ends.set(end, (own ? ')' : '') + ' + 1)');
    starts.set(end, { ins: '', to: end + 1 }); // (the ! itself)
  }
  return put(s, starts, ends);
}
/** The bars of an expression (its texts in quotes hidden) that pair in two ways of another value: as typed, and the two with abs( ) to type instead; null when there are none. */
export function unclearBars(s: string): { typed: string; first: string; second: string } | null {
  const b = barsOf(s);
  return b.unclear ? { typed: s, first: bars(s, b.pairs), second: bars(s, b.other) } : null;
}
