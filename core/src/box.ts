// QCalc core: the text of a box of a tool that is to hold a value (2.2.1, fix/random-walk-221, RW-10, RW-13). Nothing is read or changed here:
// whether the text may go to the engine at all, and whether it is numbers alone (the unit beside the box is then put to it).

import { mapped, parse, type Tree } from './tree.ts';
import { VARIABLE_AT } from './vars.ts';

/**
 * Whether the text is not a whole value: nothing but signs ("(", "--"), an operator at its end or two that do not go together ("5 +", "3 × / 2"),
 * a pair of brackets with nothing in it, a number with two decimal signs ("1..2", "1.2.3"). The engine reads these as 0 or leaves a part out and
 * says so in a message, which the tools did not show: the answer of a box with "(" was that of 0. An empty text is not one of them (each tool says
 * what to enter). A bracket left open is right: it is closed at the end. The calculator does not use this: it says what was left out.
 * t: in the engine's form (normalizeExpr of the page), where the decimal sign is ".".
 */
export function unread(t: string): boolean {
  const s = String(t).replace(/[\s\u2009\u202f\u00a0]+/g, '').replace(/\*\*/g, '^').replace(/(?<!\/)\/\/(?!\/)/g, '/'); // ((NG-239) 7//2 is 3)
  if (!s) return false;
  if (!/[\p{L}\p{N}#√∞%‰°]/u.test(s)) return true;
  if (/[+\-−×÷*/^·⋅∙=<>≤≥≠([{,;]$/.test(s) || /^[×÷*/^)\]]/.test(s)) return true;
  if (/[+\-−×÷*/^·⋅([{][×÷*/^·⋅)\]]/.test(s.replace(/[\p{L}\p{N}_]\(\)/gu, 'x'))) return true; // (rand(): a function without a value)
  return /[.,]{2}|\d\.\d*\./.test(s);
}

/**
 * The words of an expression (in the engine's form) that are a unit or a name: not π, not the e of a power of ten (2e3, 1.5E-30), not the name of a
 * function before its bracket. ((2.2.1, NG-238) Nor a word that the tree reads as no name: the of of 10% of 50, nCr, mod, the log of log100, and the
 * variable of integrate(x, 0, 2): the area of such a radius was in "x²", 10% of 50 was "31.4 B".) Until 2.2.1 the shapes took every letter for a unit: a radius of 2e3 was "2000 e", an area 4.9 × 10⁴⁴ e² (RW-16).
 */
export function unitWords(t: string): string[] {
  const s = String(t).replace(/π/g, ' ').replace(/([\d.])[eE](?=[+\-−]?\d)/g, '$1 '), out: string[] = [];
  for (const m of s.matchAll(/\p{L}+/gu)) if (m[0] !== 'pi' && s[(m.index || 0) + m[0].length] !== '(') out.push(m[0]);
  if (!out.length || t.length > 2000) return out;
  const n = parse(t); let names = '';
  if (n.k === 'refused' || n.k === 'other') return out;
  const walk = (x: Tree): Tree => {
    if (x.k === 'to') names += ' ' + out.join(' '); // (a conversion typed in a box: as it was)
    if (x.k === 'name') names += ' ' + t.slice(x.a, x.b) + ' ' + x.name;
    else if (x.k !== 'call' || !VARIABLE_AT[x.name]) mapped(x, walk);
    return x;
  };
  walk(n);
  const read = new Set(names.match(/\p{L}+/gu) || []);
  return out.filter((w) => read.has(w));
}

/** Whether an expression (in the engine's form) is of numbers alone, π, √ and functions with them: 1/3, √2, 2 * 3. It has no unit of its own. */
export function numbersOnly(e: string): boolean {
  return /\d/.test(e) && !/[°'"#]/.test(e) && !unitWords(e).length;
}
