// QCalc core: a line of the history (R1, refactor-design.md version 7 §6.1: "HistoryRow の型と版"). The page keeps its lines in the
// store under qalc.history (an array of these objects, written as JSON), numbered by qalc.histno. This file gives the type of a line
// (every part the page writes, from 1.10.0 to 2.2.0, with the version that added it) and the check of a line read back (checkRow,
// moved as it was from histLineCheck of app.js, 2.0.0 0-A-1). R2 builds HistoryStore and the codecs of the history on it.
//
// The version of the form: FORMAT.history. A line has no version of its own (none was written before 2.2.0), so the version is that
// of the form these types describe; a later change of the form adds a version and the reading of the old one (R2, the codecs).

/** A message under an answer (the engine's or the page's): its kind and its text. */
export type RowMessage = { type: string; text: string };

/** A line of the history, as the page writes it (the parts after "?" are not in every line). */
export type HistoryRow = {
  /** the expression as typed (normalised); '' for a line of a tool of IT */
  expr: string;
  /** the answer as the engine wrote it (its own digits: never rounded by the display) */
  result: string;
  /** its number, #n (1.16.0), given once and never again */
  n?: number;
  /** the answer is approximate (≈) */
  approx?: boolean;
  /** the engine's comparison (true/false) of an expression with = < > */
  cmp?: unknown;
  /** the base (10 unless 2.0.0's other bases) and the angle (1.16.0) as = was pressed */
  base?: number;
  angle?: string;
  /** messages kept with it (at most 3) */
  msgs?: RowMessage[];
  /** when it was made (ms since 1970) */
  t?: number;
  /** the digits it was worked out with (2.0.0, 0-B), the approximate decimals in it (0-A-2), what the engine read (2.0.0, 15) */
  prec?: number;
  unc?: unknown[];
  ign?: string;
  /** ans, ans2 … as the engine had them for this = (2.1.0, B-10 A02) */
  ansAt?: number[];
  /** the answer was longer than the page keeps: cut, its end kept apart (tail) */
  cut?: boolean;
  tail?: string;
  /** the input as typed when it differs from expr (1.17.0); big: the input was too long to keep (2.0.0) */
  input?: string;
  big?: boolean;
  /** a star (kept past 300 lines), a note (1.16.0), the size of its text (1.16.2) */
  star?: boolean;
  note?: string;
  fs?: number;
  /** the units of the answer (1.18.0, ④) */
  units?: { base: string; dim: string; approx: boolean };
  /** worked out by Giac (2.1.0) */
  cas?: unknown;
  /** a line kept from a tool or the steps, not the engine's ans (2.1.0, B-10 A02); its exact value, rounding and kind */
  noans?: boolean;
  shownRound?: boolean;
  /** how the value was shown rounded when not to the nearest (2.2.0, QRF-30): the history file writes it as a word of the kind */
  shownHow?: 'down' | 'up';
  formula?: boolean;
  round?: { m: string; step: string; cur: string };
  /** a line of a tool of IT (2.0.0): its name, icon, input, state and small picture */
  tool?: string;
  icon?: string;
  tin?: string;
  state?: unknown;
  mini?: unknown;
};

/** The version of the forms of the core (2.2.0: the form of a history line as HistoryRow describes it). */
export const FORMAT = Object.freeze({ history: 1 });

/**
 * The check of a line read back at the start (2.0.0, 0-A-1): 0 when it is left out, 1 kept as it is, 2 kept and set right in place.
 * A line that is not an object, or whose expression or answer is not a text (nor a finite number, made a text), is left out; the
 * other parts that should be texts and are not are taken away. A line of a tool of IT has no expression (set to '') and needs its
 * name, input and answer as texts. (Moved as it was from histLineCheck of app.js: it changes the line it is given.)
 */
export function checkRow(h: unknown): 0 | 1 | 2 {
  if (!(h && typeof h === 'object' && !Array.isArray(h))) return 0;
  const r = h as { [k: string]: unknown };
  let fixed = false;
  for (const k of ['expr', 'result']) { const v = r[k]; if (typeof v === 'number' && isFinite(v)) { r[k] = String(v); fixed = true; } }
  if (r.tool !== undefined) { if (typeof r.tool !== 'string' || typeof r.tin !== 'string' || typeof r.result !== 'string') return 0; r.expr = ''; return fixed ? 2 : 1; }
  if (typeof r.expr !== 'string' || !r.expr.trim() || typeof r.result !== 'string') return 0;
  for (const k of ['input', 'tail', 'note']) if (k in r && typeof r[k] !== 'string') { delete r[k]; fixed = true; }
  if ('n' in r && !(Number.isInteger(r.n) && (r.n as number) > 0)) { delete r.n; fixed = true; }
  if ('msgs' in r && !Array.isArray(r.msgs)) { delete r.msgs; fixed = true; }
  return fixed ? 2 : 1;
}
