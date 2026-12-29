// core/src/width.ts (fix/rounded-refs-221, NG-97): the zeros at the end of an approximate decimal that are sure. The values are the engine's (12-23).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ends, bare, bareIn, padSure, nearIn, longIn, spanOf } from '../src/width.ts';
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
  // (BS-2: a number of base 16, whose digits are letters too: only the zeros at its very end go)
  for (const [t, e] of [['0x1.57870C4592', '0x1.57870C4592'], ['0x3.70EE56F1D0', '0x3.70EE56F1D'], ['0x10.000 + 0x12.570 × i', '0x10 + 0x12.57 × i'], ['0xB1.50E0±0x0.0010', '0xB1.50E±0x0.001'], ['0xF0.10', '0xF0.1'], ['0x100', '0x100'], ['01.2570±00.0010', '01.257±00.001']] as const) assert.equal(bareIn(t), e, t);
  for (const [a, b] of [['1.13000', '1.13'], ['1200000.000', '1200000'], ['−2.500E−30', '−2.5E−30'], ['120', '120'], ['5.0E3', '5E3'], ['0', '0'], ['1.10', '1.1'], ['10E5', '10E5']] as const) assert.equal(bare(a), b);
});
test('WD6 200,000 digits: in a moment', () => {
  const t0 = Date.now(), one = '1.' + '0'.repeat(30000) + '1'; ends('interval(' + one + ', ' + one + ')'); padSure('1.13', [one, one], 200000); padSure('1.13', ['1.13', '1.13'], 200000); bare('1.' + '0'.repeat(200000));
  assert.ok(Date.now() - t0 < 1000, String(Date.now() - t0));
});
test('WD7 the approximate decimals of a value with a unit, a variable, i, or in a list (NG-119)', () => {
  const V = 'interval(0.3902418618635325715785998735924052, 0.3902418618642754878694368447639759)';
  assert.deepEqual(nearIn('390.241861864 mm', V + ' m', 15), ['390.241861864']);
  assert.deepEqual(nearIn('0.390241861864x + 1.5', V + '*x+1.500000000', 15), ['0.390241861864']);
  assert.deepEqual(nearIn('−0.390241861864 + 2i', 'interval(-0.3902418618642754878, -0.39024186186353257157)+2.000*i', 15), ['0.390241861864']);
  // (NW-1: the interval of the ± in it is of that number alone: the 1 was given ±0.5; 6i beside 2±0.05 has an interval of its own, NG-225)
  assert.deepEqual(nearIn('rem(9.0±1.0, 1 m)', 'rem(interval(8.0, 10.0), 1 m)', 15), []);
  assert.deepEqual(nearIn('0.39024 × rem(9.0±1.0, 1 m)', V + ' × rem(interval(8.0, 10.0), 1 m)', 5).length, 1);
  assert.deepEqual(nearIn('1.13 m', 'interval(1.129999999999999999999999999999996, 1.130000000000000000000000000000005) m', 15), ['1.13000000000000']);
  assert.deepEqual(nearIn('[−1.87938524157182  1.5  0.347296355333861]', '[interval(-1.879385241571816768, -1.879385241571816767) 1.50000 interval(0.34729635533386069, 0.34729635533386070)]', 15), ['1.87938524157182', '0.347296355333861']);
  assert.deepEqual(nearIn('1E3 m', 'interval(999.9999999999999, 1000.0000000000001) m', 6), ['1.00000E3']);
  // (none: exact; one decimal is width's own; an exact form whose value is one interval; text that is not a value)
  for (const [t, v] of [['1.7 m', '1.700 m'], ['0.39', V], ['123456789 / (√(2) × 25000000)', V], ['√(2) m', V + ' m'], ['(17 / (√(2) × 5)) m', 'interval(2.404163056034261582962, 2.404163056034261582963) m'], ['x1.13', 'interval(1.1299999, 1.1300001) m'], ['', V + ' m']] as const) assert.deepEqual(nearIn(t, v, 15), [], t);
});
test('WD8 where the value is not known: a long decimal that was not typed', () => {
  assert.deepEqual(longIn('390.241861864 mm', 'integrate(sqrt(sin(x^3)), 0, 1) × 1 m', 15), ['390.241861864']);
  // (the digits typed in groups are typed: tan(27 435.853 435) M+ was kept with 27435.853435±5E−7, NG-724)
  for (const e of ['tan(27 435.853 435)', 'tan(27\u202f435.853\u202f435)', 'tan(２７４３５．８５３４３５)']) assert.deepEqual(longIn('tan(27435.853435)', e, 14), [], e);
  assert.deepEqual(longIn('tan(27435.853435)', 'tan(27 436.853 435)', 14), ['27435.853435']);
  for (const [t, e] of [['1.23456789012345 m', '1.23456789012345 m'], ['1.13 m', 'exp(ln(1.13)) m'], ['0.12345678 m', ''], ['123456789012345 m', '']] as const) assert.deepEqual(longIn(t, e, 15), [], t);
});
test('WD9 long and many: in a moment', () => {
  const t0 = Date.now(), n = Array.from({ length: 150 }, (_x, i) => '1.' + String(1e14 + i * 7919)), v = '[' + n.map((t) => 'interval(' + t + '1, ' + t + '2)').join(' ') + ']';
  assert.equal(nearIn('[' + n.join('  ') + ']', v, 17).length, 150); nearIn('1.5 m', 'interval(' + '9'.repeat(39000) + ', ' + '9'.repeat(39000) + ') m', 15); longIn('1'.repeat(40000), '', 15);
  assert.ok(Date.now() - t0 < 1500, String(Date.now() - t0));
});
// (NG-603) the value itself, where the digits shown say less than what is known
test('WD10 how far a value is known, beyond its digits', () => {
  const at = (d: string, a: string, b: string, p = 15): string => spanOf(d, [a, b], p);
  assert.equal(at('34.26896792032', '34.26896792032144999999999999999999999999999982', '34.26896792032155000000000000000000000000000015'), '34.2689679203215±501E-16');
  assert.equal(at('−34.26896792032', '-34.26896792032155', '-34.26896792032145'), '−34.2689679203215±5E-14');
  assert.equal(at('3.426896792032E−19', '3.426896792032145E-19', '3.426896792032155E-19'), '3.42689679203215E-19±5E-34');
  // its digits say as much, all the digits asked for are there, no ends, 0
  assert.equal(at('0.390241861864', '0.3902418618635', '0.3902418618645'), ''); assert.equal(at('32.2689679203215', '32.26896792032153', '32.26896792032154'), '');
  assert.equal(at('0', '-1E-20', '1E-20'), ''); assert.equal(at('1.5', '1.5x', '1.6'), ''); assert.equal(at('0.001', '-1E-9', '1E-9'), '');
});
test('WD11 the ends are always inside what is told', () => {
  const big = (t: string, x: number): bigint => { const m = /^([−-]?)(\d+)(?:\.(\d+))?(?:E([−+-]?\d+))?$/.exec(t); assert.ok(m, t); return BigInt(m[2] + (m[3] || '')) * (m[1] ? -1n : 1n) * 10n ** BigInt(Number((m[4] || '0').replace('−', '-')) - (m[3] || '').length - x); };
  let seed = 7, told = 0; const rnd = (n: number): number => { seed = (seed * 48271) % 2147483647; return seed % n; };
  for (let i = 0; i < 4000; i++) {
    const p = 5 + rnd(30), e = rnd(60) - 30, neg = rnd(2) ? '-' : '', k = 1 + rnd(p - 1); let m = String(1 + rnd(9)); while (m.length < p + 12) m += String(rnd(10));
    const w = BigInt(1 + rnd(999)) * 10n ** BigInt(rnd(10)), lo = BigInt(neg + m) - w, hi = BigInt(neg + m) + w, E = 'E' + (e - m.length), dec = neg + m[0] + (k > 1 ? '.' + m.slice(1, k) : '') + 'E' + (e - 1);
    const s = spanOf(dec, [lo + E, hi + E], p); if (!s) continue; told++;
    const [c, f] = s.split('±') as [string, string], x = -200, C = big(c, x), F = big(f, x);
    assert.ok(C - F <= big(lo + E, x) && C + F >= big(hi + E, x), [dec, lo + E, hi + E, s].join(' ')); assert.ok(F * 100n <= 52n * 10n ** 0n * big('1' + 'E' + (e - 1 - (k - 1)), x), 'narrower than its digits ' + s);
  }
  assert.ok(told > 1000, String(told));
  const t0 = Date.now(), L = '1.' + '3'.repeat(200000); spanOf('1.3', [L, L], 200000); spanOf('1.3', [L.slice(0, 30000), L.slice(0, 30001)], 15000); assert.ok(Date.now() - t0 < 500, String(Date.now() - t0));
});
test('NG-225 a number typed beside a function is not the answer’s decimal, known further than its digits', () => {
  assert.deepEqual(nearIn('2 × cos(3 rad)² × √(cos(3 rad))', 'interval(1.950337418774419452916841768673103908550979022, 1.950337418774419452916841768673103908550979034)*i', 15), []);
  assert.deepEqual(nearIn('cos(1 t·rad) + sin(30 rad)', 'cos(rad*t)+interval(-0.9880316240928617899877489072944581504868079489, -0.9880316240928617899877489072944581504868079474)', 15), []);
  assert.deepEqual(nearIn('1.13 m', 'interval(1.129999999999999999999999999999999, 1.130000000000000000000000000000001)*m', 15), ['1.13000000000000']);
  assert.equal(nearIn('390.24186186 mm', 'interval(0.39024186186353257157, 0.3902418618642754878)*m', 15).length, 1);
  assert.equal(nearIn('0.39 + 2i', 'interval(0.3866, 0.3934)+2*i', 15).length, 1);
});

test('W12 a value with its width beside it, 4.5±2.3 m, has no approximate decimal (NG-233)', () => {
  const v = 'interval(2.250000000000000000000, 6.750000000000000000000)';
  assert.deepEqual(nearIn('4.5±2.3 m', v + ' m', 15), []);
  assert.deepEqual(nearIn('26±13 MJ·W·s', 'interval(12.96, 38.88) MJ*W*s', 15), []);
  assert.deepEqual(nearIn('[4.5±2.3  1.13]', '[' + v + ' interval(1.129999999999999999999999999999996, 1.130000000000000000000000000000005)]', 15), ['1.13000000000000']);
  assert.deepEqual(longIn('0.390241861864123±0.000000000012345 m', '', 15), []);
});
