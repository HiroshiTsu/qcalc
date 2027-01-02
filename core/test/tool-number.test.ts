// The number of an answer of a tool, its number and its unit apart (2.6.0, refactor/history-260): whatever names the user has, #n is that many of the unit, or is said not to be usable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { answered, insertText, ofRow, toolNumber } from '../src/value.ts';
import { longOf } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';

const UNITS = ['byte', 'kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'kiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'bit', 's', 'ms', 'µs', 'ns', 'min', 'h'];
const sent = (t: string): string => { const n = parse(t), e = n.k === 'refused' || n.k === 'other' ? n.k : forEngine(n); return typeof e === 'string' ? e : 'other'; };
const row = (input: string, p: object = {}) => ({ tool: 'mc', input, noans: true, result: 'x', ...p });
test('what a tool keeps: a decimal or a fraction, and a unit of the computer', () => {
  for (const [t, num, unit] of [['3', '3', ''], ['-3.5', '-3.5', ''], ['1/3', '1/3', ''], ['1.5E-3', '1.5E-3', ''], ['10584000 byte', '10584000', 'byte'], ['(1/3) ms', '(1/3)', 'ms'], ['-1.5E-3 GiB', '-1.5E-3', 'GiB']] as const) assert.deepEqual(toolNumber(t), { num, unit }, t);
  for (const t of ['', 'x', '3 m', '1/3 ms', '(1/3)', '3  byte', '3 byte ', '3.', 3, null, undefined, '9'.repeat(2001)]) assert.equal(toolNumber(t), null, String(t).slice(0, 20));
  assert.equal(toolNumber('9'.repeat(2000) + ' bit')!.num.length, 2000);
});
test('#n of it is an amount of the unit with any names of the user\'s (R03: byte := 5), or nothing; KiB too, which the tools write kiB', () => {
  try {
    for (const u of UNITS) {
      const e = u === 'kiB' ? 'KiB' : u, long = longOf(u), names = [...new Set([e, long, long + 's', ...Array.from(u)])];
      useDefined(null);
      assert.equal(sent(insertText(row('3 ' + u)) + ' × 2'), '(3*' + e + ')*2');
      for (let m = 1; m < 1 << names.length; m++) {
        const own = names.filter((_, i) => m >> i & 1); useDefined(() => own);
        for (const num of ['3', '-3', '(1/3)', '1.5E-3']) {
          const h = row(num + ' ' + u), t = insertText(h), k = ofRow(h);
          assert.equal(k && k.text, t);
          if (t === null) assert.ok(own.includes(e) && own.includes(long) && own.includes(long + 's'), u + ' with ' + own); else assert.doesNotMatch(sent(t + ' × 2'), /__v|refused|other|"/, u + ' with ' + own + ': ' + t);
        }
      }
    }
    useDefined(() => ['byte', 'bytes']);
    assert.equal(insertText(row('3 byte')), null);
    assert.equal(insertText(row('3')), '3');
    assert.equal(insertText({ input: '3 byte', result: '3 byte' }), '(3 (kilobyte/1000))'); // (a calculation: unitsKept, vars.ts; until 2.6.0, L06, "(3 byte)", 3 × the user's byte)
  } finally { useDefined(null); }
});
test('the mark "approximate" goes with it, with a unit or without', () => {
  const long = '3.14159265358979324', k = ofRow(row(long + ' ms', { approx: true }))!;
  assert.deepEqual([k.text, k.exact, k.near], ['(' + long + ' ms)', false, [long]]);
  assert.deepEqual(ofRow(row('3 ms', { approx: true, near: ['3'] }))!.exact, false);
  assert.equal(ofRow(row('3 ms'))!.exact, true);
  for (const near of ['3', '3 ms']) assert.deepEqual(ofRow(row('3 ms', { approx: true, near: [near] }))!.near, ['3']); // (as a line has it, and as it came back from a file)
});
test('ans + 0 after a value with a ± is kept as that value, without the brackets it was put in with (L28)', () => {
  assert.equal(answered('(15.370368±0.000003)', '', { expr: 'ans + 0', approx: true }).input, '15.370368±0.000003');
  assert.equal(answered('(−2.0±0.1)', '', { expr: 'ans', approx: false }).input, '−2.0±0.1');
  assert.equal(answered('(1 + 2) × (3±1)', '', { expr: 'x', approx: false }).input, '(1 + 2) × (3±1)');
});
