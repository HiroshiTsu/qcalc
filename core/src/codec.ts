// QCalc core: the forms the page saves and reads, each a pair (R2, refactor-design.md version 7 §4.3: Codec and SafeStore). A form
// says how a value is written (encode), how a text is read back (decode) and what of a value the file promises to keep (key: one text
// for each item, compared as texts, never as JavaScript numbers). Two rules for every form, here once:
//   saveChecked: a text is given to be saved only when it reads back to the same keys (the J6-03 of ChatGPT's sixth review, for all);
//   restoreSafely: a text is taken only when the whole of it was read (H01, H02): a decode that throws or says no gives nothing.
// The forms themselves (the history's CSV, the backup's JSON …) are made by the page and registered with it; the core holds the rules.

/** What a decode gives: the value read, or why it was not read. */
export type Decoded<T> = { ok: true; value: T } | { ok: false; why: string };

/** A form of the page: its name and version, how it writes and reads, and the keys of what it keeps (one text per item). */
export type Codec<T> = {
  readonly kind: string;
  readonly version: number;
  encode(value: T): string;
  decode(text: string): Decoded<T>;
  keys(value: T): readonly string[];
};

/** What saveChecked gives: the text to save, or why not (and the first item, from 0, that did not come back the same; −1: none). */
export type Checked = { ok: true; text: string } | { ok: false; why: 'encode' | 'decode' | 'count' | 'differs'; at: number; detail: string };

const msg = (e: unknown): string => (e && typeof e === 'object' && 'message' in e ? String((e as { message: unknown }).message) : String(e));

/**
 * The text of value in the form c, only when it reads back to the same keys: encode, decode, then the keys of both compared one by one
 * (the same count, each the same text). Anything else is not saved: an encode or a decode that throws or says no, a different count, or
 * the first item that differs.
 */
export function saveChecked<T>(c: Codec<T>, value: T): Checked {
  let text: string;
  try { text = c.encode(value); } catch (e) { return { ok: false, why: 'encode', at: -1, detail: msg(e) }; }
  if (typeof text !== 'string') return { ok: false, why: 'encode', at: -1, detail: 'not a text' };
  const back = restoreSafely(c, text);
  if (!back.ok) return { ok: false, why: 'decode', at: -1, detail: back.why };
  let a: readonly string[], b: readonly string[];
  try { a = c.keys(value); b = c.keys(back.value); } catch (e) { return { ok: false, why: 'decode', at: -1, detail: msg(e) }; }
  if (a.length !== b.length) return { ok: false, why: 'count', at: Math.min(a.length, b.length), detail: a.length + ' written, ' + b.length + ' read' };
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return { ok: false, why: 'differs', at: i, detail: 'item ' + i };
  return { ok: true, text };
}

/** The value of text in the form c, only when all of it was read: a decode that throws, says no or gives nothing gives { ok: false }. */
export function restoreSafely<T>(c: Codec<T>, text: string): Decoded<T> {
  if (typeof text !== 'string') return { ok: false, why: 'not a text' };
  let d: Decoded<T>;
  try { d = c.decode(text); } catch (e) { return { ok: false, why: 'threw: ' + msg(e) }; }
  if (!d || typeof d !== 'object') return { ok: false, why: 'nothing read' };
  if (d.ok !== true) return { ok: false, why: typeof d.why === 'string' && d.why ? d.why : 'not read' };
  return d;
}

/** A register of the forms of the page by name: a form is registered once (a second form of the same name is an error). */
export function registry(): { add<T>(c: Codec<T>): Codec<T>; get(kind: string): Codec<unknown> | null; kinds(): string[] } {
  const all = new Map<string, Codec<unknown>>();
  return Object.freeze({
    add<T>(c: Codec<T>): Codec<T> {
      if (!c || typeof c.kind !== 'string' || !c.kind || !Number.isSafeInteger(c.version) || c.version < 1) throw new TypeError('codec: a kind and a version from 1');
      if (typeof c.encode !== 'function' || typeof c.decode !== 'function' || typeof c.keys !== 'function') throw new TypeError('codec ' + c.kind + ': encode, decode and keys');
      if (all.has(c.kind)) throw new RangeError('codec ' + c.kind + ' is registered already');
      all.set(c.kind, c as unknown as Codec<unknown>);
      return c;
    },
    get(kind: string): Codec<unknown> | null { return all.get(kind) || null; },
    kinds(): string[] { return Array.from(all.keys()).sort(); }
  });
}
