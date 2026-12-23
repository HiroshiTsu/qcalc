// QCalc core: the digits of an approximate decimal that are right (2.2.1, fix/rounded-refs-221, NG-97). The engine writes 1.13 of exp(ln(1.13)), which
// it knows to 15 digits and more: the zeros at the end are left out, and "half a unit of the last digit" made it 1.13 ± 0.005 for the next calculation
// (#1 + 9.49 × 2 was ≈ 20.1). The value is kept with the zeros that are sure (1.13000000000000), and shown without them. Not every short decimal is
// sure to all its digits: an integral worked out numerically has the digits the engine is sure of only (0.390241861864 of 15). So the zeros are put
// back by what the engine knows of the value, not by the number of digits asked for. Decimals as texts and whole numbers: no JavaScript number.

const DEC = /^([−-]?)(\d+)(?:\.(\d+))?(?:E([−+-]?\d+))?$/;
type Dec = { d: bigint; x: number };
const abs = (v: bigint): bigint => (v < 0n ? -v : v);
function parse(t: string): Dec | null {
  const m = DEC.exec(t.trim());
  if (!m) return null;
  const f = m[3] || '', x = (m[4] ? Number(m[4].replace('−', '-')) : 0) - f.length; // num-ok: count (an exponent)
  return Math.abs(x) > 1e6 ? null : { d: BigInt((m[2] || '') + f) * (m[1] ? -1n : 1n), x };
}
const up = (v: Dec, x: number): bigint => v.d * 10n ** BigInt(v.x - x);

/** What the engine knows of a value: its ends ("interval(1.129…, 1.130…)", the event "ans"), a plain decimal, or null (an expression, a vector). */
export function ends(value: string): readonly [string, string] | null {
  const m = /^interval\(([^,()]{1,40000}), ([^,()]{1,40000})\)$/.exec(value);
  return m ? [m[1] || '', m[2] || ''] : value.length <= 40000 && DEC.test(value) ? [value, value] : null;
}

/** A decimal without the zeros at its end: 1.13000 → 1.13, 5.0E3 → 5E3, 120 → 120. */
export function bare(dec: string): string {
  const at = dec.indexOf('.');
  if (at < 0) return dec;
  let e = dec.indexOf('E'); if (e < 0) e = dec.length;
  let k = e;
  while (dec[k - 1] === '0') k--;
  return dec.slice(0, k - 1 === at ? at : k) + dec.slice(e);
}

/** A text with its decimals without the zeros at their end. */
export const bareIn = (t: string): string => (/\d0(?!\d)/.test(t) ? t.replace(/(?<![\d.])\d+\.\d+/g, bare) : t);

/**
 * dec with zeros at its end, up to prec digits, as far as they are sure: the value (between lo and hi) is no further from dec than half a unit of the
 * last digit written. err: instead of the ends, how far from its middle the value may be. The digits of dec itself are never changed.
 */
export function padSure(dec: string, known: readonly [string, string] | { err: string }, prec: number): string {
  const p = parse(dec);
  if (!p || p.d === 0n || !(prec > 0)) return dec;
  const have = abs(p.d).toString().length, room = Math.min(prec, 20000) - have;
  if (room <= 0) return dec;
  let far: Dec;
  if ('err' in known) { const e = parse(known.err); if (!e) return dec; far = { d: abs(e.d), x: e.x }; }
  else {
    const a = parse(known[0]), b = parse(known[1]);
    if (!a || !b) return dec;
    const x = Math.min(p.x, a.x, b.x);
    if (p.x - x > 1e5 || a.x - x > 1e5 || b.x - x > 1e5) return dec;
    const v = up(p, x), u = abs(v - up(a, x)), w = abs(v - up(b, x));
    far = { d: u > w ? u : w, x };
  }
  // half a unit of the digit k places after the last one: 5 × 10^(x − k − 1), not less than far
  let k = room;
  if (far.d !== 0n) k = Math.min(room, p.x - far.x - far.d.toString().length + 1);
  while (k > 0) { const x = Math.min(p.x - k - 1, far.x); if (up({ d: 5n, x: p.x - k - 1 }, x) >= up(far, x)) break; k--; }
  if (k <= 0) return dec;
  const e = dec.indexOf('E'), m = e < 0 ? dec : dec.slice(0, e);
  return m + (m.includes('.') ? '' : '.') + '0'.repeat(k) + (e < 0 ? '' : dec.slice(e));
}
