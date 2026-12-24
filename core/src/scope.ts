// QCalc core: who gives a name its value in an expression (2.3.0, handoff/plan/names-230.md, step 4), read once for all of it, before its words are. From the inside out: the variable of a
// sum, ∫, diff or solve and the names of where (all), the t of dt (told), the arguments of the function that is defined (given), the user's own variables (symbols.ts), and only then the
// names of the engine.
import type { Token } from './lex.ts';
import { givenNames } from './symbols.ts';
import { decidedNames, inWord, unitsOfValues } from './vars.ts';

/** all: the names given in the expression itself; dec: those of them that are no plain letter; names: the user's, the arguments and dec, the longest first (set: the same). */
export type Scope = { readonly all: readonly string[]; readonly dec: readonly string[]; readonly names: readonly string[]; readonly set: ReadonlySet<string>;
  readonly letters: () => ReadonlySet<string>; readonly here: (c: string) => boolean; readonly ofLetters: (w: string) => boolean; readonly unitAt: (a: number) => boolean };
export function scopeOf(s: string, L: Token[], given: readonly string[]): Scope {
  // (dec: but one plain letter: 2alphax where alpha = 3 is 2 · alpha · x, xθ where θ = 1.2 is x · θ, NG-82, NG-93)
  const all = decidedNames(s, L), dec = all.filter((n) => !/^[A-Za-z]$/.test(n));
  const names = Array.from(givenNames()).concat(given.filter((g) => g.length > 1), dec).sort((x, y) => y.length - x.length), set = new Set(names);
  // the letters that are variables in s: decided here (t = 2, the variable of a call), a parameter, the user's own; and any letter alone in what is differentiated or integrated
  let vars: Set<string> | null = null, values: ReadonlySet<number> | null = null;
  const letters = (): ReadonlySet<string> => {
    if (vars) return vars;
    vars = new Set(names.concat(given, all).filter((n) => n.length === 1));
    if (/diff|integr|limit|sum|product|solve|[∫∂∑∏]|d\/d/.test(s)) for (const m of s.matchAll(/(?<![\p{L}\p{N}_])\p{L}(?![\p{L}\p{N}_])/gu)) vars.add(m[0]);
    return vars;
  };
  const told = new Set<string>(); // (the t of dt)
  if (/[∫∂]|d\/d/.test(s)) for (const m of s.matchAll(/(?<![\p{L}\p{N}_])[d∂](\p{L})(?![\p{L}\p{N}_])/gu)) told.add(m[1]);
  return { all, dec, names, set, letters,
    // (what is given: by where, as an argument, or as the variable of a call or a dt)
    here: (c) => all.includes(c) || given.includes(c) || told.has(c),
    // is w a product of letters, one of them a variable (of d/dv and ∫ … dr too)? (not a unit, a function, a longer word: inWord)
    ofLetters: (w) => Array.from(w).some((c) => (told.has(c) || letters().has(c)) && inWord(w, c, '').length > 0),
    unitAt: (a) => (values || (values = unitsOfValues(s, all))).has(a) };
}
