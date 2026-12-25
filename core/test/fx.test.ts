// QCalc core: what is typed in a numerical tool (core/src/fx.ts, S4 of handoff/plan/one-parser-221.md); its values: tests/refactor/fx-tree-221.cjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readOf } from '../src/fx.ts';

const read = (t: string, vars = ['x']) => { const r = readOf(t, vars); assert.ok(r && 'tree' in r, t); return r; };
const bare = (t: string): string => t.replace(/[()\s]/g, '');
test('FX01 the text for the engine and its tree; log is log10, X is x', () => {
  for (const [t, src, k] of [['1 + 1/2x', '1+1/2*x', 'sum'], ['2log(x)', '2*log10x', 'prod'], ['log(x, 2)', 'logx,2', 'call'], ['X^2', 'x^2', 'pow'], ['-x', '-x', 'neg'], ['5%', '5/10^2', 'prod']]) { const r = read(t); assert.equal(bare(r.src), src, t); assert.equal(r.tree.k, k, t); }
  assert.equal(read('X y', ['x', 'y']).src.replace(/\s/g, ''), 'x*y');
});
test('FX02 nothing typed; what is not read', () => {
  assert.equal(readOf(' ', ['x']), null);
  for (const t of ['2 3x', '(']) { const r = readOf(t, ['x']); assert.ok(r && 'text' in r, t); }
});
test('FX03 the text of the text is itself', () => { for (const t of ['x^2(x+1)/2x', 'sin²x cos x', '-x^2 + 2e3π', '|x-3|', 'x mod 3', '30°']) assert.equal(read(read(t).src).src, read(t).src, t); });
