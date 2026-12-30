// QCalc 2.3.1 (DF-2 to DF-4): what stands on each side of a sign, what "where" gives a name and what is in brackets is read as it is alone; asked by the page before any other reader of words (givenExpr).
import { own, ownFunction } from './symbols.ts';
import { UNREAD, meantTo, parse, parts } from './tree.ts';
import type { Tree } from './tree.ts';
import { typedText } from './typed.ts';
import { measureOf } from './measures.ts';
import { isCode } from './unitcase.ts';

/** How a text is read: its expression, or the text itself when there is nothing to read in it. */
type Read = (t: string) => string;
export const tree = (t: string): Tree | null => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? null : n; };
const measure = (t: string): string | null => { const n = tree(t); return n && measureOf(n); };
/** t cut at each place of at (y) that is in no bracket and in no text "…": what stands between, and the signs. */
function cut(t: string, at: RegExp): [string[], string[]] {
  const part = [''], sign: string[] = [];
  for (let i = 0, deep = 0, text = false; i < t.length;) {
    const c = t[i]!;
    if (c === '"') text = !text; else if (!text) deep += /[([{]/.test(c) ? 1 : /[)\]}]/.test(c) ? -1 : 0;
    at.lastIndex = i;
    const m = !text && !deep && at.exec(t);
    if (m) { sign.push(m[0]); part.push(''); i += m[0].length; } else { part[part.length - 1] += c; i++; }
  }
  return [part, sign];
}
const TERM = / (?:[-+−]|plus|minus) /iy;
/** The terms of t, and the signs between them. */
export const terms = (t: string): [string[], string[]] => cut(t, TERM);

// ---- what stands on each side of = < > ≤ ≥ ≠, and what "where" gives a name, is read as it is alone (DF-2): half of x = 10 was (x = 10)/2, 20% off 100 = 80 was 0, 5 ft in cm = x was 387096 mm³
const SIGN = '(?:[=<>!]=|(?<!:)[=<>≤≥≠≈])', LAST_BEFORE = '(?=(?:(?! (?:and|or|where) )[^=<>≤≥≠≈,;])*' + SIGN + ')', PLACE = new RegExp('\\s*' + SIGN + '\\s*|\\s+where\\s+|(?:\\s+(?:and|or)\\s+|\\s*[,;]\\s*)' + LAST_BEFORE, 'yu');
// (x plus 3 equals 11, x mal 3 ist gleich 12)
const EQUALS = / (?:equals|is equal to|ist gleich|es igual a|est égal à|è uguale a|é igual a|sama dengan) (?=\S)|(?<=\S) ?(?:イコール|等於(?!多少|幾)) ?(?=\S)/gi;
/** What x is converted to, and x without it: 5 ft in cm, x to cm; x in cm beside a length (it was x · in · cm). */
function converted(x: string, other: string): readonly [string, string] | null {
  const n = tree(x), m = /^([xyz]) (?:in|a|à|en|em|para|zu|nach|ke) (\S+)$/.exec(x);
  if (n && n.k === 'to') { const u = measure(n.to), l = typedText(n.x), a = (/(?:\p{L}+|\p{Sc})$/u.exec(l) || [''])[0]!, b = n.to; return /^(?:hex|bin|oct|fraction|%)$/.test(n.to) || (u && u === (measureOf(n.x) || measure(other))) || (!!a && (isCode(b.toUpperCase()) || /^\p{Sc}$/u.test(b) || a.endsWith(b) || b.endsWith(a) || (a.length > 1 && a.slice(1) === b.slice(1))) && meantTo(l, b)) ? [l, b] : null; } // (5 V and mV, Mbit and kbit have no measure of their own; not A and T. rad to lb <= 5 stays, and is refused)
  return m && !!measure(m[2]!) && measure(m[2]!) === measure(other) ? [m[1]!, m[2]!] : null;
}
/** Is there an unknown in n, and is it an amount (x + 5 ft = 2 m), not a number of units (x ft = 30 cm)? */
const unknown = (n: Tree): boolean => (n.k === 'name' ? /^[xyz]$/.test(n.name) : parts(n).some(unknown)), amountOf = (n: Tree | null): boolean => !!n && unknown(n) && !(n.k === 'prod' && n.x.some((f) => !!measureOf(f.v))) && parts(n).every((q) => !unknown(q) || amountOf(q));
const namesIn = (n: Tree): readonly Tree[] => (n.k === 'name' ? [n] : parts(n).flatMap(namesIn));
/** What "where" gives names (from the side w on), each as one value: the comma of log 8, 2 in brackets, and what it is converted to at the end, once, when the answer is of that kind. x + y where x = 5 ft in cm and
 * y = 3 cm was converted to "cm and y = 3 cm", x where x = log 8, 2 stopped at the 2, x·x where x = 5 ft in cm was no length (WH-1). */
function given(out: string[], sign: readonly string[], w: number): void {
  const to: (readonly [string, string | null])[] = [], value = new Map<string, string>(); let last = false; const typed = out[out.length - 1]!;
  for (let i = w + 2; i < out.length; i++) {
    if (sign[i - 1]!.trim() !== '=') continue;
    const n = tree(out[i]!); last = false; if (!n) continue;
    if (n.k === 'to') { to.push([n.to, measureOf(n.x)]); try { out[i] = typedText(n.x); } catch { /* (100 AWG, whose name is a function too, has no other text: as it is typed) */ out[i] = out[i]!.slice(n.x.a, n.x.b); } last = i === out.length - 1; } else { const l = cut(out[i]!, /[,;]/y)[0]; if (l.length > 1 && l.every((q) => q.trim())) out[i] = '(' + out[i] + ')'; }
    value.set(out[i - 1]!.trim(), out[i]!);
  }
  const h = w ? null : tree(out[0]!); if (!to.length || (h && h.k === 'to')) return;
  let x = out[0]!; if (h) for (const n of namesIn(h).slice().sort((p, q) => q.a - p.a)) { const v = value.get(x.slice(n.a, n.b)); if (v) x = x.slice(0, n.a) + '(' + v + ')' + x.slice(n.b); }
  const m = h && measure(x), is = to.slice().reverse().find(([u, of]) => { const k = measure(u); return k === null || m === null ? to.length === 1 && last : k === m || (of !== null && of !== k); });
  if (is) out[out.length - 1] = to.length === 1 && last ? typed : out[out.length - 1] + ' to ' + is[0]; // (the last one: as it is typed)
}
// (A min alone may be the beginning of a sentence, a minute; 10 ≠ A min has amperes)
const AMPERE = /^\s*A\s/;
/** The text with each of these places read alone by read (which gives a text back as it is, when there is nothing to read in it); t itself when it has none, or none is changed. */
export function bySides(t: string, read: Read): string {
  const s = t.replace(EQUALS, (w) => (own(w.trim()) || ownFunction(w.trim()) ? w : ' = ')) /* (a name of the user, ON-1) */, [side, sign] = cut(s, PLACE), said = (l: readonly string[]): string => l.find((x) => x.includes(UNREAD)) || '';
  // (5 EUR 5 + 1, 2 hours 15 dollars = x: what is asked about alone is, DF-4)
  for (const x of side) if (/\d ?[\p{L}$€£¥₩₹]+ ?\d/u.test(x)) { const l = terms(x)[0]; if (l.length > 1 && said(l.map(read))) return said(l.map(read)); }
  if (!sign.some((g) => new RegExp(SIGN).test(g)) || side.some((x) => !x.trim())) return t;
  // (ten where ten = 5: a name, and no word)
  if (sign.some((g, i) => (/where/.test(g) || sign.slice(0, i).some((h) => /where/.test(h))) && /^\p{L}/u.test(side[i + 1]!) && /=/.test(sign[i + 1] || '') && read(side[i + 1]!) !== side[i + 1])) return t;
  const out = side.map((x, i) => (i && AMPERE.test(x) ? x : read(x.trim()) || x));
  if (said(out)) return said(out);
  // (a conversion before the sign is one of the answer, 5 ft = x to cm; of two amounts that are compared there is nothing to convert)
  if (new RegExp(SIGN).test(sign[0]!) && (sign.length === 1 || /where/.test(sign[1]!))) {
    const [l, r] = [out[0]!, out[1]!], a = converted(l, r), b = converted(r, l);
    if (a || b) { const [p, q, to] = [a ? a[0] : l, b ? b[0] : r, (b || a!)[1]]; out[0] = p; out[1] = q + (to !== '%' && (amountOf(tree(p)) || amountOf(tree(q))) ? ' to ' + to : '');
      // (x to cm = 5 ft is solved for x: x = 5 ft to cm is what gives x its value, 2.5.0)
      if (a && /^[xyz]$/.test(p) && sign[0]!.trim() === '=' && out[1] !== q) { out[0] = q; out[1] = p + ' to ' + to; } }
  }
  const w = sign.findIndex((g) => /where/.test(g)); if (w >= 0) given(out, sign, w);
  return out.some((x, i) => x !== side[i]) || s !== t ? out.map((x, i) => x + (sign[i] || '')).join('') : t;
}
/** 2 × (half of 8), max(five, 3), 2 × (1 h 5 USD): the words in brackets, each value read alone by read (DF-4). */
export function inBrackets(t: string, read: Read): string {
  if (!/\([^()]*(?:\p{L}{3}|[ぁ-んァ-ヶ一-龠가-힣]| (?:\p{L}+|@) )/u.test(t) || t.split('(').length > 50) return t;
  let out = '', from = 0, deep = 0, text = false, ask = '';
  const all = (x: string): string => { const [l, sep] = cut(x, /[,;]/y), r = l.map((v) => { const e = v.trim() && !AMPERE.test(v) && read(v.trim()); return !e || e === v.trim() ? v : e; }); ask = ask || r.find((v) => v.includes(UNREAD)) || ''; return r.map((v, i) => v + (sep[i] || '')).join(''); };
  for (let i = 0; i < t.length; i++) {
    const c = t[i]!;
    if (c === '"') text = !text;
    if (!text && c === '(' && !deep++) { out += c; from = i + 1; } else if (!text && c === ')' && deep && !--deep) out += all(t.slice(from, i)) + c; else if (!deep) out += c;
  }
  if (deep) out += all(t.slice(from));
  return ask || out;
}
