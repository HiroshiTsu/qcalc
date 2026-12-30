// QCalc core: the digits of an approximate decimal that are right (2.2.1, fix/rounded-refs-221, NG-97). The engine writes 1.13 of exp(ln(1.13)), which
// it knows to 15 digits and more: the zeros at the end are left out, and "half a unit of the last digit" made it 1.13 ± 0.005 for the next calculation
// (#1 + 9.49 × 2 was ≈ 20.1). The value is kept with the zeros that are sure (1.13000000000000), and shown without them. Not every short decimal is
// sure to all its digits: an integral worked out numerically has the digits the engine is sure of only (0.390241861864 of 15). So the zeros are put
// back by what the engine knows of the value, not by the number of digits asked for. Decimals as texts and whole numbers: no JavaScript number.

import { cutZeros } from './numbers.ts';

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

/**
 * How far the value (between lo and hi) is known, where that is more than the digits of dec say: its middle with 3 digits more than prec and its half width,
 * "34.26896792032150±5.5E−14" of 34.26896792032; '' where dec with half a unit of its last digit says as much (no more than 4 times as wide), or has all of prec.
 * An answer is shown with the digits that are sure whatever the next one is, so its text alone was up to 10 times and more as wide as the value (NG-603).
 */
export function spanOf(dec: string, known: readonly [string, string], prec: number): string {
  const p = parse(dec), a = parse(known[0]), b = parse(known[1]);
  if (!p || !a || !b || p.d === 0n || prec > 20000 || abs(p.d).toString().length >= prec) return '';
  const least = Math.min(a.x, b.x, p.x - 1) - 1;
  if (p.x - least > 1e5 || a.x - least > 1e5 || b.x - least > 1e5) return '';
  const lo = up(a, least), hi = up(b, least), sum = lo + hi, drop = Math.max(0, abs(sum).toString().length - prec - 3), q = 10n ** BigInt(drop);
  const n = (abs(sum) / 2n + q / 2n) / q, mid = (sum < 0n ? -n : n) * q; // (rounded, in units of 10^least)
  let far = abs(hi - mid) > abs(mid - lo) ? abs(hi - mid) : abs(mid - lo), x = least;
  if (abs(mid) === 0n || far * 4n > 5n * 10n ** BigInt(p.x - 1 - least)) return '';
  for (; far > 999n || (far !== 0n && far % 10n === 0n); x++) far = (far + 9n) / 10n; // (3 digits, upwards)
  const s = n.toString(), at = least + drop + s.length; // (0.s × 10^at)
  const E = /E/.test(dec) || at > 0 && s.length < at || at < -6, m = E ? s.slice(0, 1) + '.' + (s.slice(1) || '0') + 'E' + (at - 1) : at > 0 ? s.slice(0, at) + (s.length > at ? '.' + s.slice(at) : '') : '0.' + '0'.repeat(-at) + s;
  return (sum < 0n ? '−' : '') + bare(m) + '±' + far + 'E' + x;
}

/** "[1.55  1.78]", the answer to [lowerEndpoint(x), upperEndpoint(x)], as the event "ans" has it: "interval(1.55, 1.78)"; '' for any other. */
export function endsTold(answer: string): string { const m = /^\[(\S+)\s+(\S+)\]$/.exec(answer.trim()); return m ? 'interval(' + m[1] + ', ' + m[2] + ')' : ''; }
/**
 * a±b as an answer with an error of its own is shown, 1.67±0.12, with the digits the engine has of it (known: its two ends): 1.666667±0.116003, six digits of the width. The next calculation was
 * worked out of the rounded one: (5±0.1)/(3±0.2), then #1 × 300 was 501±36, not 500±35 (ER-3). The ends are in m, g and s where the answer is in km, kg or min: up to a power of ten, and 60,
 * 3600 or 86400. '' where they are not those of what is shown. far '': the width is not known, only its middle, 5.1E2 of 512±1 in base 16.
 */
export function spreadOf(mid: string, far: string, known: readonly [string, string]): string {
  const p = parse(mid), w = far ? parse(far) : null, lo = parse(known[0]), hi = parse(known[1]);
  if (!p || !lo || !hi || (far && !(w && w.d))) return '';
  for (const f of [1n, 60n, 3600n, 86400n]) {
    const by = (v: Dec): Dec => (f === 1n ? v : { d: (v.d * 10n ** 30n) / f, x: v.x - 30 }), a = by(lo), b = by(hi), x = Math.min(a.x, b.x);
    if (a.x - x > 1e4 || b.x - x > 1e4) return '';
    const wide = abs(up(b, x) - up(a, x)), two = abs(up(b, x) + up(a, x)) / 2n, by10 = w ? wide ? place(w) - ((wide / 2n || 1n).toString().length + x) : 0 : p.d && two ? place(p) - (two.toString().length + x) : 0;
    for (const k of [0, by10, by10 - 1, by10 + 1]) { const t = shownBy(p, w, { d: a.d, x: a.x + k }, { d: b.d, x: b.x + k }, far || !/E\d$/.test(mid) ? (/E.*/.exec(mid) || [''])[0]! : ''); if (t) return t; }
  }
  return '';
}
// a±b with the ends lo and hi, six digits of its width and the exponent e, where p±w is that rounded ('': it is not)
function shownBy(p: Dec, w: Dec | null, lo: Dec, hi: Dec, e: string): string {
  const least = Math.min(lo.x, hi.x, p.x, w ? w.x : 0);
  if ([lo, hi, p].some((v) => v.x - least > 1e4)) return '';
  const two = up(lo, least) + up(hi, least), wide = abs(up(hi, least) - up(lo, least)), one = (v: Dec): bigint => 2n * 10n ** BigInt(v.x - least); // (in halves of 10^least)
  if (abs(two - 2n * up(p, least)) > one(p) || (w && abs(wide - 2n * up(w, least)) > one(w)) || !wide) return '';
  const drop = Math.max(0, (wide / 2n).toString().length - 6), q = 10n ** BigInt(drop), x = least + drop - Number(e.slice(1).replace('−', '-')), to = (v: bigint): string => { // num-ok: count (an exponent)
    const n = ((abs(v) + q) / (2n * q)).toString(), s = n.padStart(-x + 1, '0');
    return (x > 0 ? n + '0'.repeat(x) : bare(x ? s.slice(0, x) + '.' + s.slice(x) : s)) + e;
  };
  return (two < 0n ? '−' : '') + to(two) + '±' + to(wide);
}

/** A text with its decimals without the zeros at their end. */
export const bareIn = (t: string): string => (/\d0(?!\d)/.test(t) ? t.replace(/0x[\dA-F]+\.[\dA-F]+|(?<![\d.])\d+\.\d+/g, (d) => (d[1] === 'x' ? cutZeros(d).replace(/\.$/, '') : bare(d))) : t); // (0x1.57870C459, 0x3.70EE5: the 0 before a letter is no end; they were shown 0x1.5787C459 and 0x3.7EE5, other numbers, BS-2)

/**
 * dec with zeros at its end, up to prec digits, as far as they are sure: the value (between lo and hi) is no further from dec than half a unit of the
 * last digit written. err: instead of the ends, how far from dec the value may be. The digits of dec itself are never changed.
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

// ---- a value that is more than one decimal (1.13 m, 0.39x + 2i, [1.17  2], 20.1 + 1): which of its decimals are approximate (NG-119)
const TOKEN = /(?<![\p{L}\p{N}_.])\d+(?:\.\d+)?(?:E[−+-]?\d+)?(?![\p{N}.]|E[−+-]?\d)/gu;
// (4.5±2.3 m has its width beside it: neither of the two is an approximate decimal of a value. The 2.3, near the end of the interval, 2.25…6.75, was taken for one, and
// the next line, #1 × 3, said that no digit was sure, NG-233)
const tokens = (input: string): string[] => [...input.matchAll(TOKEN)].filter((m) => !/±\s?$/.test(input.slice(Math.max(0, m.index - 2), m.index)) && !/^\s?±/.test(input.slice(m.index + m[0].length, m.index + m[0].length + 2))).map((m) => m[0]);
const plain = (t: string): string => t.replace(/^[−-]/, '');
const place = (v: Dec): number => abs(v.d).toString().length + v.x; // (the place of its first digit)
const moved = (t: string, by: number): string => { const [m, e] = t.split('E'); return m + 'E' + (Number((e || '0').replace('−', '-')) + by); }; // num-ok: count (an exponent)

/**
 * The approximate decimals of input, each with the zeros that are sure (padSure): those that are one of the intervals of the engine's value, "interval(0.3902…,
 * 0.3902…) m", up to a power of ten (390.24 mm). A number that is exact there (2i, a typed 1.5) is none.
 */
export function nearIn(input: string, value: string, prec: number): string[] {
  if (input.length > 40000 || value.length > 400000 || !value.includes('interval(') || ends(value)) return [];
  const spans: { a: string; b: string; v: Dec }[] = [], out = new Set<string>();
  // (the interval of a ± that input has itself, 8 to 10 of rem(9.0±1.0, 1 m), is of no other number: the 1 became 1±0.5 in the next line, NW-1)
  const typed = Array.from(input.matchAll(/(?<![\d.])(\d+(?:\.\d+)?)±(\d+(?:\.\d+)?)(?![\d.E])/g)).map((m) => [Number(m[1]) - Number(m[2]), Number(m[1]) + Number(m[2])] as const); // num-ok: count (compared, not used)
  for (const m of value.matchAll(/interval\(([^,()]{1,40000}), ([^,()]{1,40000})\)/g)) {
    const a = plain(m[1] || ''), b = plain(m[2] || ''), v = parse(a);
    if (v && v.d !== 0n && parse(b) && !typed.some(([lo, hi]) => Math.abs(Number(a.replace('−', '-')) - lo) <= 1e-9 * lo && Math.abs(Number(b.replace('−', '-')) - hi) <= 1e-9 * hi)) spans.push({ a, b, v }); // num-ok: count (compared, not used)
    if (spans.length >= 200) break;
  }
  for (const t of new Set(tokens(input))) {
    const p = parse(t);
    if (!p || p.d === 0n) continue;
    for (const { a, b, v } of spans) {
      const by = place(p) - place(v), near = [by, by - 1, by + 1].find((k) => {
        const s = parse(moved(a, k)), x = s ? Math.min(s.x, p.x - 1) : 0;
        return !!s && s.x - x < 1e5 && p.x - x < 1e5 && abs(up(p, x) - up(s, x)) <= 6n * 10n ** BigInt(p.x - 1 - x);
      });
      if (near === undefined) continue;
      // (rounded where its digits end: at the digits asked for, where the engine is sure of no more, or with sure zeros after it; √(2) × 2 m is not 2.8 m)
      const to = padSure(t, [moved(a, near), moved(b, near)], prec), lo = parse(moved(a, near)), hi = parse(moved(b, near));
      const x = lo && hi ? Math.min(lo.x, hi.x, p.x - 2) : 0;
      // (a number that is typed, or a power: the 2 of 2 × cos(3)² × √(cos(3)) is no 1.95033…, whose digits are known. An approximate one is as far from the value as its
      // digits or its width let it be, no further: #1 × 3 was 6i for 5.85i, with 2±0.05 in it, NG-225)
      if (lo && hi) {
        const y = Math.min(x, place(p) - prec - 1), v = up(p, y), l = up(lo, y), h = up(hi, y), out2 = v < l ? l - v : v > h ? v - h : 0n;
        // (390.24186186 mm of 390.241861863…4: rounded at a digit no more than two places before its width)
        if (y > x - 1e5 && out2 > abs(h - l) * 2n + 10n ** BigInt(place(p) - prec - y) && 10n ** BigInt(p.x - y) > abs(h - l) * 100n) continue;
      }
      if (to !== t || abs(p.d).toString().length >= prec || (lo && hi && abs(up(hi, x) - up(lo, x)) >= up({ d: 1n, x: p.x - 2 }, x))) { out.add(to); break; }
    }
  }
  return [...out];
}

/**
 * The same where the engine's value is not known (a line kept before 2.2.1, or read from a file): a decimal with nearly all the digits asked for that nobody
 * typed is one the engine rounded. A short one (1.13 m) is left as it is: it cannot be told from an exact one.
 */
export function longIn(input: string, typed: string, prec: number): string[] {
  if (input.length > 40000) return [];
  // (typed with groups, 27 435.853 435, or in full width: the same digits, NG-724)
  const own = new Set((typed + ' ; ' + typed.normalize('NFKC').replace(/(?<=\d)[ \u202f](?=\d)/g, '')).match(TOKEN) || []), least = Math.max(9, prec - 4);
  return [...new Set(tokens(input))].filter((t) => { const p = parse(t); return !!p && !own.has(t) && (t.includes('.') || t.includes('E')) && abs(p.d).toString().length >= least; });
}
