// QCalc core: what a word of an expression is (D-184, D-189): a unit, a function, a value, one that may be two, or none that is known. Moved together from vars.ts and tree.ts.
import { SPELT, isBare, isOther } from './functions.ts';
import { own, twinOf } from './symbols.ts';
import { EITHER, MADE, unitOf } from './spellings.ts';
import { FIXED, LINED, LONG, LONG_PREFIXES, SHORT, SHORT_PREFIXES } from './units.ts';
import { OTHER_NAME, isConstant, isEngineWord, isUnit, isValueName } from './vars.ts';

const given = (w: string): boolean => own(w) || twinOf(w) !== '';
// ---- the functions
/** The names that are written another way for the engine. */
export const ALIAS: Readonly<Record<string, string>> = Object.freeze({ ...OTHER_NAME, ...Object.fromEntries(SPELT), 'Γ': 'gamma', nCr: 'comb', nPr: 'perm', Re: 're', Im: 'im', 'ℜ': 're', 'ℑ': 'im' });
const canon = (w: string): string => (Object.prototype.hasOwnProperty.call(ALIAS, w) ? ALIAS[w] : w);
const known = (w: string): boolean => isBare(w) || isOther(w) || w === 'Re' || w === 'Im' || Object.prototype.hasOwnProperty.call(ALIAS, w);
/** A function's name as the engine has it, in the letters it was typed with too (Sin); '' when it is none. */
export function functionOf(w: string): string {
  if (known(w)) return canon(w);
  const l = w.toLowerCase();
  return l !== w && w.length > 2 && known(l) ? canon(l) : '';
}

// ---- the units and the values
// (and the other values of its data, whatever their case; tests/reading/words-known.cjs asks the engine for every one)
const NUMBERS = /^(?:(?:m|b|tr|quadr|quint|sext|sept|oct|non|(?:un|duo|tre|quattuor|quin|sex|septen|octo|novem)?dec|vigint|cent)illion|hundred|dozen|twelfty|googolplex|per(?:cent|mille|myriad)|ppq|pi|dirac|sigma|loschmidt|precision|to(?:day)|yesterday|infinity|undefined|false|true)$/i;
// (two units side by side that are written so everywhere: 5 Nm, 3 Ns, 2 VAh, 5 kgm, 20 Ncm)
const PAIRS = /^(?:(?:da|[kMGTmcnµμu])?(?:N|J|V|A|W|C|T|Pa|VA|kgf|gf|dyn)(?:[kmcdnµμu]?m|s|h|d)|kmh|(?:kg|g|t)(?:m|cm|mm|km)|tkm|pkm)$/;
// (letters of a formula run on: those that are the user's (mine), and one or two others beside them or x, y, z, ax, mx², abxy; six, box and mix are words)
export const isAlgebra = (w: string, mine: (c: string) => boolean = given): boolean => { const l = Array.from(w.replace(/\d/g, '')), o = l.filter((c) => !/[xyz]/.test(c) && !mine(c)); return !o.length || (!/^[fpt]ax$/.test(w) && (o.length < l.length && l.length < 6 && (o.length === 1 || (o.length === 2 && !/[eiou]/.test(o.join('')))))); };
/** Two units side by side in one word, Nm, kgm. */
export const isPairWord = (w: string): boolean => PAIRS.test(w);
// (5 ml, 2 dal; 3 Go, French for GB; 5 kbps; 3 GiB, 2 KiN: such a prefix before a small letter is a word, Kid, Gift)
const BYTES = /^(?:(?:da|[kMGhdcmunpfµμ])l|[kMGTP]o|[muµμ]R|[kMGT]?bps|[KMGTPEZYRQ]i(?:[ABCFHJKLNSTVW]|o|b|bits?|[Bb]ytes?))$/;
// (the names whose case does not matter to the engine: PSI, Mph, 100 usd)
const ANY_CASE = /^(?:amp|hbar|au|bar|bit|cf[ms]|erg|gp[hm]|[gt]tnt|km?ph|ksi|mp[gh]|ohm|pp[bmt]|[km]?psi|torr|tsubo)$/i, isCode = (w: string): boolean => /^[A-Za-z]{3}$/.test(w) && FIXED.has(w.toUpperCase());
/** A unit that is written with another case or as two, whole: 5 PSI, 5 ml, 5 Nm, 5 mps, 100 usd, 5 MiB; and one that may be two, which is asked (5 fps). */
export const isUnitWord = (w: string): boolean => w in EITHER || MADE.has(w) || ANY_CASE.test(w) || isPairWord(w) || isCode(w) || BYTES.test(w) || w === 'ml' || w === 'AU';
/** Is w a word that is read as a whole: a unit with or without a prefix, a value of the engine, two units written together? Anything else would be taken apart into letters: it is not worked out (D-184). */
export const isKnownWord = (w: string): boolean => {
  if (/^(?:pinch|ztr)$/i.test(w)) return false; // (no picoinch, S-13; no zetta-turn, a Zentner)
  const low = w.toLowerCase(), of = (prefixes: readonly string[], unit: (rest: string, p: string) => boolean, from = w): boolean => prefixes.some((p) => from.startsWith(p) && unit(w.slice(p.length), p));
  return isEngineWord(w) || unitOf(w) !== '' || w in EITHER || MADE.has(w) || ANY_CASE.test(w) || isCode(w) || BYTES.test(w) || isPairWord(w) || NUMBERS.test(w) || isAlgebra(w) || isConstant(low) || isValueName(low)
    || of(SHORT_PREFIXES, (r, p) => LONG.has(r.toLowerCase()) && (r.length > 3 || (/^[kMG]$/.test(p) && r !== 'are'))) || of(LONG_PREFIXES, (r) => SHORT.has(r), low); // (kmeter, kton; Millirem)
};
// (as the engine takes them: nautical_mile, nauticalmile, Nautical_Mile, SpeedOfLight; k_B and a_0 in their case; c1 and c2 are anybody's, c_2 is the second radiation constant)
const LINES = new Set<string>(), LOW = new Set<string>();
for (const g of LINED) { const n = g.replace(/[!=]+$/, ''), all = [n].concat(g.includes('!') || /_[A-Za-z]$|^c_/.test(n) ? [] : [n.replace(/_/g, '')]); for (const w of all) { LINES.add(w); if (!g.includes('=')) LOW.add(w.toLowerCase()); } }
const isLined = (w: string): boolean => LINES.has(w) || LOW.has(w.toLowerCase());
// (坪, 升: the bridge adds them)
const ADDED: ReadonlySet<string> = new Set('坪反寸尺間里合升匁貫');
/** A word with a letter that no sign is made of (año, Fuß, кг, 미터; not Ω, µ, α, ☉, ℓ, Å), and that is no name of the engine: Kč, zł, pferdestärke, 坪. The engine left the letter out, or took what is beside it apart (U-01). */
export const isForeign = (w: string): boolean => /(?![\x00-\x7f\u2100-\u214fµÅåƛɡ]|\p{Script=Greek})\p{L}/u.test(w) && !FIXED.has(w) && !ADDED.has(w) && !isUnit(w);
/** The same of a name with numbers or a line in it: cm3, second2, k_B, speed_of_light; not CO2, H2O, T_room, v_max, nor a letter and a number, A4, 1h75 (75 A and 75 h for the engine; as m₁, NG-71).
 * after: something stands before it that it is the unit of, 5 J2: T2 at the beginning is a name that nobody gave a value; m2, s2 are squares anywhere. */
export const isKnownName = (w: string, after: boolean): boolean => {
  if (w.includes('_') || isLined(w)) return isLined(w) || /^[xyz]_\d+$/.test(w);
  const base = w.replace(/(?<!\d)\d+$/, '');
  return isKnownWord(w) || /^[µμ]\d+$/.test(w) || (/^\D+[23]$/.test(w) && (base.length > 1 ? isKnownWord(base) : after || /^[ms]/.test(w)));
};
