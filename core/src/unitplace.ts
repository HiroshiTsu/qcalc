// QCalc core: a unit where only a number can be (2.6.0, L05), in the script of texread.ts (qalc-tex.js): it is asked for when there is no answer, or one that is a function left as it was.
import { BARE_NAMES } from './functions.ts';
import { isUnit, measureOf } from './measures.ts';
import type { Value } from './measures.ts';
import { parts } from './tree.ts';
import type { Tree } from './tree.ts';
// (a where gives its letters values: not looked into)
const inside = (n: Tree): readonly Tree[] => (n.k === 'where' ? [] : parts(n));
const NUMBERS_ONLY: ReadonlySet<string> = new Set(BARE_NAMES.filter((f) => !/^(?:sqrt|cbrt|abs|floor|ceil|round)$/.test(f)).concat('lg factorial factorial2 gamma digamma erf erfc gcd lcm binomial comb perm zeta fibonacci bernoulli'.split(' ')));
// (a time is a number here, 2^(1:30) is 2^1.5, as in what the engine is sent: RED E15)
const untimed = (x: Tree): Tree => (x.k === 'time' ? { k: 'num', text: '1', a: x.a, b: x.b } : x.k === 'group' || x.k === 'neg' ? { ...x, x: untimed(x.x) } : x.k === 'sum' || x.k === 'prod' ? { ...x, x: x.x.map((q) => ({ ...q, v: untimed(q.v) })) } : x) as Tree;
/**
 * A unit where only a number can be: the exponent of 2^kWh2, 2^(3 m), the 5 kg of sin(5 kg), (5 m)!; where it stands in the text, and of what: '' the exponent, else the name of the function. null: none that is known. (2.6.0,
 * L05: 2^kWh2 was "the number is too large", and = sin(5 kg) an answer.) Not an angle, nor what cancels, e^(3 s/2 s); x^m with a letter, m of a formula. value: of ans, #n and a name of the user's (2^w of w := 5 kg was
 * 1.4E1505^g).
 */
export function unitForNumber(n0: Tree, value: Value = () => null): UnitAt | null {
  const letter = (x: Tree): boolean => x.k === 'name' && x.as === 'word' && Array.from(x.name).length === 1, core = (x: Tree): Tree => (x.k === 'group' ? core(x.x) : x);
  const number = (x: Tree): boolean => { const c = core(x); return c.k === 'num' || (c.k === 'neg' && number(c.x)) || c.k === 'matrix'; }, of = (x: Tree): boolean => !/^(?:A?|null)$/.test(String(measureOf(untimed(x))));
  const known = (x: Tree): boolean => { const v = x.k === 'name' && (x.as === 'own' || x.as === 'ans') ? value(x.name) : null; return !!v && v.k !== 'other' && v.k !== 'refused' && of(v); };
  // bound: a letter that is a variable here, no unit: the t of sum(t!, 1, 3, t), the m of f(m) := sin(2 m); any letter in an equation and in a function that may take a variable (diff(sin(3 h)), f(2 t) of the user's)
  // (a power of a letter is algebra: x^(3 m), a^(2 t); x^(5 kg) is not)
  const letters = (x: Tree): boolean => letter(x) || inside(x).some(letters), algebra = (x: Tree): boolean => letter(core(x)) || (!of(x) && letters(x));
  const look = (n: Tree, among: (name: string) => boolean): UnitAt | null => {
    const bound = n.k === 'pow' && algebra(n.base) ? (): boolean => true : among, within = (x: Tree): boolean => (letter(x) && bound((x as { readonly name: string }).name)) || inside(x).some(within);
    // (kWh2, s2: a unit and its power in one word)
    const has = (x: Tree): boolean => known(x) || (!within(x) && (of(x) || (x.k === 'name' && x.as === 'word' && /^.+[23]$/.test(x.name) && isUnit(x.name.slice(0, -1))))) || (x.k === 'group' && has(x.x)), plain = (x: Tree): boolean => has(x) && !letter(core(x));
    const here: UnitAt | null = n.k === 'pow' && has(n.exp) && (number(n.base) || core(n.exp).k !== 'name' || known(core(n.exp))) ? { a: n.exp.a, b: n.exp.b, of: '' }
      : n.k === 'post' && /^!+$/.test(n.op) && plain(n.x) ? { a: n.x.a, b: n.x.b, of: n.op } : n.k === 'call' && NUMBERS_ONLY.has(n.name) ? ((x) => x && { a: x.a, b: x.b, of: n.name })(n.args.find(plain)) || null : null;
    const given = n.k === 'define' ? (/\(([^)]*)\)/.exec(n.head) || ['', ''])[1]!.split(/[,;]/).map((t) => t.trim()) : [];
    const then = n.k === 'rel' || (n.k === 'call' && !NUMBERS_ONLY.has(n.name) && !PLAIN_CALLS.has(n.name)) ? (): boolean => true : given.length ? (m: string): boolean => given.includes(m) || bound(m) : bound;
    return here || inside(n).reduce<UnitAt | null>((f, x) => f || look(x, then), null);
  };
  return look(n0, () => false);
}
type UnitAt = { readonly a: number; readonly b: number; readonly of: string };
// (the functions of one or more values that take no variable)
const PLAIN_CALLS: ReadonlySet<string> = new Set('sqrt cbrt root abs floor ceil round max min mean total re im arg conj norm'.split(' '));
