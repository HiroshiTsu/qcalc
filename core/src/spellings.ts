// QCalc core: a unit as people write it, and the unit that is meant (D-147, D-183, D-184; 2.3.1: a file of its own, moved from vars.ts). The tables; what a word is, is said by meaning.ts.
import { has } from './names.ts';
import { K_WHOLE, SHORT } from './units.ts';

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
const MANY = /^(lb|oz|yd|yr|min|deg|arcmin|arcsec|k?cal|[kcm]m|kg|mg|m[lL]|gal|kWh)s$/;
// (2 quarts, 2 pints, 5 qt: qu · a · r · ts, pi · nt and quectotonnes for the engine, which has them as liq_qt and liq_pt; NG-542)
const NAMED: Readonly<Record<string, string>> = Object.freeze({ secs: 's', qt: 'liq_qt', qts: 'liq_qt', quart: 'liq_qt', quarts: 'liq_qt', pint: 'liq_pt', pints: 'liq_pt',
  BTU: 'Btu', btu: 'Btu', BTUs: 'Btu', btus: 'Btu', Btus: 'Btu', kBTU: 'kBtu', kbtu: 'kBtu' }); // (12000 BTU/h: b · T · u for the engine, NG-380)
/** A unit written in another way than the engine has it: Kg, lbs, quarts; '': no such word. */
export const unitOf = (w: string): string => { const m = MANY.exec(w); return has(NAMED, w) ? NAMED[w] : m ? m[1] : w[0] === 'K' ? kiloOf(w) : ''; };
// (D-183, D-184) What people write for a unit in another way than its sign, where one unit alone can be meant; first the unit. It is read so, and said (words.ts): 5 gm, 2 ghz, 5 HP, 100 kmh. The engine took such a word apart
// into units of one letter each and multiplied them, g · m, without a word. (Not here: what is itself a unit, a mega-metre Mm, a picosecond ps; and what the letters of a formula make, mv and uv.)
const MEANT: ReadonlyMap<string, string> = new Map(('kph kmh Kmh KMH kmhr|knot kts Kts KTS|nmi nmile|mbar mBar MBAR|min MIN Min|m mtr mtrs|inch ins pouce pouces|ft FT Ft pies|m2 qm M2|km2 qkm|cm2 qcm|dB db|yd YD|cm CM|mm MM|ha HA|L ltr ltrs Ltr lit|gal GAL|bbl bbls|m3 cbm CBM cum M3|cm3 cucm|ft3 cuft|in3 cuin|tbsp tbs TBSP Tbsp EL|tsp TSP Tsp|g gm gms GM|mg MG'
  + '|µg mcg ugm|lb LB LBS Lbs Lb|oz OZ|h HR HRS Hr Hrs hs|ms msec|µs usec|ns nsec|week wk wks|month mos|kgf kgF|lbf lbF|Pa pa|hPa hpa HPA|kPa kpa|MPa Mpa MPA|GPa gpa Gpa GPA|atm ATM|mmHg mmhg MMHG|inHg inhg INHG|kJ kj|Wh wh WH|kWh kwh kWH kwhr KWHR kWhr|cal CAL|kcal Cal'
  + '|keV kev|MeV mev Mev|GeV gev Gev|kW kw|hp HP Hp bhp BHP|kVA kva|MVA mva|A amps Amps AMPS|kg kilo kilos Kgs KGs|sqft SQFT Sqft SqFt|sqm SQM Sqm|sqin SQIN Sqin|sqkm SQKM Sqkm SqKm|sqmi SQMI Sqmi|XBT xbt Xbt|mA ma|Ah AH ah|mAh mah MAH maH|kV kv|µF UF mfd|nF NF|mH mh|µH uh|Hz hz HZ|kHz khz|MHz mhz Mhz MHZ|GHz ghz Ghz GHZ|GB gb|TB tb|kbps Kbps|Mbps mbps|Gbps gbps|deg Deg DEG|rad rads Rad RAD'
  + '|rev revs|rpm RPM Rpm Upm UPM|Btu btu|thousand rb|million millions mln mio jt|billion billions bln Mrd mrd Md Mds|trillion trillions|dozen dozens doz|mol Mol MOL|µL UL|dL DL|percent pct').split('|').flatMap((l) => { const [unit, ...as] = l.split(' '); return as.map((w): [string, string] => [w, unit]); }));
// (from the other languages, U-03: French pouces were pico-ounces and 3 Md€ mega-days, 2 EL German spoons exalitres, 50 rb Indonesian thousands ronto-barn)
/** The units made of others that have no name in the engine: written out (write.ts). 10 mps is 10 (m/s). */
export const MADE: ReadonlyMap<string, string> = Object.freeze(new Map('m/s mps|turn/s rps|yd^2 sqyd|cm^2 sqcm|mm^2 sqmm|1/min bpm|L/min lpm LPM|L/s lps LPS|km/L kmpl kpl|kB/s kBps|MB/s MBps|GB/s GBps|V*A VAr|kV*A kVAr kvar|MV*A MVAr Mvar|GV*A GVAr Gvar|mV*A mVAr mvar|ft*lbf ftlb ftlbs lbft|inch*lbf inlb inlbs lbin'.split('|').flatMap((l) => { const [unit, ...as] = l.split(' '); return as.map((w): [string, string] => [w, unit]); })));
/** What is written for either of two units: asked. */
export const EITHER: Readonly<Record<string, readonly [string, string]>> = Object.freeze({ kb: ['kB', 'kbit'], Kb: ['kB', 'kbit'], mb: ['MB', 'mbar'], Mb: ['MB', 'Mbit'], Gb: ['GB', 'Gbit'], KBPS: ['kB/s', 'kbit/s'], MBPS: ['MB/s', 'Mbit/s'], fps: ['ft/s', '1/s'], mpa: ['MPa', 'mPa'], mw: ['MW', 'mW'], mj: ['MJ', 'mJ'], kn: ['kN', 'knot'], NM: ['N*m', 'nmi'], Mio: ['million', 'MiB'], Cm: ['cm', 'C*m'], ct: ['carat', 'cent'], cts: ['carat', 'cent'], grad: ['deg', 'gra'], Grad: ['deg', 'gra'], Sek: ['s', 'SEK'], pie: ['ft', 'π*e'],
  // (U-03) sek and mnt were money, TL teralitres, mt millitonnes, gr grains and mil a thousandth of an inch, whatever the language; a German Billion is 10¹²
  sek: ['s', 'SEK'], mnt: ['min', 'MNT'], TL: ['tsp', 'TRY'], mt: ['m', 't'], gr: ['g', 'grain'], mil: ['thousand', 'thou'], ch: ['PS', 'chain'], Billion: ['10^9', '10^12'], Trillion: ['10^12', '10^18'] });
let long = false; // (the language that is chosen counts in Milliarden: its Billion is 10¹²)
/** Called with the words of the language that is chosen (localwords.ts). */
export const longScale = (on: boolean): void => { long = on; };
/** billion and trillion, spelt as in English, where they are 10¹² and 10¹⁸ (decided 12-27: 2 billion was 2×10⁹ in 2.3.0 and then 2×10¹², both without a word): the two values, to be asked; null: one reading. */
export const eitherScale = (w: string): readonly [string, string] | null => { const m = long && /^(b|tr)illions?$/i.exec(w); return m ? (m[1].toLowerCase() === 'b' ? EITHER.Billion : EITHER.Trillion) : null; };
/** The unit meant by a word that is no sign of it, '' when it is none of these. */
export const meantBy = (w: string): string => (w in EITHER ? '' : unitOf(w) || MEANT.get(w) || '');
/** A unit written otherwise (its square and cube too, 5 mtr2), by what is after it: in kmh⁻¹ and kmh^-1, km h⁻¹ written together, the power is that of the hour. */
export const unitMeant = (w: string, after: string): string => { if (w === 'U' && /^ ?[/÷] ?(?:min|s)(?![\p{L}\d])/u.test(after)) return 'turn';  if (/^gms?(?:[23]$|$)/.test(w) && (/\d$/.test(w) || /^ ?(?:\^|[²³])/.test(after))) return ''; /* (5 gm2, 5 gm²: g·m² or g²? It was g²; R-07) */  const p = /^(.*\D)([23])$/.exec(w), of = p ? meantBy(p[1]) : '', u = meantBy(w) || (of && !/\d$/.test(of) ? of + p![2] : ''); return u === 'kph' && /^ ?(?:\^ ?\(? ?[-−]|⁻)/.test(after) ? 'kmh' : u; };
