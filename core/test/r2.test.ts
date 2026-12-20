// Unit tests of core/src/codec.ts and core/src/result.ts (R2). isShownRounded was moved from keepResult of app.js (fix/pilot-price-split-reading,
// QRF-01): its cases are those of 2.1.1, compared with the old line kept below as it was.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { saveChecked, restoreSafely, registry } from '../src/codec.ts';
import type { Codec, Decoded } from '../src/codec.ts';
import { shownDec, isShownRounded, valueForNext } from '../src/result.ts';
import { decEq } from '../src/numbers.ts';
import { rand, decimal, CLASSES } from './gen.ts';

// a small form: a list of numbers written one a line
const lines: Codec<string[]> = { kind: 'lines', version: 1, encode: (v) => v.join('\n'), decode: (t) => ({ ok: true, value: t ? t.split('\n') : [] }), keys: (v) => v.slice() };
const variant = (o: { drop?: number; change?: number; throwIn?: 'encode' | 'decode' | 'keys'; no?: boolean; notText?: boolean }): Codec<string[]> => ({
  kind: 'v', version: 1,
  encode: (v) => { if (o.throwIn === 'encode') throw new Error('e'); return o.notText ? (5 as unknown as string) : v.join('\n'); },
  decode: (t): Decoded<string[]> => {
    if (o.throwIn === 'decode') throw new Error('d');
    if (o.no) return { ok: false, why: 'format' };
    const v = t ? t.split('\n') : [];
    if (o.drop !== undefined) v.splice(o.drop, 1);
    if (o.change !== undefined) v[o.change] = 'x';
    return { ok: true, value: v };
  },
  keys: (v) => { if (o.throwIn === 'keys') throw new Error('k'); return v.slice(); }
});

test('saveChecked: the text when every item comes back the same; else why and where, and no text', () => {
  const ok = saveChecked(lines, ['1', '2', '3']);
  assert.ok(ok.ok && ok.text === '1\n2\n3');
  const drop = saveChecked(variant({ drop: 1 }), ['1', '2', '3']);
  assert.ok(!drop.ok && drop.why === 'count' && drop.at === 2 && !('text' in drop));
  const ch = saveChecked(variant({ change: 2 }), ['1', '2', '3']);
  assert.ok(!ch.ok && ch.why === 'differs' && ch.at === 2);
  const ch0 = saveChecked(variant({ change: 0 }), ['1', '2', '3']);
  assert.ok(!ch0.ok && ch0.why === 'differs' && ch0.at === 0);
  const e = saveChecked(variant({ throwIn: 'encode' }), ['1']);
  assert.ok(!e.ok && e.why === 'encode' && e.at === -1 && e.detail === 'e');
  const nt = saveChecked(variant({ notText: true }), ['1']);
  assert.ok(!nt.ok && nt.why === 'encode');
  const d = saveChecked(variant({ throwIn: 'decode' }), ['1']);
  assert.ok(!d.ok && d.why === 'decode' && /threw: d/.test(d.detail));
  const no = saveChecked(variant({ no: true }), ['1']);
  assert.ok(!no.ok && no.why === 'decode' && no.detail === 'format');
  const k = saveChecked(variant({ throwIn: 'keys' }), ['1']);
  assert.ok(!k.ok && k.why === 'decode' && k.detail === 'k');
  const empty = saveChecked(lines, []);
  assert.ok(empty.ok && empty.text === '');
  // one item more read than written
  const more: Codec<string[]> = Object.assign({}, lines, { decode: (t: string): Decoded<string[]> => ({ ok: true, value: t.split('\n').concat('y') }) });
  const m = saveChecked(more, ['1']);
  assert.ok(!m.ok && m.why === 'count' && m.at === 1 && m.detail === '1 written, 2 read');
});

test('restoreSafely: only a decode that read all of it; a throw, a no, nothing, or not a text give nothing', () => {
  assert.deepEqual(restoreSafely(lines, 'a\nb'), { ok: true, value: ['a', 'b'] });
  assert.deepEqual(restoreSafely(variant({ throwIn: 'decode' }), 'a'), { ok: false, why: 'threw: d' });
  assert.deepEqual(restoreSafely(variant({ no: true }), 'a'), { ok: false, why: 'format' });
  assert.deepEqual(restoreSafely(Object.assign({}, lines, { decode: () => null as unknown as Decoded<string[]> }), 'a'), { ok: false, why: 'nothing read' });
  assert.deepEqual(restoreSafely(Object.assign({}, lines, { decode: () => ({ ok: false }) as unknown as Decoded<string[]> }), 'a'), { ok: false, why: 'not read' });
  assert.deepEqual(restoreSafely(Object.assign({}, lines, { decode: () => ({ ok: 'yes', value: [] }) as unknown as Decoded<string[]> }), 'a'), { ok: false, why: 'not read' });
  assert.deepEqual(restoreSafely(lines, 5 as unknown as string), { ok: false, why: 'not a text' });
});

test('registry: a form once by its name, with its parts; get and kinds', () => {
  const r = registry();
  assert.equal(r.add(lines), lines);
  assert.equal(r.get('lines'), lines);
  assert.equal(r.get('none'), null);
  assert.throws(() => r.add(lines), RangeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: '' })), TypeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'a', version: 0 })), TypeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'b', version: 1.5 })), TypeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'c', keys: undefined }) as unknown as Codec<string[]>), TypeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'c2', encode: undefined }) as unknown as Codec<string[]>), TypeError);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'c3', decode: undefined }) as unknown as Codec<string[]>), TypeError);
  assert.throws(() => r.add(null as unknown as Codec<string[]>), TypeError);
  r.add(Object.assign({}, lines, { kind: 'a2', version: 2 }));
  assert.deepEqual(r.kinds(), ['a2', 'lines']);
  assert.ok(Object.isFrozen(r));
});

// keepResult of release/2.1.1 (99d4fe8), the comparison of a value worked out exactly with the number shown, as it was
const oldRounded = (t: string, value: string): boolean => {
  const sd = String(t).replace(/\s*円$/, '').replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/×10\^([+-]?\d+)$/, 'e$1');
  return !decEq(sd, value);
};

test('isShownRounded: the cases of QRF-01 and the same answer as keepResult of 2.1.1 on random numbers of 1 to 200,000 digits', () => {
  assert.equal(isShownRounded('1 648', '1648'), false);
  assert.equal(isShownRounded('1 648円', '1648'), false);
  assert.equal(isShownRounded('−5', '-5'), false);
  assert.equal(isShownRounded('1.4 × 10^24', '1400000000000000000000000'), false);
  assert.equal(isShownRounded('1.4 × 10^24', '1398765432109876543210987'), true);
  assert.equal(isShownRounded('33.3', '33.33333'), true);
  assert.equal(isShownRounded('12345678901234567', '12345678901234568'), true);
  assert.equal(isShownRounded('abc', '1'), true);
  assert.equal(isShownRounded('1', 'abc'), true);
  const r = rand(4242);
  for (const c of CLASSES) for (let i = 0; i < Math.min(c.cases, 40); i++) {
    const v = decimal(r, r.int(c.lo, c.hi)), shownSame = v.replace(/^-/, '−'), cut = v.length > 3 ? v.slice(0, -1) : v + '1';
    for (const t of [shownSame, cut, shownSame + '円', ' ' + shownSame + ' 円']) assert.equal(isShownRounded(t, v), oldRounded(t, v), t.slice(0, 40));
  }
});

test('shownDec and valueForNext: every digit of the number shown; the exact value first; nothing for an approximate text', () => {
  assert.equal(shownDec('12 345 678 901 234 567 890円'), '12345678901234567890');
  assert.equal(shownDec('−0.50'), '-0.5');
  assert.equal(shownDec('1.5 × 10^3'), '1500');
  assert.equal(shownDec('2 m'), null);
  assert.equal(shownDec(''), null);
  assert.equal(shownDec(null as unknown as string), null);
  const big = '9'.repeat(200000);
  assert.equal(shownDec(big + '円'), big);
  assert.equal(valueForNext({ shown: '33.3', exact: '33.333333333333333333', approx: true, rounding: null }), '33.333333333333333333');
  assert.equal(valueForNext({ shown: '1 458円', exact: null, approx: false, rounding: null }), '1458');
  assert.equal(valueForNext({ shown: '≈ 1.4', exact: null, approx: true, rounding: null }), null);
  assert.equal(valueForNext({ shown: '1 458円', exact: 'x', approx: false, rounding: null }), '1458');
  assert.equal(valueForNext({ shown: '100円', exact: '99', approx: false, rounding: { byUser: true, step: '1', mode: 'down' } }), '99');
});

test('codec: the words of each refusal (what a person or a log reads), and a thrown text', () => {
  const d = saveChecked(variant({ throwIn: 'decode' }), ['1']);
  assert.ok(!d.ok && d.at === -1);
  const no = saveChecked(variant({ no: true }), ['1']);
  assert.ok(!no.ok && no.at === -1);
  const k = saveChecked(variant({ throwIn: 'keys' }), ['1']);
  assert.ok(!k.ok && k.at === -1);
  const nt = saveChecked(variant({ notText: true }), ['1']);
  assert.ok(!nt.ok && nt.at === -1 && nt.detail === 'not a text');
  const ch = saveChecked(variant({ change: 2 }), ['1', '2', '3']);
  assert.ok(!ch.ok && ch.detail === 'item 2');
  // a text thrown, not an Error
  const s: Codec<string[]> = Object.assign({}, lines, { decode: (): Decoded<string[]> => { throw 'plain words'; } });
  assert.deepEqual(restoreSafely(s, 'a'), { ok: false, why: 'threw: plain words' });
  const se: Codec<string[]> = Object.assign({}, lines, { encode: (): string => { throw 'no'; } });
  const r1 = saveChecked(se, ['1']);
  assert.ok(!r1.ok && r1.detail === 'no');
  assert.deepEqual(restoreSafely(Object.assign({}, lines, { decode: () => ({ ok: false, why: '' }) as Decoded<string[]> }), 'a'), { ok: false, why: 'not read' });
  const r = registry();
  r.add(lines);
  assert.throws(() => r.add(lines), /^RangeError: codec lines is registered already$/);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: 'z', keys: undefined }) as unknown as Codec<string[]>), /^TypeError: codec z: encode, decode and keys$/);
  assert.throws(() => r.add(Object.assign({}, lines, { kind: '' })), /^TypeError: codec: a kind and a version from 1$/);
});

test('QRF-33 isShownRounded: a % shown is compared in % with its value (50 % and 50: not rounded; 33.333 % and 33.333…: rounded)', () => {
  assert.equal(isShownRounded('50 %', '50'), false);
  assert.equal(isShownRounded('50%', '50'), false);
  assert.equal(isShownRounded('33.333 %', '33.333333333333333333'), true);
  assert.equal(isShownRounded('1 600円', '1600'), false);
  assert.equal(isShownRounded('50 %', '0.5'), true);
  assert.equal(isShownRounded('% 50', '50'), true);
});
