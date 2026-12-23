// QCalc core: a tree (tree.ts) written for the engine, with every bracket and every ×: nothing is left for the engine to guess (2.2.1, D-133). No value is worked
// out here: a number goes as it was typed.
import { bodyOf } from './forms.ts';
import { parse, other, unread, mapped, type Tree, type Factor } from './tree.ts';
import { CIRCULAR, isWhole } from './functions.ts';
import { ownBody, ownFunction, ownValue, ownWhole } from './symbols.ts';
import { lettersBefore, WHOLE, LIMITS, VARIABLE_AT, inWord, LETTERS, isUnit, type LetterRead } from './vars.ts';

/** What is said of an expression beside its text: read: the functions whose variable was written second and is put in its place (integrate(f, x, 0, 1)); variable: the letters read as the
 * variable where none is written (diff(2t): t, the only letter there; D-137); large: a
 * factorial too large to be worked out; infinite: a sum or a product to ∞ (the engine works out neither). */
export type Said = { read: string[]; variable: string[]; large: boolean; infinite: boolean; ambiguous?: boolean }; // (ambiguous: a divisor side by side, 6/2(1 + 2), which others read from the left)
// diff: in what is differentiated; real: x is any number (a graph); given: the letters that have a value here (x! where x = 1.7), and whether it is whole;
// keep: the letters that are given a value from outside (where x = 3; the arguments of a function being defined): the variable of a call may not be one of them;
// define: in the expression of a function (what it uses is written out where it is used); spent: the parts written out so far
type Where = { readonly diff: boolean; readonly real: boolean; readonly top: Tree; readonly deep: number; readonly keep: readonly string[]; readonly given: Readonly<Record<string, boolean | null>>; readonly said: Said; readonly define: boolean; readonly spent: { n: number } };
const NONE: Readonly<Record<string, boolean | null>> = Object.freeze({});
const GAMMA_IN: ReadonlySet<string> = new Set(['diff', 'extremum', 'elasticity']);

export const bare = (n: Tree): Tree => (n.k === 'group' ? bare(n.x) : n);
const plain = (n: Tree): boolean => (n.k === 'num' || n.k === 'name' || n.k === 'time' || n.k === 'hole' || n.k === 'call' || n.k === 'matrix' || n.k === 'text' || n.k === 'date' || n.k === 'list' || n.k === 'ref');
// (a percentage in brackets is a number: 2 − (3%) is 1.97, D-137)
// (2x% is the percentage 2x: 100 + 2x% is 110 for x = 5, as in 2.2.0, NG-211. x 10%, with a space before the number, is x × 10%, C6)
const isPercent = (n: Tree): boolean => {
  const x = n.k === 'neg' ? n.x : n;
  if (x.k === 'post') return /^[%‰‱]$/.test(x.op);
  if (x.k !== 'prod' || !x.side) return false;
  const l = x.x[x.x.length - 1], q = x.x[x.x.length - 2].v, v = l.v;
  return l.op === '×' && !l.typed && v.k === 'post' && /^[%‰‱]$/.test(v.op) && (v.x.k !== 'num' || (q.b === v.a && v.a >= 0)) && x.x.every((f, i) => i === 0 || (f.op === '×' && !f.typed));
};

function number(t: string): string { return t.replace('−', '-').replace(/\.$/, '').replace(/^(0[xbo])?\./i, (_m, base: string | undefined) => (base || '') + '0.'); }
// as an operand: in brackets, unless it is one word
const as = (n: Tree, w: Where): string => (plain(n) || n.k === 'group' ? write1(n, w) : '(' + write1(n, w) + ')');

// 4 h 7 min, 5 ft 3 in: the engine adds the parts of one kind (and multiplies those that are not): written side by side, in brackets
function mixed(x: readonly Factor[], w: Where): readonly Factor[] {
  const pair = (i: number): boolean => i + 1 < x.length && x[i].v.k === 'num' && x[i + 1].v.k === 'name' && (x[i + 1].v as { as: string }).as === 'word' && x[i + 1].op === '×';
  const out: Factor[] = [];
  for (let i = 0; i < x.length;) {
    let j = i;
    while (pair(j)) j += 2;
    if (j - i < 4) { out.push(x[i++]); continue; }
    out.push({ op: x[i].op, v: { k: 'text', text: '(' + x.slice(i, j).map((q) => write1(q.v, w)).join(' ') + ')', a: x[i].v.a, b: x[j - 1].v.b } });
    i = j;
  }
  return out;
}
// before ! and ^: a number with an exponent in brackets too, (1e+1)!
const tight = (n: Tree, w: Where): string => (n.k === 'num' && /^[^x]*e/i.test(n.text) ? '(' + number(n.text) + ')' : as(n, w));
// a number of four digits before two of one or two with the same sign, 2026 − 12 − 23 and 9529 ÷ 7 ÷ 5: in brackets, or the text would be a day where it is read again
const noDay = (s: string, i: number, sign: string, x: readonly { readonly v: Tree; readonly op?: string; readonly sign?: string }[], w: Where): string => {
  const one = x[i + 1], two = x[i + 2], is = (t: typeof one): boolean => !!t && (t.op === sign || t.sign === sign);
  return /^\d{4}$/.test(s) && is(one) && is(two) && /^\d\d?$/.test(as(one.v, w)) && /^\d\d?(?![\d.])/.test(as(two.v, w)) ? '(' + s + ')' : s;
};
const ofUnit = (n: Tree): boolean => n.k === 'num' || (n.k === 'name' && n.as === 'word' && !/^[xyz]$/.test(n.name)) || (n.k === 'pow' && ofUnit(n.base)); // (10 km/2 h is said by nobody to be anything else; 1/2x is, NG-214)
const hasUnit = (n: Tree): boolean => (n.k === 'name' && n.as === 'word') || parts(n).some(hasUnit);
const hasTime = (n: Tree): boolean => n.k === 'time' || parts(n).some(hasTime); // (1:30:00 to s: hours)
function factors(all: readonly Factor[], side: boolean, w: Where): string {
  const x = side ? mixed(all, w) : all;
  let s = noDay(as(x[0].v, w), 0, '/', x, w), last = x[0].v, i = 0;
  for (const { op, v } of x.slice(1)) {
    i++;
    // (2k, 3M: a thousand and a million right after a number, as the engine has them)
    const u = v.k === 'pow' ? v.base : v, big = side && last.k === 'num' && u.k === 'name' && u.as === 'word' && /^[kM]$/.test(u.name);
    last = v;
    if (big) s += v.k === 'pow' ? write1(v, w) : (u as { name: string }).name;
    else if (op === '×') s += '*' + noDay(as(v, w), i, '/', x, w);
    else if (op === '/') { s += '/' + as(v, w); if (v.k === 'prod' && v.side && !v.x.every((q) => ofUnit(q.v))) w.said.ambiguous = true; }
    else if (op === '∩' || op === '∖' || op === '∠') s = '(' + s + op + as(v, w) + ')';
    else if (op === '∪') s = 'union(' + s + ', ' + write1(v, w) + ')';
    else if (op === '.*' || op === './' || op === '.^') s = '(' + s + op + as(v, w) + ')';
    else if (op === '//') s = 'trunc(' + s + '/' + as(v, w) + ')';
    else if (op === 'mod' || op === 'rem' || op === 'div' || op === 'cross' || op === 'dot' || op === 'hadamard') s = op + '(' + s + (v.k === 'hole' ? '' : (x[0].v.k === 'hole' && v === x[1].v ? '' : ', ') + write1(v, w)) + ')';
  }
  return s;
}

/** Is the value a whole number for sure (true), a number not whole for sure (false), or not known to be a number (null)? */
// the units of a level: a number before them is no factor (3 dBm + 3 dBm is not 6 dBm)
const LEVELS: ReadonlySet<string> = new Set(['dBm', 'dBW', 'dB', 'decibel', 'decibels', 'Np', 'neper', 'nepers']);
// 3 dBm with a minus before it, as (−3) dBm; null: something else
function leveled(n: Tree): Tree | null {
  if (n.k !== 'prod' || n.x.length < 2 || n.x[1].op !== '×') return null;
  const u = n.x[1].v, v = n.x[0].v;
  if (u.k !== 'name' || !LEVELS.has(u.name) || (v.k !== 'num' && v.k !== 'name')) return null;
  const less: Tree = { k: 'neg', x: v, a: v.a, b: v.b };
  return { ...n, x: [{ ...n.x[0], v: less }, ...n.x.slice(1)] };
}
function whole(n: Tree, w: Where): boolean | null {
  const all = (l: readonly Tree[]): boolean | null => { let r: boolean | null = true; for (const x of l) { const v = whole(x, w); if (v === null) return null; r = r && v; } return r; };
  switch (n.k) {
    case 'num': return /^0[xbo]/i.test(n.text) || wholeText(n.text);
    case 'group': return whole(n.x, w);
    case 'neg': return whole(n.x, w);
    case 'name': return n.as === 'const' ? (/^(?:pi|π|e)$/.test(n.name) ? false : null) : Object.prototype.hasOwnProperty.call(w.given, n.name) ? w.given[n.name] : n.as === 'own' ? ownWhole(n.name) : null;
    case 'sum': return n.x.some((t) => isPercent(t.v)) ? (all(n.x.map((t) => t.v)) === null ? null : false) : all(n.x.map((t) => t.v));
    case 'prod': {
      const r = all(n.x.map((f) => f.v));
      if (r !== true || n.x.every((f) => f.op !== '/')) return r;
      const a = bare(n.x[0].v), b = bare(n.x[1].v); // (6/2)
      return n.x.length === 2 && a.k === 'num' && b.k === 'num' && /^\d+$/.test(a.text) && /^\d+$/.test(b.text) && BigInt(b.text) !== BigInt(0) && BigInt(a.text) % BigInt(b.text) === BigInt(0);
    }
    case 'pow': { const r = all([n.base, n.exp]), e = bare(n.exp); return r === true ? e.k !== 'neg' : r; }
    case 'post': { const r = whole(n.x, w); return r === null ? null : /^!/.test(n.op) && r; }
    case 'list': return all(n.x);
    case 'matrix': return all(n.rows.flat());
    case 'call': {
      const r = all(n.args);
      return r === null ? null : r && isWhole(n.name) && !n.inverse && n.base === undefined;
    }
    default: return null;
  }
}
function wholeText(t: string): boolean {
  const m = /^(\d*)(?:\.(\d*))?(?:[eE]([+\-−]?\d+))?$/.exec(t);
  if (!m) return false;
  const after = m[2] || '', places = after.length - Number((m[3] || '0').replace('−', '-')), n = (m[1] + after).replace(/^0+/, ''); // num-ok: count (places)
  let zeros = 0;
  while (n[n.length - 1 - zeros] === '0') zeros++;
  return n === '' || zeros >= places;
}

// ---------------------------------------------------------------- the variable of integrate, sum, limit …
const letter = (n: Tree | undefined): { v: string; unknown: boolean } | null => {
  if (!n || n.k !== 'name' || n.as === 'const' || n.as === 'ans') return null;
  return /^[a-zA-Zα-ορ-ωϕϑϵϱ_]/u.test(n.name) ? { v: n.name, unknown: n.as === 'unknown' } : null;
};
// tln t, kln 2k with the variable t, k: t · ln(t), as xln x is read without being told (the letters before the name of a function are factors when one of them is
// the variable; until then t · l · n, and ∫ tln t dt was 1000/3 n t³ mL). The function takes what is written together after it
function runOn(x: readonly Factor[], v: string): readonly Factor[] {
  const at = x.findIndex((q, i) => i + 1 < x.length && q.v.k === 'name' && q.v.as === 'word' && q.v.name.slice(0, lettersBefore(q.v.name, '')).includes(v));
  if (at < 0) return x;
  const w = x[at].v as Tree & { k: 'name' }, n = lettersBefore(w.name, '');
  let to = at + 2;
  while (to < x.length && x[to].v.a === x[to - 1].v.b) to++;
  const own = x.slice(at + 1, to), first = own[0].v, last = own[own.length - 1].v;
  const arg: Tree = own.length > 1 ? { k: 'prod', side: true, x: own.map((q, i): Factor => ({ op: i ? '×' : '', v: q.v })), a: first.a, b: last.b } : first;
  const letters = Array.from(w.name.slice(0, n)).map((c, i): Factor => ({ op: at + i ? '×' : '', v: { k: 'name', name: c, as: /[eiπ]/.test(c) ? 'const' : 'word', a: w.a, b: w.b } }));
  return [...x.slice(0, at), ...letters, { op: '×', v: { k: 'call', name: w.name.slice(n), args: [arg], bare: true, a: w.a + n, b: last.b } }, ...x.slice(to)];
}
// n with the letter v an unknown wherever it stands (2t, πt, xt)
export function free(n: Tree, v: string): Tree {
  if (n.k === 'call') { // (aln(a) with the variable a: a · ln(a))
    const i = lettersBefore(n.name, '('), f = n.name.slice(i), args = n.args.map((x) => free(x, v));
    return i && n.name.slice(0, i).includes(v) ? { k: 'prod', side: true, x: Array.from(n.name.slice(0, i)).map((c, j): Factor => ({ op: j ? '×' : '', v: { k: 'name', name: c, as: c === v ? 'unknown' : 'word', a: n.a, b: n.b } })).concat({ op: '×', v: { ...n, name: f, args } }), a: n.a, b: n.b } : { ...n, args };
  }
  if (n.k === 'prod' && n.side) { const x = runOn(n.x, v); if (x !== n.x) return free({ ...n, x }, v); }
  if (n.k !== 'name') return mapped(n, (x) => free(x, v));
  if (n.name === v && n.as !== 'const') return { ...n, as: 'unknown' };
  if (n.as !== 'word' || v.length !== 1 || !inWord(n.name, v, '').length) return n;
  const at = { a: n.a, b: n.b };
  return { k: 'prod', side: true, x: Array.from(n.name).map((c, j): Factor => ({ op: j ? '×' : '', v: { k: 'name', name: c, as: c === v ? 'unknown' : 'word', ...at } })), ...at };
}
export const parts = (n: Tree): readonly Tree[] => { switch (n.k) {
  case 'call': return n.args; case 'pow': return [n.base, n.exp]; case 'prod': case 'sum': return n.x.map((q: { readonly v: Tree }) => q.v); case 'neg': case 'post': case 'not': case 'group': case 'to': case 'define': return [n.x];
  case 'rel': case 'bits': case 'range': return [n.l, n.r]; case 'logic': case 'list': return n.x; case 'matrix': return n.rows.flat(); case 'where': return [n.x].concat(n.by); default: return [];
} };
const uses = (n: Tree, v: string): boolean => (n.k === 'name' ? (n.name === v && n.as !== 'const') || (n.as === 'word' && v.length === 1 && inWord(n.name, v, '').length > 0) : parts(n).some((x) => uses(x, v)));
/** The arguments of f with the variable where the engine has it (integrate(f, x, 0, 1) is integrate(f, 0, 1, x)), for the drawing. */
export function ordered(f: string, args: readonly Tree[], sure = false): readonly Tree[] {
  if (!VARIABLE_AT[f]) return args;
  const out = variables(f, args, { read: [], variable: [], large: false, infinite: false }, sure);
  return out.map((x) => args.find((y) => y.a === x.a && y.b === x.b && y.b > y.a) || x);
}
// the letter that is the variable when none is written: the only one there is (not π, e, i, a name of the user's, nor km); '': x, or more than one
const DEFAULT: ReadonlySet<string> = new Set(['diff', 'integrate', 'sum', 'product', 'limit', 'solve', 'extremum', 'taylor']);
function onlyLetter(n: Tree): string {
  const l = new Set<string>();
  (function look(x: Tree): void { if (x.k === 'name' && (x.as === 'word' || x.as === 'unknown') && Array.from(x.name).length === 1 && /\p{L}/u.test(x.name)) l.add(x.name); parts(x).forEach(look); })(n);
  const v = Array.from(l);
  return v.length === 1 && v[0] !== 'x' ? v[0] : '';
}
/** The arguments of a call as the engine has them: the variable in its place, and free where it stands. */
export function variables(f: string, typed: readonly Tree[], said: Said = { read: [], variable: [], large: false, infinite: false }, sure = false, keep: readonly string[] = []): readonly Tree[] {
  const at = VARIABLE_AT[f], short = at && DEFAULT.has(f) && (typed.length === at[0] || (f === 'integrate' && typed.length === 1)), v = short ? onlyLetter(typed[0]) : '';
  const own: Tree = { k: 'name', name: v, as: 'unknown', a: typed[0].b, b: typed[0].b }, args = v ? typed.concat(own) : typed;
  if (v && !said.variable.includes(v)) said.variable.push(v);
  if (!at || args.length < 2) return args;
  if (WHOLE.has(f)) { // (its variables one or a list of them, free in all that it has)
    const V = at.filter((k) => k < args.length).flatMap((k) => { const x = args[k]; return x.k === 'matrix' ? x.rows.flat() : [x]; }).map(letter);
    return V.length && V.every((v) => v) ? args.map((x) => V.reduce((q, v) => free(q, v!.v), x)) : args;
  }
  const F = args[0], n = LIMITS[f];
  let out = args.slice();
  const A = letter(args[1]);
  if (f === 'integrate' && args.length === 2) {
    if (!A) return args;
    if (A.v === 'x' && uses(F, 'x')) return [F];
    const u: Tree = { k: 'name', name: 'undefined', as: 'const', a: F.b, b: F.b };
    out = [F, u, u, args[1]];
  } else if (!sure && n && args.length >= n + 2 && args.length <= (f === 'limit' ? 4 : n + 2) && A) {
    const B = letter(args[1 + n]), a = uses(F, A.v), b = !!B && uses(F, B.v);
    const first = !B ? true : (A.unknown && !keep.includes(A.v)) !== (B.unknown && !keep.includes(B.v)) ? A.unknown && !keep.includes(A.v) : a !== b ? a : A.v === 'x' || B.v === 'x' ? A.v === 'x' : n === 1 || !letter(args[2]);
    if (first) { if (!said.read.includes(f)) said.read.push(f); }
    if (first) out = [F].concat(args.slice(2, 2 + n), args[1], args.slice(2 + n));
  }
  if (f === 'limit' && args.length === 2 && !uses(F, 'x')) { const l = ['y', 'z', 'n'].find((c) => uses(F, c)); if (l) out = [F, args[1], { k: 'name', name: l, as: 'unknown', a: F.b, b: F.b }]; }
  const V = letter(out[at[0]]);
  if (!V || (f === 'replace' && !uses(F, V.v))) return out;
  return out.map((x, i) => (i === 0 || i === at[0] ? free(x, V.v) : x));
}

const infinite = (n: Tree): boolean => { const x = bare(n); return x.k === 'name' && x.as === 'const' && /^(?:∞|inf|infinity)$/.test(x.name); };
// 100 000 000 or more, as a number or a power of 10
function large(n: Tree): boolean {
  const x = bare(n), e = x.k === 'pow' ? bare(x.exp) : null, b = x.k === 'pow' ? bare(x.base) : null;
  if (e && b && b.k === 'num' && b.text === '10') return e.k === 'num' && /^\d+$/.test(e.text) && (e.text.length > 1 || e.text > '7');
  const m = x.k === 'num' ? /^(\d+)(?:\.\d*)?(?:[eE]\+?(\d+))?$/.exec(x.text) : null;
  return m !== null && m[1].replace(/^0+/, '') !== '' && m[1].replace(/^0+/, '').length + Number((m[2] || '0').slice(0, 9)) > 8; // num-ok: count (digits)
}
// gcd and lcm of whole numbers with a 0 among them ((G9) the engine refuses it); '': others
function withZero(f: string, args: readonly Tree[]): string {
  const v = args.map((x) => { const y = bare(x), z = y.k === 'neg' ? bare(y.x) : y; return z.k === 'num' && /^\d+$/.test(z.text) ? BigInt(z.text) : null; });
  if (v.includes(null) || !v.includes(BigInt(0))) return '';
  const g = (a: bigint, b: bigint): bigint => { while (b) { const c = a % b; a = b; b = c; } return a; };
  return (f === 'gcd' ? (v as bigint[]).reduce(g) : BigInt(0)).toString();
}
// a function of the user's own with a factorial in it, where it is differentiated: its expression with the values put in, for the engine's derivative of x! is wrong
// (NG-18); null: none, or it stays (its body is not read, or defined by itself)
const hasFactorial = (n: Tree): boolean => (n.k === 'post' && /^!/.test(n.op)) || (n.k === 'call' && (n.name === 'factorial' || ownBody(n.name) !== null)) || parts(n).some(hasFactorial);
// the values in the place of the names; a variable of its own in it (sum(t x, 1, 3, t)) that a value has too is given another name first (NG-64)
function putIn(n: Tree, params: readonly string[], values: readonly Tree[], keep: readonly string[]): Tree {
  const f = (x: Tree): Tree => putIn(x, params, values, keep);
  if (n.k === 'call' && VARIABLE_AT[n.name]) {
    const args = variables(n.name, n.args, { read: [], variable: [], large: false, infinite: false }, n.sure), own = apart(n.name, args, keep);
    if (own !== args) return { ...n, args: own.map(f), sure: true };
  }
  if (n.k !== 'name') return mapped(n, f);
  const i = n.as === 'const' ? -1 : params.indexOf(n.name);
  return i < 0 ? n : { k: 'group', x: values[i], a: n.a, b: n.b };
}
const lettersIn = (n: Tree): readonly string[] => { const v = letter(n); return v ? [v.v] : parts(n).flatMap(lettersIn); };
const size = (n: Tree): number => parts(n).reduce((s, x) => s + size(x), 1);
// has n a sum, an integral, a limit … with a variable of its own, or a function of the user's with one? The engine keeps a function without the variable of such a call,
// sum(t x, 1, 3), and takes any unknown there is for it: such a function is written out wherever it is used (NG-63, NG-64)
const binds = (n: Tree, deep = 0): boolean => {
  if (n.k === 'call' && (BOUND.has(n.name) || n.name === 'diff')) return true;
  const b = n.k === 'call' && deep < 7 ? bodyOf(n.name) : null, t = b ? parse(b.expr) : null;
  return (t !== null && t.k !== 'other' && t.k !== 'refused' && binds(t, deep + 1)) || parts(n).some((x) => binds(x, deep));
};
// (what is written out in one expression: 20,000 parts; more, functions in functions in functions, is said to be too large: NG-65)
const WRITTEN_MAX = 20000;
// the names in n
const namesIn = (n: Tree): readonly Extract<Tree, { k: 'name' }>[] => (n.k === 'name' ? [n] : parts(n).flatMap(namesIn));
// sin(\x rad), as the engine writes the sin of a definition made in radians: sin(\x). (One in degrees keeps its deg, a unit: not for Giac)
const radians = (n: Tree, inside: boolean): Tree => (n.k === 'name' && n.name === 'rad' && n.as === 'word' && inside ? { k: 'num', text: '1', a: n.a, b: n.b } : mapped(n, (x) => radians(x, inside || (n.k === 'call' && CIRCULAR.includes(n.name)))));
/** A name of the user's own with what it stands for in its place, for Giac, which has neither the functions nor the values (NG-62): f(t) as f's expression with t in it, q as its value;
 * letters: the unknowns that come with it. null where that is not sure to be what the engine works out: a unit in it (5 g), a letter given a value since, a variable of its own that an argument
 * could be taken for (f(x) := integrate(x t, t, 0, 1), f(t)). undefined: not the user's own */
export function opened(n: Tree): { readonly tree: Tree; readonly letters: readonly string[] } | null | undefined {
  const f = n.k === 'call' && ownFunction(n.name) ? n : null;
  if (!f && !(n.k === 'name' && (n.as === 'own' || (n.as === 'word' && ownFunction(n.name))))) return undefined;
  const b = f ? bodyOf(f.name) : null, value = n.k === 'name' && n.as === 'own' ? ownValue(n.name) : null, text = b ? b.expr : value, params = b ? b.params : [];
  if (text === null || (f && (f.inverse || f.base !== undefined || params.length !== f.args.length))) return null;
  const read = parse(text);
  if (read.k === 'other' || read.k === 'refused') return null;
  const t = radians(read, false);
  const names = namesIn(t).filter((x) => x.as !== 'const' && !params.includes(x.name));
  if (names.some((x) => (x.as === 'word' && !/^[xyz]$/.test(x.name)) || x.as === 'ans' || (x.as === 'own' && /^[xyz]$/.test(x.name)))) return null;
  if (f && binds(t) && f.args.some((x) => namesIn(x).some((y) => y.as !== 'const'))) return null;
  const tree = f ? putIn(params.reduce(free, t), params, f.args, []) : t;
  return { tree, letters: names.filter((x) => x.as === 'unknown' || x.as === 'word').map((x) => x.name) };
}
/** typed with the expressions and the values of the user's own that it uses after it: what is looked for in it (a sin in degrees) is found in them too. */
export function withOwn(typed: string): string {
  const seen = new Set<string>();
  let out = typed;
  (function add(s: string): void {
    for (const [w] of s.matchAll(/[\p{L}_][\p{L}\p{N}_]*/gu)) for (let i = 0; i < w.length; i++) for (const n of i ? [w.slice(i)] : [w].concat(Array.from(w))) {
      if (seen.has(n)) continue;
      seen.add(n);
      const b = bodyOf(n), t = b ? b.expr : ownValue(n);
      if (t) { out += ' ' + t; add(t); }
    }
  })(typed);
  return out;
}
function written(n: Extract<Tree, { k: 'call' }>, w: Where): Tree | null {
  if (ownBody(n.name) === null || w.deep > 7 || w.spent.n > WRITTEN_MAX) return null;
  const b = bodyOf(n.name), t = b ? parse(b.expr) : null, keep = n.args.flatMap(lettersIn);
  if (!b || !t || t.k === 'other' || t.k === 'refused' || b.params.length !== n.args.length || !((w.diff && hasFactorial(t)) || (!w.define && binds(t)))) return null;
  w.spent.n += size(t);
  if (w.spent.n > WRITTEN_MAX) { w.said.large = true; return null; }
  return putIn(b.params.reduce(free, t), b.params, n.args, keep);
}
// diff(x², x) where x = 3, and in h(t) := diff(x² t, x): the engine puts the value, or its own first argument, in the place of the variable too (diff(9, 3); 3x² for
// h(x)). So the variable has a name of its own there; a derivative is the one at x: diff(x__² t, x__, 1, x) (NG-61, VA-1)
const BOUND: ReadonlySet<string> = new Set(['integrate', 'sum', 'product', 'limit', 'solve', 'extremum', 'newtonsolve', 'secantsolve', 'romberg', 'montecarlo', 'genvector']);
function apart(f: string, args: readonly Tree[], keep: readonly string[]): readonly Tree[] {
  if (!keep.length || !(f === 'diff' || BOUND.has(f)) || (f === 'integrate' && args.length < 3)) return args;
  const i = VARIABLE_AT[f][0], at = { a: args[0].a, b: args[0].b }, given = args.length > i, V = given ? letter(args[i]) : { v: 'x' };
  if (!V || V.v.endsWith('__') || !keep.includes(V.v) || (!given && !uses(args[0], 'x'))) return args;
  const x = given ? args[i] : { k: 'name' as const, name: 'x', as: 'unknown' as const, ...at }, own: Tree = { k: 'name', name: V.v + '__', as: 'unknown', quoted: true, ...at };
  const out = args.slice();
  out[0] = named(args[0], V.v, own); out[i] = own;
  if (f === 'diff') { out[2] = args[2] || { k: 'num', text: '1', ...at }; out[3] = args[3] || x; }
  return out;
}
/** A text of the engine with such names as they were typed: "t__" is \t. */
export const namesTyped = (t: string): string => t.replace(/(["'])(\p{L}[\p{L}\p{N}]*)__\1/gu, (_all, _q, v: string) => (/^[xyz]$/.test(v) ? v : '\\' + v));
// n with another name in the place of the unknown v
const named = (n: Tree, v: string, to: Tree): Tree => (n.k !== 'name' ? mapped(n, (x) => named(x, v, to)) : n.name === v && n.as !== 'const' ? to : n);
// f(p, q) := p² + q: the arguments are unknowns, there and in what they are in (NG-32; the engine's own are \\x \\y \\z, then a, b …: with more than three, p_)
function define(n: Extract<Tree, { k: 'define' }>, w: Where): string {
  const m = /^([^(]*\()([^()]*)(\)\s*:=)$/.exec(n.head);
  if (!m) return n.head + ' ' + write1(n.x, w);
  const many = m[2].split(/[,;]/).length > 3, keep = ['x', 'y', 'z'];
  let body = n.x;
  const args = m[2].split(/([,;]\s*)/).map((t, i) => {
    const v = /^\\?([\p{L}_][\p{L}\p{N}_]*)$/u.exec(t.trim());
    if (i % 2 || !v || /^(?:e|i|π|pi)$/.test(v[1])) return t;
    const own: Tree = { k: 'name', name: many && /^[a-w]$/.test(v[1]) ? v[1] + '_' : v[1], as: 'unknown', a: 0, b: 0, quoted: many && /^[a-w]$/.test(v[1]) };
    keep.push(own.name); body = named(free(body, v[1]), v[1], own);
    return write1(own, w);
  });
  return m[1] + args.join('') + m[3] + ' ' + write1(body, { ...w, top: n, real: true, define: true, keep }); // (real: f(x) := x! may be given 0.5, NG-67)
}
function call(n: Extract<Tree, { k: 'call' }>, w: Where): string {
  const own = written(n, w);
  if (own) { // (how its body was read is said where it is made, not where it is used)
    const said: Said = { read: [], variable: [], large: false, infinite: false }, s = '(' + write1(own, { ...w, deep: w.deep + 1, said }) + ')';
    w.said.large = w.said.large || said.large; w.said.infinite = w.said.infinite || said.infinite;
    return s;
  }
  let name = (n.inverse ? 'arc' : '') + n.name; // (the engine has arsinh, not arcsinh)
  if (/^arc...h$/.test(name)) name = 'ar' + name.slice(3);
  if (name === 'solve' && n.args.length === 2 && bare(n.args[0]).k === 'matrix' && bare(n.args[1]).k === 'matrix') name = 'multisolve';
  const args = apart(n.name, variables(n.name, n.args, w.said, n.sure, w.keep), w.keep), arg = (x: Tree, i: number): string => write1(bare(x), { ...w, diff: w.diff || (GAMMA_IN.has(name) && i === 0) });
  if (/^(?:sum|product)$/.test(name) && args.length >= 3 && infinite(args[2])) w.said.infinite = true;
  if (/^factorial2?$/.test(name) && args.length === 1 && large(args[0])) w.said.large = true;
  if (/^(?:gcd|lcm)$/.test(name) && args.length > 1) { const v = withZero(name, args); if (v !== '') return v; }
  if (n.name === 'root4') return 'root(' + arg(args[0], 0) + ', 4)';
  if (n.base !== undefined) return 'log(' + arg(args[0], 0) + ', ' + (n.base === 'π' ? 'pi' : n.base) + ')';
  if (name === 'factorial' && args.length === 1 && args[0].k !== 'hole') return '(' + factorial('!', args[0].k === 'name' ? { k: 'group', x: args[0], a: args[0].a, b: args[0].b } : args[0], w) + ')';
  return name + '(' + args.filter((x) => x.k !== 'hole').map(arg).join(', ') + ')';
}
// x! of a value that is not whole is a value of the gamma function; in a derivative, that of every unknown too (the engine's derivative of x! is wrong, NG-18)
function factorial(op: string, x: Tree, w: Where): string {
  if (large(x)) w.said.large = true;
  const v = op === '!' ? whole(x, w) : true;
  return v === false || (v === null && (w.diff || w.real)) ? 'gamma(' + as(x, w) + '+1)' : tight(x, w) + op;
}

const REL: Readonly<Record<string, string>> = { '=': ' = ', '≠': ' != ', '≤': ' <= ', '≥': ' >= ', '<': ' < ', '>': ' > ', '∈': ' ∈ ', '∉': ' ∉ ' };
function write1(n: Tree, w: Where): string {
  switch (n.k) {
    case 'num': return number(n.text);
    case 'text': case 'date': case 'ref': return n.text;
    case 'name': return n.as === 'unknown' ? (n.quoted ? '"' + n.name + '"' : /^[xyz]$/.test(n.name) ? n.name : /[₀-₉]$/.test(n.name) || (n.name.length > 1 && !n.name.includes('_') && Array.from(n.name).length > 1) ? '"' + n.name + '"' : '\\' + n.name) : n.name === 'π' ? 'pi' : n.name === 'inf' ? '∞' : n.name;
    case 'group': return '(' + write1(n.x, w) + ')'; // (the brackets typed stay; (10:30) is a time, D-138)
    case 'call': return call(n, w);
    case 'pow': return tight(n.base, w) + '^' + (plain(bare(n.exp)) ? as(n.exp, w) : '(' + write1(bare(n.exp), w) + ')');
    case 'prod': return factors(n.x, n.side, w);
    // (−3 dBm is the level (−3) dBm, 0.5 mW, not −(3 dBm): the minus goes with the number, NG-201)
    case 'neg': { const l = leveled(n.x); return l ? write1(l, w) : '-' + as(n.x, w); }
    case 'time': { const [h, m, s] = n.text.split(':'); return '(' + h + '+' + m + '/60' + (s ? '+' + s + '/3600' : '') + ')'; }
    case 'hole': return ''; // (the engine says what it leaves out)
    case 'sum': {
      // (A + B% is A × (1 + B/100), from the left; a percentage added to percentages alone is a number: 50% − 10% is 40%)
      let s = noDay(as(n.x[0].v, w), 0, '−', n.x, w), only = isPercent(n.x[0].v), i = 0;
      if (n.x[0].sign === '−') s = '-' + s;
      for (const t of n.x.slice(1)) {
        i++;
        const pc = isPercent(t.v), sign = t.sign === '−' ? '-' : '+';
        s = pc && !only ? '(' + s + ')*(1' + sign + as(t.v, w) + ')' : s + sign + noDay(as(t.v, w), i, '−', n.x, w);
        only = only && pc;
      }
      return s;
    }
    case 'post': {
      if (n.x.k === 'hole') other('no value');
      if (/^!/.test(n.op)) return factorial(n.op, n.x, w);
      const x = as(n.x, w);
      return n.op === '%' ? x + '/100' : n.op === '‰' ? x + '/1000' : n.op === '‱' ? x + '/10000' : x + '*' + (n.op === '°' ? 'deg' : n.op === '′' ? 'ft' : n.op === '″' ? 'in' : n.op);
    }
    case 'rel': return (n.op === '=' && w.top === n && n.l.k === 'name' && n.l.b - n.l.a === 1 ? n.l.name : rel(n.l, w)) + REL[n.op] + rel(n.r, w);
    case 'logic': if (n.x.some((x) => x.k === 'hole')) other('no value'); return n.x.map((x) => as(x, w)).join(' ' + n.op + ' ');
    case 'bits': return as(n.l, w) + ' ' + n.op + ' ' + as(n.r, w);
    case 'range': return n.op === '…' ? 'colon(' + write1(n.l, w) + ', ' + write1(n.r, w) + ')' : n.op !== '±' ? 'uncertainty(' + write1(n.l, w) + ', ' + as(n.r, w) + { '±%': '/100)', '±‰': '/1000)', '±‱': '/10000)' }[n.op] : as(n.l, w) + '±' + as(n.r, w);
    case 'not': if (n.x.k === 'hole') other('no value'); return n.op + '(' + write1(n.x, w) + ')';
    case 'list': return n.open ? n.x.map((x) => write1(x, w)).join(', ') : '(' + n.x.map((x) => write1(x, w)).join(', ') + ')';
    case 'matrix': return '[' + n.rows.map((r) => r.map((x) => (x.k === 'time' ? x.text : write1(x, w))).join(', ')).join('; ') + ']'; // ([10:30]: the row 10 to 30, D-138)
    // (expand is a word of the engine before the expression only)
    case 'to': if (/^expand(?: |$)/.test(n.to)) return 'expand ' + (n.x.k === 'where' ? write1(n.x, w) : as(n.x, w)) + n.to.slice(6); return (n.x.k === 'where' ? write1(n.x, w) : as(n.x, w)) + (/^(?:d|days?|h|hours?|min|minutes?|s|seconds?|ms)$/.test(n.to) && hasTime(n.x) && !hasUnit(n.x) ? '*h' : '') + ' to ' + n.to;
    case 'where': {
      // (the engine reads all after its to as the unit: x where x = 255 to hex, NG-68)
      if (n.x.k === 'to') return write1({ ...n.x, x: { ...n, x: n.x.x } }, w);
      const given: Record<string, boolean | null> = Object.assign({}, w.given);
      for (const y of n.by) if (y.k === 'rel' && y.op === '=' && y.l.k === 'name') given[y.l.name] = whole(y.r, w);
      // (the letters given a value are unknowns in it: 2k where k = 3)
      const names = n.by.flatMap((y) => (y.k === 'rel' && y.l.k === 'name' && (y.l.as === 'word' || y.l.as === 'unknown') ? [y.l.name] : [])), f = (x: Tree): Tree => names.reduce(free, x);
      return as(f(n.x), { ...w, given, keep: w.keep.concat(Object.keys(given)) }) + ' where ' + n.by.map((x) => write1(f(x), w)).join(' and ');
    }
    case 'define': return define(n, w);
  }
}
const rel = (n: Tree, w: Where): string => (n.k === 'name' || n.k === 'num' ? write1(n, w) : as(n, w));

/** The expression of a tree for the engine; { other }: a form that is not written yet, and why. said: filled with what is said of it; real: x is any number (a graph, the expression of a
 * function); inFunction: the expression of a function saved, in x, y and z. */
export function forEngine(n: Tree, said?: Said, real = false, inFunction = false): string | { readonly other: string } {
  try { return write1(n, { diff: false, real, top: n, deep: 0, keep: inFunction ? ['x', 'y', 'z'] : [], given: NONE, define: inFunction, spent: { n: 0 }, said: said || { read: [], variable: [], large: false, infinite: false } }); } catch (e) { return { other: unread(e).why }; }
}
/** Each letter of an expression that the engine reads as a unit, a constant or a prefix, once (S4; until then read from its text, vars.ts): in 2a, ax, a(x + 1),
 * a²x; not an unknown (\t), a variable, a letter that where gives a value, one of except, of a unit as it is written (kg), or of a longer name. calls: only in
 * the functions that take a variable. */
export function letters(n: Tree, except = '', calls = false): LetterRead[] {
  const out: LetterRead[] = [];
  const word = (name: string, not: string, num: boolean): void => {
    const w = name.slice(0, lettersBefore(name, '') || name.length); // (aln x)
    if (w.length > 4 || /[^\p{L}]/u.test(w) || (w.length > 1 && isUnit(w))) return;
    Array.from(w).forEach((c, i) => {
      if ('xyzπei'.includes(c) || not.includes(c) || out.some((r) => r.c === c)) return;
      const as = LETTERS.unit.includes(c) ? 'unit' : LETTERS.constant.includes(c) ? 'constant' : num && i === 0 && LETTERS.prefix.includes(c) ? 'prefix' : null;
      if (as) out.push({ c, as });
    });
  };
  const look = (x: Tree, not: string, told: boolean, num: boolean): void => {
    if (x.k === 'name') { if (told && x.as === 'word') word(x.name, not, num); return; }
    if (x.k === 'prod') { x.x.forEach((f, i) => look(f.v, not, told, x.side && i > 0 && x.x[i - 1].v.k === 'num')); return; }
    if (x.k === 'pow') { look(x.base, not, told, num); look(x.exp, not, told, false); return; }
    if (x.k === 'where') { look(x.x, not + x.by.map((b) => (b.k === 'rel' && b.l.k === 'name' ? b.l.name : '')).join(''), told, false); x.by.forEach((b) => look(b.k === 'rel' ? b.r : b, not, told, false)); return; }
    if (x.k === 'define') { look(x.x, not + (/\(([^()]*)\)/.exec(x.head) || ['', ''])[1], told, false); return; }
    if (x.k === 'call') {
      const before = lettersBefore(x.name, '('), name = before ? x.name.slice(before) : x.name;
      if (told && before) word(x.name.slice(0, before), not, num);
      for (const a of variables(name, x.args)) look(a, not, told || !!VARIABLE_AT[name] || name === 'dsolve', false);
      return;
    }
    parts(x).forEach((y) => look(y, not, told, false));
  };
  look(n, except, !calls, false);
  return out;
}
