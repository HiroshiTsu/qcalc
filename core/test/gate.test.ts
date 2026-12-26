// QalcCore.gate (2.3.1, D-189): the few lines that everything goes through before it is used.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { badCut, gate, isStop, type Part } from '../src/gate.ts';
import { parse } from '../src/tree.ts';
import { wordsOf } from '../src/words.ts';

test('GT1 only null lets a thing through; all else that a check gives back stops it, and says so', () => {
  const made = { v: 1 }, odd = (check: unknown): unknown => gate('word', made, check as () => null);
  assert.equal(odd(() => null), made); assert.equal(isStop(made), false);
  for (const r of [undefined, false, true, 0, '', 'no', {}, [], Promise.resolve(null)]) { const x = odd(() => r); assert.ok(isStop(x), String(r)); assert.equal(x.gate, 'word'); }
  for (const e of [null, undefined, 'text', new Error('broken'), {}]) assert.ok(isStop(odd(() => { throw e; })), String(e));
  assert.deepEqual(odd(() => ({ what: 'ab', first: 'a·b' })), { gate: 'word', what: 'ab', first: 'a·b' });
  assert.deepEqual(odd(() => { throw new Error('broken'); }), { gate: 'word', what: 'broken' });
});
test('GT2 every letter of a word is in a part of it: a part lost, moved, or doubled is seen', () => {
  const none = (): boolean => false, name = (v: string, a: number): Part => ({ k: 'name', v, a, b: a + v.length });
  const cut = (s: string, l: Part[]): string => badCut(s, l, none)?.word || '';
  assert.equal(cut('xyz', [name('x', 0), name('y', 1), name('z', 2)]), ''); assert.equal(cut('rate', [name('rate', 0)]), '');
  for (const [s, l] of [['abc', []], ['abc', [name('a', 0)]], ['xyz', [name('x', 0), name('z', 2)]], ['xyz', [name('y', 1), name('z', 2)]], ['5 km', []], ['xy + ab', [name('x', 0), name('y', 1)]], ['xyz', [name('x', 0), name('y', 2)]]] as [string, Part[]][]) assert.notEqual(cut(s, l), '', s + ' ' + JSON.stringify(l));
});
test('GT3 pi before a function is π times it (it stopped at “piSi” in the joined branch, U-13)', () => {
  const product = (t: string, f: string): void => { const r = parse(t); assert.equal(r.k, 'prod', t); if (r.k === 'prod') { const v = r.x[r.x.length - 1].v; assert.ok(v.k === 'call' && v.name === f, t); } };
  product('2piSi(0.5)', 'Si'); product('2piabs(-3)', 'abs'); product('piaddDays(3, 2)', 'addDays'); product('2pisin(1)', 'sin');
  for (const t of ['nint(2.6)', 'krank(2)', 'mround(7, 3)']) assert.equal(parse(t).k, 'refused', t);
});
test('GT4 a word that the engine would take apart: a unit of area with a power, money with a number, a unit before a bracket (U-15)', () => {
  for (const t of ['5 sqm2', 'cbm2', '5 sqft3', 'try1', '3 usd2', 'ftlb(2)', 'inlb(2)', 'sqm(2)', 'cum(2)']) assert.equal(parse(t).k, 'refused', t); // (they were 5 m⁴, 10⁶ nm⁴, ft⁶, a lira, …, ft × lb 2, …, 4 m², 20 mm·u)
  for (const t of ['5 m2', '5 cm3', '5 sqm', '5 ftlb', '5 kWh', '5 mVAr', '5 GVAr', '20 try', '5 ft2', 'log2(8)', 'max(1, 2)']) assert.notEqual(parse(t).k, 'refused', t);
});
test('GT5 a reactive power is read as volts times amperes with any prefix, and told (mVAr was 1 mW without a word)', () => {
  for (const u of ['VAr', 'kVAr', 'MVAr', 'GVAr', 'mVAr']) { const t = '5 ' + u, n = parse(t); assert.ok(n.k !== 'refused' && n.k !== 'other' && wordsOf(n, t).length === 1, t); }
});
