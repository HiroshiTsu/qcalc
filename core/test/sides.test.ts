// What stands on each side of a sign, and what "where" gives a name, is read as it is alone (2.3.2, fix/more-3j-232: DF-2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pairOf, phraseExpr } from '../src/phrases.ts';
import { bySides, inBrackets } from '../src/sides.ts';
import { parse, UNREAD } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k + ' ' + (n.k === 'refused' ? n.why : '') : String(forEngine(n)); };
const read = (t: string): string => { const n = parse(t); return n.k === 'refused' ? phraseExpr(t, (x) => (parse(x).k === 'refused' ? '' : x)) || t : t; };
const sides = (t: string): string => bySides(t, read);

test('DF10 words are read on each side of the sign, and in what where gives', () => {
  for (const [t, want] of [['half of x = 10', '(x) ÷ 2 = 10'], ['10 = half of x', '10 = (x) ÷ 2'], ['20% off x = 80', '(x) − 20% = 80'], ['half of 10 = 5', '(10) ÷ 2 = 5'], ['x > half of 10', 'x > (10) ÷ 2'], ['twice x + 1 ≤ 9', '(x) × 2 + 1 ≤ 9'],
    ['x + y = half of 10 and x - y = twice 2', 'x + y = (10) ÷ 2 and x - y = (2) × 2'], ['2 x where x = half of 10', '2 x where x = (10) ÷ 2'], ['x + y where x = half of 10 and y = twice 3', 'x + y where x = (10) ÷ 2 and y = (3) × 2'],
    ['x + 3 equals 11', 'x + 3 = 11'], ['x + 3 is equal to 11', 'x + 3 = 11'], ['x + 3イコール11', 'x + 3 = 11']] as const) assert.equal(sides(t), want, t);
  // (nothing to read, in brackets, in a text, a name that is a word)
  for (const t of ['x + 3 = 11', 'x = 5', 'solve(half of x = 10)', '"half of x = 10"', '5 + 3', 'where is it', '2x where x = 3']) assert.equal(sides(t), t, t);
  assert.equal(bySides('2 ten where ten = 5', (t) => t.replace(/ten/g, '10')), '2 ten where ten = 5');
});
test('DF11 a conversion before the sign is one of the answer; of two amounts that are compared there is none', () => {
  for (const [t, want] of [['5 ft in cm = x', '5 ft = x to cm'], ['5 ft to cm = x', '5 ft = x to cm'], ['x to cm = 5 ft', 'x = 5 ft to cm'], ['x in cm = 5 ft', 'x = 5 ft to cm'], ['5 ft = x in cm', '5 ft = x to cm'], ['100 F to C = x', '100°F = x to °C'], ['x + 5 ft in cm = 2 m', 'x+5 ft = 2 m to cm'],
    ['5 ft in cm = 152.4 cm', '5 ft = 152.4 cm'], ['5 ft in cm > 150 cm', '5 ft > 150 cm'], ['x ft in cm = 30 cm', 'x ft = 30 cm'], ['5 ft in cm < x', '5 ft < x to cm'], ['5 ft in cm = x where y = 2', '5 ft = x to cm where y = 2']] as const) assert.equal(sides(t).replace(/ {2,}/g, ' '), want, t);
  assert.equal(sides('5 in = x cm'), '5 in = x cm'); assert.equal(sides('x in = 5 cm'), 'x in = 5 cm'); // (inches)
});
test('DF12 "in" is "to" in each place that has a value of its own', () => {
  for (const [t, want] of [['x > 5 ft in cm', '(x > (5*ft)) to cm'], ['x = 5 ft in cm where y = 2', '(x = (5*ft)) where y = 2 to cm'], ['x where x = 5 ft in cm', 'x where x = (5*ft) to cm'], ['x where x = 100 F to C', 'x where x = (100*°F) to °C'], ['x where x = 90 m in h', 'x where x = (90*min) to h'],
    ['x + 5 ft in cm', '(x+(5*ft)) to cm'], ['x ft in cm', '(x*ft) to cm'], ['√(9 m²) in cm', 'sqrt(9*(m^2)) to cm'], ['5 kg in cm', '5*kg*in*cm'], ['5 in × 3 in', '(5*in)*(3*in)']] as const) assert.equal(sent(t), want, t);
  // (in brackets, and before + 3 cm, a conversion is refused, as "to" is: it was a volume, without a word)
  for (const t of ['(5 ft in cm) × 2', 'round(5 ft in cm)', '[5 ft in cm, 3 m]', '√(9 m² in cm²)', '(100 usd in eur) + 5 eur']) assert.equal(sent(t), 'refused unread', t);
  assert.equal(sent('5 ft in cm + 3 cm'), '(5*ft) to cm + 3 cm');
});
test('DF13 what where gives: hours, turns, the letter of a derivative, °C below the line, and what is asked about', () => {
  for (const [t, want] of [['x where x = 1:30:00 to s', '(1+(30/60)+(00/3600))*h to s'], ['x/2 where x = 1:30 to min', '(((1+(30/60)))/2)*h to min'], ['x where x = 50 Hz to rpm', '((50*Hz)*rev) to rpm'], ['x where x = 3000 rpm to Hz', '(3000*(1/min)) to Hz'],
    ['x where x = diff(2t)', String.raw`x where x = diff(2*\t, \t)`], ['x where x = 5 m/s × 2 t', 'x where x = ((5*m)/s*(2*t))'], ['x where x = 10 K/W + 1 °C/W', 'x where x = (((10*K)/W)+((1*kelvin)/W))']] as const) assert.equal(sent(t), want, t);
  for (const t of ['x where x = 9 to cm', '5 d 30 m > 7 d', '5 d 30 m = x', '6 − 2 per 4 > 7']) assert.equal(sent(t), 'refused bars', t);
  // (to is of the whole of it: what the name of the answer is given is looked at, and not the last one)
  assert.equal(sent('x m where x = 9 to cm'), '(x*m) where x = 9 to cm'); assert.equal(sent('x where x = 2 m and y = 1 to cm'), 'x where x = (2*m) and y = 1 to cm'); assert.equal(sent('x/2 where x = 1:30 and y = 2 to min'), '(((1+(30/60)))/2)*h to min');
});
test('DF14 a saying before its amount is of the first term after it; one after a sum is not read', () => {
  for (const [t, want] of [['twice 3 + 1', '(3) × 2 + 1'], ['twice (3 + 1)', '((3 + 1)) × 2'], ['half of 10 - 3', '(10) ÷ 2 − 3'], ['20% off 100 - 5', '(100) − 20% − 5'], ['twice 3 plus 1', '(3) × 2 + 1'], ['5 + twice 3', '5 + (3) × 2'], ['twice 3 + twice 4', '(3) × 2 + (4) × 2'],
    ['5 + 20% off 100', '5 + ((100) − 20%)'], ['diskon 20% dari 100 + 5', '(100) − 20% + 5'], ['half of 5 ft in cm', '((5 ft) ÷ 2) to cm'], ['twice 10 to hex', '((10) × 2) to hex']] as const) assert.equal(read(t), want, t);
  // (of all of them, or of the last one? a sum is asked for in brackets, DW-3)
  for (const t of ['$80 + $20 split 4 ways', '3 + 1 doubled', '5 − half of 16+6']) assert.equal(read(t), t);
  // (what is of one value is read of one: cube root of 10 - 2 was 2, factorial of 3 + 1 24, where cube root of 8 + 1 is 3)
  for (const t of ['cube root of 10 - 2', 'factorial of 3 + 1', '4th root of 16 + 1', 'absolute value of 3 - 5', 'square of 3 × 2']) { const r = read(t); assert.ok(r === t || r.includes('ʼʼ'), t + ' → ' + r); } // (asked about, by the two readings of ofOne in phrases.ts)
  assert.equal(read('cube root of (10 - 2)'), 'cbrt(((10 - 2)))'); assert.equal(read('4th root of 16'), 'root(16, 4)');
});
test('DF15 the words in brackets, each value alone; and what is asked about alone is asked about beside other terms', () => {
  const inside = (t: string): string => inBrackets(t, read), ask = (t: string): string => pairOf(t, t) || read(t);
  for (const [t, want] of [['2 × (half of 8)', '2 × ((8) ÷ 2)'], ['max(twice 5, 3)', 'max((5) × 2, 3)'], ['2 × (3 + 1)', '2 × (3 + 1)'], ['2 × (half of 8', '2 × ((8) ÷ 2'], ['"(half of 8)" + (half of 8)', '"(half of 8)" + ((8) ÷ 2)'], ['sin(30 °)', 'sin(30 °)']] as const) assert.equal(inside(t), want, t);
  for (const t of ['5 EUR 5 + 1', '1 + 5 EUR 5', '5 EUR 5 = x', 'x where x = 5 EUR 5']) assert.equal(bySides(t, ask), '5 EUR 5' + UNREAD + UNREAD, t);
  assert.equal(inBrackets('2 × (5 EUR 5)', ask), '5 EUR 5' + UNREAD + UNREAD); assert.equal(bySides('5 EUR × 5 + 1', ask), '5 EUR × 5 + 1');
});
