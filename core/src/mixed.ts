// QCalc core: units written one after another, each with its number, that are parts of one value: 5 ft 3 in, 4 h 7 min, 3 m 20 cm (2.2.1, R19). Until then they were sent
// side by side, and the engine decided whether to add them or to multiply them.

// every kind, from the largest: a unit adds those after it in its own kind
const KINDS: readonly string[] = [
  'year years yr annus|month months|week weeks|day days d|hour hours h hr hrs|minute minutes min|second seconds s|ms|μs µs us',
  'township townships|section sections',
  'mile miles mi|furlong furlongs fur|chain chains ch|rod rods rd|fathom fathoms|yard yards yd|link links li|foot feet ft|hand hands|inch inches in',
  'stone stones|pound pounds lb|ounce ounces oz',
  't|kg|g|mg|μg µg ug',
  'gallon gallons gal|liq_qt|liq_pt|cup cups|fl_oz|tablespoon tablespoons tbsp|teaspoon teaspoons tsp',
  'deg degree degrees|arcmin|arcsec',
  'lb_t|oz_t|pennyweight pennyweights pwt|grain grains gr',
  'mi_US|ft_US|in_US',
  'cup_US|US_tablespoon|US_teaspoon',
  'bu_UK|gal_UK|qt_UK|pt_UK|gi_UK|fl_oz_UK',
];
const PLACE: ReadonlyMap<string, readonly [number, number]> = new Map(KINDS.flatMap((k, i) => k.split('|').flatMap((u, j) => u.split(' ').map((n): [string, readonly [number, number]] => [n, [i, j]]))));
// metres and litres, by their prefixes: 3 m 20 cm 5 mm, 2 L 300 mL
const PREFIX = 'k h da - d c m'.split(' ');
const metric = (n: string): readonly [string, number] | null => { const m = /^(k|h|da|d|c|m)?([mLl])$/.exec(n); return m && [m[2].toLowerCase(), PREFIX.indexOf(m[1] || '-')]; };

/** The unit of a number after one in unit: 1 h 30 m is 30 min (NG-537). */
export const unitAfter = (unit: string, next: string): string => (next === 'm' && /^(?:h|hrs?|hours?)$/.test(unit) ? 'min' : next);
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
  const a = PLACE.get(unit), b = PLACE.get(next);
  if (a && b) return a[0] === b[0] && a[1] < b[1];
  const p = metric(unit), q = metric(next);
  return !!p && !!q && p[0] === q[0] && p[1] < q[1];
}
