// QCalc core: the unit an answer is shown in (2.3.2, US-1). The engine's best unit is one that nobody uses for some, or another one than was typed: 30 cm × 20 cm × 10 cm was 6000000 mm³, 5 cm × 3 150 mm,
// 5 kcal × 3 15000 cal_th, 100 W × 3 h 1.08 MJ, 5 μCi × 3 0.000015 Ci, 8 h × 5 1 d + 16 h, 5 N·m × 3 15 J, 2 rem 20 mGy. The value was right. answerUnit gives the unit to ask the engine for once more:
//   what is worked out stays in the unit that was typed, or goes to a larger one of the same kind where that is a plain number (500 m × 3: 1.5 km; 50 cm × 4: 2 m)
//   an amount alone is still shown in another unit (5 mi: 8.04672 km), but in one that is used: 5 cup: 1.2 L, 3 month: 91 d …, 5 mCi: 185 MBq
// '' when the engine's own is well. tests/reading/unit-shown.cjs asks it for every unit of the list with every prefix.
import type { Refused, Tree, Unread } from './tree.ts';
import { moneyIn, onlyMoney } from './answer.ts';
import { rateUnit } from './measures.ts';
import { parts } from './tree.ts';
import { meaningOf } from './meaning.ts';
import { isCode } from './unitcase.ts';
type Read = Tree | Unread | Refused;
export type Value = (name: string) => Read | null;
/** One unit of an expression: as it is written, its power, the power of ten of its prefix, what is left without it. */
interface Unit { u: string; p: number; k: number; b: string }

const STEPS: Readonly<Record<string, number>> = { p: -12, n: -9, 'μ': -6, u: -6, m: -3, c: -2, d: -1, '': 0, da: 1, h: 2, k: 3, M: 6, G: 9, T: 12, P: 15, pico: -12, nano: -9, micro: -6, milli: -3, centi: -2, kilo: 3, mega: 6, giga: 9, tera: 12, peta: 15 };
// (the units that go with the prefixes; the others, min, cup, ft, Pa beside a year, are what they are)
const PLAIN = new Set('min mo ft pt pc cup cd kn mol mi mil nmi gal ha hp hr dB Pa pint cal_th pk tsp tbsp tr thm thou month minim mph mpg cfm gpm gph cmil'.split(' '));
const WITH = /^(da|[pnμumcdhkMGTP]?)(m|g|s|A|K|mol|cd|L|l|J|W|V|N|Pa|Hz|C|F|Ω|S|T|Wb|H|B|bit|bps|bar|cal|eV|Wh|Ah|VA|t|Bq|Gy|Sv|Ci|Rd|R|rem|lm|lx|rad|kat|dyn|erg|St|P|Torr|ly|pc|gf|b|Mx|G|Oe|mH₂O|mH2O)$/;
const LONG = /^(pico|nano|micro|milli|centi|kilo|mega|giga|tera|peta)?(meter|metre|gram|gramme|liter|litre|watt|joule|bar|bit|byte|calorie|second|pascal|newton|volt|ampere|amp|hertz)s?$/;
const SHORT = new Map<string, string>(Object.entries({ meter: 'm', metre: 'm', gram: 'g', gramme: 'g', liter: 'L', litre: 'L', watt: 'W', joule: 'J', bar: 'bar', bit: 'bit', byte: 'B', calorie: 'cal', second: 's', pascal: 'Pa', newton: 'N', volt: 'V', ampere: 'A', amp: 'A', hertz: 'Hz', dollar: '$', euro: 'EUR', yen: 'JPY', '€': 'EUR', '¥': 'JPY',
  cal_th: 'cal', l: 'L', sec: 's', minute: 'min', hour: 'h', hr: 'h', day: 'd', year: 'a_j', yr: 'a_j', 'Ω': 'Ω', ohm: 'Ω', deg: '°', degree: '°', foot: 'ft', feet: 'ft', inch: 'in', inches: 'in', yard: 'yd', mile: 'mi', pound: 'lb', ounce: 'oz', gallon: 'gal', hectare: 'ha', knot: 'kn', tonne: 't', mH2O: 'mH₂O' }));
function unit(u: string, p: number): Unit {
  const s = u.replace(/µ/g, 'μ').replace(/Ω/g, 'Ω').replace(/ohm$/, 'Ω').replace(/cal_th$/, 'cal').replace(/mH2O$/, 'mH₂O'), of = (x: string): string => SHORT.get(x) || x;
  if (s === 'cc') return { u: 'cm', p: 3 * p, k: -2, b: 'm' };
  const l = LONG.exec(s); if (l) return { u, p, k: STEPS[l[1] || '']!, b: of(l[2]!) };
  const q = /^([a-zμ]+)([23])$/.exec(s); if (q && WITH.test(q[1]!)) return unit(q[1]!, p * Number(q[2])); // num-ok: count
  const m = PLAIN.has(s) ? null : WITH.exec(s); if (m) return { u, p, k: STEPS[m[1]!]!, b: of(m[2]!) };
  const one = s.length > 3 && s.endsWith('s') ? s.slice(0, -1) : s;
  return { u, p, k: 0, b: of(one) };
}

// (the engine's names of units, tsp_US, fl_oz, a_j, are values to meaning.ts, as are its constants; the Japanese ones and mmH₂O are not in its table)
const isUnit = (u: string): boolean => meaningOf(u).is === 'unit' || /_(?:US|UK|t|j|g|unit)$|^(?:fl|liq|dry|s|l)_|^[坪反寸尺間里合升匁貫]$|^[cm]?mH₂O$|^\p{Sc}$/u.test(u);
/** What an expression is made of: its units (null: not known, or of several kinds), whether it is one amount alone, and whether its units stand together (5 N m × 3, not 5 N × 3 m). */
interface Made { list: Unit[] | null; alone: boolean; together: boolean }
type Factor = { n?: string; u?: Unit };
const NONE: Value = () => null;
function factors(n: Tree, k: number, value: Value | null): Factor[] | null {
  switch (n.k) {
    case 'num': return [{ n: n.text }];
    case 'neg': case 'group': return factors(n.x, k, value);
    case 'post': return n.op === '°' ? [...(factors(n.x, k, value) || []), { u: unit('deg', k) }] : null;
    case 'name': {
      if (n.as === 'const') return [{ n: n.name }];
      if ((n.as === 'own' && value) || n.as === 'ans') { // (the s of an answer is the second, whatever s is to the user: 3 weeks with s := 3)
        const v = value && value(n.name), f = v && v.k !== 'other' && v.k !== 'refused' ? factors(v, k, NONE) : null; return f; } // (NONE: v := G, then v × 1 was 1 G, the constant for a unit: CU-1)
      return (n.as === 'word' || n.as === 'own') && (!value || isUnit(n.name)) ? [{ u: unit(n.name, k) }] : null;
    }
    case 'pow': { const e = n.exp.k === 'group' ? n.exp.x : n.exp, t = e.k === 'neg' && e.x.k === 'num' ? '-' + e.x.text : e.k === 'num' ? e.text.replace('−', '-') : ''; return /^-?\d$/.test(t) ? factors(n.base, k * Number(t), value) : null; } // num-ok: count
    case 'prod': { const all: Factor[] = []; for (const f of n.x) { const l = factors(f.v, f.op === '/' ? -k : k, value); if (!l) return null; all.push(...l); } return n.side && all.filter((f) => f.n).length > 1 ? span(all.flatMap((f) => (f.u ? [f.u] : [])), k) : all; } // (5 ft 3 in is a sum)
    case 'sum': { const l = made(n, value).list; if (!l) return span(n.x.flatMap((t) => { const m = made(t.v, value).list; return m && m.length === 1 && m[0]!.p === 1 ? [{ ...m[0]!, p: k }] : [unit('?', k)]; }), k); return l && [{ n: '1' }, { n: '1' }, ...l.map((x) => ({ u: { ...x, p: x.p * k } }))]; } // ((5 cm + 3 cm) × 2)
    case 'call': { // (round(5.2 cm × 3), average(5 cm, 7 cm), √(9 cm²): the units of what is in it)
      const l = n.args.map((x) => made(x, value)), a = l[0], root = n.name === 'sqrt' && l.length === 1;
      if (!a || !a.list || !(root ? a.list.every((x) => x.p % 2 === 0) : KEEP.test(n.name) && l.every((x) => x.list && (same(x.list, a.list!) || (!x.list.length && n.name === 'round'))))) return null;
      return [{ n: '1' }, { n: '1' }, ...a.list.map((x) => ({ u: { ...x, p: root ? (k * x.p) / 2 : k * x.p } }))];
    }
    default: return null;
  }
}
// (20 km / (1 h 30 min), 1 h + 30 min: a time, in the unit that is first)
const span = (l: readonly Unit[], k: number): Factor[] | null => (l.length > 1 && l.every((x) => TIME.test(x.b) && x.p === k) ? [{ n: '1' }, { n: '1' }, { u: l[0]! }] : null);
const KEEP = /^(?:round|floor|ceil|trunc|abs|min|max|average|mean|median|sum|total)$/;
const same = (a: readonly Unit[], b: readonly Unit[]): boolean => a.length === b.length && a.every((x) => b.some((y) => y.b === x.b && y.p === x.p));
function merged(l: readonly Unit[]): Unit[] { // (2 m × 30 cm: in the larger one)
  const by = new Map<string, Unit>();
  for (const x of l) { const y = by.get(x.b); by.set(x.b, y ? { u: x.k > y.k ? x.u : y.u, k: Math.max(x.k, y.k), b: x.b, p: x.p + y.p } : x); }
  return Array.from(by.values()).filter((x) => x.p);
}
function made(n: Tree, value: Value | null): Made {
  if (n.k === 'group' || n.k === 'neg') return made(n.x, value);
  if (n.k === 'sum') {
    const l = n.x.filter((t) => !(t.v.k === 'post' && t.v.op === '%')).map((t) => made(t.v, value)), a = l[0];
    return { list: a && a.list && l.every((x) => x.list && same(x.list, a.list!)) ? a.list : null, alone: false, together: l.every((x) => x.together) };
  }
  const f = factors(n, 1, value), us = f ? f.map((x, i) => (x.u ? i : -1)).filter((i) => i >= 0) : [];
  const together = !!f && us.length > 0 && us[us.length - 1]! - us[0]! === us.length - 1, nums = f ? f.length - us.length : 0;
  return { list: f && merged(f.flatMap((x) => (x.u ? [x.u] : []))), alone: together && nums <= 1 && us[0] === nums && n.k !== 'pow', together };
}
/** How large the number of an answer is, as its power of ten (1000: 3; 0: −∞); NaN when it is not one number with its units. From the place of its first digit and four digits: no value is worked with, whatever its length. */
function sizeOf(n: Tree): number {
  if (n.k === 'neg' || n.k === 'group' || n.k === 'post') return sizeOf(n.x);
  if (n.k === 'prod') return n.x[0] ? sizeOf(n.x[0].v) : NaN;
  const m = n.k === 'num' ? /^(\d*)(?:\.(\d*))?(?:E([−+-]?\d+))?$/.exec(n.text) : null;
  if (!m) return NaN;
  const all = m[1]! + (m[2] || ''), first = all.search(/[1-9]/);
  if (first < 0) return -Infinity;
  const lead = Number(all.slice(first, first + 4).padEnd(4, '0')), place = m[1]!.length - first - 1 + Number((m[3] || '0').replace('−', '-')); // num-ok: count (the place of the first digit, and how it begins)
  return place + Math.log10(lead / 1000) + 1e-9; // (1e-9: 1000 is not 2.9999…)
}
const text = (l: readonly Unit[]): string => {
  const of = (s: number): string => l.filter((x) => x.p * s > 0).map((x) => x.u + (x.p * s === 1 ? '' : '^' + x.p * s)).join('*'), down = of(-1);
  return (of(1) || '1') + (down ? '/' + (down.includes('*') ? '(' + down + ')' : down) : '');
};
const HOUR = Math.log10(3600), RAYS = /^(?:Ci|Rd|rem|R|erg)$/, YEARS = /^(?:week|fortnight|month|a_[a-z]+|decade)$/, OLD = new Map<string, string>(Object.entries({ Ci: '?Bq', Rd: '?Bq', rem: '?Sv', cal: '?J', St: 'mm^2/s', P: 'mPa*s', Torr: '?Pa', 'mH₂O': '?Pa', erg: '?J', dyn: '?N' }));
const TIME = /^(?:s|min|h|d|week|fortnight|month|a_[a-z]+)$/, FORCE = /^(?:N|kgf|gf|lbf|ozf|dyn|pdl)$/, LENGTH = /^(?:m|ft|in|yd)$/, POUND = /^(?:kgf|gf|lbf|ozf)$/;
/** A volume of so many litres, as a power of ten: mL below one. */
const litres = (v: number): string => (v < 0 ? 'mL' : v < 4 ? 'L' : 'm^3');

const isCash = (x: Unit): boolean => /^\p{Sc}$/u.test(x.b) || isCode(x.b);
/** An answer with money and something else, by the units that were typed: 25円/kWh was 38.9 €/GJ, $20 × 8 hours 90363860 s·¥. mine: the money of the region, which the engine turns an amount of money alone into. */
function cashUnit(T: readonly Unit[] | null, A: readonly Unit[], mine: string): string {
  const q = T && T.find(isCash), m = A.find(isCash)!;
  if (!T || !q || A.length === 1 || T.length > A.length || T.filter(isCash).length > 1) return '';
  const by = m.b === 'EUR' && q.b !== 'EUR' && mine !== 'EUR' ? mine || q.u : m.u, want = T.map((x) => (x === q ? { ...x, u: by, b: unit(by, 1).b } : x));
  return want.every((x) => A.some((y) => y.b === x.b && y.k === x.k && y.p === x.p)) ? '' : text(want);
}

/** The money that an answer is shown in when it is not the one that was typed (D-226, the owner's decision of 12-28): $20 × 8 is $160, and the page shows what it is in the money of the region beside it (it was
 * ¥25101.07 alone). '' when nothing is to be asked: another unit in the answer (3137 ¥/h), two moneys in the expression, a conversion, a name whose value is not known. result: the engine's text of the answer. */
export function typedMoney(n0: Read, result: string, value: Value): string {
  const got = onlyMoney(result), all = got ? moneysOf(n0, value) : null;
  return all && all.size === 1 && !all.has(got) ? Array.from(all)[0]! : '';
}
/** Is the answer in a money that the expression does not have, worked out with a rate: ans × 3 with 5 $/h as ans, in ¥/h? It is shown with four decimals then, as 5 $/h × 3 is (SC-1). */
export function byRate(n0: Read, result: string, value: Value): boolean {
  const all = moneysOf(n0, value), got = moneyIn(result);
  return !!all && all.size > 0 && got.some((c) => !all.has(c));
}
/** The moneys of an expression, with those of what a line, ans, a name and a function of the user stand for; null: a value that is not known, a conversion. */
function moneysOf(n0: Read, value: Value): Set<string> | null {
  if (n0.k === 'other' || n0.k === 'refused') return null;
  const all = new Set<string>();
  const walk = (n: Tree, deep: number): boolean => {
    if (n.k === 'to' || deep > 40) return false;
    const mine = n.k === 'ref' ? n.text : n.k === 'name' && (n.as === 'own' || n.as === 'ans') ? n.name : '';
    if (mine) { const v = value(mine); return !!v && v.k !== 'other' && v.k !== 'refused' && walk(v, deep + 1); }
    if (n.k === 'name') for (const c of moneyIn(isCode(n.name) ? n.name.toUpperCase() : n.name)) all.add(c); // (20 usd)
    const body = n.k === 'call' && deep < 9 ? value(n.name + '()') : null; // (f(3) with f(x) := x × $2)
    if (body && body.k !== 'other' && body.k !== 'refused' && !walk(body, deep + 1)) return false;
    return parts(n).every((x) => walk(x, deep + 1));
  };
  return walk(n0, 0) ? all : null;
}

/** The unit to ask for, as after "to" (cm^3, ?Bq: with the prefix that suits); '' when the answer is well as it is. n0: what was typed; r: the answer; value: of ans and of a name of the user's. */
export function answerUnit(n0: Read, r: Read, value: Value, mine = ''): string {
  if (n0.k === 'other' || n0.k === 'refused' || r.k === 'other' || r.k === 'refused') return '';
  let n: Tree = n0;
  while (n.k === 'define' || n.k === 'where') n = n.x;
  const t = made(n, value), T = t.list, v = sizeOf(r), mixed = r.k === 'sum', all = mixed ? null : factors(r, 1, null), A = all && merged(all.flatMap((x) => (x.u ? [x.u] : [])));
  const cash = !!A && A.some(isCash);
  // (20 km in 1 h 30 min, 10 miles in 90 minutes: a speed in km/h and mi/h, it was 222.2 m/min, 0.111 mi/min)
  const far = T && T.length === 2 && T.find((x) => x.p === 1 && ((x.b === 'm' && x.k === 3) || x.b === 'mi')), took = far && T!.find((x) => x.p === -1 && (x.b === 'min' || (x.b === 'h' && A && A.some((y) => y.b !== 'h' && y.p === -1))));
  if (took) return far.u + '/h';
  const rate = (cash && cashUnit(T, A, mine)) || rateUnit(n0, r, value); if (rate) return rate;
  if (mixed) { // (1 h + 30 min, 6 ft + 2 in; but 8 h × 5 is 40 h, and 5 hands are no feet and hands)
    const has = r.x.map((x) => made(x.v, null).list), us = has.flatMap((l) => l || []);
    return T && T.length === 1 && T[0]!.b === 'h' && T[0]!.p === 1 && us.some((x) => x.b === 'd') ? 'h' : '';
  }
  if (!A || A.some((x) => /^(?:dB.*|bel)$/u.test(x.b))) return '';
  if (cash) return '';
  const a = A.length === 1 ? A[0]! : null;
  // (a volume in mm³, or in m³ of a unit that is none: 2 cup + 1 tbsp, 5 gal; a flow in mm³/μs: 5 cfm)
  const big = a && a.b === 'm' && a.p === 3 && ((a.k === -3 && v >= 3) || a.k < -3 || (a.k === 0 && v < 1)) ? v + 3 * a.k + 3 : null;
  const flow = A.length === 2 ? [A.find((x) => x.b === 'm' && x.p === 3), A.find((x) => x.b === 's' && x.p === -1)] : [], perMin = flow[0] && flow[1] && (flow[1].k < 0 || flow[0].k < 0) ? v + 3 * flow[0].k + 3 - flow[1].k + Math.log10(60) : null;
  if (!T) return big !== null ? litres(big) : a && a.b === 'cal' && a.k === 0 && v >= 3 ? 'kcal' : '';
  if (T.length === 0) { // (5 mg/kg: a dose, it was 0.000005; 500 mg / 2 g is 0.25)
    const l = n.k === 'prod' && t.alone ? (factors(n, 1, value) || []).flatMap((x) => (x.u ? [x.u] : [])) : [];
    return l.length === 2 && l[0]!.k !== l[1]!.k && A.length === 0 ? text(l) : '';
  }
  if (!A.length) return '';
  const [x, y] = T as [Unit, Unit?];
  if (x.b === 'Hz' && A.some((z) => TIME.test(z.b) && z.p > 0)) return ''; // (khz as 2.2.0 kept it, 1000z h: the engine turned the time over, 1/(3600000000z) kHz, KZ-1)
  if (!y) {
    if (x.p < 0 || x.b.startsWith('dB')) return '';
    if (a && a.b === x.b && a.p === x.p) { // the same unit with another prefix
      if (a.k === x.k || v === -Infinity) return '';
      const typed = v + (a.k - x.k) * x.p, plain = v >= 0 && v < 3; // (the number in the typed unit; is the engine's one a plain one?)
      if (big !== null && t.alone) return litres(big);
      if (t.alone) return plain || (v >= 0 && v < 5 && a.k !== 0) ? '' : OLD.has(x.b) ? OLD.get(x.b)! : x.u + (x.p === 1 ? '' : '^' + x.p);
      if (x.b === 'cal' || x.u === 'hPa' || (a.k < x.k && (x.p > 1 || /^(?:c|d|da|h)[^d]/.test(x.u)) && typed >= -1) || (!plain && typed >= -3 && typed < 7)) return text(T);
      return '';
    }
    if (!t.alone) return TIME.test(x.b) && a && TIME.test(a.b) && a.p === x.p ? (x.b === 'h' && a.b === 'd' ? 'h' : '') : text(T); // (1 day / 3: 8 h; 8 h × 3: 24 h)
    if (YEARS.test(x.b) && x.p === 1) return 'd';
    if (x.p === 1 && a && a.b === 's') return x.b === 'd' ? 'h' : x.b === 'h' ? 'min' : '';
    if (OLD.has(x.b) && x.p === 1) return x.b === 'cal' && x.k === 0 ? '' : OLD.get(x.b)!;
    if (big !== null) return x.b === 'L' && x.k <= 0 ? x.u : litres(big);
    return perMin !== null ? (perMin < 0 ? 'mL/min' : perMin < 4 ? 'L/min' : 'm^3/s') : x.b === 'molar' ? 'mol/L' : '';
  }
  const at = (re: RegExp, p: number): Unit | undefined => T.find((z) => re.test(z.b) && z.p === p), work = a && a.b === 'J' && a.p === 1;
  if (T.length === 2) {
    // power and time, and the charge of a battery: 100 W × 3 h: 0.3 kWh, 2000 mAh × 3.7 V: 7.4 Wh, 5 A × 2 h: 10 Ah
    const w = at(/^(?:W|hp|PS)$/, 1), h = at(/^(?:min|h|d|week|month|a_[a-z]+)$/, 1), c = at(/^A$/, 1), volts = at(/^V$/, 1);
    if (work && ((w && h) || (at(/^Ah$/, 1) && volts))) { const wh = v + a.k - HOUR; return wh >= 7 ? 'MWh' : wh >= 3 || (w && w.k === 3) ? 'kWh' : 'Wh'; }
    if (c && h && a && a.b === 'C') return (c.k === -3 && v + a.k - HOUR >= 1 ? 'A' : c.u) + '*h';
    // a torque: 5 N m × 3, 50 lbf ft; 5 N × 3 m is work
    if (work && t.together && at(FORCE, 1) && at(LENGTH, 1)) return t.alone && !at(/^N$/, 1) ? 'N*m' : text(T);
  }
  if (T.length === 3 && work && at(/^A$/, 1) && at(/^V$/, 1) && at(/^(?:h|min)$/, 1)) return v + a.k - HOUR >= 3 ? 'kWh' : 'Wh';
  const kin = same(T, A), odd = A.some((z) => /^(?:Sv|Hz)$/.test(z.b) && A.length > 1) || (A.length > 1 && A.some((z) => z.p < 0 && ((z.b === 's' && z.k < 0) || (z.b === 'm' && z.k === 3 && z.p < -1)))) || (A.some((z) => z.b === 'mol') && A.some((z) => z.b === 'm' && z.p === -3)) || (A.length > 1 && !kin && A.some((z) => z.b === 'm' && z.p === 3 && z.k < 0));
  if (odd) return text(T);
  // (5 C/kg was 5 mC/g, 5 cm³/min 5000 mm³/min: the same number, or a large one, in stranger units)
  if (t.alone && kin && !at(/^g$/, 1) && ((A.length > 1 && A.every((z) => T.some((q) => q.b === z.b && q.k !== z.k))) || (v >= 3 && A.some((z) => z.b === 'm' && z.p === 3 && z.k < 0)))) return text(T);
  if (T.some((z) => RAYS.test(z.b) && z.p === 1) && !kin) return text(T);
  // (500 mg / 5 mL: 100 mg/mL, it was 100 g/L: the same number, other prefixes)
  if (kin && !t.alone && T.reduce((q, z) => q + (z.k - A.find((w) => w.b === z.b && w.p === z.p)!.k) * z.p, 0) === 0) return A.every((z) => T.some((w) => w.b === z.b && w.k === z.k)) ? '' : text(T);
  const up = T.filter((z) => z.p > 0), down = T.filter((z) => z.p < 0);
  if (up.length !== 1) return at(/^K$/, -1) ? text(T) : '';
  if (T.some((z) => z.b === 'K' && z.p < 0) && A.length > 1) return A.length === T.length && kin && A.every((z) => T.some((q) => q.b === z.b && q.k === z.k)) ? '' : text(T);
  // (a density, a concentration, energy for each kg: as it was typed, unless it is alone, or the same units with other usual prefixes)
  const dense = /^(?:g|mol|lb|oz)$/.test(up[0]!.b) && down.length === 1 && ((down[0]!.b === 'L' && down[0]!.p === -1) || (down[0]!.b === 'm' && down[0]!.p === -3) || (/^(?:ft|in)$/.test(down[0]!.b) && down[0]!.p === -3) || (down[0]!.b === 'gal'));
  if (dense) return t.alone ? '' : kin && v >= -1 && v < 3 && !T.some((z) => /^(?:c|d)[Lm]$/.test(z.u)) ? '' : text(T);
  if (up[0]!.b === 'cal' && !t.alone && !A.some((z) => z.b === 'cal')) return text(T);
  if (POUND.test(up[0]!.b) && !t.alone && a && a.b === 'Pa') return text(T);
  return !t.alone && kin && T.some((z) => /^c[Lm]$/.test(z.u) && A.some((q) => q.b === z.b && q.k < z.k)) ? text(T) : '';
}

const SIGN = new Map<string, string>(Object.entries({ kilo: 'k', mega: 'M', giga: 'G', tera: 'T', peta: 'P', milli: 'm', micro: 'μ', nano: 'n', pico: 'p', centi: 'c', deci: 'd', hecto: 'h' }));
/** An answer with the names of its units as they are typed: 500 kcal_th is 500 kcal, 24 a_j 24 years, 100 megabits/s 100 Mbit/s, 3 liq_qt 3 qt. The engine's own names were refused when a copied answer was typed again.
 * typed: the expression; one that names cal_th or a_j itself keeps them (1 cal_IT to cal_th). */
export function unitNames(t: string, typed: string): string {
  if (!/cal_th|a_j|bit|bar|erg|liq_qt|[a-z][A-Z]| e$/.test(t)) return t;
  const w = (re: string): RegExp => new RegExp('(?<![\\p{L}\\p{N}_"])' + re + '(?![\\p{L}\\p{N}_("])', 'gu');
  if (!/cal_/.test(typed)) t = t.replace(w('([pnμmcdhkMGT]?)cal_th'), '$1cal');
  if (!/(?<![\p{L}_])a_/u.test(typed)) t = t.replace(/(?<=(?:^|[^\d.,])1 )a_j(?![\p{L}\p{N}_])/gu, 'year').replace(/(?<=\d )a_j(?![\p{L}\p{N}_])/gu, 'years').replace(w('a_j'), 'year');
  if (!/liq_/.test(typed)) t = t.replace(w('liq_qt'), 'qt');
  // (15 LightSeconds, 15 BohrUnit: as they were typed, light_second, bohr_unit; 15 e, the charge, is typed again as 2.718… × 15)
  const own = new Map((typed.match(/[a-z]+(?:_[a-z]+)+/g) || []).map((x) => [x.replace(/[_s]/g, ''), x]));
  if (own.size) t = t.replace(w('[A-Z][a-z]+(?:[A-Z][a-z]+)+'), (x) => own.get(x.toLowerCase().replace(/s/g, '')) || x).replace(/(?<=\d )e$/, own.has('eunit') ? 'e_unit' : 'e');
  return t.replace(w('(kilo|mega|giga|tera|peta|milli|micro|nano|pico|centi|deci|hecto)?(bit|bar|erg)s?'), (_, p: string | undefined, u: string) => (p ? SIGN.get(p)! : '') + u);
}
