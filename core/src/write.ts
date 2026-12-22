// QCalc core: a tree (tree.ts) written for the engine, with every bracket and every ×: nothing is left for the engine to guess (2.2.1, D-133). No value is worked
// out here: a number goes as it was typed.
import { PERCENT_IN_BRACKETS, other, unread, type Tree, type Factor } from './tree.ts';
import { isWhole } from './functions.ts';
import { ownWhole } from './symbols.ts';
import { WHOLE, LIMITS, VARIABLE_AT, inWord } from './vars.ts';

/** What is said of an expression beside its text: read: the functions whose variable was written second and is put in its place (integrate(f, x, 0, 1)); large: a
 * factorial too large to be worked out; infinite: a sum or a product to ∞ (the engine works out neither). */
export type Said = { read: string[]; large: boolean; infinite: boolean };
type Where = { readonly diff: boolean; readonly said: Said }; // (diff: in what is differentiated)
const GAMMA_IN: ReadonlySet<string> = new Set(['diff', 'extremum', 'elasticity']);
const NAME: Readonly<Record<string, string>> = { root4: 'root', arcsinh: 'arsinh', arccosh: 'arcosh', arctanh: 'artanh', arcsech: 'arsech', arccsch: 'arcsch', arccoth: 'arcoth' };
const TEXT_ARGS: ReadonlySet<string> = new Set(['atom', 'planet', 'code', 'base', 'hex', 'oct', 'bin', 'bcd', 'roman', 'len', 'char']);

const bare = (n: Tree): Tree => (n.k === 'group' ? bare(n.x) : n);
const plain = (n: Tree): boolean => (n.k === 'num' ? !/[eE]/.test(n.text) || /^0x/i.test(n.text) : n.k === 'name' || n.k === 'call' || n.k === 'matrix' || n.k === 'text' || n.k === 'date' || n.k === 'list' || n.k === 'ref');
const isPercent = (n: Tree): boolean => { const y = PERCENT_IN_BRACKETS() ? bare(n) : n, x = y.k === 'neg' ? bare(y.x) : y; return x.k === 'post' && (x.op === '%' || x.op === '‰'); };

function number(t: string): string { return t.replace('−', '-').replace(/\.$/, '').replace(/^\./, '0.'); }
// as an operand: in brackets, unless it is one word
const as = (n: Tree, w: Where): string => (plain(n) ? write1(n, w) : n.k === 'group' ? as(n.x, w) : '(' + write1(n, w) + ')');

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
function factors(all: readonly Factor[], side: boolean, w: Where): string {
  const x = side ? mixed(all, w) : all;
  let s = as(x[0].v, w), last = x[0].v;
  for (const { op, v } of x.slice(1)) {
    // (2k, 3M: a thousand and a million right after a number, as the engine has them)
    const big = side && last.k === 'num' && v.k === 'name' && v.as === 'word' ? { k: '1000', M: '1000000' }[v.name] : undefined;
    last = v;
    if (big !== undefined) s += '*' + big;
    else if (op === '×') s += '*' + as(v, w);
    else if (op === '/') s += '/' + as(v, w);
    else if (op === '∩' || op === '∖' || op === '∠') s = '(' + s + op + as(v, w) + ')';
    else if (op === '//') s = 'trunc(' + s + '/' + as(v, w) + ')';
    else if (op === 'mod' || op === 'rem' || op === 'div' || op === 'cross' || op === 'dot' || op === 'hadamard') s = op + '(' + s + ', ' + write1(v, w) + ')';
    else s = '((' + s + ') ' + op + ' ' + as(v, w) + ')';
  }
  return s;
}

/** Is the value a whole number for sure (true), a number not whole for sure (false), or not known to be a number (null)? */
function whole(n: Tree): boolean | null {
  const all = (l: readonly Tree[]): boolean | null => { let r: boolean | null = true; for (const x of l) { const v = whole(x); if (v === null) return null; r = r && v; } return r; };
  switch (n.k) {
    case 'num': return /^0[xbo]/i.test(n.text) || wholeText(n.text);
    case 'group': return whole(n.x);
    case 'neg': return whole(n.x);
    case 'name': return n.as === 'const' ? (/^(?:pi|π|e)$/.test(n.name) ? false : null) : n.as === 'own' ? ownWhole(n.name) : null;
    case 'sum': return n.x.some((t) => isPercent(t.v)) ? (all(n.x.map((t) => t.v)) === null ? null : false) : all(n.x.map((t) => t.v));
    case 'prod': {
      const r = all(n.x.map((f) => f.v));
      if (r !== true || n.x.every((f) => f.op !== '/')) return r;
      const a = bare(n.x[0].v), b = bare(n.x[1].v); // (6/2)
      return n.x.length === 2 && a.k === 'num' && b.k === 'num' && /^\d+$/.test(a.text) && /^\d+$/.test(b.text) && BigInt(b.text) !== BigInt(0) && BigInt(a.text) % BigInt(b.text) === BigInt(0);
    }
    case 'pow': { const r = all([n.base, n.exp]), e = bare(n.exp); return r === true ? e.k !== 'neg' : r; }
    case 'post': { const r = whole(n.x); return r === null ? null : /^!/.test(n.op) && r; }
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
// n with the letter v an unknown wherever it stands (2t, πt, xt)
function free(n: Tree, v: string): Tree {
  const f = (x: Tree): Tree => free(x, v), at = { a: n.a, b: n.b };
  switch (n.k) {
    case 'name': {
      if (n.name === v && n.as !== 'const') return { ...n, as: 'unknown' };
      if (n.as !== 'word' || v.length !== 1) return n;
      const i = inWord(n.name, v, '');
      if (!i.length) return n;
      return { k: 'prod', side: true, x: Array.from(n.name).map((c, j): Factor => ({ op: j ? '×' : '', v: { k: 'name', name: c, as: c === v ? 'unknown' : 'word', ...at } })), ...at };
    }
    case 'call': return { ...n, args: n.args.map(f) };
    case 'pow': return { ...n, base: f(n.base), exp: f(n.exp) };
    case 'prod': return { ...n, x: n.x.map((q) => ({ op: q.op, v: f(q.v) })) };
    case 'sum': return { ...n, x: n.x.map((q) => ({ sign: q.sign, v: f(q.v) })) };
    case 'neg': case 'post': case 'not': case 'group': return { ...n, x: f(n.x) };
    case 'rel': case 'bits': case 'range': return { ...n, l: f(n.l), r: f(n.r) };
    case 'logic': case 'list': return { ...n, x: n.x.map(f) };
    case 'matrix': return { ...n, rows: n.rows.map((r) => r.map(f)) };
    default: return n;
  }
}
const parts = (n: Tree): readonly Tree[] => { switch (n.k) {
  case 'call': return n.args; case 'pow': return [n.base, n.exp]; case 'prod': case 'sum': return n.x.map((q: { readonly v: Tree }) => q.v); case 'neg': case 'post': case 'not': case 'group': case 'to': case 'define': return [n.x];
  case 'rel': case 'bits': case 'range': return [n.l, n.r]; case 'logic': case 'list': return n.x; case 'matrix': return n.rows.flat(); case 'where': return [n.x].concat(n.by); default: return [];
} };
const uses = (n: Tree, v: string): boolean => (n.k === 'name' ? (n.name === v && n.as !== 'const') || (n.as === 'word' && v.length === 1 && inWord(n.name, v, '').length > 0) : parts(n).some((x) => uses(x, v)));
/** The arguments of f with the variable where the engine has it (integrate(f, x, 0, 1) is integrate(f, 0, 1, x)), for the drawing. */
export function ordered(f: string, args: readonly Tree[], sure = false): readonly Tree[] {
  if (!VARIABLE_AT[f]) return args;
  const out = variables(f, args, { read: [], large: false, infinite: false }, sure);
  return out.map((x) => args.find((y) => y.a === x.a && y.b === x.b && y.b > y.a) || x);
}
function variables(f: string, args: readonly Tree[], said: Said, sure = false): readonly Tree[] {
  const at = VARIABLE_AT[f];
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
    const first = !B ? true : A.unknown !== B.unknown ? A.unknown : a !== b ? a : A.v === 'x' || B.v === 'x' ? A.v === 'x' : n === 1 || !letter(args[2]);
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
function call(n: Extract<Tree, { k: 'call' }>, w: Where): string {
  let name = NAME[n.name] || n.name;
  if (n.inverse) name = /h$/.test(name) ? 'ar' + name : 'arc' + name;
  if (name === 'solve' && n.args.length === 2 && bare(n.args[0]).k === 'matrix' && bare(n.args[1]).k === 'matrix') name = 'multisolve';
  const args = variables(n.name, n.args, w.said, n.sure), arg = (x: Tree, i: number): string => write1(bare(x), { diff: w.diff || (GAMMA_IN.has(name) && i === 0), said: w.said });
  if (/^(?:sum|product)$/.test(name) && args.length >= 3 && infinite(args[2])) w.said.infinite = true;
  if (/^factorial2?$/.test(name) && args.length === 1 && large(args[0])) w.said.large = true;
  if (/^(?:gcd|lcm)$/.test(name) && args.length > 1) { const v = withZero(name, args); if (v !== '') return v; }
  if (n.name === 'root4') return 'root(' + arg(args[0], 0) + ', 4)';
  if (n.base !== undefined) return 'log(' + arg(args[0], 0) + ', ' + n.base + ')';
  if (name === 'factorial' && args.length === 1) return '(' + factorial('!', args[0], w) + ')';
  if (name === 'subtract' && args.length > 1) return '(' + args.map((x) => as(x, w)).join('-') + ')';
  if (TEXT_ARGS.has(name) && args.some((x) => JSON.stringify(x).includes('"op":"%"'))) other('a percentage of a text');
  return name + '(' + args.map(arg).join(', ') + ')';
}
// x! of a value that is not whole is a value of the gamma function; in a derivative, that of every unknown too (the engine's derivative of x! is wrong, NG-18)
function factorial(op: string, x: Tree, w: Where): string {
  if (large(x)) w.said.large = true;
  const v = op === '!' ? whole(x) : true;
  return v === false || (v === null && w.diff) ? 'gamma(' + as(x, w) + '+1)' : as(x, w) + op;
}

const REL: Readonly<Record<string, string>> = { '=': ' = ', '≠': ' != ', '≤': ' <= ', '≥': ' >= ', '<': ' < ', '>': ' > ', '∈': ' ∈ ', '∉': ' ∉ ' };
function write1(n: Tree, w: Where): string {
  switch (n.k) {
    case 'num': return number(n.text);
    case 'text': case 'date': case 'ref': return n.text;
    case 'name': return n.as === 'unknown' ? (/^[xyz]$/.test(n.name) ? n.name : n.name.length > 1 && !/[₀-₉_]/.test(n.name) && Array.from(n.name).length > 1 ? '"' + n.name + '"' : '\\' + n.name) : n.name === 'π' ? 'pi' : n.name === 'inf' ? '∞' : n.name;
    case 'group': return write1(n.x, w);
    case 'call': return call(n, w);
    case 'pow': return as(n.base, w) + '^' + (plain(bare(n.exp)) ? as(n.exp, w) : '(' + write1(bare(n.exp), w) + ')');
    case 'prod': return factors(n.x, n.side, w);
    case 'neg': return '-' + as(n.x, w);
    case 'sum': {
      // (A + B% is A × (1 + B/100), from the left; a percentage added to percentages alone is a number: 50% − 10% is 40%)
      let s = as(n.x[0].v, w), only = isPercent(n.x[0].v);
      if (n.x[0].sign === '−') s = '-' + s;
      for (const t of n.x.slice(1)) {
        const pc = isPercent(t.v), sign = t.sign === '−' ? '-' : '+';
        s = pc && !only ? '(' + s + ')*(1' + sign + as(t.v, w) + ')' : s + sign + as(t.v, w);
        only = only && pc;
      }
      return s;
    }
    case 'post': {
      if (/^!/.test(n.op)) return factorial(n.op, n.x, w);
      const x = as(n.x, w);
      return n.op === '%' ? x + '/100' : n.op === '‰' ? x + '/1000' : x + '*' + (n.op === '°' ? 'deg' : n.op === '′' ? 'ft' : n.op === '″' ? 'in' : n.op);
    }
    case 'rel': return rel(n.l, w) + REL[n.op] + rel(n.r, w);
    case 'logic': return n.x.map((x) => as(x, w)).join(' ' + n.op + ' ');
    case 'bits': return as(n.l, w) + ' ' + n.op + ' ' + as(n.r, w);
    case 'range': return n.op === '±%' ? 'uncertainty(' + write1(n.l, w) + ', ' + as(n.r, w) + '/100)' : as(n.l, w) + '±' + as(n.r, w);
    case 'not': return n.op + '(' + write1(n.x, w) + ')';
    case 'list': return '(' + n.x.map((x) => write1(x, w)).join(', ') + ')';
    case 'matrix': return '[' + n.rows.map((r) => r.map((x) => write1(x, w)).join(', ')).join('; ') + ']';
    case 'to': return as(n.x, w) + ' to ' + n.to;
    case 'where': return as(n.x, w) + ' where ' + n.by.map((x) => write1(x, w)).join(' and ');
    case 'define': return n.head + ' ' + write1(n.x, w);
    case 'hole': return other('a hole');
  }
}
const rel = (n: Tree, w: Where): string => (n.k === 'name' || n.k === 'num' ? write1(n, w) : as(n, w));

/** The expression of a tree for the engine; { other }: a form that is not written yet, and why. said: filled with what is said of it. */
export function forEngine(n: Tree, said?: Said): string | { readonly other: string } {
  try { return write1(n, { diff: false, said: said || { read: [], large: false, infinite: false } }); } catch (e) { return { other: unread(e).why }; }
}
