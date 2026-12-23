// core/src/undo.ts (R14): what can be taken back for a while
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixed } from '../src/clock.ts';
import { offer } from '../src/undo.ts';

test('UN1 put back once, with what was there before', async () => {
  const clock = fixed(1000), got: string[] = [], o = offer(clock, { before: 'old', put: (b) => { got.push(b); }, ms: 500 });
  assert.equal(o.until(), 1500); assert.deepEqual(await Promise.all([o.take(), o.take()]), [{ kind: 'back' }, { kind: 'taken' }]); assert.deepEqual(got, ['old']);
});
test('UN2 in its time only, to the last moment', async () => {
  const clock = fixed(1000), put = (): void => undefined, a = offer(clock, { before: 0, put, ms: 500 }), b = offer(clock, { before: 0, put, ms: 499 });
  clock.by(500); assert.equal((await a.take()).kind, 'back'); assert.equal((await b.take()).kind, 'late');
});
test('UN3 not when what it is about was changed since; the change itself is seen as it was made', async () => {
  const clock = fixed(0), s: { v: string | null; puts: number } = { v: 'new', puts: 0 }, make = (now: () => unknown) => offer(clock, { before: 'old', now, put: (b) => { s.v = b; s.puts++; }, ms: 9 });
  const a = make(() => s.v); s.v = 'later'; assert.equal((await a.take()).kind, 'changed'); assert.equal(s.v, 'later'); assert.equal((await a.take()).kind, 'taken');
  const b = make(async () => ({ v: s.v })); assert.equal((await b.take()).kind, 'back'); assert.equal(s.v, 'old');
  const c = make(() => undefined), d = make(() => null); assert.equal((await c.take()).kind, 'back'); assert.equal((await d.take()).kind, 'back'); assert.equal(s.puts, 3);
});
test('UN4 not now: it stays, and 5 s more', async () => {
  const clock = fixed(0); let room = false;
  const o = offer(clock, { before: 1, able: () => room, put: () => undefined, ms: 10 });
  clock.by(8); assert.equal((await o.take()).kind, 'not-now'); assert.equal(o.until(), 5008); room = true; clock.by(4000); assert.equal((await o.take()).kind, 'back');
});
test('UN5 what could not be put back is said', async () => {
  const clock = fixed(0), take = (put: () => string | void | Promise<string | void>, now?: () => unknown) => offer(clock, Object.assign({ before: 0, put, ms: 9 }, now ? { now } : {})).take();
  assert.deepEqual(await take(() => 'no room'), { kind: 'failed', why: 'no room' }); assert.deepEqual(await take(async () => 'late'), { kind: 'failed', why: 'late' }); assert.deepEqual(await take(() => ''), { kind: 'back' });
  assert.deepEqual(await take(() => { throw new Error('broken'); }), { kind: 'failed', why: 'broken' }); assert.deepEqual(await take(() => { throw 'text'; }), { kind: 'failed', why: 'text' });
  assert.deepEqual(await take(() => undefined, async () => { throw new Error('no engine'); }), { kind: 'failed', why: 'no engine' });
});
