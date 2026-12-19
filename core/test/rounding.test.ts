// Unit tests of the rounding a number shown keeps (fix/result-rounding, QRF-30): fitsShown with down and up, and roundingOf.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fitsShown } from '../src/numbers.ts';
import { roundingOf } from '../src/result.ts';
import { rand, decimal, CLASSES } from './gen.ts';

test('fitsShown down and up: within a unit of the last digit, on the side of the rounding; the signs; integers with zeros', () => {
  assert.equal(fitsShown('2.785561', '2.78'), false);
  assert.equal(fitsShown('2.785561', '2.78', 'down'), true);
  assert.equal(fitsShown('2.79', '2.78', 'down'), false);
  assert.equal(fitsShown('2.789999', '2.78', 'down'), true);
  assert.equal(fitsShown('2.779', '2.78', 'down'), false);
  assert.equal(fitsShown('2.781', '2.79', 'up'), true);
  assert.equal(fitsShown('2.78', '2.79', 'up'), false);
  assert.equal(fitsShown('2.79', '2.79', 'up'), true);
  assert.equal(fitsShown('2.791', '2.79', 'up'), false);
  assert.equal(fitsShown('-2.785', '-2.78', 'down'), true);
  assert.equal(fitsShown('-2.785', '2.78', 'down'), false);
  assert.equal(fitsShown('-2.775', '-2.78', 'up'), true);
  assert.equal(fitsShown('0.004', '0', 'down'), true);
  assert.equal(fitsShown('-0.4', '0', 'down'), true);
  assert.equal(fitsShown('1', '0', 'down'), false);
  assert.equal(fitsShown('1699', '1600', 'down'), true);
  assert.equal(fitsShown('1699', '1600'), false);
  assert.equal(fitsShown('1601', '1700', 'up'), true);
  assert.equal(fitsShown('1.23E5', '1.2E5', 'down'), true);
  assert.equal(fitsShown('x', '1', 'down'), false);
  assert.equal(fitsShown('1', 'x', 'up'), false);
});

test('roundingOf: near when the nearest gives it, else down or up, else null; with the yen, spaces and U+2212 of the page', () => {
  assert.equal(roundingOf('2.786', '2.79'), 'near');
  assert.equal(roundingOf('2.785561', '2.78'), 'down');
  assert.equal(roundingOf('2.781', '2.79'), 'up');
  assert.equal(roundingOf('2.5', '9'), null);
  assert.equal(roundingOf('1699', '1 600円'), 'down');
  assert.equal(roundingOf('1648', '1 600円'), 'near');
  assert.equal(roundingOf('-2.785561', '−2.78'), 'down');
  assert.equal(roundingOf('2.80', '2.80'), 'near');
  assert.equal(roundingOf('2.8049', '2.80'), 'near');
  assert.equal(roundingOf('2.809', '2.80'), 'down');
  assert.equal(roundingOf('x', '1'), null);
  assert.equal(roundingOf('1', 'x'), null);
});

test('random decimals of 1 to 20,000 digits cut (down) or rounded up to fewer digits: roundingOf finds a rounding that gives them', () => {
  const r = rand(77);
  for (const c of CLASSES.slice(0, 5)) for (let i = 0; i < Math.min(c.cases, 60); i++) {
    const v = decimal(r, r.int(c.lo, c.hi)).replace(/^-/, '');
    if (v.indexOf('.') < 0 || v.length - v.indexOf('.') < 3) continue;
    const keep = v.indexOf('.') + 2, cut = v.slice(0, keep);
    const h = roundingOf(v, cut);
    assert.ok(h === 'near' || h === 'down', v.slice(0, 40) + ' → ' + cut + ': ' + h);
    assert.ok(fitsShown(v, cut, 'down'));
  }
});
