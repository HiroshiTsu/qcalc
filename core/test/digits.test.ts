import test from 'node:test';
import assert from 'node:assert/strict';
import { digitSpaces, numberAround, numberAtEnd } from '../src/digits.ts';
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
// (the two tables below were written by the version before the tidying, 2.5.0: what each text gave there)
type Said = readonly [string, string, string, boolean] | null;
test('digits with spaces that are no number: as typed, as joined, and how to write them apart', () => {
  const DOT: readonly (readonly [string, Said])[] = [
    ["123 456",null], ["2 3/4",["2 3/4","23/4","2 + 3/4",true]], ["1 2 / 3 + 1",["1 2 / 3","12/3","1 + 2/3",true]], ["5 + 2 3 /4",["2 3 /4","23/4","2 + 3/4",true]],
    ["1 2 3/4",["1 2 3","123","1 × 2 × 3",false]], ["1 2",["1 2","12","1 × 2",false]], ["１ ２",["1 2","12","1 × 2",false]],
    ["1\u30002",["1 2","12","1 × 2",false]], ["1 234 5",["1 234 5","12345","1 234 × 5",false]], ["1 234.5 6",["1 234.5 6","1234.56","1 234.5 × 6",false]],
    ["0.5 0.5",["0.5 0.5","0.505","0.5 × 0.5",false]], ["1234 567.5",["1234 567.5","1234567.5","1234 × 567.5",false]], ["0.333 33 3",["0.333 33 3","0.333333","0.333 33 × 3",false]],
    ["0.333 333 3 4",["0.333 333 3 4","0.33333334","0.333 333 3 × 4",false]], ["1 2 3 4 5 6",["1 2 3 4 5 6","123456","1 × 2 × 3 × 4 × 5 × 6",false]], ["1 2 3 4 5 6 7",["1 2 3 4 5 6 7","1234567","1 × 2 × 3 × 4 × 5 × 6 × …",false]],
    ["1 2 3 4 5 6 7 8",["1 2 3 4 5 6 7 8","12345678","1 × 2 × 3 × 4 × 5 × 6 × …",false]], ["12345678901234567890123 1",["12345678901234567890123 1","123456789012345678901231","12345678901234567890123 × 1",false]], ["123456789012345678901234 1",["123456789012345678901234 1","1234567890123456789012341","123456789012345678901234 × 1",false]],
    ["1234567890123456789012345 1",["1234567890123456789012345 1","12345678901234567890123451","12345678901234567890… × 1",false]], ["12345678901234567890 1234567890123456789",["12345678901234567890 1234567890123456789","123456789012345678901234567890123456789","12345678901234567890 × 1234567890123456789",false]], ["12345678901234567890 12345678901234567890",["12345678901234567890 1234567890123456789…","1234567890123456789012345678901234567890","12345678901234567890 × 12345678901234567890",false]],
    ["1.2.3 4",["1.2.3 4","1.234","1.2.3 × 4",false]], ["1 2.3.4",["1 2.3.4","12.34","1 × 2.3.4",false]], ["1 234 5.6.7",["1 234 5.6.7","12345.67","1 234 × 5.6.7",false]],
    [".5 .5",[".5 .5",".55",".5 × .5",false]], ["x2 3",null], ["x 2 3",["2 3","23","2 × 3",false]],
    ["xsin^2 3",null], ["sin^2 30",null], ["sin ** 2 30",null],
    ["x^2 3",["2 3","23","2 × 3",false]], ["πsin^2 3",null], ["foo^2 3",["2 3","23","2 × 3",false]],
    ["log10^2 3",null], ["f2^2 3",["2 3","23","2 × 3",false]], ["\"1 2\" + 3 4",["3 4","34","3 × 4",false]],
    ["len(12 34)",null], ["bin(1010 1100)",null], ["0x12 34 56",null],
    ["#1 2",null], ["#1 2 3",["2 3","23","2 × 3",false]], ["#? 2 3",["2 3","23","2 × 3",false]],
    ["[1 2; 3 4]",null], ["[1 2, 3]",["1 2","12","1 × 2",false]], ["[1, 2 3; 4 5]",["2 3","23","2 × 3",false]],
    ["[7 4 [1, 2]]",null], ["[7 4 max(1, 4)]",null], ["[7 4 {1, 2}]",null],
    ["[(1, 2) 3, 4 5]",["4 5","45","4 × 5",false]], ["[1 2; 3 4",null], ["3 4 + [1 2",["3 4","34","3 × 4",false]],
    ["[[1 2, 3]; [4 5]]",null], ["ルート1 50",["1 50","150","1 × 50",false]], ["a1 2",null],
    ["1_2 3",null], ["1.5 2",["1.5 2","1.52","1.5 × 2",false]], ["12 34 + 5 6",["12 34","1234","12 × 34",false]],
    ["1 000 + 2 3",["2 3","23","2 × 3",false]], ["1000 000",["1000 000","1000000","1000 × 000",false]], ["1 000 000 00",["1 000 000 00","100000000","1 000 000 × 00",false]],
    ["0.12 345",["0.12 345","0.12345","0.12 × 345",false]], ["5 . 2 3",["2 3","23","2 × 3",false]],
  ], COMMA: readonly (readonly [string, Said])[] = [
    ["1,5 2",["1,5 2","1,52","1,5 × 2",false]], ["1.234 567,8",["1.234 567,8","1234567,8","1.234 × 567,8",false]], ["1.234 5",["1.234 5","12345","1.234 × 5",false]],
    ["1.234,5 6",["1.234,5 6","1234,56","1.234,5 × 6",false]], ["1.5 2",["5 2","52","5 × 2",false]], ["[1 2, 3]",null],
    ["12.345 678",["12.345 678","12345678","12.345 × 678",false]], ["2 3/4",["2 3/4","23/4","2 + 3/4",true]], ["1.234 567 8,9",["1.234 567 8,9","12345678,9","1.234 × 567 × 8,9",false]],
  ];
  for (const [table, nf] of [[DOT, NF[0]], [COMMA, NF[1]]] as const) for (const [t, want] of table) { const s = digitSpaces(t, nf); assert.deepEqual(s ? [s.typed, s.joined, s.write, s.frac] : null, want, t); }
});
test('where the last number and what a fraction takes begin, with the decimal point and with the comma (−1: none)', () => {
  const from = (r: readonly [number, number] | { readonly from: number } | null): number => (!r ? -1 : 'from' in r ? r.from : r[0]);
  for (const [t, ...want] of [
    ["3 5.",-1,-1,-1,-1],
    ["1 234.",0,0,-1,-1],
    ["12 3456.",-1,-1,-1,-1],
    ["1.5E3",0,0,-1,2],
    ["1.5E",-1,-1,-1,-1],
    ["12E3",0,0,0,0],
    ["x2E3",-1,-1,-1,-1],
    ["1 234E5",0,0,0,0],
    ["1E−5",0,0,0,0],
    ["5E+3",0,0,0,0],
    ["1..5",-1,3,-1,3],
    ["1.",0,0,-1,-1],
    [".",-1,-1,-1,-1],
    ["3+.5",2,2,-1,3],
    ["3..",-1,-1,-1,-1],
    ["0.123 4567",-1,-1,-1,-1],
    ["1 23 456",-1,-1,-1,-1],
    ["1 2345 678",-1,-1,-1,-1],
    ["x1 234",-1,-1,-1,-1],
    ["x 1 234",2,2,2,2],
    ["_1 234",-1,-1,-1,-1],
    ["#1 234 567",3,3,3,3],
    ["1,23",-1,2,0,0],
    ["12,345",0,0,0,0],
    ["1234,5",-1,5,0,0],
    ["1,234 567",0,0,0,0],
    ["1 234,567",2,2,0,0],
    ["12,345,678",0,0,-1,3],
    ["1,23,456",-1,2,-1,2],
    ["(1,234",3,3,1,1],
    ["[1,234",3,3,1,1],
    ["1,2345",-1,2,0,0],
    ["1,234.567 8",0,0,-1,-1],
    ["a5",-1,-1,-1,-1],
    ["5 ",0,0,0,0],
    ["5E3E2",-1,-1,-1,-1],
    ["[1 2",3,3,3,3],
    ["[1 2, 3 456",6,6,8,8],
    ["[1; 2, 3 456",7,7,7,7],
    ["[1, 2; 3 456",9,9,7,7],
    ["(1; 2 345",4,4,4,4],
    ["[(1, 2) 3 456",10,10,10,10],
    [")1 234",1,1,1,1],
    ["1\u202f23",0,0,0,0],
    ["12\u2009345\u202f6",0,0,0,0],
    ["1 \u202f234",0,0,0,0],
  ] as const) assert.deepEqual([from(lastNumber(t)), from(fractionTop(t)), from(lastNumber(t, true)), from(fractionTop(t, true))], want, t);
});

// (2.6.0, D-272, I2) the number that the caret is in or beside: "|" is the caret, what comes back is the number
test('the number around a place', () => {
  const at = (x: string, comma = false): string | null => { const p = x.indexOf('|'), s = x.slice(0, p) + x.slice(p + 1), r = numberAround(s, p, comma); return r && s.slice(r[0], r[1]); };
  for (const [x, want] of [['12+345|678', '345678'], ['|345678', '345678'], ['345678|', '345678'], ['1,2|34.5+3', '1,234.5'], ['1.2|E5', '1.2E5'], ['max(1|2, 34)', '12'], ['x2|', null], ['#1|2', null], ['12:3|0', null], ['0x1|F', null], ['1+|', null], ['', null]] as const) {
    assert.equal(x ? at(x) : numberAround('', 0, false), want, x);
  }
  assert.equal(at('1.2|34,5', true), '1.234,5');
  // (L61: what is no number is taken apart at its spaces, never between two digits: 12 3456 had 12 345, #0,100 the 1)
  for (const [x, want] of [['1|2 3400', '12'], ['1|2 3499', '12'], ['12 3|456', null], ['12 345|6', null], ['#0,1|00', null], ['#0,|100', null], ['0  |3459', null], ['|00 90 345 09 91 90 67800', '00'], ['1|.5', '1.5']] as const) assert.equal(at(x), want, x);
  assert.equal(at('|9.00', true), '9');
  // (a dozen pieces after the place at most)
  assert.equal(at('|906789 2 9 9 23456 0 9 2 0 90 9345 00'), '906789'); assert.equal(at('|906789 2 9 9 23456 0 9 2 0 90 9345 00 12'), null);
  const long = '7'.repeat(200000);
  assert.deepEqual(numberAround('1+' + long, 100000, false), [2, 200002]);
});
// (L61: the mutants of digits.ts that were left)
test('where the number at the end begins: none after a space, none when its groups are wrong, whatever stands before it', () => {
  for (const [t, comma, want] of [['2 ', false, -1], ['1 .5', false, 2], ['_x9 2', false, -1], [';0 2', false, -1], ['(12 3456', false, -1], ['(0.12 3456', false, -1], ['(12 3456.5', false, -1], [',2 1002', true, -1], [' 2 2,00', true, -1], ['(12 345', false, 1]] as const) assert.equal(numberAtEnd(t, comma), want, t);
});
test('the numbers of a run, each written with its groups: one with two points ends the one before it', () => {
  for (const [t, write] of [['9 1 234 5.6.7', '9 × 1 234 × 5.6.7'], ['9 1 234 567 8', '9 × 1 234 567 × 8'], ['12 3 1.25', '12 × 3 × 1.25']] as const) assert.equal(digitSpaces(t, NF[0])!.write, write, t);
});
