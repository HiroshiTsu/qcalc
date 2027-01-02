// QCalc core: what the page asks about an expression before and after it is worked out (2.2.1, S5 of handoff/plan/one-parser-221.md): which calls are in it and
// with what, whether decimals are typed, what is worth a notice. From its tree; until then from its text, by patterns that a space or a missing bracket got past.
import { own } from './symbols.ts';
import { outsideTexts } from './lex.ts';
import { UNREAD, parse, parts, properFraction, withTo, whereGives, wordForName, type Tree } from './tree.ts';
import { variables, bare, withOwn, hasZero } from './write.ts';
import { CIRCULAR, isBare, takingOf } from './functions.ts';
import { measureOf } from './measures.ts';
import { unitOf } from './spellings.ts';
import { decIs, parseDec } from './numbers.ts';
import { hasOwnSpread, pmRight, withoutGiven } from './engine.ts';
import { inWord } from './vars.ts';
import { sameText } from './typed.ts';
import { has, defines, isName, nameWords } from './names.ts';

/** A call in the expression: its values as the engine orders them (f, from, to, variable), as typed ('undefined', a letter: put in by the engine's rules). whole: it is all
 * of the expression; first: the expression begins with it; closed: ∫ and lim without limits typed have none. text: the call as typed. */
export type Call = { readonly name: string; readonly args: readonly string[]; readonly trees: readonly Tree[]; readonly typed: number; readonly whole: boolean; readonly first: boolean; readonly text: string; readonly inverse: boolean; readonly bare: boolean; readonly named: string };
type Asked = { readonly tree: Tree; readonly calls: readonly Call[]; readonly names: ReadonlySet<string>; readonly decimal: boolean };

const lead = (n: Tree): Tree => { const x = bare(n); return x.k === 'prod' ? lead(x.x[0].v) : x.k === 'sum' && x.x[0].sign === '+' ? lead(x.x[0].v) : x.k === 'pow' ? lead(x.base) : x.k === 'post' || x.k === 'to' || x.k === 'where' ? lead(x.x) : x.k === 'rel' ? lead(x.l) : x; };
let of: ReturnType<typeof parse> | null = null, kept: Asked | null = null;
/** What is in the expression; null: it is not read. */
export function asked(t: string): Asked | null {
  // (read again when a name or a function of the user that it was read with is another now: parse gives the same tree only when none is)
  const tree = parse(t);
  if (tree === of) return kept;
  const calls: Call[] = [], names = new Set<string>();
  of = tree; kept = null;
  if (tree.k === 'other' || tree.k === 'refused') return null;
  let decimal = false;
  const all = bare(tree), first = lead(tree);
  (function look(n: Tree): void {
    if (n.k === 'num') decimal = decimal || /\./.test(n.text);
    if (n.k === 'name') names.add(n.name);
    if (n.k === 'call') {
      const trees = variables(n.name, n.args, undefined, n.sure);
      calls.push({ name: n.name, trees, args: trees.map((x) => (x.b > x.a ? t.slice(x.a, x.b) : x.k === 'name' ? x.name : '')), typed: n.args.length, whole: n === all, first: n === first, text: t.slice(n.a, n.b), inverse: !!n.inverse, bare: n.bare, named: (/^[\p{L}\p{Nd}_₀-₉]+/u.exec(t.slice(n.a, n.b)) || [''])[0] });
    }
    parts(n).forEach(look);
  })(tree);
  kept = { tree, calls, names, decimal };
  return kept;
}
/** An integral with one limit alone, integrate(x^2, 0): the limit was left out without a word, x³/3 + C, and ∫(x, x²) drawn as an integral by x² (2.3.2): what is typed and its two ways, without the limit and with the other; null: none. */
export function oneLimit(t: string): readonly [string, string, string] | null {
  const c = calls(t, 'integrate').find((x) => x.typed === 2 && !x.bare && /^(?:num|neg|pow|prod|sum|group|call|post)$/.test(x.trees[1] ? x.trees[1].k : '') && x.trees.length === 2);
  if (!c || !c.text.endsWith(')')) return null;
  const head = c.text.slice(0, c.text.indexOf('(') + 1) + c.args[0];
  return [c.text, head + ')', head + ', ' + c.args[1] + ', □)'];
}
const INFINITE = new Set(['∞', 'inf', 'infinity']);
const within = (n: Tree, is: (x: Tree) => boolean): boolean => is(n) || parts(n).some((x) => within(x, is));
const infinite = (n: Tree | undefined): boolean => !!n && within(n, (x) => x.k === 'name' && INFINITE.has(x.name));
const letters = (n: Tree): boolean => within(n, (x) => (x.k === 'name' && !/^(?:∞|inf|infinity|π|pi|e)$/.test(x.name)) || x.k === 'call');
/** Is one of these called in it? */
export const calls = (t: string, ...names: readonly string[]): readonly Call[] => { const a = asked(t); return a ? a.calls.filter((c) => names.includes(c.name)) : []; };
/** Is a value with its uncertainty in it: a ± b, or as it is written to the engine for 9 ± 1% (uncertainty(9, 1/100))? Its ± is what was asked, no digits lost (NG-509). */
export const unsure = (t: string): boolean => t.includes('±') || calls(t, 'uncertainty', 'interval').length > 0;
const PARTS: Readonly<Record<string, string>> = Object.freeze({ percent: '(1/100)', permille: '(1/1000)', permyriad: '(1/10000)' });
/**
 * Is a ± of its own in what an expression uses, so that the ± of its answer is the answer: typed in it (unsure), of a line it uses (sent: as it goes to the engine, value.ownSpread), or
 * of a name of the user's (a := 4.5±2.3, f(x) := x (2±0.1)). a := #1 of an approximate line has a ± too: how far its digits are right, 10 of them or more (NG-234)
 */
export const spread = (t: string, sent = ''): boolean => {
  if (unsure(t) || hasOwnSpread(sent)) return true;
  const x = t.replace(/^[^:"]*:=/, ''), own = withOwn(x).slice(x.length); // (w := 2h30' is no value of the w before it, 5 ± 1)
  return hasOwnSpread(own) || /(?<![\p{L}\p{N}_])interval\(/u.test(own) || (own.includes('±') && (pmRight(own) < 10 || /[^\d]±|±\D/.test(own))); // ((12 m)±(1 m) too: 3a had no answer after a := 12 m ± 1 m, ER-1)
};
/** The same of what is shown of an expression, for its answer: an approximate value of the memory put into the field has the width that the page gave it, and its answer none (MK-2). */
export const spreadShown = (t: string, sent = ''): boolean => spread(t.includes('±') ? withoutGiven(t) : t, sent);
/**
 * An expression of the engine with what is done to all of it apart: ['', '3*km', ' to m'], ['expand ', '(x+1)^2', '']. What is put around it goes inside: "to" is read only at
 * the end and "expand" only at the beginning. (0) + (3 km to m) was refused, so that M+ added nothing, and in (0) + (expand (x+1)^2) the word was letters (NG-327).
 */
export function converted(t: string): readonly [string, string, string] {
  // (3 percent added to 5 is 5.03, as 3% is; the engine took it as 3 % of the 5, and of nothing, 0. 100 − 20 percent stays: there it is 20 % of the 100, 80, and M+ kept 99.8, NG-341)
  const n = parse(t), at: [number, number][] = [];
  const look = (x: Tree, after: boolean): void => {
    if (x.k === 'name' && has(PARTS, x.name)) { if (!after) at.push([x.a, x.b]); } else if (x.k === 'sum') x.x.forEach((q, i) => look(q.v, i > 0));
    else for (const p of parts(x)) look(p, after && (x.k === 'prod' || x.k === 'group' || x.k === 'neg'));
  };
  if (n.k !== 'other' && n.k !== 'refused') look(n, false);
  const number = (e: string, from = 0): string => at.filter(([, b]) => b <= from + e.length).reverse().reduce((s, [a, b]) => s.slice(0, a - from) + PARTS[s.slice(a - from, b - from)] + s.slice(b - from), e);
  if (n.k !== 'to') return ['', number(t), ''];
  const first = (/^expand +/.exec(t) || [''])[0], to = first ? n.to.replace(/^expand(?: to )?/, '') : n.to, s = t.slice(first.length).trimEnd(), k = to ? s.lastIndexOf(' to ', s.length - to.length) : s.length;
  return k > 0 ? [first, number(s.slice(0, k), first.length), s.slice(k)] : ['', t, ''];
}
/** The expression without the base its answer is written in: 0.1 to hex is 0.1, and its value is exact though what is shown is ≈ (#1 × 3 was "no digit is sure"). */
export function unbased(t: string): string {
  const n = parse(t);
  return n.k === 'to' && /^(?:hex\w*|bin\w*|oct\w*|duo\w*|base[ \u00a0]*\d+)$/i.test(n.to.trim()) ? converted(t)[1] : t;
}
/** Can the C of its answer be the constant of an integral: is there an integral without limits, or a differential equation, in it or in a function of the user's that it uses?
 * Else a C is coulombs: 4/3 C as #n × 3 V was 4C V, not 4 J (NG-738). */
export function constantIn(t: string): boolean {
  const word = /∫|integra|(?:^|[^\p{L}])de?solve/iu, a = word.test(t) ? asked(t) : null;
  if (word.test(t) && (!a || a.calls.some((c) => /^de?solve$/.test(c.name) || (c.name === 'integrate' && (c.args.length < 3 || c.args[1] === 'undefined'))))) return true;
  return word.test(withOwn(t).slice(t.length));
}
/** The value of a definition of one name, as = answers it: 3 of x = 3 and x := 3, whether x has a value already or not (M+ had asked whether x is 3, and added 1, NG-566). '': no such
 * definition (x = 2x + 1, xy = 6, x == 3, f(x) := 2x). */
export function definedAs(t: string): string {
  const h = defines(t), all = h && h.args === null && h.body.trim() ? parse(t) : null, n = all && (all.k === 'to' || all.k === 'where') ? all.x : all; // (d = 5 km to m, v = 2x where x = 3: NG-167)
  return h && n && ((n.k === 'rel' && n.op === '=' && n.l.k === 'name' && !uses(h.body, h.name)) || n.k === 'define') ? h.body.trim() : '';
}
/** What a function that is defined answers: its body as it was typed; '': no such line. The engine answers "\\x^2" to f(t) := t², its own text with its names (NG-584), '5' to f(x) := 5 and a date, "−0001-03-01", to f(x) := 1/3 (FD-E4). */
export function bodyShown(t: string, answer: unknown): string {
  const h = /^["']/.test(String(answer)) ? defines(t) : null;
  return h && h.args !== null ? h.body.trim() : '';
}
/** The integral that all of the expression is, or that it begins with: f, its variable, and its limits (definite). */
export function integral(t: string, first = false): { readonly f: string; readonly v: string; readonly from: string; readonly to: string; readonly definite: boolean; readonly text: string } | null {
  const c = calls(t, 'integrate').find((x) => (first ? x.first : x.whole));
  return c ? { f: c.args[0], v: c.args[3] || 'x', from: c.args[1] || '', to: c.args[2] || '', definite: c.args.length > 2 && c.args[1] !== 'undefined', text: c.text } : null;
}
// ln(sin …), ln(cos …), ln(1 ± …)/v in a definite integral: the forms the rules of cas.js work out
function ruled(c: Call): boolean {
  if (c.name !== 'integrate' || c.trees.length < 3 || c.args[1] === 'undefined') return false;
  const v = c.trees[3] && c.trees[3].k === 'name' ? c.trees[3].name : 'x', isV = (x: Tree): boolean => { const y = bare(x); return y.k === 'name' && y.name === v; };
  const ln1 = (x: Tree): boolean => { const y = bare(x), a = y.k === 'prod' ? ln1(y.x[y.x.length - 1].v) : y.k === 'call' && y.name === 'ln' && bare(y.args[0]); return typeof a === 'boolean' ? a : a.k === 'sum' && a.x[0].v.k === 'num' && a.x[0].v.text === '1' && a.x[0].sign === '+' && within(a, isV); };
  return within(c.trees[0], (x) => {
    if (x.k === 'call' && x.name === 'ln') { const s = lead(x.args[0]); if (s.k === 'call' && (s.name === 'sin' || s.name === 'cos') && !s.inverse) return true; }
    return x.k === 'prod' && x.x.some((q, i) => q.op === '/' && isV(q.v) && ln1(x.x[i - 1].v));
  });
}
/** Who works it out: only Giac (one of the names only), Giac first (a limit that is ∞, a sum up to a letter), its rules, Giac when the engine leaves it; null: the engine alone. */
export function giacKind(t: string, only: readonly string[]): 'only' | 'first' | 'rule' | 'fallback' | null {
  const c = (asked(t) || { calls: [] as readonly Call[] }).calls;
  if (c.some((x) => only.includes(x.name))) return 'only';
  if (c.some((x) => x.trees.length > 2 && ((x.name === 'integrate' && (infinite(x.trees[1]) || infinite(x.trees[2]))) || (x.name === 'sum' && (infinite(x.trees[2]) || letters(x.trees[2])))))) return 'first';
  if (c.some(ruled)) return 'rule';
  return c.some((x) => /^(?:integrate|limit|sum|product|solve|dsolve)$/.test(x.name)) ? 'fallback' : null;
}
/**
 * (D-196) Is t whole numbers divided, and nothing else, whose decimal has no end and which is below one: 1 ÷ 3, 5/7, −1/3? The engine leaves out an exact form that is what was typed, so the fraction of these
 * alone was not told: 2/6 is 1/3 ≈ 0.333…, 1/3 was 0.333…. Not 1/4 (it ends), 1.0 ÷ 3 (typed as a decimal), 10/3 (told as 3 + 1/3).
 */
export function endless(t: string): boolean {
  if (t.length > 200 || !/[/÷∕:]/.test(t)) return false; // regex-ok: is there a division at all
  const a = asked(t), ratio = (n: Tree): readonly [bigint, bigint] | null => {
    if (n.k === 'num') return /^\d+$/.test(n.text) ? [BigInt(n.text), 1n] : null;
    if (n.k === 'group' || n.k === 'neg') return ratio(n.x); // (without its sign: it has nothing to say about the end, nor about below one)
    if (n.k !== 'prod') return null;
    let p = 1n, q = 1n;
    for (const f of n.x) { const r = ratio(f.v); if (!r) return null; if (f.op === '/') { p *= r[1]; q *= r[0]; } else { p *= r[0]; q *= r[1]; } }
    return [p, q];
  }, r = a ? ratio(a.tree) : null;
  if (!r) return false;
  const gcd = (x: bigint, y: bigint): bigint => (y ? gcd(y, x % y) : x), p = r[0];
  let q = r[1];
  if (p >= q) return false; // (n/0 too)
  q /= gcd(p, q); // (0/n: 1)
  for (const d of [2n, 5n]) while (q % d === 0n) q /= d;
  return q !== 1n;
}
/**
 * (2.5.0, K-5) The answer of an expression typed with a decimal or a percentage, by its decimal alone where that is the whole value: 1980 + 8% was = 2138 + 2/5 = 2138.4. A decimal without an end keeps its exact form (8%/3 = 2/75 ≈ 0.02666…), and so does what was typed as a fraction
 * (1/3 + 1/4). shown: the answer as it is written on the screen, "= 2138 + 2/5 = 2138.4" or "x = 7/200 = 0.035", with the signs of any language.
 */
export function decimalOnly(typed: string, shown: string): string {
  const m = /^((?:= )?[^=≈"]*=) ([^=≈"]*\d\)?\s*\/\s*\(?\d[^=≈"]*) = ([^=≈"√π]+)$/.exec(shown);
  if (!m || /\/\s*\(?\d| or /.test(m[3]!)) return shown;
  const a = asked(typed);
  return /[%‰‱]|\d[eEᴇ][−-]\d|(?<![\p{L}\p{N}_])per(?:cent|mille)(?![\p{L}\p{N}_])/u.test(outsideTexts(typed)) || (!!a && a.decimal) ? m[1] + ' ' + m[3]! : shown;
}
const AFTER_ROOT = /[\p{L}\p{N}_.,(^!%‰‱°′″'"√∛²³¹⁰⁴-⁹⁻]/u;
/**
 * (2.5.0, K-6) An expression as a line of the history shows it, whatever was typed: one space on each side of the + − × ÷ and = between two values (1/3+1/4: 1/3 + 1/4), none in an exponent, and √(2) as √2 where one number or one name is under the root and nothing after it could be
 * taken for a part of it. Only the signs are touched: a sign before a number, a date, a text in quotes and the / of a unit stay as they are, and so does what is not read (null of asked). It is read as what was typed: 100÷5 km is 20 km and 100 ÷ 5 km is 20 1/km, so where the
 * spaces would say something else, × and ÷ stand as typed.
 */
export function laidOut(t: string): string {
  // (plain sums and products of numbers, the most of a history, without reading them: a third of the time)
  if (/^\d[\d.]*(?: ?[+*×÷] ?\d[\d.]*)+$/.test(t)) return t.replace(/ ?([+*×÷]) ?/g, (_x, o: string) => (o === '*' ? ' × ' : ' ' + o + ' '));
  const all = t.length > 600 || !/[+−*×÷=<>≤≥≠√∛-]|[sc]b?q?rt/.test(t) ? null : asked(t);
  if (!all) return t;
  const s = laid(t, all.tree, false);
  if (s === t || !/[\p{L}\p{Sc}°%'"]/u.test(t) || sameText(t, s)) return s; // (numbers alone: no space changes them)
  const u = laid(t, all.tree, true);
  return sameText(t, u) ? u : t;
}
function laid(t: string, tree: Tree, asTyped: boolean): string {
  const puts: { a: number; b: number; by: string }[] = [];
  const sign = (a: number, b: number, tight: boolean, keep: boolean): void => {
    const m = /^\s*([+−*×÷-]|[=<>≤≥≠]|:=|<=|>=|!=)\s*$/.exec(t.slice(a, b));
    if (m) { const s = m[1] === '-' ? '−' : m[1] === '*' ? '×' : m[1]!; puts.push({ a, b, by: keep ? m[0].replace(m[1]!, s) : tight ? s : ' ' + s + ' ' }); }
  };
  (function look(n: Tree, tight: boolean): void {
    if (n.k === 'sum' || n.k === 'prod') for (let i = 1; i < n.x.length; i++) sign(n.x[i - 1]!.v.b, n.x[i]!.v.a, tight, asTyped && n.k === 'prod');
    if (n.k === 'rel') sign(n.l.b, n.r.a, tight, false);
    if (n.k === 'define') { const m = /\s*:=\s*$/.exec(t.slice(n.a, n.x.a)); if (m) sign(n.a + m.index, n.x.a, tight, false); }
    const lone = n.k === 'neg' ? n.x.a : n.k === 'sum' ? n.x[0]!.v.a : n.a;
    if (t.slice(n.a, lone).trim() === '-') puts.push({ a: n.a, b: lone, by: '−' });
    const x = n.k === 'call' ? n.args[0] : null; // (which call it is, and that this is all of it, the text before and after x says)
    if (x && (x.k === 'num' || (x.k === 'name' && !x.quoted)) && /^(?:sqrt|cbrt|√|∛)\s*\(\s*$/.test(t.slice(n.a, x.a)) && /^\s*\)$/.test(t.slice(x.b, n.b)) && !AFTER_ROOT.test(t.charAt(n.b)) && !/^\s*[\d±]/.test(t.slice(n.b))) // (√(2) 345: √2 345 is √2345; √(4)±1)
      puts.push({ a: n.a, b: x.a, by: /^[s√]/.test(t.slice(n.a)) ? '√' : '∛' }, { a: x.b, b: n.b, by: '' });
    if (n.k === 'pow') { look(n.base, tight); look(n.exp, true); } else parts(n).forEach((p) => look(p, tight));
  })(tree, false);
  let out = '', at = 0;
  for (const p of puts.sort((x, y) => x.a - y.a)) { if (p.a < at) return t; out += t.slice(at, p.a) + p.by; at = p.b; }
  return out + t.slice(at);
}
/** Is the name v in it (i, a letter)? */
export const uses = (t: string, v: string): boolean => { const a = asked(t); return !!a && a.names.has(v); };
/** Does it work on the bits: & | xor ~ << >> shift()? */
export const bitwise = (t: string): boolean => { const a = asked(t); return !!a && within(a.tree, (x) => x.k === 'bits' || (x.k === 'logic' && /^(?:[&|]|xor)$/.test(x.op)) || (x.k === 'not' && x.op === '~') || (x.k === 'call' && /^(?:shift|xor|bit)/.test(x.name))); };
/** The letters that stand in it as they are, alone or run on with x, y, z, θ and π only (ax, xa, xsina: a; NG-839), not the variable of a sum or an integral, not a function's (a before a
 * bracket), with their places: for the sliders. A word that is a unit stays it (Mx, the maxwell). Two others together (ab, sen, tg) are a word: a function that is not known is said, not drawn as a product. */
export function lettersAt(t: string): { readonly name: string; readonly a: number; readonly b: number }[] {
  const s = asked(t), out: { name: string; a: number; b: number }[] = [], seen = new Set<number>();
  if (s) (function look(n: Tree): void {
    if (n.k === 'name' && n.as === 'word' && t.slice(n.a, n.b) === n.name && t[n.a - 1] !== '\\' && !seen.has(n.a)) {
      seen.add(n.a);
      const other = new Set(Array.from(n.name).filter((c) => !'xyzθπ'.includes(c)));
      // (before a bracket: the name of a function, one letter by itself in the tree)
      if (other.size < 2 && !/^\s*\(/.test(t.slice(n.b))) for (const name of new Set(n.name)) if (/[a-zA-Z]/.test(name)) for (const at of inWord(n.name, name, t[n.b] || '')) out.push({ name, a: n.a + at, b: n.a + at + 1 });
    }
    (n.k === 'call' ? variables(n.name, n.args, undefined, n.sure) : parts(n)).forEach(look);
  })(s.tree);
  return out.sort((x, y) => x.a - y.a);
}
/** The unknown of an equation that is all of t (x² + 2x + 5 = 0), with whether it is solved (x = 2); null: anything else (5 = 6, two unknowns, an inequality, a definition). */
function equation(t: string): { readonly unknown: string; readonly solved: boolean } | null {
  const a = asked(t), n = a && bare(a.tree), of = new Set<string>();
  if (!n || n.k !== 'rel' || n.op !== '=') return null;
  // (x, y and z without a value of the user's are words that the engine knows)
  const isUnknown = (x: Tree): boolean => x.k === 'name' && (x.as === 'unknown' || (x.as === 'word' && /^[xyz]$/.test(x.name)));
  within(n, (x) => { if (x.k === 'name' && isUnknown(x)) of.add(x.name); return false; });
  return of.size === 1 ? { unknown: Array.from(of)[0]!, solved: isUnknown(bare(n.l)) && !within(n.r, isUnknown) } : null;
}
/** An equation that has no real solution (the answer is false) or that the engine left as it is: why, and the expression that has more to say (its complex solutions, or Giac's). null: solved, or no equation. */
export function unsolved(t: string, result: string): { readonly why: 'none' | 'left'; readonly ask: string } | null {
  const eq = result === 'false' || (/ [=≈] /.test(result) && !/ or /.test(result)) ? equation(t) : null;
  if (!eq) return null;
  const left = result === 'false' ? null : equation(result.replace(/^≈ /, '').replace(' ≈ ', ' = '));
  return result === 'false' || (left && !left.solved) ? { why: left ? 'left' : 'none', ask: 'solve(' + t + (eq.unknown === 'x' ? '' : ', ' + eq.unknown) + ')' } : null;
}
/** What the answer of an equation is the value of: ['x'] of solve(x² − 5x + 6 = 0), ['t'] of solve(t² = 4, t); all: one value for each, ['x', 'y'] of multisolve([…], [x, y]). null: all of it is no such call. */
export function solvedFor(t: string): { readonly names: readonly string[]; readonly all: boolean } | null {
  const c = calls(t, 'solve', 'solve2', 'multisolve').find((x) => x.whole);
  if (!c) return null;
  const v = c.trees[c.name === 'solve2' ? 2 : 1], b = v && bare(v), name = (x: Tree): string => { const y = bare(x); return y.k === 'name' ? y.name : y.k === 'text' ? t.slice(y.a, y.b).replace(/["']/g, '') : ''; };
  const all = !!b && b.k === 'matrix', names = !b ? ['x'] : b.k !== 'matrix' ? [name(b)] : (b.rows.length === 1 ? b.rows[0]! : b.rows.map((r) => r[0]!)).map(name);
  return names.every(isName) ? { names, all } : null;
}
// (1/2 ≈ 0.5: the decimal is the fraction itself)
const sameValue = (a: string, b: string): boolean => {
  const m = /^([−-]?)(\d+)\/(\d+)$/.exec(a), d = parseDec(b.replace(/−/g, '-').replace(/[\s\u202f\u2009]/g, ''));
  return !!m && !!d && d.e <= 0 && (m[1] ? -1n : 1n) * BigInt(m[2]) * 10n ** BigInt(-d.e) === d.m * BigInt(m[3]);
};
const inside = (x: string): string => { const s = x.trim(); let d = 0; return s.startsWith('(') && s.endsWith(')') && Array.from(s).every((c, i, l) => { d += c === '(' ? 1 : c === ')' ? -1 : 0; return d > 0 || i === l.length - 1; }) ? s.slice(1, -1) : s; };
/**
 * The answer of an equation as it is seen and heard (2.3.1, D-228): "= [3  2]" of solve(x² − 5x + 6 = 0) is x = 3 and x = 2, "= [2  1]" of a system x = 2 and y = 1, each with its
 * exact and its approximate value. typed: as it is shown, read: its reading; text: the answer as the page shows it, without groups of digits. null: it stays as it is (no such call, an inequality, an answer that was cut). #n, ans, a copy and a file have the engine's answer.
 */
export function solutions(typed: string, read: (x: string) => string, text: string): readonly string[] | null {
  if (!/=|solve/i.test(typed)) return null;
  const m = /[…";<>≤≥≠]| or | and /.test(text) ? null : /^([=≈]) ([^≈=]+?)(?: ([≈=]) ([^≈=]+))?$/.exec(text.trim()), of = m && solvedFor(read(typed));
  if (!m || !of) return null;
  const row = (x: string): string[] => (/^\[.*\]$/.test(x.trim()) ? x.trim().slice(1, -1).split(/ {2,}/) : [x]).map(inside);
  const v = row(m[2]!), w = m[4] ? row(m[4]) : v;
  if (w.length !== v.length || v.concat(w).some((x) => !x || /[=[\]]/.test(x)) || of.names.length !== (of.all ? v.length : 1)) return null;
  return v.map((x, i) => of.names[of.all ? i : 0] + ' ' + m[1] + ' ' + x + (w[i] === x ? '' : (m[3] === '=' || sameValue(x, w[i]!.replace(',', '.')) ? ' = ' : ' ≈ ') + w[i]));
}
/** solve x^2 − 5x + 6 = 0, solve 3x = 6 for x, solve x + y = 3, x − y = 1: the call that is meant; read: an equation in the words of the language as an expression. The engine took solve(x^2) and then
 * − 5x + 6 = 0, x = 6/5, without a word (2.3.0 too). '': not said so. A list with more or fewer letters than equations is stopped at its word. */
export function solveSaid(w: string, read: (x: string) => string): string {
  const m = /^solve (.+?)(?: for ([a-z](?:(?:, ?| and )[a-z])*))?$/i.exec(w), all = m ? m[1]! : '';
  if (!m || !/[a-z]/i.test(all) || inside(all) !== all || / for |\bto\b|[[\]{};]/.test(all)) return '';
  const eqs = all.split(/=.*=/.test(all) ? /, ?| and / : /$/), said = (m[2] || '').split(/, ?| and /).filter(Boolean);
  const l = said.length ? said : Array.from(new Set(eqs.join(' ').match(/(?<![a-z])[a-z](?![a-z(])/gi) || [])).sort(), e = eqs.map((x) => read(x) || x), bad = e.find((x) => x.includes(UNREAD));
  if (bad) return bad;
  if (eqs.length === 1) return 'solve(' + e[0] + (said.length && said[0] !== 'x' ? ', ' + said[0] : '') + ')';
  return l.length === eqs.length && eqs.every((x) => /^[^=]+=[^=]+$/.test(x)) ? 'multisolve([' + e.join(', ') + '], [' + l.join(', ') + '])' : 'solve' + UNREAD + ' ' + all;
}
/** multisolve([…], […]) with its equations in every other order, 23 at most: the engine takes them as they stand and gives up where a letter goes out of one (x + y + z = 6, x + y − z = 0). The letters keep their order, so the answer does. */
export function otherOrders(t: string): readonly string[] {
  const c = calls(t, 'multisolve')[0], m = c && c.trees[0] && bare(c.trees[0]), row = m && m.k === 'matrix' && m.rows.length === 1 ? m.rows[0]! : [];
  if (row.length < 2) return [];
  const e = row.map((x) => t.slice(x.a, x.b)), all: string[][] = [];
  (function put(done: string[], left: string[]): void { if (all.length > 23) return; if (!left.length) all.push(done); else left.forEach((x, i) => put(done.concat(x), left.filter((_, j) => j !== i))); })([], e);
  return all.slice(1).map((o) => t.slice(0, row[0]!.a) + o.join(', ') + t.slice(row[row.length - 1]!.b));
}
/** Is a function of an angle in it: sin, arctan (not sinh), atan2 … */
export const angled = (t: string): boolean => { const a = asked(t); return !!a && a.calls.some((c) => CIRCULAR.includes(c.name.replace(/^a(?:rc)?/, '')) || /^(?:atan2|cis|sinc)$/.test(c.name)); };
const ANGLES = new Set([15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 210, 225, 240, 270, 300, 315, 330, 360].map(String));
/** Is a temperature written by itself, −300 °C or (−500 °F), below absolute zero? (NG-755; not one worked out, and not in K: −5 K is a difference too) */
function tooCold(n0: Tree): boolean {
  const n = bare(n0), p = n.k === 'neg' ? bare(n.x) : n;
  if (p.k !== 'prod' || p.x.length !== 2 || p.x[1].op === '/') return false;
  const u = p.x[1].v, v = bare(p.x[0].v), w = v.k === 'neg' ? bare(v.x) : v;
  return (n.k === 'neg') !== (v.k === 'neg') && w.k === 'num' && u.k === 'name' && u.as !== 'own' && hasZero(u.name) && decIs(parseDec(w.text), '>', parseDec(/[Ff℉]/.test(u.name) ? '459.67' : '273.15')!);
}
/** Is w a word for a unit, hours, mins: hours (3) and mins (m), with a space, are times, as cm (3); the list of the names has only "h" and "min", and it was "not a function" (UN-1). */
export const unitWord = (w: string): boolean => { const n = unitOf(w) ? null : parse(w); return n === null || (n.k !== 'other' && n.k !== 'refused' && !!measureOf(n)); };
/** What is worth a line under the answer. cold: a temperature below absolute zero; list: values between ","; thousands: 1,000 as two of them; calls: the names before brackets (called: with the brackets
 * right after it, not xy²(3)); angle: sin(30); pi: sin(π/6); root: (−8)^(1/3); many: 5!!, (n)!!!; mixed: 1 (1/2) is 1 × 1/2, and 1½ is typed 1 + 1/2 (D-197) */
export type Notice = { readonly list: boolean; readonly apart: { readonly name: string; readonly n: number } | null; readonly thousands: string; readonly calls: ReadonlyMap<string, boolean>; readonly angle: readonly [string, string] | null; readonly pi: readonly [string, string] | null; readonly root: readonly [string, string] | null; readonly many: { readonly n: string; readonly op: string } | null; readonly mixed: readonly [string, string] | null; readonly cold: boolean };
export function notices(t: string): Notice | null {
  const a = asked(t);
  if (!a) return null;
  // (1,234.5 USD to JPY, x := 20,000, 2,5 x where x = 3: the values are inside of these; total 1,000 is of 1 and 000. 2.2.0 said it, NG-723)
  const within = (n: Tree): Tree => (n.k === 'to' || n.k === 'where' || n.k === 'define' ? within(n.x) : n);
  const top = a.tree, of = within(top), m = t.includes(',') && /(?<![\d.,])(\d{1,3}(?:,\d{3})+)(?![\d,])/.exec(t), list = t.includes(',') && ((of.k === 'list' && !!of.open) || (!!m && of.k === 'call' && of.bare)), called = new Map<string, boolean>();
  let angle: readonly [string, string] | null = null, pi: readonly [string, string] | null = null, root: readonly [string, string] | null = null, many: { n: string; op: string } | null = null, mixed: readonly [string, string] | null = null;
  const sign = (n: Tree): readonly [string, string] | null => { const x = bare(n), y = x.k === 'neg' ? bare(x.x) : x; return y.k === 'num' ? [x.k === 'neg' ? '−' : '', y.text] : null; };
  const name = (n: string, now: boolean): void => { if (Array.from(n).length > 1) called.set(n, now || !!called.get(n)); };
  for (const c of a.calls) {
    if (!c.bare && c.name !== 'integrate' && /^[\p{L}_]/u.test(c.named)) name(/* (mcd(12, 8) is gcd, choose(5, 2) comb: asked for by the name the reader gave it) */ c.name && c.named.toLowerCase() !== c.name.toLowerCase() ? c.name : c.named, /* (₅C₂ has no name of a function to look for) */ c.text.slice(c.named.length).trimStart()[0] === '(');
    const s: readonly [string, string] | null = !angle && c.trees.length === 1 && !c.inverse && CIRCULAR.includes(c.name) ? sign(c.trees[0]) : null;
    // (sin(π/6) in degrees is of 0.52°: S-29)
    const of1 = CIRCULAR.includes(c.name) && !c.inverse && c.trees.length === 1 ? c.text.slice(c.named.length).replace(/^\s*\((.*)\)$/, '$1').trim() : '';
    if (!pi && /π|pi/.test(of1) && /^(?:pi|[\dπ.\s()+\-−*×·/÷])+$/.test(of1)) pi = [c.text, of1];
    if (s && ANGLES.has(s[1])) angle = [c.name + '(' + s[0] + s[1] + ')', s[0] + s[1]];
  }
  (function look(n: Tree): void {
    if (n.k === 'prod' && n.side) n.x.forEach((q, i) => { const p = i ? n.x[i - 1].v : q.v, b = p.k === 'pow' ? p.base : p; if (i && b.k === 'name' && (q.v.k === 'group' || q.v.k === 'list')) name(b.name, (b === p && b.b === q.v.a) || (q.v.k === 'list' && !!unitOf(b.name))) /* (mins (3, 4) is min misspelt, UN-1) */; });
    if (n.k === 'pow' && !root) { const s = n.base.k === 'group' && sign(n.base), e = bare(n.exp); if (s && s[0] && e.k === 'prod' && e.x.length === 2 && e.x[1].op === '/') { const o = bare(e.x[0].v), d = bare(e.x[1].v); if (o.k === 'num' && o.text === '1' && d.k === 'num' && /^\d*[13579]$/.test(d.text)) root = [s[1], d.text]; } }
    // (1 (1/2), with a space, as 1\\frac12 of the textbook input and of a copied formula is written: times, where a book means 1½ by it. 1(1/2) with nothing between is meant so)
    if (n.k === 'prod') n.x.forEach(({ v }, i) => {
      const l = i ? n.x[i - 1].v : v, f = l.k === 'num' && /^\d+$/.test(l.text) && /^\s+\(/.test(t.slice(l.b)) ? properFraction(bare(v.k === 'pow' ? v.base : v)) : '';
      if (f && l.k === 'num' && !mixed) mixed = [l.text + ' × ' + f, n === of && n.x.length === 2 && v.k !== 'pow' ? l.text + ' + ' + f : '(' + l.text + ' + ' + f + ')'];
    });
    if (n.k === 'post' && !many && /^!!/.test(n.op)) many = { n: n.x.k === 'num' ? n.x.text : '', op: n.op };
    parts(n).forEach(look);
  })(top);
  // (total 100,01 is 101, of 100 and 01; not total 1, 2 nor 1,2,3, which are meant so. apart: the function without brackets, and how many values it has)
  const w = of.k === 'call' && of.bare && !list ? (/^\p{L}+/u.exec(t.slice(of.a)) || [''])[0] : '', T = w ? takingOf(w) : null, rest = w ? t.slice(of.a, of.b) : '';
  let apart = T && T.kind === 'all' && /\d,\d/.test(rest) && (rest.includes(';') || rest.split(',').length === 2) && of.k === 'call' ? { name: w, n: rest.split(/[,;]/).length } : null;
  // (S-27: sin(0,5) is of 0 and 5, max(1,5;2,5) of four values, and no word was said: a "," right between digits in a function of one value, or beside a ";", the brackets in it aside)
  if (!list && !apart) for (const c of a.calls) {
    const own = c.text.slice(c.named.length + 1, -1).replace(/\([^()]*\)|\[[^\]]*\]/g, '0');
    if (!c.bare && c.trees.length > 1 && /\d,\d/.test(own) && (own.includes(';') || (isBare(c.name) && !takingOf(c.name)))) { apart = { name: c.named || c.text.split('(')[0], n: c.trees.length }; break; }
  }
  return { list, apart, thousands: list && m ? m[1] : '', calls: called, angle, pi, root, many, mixed, cold: tooCold(of) };
}

/** One rule that read an expression differently from how it may look, for the line under the field (part: the text it is about; name, greek-fn: the function the letter was
 * worked out as, zeta; greek-times: the engine's function of that look, heaviside, or ''; ncr: comb(5, 2); word: a word of an expression that is a variable's name too; power-of-ten: 2e1 as 2 × 10¹, with a variable e1; minus-ten: 1.5×10-3 as 1.5×10 − 3, NG-343; in-to: 5 ft in cm as 5 ft to cm, D-181). */
export type Reading = { readonly kind: 'greek' | 'greek-fn' | 'greek-times' | 'not-logic' | 'not-bits' | 'lb-log' | 'spaced-div' | 'ncr' | 'word' | 'power-of-ten' | 'minus-ten' | 'in-to' | 'unopened'; readonly part: string; readonly name?: string };
// the letters that look like a function of the books before brackets (Heaviside's step, Dirac's delta, Euler's totient; for the others the engine has none), D-061 ①
const LOOKS: Readonly<Record<string, string>> = { 'θ': 'heaviside', 'δ': 'dirac', 'φ': 'totient', 'σ': '', 'τ': '', 'μ': '', 'λ': '', 'ζ': '', 'ψ': '', 'β': '' };
/** How it was read where it may look otherwise (D-058, D-061), by kind: small Greek letters as unknowns, or as functions before brackets; ¬ as "not" or of the bits; lb( as the
 * logarithm to base 2; a division before a space and brackets, from the left; 5 nCr 2. (6 ÷ 2(1 + 2) and log are said by the engine's own messages.) */
export function readings(t: string): readonly Reading[] {
  const word = wordForName(t);
  const tree = asked(t), letters: string[] = [], said = new Set<string>(), out: Reading[] = [], of = (n: Tree): string => t.slice(n.a, n.b);
  // (a letter with its bracket, one longer than 24 characters as (…); once for each letter)
  const called = (kind: 'greek-fn' | 'greek-times', c: string, a: number, b: number, name: string): void => {
    if (said.has(c)) return;
    said.add(c);
    const open = t.indexOf('(', a) + 1, inside = t.slice(open, t[b - 1] === ')' ? b - 1 : b);
    out.push({ kind, part: t.slice(a, open) + (inside.length > 24 ? '…' : inside) + ')', name });
  };
  // (is a name or a call in it?)
  const bound: string[] = [];
  function look(n: Tree): boolean {
    if (n.k === 'where') bound.push(...whereGives(n.by).map((q) => q.l.name));
    const E = n.k === 'num' && /^([\d.]+)([eE](\d+))$/.exec(of(n));
    if (E && (own(E[2]) || bound.includes(E[2]))) out.push({ kind: 'power-of-ten', part: E[0], name: E[1] + ' × 10' + Array.from(E[3], (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt('0123456789'.indexOf(c))).join('') });
    let skip: Tree | null = null;
    if (n.k === 'name' && /^[α-ορ-ωϕϑϵϱ]$/u.test(of(n)) && n.as === 'unknown' && !letters.includes(n.name)) letters.push(n.name);
    if (n.k === 'call') {
      const w = of(n), m = /^\s*(n[CP]r|choose)/.exec(t.slice(n.args[0] ? n.args[0].b : n.a));
      if (/^[ζψβ]/.test(w)) called('greek-fn', w[0], n.a, n.b, n.name);
      if (/^lb\s*\(/.test(w)) out.push({ kind: 'lb-log', part: w });
      if (m && n.args.length === 2 && n.args[0].a === n.a) out.push({ kind: 'ncr', part: w, name: n.name + '(' + of(n.args[0]) + ', ' + of(n.args[1]) + ')' });
    }
    // (1.5×10-3: the power that a photo or a copied page has lost, or a subtraction: worked out as one, and said; 5×10−2 is the usual one, NG-343)
    const S = n.k === 'sum' && n.x[1].sign === '−' && /^[1-9]\.\d+[×x*]10[−-]\d{1,2}(?!\d)/.exec(t.slice(n.a));
    if (S) out.push({ kind: 'minus-ten', part: S[0], name: S[0].replace(/[−-]/, ' − ') });
    if (n.k === 'prod' && n.side) n.x.forEach(({ v }, i) => {
      if (!i) return;
      const l = n.x[i - 1].v, p = v.k === 'pow' ? v.base : v, q = l.k === 'prod' ? l.x[l.x.length - 1] : null, d = q && q.v;
      if (l.k === 'name' && l.as === 'unknown' && of(l) in LOOKS && /^\(/.test(of(p)) && !/[\p{L}_]/u.test(t.charAt(l.a - 1))) { skip = l; called('greek-times', l.name, l.a, p.b, LOOKS[l.name]); }
      // (written tight: with spaces around ÷ the engine reads a ÷ (b c), and says so)
      if (l.k === 'prod' && q && d && q.op === '/' && (d.k === 'num' || of(d) === 'π') && /\d[÷/]$/.test(t.slice(0, d.a)) && /^\s+[(π√]/u.test(t.slice(d.b, v.a + 1))) out.push({ kind: 'spaced-div', part: t.slice(l.x[l.x.length - 2].v.a, v.b) });
    });
    let named = n.k === 'name' || n.k === 'call';
    for (const x of parts(n)) if (x !== skip) named = look(x) || named;
    if (n.k === 'not' && t[n.a] === '¬' && (n.op === '!' || !named)) out.push({ kind: n.op === '!' ? 'not-logic' : 'not-bits', part: of(n.x) });
    return named;
  }
  // (β = 5 defines β)
  if (tree) look(tree.tree.k === 'rel' && tree.tree.op === '=' && tree.tree.l.k === 'name' ? tree.tree.r : tree.tree);
  if (word) out.push({ kind: 'word', part: word });
  const to = tree && tree.tree.k === 'to' ? withTo(t.slice(tree.tree.x.b)) : '';
  if (to) out.push({ kind: 'in-to', part: t.trim(), name: of((tree!.tree as { x: Tree }).x).trim() + to }); // (as typed: 3 L to quarts, not to liq_qt)
  // (2.4.0: 1+2) is worked out as (1+2): said, a ")" may be one too many or its "(" forgotten)
  let deep = 0, low = 0; for (const c of outsideTexts(t)) { deep += c === '(' ? 1 : c === ')' ? -1 : 0; low = Math.min(low, deep); }
  if (low) out.push({ kind: 'unopened', part: t.trim(), name: '('.repeat(-low) + t.trim() + ')'.repeat(deep - low) });
  const ORDER = ['unopened', 'word', 'power-of-ten', 'greek-times', 'greek-fn', 'not-logic', 'not-bits', 'spaced-div', 'minus-ten', 'lb-log', 'ncr', 'in-to'];
  out.sort((x, y) => ORDER.indexOf(x.kind) - ORDER.indexOf(y.kind));
  return letters.length ? [{ kind: 'greek', part: letters.join(', ') } as Reading].concat(out) : out;
}
/** (AN-1, 2.3.2) Is what the words of a language made of a text to be taken? A name of the user's is that name before it is a word: a in 3 m a s is no "to", each in 5 kg each day no "for each", ten in 3 h ten min no
    10, where a, each and ten were given a value. So each such name is still in what was made; else it is taken only where the text has no reading of its own (a raiz de 16). The one place where that is decided,
    whatever reader of words made it (givenExpr, page/app/0050); what the tree reads by a word itself is asked there (saysTo, ownSet). */
export function namesFirst(typed: string, made: string, names: Iterable<string>): boolean {
  const l = nameWords(typed), m = nameWords(made);
  for (const n of names) { const k = l.filter((w) => w === n).length; if (k && m.filter((w) => w === n).length < k) return parse(typed).k === 'refused'; }
  return true;
}
