// QCalc core: what a word of an expression is (D-184, D-189): a unit, a function, a value, one that may be two, or none that is known. Moved together from vars.ts and tree.ts.
import { has } from './names.ts';
import { CALL_NAMES, SPELT, isBare, isOther } from './functions.ts';
import { own, twinOf } from './symbols.ts';
import { EITHER, MADE, kiloOf, meantBy, unitMeant, unitOf } from './spellings.ts';
import { FIXED, LINED, LONG, LONG_PREFIXES, MONEY, SHORT, SHORT_PREFIXES } from './units.ts';
import { LETTERS, OTHER_NAME, isConstant, isPair, isEngineWord, isUnit, isValueName } from './vars.ts';

const given = (w: string): boolean => own(w) || twinOf(w) !== '';
// ---- the functions
/** The names that are written another way for the engine. */
export const ALIAS: Readonly<Record<string, string>> = Object.freeze({ ...OTHER_NAME, ...Object.fromEntries(SPELT), 'Γ': 'gamma', nCr: 'comb', nPr: 'perm', Re: 're', Im: 'im', 'ℜ': 're', 'ℑ': 'im' });
const canon = (w: string): string => (has(ALIAS, w) ? ALIAS[w] : w);
const known = (w: string): boolean => isBare(w) || isOther(w) || w === 'Re' || w === 'Im' || has(ALIAS, w);
/** A function's name as the engine has it, in the letters it was typed with too (Sin); '' when it is none. */
export function functionOf(w: string): string {
  if (MADE.has(w)) return ''; // (5 VAr, reactive power: no variance)
  if (known(w)) return canon(w);
  const l = w.toLowerCase();
  return l !== w && w.length > 2 && known(l) ? canon(l) : '';
}

// ---- the units and the values
// 5 degrees celsius, 72 deg F, 25 ° C at the start of t: the length of that text and the unit, °C or °F; alone: C or F as a letter (NG-165: the engine takes an angle times it, "41°·°F")
const DEGREES = /^(?:°|[Dd]eg(?:rees?)?)[ \u00a0\u202f\u2009]*(?:([CF])|([Cc])(?:elsius|entigrade)|([Ff])ahrenheit)(?![\p{L}\p{N}_(])/u;
export function degreesIn(t: string): { readonly n: number; readonly unit: string; readonly alone: string } | null {
  const m = DEGREES.exec(t);
  return m && { n: m[0].length, unit: '°' + (m[1] || m[2] || m[3]).toUpperCase(), alone: m[1] || '' };
}
// (and the other values of its data, whatever their case; tests/reading/words-known.cjs asks the engine for every one)
const NUMBERS = /^(?:(?:m|b|tr|quadr|quint|sext|sept|oct|non|(?:un|duo|tre|quattuor|quin|sex|septen|octo|novem)?dec|vigint|cent)illion|hundred|dozen|twelfty|googolplex|per(?:cent|mille|myriad)|ppq|pi|dirac|sigma|loschmidt|precision|to(?:day)|yesterday|infinity|undefined|false|true)$/i;
// (two units side by side that are written so everywhere: 5 Nm, 3 Ns, 2 VAh, 5 kgm, 20 Ncm)
const PAIRS = /^(?:(?:da|[kMGTmcnµμu])?(?:N|J|V|A|W|C|T|Pa|VA|kgf|gf|dyn)(?:[kmcdnµμu]?m|s|h|d)|kmh|(?:kg|g|t)(?:m|cm|mm|km)|tkm)$/;
// (letters of a formula run on: those that are the user's (mine), and one or two others beside them or x, y, z, ax, mx², abxy; six, box and mix are words)
export const isAlgebra = (w: string, mine: (c: string) => boolean = given): boolean => { const l = Array.from(w.replace(/\d/g, '')), o = l.filter((c) => !/[xyz]/.test(c) && !mine(c)); return !o.length || (!/^[fpt]ax$/.test(w) && (o.length < l.length && l.length < 6 && (o.length === 1 || (o.length === 2 && !/[eiou]/.test(o.join('')))))); };
/** Two units side by side in one word, Nm, kgm. */
export const isPairWord = (w: string): boolean => PAIRS.test(w);
// (5 ml, 2 dal; 3 Go, French for GB; 5 kbps; 3 GiB, 2 KiN: such a prefix before a small letter is a word, Kid, Gift)
const BYTES = /^(?:(?:da|[kMGhdcmunpfµμ])l|[kMGTP]o|[muµμ]R|[kMGT]?bps|[KMGTPEZYRQ]i(?:[ABCFHJKLNSTVW]|o|b|bits?|[Bb]ytes?))$/;
// (the names whose case does not matter to the engine: PSI, Mph, 100 usd)
const ANY_CASE = /^(?:amp|hbar|au|bar|bit|cf[ms]|erg|gp[hm]|[gt]tnt|km?ph|ksi|mp[gh]|ohm|pp[bmt]|[km]?psi|torr|tsubo)$/i;
export const isCode = (w: string): boolean => /^[A-Za-z]{3}$/.test(w) && FIXED.has(w.toUpperCase());
/** A unit that is written with another case or as two, whole: 5 PSI, 5 ml, 5 Nm, 5 mps, 100 usd, 5 MiB; and one that may be two, which is asked (5 fps). */
export const isUnitWord = (w: string): boolean => w in EITHER || MADE.has(w) || ANY_CASE.test(w) || isPairWord(w) || isCode(w) || BYTES.test(w) || w === 'ml' || w === 'AU';
// (U-10) a prefix goes before the units that people put one before, as UCUM has it of every unit: none before inches (but µin), yards (but kyd, NG-132), miles, days, turns, astronomical units; thousands and millions before
// feet, gallons, pounds, ounces, barrels. The engine puts any before any: 5 Ein was exa-inches, 5 kau thousands of au, 66 Ma mega-ares, 5 finch femto-inches
const NO_PREFIX = /^(?!µin|μin|uin|[cdh]a$|kyd$|[km]min$)(?:(?:da|[QRYZEPTGMkhdcmuµμnpfazyrq])(?:in|inch|yd|mi|li|ch|rd|fur|au|bu|min|d|wk|tr|rev|turn|u|pt|qt|gi|dr)|(?:da|[QRYZEhdcmuµμnpfazyrq])(?:ft|gal|lb|oz|bbl)|(?:da|[hcuµμnpfazyrq])t|[QRYZEPTGMkmuµμnpfazyrq]a)$/;
/** Is w a word that is read as a whole: a unit with or without a prefix, a value of the engine, two units written together? Anything else would be taken apart into letters: it is not worked out (D-184). */
/** (the same without the letters of a formula) */
export const isWhole = (w: string): boolean => {
  // (no picoinch, S-13; no zetta-turn, a Zentner; and what the engine has in one way of writing only: 3 SQFT was 3 kF · g/m², 3 xbt x · t · b, U-09)
  if (/^(?:pinch|ztr)$/i.test(w) || (/^(?:sq(?:ft|m|in|km|mi)|xbt|myr|kgs)$/i.test(w) && !/^(?:sq[a-z]+|XBT|KGS|MYR|myr|Myr|kgs)$/.test(w) && !meantBy(w))) return false;
  if (NO_PREFIX.test(w) && !SHORT.has(w) && !FIXED.has(w) && !LONG.has(w.toLowerCase()) && !MONEY.has(w.toLowerCase()) && !(w in EITHER) && !ANY_CASE.test(w) && !isCode(w) && !meantBy(w) && !isConstant(w.toLowerCase())) return false;
  const low = w.toLowerCase(), of = (prefixes: readonly string[], unit: (rest: string, p: string) => boolean, from = w): boolean => prefixes.some((p) => from.startsWith(p) && unit(w.slice(p.length), p));
  return isEngineWord(w) || meantBy(w) !== '' || w in EITHER || MADE.has(w) || ANY_CASE.test(w) || isCode(w) || BYTES.test(w) || isPairWord(w) || NUMBERS.test(w) || ((w === low || !/^(?:rho|gro|dz)$/.test(low)) && (isConstant(low) || isValueName(low))) /* (Planck, NOW; Rho and Dz were letters for the engine, U-09) */
    || of(SHORT_PREFIXES, (r, p) => LONG.has(r.length > 3 ? r.toLowerCase() : r) && (r.length > 3 || (/^[kMG]$/.test(p) && r !== 'are'))) || of(LONG_PREFIXES, (r) => SHORT.has(r), low); // (kmeter, kton; Millirem)
};
export const isKnownWord = (w: string): boolean => isWhole(w) || isAlgebra(w);
// (as the engine takes them: nautical_mile, nauticalmile, Nautical_Mile, SpeedOfLight; k_B and a_0 in their case; c1 and c2 are anybody's, c_2 is the second radiation constant)
const LINES = new Set<string>(), LOW = new Set<string>();
for (const g of LINED) { const n = g.replace(/[!=]+$/, ''), all = [n].concat(g.includes('!') || /_[A-Za-z]$|^c_/.test(n) ? [] : [n.replace(/_/g, '')]); for (const w of all) { LINES.add(w); if (!g.includes('=')) LOW.add(w.toLowerCase()); } }
const isLined = (w: string): boolean => LINES.has(w) || LOW.has(w.toLowerCase());
// (坪, 升: the bridge adds them)
const ADDED: ReadonlySet<string> = new Set('坪反寸尺間里合升匁貫');
/** A word with a letter that no sign is made of (año, Fuß, кг, 미터; not Ω, µ, α, ☉, ℓ, Å), and that is no name of the engine: Kč, zł, pferdestärke, 坪. The engine left the letter out, or took what is beside it apart (U-01). */
export const isForeign = (w: string): boolean => /(?![\x00-\x7f\u2100-\u214fµÅåƛɡ]|\p{Script=Greek})\p{L}/u.test(w) && !FIXED.has(w) && !ADDED.has(w) && !isUnit(w);
const POWERED = /^(?:sq|cu|cb)(?:[cmkd]?m|ft|in|yd|mi)$/;
/** The same of a name with numbers or a line in it: cm3, second2, k_B, speed_of_light; not CO2, H2O, T_room, v_max, nor a letter and a number, A4, 1h75 (75 A and 75 h for the engine; as m₁, NG-71).
 * after: something stands before it that it is the unit of, 5 J2: T2 at the beginning is a name that nobody gave a value; m2, s2 are squares anywhere. */
export const isKnownName = (w: string, after: boolean, known = isKnownWord): boolean => {
  if (w.includes('_') || isLined(w)) return isLined(w) || /^[xyz]_\d+$/.test(w);
  const base = w.replace(/(?<!\d)\d+$/, '');
  if (base !== w && (POWERED.test(base) || isCode(base))) return false; // (sqm2 was m⁴, cbm2 nm⁴ and try3 three lira)
  return known(w) || /^[µμ]\d+$/.test(w) || (/^\D+[23]$/.test(w) && (base.length > 1 ? known(base) : (after && LETTERS.unit.includes(base)) || /^[ms]/.test(w)));
};

// ---- one answer for a word (D-189)
const isBig = (w: string): boolean => NUMBERS.test(w);
/** What a word is, always one of these. name: the unit, the function or the value as the engine has it; written: the same as it is sent, with nothing in it that the engine would have to take apart (kW*h, N*m, m/s);
 * said: what the user is told, when it was typed in another way ('' when it needs no word). unknown: it stops; also letters of a formula run on (ax, mx²), which are no word: who takes them says so (isAlgebra). */
export type Meaning = { readonly is: 'own' } | { readonly is: 'unit' | 'function' | 'value'; readonly name: string; readonly written: string; readonly said: string }
  | { readonly is: 'two'; readonly first: string; readonly second: string } | { readonly is: 'unknown' };
const CALLED: ReadonlySet<string> = new Set(CALL_NAMES), OWN: Meaning = Object.freeze({ is: 'own' }), UNKNOWN: Meaning = Object.freeze({ is: 'unknown' });
const HAS_VALUE = /^(?:[ceiGπ∞ℏ]|inf|infinity|undefined)$/, SQUARE = /^sq(m|cm|mm|km|ft|in|yd|mi|deg)$/, TWO_IN_ONE = /^((?:da|[kMGTmcnµμu])?(?:VA|kgf|gf|Pa|dyn|kg|[NJVAWCTgt]))(cm|mm|km|nm|[µμu]m|dm|[mhdr]|s)$/;
// (how a unit is shown whose name in the engine is another)
const SHOWN: Readonly<Record<string, string>> = Object.freeze({ kph: 'km/h', inch: 'in', m3: 'm³', cm3: 'cm³', million: '10⁶', billion: '10⁹', ft3: 'ft³', in3: 'in³', percent: '%', 'turn/s': 'rev/s', 'yd^2': 'yd²', 'cm^2': 'cm²', 'mm^2': 'mm²', 'ft*lbf': 'ft·lbf', 'inch*lbf': 'in·lbf' });
// (3 Tm is the terametre that the engine has; 5 uAh was 5 of the money UAH for it, whose letters have no case, and 5 kWd the KWD: U-09)
const sent = (w: string): string => {
  const sq = SQUARE.exec(w), bps = /^([kMGT]?)bps$/.exec(w), two = !isUnit(w) && (isPair(w) || isPairWord(w)) ? TWO_IN_ONE.exec(w) : null, va = /^([kMGTmµμ]?V)A$/.exec(w);
  return MADE.get(w) || (sq ? sq[1] + '^2' : bps ? bps[1] + 'bit/s' : w === 'kmh' ? 'km*h' : two ? (two[1].endsWith('VA') ? two[1].slice(0, -1) + '*A' : two[1]) + (two[2] === 'r' ? '' : '*' + two[2]) /* (MVAr) */ : va ? va[1] + '*A' : w);
};
/** The unit w as the engine is sent it; one: as one factor, in brackets. */
export const sentAs = (w: string, one = false): string => { const s = sent(w); return s !== w && one ? '(' + s + ')' : s; };
/** What the user is told of a word that was read as unit ('' for the word itself): '' when it needs no word. The reader puts it on the part that it makes, and nobody looks the word up again (D-189). */
export const saidOf = (word: string, unit: string): string => { const read = MADE.get(word) || (unit === word || (unitOf(word) && !kiloOf(word)) ? '' : unit); return SHOWN[read] || read; }; // (a plural is not told, 5 lbs)
/** The one place that says what a word is. after: the text right behind it (its bracket or power). */
export function meaningOf(word: string, after = ''): Meaning {
  if (given(word)) return OWN;
  const call = /^(?:\^[-−]?\d|[⁻¹²³]+)?\(/.test(after), f = functionOf(word) || (CALLED.has(word) ? word : ''), fn = (): Meaning => ({ is: 'function', name: f, written: f, said: SPELT.has(word) ? f : '' });
  if (f && call) return fn();
  if (has(EITHER, word)) return { is: 'two', first: EITHER[word][0], second: EITHER[word][1] };
  const deg = degreesIn(word), meant = deg && deg.n === word.length ? deg.unit : unitMeant(word, after), name = meant || word;
  if (deg ? meant : MADE.has(word) || (meant && (meant.length === 1 || isKnownName(meant, true, isWhole)))) return { is: isValueName(name) || isBig(name) ? 'value' : 'unit', name, written: sent(name), said: saidOf(word, meant) };
  if (meant) return UNKNOWN; // (Kh: a kilo-hour)
  if (f && (/^(?:sec|oct|AWG)$/.test(word) || !isEngineWord(word))) return fn(); // (ln; not min, day and arcsec, which are units too)
  if (HAS_VALUE.test(word) || isConstant(word) || isValueName(word) || isBig(word)) return { is: 'value', name: word, written: word === 'inf' ? 'infinity' : word, said: '' };
  if (LETTERS.unit.includes(word) && word.length === 1) return { is: 'unit', name: word, written: word, said: '' };
  if (isForeign(word) || !isKnownName(word, true, isWhole)) return UNKNOWN;
  return { is: isLined(word) || isConstant(word.toLowerCase()) || isValueName(word.toLowerCase()) ? 'value' : 'unit', name: word, written: sent(word), said: '' };
}
