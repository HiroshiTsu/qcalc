// Letters that are given a value (where, the arguments of a function, the variable of a call), a unit in a value of where, and the names of the user's in one word with them
// (NG-546 to NG-553): what tests/refactor/given-letters-221.cjs asks of the page, here of the core alone, so that the mutants meet it too.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { typedText } from '../src/typed.ts';
import { unitsKept } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';

const sent = (t: string): string => { const n = parse(t); if (n.k === 'refused' || n.k === 'other') return n.k; const e = forEngine(n); return typeof e === 'string' ? e : 'other'; };
const all = (l: readonly (readonly string[])[]): void => { for (const [t, want] of l) assert.equal(sent(t), want, t); };
test('GV01 a power after letters is of the last', () => all([
  ['mv^2 where m = 2 and v = 3', '(\\m*(\\v^2)) where \\m = 2 and \\v = 3'], ['½mv² where m = 2 and v = 3', '((1/2)*\\m*(\\v^2)) where \\m = 2 and \\v = 3'],
  ['mv! where m = 2 and v = 3', '(\\m*(\\v!)) where \\m = 2 and \\v = 3'], ['2^mv where m = 2 and v = 3', '((2^\\m)*\\v) where \\m = 2 and \\v = 3'], ['e^-nx', '(e^(-n))*x'], ['e^nx', '(e^n)*x'],
  ['diff(av^2, v)', 'diff(a*(\\v^2), \\v)'], ['∫rv² dr', 'integrate(\\r*(v^2), undefined, undefined, \\r)'], ['d/dv(rv^2)', 'diff(r*(\\v^2), \\v)'], ['E(m) := mc²', 'E(\\m) := \\m*(c^2)'], ['f(m, v) := ½mv²', 'f(\\m, \\v) := (1/2)*\\m*(\\v^2)'],
  ['5 km²', '5*(km^2)'], ['e^-km', 'e^(-km)']]));
test('GV02 letters that are all given are a product', () => all([
  ['ma where m = 2 and a = 3', '(\\m*\\a) where \\m = 2 and \\a = 3'], ['cd where c = 2 and d = 3', '(\\c*\\d) where \\c = 2 and \\d = 3'], ['1/ab where a = 3 and b = 4', '(1/(\\a*\\b)) where \\a = 3 and \\b = 4'], ['√ab where a = 3 and b = 4', 'sqrt(\\a*\\b) where \\a = 3 and \\b = 4'],
  ['abcd where a=2, b=3, c=4, d=5', '(\\a*\\b*\\c*\\d) where \\a = 2 and \\b = 3 and \\c = 4 and \\d = 5'], ['ma(3) where m=2, a=3', '(\\m*\\a*(3)) where \\m = 2 and \\a = 3'],
  ['solve(ma = 6, a) where m = 2', 'solve((\\m*\\a) = 6, \\a) where \\m = 2'], ['integrate(at, t, 0, 2) where a = 3', 'integrate(\\a*\\t, 0, 2, \\t) where \\a = 3'], ['sum(ab, a, 1, 3) where b = 2', 'sum(\\a*\\b, 1, 3, \\a) where \\b = 2'],
  ['f(m, a) := ma', 'f(\\m, \\a) := \\m*\\a'], ['f(a, t) := ½at²', 'f(\\a, \\t) := (1/2)*\\a*(\\t^2)'], ['f(m) := mg', 'f(\\m) := mg'],
  ['pV = nRT where p=1, V=2, n=1, R=1, T=2', '((\\p*\\V) = (\\n*\\R*\\T)) where \\p = 1 and \\V = 2 and \\n = 1 and \\R = 1 and \\T = 2'], ['sum(ny, 0, 4, n)', 'sum(\\n*y, 0, 4, \\n)'],
  ['nt where n = 3', 'nt where \\n = 3'], ['ln x where l=2, n=3, x=5', 'ln(x) where \\l = 2 and \\n = 3 and x = 5'], ['x to cm where x = 2 m and c = 1', 'x where x = (2*m) and \\c = 1 to cm']]));
test('GV03 a unit in a value', () => all([
  ['1/2 m v^2 where m = 2 kg and v = 3 m/s', '((1/2)*\\m*(\\v^2)) where \\m = (2*kg) and \\v = ((3*m)/s)'], ['VI where V = 12 V and I = 3 A', '(\\V*\\I) where \\V = (12*V) and \\I = (3*A)'], ['V where V = 12V', '\\V where \\V = (12*V)'],
  ['mgh where m=2kg and g=9.8m/s² and h=3m', '(\\m*\\g*\\h) where \\m = (2*kg) and \\g = ((9.8*m)/(s^2)) and \\h = (3*m)'], ['x where x = 1h30m and m = 3', 'x where x = ((1*h)+(30*min)) and \\m = 3'],
  ['x where x = 2a and a = 3', 'x where x = (2*\\a) and \\a = 3'], ['x where x = 2a and a = 3 cm', 'x where x = (2*\\a) and \\a = (3*cm)'], ['x where x = 2ab and a=3 and b=4', 'x where x = (2*\\a*\\b) and \\a = 3 and \\b = 4'], ['x where x = 2 y and y = 3', 'x where x = (2*y) and y = 3'],
  ['F where F = 2 kg × a and a = 3 m/s²', '\\F where \\F = ((2*kg)*\\a) and \\a = ((3*m)/(s^2))'], ['(mg where m = 2 kg and g = 9.8 m/s²) × 3', '((2*kg)*((9.8*m)/(s^2)))*3']]));
test('GV04 a product, then a fraction of numbers and a unit', () => all([
  ['60km/h × 1/2 h', '((60*km)/h*1/2)*h'], ['12V × 1/2 mA', '((12*V)*1/2)*mA'], ['5kg*1/2 m', '((5*kg)*1/2)*m'], ['60 km/h × 1/2 h', '(60*km)/h*1/(2*h)'], ['6m/2 s', '(6*m)/(2*s)']]));
test('GV05 a divisor with a sign', () => all([['6 m/s // -2 m/s', 'trunc((6*m)/s/((-(2*m))/s))'], ['6 m / -2 m/s', '(6*m)/((-(2*m))/s)'], ['12 m/s mod -5 m/s', 'mod((12*m)/s, (-(5*m))/s)'], ['6 m / -2 s', '(6*m)/(-(2*s))']]));
test('GV06 names of the user\'s among them (NG-552, NG-553)', () => {
  useDefined(() => ['g', 't1', 'T0', 'ab', 'cost', 'k']);
  all([['f(G) := Gg', 'f(\\G) := \\G*g__v'], ['at1 where a = 3', '(\\a*t1) where \\a = 3'], ['nRT0 where n = 1 and R = 8', '(\\n*\\R*T0) where \\n = 1 and \\R = 8'], ['mab where m = 2', '(\\m*ab__v) where \\m = 2'], ['F(c, p) := pk k²', 'F(\\c, \\p) := \\p*k*(k^2)'],
    ['ab where a = 4 and b = 5', 'ab__v where \\a = 4 and \\b = 5'], ['f(n) := ncost', 'f(\\n) := \\n*cost']]);
  useDefined(null);
});
test('GV07 written again as text, a unit keeps its space and its ·', () => {
  for (const [t, want] of [['x where x = 3 m and m = 2', 'x where x=3 m and m=2'], ['x where x = 5 N·m² and m = 2', 'x where x=5 N·m^2 and m=2']]) assert.equal(typedText(parse(t) as Tree), want, t);
});
test('GV08 what is no product: a unit, a function, a long word; a power after a sign', () => all([
  ['km² + k where k = 2', '((km^2)+\\k) where \\k = 2'],
  ['km² where a = 2', '(km^2) where \\a = 2'],
  ['x to cm where x = 2 m and c = 1 and m = 3', 'x where x = (2*m) and \\c = 1 and \\m = 3 to cm'],
  ['q where q = 2 cm and c = 1 and m = 3', '\\q where \\q = (2*cm) and \\c = 1 and \\m = 3'],
  ['1h30m where h = 2 and m = 3', '(1*\\h*30*\\m) where \\h = 2 and \\m = 3'],
  ['1h30m where h = 2', '(1*\\h*30*m) where \\h = 2'],
  ['1h30m', '(1*h)+(30*min)'],
  ['5 lx²', '5*(lx^2)'],
  ['nx²', 'n*(x^2)'],
  ['5-nx', '5-(n*x)'],
  ['(5)-(n*x)', '(5)-(n*x)'],
  ['2^lx', '2^lx'],
  ['2^km where k = 1', '(2^km) where \\k = 1'],
  ['2^k where k = 3', '(2^\\k) where \\k = 3'],
  ['6m /2 m/s', '(6*m)/((2*m)/s)'],
  ['6m/ 2 m/s', '(6*m)/((2*m)/s)'],
  ['6m/2/3 kg', '(6*m)/2/(3*kg)'],
  ['3m·s/2 kg', '(3*m)*s/(2*kg)'],
  ['max(1, 2) where m = 1 and a = 2 and x = 3', 'max(1, 2) where \\m = 1 and \\a = 2 and x = 3'],
  ['ln(5) where l = 1 and n = 2', 'ln(5) where \\l = 1 and \\n = 2'],
  ['2 × 3 m ± 1 m', '2*((3*m)±(1*m))'],
  ['abcdefabcdefabcdefabcdef where a=1, b=2, c=3, d=4, f=5', 'refused'], ['abcdf where a=1, b=2, c=3, d=4, f=5', '(\\a*\\b*\\c*\\d*\\f) where \\a = 1 and \\b = 2 and \\c = 3 and \\d = 4 and \\f = 5'],
  ['6 m/s · 1/2 s', '(6*m)/s*1/(2*s)'],
  ['3 m² x/2 kg', '(3*(m^2)*x)/(2*kg)'],
  ['x^2-mv where m = 2 and v = 3', '((x^2)-(\\m*\\v)) where \\m = 2 and \\v = 3'],
  ['2^3-mv^2 where m = 2 and v = 3', '((2^3)-(\\m*(\\v^2))) where \\m = 2 and \\v = 3'],
  ['−mv where m = 2 and v = 3', '(-(\\m*\\v)) where \\m = 2 and \\v = 3']
]));
test('GV09 a name of the user\'s followed by a digit, letters that all are the user\'s, a function of the user\'s', () => {
  useDefined(() => ['g', 't1', 'T0', 'ab', 'cost', 'k', 'h'], (n) => n === 'mn');
  all([
  ['at12 where a = 3', 'refused'],
  ['gk + a where a = 2', '((g__v*k)+\\a) where \\a = 2'],
  ['1h30m', '1*h__v*30*m'],
  ['mn(3) where m = 1 and n = 2', 'mn(3) where \\m = 1 and \\n = 2'],
  ['mn + 1 where m = 1 and n = 2', '((\\m*\\n)+1) where \\m = 1 and \\n = 2'],
  ['t1', 't1'],
  ['T0a where a = 2', '(T0*\\a) where \\a = 2'],
  ['q where q = 3 k and k = 2', '\\q where \\q = (3*k) and k = 2'],
  ['ag² where a = 2', '(\\a*(g__v^2)) where \\a = 2']
  ]);
  useDefined(null);
});
test('GV10 each letter keeps its place in the text (the drawing and the caret go by it)', () => {
  const places = (t: string): string => { const n = parse(t), out: string[] = []; (function walk(x: unknown): void { if (!x || typeof x !== 'object') return; const q = x as { k?: string; name?: string; a?: number; b?: number }; if (q.k === 'name') out.push(q.name + t.slice(q.a, q.b)); Object.values(x).forEach(walk); })(n); return out.join(' '); };
  assert.equal(places('2abd where a = 1, b = 2, d = 3'), 'aa bb dd aa bb dd');
  assert.equal(places('1h30m where h = 2 and m = 3'), 'hh mm hh mm');
  assert.equal(places('5ny + mv² where n = 2 and v = 3'), 'nn yy mm vv nn vv');
});
// (2.3.0, NG-240) a percentage goes over 10^2: the same value, and its exact form is shown
test('GV11 a divisor with its unit, beside spaces or none; to after them', () => all([
  ['6 m / x m/s', '(6*m)/((x*m)/s)'],
  ['6 m / π m/s', '(6*m)/((pi*m)/s)'],
  ['6 m / a m/s', '(6*m)/(a*m)/s'],
  ['6 /2 m/s', '6/((2*m)/s)'],
  ['6/ 2 m/s', '6/((2*m)/s)'],
  ['x /2 m/s', 'x/((2*m)/s)'],
  ['6/2 m/s', '((6/2)*m)/s'],
  ['3m(4)/2 kg', '(3*m*(4))/(2*kg)'],
  ['2×3!%', '2*((3!)/(10^2))'],
  ['4 × 6 m/2 s ± 1 s', '4*(6*m)/((2*s)±(1*s))'],
  ['ab to cm where a = 2 m and b = 3 and c = 1 and m = 1', '(\\a*\\b) where \\a = (2*m) and \\b = 3 and \\c = 1 and \\m = 1 to cm'],
  ['ma to N where m = 2 kg and a = 3 m/s²', '(\\m*\\a) where \\m = (2*kg) and \\a = ((3*m)/(s^2)) to N'],
  ['a²b^c where a = 1 and b = 2 and c = 3', '((\\a^2)*(\\b^\\c)) where \\a = 1 and \\b = 2 and \\c = 3']
]));
test('GV12 f(n) := sum(k², k, 1, n): the n is the end of the sum, not its variable (NG-555)', () => {
  const O: Record<string, string> = { sn: 'sum(k^2, k, 1, n)', pn: 'product(k, k, 1, n)', in: 'integrate(t^2, t, 0, n)', ln: 'limit(t^2, t, n)', kn: 'sum(k n, k, 1, n)', en: 'sum(k^2, 1, n, k)', on: 'sum(n, n, 1, 3)' };
  useDefined(null, (f) => f in O, (f) => (f in O ? { sig: f + '(n)', expr: O[f] } : null));
  try {
    all([['sn(3)', '(sum(\\k^2, 1, 3, \\k))'], ['pn(4)', '(product(\\k, 1, 4, \\k))'], ['in(2)', '(integrate(\\t^2, 0, 2, \\t))'], ['kn(3)', '(sum(\\k*(3), 1, 3, \\k))'], ['en(3)', '(sum(\\k^2, 1, 3, \\k))'], ['on(5)', '(sum(\\n, 1, 3, \\n))']]);
  } finally { useDefined(null); }
});
test('GV13 letters of the user\'s own spelled as a unit: their product, but the unit right after a number or × (NG-554)', () => {
  useDefined(() => ['d', 'c', 'P', 'a', 'f', 't', 'dB']);
  try {
    all([['dd', 'd__v*d__v'], ['cd²', 'c__v*(d__v^2)'], ['1 + Pa', '1+(P__v*a__v)'], ['x cc', 'x*c__v*c__v'], ['ft where x = 2', '(f*t__v) where x = 2'], ['5 Pa', '5*Pa'], ['6ft', '6*ft'], ['5*Pa', '5*Pa'], ['(10^3)*Pa', '(10^3)*Pa'], ['10^3 Pa', '(10^3)*Pa'], ['Pa/5 cd', '((P__v*a__v)/5)*cd'], ['ha', 'ha'], ['dB', 'dB__v'], ['c', 'c__v'], ['cd = 5', 'cd__v = 5']]);
  } finally { useDefined(null); }
});
test('GV14 a name and a letter of it, both given (NG-557)', () => all([
  ['kx^2 + x where x = 4, kx = 5', '(("kx"^2)+x) where x = 4 and "kx" = 5'], ['at where t = 3 and at = 5', '"at" where \\t = 3 and "at" = 5'], ['f(x, kx) := kx + x', 'f(x, "kx") := "kx"+x'], ['f(m, mg) := mg/m', 'f(\\m, "mg") := "mg"/\\m'], ['pV where p = 1, V = 2, pV = 7', '"pV" where \\p = 1 and \\V = 2 and "pV" = 7'], ['pV = 2 where p = 1 and V = 2', '((\\p*\\V) = 2) where \\p = 1 and \\V = 2'], ['f(kx, x) := 2kx x', 'f("kx", x) := 2*"kx"*x']
]));
test('a unit of an answer whose long name is the user\'s too keeps apart from it (ChatGPT 12-30: byte := 5, and #n of 10584000 byte was × 5)', () => {
  useDefined(() => ['byte', 'bit', 'm', 'meter', 's', 'ft', 'foot', 'g', 'gram', 'grams']);
  for (const [t, want] of [['10584000 byte', '10584000 bytes'], ['3 bit', '3 bits'], ['5 m', '5 meters'], ['2 s', '2 second'], ['6 ft', '6 feet'], ['4 kB', '4 kB'], ['1 g', '1 (kilogram/1000)']] as const) assert.equal(unitsKept(t), want, t); // (g, gram and grams all given: by the kilogram; until 2.6.0, L06, "1 gram", 1 × the user's gram)
  useDefined(null);
  assert.equal(unitsKept('10584000 byte'), '10584000 byte');
});
