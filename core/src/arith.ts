// QCalc core: plain arithmetic written as a text, worked out exactly (2.2.1, fix/walk-b2-221, NG-617; the reader was histArith of page/app/0550). For the values of the lines of a
// history file: a file's text is not worked out by the engine on its own, so its value is read here and compared with the answer shown before #n takes it.
import { frac, parseDec, LIMITS } from './numbers.ts';

type Fraction = readonly [bigint, bigint];
class Bad extends Error { }
// π to 100 places: only for whether a value is that of the answer shown
const PI: Fraction = [31415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679n, 10n ** 100n];
// the whole part of a root (Newton)
function root(n: bigint): bigint {
  if (n < 2n) return n;
  let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; }
}

/**
 * The value of t as a fraction of whole numbers, [numerator, denominator], or null: numbers (a point, an exponent), + − × / and parentheses, "%" at its end left out ((100)/(3) %
 * is compared in the unit shown), 2,000 characters. ((A13, D-077) exactly: in JavaScript numbers (2^53 + 1) − 2^53 was 0. The powers of ten of its numbers are bounded, their
 * exponents together at most LIMITS.input places.)
 * wide: also π, √ and whole powers up to 20, and products without a sign: 4π, (2/3) × π − 0.5 × √(3); π and a root to 100 places.
 */
export function fractionOf(t: unknown, wide = false): Fraction | null {
  const s = String(t || '').replace(/[\s\u202f]/g, '').replace(/−/g, '-').replace(/[×*]/g, '*').replace(/÷/g, '/').replace(/%$/, '');
  if (!s || s.length > 2000) return null;
  let i = 0, places = 0;
  const num = (): Fraction => {
    const m = /^(\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/i.exec(s.slice(i)), d = m ? parseDec((m[0][0] === '.' ? '0' : '') + m[0]) : null;
    if (!m || !d) throw new Bad();
    places += d.e < 0 ? -d.e : d.e;
    if (places > LIMITS.input) throw new Bad();
    i += m[0].length;
    const p = 10n ** BigInt(d.e < 0 ? -d.e : d.e); // num-ok: count (the places of a power of ten, bounded above)
    return d.e < 0 ? frac(d.m, p) : frac(d.m * p, 1n);
  };
  const atom = (): Fraction => {
    if (s[i] === '-' || s[i] === '+') { const neg = s[i++] === '-', v = atom(); return neg ? frac(-v[0], v[1]) : v; }
    if (s[i] === '(') { i++; const v = sum(); if (s[i] !== ')') throw new Bad(); i++; return v; }
    if (wide && s[i] === 'π') { i++; return PI; }
    if (wide && s[i] === '√') {
      i++; const v = atom();
      if (v[0] < 0n || (v[0] * v[1]).toString().length > 2000) throw new Bad();
      return frac(root(v[0] * v[1] * 10n ** 200n), v[1] * 10n ** 100n);
    }
    return num();
  };
  const power = (): Fraction => {
    const v = atom(), m = wide ? /^(?:\^(\d{1,2})(?!\d)|([²³]))/.exec(s.slice(i, i + 5)) : null;
    if (!m) return v;
    i += m[0].length;
    const k = m[2] ? (m[2] === '²' ? 2n : 3n) : BigInt(m[1] || '1');
    if (k > 20n || (String(v[0]) + String(v[1])).length > 1000) throw new Bad();
    return frac(v[0] ** k, v[1] ** k);
  };
  const prod = (): Fraction => {
    let v = power();
    while (s[i] === '*' || s[i] === '/' || (wide && /[π√(]/.test(s[i] || ''))) {
      const o = s[i] === '*' || s[i] === '/' ? s[i++] : '*', w = power();
      v = o === '*' ? frac(v[0] * w[0], v[1] * w[1]) : frac(v[0] * w[1], v[1] * w[0]);
    }
    return v;
  };
  const sum = (): Fraction => { let v = prod(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = prod(); v = frac(v[0] * w[1] + (o === '+' ? w[0] : -w[0]) * v[1], v[1] * w[1]); } return v; };
  // (a division by 0: frac's RangeError; another error is not of the text, so it is not hidden)
  try { const v = sum(); return i === s.length ? v : null; } catch (e) { if (e instanceof Bad || e instanceof RangeError) return null; throw e; }
}

/** A value and the unit after it: "(15625/25146) mi" → ["(15625/25146)", "mi"]; without one: [t, '']. */
export function unitTail(t: unknown): readonly [string, string] {
  const m = /^(.*[\d)π²³])\s+([\p{L}°µ%][\p{L}°µ%²³⁴⁻¹·/]{0,39})$/u.exec(String(t));
  return m && !/^E/.test(m[2] || '') ? [m[1] || '', m[2] || ''] : [String(t), ''];
}
