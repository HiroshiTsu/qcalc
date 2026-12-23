// core/src/width.ts (fix/rounded-refs-221, NG-97): the zeros at the end of an approximate decimal that are sure. The values are the engine's (12-23).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ends, bare, bareIn, padSure } from '../src/width.ts';
const pad = (d: string, v: string, p = 15): string => { const e = ends(v); assert.ok(e, v); return padSure(d, e, p); };

test('WD1 a rounded value gets its zeros back, up to the digits asked for', () => {
  assert.equal(pad('1.13', 'interval(1.129999999999999999999999999999999999999999996, 1.130000000000000000000000000000000000000000005)'), '1.13000000000000');
  assert.equal(pad('1.13', 'interval(1.12999999999999999999999999999999995, 1.13000000000000000000000000000000003)', 5), '1.1300');
  assert.equal(pad('1200000', 'interval(1199999.999999999999999999999999999999999999958, 1200000.000000000000000000000000000000000000024)'), '1200000.00000000');
  assert.equal(pad('−2.5E−30', 'interval(-2.50000000000000000000000000000000001E-30, -2.49999999999999999999999999999999999E-30)'), '−2.50000000000000E−30');
  assert.equal(pad('7', '7'), '7.00000000000000'); assert.equal(pad('1.5E20', '150000000000000000000', 4), '1.500E20');
});
test('WD2 a value the engine knows to fewer digits gets none it does not know', () => {
  assert.equal(pad('0.390241861864', 'interval(0.3902418618635325715785998735924052067435866595, 0.3902418618642754878694368447639758105388860266)'), '0.390241861864');
  assert.equal(pad('20.1', 'interval(20.105, 20.115)'), '20.1');
  assert.equal(pad('1.5', 'interval(1.49999, 1.50001)'), '1.5000'); // (1.5000 ± 0.00005, not 1.50000 ± 0.000005)
  assert.equal(pad('1.5', 'interval(1.49995, 1.50005)'), '1.5000'); assert.equal(pad('1.5', 'interval(1.499949, 1.50005)'), '1.500');
  assert.equal(pad('1.5', 'interval(1.4, 1.6)'), '1.5'); assert.equal(pad('3', '8'), '3'); // (not of this value: as it was)
});
test('WD3 by how far the value may be from it (asked of the engine)', () => {
  assert.equal(padSure('1.13', { err: '4.20389539297445E−45' }, 15), '1.13000000000000');
  assert.equal(padSure('0.390241861864', { err: '0.000000000000371458145418486' }, 15), '0.390241861864');
  assert.equal(padSure('2.631869608418', { err: '0.000000000000055' }, 15), '2.631869608418'); // (NG-126: rounded from 2.63186960841805 ± 5E−15)
  assert.equal(padSure('1.13', { err: '0' }, 6), '1.13000'); assert.equal(padSure('1.13', { err: 'ans' }, 6), '1.13');
});
test('WD4 as it was: enough digits, 0, no decimal', () => {
  assert.equal(pad('1.23456789012345', '1.23456789012345'), '1.23456789012345'); assert.equal(pad('0', '0.000'), '0');
  for (const t of ['√(2)', '1/3', '1.13 m', '']) assert.equal(padSure(t, ['1', '1'], 15), t);
  for (const v of ['1.13 m', '[1 2]', 'interval(1, 2) + i', 'interval(1, 2)*interval(1, 2)', '']) assert.equal(ends(v), null, v);
  assert.equal(padSure('1.13', ['1.13', '1.13'], 0), '1.13'); assert.equal(padSure('1.13', ['1E−2000000', '1'], 15), '1.13');
});
test('WD5 without the zeros', () => {
  assert.equal(bareIn('20.110000 + 1200.0i ≈ 1.50E3 x100'), '20.11 + 1200i ≈ 1.5E3 x100'); assert.equal(bareIn('1.2.30'), '1.2.30');
  for (const [a, b] of [['1.13000', '1.13'], ['1200000.000', '1200000'], ['−2.500E−30', '−2.5E−30'], ['120', '120'], ['5.0E3', '5E3'], ['0', '0'], ['1.10', '1.1'], ['10E5', '10E5']] as const) assert.equal(bare(a), b);
});
test('WD6 200,000 digits: in a moment', () => {
  const t0 = Date.now(), one = '1.' + '0'.repeat(30000) + '1'; ends('interval(' + one + ', ' + one + ')'); padSure('1.13', [one, one], 200000); padSure('1.13', ['1.13', '1.13'], 200000); bare('1.' + '0'.repeat(200000));
  assert.ok(Date.now() - t0 < 1000, String(Date.now() - t0));
});
