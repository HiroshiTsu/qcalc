import test from 'node:test';
import assert from 'node:assert/strict';
import { scan } from '../src/lex.ts';
import { argsOf, inBrackets } from '../src/names.ts';
import { scopeOf } from '../src/scope.ts';
import { own, useDefined } from '../src/symbols.ts';
import { parse, whereGives } from '../src/tree.ts';

const of = (s: string, given: readonly string[] = []) => scopeOf(s, scan(s), given);
const having = (names: readonly string[], f: () => void): void => { useDefined(() => names); try { f(); } finally { useDefined(null); } };
test('SC01 who gives a name its value: the expression itself, an argument, the user', () => having(['rate', 'g'], () => {
  const q = of('2 alpha x + rate where alpha = 3 and t = 1');
  assert.deepEqual([q.all, q.dec, q.names], [['alpha', 't'], ['alpha'], ['alpha', 'rate', 'g']]); assert.deepEqual([...q.set], [...q.names]);
  assert.deepEqual(['t', 'g', 'x', 'alpha'].map(q.here), [true, false, false, true]);
  assert.deepEqual(of('p² + cost', ['p', 'cost']).names, ['rate', 'cost', 'g']); assert.equal(of('p²', ['p']).here('p'), true); assert.equal(of('p²').here('p'), false);
  assert.deepEqual([own('rate'), own('g'), own('rat')], [true, true, false]);
}));
test('SC02 the letters that are variables; the t of dt', () => having(['g', 'rate'], () => {
  assert.deepEqual([...of('a g', ['p']).letters()].sort(), ['g', 'p']); assert.deepEqual([...of('diff(a b, b)').letters()].sort(), ['a', 'b', 'g']);
  assert.equal(of('∫ 2t dt').here('t'), true); assert.equal(of('d/dv v²').here('v'), true); assert.equal(of('2t dt').here('t'), false);
  assert.deepEqual(['xt', 'kt', 'kg', 'gx', 'sin', 'kx'].map(of('∫ xt dt').ofLetters), [true, false, false, true, false, false]);
}));
test('SC03 where the units of a where stand', () => { const s = 'm v where m = 2 kg and v = 3 m/s', q = of(s); assert.deepEqual([0, s.indexOf('kg'), s.indexOf('m/s')].map(q.unitAt), [false, true, true]); });
test('SC04 what where gives, and the arguments in the brackets of a definition', () => {
  const n = parse('x + rate where x = 2 and rate = 3'); assert.ok(n.k === 'where');
  assert.deepEqual(whereGives(n.by).map((y) => [y.l.name, y.r.k]), [['x', 'num'], ['rate', 'num']]);
  assert.deepEqual(whereGives([parse('x > 2'), parse('2 = x'), parse('x')] as never), []);
  assert.deepEqual([argsOf(null), argsOf(''), argsOf(' p; q , r')], [[], [''], ['p', 'q', 'r']]); assert.deepEqual([inBrackets('f(p, q) :='), inBrackets('f')], ['p, q', '']);
});
