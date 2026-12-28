// QCalc core: units written one after another, each with its number, that are parts of one value: 5 ft 3 in, 4 h 7 min, 3 m 20 cm (2.2.1, R19). Until then they were sent
// side by side, and the engine decided whether to add them or to multiply them.
import type { Factor, Term, Tree } from './tree.ts';

// every kind, from the largest: a unit adds those after it in its own kind
const KINDS: readonly string[] = [
  'year years yr annus|month months|week weeks|day days d|hour hours h hr hrs|minute minutes min|second seconds s|millisecond milliseconds ms|microsecond microseconds μs µs us',
  'township townships|section sections',
  'mile miles mi|furlong furlongs fur|chain chains ch|rod rods rd|fathom fathoms|yard yards yd|link links li|foot feet ft|hand hands|inch inches in',
  'stone stones|pound pounds lb|ounce ounces oz',
  'tonne tonnes t|kilogram kilograms kg|gram grams g|milligram milligrams mg|microgram micrograms μg µg ug',
  'gallon gallons gal|quart quarts qt liq_qt|pint pints liq_pt|cup cups|fl_oz|tablespoon tablespoons tbsp|teaspoon teaspoons tsp',
  'deg degree degrees|arcminute arcminutes arcmin|arcsecond arcseconds arcsec',
  'lb_t|oz_t|pennyweight pennyweights pwt|grain grains gr',
  'mi_US|ft_US|in_US',
  'cup_US|US_tablespoon|US_teaspoon',
  'bu_UK|gal_UK|qt_UK|pt_UK|gi_UK|fl_oz_UK',
];
const PLACE: ReadonlyMap<string, readonly [number, number]> = new Map(KINDS.flatMap((k, i) => k.split('|').flatMap((u, j) => u.split(' ').map((n): [string, readonly [number, number]] => [n, [i, j]]))));
// metres and litres, by their prefixes: 3 m 20 cm 5 mm, 2 L 300 mL
const PREFIX = 'k h da - d c m'.split(' ');
const LONG_PREFIX: Readonly<Record<string, string>> = Object.freeze({ kilo: 'k', hecto: 'h', deca: 'da', deka: 'da', deci: 'd', centi: 'c', milli: 'm' });
// (by their names too: 1 meter 80 cm was 0.8 m², MM-1)
const metric = (n: string): readonly [string, number] | null => {
  const m = /^(k|h|da|d|c|m)?([mLl])$/.exec(n), w = m ? null : /^(kilo|hecto|de[ck]a|deci|centi|milli)?(met(?:er|re)|lit(?:er|re))s?$/.exec(n);
  return m ? [m[2].toLowerCase(), PREFIX.indexOf(m[1] || '-')] : w && [w[2][0], PREFIX.indexOf(w[1] ? LONG_PREFIX[w[1]] : '-')];
};

// (feature/next-15) an amount of money and its cents, in any case: 5 Euro 50 Cent was 250 € × US cent, in square yen. The engine's cent is the one of the dollar of the USA
const DOLLAR = /^(?:USD|US\$|\$|dollars?)$/i, EUROCENT = /^eurocents?$/i;
export const EURO = Object.freeze(/^(?:EUR|€|euros?)$/i);
export const CENT = Object.freeze(/^(?:cents?|¢)$/i);
/** The currencies, but the US dollar, whose hundredth is called a cent. */
export const CENTS: ReadonlySet<string> = Object.freeze(new Set('AUD BBD BMD BND BSD BZD CAD CHF EUR FJD GYD HKD JMD KES KYD LKR LRD MUR NAD NZD SBD SCR SGD SRD TTD TWD XCD ZAR'.split(' ')));
/** The currencies, but the US one, that are called dollars. */
export const DOLLARS: ReadonlySet<string> = Object.freeze(new Set('AUD BBD BMD BND BSD BZD CAD FJD GYD HKD JMD KYD LRD NAD NZD SBD SGD SRD TTD TWD XCD'.split(' ')));
/** The unit of a number after one in unit: 1 h 30 m is 30 min (NG-537), 5 € 50 cent is 50 eurocent. */
export const unitAfter = (unit: string, next: string): string => (next === 'm' && /^(?:h|hrs?|hours?)$/.test(unit) ? 'min' : EURO.test(unit) && CENT.test(next) ? 'eurocent' : next);
/** 1h30m, 6ft2in, 1m80 written together after a number (w: h30m, after n): the units and the numbers with their places in w; null: another word (ft2, h30min5) (NG-537). */
export function runTogether(w: string, n: string): readonly { readonly v: string; readonly a: number; readonly b: number }[] | null {
  const m = /^(?:h[0-5]\d|m\d\d)$/.test(w) && /^\d+$/.test(n), x = m || (w.length < 40 && /^\p{L}+(?:\d+\p{L}+)+$/u.test(w)) ? w.split(/(\d+)/).filter(Boolean) : [], out: { v: string; a: number; b: number }[] = [];
  for (const [i, v] of (m ? x.concat(w[0] === 'h' ? 'min' : 'cm') : x).entries()) {
    const unit = i > 1 ? out[i - 2].v : '', name = i % 2 ? v : unitAfter(unit, v), a = i ? out[i - 1].b : 0;
    if (i > 1 && i % 2 === 0 && !follows(unit, name)) return null;
    out.push({ v: name, a, b: m && i > 1 ? a : a + v.length });
  }
  return out.length ? out : null;
}
/** Is a quantity in next, after one in unit, added to it? (5 ft 3 in; not 3 in 5 ft, nor 9 m 3 in) */
export function follows(unit: string, next: string): boolean {
  if (EUROCENT.test(next)) return EURO.test(unit);
  if (CENT.test(next)) return DOLLAR.test(unit) || EURO.test(unit) || CENTS.has(unit);
  const a = PLACE.get(unit), b = PLACE.get(next);
  if (a && b) return a[0] === b[0] && a[1] < b[1];
  const p = metric(unit), q = metric(next);
  return !!p && !!q && p[0] === q[0] && p[1] < q[1];
}
/** 4 h 7 min, 5 ft 3 in among the factors of a product written side by side: the parts of one kind are added, in one bracket; those that are not, 9 m 3 in, are factors as any others. */
export function mixed(x: readonly Factor[]): readonly Factor[] {
  const pair = (i: number): boolean => i + 1 < x.length && x[i].v.k === 'num' && x[i + 1].v.k === 'name' && (x[i + 1].v as { as: string }).as === 'word' && x[i + 1].op === '×', name = (i: number): string => (x[i].v as { name: string }).name;
  const out: Factor[] = [];
  for (let i = 0; i < x.length;) {
    let j = i + 2;
    const units = pair(i) ? [name(i + 1)] : [];
    for (; units.length && pair(j) && follows(units[units.length - 1], unitAfter(units[units.length - 1], name(j + 1))); j += 2) units.push(unitAfter(units[units.length - 1], name(j + 1)));
    if (j - i < 4) { out.push(x[i++]); continue; }
    const terms: Term[] = [];
    // (1 CAD 25 cents: 25 × 0.01 CAD)
    const factors = (q: number, u: string, before: string): Factor[] => { const v = x[q + 1].v, hundredth = CENT.test(u) && CENTS.has(before) && !EURO.test(before); return [{ op: '', v: x[q].v }, ...(hundredth ? [{ op: '×', v: { k: 'num', text: '0.01', a: v.a, b: v.b } }] as Factor[] : []), { op: '×', v: { ...v, name: hundredth ? before : u } as Tree }]; };
    for (let q = i; q < j; q += 2) terms.push({ sign: '+', v: { k: 'prod', side: false, x: factors(q, units[(q - i) / 2], units[(q - i) / 2 - 1] || ''), a: x[q].v.a, b: x[q + 1].v.b } });
    out.push({ op: x[i].op, v: { k: 'sum', x: terms, a: x[i].v.a, b: x[j - 1].v.b } });
    i = j;
  }
  return out;
}
