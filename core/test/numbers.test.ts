// Unit tests of core/src/numbers.ts (node --test, the .ts run as it is). The answers are those of 2.1.0 (the code moved as it was).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { exactDec, roundExact, decOf, frac, dec , sliderText, sliderShort, cutPoint, cutZeros } from '../src/numbers.ts';
import { readAmount } from '../src/numbers.ts';

const DOT = { dec: '.', group: ',' }, COMMA = { dec: ',', group: '.' }, SPACE = { dec: ',', group: ' ' };

// The cases of the old boxNum (core/src/legacy.ts until D-060【４】; the file was removed by D-061, 12-20), now read with readAmount and POLICY.any (everything
// boxNum read): the same numbers, as exact decimals; what boxNum gave as NaN is "bad", an empty box "empty".
const num = (d: string): { kind: string; dec: string } => ({ kind: 'num', dec: d });
test('readAmount (the cases of boxNum): the number formats, groups only between groups of three', () => {
  assert.deepEqual(readAmount('1,500.5', DOT), num('1500.5'));
  assert.deepEqual(readAmount('1.500,5', COMMA), num('1500.5'));
  assert.deepEqual(readAmount('1 500,5', SPACE), num('1500.5'));
  assert.equal(readAmount('1,5', DOT).kind, 'bad');
  assert.equal(readAmount('1.5', COMMA).kind, 'bad');
  assert.equal(readAmount('1,50.5', DOT).kind, 'bad');
  assert.equal(readAmount('1.2.3', DOT).kind, 'bad');
});

test('readAmount (the cases of boxNum): %, 割, 億・万・千, 円, shares, full-width, minus signs', () => {
  assert.deepEqual(readAmount('10%', DOT), num('10'));
  assert.deepEqual(readAmount('3割', DOT), num('30'));
  assert.deepEqual(readAmount('3割引き', DOT), num('30'));
  assert.deepEqual(readAmount('1億2000万', DOT), num('120000000'));
  assert.deepEqual(readAmount('5千', DOT), num('5000'));
  assert.deepEqual(readAmount('1,200円', DOT), num('1200'));
  assert.deepEqual(readAmount('100株', DOT), num('100'));
  assert.deepEqual(readAmount('１２３４', DOT), num('1234'));
  assert.deepEqual(readAmount('−5', DOT), num('-5'));
  assert.deepEqual(readAmount('', DOT), { kind: 'empty' });
});

test('readAmount (the cases of boxNum as text): every digit as typed', () => {
  assert.deepEqual(readAmount('5000.005', DOT), num('5000.005'));
  assert.deepEqual(readAmount('5.000,005', COMMA), num('5000.005'));
  assert.deepEqual(readAmount('3割', DOT), num('30'));
});

test('exactDec and decOf: the shortest decimal, exactly', () => {
  assert.deepEqual(exactDec(19.99), [1999n, 100n]);
  assert.deepEqual(exactDec('1.5e-7'), [15n, 100000000n]);
  assert.deepEqual(exactDec(1000000000001), [1000000000001n, 1n]);
  assert.equal(exactDec('x'), null);
  assert.deepEqual(decOf('5000.005'), { m: 5000005n, e: -3 });
  assert.deepEqual(decOf('-12'), { m: -12n, e: 0 });
});

test('roundExact: down (floor), up (ceil), nearest (half away from 0) in the steps of money, as the engine\'s floor, ceil, round', () => {
  const f = frac(100001n, 1000n); // 100.001
  assert.deepEqual(roundExact(f, 'down', '0.01'), { r: 10000n });
  assert.deepEqual(roundExact(f, 'up', '0.01'), { r: 10001n });
  assert.deepEqual(roundExact(frac(5n, 2n), 'near', '1'), { r: 3n });
  assert.deepEqual(roundExact(frac(-5n, 2n), 'near', '1'), { r: -3n });
  assert.deepEqual(roundExact(frac(-5n, 2n), 'down', '1'), { r: -3n });
  assert.deepEqual(roundExact(frac(-5n, 2n), 'up', '1'), { r: -2n });
});

test('property: a number written in a format is read back the same (3 formats × 2,000)', () => {
  let seed = 12345;
  const rnd = (): number => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (const [nf, group] of [[DOT, ','], [COMMA, '.'], [SPACE, ' ']] as const) {
    for (let i = 0; i < 2000; i++) {
      const whole = Math.floor(rnd() * 1e9), cents = Math.floor(rnd() * 100);
      const text = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, group) + nf.dec + String(cents).padStart(2, '0');
      const c = String(cents).padStart(2, '0').replace(/0+$/, '');
      assert.deepEqual(readAmount(text, nf), { kind: 'num', dec: String(whole) + (c ? '.' + c : '') }, text);
    }
  }
});

// ---- (fix/pilot-price-split-reading, 12-15, D-043) readAmount: three answers, every digit
import { decText } from '../src/numbers.ts';

test('readAmount: empty, a number, not a number (never taken as empty)', () => {
  assert.deepEqual(readAmount('', DOT), { kind: 'empty' });
  assert.deepEqual(readAmount('   ', DOT), { kind: 'empty' });
  assert.deepEqual(readAmount('1,500.50', DOT), { kind: 'num', dec: '1500.5' });
  assert.deepEqual(readAmount('1.500,5', COMMA), { kind: 'num', dec: '1500.5' });
  assert.deepEqual(readAmount('1.2.3', DOT), { kind: 'bad', why: 'chars' });
  assert.deepEqual(readAmount('2個3個', DOT), { kind: 'bad', why: 'chars' });
  assert.deepEqual(readAmount('1e-3', DOT), { kind: 'bad', why: 'chars' });
  assert.deepEqual(readAmount('10⁹⁰', DOT), { kind: 'bad', why: 'chars' });
});

test('readAmount: a space between digits only between groups of three (P1: "2 3" was 23)', () => {
  assert.deepEqual(readAmount('2 3', DOT), { kind: 'bad', why: 'spaces' });
  assert.deepEqual(readAmount('1 50', DOT), { kind: 'bad', why: 'spaces' });
  assert.deepEqual(readAmount('1 500', DOT), { kind: 'num', dec: '1500' });
  assert.deepEqual(readAmount('1 500,5', SPACE), { kind: 'num', dec: '1500.5' });
  assert.deepEqual(readAmount('1 234 567', DOT), { kind: 'num', dec: '1234567' });
  assert.deepEqual(readAmount('1500 円', DOT), { kind: 'num', dec: '1500' });
  assert.deepEqual(readAmount('10 %', DOT), { kind: 'num', dec: '10' });
});

test('readAmount: every digit, the words read exactly', () => {
  assert.deepEqual(readAmount('12345678901234567', DOT), { kind: 'num', dec: '12345678901234567' });
  assert.deepEqual(readAmount('3割', DOT), { kind: 'num', dec: '30' });
  assert.deepEqual(readAmount('3.33割', DOT), { kind: 'num', dec: '33.3' });
  for (const [t, dec] of [['-12万', '-120000'], ['−3.5万', '-35000'], ['-1億2000万円', '-120000000']] as const) assert.deepEqual(readAmount(t, DOT), { kind: 'num', dec }); // (2.6.0, D-278)
  assert.deepEqual(readAmount('--3万', DOT).kind, 'bad');
  assert.deepEqual(readAmount('3割5分', DOT), { kind: 'num', dec: '35' }); // (2.6.0)
  assert.deepEqual(readAmount('1億2345万6789.01', DOT), { kind: 'num', dec: '123456789.01' });
  assert.deepEqual(readAmount('１２３４', DOT), { kind: 'num', dec: '1234' });
  assert.deepEqual(readAmount('−0', DOT), { kind: 'num', dec: '0' });
  assert.deepEqual(readAmount('.5', DOT), { kind: 'num', dec: '0.5' });
  assert.equal(decText(dec(14600n, -3)), '14.6');
});

test('property: readAmount gives the decimal the text was made from, with a fraction of 1 to 3 digits (3 formats × 2,000; was compared with boxNum)', () => {
  let seed = 777;
  const rnd = (): number => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (const [nf, group] of [[DOT, ','], [COMMA, '.'], [SPACE, ' ']] as const) {
    for (let i = 0; i < 2000; i++) {
      const whole = Math.floor(rnd() * 1e9), frac = String(Math.floor(rnd() * 1000)).padStart(3, '0').replace(/0+$/, '');
      const text = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, group) + (frac ? nf.dec + frac : '');
      assert.deepEqual(readAmount(text, nf), { kind: 'num', dec: String(whole) + (frac ? '.' + frac : '') }, text);
    }
  }
});

// ---- (QRF-01, QRF-02) exact comparisons and the groups of long numbers
import { parseDec, decEq, groupThree } from '../src/numbers.ts';

test('decEq and parseDec: decimals compared exactly (the forms of roundDigits too)', () => {
  assert.equal(decEq('1648', '1648.00'), true);
  assert.equal(decEq('1.6E3', '1600'), true);
  assert.equal(decEq('13580246791358024', '13580246791358023.7'), false); // (equal as JavaScript numbers)
  assert.equal(Number('13580246791358024') === Number('13580246791358023.7'), true);
  assert.equal(decEq('x', '1'), false);
  assert.deepEqual(parseDec('-0.05'), { m: -5n, e: -2 });
});

test('groupThree: the same groups as the regular expression, in linear time', () => {
  for (let n = 1; n <= 40; n++) {
    const d = '1234567890'.repeat(4).slice(0, n);
    assert.equal(groupThree(d, ','), d.replace(/\B(?=(\d{3})+(?!\d))/g, ','), d);
  }
  const big = '9'.repeat(200000), g = groupThree(big, ' ');
  assert.equal(g.length, 200000 + 66666);
  linear('groupThree', 50000, (n) => { groupThree('9'.repeat(n), ' '); });
});

// ---- (QRF-05) the limits: 200,000 significant digits are read, more are not, and a huge exponent is refused at once
import { LIMITS, parseDec as parseDec5, readAmount as readAmount5, exactDec as exactDec5, decOf as decOf5 } from '../src/numbers.ts';

// ((ChatGPT's final review of 12-15, QRF-21, QRF-23) the limits were written again: a box takes at most LIMITS.input (200,000)
// significant digits; what the core reads, makes and compares (dec, exactDec, decOf, parseDec, decEq) is one rule for all four, with room
// for the answers of such inputs (LIMITS.digits significant digits, the exponent of the last digit within ±LIMITS.exponent). Until then
// the readers refused more than 200,000 digits, so 9 × 200,000 with 10 % of tax (200,001 digits) was not read back: the tests that said
// "parseDec of 200,001 digits is null" said the defect, and were changed to this rule.
import { decEq as decEq5 } from '../src/numbers.ts';
const B = (t: string): bigint => BigInt(t);

test('limits: a huge exponent is refused at once by every reader (it would take minutes and the memory)', () => {
  const t0 = Date.now();
  for (const t of ['1e999999999', '1e-999999999', '1e' + (LIMITS.exponent + 1), '1e-' + (LIMITS.exponent + 1), '9e99999999999999999999', '0e999999999']) {
    assert.equal(exactDec5(t), null, t);
    assert.equal(decOf5(t), null, t);
    assert.equal(parseDec5(t), null, t);
  }
  assert.throws(() => dec(1n, LIMITS.exponent + 1), RangeError);
  assert.throws(() => dec(0n, -(LIMITS.exponent + 1)), RangeError);
  assert.ok(Date.now() - t0 < 200, 'at once');
  assert.deepEqual(decOf5('1e' + LIMITS.exponent), { m: 1n, e: LIMITS.exponent });
  assert.deepEqual(dec(1n, LIMITS.exponent), { m: 1n, e: LIMITS.exponent });
});

test('limits: a box takes 200,000 significant digits, not 200,001 (LIMITS.input)', () => {
  const ok = '7'.repeat(LIMITS.input), over = '7'.repeat(LIMITS.input + 1), DOT = { dec: '.', group: ',' };
  const t0 = Date.now();
  assert.deepEqual(readAmount5(ok, DOT), { kind: 'num', dec: ok });
  assert.deepEqual(readAmount5(over, DOT), { kind: 'bad', why: 'size' });
  const small = '0.' + '0'.repeat(199998) + '1'; // (200,000 digits after the point: one significant)
  assert.equal((readAmount5(small, DOT) as { dec: string }).dec, small);
  assert.equal((readAmount5('1' + '0'.repeat(LIMITS.input + 5), DOT) as { kind: string }).kind, 'num'); // (one significant digit)
  assert.equal((readAmount5('1' + '0'.repeat(2 * LIMITS.input - 1), DOT) as { kind: string }).kind, 'num'); // (written: at the edge)
  assert.deepEqual(readAmount5('1' + '0'.repeat(2 * LIMITS.input), DOT), { kind: 'bad', why: 'size' });
  assert.ok(Date.now() - t0 < 2000, 'quick: ' + (Date.now() - t0) + ' ms');
});

test('QRF-23: one rule of size for dec, exactDec, decOf and parseDec (the same answer for the same number)', () => {
  const E = LIMITS.exponent;
  // [text, m, e of the text as written (the exponent of its last digit), within the limits]
  const cases: [string, bigint, number, boolean][] = [
    ['1e400001', 1n, 400001, true], ['0.1e-400000', 1n, -400001, true], ['1e' + E, 1n, E, true], ['1e' + (E + 1), 1n, E + 1, false],
    ['1e-' + E, 1n, -E, true], ['1e-' + (E + 1), 1n, -(E + 1), false], ['15e' + (E - 1), 15n, E - 1, true], ['10e' + E, 10n, E, false],
    // (the zeros of a decimal and at the end of an integer, at the edge: written with an exponent, so that the test stays quick)
    ['0.1e-' + (E - 1), 1n, -E, true], ['0.01e-' + (E - 1), 1n, -(E + 1), false], ['1.5e-' + (E - 1), 15n, -E, true], ['1.5e-' + E, 15n, -(E + 1), false],
    ['100e' + (E - 2), 100n, E - 2, true], ['100e' + (E - 1), 100n, E - 1, false],
  ];
  for (const [t, m, e, ok] of cases) {
    const name = t.length > 30 ? t.slice(0, 12) + '…(' + t.length + ')' : t;
    assert.equal(!!parseDec5(t), ok, 'parseDec ' + name);
    assert.equal(!!decOf5(t), ok, 'decOf ' + name);
    assert.equal(!!exactDec5(t), ok, 'exactDec ' + name);
    let made = true;
    try { dec(m, e); } catch (x) { made = false; }
    assert.equal(made, ok, 'dec ' + name);
  }
  // significant digits: the zeros at the end of m are not counted (they are the exponent), the zeros in front are not either
  const many = '7'.repeat(LIMITS.digits);
  assert.ok(parseDec5(many), 'LIMITS.digits significant digits');
  assert.equal(parseDec5(many + '7'), null);
  assert.ok(parseDec5('0'.repeat(E - 1) + many + '0'), 'the text at its longest (LIMITS.digits + LIMITS.exponent)');
  assert.equal(parseDec5('0'.repeat(E) + many + '0'), null, 'the text itself too long');
});

test('QRF-24: a tab or a new line is not the separator of groups (a space and the spaces of groups are)', () => {
  const D = { dec: '.', group: ',' };
  for (const t of ['1\t500', '1\n500', '1\r\n500', '1\u000b500', '1\u2028500', '1 500\t000']) assert.equal(readAmount5(t, D).kind, 'bad', JSON.stringify(t));
  for (const t of ['1 500', '1\u00a0500', '1\u202f500', '1\u2009500']) assert.deepEqual(readAmount5(t, D), { kind: 'num', dec: '1500' }, JSON.stringify(t));
  assert.deepEqual(readAmount5('\t1500\n', D), { kind: 'num', dec: '1500' }, 'around the number: taken off');
  assert.deepEqual(readAmount5('1500 円', D, POLICY.money), { kind: 'num', dec: '1500' });
  assert.equal(readAmount5('1500\t円', D, POLICY.money).kind, 'bad');
  assert.equal(readAmount5('1,500.5\t5', D).kind, 'bad');
});

// ---- (FieldPolicy) a box reads only what its policy allows
import { POLICY } from '../src/numbers.ts';
import type { FieldPolicy } from '../src/numbers.ts';

test('FieldPolicy: money, rate, count, and the default (everything the old boxNum read)', () => {
  const D = { dec: '.', group: ',' }, num = (t: string, p: FieldPolicy = POLICY.any) => readAmount5(t, D, p);
  assert.deepEqual(num('1500円', POLICY.money), { kind: 'num', dec: '1500' });
  assert.deepEqual(num('1億2000万', POLICY.money), { kind: 'num', dec: '120000000' });
  assert.equal(num('10%', POLICY.money).kind, 'bad');
  assert.equal(num('3割', POLICY.money).kind, 'bad');
  assert.equal(num('100株', POLICY.money).kind, 'bad');
  assert.deepEqual(num('3割', POLICY.rate), { kind: 'num', dec: '30' });
  assert.deepEqual(num('10%', POLICY.rate), { kind: 'num', dec: '10' });
  assert.equal(num('1500円', POLICY.rate).kind, 'bad');
  assert.equal(num('1万', POLICY.rate).kind, 'bad');
  assert.deepEqual(num('1.5万', POLICY.count), { kind: 'num', dec: '15000' });
  assert.equal(num('3人', POLICY.count).kind, 'bad');
  assert.deepEqual(num('100株'), { kind: 'num', dec: '100' });
  assert.deepEqual(num('3割'), { kind: 'num', dec: '30' });
});

test('FieldPolicy (2.2.0): shares, a fee, the statistics\' data', () => {
  const D = { dec: '.', group: ',' }, num = (t: string, p: FieldPolicy) => readAmount5(t, D, p);
  assert.deepEqual(num('100株', POLICY.shares), { kind: 'num', dec: '100' });
  assert.deepEqual(num('100 shares', POLICY.shares), { kind: 'num', dec: '100' });
  assert.deepEqual(num('1万株', POLICY.shares), { kind: 'num', dec: '10000' });
  assert.equal(num('30%', POLICY.shares).kind, 'bad');
  assert.equal(num('3割', POLICY.shares).kind, 'bad');
  assert.equal(num('100円', POLICY.shares).kind, 'bad');
  assert.deepEqual(num('500円', POLICY.fee), { kind: 'num', dec: '500' });
  assert.deepEqual(num('0.1%', POLICY.fee), { kind: 'num', dec: '0.1' });
  assert.deepEqual(num('1割', POLICY.fee), { kind: 'num', dec: '10' });
  assert.deepEqual(num('1万', POLICY.fee), { kind: 'num', dec: '10000' });
  assert.equal(num('100株', POLICY.fee).kind, 'bad');
  assert.deepEqual(num('3万', POLICY.data), { kind: 'num', dec: '30000' });
  assert.deepEqual(num('1500円', POLICY.data), { kind: 'num', dec: '1500' });
  assert.deepEqual(num('100株', POLICY.data), { kind: 'num', dec: '100' });
  assert.equal(num('10%', POLICY.data).kind, 'bad');
  assert.equal(num('3割', POLICY.data).kind, 'bad');
  assert.ok(Object.isFrozen(POLICY.shares) && Object.isFrozen(POLICY.fee) && Object.isFrozen(POLICY.data));
});

// ---- (the mutation test of 12-15) the cases it found the tests did not see
test('mutants: exponents, signs, steps that are not a unit, the limits at their edge, the policies', () => {
  assert.deepEqual(exactDec5('2e3'), [2000n, 1n]);
  assert.deepEqual(exactDec5('-1.5'), [-15n, 10n]);
  assert.deepEqual(roundExact(frac(1234n, 1n), 'down', '100'), { r: 12n });
  assert.deepEqual(roundExact(frac(5n, -2n), 'near', '1'), { r: -3n }); // (a denominator below 0 turned by frac)
  assert.deepEqual(roundExact(frac(-5n, -2n), 'down', '1'), { r: 2n });
  assert.equal(decText(dec(-1460n, -2)), '-14.6');
  assert.ok(parseDec5('1' + '0'.repeat(LIMITS.exponent))); // (the last digit's exponent at the limit)
  assert.equal(parseDec5('1' + '0'.repeat(LIMITS.exponent + 1)), null);
  const D = { dec: '.', group: ',' };
  for (const t of ['10%', '1500円', '100株']) assert.equal(readAmount5(t, D, POLICY.count).kind, 'bad', 'count ' + t);
  for (const t of ['100株', '1万', '1500円']) assert.equal(readAmount5(t, D, POLICY.rate).kind, 'bad', 'rate ' + t);
  assert.equal(readAmount5('100株', D, POLICY.money).kind, 'bad');
});

test('mutants (2): too many digits and the exponent at its edge, in each reader', () => {
  const many = '7'.repeat(LIMITS.digits + 1);
  assert.equal(exactDec5(many), null);
  assert.equal(decOf5(many), null);
  assert.equal(parseDec5(many), null);
  assert.deepEqual(parseDec5('1e' + LIMITS.exponent), { m: 1n, e: LIMITS.exponent });
  assert.equal(parseDec5('1e' + (LIMITS.exponent + 1)), null);
  assert.equal(decOf5('1e' + (LIMITS.exponent + 1)), null);
});

test('mutants (3): the decimals count towards the limits in exactDec', () => {
  assert.equal(exactDec5('1.' + '7'.repeat(LIMITS.digits)), null);
  assert.ok(exactDec5('1.' + '7'.repeat(LIMITS.digits - 1)));
});

// ---- (ChatGPT's review of 12-15, QRF-06) the rules of a fraction and a decimal, kept by the core
test('frac and dec: a fraction has a denominator above 0, a decimal a BigInt and a whole exponent', () => {
  assert.deepEqual(frac(3n, 4n), [3n, 4n]);
  assert.deepEqual(frac(3n, -4n), [-3n, 4n]);
  assert.deepEqual(frac(-3n, -4n), [3n, 4n]);
  assert.deepEqual(frac(0n, -7n), [0n, 7n]);
  // (the words of each error are checked too: they say which rule was broken, and a weaker check would fail with another error)
  assert.throws(() => frac(1n, 0n), { name: 'RangeError', message: 'frac: a denominator of 0' });
  assert.throws(() => frac(1 as unknown as bigint, 2n), { name: 'TypeError', message: 'frac: two BigInts, not number and bigint' });
  assert.throws(() => frac(1n, 2 as unknown as bigint), { name: 'TypeError', message: 'frac: two BigInts, not bigint and number' });
  assert.deepEqual(dec(-15n, -1), { m: -15n, e: -1 });
  assert.equal(decText(dec(15n, 2)), '1500');
  assert.throws(() => dec(1n, 0.5), { name: 'RangeError', message: 'dec: e must be a whole number, not 0.5' });
  assert.throws(() => dec(1n, Number.NaN), { name: 'RangeError', message: 'dec: e must be a whole number, not NaN' });
  assert.throws(() => dec(1n, 2 ** 53), RangeError);
  assert.throws(() => dec(15 as unknown as bigint, 0), { name: 'TypeError', message: 'dec: m must be a BigInt, not number' });
  // a fraction or a decimal made by hand is refused by the types: a test of the checker, run by npm run typecheck
  // @ts-expect-error a plain pair is not a Fraction
  const pair: import('../src/numbers.ts').Fraction = [1n, 2n];
  // @ts-expect-error a plain object is not a Dec
  const plain: import('../src/numbers.ts').Dec = { m: 1n, e: 0 };
  assert.ok(pair && plain);
});

test('roundExact: a unit above 0, one of the three roundings, a fraction made by frac; else a RangeError (never a guess)', () => {
  const f = frac(7n, 2n);
  for (const u of ['0', '-1', '-0.01', 'x', '', '1/2']) assert.throws(() => roundExact(f, 'near', u), { name: 'RangeError', message: 'roundExact: the unit must be a decimal above 0, not ' + JSON.stringify(u) });
  assert.throws(() => roundExact(f, 'nearest' as unknown as 'near', '1'), { name: 'RangeError', message: 'roundExact: no rounding "nearest"' });
  const notFrac = { name: 'RangeError', message: 'roundExact: not a fraction of BigInts with a denominator above 0' };
  type F = ReturnType<typeof frac>;
  for (const bad of [[1n, 0n], [1n, -2n], [1, 2], [1, 2n], [1n, 2], undefined]) assert.throws(() => roundExact(bad as unknown as F, 'near', '1'), notFrac, String(bad));
  assert.deepEqual(roundExact(f, 'near', '0.5'), { r: 7n });
  assert.deepEqual(roundExact(f, 'down', '2'), { r: 1n });
  assert.deepEqual(roundExact(f, 'up', '2'), { r: 2n });
});

// ---- (ChatGPT's final review of 12-15, QRF-22) a value kept from a tool against the answer shown, as decimals (the history file)
import { fitsShown } from '../src/numbers.ts';
test('QRF-22 fitsShown: within half a unit of the last digit shown, exactly (as histValueFits, without JavaScript numbers)', () => {
  assert.ok(fitsShown('1648', '1648'));
  assert.ok(fitsShown('1648', '1600'), '1,600 of 1,648 (2 digits): the zeros of an integer are fewer digits, within 50');
  assert.ok(!fitsShown('1651', '1600'));
  assert.ok(fitsShown('1650', '1600'), 'half a unit: in');
  assert.ok(fitsShown('33.333333', '33.3') && !fitsShown('33.36', '33.3'));
  assert.ok(fitsShown('0.15', '0.1') && !fitsShown('0.1500001', '0.1'));
  assert.ok(fitsShown('1358024679135802467913579.5', '1.4E24') && !fitsShown('1458024679135802467913579.5', '1.4E24'));
  assert.ok(fitsShown('-0.05', '-0.05') && !fitsShown('0.05', '-0.05'));
  assert.ok(!fitsShown('1.0000000000001', '1.00000000000000000000'), 'no slack of JavaScript: shown with 20 decimals, apart at the 13th');
  assert.ok(fitsShown('1.000000000000000000004', '1.00000000000000000000'));
  assert.ok(!fitsShown('x', '1') && !fitsShown('1', '1 + 1') && !fitsShown('1', '') && !fitsShown('1', '1e99999999'));
  assert.ok(!fitsShown('4', '0') && fitsShown('0.4', '0'), '0 shown: a unit of 1');
  assert.ok(!fitsShown('1603', '1600.5') && fitsShown('1600.52', '1600.5'), 'decimals shown: the zeros of the whole part are digits');
  const big = ((10n ** 200000n - 1n) * 11n / 10n).toString(), other = big.slice(0, -1) + '7';
  assert.ok(fitsShown(big, big), '200,001 digits shown in full');
  assert.ok(!fitsShown(other, big), 'a last digit apart');
  assert.ok(fitsShown(big, '1.1E200000'), 'shown with 2 digits');
});

// ---- (ChatGPT's 2.1.1 review of 12-15, QRF-29) decText takes the zeros at the end off at once (one digit at a time took the square)
test('QRF-29 decText: the zeros at the end of 200,000 digits at once, and the same texts as before', () => {
  // the way of 2.1.0 (one zero at a time), for small values only: the texts must be the same
  const before = (m: bigint, e: number): string => {
    if (m === 0n) return '0';
    while (e < 0 && m % 10n === 0n) { m /= 10n; e += 1; }
    const neg = m < 0n, s = (neg ? -m : m).toString();
    if (e >= 0) return (neg ? '-' : '') + s + '0'.repeat(e);
    const k = -e, t = s.padStart(k + 1, '0');
    return (neg ? '-' : '') + t.slice(0, t.length - k) + '.' + t.slice(t.length - k);
  };
  const ms: bigint[] = [0n, 1n, -1n, 10n, -10n, 1500n, -1500n, 14600n, 7n, 123456789n, 1000000n, -1000001n, 900n];
  for (const m of ms) for (let e = -9; e <= 3; e++) assert.equal(decText(dec(m, e)), before(m, e), m + 'e' + e);
  const t0 = Date.now();
  assert.equal(decText(dec(10n ** 200000n, -200000)), '1');
  assert.equal(decText(dec(-(10n ** 200000n) * 15n, -200001)), '-1.5');
  assert.equal(decText(dec(7n * 10n ** 200000n, -3)), '7' + '0'.repeat(199997));
  // ((2.2.0, fix/tool-texts) 2 s: the zeros taken one at a time (the way of 2.1.0) take minutes for 200,000 of them, so 2 s still tells
  // the two apart; 300 ms failed once on a GitHub runner (316 ms) with nothing changed in the core)
  assert.ok(Date.now() - t0 < 2000, 'quick: ' + (Date.now() - t0) + ' ms');
});

// ---- (2.2.0, D-060【３】) the tools' values in decimal: a quotient written so that rounding it is exact
import { decQuotText } from '../src/numbers.ts';
test('decQuotText: a / b with n decimals cut towards 0, and a 1 after them when something is left', () => {
  const D = (t: string) => decOf(t)!;
  assert.equal(decQuotText(D('1'), D('3'), 5), '0.333331');
  assert.equal(decQuotText(D('2'), D('4'), 3), '0.500');
  assert.equal(decQuotText(D('-1'), D('3'), 2), '-0.331');
  assert.equal(decQuotText(D('1'), D('-3'), 2), '-0.331');
  assert.equal(decQuotText(D('-6'), D('-3'), 2), '2.00');
  assert.equal(decQuotText(D('1234567890123'), D('100'), 4), '12345678901.2300');
  assert.equal(decQuotText(D('12345678901234567'), D('1000'), 2), '12345678901234.56' + '1');
  assert.equal(decQuotText(D('0.0000001'), D('7'), 10), '0.00000001421');
  assert.equal(decQuotText(D('5'), D('0.25'), 0), '20');
  assert.equal(decQuotText(D('5'), D('3'), 0), '1.1');
  assert.equal(decQuotText(D('0'), D('-7'), 2), '0.00');
  assert.equal(decQuotText(D('-1'), D('300'), 1), '-0.01');
  assert.equal(decQuotText(D('7'), D('1'), 1), '7.0');
  assert.equal(decQuotText(D('7'), D('0.1'), 0), '70');
  assert.throws(() => decQuotText(D('1'), D('0'), 2), /decQuotText: a division by 0/);
  assert.throws(() => decQuotText(D('1'), D('3'), -1), /decQuotText: n must be a whole number from 0, not -1$/);
  assert.throws(() => decQuotText(D('1'), D('3'), 1.5), /not 1\.5$/);
});
test('property: decQuotText rounded is the exact rounding (2,000 random quotients against BigInt)', () => {
  let seed = 4242;
  const rnd = (k: number): number => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
  for (let i = 0; i < 2000; i++) {
    const a = decOf(String(rnd(2000001) - 1000000) + 'e-' + String(rnd(6)))!, b = decOf(String((rnd(9999) + 1) * (rnd(2) ? 1 : -1)) + 'e-' + String(rnd(4)))!;
    const n = rnd(8), t = decQuotText(a, b, n), m = /^(-?)(\d+)\.?(\d*)$/.exec(t)!;
    // the digits before the extra 1 are the quotient cut towards 0: |q| × 10^n as a whole number, and the 1 is there when a remainder is
    const digits = m[2] + m[3].slice(0, n), extra = m[3].length > n;
    const num = (a.m < 0n ? -a.m : a.m) * 10n ** BigInt(Math.max(0, a.e - b.e + n)), den = (b.m < 0n ? -b.m : b.m) * 10n ** BigInt(Math.max(0, -(a.e - b.e + n)));
    assert.equal(BigInt(digits), num / den, t);
    assert.equal(extra, num % den !== 0n, t);
  }
});

test('sliderText, sliderShort: typed as typed, by the finger with the places of the step (GR-5)', () => {
  const D = { min: -5, step: 0.1 };
  assert.equal(sliderText({ ...D, v: 3.14159, typed: true }), '3.14159'); assert.equal(sliderText({ ...D, v: 3.14159 }), '3.1'); assert.equal(sliderText({ ...D, v: -0.04 }), '0');
  assert.equal(sliderText({ min: 0.5, step: 1, v: 1.5 }), '1.5'); assert.equal(sliderText({ min: Math.PI, step: 0.1, v: Math.PI + 0.1 }), '3.2');
  assert.equal(sliderShort({ ...D, v: 1 / 3, typed: true }), '≈ 0.33333333'); assert.equal(sliderShort({ ...D, v: 3.14159, typed: true }), '3.14159'); assert.equal(sliderShort({ ...D, v: 1e-7, typed: true }), '0.0000001');
  assert.equal(sliderText({ min: 0, step: 0.25, v: 0.75 }), '0.75'); assert.equal(sliderText({ min: 0, step: 0.1, v: 0.30000000000000004 }), '0.3'); assert.equal(sliderText({ min: 0, step: 100, v: 1500 }), '1500');
  assert.equal(sliderShort({ min: 0, step: 1, v: 1234567891, typed: true }), '≈ 1234567900');
  // (a value below 0 keeps its sign; a step of 10 does not round the units away; a start with 4 places keeps them, one with 5 does not)
  assert.equal(sliderText({ ...D, v: -3.14159 }), '-3.1'); assert.equal(sliderText({ ...D, v: -0.05 }), '-0.1'); assert.equal(sliderText({ min: 10, step: 10, v: 15 }), '15');
  assert.equal(sliderText({ min: 0.0625, step: 1, v: 1.0625 }), '1.0625'); assert.equal(sliderText({ min: 0.03125, step: 1, v: 1.03125 }), '1');
  assert.equal(sliderText({ min: 0, step: NaN, v: 1.4 }), '1'); // (a step that is no number has no places)
});

// ---- (2.2.1, R20) one number in a box of a tool
import { readField, withoutGroups, sigText } from '../src/numbers.ts';
const got = (t: unknown, nf = DOT, rule = {}): string => { const r = readField(t, nf, rule); return r.kind === 'num' ? r.dec : r.kind === 'empty' ? '' : '!' + r.why; };
test('readField: as it was read before (the decimal point; a space between groups of three; + _ and powers of ten)', () => {
  for (const [t, want] of [['12 000', '12000'], ['1 234 567.25', '1234567.25'], ['0.333 333 3', '0.3333333'], ['.333 333 3', '0.3333333'], ['- 5', '-5'], ['1_000', '1000'], [' 7 ', '7'], ['+3', '3'], ['5.', '5'], ['.5', '0.5'],
    ['1.50', '1.50'], ['1e3', '1e3'], ['1.5E-3', '1.5e-3'], ['−2.5', '-2.5'], ['007', '007'], ['', ''], [null, ''], ['  ', '']] as [unknown, string][]) assert.equal(got(t), want, String(t));
  for (const t of ['1 2', '1 2.5', '12 34 567', '1 0000', '3 .5', 'abc', '1.2.3', '--5', '1e', 'e5', '.', '-', '1,5', '1,50', '5 %', '100円', '1万', '100株', '100 shares', '0x10', 'Infinity', 'NaN']) assert.equal(got(t), '!chars', t);
});
test('readField: the separators of the groups in both formats (NG-700), never a decimal cut to a thousandth', () => {
  for (const [t, want] of [['1,000', '1000'], ['1,234,567.5', '1234567.5'], ['１２', '12']]) assert.equal(got(t), want, t);
  for (const [t, want] of [['1.000', '1000'], ['12.500', '12500'], ['1.000.000', '1000000'], ['1.500,5', '1500.5'], ['1,5', '1.5'], ['1,000', '1.000'], ['3.14', '3.14'], ['0.125', '0.125'], ['-1.000', '-1000'],
    ['1.0000', '1.0000'], ['0,5', '0.5'], ['1,5e3', '1.5e3'], [',5', '0.5']]) { assert.equal(got(t, COMMA), want, t); assert.equal(got(t, SPACE), want, t); }
  for (const t of ['1,000,000', '1.5,5', '1,5.000']) assert.equal(got(t, COMMA), '!chars', t);
});
test('readField: the rule of the box, by decimals (NG-701): what is a hair over a bound or beside a whole number is not on it', () => {
  assert.equal(got('1.00000000000000000001', DOT, { int: true }), '!whole');
  assert.equal(got('2.0', DOT, { int: true }), '2.0'); assert.equal(got('1.5e1', DOT, { int: true }), '1.5e1'); assert.equal(got('1.5', DOT, { int: true }), '!whole');
  assert.equal(got('100.00000000000000001', DOT, { max: 100 }), '!high'); assert.equal(got('100', DOT, { max: 100 }), '100');
  assert.equal(got('0.99999999999999999999', DOT, { min: 1 }), '!low'); assert.equal(got('1', DOT, { min: 1 }), '1');
  assert.equal(got('1e-12', DOT, { min: 1e-12 }), '1e-12'); assert.equal(got('0.0000000000009', DOT, { min: 1e-12 }), '!low');
  assert.equal(got('-1e-400', DOT, { min: 0 }), '!low');
  assert.equal(got('1e309'), '!size'); assert.equal(got('-1e309'), '!size'); assert.equal(got('1e999999999'), '!size'); assert.equal(got('1.7e308'), '1.7e308'); assert.equal(got('-1.7e308'), '-1.7e308');
  assert.equal(got('9'.repeat(200001)), '!size');
});
test('withoutGroups: the groups of a text with the decimal comma only', () => {
  for (const [t, want] of [['1.000 Hz', '1000 Hz'], ['44.1 kHz', '44.1 kHz'], ['1.500,5 + 2.000', '1500,5 + 2000'], ['192.168.10.77', '192.168.10.77'], ['10.100.200.1/24', '10.100.200.1/24'], ['x1.000', 'x1.000'], ['0.125', '0.125'],
    ['1.000.000 B', '1000000 B'], ['v1.234', 'v1.234'], ['1.0000', '1.0000'], ['(1.000;2.000)', '(1000;2000)']]) assert.equal(withoutGroups(t, COMMA), want, t);
  assert.equal(withoutGroups('1.000', DOT), '1.000');
});
test('sigText: significant digits of a decimal, half away from 0', () => {
  for (const [t, n, want] of [['0.99840064995', 10, '0.99840065'], ['0.998400649949', 10, '0.9984006499'], ['-2.5', 1, '-3'], ['2.4', 1, '2'], ['9.995', 3, '10'], ['12345', 3, '12300'], ['1.5E-7', 1, '0.0000002'], ['1.50', 3, '1.5'], ['0', 3, '0'], ['x', 3, 'x'], ['-0.05', 2, '-0.05']] as [string, number, string][]) assert.equal(sigText(t, n), want, t);
});
import { decIs, decWhole } from '../src/numbers.ts';
test('decIs, decWhole: the checks of a box on the decimal typed', () => {
  const D = (t: string) => decOf(t);
  for (const [t, op, x, want] of [['0.0000000000000000000001', '>', 0, true], ['0', '>', 0, false], ['0', '>=', 0, true], ['-1', '>=', 0, false], ['99.99999999999999999999', '<', 100, true], ['100', '<', 100, false], ['100', '<=', 100, true],
    ['100.00000000000000000001', '<=', 100, false], ['1.0', '=', 1, true], ['1.00000000000000000001', '=', 1, false], ['-100', '>', -100, false]] as [string, '>', number, boolean][]) assert.equal(decIs(D(t), op, x), want, t + op + x);
  assert.equal(decIs(D('2'), '>', D('1.5')!), true); for (const op of ['>', '>=', '<', '<=', '='] as const) assert.equal(decIs(null, op, 0), false);
  for (const [t, want] of [['3', true], ['3.0', true], ['3.5', false], ['-2', true], ['9007199254740993', true], ['1.00000000000000000001', false], ['0', true]] as [string, boolean][]) assert.equal(decWhole(D(t)), want, t);
  assert.equal(decWhole(dec(5n, 3)), true); assert.equal(decWhole(null), false);
});
test('readAmount: a number does not begin with a group of 0 (NG-711): 0.125 with the decimal comma was 125, 0,125 with the point too', () => {
  for (const [t, nf] of [['0.125', COMMA], ['0.125', SPACE], ['0,125', DOT], ['-0.500', COMMA], ['00.125', COMMA], ['0 125', DOT], ['012,500', DOT]] as [string, typeof DOT][]) assert.equal(readAmount(t, nf).kind, 'bad', t);
  assert.deepEqual(readAmount('0,125', COMMA), num('0.125')); assert.deepEqual(readAmount('100.125', COMMA), num('100125')); assert.deepEqual(readAmount('0.125', DOT), num('0.125')); assert.deepEqual(readAmount('1 000', DOT), num('1000'));
});
test('a box of a tool: no counting words or signs of money in it, the decimals in groups also with nothing before the point', () => {
  const dot = { dec: '.', group: ',' }, comma = { dec: ',', group: '.' };
  for (const t of ['5株', '5万', '5円', '5%']) assert.deepEqual(readField(t, dot), { kind: 'bad', why: 'chars' }, t);
  assert.deepEqual(readField(',333 3', comma), { kind: 'num', dec: '0.3333' }); assert.deepEqual(readField('.333 333 3', dot), { kind: 'num', dec: '0.3333333' });
  for (const [t, want] of [['5.0', 'num'], ['5.5', 'bad'], ['1.5e1', 'num'], ['.5', 'bad'], ['0', 'num']] as const) assert.equal(readField(t, dot, { int: true }).kind, want, t);
});
test('cutZeros, cutPoint (Q-8, 2.4.0): the zeros at the end, counted from the end', () => {
  for (const [t, want] of [['100', '1'], ['000', ''], ['', ''], ['1001', '1001'], ['0', ''], ['10010', '1001'], ['7', '7']] as const) assert.equal(cutZeros(t), want, t);
  assert.equal(cutZeros('5 0 0 ', '0 '), '5'); assert.equal(cutZeros('5 0 0 '), '5 0 0 ');
  for (const [t, want] of [['.500', '.5'], ['.00', ''], ['.05', '.05'], ['.', '']] as const) assert.equal(cutPoint(t), want, t);
  const long = '1' + '0'.repeat(199998) + '1', at = Date.now(); assert.equal(cutZeros(long + '00'), long); assert.ok(Date.now() - at < 1000);
});
