// QalcCore: the gates (2.3.1, D-189, handoff/plan/no-silent-reading.md; what the chats agreed on it: SOUDAN-231.md of coord/2.2.0). Whatever makes something that is large and keeps growing (the
// reader of expressions, the formulas of the tools, the guess at what was pasted) is not trusted. A few lines beside it, which do not call it, compare each thing it made with what it was made of,
// and only what passed is handed on. Nothing here repairs or guesses; it only stops, and says what.
import { isBare } from './functions.ts';

/** What passed a gate. Only gate() makes one, so a door that takes Passed<T> cannot be given anything else (the type checker says so). */
export type Passed<T> = T & { readonly [PASSED]: true };
declare const PASSED: unique symbol;
/** What did not pass: which gate, what it was, and the readings to choose from where there are any. */
export type Stop = { readonly gate: string; readonly what: string; readonly first?: string; readonly second?: string };
/** made, when check has nothing against it; else what check says. A check that fails itself (an error in it) stops too: no answer is better than one that nobody looked at. */
export function gate<T>(name: string, made: T, check: (made: T) => Omit<Stop, 'gate'> | null): Passed<T> | Stop {
  let bad: Omit<Stop, 'gate'> | null;
  try { bad = check(made); } catch (e) { bad = { what: String((e as Error).message || e) }; }
  return bad ? { ...bad, gate: name } : (made as Passed<T>);
}
export const isStop = (x: unknown): x is Stop => Object(x) === x && typeof (x as Stop).gate === 'string' && typeof (x as Stop).what === 'string';

// ---- the gate behind the reader of expressions. The reader (tree.ts, word) cuts the letters that are typed on by some 36 rules, one after the other; whatever they made of them was worked out:
// sine(1) was sin(e · 1), nint(2.6) 2n, 5 mps with a variable s milli-pico times s. Nobody can think of every word. So the cut is compared with what was typed. A word that is one part has to be
// something (strangers in tree.ts); a word in several parts has to be the letters of a formula. All the rest is said, not worked out.
/** A part of the reader's: what it is, and where it was typed. */
export type Part = { readonly k: string; readonly v: string; readonly a: number; readonly b: number; readonly mine?: boolean; readonly unk?: boolean };
/** A word that was cut otherwise than a formula is. */
export type Cut = { readonly word: string; readonly a: number; readonly b: number };

// (what stands for itself in a formula: x, y, z, e, i, π, and the Greek letters)
const FREE = /^(?:[xyzei]|pi|d[a-z]|[α-ωΑ-Ωϕϑϵϱπ])$/; // (dx of an integral)
// (functions that a formula has a letter right before, nsin(2), alnx, 1+isqrt3; not nint(2.6), mround(7, 3))
const ofFormula = (f: string, typed: string): boolean => typed.length === 1 || (isBare(f) && !/^(?:abs|floor|ceil|round)$/.test(f)); // (aζ(2))
// (a Greek letter is a letter of its own, abθ, cosωt: what is before it and after it are words)
const WORD = /(?<![A-Za-z\d_\\"'])[A-Za-zµ_](?:(?!\p{Script=Greek})[\p{L}\d₀-₉_])*/gu;

/** The first word of s that the parts do not take as a whole, nor as the letters of a formula; null: none. own: the names that somebody gave (the user, where, a function's arguments). */
export function badCut(s: string, parts: readonly Part[], own: (n: string) => boolean): Cut | null {
  let i = 0;
  for (const m of s.matchAll(WORD)) {
    const a = m.index, b = a + m[0].length;
    while (i < parts.length && parts[i].b <= a) i++;
    const l: Part[] = [];
    for (let j = i; j < parts.length && parts[j].a < b; j++) l.push(parts[j]);
    // (EUR2.50: its letters are one part)
    if (l.filter((p) => p.k !== 'num').length > 1 && !isFormula(s, l, own)) return { word: m[0], a, b };
  }
  return null;
}
function isFormula(s: string, l: readonly Part[], own: (n: string) => boolean): boolean {
  let foreign = 0, call = false;
  for (let i = 0; i < l.length; i++) {
    const p = l[i], w = s.slice(p.a, p.b);
    if (p.k === 'fn') {
      if (foreign && (foreign > 1 || !ofFormula(p.v, w))) return false;
      call = true; foreign = 0;
      continue;
    }
    if (p.k === 'num' || p.k === 'op' || p.k === 'sup' || p.mine || p.unk || own(w) || /^ans[1-9]?$/.test(w) || FREE.test(w)) continue;
    // (a unit of several letters in a word that was cut: no formula. What a function is of: a, b, n, t and a capital, cost, sinA, which words.ts tells; not sind, tang, sinc)
    if (Array.from(w).length > 1 || (call && !/^[abntA-Z]$/.test(w))) return false;
    foreign++;
  }
  // (1h30m: a number and its unit, by turns)
  return foreign <= 2;
}
