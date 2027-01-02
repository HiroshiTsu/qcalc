import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { fractionTop, lastNumber, sameText } from '../src/typed.ts';

const made = (t: string, comma = false): string => { const r = fractionTop(t, comma); return r ? t.slice(0, r.from) + r.text + '/(□)' : t + '|'; };
test('FT-1 a fraction made after a number takes it as its upper part: the value that ÷ divides', () => {
  for (const [t, to] of [['12', '(12)/(□)'], ['6 × 12', '6 × (12)/(□)'], ['3+4.5', '3+(4.5)/(□)'], ['−12', '−(12)/(□)'], ['1,234.5', '(1,234.5)/(□)'], ['1 234.5', '(1 234.5)/(□)'], ['1.2E−5', '(1.2E−5)/(□)'], ['12 ', '(12)/(□)'], ['#12', '(#12)/(□)'],
    ['5!', '(5!)/(□)'], ['3²', '(3²)/(□)'], ['2^3', '(2^3)/(□)'], ['x^2', '(x^2)/(□)'], ['3x^2', '3(x^2)/(□)'], ['max(1,5', 'max(1,(5)/(□)'], ['.5', '(.5)/(□)'],
    // (2.6.0, L10: 0xF is a value, and 0xF 12 is 0xF12 to the engine. Until then 0xF made two empty boxes, which divide nothing, and 0xF 12 gave 0xF (12)/(□))
    ['0xF', '(0xF)/(□)'], ['0xF 12', '(0xF 12)/(□)'], ['5+0b1010 1010', '5+(0b1010 1010)/(□)'], ['0x10b1', '(0x10b1)/(□)'], ['0xA.8', '(0xA.8)/(□)'], ['max(0xA,5', 'max(0xA,(5)/(□)'], ['x0b1+12', 'x0b1+(12)/(□)']] as const) assert.equal(made(t), to, t);
  for (const [t, to] of [['2,5', '(2,5)/(□)'], ['1.234,5', '(1.234,5)/(□)'], ['0xA,8', '(0xA,8)/(□)'], ['max(1; 2,5', 'max(1; (2,5)/(□)']] as const) assert.equal(made(t, true), to, t);
});
test('FT-2 the last brackets, with the function or the root before them', () => {
  for (const [t, to] of [['(1+2)', '(1+2)/(□)'], ['2(1+2)', '2(1+2)/(□)'], ['5+sin(30)', '5+(sin(30))/(□)'], ['√(2)', '(√(2))/(□)'], ['(1+2)(3+4)', '(1+2)(3+4)/(□)'], ['(1+2)^2', '((1+2)^2)/(□)'], ['(1)^(2)', '((1)^(2))/(□)'], ['(1)/(2)', '(1)/(2)/(□)']] as const) assert.equal(made(t), to, t);
});
test('FT-3 nothing before it to take: as before', () => {
  for (const t of ['', '5+', '(', 'x', '12 km', 'x2', '50%', '2^−3', '5°', "5'3", '3)', '12:30']) assert.equal(made(t), t + '|', t);
});
test('FT-4 the last number, chosen with one tap', () => {
  const of = (t: string, comma = false): string => { const r = lastNumber(t, comma); return r ? t.slice(0, r[0]) + '[' + t.slice(...r) + ']' + t.slice(r[1]) : ''; };
  for (const [t, to] of [['12 + 345678', '12 + [345678]'], ['5 − −1234', '5 − −[1234]'], ['3 × 1.2E5', '3 × [1.2E5]'], ['3 × 1.2E−5', '3 × [1.2E−5]'], ['2 + 5 km', '2 + [5] km'], ['2 + 50 km/h', '2 + [50] km/h'], ['2 + 9.8 m/s²', '2 + [9.8] m/s²'], ['100 + 15%', '100 + [15]%'], ['1 + 1,234.5', '1 + [1,234.5]'],
    ['max(1,500', 'max(1,[500]'], ['max(900,500', 'max(900,[500]'], ['(1,500', '(1,[500]'], ['1,500', '[1,500]'], ['3 Ω', '[3] Ω'], ['3 kΩ', '[3] kΩ'], ['2 m³', '[2] m³'], ['4 N·m', '[4] N·m'], ['max(12,55', 'max(12,[55]'], ['sin(30°', 'sin([30]°'], ['20 °C', '[20] °C']] as const) assert.equal(of(t), to, t);
  assert.equal(of('1 + 1.234,5', true), '1 + [1.234,5]');
  for (const t of ['', '12 +', 'x2', '#12', '0xF', '0xF 12', '(3)', 'x', "5'3", '3 x', 'pi', '12:30', '2²']) assert.equal(of(t), '', t);
});
test('the number at the end of a long text is looked for once (rc67-1: 250 ms at 16,000 digits before a sign)', () => {
  const run = '7'.repeat(200000), t = performance.now();
  for (const x of [run + 'x', run + '%x', run + ')', '1,'.repeat(50000) + 'x', '123 '.repeat(50000) + 'x', run + 'e', '123 '.repeat(50000) + '123', '0.' + '123 '.repeat(50000) + '1', '[' + '1 '.repeat(100000) + '2', '1+' + ' '.repeat(100000) + '1 kg', 'k'.repeat(100000) + '5', '3 ' + 'k'.repeat(100000)]) { lastNumber(x); fractionTop(x); }
  assert.ok(performance.now() - t < 1500, String(performance.now() - t));
  assert.deepEqual([lastNumber('2514 840'), lastNumber('1234,567'), lastNumber('max(12, 345 678'), lastNumber('.5'), lastNumber('3+.')], [[0, 8], null, [8, 15], [0, 2], null]); // (2514 840 is 2514840 for the engine too)
});
test('digits in groups after the point, as an answer has them, are of the number (ChatGPT 12-30: 0.123 456 with ÷ held was 0.(123 456)/(2), which is 0)', () => {
  for (const [t, to] of [['0.123 456', '(0.123 456)/(□)'], ['3+1 234.567 891', '3+(1 234.567 891)/(□)'], ['0.123\u202f456\u202f7', '(0.123\u202f456\u202f7)/(□)'], ['2514 840', '(2514 840)/(□)'], ['1.2 345E−5', '(1.2 345E−5)/(□)'], ['[1 234', '[1 (234)/(□)'], ['max(900,500', 'max(900,(500)/(□)'], ['[1 max(2 345', '[1 max((2 345)/(□)'], ['[1, 2 345', '[1, (2 345)/(□)'], ['[1, 2; 3 456', '[1, 2; 3 (456)/(□)'], ['[1 (2, 3) 4 567', '[1 (2, 3) 4 (567)/(□)'], ['#2 345', '#2 (345)/(□)']] as const) assert.equal(made(t), to, t);
  assert.equal(made('1.234,567 8', true), '(1.234,567 8)/(□)');
  for (const t of ['12 3456', '0.12 3456', '12 34', 'x2 345']) assert.deepEqual([made(t), lastNumber(t)], [t + '|', null], t); // (no number for the reader: nothing is taken, and never a part of it)
});
test('what goes on top is always what ÷ divides: the reader reads both the same', () => {
  let seed = 7, taken = 0;
  const rnd = (n: number): number => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; }, pick = (l: readonly string[]): string => l[rnd(l.length)]!, digits = (n: number): string => Array.from({ length: n }, () => String(rnd(10))).join('');
  for (let i = 0; i < 6000; i++) {
    const gap = (): string => pick([' ', ' ', '\u202f', '\u00a0', '\u2009', '  ']);
    let n = String(1 + rnd(9)) + digits(rnd(4));
    for (let k = rnd(3); k > 0; k--) n += gap() + digits(pick(['3', '3', '3', '2', '4']) === '3' ? 3 : 2 + rnd(3));
    if (rnd(2)) { n += '.' + digits(rnd(5)); if (/\d$/.test(n)) for (let k = rnd(3); k > 0; k--) n += gap() + digits(1 + rnd(4)); }
    const [open, shut] = pick(['|', '|', '3,456 + |', 'max(900,|)', '3+|', '2 × |', '5 − |', '(4+|)', '[1, |]', '[1 |]', '[1, 2; 3 |]', '[1 2; 3, |]', 'max(1, |)', 'x2 |', 'x^|', '√(|)', '#1 + |']).split('|') as [string, string], t = open + n + pick(['', '', '', '²', '!', '^2']), r = fractionTop(t);
    if (!r) continue;
    taken++;
    const plain = t + '/(7)' + shut, put = t.slice(0, r.from) + r.text + '/(7)' + shut;
    const no = (x: string): boolean => /^(?:other|refused)$/.test(parse(x).k);
    assert.ok(no(plain) ? no(put) : sameText(plain, put), JSON.stringify([plain, put])); // (what the reader refuses is not made readable, as another value)
  }
  assert.ok(taken > 3000, String(taken));
});
