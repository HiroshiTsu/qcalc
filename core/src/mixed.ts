// QCalc core: units written one after another, each with its number, that are parts of one value: 5 ft 3 in, 4 h 7 min, 3 m 20 cm (2.2.1, R19). Until then they were sent
// side by side, and the engine decided whether to add them or to multiply them.

// every kind, from the largest: a unit adds those after it in its own kind
const KINDS: readonly string[] = [
  'year years yr annus|month months|week weeks|day days d|hour hours h hr hrs|minute minutes min|second seconds s',
  'township townships|section sections',
  'mile miles mi|furlong furlongs fur|chain chains ch|rod rods rd|fathom fathoms|yard yards yd|link links li|foot feet ft|hand hands|inch inches in',
  'stone stones|pound pounds lb|ounce ounces oz',
  'lb_t|oz_t|pennyweight pennyweights pwt|grain grains gr',
  'mi_US|ft_US|in_US',
  'cup_US|US_tablespoon|US_teaspoon|fl_oz',
  'bu_UK|gal_UK|qt_UK|pt_UK|gi_UK|fl_oz_UK',
];
const PLACE: ReadonlyMap<string, readonly [number, number]> = new Map(KINDS.flatMap((k, i) => k.split('|').flatMap((u, j) => u.split(' ').map((n): [string, readonly [number, number]] => [n, [i, j]]))));
// metres and litres, by their prefixes: 3 m 20 cm 5 mm, 2 L 300 mL
const PREFIX = 'k h da - d c m'.split(' ');
const metric = (n: string): readonly [string, number] | null => { const m = /^(k|h|da|d|c|m)?([mLl])$/.exec(n); return m && [m[2].toLowerCase(), PREFIX.indexOf(m[1] || '-')]; };

/** Is a quantity in next, after one in unit, added to it? (5 ft 3 in; not 3 in 5 ft, nor 9 m 3 in) */
export function follows(unit: string, next: string): boolean {
  const a = PLACE.get(unit), b = PLACE.get(next);
  if (a && b) return a[0] === b[0] && a[1] < b[1];
  const p = metric(unit), q = metric(next);
  return !!p && !!q && p[0] === q[0] && p[1] < q[1];
}
