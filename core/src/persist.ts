// QCalc core: what the page saves, by its key (2.2.1, stage 3 of handoff/plan/refactor-prevention-221.md, K4; WW-2). Every key the page
// writes is registered once, with its kind:
//   flag   true or false
//   count  a number (a count, a time)
//   text   a text that is not a number or an expression typed by the user (a date, a name, a choice)
//   data   a value the page keeps as it gives it: with no number typed in it, or with its numbers in the engine's form (the settings, the
//          history, the memory, the input field's draft since 1.12.0)
//   expr   an expression or a number typed by the user, as shown: kept in the engine's form with the number format it was typed in
//          ({ kept: 1, nf, e }) and read in the format of now. Until 2.2.1 it was kept as shown, and read as it was in another format:
//          a graph of x^2 + 1,5 on −0,5 … 2,5 kept with "," was drawn with "." as x^2 + 1 and 5 (WW-2)
//   table  a value with such texts at its paths (fields: "va", "rows.*.*", "v.*", "*.eq"; * is every element or field): kept as
//          { kept: 1, nf, t }, those texts in the engine's form. own: the table keeps its number format itself (the tools' f, the
//          statistics' fmt) and is kept as it is given
// A value kept before 2.2.1 (with no "kept") is read as it was: its texts as shown in the format of now.
// The keys: exact names, or patterns with * for one part between dots (qalc.tool.*); an exact name is looked up first, then the patterns
// in their order.

/** The kind of a key. */
export type Kind = 'flag' | 'count' | 'text' | 'data' | 'expr' | 'table';
/**
 * A key's entry: its kind; for a table, the paths of its typed texts, or own (the field where it keeps its number format itself), and words:
 * the source of a regular expression of the texts at those paths that are words, kept as typed (the comments of the notes).
 */
export type Entry = {
  readonly kind: Kind; readonly fields?: readonly string[]; readonly own?: string; readonly words?: string;
  /** ((K8) the part of "Reset everything…" and of the data file the key belongs to (null: neither); file false: reset only, not in the file */
  readonly part?: Part | null; readonly file?: boolean;
  /** ((K8, §2.1 of appendix A) the kinds of the fields of a row of a list kept (the history's lines) */
  readonly rows?: { readonly [field: string]: RowKind };
};
/** The parts of "Reset everything…" and of the data file ("Export data…", "Read data…"). */
export type Part = 'history' | 'notes' | 'settings' | 'study';
/** The kind of a field of a row: a text in the engine's form, a text that is words, a flag, a number, a value as the page gives it. */
export type RowKind = 'engine' | 'text' | 'flag' | 'count' | 'data';
/** The page's number format now: its name (dec + group), and its two ways of writing a text typed (toInternal and toDisplay of app.js). */
export type Form = { readonly nf: string; toEngine(t: string): string; toShown(t: string): string };
/** The keys of one page. */
export type Saved = {
  /** The entry of a key, or null when it is not registered. */
  entry(key: string): Entry | null;
  /** The names and patterns registered, in their order. */
  keys(): string[];
  /** Whether v is of the kind of key (a key not registered: false). */
  fits(key: string, v: unknown): boolean;
  /** What is kept for v (the value of the page) under key. */
  encode(key: string, v: unknown, form: Form): unknown;
  /** The value of the page for what is kept under key (a value kept before 2.2.1 as it was). */
  decode(key: string, stored: unknown, form: Form): unknown;
  /** ((K8) the keys "Reset everything…" clears for a part: those registered with it, and those of present (the keys there now) that match a pattern of it */
  resetKeys(part: Part, present: readonly string[]): string[];
  /** ((K8) the part of the data file a key is written in, '' when it is in none */
  filePart(key: string): Part | '';
};

const KINDS: readonly Kind[] = ['flag', 'count', 'text', 'data', 'expr', 'table'];
const PARTS: readonly Part[] = ['history', 'notes', 'settings', 'study'];
const ROW_KINDS: readonly RowKind[] = ['engine', 'text', 'flag', 'count', 'data'];
const PART = /^[A-Za-z0-9_]+$/;

type Kept = { kept: 1; nf: string; e?: unknown; t?: unknown };
const isKept = (x: unknown): x is Kept => !!x && typeof x === 'object' && !Array.isArray(x) && (x as Kept).kept === 1 && typeof (x as Kept).nf === 'string';
const isObject = (x: unknown): x is { [k: string]: unknown } => !!x && typeof x === 'object';

// the texts at a path of v (parts of it: a name, or * for every element or field), changed by f; v itself is changed (a copy is given)
function mapPath(v: unknown, parts: readonly string[], f: (t: string) => string): unknown {
  if (!parts.length) return typeof v === 'string' ? f(v) : v;
  if (!isObject(v)) return v;
  const [head, ...rest] = parts;
  const o = v as { [k: string]: unknown };
  const names = head === '*' ? Object.keys(o) : Object.prototype.hasOwnProperty.call(o, head) ? [head] : [];
  for (const k of names) o[k] = mapPath(o[k], rest, f);
  return o;
}
const copy = (v: unknown): unknown => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

/**
 * The keys of a page and their kinds: { 'qalc.plot.exprs': 'expr', 'qalc.conv': { kind: 'table', fields: ['va'] }, … }. A name with a
 * part that is not letters, digits or _ (other than *), a kind not known, a table without fields or own, fields or own on another kind:
 * TypeError.
 */
export function registry(table: { readonly [key: string]: Kind | Entry }): Saved {
  const exact = new Map<string, Entry>(), patterns: { re: RegExp; key: string; e: Entry }[] = [];
  for (const key of Object.keys(table)) {
    const v = table[key], e: Entry = typeof v === 'string' ? { kind: v } : v;
    const parts = key.split('.');
    if (!parts.every((p) => p === '*' || PART.test(p))) throw new TypeError('persist: "' + key + '" is not a key');
    if (!e || KINDS.indexOf(e.kind) < 0) throw new TypeError('persist: "' + key + '" has no kind');
    if (e.kind === 'table') {
      if (!(Array.isArray(e.fields) && e.fields.length) === !(typeof e.own === 'string' && e.own)) throw new TypeError('persist: the table "' + key + '" needs its fields or own (one of them)');
      for (const p of e.fields || []) if (!p || !p.split('.').every((q) => q === '*' || PART.test(q))) throw new TypeError('persist: "' + p + '" of "' + key + '" is not a path');
    } else if (e.fields !== undefined || e.own !== undefined || e.words !== undefined) throw new TypeError('persist: "' + key + '" is not a table (fields, own, words)');
    if (e.words !== undefined && (typeof e.words !== 'string' || !e.fields)) throw new TypeError('persist: the words of "' + key + '" need fields');
    if (e.words !== undefined) new RegExp(e.words); // (a source that is not one throws here)
    if (e.part !== undefined && e.part !== null && PARTS.indexOf(e.part) < 0) throw new TypeError('persist: "' + String(e.part) + '" of "' + key + '" is not a part');
    if (e.file !== undefined && (typeof e.file !== 'boolean' || !e.part)) throw new TypeError('persist: the file of "' + key + '" needs its part');
    if (e.rows !== undefined && (e.kind !== 'data' || !e.rows || typeof e.rows !== 'object' || !Object.keys(e.rows).every((f) => ROW_KINDS.indexOf(e.rows![f]) >= 0)))
      throw new TypeError('persist: the rows of "' + key + '" need the kind data and a kind for each field');
    const frozen: Entry = Object.freeze({ kind: e.kind, fields: e.fields ? Object.freeze(e.fields.slice()) : undefined, own: e.own, words: e.words,
      part: e.part, file: e.file, rows: e.rows ? Object.freeze(Object.assign({}, e.rows)) : undefined });
    if (parts.indexOf('*') < 0) exact.set(key, frozen);
    else patterns.push({ re: new RegExp('^' + parts.map((p) => (p === '*' ? '[A-Za-z0-9_]+' : p)).join('\\.') + '$'), key, e: frozen });
  }
  const entry = (key: string): Entry | null => {
    if (typeof key !== 'string') return null;
    const e = exact.get(key);
    if (e) return e;
    for (const p of patterns) if (p.re.test(key)) return p.e;
    return null;
  };
  const texts = (e: Entry, v: unknown, f: (t: string) => string): unknown => {
    let out = copy(v);
    const words = e.words !== undefined ? new RegExp(e.words) : null;
    const g = words ? (t: string): string => (words.test(t) ? t : f(t)) : f;
    for (const p of e.fields || []) out = mapPath(out, p.split('.'), g);
    return out;
  };
  return Object.freeze({
    entry,
    keys: (): string[] => Object.keys(table),
    fits(key: string, v: unknown): boolean {
      const e = entry(key);
      if (!e) return false;
      if (e.kind === 'flag') return typeof v === 'boolean';
      if (e.kind === 'count') return typeof v === 'number' && isFinite(v);
      if (e.kind === 'text' || e.kind === 'expr') return typeof v === 'string';
      if (e.kind === 'table') return isObject(v) || typeof v === 'string' || v === null; // (a choice in place of the table: the 3D scale 'auto')
      return v !== undefined;
    },
    encode(key: string, v: unknown, form: Form): unknown {
      const e = entry(key);
      if (!e || (e.kind !== 'expr' && e.kind !== 'table') || (e.kind === 'table' && e.own)) return v;
      if (e.kind === 'expr') return typeof v === 'string' ? { kept: 1, nf: form.nf, e: form.toEngine(v) } : v;
      return isObject(v) ? { kept: 1, nf: form.nf, t: texts(e, v, (t) => form.toEngine(t)) } : v;
    },
    resetKeys(part: Part, present: readonly string[]): string[] {
      const out: string[] = [];
      for (const [key, e] of exact) if (e.part === part) out.push(key);
      for (const key of present || []) if (typeof key === 'string' && !exact.has(key) && out.indexOf(key) < 0) { const e = entry(key); if (e && e.part === part) out.push(key); }
      return out;
    },
    filePart(key: string): Part | '' {
      const e = entry(key);
      return e && e.part && e.file !== false ? e.part : '';
    },
    decode(key: string, stored: unknown, form: Form): unknown {
      const e = entry(key);
      if (!e || !isKept(stored) || (e.kind !== 'expr' && e.kind !== 'table') || (e.kind === 'table' && e.own)) return stored;
      if (e.kind === 'expr') return typeof stored.e === 'string' ? form.toShown(stored.e) : stored;
      return isObject(stored.t) ? texts(e, stored.t, (t) => form.toShown(t)) : stored;
    }
  });
}

// an entry of the page: its kind and its part of the reset and the data file (null: neither), and more
const k = (kind: Kind, part: Part | null, more?: Partial<Entry>): Entry => Object.freeze(Object.assign({ kind, part }, more || {}));
const t = (part: Part | null, ...fields: string[]): Entry => k('table', part, { fields: Object.freeze(fields) });
const ROW: { readonly [field: string]: RowKind } = Object.freeze({
  // ((§2.1 of appendix A) the expression and its own approximate decimals (unc) apart from the answer: each in the engine's form; the width
  // of an approximate answer is not kept (stage 4, the Operand's approx; its column in the CSV is for the next version)
  expr: 'engine', input: 'engine', unc: 'engine', result: 'engine', tail: 'engine', ign: 'engine',
  note: 'text', angle: 'text', tool: 'text', icon: 'text', tin: 'text', shownHow: 'text',
  approx: 'flag', cut: 'flag', big: 'flag', star: 'flag', noans: 'flag', shownRound: 'flag', formula: 'flag', edited: 'flag',
  n: 'count', base: 'count', t: 'count', prec: 'count', fs: 'count',
  cmp: 'data', msgs: 'data', ansAt: 'data', units: 'data', cas: 'data', round: 'data', state: 'data', mini: 'data'
});
/**
 * Every key app.js saves (the page's registry: QalcCore.persist.registry(PAGE_KEYS)), with its kind and ((K8) its part of "Reset
 * everything…" and of the data file: a key added without them stops the tests). An expression typed and the tables of typed texts keep
 * their number format from 2.2.1 (WW-2; the calculation notes and the drafts of the forms too, the owner 12-21 18:30).
 */
export const PAGE_KEYS: { readonly [key: string]: Entry } = Object.freeze({
  // ---- the history: its lines (their fields: ROW), its numbers, the input field's draft, the memory; what lasts a moment, reset only
  'qalc.history': k('data', 'history', { rows: ROW }), 'qalc.histno': k('count', 'history'), 'qalc.draft': k('data', 'history'),
  'qalc.memory': k('data', 'history'), 'qalc.ansnos': k('data', 'history'), 'qalc.histimport': k('count', 'history', { file: false }),
  // ---- the notes: their lines and the cells and formulas of their tables; a line that is a comment (# or //, NOTE_COMMENT of app.js) is
  // words and kept as typed, as the titles and the names of the columns (the owner 12-21 18:30)
  'qalc.notes': k('table', 'notes', { fields: Object.freeze(['memos.*.lines.*', 'memos.*.table.rows.*.*', 'memos.*.table.cols.*.f']), words: '^\\s*(#(?![\\d?])|\\/\\/)' }),
  // ---- study records
  'qalc.practice.redo': k('data', 'study'), 'qalc.physics.own': t('study', '*.eq'), 'qalc.tool.physics': t('study', 'vals.*.*', 'own.eq', 'own.vals.*'),
  'qalc.tool.practice': k('data', 'study'), 'qalc.learn': k('data', 'study'), 'qalc.symlearned': k('data', 'study'),
  // ---- settings, with what the tools and the graphs keep
  'qalc.settings': k('data', 'settings'), 'qalc.touched': k('data', 'settings'), 'qalc.lang': k('text', 'settings'),
  'qalc.langsys': k('text', 'settings', { file: false }), // (the language of the system, set by the app: reset, not in the file)
  'qalc.conv.recent': k('data', 'settings'), 'qalc.tools.recent': k('data', 'settings'), 'qalc.lists.tab': k('text', 'settings'),
  'qalc.area.mode': k('text', 'settings'), 'qalc.vol.signed': k('flag', 'settings'), 'qalc.tablecopy': k('text', 'settings'),
  'qalc.tbopen': k('flag', 'settings'), 'qalc.symfield': k('text', 'settings'), 'qalc.sympins': k('data', 'settings'),
  'qalc.symrecent': k('data', 'settings'), 'qalc.symreplace': k('flag', 'settings'), 'qalc.prog': k('data', 'settings'),
  'qalc.plot.mode': k('text', 'settings'), 'qalc.plot.equal': k('flag', 'settings'), 'qalc.plot.sliders': k('data', 'settings'),
  'qalc.plot3d.res': k('text', 'settings'), 'qalc.plot3d.rims': k('data', 'settings'), 'qalc.plot3d.see': k('data', 'settings'),
  'qalc.plot3d.sliders': k('data', 'settings'), 'qalc.digits.*': k('data', 'settings'), 'qalc.tool.fmt0': k('text', 'settings'),
  // an expression typed: the boxes and the ranges of the graphs
  'qalc.plot.exprs': k('expr', 'settings'), 'qalc.plot.min': k('expr', 'settings'), 'qalc.plot.max': k('expr', 'settings'),
  'qalc.plot.param.min': k('expr', 'settings'), 'qalc.plot.param.max': k('expr', 'settings'), 'qalc.plot.polar.min': k('expr', 'settings'),
  'qalc.plot.polar.max': k('expr', 'settings'), 'qalc.plot3d.exprs': k('expr', 'settings'), 'qalc.plot3d.xmin': k('expr', 'settings'),
  'qalc.plot3d.xmax': k('expr', 'settings'), 'qalc.plot3d.ymin': k('expr', 'settings'), 'qalc.plot3d.ymax': k('expr', 'settings'),
  // tables with typed texts at their fields. ((K8) qalc.rev, the solid of revolution's axis, k and cross sections, was in neither the
  // reset nor the data file before stage 3 (a list made by hand: the others of the tools were)
  'qalc.conv': t('settings', 'va'), 'qalc.plot.equalFor': t('settings', 'exprs'), 'qalc.plot3d.equal': t('settings', 'exprs'),
  'qalc.tool.vtable': t('settings', 'a', 'b', 'step'), 'qalc.stl': t('settings', 'mm'), 'qalc.rev': t('settings', 'k', 'sk', 'own'),
  'qalc.vol.custom': t('settings', 'vals.*.*'), 'qalc.shapes': t('settings', 'v.*.*', 'amt.*', 'dv'),
  'qalc.profile': t('settings', 'shrink', 'rows.*.*', 'inner.*.*', 'dv'), 'qalc.sections': t('settings', 'rows.*.*', 'a', 'b', 'grid.*.*'),
  'qalc.forms': t('settings', '*.vals.*'),
  // tables that keep their number format themselves: the statistics (fmt) and the tools (f, src, hold: toolSaved of app.js)
  'qalc.stats': k('table', 'settings', { own: 'fmt' }), 'qalc.tool.*': k('table', 'settings', { own: 'f' }),
  // ---- in neither the reset nor the data file: what was shown or tried once, the purchase and the first starts, the marks of what is
  // under way, the RPN stack (as before 2.2.1), the caches
  'qalc.ansFromPage': k('flag', null), 'qalc.defaults115': k('flag', null), 'qalc.hedittip': k('flag', null), 'qalc.moved112': k('flag', null),
  'qalc.natural122': k('flag', null), 'qalc.plot.ok': k('flag', null), 'qalc.plot3d.ok': k('flag', null), 'qalc.rev3dfree': k('flag', null),
  'qalc.revhint': k('flag', null), 'qalc.shape3dfree': k('flag', null), 'qalc.angle221': k('flag', null),
  'qalc.langinit': k('count', null), 'qalc.rates.try': k('count', null), 'qalc.backup.last': k('count', null), 'qalc.backup.saving': k('count', null),
  'qalc.trycadon': k('count', null), 'qalc.news': k('text', null), 'qalc.mark122': k('text', null), 'qalc.backuptip': k('text', null),
  'qalc.skintip': k('text', null), 'qalc.try3d': k('text', null), 'qalc.trycad': k('text', null), 'qalc.review': k('data', null),
  'qalc.rpn': k('data', null), 'qalc.resetundo': k('data', null), 'qalc.resetstep': k('data', null),
  // written straight to storage: the format of the phone's locale found at a start (localeFormat), the switches of the developer's screen
  // (localStorage only), the temporary functions of the engine's session (sessionStorage)
  'qalc.nfcache': k('data', null), 'qalc.dev.*': k('text', null), 'qalc.tempfuncs': k('data', null)
});
