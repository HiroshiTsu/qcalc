// Property tests of core/src/numbers.ts with the random numbers of gen.ts (R1, refactor-design.md version 7 §8.5): from 1 to 200,000
// significant digits, the three number formats, groups of three or none, full-width digits, the words of a box (円, %, 割, 万). The
// expected values come from gen.ts (scaled BigInts and texts), not from the code tested. A failure names its seed and its case: run
// it again with QCALC_SEED=<seed> node --test core/test/props.test.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readAmount, decOf, decText, decCmp, decAdd, decMul, parseDec, decEq, exactDec, groupThree, POLICY, dec } from '../src/numbers.ts';
import { rand, CLASSES, decimal, written, FORMATS, refCmp, shortest, scaled, fromScaled } from './gen.ts';
import type { Rand } from './gen.ts';

const SEED = process.env.QCALC_SEED ? Number(process.env.QCALC_SEED) >>> 0 : 20261219;
const each = (name: string, f: (r: Rand, n: number, at: string) => void): void => {
  for (const [ci, c] of CLASSES.entries()) {
    const r = rand(SEED + 7919 * ci + name.length);
    for (let i = 0; i < c.cases; i++) f(r, r.int(c.lo, c.hi), name + ' seed ' + SEED + ' class ' + c.lo + '–' + c.hi + ' case ' + i);
  }
};

test('write → read: a decimal written in a format (groups, full-width) reads back as the same shortest decimal', () => {
  each('rt', (r, n, at) => {
    const d = decimal(r, n), nf = r.pick(FORMATS);
    const t = written(d, { dec: nf.dec, group: nf.group, grouped: r.chance(0.6), fullWidth: r.chance(0.15) });
    const a = readAmount(t, nf, POLICY.any);
    assert.equal(a.kind, 'num', at + ': ' + t.slice(0, 80));
    if (a.kind === 'num') assert.equal(a.dec, shortest(d), at);
  });
});

test('the words of a box: 円 and 万 for money, % and 割 for a rate; another box refuses them (bad, never empty)', () => {
  each('words', (r, n, at) => {
    const d = decimal(r, Math.min(n, 2000)).replace(/^-/, ''), nf = FORMATS[0];
    const t = written(d, { dec: '.', group: ',', grouped: false, fullWidth: false });
    const yen = readAmount(t + r.pick(['円', ' 円']), nf, POLICY.money);
    assert.ok(yen.kind === 'num' && yen.dec === shortest(d), at + ' 円');
    const pct = readAmount(t + '%', nf, POLICY.rate);
    assert.ok(pct.kind === 'num' && pct.dec === shortest(d), at + ' %');
    // 割 is tenths: x割 is 10x %
    const wari = readAmount(t + '割', nf, POLICY.rate), ten = scaled(d);
    assert.ok(wari.kind === 'num' && wari.dec === fromScaled(ten.n * 10n, ten.k), at + ' 割');
    // a whole number of 万 (×10,000)
    if (d.indexOf('.') < 0) { const man = readAmount(d + '万', nf, POLICY.count); assert.ok(man.kind === 'num' && man.dec === shortest(d + '0000'), at + ' 万'); }
    assert.equal(readAmount(t + '%', nf, POLICY.money).kind, 'bad', at + ' % in money');
    assert.equal(readAmount(t + '円', nf, POLICY.rate).kind, 'bad', at + ' 円 in a rate');
  });
});

test('not a number is "bad", never "empty": 1.2.3, 2 3, two signs, a letter inside', () => {
  each('bad', (r, n, at) => {
    const a = decimal(r, Math.min(n, 3000)).replace(/^-/, ''), b = decimal(r, 5).replace(/^-/, '').replace('.', '');
    for (const t of [a + ' ' + b, a.replace(/^(\d)/, '$1x'), '--' + a, a + '.' + b + '.1']) {
      const got = readAmount(t, FORMATS[0], POLICY.any);
      assert.equal(got.kind, 'bad', at + ': ' + t.slice(0, 60));
    }
  });
});

test('decCmp is the comparison of the scaled BigInts; decEq agrees', () => {
  each('cmp', (r, n, at) => {
    const a = decimal(r, n), b = r.chance(0.2) ? a : r.chance(0.5) ? decimal(r, n) : a.replace(/(\d)$/, (c) => String((Number(c) + 1) % 10));
    const x = decOf(a), y = decOf(b);
    assert.ok(x && y, at);
    if (x && y) {
      assert.equal(decCmp(x, y), refCmp(a, b), at);
      assert.equal(decEq(a, b), refCmp(a, b) === 0, at);
    }
  });
});

test('a + b − b is a; a × 1 is a; decText is the shortest text', () => {
  each('arith', (r, n, at) => {
    const a = decimal(r, n), b = decimal(r, r.int(1, Math.min(n, 5000)));
    const x = decOf(a), y = decOf(b);
    assert.ok(x && y, at);
    if (x && y) {
      const back = decAdd(decAdd(x, y), dec(-y.m, y.e));
      assert.equal(decText(back), shortest(a), at);
      assert.equal(decText(decMul(x, dec(1n, 0))), shortest(a), at);
      assert.equal(decText(x), shortest(a), at);
    }
  });
});

test('exactDec: the fraction is the decimal (n × 10^k = m × d); parseDec reads E notation as the same number', () => {
  each('frac', (r, n, at) => {
    const a = decimal(r, Math.min(n, 20000)), f = exactDec(a), s = scaled(a);
    assert.ok(f, at);
    if (f) assert.equal(f[0] * 10n ** BigInt(s.k), s.n * f[1], at);
    // m.ddd E±x
    const sh = shortest(a), neg = sh.charAt(0) === '-', body = (neg ? sh.slice(1) : sh).replace('.', ''), lead = body.replace(/^0+/, '');
    if (lead) {
      const x = (neg ? sh.slice(1) : sh).indexOf('.'), intLen = x < 0 ? body.length : x, lz = body.length - lead.length, e = intLen - lz - 1;
      const sci = (neg ? '-' : '') + lead.charAt(0) + (lead.length > 1 ? '.' + lead.slice(1) : '') + 'E' + (e >= 0 ? '+' : '') + e;
      const p = parseDec(sci);
      assert.ok(p && decText(p) === sh, at + ': ' + sci.slice(0, 60));
    }
  });
});

test('groupThree: the digits come back without the separators; every group but the first has 3', () => {
  each('group', (r, n, at) => {
    const d = decimal(r, n).replace(/^-/, '').replace(/\..*$/, ''), sep = r.pick([',', '.', ' ', '\u202f']);
    const g = groupThree(d, sep), parts = g.split(sep);
    assert.equal(parts.join(''), d, at);
    assert.ok(parts.slice(1).every((p) => p.length === 3) && parts[0].length >= 1 && parts[0].length <= 3, at);
  });
});
