// QCalc core: what a word of an expression was read as, when that is not the word itself; said once after = (D-145, D-147, D-183, D-184). gm is g, 100 kmh is 100 km/h, 2 Kg is 2 kg, and cost is cos(t).
// A word that is not known at all is not worked out: the tree says so (strangers in tree.ts; until 2.3.0 sixteen was s × i × x × t × e × e × n, and this file put the engine's own reading beside its letters).
import { isEngineUnit, unitsKept, VARIABLE_AT } from './vars.ts';
import { isBare } from './functions.ts';
import { givenNames } from './symbols.ts';
import { parts, whereGives } from './tree.ts';
import { CENT, CENTS, DOLLARS, EURO, follows } from './mixed.ts';
import type { Tree } from './tree.ts';

/** read: how the tree read it, "cos(t)". */
export type Word = { readonly word: string; readonly read: string };

const RUN = /^[A-Za-z]{4,}$/, FREE = /^(?:[xyzei]|pi)+$/;
const same = (a: Tree, f: (n: Tree) => void): void => { f(a); parts(a).forEach((x) => same(x, f)); };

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
  same(n, (x) => {
    if (x.k === 'name' && x.said) put(s.slice(x.a, x.b), x.said); // (the mark of the reader: gm as g, kmh as km/h, Kg as kg; D-147, D-183, D-184)
    if (x.k === 'to' && x.said) x.said.forEach((t) => put(t.word, t.read));
    // (pgcd(12, 18) with a p of the user's: p × gcd, and the French name of gcd)
    if (x.k === 'prod') x.x.forEach((f, i) => { const y = f.v, q = x.x[i + 1]; if (y.k === 'name' && user.has(y.name) && q && q.v.k === 'call' && q.v.a === y.b && (!isBare(q.v.name) || !s.startsWith(q.v.name, q.v.a))) put((/^\w+/.exec(s.slice(y.a)) || [''])[0], y.name + ' × ' + q.v.name); }); // (sch(2) with an s: s × cosh)
    if (x.k !== 'call' || !x.bare || x.args.length !== 1) return;
    const t = s.slice(x.a, x.b), rest = s.slice(x.args[0].a, x.args[0].b); // (sinx, lnxy, sint where t = 2: as they are meant)
    if (RUN.test(t) && rest && t.endsWith(rest) && !FREE.test(rest) && !own.has(rest) && !own.has(t) && !user.has(t)) put(t, t.slice(0, t.length - rest.length) + '(' + rest + ')');
  });
  return out;
}

/** The word (and, or) that stands between numbers and is read as a question of truth, 1 or 0 (12 and 10 is 1; 12 & 10 is 8, and 12 xor 10 works on the bits too); '' when there is none.
 * Not beside what is true or false itself (x > 2 and x < 5), and not beside 0 and 1 alone. */
export function truthOfNumbers(n: Tree): string {
  let out = '';
  const bare = (x: Tree): Tree => (x.k === 'group' ? bare(x.x) : x), big = (x: Tree): boolean => { const y = bare(x); return y.k === 'num' && !/^[01]$/.test(y.text); };
  (function look(x: Tree): void { if (!out && x.k === 'logic' && /^(?:and|or)$/.test(x.op) && x.x.every((q) => bare(q).k === 'num') && x.x.some(big)) out = x.op; else parts(x).forEach(look); })(n);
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
/** The words for a cent in n that may be meant as one of another currency than the US dollar (Cent in Germany, cents in Canada; 2 EUR + 5 cent), each once as it is typed. s: the text that n was read from; region: the currency of the device. */
export function centsOf(n: Tree, s: string, region: string): string[] {
  const out: string[] = []; let other = CENTS.has(region);
  const look = (x: Tree, after: string): void => {
    if (x.k === 'name' && x.as === 'word') { other = other || CENTS.has(x.name) || EURO.test(x.name); const w = s.slice(x.a, x.b); if (CENT.test(x.name) && !follows(after, x.name) && !out.includes(w)) out.push(w); }
    if (x.k === 'to') for (const w of x.to.match(/[A-Z]{3}|€/g) || []) other = other || CENTS.has(w) || w === '€';
    if (x.k === 'prod') x.x.forEach((f, i) => { const u = x.x[i - 2]; look(f.v, u && u.v.k === 'name' && x.x[i - 1].v.k === 'num' ? u.v.name : ''); }); else parts(x).forEach((y) => look(y, ''));
  };
  look(n, '');
  return other ? out : [];
}
// ($, dollars; as the languages of the app say it, which localwords.ts makes USD of: 5 dólares, 5ドル; not US dollars, 美元)
const DOLLAR_NAME = /^(?:\$|dollars?)$/i, DOLLAR_SAID = /(?<!\p{L})(?:dollars?|dollar[oi]|d[oó]lar(?:es)?)(?!\p{L})|(?<!米)ドル|(?<!미국 ?)달러/iu;
/** The words for a dollar in n that may be meant as one of another country (5 dollars in Canada; 5 dollars + 2 CAD), as centsOf; none when it is converted to one, 5 dollars to CAD. typed: the text before the words of the language were read. */
export function dollarsOf(n: Tree, s: string, region: string, typed = s): string[] {
  const out: string[] = []; let other = DOLLARS.has(region), us = false;
  if (n.k === 'to' && (n.to.match(/[A-Z]{3}/g) || []).some((w) => DOLLARS.has(w))) return out;
  same(n, (x) => {
    if (x.k !== 'name' || x.as !== 'word') return;
    const w = s.slice(x.a, x.b); other = other || DOLLARS.has(x.name); us = us || x.name === 'USD';
    if (DOLLAR_NAME.test(x.name) && !out.includes(w)) out.push(w);
  });
  const m = us && !out.length && !/USD|US\$/.test(typed) && DOLLAR_SAID.exec(typed);
  if (m) out.push(m[0]);
  return other ? out : [];
}
const isUnitLetter = (c: string): boolean => /^[gmstLJWVNACKFHTSBdhl]$/.test(c);
