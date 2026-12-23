// (2.2.1, perf/last-221, NG-421) An expression is read once: parse gives the same tree for the same text, until a name or a function of the user that it was read with is
// another. (The page asked for one expression about ten times for each key: 2,000 characters took 0.4 s more than 2.2.0 on a slow phone.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { asked, calls } from '../src/asks.ts';
import { useDefined } from '../src/symbols.ts';
import { forEngine } from '../src/write.ts';

const names = new Set<string>(), functions = new Set<string>();
const said = (t: string): string => { const n = parse(t); return n.k === 'other' || n.k === 'refused' ? n.k : String(forEngine(n)); };
test('the same text: the same tree, and the same answer of asked', () => {
  useDefined(() => names, (n) => functions.has(n));
  const e = '2sin(x)+3x^2 to cm';
  assert.equal(parse(e), parse(e));
  assert.notEqual(parse(e), parse(e, true));
  assert.equal(asked(e), asked(e));
  for (let i = 0; i < 9; i++) parse('x+' + i);
  assert.deepEqual(parse(e), parse(e)); // (gone from the last few, read again)
});
test('a name, or a function, defined between: read again; taken away: as before', () => {
  useDefined(() => names, (n) => functions.has(n));
  for (const [t, set, n] of [['2rate+1', names, 'rate'], ['xf(2)', functions, 'f'], ['f(2)+1', functions, 'f'], ['ab^2', names, 'ab'], ['5 m to zq', names, 'zq']] as const) {
    const before = said(t), calls0 = JSON.stringify(calls(t, 'f'));
    set.add(n);
    const tree = parse(t), now = said(t);
    useDefined(() => [...names], (q) => functions.has(q));
    assert.equal(parse(t), tree, t + ': the names are the same');
    set.delete(n);
    assert.equal(said(t), before, t);
    assert.equal(JSON.stringify(calls(t, 'f')), calls0, t);
    if (n === 'f' || n === 'rate') assert.notEqual(now, before, t + ' with ' + n + ' defined');
  }
});
test('a tree is not changed by those who read it', () => {
  const freeze = (o: unknown): void => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(freeze); } };
  for (const t of ['2sin(x)+3x^2 to cm', '1/2x', 'integrate(x^2 sin(x), 0, 1)', '[1 2; 3 4]^2', '1h30m+5 lbs', '3!!', 'sum(1/n, 1, 5, n)', 'x = 2 or x = 3']) {
    const n = parse(t); freeze(n);
    if (n.k !== 'other' && n.k !== 'refused') { const a = forEngine(n); asked(t); calls(t, 'integrate', 'sum'); assert.equal(forEngine(n), a, t); }
  }
});
