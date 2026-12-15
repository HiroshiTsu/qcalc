// Unit tests of core/src/numbers.ts (node --test, the .ts run as it is). The answers are those of 2.1.0 (the code moved as it was).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boxNum, exactDec, roundExact, unitsValue, decOf, exprIn, exprNum } from '../src/numbers.ts';

const DOT = { dec: '.', group: ',' }, COMMA = { dec: ',', group: '.' }, SPACE = { dec: ',', group: ' ' };

test('boxNum: the number formats, groups only between groups of three', () => {
  assert.equal(boxNum('1,500.5', DOT), 1500.5);
  assert.equal(boxNum('1.500,5', COMMA), 1500.5);
  assert.equal(boxNum('1 500,5', SPACE), 1500.5);
  assert.ok(Number.isNaN(boxNum('1,5', DOT)));
  assert.ok(Number.isNaN(boxNum('1.5', COMMA)));
  assert.ok(Number.isNaN(boxNum('1,50.5', DOT)));
  assert.ok(Number.isNaN(boxNum('1.2.3', DOT)));
});

test('boxNum: %, 割, 億・万・千, 円, shares, full-width, minus signs', () => {
  assert.equal(boxNum('10%', DOT), 10);
  assert.equal(boxNum('3割', DOT), 30);
  assert.equal(boxNum('3割引き', DOT), 30);
  assert.equal(boxNum('1億2000万', DOT), 120000000);
  assert.equal(boxNum('5千', DOT), 5000);
  assert.equal(boxNum('1,200円', DOT), 1200);
  assert.equal(boxNum('100株', DOT), 100);
  assert.equal(boxNum('１２３４', DOT), 1234);
  assert.equal(boxNum('−5', DOT), -5);
  assert.ok(Number.isNaN(boxNum('', DOT)));
});

test('boxNum asText: every digit as typed', () => {
  assert.equal(boxNum('5000.005', DOT, true), '5000.005');
  assert.equal(boxNum('5.000,005', COMMA, true), '5000.005');
  assert.equal(boxNum('3割', DOT, true), '30');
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
  const f: [bigint, bigint] = [100001n, 1000n]; // 100.001
  assert.deepEqual(roundExact(f, 'down', 0.01), { r: 10000n, v: 100 });
  assert.deepEqual(roundExact(f, 'up', 0.01), { r: 10001n, v: 100.01 });
  assert.deepEqual(roundExact([5n, 2n], 'near', 1), { r: 3n, v: 3 });
  assert.deepEqual(roundExact([-5n, 2n], 'near', 1), { r: -3n, v: -3 });
  assert.deepEqual(roundExact([-5n, 2n], 'down', 1), { r: -3n, v: -3 });
  assert.deepEqual(roundExact([-5n, 2n], 'up', 1), { r: -2n, v: -2 });
  assert.equal(unitsValue(1469n, 0.01), 14.69);
});

test('exprIn and exprNum: the text for the engine', () => {
  assert.equal(exprIn(1000000000001), '1000000000001');
  assert.equal(exprIn(-1.5), '−1.5');
  assert.equal(exprNum(1 / 3), '0.333333333333');
});

test('property: a number written in a format is read back the same (3 formats × 2,000)', () => {
  let seed = 12345;
  const rnd = (): number => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (const [nf, group] of [[DOT, ','], [COMMA, '.'], [SPACE, ' ']] as const) {
    for (let i = 0; i < 2000; i++) {
      const whole = Math.floor(rnd() * 1e9), cents = Math.floor(rnd() * 100);
      const text = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, group) + nf.dec + String(cents).padStart(2, '0');
      assert.equal(boxNum(text, nf, true), whole + '.' + String(cents).padStart(2, '0'), text);
    }
  }
});
