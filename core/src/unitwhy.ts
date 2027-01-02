// QCalc core: why there is no answer: a unit where only a number can be (2.6.0, L05). Looked at after an answer, so it is read with the scripts that wait (qalc-tex.js).
// The letters t, m, s, h, g are units too, the tonne, the metre …: not where they are the variable of a function or of a sum (q(t) := sin(t), ∫ e^(−t) dt, d/dt sin 2t), which were all refused for a day; and what where
// and a function of the user's put in such a place is one (f(x) := 2^x, f(3 m) was 8^m).
import { BARE_NAMES } from './functions.ts';
import { OF, measureOf, type Value } from './measures.ts';
import { argsOf } from './names.ts';
import { parts, type Tree } from './tree.ts';
import { bodyTree, filled, free, putIn, variables } from './write.ts';

/** Where the unit stands in the text, and of what: '' the exponent, else the name of the function. */
export interface Found { readonly a: number; readonly b: number; readonly of: string }
const NUMBERS_ONLY: ReadonlySet<string> = new Set(BARE_NAMES.filter((f) => !/^(?:sqrt|cbrt|abs|floor|ceil|round)$/.test(f)).concat('lg factorial factorial2 gamma digamma erf erfc gcd lcm binomial comb perm zeta fibonacci bernoulli'.split(' ')));
const bared = (x: Tree): Tree => (x.k === 'group' ? bared(x.x) : x);
const number = (x: Tree): boolean => { const c = bared(x); return c.k === 'num' || (c.k === 'neg' && number(c.x)) || c.k === 'matrix'; };
const plain = (x: Tree): boolean => /^(?:A?|null)$/.test(String(measureOf(x)));

// at n itself: the exponent of 2^kWh2, 2^(3 m), the 5 kg of sin(5 kg), (5 m)!. Not an angle, nor what cancels, e^(3 s/2 s); x^m with a letter, m of a formula
function here(n: Tree, value: Value): Found | null {
  const known = (x: Tree): boolean => { const v = x.k === 'name' && (x.as === 'own' || x.as === 'ans') ? value(x.name) : null; return !!v && v.k !== 'other' && v.k !== 'refused' && !plain(v); };
  // (kWh2, s2: a unit and its power in one word)
  const has = (x: Tree): boolean => !plain(x) || known(x) || (x.k === 'group' ? has(x.x) : x.k === 'name' && x.as === 'word' && /^.+[23]$/.test(x.name) && OF.has(x.name.slice(0, -1)));
  if (n.k === 'pow') return has(n.exp) && (number(n.base) || bared(n.exp).k !== 'name' || known(bared(n.exp))) ? { a: n.exp.a, b: n.exp.b, of: '' } : null;
  if (n.k === 'post') return /^!+$/.test(n.op) && has(n.x) ? { a: n.x.a, b: n.x.b, of: n.op } : null;
  const x = n.k === 'call' && NUMBERS_ONLY.has(n.name) ? n.args.find(has) : undefined;
  return x && n.k === 'call' ? { a: x.a, b: x.b, of: n.name } : null;
}
// what is looked at under n: its variables are no units, and the values of where are in their places
function under(n: Tree): readonly Tree[] {
  if (n.k === 'define') return [argsOf((/\(([^()]*)\)/.exec(n.head) || ['', null])[1]!).filter(Boolean).reduce((x, v) => free(x, v, true), n.x)];
  return n.k === 'call' ? variables(n.name, n.args, undefined, n.sure) : n.k === 'where' ? [filled(n, { keep: [] as string[] } as unknown as Parameters<typeof filled>[1])] : parts(n);
}
/** A unit where only a number can be; null: none that is known. value: of ans, #n and a name of the user's (2^w of w := 5 kg was 1.4E1505^g). In the expression of a function of the user's the call is where it stands. */
export function unitForNumber(n: Tree, value: Value = () => null, deep = 0): Found | null {
  const at = here(n, value), b = at || deep > 6 ? null : bodyTree(n);
  if (at) return at;
  if (b && n.k === 'call' && b.params.length === n.args.length) { const u = unitForNumber(putIn(b.params.reduce((x, v) => free(x, v, true), b.t), b.params, n.args, []), value, deep + 1); if (u) return { a: n.a, b: n.b, of: u.of }; }
  for (const x of under(n)) { const u = unitForNumber(x, value, deep); if (u) return u; }
  return null;
}
