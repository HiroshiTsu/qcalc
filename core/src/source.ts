// QCalc core: a value with an error of its own, a ± b, is one source of error however often it is in what is worked out (2.3.2, ER). The engine keeps it so for a number, x·√x where x = 12±1, but
// puts what is given a name in as text: with x = 12 m ± 1 m, 1.2×10^4 ± 240 or 3 + (12±1), as after x := 12 m ± 1 m, each x had an error by itself, and the ± of the answer was that of two
// measurements (12 m ± 1 m squared as x·x was 144±17 m², x² 144±24 m²); so was #1·#1. Here each of them gets a name of its own beside the expression: ((12·m)+err1·(1·m)) … where err1 = (0±1).
import { parse, parts, whereGives, type Tree } from './tree.ts';
import { bare, forEngine } from './write.ts';
import { withoutGiven } from './engine.ts';
import { givenNames, own, ownFunction, ownValue } from './symbols.ts';

const MARK = /±|uncertainty\(/, MARKED = /, 0E\d+\)$/, LONGEST = 4000;
/** Is n a ± b of the value's own (not how far the digits of an approximate line are right, which the page writes: 0.78±5E-9)? s: the text it was read from. */
const isSource = (n: Tree, s: string): boolean => (n.k === 'range' ? n.op.startsWith('±') : n.k === 'call' && n.name === 'uncertainty' && n.args.length > 1) && n.b > n.a && MARK.test(withoutGiven(s.slice(n.a, n.b)));
const sources = (n: Tree, s: string): readonly Tree[] => (isSource(n, s) ? [n] : parts(n).flatMap((x) => sources(x, s)));
const number = (n: Tree): boolean => n.k === 'num' || ((n.k === 'neg' || n.k === 'group') && number(n.x)) || (n.k === 'prod' && n.x.every((f) => f.op === '/' || f === n.x[0]) && n.x.every((f) => number(f.v)));
const sides = (n: Tree): readonly Tree[] => (n.k === 'range' ? [n.l, n.r] : n.k === 'call' ? n.args : []);
const read = (t: string): Tree | null => { const n = parse(t); return n.k === 'other' || n.k === 'refused' ? null : n; };
/** 12±1, 12±10 %: a number for the engine, one source by itself. */
const isNumber = (n: Tree, s: string): boolean => { const x = bare(n); return isSource(x, s) && sides(x).every(number); };
/** Is there an error in n that the engine would take for another each time n is put in? */
const parted = (n: Tree, s: string): boolean => !isNumber(n, s) && sources(n, s).length > 0;
let madeOf: ((name: string) => string) | null = null;
/** The page tells what a name was given by a line, y = a·a, as long as every name in it is what it was then; '': not known. y has its value only, 144±24 m², and y/a had the errors of two measurements,
 * 12.0±2.2 m; y := a·a, which stays an expression, 12.0±1.0 m (ER-20). */
export function useMade(f: ((name: string) => string) | null): void { madeOf = f; }
/** What a line "y = a·a" gives its name, and the names of the user's in it; null: no such line, or one whose expression is another value each time or later (ans, #1, rand(), now). */
export function madeBy(line: string): { readonly body: string; readonly uses: readonly string[] } | null {
  const n = line.length > LONGEST || /ans|#|rand|now|today|time|date|["\\]/i.test(line) ? null : read(line); if (!n || n.k !== 'rel' || n.op !== '=' || n.l.k !== 'name') return null;
  const uses = new Set<string>(), look = (x: Tree): void => { if (x.k === 'name' && x.as === 'own') uses.add(x.name); parts(x).forEach(look); }; look(n.r);
  return uses.size && !uses.has(n.l.name) && typeof forEngine(n.r) === 'string' ? { body: line.slice(n.r.a, n.r.b), uses: [...uses] } : null;
}
// (what a variable of the user's stands for, for the engine; '' when it has no error in it, here or in a name it uses)
function valueOf(name: string, deep = 0): string {
  const w = ownValue(name), by = w && MARK.test(w) && madeOf ? madeOf(name) : '', v = deep < 7 ? by || w : null; if (!v || v.length > LONGEST) return '';
  const n = read(v), some = (x: Tree): boolean => (x.k === 'name' && x.as === 'own' && valueOf(x.name, deep + 1) !== '') || parts(x).some(some);
  if (!n || !(MARK.test(v) || some(n))) return '';
  const t = forEngine(n); return typeof t === 'string' ? t : '';
}
const named = (n: Tree, is: (name: string) => boolean): boolean => (n.k === 'name' && n.as === 'own' && is(n.name)) || parts(n).some((x) => named(x, is));
const partedName = (name: string): boolean => { const v = valueOf(name), n = v ? read(v) : null; return !!n && (parted(n, v) || named(n, partedName)); };
// (|a − b| of two errors: the engine adds them from end to end, 25.7±4.0 for 25.7±2.8, and its middle moves; √(re² + im²) has them beside one another, as every other function, ER-7)
const table = (n: Tree): boolean => n.k === 'matrix' || n.k === 'list' || parts(n).some(table); // (|[3±0.1, 4±0.2]| is of each element, [3 4]; it was √ of the square of the whole, another value, ER-22)
const several = (n: Tree, s: string): boolean => n.k === 'call' && n.name === 'abs' && n.args.length === 1 && sources(n.args[0]!, s).length > 1 && !table(n.args[0]!);
const matrices = (n: Tree, s: string): boolean => (n.k === 'matrix' && sources(n, s).length > 0) || parts(n).some((x) => matrices(x, s));

/** May there be an error in what t is worked out of? (a quick look, for every request: most have none) */
export const mayHave = (t: string): boolean => t.length <= LONGEST && (MARK.test(t) || Array.from(givenNames()).some((n) => MARK.test(ownValue(n) || '')));
const PART_OF: Readonly<Record<string, string>> = Object.freeze({ '±%': '/100', '±‰': '/1000', '±‱': '/10000' }), ERR = /(?<![\p{L}\p{N}_])err\d+(?![\p{L}\p{N}_])/gu, ENDS = /^(?:lowerEndpoint|upperEndpoint|midpoint)$/;
/** Functions that the engine works out of copies of their values, each with an error by itself: stdev(5±0.1, 6±0.2, 7) was 1.01±0.11, for 1.000±0.050, and det([1±0.1, 2; 3, 4]) −2.12±0.81, for −2.00±0.40. What has one
 * in it is worked out as it stands, and once a little to each side of each error: the width is that of the differences (ER-21). */
const BY_STEPS = new Set(('stdev stdevp var varp stderr meandev rms iqr quartile percentile decile trimmean winsormean weighmean cov poolvar pearson ttest pttest binomdist expondist expinv logistic normdist normdistinv pareto poisson'
  + ' rayleigh rayleightail gammadist chisqdist chisqdistinv weibulldist wblinv betadist tdist tdistinv fdist fdistinv cauchydist igamma betainc betaincinv gammainc zeta sigmoid pv nominal ispmt pmt rate nper ppmt effect fv continuous compound ipmt'
  + ' det permanent atan2 arg product').split(' '));
const unknowns = (n: Tree, bound: boolean, is: (x: Tree) => boolean): boolean => (n.k === 'name' ? !bound && n.as !== 'own' && /^[xyz]$/.test(n.name) && !is(n) : parts(n).some((x) => unknowns(x, bound || (n.k === 'call' && /^(?:product|sum|integrate|limit)$/.test(n.name)), is)));
// (betainc(3.2, …) and nper of a loan that never ends are complex numbers of real ones)
const complex = (n: Tree): boolean => (n.k === 'name' && n.name === 'i') || (n.k === 'call' && /^(?:betainc|nper)$/.test(n.name)) || parts(n).some(complex);
/** What is worked out by itself in x: the elements of a matrix, the sides of an equation, what lowerEndpoint( ) is asked of. */
const pieces = (x: Tree): readonly Tree[] => (x.k === 'group' ? [x.x] : x.k === 'rel' ? [x.l, x.r] : x.k === 'where' ? [x.x] : x.k === 'matrix' || (x.k === 'call' && ENDS.test(x.name)) ? parts(x) : []);
/** Is there such a function of values with an error in n, and nothing that has no number, or cannot be added to (an unknown, 20±1 °C)? */
function stepped(n: Tree, t: string): boolean {
  const by = n.k === 'where' ? n.by : [], given = whereGives(by); if (/[°º][CF]|"/.test(t) || given.length < by.length) return false;
  const is = (x: Tree): boolean => given.some((y) => x.k === 'name' && y.l.name === x.name), err = (x: Tree): boolean => isSource(x, t) || (x.k === 'name' && ((is(x) && given.some((y) => y.l.name === x.name && sources(y.r, t).length > 0)) || (x.as === 'own' && valueOf(x.name) !== ''))) || parts(x).some(err);
  const some = (x: Tree): boolean => (x.k === 'call' && BY_STEPS.has(x.name) && x.args.some(err)) || parts(x).some(some), inner = (x: Tree): boolean => x.k === 'where' || parts(x).some(inner), free = (x: Tree): boolean => unknowns(x, false, is);
  const good = (x: Tree): boolean => (pieces(x).length ? pieces(x).every(good) : !(free(x) && err(x)));
  return some(n.k === 'where' ? n.x : n) && !(n.k === 'where' ? [n.x, ...given.map((y) => y.r)] : [n]).some(inner) && !given.some((y) => free(y.r)) && good(n);
}
// (x = 1/8 to %: the engine answers 100(x = 1/8)%, the % of an equation; what x is goes alone, and "x =" is put before its answer, EQ-1)
const PER = /^\(([xyz]) = (.+)\) to ([%‰])$/;
/** The expression for the engine with each error a name, where one is in it more than once or would be; else as it is. */
export function onceEach(t: string): string {
  const p = PER.exec(t); if (p) return onceEach(p[2]! + ' to ' + p[3]!);
  if (!mayHave(t)) return t;
  if (!t.includes('"')) return onceIn(t);
  // (rate·rate where rate = 12 m ± 1 m: a name of more than a letter goes in quotes, as text, which is read as a name here; the engine's inverse() has another width with it)
  let u = t, k = 0;
  for (const w of new Set(Array.from(t.matchAll(/ (?:where|and) ("[^"]+") = /g), (m) => m[1]!))) { let q; do q = 'err' + ++k; while (t.includes(q) || own(q)); u = u.split(w).join(q); }
  const e = u.includes('"') ? u : onceIn(u);
  return u.includes('"') || (e === u && !u.includes('inverse(')) ? t : e;
}
function onceIn(t: string): string {
  const n = read(t); if (!n || n.k === 'define') return t;
  // (v = a·a gives v its value: save(…) where …, for the engine asks whether they are the same when a where follows v = …)
  const gives = n.k === 'rel' && n.op === '=' && !n.asks && n.l.k === 'name' && !t.slice(n.l.a, n.l.b).startsWith('\\') ? n : null, top = n.k === 'to' ? n.x : gives ? gives.r : n;
  const lines = new Set<string>(); // (the errors with a mark, value.ownSpread and marked, seen)
  let where = 0;
  const needs = (x: Tree): boolean => {
    if (isSource(x, t)) { const s = t.slice(x.a, x.b); if (!MARKED.test(s)) return false; if (lines.has(s)) return true; lines.add(s); return false; }
    if (x.k === 'where') { where += x === top ? 0 : 1; if (whereGives(x.by).some((q) => parted(q.r, t))) return true; }
    if (x.k === 'call' && ((ownFunction(x.name) && x.args.some((a) => parted(a, t))) || (!isSource(x, t) && x.name !== 'uncertainty' && x.args.some((a) => matrices(a, t))))) return true;
    if ((x.k === 'pow' && matrices(x.base, t)) || several(x, t)) return true;
    return (x.k === 'name' && x.as === 'own' && partedName(x.name)) || parts(x).map(needs).includes(true);
  };
  const steps = stepped(top, t), given = top.k === 'where' ? whereGives(top.by) : []; if (!steps && (!needs(n) || where)) return t;
  const names = new Map<string, string>(), by: string[] = [], ends = new Map<string, readonly [string, string]>(); let good = true, k = 0;
  const name = (key: string, value: string, middle = '0', width = '1'): string => {
    let q = names.get(key);
    if (!q) { do q = 'err' + ++k; while (t.includes(q) || own(q)); names.set(key, q); by.push(q + ' = (' + value + ')'); ends.set(q, [middle, width]); }
    return q;
  };
  const put = (s: string, root: Tree, from: string, skip: readonly string[], a: number, b: number): string => {
    const cuts: (readonly [number, number, string])[] = [];
    (function look(x: Tree): void {
      if (isSource(x, s)) {
        const text = s.slice(x.a, x.b), key = MARKED.test(text) ? text : from + ':' + x.a, [l, r] = sides(x), of = (y: Tree): string => (y.k === 'group' ? s.slice(y.a, y.b) : '(' + s.slice(y.a, y.b) + ')');
        if (sources(l!, s).concat(sources(r!, s)).length) { good = false; return; }
        const part = x.k === 'call' ? x.args.length < 3 : x.k === 'range' && x.op !== '±';
        cuts.push([x.a, x.b, sides(x).every(number) ? name(key, text, of(l!), part ? of(l!) + '*' + of(r!) + ((x.k === 'range' && PART_OF[x.op]) || '') : of(r!)) : '(' + of(l!) + '+' + name(key, '0±1') + '*' + (part ? '(' + of(l!) + '*' + of(r!) + ')' : of(r!)) + ')']); return;
      }
      if (several(x, s) && x.k === 'call') { const y = x.args[0]!, e = '(' + put(s, y, from, skip, y.a, y.b) + ')'; cuts.push([x.a, x.b, 'sqrt(re' + e + '^2+im' + e + '^2)']); return; }
      const y = steps && x.k === 'name' && given.find((q) => q.l.name === x.name); if (y) { cuts.push([x.a, x.b, '(' + put(t, y.r, x.k === 'name' ? x.name : '', [], y.r.a, y.r.b) + ')']); return; }
      if (x.k === 'name' && x.as === 'own' && !skip.includes(x.name)) { const v = valueOf(x.name), w = v ? read(v) : null; if (w) { cuts.push([x.a, x.b, '(' + put(v, w, x.name, [], 0, v.length) + ')']); return; } }
      parts(x).forEach(look);
    })(root);
    let out = '', at = a;
    for (const [i, j, w] of cuts.sort((p, q) => p[0] - q[0])) { if (i < at || j <= i || j > b) good = false; out += s.slice(at, i) + w; at = j; }
    return out + s.slice(at, b);
  };
  if (gives && t.slice(gives.l.b, top.a).trim() !== '=') return t;
  // (what is worked out by its steps: an element of a matrix, and what lowerEndpoint( ) is asked of, by itself)
  if (steps) {
    const F = (e: string, at: string, step: string): string => e.replace(ERR, (q) => { const v = ends.get(q)!; return q === at ? '(' + v[0] + step + v[1] + ')' : v[0]; }), twice = complex(top);
    const out = (x: Tree): string => {
      const at = pieces(x), e = at.length ? '' : put(t, x, '', [], x.a, x.b), used = [...new Set(e.match(ERR) || [])];
      if (at.length) { let r = '', i = x.a; for (const y of at) { r += t.slice(i, y.a) + out(y); i = y.b; } return x.k === 'where' ? r : r + t.slice(i, x.b); }
      const far = (f: string): string => 'sqrt(' + used.map((q) => f + '((' + F(e, q, '+1E-5*') + ')-(' + F(e, q, '-1E-5*') + '))^2').join('+') + ')';
      return used.length ? 'uncertainty(' + F(e, '', '') + ', (' + (twice ? far('re') + '+i*' + far('im') : far('')) + ')/2E-5, 0)' : e;
    };
    const e = t.slice(0, top.a) + out(top) + t.slice(top.b); return good && e.length < 30000 ? e : t;
  }
  const inside = put(t, top, '', top.k === 'where' ? whereGives(top.by).map((q) => q.l.name) : [], top.a, top.b);
  if (!good || !by.length || (gives && top.k === 'where')) return t;
  if (gives) return 'save((' + inside + '), "' + t.slice(gives.l.a, gives.l.b) + '", "Temporary", "", 1) where ' + by.join(' and ');
  return t.slice(0, top.a) + (top.k === 'where' ? inside + ' and ' : '(' + inside + ') where ') + by.join(' and ') + t.slice(top.b);
}

/** The value of a name of the calculation notes, whose text is put in for it: each error in it with a mark of its own, by the name, so that w·w is of one (12 m ± 1 m: 144±24 m², it was 144±17). */
export function marked(t: string, name: string): string {
  if (t.length > LONGEST || !MARK.test(t)) return t;
  const n = read(t); if (!n) return t;
  let id = 7n, out = '', at = 0; for (const c of name) id = (id * 131n + BigInt(c.codePointAt(0)!)) % 1000003n;
  const l = sources(n, t).slice().sort((x, y) => x.a - y.a); if (l.some((x) => sides(x).some((y) => sources(y, t).length))) return t;
  l.forEach((x, i) => {
    const s = t.slice(x.a, x.b), [a, b] = sides(x).map((y) => t.slice(y.a, y.b)), of = (x.k === 'range' && PART_OF[x.op]) || '', part = of || (x.k === 'call' && x.args.length < 3);
    out += t.slice(at, x.a) + (MARKED.test(s) ? s : 'uncertainty(' + a + ', ' + (part ? '(' + a + ')*(' + b + of + ')' : b) + ', 0E' + (id * 100n + BigInt(i % 100)) + ')'); at = x.b;
  });
  return out + t.slice(at);
}
/** An expression for the engine without the marks of its lines (value.ownSpread): uncertainty(12, 1, 0E3) is uncertainty(12, 1, 0), which it says as 12±1. */
export const unmarked = (t: string): string => t.replace(/, 0E\d+\)/g, ', 0)');

/** What is shown of the answer to sent, worked out so: without the form before ≈ that has the names for the errors in it (that of an equation, x ≈ 2.0±0.1 or x ≈ −2.0±0.1, stays), and what was read as it was typed, but for
 * v = a·a, whose save(…, "v", …) tells the page which name has a value now. */
export function answered(r: { readonly result?: unknown; readonly parsed?: unknown; readonly approx?: unknown }, typed: string, sent: string): { readonly result?: unknown; readonly parsed: string; readonly approx: boolean; readonly comparison?: boolean } {
  const p = PER.exec(sent); if (p && typeof r.result === 'string') { const l = r.result.split(' ≈ '), one = MARK.test(p[2]!) ? l.pop()! : r.result; return { result: p[1]! + (r.approx && !/ [=≈] /.test(one) ? ' ≈ ' : ' = ') + one, parsed: typed, approx: !!r.approx, comparison: true }; }
  const said = String(r.parsed || ''), t = typeof r.result === 'string' && (read(sent) || { k: '' }).k !== 'rel' ? r.result.split(' ≈ ').pop() : r.result;
  return { ...(t === undefined ? {} : { result: t }), parsed: said.startsWith('save(') ? said : typed, approx: !!r.approx || t !== r.result };
}

/** Has the answer of t the width of all the errors in it together, from end to end, wider than theirs beside one another? That of a function worked out of copies has (det, stdev) where it is not worked out by its steps, and of |…| as the engine works it out (named:
 * t went as onceEach writes it). It is said. */
export function isWide(t: string, named: boolean): boolean {
  if (t.length > LONGEST || !MARK.test(t)) return false;
  const n = read(t); if (n && named && stepped(n.k === 'to' ? n.x : n, t)) return false;
  const some = (x: Tree): boolean => (x.k === 'call' && ((!named && several(x, t)) || (BY_STEPS.has(x.name) && x.args.some((a) => sources(a, t).length > 0)) || (/^(?:integrate|mod|rem)$/.test(x.name) && sources(x.args[0]!, t).length > 0 && x.args.slice(1).some((a) => sources(a, t).length > 0)))) || parts(x).some(some);
  return !!n && some(n);
}
