// QalcCore: the gates (2.3.1, D-189, handoff/plan/no-silent-reading.md; what the chats agreed on it: SOUDAN-231.md of coord/2.2.0). Whatever makes something that is large and keeps growing (the
// reader of expressions, the formulas of the tools, the guess at what was pasted) is not trusted. A few lines beside it, which do not call it, compare each thing it made with what it was made of,
// and only what passed is handed on. Nothing here repairs or guesses; it only stops, and says what.
import { isBare } from './functions.ts';

/** What passed the gate G. Only gate() makes one, so a door that takes Passed<T, 'word'> cannot be given anything else, nor what passed another gate (the type checker says so). */
export type Passed<T, G extends string = string> = T & { readonly [PASSED]: G };
declare const PASSED: unique symbol;
/** What did not pass: which gate, what it was, and the readings to choose from where there are any. */
export type Stop = { readonly gate: string; readonly what: string; readonly first?: string; readonly second?: string };
/** made, when check says null; anything else stops: what it says, and also nothing, false, a promise or an error of its own. No answer is better than one that nobody looked at. */
export function gate<T, G extends string>(name: G, made: T, check: (made: T) => Omit<Stop, 'gate'> | null): Passed<T, G> | Stop {
  let bad: unknown;
  try { bad = check(made); } catch (e) { bad = { what: String((Object(e) === e && (e as Error).message) || e) }; }
  if (bad === null) return made as Passed<T, G>;
  const b = Object(bad) as Partial<Stop>;
  return { ...b, what: typeof b.what === 'string' ? b.what : name, gate: name };
}
/** Numbers and signs alone: nothing in it to take for something else. */
export const isPlain = (t: string): boolean => !/\p{L}/u.test(t);
export const isStop = (x: unknown): x is Stop => Object(x) === x && typeof (x as Stop).gate === 'string' && typeof (x as Stop).what === 'string';

// ---- the gate behind the reader of expressions. The reader (tree.ts, word) cuts the letters that are typed on by some 36 rules, one after the other; whatever they made of them was worked out:
// sine(1) was sin(e · 1), nint(2.6) 2n, 5 mps with a variable s milli-pico times s. Nobody can think of every word. So the cut is compared with what was typed. A word that is one part has to be
// something (strangers in tree.ts); a word in several parts has to be the letters of a formula. All the rest is said, not worked out.
/** A part of the reader's: what it is, and where it was typed. */
export type Part = { readonly k: string; readonly v: string; readonly a: number; readonly b: number; readonly mine?: boolean; readonly unk?: boolean };
/** A word that was cut otherwise than a formula is. */
export type Cut = { readonly word: string; readonly a: number; readonly b: number };

// (what stands for itself in a formula: x, y, z, e, i, π, and the Greek letters)
const FREE = /^(?:[xyzei]|pi|[α-ωΑ-Ωϕϑϵϱπ])$/;
// (what has a key, and a letter before it: 2kmax(1, 3))
const KEYS = /^(?:abs|max|min|gcd|lcm|comb|perm|sum|product|integrate|diff|limit|gamma|zeta|erf|factorial|floor|ceil|sgn|arg|conj|det|inverse|transpose|solve|root)$/;
// (functions that a formula has a letter right before, nsin(2), alnx, 1+isqrt3; not nint(2.6), mround(7, 3))
const ofFormula = (f: string, typed: string): boolean => typed.length === 1 || (isBare(f) && !/^(?:abs|floor|ceil|round)$/.test(f)); // (aζ(2))
// (a Greek letter is a letter of its own, abθ, cosωt: what is before it and after it are words; so is what stands between two numbers, 6ft2in)
const GREEK = /\p{Script=Greek}/u;
const WORD = /(?<![A-Za-z_\\"'])[A-Za-zµ_](?:(?!\p{Script=Greek})[\p{L}₀-₉_])*/gu;

/** The first word of s that the parts do not take as a whole, nor as the letters of a formula, or that has a letter in no part; null: none. own: the names that somebody gave (the user, where, a function's arguments). */
export function badCut(s: string, parts: readonly Part[], own: (n: string) => boolean): Cut | null {
  let i = 0;
  for (const m of s.matchAll(WORD)) {
    const a = m.index, b = a + m[0].length;
    while (i < parts.length && parts[i].b <= a) i++;
    const l: Part[] = [];
    for (let j = i; j < parts.length && parts[j].a < b; j++) l.push(parts[j]);
    // (every letter is in a part: none was dropped)
    let to = a;
    for (const p of l) if (p.a <= to) to = Math.max(to, p.b);
    if (to < b) return { word: m[0], a, b };
    // (EUR2.50: its letters are one part)
    if (l.filter((p) => p.k !== 'num').length > 1 && !isFormula(s, l, own)) return { word: m[0], a, b };
  }
  return null;
}
function isFormula(s: string, l: readonly Part[], own: (n: string) => boolean): boolean {
  let foreign = 0, call = false;
  const long = l.some((p) => p.k === 'name' && p.b - p.a > 1 && own(s.slice(p.a, p.b))); // (cost := 5, and costs: no cost × s)
  for (let i = 0; i < l.length; i++) {
    const p = l[i], w = s.slice(p.a, p.b);
    if (p.k === 'fn') {
      // (the keys x and integrate( one after the other: xintegrate(, 2kmax(, 2piEi(; a letter of the user's before one of KEYS alone, not nint(2.6), mround(7, 3), krank(2), terms(2))
      const before = s.slice(l[0].a, p.a), keys = !foreign && i < 4 && /^(?:[⁰¹²³⁴-⁹⁻]+|\^[\d−-]+)?\(/.test(s.slice(p.b, p.b + 12)) && (/^(?:ans[1-9]?|pi|[xyzei\d]*)$/.test(before) || (/^.[xyz]{0,2}$/u.test(before) && KEYS.test(p.v) && !/^(?:amax|amin|[dft]abs|dmax|dmin|imax|imin|dsqrt)$/i.test(before + w)));
      if (i > 0 && (foreign > 1 || !(keys || (ofFormula(p.v, w) && (i < 2 || /^[xyzei]{2,3}$/.test(before)))))) return false; // (xysinx; recommand was r × e with an r of the user's, sextants s · e · x · tan(…))
      if (i > 0 && l[i - 1].k === 'fn' && !ofFormula(l[i - 1].v, '')) return false; // (lnsinx; Abstand was |tan d|)
      call = true; foreign = 0;
      // (sind(2), Send², a power or a bracket after what is run on: no sine of 2d)
      if (i + 1 < l.length && !/^(?:[xyzei\dπ]|pi)+$|[xyz]$/.test(s.slice(p.b, l[l.length - 1].b)) && /^(?:[ \u00a0]*[\^(]|[⁰¹²³⁴-⁹⁻])/.test(s.slice(l[l.length - 1].b, l[l.length - 1].b + 4)) && !GREEK.test(s.slice(p.b, l[l.length - 1].b))) return false;
      if (/^(?![xyzei]+$)(?:\p{L}{3,}|[ei]\p{L}|\p{L}[ei])$/u.test(s.slice(p.b, l[l.length - 1].b)) && !l.slice(i + 1).some((q) => q.k === 'fn' || q.b - q.a > 1)) return false; // (tantox, Logic: of three letters, or with e or i, only x, y, z beside them)
      continue;
    }
    if (/^d[a-z]$/.test(w) && i > 0 && l[i - 1].k === 'fn') return false; // (sindx: no sine of dx)
    if (i > 0 && i === l.length - 1 && s[p.b] === '(' && /^(?:mod|rem|xor|cross)$/.test(w) && /^(?:ans[1-9]?|pi|[xyzei\d]*)$/.test(s.slice(l[0].a, p.a))) continue; // (2pimod(5, 2), xcross(…): signs that are functions too before a bracket)
    if (p.k === 'num' || p.k === 'op' || p.k === 'sup' || p.mine || p.unk || own(w) || /^ans[1-9]?$/.test(w) || FREE.test(w) || (/^d[a-z]$/.test(w) && /[∫∂]|d\/|integr/i.test(s))) continue; // (dx of an integral)
    if (long) return false;
    // (a unit of several letters in a word that was cut: no formula. What a function is of: a, b, n, t and a capital, cost, sinA, which words.ts tells, and x, y, z after it; not coste, sind, tang, sinc)
    if (Array.from(w).length > 1 || (call && (!/^[abntA-Z]$/.test(w) || (i + 1 < l.length && !/^[xyz\d]+$/.test(s.slice(p.b, l[l.length - 1].b)))))) return false;
    foreign++;
  }
  // (1h30m: a number and its unit, by turns)
  return foreign <= 2;
}
