// QCalc core: a line of the history (R1, refactor-design.md version 7 §6.1: "HistoryRow の型と版"). The page keeps its lines in the
// store under qalc.history (an array of these objects, written as JSON), numbered by qalc.histno. This file gives the type of a line
// (every part the page writes, from 1.10.0 to 2.2.0, with the version that added it) and the check of a line read back (checkRow,
// moved as it was from histLineCheck of app.js, 2.0.0 0-A-1). R2 builds HistoryStore and the codecs of the history on it.
//
// The version of the form: FORMAT.history. A line has no version of its own (none was written before 2.2.0), so the version is that
// of the form these types describe; a later change of the form adds a version and the reading of the old one (R2, the codecs).

import { decEq } from './numbers.ts';
import type { RowKind } from './persist.ts';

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
  /** when it was last edited in place (1.15.0: the time, clock.now()) */
  edited?: number;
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

/** The largest number of a line (2.2.0, QRF-39): 9 digits, as "#n" and the CSV file read a number of a line (B-10 A05). */
export const MAX_LINE_NO = 999999999;
const lineNoOk = (n: unknown): boolean => Number.isSafeInteger(n) && (n as number) > 0 && (n as number) <= MAX_LINE_NO;

/**
 * The numbers of the lines made unique (2.2.0, QRF-39): a number a line before has is taken away from the later ones, which then get new
 * ones (as a line without a number does). Changes the lines; true when one was changed.
 */
export function uniqueNumbers(rows: readonly unknown[]): boolean {
  const seen = new Set<unknown>();
  let changed = false;
  for (const h of rows) {
    if (!h || typeof h !== 'object' || !('n' in h)) continue;
    const r = h as { n?: unknown };
    if (seen.has(r.n)) { delete r.n; changed = true; } else seen.add(r.n);
  }
  return changed;
}

/**
 * The number for a new line (2.2.0, QRF-39), the last number given being `last`: last + 1 when no line has it; at MAX_LINE_NO (a history
 * of a billion lines, or a file or a backup that says so), or when a line has last + 1, the smallest number no line has: a number is
 * never on two lines.
 */
export function nextNumber(last: number, rows: readonly unknown[]): number {
  const used = new Set<unknown>();
  for (const h of rows) if (h && typeof h === 'object' && 'n' in h) used.add((h as { n?: unknown }).n);
  if (Number.isSafeInteger(last) && last >= 0 && last < MAX_LINE_NO && !used.has(last + 1)) return last + 1;
  let k = 1;
  while (used.has(k)) k++;
  return k;
}

// ---- (2.2.1, stage 4 of handoff/plan/refactor-prevention-221.md, K8) the parts of a line in one table. Each place that goes through every
// part of a line takes its list from here: the parts an edit in place takes away (EDIT_KEYS, until then ENTRY_KEYS of app.js), the kinds
// the store registers (persist: qalc.history), what the history file (CSV) keeps (FILE_COLUMNS, FILE_KEY, lossOf), and the parts checkRow
// checks. Until then each place had a list of its own, and a part added to one was missed by the others (QRF-52 to QRF-78, A6, A1, A5).
// A part of the type HistoryRow not in the table stops the tests (core/test/rows.test.ts, tests/ui/test-k8-rows.js).

/** The columns of the history file (historyCsv writes them in this order; parseHistoryFile reads them by their headings). */
export const FILE_COLUMNS = Object.freeze(['date', 'expr', 'result', 'number', 'star', 'note', 'no', 'tool', 'kind', 'value', 'context'] as const);
export type FileColumn = typeof FILE_COLUMNS[number];

/** A part of a line: see ROW_FIELDS. */
export type RowField = {
  /** its kind in the store (the rows of qalc.history in persist) */
  readonly kind: RowKind;
  /** an edit in place: 'new' the part is taken away and comes from the new working out (EDIT_KEYS), 'keep' the line keeps its own */
  readonly edit: 'new' | 'keep';
  /** the history file: the column that keeps it, 'lost' (not kept: lossOf says the lines where that changes a value), 'none' (not a value) */
  readonly file: FileColumn | 'lost' | 'none';
  /** what of it the file cannot keep and changes a value: said before the file is written (lossOf) */
  readonly loss?: 'unc' | 'base' | 'cut';
  /** checkRow: a text taken away when it is not one, a list taken away when it is not one */
  readonly check?: 'text' | 'list';
  /** why the file does not keep it, or why an edit keeps it */
  readonly why?: string;
};

const NEW: RowField = Object.freeze({ kind: 'engine', edit: 'new', file: 'none' });
const f = (base: Partial<RowField>, more?: Partial<RowField>): RowField => Object.freeze(Object.assign({}, NEW, base, more || {}));

/** Every part of a line (the type HistoryRow), in the order of EDIT_KEYS and then of the parts a line keeps through an edit. */
export const ROW_FIELDS: { readonly [part: string]: RowField } = Object.freeze({
  expr: f({ file: 'expr' }),
  result: f({ file: 'result' }),
  approx: f({ kind: 'flag', file: 'result', why: 'written as ≈ before the answer' }),
  cmp: f({ kind: 'data', file: 'kind' }),
  base: f({ kind: 'count', file: 'result', loss: 'base', why: 'the prefix of the answer (0x10, 0b101, 0o17): an answer in another base without one is lost (A11)' }),
  angle: f({ kind: 'text', file: 'context' }),
  msgs: f({ kind: 'data', file: 'none', check: 'list', why: 'the messages under the answer: made again when the line is worked out again' }),
  cut: f({ kind: 'flag', file: 'kind', loss: 'cut', why: 'an answer cut with …: comes back cut, so not a value for #n (A6)' }),
  tail: f({ file: 'result', check: 'text', why: 'the end of a cut answer, written after " … " in the answer' }),
  input: f({ file: 'value', check: 'text', why: 'kept when it is the value #n takes (plain arithmetic, a decimal, the solutions, a formula); else made again from the expression' }),
  big: f({ kind: 'flag', file: 'none', why: 'the input was too long to keep: a mark, not a value' }),
  edited: f({ kind: 'count', file: 'none', why: 'the time of the last edit in place: not a value' }),
  prec: f({ kind: 'count', file: 'lost', why: 'the digits it was worked out with: a line read back is worked out again with the digits of now' }),
  cas: f({ kind: 'data', file: 'lost', why: 'Giac\'s answer and its note: a line read back is the engine\'s answer as shown' }),
  ign: f({ file: 'lost', why: 'what the engine read when it ignored an operator: made again when the line is worked out again' }),
  units: f({ kind: 'data', file: 'lost', why: 'the units of the answer: made again when the line is worked out again' }),
  shownRound: f({ kind: 'flag', file: 'context', why: 'the r of the context: a value kept from a tool shown rounded' }),
  shownHow: f({ kind: 'text', file: 'kind', why: 'the word down or up of the kind (QRF-30)' }),
  round: f({ kind: 'data', file: 'lost', why: 'how a kept value was rounded (its mode, step and currency): the file keeps the value and down or up' }),
  formula: f({ kind: 'flag', file: 'kind' }),
  // ---- the parts a line keeps through an edit in place
  n: f({ kind: 'count', edit: 'keep', file: 'no', why: 'its number, given once and never again: read back, it gets a new one and #n of the file follows it' }),
  t: f({ kind: 'count', edit: 'keep', file: 'date', why: 'when it was made: the file keeps the minute' }),
  unc: f({ edit: 'keep', file: 'lost', loss: 'unc', why: 'the approximate decimals of its expression, put on the edited expression again (recalcLine): the file keeps the expression only (A5)' }),
  ansAt: f({ kind: 'data', edit: 'keep', file: 'context', why: 'ans … ans5 as the engine had them at =: the edited line is worked out with them' }),
  noans: f({ kind: 'flag', edit: 'keep', file: 'kind', why: 'a value kept from a tool, not ans: the word noans of the kind' }),
  star: f({ kind: 'flag', edit: 'keep', file: 'star', why: 'the user\'s mark' }),
  note: f({ kind: 'text', edit: 'keep', file: 'note', check: 'text', why: 'the user\'s memo' }),
  fs: f({ kind: 'count', edit: 'keep', file: 'none', why: 'the size of its text, chosen by the user: not a value' }),
  tool: f({ kind: 'text', edit: 'keep', file: 'tool', why: 'a line of a tool is opened in its tool, not edited as an expression' }),
  icon: f({ kind: 'text', edit: 'keep', file: 'expr', why: 'written before the tool\'s input in the expression column' }),
  tin: f({ kind: 'text', edit: 'keep', file: 'expr', why: 'the tool\'s input, in the expression column' }),
  state: f({ kind: 'data', edit: 'keep', file: 'lost', why: 'what was put in the tool: its tool opens empty from a file (said when it is read)' }),
  mini: f({ kind: 'data', edit: 'keep', file: 'none', why: 'the small picture of a tool\'s answer: drawn again' })
});

/** The parts an edit in place takes away before it puts the new working out (putEntry, snapEntry of app.js). */
export const EDIT_KEYS: readonly string[] = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].edit === 'new'));
/** The kind of each part in the store (persist registers qalc.history with them). */
export const ROW_KINDS: { readonly [part: string]: RowKind } = Object.freeze(Object.keys(ROW_FIELDS).reduce((o, k) => { o[k] = ROW_FIELDS[k].kind; return o; }, {} as { [part: string]: RowKind }));
/** The parts a line of a file has only while it is read (taken away before the line is kept: renumberRead of app.js). */
export const TRANSIENT: readonly string[] = Object.freeze(['old', 'contextKnown', 'kindKnown', 'fileVal']);
/** The columns compared when a file is checked before it is written (saveChecked: the line read back the same), with lossOf. */
export const FILE_KEY: readonly FileColumn[] = Object.freeze(['tool', 'expr', 'result', 'star', 'note', 'no', 'value', 'context'] as FileColumn[]);
// (in the order of the text 2.2.1 wrote: unc, the base, cut; each only when a part of the table says it)
const LOSSES = Object.freeze(['unc', 'base', 'cut'].filter((l) => Object.keys(ROW_FIELDS).some((k) => ROW_FIELDS[k].loss === l)));
const CHECK_TEXT = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].check === 'text'));
const CHECK_LIST = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].check === 'list'));

/**
 * What a history file cannot keep of a line and that changes a value (K6; A5, A6, A11 of ChatGPT's 3rd review): the approximate decimals
 * of its expression (unc: worked out again with their ±, read back exact), an answer in another base without its prefix (10 in base 16
 * comes back the decimal 10), a cut answer (comes back cut). A text compared before the file is written ('' for a line of a tool).
 */
export function lossOf(h: { tool?: unknown; unc?: unknown; base?: unknown; result?: unknown; cut?: unknown }): string {
  if (h.tool) return '';
  const one = (loss: string): string => {
    if (loss === 'unc') return Array.isArray(h.unc) && h.unc.length ? 'unc' : '';
    if (loss === 'base') return h.base !== undefined && String(h.base) !== '10' && !/^[−-]?0[xbo]/.test(String(h.result || '')) ? 'base ' + h.base : '';
    return h.cut ? 'cut' : '';
  };
  return LOSSES.map(one).join('|');
}

/** A line of the history or of a file, as sameRow compares them. */
export type SameLine = { tool?: unknown; result?: unknown; approx?: unknown; noans?: unknown; note?: unknown; angle?: unknown; kindKnown?: unknown; contextKnown?: unknown; fileVal?: unknown };
/**
 * Whether a line of a history file is the line there of the same minute and expression (K6: the one judgement of "the same line", for the
 * lines read, ★ and the memo; until then in histSameLine, histMergeOk and the loop of histFileSame). What the page shows of the line there
 * is given: answer, its answer as the file writes it ('≈|' or '=|' and the answer, 'tool|' and the answer of a tool); value, the value #n
 * takes of it when the file gives one; ans, the numbers of ans of the line there and of the file's line through the lines found, when the
 * file gives them. The same: a line of a tool or not on both; the same answer (or the same answer kept and ≈); a value kept from a tool on
 * both or neither when the file says (2.1); the value #n takes the same as a decimal (A1); the file's memo none or the same (A2); the file's
 * angle none or the same (QRF-54); ans the same (B-10 A02).
 */
export function sameRow(there: SameLine, file: SameLine, shown: { answer: string; value: string; ans?: readonly [readonly number[] | null, readonly number[]] | null }): boolean {
  if ((there.tool !== undefined) !== (file.tool !== undefined)) return false;
  const fa = file.tool !== undefined ? 'tool|' + String(file.result || '') : (file.approx ? '≈|' : '=|') + String(file.result || '');
  const sameAns = shown.answer === fa || (file.tool === undefined && String(there.result) === String(file.result) && !!there.approx === !!file.approx);
  if (!sameAns || (file.kindKnown && !!file.noans !== !!there.noans)) return false;
  const v = file.fileVal ? shown.value : '', fv = String(file.fileVal || '');
  if (v && v !== fv && !decEq(v.replace(/^−/, '-'), fv.replace(/^−/, '-'))) return false;
  if (file.note && file.note !== (there.note || '')) return false;
  if (file.contextKnown && file.angle && !file.tool && file.angle !== there.angle) return false;
  if (shown.ans && (!shown.ans[0] || JSON.stringify(shown.ans[0]) !== JSON.stringify(shown.ans[1]))) return false;
  return true;
}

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
  // ((2.2.0, QRF-39) the number of the line, before the line of a tool returns: a whole number from 1 to MAX_LINE_NO, else taken away (the
  // line gets a new one). Until then a line of a tool kept any n ({ toString: 0 } stopped the start), and 2^53 was kept, given again
  // to the next lines)
  if ('n' in r && !lineNoOk(r.n)) { delete r.n; fixed = true; }
  if (r.tool !== undefined) { if (typeof r.tool !== 'string' || typeof r.tin !== 'string' || typeof r.result !== 'string') return 0; r.expr = ''; return fixed ? 2 : 1; }
  if (typeof r.expr !== 'string' || !r.expr.trim() || typeof r.result !== 'string') return 0;
  // ((2.2.1, K8) the parts the table checks: texts (input, tail, note) and lists (msgs))
  for (const k of CHECK_TEXT) if (k in r && typeof r[k] !== 'string') { delete r[k]; fixed = true; }
  for (const k of CHECK_LIST) if (k in r && !Array.isArray(r[k])) { delete r[k]; fixed = true; }
  return fixed ? 2 : 1;
}
