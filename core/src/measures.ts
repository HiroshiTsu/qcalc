// QCalc core: what the usual units measure (2.3.1, D-181): one table, for what a conversion needs to know before the engine is asked. "5 ft in cm" is a conversion, for both are lengths; "5 kg in cm" is
// not; and "9 to cm" has no unit to convert from. A unit that is not here measures nothing that is known (null), and nothing is decided by it.
import type { Refused, Tree, Unread } from './tree.ts';
import { BARE_NAMES } from './functions.ts';
import { mixed } from './mixed.ts';
import { FIXED, MONEY } from './units.ts';
const TABLE: Readonly<Record<string, string>> = {
  'L': 'm km cm mm dm μm µm um nm meter+ metre+ kilometer+ kilometre+ centimeter+ centimetre+ millimeter+ millimetre+ in inch inches ft foot feet yd yard+ mi mile+ nmi ly au pt mil thou ch chain+',
  'L2': 'a are+ ha hectare+ acre+ sqm sqft sqkm sqmi sqin', 'L3': 'L l mL ml dL dl cL cl liter+ litre+ milliliter+ millilitre+ gal gallon+ cup+ tbsp tsp tablespoon+ teaspoon+ pint+ quart+ liq_pt liq_qt cc bbl fl_oz floz',
  'M': 'g kg mg μg µg ug t gram+ kilogram+ milligram+ tonne+ ton+ lb lbs pound+ oz ounce+ stone carat+', 'T': 's second+ ms min minute+ h hr hrs hour+ d day+ week+ month+ year+ yr',
  'L T-1': 'mph kph knot+', 'T-1': 'Hz kHz MHz GHz', 'K': '°C °F °R K celsius fahrenheit kelvin+', 'D': 'bit bits B byte+ kB MB GB TB PB KiB MiB GiB TiB',
  'L-2': 'mpg', 'L M T-2': 'N kN lbf kgf newton+ kilonewton+', 'L2 M T-2': 'J kJ MJ cal kcal cal_th kcal_th cal_IT kcal_IT Wh kWh MWh Btu eV joule+ kilojoule+ megajoule+ calorie+ kilocalorie+', 'L2 M T-3': 'W kW MW hp PS watt+ kilowatt+ megawatt+ horsepower', 'L-1 M T-2': 'Pa hPa kPa MPa bar mbar atm psi mmHg Torr pascal+ kilopascal+ hectopascal+ megapascal+ atmosphere+', '$': '€ $ £ ¥ ₩ ₹', 'A': 'deg degree+ rad radian+ arcmin arcsec gon'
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
const inside = (n: Tree): readonly Tree[] => (n.k === 'call' ? n.args : n.k === 'pow' ? [n.base, n.exp] : n.k === 'prod' ? (n.x as readonly { readonly v: Tree }[]).map((q) => q.v) : n.k === 'sum' ? n.x.map((q) => q.v) : n.k === 'rel' ? [n.l, n.r] : n.k === 'neg' || n.k === 'post' || n.k === 'group' || n.k === 'to' || n.k === 'define' ? [n.x] : []);
const NUMBERS_ONLY: ReadonlySet<string> = new Set(BARE_NAMES.filter((f) => !/^(?:sqrt|cbrt|abs|floor|ceil|round)$/.test(f)).concat('lg factorial factorial2 gamma digamma erf erfc gcd lcm binomial comb perm zeta fibonacci bernoulli'.split(' ')));
/**
 * A unit where only a number can be: the exponent of 2^kWh2, 2^(3 m), the 5 kg of sin(5 kg), (5 m)!; where it stands in the text, and of what: '' the exponent, else the name of the function. null: none that is known. (2.6.0,
 * L05: 2^kWh2 was "the number is too large", and = sin(5 kg) an answer.) Not an angle, nor what cancels, e^(3 s/2 s); x^m with a letter, m of a formula. value: of ans, #n and a name of the user's (2^w of w := 5 kg was
 * 1.4E1505^g).
 */
export function unitForNumber(n0: Tree, value: Value = () => null): UnitAt | null {
  const letter = (x: Tree): boolean => x.k === 'name' && x.as === 'word' && Array.from(x.name).length === 1, core = (x: Tree): Tree => (x.k === 'group' ? core(x.x) : x);
  const number = (x: Tree): boolean => { const c = core(x); return c.k === 'num' || (c.k === 'neg' && number(c.x)) || c.k === 'matrix'; }, of = (x: Tree): boolean => !/^(?:A?|null)$/.test(String(measureOf(x)));
  const known = (x: Tree): boolean => { const v = x.k === 'name' && (x.as === 'own' || x.as === 'ans') ? value(x.name) : null; return !!v && v.k !== 'other' && v.k !== 'refused' && of(v); };
  // bound: a letter that is a variable here, no unit: the t of sum(t!, 1, 3, t), the m of f(m) := sin(2 m); any letter in an equation and in a function that may take a variable (diff(sin(3 h)), f(2 t) of the user's)
  // (a power of a letter is algebra: x^(3 m), a^(2 t); x^(5 kg) is not)
  const letters = (x: Tree): boolean => letter(x) || inside(x).some(letters), algebra = (x: Tree): boolean => letter(core(x)) || (!of(x) && letters(x));
  const look = (n: Tree, among: (name: string) => boolean): UnitAt | null => {
    const bound = n.k === 'pow' && algebra(n.base) ? (): boolean => true : among, within = (x: Tree): boolean => (letter(x) && bound((x as { readonly name: string }).name)) || inside(x).some(within);
    // (kWh2, s2: a unit and its power in one word)
    const has = (x: Tree): boolean => known(x) || (!within(x) && (of(x) || (x.k === 'name' && x.as === 'word' && /^.+[23]$/.test(x.name) && OF.has(x.name.slice(0, -1))))) || (x.k === 'group' && has(x.x)), plain = (x: Tree): boolean => has(x) && !letter(core(x));
    const here: UnitAt | null = n.k === 'pow' && has(n.exp) && (number(n.base) || core(n.exp).k !== 'name' || known(core(n.exp))) ? { a: n.exp.a, b: n.exp.b, of: '' }
      : n.k === 'post' && /^!+$/.test(n.op) && plain(n.x) ? { a: n.x.a, b: n.x.b, of: n.op } : n.k === 'call' && NUMBERS_ONLY.has(n.name) ? ((x) => x && { a: x.a, b: x.b, of: n.name })(n.args.find(plain)) || null : null;
    const given = n.k === 'define' ? (/\(([^)]*)\)/.exec(n.head) || ['', ''])[1]!.split(/[,;]/).map((t) => t.trim()) : [];
    const then = n.k === 'rel' || (n.k === 'call' && !NUMBERS_ONLY.has(n.name) && !PLAIN_CALLS.has(n.name)) ? (): boolean => true : given.length ? (m: string): boolean => given.includes(m) || bound(m) : bound;
    return here || inside(n).reduce<UnitAt | null>((f, x) => f || look(x, then), null);
  };
  return look(n0, () => false);
}
type UnitAt = { readonly a: number; readonly b: number; readonly of: string };
// (the functions of one or more values that take no variable)
const PLAIN_CALLS: ReadonlySet<string> = new Set('sqrt cbrt root abs floor ceil round max min mean total re im arg conj norm'.split(' '));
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
// the units in a value, each with its power: 10 USD/h × 8: USD 1, h −1; null when it is not known (a variable, an unknown, a function, 5 ft 3 in)
type Read = Tree | Unread | Refused; type Value = (name: string) => Read | null;
function unitsIn(n: Tree, any: boolean, value: Value): Powers | null { // (any: of an answer, whose units are the engine's, GJ, kilobits; value: of ans and of a name of the user's)
  switch (n.k) {
    case 'num': return new Map();
    case 'group': case 'neg': return unitsIn(n.x, any, value);
    case 'post': return n.op === '%' ? unitsIn(n.x, any, value) : null;
    case 'name': if (n.as === 'own' || n.as === 'ans') { const v = value(n.name); return v && v.k !== 'other' && v.k !== 'refused' ? unitsIn(v, any, () => null) : null; } return n.as === 'word' && (any || of1(n.name)) ? new Map([[n.name, 1]]) : null;
    case 'pow': { const b = unitsIn(n.base, any, value), e = n.exp.k === 'group' ? n.exp.x : n.exp, t = e.k === 'neg' && e.x.k === 'num' ? '-' + e.x.text : e.k === 'num' ? e.text.replace('−', '-') : ''; return b && /^-?\d$/.test(t) ? times(new Map(), b, Number(t)) : null; } // num-ok: count
    case 'prod': { if (n.side && n.x.filter((f) => f.v.k === 'num').length > 1) return null; const all: Powers = new Map(); for (const f of n.x) { const u = unitsIn(f.v, any, value); if (!u) return null; times(all, u, f.op === '/' ? -1 : 1); } return all; }
    case 'sum': { const l = n.x.filter((t) => !(t.v.k === 'post' && t.v.op === '%')), u = l.map((t) => unitsIn(t.v, any, value)), m = u.map((x) => (x ? sizeOf(x) : null)); return l.length && m[0] !== null && m.every((x) => x === m[0]) ? u[0]! : null; }
    default: return null;
  }
}
// what units with their powers measure, L −2 of km/L; null when one is not known
const sizeOf = (u: Powers): string | null => { const all: Powers = new Map(); for (const [x, k] of u) { const m = of1(x); if (!m || m === 'one') return null; times(all, of(m), k); } return Array.from(all).filter(([, e]) => e).map(([d, e]) => d + e).sort().join(' '); };
const of1 = (u: string): string => OF.get(u) || ((/^[A-Z]{3}$/.test(u) ? FIXED.has(u) : MONEY.has(u.toLowerCase())) ? '$' : /^(?:[kMGT]?bps|mpg)$/.test(u) ? 'one' : '');
/**
 * The unit to give an answer in when the engine's best one is one that nobody uses (2.3.2, RU-1): a pay per hour came in ¥/s, 6 L/100 km × 1.2 in μm², a download of 100 MB in 8 s in kB/ms, 3 L/h in mm³/s.
 * n: what was typed; r: the answer. The typed unit, the money of the answer in it: ¥/h; '' when the answer is well as it is (60 m/min is 1 m/s, 500 N/m² 500 Pa).
 */
export function rateUnit(n0: Read, r: Read, value: Value = () => null): string {
  if (n0.k === 'other' || n0.k === 'refused' || r.k === 'other' || r.k === 'refused') return '';
  let n: Tree = n0;
  while (n.k === 'define' || n.k === 'where') n = n.x;
  const t = unitsIn(n, false, value), c = unitsIn(r, true, value);
  if (!t || !c) return '';
  const l = Array.from(t).filter(([, p]) => p), up = l.filter(([, p]) => p > 0), down = l.filter(([, p]) => p < 0), came = (re: RegExp): boolean => Array.from(c.keys()).some((u) => re.test(u));
  if (up.length !== 1 || down.length > 1) return '';
  const was = sizeOf(t), is = sizeOf(c);
  if (was !== null && is !== null && was !== is) return ''; // (another line was ans)
  const [a, p] = up[0]!, [b, q] = down[0] || ['', -1], A = of1(a), B = b ? of1(b) : '', per = '/' + b + (q === -1 ? '' : '^' + -q);
  if (c.get(b) === q && c.has(a)) return '';
  if (A === 'one' || a === 'mpg') return !b && p === 1 && !c.has(a) && (a === 'mpg' || came(/^[mµμn]s$/)) ? a.replace('bps', 'bit/s') : '';
  if (!b) return A === 'L3' && p === 1 && a !== 'm' && l.length < t.size && came(/^m$/) ? a : ''; // (6 L/100 km × 50 km: 3 L, it was 0.003 m³)
  if (A === '$') { const m = Array.from(c).find(([u, k]) => k === 1 && of1(u) === '$'); return p === 1 && m && c.get(b) !== q ? m[0] + per : ''; }
  if (q !== -1) return '';
  if (p === 1 && ((A === 'L3' && B === 'L') || (A === 'L' && B === 'L3'))) return a === 'L' && b === 'km' ? 'L/100km' : a + per;
  if (B !== 'T') return '';
  // (1 GB in 100 s is 10 MB/s: kB/ms with the thousand on the other side)
  const x = A === 'D' && /^s(?:econds?)?$/.test(b) && came(/^ms$/) ? { B: 'kB', kB: 'MB', MB: 'GB', GB: 'TB' }[Array.from(c.keys())[0]!] : '';
  if (x && /^[kMGT]?B$/.test(a)) return x + '/s';
  return (A === 'D' && came(/^[mµμn]s$/)) || (/^k?cal(?:_|$)/.test(a) && !came(/^k?cal/)) || ((A === 'M' || A === 'L3' || A === 'L2' || (A === 'L' && (p === 2 || p === 3))) && !/^s(?:econds?)?$/.test(b) && came(/^[mµμn]?s$/)) ? a + (p === 1 ? '' : '^' + p) + per : '';
}
