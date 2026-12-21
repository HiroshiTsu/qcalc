// QCalc core: the time, given from outside (R5, refactor-design.md version 7 §4: Clock). The page reads the time only through a clock
// (app.js: clock.now(), clock.date()), so that a test gives it a clock of its own (fixed, or moved by hand) and the dates, the times of
// the history and the waits come out the same at every run. The clock of the phone is system().

/** A clock: the time now in ms since 1970 (as Date.now()) and as a Date (as new Date()). */
export type Clock = { now(): number; date(): Date };

/** The clock of the phone (Date.now(), new Date()). */
export function system(): Clock {
  return Object.freeze({ now: (): number => Date.now(), date: (): Date => new Date() });
}

/** A clock for tests: it says ms until it is moved (by(step)) or set (to(t)). A TypeError when ms is not a whole number. */
export function fixed(ms: number): Clock & { by(step: number): void; to(t: number): void } {
  if (!Number.isSafeInteger(ms)) throw new TypeError('clock: a whole number of ms');
  let t = ms;
  return Object.freeze({
    now: (): number => t,
    date: (): Date => new Date(t),
    by(step: number): void { if (!Number.isSafeInteger(step)) throw new TypeError('clock: a whole number of ms'); t += step; },
    to(x: number): void { if (!Number.isSafeInteger(x)) throw new TypeError('clock: a whole number of ms'); t = x; }
  });
}

/**
 * ((2.2.1, the review of 12-21 18:26, K10) the day of a date on the user's own calendar (the zone of the phone), as YYYY-MM-DD: "today" is
 * this of clock.date(). toISOString().slice(0, 10) is the day in UTC: before 9:00 in Tokyo, yesterday; after 19:00 in Lima, tomorrow.
 */
export function localDay(d: Date): string {
  const z = (n: number, w: number): string => String(n).padStart(w, '0');
  return z(d.getFullYear(), 4) + '-' + z(d.getMonth() + 1, 2) + '-' + z(d.getDate(), 2);
}
