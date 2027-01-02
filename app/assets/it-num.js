'use strict';
/* QCalc 2.0.0 (group 3, item 12) — number representation and errors: bases 2 to 36 with the fraction part (the recurring part found),
 * 1's and 2's complements, IEEE 754 (half, single, double) with the bits in colours, the error and the way back, ±0 ∞ NaN and the
 * subnormal numbers, zoned and packed decimals, the errors of floating point (cancellation, loss of information, rounding, truncation,
 * overflow) side by side with the exact value of the engine, absolute and relative errors. Read by it.js when the tool is opened. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, block, fold, table, SetErr, show, showN, eng, numIn, countIn, clipT } = H;

  // ------------------------------------------------------------ bases 2 to 36 (exact: a fraction of two BigInts)
  const DIG = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const B_IN = 4096, B_FRAC = 1000, B_STEPS = 40;
  const bAbs = (x) => (x < 0n ? -x : x);
  function gcd(a, b) { a = bAbs(a); b = bAbs(b); while (b) { [a, b] = [b, a % b]; } return a; }
  // a number written in base b ("−1A.8", "0.1") → { neg, p, q } (p/q ≥ 0, in lowest terms)
  function baseParse(t, b) {
    let s = String(t).trim().replace(/[−–]/g, '-').replace(/[\s_]/g, '').toUpperCase();
    if (!s) return null;
    if (s.length > B_IN) throw SetErr('t.up-to-digits.c0367e', 'Up to {0} digits', '{0} 桁までです', B_IN);
    // ((2.2.1, NG-700) a decimal with its groups, 1,000 or 1.000, was 1)
    if (b === 10) { const r = H.NUMS.readField(t, H.numFormat()); if (r.kind === 'num' && !/e/.test(r.dec)) s = r.dec; }
    let neg = false;
    if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1); }
    if (b === 16) s = s.replace(/^0X/, ''); else if (b === 2) s = s.replace(/^0B/, ''); else if (b === 8) s = s.replace(/^0O/, '');
    s = s.replace(',', '.');
    const parts = s.split('.');
    if (parts.length > 2 || !(parts[0] + (parts[1] || '')).length) throw SetErr('t.not-a-number-in-base.4a19d8', 'Not a number in base {0}: {1}', '{0} 進数として読めません：{1}', b, clipT(String(t), 16));
    const B = BigInt(b);
    let p = 0n;
    for (const c of parts[0] + (parts[1] || '')) {
      const d = DIG.indexOf(c);
      if (d < 0 || d >= b) throw SetErr('t.is-not-a-digit-of-base.61db04', '“{0}” is not a digit of base {1}', '「{0}」は {1} 進数の数字ではありません', c, b);
      p = p * B + BigInt(d);
    }
    let q = B ** BigInt((parts[1] || '').length);
    const g = gcd(p, q) || 1n;
    return { neg: neg && p !== 0n, p: p / g, q: q / g };
  }
  // p/q (≥ 0) in base B: the whole part, the digits of the fraction before the recurring part and the recurring part; with the steps
  function baseWrite(p, q, B, steps) {
    const Bn = BigInt(B);
    let ip = p / q, r = p % q;
    // the whole part: divided by B again and again
    let whole = '';
    if (ip === 0n) whole = '0';
    let x = ip, n = 0;
    while (x > 0n) {
      const d = x % Bn;
      if (steps && n < B_STEPS) steps.push({ k: 'div', a: x, B, q: x / Bn, d: Number(d) });
      whole = DIG[Number(d)] + whole;
      x /= Bn; n++;
    }
    if (steps && n > B_STEPS) steps.push({ k: 'more', n: n - B_STEPS });
    // the fraction: multiplied by B again and again; a remainder seen before starts the recurring part
    const seen = new Map();
    let frac = '', start = -1, cut = false, m = 0;
    while (r !== 0n) {
      if (seen.has(r)) { start = seen.get(r); break; }
      if (frac.length >= B_FRAC) { cut = true; break; }
      seen.set(r, frac.length);
      const v = r * Bn, d = v / q;
      if (steps && m < B_STEPS) steps.push({ k: 'mul', r, q, B, d: Number(d), r2: v % q });
      frac += DIG[Number(d)];
      r = v % q; m++;
    }
    if (steps && m > B_STEPS) steps.push({ k: 'more2', n: m - B_STEPS });
    return { whole, pre: start < 0 ? frac : frac.slice(0, start), rep: start < 0 ? '' : frac.slice(start), cut };
  }
  // written out: "0.0(0011)" style and with the recurring part repeated a little ("0.000110011…")
  function baseText(w, neg, o) {
    o = o || {};
    const sign = neg ? '−' : '';
    if (!w.pre && !w.rep) return sign + w.whole + (w.cut ? '.…' : '');
    if (w.rep) return sign + w.whole + '.' + w.pre + (o.paren ? '(' + w.rep + ')' : w.rep + w.rep.slice(0, Math.max(0, 12 - w.rep.length)) + '…');
    return sign + w.whole + '.' + w.pre + (w.cut ? '…' : '');
  }
  Q._.num = Q._.num || {};
  Object.assign(Q._.num, { baseParse, baseWrite, baseText });

  // ------------------------------------------------------------ complements (n bits)
  const C_MAX = 256;
  function compl(v, n) {
    // v: BigInt; the patterns of n bits that stand for v in each way (null: out of the range), and the ranges
    const N = BigInt(n), M = 1n << N, half = 1n << (N - 1n);
    const pad = (x) => x.toString(2).padStart(n, '0');
    const r = {
      unsigned: v >= 0n && v < M ? pad(v) : null,
      two: v >= -half && v < half ? pad(v < 0n ? M + v : v) : null,
      one: v > -half && v < half ? pad(v < 0n ? M - 1n + v : v) : null,
      sm: v > -half && v < half ? (v < 0n ? '1' + bAbs(v).toString(2).padStart(n - 1, '0') : pad(v)) : null,
      wrap: pad(((v % M) + M) % M), // what n bits keep (the overflow wraps around)
      range: { unsigned: [0n, M - 1n], two: [-half, half - 1n], one: [-(half - 1n), half - 1n] }
    };
    return r;
  }
  // a pattern of n bits read in each way
  function complRead(bits) {
    const n = bits.length, u = BigInt('0b' + bits), M = 1n << BigInt(n);
    const neg = bits[0] === '1';
    return { unsigned: u, two: neg ? u - M : u, one: neg ? -(M - 1n - u) : u, sm: neg ? -BigInt('0b' + (bits.slice(1) || '0')) : u, negZero: neg && /^10*$/.test(bits) ? 'sm' : neg && /^1+$/.test(bits) ? 'one' : '' };
  }
  Object.assign(Q._.num, { compl, complRead });

  // ------------------------------------------------------------ IEEE 754 (exact, any format: e exponent bits, f fraction bits)
  const FMT = { half: { e: 5, f: 10, name: () => T('t.half-precision-16-bits.ee0e55', 'half precision, 16 bits', '半精度・16 ビット') }, single: { e: 8, f: 23, name: () => T('t.single-precision-32-bits.c68303', 'single precision, 32 bits', '単精度・32 ビット') },
    double: { e: 11, f: 52, name: () => T('t.double-precision-64-bits.deed13', 'double precision, 64 bits', '倍精度・64 ビット') } };
  const bitLen = (x) => (x === 0n ? 0 : x.toString(2).length);
  // floor(log2(p/q)) for p, q > 0
  function flog2(p, q) {
    let e = bitLen(p) - bitLen(q);
    // 2^e ≤ p/q < 2^(e+1)
    if (e >= 0 ? p < (q << BigInt(e)) : (p << BigInt(-e)) < q) e--;
    return e;
  }
  // p/q × 2^k rounded to a whole number, ties to even
  function roundEven(p, q, k) {
    let num = p, den = q;
    if (k >= 0) num <<= BigInt(k); else den <<= BigInt(-k);
    let m = num / den;
    const r2 = (num % den) * 2n;
    if (r2 > den || (r2 === den && (m & 1n))) m++;
    return { m, exact: num % den === 0n };
  }
  // a value { neg, p, q } or a special ('inf', 'nan') into a format: { s, E, M (BigInts), kind, exact }
  function ieeeEncode(x, F) {
    const bias = (1 << (F.e - 1)) - 1, emax = bias, emin = 1 - bias, Emax = (1 << F.e) - 1;
    const s = x.neg ? 1 : 0;
    if (x.nan) return { s: 0, E: Emax, M: 1n << BigInt(F.f - 1), kind: 'nan', exact: true };
    if (x.inf) return { s, E: Emax, M: 0n, kind: 'inf', exact: true };
    if (x.p === 0n) return { s, E: 0, M: 0n, kind: 'zero', exact: true };
    let e = flog2(x.p, x.q);
    if (e >= emin) {
      let { m, exact } = roundEven(x.p, x.q, F.f - e);
      if (m === (1n << BigInt(F.f + 1))) { m >>= 1n; e++; }
      if (e > emax) return { s, E: Emax, M: 0n, kind: 'inf', exact: false, over: true };
      return { s, E: e + bias, M: m - (1n << BigInt(F.f)), kind: 'normal', exact, e };
    }
    // subnormal: the exponent of emin, no leading 1
    const { m, exact } = roundEven(x.p, x.q, F.f - emin);
    if (m === 0n) return { s, E: 0, M: 0n, kind: 'zero', exact: false, under: true };
    if (m === (1n << BigInt(F.f))) return { s, E: 1, M: 0n, kind: 'normal', exact, e: emin };
    return { s, E: 0, M: m, kind: 'sub', exact, e: emin };
  }
  // the value of a pattern: { neg, p, q } or { inf } / { nan }
  function ieeeValue(s, E, M, F) {
    const bias = (1 << (F.e - 1)) - 1, Emax = (1 << F.e) - 1;
    if (E === Emax) return M ? { nan: true, neg: !!s } : { inf: true, neg: !!s };
    let p = E === 0 ? M : M + (1n << BigInt(F.f)), q = 1n;
    const k = (E === 0 ? 1 - bias : E - bias) - F.f;
    if (k >= 0) p <<= BigInt(k); else q <<= BigInt(-k);
    const g = gcd(p, q) || 1n;
    return { neg: !!s, p: p / g, q: q / g };
  }
  const ieeeBits = (r, F) => String(r.s) + r.E.toString(2).padStart(F.e, '0') + r.M.toString(2).padStart(F.f, '0');
  function bitsHex(bits) { let h = ''; for (let i = 0; i < bits.length; i += 4) h += parseInt(bits.slice(i, i + 4), 2).toString(16).toUpperCase(); return h; }
  // p/q as a decimal: exact when q is a power of 2 (or 5): all the digits; else up to d digits after the point (cut: true)
  function decText(p, q, d) {
    let ip = p / q, r = p % q, f = '';
    let n = 0;
    while (r && n < d) { r *= 10n; f += String(r / q); r %= q; n++; }
    return { t: ip.toString() + (f ? '.' + f : ''), cut: r !== 0n };
  }
  // a decimal typed ("0.1", "-1.5e-3", "1/3", "inf", "nan", "-0") as { neg, p, q } exactly
  function decParse(t) {
    let s = String(t).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').toLowerCase();
    if (!s) return null;
    if (s.length > 2000) throw SetErr('t.up-to-digits.c0367e', 'Up to {0} digits', '{0} 桁までです', 2000);
    let neg = false;
    if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1); }
    if (/^(inf|infinity|∞)$/.test(s)) return { neg, inf: true };
    if (s === 'nan') return { neg, nan: true };
    const fr = /^(\d+)\/(\d+)$/.exec(s);
    if (fr) { const p = BigInt(fr[1]), q = BigInt(fr[2]); if (q === 0n) throw SetErr('t.divided-by-0.c8ae1d', 'Divided by 0', '0 で割っています'); const g = gcd(p, q) || 1n; return { neg, p: p / g, q: q / g }; }
    const m = /^(\d*)(?:\.(\d*))?(?:e([-+]?\d+))?$/.exec(s);
    if (!m || !(m[1] + (m[2] || '')).length) throw SetErr('t.not-a-number.505a7b', 'Not a number: {0}', '数として読めません：{0}', clipT(String(t), 16));
    const ex = Number(m[3] || 0) - (m[2] || '').length;
    if (Math.abs(ex) > 5000) throw SetErr('t.the-exponent-is-too-large.f9f76c', 'The exponent is too large', '指数が大きすぎます');
    let p = BigInt((m[1] || '0') + (m[2] || '')), q = 1n;
    if (ex >= 0) p *= 10n ** BigInt(ex); else q = 10n ** BigInt(-ex);
    const g = gcd(p, q) || 1n;
    return { neg, p: p / g, q: q / g };
  }
  Object.assign(Q._.num, { FMT, ieeeEncode, ieeeValue, ieeeBits, bitsHex, decParse, decText, flog2 });

  // ------------------------------------------------------------ zoned and packed decimals (the sign C +, D −, F without a sign)
  function zoned(t, signed) {
    const s = String(t).trim().replace(/[−–]/g, '-');
    if (!/^[-+]?\d{1,31}$/.test(s)) throw SetErr('t.a-whole-number-of-up-to-31.f5b794', 'A whole number of up to 31 digits', '31 桁までの整数を入れてください');
    const neg = s[0] === '-', d = s.replace(/^[-+]/, '');
    if (neg && !signed) throw SetErr('t.without-a-sign-the-number.cf0816', 'Without a sign, the number cannot be negative', '符号なしでは負の数は表せません');
    const sg = signed ? (neg ? 'D' : 'C') : 'F';
    const zb = d.split('').map((c, i) => (i === d.length - 1 ? sg : 'F') + c);
    let pk = d + sg;
    if (pk.length % 2) pk = '0' + pk;
    const pb = [];
    for (let i = 0; i < pk.length; i += 2) pb.push(pk.slice(i, i + 2));
    return { zoned: zb, packed: pb, neg, digits: d };
  }
  // bytes in hex back to the number: zoned (each byte Zd, the last zone the sign) or packed (digits, the last nibble the sign)
  function unzone(hex, kind) {
    const h = String(hex).replace(/[\s,:]/g, '').toUpperCase();
    if (!/^[0-9A-F]+$/.test(h) || h.length % 2 || h.length > 64) throw SetErr('t.bytes-in-hexadecimal-2.575968', 'Bytes in hexadecimal (2 digits per byte), up to 32 bytes', '16 進数のバイト（1 バイト 2 桁）、32 バイトまで');
    const signOf = (c) => (c === 'D' || c === 'B' ? -1 : c === 'C' || c === 'A' || c === 'E' || c === 'F' ? 1 : 0);
    let digits = '', sg;
    if (kind === 'zoned') {
      for (let i = 0; i < h.length; i += 2) {
        const z = h[i], d = h[i + 1];
        if (!/\d/.test(d)) throw SetErr('t.byte-the-digit-part-is-not-0.ea7ed8', 'Byte {0}: the digit part {1} is not 0–9', '{0} バイト目：数値部 {1} が 0〜9 ではありません', i / 2 + 1, d);
        if (i < h.length - 2 && z !== 'F' && z !== '3') throw SetErr('t.byte-the-zone-is-not-f.b8bd4b', 'Byte {0}: the zone {1} is not F', '{0} バイト目：ゾーン部 {1} が F ではありません', i / 2 + 1, z);
        digits += d;
      }
      sg = signOf(h[h.length - 2]);
      if (h[h.length - 2] === '3') sg = 1;
    } else {
      for (let i = 0; i < h.length - 1; i++) { if (!/\d/.test(h[i])) throw SetErr('t.digit-is-not-0-9.c54adb', 'Digit {0}: {1} is not 0–9', '{0} 桁目：{1} が 0〜9 ではありません', i + 1, h[i]); digits += h[i]; }
      sg = signOf(h[h.length - 1]);
    }
    if (!sg) throw SetErr('t.the-sign-is-not-c-d-or-f.6d7067', 'The sign {0} is not C, D or F', '符号 {0} が C・D・F ではありません', kind === 'zoned' ? h[h.length - 2] : h[h.length - 1]);
    const v = BigInt(digits);
    return { v: sg < 0 ? -v : v, digits };
  }
  Object.assign(Q._.num, { zoned, unzone });

  // ------------------------------------------------------------ an expression worked out in several ways (for the errors)
  // ((2.2.1, S4 of handoff/plan/one-parser-221.md) read by the one parser, as the engine is given it (.src); until then by a small reader here, for which 2x3, |x|,
  // 5% and x² were not understood) the operations one by one, + − × ÷ ^, √ sqrt exp ln abs, π e: a tree { n } or { op, a, b } or { f, a } or { c }
  const EX_FN = ['sqrt', 'exp', 'ln', 'abs'];
  function exRead(text) {
    const r = H.readTyped(text, [], 300), bin = (op, a, b) => ({ op, a, b });
    const unknown = (n) => SetErr('t.not-known-here-exp-ln-abs.0bafbe', 'Not known here: {0} (√ exp ln abs)', 'ここでは使えません：{0}（√・exp・ln・abs）', n);
    const of = (n) => {
      switch (n.k) {
        case 'num': if (!/^0[xbo]/i.test(n.text)) return { n: n.text.replace('−', '-') }; break;
        case 'name': if (n.name === 'pi' || n.name === 'π') return { c: 'pi' }; if (n.name === 'e') return { c: 'e' }; throw unknown(n.name);
        case 'group': return of(n.x);
        case 'neg': return { op: 'neg', a: of(n.x) };
        case 'pow': return bin('^', of(n.base), of(n.exp));
        case 'prod': if (n.x.every((m, i) => !i || m.op === '×' || m.op === '/')) return n.x.slice(1).reduce((q, m) => bin(m.op === '/' ? '/' : '*', q, of(m.v)), of(n.x[0].v)); break;
        case 'sum': return n.x.slice(1).reduce((q, t) => bin(t.sign === '−' ? '-' : '+', q, of(t.v)), n.x[0].sign === '−' ? { op: 'neg', a: of(n.x[0].v) } : of(n.x[0].v));
        case 'call': if (n.args.length === 1 && !n.inverse && n.base === undefined && EX_FN.includes(n.name)) return { f: n.name, a: of(n.args[0]) }; throw unknown(n.name);
        default:
      }
      throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」の部分を読み取れません', clipT(String(text).trim(), 8));
    };
    return r && { t: of(r.tree), src: r.src };
  }
  // ((2.1.0, I-06) a part of the expression as shown, for the notes: − × ÷ √, the decimal sign of the page, a fraction of two numbers
  // with "/", ( ) only where they are needed; a long one cut
  function exShow(t) {
    const P = (x) => (x.n || x.c || x.f ? 9 : x.op === '^' ? 4 : x.op === 'neg' ? 3 : x.op === '*' || x.op === '/' ? 2 : 1);
    const go = (x) => {
      if (x.n) return A.toDisplay(x.n);
      if (x.c) return x.c === 'pi' ? 'π' : 'e';
      if (x.f) { const a = go(x.a); return x.f === 'sqrt' ? '√' + (x.a.n || x.a.c ? a : '(' + a + ')') : x.f === 'abs' ? '|' + a + '|' : x.f + '(' + a + ')'; }
      if (x.op === 'neg') { const a = go(x.a); return '−' + (P(x.a) >= 3 ? a : '(' + a + ')'); }
      const a = go(x.a), b = go(x.b), p = P(x);
      if (x.op === '^') return (P(x.a) > 4 ? a : '(' + a + ')') + '^' + (P(x.b) > 4 ? b : '(' + b + ')');
      if (x.op === '/' && x.a.n && x.b.n) return a + '/' + b;
      const L = P(x.a) >= p ? a : '(' + a + ')', R = P(x.b) > p || (P(x.b) === p && (x.op === '+' || x.op === '*')) ? b : '(' + b + ')';
      return L + ' ' + { '+': '+', '-': '−', '*': '×', '/': '÷' }[x.op] + ' ' + R;
    };
    return clipT(go(t), 60);
  }
  // in binary floating point: r rounds every value (Math.fround for single, x → x for double); what happened is written down, with the
  // part of the expression where it happened (t). ((2.1.0, R4-13) A value that is not a finite number from finite ones is told by its
  // cause: a division by zero (1/0, 0^−1), not defined (0/0, and ∞ − ∞, 0 × ∞ from infinite values), not a real number ((−1)^0.5,
  // √ and ln of a negative number), the logarithm of 0, or an overflow (1e308 × 10, exp(1000)). Until then all of them were "an
  // overflow", and nothing was said for a function)
  function exFloat(t, r, ev) {
    if (t.n) { const x = r(Number(t.n)); if (!Number.isFinite(x)) ev.push({ k: 'over', what: t.n, t }); else if (x === 0 && Number(t.n) !== 0) ev.push({ k: 'under', what: t.n, t }); else if (x !== Number(t.n) || !exactDec(t.n, x)) ev.push({ k: 'round', what: t.n, t }); return x; }
    if (t.c) return r(t.c === 'pi' ? Math.PI : Math.E);
    const a = exFloat(t.a, r, ev);
    if (t.f) {
      const x = r(t.f === 'sqrt' ? Math.sqrt(a) : t.f === 'exp' ? Math.exp(a) : t.f === 'ln' ? Math.log(a) : Math.abs(a));
      if (Number.isFinite(a)) {
        if (Number.isNaN(x)) ev.push({ k: 'domain', t });
        else if (t.f === 'ln' && a === 0) ev.push({ k: 'log0', t });
        else if (!Number.isFinite(x)) ev.push({ k: 'over', what: t.f, t });
        else if (x === 0 && t.f === 'exp') ev.push({ k: 'under', what: t.f, t });
      }
      return x;
    }
    if (t.op === 'neg') return -a;
    const b = exFloat(t.b, r, ev);
    let x;
    if (t.op === '+' || t.op === '-') {
      const bb = t.op === '+' ? b : -b;
      x = r(a + bb);
      if (bb !== 0 && a !== 0 && (x === a || x === bb) && Number.isFinite(x)) ev.push({ k: 'lost', a, b: bb, x, t });
      else if (a !== 0 && bb !== 0 && Math.sign(a) !== Math.sign(bb) && Math.abs(x) < 1e-3 * Math.max(Math.abs(a), Math.abs(bb))) ev.push({ k: 'cancel', a, b: bb, x, t });
    } else if (t.op === '*') x = r(a * b);
    else if (t.op === '/') x = r(a / b);
    else x = r(Math.pow(a, b));
    if (!Number.isFinite(x) && Number.isFinite(a) && Number.isFinite(b)) {
      if ((t.op === '/' && b === 0) || (t.op === '^' && a === 0 && b < 0)) ev.push({ k: t.op === '/' && a === 0 ? 'undef' : 'div0', t });
      else if (Number.isNaN(x)) ev.push({ k: 'domain', t });
      else ev.push({ k: 'over', what: t.op, t });
    } else if (Number.isNaN(x) && !Number.isNaN(a) && !Number.isNaN(b)) ev.push({ k: 'undef', t });
    if (x === 0 && a !== 0 && (t.op === '*' || t.op === '/' || t.op === '^') && (t.op !== '*' || b !== 0)) ev.push({ k: 'under', what: t.op, t });
    return x;
  }
  // is the double x exactly the decimal text n? (0.5 yes, 0.1 no)
  function exactDec(n, x) { const a = decParse(n), b = dblExact(x); return a && b && a.p === b.p && a.q === b.q; }
  function dblExact(x) { if (!Number.isFinite(x)) return null; const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, x); const bits = dv.getBigUint64(0).toString(2).padStart(64, '0'); return ieeeValue(Number(bits[0]), parseInt(bits.slice(1, 12), 2), BigInt('0b' + bits.slice(12)), FMT.double); }
  // in decimal with k significant digits, rounded (half up) or cut after each step: values { m: BigInt, e } (m × 10^e)
  function dNorm(m, e) { return { m, e }; }
  function dFromText(t) { const a = decParse(String(t)); if (!a || a.inf || a.nan) return null; return dDiv(dNorm(a.neg ? -a.p : a.p, 0), dNorm(a.q, 0), 40); }
  function dDigits(m) { return bAbs(m).toString().length; }
  function dCut(x, k, cut) {
    if (x.m === 0n) return { m: 0n, e: 0 };
    const n = dDigits(x.m);
    if (n <= k) return x;
    const c = n - k, p = 10n ** BigInt(c), sg = x.m < 0n ? -1n : 1n;
    let q = bAbs(x.m) / p;
    const rem = bAbs(x.m) % p;
    if (!cut && rem * 2n >= p) q++;
    return { m: sg * q, e: x.e + c };
  }
  function dAlign(a, b) { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e]; }
  function dAdd(a, b) { const [x, y, e] = dAlign(a, b); return { m: x + y, e }; }
  function dMul(a, b) { return { m: a.m * b.m, e: a.e + b.e }; }
  function dDiv(a, b, k) {
    if (b.m === 0n) return null;
    const sh = k + 2 + dDigits(b.m);
    const m = (a.m * 10n ** BigInt(sh)) / b.m;
    return { m, e: a.e - b.e - sh };
  }
  // the whole part of √n (Newton's method from above)
  function isqrt(n) { if (n < 2n) return n; let x = 1n << BigInt(Math.ceil(bitLen(n) / 2)); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
  function dSqrt(a, k) {
    if (a.m < 0n) return null;
    let m = a.m, e = a.e;
    const want = 2 * (k + 3);
    let sh = Math.max(0, want - dDigits(m));
    if ((e - sh) % 2) sh++;
    m *= 10n ** BigInt(sh); e -= sh;
    return { m: isqrt(m), e: e / 2 };
  }
  // a value as a double: one correctly rounded conversion of its decimal text m × 10^e. ((2.1.0, R4-11) Until then Number(m) ×
  // Math.pow(10, e): two roundings, and Math.pow(10, −5) is not exact, so 3 kept with 6 digits (300000 × 10^−5) became
  // 3.0000000000000004 ((−2)^3 then "—") and 1 became 1 − 2⁻⁵³ (ln(1) ≈ −1.1 × 10^−16); for which digits depended on the JavaScript
  // engine (Math.pow is not exact in every one))
  const dNum = (x) => Number(x.m.toString() + 'e' + x.e);
  // a whole value as a BigInt (read from its digits, not through the double), else null
  const dInt = (x) => { if (x.e >= 0) return x.m * 10n ** BigInt(x.e); const p = 10n ** BigInt(-x.e); return x.m % p === 0n ? x.m / p : null; };
  function dText(x) {
    if (x.m === 0n) return '0';
    const neg = x.m < 0n;
    let s = bAbs(x.m).toString();
    let e = x.e;
    // the zeros at the end of m belong to e
    while (s.length > 1 && s.endsWith('0')) { s = s.slice(0, -1); e++; }
    let out;
    if (e >= 0) out = s + '0'.repeat(e);
    else if (-e < s.length) out = s.slice(0, s.length + e) + '.' + s.slice(s.length + e);
    else out = '0.' + '0'.repeat(-e - s.length) + s;
    return (neg ? '-' : '') + out;
  }
  // shown: with a power of 10 when it is very large or small
  function dShow(x) {
    const t = dText(x);
    if (x.m === 0n) return '0';
    let s = bAbs(x.m).toString(), e = x.e;
    while (s.length > 1 && s.endsWith('0')) { s = s.slice(0, -1); e++; }
    const E = s.length - 1 + e;
    if (E < 15 && E >= -6) return A.toDisplay(t.replace('-', '−'));
    return (x.m < 0n ? '−' : '') + A.toDisplay(s[0] + (s.length > 1 ? '.' + s.slice(1) : '')) + ' × 10^' + E;
  }
  function exDec(t, k, cut) {
    const R = (x) => (x ? dCut(x, k, cut) : null);
    if (t.n) return R(dFromText(t.n));
    if (t.c) return R(dFromText(t.c === 'pi' ? '3.14159265358979323846264338327950288' : '2.71828182845904523536028747135266250'));
    const a = exDec(t.a, k, cut);
    if (!a) return null;
    if (t.f) {
      if (t.f === 'sqrt') return R(dSqrt(a, k));
      if (t.f === 'abs') return { m: bAbs(a.m), e: a.e };
      const v = t.f === 'exp' ? Math.exp(dNum(a)) : Math.log(dNum(a));
      return Number.isFinite(v) ? R(dFromText(v.toPrecision(17))) : null;
    }
    if (t.op === 'neg') return { m: -a.m, e: a.e };
    const b = exDec(t.b, k, cut);
    if (!b) return null;
    if (t.op === '+') return R(dAdd(a, b));
    if (t.op === '-') return R(dAdd(a, { m: -b.m, e: b.e }));
    if (t.op === '*') return R(dMul(a, b));
    if (t.op === '/') return R(dDiv(a, b, k));
    // a power: a whole exponent exactly (step by step; (R4-11) whole as its digits say), else through the double
    const bi = dInt(b);
    if (bi !== null && bi >= -64n && bi <= 64n) {
      let r = { m: 1n, e: 0 };
      for (let i = 0n; i < bAbs(bi); i++) r = R(dMul(r, a));
      return bi < 0n ? R(dDiv({ m: 1n, e: 0 }, r, k)) : r;
    }
    const bn = dNum(b), v = Math.pow(dNum(a), bn);
    return Number.isFinite(v) ? R(dFromText(v.toPrecision(17))) : null;
  }
  // ((2.1.0, R4-12) the first n terms (n ≥ 4) of the series of e, 1 + 1 + 1/2 + 1/6 + 1/24 …, as the whole expression (each term
  // 1/k! in its place, 1 or 1/1 for k = 0 and 1): n, else 0. Until then any expression that began with "1 + 1 + 1/2" was said to stop
  // the series after 5 terms with 0.00995 left (1 + 1 + 1/20 too))
  function eTerms(t) {
    const terms = [];
    const walk = (x) => { if (x.op === '+') { walk(x.a); walk(x.b); } else terms.push(x); };
    walk(t);
    const isN = (x, v) => { if (!x || !x.n) return false; try { const d = decParse(x.n); return !!d && !d.neg && !d.inf && !d.nan && d.q === 1n && d.p === v; } catch (e) { return false; } };
    let f = 1n;
    for (let k = 0; k < terms.length; k++) {
      if (k > 1) f *= BigInt(k);
      const x = terms[k];
      if (!((f === 1n && isN(x, 1n)) || (x.op === '/' && isN(x.a, 1n) && isN(x.b, f)))) return 0;
    }
    return terms.length >= 4 ? terms.length : 0;
  }
  // what is left of e after n terms: 1/n! + 1/(n+1)! + … (as a double)
  function eRest(n) { let f = 1, r = 0; for (let k = 2; k <= n; k++) f *= k; for (let k = n; k < n + 30; k++) { r += 1 / f; f *= k + 1; } return r; }
  Object.assign(Q._.num, { exRead, exShow, exFloat, exDec, dText, dblExact, eTerms });

  // ------------------------------------------------------------ the parts shown
  const bitSpans = (bits, F) => el('span', { class: 'it-ieee', dir: 'ltr' },
    el('span', { class: 'it-ieee-s', title: T('t.sign.81e920', 'sign', '符号部') }, bits[0]),
    el('span', { class: 'it-ieee-e', title: T('t.exponent.69cc84', 'exponent', '指数部') }, bits.slice(1, 1 + F.e)),
    el('span', { class: 'it-ieee-f', title: TC('float', 't.fraction.ca3ad4', 'fraction', '仮数部') }, bits.slice(1 + F.e)));
  // the point of a number in any base as the decimal sign of the page (“0,0(0011)” in German)
  const radix = (t) => (A.commaMode() ? String(t).replace('.', ',') : String(t));
  const grp4 = (b) => b.replace(/(.{4})(?=.)/g, '$1 ');
  const big = (x) => A.groupText(x.toString().replace('-', '−'));
  // a decimal text, its digits cut for the page (the whole text in the copy)
  function longNum(t, max) {
    const s = A.toDisplay(t.replace('-', '−'));
    if (s.length <= max) return s;
    return s.slice(0, max) + '… (' + TF('t.digits.bce715', '{0} digits', '{0} 桁', t.replace(/[-.]/g, '').length) + ')';
  }

  // ------------------------------------------------------------ the modes
  const baseRx = (t) => { const b = Number(String(t).trim()); if (!Number.isInteger(b) || b < 2 || b > 36) throw SetErr('t.a-base-is-a-whole-number.78e68e', 'A base is a whole number from 2 to 36', '基数は 2〜36 の整数です'); return b; };
  const MODES = () => [
    { k: 'base', label: T('t.bases-2-36.300418', 'Bases 2–36', '基数変換'),
      fields: [['x', T('t.number.b7baa1', 'Number', '数'), '0.1', { ph: '0.1, 1A.8, −13', keys: 'base', units: '( )', baseIn: 'from' }], ['from', T('t.from-base.2e0ba7', 'From base', '元の基数'), '10', { mode: 'numeric', keys: 'count' }], ['to', T('t.to-base.ee0d9f', 'To base', '変換先の基数'), '2', { mode: 'numeric', keys: 'count' }]],
      ex: [[T('t.0-1-in-binary.c5efb7', '0.1 in binary', '0.1 を 2 進数'), { x: '0.1', from: '10', to: '2' }], [T('t.0-625-in-binary.2b75e1', '0.625 in binary', '0.625 を 2 進数'), { x: '0.625', from: '10', to: '2' }], ['1A.8₁₆ → 10', { x: '1A.8', from: '16', to: '10' }],
        ['255 → 16', { x: '255', from: '10', to: '16' }], ['1/3 → 3', { x: '0.(3)', from: '10', to: '3' }], ['ZZ₃₆ → 10', { x: 'ZZ', from: '36', to: '10' }]],
      hint: T('t.digits-0-9-and-a-z-base-36.504d73', 'Digits 0–9 and A–Z (base 36). The fraction after “.”; a recurring part is written in ( ): 0.0(0011). In base 10 a recurring part can be typed: 0.(3). The steps: the whole part divided by the base again and again (the remainders read from the bottom), the fraction multiplied by the base (the whole parts read from the top).',
        '数字は 0〜9 と A〜Z（36 進数まで）。小数は「.」のあと。循環する部分は ( ) で表します：0.0(0011)。10 進数では循環小数も入力できます：0.(3)。途中式：整数部は基数で割り続け（余りを下から読む）、小数部は基数を掛け続けます（整数部を上から読む）。'),
      input: (v) => v.x + ' (' + v.from + ') → ' + v.to,
      compute: async (v) => {
        const b = baseRx(v.from), B = baseRx(v.to);
        let x;
        const rec = /^\s*([-+−]?\d*)\.(\d*)\((\d+)\)\s*$/.exec(String(v.x).replace(',', '.'));
        if (rec && b === 10) {
          // 0.1(6): the recurring part typed: (pre + rep − pre) / (10^n (10^m − 1))
          const neg = /^[-−]/.test(rec[1]), ip = rec[1].replace(/^[-+−]/, '') || '0', pre = rec[2], rep = rec[3];
          const n = pre.length, m = rep.length;
          let p = BigInt(ip + pre + rep) - BigInt(ip + pre), q = 10n ** BigInt(n) * (10n ** BigInt(m) - 1n);
          const g = gcd(p, q) || 1n;
          x = { neg, p: p / g, q: q / g };
        } else x = baseParse(v.x, b);
        if (!x) return null;
        const steps = [];
        const w = baseWrite(x.p, x.q, B, steps);
        const ds = radix;
        const ans = ds(baseText(w, x.neg, { paren: true }));
        const sl = [];
        const dg = (n) => DIG[n];
        if (b !== 10) {
          // the value in base 10 first, by the places
          const src = String(v.x).trim().toUpperCase().replace(/^[-+−]/, '').replace(',', '.');
          const [ip, fp] = src.split('.');
          const terms = [];
          Array.from(ip || '').forEach((c, i, arr) => { if (c !== '0') terms.push(DIG.indexOf(c) + '×' + b + (arr.length - 1 - i ? '^' + (arr.length - 1 - i) : '')); });
          Array.from(fp || '').forEach((c, i) => { if (c !== '0') terms.push(DIG.indexOf(c) + '×' + b + '^−' + (i + 1)); });
          if (terms.length && terms.length <= 24) {
            const dec = baseWrite(x.p, x.q, 10);
            sl.push(TF('t.by-the-places.e4e930', 'By the places: {0} = {1}', '位の重みで：{0} = {1}', terms.join(' + '), radix(baseText(dec, x.neg, { paren: true }))));
          }
        }
        if (B !== 10 || b !== 10) {
          for (const s of steps) {
            if (s.k === 'div') sl.push(big(s.a) + ' ÷ ' + s.B + ' = ' + big(s.q) + ' … ' + s.d + (s.B > 10 ? ' (' + dg(s.d) + ')' : ''));
            else if (s.k === 'more') sl.push(TF('t.more-divisions.a6b9a7', '… {0} more divisions', '…あと {0} 回割ります', s.n));
            else if (s.k === 'mul') {
              const fr = s.r * 1n, q = s.q;
              const d = decText(fr, q, 12);
              sl.push((d.cut ? '≈ ' : '') + A.toDisplay(d.t) + ' × ' + s.B + ' = ' + s.d + (s.r2 ? ' + ' + (decText(s.r2, q, 12).cut ? '≈ ' : '') + A.toDisplay(decText(s.r2, q, 12).t) : '') + '  → ' + dg(s.d));
            } else if (s.k === 'more2') sl.push(TF('t.more-multiplications.15fba4', '… {0} more multiplications', '…あと {0} 回掛けます', s.n));
          }
          if (steps.some((s) => s.k === 'div')) sl.push(T('t.the-whole-part-the.7ffb1a', 'The whole part: the remainders read from the last to the first', '整数部：余りを最後から順に読みます'));
          if (steps.some((s) => s.k === 'mul')) sl.push(w.rep ? TF('t.a-remainder-comes-back-the.fc9f48', 'A remainder comes back: the digits “{0}” recur', '同じ余りが現れたので「{0}」が繰り返します', w.rep) : T('t.the-fraction-the-whole-parts.2a52d0', 'The fraction: the whole parts read from the first', '小数部：整数部を最初から順に読みます'));
        }
        // the same number in 2, 8, 10 and 16
        const rows = [2, 8, 10, 16].filter((k) => k !== B).map((k) => [String(k), ds(baseText(baseWrite(x.p, x.q, k), x.neg, { paren: true }))]);
        const notes = [];
        if (w.rep) notes.push(TF('t.recurring-digits-repeat.ef53d2', 'Recurring ({0} digits repeat): {1}', '循環小数（{0} 桁が繰り返す）：{1}', w.rep.length, ds(baseText(w, x.neg))));
        // ((2.6.0, SCREENS 24) said over the answer: under thirty lines of digits it was read by no one)
        const cut = w.cut ? TF('t.more-than-digits-cut.b08d1f', 'More than {0} digits: cut off', '{0} 桁を超えるので途中まで', B_FRAC) : '';
        if (!w.rep && !w.cut && (w.pre || x.q === 1n)) notes.push(T('t.exact-in-this-base-the.695f4e', 'Exact in this base (the fraction ends)', 'この基数で正確に表せます（小数が終わる）'));
        if (x.q !== 1n && B === 2) notes.push(T('t.a-fraction-ends-in-base-2.95a878', 'A fraction ends in base 2 only when its denominator is a power of 2 (0.5, 0.25, 0.625 …); 0.1 does not', '2 進数で小数が終わるのは、分母が 2 のべき乗のときだけです（0.5・0.25・0.625 など）。0.1 は終わりません'));
        const blocks = [table([TC('numeral', 't.base.077fe9', 'Base', '基数'), T('t.the-same-number.6b2a01', 'The same number', '同じ数')], rows)];
        if (x.q === 1n && x.p < (1n << 64n)) blocks.push(el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.on-the-bits-page.52b865', 'On the Bits page', 'ビットのページで') + ' ›' }, () => { A.setExpr((x.neg ? '-' : '') + x.p.toString()); A.openProgKeys(); })));
        return { ans: ans + (B !== 10 ? ' ₍' + String(B).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]) + '₎' : ''), cut, note: notes.join(' · '), steps: sl, blocks, answer: ans + ' (' + TC('numeral', 't.base.1405df', 'base', '基数') + ' ' + B + ')', copy: ans,
          table: { head: [TC('numeral', 't.base.077fe9', 'Base', '基数'), T('t.number.b7baa1', 'Number', '数')], rows: [[String(B), ans]].concat(rows), title: T('t.bases.4994cc', 'Bases', '基数変換') } };
      } },
    { k: 'compl', label: T('t.complements.79aab5', 'Complements', '補数'),
      fields: [['x', T('t.number-or-bits.2f2cb6', 'Number (or bits)', '数（またはビット列）'), '-5', { ph: '−5, 0b11111011', keys: 'base', units: '0x 0b' }], ['n', T('t.bits.a36a25', 'Bits', 'ビット数'), '8', { mode: 'numeric', keys: 'count' }]],
      ex: [['−5', '-5', '8'], ['−128', '-128', '8'], ['200', '200', '8'], ['0b10000000', '0b10000000', '8'], ['0b1111', '0b1111', '4'], ['−1', '-1', '32']].map(([t, x, n]) => [t.startsWith('0b') ? t : t + ' · ' + TF('t.bits.58ec9b', '{0} bits', '{0} ビット', n), { x, n }]),
      hint: T('t.a-number-in-base-10-or-a.be9795', 'A number in base 10, or a pattern of bits after 0b (read in each way). The 1’s complement: every bit inverted; the 2’s complement: the 1’s complement + 1 (= 2ⁿ − x). n bits in 2’s complement hold −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1.',
        '10 進数、または 0b のあとにビット列（それぞれの読み方で読みます）。1 の補数：すべてのビットを反転、2 の補数：1 の補数 + 1（= 2ⁿ − x）。n ビットの 2 の補数で表せるのは −2ⁿ⁻¹〜2ⁿ⁻¹ − 1 です。'),
      input: (v) => v.x + ' (' + v.n + ' bit)',
      compute: async (v) => {
        const n = countIn(v.n, T('t.bits.a36a25', 'Bits', 'ビット数'), { min: 1, max: C_MAX });
        const raw = String(v.x).trim().replace(/[\s_]/g, '');
        if (!raw) return null;
        const hm = /^0x([0-9a-f]{1,300})$/i.exec(raw), bm = hm ? [raw, BigInt('0x' + hm[1]).toString(2)] : /^0b([01]+)$/i.exec(raw); // (0xFB: its bits; D-278)
        if (bm) {
          const bits = bm[1].padStart(n, '0');
          if (bits.length > n) throw SetErr('t.more-than-bits.964b02', 'More than {0} bits', '{0} ビットを超えています', n);
          const r = complRead(bits);
          const rows = [[T('t.unsigned.e91344', 'Unsigned', '符号なし'), big(r.unsigned)], [T('t.2-s-complement.08402b', '2’s complement', '2 の補数'), big(r.two)], [T('t.1-s-complement.6ff5f3', '1’s complement', '1 の補数'), r.negZero === 'one' ? '−0' : big(r.one)], [T('t.sign-and-magnitude.c5d79f', 'Sign and magnitude', '符号と絶対値'), r.negZero === 'sm' ? '−0' : big(r.sm)]];
          const steps = bits[0] === '1' ? [
            TF('t.the-top-bit-is-1-negative-in.29f000', 'The top bit is 1: negative in the signed ways', '最上位ビットが 1 なので、符号つきでは負の数'),
            TF('t.2-s-complement-turn-over-and.700bd8', '2’s complement: invert and add 1: {0} → {1}, the value −{2}', '2 の補数：反転して 1 を足す：{0} → {1}、値は −{2}', grp4(bits), grp4(((1n << BigInt(n)) - r.unsigned).toString(2).padStart(n, '0').slice(-n)), big(-r.two)),
            TF('t.or-2.a908cb', 'Or: {0} − 2^{1} = {2}', 'または：{0} − 2^{1} = {2}', big(r.unsigned), n, big(r.two))] : [T('t.the-top-bit-is-0-the-same.3578fc', 'The top bit is 0: the same value in every way', '最上位ビットが 0 なので、どの読み方でも同じ値')];
          return { ans: big(r.two), sub: '(' + T('t.2-s-complement.08402b', '2’s complement', '2 の補数') + ')', steps, blocks: [table([T('t.read-as.a5f9ce', 'Read as', '読み方'), T('t.value.8dce17', 'Value', '値')], rows)],
            answer: '0b' + bits + ' = ' + big(r.two) + ' (' + T('t.2-s-complement.08402b', '2’s complement', '2 の補数') + ')', table: { head: [T('t.read-as.a5f9ce', 'Read as', '読み方'), T('t.value.8dce17', 'Value', '値')], rows, title: '0b' + bits } };
        }
        const s = numIn(raw, T('t.number.b7baa1', 'Number', '数'), { int: true });
        if (s.replace('-', '').length > 80) throw SetErr('t.up-to-digits.c0367e', 'Up to {0} digits', '{0} 桁までです', 80);
        const x = BigInt(s);
        const c = compl(x, n);
        const rng = (r) => big(r[0]) + ' … ' + big(r[1]);
        const rows = [[T('t.unsigned.e91344', 'Unsigned', '符号なし'), c.unsigned ? grp4(c.unsigned) : '—', rng(c.range.unsigned)], [T('t.2-s-complement.08402b', '2’s complement', '2 の補数'), c.two ? grp4(c.two) : '—', rng(c.range.two)],
          [T('t.1-s-complement.6ff5f3', '1’s complement', '1 の補数'), c.one ? grp4(c.one) : '—', '−' + big(c.range.one[1]) + ' … ' + big(c.range.one[1]) + ' (±0)'], [T('t.sign-and-magnitude.c5d79f', 'Sign and magnitude', '符号と絶対値'), c.sm ? grp4(c.sm) : '—', '−' + big(c.range.one[1]) + ' … ' + big(c.range.one[1]) + ' (±0)']];
        const steps = [];
        if (x < 0n) {
          const ab = bAbs(x).toString(2).padStart(n, '0');
          if (ab.length <= n) {
            const inv = ab.split('').map((b) => (b === '1' ? '0' : '1')).join('');
            steps.push(TF('t.in-bits.1ae967', '|{0}| = {1} in {2} bits: {3}', '|{0}| = {1} を {2} ビットで：{3}', big(x), big(-x), n, grp4(ab)));
            steps.push(TF('t.turn-every-bit-over-1-s.bc2873', 'Invert every bit (1’s complement): {0}', 'すべてのビットを反転（1 の補数）：{0}', grp4(inv)));
            steps.push(TF('t.add-1-2-s-complement.b378b7', 'Add 1 (2’s complement): {0}', '1 を足す（2 の補数）：{0}', c.two ? grp4(c.two) : grp4(c.wrap)));
            steps.push(TF('t.check-2.c5a586', 'Check: 2^{0} − {1} = {2} = {3}₂', '確かめ：2^{0} − {1} = {2} = {3}₍₂₎', n, big(-x), big((1n << BigInt(n)) + x), grp4(c.wrap)));
          }
        } else steps.push(TF('t.in-base-2-with-bits.8203e2', '{0} in base 2 with {1} bits: {2}', '{0} を {1} ビットの 2 進数で：{2}', big(x), n, grp4(c.wrap)));
        const over = !c.two;
        const note = over ? TF('t.out-of-the-range-of-bits-2-s.3222c6', 'Out of the range of {0} bits (2’s complement): an overflow; the {0} bits kept are {1} = {2}', '{0} ビット（2 の補数）の範囲外：あふれ（オーバーフロー）。残る {0} ビットは {1} = {2}', n, grp4(c.wrap), big(complRead(c.wrap).two)) : '';
        return { ans: c.two ? grp4(c.two) : grp4(c.wrap), sub: '(' + T('t.2-s-complement.08402b', '2’s complement', '2 の補数') + (c.two ? ', ' + bitsHex(c.two.padStart(Math.ceil(n / 4) * 4, c.two[0])).replace(/^/, '0x') : '') + ')', note, steps,
          blocks: [table([T('t.way.1b4a70', 'Method', '表し方'), TF('t.bits.58ec9b', '{0} bits', '{0} ビット', n), TC('values', 't.range.a16c5b', 'Range', '範囲')], rows)], answer: big(x) + ' → ' + (c.two || c.wrap) + ' (' + n + ' bit, ' + T('t.2-s-complement.08402b', '2’s complement', '2 の補数') + ')',
          table: { head: [T('t.way.1b4a70', 'Method', '表し方'), T('t.bits.a36a25', 'Bits', 'ビット'), TC('values', 't.range.a16c5b', 'Range', '範囲')], rows, title: big(x) + ' (' + n + ' bit)' } };
      } },
    { k: 'ieee', label: 'IEEE 754', nonFinite: true,
      fields: [['x', T('t.decimal-number-or-0x-bits.702a41', 'Decimal number (or 0x… bits)', '10 進数（または 0x… のビット）'), '0.1', { ph: '0.1, −2.5e-3, 1/3, inf, nan, 0x3DCCCCCD', keys: 'ieee' }],
        ['f', T('t.format.041a5d', 'Format', '形式'), 'single', { pick: [['half', T('t.half.45d312', 'Half', '半精度')], ['single', T('t.single.dd1186', 'Single', '単精度')], ['double', T('t.double.815815', 'Double', '倍精度')]] }]],
      ex: [['0.1', { x: '0.1' }], ['−118.625', { x: '-118.625' }], ['1/3', { x: '1/3' }], ['−0', { x: '-0' }], ['∞', { x: 'inf' }], ['NaN', { x: 'nan' }],
        [T('t.smallest-subnormal.e4c40e', 'Smallest subnormal', '最小の非正規化数'), { x: '0x00000001', f: 'single' }], [T('t.largest.7cf7e8', 'Largest', '最大'), { x: '0x7F7FFFFF', f: 'single' }], ['0x3C00', { x: '0x3C00', f: 'half' }]],
      hint: T('t.x-1-sign-1-fraction-2.b68687', 'x = (−1)^sign × 1.fraction × 2^(exponent − bias); bias 15 (half), 127 (single), 1023 (double). The value kept is the nearest one (ties to even); the error is what is lost. An exponent of all 0s: zero and the subnormal numbers (0.fraction × 2^(1 − bias)); all 1s: ∞ (fraction 0) and NaN.',
        'x = (−1)^符号 × 1.仮数 × 2^(指数 − バイアス)。バイアスは 15（半精度）・127（単精度）・1023（倍精度）。記憶されるのは一番近い値（同じ距離なら偶数）で、その差が誤差です。指数部がすべて 0：ゼロと非正規化数（0.仮数 × 2^(1 − バイアス)）、すべて 1：∞（仮数 0）と NaN。'),
      input: (v) => v.x + ' (' + v.f + ')',
      compute: async (v) => {
        const F = FMT[v.f] || FMT.single, W = 1 + F.e + F.f;
        const raw = String(v.x).trim();
        if (!raw) return null;
        let r, x = null;
        const hm = /^0x([0-9a-f]+)$/i.exec(raw.replace(/[\s_]/g, '')), bm = /^0b([01]+)$/i.exec(raw.replace(/[\s_]/g, ''));
        if (hm || bm) {
          const bits = hm ? BigInt('0x' + hm[1]).toString(2) : bm[1];
          if (bits.length > W || (hm && hm[1].length > W / 4)) throw SetErr('t.more-than-bits-for-this.3423e7', 'More than {0} bits for this format', 'この形式では {0} ビットを超えています', W);
          const b = bits.padStart(W, '0');
          r = { s: Number(b[0]), E: parseInt(b.slice(1, 1 + F.e), 2), M: BigInt('0b' + b.slice(1 + F.e)), exact: true };
          const Emax = (1 << F.e) - 1;
          r.kind = r.E === Emax ? (r.M ? 'nan' : 'inf') : r.E === 0 ? (r.M ? 'sub' : 'zero') : 'normal';
        } else {
          x = decParse(H.toEng(raw));
          if (!x) return null;
          r = ieeeEncode(x, F);
        }
        const bits = ieeeBits(r, F);
        const val = ieeeValue(r.s, r.E, r.M, F);
        const bias = (1 << (F.e - 1)) - 1;
        const kindT = { normal: T('t.normal.9c2a6e', 'normal', '正規化数'), sub: T('t.subnormal.48c388', 'subnormal', '非正規化数'), zero: T('t.zero.aa8c41', 'zero', 'ゼロ'), inf: T('t.infinity.0c4c6b', 'infinity', '無限大'), nan: T('t.nan-not-a-number.9e02b7', 'NaN (not a number)', 'NaN（数でない）') }[r.kind];
        const valT = val.nan ? 'NaN' : val.inf ? (val.neg ? '−∞' : '+∞') : (val.neg ? '−' : '') + decText(val.p, val.q, 2000).t;
        const steps = [];
        if (r.kind === 'normal' || r.kind === 'sub') {
          const e = r.kind === 'normal' ? r.E - bias : 1 - bias;
          const lead = r.kind === 'normal' ? '1' : '0';
          steps.push(TF('t.sign.29c8c8', 'Sign: {0} → {1}', '符号：{0} → {1}', r.s ? '−' : '+', r.s));
          if (x && !x.inf && !x.nan) {
            const w2 = baseWrite(x.p, x.q, 2);
            steps.push(TF('t.x-in-base-2.f26d41', '|x| in base 2: {0}', '|x| を 2 進数で：{0}', radix(clipT(baseText(w2, false), 60))));
          }
          steps.push(TF('t.normalized-2.a63126', 'Normalized: {0}{3}{1} × 2^{2}', '正規化：{0}{3}{1} × 2^{2}', lead, clipT(r.M.toString(2).padStart(F.f, '0'), 30), String(e).replace('-', '−'), radix('.')));
          steps.push(r.kind === 'normal' ? TF('t.exponent-bias.297409', 'Exponent: {0} + {1} (bias) = {2} = {3}₂', '指数部：{0} + {1}（バイアス）= {2} = {3}₍₂₎', String(e).replace('-', '−'), bias, r.E, r.E.toString(2).padStart(F.e, '0'))
            : TF('t.exponent-part-0-subnormal-2.f74e9d', 'Exponent part 0 (subnormal): 2^{0}, no leading 1', '指数部 0（非正規化数）：2^{0}、先頭の 1 はなし', 1 - bias));
          steps.push(TF('t.fraction-bits-after-the.d0d954', 'Fraction ({0} bits after the point): {1}', '仮数部（小数点以下 {0} ビット）：{1}', F.f, grp4(r.M.toString(2).padStart(F.f, '0'))));
          if (!r.exact) steps.push(T('t.the-bits-after-the-last-one.77a3c4', 'The bits after the last one are rounded (to the nearest, ties to even)', '最後のビットより後ろは丸めます（最も近い値、同じ距離なら偶数）'));
        }
        const rows = [[T('t.kind.e00ac2', 'Kind', '種類'), kindT], [T('t.bits.a36a25', 'Bits', 'ビット'), grp4(bits)], [T('t.hexadecimal.54b1a9', 'Hexadecimal', '16 進数'), '0x' + bitsHex(bits)],
          [T('t.value-kept.822377', 'Stored value', '記憶される値'), longNum(valT, 60)]];
        let note = '', errA = null;
        if (x && !x.inf && !x.nan && !val.inf && !val.nan) {
          // the error: kept − typed, exactly (a fraction), shown with 12 significant digits
          const sx = x.neg ? -1n : 1n, sv = val.neg ? -1n : 1n;
          const ep = sv * val.p * x.q - sx * x.p * val.q, eq = val.q * x.q;
          if (ep === 0n) rows.push([T('t.error.7f2f6a', 'Error', '誤差'), T('t.0-exact.10d79e', '0 (exact)', '0（正確）')]);
          else {
            const g = gcd(ep, eq) || 1n;
            const P = ep / g, Qd = eq / g;
            const er = await eng('(' + P.toString() + ')/(' + Qd.toString() + ')');
            const rel = x.p ? await eng('abs((' + P.toString() + ')/(' + Qd.toString() + ') / ((' + (sx * x.p).toString() + ')/(' + x.q.toString() + ')))') : null;
            errA = er;
            rows.push([T('t.error-kept-typed.035842', 'Error (stored − typed)', '誤差（記憶 − 入力）'), er ? show(er.v, er.approx) : '—']);
            if (rel) rows.push([T('t.relative-error.c006cc', 'Relative error', '相対誤差'), show(rel.v, rel.approx)]);
          }
          if (r.over) note = T('t.too-large-for-the-format-an.db39e2', 'Too large for the format: an overflow, kept as ∞', 'この形式には大きすぎるので、あふれて ∞ になります');
          else if (r.under) note = T('t.too-small-for-the-format-an.53224a', 'Too small for the format: an underflow, kept as 0', 'この形式には小さすぎるので、アンダーフローして 0 になります');
          else if (r.kind === 'sub') note = T('t.a-subnormal-number-fewer.536e50', 'A subnormal number: fewer digits of precision', '非正規化数：精度の桁が少なくなります');
        }
        if (r.kind === 'normal') {
          const ulp = await eng('2^(' + (r.E - bias - F.f) + ')');
          if (ulp) rows.push([T('t.gap-to-the-next-value-ulp.4c83c3', 'Gap to the next value (ulp)', '隣の値との間隔（ulp）'), show(ulp.v, ulp.approx)]);
        }
        rows.push([T('t.largest-smallest-normal.692366', 'Largest / smallest normal', '最大・最小の正規化数'), ({ half: A.groupText('65504') + ' / 2^−14', single: '≈ ' + A.toDisplay('3.4028235') + ' × 10^38 / 2^−126', double: '≈ ' + A.toDisplay('1.7976931') + ' × 10^308 / 2^−1022' })[v.f] || '']);
        return { ans: bitSpans(bits, F), sub: '= 0x' + bitsHex(bits) + ' (' + F.name() + ')', note, steps, blocks: [table(null, rows),
          el('div', { class: 'it-note it-ieee-key' }, el('span', { class: 'it-ieee-s', text: T('t.sign.81e920', 'sign', '符号部') }), ' ', el('span', { class: 'it-ieee-e', text: TF('t.exponent.18b00b', 'exponent ({0})', '指数部（{0}）', F.e) }), ' ', el('span', { class: 'it-ieee-f', text: TF('t.fraction.70b6f7', 'fraction ({0})', '仮数部（{0}）', F.f) }))],
        answer: raw + ' → ' + grp4(bits) + ' = 0x' + bitsHex(bits) + ' (' + v.f + ')' + (errA ? ', ' + T('t.error.11f957', 'error', '誤差') + ' ' + show(errA.v, errA.approx) : ''), copy: bits,
        table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((rr) => [rr[0], rr[0] === T('t.value-kept.822377', 'Stored value', '記憶される値') ? valT : rr[1]]), title: 'IEEE 754 ' + v.f + ': ' + raw } };
      } },
    { k: 'zoned', label: T('t.zoned-and-packed.2e6194', 'Zoned and packed', 'ゾーン・パック 10 進数'),
      fields: [['x', T('t.number-or-bytes-in-hex.15021d', 'Number (or bytes in hex)', '数（または 16 進数のバイト）'), '-123', { ph: '−123, F1 F2 D3', keys: 'hex', units: '−' }], ['sg', T('t.sign.8b3d8d', 'Sign', '符号'), 'yes', { pick: [['yes', T('t.with-a-sign-c-d.1e57f2', 'With a sign (C/D)', '符号あり（C/D）')], ['no', T('t.without-f.872023', 'Without (F)', 'なし（F）')]] }],
        ['k', T('t.bytes-are.0bcb1c', 'Bytes are', 'バイトの形式'), 'zoned', { pick: [['zoned', T('t.zoned.3cc722', 'Zoned', 'ゾーン')], ['packed', T('t.packed.ac9f7c', 'Packed', 'パック')]] }]],
      ex: [['−123', { x: '-123', sg: 'yes' }], ['+4096', { x: '4096', sg: 'yes' }], ['F1 F2 D3', { x: 'F1 F2 D3', k: 'zoned' }], ['12 3C', { x: '12 3C', k: 'packed' }], ['00 12 5D', { x: '00125D', k: 'packed' }]],
      hint: T('t.zoned-a-byte-a-digit-the.47412e', 'Zoned: one byte per digit, the zone F and the digit (F1 = 1); the zone of the last byte is the sign (C +, D −, F none). Packed: two digits per byte, the last half byte the sign; a 0 in front fills the first byte. Bytes typed (hexadecimal) are read back.',
        'ゾーン 10 進数：1 桁 1 バイトで、ゾーン部 F と数値部（F1 = 1）。最後のバイトのゾーン部が符号（C は +、D は −、F は符号なし）。パック 10 進数：1 バイトに 2 桁、最後の半バイトが符号。先頭のバイトは 0 で埋めます。16 進数のバイトを入れると、元の数に戻します。'),
      input: (v) => v.x,
      compute: async (v) => {
        const raw = String(v.x).trim();
        if (!raw) return null;
        if (/[A-Fa-f]/.test(raw) || /^[0-9A-Fa-f]{2}(\s+[0-9A-Fa-f]{2})+$/.test(raw)) {
          const r = unzone(raw, v.k);
          return { val: H.valueFor(r.v), ans: big(r.v), sub: '(' + (v.k === 'zoned' ? T('t.zoned.212b4f', 'zoned', 'ゾーン') : T('t.packed.7aca22', 'packed', 'パック')) + ')', answer: raw + ' = ' + big(r.v),
            steps: [v.k === 'zoned' ? T('t.each-byte-the-zone-left-and.b7c845', 'Each byte: the zone (left) and a digit (right); the zone of the last byte is the sign', '各バイト：左がゾーン部、右が数値部。最後のバイトのゾーン部が符号') : T('t.two-digits-a-byte-the-last.c56e98', 'Two digits per byte; the last half byte is the sign', '1 バイトに 2 桁、最後の半バイトが符号'),
              TF('t.digits-sign.5c4580', 'Digits {0}, sign {1}', '数字 {0}、符号 {1}', r.digits, r.v < 0n ? '−' : '+')] };
        }
        const z = zoned(H.toEng(raw).replace(/^\+/, ''), v.sg === 'yes');
        const bin = (b) => parseInt(b, 16).toString(2).padStart(8, '0').replace(/(.{4})/, '$1 ');
        const rows = [[T('t.zoned.3cc722', 'Zoned', 'ゾーン'), z.zoned.join(' '), TF('t.bytes.beedf5', '{0} bytes', '{0} バイト', z.zoned.length)], [T('t.packed.ac9f7c', 'Packed', 'パック'), z.packed.join(' '), TF('t.bytes.beedf5', '{0} bytes', '{0} バイト', z.packed.length)]];
        const steps = [TF('t.zoned-each-digit-with-the.2ea67e', 'Zoned: each digit with the zone F, the last zone the sign {0}: {1}', 'ゾーン：各桁にゾーン F、最後のゾーンを符号 {0} に：{1}', z.zoned[z.zoned.length - 1][0], z.zoned.join(' ')),
          TF('t.packed-the-digits-and-the.11b64b', 'Packed: the digits {0} and the sign {1} in half bytes{2}: {3}', 'パック：数字 {0} と符号 {1} を半バイトずつ{2}：{3}', z.digits, z.packed[z.packed.length - 1][1], (z.digits.length + 1) % 2 ? T('t.a-0-in-front.cd6bd3', ', a 0 in front', '、先頭に 0') : '', z.packed.join(' '))];
        return { ans: v.k === 'packed' ? z.packed.join(' ') : z.zoned.join(' '), sub: '(' + (v.k === 'packed' ? T('t.packed.7aca22', 'packed', 'パック') : T('t.zoned.212b4f', 'zoned', 'ゾーン')) + ')', steps,
          blocks: [table([TC('format', 't.form.804463', 'Form', '形式'), T('t.bytes-hex.439707', 'Bytes (hex)', 'バイト（16 進数）'), T('t.size.b71523', 'Size', '大きさ')], rows), table([T('t.byte.7803ee', 'Byte', 'バイト'), T('t.bits.a36a25', 'Bits', 'ビット')], (v.k === 'packed' ? z.packed : z.zoned).map((b) => [b, bin(b)]))],
          answer: raw + ' → ' + z.zoned.join(' ') + ' / ' + z.packed.join(' '), table: { head: [TC('format', 't.form.804463', 'Form', '形式'), T('t.bytes.8e5fda', 'Bytes', 'バイト'), T('t.size.b71523', 'Size', '大きさ')], rows, title: raw } };
      } },
    { k: 'err', label: T('t.errors-of-floating-point.47f356', 'Errors of floating point', '浮動小数点の誤差'), nonFinite: true,
      fields: [['x', T('t.expression.97b695', 'Expression', '式'), 'sqrt(1000001) - sqrt(1000000)', { ph: '0.1 + 0.2', keys: 'value' }], ['k', T('t.decimal-digits.3912e1', 'Decimal digits', '10 進の有効桁数'), '4', { mode: 'numeric', keys: 'count' }]],
      ex: [[T('t.cancellation.319aaa', 'Cancellation', '桁落ち'), { x: 'sqrt(1000001) - sqrt(1000000)' }], [T('t.better-form.b48149', 'Better form', '式を変える'), { x: '1 / (sqrt(1000001) + sqrt(1000000))' }], [T('t.loss-of-information.255b92', 'Loss of information', '情報落ち'), { x: '1e16 + 1 - 1e16' }],
        [T('t.rounding.905cc3', 'Rounding', '丸め'), { x: '0.1 + 0.2' }], [T('t.truncation.59f6a9', 'Truncation', '打切り'), { x: '1 + 1 + 1/2 + 1/6 + 1/24' }], [T('t.overflow.4da7bc', 'Overflow', 'あふれ'), { x: '1e308 * 10' }], [T('t.underflow.befde3', 'Underflow', 'アンダーフロー'), { x: '1e-200 * 1e-200' }]],
      hint: T('t.the-same-expression-worked.415a97', 'The same expression worked out exactly (the engine), in double and single precision, and with a few decimal digits (rounded, or cut, after every step). What happened on the way is said: cancellation (two near numbers subtracted), loss of information (a small number added to a large one), rounding, overflow. Truncation: a calculation stopped early (5 terms of the series of e).',
        '同じ式を、正確に（エンジン）、倍精度・単精度で、10 進の少ない桁で（1 回ごとに四捨五入・切り捨て）計算して並べます。途中で起きたことを示します：桁落ち（近い数どうしの引き算）、情報落ち（大きな数に小さな数を足す）、丸め、あふれ。打切り誤差：計算を途中でやめた差（e の級数を 5 項まで）。'),
      input: (v) => v.x,
      compute: async (v, ctx) => {
        if (!String(v.x).trim()) return null;
        const { t, src } = exRead(v.x);
        const k = countIn(v.k, T('t.decimal-digits.3912e1', 'Decimal digits', '10 進の有効桁数'), { min: 1, max: 30 });
        const ex = await eng(src);
        if (ctx.stale()) return null;
        const evD = [], evS = [];
        const d = exFloat(t, (x) => x, evD), sg = exFloat(t, Math.fround, evS);
        const dr = exDec(t, k, false), dc = exDec(t, k, true);
        const exN = ex ? Number(ex.v) : NaN;
        const errOf = (x) => (Number.isFinite(x) && Number.isFinite(exN) ? [showN(x - exN, 4), exN ? showN(Math.abs((x - exN) / exN), 3) : '—'] : ['—', '—']);
        const fmt = (x) => (Number.isNaN(x) ? 'NaN' : !Number.isFinite(x) ? (x > 0 ? '+∞' : '−∞') : showN(x, 17).replace(/^≈ /, ''));
        // the error of a double against the exact value: worked out by the engine from the double's exact value
        let dErr = null;
        if (ex && Number.isFinite(d)) { const de = dblExact(d); if (de) dErr = await eng('(' + (de.neg ? '-' : '') + de.p + ')/' + de.q + ' - (' + ex.v + ')'); }
        const rows = [[T('t.exact-engine.927bae', 'Exact (engine)', '正確（エンジン）'), ex ? show(ex.v, ex.approx) : '—', ex ? '0' : '—', ex ? '0' : '—'] /* ((2.1.0) no exact value: no error of 0 either) */,
          [T('t.double-64-bits.f9c9b4', 'Double (64 bits)', '倍精度（64 ビット）'), fmt(d), dErr ? show(dErr.v, true) : errOf(d)[0], errOf(d)[1]],
          [T('t.single-32-bits.79e623', 'Single (32 bits)', '単精度（32 ビット）'), fmt(sg), ...errOf(sg)],
          [TF('t.digits-rounded.21995a', '{0} digits, rounded', '{0} 桁・四捨五入', k), dr ? dShow(dr) : '—', ...(dr ? errOf(Number(dText(dr))) : ['—', '—'])],
          [TF('t.digits-cut.3f9fca', '{0} digits, truncated', '{0} 桁・切り捨て', k), dc ? dShow(dc) : '—', ...(dc ? errOf(Number(dText(dc))) : ['—', '—'])]];
        // ((2.1.0, I-06) each note says what happened, in which operation (the part of the expression) and how to check it)
        const said = [], say = (text, e, check) => said.push({ text, at: e && e.t ? exShow(e.t) : null, check });
        const first = (ev, kk) => ev.find((e) => e.k === kk);
        const c = first(evD, 'cancel') || first(evS, 'cancel'), l = first(evD, 'lost') || first(evS, 'lost'), o = first(evD, 'over') || first(evS, 'over'), u = first(evD, 'under') || first(evS, 'under');
        // ((2.1.0, R4-13) the causes of a value that is not a number, before the rest)
        const dz = first(evD, 'div0') || first(evS, 'div0'), nd = first(evD, 'undef') || first(evS, 'undef'), dm = first(evD, 'domain') || first(evS, 'domain'), l0 = first(evD, 'log0') || first(evS, 'log0');
        if (dz) say(T('t.division-by-zero-the-double.67e0d5', 'Division by zero: the double gives ±∞, but a number divided by 0 has no value', 'ゼロ除算：倍精度では ±∞ になりますが、0 で割った値はありません'), dz, T('t.to-check-make-sure-the.c9881f', 'To check: make sure the divisor cannot be 0; near 0, look at the values from both sides (a limit).', '確かめ方：割る数が 0 にならないか確かめます。0 の近くなら、両側から近づけた値（極限）を見ます。'));
        if (nd) say(T('t.not-defined-an-indeterminate.b48bbb', 'Not defined (an indeterminate form such as 0 ÷ 0, ∞ − ∞ or 0 × ∞): no single value, so the double gives NaN (not a number)', '不定形（0 ÷ 0、∞ − ∞、0 × ∞ など）：値が 1 つに決まらないので、倍精度では NaN（数でない）になります'), nd, T('t.to-check-change-the.24048d', 'To check: change the expression (cancel the common factor) or find the limit.', '確かめ方：式を変形する（共通の因数で約分する）か、極限を求めます。'));
        if (dm) say(T('t.not-a-real-number-a-negative.0075af', 'Not a real number: a negative number to a power that is not whole, and √ or ln of a negative number, have no real value, so the double gives NaN', '実数の範囲外：負の数の整数でないべきや、負の数の √・ln は実数の値がないので、倍精度では NaN になります'), dm, T('t.to-check-in-the-complex.8f457a', 'To check: in the complex numbers it has a value (√(−1) = i, the principal value): work it out in the calculator. A real cube root: cbrt.', '確かめ方：複素数なら値があります（√(−1) = i、主値）。通常の計算画面で計算できます。実数の 3 乗根は cbrt で求められます。'));
        if (l0) say(T('t.the-logarithm-of-0-ln-0-is.f99d3c', 'The logarithm of 0: ln(0) is −∞, not a number', '0 の対数：ln(0) は −∞ で、数になりません'), l0, T('t.to-check-make-sure-the.5ba687', 'To check: make sure the number in ln( ) cannot be 0 (ln x → −∞ as x → 0).', '確かめ方：ln( ) の中が 0 にならないか確かめます（x → 0 で ln x → −∞）。'));
        if (l) say(TF('t.loss-of-information-the.23469a', 'Loss of information: {0} + {1} = {2}, the small number is lost', '情報落ち：{0} + {1} = {2}。小さい数が消えます', showN(l.a, 6), showN(l.b, 6), showN(l.x, 6)), l, T('t.to-check-add-the-small.d2775a', 'To check: add the small numbers together first (or change the order) and compare with the exact row.', '確かめ方：小さい数どうしを先に足すか、足す順番を変えて、「正確」の行と比べます。'));
        if (c) say(TF('t.cancellation-the-first.202296', 'Cancellation: {0} − {1} = {2}, the first digits cancel each other and few digits are left', '桁落ち：{0} − {1} = {2}。上の桁が打ち消し合い、正しい桁が少なくなります', showN(c.a, 12), showN(-c.b, 12), showN(c.x, 6)), c, T('t.to-check-write-it-so-that.7eb467', 'To check: write it so that near numbers are not subtracted (√a − √b = (a − b) ÷ (√a + √b)), or keep more digits, and compare with the exact row.', '確かめ方：近い数どうしを引かない形に変えるか（√a − √b = (a − b) ÷ (√a + √b)）、桁を増やして、「正確」の行と比べます。'));
        if (o) say(first(evD, 'over') ? T('t.overflow-too-large-for-the.80c194', 'Overflow: too large for the double, ∞', 'あふれ（オーバーフロー）：倍精度でも大きすぎて ∞') : T('t.overflow-in-single-precision.bfdcf6', 'Overflow in single precision: ∞ (the double still holds it)', '単精度であふれて ∞（倍精度では表せます）'), o, T('t.to-check-the-largest-double.5c5067', 'To check: the largest double is about 1.8 × 10^308 (single: 3.4 × 10^38); work with logarithms (ln a + ln b) or in larger units, so that the numbers are smaller.', '確かめ方：倍精度の最大値は約 1.8 × 10^308（単精度は 3.4 × 10^38）です。対数（ln a + ln b）で計算するか、大きな単位にして数を小さくします。'));
        if (u) say(T('t.underflow-too-small-0.25357d', 'Underflow: too small, 0', 'アンダーフロー：小さすぎて 0'), u, T('t.to-check-the-smallest.caef01', 'To check: the smallest positive double is about 4.9 × 10^−324 (normal numbers: 2.2 × 10^−308); work with logarithms or in smaller units, so that the numbers are larger.', '確かめ方：倍精度の最小の正の数は約 4.9 × 10^−324（正規化数は 2.2 × 10^−308）です。対数で計算するか、小さな単位にして数を大きくします。'));
        if (!said.length && (first(evD, 'round') || (Number.isFinite(d) && ex && d !== exN))) say(T('t.rounding-the-numbers-are-not.622c81', 'Rounding: the numbers are not exact in base 2 (0.1 = 0.0(0011)₂), every step rounds', '丸め誤差：2 進数で正確に表せない数（0.1 = 0.0(0011)₂）を、計算のたびに丸めます'), first(evD, 'round') || { t }, T('t.to-check-the-error-column.b3df0a', 'To check: the Error column says how far each way is from the exact value; with decimal digits (the last rows) 0.1 is exact.', '確かめ方：「誤差」の列で、正確な値との差を見ます。10 進の桁（下の 2 行）なら 0.1 は正確です。'));
        const nT = eTerms(t);
        if (nT) say(TF('t.truncation-e-1-1-1-2-1-3.27a414', 'Truncation: e = 1 + 1 + 1/2! + 1/3! + … stopped after {0} terms; the rest (≈ {1}) is the truncation error', '打切り誤差：e = 1 + 1 + 1/2! + 1/3! + … を {0} 項でやめたので、残り（約 {1}）が打切り誤差です', nT, showN(eRest(nT), 3).replace(/^≈ /, '')), { t }, T('t.to-check-add-more-terms-what.5aa5af', 'To check: add more terms: what is left gets smaller (the row Truncation error, by the engine).', '確かめ方：項を増やすと、残りが小さくなります（エンジンの「打切り誤差」の行）。'));
        const tr = nT ? await eng('e - (' + src + ')') : null;
        if (tr) rows.push([T('t.truncation-error-e-this.48ae3e', 'Truncation error (e − this)', '打切り誤差（e − この値）'), show(tr.v, tr.approx), '', '']);
        // (one note a cause; with no real value, the expression can go to the calculator, where it is worked out in the complex numbers)
        const sep = T('t.x.94c67d', '. ', '。');
        // ("= ≈ 0.15" read as "≈ 0.15", as the form does with a note: it.js tidyEq)
        const tidy = (x) => x.replace(/= ≈ /g, '≈ ').replace(/([±×÷+−]) ≈ /g, '$1 ');
        const notes = said.map((x) => el('div', { class: 'it-note', text: tidy(x.text) + sep + (x.at ? TF('t.operation.47bf50', 'Operation: {0}', '演算：{0}', x.at) + sep : '') + x.check }));
        const toCalc = dm ? el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.work-it-out-in-the.194076', 'Work it out in the calculator (complex numbers)', '通常の計算画面で計算する（複素数）') + ' ›' }, () => {
          for (let i = 0; i < 20 && A.closePanel(); i++) { /* (every panel: the calculator) */ }
          A.setExpr(H.toEng(String(v.x).trim())); A.focusExpr();
        })) : null;
        return { val: H.valueFor(ex), ans: ex ? show(ex.v, ex.approx) : '—', sub: '(' + T('t.exact.b55e22', 'exact', '正確') + ')', note: '', blocks: notes.concat([toCalc, table([TC('method', 't.way.1b4a70', 'Method', '方法'), T('t.value.8dce17', 'Value', '値'), T('t.error.7f2f6a', 'Error', '誤差'), T('t.relative.979b63', 'Relative', '相対誤差')], rows)]),
          answer: v.x + ' = ' + (ex ? show(ex.v, ex.approx) : '—') + '; double ' + fmt(d), table: { head: [TC('method', 't.way.1b4a70', 'Method', '方法'), T('t.value.8dce17', 'Value', '値'), T('t.error.7f2f6a', 'Error', '誤差'), T('t.relative.979b63', 'Relative', '相対誤差')], rows, title: v.x } };
      } },
    { k: 'abs', label: T('t.absolute-and-relative-error.cf024c', 'Absolute and relative error', '絶対誤差・相対誤差'),
      fields: [['t', T('t.true-value.2740ad', 'True value', '真の値'), 'pi', { ph: 'pi, 1/3, 2.5', keys: 'value' }], ['a', T('t.approximate-value.d3eda1', 'Approximate value', '近似値'), '3.14', { ph: '3.14', keys: 'value' }]],
      ex: [['π ≈ 3.14', { t: 'pi', a: '3.14' }], ['π ≈ 22/7', { t: 'pi', a: '22/7' }], ['√2 ≈ 1.414', { t: 'sqrt(2)', a: '1.414' }], ['1/3 ≈ 0.33', { t: '1/3', a: '0.33' }]],
      hint: T('t.absolute-error-approximate.eac9e4', 'Absolute error = |approximate − true|; relative error = absolute error ÷ |true|. Expressions are worked out by the engine.', '絶対誤差 = |近似値 − 真の値|、相対誤差 = 絶対誤差 ÷ |真の値|。式はエンジンで計算します。'),
      input: (v) => v.a + ' ≈ ' + v.t,
      compute: async (v, ctx) => {
        if (!String(v.t).trim() || !String(v.a).trim()) return null;
        const tt = H.toEng(v.t), aa = H.toEng(v.a);
        if (tt.length > 200 || aa.length > 200) throw SetErr('t.up-to-letters.c4379a', 'Up to {0} letters', '{0} 文字までです', 200);
        const [tv, av, ab, re] = await Promise.all([eng(tt), eng(aa), eng('abs((' + aa + ') - (' + tt + '))'), eng('abs((' + aa + ') - (' + tt + ')) / abs(' + tt + ')')]);
        if (ctx.stale()) return null;
        if (!tv || !av || !ab) throw SetErr('t.not-worked-out.c1b9be', 'Not worked out', '計算できません');
        const pc = re ? await eng('(' + re.v + ') * 100') : null;
        const steps = [TF('t.absolute-error.4c5ccd', 'Absolute error = |{0} − {1}| = {2}', '絶対誤差 = |{0} − {1}| = {2}', v.a, v.t, show(ab.v, ab.approx))];
        if (re) steps.push(TF('t.relative-error.5d31c5', 'Relative error = {0} ÷ |{1}| = {2}', '相対誤差 = {0} ÷ |{1}| = {2}', show(ab.v, ab.approx), v.t, show(re.v, re.approx)));
        return { val: H.valueFor(ab), ans: show(ab.v, ab.approx), sub: '(' + T('t.absolute-error.76084f', 'absolute error', '絶対誤差') + ')' + (re ? '; ' + T('t.relative.d89972', 'relative', '相対') + ' ' + show(re.v, re.approx) + (pc ? ' (' + show(pc.v, pc.approx).replace(/^≈ /, '') + A.PCT + ')' : '') : ''),
          steps, blocks: [table(null, [[T('t.true-value.2740ad', 'True value', '真の値'), show(tv.v, tv.approx)], [T('t.approximate-value.d3eda1', 'Approximate value', '近似値'), show(av.v, av.approx)]])],
          answer: v.a + ' ≈ ' + v.t + ': ' + T('t.absolute.da4dbf', 'absolute', '絶対') + ' ' + show(ab.v, ab.approx) + (re ? ', ' + T('t.relative.d89972', 'relative', '相対') + ' ' + show(re.v, re.approx) : '') };
      } }
  ];
  Q.add('numrep', (arg) => H.modeTool('numrep', T('t.number-representation-and.2f678c', 'Number representation and errors', '数値表現と誤差'), MODES(), arg));
})();
