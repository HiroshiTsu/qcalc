// QCalc core: the polynomial of degree d by least squares through points (fix/more-7-231). It was worked out with JavaScript numbers (the normal equations of x − mean): with x = 1, 2, 3, 4, 1000 the curve of
// degree 4 through the 5 points gave 7.54 for 8, and R² 0.84 for 1; with 1 … 5, 100000 that of degree 3 was another curve. Here the sums and the equations are whole numbers (BigInt), and every value is
// written from the exact quotient.
import { dec, decText, sigText } from './numbers.ts';
import type { Dec } from './numbers.ts';

/** at: its value at x, to 25 digits. coef: of (x − m) to the power k, with n significant digits. */
export type PolyFit = { at(x: Dec): string; coef(k: number, m: Dec, n: number): string };

const ten = (n: number): bigint => 10n ** BigInt(n);
const size = (a: bigint): number => (a < 0n ? -a : a).toString().length;
/** (a / b) × 10^e with n significant digits */
function quotient(a: bigint, b: bigint, e: number, n: number): string {
  if (a === 0n) return '0';
  const up = Math.max(0, n + 2 - size(a) + size(b)), q = a * ten(up) / b; // (n + 1 digits at least; what is left over can change the last one of them only)
  return sigText(decText(dec(q, e - up)), n);
}
/** null when there are not more than d different x. */
export function polyFit(xs: readonly Dec[], ys: readonly Dec[], d: number): PolyFit | null {
  // x = X × 10^p, y = Y × 10^q
  const p = Math.min(...xs.map((x) => x.e)), q = Math.min(...ys.map((y) => y.e)), X = xs.map((x) => x.m * ten(x.e - p)), Y = ys.map((y) => y.m * ten(y.e - q)), N = d + 1;
  if (new Set(X).size < N) return null;
  const S: bigint[] = new Array(2 * d + 1).fill(0n), T: bigint[] = new Array(N).fill(0n);
  X.forEach((x, i) => { let w = 1n; for (let k = 0; k <= 2 * d; k++) { S[k] += w; if (k < N) T[k] += w * Y[i]; w *= x; } });
  // Bareiss: every division leaves nothing; the leading minors of these equations are above 0
  const A = T.map((t, i) => [...S.slice(i, i + N), t]);
  let was = 1n;
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) if (j !== i) { const c = A[j][i]; for (let k = 0; k <= N; k++) A[j][k] = (A[i][i] * A[j][k] - c * A[i][k]) / was; }
    was = A[i][i];
  }
  const c = A.map((r) => r[N]); // (y = Σ c[k] X^k / was × 10^q)
  // Σ over j of c[j] × C(j, k) × m^(j − k): for k = 0 the value at m
  const around = (k: number, m: Dec, n: number): string => {
    const z = m.e - p, M = z > 0 ? m.m * ten(z) : m.m, D = ten(Math.max(0, -z));
    let sum = 0n;
    for (let j = d; j >= k; j--) { let b = 1n; for (let i = 1; i <= k; i++) b = b * BigInt(j - k + i) / BigInt(i); sum = sum * M + c[j] * b * D ** BigInt(d - j); }
    return quotient(sum, was * D ** BigInt(d - k), q - p * k, n);
  };
  return { at: (x) => around(0, x, 25), coef: around };
}
