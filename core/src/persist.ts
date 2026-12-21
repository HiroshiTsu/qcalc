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
export type Entry = { readonly kind: Kind; readonly fields?: readonly string[]; readonly own?: string; readonly words?: string };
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
};

const KINDS: readonly Kind[] = ['flag', 'count', 'text', 'data', 'expr', 'table'];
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
    const frozen: Entry = Object.freeze({ kind: e.kind, fields: e.fields ? Object.freeze(e.fields.slice()) : undefined, own: e.own, words: e.words });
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
    decode(key: string, stored: unknown, form: Form): unknown {
      const e = entry(key);
      if (!e || !isKept(stored) || (e.kind !== 'expr' && e.kind !== 'table') || (e.kind === 'table' && e.own)) return stored;
      if (e.kind === 'expr') return typeof stored.e === 'string' ? form.toShown(stored.e) : stored;
      return isObject(stored.t) ? texts(e, stored.t, (t) => form.toShown(t)) : stored;
    }
  });
}

const t = (...fields: string[]): Entry => Object.freeze({ kind: 'table', fields: Object.freeze(fields) });
/**
 * Every key app.js saves (the page's registry: QalcCore.persist.registry(PAGE_KEYS)). An expression typed and the tables of typed texts
 * keep their number format from 2.2.1 (WW-2; the calculation notes and the drafts of the forms too, the owner 12-21 18:30).
 */
export const PAGE_KEYS: { readonly [key: string]: Kind | Entry } = Object.freeze({
  // flags
  'qalc.ansFromPage': 'flag', 'qalc.defaults115': 'flag', 'qalc.hedittip': 'flag', 'qalc.moved112': 'flag', 'qalc.natural122': 'flag',
  'qalc.plot.ok': 'flag', 'qalc.plot3d.ok': 'flag', 'qalc.plot.equal': 'flag', 'qalc.rev3dfree': 'flag', 'qalc.revhint': 'flag',
  'qalc.shape3dfree': 'flag', 'qalc.tbopen': 'flag', 'qalc.symreplace': 'flag', 'qalc.vol.signed': 'flag', 'qalc.angle221': 'flag',
  // numbers: counts and times
  'qalc.histno': 'count', 'qalc.histimport': 'count', 'qalc.langinit': 'count', 'qalc.rates.try': 'count', 'qalc.backup.last': 'count',
  'qalc.backup.saving': 'count', 'qalc.trycadon': 'count',
  // texts: names, choices, dates
  'qalc.lang': 'text', 'qalc.news': 'text', 'qalc.mark122': 'text', 'qalc.lists.tab': 'text', 'qalc.area.mode': 'text', 'qalc.plot.mode': 'text',
  'qalc.plot3d.res': 'text', 'qalc.symfield': 'text', 'qalc.tablecopy': 'text', 'qalc.backuptip': 'text', 'qalc.skintip': 'text',
  'qalc.try3d': 'text', 'qalc.trycad': 'text', 'qalc.tool.fmt0': 'text',
  // as the page gives them: no number typed in them, or their numbers in the engine's form (the history, the memory, the draft, the RPN
  // stack); the notes and the forms as typed (未実施, above)
  'qalc.settings': 'data', 'qalc.touched': 'data', 'qalc.history': 'data', 'qalc.ansnos': 'data', 'qalc.memory': 'data', 'qalc.draft': 'data',
  'qalc.rpn': 'data', 'qalc.prog': 'data', 'qalc.learn': 'data', 'qalc.review': 'data', 'qalc.sympins': 'data', 'qalc.symrecent': 'data',
  'qalc.symlearned': 'data', 'qalc.conv.recent': 'data', 'qalc.tools.recent': 'data', 'qalc.tool.practice': 'data', 'qalc.practice.redo': 'data',
  'qalc.resetundo': 'data', 'qalc.resetstep': 'data', 'qalc.digits.*': 'data', 'qalc.plot.sliders': 'data', 'qalc.plot3d.sliders': 'data',
  'qalc.plot3d.see': 'data', 'qalc.plot3d.rims': 'data',
  // written straight to localStorage, not to the app's file: the format of the phone's locale found at a start (localeFormat), and the
  // switches of the developer's screen
  'qalc.nfcache': 'data', 'qalc.dev.*': 'text',
  // an expression typed: the boxes and the ranges of the graphs
  'qalc.plot.exprs': 'expr', 'qalc.plot.min': 'expr', 'qalc.plot.max': 'expr', 'qalc.plot.param.min': 'expr', 'qalc.plot.param.max': 'expr',
  'qalc.plot.polar.min': 'expr', 'qalc.plot.polar.max': 'expr', 'qalc.plot3d.exprs': 'expr', 'qalc.plot3d.xmin': 'expr', 'qalc.plot3d.xmax': 'expr',
  'qalc.plot3d.ymin': 'expr', 'qalc.plot3d.ymax': 'expr',
  // tables with typed texts at their fields
  'qalc.conv': t('va'), 'qalc.plot.equalFor': t('exprs'), 'qalc.plot3d.equal': t('exprs'), 'qalc.tool.vtable': t('a', 'b', 'step'), 'qalc.stl': t('mm'),
  'qalc.rev': t('k', 'sk', 'own'), 'qalc.vol.custom': t('vals.*.*'), 'qalc.shapes': t('v.*.*', 'amt.*', 'dv'),
  'qalc.profile': t('shrink', 'rows.*.*', 'inner.*.*', 'dv'), 'qalc.sections': t('rows.*.*', 'a', 'b', 'grid.*.*'),
  'qalc.tool.physics': t('vals.*.*', 'own.eq', 'own.vals.*'), 'qalc.physics.own': t('*.eq'),
  // ((2.2.1, the owner 12-21 18:30) the calculation notes: their lines and the cells and formulas of their tables; a line that is a comment
  // (# or //, NOTE_COMMENT of app.js) is words and kept as typed; the titles and the names of the columns are words. The drafts of the forms
  'qalc.notes': Object.freeze({ kind: 'table', fields: Object.freeze(['memos.*.lines.*', 'memos.*.table.rows.*.*', 'memos.*.table.cols.*.f']), words: '^\\s*(#(?![\\d?])|\\/\\/)' }),
  'qalc.forms': t('*.vals.*'),
  // tables that keep their number format themselves: the statistics (fmt) and the tools (f, src, hold: toolSaved of app.js)
  'qalc.stats': Object.freeze({ kind: 'table', own: 'fmt' }), 'qalc.tool.*': Object.freeze({ kind: 'table', own: 'f' })
});
