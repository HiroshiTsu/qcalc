// fix/more-7-231: the polynomials of the statistics, against least squares worked out here another way (the conditions themselves: what is left over is at right angles to 1, x, x² …), and curves that go through their points.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { polyFit } from '../src/fit.ts';
import { decAdd, decMul, decOf, decText, parseDec } from '../src/numbers.ts';
import type { Dec } from '../src/numbers.ts';

const D = (t: string | number): Dec => { const d = decOf(t); assert.ok(d, String(t)); return d; };
const fit = (xs: readonly (string | number)[], ys: readonly (string | number)[], d: number) => { const f = polyFit(xs.map(D), ys.map(D), d); assert.ok(f); return f; };
test('PF1 through as many points as it has coefficients: every y, one x far from the others or tens apart (7.54 for 8 until then)', () => {
  for (const [xs, ys] of [[[1, 2, 3, 4, 1000], [3, 5, 4, 8, 9]], [[1, 10, 100, 1000, 10000], [3, 5, 4, 8, 2]], [['0.001', '-7.5', 3, '1e8', '2.25'], ['0.1', 7, '-3e5', '12.5', 0]]] as const) {
    const f = fit(xs, ys, 4);
    xs.forEach((x, i) => assert.equal(Math.abs(Number(f.at(D(x))) - Number(ys[i])) <= 1e-12 * Math.abs(Number(ys[i])), true, x + ': ' + f.at(D(x))));
  }
});
test('PF2 known curves: their coefficients, in x and in x − m; too few x', () => {
  const xs = [-3, -1, 0, 2, 5, 9, 1000], f = fit(xs, xs.map((x) => 2 * x ** 3 - x + 7), 4);
  assert.deepEqual([0, 1, 2, 3, 4].map((k) => f.coef(k, D(0), 12)), ['7', '-1', '0', '2', '0']);
  assert.deepEqual([0, 1, 2, 3, 4].map((k) => f.coef(k, D('1.5'), 12)), ['12.25', '12.5', '9', '2', '0']);
  assert.equal(polyFit([1, 1, 2, 2].map(D), [1, 2, 3, 4].map(D), 2), null);
  assert.equal(fit([1, 2, 4], [1, 2, 3], 2).coef(2, D(0), 20), '-0.16666666666666666667');
});
test('PF3 more points than coefficients: what is left over, times 1, x, x² … adds up to 0', () => {
  for (const d of [2, 3, 4]) {
    const xs = ['1', '2.5', '3', '40', '55.5', '700', '10000'], ys = ['3', '5.1', '4', '8', '2', '9.75', '-4'], f = fit(xs, ys, d);
    for (let k = 0; k <= d; k++) {
      let sum = D(0), size = 0;
      xs.forEach((x, i) => { let w = D(1); for (let j = 0; j < k; j++) w = decMul(w, D(x)); const at = parseDec(f.at(D(x))); assert.ok(at); const t = decMul(w, decAdd(D(ys[i]), decMul(at, D(-1)))); sum = decAdd(sum, t); size = Math.max(size, Math.abs(Number(decText(decMul(w, D(ys[i])))))); });
      assert.ok(Math.abs(Number(decText(sum))) <= 1e-18 * size, d + ' ' + k + ': ' + decText(sum));
    }
  }
});
