// QalcCore.gate (2.3.1, D-189): the few lines that everything goes through before it is used.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { badCut, gate, isStop, type Part } from '../src/gate.ts';
import { parse } from '../src/tree.ts';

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
