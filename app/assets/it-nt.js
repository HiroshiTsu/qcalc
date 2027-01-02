'use strict';
/* QCalc 2.0.0 (group 3, item 21) — number theory and cryptography: modular arithmetic with a clock, congruences and the Chinese remainder theorem
 * (checked by trying every x), Euclid’s algorithm and its extension, primality and factorization (Miller–Rabin, Pollard’s rho; checked by
 * the engine), the sieve of Eratosthenes, powers mod n by squaring, small RSA, Diffie–Hellman, and the ideas of hashing (SHA-256 and the
 * avalanche, the birthday bound). Exact with BigInt, numbers up to 4096 bits. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, eng, show, showN, countIn, realIn, engOpts } = H;
  Q._.nt = Q._.nt || {};
  const S = (x, d) => showN(x, d || 6);
  const MAXBITS = 4096;

  // ------------------------------------------------------------ BigInt
  const md = (a, n) => ((a % n) + n) % n;
  const babs = (a) => (a < 0n ? -a : a);
  const bits = (a) => babs(a).toString(2).length;
  const big = (x) => { const s = babs(x).toString(); const g = s.length > 60 ? s.slice(0, 24) + '…' + s.slice(-24) + ' (' + TF('t.digits.bce715', '{0} digits', '{0} 桁', s.length) + ')' : A.groupText(s); return (x < 0n ? '−' : '') + g; };
  const bp = (x) => (x < 0n ? '(' + big(x) + ')' : big(x));
  const bigFull = (x) => (x < 0n ? '−' : '') + babs(x).toString();
  function powmod(b, e, m) { if (m === 1n) return 0n; let r = 1n; b = md(b, m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
  function egcd(a, b) { let [r0, r1, s0, s1, t0, t1] = [a, b, 1n, 0n, 0n, 1n]; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; [t0, t1] = [t1, t0 - q * t1]; } return [r0, s0, t0]; }
  const gcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
  const inv = (a, n) => { const [g, s] = egcd(md(a, n), n); return g === 1n ? md(s, n) : null; };
  function isqrt(n) { if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); if (x * x > n || (x + 1n) * (x + 1n) <= n) { x = n; let y = (x + 1n) / 2n; while (y < x) { x = y; y = (x + n / x) / 2n; } } return x; }
  const SMALLP = (() => { const N = 100000, s = new Uint8Array(N + 1), p = []; for (let i = 2; i <= N; i++) if (!s[i]) { p.push(i); for (let j = i * i; j <= N; j += i) s[j] = 1; } return p; })();
  // Miller–Rabin: with the first 13 primes as bases it is certain below 3.3 × 10²⁴; above, "probably prime" with 24 bases
  const MR_SURE = 3317044064679887385961981n;
  function mrRound(n, a) {
    let d = n - 1n, s = 0; while (!(d & 1n)) { d >>= 1n; s++; }
    let x = powmod(a, d, n); const seq = [x];
    if (x === 1n || x === n - 1n) return { ok: true, s, d, seq };
    for (let i = 1; i < s; i++) { x = x * x % n; seq.push(x); if (x === n - 1n) return { ok: true, s, d, seq }; }
    return { ok: false, s, d, seq };
  }
  function isPrime(n, rounds) {
    if (n < 2n) return { p: false };
    for (const q of SMALLP.slice(0, 50)) { const b = BigInt(q); if (n === b) return { p: true, sure: true }; if (n % b === 0n) return { p: false, by: b }; }
    const bases = SMALLP.slice(0, n < MR_SURE ? 13 : 24).map(BigInt), log = [];
    for (const a of bases) { const r = mrRound(n, a); if (rounds) log.push([a, r]); if (!r.ok) return { p: false, witness: a, log }; }
    return { p: true, sure: n < MR_SURE, log };
  }
  // Pollard's rho (Brent), within a time limit
  function rho(n, t0, lim) {
    if (n % 2n === 0n) return 2n;
    for (let c = 1n; c < 50n; c++) {
      let y = 2n, x = 2n, g = 1n, q = 1n, ys = 2n, r = 1n, m = 128n;
      const f = (v) => (v * v + c) % n;
      while (g === 1n) {
        x = y; for (let i = 0n; i < r; i++) y = f(y);
        let k = 0n;
        while (k < r && g === 1n) { ys = y; const lm = m < r - k ? m : r - k; for (let i = 0n; i < lm; i++) { y = f(y); q = q * babs(x - y) % n; } g = gcd(q, n); k += m; if (Date.now() - t0 > lim) return null; }
        r *= 2n;
      }
      if (g === n) { do { ys = f(ys); g = gcd(babs(x - ys), n); } while (g === 1n); }
      if (g !== n) return g;
    }
    return null;
  }
  // the prime factors (a map p → k) and what was left when time ran out
  function factorize(n, lim) {
    const f = new Map(), add = (p, k) => f.set(p, (f.get(p) || 0) + (k || 1)), t0 = Date.now();
    let m = n;
    for (const q of SMALLP) { const b = BigInt(q); if (b * b > m) break; while (m % b === 0n) { add(b); m /= b; } }
    const left = [];
    const rec = (x) => {
      if (x === 1n) return;
      if (isPrime(x).p) { add(x); return; }
      const r = isqrt(x); if (r * r === x) { rec(r); rec(r); return; }
      const d = rho(x, t0, lim);
      if (!d) { left.push(x); return; }
      rec(d); rec(x / d);
    };
    if (m > 1n) rec(m);
    return { f: new Map(Array.from(f).sort((a, b) => (a[0] < b[0] ? -1 : 1))), left };
  }
  Object.assign(Q._.nt, { powmod, egcd, isPrime, factorize, isqrt });
  const supD = (k) => String(k).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  const facT = (f) => Array.from(f).map(([p, k]) => big(p) + (k > 1 ? supD(k) : '')).join(' × ');

  // a whole number typed: digits (groups with spaces allowed) or an expression of + − × ^ ( ) — 2^127 − 1
  function bigIn(t, what, o) {
    o = o || {};
    let s = Q.h.joinDigits(String(t == null ? '' : t).trim(), what).replace(/[ \u00a0\u2009\u202f_']/g, '').replace(/[−–]/g, '-').replace(/[×·]/g, '*');
    if (!s) { if (o.empty !== undefined) return o.empty; throw SetErr('t.a-number-is-needed.460f44', '{0}: a number is needed', '{0}：数を入れてください', what); }
    s = A.commaMode() ? s.replace(/(\d)\.(?=\d{3}\b)/g, '$1') : s.replace(/(\d),(?=\d{3}\b)/g, '$1');
    let i = 0;
    const sp = () => { while (s[i] === ' ') i++; };
    const lim = (v) => { if (bits(v) > MAXBITS) throw SetErr('t.up-to-bits.e45086', '{0}: up to {1} bits', '{0}：{1} ビットまでです', what, MAXBITS); return v; };
    const atom = () => {
      sp();
      if (s[i] === '(') { i++; const v = sum(); sp(); if (s[i] !== ')') throw SetErr('t.is-missing.263273', '“)” is missing', '「)」がありません'); i++; return v; }
      if (s[i] === '-') { i++; return -atom(); }
      const m = /^\d+/.exec(s.slice(i));
      if (!m) throw SetErr('t.a-whole-number-or-of-them.bbcaab', '{0}: a whole number (or + − × ^ of them): {1}', '{0}：整数（または + − × ^ の式）にしてください：{1}', what, H.clipT(String(t), 20));
      i += m[0].length; return lim(BigInt(m[0]));
    };
    const pw = () => { const b = atom(); sp(); if (s[i] === '^') { i++; const e = pw(); if (e < 0n || e > 100000n) throw SetErr('t.the-exponent-from-0-to.387a52', '{0}: the exponent from 0 to 100000', '{0}：指数は 0〜100000 です', what); if (b !== 0n && b !== 1n && b !== -1n && Number(e) * (bits(b) - 1) > MAXBITS) throw SetErr('t.up-to-bits.e45086', '{0}: up to {1} bits', '{0}：{1} ビットまでです', what, MAXBITS); return lim(b ** e); } return b; };
    const prod = () => { let v = pw(); for (;;) { sp(); if (s[i] === '*') { i++; v = lim(v * pw()); } else return v; } };
    const sum = () => { let v = prod(); for (;;) { sp(); if (s[i] === '+') { i++; v = lim(v + prod()); } else if (s[i] === '-') { i++; v = lim(v - prod()); } else return v; } };
    const v = sum(); sp();
    if (i < s.length) throw SetErr('t.a-whole-number-or-of-them.bbcaab', '{0}: a whole number (or + − × ^ of them): {1}', '{0}：整数（または + − × ^ の式）にしてください：{1}', what, H.clipT(String(t), 20));
    if (o.min !== undefined && v < BigInt(o.min)) throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', what, String(o.min));
    return v;
  }
  // a line of congruences: 7x ≡ 3 (mod 12), x mod 12 = 3 → [the text of a, b, n]
  function congruence(l) {
    const s = Q.h.joinDigits(l, l.trim()).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[≡＝]/g, '=').replace(/==/g, '=');
    let m = /^(-?\d*)\*?x=(-?\d+)\(?mod(\d+)\)?$/i.exec(s);
    if (!m) { const m2 = /^xmod(\d+)=(-?\d+)$/i.exec(s); if (m2) m = [null, '1', m2[2], m2[1]]; }
    return m;
  }
  // the message of RSA: numbers, or a text (each character its number)
  function messageIn(t) {
    const mt = String(t || '').trim(), text = !!mt && !/^[\d\s,;]+$/.test(mt);
    return { text, ms: !mt ? [] : text ? Array.from(mt).map((c) => BigInt(c.codePointAt(0))) : Q.h.numParts(mt, /[\s,;]+/).map((x) => BigInt(x)) };
  }
  Object.assign(Q._.nt, { bigIn, congruence, messageIn });
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  // the engine on whole numbers (results as text, vectors too)
  async function engRaw(expr) {
    const r = await A.Bridge.send('calc', { expr, opts: engOpts({ approx: 'exact', fraction: 'decimal', base: 10, grouping: false, notation: 'normal', units: 'none' }), timeout: 3000 });
    const { kindOf, noted } = window.QalcCore.answer, k = kindOf(r);
    if (k.kind !== 'value') return null; // (a check: left out)
    return { v: k.text.replace(/−/g, '-'), probably: noted(r, 'probable') };
  }
  // ((2.2.1, fix/random-walk-221, RW-9) numbers in a row, the digits of a hash: on the next line, not past the edge of the box, where nothing said that it scrolls
  const mono = (text) => el('div', { class: 'it-mono it-wrap' }, text);

  // a clock of n hours with the answer lit (n ≤ 24)
  function clock(n, hits) {
    const W = 220, c = 110, R0 = 84;
    const s = svg('svg', { viewBox: `0 0 ${W} ${W}`, width: W, height: W, class: 'it-clock', role: 'img', 'aria-label': TF('t.clock-of-mod.80abfe', 'Clock of mod {0}', 'mod {0} の時計', n) });
    s.append(svg('circle', { cx: c, cy: c, r: R0, class: 'it-ck-r' }));
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + 2 * Math.PI * k / n, x = c + R0 * Math.cos(a), y = c + R0 * Math.sin(a), on = hits.includes(k);
      s.append(svg('circle', { cx: x, cy: y, r: on ? 12 : 10, class: 'it-ck-d' + (on ? ' on' : '') }), svg('text', { x, y: y + 4, 'text-anchor': 'middle', class: 'it-ck-t' + (on ? ' on' : '') }, String(k)));
    }
    return el('div', { class: 'it-tw' }, s);
  }

  // an expression over whole numbers kept as a tree, to work it out exactly and mod n (each number reduced first)
  function exprTree(t) {
    const s = Q.h.joinDigits(String(t || ''), String(t || '')).replace(/[ \u00a0\u2009\u202f_]/g, '').replace(/[−–]/g, '-').replace(/[×·]/g, '*').trim();
    let i = 0;
    const sp = () => { while (s[i] === ' ') i++; };
    const atom = () => { sp(); if (s[i] === '(') { i++; const v = sum(); sp(); if (s[i] !== ')') throw SetErr('t.is-missing.263273', '“)” is missing', '「)」がありません'); i++; return { op: '()', a: v }; } if (s[i] === '-') { i++; return { op: 'neg', a: atom() }; } const m = /^\d+/.exec(s.slice(i)); if (!m) throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」の部分を読み取れません', s.slice(i, i + 8) || '…'); i += m[0].length; return { op: 'n', v: BigInt(m[0]) }; };
    const pw = () => { const b = atom(); sp(); if (s[i] === '^') { i++; return { op: '^', a: b, b: pw() }; } return b; };
    const prod = () => { let v = pw(); for (;;) { sp(); if (s[i] === '*') { i++; v = { op: '*', a: v, b: pw() }; } else return v; } };
    const sum = () => { let v = prod(); for (;;) { sp(); if (s[i] === '+' || s[i] === '-') { const o = s[i]; i++; v = { op: o, a: v, b: prod() }; } else return v; } };
    if (!s) return null;
    const v = sum(); sp();
    if (i < s.length) throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」の部分を読み取れません', s.slice(i, i + 8));
    return v;
  }
  function exprEval(e, n) {
    const r = (x) => (n ? md(x, n) : x);
    switch (e.op) {
      case 'n': return r(e.v);
      case '()': return exprEval(e.a, n);
      case 'neg': return r(-exprEval(e.a, n));
      case '+': return r(exprEval(e.a, n) + exprEval(e.b, n));
      case '-': return r(exprEval(e.a, n) - exprEval(e.b, n));
      case '*': return r(exprEval(e.a, n) * exprEval(e.b, n));
      default: { const ex = exprEval(e.b, null); if (ex < 0n) throw SetErr('t.a-negative-exponent.fb24d6', 'A negative exponent', '負の指数です'); if (n) return powmod(exprEval(e.a, n), ex, n); const b = exprEval(e.a, null); if (b !== 0n && babs(b) !== 1n && Number(ex) * (bits(b) - 1) > MAXBITS) throw SetErr('t.up-to-bits.e45086', '{0}: up to {1} bits', '{0}：{1} ビットまでです', T('t.the-exact-value.8d1862', 'The exact value', '正確な値'), MAXBITS); return b ** ex; }
    }
  }
  // the expression written with each number replaced by its remainder (exponents kept)
  function exprRed(e, n, top) {
    switch (e.op) {
      case 'n': return String(md(e.v, n));
      case '()': return '(' + exprRed(e.a, n) + ')';
      case 'neg': return '−' + exprRed(e.a, n);
      case '^': return exprRed(e.a, n) + '^' + exprStr(e.b);
      default: return exprRed(e.a, n) + ' ' + (e.op === '*' ? '×' : e.op === '-' ? '−' : '+') + ' ' + exprRed(e.b, n);
    }
  }
  function exprStr(e) {
    switch (e.op) {
      case 'n': return String(e.v);
      case '()': return '(' + exprStr(e.a) + ')';
      case 'neg': return '−' + exprStr(e.a);
      case '^': return exprStr(e.a) + '^' + exprStr(e.b);
      default: return exprStr(e.a) + ' ' + (e.op === '*' ? '×' : e.op === '-' ? '−' : '+') + ' ' + exprStr(e.b);
    }
  }

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'mod', label: T('t.modular-arithmetic.e07561', 'Modular arithmetic', '合同算術（mod）'),
      fields: [['x', T('t.expression-of-whole-numbers.813cd1', 'Expression (+ − × ^ of whole numbers)', '式（整数の + − × ^）'), '123 × 456 + 789', { signs: [['×', '×'], ['^', '^'], ['( )', T('t.brackets.19ab36', 'Brackets', 'かっこ')], ['−', '−']], keys: 'int' }], ['n', T('t.modulus-n.cb694b', 'Modulus n', '法 n'), '7', { keys: 'int' }], ['b', T('t.is-it-congruent-to-optional.6aa7f3', 'Is it congruent to … (optional)', '… と合同か（省略可）'), '', { keys: 'int' }]],
      ex: [[T('t.products.fe0a09', 'Products', '積'), { x: '123 × 456 + 789', n: '7', b: '' }], [TC('number', 't.negative.c70827', 'Negative', '負の数'), { x: '-17', n: '5', b: '3' }], [T('t.a-power.b045e5', 'A power', 'べき'), { x: '3^100', n: '7', b: '' }], [T('t.clock-9-8-hours.413e96', 'Clock: 9 + 8 hours', '時計：9 時 + 8 時間'), { x: '9 + 8', n: '12', b: '' }]],
      hint: T('t.a-mod-n-is-the-remainder.158b95', 'a mod n is the remainder from 0 to n − 1 (−17 mod 5 = 3, not −2 as in C’s %). a ≡ b (mod n) when n divides a − b. Each number can be reduced first: (a + b) mod n = ((a mod n) + (b mod n)) mod n, the same for − and ×; powers by repeated squaring.', 'a mod n は 0〜n − 1 の余りです（−17 mod 5 = 3。C 言語の % の −2 とは違う）。n が a − b を割り切るとき a ≡ b (mod n)。先に各数を n で割った余りにしてよい：(a + b) mod n = ((a mod n) + (b mod n)) mod n、− と × も同じ。べき乗は 2 乗を繰り返して求めます。'),
      input: (v) => v.x + ' mod ' + v.n,
      compute: async (v, ctx) => {
        if (!opt(v.x) || !opt(v.n)) return null;
        const n = bigIn(v.n, 'n', { min: 1 }), e = exprTree(v.x);
        if (!e) return null;
        const r = exprEval(e, n);
        // (bracketed before mod when it is a sum or a product: (9 + 8) mod 12)
        const ex = ['+', '-', '*'].includes(e.op) ? '(' + exprStr(e) + ')' : exprStr(e);
        let exact = null; try { exact = exprEval(e, null); } catch (er) { exact = null; }
        const steps = [];
        const red = exprRed(e, n);
        if (red !== exprStr(e)) steps.push(TF('t.each-number-mod.cae04a', 'Each number mod {0}: {1}', '各数を mod {0} に：{1}', big(n), red));
        if (exact !== null) steps.push(e.op === 'n' || e.op === 'neg' && e.a.op === 'n' ? TF('t.x.e21b09', '{0} = {1} × {2} + {3}', '{0} = {1} × {2} + {3}', big(exact), big(n), bp((exact - r) / n), big(r)) : TF('t.x.df4ee6', '{0} = {1} = {2} × {3} + {4}', '{0} = {1} = {2} × {3} + {4}', exprStr(e), big(exact), big(n), bp((exact - r) / n), big(r)));
        steps.push(TF('t.mod.2e54a9', '{0} mod {1} = {2}', '{0} mod {1} = {2}', ex, big(n), big(r)));
        const notes = [];
        if (opt(v.b)) { const b = bigIn(v.b, 'b'); const c = md(b, n) === r; notes.push(c ? TF('t.mod-yes.0c5d8f', '{0} ≡ {1} (mod {2}): yes', '{0} ≡ {1} (mod {2})：合同', exprStr(e), big(b), big(n)) : TF('t.mod-mod.f82d70', '{0} ≢ {1} (mod {2}): {1} mod {2} = {3}', '{0} ≢ {1} (mod {2})：{1} mod {2} = {3}', exprStr(e), big(b), big(n), big(md(b, n)))); }
        const chk = exact !== null && bits(exact) < 2000 && bits(n) < 2000 ? await engRaw('mod(' + bigFull(exact) + ';' + bigFull(n) + ')') : null;
        if (ctx.stale()) return null;
        if (chk) notes.push(chk.v === r.toString() ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : 'CHECK FAILED ' + chk.v);
        return { val: H.valueFor(r), ans: ex + ' mod ' + big(n) + ' = ' + big(r), note: notes.join(' · '), steps, blocks: n <= 24n ? [clock(Number(n), [Number(r)])] : [], answer: ex + ' mod ' + bigFull(n) + ' = ' + bigFull(r), copy: bigFull(r) };
      } },
    { k: 'cong', label: T('t.congruences-crt.0d5186', 'Congruences, CRT', '合同式・中国剰余定理'),
      fields: [['x', T('t.congruences-one-a-line-7x-3.e0d5a7', 'Congruences, one per line (7x ≡ 3 (mod 12), x ≡ 2 (mod 5))', '合同式（1 行に 1 つ、7x ≡ 3 (mod 12)、x ≡ 2 (mod 5)）'), 'x ≡ 1 (mod 4)\nx ≡ 2 (mod 5)\nx ≡ 3 (mod 9)', { multi: true, rows: 3, signs: [['≡', '≡'], ['(mod )', 'mod']], keys: 'cong' }]],
      ex: [[T('t.three-remainders.0dde6f', 'Three remainders', '3 つの余り'), { x: 'x ≡ 1 (mod 4)\nx ≡ 2 (mod 5)\nx ≡ 3 (mod 9)' }], [TC('congruence', 't.linear.af502f', 'Linear', '1 次'), { x: '7x ≡ 3 (mod 12)' }], [T('t.not-coprime.cf00eb', 'Not coprime', '互いに素でない'), { x: 'x ≡ 3 (mod 6)\nx ≡ 5 (mod 8)' }], [T('t.no-solution.629ede', 'No solution', '解なし'), { x: 'x ≡ 1 (mod 6)\nx ≡ 2 (mod 4)' }]],
      hint: T('t.ax-b-mod-n-has-a-solution.d64b8e', 'ax ≡ b (mod n) has a solution when g = gcd(a, n) divides b: x ≡ (b/g) × (a/g)⁻¹ (mod n/g). Two congruences x ≡ r₁ (mod m₁), x ≡ r₂ (mod m₂) combine when gcd(m₁, m₂) divides r₂ − r₁, into one mod lcm(m₁, m₂) (the Chinese remainder theorem). The answer is checked by trying every x below the modulus.', 'ax ≡ b (mod n) は g = gcd(a, n) が b を割り切るとき解があり、x ≡ (b/g) × (a/g)⁻¹ (mod n/g)。x ≡ r₁ (mod m₁) と x ≡ r₂ (mod m₂) は gcd(m₁, m₂) が r₂ − r₁ を割り切るとき、mod lcm(m₁, m₂) の 1 つにまとまります（中国剰余定理）。答えは法より小さいすべての x で確かめます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const L = H.lines(v.x, 12);
        if (!L.length) return null;
        const eqs = L.map((l, i) => {
          const m = congruence(l);
          if (!m) throw SetErr('t.line-as-7x-3-mod-12.36ab31', 'Line {0}: as 7x ≡ 3 (mod 12)', '{0} 行目：7x ≡ 3 (mod 12) のように書いてください', i + 1);
          const a = m[1] === '' ? 1n : m[1] === '-' ? -1n : BigInt(m[1]), b = BigInt(m[2]), n = BigInt(m[3]);
          if (n < 1n) throw SetErr('t.line-the-modulus-must-be-1.6daee5', 'Line {0}: the modulus must be 1 or more', '{0} 行目：法は 1 以上です', i + 1);
          if (bits(n) > 512) throw SetErr('t.up-to-bits.e45086', '{0}: up to {1} bits', '{0}：{1} ビットまでです', 'mod', 512);
          return { a, b, n, src: l.trim() };
        });
        const steps = [];
        let R = 0n, M = 1n, none = null;
        for (const q of eqs) {
          const g = gcd(q.a, q.n);
          let r, m;
          if (md(q.b, g) !== 0n) { none = TF('t.gcd-does-not-divide.7d0529', '{0}: gcd({1}, {2}) = {3} does not divide {4}', '{0}：gcd({1}, {2}) = {3} は {4} を割り切らない', q.src, String(q.a), String(q.n), String(g), String(q.b)); break; }
          m = q.n / g; r = md((q.b / g) * (inv(q.a / g, m) || 0n), m);
          if (!(q.a === 1n && g === 1n)) steps.push(TF('t.g-x-mod.23c79e', '{0}: g = {1}, x ≡ {2} × {3}⁻¹ ≡ {4} (mod {5})', '{0}：g = {1}、x ≡ {2} × {3}⁻¹ ≡ {4} (mod {5})', q.src, String(g), String(q.b / g), String(md(q.a / g, m)), String(r), String(m)));
          // combine x ≡ R (mod M) with x ≡ r (mod m)
          const g2 = gcd(M, m);
          if (md(r - R, g2) !== 0n) { none = TF('t.x-mod-and-x-mod-gcd-does-not.da84f8', 'x ≡ {0} (mod {1}) and x ≡ {2} (mod {3}): gcd {4} does not divide {2} − {0}', 'x ≡ {0} (mod {1}) と x ≡ {2} (mod {3})：gcd {4} が {2} − {0} を割り切らない', String(R), String(M), String(r), String(m), String(g2)); break; }
          const l = M / g2 * m, k = md(((r - R) / g2) * (inv(M / g2, m / g2) || 0n), m / g2), R2 = md(R + M * k, l);
          if (M > 1n) steps.push(TF('t.x-mod-and-x-mod-x-k-k-mod-x.bb672f', 'x ≡ {0} (mod {1}) and x ≡ {2} (mod {3}): x = {0} + {1}k, k ≡ {4} (mod {5}) → x ≡ {6} (mod {7})', 'x ≡ {0} (mod {1}) と x ≡ {2} (mod {3})：x = {0} + {1}k、k ≡ {4} (mod {5}) → x ≡ {6} (mod {7})', String(R), String(M), String(r), String(m), String(k), String(m / g2), String(R2), String(l)));
          R = R2; M = l;
        }
        // every x below the modulus tried (when it is not too large)
        const lim = none ? eqs.reduce((p, q) => (p > 10n ** 7n ? p : p * q.n / gcd(p, q.n)), 1n) : M;
        let tried = null;
        if (lim <= 1000000n) { const sols = []; for (let x = 0n; x < lim && sols.length < 30; x++) if (eqs.every((q) => md(q.a * x - q.b, q.n) === 0n)) sols.push(x); tried = sols; }
        if (none) return { ans: T('t.no-solution.629ede', 'No solution', '解なし'), note: none + (tried ? ' · ' + TF('t.checked-no-x-from-0-to-works.8916d0', 'Checked: no x from 0 to {0} works', '0〜{0} のどの x も合わないことを確かめました', String(lim - 1n)) : ''), steps };
        const ok = tried ? tried.length >= 1 && tried[0] === R && tried.every((x) => md(x, M) === R) : null;
        return { ans: 'x ≡ ' + big(R) + ' (mod ' + big(M) + ')', sub: TF('t.x.79a9d2', '(x = {0}, {1}, {2}, …)', '（x = {0}、{1}、{2}、…）', big(R), big(R + M), big(R + 2n * M)), note: ok === null ? '' : ok ? TF('t.checked-by-trying-every-x.e5d296', 'Checked by trying every x from 0 to {0}', '0〜{0} のすべての x で確かめました', String(lim - 1n)) : 'CHECK FAILED', steps, answer: 'x ≡ ' + bigFull(R) + ' (mod ' + bigFull(M) + ')', copy: bigFull(R) };
      } },
    { k: 'gcd', label: T('t.euclid-s-algorithm.f10e70', 'Euclid’s algorithm', 'ユークリッドの互除法'),
      fields: [['a', 'a', '252', { keys: 'int' }], ['b', 'b', '198', { keys: 'int' }]],
      ex: [['252, 198', { a: '252', b: '198' }], [T('t.inverse-23-mod-4500.420615', 'Inverse 23 mod 4500', '23 の逆元 mod 4500'), { a: '23', b: '4500' }], [TC('number', 't.large.738fd1', 'Large', '大きな数'), { a: '2^89 - 1', b: '2^61 - 1' }], [T('t.coprime.6c8795', 'Coprime', '互いに素'), { a: '1001', b: '360' }]],
      hint: T('t.a-q-b-r-then-a-b-b-r-until-r.0c2306', 'a = q·b + r, then (a, b) → (b, r) until r = 0; the last b is gcd(a, b). The extended algorithm keeps s and t with s·a + t·b = the remainder (Bézout): when gcd = 1, s is the inverse of a mod b. lcm = a·b ÷ gcd.', 'a = q・b + r とし、(a, b) → (b, r) を r = 0 まで繰り返すと、最後の b が gcd(a, b)。拡張互除法は s・a + t・b = 余り となる s と t も求めます（ベズーの等式）。gcd = 1 なら s が a の mod b での逆元。lcm = a・b ÷ gcd。'),
      input: (v) => 'gcd(' + v.a + ', ' + v.b + ')',
      compute: async (v, ctx) => {
        if (!opt(v.a) || !opt(v.b)) return null;
        // (GC-1: the signs of the two typed: gcd(−2647, 1173) had the s and t, and the inverse, of 2647, without a word)
        const a0 = bigIn(v.a, 'a'), b0 = bigIn(v.b, 'b'), a = babs(a0), b = babs(b0);
        if (a === 0n && b === 0n) throw SetErr('t.gcd-0-0-is-not-defined.ad4e3f', 'gcd(0, 0) is not defined', 'gcd(0, 0) は定義されません');
        // the table of the extended algorithm: rᵢ₊₁ = rᵢ₋₁ − qᵢ·rᵢ, the same for s and t
        const R_ = [a, b], S_ = [1n, 0n], T_ = [0n, 1n], Qs = [];
        while (R_[R_.length - 1] !== 0n) { const k = R_.length - 1, q = R_[k - 1] / R_[k]; Qs[k] = q; R_.push(R_[k - 1] - q * R_[k]); S_.push(S_[k - 1] - q * S_[k]); T_.push(T_[k - 1] - q * T_[k]); }
        const rows = R_.map((r, i) => [String(i), big(r), Qs[i] !== undefined ? big(Qs[i]) : '', big(S_[i]), big(T_[i])]);
        const g = R_[R_.length - 2], s0 = S_[S_.length - 2] * (a0 < 0n ? -1n : 1n), t0 = T_[T_.length - 2] * (b0 < 0n ? -1n : 1n), steps = [];
        let x = a, y = b; let k = 0;
        while (y && k < 12) { const q = x / y, r = x % y; steps.push(TF('t.x.e21b09', '{0} = {1} × {2} + {3}', '{0} = {1} × {2} + {3}', big(x), big(q), big(y), big(r))); [x, y] = [y, r]; k++; }
        if (y) steps.push('…');
        steps.push(TF('t.gcd.6177cb', 'gcd = {0}; {1} × {2} + {3} × {4} = {0}', 'gcd = {0}、{1} × {2} + {3} × {4} = {0}', big(g), bp(s0), bp(a0), bp(t0), bp(b0)));
        const lcm = a && b ? a / g * b : 0n;
        const notes = [TF('t.lcm.fe188c', 'lcm = {0}', 'lcm = {0}', big(lcm))];
        if (g === 1n && b > 1n) notes.push(TF('t.mod.01653b', '{0}⁻¹ mod {1} = {2}', '{0}⁻¹ mod {1} = {2}', bp(a0), big(b), big(md(s0, b))));
        else if (b > 1n) notes.push(TF('t.no-inverse-of-mod-gcd-1.6f58f0', 'No inverse of {0} mod {1} (gcd ≠ 1)', '{0} の mod {1} での逆元はない（gcd ≠ 1）', bp(a0), big(b)));
        const chk = bits(a) < 2000 && bits(b) < 2000 ? await engRaw('gcd(' + a + ';' + b + ')') : null;
        if (ctx.stale()) return null;
        if (chk) notes.push(chk.v === g.toString() ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : 'CHECK FAILED');
        if (s0 * a0 + t0 * b0 !== g) notes.push('CHECK FAILED (Bézout)');
        return { val: H.valueFor(g), ans: 'gcd = ' + big(g), sub: '(s = ' + big(s0) + ', t = ' + big(t0) + ')', note: notes.join(' · '), steps, blocks: [table(['i', 'rᵢ', 'qᵢ', 'sᵢ', 'tᵢ'], rows.slice(0, 80))], answer: 'gcd(' + bigFull(a0) + ', ' + bigFull(b0) + ') = ' + bigFull(g), copy: bigFull(g) };
      } },
    { k: 'prime', label: T('t.primes-and-factors.b8b292', 'Primes and factors', '素数判定・素因数分解'),
      fields: [['n', T('t.number-or-2-61-1.2269df', 'Number (or 2^61 − 1 …)', '数（2^61 − 1 なども）'), '360', { keys: 'int' }]],
      ex: [['360', { n: '360' }], [T('t.a-prime.19a286', 'A prime', '素数'), { n: '1000003' }], [T('t.mersenne-2-61-1.2f856d', 'Mersenne 2^61 − 1', 'メルセンヌ数 2^61 − 1'), { n: '2^61 - 1' }], [T('t.two-large-primes.12ae0b', 'Two large primes', '大きな素数 2 つの積'), { n: '1000003 × 999983' }], ['2^67 − 1', { n: '2^67 - 1' }]],
      hint: T('t.small-numbers-divide-by-the.c52e69', 'Small numbers: divide by the primes up to √n. Large numbers: the Miller–Rabin test (write n − 1 = 2ˢ·d; for a base a, aᵈ ≡ 1 or a squared value ≡ −1, else n is composite), certain below 3.3 × 10²⁴ with the first 13 primes as bases. Factors: trial division, then Pollard’s rho. τ(n) = Π(k + 1), σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1), φ(n) = n·Π(1 − 1/p).', '小さい数：√n までの素数で割ります。大きい数：ミラー–ラビン法（n − 1 = 2ˢ・d と書き、底 a で aᵈ ≡ 1 か、2 乗を続けた値が ≡ −1 でなければ合成数）。最初の 13 個の素数を底にすると 3.3 × 10²⁴ 未満では確実です。素因数：割り算のあとポラードのロー法。約数の個数 τ(n) = Π(k + 1)、約数の和 σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1)、オイラー関数 φ(n) = n・Π(1 − 1/p)。'),
      input: (v) => v.n,
      compute: async (v, ctx) => {
        if (!opt(v.n)) return null;
        const n = bigIn(v.n, 'n', { min: 1 });
        if (n === 1n) return { ans: T('t.1-is-neither-prime-nor.159f81', '1 is neither prime nor composite', '1 は素数でも合成数でもありません'), steps: [] };
        const steps = [], blocks = [];
        const pr = isPrime(n, true);
        const r = isqrt(n);
        if (r <= 100n) {
          const tried = []; for (const q of SMALLP) { if (BigInt(q) > r) break; tried.push(q + (n % BigInt(q) === 0n ? ' ✓' : ' ✗')); if (n % BigInt(q) === 0n) break; }
          steps.push(TF('t.divide-by-the-primes-up-to.9e472c', '√{0} ≈ {1}: divide by the primes up to it: {2}', '√{0} ≈ {1}：それ以下の素数で割る：{2}', big(n), String(r), tried.join(', ') || '—'));
        } else if (pr.log && pr.log.length) {
          const f = pr.log[0][1];
          steps.push(TF('t.n-1-2.6fee8b', 'n − 1 = 2^{0} × {1}', 'n − 1 = 2^{0} × {1}', f.s, big(f.d)));
          for (const [a, rr] of pr.log.slice(0, 3)) steps.push(TF('t.base.2fe899', 'Base {0}: {1} → {2}', '底 {0}：{1} → {2}', String(a), rr.seq.slice(0, 6).map((x) => (x === n - 1n ? '−1' : big(x))).join(', ') + (rr.seq.length > 6 ? ', …' : ''), rr.ok ? T('t.passes.3132c2', 'passes', '通過') : T('t.composite.6288c7', 'composite', '合成数')));
          if (pr.log.length > 3) steps.push(TF('t.bases-in-all.237a79', '… {0} bases in all', '… 底は全部で {0} 個', pr.log.length));
        }
        let fz = null, tau = null, sigma = null, phi = null;
        const t0 = Date.now();
        if (!pr.p) fz = factorize(n, 2500);
        else fz = { f: new Map([[n, 1]]), left: [] };
        const full = !fz.left.length;
        if (full) {
          tau = 1n; sigma = 1n; phi = n;
          for (const [p, k] of fz.f) { tau *= BigInt(k + 1); sigma *= (p ** BigInt(k + 1) - 1n) / (p - 1n); phi = phi / p * (p - 1n); }
          const prod = Array.from(fz.f).reduce((s, [p, k]) => s * p ** BigInt(k), 1n);
          if (prod !== n) steps.push('CHECK FAILED (product)');
          if (!pr.p) steps.push(TF('t.x.fae5a5', '{0} = {1}', '{0} = {1}', big(n), facT(fz.f)));
          if (tau <= 300n) { const divs = [1n]; for (const [p, k] of fz.f) { const cur = divs.slice(); let pk = 1n; for (let j = 1; j <= k; j++) { pk *= p; for (const d of cur) divs.push(d * pk); } } divs.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)); blocks.push(block(TF('t.divisors.6abad3', 'Divisors ({0})', '約数（{0} 個）', String(tau)), mono(divs.map((d) => d.toString()).join(' ')))); }
        }
        const notes = [];
        if (full) notes.push(TF('t.x.1ae3e3', 'τ = {0}, σ = {1}, φ = {2}', 'τ = {0}、σ = {1}、φ = {2}', big(tau), big(sigma), big(phi)));
        else notes.push(TF('t.not-fully-factored-in-s-left.69a321', 'Not fully factored in {0} s: {1} left (composite)', '{0} 秒では分解しきれませんでした：{1} が残りました（合成数）', S((Date.now() - t0) / 1000, 2), fz.left.map(big).join(', ')));
        if (pr.p && !pr.sure) notes.push(T('t.above-3-3-10-probably-prime.4b10d0', 'Above 3.3 × 10²⁴: “probably prime” (24 bases passed)', '3.3 × 10²⁴ 以上：「おそらく素数」（24 個の底を通過）'));
        if (bits(n) <= 100) {
          const [ip, fe] = await Promise.all([engRaw('isprime(' + n + ')'), engRaw('factor(' + n + ')')]);
          if (ctx.stale()) return null;
          const efs = fe ? fe.v.replace(/[[\]]/g, '').trim().split(/\s+/).filter(Boolean) : null;
          const mine = full ? Array.from(fz.f).flatMap(([p, k]) => Array(k).fill(p.toString())) : null;
          if (ip && efs && mine) notes.push((ip.v === '1') === pr.p && efs.join(' ') === mine.join(' ') ? T('t.checked-by-the-engine.b21d04', 'Checked by the engine (isprime, factor)', 'エンジン（isprime・factor）で確かめました') : 'CHECK FAILED');
          else if (ip) notes.push((ip.v === '1') === pr.p ? T('t.checked-by-the-engine.229668', 'Checked by the engine (isprime)', 'エンジン（isprime）で確かめました') : 'CHECK FAILED');
        }
        const ans = pr.p ? TF('t.is-prime.a54314', '{0} is prime', '{0} は素数', big(n)) : full ? TF('t.x.fae5a5', '{0} = {1}', '{0} = {1}', big(n), facT(fz.f)) : fz.f.size ? TF('t.x.fae5a5', '{0} = {1}', '{0} = {1}', big(n), facT(fz.f) + ' × ' + fz.left.map(big).join(' × ')) : TF('t.is-composite.d02a21', '{0} is composite', '{0} は合成数', big(n));
        return { ans, sub: pr.p ? (pr.sure ? '' : T('t.probably.bf93b8', '(probably)', '（おそらく）')) : '', note: notes.join(' · '), steps, blocks, answer: pr.p ? bigFull(n) + ' prime' : bigFull(n) + ' = ' + (full ? Array.from(fz.f).map(([p, k]) => p + (k > 1 ? '^' + k : '')).join(' × ') : '…') };
      } },
    { k: 'sieve', label: T('t.sieve-of-eratosthenes.071400', 'Sieve of Eratosthenes', 'エラトステネスのふるい'),
      fields: [['n', T('t.up-to.69a84c', 'Up to', '上限'), '100', { mode: 'numeric', keys: 'count' }]],
      ex: [['100', { n: '100' }], ['200', { n: '200' }], [T('t.count-to-10-million.cbf5f5', 'Count to 10 million', '1000 万まで数える'), { n: '10000000' }]],
      hint: T('t.cross-out-the-multiples-of-2.8cba15', 'Cross out the multiples of 2, 3, 5, 7, … starting at p²; what is left are the primes. Only the primes up to √n are needed. The grid is colored by the prime that crossed each number out first.', '2、3、5、7、… の倍数を p² から消していくと、残った数が素数です。√n までの素数だけで足ります。表は、その数を最初に消した素数の色です。'),
      input: (v) => '≤ ' + v.n,
      compute: async (v) => {
        if (!opt(v.n)) return null;
        const n = countIn(v.n, T('t.up-to.69a84c', 'Up to', '上限'), { min: 2, max: 2e7 });
        const by = new Uint32Array(n + 1);
        for (let p = 2; p * p <= n; p++) if (!by[p]) for (let j = p * p; j <= n; j += p) if (!by[j]) by[j] = p;
        const primes = []; for (let i = 2; i <= n; i++) if (!by[i]) primes.push(i);
        const used = primes.filter((p) => p * p <= n);
        const blocks = [];
        if (n <= 400) {
          const cols = 10, rowsN = Math.ceil(n / cols), cw = 30, ch = 22, W = cols * cw + 4, Hh = rowsN * ch + 4;
          const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-sieve', role: 'img', 'aria-label': T('t.sieve.52e439', 'Sieve', 'ふるい') });
          for (let i = 1; i <= n; i++) {
            const x = 2 + ((i - 1) % cols) * cw, y = 2 + Math.floor((i - 1) / cols) * ch, p = i >= 2 && !by[i], ci = by[i] ? used.indexOf(by[i]) % 6 : -1;
            s.append(svg('rect', { x, y, width: cw - 2, height: ch - 2, rx: 3, class: 'it-sv-c' + (p ? ' p' : i === 1 ? ' one' : ' x' + ci) }), svg('text', { x: x + cw / 2 - 1, y: y + 15, 'text-anchor': 'middle', class: 'it-sv-t' + (p ? ' p' : '') }, String(i)));
          }
          blocks.push(el('div', { class: 'it-tw' }, s));
        }
        if (primes.length <= 2000) blocks.push(block(TF('t.the-primes.36ac76', 'The primes ({0})', '素数（{0} 個）', primes.length), mono(primes.join(' '))));
        const lnN = Math.log(n);
        return { val: H.valueFor(primes.length), ans: TF('t.primes.d7bc04', 'π({0}) = {1} primes', 'π({0}) = {1} 個', S(n), S(primes.length)), sub: TF('t.the-largest.77cf41', '(the largest {0})', '（最大 {0}）', S(primes[primes.length - 1])), note: TF('t.crossing-out-with-the-primes.d3cd53', 'Crossing out with {0} (the primes up to √{1}); n ÷ ln n = {2}', '{0}（√{1} までの素数）で消す。n ÷ ln n = {2}', used.length > 12 ? used.slice(0, 12).join(', ') + ', …' : used.join(', '), S(n), S(n / lnN, 5)), blocks, answer: 'π(' + n + ') = ' + primes.length };
      } },
    { k: 'pow', label: T('t.power-mod-n.eb01c1', 'Power mod n', 'べき乗の mod'),
      fields: [['a', T('t.base-a.29ceca', 'Base a', '底 a'), '2', { keys: 'int' }], ['e', T('t.exponent-e.e7b1ce', 'Exponent e', '指数 e'), '1104', { keys: 'int' }], ['n', T('t.modulus-n.cb694b', 'Modulus n', '法 n'), '1105', { keys: 'int' }]],
      ex: [['2^1104 mod 1105', { a: '2', e: '1104', n: '1105' }], ['3^200 mod 1000', { a: '3', e: '200', n: '1000' }], [TC('number', 't.large.738fd1', 'Large', '大きな数'), { a: '2', e: '2^127 - 2', n: '2^127 - 1' }]],
      hint: T('t.write-e-in-binary-from-the.f37b84', 'Write e in binary; from the left: square the result, and multiply by a where the bit is 1 (each step mod n). About 2 × (bits of e) multiplications instead of e. Fermat: when n is prime and does not divide a, aⁿ⁻¹ ≡ 1 (mod n) — 1105 = 5 × 13 × 17 passes this for every a coprime with it though composite (a Carmichael number).', 'e を 2 進数で書き、左から順に、結果を 2 乗し、ビットが 1 なら a を掛けます（毎回 mod n）。掛け算は e 回ではなく約 2 ×（e のビット数）回。フェルマーの小定理：n が素数で a を割り切らなければ aⁿ⁻¹ ≡ 1 (mod n)。1105 = 5 × 13 × 17 は合成数なのに、1105 と互いに素なすべての a で成り立ちます（カーマイケル数）。'),
      input: (v) => v.a + '^' + v.e + ' mod ' + v.n,
      compute: async (v, ctx) => {
        if (![v.a, v.e, v.n].every(opt)) return null;
        const a = bigIn(v.a, 'a'), e = bigIn(v.e, 'e', { min: 0 }), n = bigIn(v.n, 'n', { min: 1 });
        const bs = e.toString(2), rows = [];
        let r = 1n; const am = md(a, n);
        for (let i = 0; i < bs.length; i++) {
          const sq = r * r % n; r = bs[i] === '1' ? sq * am % n : sq;
          if (rows.length < 40) rows.push([String(i + 1), bs[i], big(sq), bs[i] === '1' ? big(r) : '—']);
        }
        const res = powmod(a, e, n);
        const steps = [TF('t.e-in-binary-bits.8c6635', 'e = {0} = {1} in binary ({2} bits)', 'e = {0} = 2 進数で {1}（{2} ビット）', big(e), bs.length > 64 ? bs.slice(0, 32) + '…' : bs, bs.length), TF('t.squarings-and.c58a49', '{0} squarings and {1} multiplications', '2 乗 {0} 回、掛け算 {1} 回', bs.length, bs.split('').filter((x) => x === '1').length)];
        const notes = [];
        if (e === n - 1n && gcd(a, n) === 1n) notes.push(res === 1n ? (isPrime(n).p ? TF('t.fermat-n-1-1-and-n-is-prime.80fafd', 'Fermat: {0}^(n−1) ≡ 1 and n is prime', 'フェルマー：{0}^(n−1) ≡ 1、n は素数', big(a)) : TF('t.n-1-1-but-n-is-composite-a.9b4fb9', '{0}^(n−1) ≡ 1 but n is composite: a Fermat pseudoprime', '{0}^(n−1) ≡ 1 だが n は合成数：フェルマーの擬素数', big(a))) : T('t.a-1-n-is-composite-fermat.e3e0f9', 'aⁿ⁻¹ ≢ 1: n is composite (Fermat)', 'aⁿ⁻¹ ≢ 1：n は合成数（フェルマー）'));
        const chk = bits(n) <= 2048 && bits(e) <= 2048 ? await engRaw('powmod(' + a + ';' + e + ';' + n + ')') : null;
        if (ctx.stale()) return null;
        if (chk) notes.push(chk.v === res.toString() && r === res ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : 'CHECK FAILED');
        return { val: H.valueFor(res), ans: big(a) + '^' + (bits(e) > 40 ? big(e) : e.toString()) + ' mod ' + big(n) + ' = ' + big(res), note: notes.join(' · '), steps,
          blocks: [table(['#', T('t.bit.e8835c', 'Bit', 'ビット'), T('t.squared.2634b0', 'Squared', '2 乗'), '× a'], rows), bs.length > 40 ? el('div', { class: 'it-note', text: TF('t.the-first-of-steps-shown.b8c6cc', 'The first {0} of {1} steps shown', '{1} 手のうち最初の {0} 手を表示', 40, bs.length) }) : ''].filter(Boolean),
          answer: bigFull(a) + '^' + bigFull(e) + ' mod ' + bigFull(n) + ' = ' + bigFull(res), copy: bigFull(res) };
      } },
    { k: 'rsa', label: T('t.rsa-small.c368f8', 'RSA (small)', 'RSA（小さな数）'),
      fields: [['p', 'p', '101', { keys: 'int' }], ['q', 'q', '113', { keys: 'int' }], ['e', T('t.public-exponent-e.4c7691', 'Public exponent e', '公開指数 e'), '3', { keys: 'int' }], ['m', T('t.message-numbers-below-n-or.603a33', 'Message: numbers below n, or text', 'メッセージ：n 未満の数、または文字列'), '4242', { keys: 'words' }]],
      ex: [['101 × 113', { p: '101', q: '113', e: '3', m: '4242' }], [T('t.text.c3328c', 'Text', '文字列'), { p: '1009', q: '1013', e: '65537', m: 'Hi!' }], [T('t.e-not-coprime.180896', 'e not coprime', 'e が互いに素でない'), { p: '101', q: '113', e: '5', m: '7' }]],
      hint: T('t.n-p-q-n-p-1-q-1-e-coprime.ca352e', 'n = p × q, φ(n) = (p − 1)(q − 1); e coprime with φ(n); the private exponent d = e⁻¹ mod φ(n) (extended Euclid). Encrypt c = mᵉ mod n, decrypt m = cᵈ mod n. Learning only: real RSA uses n of 2048 bits or more and padding (OAEP), never raw small numbers.', 'n = p × q、φ(n) = (p − 1)(q − 1)。e は φ(n) と互いに素。秘密指数 d = e⁻¹ mod φ(n)（拡張ユークリッド）。暗号化 c = mᵉ mod n、復号 m = cᵈ mod n。学習用です：実際の RSA は 2048 ビット以上の n とパディング（OAEP）を使い、小さな数をそのままは使いません。'),
      input: (v) => 'p ' + v.p + ', q ' + v.q + ', e ' + v.e,
      compute: async (v) => {
        if (![v.p, v.q, v.e].every(opt)) return null;
        const p = bigIn(v.p, 'p', { min: 2 }), q = bigIn(v.q, 'q', { min: 2 }), e = bigIn(v.e, 'e', { min: 2 });
        for (const [x, nm] of [[p, 'p'], [q, 'q']]) if (!isPrime(x).p) throw SetErr('t.is-not-prime.c26764', '{0} = {1} is not prime', '{0} = {1} は素数ではありません', nm, big(x));
        if (p === q) throw SetErr('t.p-and-q-must-be-different.c5eb6d', 'p and q must be different', 'p と q は別の素数にしてください');
        const n = p * q, phi = (p - 1n) * (q - 1n), g = gcd(e, phi);
        if (g !== 1n) throw SetErr('t.gcd-e-n-e-must-be-coprime.83ee1c', 'gcd(e, φ(n)) = {0}: e must be coprime with φ(n) = {1}', 'gcd(e, φ(n)) = {0}：e は φ(n) = {1} と互いに素にしてください', big(g), big(phi));
        const d = inv(e, phi);
        const steps = [TF('t.n.e987bf', 'n = {0} × {1} = {2}', 'n = {0} × {1} = {2}', big(p), big(q), big(n)), TF('t.n-1-1.70859e', 'φ(n) = ({0} − 1)({1} − 1) = {2}', 'φ(n) = ({0} − 1)({1} − 1) = {2}', big(p), big(q), big(phi)), TF('t.d-mod-check-mod-1.5f7725', 'd = {0}⁻¹ mod {1} = {2} (check: {0} × {2} mod {1} = 1)', 'd = {0}⁻¹ mod {1} = {2}（確かめ：{0} × {2} mod {1} = 1）', big(e), big(phi), big(d))];
        const { ms, text } = messageIn(v.m);
        if (ms.length > 64) throw SetErr('t.up-to-numbers-or-characters.7abd8e', 'Up to {0} numbers (or characters)', '数（文字）は {0} 個までです', 64);
        if (ms.some((m) => m >= n)) throw SetErr('t.each-number-must-be-below-n.f84118', 'Each number must be below n = {0}', '各数を n = {0} 未満にしてください', big(n));
        const rows = ms.map((m) => { const c = powmod(m, e, n), b = powmod(c, d, n); return [text ? JSON.stringify(String.fromCodePoint(Number(m))) + ' ' + m : big(m), big(c), big(b) + (b === m ? ' ✓' : ' ✗')]; });
        if (ms.length) steps.push(TF('t.c-mod-m-mod.8a6b2f', 'c = {0}^{1} mod {2} = {3}; m = {3}^{4} mod {2} = {0}', 'c = {0}^{1} mod {2} = {3}、m = {3}^{4} mod {2} = {0}', big(ms[0]), big(e), big(n), big(powmod(ms[0], e, n)), big(d)));
        const allOk = rows.every((r) => / ✓$/.test(r[2]));
        return { ans: TF('t.public-key-n-e-private-d.311108', 'Public key (n, e) = ({0}, {1}); private d = {2}', '公開鍵 (n, e) = ({0}, {1})、秘密鍵 d = {2}', big(n), big(e), big(d)), sub: ms.length ? TF('t.c.13f130', '(c = {0})', '（c = {0}）', rows.map((r) => r[1]).slice(0, 6).join(A.commaMode() ? '; ' : ', ')) : '', note: ms.length ? (allOk ? T('t.decrypted-back-to-every.ed79da', 'Decrypted back to every message', 'すべて元のメッセージに戻ることを確かめました') : 'CHECK FAILED') : '', steps,
          blocks: ms.length ? [table([T('t.message-m.8c625a', 'Message m', 'メッセージ m'), T('t.cipher-c-m-mod-n.7189d7', 'Cipher c = mᵉ mod n', '暗号文 c = mᵉ mod n'), T('t.c-mod-n.da6a00', 'cᵈ mod n', 'cᵈ mod n')], rows)] : [], answer: 'RSA n = ' + bigFull(n) + ', e = ' + bigFull(e) + ', d = ' + bigFull(d) };
      } },
    { k: 'dh', label: 'Diffie–Hellman',
      fields: [['p', T('t.prime-p.d7cdcd', 'Prime p', '素数 p'), '1019', { keys: 'int' }], ['g', T('t.base-g.a62ed1', 'Base g', '底 g'), '2', { keys: 'int' }], ['a', T('t.secret-of-a.61e9c4', 'A’s secret', 'A の秘密'), '77', { keys: 'int' }], ['b', T('t.secret-of-b.eae700', 'B’s secret', 'B の秘密'), '205', { keys: 'int' }]],
      ex: [['p = 1019', { p: '1019', g: '2', a: '77', b: '205' }], [T('t.not-a-primitive-root.0b4a68', 'Not a primitive root', '原始根でない'), { p: '1019', g: '4', a: '77', b: '205' }], [T('t.large-p.3acda2', 'Large p', '大きな p'), { p: '2^127 - 1', g: '43', a: '123456789', b: '987654321' }]],
      hint: T('t.a-sends-g-mod-p-b-sends-g.786f6d', 'A sends gᵃ mod p, B sends gᵇ mod p over the open line; each raises what it got to its own secret: (gᵇ)ᵃ = (gᵃ)ᵇ = gᵃᵇ mod p, the shared key. An eavesdropper sees p, g, gᵃ, gᵇ but must solve the discrete logarithm. g is best a primitive root (its powers give every number from 1 to p − 1).', 'A は gᵃ mod p、B は gᵇ mod p を公開の通信路で送り、受け取った値を自分の秘密で累乗します：(gᵇ)ᵃ = (gᵃ)ᵇ = gᵃᵇ mod p が共有鍵。盗聴者は p、g、gᵃ、gᵇ が見えても離散対数を解く必要があります。g は原始根（べき乗で 1〜p − 1 のすべての数が出る）がよい。'),
      input: (v) => 'p ' + v.p + ', g ' + v.g,
      compute: async (v) => {
        if (![v.p, v.g, v.a, v.b].every(opt)) return null;
        const p = bigIn(v.p, 'p', { min: 3 }), g = bigIn(v.g, 'g', { min: 2 }), a = bigIn(v.a, 'a', { min: 1 }), b = bigIn(v.b, 'b', { min: 1 });
        if (!isPrime(p).p) throw SetErr('t.p-is-not-prime.77d9be', 'p = {0} is not prime', 'p = {0} は素数ではありません', big(p));
        if (g >= p) throw SetErr('t.g-must-be-below-p.949afa', 'g must be below p', 'g は p 未満にしてください');
        const Aa = powmod(g, a, p), Bb = powmod(g, b, p), K1 = powmod(Bb, a, p), K2 = powmod(Aa, b, p);
        const steps = [TF('t.a-sends-mod.af3dc7', 'A sends {0}^{1} mod {2} = {3}', 'A が送る：{0}^{1} mod {2} = {3}', big(g), big(a), big(p), big(Aa)), TF('t.b-sends-mod.f568d4', 'B sends {0}^{1} mod {2} = {3}', 'B が送る：{0}^{1} mod {2} = {3}', big(g), big(b), big(p), big(Bb)),
          TF('t.a-mod-b-mod.c50ed2', 'A: {0}^{1} mod {2} = {3}; B: {4}^{5} mod {2} = {6}', 'A：{0}^{1} mod {2} = {3}、B：{4}^{5} mod {2} = {6}', big(Bb), big(a), big(p), big(K1), big(Aa), big(b), big(K2))];
        // the order of g: from the factors of p − 1
        let note = '';
        const fz = factorize(p - 1n, 1500);
        if (!fz.left.length) {
          let ord = p - 1n;
          for (const [q] of fz.f) while (ord % q === 0n && powmod(g, ord / q, p) === 1n) ord /= q;
          note = ord === p - 1n ? TF('t.g-is-a-primitive-root-mod.894f36', 'g = {0} is a primitive root mod {1} (order {2})', 'g = {0} は mod {1} の原始根（位数 {2}）', big(g), big(p), big(ord)) : TF('t.the-order-of-g-is-not-p-1.27ee22', 'The order of g = {0} is {1}, not p − 1 = {2}: only {1} keys are possible', 'g = {0} の位数は {1}（p − 1 = {2} ではない）：鍵は {1} 通りしかない', big(g), big(ord), big(p - 1n));
        }
        return { val: H.valueFor(K1), ans: TF('t.shared-key-k.355c8f', 'Shared key K = {0}', '共有鍵 K = {0}', big(K1)), sub: K1 === K2 ? T('t.the-same-on-both-sides.8aa39c', '(the same on both sides)', '（両者で同じ）') : 'CHECK FAILED', note, steps, answer: 'DH p = ' + bigFull(p) + ', g = ' + bigFull(g) + ': K = ' + bigFull(K1), copy: bigFull(K1) };
      } },
    { k: 'hash', label: T('t.hashing-the-ideas.06021d', 'Hashing: the ideas', 'ハッシュの考え方'),
      fields: [['a', T('t.text-1.e7d3fc', 'Text 1', '文字列 1'), 'QCalc', { keys: 'words' }], ['b', T('t.text-2-one-letter-changed.4520b5', 'Text 2 (one letter changed)', '文字列 2（1 文字違い）'), 'QCald', { keys: 'words' }], ['bits', T('t.bits-of-a-hash-birthday.df9888', 'Bits of a hash (birthday bound)', 'ハッシュのビット数（誕生日の上限）'), '32', { mode: 'numeric', keys: 'count' }], ['k', T('t.items-hashed.178547', 'Items hashed', 'ハッシュする件数'), '50000', { keys: 'value' }]],
      ex: [[T('t.one-letter.301adb', 'One letter', '1 文字違い'), { a: 'QCalc', b: 'QCald', bits: '32', k: '50000' }], [T('t.same-text.cc6a3c', 'Same text', '同じ文字列'), { a: 'abc', b: 'abc', bits: '64', k: '1000000000' }], [T('t.128-bits.dbd4c5', '128 bits', '128 ビット'), { a: 'password1', b: 'password2', bits: '128', k: '1e18' }]],
      hint: T('t.a-hash-maps-any-data-to-a.103b8b', 'A hash maps any data to a fixed number of bits. A good one (SHA-256) changes about half the bits when one letter changes (the avalanche), and cannot be turned back. A simple one such as the sum of the codes mod m collides easily. Birthday bound: with k items and N = 2^bits values, P(some two collide) ≈ 1 − e^(−k(k − 1)/2N); about 50% at k ≈ 1.18 √N.', 'ハッシュは任意のデータを決まったビット数に写します。よいハッシュ（SHA-256）は 1 文字変わるとビットの約半分が変わり（雪崩効果）、元に戻せません。文字コードの合計 mod m のような単純なものはすぐ衝突します。誕生日の上限：k 件と N = 2^ビット数 通りの値で、どれか 2 つが衝突する確率 ≈ 1 − e^(−k(k − 1)/2N)、k ≈ 1.18 √N で約 50%。'),
      input: (v) => v.a + ' / ' + v.b,
      compute: async (v, ctx) => {
        const enc = (t) => new TextEncoder().encode(String(t));
        const sha = async (t) => { const c = window.crypto && window.crypto.subtle; if (!c) return null; const d = new Uint8Array(await c.digest('SHA-256', enc(t))); return d; };
        const [h1, h2] = await Promise.all([sha(v.a || ''), sha(v.b || '')]);
        if (ctx.stale()) return null;
        const hex = (d) => Array.from(d).map((x) => x.toString(16).padStart(2, '0')).join('');
        const blocks = [], notes = [];
        let diff = null;
        if (h1 && h2) {
          diff = 0; const W = 16 * 14 + 4, s = svg('svg', { viewBox: `0 0 ${W} ${16 * 14 + 4}`, width: W, height: 16 * 14 + 4, class: 'it-avl', role: 'img', 'aria-label': T('t.bits-that-differ.4aeb5e', 'Bits that differ', '違うビット') });
          for (let i = 0; i < 256; i++) { const b1 = h1[i >> 3] >> (7 - (i & 7)) & 1, b2 = h2[i >> 3] >> (7 - (i & 7)) & 1; if (b1 !== b2) diff++; s.append(svg('rect', { x: 2 + (i % 16) * 14, y: 2 + Math.floor(i / 16) * 14, width: 12, height: 12, rx: 2, class: 'it-avl-c' + (b1 !== b2 ? ' d' : '') })); }
          blocks.push(block(T('t.sha-256.45792d', 'SHA-256', 'SHA-256'), mono(hex(h1) + '\n' + hex(h2)), el('div', { class: 'it-tw' }, s)));
        } else notes.push(T('t.sha-256-is-not-available.db742a', 'SHA-256 is not available here', 'ここでは SHA-256 を使えません'));
        // the simple hash: the sum of the codes mod 97, and another text with the same value
        const simple = (t) => Array.from(enc(t)).reduce((s1, x) => s1 + x, 0) % 97;
        const s1 = simple(v.a || ''), s2 = simple(v.b || '');
        // another short word with the same value (2 to 4 letters cover every remainder)
        let coll = null; const al = 'abcdefghijklmnopqrstuvwxyz';
        const tryLen = (len, pre) => { if (coll) return; if (pre.length === len) { if (pre !== v.a && simple(pre) === s1) coll = pre; return; } for (let i = 0; i < 26 && !coll; i++) tryLen(len, pre + al[i]); };
        for (let len = 2; len <= 4 && !coll; len++) tryLen(len, '');
        notes.push(TF('t.sum-of-the-codes-mod-97-and.8495bb', 'Sum of the codes mod 97: {0} and {1}; “{2}” also gives {0} (a collision)', '文字コードの合計 mod 97：{0} と {1}。「{2}」も {0} になる（衝突）', s1, s2, coll || '—'));
        let bd = '';
        if (opt(v.bits) && opt(v.k)) {
          const nb = countIn(v.bits, T('t.bits.a36a25', 'Bits', 'ビット数'), { min: 1, max: 512 }), k = realIn(v.k, T('t.items.44d25b', 'Items', '件数'), { min: 1 });
          const x = k * (k - 1) / 2 / 2 ** nb, P = x < 1e-12 ? x : -Math.expm1(-x), half = 1.1774 * Math.sqrt(2 ** nb);
          bd = TF('t.birthday-bound-items-in-2-p.793e95', 'Birthday bound: {0} items in 2^{1}: P ≈ {2}; 50% at about {3} items', '誕生日の上限：2^{1} 通りに {0} 件：P ≈ {2}、約 {3} 件で 50%', S(k), nb, (P < 1e-4 ? S(P, 3) : S(P * 100, 4) + A.PCT).replace(/^≈ /, ''), S(half, 4).replace(/^≈ /, ''));
          notes.push(bd);
        }
        return { ans: diff === null ? T('t.sha-256-not-available.3679f1', 'SHA-256 not available', 'SHA-256 は使えません') : TF('t.of-256-bits-differ.d57ea4', '{0} of 256 bits differ', '256 ビットのうち {0} ビットが違う', diff), sub: diff === null ? '' : '(' + S(diff / 256 * 100, 3) + A.PCT + ')', note: notes.join(' · '), blocks, answer: h1 ? 'SHA-256(' + v.a + ') = ' + hex(h1) : '', copy: h1 ? hex(h1) : '' };
      } }
  ];
  Q.add('ntheory', (arg) => H.modeTool('ntheory', T('t.number-theory-and.34d9a1', 'Number theory and cryptography', '整数論と暗号'), MODES(), arg));
})();
