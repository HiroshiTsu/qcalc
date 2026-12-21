// Unit tests of core/src/settings.ts and core/src/history.ts (R1). checkRow was moved from histLineCheck of app.js (2.0.0, 0-A-1):
// the old function is kept below as it was in 2.1.1 (a copy, so that the test needs no git history) and both are run on the same
// 20,000 random lines; they must give the same answer and leave the line the same.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { snapshot, touchedNames } from '../src/settings.ts';
import { checkRow, FORMAT, MAX_LINE_NO, uniqueNumbers, nextNumber } from '../src/history.ts';
import { rand } from './gen.ts';

// app/assets/app.js of release/2.1.1 (99d4fe8), lines 1165–1176, as they were, but for the number of a line ((2.2.0, QRF-39): checked
// before the line of a tool returns, a whole number from 1 to 999,999,999; it was any whole number above 0, and none for a tool)
function histLineCheck(h: any): 0 | 1 | 2 { // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!(h && typeof h === 'object' && !Array.isArray(h))) return 0;
  let fixed = false;
  for (const k of ['expr', 'result']) if (typeof h[k] === 'number' && isFinite(h[k])) { h[k] = String(h[k]); fixed = true; }
  if ('n' in h && !(Number.isSafeInteger(h.n) && h.n > 0 && h.n <= 999999999)) { delete h.n; fixed = true; }
  // ((2.0.0) a line of a tool of IT: no expression, its input and its answer texts)
  if (h.tool !== undefined) { if (typeof h.tool !== 'string' || typeof h.tin !== 'string' || typeof h.result !== 'string') return 0; h.expr = ''; return fixed ? 2 : 1; }
  if (typeof h.expr !== 'string' || !h.expr.trim() || typeof h.result !== 'string') return 0;
  for (const k of ['input', 'tail', 'note']) if (k in h && typeof h[k] !== 'string') { delete h[k]; fixed = true; }
  if ('msgs' in h && !Array.isArray(h.msgs)) { delete h.msgs; fixed = true; }
  return fixed ? 2 : 1;
}

test('checkRow: the cases of 2.0.0 0-A-1', () => {
  assert.equal(checkRow(null), 0); assert.equal(checkRow([1]), 0); assert.equal(checkRow('x'), 0);
  const a: { [k: string]: unknown } = { expr: '1+1', result: 2 };
  assert.equal(checkRow(a), 2); assert.equal(a.result, '2');
  assert.equal(checkRow({ expr: '  ', result: '1' }), 0);
  const b: { [k: string]: unknown } = { expr: '2', result: '2', input: 5, n: -1, msgs: 'x', note: 'ok' };
  assert.equal(checkRow(b), 2); assert.ok(!('input' in b) && !('n' in b) && !('msgs' in b) && b.note === 'ok');
  const c: { [k: string]: unknown } = { tool: 'sets', tin: 'A', result: '{1}', expr: 'x' };
  assert.equal(checkRow(c), 1); assert.equal(c.expr, '');
  assert.equal(checkRow({ tool: 'sets', tin: 3, result: '{1}' }), 0);
  assert.equal(checkRow({ expr: '1', result: '1', n: 4 }), 1);
  assert.equal(FORMAT.history, 1); assert.ok(Object.isFrozen(FORMAT));
});

test('checkRow gives what histLineCheck of 2.1.1 gave, on 20,000 random lines (the same answer, the line left the same)', () => {
  const r = rand(20261219);
  const vals: unknown[] = ['', ' ', '1+1', '2', 3, 0, -1, 1.5, NaN, Infinity, null, undefined, true, [], {}, [1], 'x', 7];
  const keys = ['expr', 'result', 'input', 'tail', 'note', 'n', 'msgs', 'tool', 'tin', 'approx', 'star'];
  for (let i = 0; i < 20000; i++) {
    const line: { [k: string]: unknown } = {};
    for (const k of keys) if (r.chance(0.45)) line[k] = r.pick(vals);
    const top: unknown = r.chance(0.03) ? r.pick([null, 5, 'x', [line]]) : line;
    const a = typeof top === 'object' && top !== null ? JSON.parse(JSON.stringify(top, (k, v) => (v === undefined ? '__u' : typeof v === 'number' && !isFinite(v) ? '__' + String(v) : v)), (k, v) => (v === '__u' ? undefined : v === '__NaN' ? NaN : v === '__Infinity' ? Infinity : v)) : top;
    const b = typeof top === 'object' && top !== null ? JSON.parse(JSON.stringify(top, (k, v) => (v === undefined ? '__u' : typeof v === 'number' && !isFinite(v) ? '__' + String(v) : v)), (k, v) => (v === '__u' ? undefined : v === '__NaN' ? NaN : v === '__Infinity' ? Infinity : v)) : top;
    const x = histLineCheck(a), y = checkRow(b);
    assert.equal(y, x, 'line ' + i + ': ' + JSON.stringify(top));
    assert.deepEqual(b, a, 'line ' + i);
  }
});

test('snapshot: frozen to the bottom, the defaults of the page, the display apart from the calculation', () => {
  const st = snapshot({ settings: { angle: 'deg', precision: 30, grouping: false }, nf: { dec: ',', group: '.' }, money: { cur: 'EUR', dec: 2 }, lang: 'de', pro: true });
  assert.ok(Object.isFrozen(st) && Object.isFrozen(st.nf) && Object.isFrozen(st.money) && Object.isFrozen(st.display) && Object.isFrozen(st.calc));
  assert.equal(st.angle, 'deg'); assert.equal(st.calc.precision, 30); assert.equal(st.display.grouping, false); assert.equal(st.nf.dec, ',');
  assert.equal(st.pro, true); assert.equal(st.money.dec, 2);
  const d = snapshot({ settings: { precision: 'x', angle: 5 }, nf: { dec: '.', group: ',' }, money: { cur: 'JPY', dec: 0 }, lang: 'ja', pro: false });
  assert.equal(d.angle, 'rad'); assert.equal(d.calc.precision, 15); assert.equal(d.calc.approx, 'auto'); assert.equal(d.display.grouping, true);
  const src = { settings: { precision: 20 }, nf: { dec: '.', group: ',' }, money: { cur: 'USD', dec: 2 }, lang: 'en', pro: false };
  const s1 = snapshot(src);
  (src.settings as { precision: number }).precision = 40; (src.nf as { dec: string }).dec = ',';
  assert.equal(s1.calc.precision, 20); assert.equal(s1.nf.dec, '.');
  assert.throws(() => snapshot({ settings: {}, nf: null as unknown as { dec: string; group: string }, money: { cur: 'USD', dec: 2 }, lang: 'en', pro: false }), TypeError);
  assert.throws(() => snapshot({ settings: {}, nf: { dec: '.', group: ',' }, money: { cur: 'USD', dec: 7 }, lang: 'en', pro: false }), TypeError);
});

test('snapshot: each check of the number format and the money on its own; the defaults of each setting', () => {
  const nf = { dec: '.', group: ',' }, money = { cur: 'USD', dec: 2 };
  const mk = (o: { [k: string]: unknown }) => () => snapshot(Object.assign({ settings: {}, nf, money, lang: 'en', pro: false }, o) as never);
  assert.throws(mk({ nf: { dec: 1, group: ',' } }), TypeError);
  assert.throws(mk({ nf: { dec: '.', group: 2 } }), TypeError);
  assert.throws(mk({ nf: { dec: '.' } }), TypeError);
  assert.throws(mk({ money: null }), TypeError);
  assert.throws(mk({ money: { cur: 5, dec: 2 } }), TypeError);
  assert.throws(mk({ money: { cur: 'USD', dec: 1.5 } }), TypeError);
  assert.throws(mk({ money: { cur: 'USD', dec: -1 } }), TypeError);
  assert.throws(mk({ money: { cur: 'USD', dec: 5 } }), TypeError);
  assert.throws(() => snapshot(null as never), TypeError);
  assert.equal(mk({ money: { cur: 'KWD', dec: 4 } })().money.dec, 4);
  assert.equal(mk({ money: { cur: 'JPY', dec: 0 } })().money.dec, 0);
  const d = mk({})();
  assert.equal(d.display.maxDecimals, -1); assert.equal(d.display.digits, 15); assert.equal(d.display.notation, 'auto'); assert.equal(d.display.fraction, 'auto');
  assert.equal(d.calc.complex, 'rect'); assert.equal(d.calc.units, 'optimal'); assert.equal(d.lang, 'en'); assert.equal(d.pro, false);
  const e = mk({ settings: { precision: 1.5, max_decimals: 4, notation: 'sci', fraction: 'on', complex: 'polar', units: 'none', approx: 'exact' }, lang: 5, pro: 1 })();
  assert.equal(e.calc.precision, 15); assert.equal(e.display.maxDecimals, 4); assert.equal(e.display.notation, 'sci'); assert.equal(e.display.fraction, 'on');
  assert.equal(e.calc.complex, 'polar'); assert.equal(e.calc.units, 'none'); assert.equal(e.calc.approx, 'exact'); assert.equal(e.lang, 'en'); assert.equal(e.pro, false);
  assert.equal(mk({ settings: { precision: '20' } })().calc.precision, 15);
  assert.equal(mk({ settings: { max_decimals: 0 } })().display.maxDecimals, 0);
});

test('QRF-39 checkRow: the number of a line, of a tool too, a whole number from 1 to 999,999,999', () => {
  assert.equal(MAX_LINE_NO, 999999999);
  for (const n of [{ toString: 0 }, {}, '5', 0, -3, 1.5, 1e9, 9007199254740992, NaN, Infinity, null, true]) {
    const t: { [k: string]: unknown } = { tool: 'sets', tin: '', result: '1', n };
    assert.equal(checkRow(t), 2, 'tool ' + JSON.stringify(n)); assert.ok(!('n' in t));
    const e: { [k: string]: unknown } = { expr: '1', result: '1', n };
    assert.equal(checkRow(e), 2, 'line ' + JSON.stringify(n)); assert.ok(!('n' in e));
  }
  for (const n of [1, 7, 999999999]) {
    const t: { [k: string]: unknown } = { tool: 'sets', tin: '', result: '1', n };
    assert.equal(checkRow(t), 1); assert.equal(t.n, n);
    const e: { [k: string]: unknown } = { expr: '1', result: '1', n };
    assert.equal(checkRow(e), 1); assert.equal(e.n, n);
  }
});

test('QRF-39 uniqueNumbers: a number on two lines is kept on the first; lines without one and others left as they are', () => {
  const rows: { [k: string]: unknown }[] = [{ n: 5 }, { n: 6 }, { n: 5 }, {}, { n: 6 }, { n: 7 }];
  assert.equal(uniqueNumbers([null, 3, 'x', ...rows]), true);
  assert.deepEqual(rows, [{ n: 5 }, { n: 6 }, {}, {}, {}, { n: 7 }]);
  assert.equal(uniqueNumbers(rows), false);
  assert.equal(uniqueNumbers([]), false);
});

test('QRF-39 nextNumber: the next after the last one given; at 999,999,999 (or a last that is not one) the smallest no line has', () => {
  assert.equal(nextNumber(0, []), 1);
  assert.equal(nextNumber(41, [{ n: 41 }]), 42);
  assert.equal(nextNumber(999999998, []), 999999999);
  assert.equal(nextNumber(999999999, [{ n: 1 }, { n: 2 }, { n: 4 }, null, { x: 3 }]), 3);
  assert.equal(nextNumber(999999999, []), 1);
  assert.equal(nextNumber(1e12, [{ n: 1 }]), 2);
  assert.equal(nextNumber(-1, [{ n: 2 }]), 1);
  assert.equal(nextNumber(1.5, [{ n: 1 }]), 2);
  assert.equal(nextNumber(0, [{ n: 1 }, { n: 2 }]), 3); // (a line has last + 1 already: never twice)
  assert.equal(nextNumber(4, [{ n: 5 }, { n: 1 }]), 2);
});

test('QRF-38 touchedNames: names of settings only, once each; null when not a list', () => {
  const known = ['precision', 'grouping', 'angle'];
  for (const v of [{}, 42, 'precision', null, undefined, true]) assert.equal(touchedNames(v, known), null, String(v));
  assert.deepEqual(touchedNames([], known), []);
  assert.deepEqual(touchedNames(['precision', 5, {}, 'nope', 'precision', 'angle'], known), ['precision', 'angle']);
  assert.deepEqual(touchedNames(['angle', 'grouping'], known), ['angle', 'grouping']);
});

// ((2.2.1, the whole review of 12-21, WW-5) the settings that change the values the engine samples for a graph (the angle unit, complex
// numbers, units): a graph made with others is drawn again before anything is worked out on it. The other settings (digits, notation,
// fractions, the base shown) change only how an answer is written, not the samples
test('WW-5 sampleKey: the angle unit, complex numbers and units; not the digits or the notation', async () => {
  const mod = await import('../src/settings.ts') as Record<string, unknown>;
  const K = mod.sampleKey as ((o: Record<string, unknown>) => string) | undefined;
  assert.equal(typeof K, 'function');
  const k = K as (o: Record<string, unknown>) => string;
  const base = { angle: 'rad', complex: 'rect', units: 'optimal', precision: 10, notation: 'auto', fraction: 'decimal', base: 10, approx: 'auto', max_decimals: 6, grouping: false };
  assert.equal(typeof k(base), 'string');
  assert.equal(k(base), k({ ...base }));
  for (const [key, v] of [['angle', 'deg'], ['angle', 'gra'], ['complex', 'off'], ['units', 'none']] as const) assert.notEqual(k({ ...base, [key]: v }), k(base), key + ' ' + v);
  for (const [key, v] of [['precision', 50], ['notation', 'sci'], ['fraction', 'exact'], ['base', 16], ['approx', 'exact'], ['max_decimals', 2], ['grouping', true]] as const)
    assert.equal(k({ ...base, [key]: v }), k(base), key + ' ' + String(v));
  assert.notEqual(k({ angle: 'rad' }), k({ angle: 'deg' }));
});
