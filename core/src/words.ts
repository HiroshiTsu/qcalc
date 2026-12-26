// QCalc core: what a word of an expression was read as, when that is not the word itself; said once after = (D-145, D-147, D-183, D-184). gm is g, 100 kmh is 100 km/h, 2 Kg is 2 kg, and cost is cos(t).
// A word that is not known at all is not worked out: the tree says so (strangers in tree.ts; until 2.3.0 sixteen was s × i × x × t × e × e × n, and this file put the engine's own reading beside its letters).
import { MADE, isEngineUnit, kiloOf, unitMeant, unitOf, unitsKept, VARIABLE_AT } from './vars.ts';
import { isBare } from './functions.ts';
import { givenNames } from './symbols.ts';
import { parts, whereGives } from './tree.ts';
import type { Tree } from './tree.ts';

/** read: how the tree read it, "cos(t)". */
export type Word = { readonly word: string; readonly read: string };

const RUN = /^[A-Za-z]{4,}$/, FREE = /^(?:[xyzei]|pi)+$/;
const same = (a: Tree, f: (n: Tree) => void): void => { f(a); parts(a).forEach((x) => same(x, f)); };

// (how a unit is shown whose name in the engine is another)
const SHOWN: Readonly<Record<string, string>> = Object.freeze({ kph: 'km/h', inch: 'in', m3: 'm³', cm3: 'cm³', million: '10⁶', billion: '10⁹', ft3: 'ft³', in3: 'in³', percent: '%', 'turn/s': 'rev/s', 'yd^2': 'yd²', 'cm^2': 'cm²', 'mm^2': 'mm²', 'ft*lbf': 'ft·lbf', 'inch*lbf': 'in·lbf' });

/** The words of an expression (s: the text that n was read from) that were read as something else, each once. */
export function wordsOf(n: Tree, s: string): Word[] {
  if (n.k === 'define') return wordsOf(n.x, s); // (what is defined; the name itself is given there)
  // the user's names, and those that the expression itself gives a meaning: where cost = 3, integrate(cost, cost)
  const user = new Set<string>(givenNames()), own = new Set<string>(), out: Word[] = [], name = (x: Tree | undefined): void => { if (x) own.add(s.slice(x.a, x.b)); };
  same(n, (x) => {
    if (x.k === 'where') whereGives(x.by).forEach((b) => name(b.l));
    if (x.k === 'call') (VARIABLE_AT[x.name] || []).concat(VARIABLE_AT[x.name] ? [1] : []).forEach((i) => name(x.args[i]));
  });
  const put = (word: string, read: string): void => { if (!out.some((w) => w.word === word)) out.push({ word, read }); };
  // (the unit that w was read as, read: Kg as kg, D-147, kmh, gm, mps, D-183, D-184; a plural is not told, 5 lbs; after "to" too)
  const unit = (w: string, read?: string): void => { const u = MADE.get(w) || kiloOf(w) || (unitOf(w) ? '' : unitMeant(w, '')); if (u && (read === undefined || read === u || MADE.has(w))) put(w, SHOWN[u] || u); };
  same(n, (x) => {
    if (x.k === 'name') unit(s.slice(x.a, x.b), x.name);
    if (x.k === 'to') for (const m of s.slice(x.x.b, x.b).matchAll(/(?<![\p{L}\p{N}_])\p{L}+[23]?(?![\p{L}\p{N}_])/gu)) if (kiloOf(m[0])) unit(m[0]); // (5 m to FT: the answer says ft)
    // (pgcd(12, 18) with a p of the user's: p × gcd, and the French name of gcd)
    if (x.k === 'prod') x.x.forEach((f, i) => { const y = f.v, q = x.x[i + 1]; if (y.k === 'name' && user.has(y.name) && q && q.v.k === 'call' && q.v.a === y.b && !isBare(q.v.name)) put(s.slice(y.a, y.b + q.v.name.length), y.name + ' × ' + q.v.name); });
    if (x.k !== 'call' || !x.bare || x.args.length !== 1) return;
    const t = s.slice(x.a, x.b), rest = s.slice(x.args[0].a, x.args[0].b); // (sinx, lnxy, sint where t = 2: as they are meant)
    if (RUN.test(t) && rest && t.endsWith(rest) && !FREE.test(rest) && !own.has(rest) && !own.has(t) && !user.has(t)) put(t, t.slice(0, t.length - rest.length) + '(' + rest + ')');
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
