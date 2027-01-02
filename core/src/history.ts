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
  /** the decimals of input that are approximate, with their sure zeros, where it is more than one decimal: 1.13 m (2.2.1, NG-119) */
  near?: string[];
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
  /** (2.3.0, NG-904) with noans: the engine's ans all the same, the page having given it (= of the screen "Convert") */
  isans?: boolean;
  shownRound?: boolean;
  /** how the value was shown rounded when not to the nearest (2.2.0, QRF-30): the history file writes it as a word of the kind */
  shownHow?: 'down' | 'up';
  formula?: boolean;
  round?: { m: string; step: string; cur: string };
  /** (2.2.1, T2b) the names and ans the engine read in it when it was kept (lex.lineUses); own: those of them the user had defined (2.4.0, G-3); false: it gave none */
  uses?: { names: string[]; ans: number[]; own?: string[] } | false;
  /** (2.4.0) of a history file: the names in it that the user had defined (uses.own of the line written) */
  own?: string[];
  /** (2.3.0, NG-323) the way of reading expressions it was worked out with (READING); none: 2.2.1 or before */
  read?: number;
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

// ---- (2.2.1, stage 4, K8) the parts of a line in one table, and the lists made from it: EDIT_KEYS, the store's kinds, the file's columns
// and key, lossOf, checkRow (until then a list each, and a part added to one was missed by the others: QRF-52 to QRF-78, A6, A1, A5).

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
const f = (base: Partial<RowField>): RowField => Object.freeze(Object.assign({}, NEW, base));

/** Every part of a line (HistoryRow): the edit's parts (EDIT_KEYS, unc among them for lossOf's order), then the parts kept. */
export const ROW_FIELDS: { readonly [part: string]: RowField } = Object.freeze({
  expr: f({ file: 'expr' }),
  result: f({ file: 'result' }),
  unc: f({ edit: 'keep', file: 'lost', loss: 'unc', why: 'put on the edited expression again; lost (A5)' }),
  approx: f({ kind: 'flag', file: 'result', why: '≈ before the answer' }),
  cmp: f({ kind: 'data', file: 'kind' }),
  base: f({ kind: 'count', file: 'result', loss: 'base', why: 'the answer\'s prefix (0x, 0b, 0o); none: lost (A11)' }),
  angle: f({ kind: 'text', file: 'context' }),
  msgs: f({ kind: 'data', file: 'none', check: 'list', why: 'made again with the line; stale and notAgain as the word stale of the kind (R06)' }),
  cut: f({ kind: 'flag', file: 'kind', loss: 'cut', why: 'comes back cut: not a value for #n (A6)' }),
  tail: f({ file: 'result', check: 'text', why: 'after " … " in the answer' }),
  input: f({ file: 'value', check: 'text', why: 'when it is the value #n takes' }),
  near: f({ kind: 'data', file: 'lost', check: 'list', why: 'the long ones are known again by their digits (width.longIn)' }),
  big: f({ kind: 'flag', file: 'none', why: 'a mark, not a value' }),
  edited: f({ kind: 'count', file: 'none', why: 'a time, not a value' }),
  prec: f({ kind: 'count', file: 'lost', why: 'worked out again with the digits of now' }),
  cas: f({ kind: 'data', file: 'lost', why: 'the engine\'s answer as shown' }),
  ign: f({ file: 'lost', why: 'made again with the line' }),
  units: f({ kind: 'data', file: 'lost', why: 'made again with the line' }),
  shownRound: f({ kind: 'flag', file: 'context', why: 'r of the context' }),
  shownHow: f({ kind: 'text', file: 'kind', why: 'down or up of the kind (QRF-30)' }),
  round: f({ kind: 'data', file: 'lost', why: 'the value and down or up are kept' }),
  formula: f({ kind: 'flag', file: 'kind' }),
  uses: f({ kind: 'data', file: 'lost', why: 'asked of the engine again (T2b)' }),
  own: f({ kind: 'data', file: 'kind', check: 'list', why: 'own:a:b of the kind; with uses.own' }),
  read: f({ kind: 'count', file: 'lost', why: 'the way of reading it was worked out with (READING); none: an older one, asked once (NG-323)' }),
  // ---- the parts a line keeps through an edit in place
  n: f({ kind: 'count', edit: 'keep', file: 'no', why: 'given once; a new one when read back' }),
  t: f({ kind: 'count', edit: 'keep', file: 'date', why: 'kept to the minute' }),
  ansAt: f({ kind: 'data', edit: 'keep', file: 'context', why: 'the edited line is worked out with them' }),
  noans: f({ kind: 'flag', edit: 'keep', file: 'kind', why: 'noans of the kind' }),
  isans: f({ kind: 'flag', edit: 'keep', file: 'kind', why: 'ans beside noans of the kind (NG-904)' }),
  star: f({ kind: 'flag', edit: 'keep', file: 'star', why: 'the user\'s mark' }),
  note: f({ kind: 'text', edit: 'keep', file: 'note', check: 'text', why: 'the user\'s memo' }),
  fs: f({ kind: 'count', edit: 'keep', file: 'none', why: 'chosen by the user' }),
  tool: f({ kind: 'text', edit: 'keep', file: 'tool', why: 'opened in its tool, not edited' }),
  icon: f({ kind: 'text', edit: 'keep', file: 'expr', why: 'before the input' }),
  tin: f({ kind: 'text', edit: 'keep', file: 'expr', why: 'the tool\'s input' }),
  state: f({ kind: 'data', edit: 'keep', file: 'lost', why: 'lost: the tool opens empty' }),
  mini: f({ kind: 'data', edit: 'keep', file: 'none', why: 'the small picture of a tool\'s answer: drawn again' })
});

/** The parts an edit in place takes away (putEntry, snapEntry). */
export const EDIT_KEYS: readonly string[] = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].edit === 'new'));
/** The kind of each part in the store (persist registers qalc.history with them). */
export const ROW_KINDS: { readonly [part: string]: RowKind } = Object.freeze(Object.keys(ROW_FIELDS).reduce((o, k) => { o[k] = ROW_FIELDS[k].kind; return o; }, {} as { [part: string]: RowKind }));
/** The parts a file's line has only while it is read (renumberRead takes them away). */
export const TRANSIENT: readonly string[] = Object.freeze(['old', 'contextKnown', 'fileKind', 'fileVal']);
/** The columns compared before a file is written (saveChecked), with lossOf. */
export const FILE_KEY: readonly FileColumn[] = Object.freeze(['tool', 'expr', 'result', 'star', 'note', 'no', 'kind', 'value', 'context'] as FileColumn[]);
const LOSSES = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].loss).map((k) => ROW_FIELDS[k].loss as string));
const CHECK_TEXT = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].check === 'text'));
const CHECK_LIST = Object.freeze(Object.keys(ROW_FIELDS).filter((k) => ROW_FIELDS[k].check === 'list'));

/** What a history file cannot keep of a line that changes a value (K6; A5, A6, A11): unc, a base without its prefix, a cut answer. */
export function lossOf(h: { readonly [part: string]: unknown; tool?: unknown; unc?: unknown; base?: unknown; result?: unknown; cut?: unknown }): string {
  if (h.tool) return '';
  const one = (loss: string): string => {
    if (loss === 'unc') return Array.isArray(h.unc) && h.unc.length ? 'unc' : '';
    if (loss === 'base') return h.base !== undefined && String(h.base) !== '10' && !/^[−-]?0[xbo]/.test(String(h.result || '')) ? 'base ' + h.base : '';
    return h.cut ? 'cut' : '';
  };
  return LOSSES.map(one).join('|');
}

/** A line of the history or of a file, as sameRow compares them. */
export type SameLine = { readonly [part: string]: unknown; tool?: unknown; result?: unknown; approx?: unknown; noans?: unknown; note?: unknown; angle?: unknown; input?: unknown; fileKind?: unknown; contextKnown?: unknown; fileVal?: unknown };
/** Of a kind (kindText) what changes what #n or ans gives: two lines that differ in it are two lines. (Not the rounding shown, the cut, "out of date" and the user's names: words that came in later versions; a file written before them would have every line twice.) */
const heldOf = (kind: unknown): string => { const k = readKind(kind); return [k.noans, k.formula, k.isans, k.cmp, k.approx, k.about].map(Number).join(''); };
/** The same of a line: one that would come back with another is said before the file is written (FILE_KEY). */
export const heldKind = (h: SameLine): string => heldOf(kindText(h));
/**
 * Whether a file's line is the line there of the same minute and expression (K6): answer, kind, value, memo, angle and ans.
 * file.fileKind: its kind as the file says it (a file before 2.1 has none: not compared); file.fileVal: its value, when it was taken; shown.value: the value the file would have of the line there.
 * A value on one side only: of two lines of a tool, two lines (when the file has the columns of 2.1). Of a calculation, the file's must be what the line there has for #n (an older version wrote values that are not written now);
 * none in the file is no difference (an older version did not write some that are written now).
 */
export function sameRow(there: SameLine, file: SameLine, shown: { answer: string; value: string; ans?: readonly [readonly number[] | null, readonly number[]] | null }): boolean {
  if ((there.tool !== undefined) !== (file.tool !== undefined)) return false;
  const fa = file.tool !== undefined ? 'tool|' + String(file.result || '') : (file.approx ? '≈|' : '=|') + String(file.result || '');
  const sameAns = shown.answer === fa || (file.tool === undefined && String(there.result) === String(file.result) && !!there.approx === !!file.approx);
  if (!sameAns || (file.fileKind !== undefined && heldOf(file.fileKind) !== heldKind(there))) return false;
  const fv = String(file.fileVal || ''), v = shown.value || (file.tool === undefined && typeof there.input === 'string' ? there.input : '');
  if ((fv || (file.tool !== undefined && file.fileKind !== undefined)) && v !== fv && !decEq(v.replace(/^−/, '-'), fv.replace(/^−/, '-'))) return false;
  if (file.note && file.note !== (there.note || '')) return false;
  if (file.contextKnown && file.angle && !file.tool && file.angle !== there.angle) return false;
  if (shown.ans && (!shown.ans[0] || JSON.stringify(shown.ans[0]) !== JSON.stringify(shown.ans[1]))) return false;
  return true;
}

// ---- the kind of a line, one way out to the file and one way back (2.6.0, refactor/history-260): until then the page wrote the words in one place, read them in two (a calculation, a line of a tool) and compared
// some of them in a third, and a word added to one was missed by the others (ChatGPT's reviews: A6, QRF-30, R02, R05, R06)
/** The number of a line of a tool that the tool gave with it (NG-735): 1 (true), |A| = 3. */
const TOOL_COUNT = /^\d{1,15}$/;
/**
 * The number of an answer of a tool that was kept with a button (2.5.0, T-3), as it is kept, written in a history file and read back: a decimal or a fraction, and a unit of the computer.
 */
const TOOL_NUM = /^(?:-?\d{1,2000}(?:\.\d{1,2000})?(?:E-?\d{1,5})?(?:\/\d{1,2000})?|(?:-?\d{1,2000}(?:\.\d{1,2000})?(?:E-?\d{1,5})?|\(-?\d{1,2000}\/\d{1,2000}\)) (?:byte|(?:[kMGTPE]i?)B|bit|s|ms|µs|ns|min|h))$/;
export const isToolNum = (s: unknown): boolean => TOOL_NUM.test(String(s));
/** The value that #n takes of a line of a tool, or ''. */
export const toolValue = (h: SameLine): string => (typeof h.input === 'string' && (h.noans ? TOOL_NUM : TOOL_COUNT).test(h.input) ? h.input : '');
/** The line says that its answer may be out of date, or that it was not worked out again. */
export const isStale = (h: SameLine): boolean => Array.isArray(h.msgs) && h.msgs.some((m: unknown) => !!m && !!((m as { stale?: unknown }).stale || (m as { notAgain?: unknown }).notAgain));
/** The names in a line that the user had defined, as the word own:a:b; '' for none. */
export function ownWord(h: SameLine): string {
  const u = h.uses as { own?: readonly string[] } | false | undefined, l = [...new Set(((u && u.own) || []).concat((h.own as readonly string[]) || []))].filter((x) => /^[\p{L}\p{N}_]+$/u.test(x)).sort(); // regex-ok: the letters of a name
  return l.length ? 'own:' + l.join(':') : '';
}
/**
 * The kind of a line as the history file says it (its column "QCalc 2.1 kind"), words parted by a space; a word that a version does not know is passed over by it.
 * noans: a value kept from a tool, not the engine's ans; formula: a regression's; ans: kept by = of "Convert"; cmp: the answer of an equation or a comparison; down, up: shown rounded so; cut: cut with …;
 * stale: isStale; own:a:b: ownWord; near, about: the number of a tool is approximate, about: an estimate, however few its digits are.
 */
export function kindText(h: SameLine): string {
  if (h.tool) return !h.noans || !toolValue(h) ? '' : h.approx ? (Array.isArray(h.near) ? 'noans about' : 'noans near') : 'noans';
  return [h.noans ? (h.formula ? 'formula' : h.isans ? 'noans ans' : 'noans') : '', h.cmp ? 'cmp' : '', h.shownHow === 'down' || h.shownHow === 'up' ? h.shownHow : '', h.cut ? 'cut' : '', isStale(h) ? 'stale' : '', ownWord(h)].filter(Boolean).join(' ');
}
/** The parts of a line that its kind says: what kindText wrote. (formula: the expression of a file is looked at by the page; stale: the page makes the note in the language of now.) */
export function readKind(text: unknown): { noans: boolean; formula: boolean; isans: boolean; cmp: boolean; shownHow: '' | 'down' | 'up'; cut: boolean; stale: boolean; own: readonly string[] | null; approx: boolean; about: boolean } {
  const words = String(text || '').trim().split(/\s+/), has = (w: string): boolean => words.includes(w), own = words.find((x) => x.startsWith('own:'));
  const formula = has('formula'), noans = has('noans') || formula;
  return { noans, formula, isans: noans && has('ans'), cmp: has('cmp'), shownHow: has('down') ? 'down' : has('up') ? 'up' : '', cut: has('cut'), stale: has('stale'), own: own ? own.slice(4).split(':').slice(0, 200) : null, approx: has('near') || has('about'), about: has('about') };
}

/** The way expressions are read, by number: one more when an expression of before is worked out as another calculation than it was. A line of the history keeps the one it was worked
 * out with, so that a line worked out again can say why its answer is another one (NG-323). None: 2.2.1 or before. */
export const READING = 1;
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
