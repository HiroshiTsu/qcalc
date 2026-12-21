// QCalc core: an answer kept with its value (R2, refactor-design.md version 7 §4.2: Result). What a line shows and the value #n and ans
// take from it are two things: the value is the exact decimal the tool worked out (or the rounding the person chose), never the text
// shown (which the display may round). These functions compare and read numbers as decimal texts, every digit (no JavaScript Number).
import { parseDec, decEq, decText, fitsShown } from './numbers.ts';
import type { ShownHow } from './numbers.ts';

/**
 * The decimal a number shown on a line is, in the engine's form ("1458", "-0.5", "1.4e24"), or null when it is not one number. It
 * reads what the page writes: groups of three with a space, a thin or narrow no-break space ("1 458", "12 345.6"), the minus sign
 * U+2212, "× 10^e" and "E" for powers of ten, and the yen sign at the end; it gives the shortest text (decText). The decimal sign
 * is the point (a line in the comma format is given here as the page reads it back: with the point).
 */
export function shownDec(shown: string): string | null {
  const d = parseDec(plain(shown));
  return d ? decText(d) : null;
}
// the text of a number shown, as keepResult of 2.1.1 read it (moved as it was): the yen at the end, the spaces of the groups, U+2212 and
// "× 10^e" taken off
// ((2.2.0, QRF-33) and a % at the end: the number shown of a row of a %, compared with its value in % (33.333 % with 33.333…))
const plain = (shown: string): string => String(shown == null ? '' : shown).replace(/\s*(?:円|%)$/, '').replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/×10\^([+-]?\d+)$/, 'e$1');

/**
 * Whether the number shown is not the value: true when the value is a decimal and the number shown is another decimal, or not a decimal
 * at all (only a number proved the same is "="). A value that is not a decimal text gives true too (it cannot be proved the same).
 * (The comparison of keepResult of 2.1.1 for the tools moved to the core, QRF-01.)
 */
export function isShownRounded(shown: string, value: string): boolean {
  return !decEq(plain(shown), value);
}

/** How a kept answer was rounded: by whom (byUser: the person chose it, as the tax cut down to the yen), the step and the way. */
export type Rounding = { readonly byUser: boolean; readonly step: string; readonly mode: 'down' | 'near' | 'up' };

/** An answer kept on a line: what is shown, its exact value (a decimal text, or null), whether it is approximate, and its rounding. */
export type Result = { readonly shown: string; readonly exact: string | null; readonly approx: boolean; readonly rounding: Rounding | null };

/**
 * The value #n and ans take from a kept answer: the exact value when there is one; else, the number shown when it is a decimal and the
 * answer is not approximate (it is then the value: "1 458円" is 1458); else null (the line gives its text, as an expression, not a
 * number). A rounding the person chose is in the exact value already (the tool worked it out so): the display never rounds it again.
 */
export function valueForNext(r: Result): string | null {
  if (r.exact !== null && parseDec(r.exact)) return r.exact;
  if (r.approx) return null;
  return shownDec(r.shown);
}

/**
 * How the number shown was rounded from value ((fix/result-rounding, QRF-30): the line keeps it, the history file writes it, and the
 * value is taken again when the file is read): 'near' when rounding to the nearest gives it (also when down or up would), else 'down' or
 * 'up', else null (the number shown is not a rounding of value, or either is not a decimal). shown is the number as the page writes it
 * ("1 600円", "−2.78", "1.4 × 10^24").
 */
export function roundingOf(value: string, shown: string): ShownHow | null {
  const s = shownDec(shown), raw = plain(shown);
  if (s === null || !parseDec(value)) return null;
  // (the digits as shown, with their trailing zeros: they say the unit of the last digit)
  const t = /^[+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(raw) ? raw.replace(/^\+/, '') : s;
  for (const how of ['near', 'down', 'up'] as const) if (fitsShown(value, t, how)) return how;
  return null;
}

// ---- (2.2.1 stage 4, K1: §2.1 of ChatGPT's plan of 12-21) what a line gives the next calculation (#n, the statistics), by its kind

/** Why a line gives no value: shortened (…), its answer a text (a tool, a word), no line, or a value not proved (read from a file). */
export type Unavailable = 'cut' | 'text' | 'missing' | 'unverified';
/**
 * The value of a line for the next calculation: a decimal (every digit, the engine's form), an exact form for the engine (1/7, sqrt(2),
 * 12 kg: never the answer shown), an approximate decimal with its radius (half a unit of its last digit, or the uncertainty worked out)
 * and its digits, or none with its reason. Never 0 or the text shown in place of a value that is not there.
 */
export type Operand =
  | { readonly kind: 'decimal'; readonly text: string }
  | { readonly kind: 'exactExpr'; readonly engineText: string }
  | { readonly kind: 'approx'; readonly center: string; readonly radius: string; readonly digits: number }
  | { readonly kind: 'unavailable'; readonly reason: Unavailable };
const SIGNED_DEC = /^[−-]?\d+(?:\.\d+)?(?:[eE][−+-]?\d+)?$/;
/** An exact value as an Operand: a decimal when it is one ("1649", "−0.5", "1.5E8"), else the exact form; none (text) when empty. */
export function exactOperand(t: string): Operand {
  const s = String(t == null ? '' : t).trim();
  if (!s) return { kind: 'unavailable', reason: 'text' };
  return SIGNED_DEC.test(s) ? { kind: 'decimal', text: s } : { kind: 'exactExpr', engineText: s };
}
/** An approximate decimal give or take radius (both in the engine's form), worked out with digits significant digits. */
export function approxOperand(center: string, radius: string, digits: number): Operand {
  if (!SIGNED_DEC.test(center) || !SIGNED_DEC.test(radius)) throw new RangeError('approxOperand: two decimals, not ' + JSON.stringify([center, radius]));
  return { kind: 'approx', center, radius, digits };
}
/** No value, with its reason. */
export function noOperand(reason: Unavailable): Operand { return { kind: 'unavailable', reason }; }
/** What the engine is given for the Operand: the decimal, the exact form, "center±radius"; null when there is none. */
export function operandText(op: Operand): string | null {
  return op.kind === 'decimal' ? op.text : op.kind === 'exactExpr' ? op.engineText : op.kind === 'approx' ? op.center + '±' + op.radius : null;
}
/** The decimal of the Operand in the engine's form ("-0.5"; the center of an approximate one), or null when it is an exact form or none. */
export function operandDecimal(op: Operand): string | null {
  const t = op.kind === 'decimal' ? op.text : op.kind === 'approx' ? op.center : null;
  return t === null ? null : t.replace(/−/g, '-');
}
