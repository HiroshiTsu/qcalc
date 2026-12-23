// QCalc core: what the page asks about an expression before and after it is worked out (2.2.1, S5 of handoff/plan/one-parser-221.md): which calls are in it and
// with what, whether decimals are typed, what is worth a notice. From its tree; until then from its text, by patterns that a space or a missing bracket got past.
import { parse, type Tree } from './tree.ts';
import { variables, bare, parts } from './write.ts';
import { CIRCULAR } from './functions.ts';

/** A call in the expression: its values as the engine orders them (f, from, to, variable), as typed ('undefined', a letter: put in by the engine's rules). whole: it is all
 * of the expression; first: the expression begins with it; closed: ∫ and lim without limits typed have none. text: the call as typed. */
export type Call = { readonly name: string; readonly args: readonly string[]; readonly trees: readonly Tree[]; readonly typed: number; readonly whole: boolean; readonly first: boolean; readonly text: string; readonly inverse: boolean; readonly bare: boolean; readonly named: string };
type Asked = { readonly tree: Tree; readonly calls: readonly Call[]; readonly names: ReadonlySet<string>; readonly decimal: boolean };

const lead = (n: Tree): Tree => { const x = bare(n); return x.k === 'prod' ? lead(x.x[0].v) : x.k === 'sum' && x.x[0].sign === '+' ? lead(x.x[0].v) : x.k === 'pow' ? lead(x.base) : x.k === 'post' || x.k === 'to' || x.k === 'where' ? lead(x.x) : x.k === 'rel' ? lead(x.l) : x; };
let last = '', kept: Asked | null = null;
/** What is in the expression; null: it is not read. */
export function asked(t: string): Asked | null {
  if (t === last) return kept;
  const tree = parse(t), calls: Call[] = [], names = new Set<string>();
  last = t; kept = null;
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
const INFINITE = new Set(['∞', 'inf', 'infinity']);
const within = (n: Tree, is: (x: Tree) => boolean): boolean => is(n) || parts(n).some((x) => within(x, is));
const infinite = (n: Tree | undefined): boolean => !!n && within(n, (x) => x.k === 'name' && INFINITE.has(x.name));
const letters = (n: Tree): boolean => within(n, (x) => (x.k === 'name' && !/^(?:∞|inf|infinity|π|pi|e)$/.test(x.name)) || x.k === 'call');
/** Is one of these called in it? */
export const calls = (t: string, ...names: readonly string[]): readonly Call[] => { const a = asked(t); return a ? a.calls.filter((c) => names.includes(c.name)) : []; };
/** Is a value with its uncertainty in it: a ± b, or as it is written to the engine for 9 ± 1% (uncertainty(9, 1/100))? Its ± is what was asked, no digits lost (NG-509). */
export const unsure = (t: string): boolean => t.includes('±') || calls(t, 'uncertainty', 'interval').length > 0;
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
    return x.k === 'prod' && x.x.some((q, i) => i > 0 && q.op === '/' && isV(q.v) && ln1(x.x[i - 1].v));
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
/** Is the name v in it (i, a letter)? */
export const uses = (t: string, v: string): boolean => { const a = asked(t); return !!a && a.names.has(v); };
/** Does it work on the bits: & | xor ~ << >> shift()? */
export const bitwise = (t: string): boolean => { const a = asked(t); return !!a && within(a.tree, (x) => x.k === 'bits' || (x.k === 'logic' && /^(?:[&|]|xor)$/.test(x.op)) || (x.k === 'not' && x.op === '~') || (x.k === 'call' && /^(?:shift|xor|bit)/.test(x.name))); };
/** The letters alone that stand in it as they are, not the variable of a sum or an integral, not a function's (a before a bracket), with their places: for the sliders. */
export function lettersAt(t: string): { readonly name: string; readonly a: number; readonly b: number }[] {
  const s = asked(t), out: { name: string; a: number; b: number }[] = [], seen = new Set<number>();
  if (s) (function look(n: Tree): void {
    // (kθ, aπ: k and a, as θ and π end a name; 2kx is 2000 x, ax a word)
    if (n.k === 'name' && n.as === 'word' && t.slice(n.a, n.b) === n.name && t[n.a - 1] !== '\\' && !seen.has(n.a)) for (const m of n.name.matchAll(/[^θπ]+/gu)) {
      const at = n.a + m.index, to = at + m[0].length;
      if (/^[a-zA-Z]$/.test(m[0]) && !/^(?:(?![θπ])\p{L}|\s*\()/u.test(t.slice(to)) && !/(?![θπ])\p{L}/u.test(t.charAt(at - 1))) { seen.add(n.a); out.push({ name: m[0], a: at, b: to }); }
    }
    (n.k === 'call' ? variables(n.name, n.args, undefined, n.sure) : parts(n)).forEach(look);
  })(s.tree);
  return out.sort((x, y) => x.a - y.a);
}
/** Is a function of an angle in it: sin, arctan (not sinh), atan2 … */
export const angled = (t: string): boolean => { const a = asked(t); return !!a && a.calls.some((c) => CIRCULAR.includes(c.name.replace(/^a(?:rc)?/, '')) || /^(?:atan2|cis|sinc)$/.test(c.name)); };
const ANGLES = new Set([15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 210, 225, 240, 270, 300, 315, 330, 360].map(String));
/** What is worth a line under the answer. list: values between ","; thousands: 1,000 as two of them; calls: the names before brackets (called: with the brackets
 * right after it, not xy²(3)); angle: sin(30); root: (−8)^(1/3); many: 5!!, (n)!!! */
export type Notice = { readonly list: boolean; readonly thousands: string; readonly calls: ReadonlyMap<string, boolean>; readonly angle: readonly [string, string] | null; readonly root: readonly [string, string] | null; readonly many: { readonly n: string; readonly op: string } | null };
export function notices(t: string): Notice | null {
  const a = asked(t);
  if (!a) return null;
  const top = a.tree, list = top.k === 'list' && !!top.open, called = new Map<string, boolean>();
  let angle: readonly [string, string] | null = null, root: readonly [string, string] | null = null, many: { n: string; op: string } | null = null;
  const sign = (n: Tree): readonly [string, string] | null => { const x = bare(n), y = x.k === 'neg' ? bare(x.x) : x; return y.k === 'num' ? [x.k === 'neg' ? '−' : '', y.text] : null; };
  const name = (n: string, now: boolean): void => { if (Array.from(n).length > 1) called.set(n, now || !!called.get(n)); };
  for (const c of a.calls) {
    if (!c.bare && /^[\p{L}_]/u.test(c.named)) name(c.named, /* (₅C₂ has no name of a function to look for) */ c.text.slice(c.named.length).trimStart()[0] === '(');
    const s: readonly [string, string] | null = !angle && c.trees.length === 1 && !c.inverse && CIRCULAR.includes(c.name) ? sign(c.trees[0]) : null;
    if (s && ANGLES.has(s[1])) angle = [c.name + '(' + s[0] + s[1] + ')', s[0] + s[1]];
  }
  (function look(n: Tree): void {
    if (n.k === 'prod' && n.side) n.x.forEach((q, i) => { const p = i ? n.x[i - 1].v : q.v, b = p.k === 'pow' ? p.base : p; if (i && b.k === 'name' && (q.v.k === 'group' || q.v.k === 'list')) name(b.name, b === p && b.b === q.v.a); });
    if (n.k === 'pow' && !root) { const s = n.base.k === 'group' && sign(n.base), e = bare(n.exp); if (s && s[0] && e.k === 'prod' && e.x.length === 2 && e.x[1].op === '/') { const o = bare(e.x[0].v), d = bare(e.x[1].v); if (o.k === 'num' && o.text === '1' && d.k === 'num' && /^\d*[13579]$/.test(d.text)) root = [s[1], d.text]; } }
    if (n.k === 'post' && !many && /^!!/.test(n.op)) many = { n: n.x.k === 'num' ? n.x.text : '', op: n.op };
    parts(n).forEach(look);
  })(top);
  const m = list && /^[^]*?(?<![\d.,])(\d{1,3}(?:,\d{3})+)(?![\d,])/.exec(t);
  return { list, thousands: m ? m[1] : '', calls: called, angle, root, many };
}
