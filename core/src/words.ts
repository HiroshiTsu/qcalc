// QCalc core: a run of letters that is no name at all, and how it was read (2.2.1, NG-104, the owner's decision D-145): "sixteen" is s × i × x × t × e × e × n for the
// engine, and cost is cos(t). The answer stays; after = it is said once. Said of 4 letters or more, when the whole is no unit, constant, function or name of the
// user's, and it was read as 3 parts or more, or as the name of a function and the rest.
// The engine divides a word that the tree does not know, and only it knows all its names: its own reading (parsed) is asked and put beside the letters of the word.
import { isEngineUnit, isUnit, kiloOf, unitsKept, VARIABLE_AT } from './vars.ts';
import { isBare } from './functions.ts';
import { givenNames } from './symbols.ts';
import { parts, whereGives } from './tree.ts';
import type { Tree } from './tree.ts';

/** read: how the tree read it, "cos(t)"; '': the engine is to be asked (readingOf). */
export type Word = { readonly word: string; readonly read: string };

const RUN = /^[A-Za-z]{4,}$/, FREE = /^(?:[xyzei]|pi)+$/;
const same = (a: Tree, f: (n: Tree) => void): void => { f(a); parts(a).forEach((x) => same(x, f)); };

/** The words of an expression (s: the text that n was read from) that may have been divided, each once. */
export function wordsOf(n: Tree, s: string): Word[] {
  if (n.k === 'define') return []; // (a name is given there, not worked out)
  // the user's names, and those that the expression itself gives a meaning: where cost = 3, integrate(cost, cost)
  const own = new Set<string>(givenNames()), out: Word[] = [], name = (x: Tree | undefined): void => { if (x) own.add(s.slice(x.a, x.b)); };
  same(n, (x) => {
    if (x.k === 'where') whereGives(x.by).forEach((b) => name(b.l));
    if (x.k === 'call') (VARIABLE_AT[x.name] || []).concat(VARIABLE_AT[x.name] ? [1] : []).forEach((i) => name(x.args[i]));
  });
  const put = (word: string, read: string): void => { if (!out.some((w) => w.word === word)) out.push({ word, read }); };
  // (Kg read as kg, D-147; after "to" too)
  const kilo = (word: string, read?: string): void => { const k = kiloOf(word); if (k && (read === undefined || read === k)) put(word, k); };
  same(n, (x) => {
    if (x.k === 'name' && s[x.a] === 'K' && x.name !== s.slice(x.a, x.b)) kilo(s.slice(x.a, x.b), x.name);
    if (x.k === 'name' && x.name === 'kph' && /^kmh$/i.test(s.slice(x.a, x.b))) put(s.slice(x.a, x.b), 'km/h'); // (D-183)
    if (x.k === 'to') for (const m of s.slice(x.x.b, x.b).matchAll(/(?<![\p{L}\p{N}_])K\p{L}+[23]?(?![\p{L}\p{N}_])/gu)) kilo(m[0]);
    if (x.k === 'name' && x.as === 'word' && RUN.test(x.name) && !isUnit(x.name) && !own.has(x.name)) put(x.name, '');
    if (x.k !== 'call' || !x.bare || x.args.length !== 1) return;
    const t = s.slice(x.a, x.b), rest = s.slice(x.args[0].a, x.args[0].b); // (sinx, lnxy, sint where t = 2: as they are meant)
    if (RUN.test(t) && rest && t.endsWith(rest) && !FREE.test(rest) && !own.has(rest) && !own.has(t)) put(t, t.slice(0, t.length - rest.length) + '(' + rest + ')');
  });
  return out;
}

// the long names of the engine whose letters in a word do not begin as they do; and the prefixes, which are never written alone
const SHORT: Readonly<Record<string, readonly string[]>> = Object.freeze({ byte: ['o'], AtomicMassUnit: ['u', 'amu'], SpeedOfLight: ['c'], false: ['not', 'no'], true: ['not', 'no'], pound: ['lb'], ounce: ['oz'], BGN: ['lev'] });
const PREFIX = /^(?:quecto|ronto|yocto|zepto|atto|femto|pico|nano|micro|milli|centi|deci|deca|hecto|kilo|mega|giga|tera|peta|exa|zetta|yotta|ronna|quetta)(?=\p{L}{3})/u;

/**
 * How the engine read a word, in the letters of the word: "s × i × x × t × e × e × n" of "second × i × x tonnes × e × e × n"; with its own names where they
 * cannot be put beside the letters. '' when nothing is to be said: one name, two parts, or only x, y, z, e, i, π.
 */
export function readingOf(word: string, parsed: string): string {
  // (cos(t radians): the unit of the angle is the engine's own word; len("gth"); tan((c × e)))
  const T = parsed.replace(/\s*×?\s*\b(?:radian|degree|gradian)s?(?=\))/g, '').replace(/\(\(([^()]*)\)\)/g, '($1)').match(/[\p{L}_$€¥]+|\d[\d.⁰¹²³⁴-⁹⁻]*|[(),]/gu) || [];
  const calls = (i: number): boolean => T[i + 1] === '(' && /\p{L}/u.test(T[i]) && parsed.includes(T[i] + '('), N = T.map((_, i) => i).filter((i) => !/^[(),]$/.test(T[i]));
  if (N.length < 2 || (N.length < 3 && !N.some((i) => calls(i) && T[i + 2] !== ')')) || N.every((i) => FREE.test(T[i]))) return '';
  const low = word.toLowerCase(), cut = new Array<number>(N.length + 1).fill(0);
  // the letters from at that the name i may be: its own name; the first letters of a function's other name; else a few letters that stand in it in their order
  const forms = (i: number, at: number, loose: boolean): number[] => {
    const name = T[i], one = name.replace(/s$/, ''), out: number[] = [];
    for (const v of [name, one, name.replace(/^arc/, 'a')].concat(SHORT[name] || SHORT[one] || [])) if (low.startsWith(v.toLowerCase(), at)) out.push(v.length);
    if (calls(i)) { for (let l = low.length - at; loose && l > 1; l--) out.push(l); return out; } // (derivatives: diff(s))
    const m = PREFIX.exec(one), micro = one.startsWith('micro'), u = m ? SHORT[one.slice(m[0].length)] : undefined;
    if (m) for (const p of [m[0].slice(0, 1), m[0].slice(0, 2), 'u']) if (low.startsWith(p + one.slice(m[0].length), at)) out.push(p.length + one.length - m[0].length); // (ameter: attometer)
    const of = (micro ? 'u' + one.slice(5) : m && u ? m[0] + u[0] : one).toLowerCase();
    for (let l = 1, j = 0; l < 5 && at + l <= low.length; l++) {
      j = of.indexOf(low[at + l - 1], j) + 1;
      if (j === 0 || (l === 1 && j !== 1)) break;
      if (l > 1 || !m) out.push(l);
    }
    return out;
  };
  const fit = (k: number, at: number, loose: boolean): boolean => { cut[k] = at; return k === N.length ? at === word.length : forms(N[k], at, loose).some((l) => fit(k + 1, at + l, loose)); };
  const ok = N.length < 24 && word.length < 40 && (fit(0, 0, false) || fit(0, 0, true));
  let k = 0, out = '';
  T.forEach((t, i) => {
    const v = t === ',' ? ', ' : /^[()]$/.test(t) ? t : ok ? word.slice(cut[k], cut[++k]) : t;
    out += (out === '' || t === ')' || t === ',' || /[(\s]$/.test(out) || (t === '(' && calls(i - 1)) ? '' : ' × ') + v;
  });
  return out;
}

/** The user's variables written as the unit of a number: 2 m/s after m = 5 kg is 2 × m a second (as it was always read), and it is said, with the name that the unit has beside a variable (meter), NG-369.
 * Only beside a unit of the engine in the same product (the s), so that 2 m, and 2 d/t with both given, are used without a word. s: the text that n was read from. */
export function ownAsUnits(n: Tree, s: string): { readonly name: string; readonly unit: string }[] {
  const out: { name: string; unit: string }[] = [];
  const factors = (x: Tree): Tree[] => (x.k === 'prod' ? x.x.flatMap((f) => factors(f.v)) : [x]), base = (x: Tree): Tree => (x.k === 'pow' ? base(x.base) : x);
  const look = (x: Tree): void => {
    if (x.k !== 'prod') { parts(x).forEach(look); return; }
    const l = factors(x), unit = l.some((f) => { const y = base(f); return y.k === 'name' && y.as === 'word' && isEngineUnit(y.name) || (y.k === 'name' && y.as === 'word' && y.name.length === 1 && isUnitLetter(y.name)); });
    l.forEach((f, i) => {
      const y = base(f), q = l[i - 1], long = y.k === 'name' && y.as === 'own' && !y.unit ? unitsKept(y.name) : '';
      if (unit && long && y.k === 'name' && long !== y.name && q && q.k === 'num' && /^\s?$/.test(s.slice(q.b, y.a)) && !out.some((o) => o.name === y.name)) out.push({ name: y.name, unit: long });
      if (f.k !== 'name' && f.k !== 'num') parts(f).forEach(look);
    });
  };
  look(n);
  return out;
}
/** The user's variables with the name of a function, written as that function is: sin 30 after sin := 3 is 3 × 30, and it is said (NG-375). Not sin + 1 or 2 sin. */
export function ownAsFunctions(n: Tree): string[] {
  const out: string[] = [], look = (x: Tree): void => {
    if (x.k === 'prod' && x.side) x.x.forEach((f, i) => { const next = x.x[i + 1]; if (f.v.k === 'name' && f.v.as === 'own' && isBare(f.v.name) && next && next.op === '×' && !out.includes(f.v.name)) out.push(f.v.name); });
    parts(x).forEach(look);
  };
  look(n);
  return out;
}
const isUnitLetter = (c: string): boolean => /^[gmstLJWVNACKFHTSBdhl]$/.test(c);
