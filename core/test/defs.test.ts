// The names a user gives (2.2.1, NG-826 to NG-832; found by tests/reading/against-defs.cjs beside 2.2.0): what is a definition, and the name in what comes after it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';
import { uses } from '../src/vars.ts';

const sent = (t: string): string => { const n = parse(t); if (n.k === 'refused') return n.why + ': ' + n.text; if (n.k === 'other') return 'other'; const e = forEngine(n); return typeof e === 'string' ? e : 'other'; };
const names = (l: readonly string[], fns: readonly string[] = []): void => useDefined(() => new Set(l), (n) => fns.includes(n));
const all = (rows: Readonly<Record<string, string>>): void => { for (const [t, want] of Object.entries(rows)) assert.equal(sent(t).replace(/ {2,}/g, ' '), want, t); };

test('DF1 a word before = is a name that is made, not a product (NG-826, NG-828)', () => {
  names([]);
  all({ 'x1 = 5': 'x1 = 5', 'x₁ = 5': 'x₁ = 5', 'y12 = 3': 'y12 = 3', 'e1 = 4': 'e1 = 4', 'pi2 = 3': 'pi2 = 3', 'xy = 6': 'xy = 6', 'cost = 80': 'cost = 80', 'x2 = 2x': 'x2 = 2*x' });
  all({ 'xy = 2x': '(x*y) = (2*x)', 'x1 + 1 = 5': '((x*1)+1) = 5', '2x1 = 5': '(2*x*1) = 5', 'x² = 4': '(x^2) = 4', 'sinx = 0.5': 'sin(x) = 0.5', 'ln2 = 1': 'ln(2) = 1', 'x1 = 5, y1 = 3': '[(x*1) = 5, (y*1) = 3]', 'xy = 6 = y': sent('xy = 6 = y') });
});
test('DF2 the parameters with a digit in the body (NG-827)', () => {
  names([]);
  all({ 'p(x1, x2) := x1 + 2x2': 'p("x1", "x2") := "x1"+(2*"x2")', 'q(x1) := x1^2': 'q("x1") := "x1"^2', 'd(x_1, y2) := x_1 y2': 'd(\\x_1, "y2") := \\x_1*"y2"' });
});
test('DF3 the names used after it (NG-828, NG-829, NG-831, NG-832)', () => {
  names(['x1', 'cost', 'π', 'A1', 'x₁'], ['f', 'cube']);
  all({ '2x1': '2*x1', '2cost': '2*cost', '2π': '2*π', "f'(2)": "unread: f'", 'cube′(2)': 'unread: ′' });
  for (const t of ['x1x', 'A1x', '2A1x + 1', 'x₁x']) assert.equal(uses(t, 'x'), true, t);
  for (const t of ['x1', 'A1', 'A1y', 'x₁']) assert.equal(uses(t, 'x'), false, t);
  names([]);
  all({ '2π': '2*pi' });
  assert.equal(uses('A1x', 'x'), false);
});
