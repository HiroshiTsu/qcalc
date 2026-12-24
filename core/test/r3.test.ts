// Unit tests of core/src/async.ts and core/src/engine.ts (R3). settlePM and pmRight were moved from app.js as they were: the 2.2.0 ones
// are kept below (copies) and both are run on 3,000 random texts of "a±b". raiseDigits is run with false engines (ENG-FAKE: one that
// finds the digits at the 2nd try, one that is slow, one stopped, one that gives ≈ 0, one that loses the digits every time).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { latest, once, LANES, countValue } from '../src/async.ts';
import { settlePM, pmRight, raiseDigits } from '../src/engine.ts';
import * as engineMod from '../src/engine.ts';
import type { Found, Reply } from '../src/engine.ts';
import { rand } from './gen.ts';

const PM_NUM = /([−-]?)((?<!\d)\d+(?:\.\d+)?)(?:E([−+-]?\d+))?±(\d+(?:\.\d+)?)(?:E([−+-]?\d+))?/g;
/* eslint-disable */
// (the copies of app.js of 2.2.0, as they were)
function oldSettlePM(text: string): string {
  const parts = (m: any, e: any) => { const [i, f = ''] = m.split('.'); return { d: BigInt(i + f), x: (e ? Number(String(e).replace('−', '-')) : 0) - f.length }; };
  return String(text).replace(PM_NUM, (all: any, sg: any, am: any, ae: any, bm: any, be: any) => {
    try {
      const A = parts(am, ae), B = parts(bm, be);
      if (B.d === 0n || Math.abs(A.x - B.x) > 4000) return all.replace(/±.*$/, '');
      const x = Math.min(A.x, B.x);
      const a = (sg ? -1n : 1n) * A.d * 10n ** BigInt(A.x - x), b = B.d * 10n ** BigInt(B.x - x); // (both in units of 10^x)
      const lead = (v: any) => (v < 0n ? -v : v).toString().length - 1 + x; // (the power of ten of the first digit)
      const rnd = (v: any, p: any) => { const k = p - x; if (k <= 0) return v * 10n ** BigInt(-k); const q: any = 10n ** BigInt(k), h: any = q / 2n; return v >= 0n ? (v + h) / q : -((-v + h) / q); };
      const lb = lead(b), top = a === 0n ? lb : Math.max(lb, lead(a));
      let p = lb, got: any = null;
      for (; p <= top; p++) { const lo = rnd(a - b, p); if (lo === rnd(a + b, p)) { got = lo; break; } }
      if (got === null) { p = top; got = rnd(a, p); }
      // got × 10^p, written with the exponent of a when it had one
      const E = ae ? Number(String(ae).replace('−', '-')) : 0, q = p - E;
      const neg = got < 0n, s0 = (neg ? -got : got).toString();
      let s: any;
      if (q >= 0) s = s0 + '0'.repeat(q);
      else { const s1 = s0.padStart(-q + 1, '0'); s = s1.slice(0, s1.length + q) + '.' + s1.slice(s1.length + q); }
      return (neg ? '−' : '') + s + (ae ? 'E' + ae : '');
    } catch (e) { return all; }
  });
}
function oldPmRight(text: string): number {
  let least = Infinity;
  const parts = (m: any, e: any) => { const [i, f = ''] = m.split('.'); return { d: BigInt(i + f), x: (e ? Number(String(e).replace('−', '-')) : 0) - f.length }; };
  String(text).replace(PM_NUM, (all: any, sg: any, am: any, ae: any, bm: any, be: any) => {
    let n = 0;
    try {
      const A = parts(am, ae), B = parts(bm, be);
      if (B.d === 0n) n = Infinity;
      else if (Math.abs(A.x - B.x) <= 4000) {
        const x = Math.min(A.x, B.x), a = (sg ? -1n : 1n) * A.d * 10n ** BigInt(A.x - x), b = B.d * 10n ** BigInt(B.x - x);
        const lead = (v: any) => (v < 0n ? -v : v).toString().length - 1 + x;
        const rnd = (v: any, p: any) => { const k = p - x; if (k <= 0) return v * 10n ** BigInt(-k); const q: any = 10n ** BigInt(k), h: any = q / 2n; return v >= 0n ? (v + h) / q : -((-v + h) / q); };
        const top = a === 0n ? lead(b) : Math.max(lead(b), lead(a));
        for (let p = lead(b); p <= top; p++) { const lo = rnd(a - b, p); if (lo === rnd(a + b, p)) { n = lo === 0n ? 0 : (lo < 0n ? -lo : lo).toString().length; break; } }
      }
    } catch (e) { n = 0; }
    least = Math.min(least, n);
    return all;
  });
  return least;
}

test('settlePM and pmRight give what those of app.js 2.2.0 gave, on 3,000 random texts of a±b (signs, exponents, 1 to 400 digits)', () => {
  const r = rand(31337);
  const num = (n: number) => { let s = String(r.int(1, 9)); for (let i = 1; i < n; i++) s += r.int(0, 9); return s; };
  const dec = (n: number) => { const d = num(n), k = r.int(0, Math.min(n - 1, 20)); return k ? d.slice(0, d.length - k) + '.' + d.slice(d.length - k) : d; };
  const exp = () => (r.chance(0.4) ? 'E' + r.pick(['', '−', '-', '+']) + r.int(0, 60) : '');
  for (let i = 0; i < 3000; i++) {
    // (values below 1 too, 0.000…: the zeros put in front when the digits are written back)
    const small = () => '0.' + '0'.repeat(r.int(0, 6)) + num(r.int(1, 30));
    const a = (r.chance(0.3) ? r.pick(['−', '-']) : '') + (r.chance(0.3) ? small() : r.chance(0.03) ? '0' : dec(r.int(1, 400))) + exp(), b = (r.chance(0.05) ? '0' : r.chance(0.3) ? small() : dec(r.int(1, 30))) + exp();
    const t = r.pick(['', '≈ ', 'x = ']) + a + '±' + b + (r.chance(0.2) ? ' + 1±2' : '');
    assert.equal(settlePM(t), oldSettlePM(t), t.slice(0, 80));
    assert.equal(pmRight(t), oldPmRight(t), t.slice(0, 80));
  }
  assert.equal(settlePM('1.23456±0.001'), '1.2'); // (1.23356 and 1.23556 round the same only at 0.1)
  assert.equal(pmRight('0±2048'), 0);
  assert.equal(pmRight('no interval'), Infinity);
  assert.equal(settlePM('12±0'), '12');
  // the edge of 4000 places between a and b: kept at 4000, dropped beyond; pmRight 0 beyond
  for (const [t, keep] of [['1E4000±1', true], ['1E4001±1', false], ['1E-4000±1', true], ['1E-4001±1', false], ['1±1E4000', true], ['1±1E4001', false]] as [string, boolean][]) {
    assert.equal(settlePM(t), oldSettlePM(t), t); assert.equal(pmRight(t), oldPmRight(t), t);
    assert.equal(/±/.test(settlePM(t)) || settlePM(t) !== t.replace(/±.*$/, ''), keep, t);
  }
  // the places apart, not the sum of the exponents: 10^2001 ± 10^-2000 are 4001 places apart (dropped), 10^2000 ± 10^-2000 4000 (kept)
  for (const t of ['1E2001±1E-2000', '1E-2001±1E2000', '1E2000±1E-2000']) { assert.equal(settlePM(t), oldSettlePM(t), t); assert.equal(pmRight(t), oldPmRight(t), t); }
  assert.equal(settlePM('1E2001±1E-2000'), '1E2001'); assert.equal(pmRight('1E2001±1E-2000'), 0);
  assert.notEqual(pmRight('1E2000±1E-2000'), 0);
  assert.equal(settlePM('0.05±0.001'), '0.05'); assert.equal(settlePM('-0.0004±0.0001'), '−0.0004');
});

// a false engine: it is asked with precision P and replies after ms, by the replies given for each try
const fake = (replies: (Reply | null)[], ms: number[]) => {
  const asked: number[] = [];
  let clock = 0, i = 0;
  return {
    asked,
    now: () => clock,
    ask: async (P: number, left: number) => { asked.push(P); const k = i++; clock += ms[k] || 0; return k < replies.length ? replies[k] : null; }
  };
};
const read = (q: Reply | null): Found | null => (q && (q as { r?: string }).r === 'zero' ? { exact: '', dec: '', zero: true } : q && (q as { r?: string }).r ? { exact: '', dec: String((q as { r?: string }).r) } : null);

test('raiseDigits: 4 × P + 20 at a time, at most 3 times; found at the 2nd try; the input of the reply kept', async () => {
  const f = fake([{ r: 'lost' } as Reply & { r: string }, { r: '3.14159', input: 'pi' } as Reply], [10, 10]);
  const read2 = (q: Reply | null) => (q && (q as { r?: string }).r === 'lost' ? null : read(q));
  const g = await raiseDigits({ prec: 15, max: 200000, limitMs: 20000, start: 0, now: f.now, ask: f.ask, read: read2, zeroSettles: false });
  assert.deepEqual(f.asked, [80, 340]);
  assert.deepEqual(g, { found: { exact: '', dec: '3.14159', input: 'pi' }, P: 340, timedOut: false });
  const all = fake([null, null, null, null], [1, 1, 1, 1]);
  const h = await raiseDigits({ prec: 15, max: 200000, limitMs: 20000, start: 0, now: all.now, ask: all.ask, read, zeroSettles: false });
  assert.deepEqual(all.asked, [80, 340, 1380]);
  assert.deepEqual(h, { found: null, P: 1380, timedOut: false });
});

test('raiseDigits: a decimal that ends (few) is found when it is the same with more digits (NG-821)', async () => {
  const few = (q: Reply | null): Found | null => { const f = read(q); return f && { ...f, few: f.dec.length < 6 }; }, go = async (l: string[]) => { const f = fake(l.map((r) => ({ r }) as Reply), l.map(() => 1)); return { g: await raiseDigits({ prec: 15, max: 200000, limitMs: 20000, start: 0, now: f.now, ask: f.ask, read: few, zeroSettles: false }), asked: f.asked }; };
  const a = await go(['0.5', '0.5', '9']);
  assert.deepEqual(a.asked, [80, 340]); assert.equal(a.g.found?.dec, '0.5');
  const b = await go(['0.5', '0.51', '0.512']);
  assert.deepEqual(b.asked, [80, 340, 1380]); assert.equal(b.g.found, null);
  const c = await go(['0.5', '0.51234567']);
  assert.equal(c.g.found?.dec, '0.51234567');
});

test('raiseDigits: the most digits (max), the time limit (200 ms left), a reply that timed out, a request stopped', async () => {
  const m = fake([null, null, null], [1, 1, 1]);
  const a = await raiseDigits({ prec: 15, max: 100, limitMs: 20000, start: 0, now: m.now, ask: m.ask, read, zeroSettles: false });
  assert.deepEqual(m.asked, [80, 100]); assert.equal(a.P, 100); assert.equal(a.timedOut, false);
  const slow = fake([null, null], [9850, 1]);
  const b = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: slow.now, ask: slow.ask, read, zeroSettles: false });
  assert.deepEqual(slow.asked, [80]); assert.equal(b.timedOut, true); assert.equal(b.P, 340);
  const edge = fake([null, null], [9800, 1]);
  const b2 = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: edge.now, ask: edge.ask, read, zeroSettles: false });
  assert.deepEqual(edge.asked, [80, 340]);
  const to = fake([{ timeout: true }], [5]);
  const c = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: to.now, ask: to.ask, read, zeroSettles: false });
  assert.deepEqual(c, { found: null, P: 80, timedOut: true });
  const st = fake([null, null], [1, 1]);
  let stop = false;
  const d = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: st.now, ask: async (P, l) => { const q = await st.ask(P, l); stop = true; return q; }, stopped: () => stop, read, zeroSettles: false });
  assert.deepEqual(st.asked, [80]); assert.equal(d.timedOut, false); assert.equal(d.found, null);
  const late = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: -9850, now: () => 0, ask: async () => { throw new Error('not asked'); }, read, zeroSettles: false });
  // exactly 200 ms left: still asked (below 200: not)
  const at200: number[] = [];
  await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: -9800, now: () => 0, ask: async (P) => { at200.push(P); return { timeout: true }; }, read, zeroSettles: false });
  assert.deepEqual(at200, [80]);
  // stopped with exactly 200 ms left: not a time out
  const st200 = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: -9800, now: () => 0, stopped: () => true, ask: async () => { throw new Error('not asked'); }, read, zeroSettles: false });
  assert.deepEqual(st200, { found: null, P: 80, timedOut: false });
  assert.deepEqual(late, { found: null, P: 80, timedOut: true });
  const none = await raiseDigits({ prec: 100, max: 100, limitMs: 10000, start: 0, now: () => 0, ask: async () => { throw new Error('not asked'); }, read, zeroSettles: false });
  assert.deepEqual(none, { found: null, P: 100, timedOut: false });
});

test('raiseDigits: ≈ 0 twice is 0 only when zeroSettles; else it goes on', async () => {
  const z = fake([{ r: 'zero' } as Reply, { r: 'zero' } as Reply, { r: 'zero' } as Reply], [1, 1, 1]);
  const a = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: z.now, ask: z.ask, read, zeroSettles: true });
  assert.deepEqual(a, { found: { exact: '', dec: '0', zero: true }, P: 340, timedOut: false });
  const z2 = fake([{ r: 'zero' } as Reply, { r: 'zero' } as Reply, { r: 'zero' } as Reply], [1, 1, 1]);
  const b = await raiseDigits({ prec: 15, max: 200000, limitMs: 10000, start: 0, now: z2.now, ask: z2.ask, read, zeroSettles: false });
  assert.deepEqual(z2.asked, [80, 340, 1380]); assert.equal(b.found, null);
});

test('latest: only the newest generation is current; end makes it old; now is the newest', () => {
  const L = latest('memory');
  assert.equal(L.now(), 0);
  const a = L.next(), b = L.next();
  assert.equal(L.current(a), false); assert.equal(L.current(b), true); assert.equal(L.now(), b);
  L.end(a); assert.equal(L.current(b), true);
  L.end(b); assert.equal(L.current(b), false);
  assert.equal(L.now(), b + 1);
  assert.ok(Object.isFrozen(L));
});

// ((2.2.1, refactor-prevention-221 stage 2, K3) the table of the lanes: a name that is not in it is refused; each latest(lane) is a
// counter of its own (a lane is a name, not one counter)
test('latest(lane): a lane of LANES only; each call a counter of its own; LANES frozen, with what each lane is', () => {
  assert.ok(Object.isFrozen(LANES));
  assert.ok(Object.keys(LANES).length >= 20);
  for (const [k, v] of Object.entries(LANES)) { assert.match(k, /^[a-z][A-Za-z0-9]+$/); assert.equal(typeof v, 'string'); assert.ok(v.length > 10, k); }
  for (const k of Object.keys(LANES)) assert.doesNotThrow(() => latest(k as keyof typeof LANES));
  assert.throws(() => latest('memroy' as keyof typeof LANES), /"memroy" is not a lane of LANES/);
  assert.throws(() => latest(undefined as unknown as keyof typeof LANES), TypeError);
  assert.throws(() => latest('toString' as keyof typeof LANES), TypeError); // (not a lane, though every object has it)
  assert.throws(() => latest('__proto__' as keyof typeof LANES), TypeError);
  const a = latest('selection'), b = latest('selection');
  const ga = a.next(); b.next(); b.next();
  assert.equal(a.current(ga), true); assert.equal(b.current(ga), false); assert.equal(a.now(), 1); assert.equal(b.now(), 2);
});

// ((2.2.1, stage 2, K3) countValue: every change of the text made through the property value is a new generation; the same text again is
// none; the text is read and written through the accessor the element had (a textarea's), or kept here for a plain property
test('countValue: the accessor of the prototype wrapped; a change is a generation, the same text none; 1+2 -> 789 -> 1+2 two', () => {
  class Box { #t = ''; get value(): string { return this.#t; } set value(v: string) { this.#t = String(v).replace(/\r/g, ''); } }
  const el = new Box(), g = latest('field');
  el.value = 'x';
  countValue(el, g);
  assert.equal(el.value, 'x'); assert.equal(g.now(), 0);
  el.value = 'x'; assert.equal(g.now(), 0);
  const at = g.now();
  el.value = '1+2'; el.value = '789'; el.value = '1+2';
  assert.equal(el.value, '1+2'); assert.equal(g.now(), 3); assert.equal(g.current(at), false);
  el.value = '1+2\r'; assert.equal(el.value, '1+2'); assert.equal(g.now(), 3); // (the accessor's own reading: no change of the text)
  const own = Object.getOwnPropertyDescriptor(el, 'value')!;
  assert.ok(own.get); assert.equal(own.configurable, true); assert.equal(own.enumerable, true); // (it can be made again; it is listed as the text was)
  assert.equal(Object.getOwnPropertyDescriptor(Box.prototype, 'value')!.get!.call(el), '1+2');
});
test('countValue: a plain property of its own (the tests\' stand-in) kept here; numbers as text', () => {
  const el: { value: string } = { value: 'a' }, g = latest('field');
  countValue(el, g);
  assert.equal(el.value, 'a');
  el.value = 'a'; assert.equal(g.now(), 0);
  el.value = 'b'; assert.equal(g.now(), 1);
  (el as unknown as { value: unknown }).value = 7; assert.equal(el.value, '7'); assert.equal(g.now(), 2);
  el.value = ''; assert.equal(el.value, ''); assert.equal(g.now(), 3);
  assert.deepEqual(Object.keys(el), ['value']); // (the stand-in's text still among its own keys)
  countValue(el, latest('field')); // (made again over itself: configurable)
  assert.equal(el.value, '');
});

test('once: one load for all who ask; a failure goes to them and the next ask loads again; a throw at the start is a failure', async () => {
  let n = 0, fail = true;
  const load = once(() => { n++; return fail ? Promise.reject(new Error('no ' + n)) : Promise.resolve('ok ' + n); });
  const p1 = load(), p2 = load();
  assert.equal(p1, p2);
  await assert.rejects(p1, /no 1/);
  fail = false;
  assert.equal(await load(), 'ok 2');
  assert.equal(await load(), 'ok 2');
  assert.equal(n, 2);
  let m = 0;
  const thrower = once((): Promise<string> => { m++; if (m === 1) throw new Error('at the start'); return Promise.resolve('fine'); });
  await assert.rejects(thrower(), /at the start/);
  assert.equal(await thrower(), 'fine');
  // a failure of an old load does not clear a newer one
  let k = 0, rejectFirst: (e: Error) => void = () => {};
  const two = once(() => { k++; return k === 1 ? new Promise<string>((res, rej) => { rejectFirst = rej; }) : Promise.resolve('second'); });
  const first = two();
  rejectFirst(new Error('late'));
  await assert.rejects(first, /late/);
  assert.equal(await two(), 'second');
  assert.equal(await two(), 'second');
  assert.equal(k, 2);
});

// ((2.2.0, ChatGPT's review of 12-20, QRF-41) the right side of a definition the engine makes on =, in characters (code points, as the
// engine's utf8_chars counts): -1 for an expression that defines nothing
test('QRF-41 definitionLength: the right side of name := …, f(x) := …, name = … and save(…, "name"), in characters; -1 otherwise', () => {
  const L = (engineMod as Record<string, unknown>).definitionLength as ((e: string) => number) | undefined;
  assert.equal(typeof L, 'function');
  const f = L as (e: string) => number;
  assert.equal(f('k := ' + '1'.repeat(20000)), 20000);
  assert.equal(f('k:=' + '1'.repeat(20001)), 20001);
  assert.equal(f('myf(x) := ' + 'x+'.repeat(10000) + '1'), 20001);
  assert.equal(f('f(x, y) := x + y'), 5);
  assert.equal(f('x = 5'), 1);
  assert.equal(f('  r = 5 cm '), 4);
  assert.equal(f('save(' + '1'.repeat(20001) + ', "s21")'), 20001);
  assert.equal(f("save((2+3), 'k', \"Temporary\")"), 5);
  assert.equal(f('save(f(1, 2), "g")'), 7);
  // (the first argument up to the comma outside quotes and brackets of every kind)
  assert.equal(f('save("a,b", "k")'), 5);
  assert.equal(f("save('a,b', 'k')"), 5);
  assert.equal(f('save([1, 2], "v")'), 6);
  assert.equal(f('save({1, 2}, "s")'), 6);
  assert.equal(f('save([1, (2)], "v")'), 8);
  assert.equal(f('k := ' + '\u{1d465}'.repeat(10001)), 10001); // (an astral letter: 2 UTF-16 units, 1 character)
  assert.equal(f('k := ' + 'π'.repeat(20001)), 20001);
  // ((12-20 11:1x) a save(…) anywhere in the expression defines too (the engine: 1 + save(5, "s9") gives 6 and defines s9; two save(…)
  // define two): the longest of their first arguments
  assert.equal(f('1 + save(' + '1'.repeat(20001) + ', "s")'), 20001);
  assert.equal(f('2 × save(3, "s7") + save(' + '1'.repeat(20001) + ', "s6")'), 20001);
  assert.equal(f('1 + save(2, "k")'), 1);
  assert.equal(f('(save((1+2), "k") + 1)'), 5);
  for (const e of ['mysave(' + '1'.repeat(20001) + ', "x")', 'save2(1, "x")', 'saved(1, "x")', '"save(1, 2)"', '"x save(1, 2)"', "f('a, save(1, 2)')"])
    assert.equal(f(e), -1, e);
  for (const e of ['save(1) + f(2, 3)', 'save(1)', 'x^2 = 4', 'a == b', 'a <= b', '2 x = 4', '', 'ans = 5', 'ans2 := 3', 'save(1', '5 + 3', '#1 := 2'])
    assert.equal(f(e), -1, e);
});
// ((2.2.1, the whole review of 12-21, WW-3) what the graphs must not send to the engine: plot and plot3d work out what they are given
// without the check of the calc preview (deferred), so that a line of a graph with a definition ran it (zv := x^2 drawn: zv was 99.55…,
// x + save(7, "zq"): zq was 7). True for a definition (definitionLength ≥ 0), a := anywhere outside quotes, and a call of a function
// that the engine counts as changing something (changes_something in bridge/qalc-engine.cc: save, export, command, register, stack, plot)
test('WW-3 changesSomething: definitions, := and the functions that change something; not y = f(x), equations or quotes', () => {
  const C = (engineMod as Record<string, unknown>).changesSomething as ((e: string) => boolean) | undefined;
  assert.equal(typeof C, 'function');
  const f = C as (e: string) => boolean;
  for (const e of ['zv := x^2', 'f(x) := x', 'k:=2', 'x + (a := 2)', '1 + (b:=3) x', 'x + save(7, "zq")', 'save(x, "s")', 'x^2 + SAVE(1, "s")'.toLowerCase(),
    'export([1, 2], "f.csv")', 'command("ls")', 'register(1)', 'stack(1)', 'plot(x^2)', 'sin(x) + plot (x)', 'x+save(1,"a")', '2save(1, "a")',
    'r = 5', 'a =', 'k = 1 + x', '"q" + (c := 1)', "x + 'a' + save(1, \"b\")", 'x + "unclosed save(1, 2)'])
    assert.equal(f(e), true, e);
  for (const e of ['x^2', 'sin(x) cos(y)', '(x^2 + y^2) − (1)', '(y) − (x^2)', 'x^2 = 4', 'a == b', 'x <= 2', 'x >= 2', 'x ≠ 2', 'mysave(1, "s")',
    'saved + 1', 'save2(1)', 'replot(x)', 'plotter + 1', 'x_save(1)', '"save(1, 2)"', "'a := 2'", '"x := 1" + 1', '', 'ans = 5', 'derivative(x^2)', 'commander'])
    assert.equal(f(e), false, e);
});
// ((2.2.1, the whole review of 12-21, WW-4) defCache and clearDefCaches went with stage 3 (K4): their test is that of derivedCache and
// defsChanged in core/test/k4.test.ts, and WW-4 of tests/refactor/graph-review8.cjs on the page
// ((2.2.1, stage 1 of the refactoring, K2) isAutoSafe: whether an expression may be worked out on its own, not after "=" (the opposite
// of changesSomething): the one test of the page for refineRefs, the values of the notes and the history, the graphs and their boxes
test('K2 isAutoSafe: true where changesSomething is false', () => {
  const m = engineMod as Record<string, unknown>;
  assert.equal(typeof m.isAutoSafe, 'function');
  const I = m.isAutoSafe as (e: string) => boolean, C = m.changesSomething as (e: string) => boolean;
  for (const e of ['x^2', 'sqrt(2)', '(y) − (x^2)', 'a == b', '"save(1)"', 'a := 2', 'x + (b := 2)', '2save(1, "c")', 'save(1, "d")', 'k = 5', ''])
    assert.equal(I(e), !C(e), e);
  assert.equal(I('x^2'), true);
  assert.equal(I('a := 2'), false);
});

test('once with a rest (LD-1): the same failure for the time given, then asked again, a few times at most; one that worked is kept', async () => {
  let now = 0, asks = 0, good = false;
  const f = once(() => { asks++; return good ? Promise.resolve('ok') : Promise.reject(new Error('no ' + asks)); }, { tries: 3, wait: 100, now: () => now });
  const why = async () => { try { return await f(); } catch (e) { return (e as Error).message; } };
  assert.equal(await why(), 'no 1'); now = 99; assert.equal(await why(), 'no 1'); assert.equal(asks, 1);
  now = 100; assert.equal(await why(), 'no 2'); now = 199; assert.equal(await why(), 'no 2'); assert.equal(asks, 2); now = 200; assert.equal(await why(), 'no 3'); now = 1e6; assert.equal(await why(), 'no 3'); assert.equal(asks, 3);
  asks = 0; now = 0; good = false;
  const g = once(() => { asks++; return good ? Promise.resolve('ok') : Promise.reject(new Error('no')); }, { tries: 3, wait: 100, now: () => now });
  await assert.rejects(g()); good = true; now = 100; assert.equal(await g(), 'ok'); assert.equal(await g(), 'ok'); assert.equal(asks, 2);
});
