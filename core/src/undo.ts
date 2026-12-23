// QCalc core: "Undo" for a while after a change, in one form (2.2.1, R14 of handoff/quality/root-causes-221.md, D-146). Until then each of the 14 places of the page kept
// what it liked, and put it back whatever had been done since: a variable changed, given another value and then "Undo" lost that value without a word.
//
// A change is what was there before, what puts it back, and what it is about as it is now. It is put back once, in its time, and only when what it is about is still as the
// change left it. What is done meanwhile to other things stays (a line worked out after the history was cleared: put keeps it).
import { type Clock } from './clock.ts';

/** before: what is put back. now: what the change is about, as it is at this moment (compared as JSON; null: gone); without it, put keeps what was done meanwhile by itself.
 *  put: puts it back; a text: why it could not. ms: how long it may be.
 *  able: false: not now, and the page has said why; it may be asked for MORE again. */
export type Change<S> = { readonly before: S; readonly put: (before: S) => void | string | Promise<void | string>; readonly now?: () => unknown; readonly able?: () => boolean; readonly ms: number };
const MORE = 5000;
/** back: done; changed: something else was done to it since, nothing put back; late: its time is over; taken: asked before; not-now: see able; failed: it could not be put back, and why. */
export type Taken = { readonly kind: 'back' | 'changed' | 'late' | 'taken' | 'not-now' } | { readonly kind: 'failed'; readonly why: string };
/** until: how long it may be taken (longer after a not-now). */
export type Offer = { readonly until: () => number; readonly take: () => Promise<Taken> };

const seen = async (now: () => unknown): Promise<string> => { const s = await now(); return JSON.stringify(s === undefined ? null : s); };
/** The change is done: from now it can be taken back for its time. */
export function offer<S>(clock: Pick<Clock, 'now'>, c: Change<S>): Offer {
  let until = clock.now() + c.ms;
  const left = c.now ? seen(c.now) : null;
  if (left) left.catch(() => undefined); // (told when it is taken)
  let taken = false;
  const take = async (): Promise<Taken> => {
    if (taken) return { kind: 'taken' };
    if (clock.now() > until) return { kind: 'late' };
    if (c.able && !c.able()) { until = clock.now() + MORE; return { kind: 'not-now' }; }
    taken = true;
    try {
      if (c.now && await left !== await seen(c.now)) return { kind: 'changed' };
      const why = await c.put(c.before);
      return typeof why === 'string' && why ? { kind: 'failed', why } : { kind: 'back' };
    } catch (e) { return { kind: 'failed', why: e instanceof Error ? e.message : String(e) }; }
  };
  return Object.freeze({ until: () => until, take });
}
