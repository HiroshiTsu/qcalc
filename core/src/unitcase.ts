// QCalc core: the names of units.ts (made from the engine's data) asked in the other ways that they are written: without the line, in any case. Asked by meaning.ts and vars.ts.
import { FIXED, LINED } from './units.ts';

/** A name of the engine with a line in it, US_gal, or the same without it. */
const LINES = new Set<string>(), LOW = new Set<string>();
for (const g of LINED) { const n = g.replace(/[!=]+$/, ''), all = [n].concat(g.includes('!') || /_[A-Za-z]$|^c_/.test(n) ? [] : [n.replace(/_/g, '')]); for (const w of all) { LINES.add(w); if (!g.includes('=')) LOW.add(w.toLowerCase()); } }
// (kcal_th: the thermochemical calorie is the one of these that the answers have with a prefix, 1 kcal_th/d for kcal/day since 2.3.2; the next line did not know its own answer)
const CALORIES = /^[mkMG]cal_(?:th|IT|IUNS|mean|fifteen)$/;
export const isLined = (w: string): boolean => LINES.has(w) || LOW.has(w.toLowerCase()) || CALORIES.test(w);
/** What the engine reads in any case (Psi, MPG), and the money by its three letters (usd). */
const ANY_CASE = /^(?:amp|hbar|au|bar|bit|cf[ms]|erg|gp[hm]|[gt]tnt|km?ph|ksi|mp[gh]|ohm|pp[bmt]|[km]?psi|torr|tsubo)$/i;
export const anyCase = (w: string): boolean => ANY_CASE.test(w);
export const isCode = (w: string): boolean => /^[A-Za-z]{3}$/.test(w) && FIXED.has(w.toUpperCase());
