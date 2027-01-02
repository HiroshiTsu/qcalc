import test from 'node:test';
import assert from 'node:assert/strict';
import { digitSpaces, numberAtEnd } from '../src/digits.ts';
import { fractionTop, lastNumber } from '../src/typed.ts';

const NF = [{ dec: '.', group: ',' }, { dec: ',', group: '.' }] as const;
// one table for all that ask where a number begins and ends (2.6.0): the text; what ÷ held takes, from there to its end (''); the last number chosen ('' none); what is said of its spaces, as it would be joined ('' nothing)
const TABLE: readonly (readonly [string, string, string, string])[] = [
  ['1 234 567.891 2', '1 234 567.891 2', '1 234 567.891 2', ''], ['3+1,234.5', '1,234.5', '1,234.5', ''], ['.5', '.5', '.5', ''], ['5.', '5.', '5.', ''], ['1.2E−5', '1.2E−5', '1.2E−5', ''],
  // (the reader joins them, and they are not written as numbers are: said)
  ['2514 840', '2514 840', '2514 840', '2514840'], ['0.12 345', '0.12 345', '0.12 345', '0.12345'],
  // (the reader does not)
  ['12 3456', '', '', '123456'], ['0.12 3456', '', '', '0.123456'], ['12 34', '', '', '1234'], ['1.5 2', '1.5 2', '1.5 2', '1.52'], ['1 2 3', '', '', '123'],
  // (a part of something else)
  ['x2', '', '', ''], ['x2 345', '', '', ''], ['#12', '#12', '', ''], ['#1 234', '234', '234', ''], ['12:30', '', '', ''], ['2²3', '', '', ''], ["5'3", '', '', ''],
  // (the row of a matrix parts two elements with a space, but for one with commas and in a bracket of its own; a narrow space joins everywhere)
  ['[1 234', '234', '234', ''], ['[1, 2 345', '2 345', '2 345', ''], ['[1 max(2 345', '2 345', '2 345', ''], ['[1\u202f234', '1\u202f234', '1\u202f234', ''], ['[234 .5, 7]+1', '1', '1', '234.5'],
  ['max(900,500', '500', '500', ''], ['1234,567', '', '', ''], ['1,234,567', '1,234,567', '1,234,567', ''], ['', '', '', ''], ['3+', '', '', ''],
];
test('one table: what a fraction takes, the last number and what is said of spaces agree on where a number begins and ends', () => {
  for (const [t, top, last, said] of TABLE) {
    const f = fractionTop(t), l = lastNumber(t), s = digitSpaces(t, NF[0]);
    assert.deepEqual([f ? t.slice(f.from) : '', l ? t.slice(...l) : '', s ? s.joined : ''], [top, last, said], t);
  }
  for (const [t, top, last, said] of [['1.234.567,891 2', '1.234.567,891 2', '1.234.567,891 2', ''], ['1 234,5', '1 234,5', '1 234,5', ''], ['1.234 567,8', '1.234 567,8', '1.234 567,8', '1234567,8'], ['max(1; 2,5', '2,5', '2,5', ''], ['2514 840,5', '2514 840,5', '2514 840,5', '2514840,5']] as const) {
    const f = fractionTop(t, true), l = lastNumber(t, true), s = digitSpaces(t, NF[1]);
    assert.deepEqual([f ? t.slice(f.from) : '', l ? t.slice(...l) : '', s ? s.joined : ''], [top, last, said], t);
  }
});
test('a number with nothing to say of its spaces is one to its end, and one that is none is said to be none', () => {
  let seed = 5, whole = 0, none = 0;
  const rnd = (n: number): number => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return (seed >> 8) % n; }, digits = (n: number): string => Array.from({ length: n }, () => String(rnd(10))).join('');
  for (let i = 0; i < 20000; i++) {
    const comma = rnd(2) === 1, gap = [' ', ' ', ' ', '\u00a0', '  '][rnd(5)]!;
    let t = digits(1 + rnd(4));
    for (let k = rnd(3); k > 0; k--) t += gap + digits(rnd(4) ? 3 : 1 + rnd(4));
    if (rnd(2)) { t += (comma ? ',' : '.') + digits(1 + rnd(4)); for (let k = rnd(3); k > 0; k--) t += gap + digits(1 + rnd(4)); }
    const a = numberAtEnd(t, comma), said = digitSpaces(t, NF[comma ? 1 : 0]);
    if (!said) { whole++; assert.equal(a, 0, t); }
    if (a !== 0) { none++; assert.ok(said, t); assert.equal(a, -1, t); } // (never a part of it)
  }
  assert.ok(whole > 3000 && none > 3000, whole + ' ' + none);
});
