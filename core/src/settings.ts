// QCalc core: a frozen copy of the settings for one calculation, reading or saving (R1, refactor-design.md version 7 §5.2, row 1:
// SettingsSnapshot). The page makes it once at the start of a calculation, a reading or a save (settingsNow in app.js) and passes it
// on: the core never reads the settings of the page (S, NF, commaMode), and a setting changed meanwhile does not change a calculation
// already started. The display settings (how an answer is shown) are apart from the calculation settings (how it is worked out), so
// that a change of the digits shown never changes a value kept (M04, R5-09).
import type { NumberFormat } from './numbers.ts';

/** The settings of one calculation, reading or save: made by snapshot only, frozen to the bottom. */
export type SettingsSnapshot = {
  readonly nf: NumberFormat;
  readonly money: { readonly cur: string; readonly dec: number };
  readonly lang: string;
  readonly angle: string;
  readonly display: { readonly digits: number; readonly maxDecimals: number; readonly grouping: boolean; readonly notation: string; readonly fraction: string };
  readonly calc: { readonly precision: number; readonly approx: string; readonly complex: string; readonly units: string };
  readonly pro: boolean;
};

/** What the page passes to snapshot: its settings object (S), its number format (NF), the currency of money and whether Pro is on. */
export type SettingsSource = {
  readonly settings: { readonly [k: string]: unknown };
  readonly nf: NumberFormat;
  readonly money: { readonly cur: string; readonly dec: number };
  readonly lang: string;
  readonly pro: boolean;
};

const text = (v: unknown, d: string): string => (typeof v === 'string' ? v : d);
const whole = (v: unknown, d: number): number => (typeof v === 'number' && Number.isSafeInteger(v) ? v : d);

/**
 * The SettingsSnapshot of src, frozen to the bottom. A setting missing or of the wrong kind takes the default of the page (DEFAULTS of
 * app.js): the angle in radians, precision 15, approximation auto. A TypeError when the number format or the money is not given:
 * there is no default for those (they come from the language and the region).
 */
export function snapshot(src: SettingsSource): SettingsSnapshot {
  if (!src || !src.nf || typeof src.nf.dec !== 'string' || typeof src.nf.group !== 'string') throw new TypeError('snapshot: a number format { dec, group } is needed');
  if (!src.money || typeof src.money.cur !== 'string' || !Number.isSafeInteger(src.money.dec) || src.money.dec < 0 || src.money.dec > 4) throw new TypeError('snapshot: the money { cur, dec 0 to 4 } is needed');
  const s = src.settings || {};
  return Object.freeze({
    nf: Object.freeze({ dec: src.nf.dec, group: src.nf.group }),
    money: Object.freeze({ cur: src.money.cur, dec: src.money.dec }),
    lang: text(src.lang, 'en'),
    angle: text(s.angle, 'rad'),
    display: Object.freeze({ digits: whole(s.precision, 15), maxDecimals: whole(s.max_decimals, -1), grouping: s.grouping !== false, notation: text(s.notation, 'auto'), fraction: text(s.fraction, 'auto') }),
    calc: Object.freeze({ precision: whole(s.precision, 15), approx: text(s.approx, 'auto'), complex: text(s.complex, 'rect'), units: text(s.units, 'optimal') }),
    pro: src.pro === true
  });
}

/**
 * The names of the settings the user changed (qalc.touched, 1.15.0) as they may be kept (2.2.0, QRF-38): the texts of the list that are
 * names of settings (known), once each; null when it is not a list (the key is then cleared, the other settings kept). A file or a
 * storage with {} there stopped the start (new Set({})).
 */
export function touchedNames(v: unknown, known: readonly string[]): string[] | null {
  if (!Array.isArray(v)) return null;
  const out: string[] = [];
  for (const k of v) if (typeof k === 'string' && known.includes(k) && !out.includes(k)) out.push(k);
  return out;
}

/**
 * ((2.2.1, the whole review of 12-21, WW-5) the settings that change the values the engine samples for a graph: the angle unit (sin(x)
 * in degrees), complex numbers (which values are real) and units. A graph sampled with other ones is drawn again before anything is
 * worked out on it (its zeros and extrema were worked out in degrees on a curve drawn in radians). The digits, the notation, fractions
 * and the base shown change only how an answer is written
 */
export function sampleKey(o: { angle?: unknown; complex?: unknown; units?: unknown }): string {
  return JSON.stringify([o.angle, o.complex, o.units]);
}
