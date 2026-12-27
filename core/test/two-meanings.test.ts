// (2.3.2, fix/more-2c-231) Signs and short words with two meanings, % ' " ° m C, beside numbers and units: the meant one, or asked, never another value without a word.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const read = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.first + ' | ' + n.second : n.k === 'other' ? 'other' : String(forEngine(n)); };
const all = (o: Record<string, string>): void => { for (const [t, w] of Object.entries(o)) assert.equal(read(t), w, t); };

test('TM01 % before an amount with a unit is per cent; on its number with a space after it, per cent or the remainder is asked; 10%3 and 10 % 3 stay the remainder', () => {
  all({ '10% €200': '(10/(10^2))*€*200', '5% 3 m': '(5/(10^2))*3*m', '10% 200 g': '(10/(10^2))*200*g', '15%1000¥': '(15/(10^2))*1000*¥', '10% 200 dollars': '(10/(10^2))*200*dollars', '100 m + 5 % m': '(100*m)+((5/(10^2))*m)',
    '10% 200': '10% × 200 | 10 mod 200', '2 + 5% 3': '5% × 3 | 5 mod 3', '10% 5%': '10% × 5% | 10 mod 5%', '10% x': '10% × x | 10 mod x', '10% (200 + 3)': '10% × … | 10 mod …', '10% 2²': '10% × … | 10 mod …', '10% √4': '10% × … | 10 mod …',
    '10%3': 'rem(10, 3)', '10 % 3': 'rem(10, 3)', '10 %3': 'rem(10, 3)', '(10)%3': 'rem((10), 3)', '5 m % 3 m': 'rem((5*m), 3*m)', '10% of 200': '(10/(10^2))*200', '10% - 3': '(10/(10^2))-3', '10% × 3': '(10/(10^2))*3' });
});
test('TM02 5°30 is 5°30′ as 5\'6 is 5′6″; 5° 30 is asked', () => {
  all({ '5°30': '((5*deg)+(30*arcmin))', "5°30'20": '((5*deg)+(30*arcmin)+(20*arcsec))', 'sin 5°30': 'sin((5*deg)+(30*arcmin))', '5°30 to rad': '((5*deg)+(30*arcmin)) to rad', '5° 30': '5°30′ | 5° × 30', '5° × 30': '(5*deg)*30', '5°90': '(5*deg)*90' });
});
test('TM03 the smaller unit left out is asked for kilometres, kilograms, tonnes, litres, days and yards too; so are minutes written m, and 5€50', () => {
  all({ '5 km 300': '5 km 300 m | 5 km × 300', '2 kg 500': '2 kg 500 g | 2 kg × 500', '1 t 500': '1 t 500 kg | 1 t × 500', '2 L 500': '2 L 500 mL | 2 L × 500', '2 d 3': '2 d 3 h | 2 d × 3', '5 yd 2': '5 yd 2 ft | 5 yd × 2',
    '2 m 30 s': '2 min 30 s | 2 m × 30 s', '5€50': '5.50 € | 5 € × 50', '5 km 3': '5*km*3', '2 d 30': '2*d*30', '5 m 2': '5*m*2', '5 m 30 s²': '5*m*30*(s^2)', '1 h 2 m 30 s': '(1*h)+(2*min)+(30*s)', '5 €20': '5*€*20' });
});
test('TM04 two \' are the sign of the inches, a sign may stand after a space, and x between two lengths is ×', () => {
  all({ "5''": '5*in', "5'3''": '((5*ft)+(3*in))', '5′′': '5*in', "(2+1)''": '(2+1)*in', '3 " + 4 "': '(3*in)+(4*in)', "5 ' 6 \"": '((5*ft)+(6*in))', '6"x4"': '(6*in)*(4*in)', "2' x 4'": '(2*ft)*(4*ft)', '2 m x 3 m': '(2*m)*(3*m)' });
  for (const t of ['len("a b")', 'concatenate("3 ", "4")', '1/3 "≈ 0.333"', '3 " abc"', '"3 " + 4']) assert.ok(read(t).includes('"'), t); // (texts stay texts)
});
test('TM05 after hours \' and " are minutes and seconds; °K is K, C° and F° are °C and °F; "in" between two angles is "to"', () => {
  all({ "1 h 30'": '(1*h)+(30*min)', "2h30'": '(2*h)+(30*min)', '2 h 30\' 15"': '(2*h)+(30*min)+(15*s)', '5 °K': '5*K', '30 C°': '30*°C', '30 C° to F': '(30*°C) to °F', '68 F°': '68*°F', '90° in rad': '(90*deg) to rad', '12° in': '(12*deg)*in' });
  all({ '90 m in h': '(90*min) to h', '90 m to h': '(90*min) to h', '1.5 m in s': '(1.5*min) to s', '90 m in ft': '(90*m) to ft', '90 m': '90*m', "5 min 30'": "5 min 30 s | 5 min × 30 ft", '5 min 30 s': '(5*min)+(30*s)', "5 min × 30'": '(5*min)*(30*ft)' });
  all({ '20 C to F': '(20*°C) to °F', '20 C in F': '(20*°C) to °F', '-40 F in C': '((-40)*°F) to °C', '20 C to K': '(20*°C) to K', '5 km in %': '(5*km) to %', '5 C to mC': '(5*C) to mC', '20 C': '20*C' });
});
test('TM07 after an amount of money B and T are 10⁹ and 10¹², not bytes and teslas; m, months and minutes are asked', () => {
  all({ '$5B': '$*5e9', '$1.5B / 300': '($*1.5e9)/300', '$2T': '$*2e12', '5 B': '5*B', '€5m': '€5M | €5 × m', '5 d 30 m': '5 d 30 min | 5 d × 30 m', '2 years 6 m': '2 years 6 months | 2 years × 6 m', '5 d 12 h 30 m': '(5*d)+(12*h)+(30*min)' });
});
// What a quantity means does not depend on the sign it is written with, on the space before the sign, or on what stands beside it
test('TM06 a sign and its word are read alike in every place (at random, the same each time)', () => {
  let seed = 20261228;
  const rnd = (n: number): number => { seed = (seed * 48271) % 2147483647; return seed % n; }, pick = <T>(a: readonly T[]): T => a[rnd(a.length)];
  const TWIN: readonly (readonly [string, string])[] = [['"', 'in'], ["'", 'ft'], ['″', 'in'], ['′', 'ft'], ["''", 'in'], ['°', 'deg'], ['%', '×0.01'], ['‰', '×0.001']];
  const PLACES = ['A + 1', '1 - A', 'A × 3', '3 × A', '3×A', '(A)²', 'sqrt(A)', '-A', 'max(A, 2)', '(A)', 'A / 7', 'A = 5', 'A × B', 'A + B', 'A+B', 'A - B', '(A)(B)', '2 × (A + B)', 'A·B'];
  const plain = (s: string): string => s.replace(/×0\.01(?!\d)/g, '%').replace(/×0\.001/g, '‰');
  let n = 0;
  for (let i = 0; i < 4000; i++) {
    const p = pick(PLACES), a = pick(TWIN), b = pick(TWIN), x = pick(['5', '2.5', '12', '(2+1)']), y = pick(['3', '0.5', '30']), gap = pick(['', ' ']);
    const put = (k: 0 | 1, g: string): string => p.replace('A', () => x + (k && !a[1].startsWith('×') ? ' ' + a[1] : g + a[0])).replace('B', () => y + (k && !b[1].startsWith('×') ? ' ' + b[1] : g + b[0]));
    if (/[AB] [+-] B|A\+B/.test(p) && [a, b].some((q) => q[1] === 'deg') && a[1] !== b[1]) continue; // (90° − 30′: minutes of an angle, NG-69)
    const typed = put(0, gap), word = plain(put(1, '')), bare = (s: string): string => s.replace(/\((\d[\d.]*\*(?:in|ft|deg))\)/g, '$1');
    assert.equal(bare(read(typed)), bare(read(word)), typed + '   ' + word); n++;
  }
  assert.ok(n > 3000, String(n));
});
