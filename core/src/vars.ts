// QCalc core: the variable of an expression, in one place (2.2.1, refactor/calculus-sweep-221): where a letter or a name stands in it as the variable (2x, x²,
// x²y, πt, xln x, |x|, \t), and which argument of integrate, sum, limit … is the variable. Until then eight places of the page asked patterns of their own, each
// wrong for some form, and the engine was sent the variable as the lower limit: integrate(2x, x) = −∞, integrate(x², x) = +∞, without a word.
// tests/refactor/vars-221.cjs has every function and form; core/tools/ratchet.mjs (varRegex) stops a pattern for it anywhere else.
import { scan } from './lex.ts';
import { argsOf, headOf, inBrackets } from './names.ts';
import { givenNames, own, ownAs, twinOf } from './symbols.ts';
import { COMPOSITE, K_WHOLE, LINED, LONG, LONG_PREFIXES, FIXED, MONEY, SHORT, SHORT_PREFIXES } from './units.ts';
import { BARE_NAMES, INFIX_NAMES, OTHER_NAMES, isBare, isOther } from './functions.ts';

/** A place of the variable: [a, b), with its \ or its quotes, and whether it is written as an unknown there (\t, 't'); word: letters before it in the same word. */
export type Place = { readonly a: number; readonly b: number; readonly unknown: boolean; readonly word: boolean };

const NAMES = [...BARE_NAMES, ...OTHER_NAMES].sort((a, b) => b.length - a.length), INFIX: ReadonlySet<string> = new Set(INFIX_NAMES);
// the units of two and three letters (libqalculate 5.13.2), and those of one that a prefix goes before (kg, ft, ms; yL): such a word is the unit
// (and the constant whose name begins with that of a function: 2 seconds was 2/cos(onds), NG-96)
const UNITS: ReadonlySet<string> = new Set(('Ba Bq Ci Da EB GB Gy Ha Hz MB Mx Np Oe PB PS Pa Rd Ry St Sv TB Wb au bu cL cP cd ch cm dB dL dd dm dr eV fc ft gf gi gr ha hg hp in kB kJ kg km lb li lm lx ly mL mi mm nm oC oF oR oz pc ph pk pt rd sb sr th tr yd'
  + ' atm bar bit cal cup deg dyn erg fur gal hph kat kph lbf min mol mph nmi ohm ozf ppm ppb psi rad rem rpm sec tsubo tsp ton yr day oct'
  + ' second_radiation').split(' '));
const PREFIXED = /^(?:da|[QRYZEPTGMkhcdmuμµnpfazyrq])(?:[gmstLJWVNACKFHTSBdab]|bar|bit|ohm)$/; // (one letter, and the three that are no abbreviations; the rest: units.ts)
// ((2.2.1, NG-403, NG-405, D-146) and every name that the engine has, from its own data (units.ts): a long name with or without a long prefix (one of three letters, cup, only with it: a, b, c may be variables), a short one after a short
// prefix. 2 picoseconds was 2π/sin(…), pi · cosec(onds); 2 μBa was the Bohr magneton and a. A phone's keyboard begins with a capital: 2 Second; a long name has no case)
const longName = (w: string): boolean => { const l = w.toLowerCase(); return (l.length > 3 && LONG.has(l)) || COMPOSITE.has(l) || LONG_PREFIXES.some((p) => l.startsWith(p) && LONG.has(l.slice(p.length))); };
const shortName = (w: string): boolean => SHORT_PREFIXES.some((p) => w.startsWith(p) && SHORT.has(w.slice(p.length))) && !/^(?:[a-tv-z]in|pinch|[A-Z]i[a-z]{2})$/.test(w); // (5 pin was 5 pico-inches, µin is one; Gift 1024³ feet, Mist)
export const isUnit = (w: string): boolean => UNITS.has(w) || PREFIXED.test(w) || (w.length < 28 && (longName(w) || shortName(w)));
/** A constant of the engine by its name (a value of its own: [1  euler] has two elements; million, percent, ppm stay with their number, and π, e, i are not here). */
export const isConstant = (w: string): boolean => /^(?:euler|catalan|golden|omega|pythagoras|apery|plastic|tau|(?:deuteron|electron|helion|neutron|proton|tau|muon|triton|alpha_particle)_(?:u|eV|mass)|quark_[a-z]|(?:higgs|[wz])_boson|(?:[a-z]+_)?compton_wavelength(?:_2pi)?|(?:Hz|m|J|K|kg)_to_(?:Hz|m|J|K|kg)|pauli_\d|(?:characteristic_imped|conductance_quant|inverse_conductance_quant)(?:ance|um)|(?:electric|magnetic|newtonian|hartree|gas|atomic_mass|electronvolt)_constant|planck(?:2pi)?|standard_gravity|bohr_(?:magneton|radius)|coulombs_constant|elementary_charge|josephson(?:_conventional)?|magnetic_flux_quantum|nuclear_magneton|klitzing(?:_conventional)?|classical_electron_radius|fermi_coupling|fine_structure|quantum_circulation(?:_2)?|rydberg|thomson_cross_section|weinberg|w_z_ratio|lattice_(?:spacing|parameter)_Si(?:220)?|avogadro|boltzmann|molar_(?:mass|planck)|faraday|(?:first|second)_radiation(?:_sr)?|loschmidt_(?:100|atm)|(?:ideal_gas_molar|sackur_tetrode)(?:_atm)?|stefan|wien_(?:frequency|displacement)|HiggsBoson|FineStructure|FermiCoupling|LatticeParameterSi|SackurTetrode(?:Atm|100))$/.test(w);
// a capital K for the prefix k (D-147): Kg is kg, Khz kHz, KW kW, and it is said (words.ts). The rest is a unit, letter for letter, or whatever its case where it is one only (KHZ;
// of the letters alone w, v, j, n, G and M: Kc is no kC). K · g is written K g or K·g. '': no such word (KHR, Kph, Kelvin, KK)
const KILO: readonly string[] = [...SHORT, 'bit', 'bar', 'ohm', 'Wh', 'Ah', 'VA'], ONE: Readonly<Record<string, string>> = { w: 'W', v: 'V', j: 'J', n: 'N', G: 'g', M: 'm' };
const ONE_LETTER = /^[gmstLJWVNACFHTSBdabhlΩ]$/;
export function kiloOf(w: string): string {
  const m = /^K(\p{L}+)([23]?)$/u.exec(w);
  if (!m || /^[K\u212a]$/.test(m[1]) || K_WHOLE.has('k' + m[1].toLowerCase())) return '';
  if (m[1][0] === 'i' && ONE_LETTER.test(m[1].slice(1))) return ''; // (KiN, KiB: Ki and N, as MiN)
  const r = m[1], l = r.toLowerCase(), some = KILO.filter((u) => u.toLowerCase() === l);
  const unit = some.includes(r) || ONE_LETTER.test(r) ? r : ONE[r] || (some.length === 1 ? some[0] : '');
  return unit && 'k' + unit + m[2];
}
// (5 lbs, 30 mins, 2 kgs: the unit, as it is written of more than one; the engine read pound · second. Not Ns, Js, Vs, As: products that are written so; NG-539)
const MANY = /^(lb|oz|yd|yr|min|deg|k?cal|[kcm]m|kg|mg|m[lL]|gal|kWh)s$/;
// (2 quarts, 2 pints, 5 qt: qu · a · r · ts, pi · nt and quectotonnes for the engine, which has them as liq_qt and liq_pt; NG-542)
const NAMED: Readonly<Record<string, string>> = Object.freeze({ secs: 's', qt: 'liq_qt', qts: 'liq_qt', quart: 'liq_qt', quarts: 'liq_qt', pint: 'liq_pt', pints: 'liq_pt',
  BTU: 'Btu', btu: 'Btu', BTUs: 'Btu', btus: 'Btu', Btus: 'Btu', kBTU: 'kBtu', kbtu: 'kBtu' }); // (12000 BTU/h: b · T · u for the engine, NG-380)
/** A unit written in another way than the engine has it: Kg, lbs, quarts; '': no such word. */
export const unitOf = (w: string): string => { const m = MANY.exec(w); return Object.prototype.hasOwnProperty.call(NAMED, w) ? NAMED[w] : m ? m[1] : w[0] === 'K' ? kiloOf(w) : ''; };
// (D-183, D-184) What people write for a unit in another way than its sign, where one unit alone can be meant; first the unit. It is read so, and said (words.ts): 5 gm, 2 ghz, 5 HP, 100 kmh. The engine took such a word apart
// into units of one letter each and multiplied them, g · m, without a word. (Not here: what is itself a unit, a mega-metre Mm, a picosecond ps; and what the letters of a formula make, mv and uv.)
const MEANT: ReadonlyMap<string, string> = new Map(('kph kmh Kmh KMH kmhr|knot kts Kts KTS|nmi nmile|mbar mBar MBAR|min MIN Min|m mtr mtrs|inch ins pouce pouces|ft FT Ft pies|m2 qm|km2 qkm|cm2 qcm|dB db|yd YD|cm CM|mm MM|ha HA|L ltr ltrs Ltr lit|gal GAL|bbl bbls|m3 cbm CBM cum|cm3 cucm|ft3 cuft|in3 cuin|tbsp tbs TBSP Tbsp EL|tsp TSP Tsp|g gm gms GM|mg MG'
  + '|µg mcg ugm|lb LB LBS Lbs Lb|oz OZ|h HR HRS Hr Hrs|ms msec|µs usec|ns nsec|week wk wks|month mos|kgf kgF|lbf lbF|Pa pa|hPa hpa HPA|kPa kpa|MPa Mpa MPA|GPa gpa Gpa GPA|atm ATM|mmHg mmhg MMHG|inHg inhg INHG|kJ kj|Wh wh WH|kWh kwh kWH kwhr KWHR kWhr|cal CAL|kcal Cal'
  + '|keV kev|MeV mev Mev|GeV gev Gev|kW kw|hp HP Hp bhp BHP|kVA kva|MVA mva|A amps Amps AMPS|kg kilo kilos|mA ma|Ah AH ah|mAh mah MAH maH|kV kv|µF UF mfd|nF NF|mH mh|µH uh|Hz hz HZ|kHz khz|MHz mhz Mhz MHZ|GHz ghz Ghz GHZ|GB gb|TB tb|kbps Kbps|Mbps mbps|Gbps gbps|deg Deg DEG|rad rads Rad RAD'
  + '|rev revs|rpm RPM Rpm Upm UPM|Btu btu|thousand rb|million millions mln mio jt|billion billions bln Mrd mrd Md Mds|trillion trillions|dozen dozens|mol Mol MOL|µL UL|dL DL|percent pct').split('|').flatMap((l) => { const [unit, ...as] = l.split(' '); return as.map((w): [string, string] => [w, unit]); }));
// (from the other languages, U-03: French pouces were pico-ounces and 3 Md€ mega-days, 2 EL German spoons exalitres, 50 rb Indonesian thousands ronto-barn)
/** The units made of others that have no name in the engine: written out (write.ts). 10 mps is 10 (m/s). */
export const MADE: ReadonlyMap<string, string> = Object.freeze(new Map('m/s mps|turn/s rps|yd^2 sqyd|cm^2 sqcm|mm^2 sqmm|1/min bpm|L/min lpm LPM|L/s lps LPS|km/L kmpl kpl|kB/s kBps|MB/s MBps|GB/s GBps|ft*lbf ftlb ftlbs lbft|inch*lbf inlb inlbs lbin'.split('|').flatMap((l) => { const [unit, ...as] = l.split(' '); return as.map((w): [string, string] => [w, unit]); })));
/** What is written for either of two units: asked. */
export const EITHER: Readonly<Record<string, readonly [string, string]>> = Object.freeze({ kb: ['kB', 'kbit'], Kb: ['kB', 'kbit'], mb: ['MB', 'mbar'], Mb: ['MB', 'Mbit'], Gb: ['GB', 'Gbit'], KBPS: ['kB/s', 'kbit/s'], MBPS: ['MB/s', 'Mbit/s'], fps: ['ft/s', '1/s'], mpa: ['MPa', 'mPa'], mw: ['MW', 'mW'], mj: ['MJ', 'mJ'], kn: ['kN', 'knot'], NM: ['N*m', 'nmi'], Mio: ['million', 'MiB'], Cm: ['cm', 'C*m'], ct: ['carat', 'cent'], cts: ['carat', 'cent'], grad: ['deg', 'gra'], Grad: ['deg', 'gra'], Sek: ['s', 'SEK'], pie: ['ft', 'π*e'],
  // (U-03) sek and mnt were money, TL teralitres, mt millitonnes, gr grains and mil a thousandth of an inch, whatever the language; a German Billion is 10¹²
  sek: ['s', 'SEK'], mnt: ['min', 'MNT'], TL: ['tsp', 'TRY'], mt: ['m', 't'], gr: ['g', 'grain'], mil: ['thousand', 'thou'], ch: ['PS', 'chain'], Billion: ['10^9', '10^12'], Trillion: ['10^12', '10^18'] });
/** The unit meant by a word that is no sign of it, '' when it is none of these. */
export const meantBy = (w: string): string => (w in EITHER ? '' : unitOf(w) || MEANT.get(w) || '');
/** A unit written otherwise (its square and cube too, 5 mtr2), by what is after it: in kmh⁻¹ and kmh^-1, km h⁻¹ written together, the power is that of the hour. */
export const unitMeant = (w: string, after: string): string => { if (w === 'U' && /^ ?[/÷] ?(?:min|s)(?![\p{L}\d])/u.test(after)) return 'turn';  const p = /^(.*\D)([23])$/.exec(w), of = p ? meantBy(p[1]) : '', u = meantBy(w) || (of && !/\d$/.test(of) ? of + p![2] : ''); return u === 'kph' && /^ ?(?:\^ ?\(? ?[-−]|⁻)/.test(after) ? 'kmh' : u; };
const isFunction = (w: string): boolean => isBare(w) || isOther(w) || INFIX.has(w);
const CONSTANT = /^(?:pi|e|i|inf|infinity|undefined|ans\d?|true|false|C|π)$/;
const given = (w: string): boolean => own(w) || twinOf(w) !== '';

// where a function's name begins and ends in w, after factors, something run on after it: sinx 0 3, xln2x 1 3
function runOn(w: string): readonly [number, number] {
  for (let a = 0; a === 0 || /[xyzπt]/.test(w.charAt(a - 1)); a++) for (let b = Math.min(w.length - 1, a + 8); b > a + 1; b--) if (isBare(w.slice(a, b))) return [a, b];
  return [0, 0];
}
// names that other programs have after a letter, one word: pnorm(1.96), covar, amean (a misspelt function is said), and the words of two letters
const WORDY: ReadonlySet<string> = new Set('norm var mean median mode stdev total len text char date time dist rand code if re im'.split(' '));
/**
 * A function's name at the end of w, after letters that are factors (xln of xln x, ysin of ysin(y)): how many letters are before it; 0: none. The one place for it: the tree reads nsin(2) as
 * n × sin(2) by it (it was 2 ns·in, nanoseconds and inches, without a word, in 2.2.0 too), and who looks for a variable in a word (NG-159). Before a bracket: one letter, a name of the
 * user's (A of Asin(2) only so: else it is asin), ans, or letters that all are factors (mine).
 */
export function lettersBefore(w: string, after: string, mine: (c: string) => boolean = () => false): number {
  if (isFunction(w) || given(w)) return 0;
  // (nlog₂(8), nlog12(144): with its base; nnCr(5, 2). A function that is the whole word was sent back above)
  const b = after === '(' ? /(?:log(?:[₀-₉]+|\d+)|nCr|nPr|dirac|min|psi|phi|rem|trace|arcsec)$/.exec(w) : null, f = b ? b[0] : NAMES.find((n) => w.endsWith(n) && (isBare(n) || (after === '(' && !WORDY.has(n)))), k = f ? w.length - f.length : 0;
  if (!k || after !== '(') return k;
  const p = w.slice(0, k), low = w.toLowerCase();
  if (own(p) || /^ans[1-9]?$/.test(p)) return k;
  if (unitOf(w) /* (pint(2); nmin(1, 3) is of min, as min(1, 3) is) */ || (low !== w && isFunction(low))) return 0;
  return (k === 1 && /\p{L}/u.test(p)) || Array.from(p).every((c) => 'xyzπei'.includes(c) || mine(c)) ? k : 0;
}
// where v (one letter) stands in the word w as a factor. w: letters; the engine reads a word it does not know as the product of what it knows in it
export function inWord(w: string, v: string, after: string): number[] {
  if (w === v) return [0];
  if (!w.includes(v) || given(w) || isFunction(w)) return [];
  // (x1x, rate2x with the names x1 and rate2: the name and what is after it, as tree.ts reads them, NG-831)
  for (let i = w.length - 1; i > 1; i--) if (/[\d₀-₉]/.test(w.charAt(i - 1)) && !/[\d₀-₉]/.test(w.charAt(i)) && given(w.slice(0, i))) return inWord(w.slice(i), v, after).map((k) => k + i);
  // (sinx, 2sint, xlnx: a function and what is run on after it, NG-837)
  const [from, at] = runOn(w);
  if (at && !isUnit(w) && Array.from(w.slice(at)).every((c) => c === v || 'xyzπ0123456789'.includes(c))) return Array.from(w).flatMap((c, i) => (c === v && (i < from || i >= at) ? [i] : []));
  const n = lettersBefore(w, after, (c) => c === v), p = n ? w.slice(0, n) : w;
  // (x1, x_2: names of their own; ym with the variable m is y times m; four letters or more: a word)
  if (/[^\p{L}]/u.test(p) || (p !== v && (CONSTANT.test(p) || (UNITS.has(p) || (isUnit(p) && !(/^[yz]/.test(p) && p.slice(1) === v)))))) return [];
  if (p.length > 3 && !Array.from(p).every((c) => c === v || 'xyzπei'.includes(c))) return [];
  return Array.from(p).flatMap((c, i) => (c === v ? [i] : []));
}
const ownName = given;
/** The places in the word w (as it is typed, letters run on) of the one-letter names, each a factor: xy with x and y, ax with a, 2sinθ's θ. All of w names: their product, but not
 * where it is the unit of a number (value: 3 ma). The one way in for who puts values in for names in a text of one's own: the notes and the sliders (NG-836, NG-839). */
export function namesIn(w: string, names: readonly string[], after = '', value = false): readonly { readonly at: number; readonly name: string }[] {
  const l = Array.from(w), one = names.filter((n) => Array.from(n).length === 1);
  if (l.length > 1 && !value && !isFunction(w) && !given(w) && l.every((c) => one.includes(c))) return l.map((name, at) => ({ at, name }));
  return one.flatMap((name) => inWord(w, name, after).map((at) => ({ at, name }))).sort((p, q) => p.at - q.at);
}
/** Every place of s where v (a letter, or a longer name: rate, x_1) is the variable; not in a text, a unit (lx) or a function's name (exp). */
export function placesOf(s: string, v: string): Place[] {
  const t = String(s == null ? '' : s), out: Place[] = [];
  if (!v || !t.includes(v)) return out;
  for (const k of scan(t)) {
    let a = k.a, w = t.slice(a, k.b);
    // (an answer of the engine has 't' for \t; x, y and z are never written so: "x" is a text)
    if (k.k === 'text' && w.slice(1, -1) === v && !'xyz'.includes(v)) out.push({ a, b: k.b, unknown: true, word: false });
    if (k.k !== 'name') continue;
    if (t[a - 1] === '\\') {
      if (w === v || (v.length === 1 && w[0] === v && !/[\p{N}_]/u.test(w[1]))) out.push({ a: a - 1, b: a + v.length, unknown: true, word: false });
      if (w === v) continue;
      a++; w = w.slice(1);
    }
    for (const i of v.length === 1 ? inWord(w, v, t[k.b] || '') : w === v && t[k.b] !== '(' ? [0] : []) out.push({ a: a + i, b: a + i + v.length, unknown: false, word: a + i > k.a });
  }
  return out;
}
/** Is v a variable of s? */
export const uses = (s: string, v: string): boolean => placesOf(s, v).length > 0;
// does a function's name end t: sin, xln
const ended = (t: string): boolean => { const w = (/\p{L}*$/u.exec(t) || [''])[0]; return isBare(w) || lettersBefore(w, '') > 0; };
/** s with by[v] in every place of each variable v of by: at once, so that what is put in is not read again. */
export function putAll(s: string, by: Readonly<Record<string, string>>): string {
  const t = String(s == null ? '' : s), all = Object.keys(by).flatMap((v) => placesOf(t, v).map((p) => ({ p, to: by[v] }))).sort((q, r) => q.p.a - r.p.a);
  let out = '', at = 0;
  // (brackets after a letter are a product: πx is π × (…), not a function π(…))
  for (const { p, to } of all) { out += t.slice(at, p.a) + (p.word && to[0] === '(' && !ended(t.slice(0, p.a)) ? ' × ' : '') + to; at = p.b; }
  return out + t.slice(at);
}
export const put = (s: string, v: string, by: string): string => putAll(s, { [v]: by });
/** r(θ) of a polar line with θ as \t, the unknown t: kθ is k times t, not kt, the kilotonne. (NG-241) Until 2.2.1 it went as " t " with its spaces, and a space parts what
 * is written together: r = sin 2θ was sin(2) × θ, a spiral, and 1/2θ was θ/2; y = sin 2x never was. The space after it stays before a letter, a digit or a bracket: sinθcosθ
 * is sin(θ) × cos(θ), as in 2.2.0, not sin(θ × cos(θ)), and \to would be →. */
export const angleAsT = (s: string): string => s.replace(/\\?(?:θ|theta)(?=([\p{L}\d_(])?)/gu, (_all, next?: string) => '\\t' + (next ? ' ' : ''));
/** The variable v (t, the parameter of a line; a unit for the engine) as the engine's x: \x beside a letter or a digit after it, so that it stays apart from them (a\t is
 * a times x, not ax; NG-241). */
export const asX = (s: string, v: string): string => put(s, v, '\\x').replace(/(?<!\p{L}[\p{N}_]*)\\x(?![\p{L}\p{N}_])/gu, 'x');

/** Where each function has its variables among its arguments (the engine's order). The first is the variable of the expression, the first argument; a function with more
 *  than one, or with others than the first to work out (a loop), has them in all its arguments (WHOLE). Kept to the engine's data by tests/refactor/vars-names-221.cjs. */
export const VARIABLE_AT: Readonly<Record<string, readonly number[]>> = Object.freeze({ diff: [1], integrate: [3], sum: [3], product: [3], limit: [2], solve: [1], extremum: [1], newtonsolve: [2], secantsolve: [3], romberg: [5], montecarlo: [4],
  taylor: [1], genvector: [4], coeff: [2], lcoeff: [1], tcoeff: [1], degree: [1], ldegree: [1], punit: [1], primpart: [1], pcontent: [1], bernoulli: [1], elasticity: [2], replace: [1], solve2: [2, 3], multisolve: [1], multilimit: [1],
  select: [2], find: [2], foreach: [3, 4], for: [1, 6], while: [3], process: [1, 3, 4], processm: [1, 3, 4, 5], csum: [4, 5, 7, 8], entrywise: [2, 4, 6] });
/** The other names they have, the engine's and those QCalc reads (lim, ∂, ∏); the page and Giac are given the first one. A name of letters is also read in capitals, as
 * the engine does (Integrate). The one table of them: tree.ts takes it into the names it writes another way (NG-130: lim was in that table alone, so lim(k₂, 4, k₂) did not
 * know its variable). */
export const OTHER_NAME: Readonly<Record<string, string>> = Object.freeze({ integral: 'integrate', '∫': 'integrate', derivative: 'diff', '∂': 'diff', lim: 'limit', 'Σ': 'sum', '∑': 'sum', 'Π': 'product', '∏': 'product' });
export const WHOLE: ReadonlySet<string> = Object.freeze(new Set(['bernoulli', 'solve2', 'multisolve', 'multilimit', 'select', 'find', 'foreach', 'for', 'while', 'process', 'processm', 'csum', 'entrywise']));
// the limits: the two or the one it has before the variable, which people write after it
export const LIMITS: Readonly<Record<string, number>> = Object.freeze({ integrate: 2, sum: 2, product: 2, limit: 1 });
/** The function of VARIABLE_AT that a word names, by another name or in capitals too; '' for none. */
export const nameOf = (w: string): string => { const l = /^[a-z0-9]+$/i.test(w) ? w.toLowerCase() : w; return OTHER_NAME[l] || (l in VARIABLE_AT ? l : ''); };

/** The names that an expression decides itself, for all of it: those that where gives a value (rate rate where rate = 1.2) and those that stand where a function has
 * its variable (diff(x₁², x₁), integrate(2rate, rate), solve(…, [a₁, a₂])). They are read before the names of the engine (NG-92, NG-93). */
export function decidedNames(s: string, S = scan(s)): readonly string[] {
  const out = new Set<string>(), L = S.filter((t) => t.k !== 'space'), text = (i: number): string => (L[i] ? s.slice(L[i].a, L[i].b) : '');
  const isName = (i: number): boolean => !!L[i] && L[i].k === 'name' && /^\p{L}/u.test(text(i));
  const call = (w: string): string => { if (nameOf(w)) return nameOf(w); for (let j = 1; j < Math.min(w.length, 24); j++) if (nameOf(w.slice(j))) return nameOf(w.slice(j)); return ''; };
  // args: of each value the names it is (a name alone, or a list of them), null: something else
  type Frame = { f: string; args: (string[] | null)[]; now: string[] | null; any: boolean; list: boolean };
  const open: Frame[] = [], frame = (f: string, list: boolean): Frame => ({ f, args: [], now: [], any: false, list });
  const end = (q: Frame): void => { q.args.push(q.any ? q.now : null); q.now = []; q.any = false; };
  const shut = (q: Frame): void => {
    end(q);
    const up = open[open.length - 1];
    if (q.list) { if (up) { up.now = !up.any && q.args.every((x) => x !== null) ? q.args.flatMap((x) => x!) : null; up.any = true; } return; }
    if (up) { up.now = null; up.any = true; }
    const at = VARIABLE_AT[q.f], n = LIMITS[q.f], c = q.args.length;
    if (at) q.args.forEach((x, i) => { if (x && (at.includes(i) || (i === 1 && ((n !== undefined && c >= n + 2) || (q.f === 'integrate' && c === 2))))) x.forEach((v) => out.add(v)); });
  };
  let where = false;
  // (rate = 3, max = 5: a variable with the name of a function of the engine, not a function without values, NG-210; Area = 4 too, NG-320)
  // (in brackets the same: (lg = 0) xor 1, as lg = 0 xor 1 is written back, NG-823)
  const f = L.findIndex((t, i) => text(i) !== '(');
  if (isName(f) && [text(f), text(f).toLowerCase()].some((w) => isBare(w) || isOther(w)) && text(f + 1) === '=' && text(f + 2) !== '=') out.add(text(f)); // (max := 3 is a definition, read before it comes here)
  for (let i = 0; i < L.length; i++) {
    const v = text(i), q = open[open.length - 1];
    if (v === 'where') where = true;
    if (where && isName(i) && text(i + 1) === '=' && /^(?:where|and|,|\\)$/.test(text(i - 1))) out.add(v);
    if (v === '(' || v === '[' || v === '{') { open.push(frame(v === '(' ? call(text(i - 1)) : '', v !== '(')); continue; }
    if (!q) continue;
    if (v === ')' || v === ']' || v === '}') { open.pop(); shut(q); } else if (v === ',' || v === ';') end(q);
    else if (v !== '\\') { if (q.any || !isName(i)) q.now = null; else q.now = [v]; q.any = true; }
  }
  while (open.length) shut(open.pop()!);
  if (text(0).length > 1 && Array.from(text(0)).every((c) => out.has(c)) && !L.some((_, i) => i > 1 && text(i) === text(0) && text(i + 1) === '=')) out.delete(text(0)); // (pV = nRT where p = 1, V = 2 …: p · V, not the name pv, NG-548)
  return Array.from(out).filter((v) => !/^(?:e|i|pi|π|inf|infinity|undefined|true|false|ans\d?|where|and)$/.test(v));
}
// f(p) := 2p + p!: the engine keeps its own functions in \x, \y, \z, and puts them only where it reads the argument as something it knows: p, 2q, 3k² were left out
// or taken as 1000 (f(3) = 1). So the arguments, and their places in the body, are written as unknowns. With more than three, the engine's 4th, 5th … are named
// a, b … themselves: such a letter has a _ after it
/** f(p, q) := p² + q as it was typed: { sig: f(p, q), expr: p² + q }; null: no such definition, or one with ans in it (its value is of then). */
export function definitionOf(s: string): { sig: string; expr: string } | null {
  const h = headOf(s);
  return h && h.args !== null && h.sign === ':=' && !/(?<![\p{L}\p{N}_])ans\d?(?![\p{L}\p{N}_])/u.test(h.body) ? { sig: (h.name + '(' + h.args).replace(/\\|["'\s]/g, '').replace(/[,;]/g, ', ') + ')', expr: h.body.trim() } : null;
}
/** The name and the arguments, and the expression, of a function as the engine writes them, as they were typed: q("rate", \p), 'p'² → q(rate, p), p². */
export function definitionTyped(sig: string, expr: string): { sig: string; expr: string } {
  const names = argsOf(inBrackets(sig)).map((a) => a.replace(/^(?:\\|["'])|["']$/g, '')), typed = (n: string): string => n.replace(/^([a-w])_$/, '$1');
  return { sig: sig.replace(/\\(?=\p{L})|["']/gu, '').replace(/(?<![\p{L}\p{N}_])([a-w])_(?![\p{L}\p{N}_])/gu, '$1'), expr: scan(expr).map((k) => { const w = expr.slice(k.a, k.b), n = k.k === 'text' ? w.slice(1, -1) : ''; return n && names.includes(n) ? typed(n) : w; }).join('') };
}
/** ((2.2.2, NG-439) ansπ, ansα: ans times it for the engine, one word here: written apart, but for a name of the user's (mine) and in a text. */
export function ansApart(s: string, mine: (w: string) => boolean): string {
  return scan(s).map((k) => { const w = s.slice(k.a, k.b); return k.k === 'name' && /^[πθ]?ans[1-5]?[^\x00-\x7f]/.test(w) && !mine(w) ? w.replace(/ans[1-5]?/, ' $& ').trim() : w; }).join('');
}
/** name := body and name = body ('' for no name alone on the left); kept: the engine keeps the value by itself (name = …, with no := or save in it). */
export function nameAndBody(s: string): { name: string; body: string; kept: boolean; saves: boolean } {
  const h = headOf(s), m = h && h.args === null && !h.body.startsWith('=') ? h : null, body = m ? m.body.trimStart() : '', saves = /:=|save\s*\(/.test(body);
  return { name: m ? m.name : '', body, kept: !!m && m.sign === '=' && !saves, saves };
}
type Call = { readonly at: number; readonly name: string; readonly typed: string; readonly open: number; close: number; readonly cuts: number[]; readonly inside: Call[]; now: string };

/** A letter read as something of the engine's, not as a letter: the unit (a: the are), the constant (c: the speed of light) or the prefix (the k of 2k: 1000). */
export type LetterRead = { readonly c: string; readonly as: 'unit' | 'constant' | 'prefix' };
/** The letters alone that the engine (5.13.2) reads so; a k or an M only right after a number. Kept to its data by tests/refactor/vars-names-221.cjs. */
export const LETTERS: Readonly<Record<LetterRead['as'], string>> = Object.freeze({ unit: 'abdghlmostuABCDFHJKLNPRSTUVWΩ', constant: 'cG', prefix: 'kM' });
// ---- the units in the values that where gives (NG-549)
const ONE_UNIT = /^[gmstLJWVNACKFHTSBdabhlΩ]$/, UNIT_POWER = '(?:\\^(?:[+\\-−]?\\d+|\\([^()]*\\))|[⁰¹²³⁴-⁹⁻]+)?';
const RUN = new RegExp('(?<![\\p{L}\\p{N}_])[\\d.,½⅓¼¾⁰¹²³⁴-⁹]*[\\d½⅓¼¾⁰¹²³⁴-⁹](?:[eEᴇ][+\\-−]?\\d+)?([ \\u00a0]*)(\\p{L}+' + UNIT_POWER + '(?:(?:[ \\u00a0]*[/÷·⋅][ \\u00a0]*|[ \\u00a0]+)\\p{L}+' + UNIT_POWER + ')*)', 'gu');
/**
 * Where the units stand in the values of a where: 1/2 m v² where m = 2 kg and v = 3 m/s has the metre there, not the m of 2 kg; V = 12 V the volt. A name right
 * after a number, and those that go on with it (/ · and a space, not ×). 2a and 2a/b,
 * nothing between, of letters that are all given plain numbers, stay their product, and 2a and 3t whatever a and t are: with h = 3m and m = 2 kg it is 3 metres, with V = 2a and a = 3 cm it is twice a.
 * names: the letters given a value.
 */
export function unitsOfValues(s: string, names: readonly string[]): ReadonlySet<number> {
  const out = new Set<number>(), w = /(?<![\p{L}\p{N}_])where(?![\p{L}\p{N}_])/u.exec(s);
  if (!w) return out;
  const heads = Array.from(s.slice(w.index).matchAll(/(?:where|and|,)[ \u00a0]*(\\?)(\p{L}[\p{L}\p{N}_]*)[ \u00a0]*=(?!=)/gu)).map((m) => ({ slash: !!m[1], name: m[2], a: w.index + m.index!, b: w.index + m.index! + m[0].length }));
  const slashed = heads.some((h) => h.slash);
  type Run = { readonly of: string; readonly at: readonly { readonly w: string; readonly a: number }[]; readonly tight: boolean };
  const runs: Run[] = [], measured = new Set<string>(), given = (u: string): boolean => Array.from(u).every((c) => names.includes(c));
  heads.forEach((h, i) => {
    const end = i + 1 < heads.length ? heads[i + 1].a : s.length;
    // (\q where \q = (2*cm) and \c = 1 and \m = 3, as the engine writes it: the unknowns have their \, so cm is the centimetre there, NG-568)
    if (slashed) for (const u of s.slice(h.b, end).matchAll(/(?<![\\\p{L}\p{N}_])\p{L}+(?![\p{L}\p{N}_]|\s*\()/gu)) if (!'xyz'.includes(u[0]) && !ownName(u[0]) && (ONE_UNIT.test(u[0]) || isUnit(u[0]))) { out.add(h.b + u.index!); measured.add(h.name); }
    for (const m of s.slice(h.b, end).matchAll(RUN)) {
      const from = h.b + m.index! + m[0].length - m[2].length, at: { w: string; a: number }[] = [];
      for (const u of m[2].matchAll(/\p{L}+/gu)) { if ('xyz'.includes(u[0]) || ownName(u[0]) || !(ONE_UNIT.test(u[0]) || isUnit(u[0]))) break; at.push({ w: u[0], a: from + u.index! }); }
      if (!at.length) continue;
      const r: Run = { of: h.name, at, tight: m[1] === '' };
      if (at.some((u) => !given(u.w) || (h.name.length === 1 && u.w.includes(h.name))) || (!r.tight && !/^[ab]$/.test(at[0].w))) { at.forEach((u) => out.add(u.a)); measured.add(h.name); } else runs.push(r);
    }
  });
  for (const r of runs) if (!r.at.some((u) => /[abdhtl]$/.test(u.w)) && r.at.some((u) => Array.from(u.w).some((c) => measured.has(c)))) r.at.forEach((u) => out.add(u.a));
  return out;
}
// ---- a variable with the name of a unit or a constant (NG-844)
// The engine puts a unit out of use while a variable has its name, and with it whatever is written in it: after m := 5 kg, m c² was 11.23 TN·g²/pm (the c of the engine is 299792458 m/s),
// after m = 3, 5 cm was 13.49 GHz, 5 km refused, 7 Da a ninth, 1 inch to cm wrong. So such a variable has a name of its own there, m__v, and the unit stays. Only here, in write.ts, which
// writes the names, and in the bridge, which reads them back, is that name known
const AS = '__v', LONG_NAME: Readonly<Record<string, string>> = Object.freeze({ a: 'ares', b: 'barn', d: 'day', g: 'gram', h: 'hour', l: 'liter', m: 'meter', o: 'byte', s: 'second', t: 'tonne', u: 'dalton', A: 'ampere', B: 'byte', C: 'coulomb', D: 'debye', F: 'farad', H: 'henry', J: 'joule',
  K: 'kelvin', L: 'liter', N: 'newton', P: 'poise', R: 'roentgen', S: 'siemens', T: 'tesla', U: 'RackUnit', V: 'volt', W: 'watt', Ω: 'ohm' });
const LONG_PREFIX: Readonly<Record<string, string>> = Object.freeze({ Q: 'quetta', R: 'ronna', Y: 'yotta', Z: 'zetta', E: 'exa', P: 'peta', T: 'tera', G: 'giga', M: 'mega', k: 'kilo', h: 'hecto', da: 'deca', d: 'deci', c: 'centi', m: 'milli', μ: 'micro', µ: 'micro', u: 'micro', n: 'nano', p: 'pico', f: 'femto', a: 'atto', z: 'zepto', y: 'yocto', r: 'ronto', q: 'quecto' });
// (names of two letters or more that are no prefix and a unit: ft is no femtotonne)
const LONG_WHOLE: Readonly<Record<string, string>> = Object.freeze({ ft: 'foot', in: 'inch', yd: 'yard', mi: 'mile', lb: 'pound', oz: 'ounce', ch: 'chain', ha: 'hectare', min: 'minute', cd: 'candela', Pa: 'pascal', Hz: 'hertz', Wb: 'weber', Gy: 'gray', mol: 'mole', rad: 'radian', deg: 'degree', cal: 'calorie' });
const longOf = (w: string): string => {
  const last = Array.from(w).pop() || '', pre = w.slice(0, w.length - last.length), long = LONG_NAME[last];
  return LONG_WHOLE[w] || (!long || SHORT.has(w) || (pre && !LONG_PREFIX[pre]) ? w : (LONG_PREFIX[pre] || '') + long);
};
// (a prefix and a unit in one, km, ub, ab, is no item of the engine: a variable with that name puts nothing out of use. SHORT: also the letters that are not a to z, Ω, Å, ℓ, whose variable took ohm and liter away, NG-443)
const taken = (n: string): boolean => (Array.from(n).length === 1 ? LETTERS.unit.includes(n) || LETTERS.constant.includes(n) || SHORT.has(n) || n === 'α' : SHORT.has(n) || LONG.has(n.toLowerCase()) || COMPOSITE.has(n) || isConstant(n));
/** The name of the user's variable n in the engine: the one it has there, or for a new one n, and n__v where n is a unit or a constant. */
export const engineName = (n: string): string => ownAs(n) || (taken(n) ? n + AS : n);
/** Two units in one word: kWh, mAh. */
export const isPair = (w: string): boolean => /^[kMGTmµμ]?(?:Wh|VA|Ah|VAr)$/.test(w);
/** A word that is a unit of the engine as it stands, whatever letters are the user's: beside isUnit the money (PLN), the units made of others (ksi, mpg), those of two and three letters that isUnit
 * leaves to the variables of a call (nat), KiB. NG-362: with L := 3, 5 PLN was 5 P · 3 · N, without a word. */
export const isEngineUnit = (w: string): boolean => { const l = w.toLowerCase(); return isUnit(w) || isPair(w) || FIXED.has(w) || SHORT.has(w) || LONG.has(l) || MONEY.has(l) || /^[KMGTPEZY]i(?:B|bit)$/.test(w); };
// (and its values with a name: 5 tau with t := 2 was 5 t · a · u, phi with h := 4 p · h · i)
const VALUE = /^(?:alpha|avogadro|conductance_quantum|crore|dz|googol|gro(?:ss)?|lakh|no|now|pcm|phi|planck|rho|score|standard_gravity(?:_unit)?|thousand|tomorrow|uptime|yes)$/;
// (and the other values of its data, whatever their case; tests/reading/words-known.cjs asks the engine for every one)
const NUMBERS = /^(?:(?:m|b|tr|quadr|quint|sext|sept|oct|non|(?:un|duo|tre|quattuor|quin|sex|septen|octo|novem)?dec|vigint|cent)illion|hundred|dozen|twelfty|googolplex|per(?:cent|mille|myriad)|ppq|pi|dirac|sigma|loschmidt|precision|to(?:day)|yesterday|infinity|undefined|false|true)$/i;
/** A word that the engine has a unit or a value under, as it stands: it is not taken apart into the user's letters, nor into one and a function (5 are with a := 5 was a and re, NG-367). */
export const isEngineWord = (w: string): boolean => isEngineUnit(w) || isConstant(w) || VALUE.test(w);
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
  return isEngineWord(w) || unitOf(w) !== '' || w in EITHER || MADE.has(w) || ANY_CASE.test(w) || isCode(w) || BYTES.test(w) || isPairWord(w) || NUMBERS.test(w) || isAlgebra(w) || isConstant(low) || VALUE.test(low)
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
const everyOwn = (w: string): boolean => Array.from(w).every(given);
/** The letters run on in w (mx, ma) with the user's variables by their names in the engine, as factors; null: none in it, or w is a unit as it stands: km where m is a variable, and 5 mg
 * where m and g are (the tree has made a product already of an mg that is none, NG-554). */
export function ownFactors(w: string): readonly string[] | null {
  const l = Array.from(w), of = l.filter((c) => given(c) && engineName(c) !== c);
  if (l.length < 2 || !of.length || given(w)) return null;
  // (ansb with the user's b: the engine reads ans × b in it, keptUses of the page)
  const a = /^(ans[1-9]?)(\p{L}+)$/u.exec(w), rest = a && (given(a[2]!) ? [engineName(a[2]!)] : ownFactors(a[2]!));
  if (rest) return [a![1]!, ...rest];
  if (isEngineWord(w)) return null;
  if (everyOwn(w)) return l.map(engineName);
  const at = of.flatMap((c) => inWord(w, c, ''));
  if (!at.length) return null;
  const out: string[] = [];
  let from = 0;
  for (const i of Array.from(new Set(at)).sort((p, q) => p - q)) { if (i > from) out.push(w.slice(from, i)); out.push(engineName(w.charAt(i))); from = i + 1; }
  return from < w.length ? out.concat(w.slice(from)) : out;
}
/** An answer of the engine to be read again (its input): the user's names as typed, m__v is m, and its units, where a variable of the user's has the same name, by their long names: 5 m with m = 3 is five metres, 5 meter. */
// (2.3.1, NG-196: signs of the engine that are read otherwise when they are typed, 200 ma is milliares there, and 200 mA to the one who types it; 5 mb are millibarns, and asked: MB or Mbit)
const READ_OTHERWISE = /^(?:ma|mh|ah|uh|pa|[mkMG]b)$/, OTHERWISE = /(?<![\p{L}\p{N}_])(?:ma|mh|ah|uh|pa|[mkMG]b)(?![\p{L}\p{N}_])/u;
export function unitsKept(s: string): string {
  if (!s.includes(AS) && !OTHERWISE.test(s) && !Array.from(givenNames()).some((n) => taken(n) || isEngineUnit(n))) return s;
  return scan(s).map((k) => {
    const w = s.slice(k.a, k.b);
    if (k.k === 'name' && w.endsWith(AS)) return given(w.slice(0, -AS.length)) ? w.slice(0, -AS.length) : w; // (gone since: said, not read as the unit)
    return k.k !== 'name' || s[k.a - 1] === '\\' || !(given(w) || everyOwn(w) || READ_OTHERWISE.test(w)) ? w : longOf(w);
  }).join('');
}
/** Is there a name of the user's in a unit that unitsKept could not write another way (mi := 11, and miles per hour)? */
export const unitTaken = (s: string): boolean => scan(s).some((k) => k.k === 'name' && given(s.slice(k.a, k.b)));
/** G and c of a formula of the page: the engine's constants, whatever the user has given. */
export const constantsKept = (s: string): string => scan(s).reduceRight((t, k) => { const w = s.slice(k.a, k.b); return (w === 'G' || w === 'c') && given(w) && s[k.a - 1] !== '{' ? t.slice(0, k.a) + (w === 'G' ? 'newtonian_constant' : 'speed_of_light') + t.slice(k.b) : t; }, s);
/** A value typed in a box of a tool that takes quantities: a unit beside its number is the unit, whatever names are the user's (500 g with g := 9.8, 3 m/s with m and s given); a name alone is the user's. */
export function unitsBeside(s: string): string {
  let on = false, out = '', from = 0;
  for (const k of scan(s)) {
    const w = s.slice(k.a, k.b);
    if (k.k === 'name') { out += s.slice(from, k.a) + (on && (given(w) || everyOwn(w)) ? longOf(w) : w); from = k.b; }
    on = k.k === 'num' || (on && (k.k === 'name' || w === '/' || w === '^' || !w.trim()));
  }
  return out + s.slice(from);
}
/** A text of the engine with the user's names as they were typed: m__v is m. */
export const ownTyped = (s: string): string => (s.includes(AS) ? s.replace(/(?<![\p{L}\p{N}_])([\p{L}_][\p{L}\p{N}_]*?)__v(?![\p{L}\p{N}_])/gu, '$1') : s);
/** The same for a definition, to be read again: its units kept apart from the names (2 m__v + 5 m: 2 m + 5 meter). names: those that the engine has under another name. */
export function definitionRead(s: string, names: ReadonlySet<string>): string {
  if (!names.size) return s;
  return scan(s).map((k) => { const w = s.slice(k.a, k.b); return k.k !== 'name' || s[k.a - 1] === '\\' ? w : w.endsWith(AS) ? w.slice(0, -AS.length) : names.has(w) && LONG_NAME[w] ? LONG_NAME[w] : w; }).join('');
}
