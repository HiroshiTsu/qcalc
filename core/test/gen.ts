// The random numbers of the property tests (R1, refactor-design.md version 7 §8.5): a generator of our own (sfc32, a small and good
// generator of 32-bit numbers), seeded, so that a failure can be repeated: every case carries its seed and its number. No library.
// The classes of digits: 1–16, 17–19 (the edge of a JavaScript Number), 20–40, 41–1,000, 1,001–20,000, 199,990–200,000.

export type Rand = { readonly seed: number; next(): number; int(a: number, b: number): number; pick<T>(xs: readonly T[]): T; chance(p: number): boolean };

/** A generator of numbers in [0, 1) from a 32-bit seed (sfc32 seeded by splitmix32). */
export function rand(seed: number): Rand {
  let s = seed >>> 0;
  const mix = (): number => { s = (s + 0x9e3779b9) >>> 0; let z = s; z = Math.imul(z ^ (z >>> 16), 0x85ebca6b); z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35); return (z ^ (z >>> 16)) >>> 0; };
  let a = mix(), b = mix(), c = mix(), d = mix();
  const next = (): number => {
    const t = (((a + b) >>> 0) + d) >>> 0;
    d = (d + 1) >>> 0; a = b ^ (b >>> 9); b = (c + (c << 3)) >>> 0; c = ((c << 21) | (c >>> 11)) >>> 0; c = (c + t) >>> 0;
    return t / 4294967296;
  };
  for (let i = 0; i < 12; i++) next();
  return {
    seed: seed >>> 0,
    next,
    int: (lo: number, hi: number): number => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)],
    chance: (p: number): boolean => next() < p
  };
}

/** The classes of the count of significant digits, and how many cases of each a property runs (fewer for the long ones: the CI). */
export const CLASSES: readonly { readonly lo: number; readonly hi: number; readonly cases: number }[] = Object.freeze([
  { lo: 1, hi: 16, cases: 400 }, { lo: 17, hi: 19, cases: 300 }, { lo: 20, hi: 40, cases: 200 },
  { lo: 41, hi: 1000, cases: 60 }, { lo: 1001, hi: 20000, cases: 12 }, { lo: 199990, hi: 200000, cases: 2 }
]);

/** n random digits, the first not 0 (n ≥ 1). */
export function digits(r: Rand, n: number): string {
  const out = new Array<string>(n);
  out[0] = String(r.int(1, 9));
  for (let i = 1; i < n; i++) out[i] = String(r.int(0, 9));
  return out.join('');
}

/** A decimal of the engine's form with n significant digits: a sign, the point somewhere (or none), as decText writes it (shortest). */
export function decimal(r: Rand, n: number): string {
  let d = digits(r, n);
  if (r.chance(0.4)) d = d.replace(/0+$/, '') || '1';
  const neg = r.chance(0.3) ? '-' : '';
  const k = r.int(0, Math.min(d.length, 30)), where = r.int(0, 2);
  if (where === 0 || k === 0) return neg + d + (r.chance(0.2) ? '0'.repeat(r.int(1, 5)) : '');
  if (where === 1) { const w = d.replace(/0+$/, '') || '1', at = Math.max(1, w.length - k); return at >= w.length ? neg + w : neg + w.slice(0, at) + '.' + w.slice(at); }
  const w = d.replace(/0+$/, '') || '1';
  return neg + '0.' + '0'.repeat(r.int(0, 8)) + w;
}

export type Style = { readonly dec: string; readonly group: string; readonly grouped: boolean; readonly fullWidth: boolean };
/** The three number formats of the page (the point, the comma, the space), as NumberFormat. */
export const FORMATS = Object.freeze([{ dec: '.', group: ',' }, { dec: ',', group: '.' }, { dec: ',', group: ' ' }]);

/** decimal (the engine's form) written as a person types it in a format: groups of three or not, full-width digits or not. */
export function written(dec: string, st: Style): string {
  const neg = dec.charAt(0) === '-', body = neg ? dec.slice(1) : dec, at = body.indexOf('.');
  let ip = at < 0 ? body : body.slice(0, at);
  const fp = at < 0 ? '' : body.slice(at + 1);
  if (st.grouped && ip.length > 3) { const h = ip.length % 3 || 3, parts = [ip.slice(0, h)]; for (let i = h; i < ip.length; i += 3) parts.push(ip.slice(i, i + 3)); ip = parts.join(st.group); }
  let t = (neg ? '-' : '') + ip + (fp ? st.dec + fp : '');
  if (st.fullWidth) t = t.replace(/[0-9]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0));
  return t;
}

/** The decimal a text of the engine's form is, as a scaled BigInt and its count of places (an independent reference: no core code). */
export function scaled(dec: string): { n: bigint; k: number } {
  const neg = dec.charAt(0) === '-', body = neg ? dec.slice(1) : dec, at = body.indexOf('.');
  const k = at < 0 ? 0 : body.length - at - 1, n = BigInt(body.replace('.', ''));
  return { n: neg ? -n : n, k };
}
/** −1, 0 or 1 as a is below, equal to or above b (the reference of the comparison). */
export function refCmp(a: string, b: string): number {
  const x = scaled(a), y = scaled(b), k = Math.max(x.k, y.k);
  const p = x.n * 10n ** BigInt(k - x.k), q = y.n * 10n ** BigInt(k - y.k);
  return p < q ? -1 : p > q ? 1 : 0;
}
/** The shortest text of a decimal of the engine's form: "-0.50" is "-0.5", "0.0" is "0", "007" is "7" (the reference of decText). */
export function shortest(dec: string): string {
  const neg = dec.charAt(0) === '-';
  let body = neg ? dec.slice(1) : dec;
  if (body.indexOf('.') >= 0) body = body.replace(/0+$/, '').replace(/\.$/, '');
  body = body.replace(/^0+(?=\d)/, '');
  return body === '0' ? '0' : (neg ? '-' : '') + body;
}
/** The text of n / 10^k (n a BigInt, k ≥ 0), shortest (the reference of a scaled decimal written back). */
export function fromScaled(n: bigint, k: number): string {
  const neg = n < 0n, s = (neg ? -n : n).toString().padStart(k + 1, '0');
  return shortest((neg ? '-' : '') + (k ? s.slice(0, s.length - k) + '.' + s.slice(s.length - k) : s));
}
