// QCalc core: what the usual units measure (2.3.1, D-181): one table, for what a conversion needs to know before the engine is asked. "5 ft in cm" is a conversion, for both are lengths; "5 kg in cm" is
// not; and "9 to cm" has no unit to convert from. A unit that is not here measures nothing that is known (null), and nothing is decided by it.
import type { Tree } from './tree.ts';
import { mixed } from './mixed.ts';
import { FIXED, MONEY } from './units.ts';
const TABLE: Readonly<Record<string, string>> = {
  'L': 'm km cm mm dm μm µm um nm meter+ metre+ kilometer+ kilometre+ centimeter+ centimetre+ millimeter+ millimetre+ in inch inches ft foot feet yd yard+ mi mile+ nmi ly au pt mil thou ch chain+',
  'L2': 'a are+ ha hectare+ acre+ sqm sqft sqkm sqmi sqin', 'L3': 'L l mL ml dL dl cL cl liter+ litre+ milliliter+ millilitre+ gal gallon+ cup+ tbsp tsp liq_pt liq_qt cc bbl fl_oz floz',
  'M': 'g kg mg μg µg ug t gram+ kilogram+ milligram+ tonne+ ton+ lb lbs pound+ oz ounce+ stone carat+', 'T': 's second+ ms min minute+ h hr hrs hour+ d day+ week+ month+ year+ yr',
  'L T-1': 'mph kph knot+', 'T-1': 'Hz kHz MHz GHz', 'K': '°C °F °R K celsius fahrenheit kelvin+', 'D': 'bit bits B byte+ kB MB GB TB PB KiB MiB GiB TiB',
  'L M T-2': 'N kN lbf kgf', 'L2 M T-2': 'J kJ MJ cal kcal Wh kWh MWh Btu eV', 'L2 M T-3': 'W kW MW hp PS', 'L-1 M T-2': 'Pa hPa kPa MPa bar mbar atm psi mmHg Torr', '$': '€ $ £ ¥ ₩ ₹', 'A': 'deg degree+ rad radian+ arcmin arcsec gon'
};
/** The unit meant most often when none was written: 9 to cm, 9 m to cm; the second when the first is the one asked for (100 to m) */
const USUAL: Readonly<Record<string, readonly [string, string]>> = { 'L': ['m', 'km'], 'L2': ['m^2', 'ha'], 'L3': ['L', 'mL'], 'M': ['kg', 'g'], 'T': ['min', 'h'], 'L T-1': ['km/h', 'm/s'], 'T-1': ['Hz', 'kHz'], 'K': ['°C', '°F'], 'D': ['MB', 'GB'],
  'L M T-2': ['N', 'kgf'], 'L2 M T-2': ['kJ', 'kcal'], 'L2 M T-3': ['W', 'kW'], 'L-1 M T-2': ['hPa', 'atm'], '$': ['USD', 'EUR'] };
const OF = new Map<string, string>(Object.entries(TABLE).flatMap(([m, names]) => names.split(' ').flatMap((n): [string, string][] => (n.endsWith('+') ? [[n.slice(0, -1), m], [n.slice(0, -1) + 's', m]] : [[n, m]]))));
type Powers = Map<string, number>;
const times = (into: Powers, by: Powers, k: number): Powers => { for (const [d, p] of by) into.set(d, (into.get(d) || 0) + p * k); return into; };
const of = (m: string): Powers => new Map(m.split(' ').filter(Boolean).map((d): [string, number] => { const q = /^(\D)(.*)$/.exec(d)!; return [q[1], Number(q[2] || 1)]; })); // num-ok: count
function powers(n: Tree): Powers | null {
  switch (n.k) {
    case 'num': return new Map();
    case 'group': case 'neg': return powers(n.x);
    case 'post': return n.op === '′' || n.op === '″' ? new Map([['L', 1]]) : n.op === '°' ? new Map([['A', 1]]) : null;
    case 'name': { const m = n.as === 'word' ? OF.get(n.name) || (/^[a-zµμ]+[23]$/.test(n.name) && OF.get(n.name.slice(0, -1)) === 'L' ? 'L' + n.name.slice(-1) /* (cm2, ft3) */ : FIXED.has(n.name) || MONEY.has(n.name) ? '$' : '') : ''; return m ? of(m) : null; }
    case 'pow': { const b = powers(n.base), e = n.exp.k === 'group' ? n.exp.x : n.exp, t = e.k === 'neg' && e.x.k === 'num' ? '-' + e.x.text : e.k === 'num' ? e.text.replace('−', '-') : ''; return b && /^-?\d$/.test(t) ? times(new Map(), b, Number(t)) : null; } // num-ok: count
    case 'prod': { const all: Powers = new Map(); for (const f of n.side ? mixed(n.x) : n.x) { const p = powers(f.v); if (!p) return null; times(all, p, f.op === '/' ? -1 : 1); } return all; }
    case 'sum': { const l = n.x.map((t) => measureOf(t.v)), m = l[0]; return m !== null && l.every((x) => x === m) ? of(m) : null; }
    default: return null;
  }
}
/** What an expression of numbers and usual units measures: 5 ft + 3 in: L; 100 km/h: L T-1; 5: ''; null: not known. */
export function measureOf(n: Tree): string | null {
  if (n.k === 'time') return 'T'; // (1:30 in min, 1:30 + 0:45 in min: hours, as before "to"; in a product it is a number: 100 km/1:30)
  const p = powers(n);
  return p && Array.from(p).filter(([, e]) => e).map(([d, e]) => d + (e === 1 ? '' : e)).sort().join(' ');
}
/** No number stands in it but as a power: ft^2, km/h; a target, as after "to". */
export const isUnits = (n: Tree): boolean => n.k === 'name' || (n.k === 'group' && isUnits(n.x)) || (n.k === 'pow' && isUnits(n.base)) || (n.k === 'prod' && n.x.every((f) => isUnits(f.v)));
/** The unit that may have been left out before "to": 9 (m) to cm; '' when it is not known what is measured. */
export const usualFor = (measure: string | null, to: string): string => { const u = measure ? USUAL[measure] : undefined; return u ? (u[0] === to ? u[1] : u[0]) : ''; };
/** The powers of the radian that an answer has over the unit that was asked for: 5 N m × 3000 rpm to W comes in W·rad, 1; 2π × 50 Hz to deg/s in s⁻¹, −1 (it was 314 s⁻¹, not 18,000 °/s).
 * came, want: the units of the answer and of the target, each with its power (m1 rad1 s-1); flat: they differ by the radian alone; unit, result: the target and the answer as they are written. */
export function radiansOver(came: string, want: string, flat: boolean, unit: string, result: string): number {
  const turns = (t: string): number => { const m = /(?:^| )rad(-?\d)(?: |$)/.exec(t); return m ? Number(m[1]) : 0; }, degrees = (t: string): boolean => /(?<![A-Za-z])deg(?![a-z])|°(?![CF])/.test(t); // num-ok: count
  return flat ? turns(came) - turns(want) : came === 's-1' && came === want && degrees(unit) && !degrees(result) ? -1 : 0;
}
