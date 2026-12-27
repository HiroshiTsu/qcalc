// The parts of the tools of IT that work out a value, with inputs made at random (fix/more-4-231, 2.3.1), as lines of JSON for pure.py, which works each of
// them out by another way (Python's own whole numbers, fractions, struct, ipaddress, zoneinfo, and scipy-free sums of its own) and says what is not the same.
//   node tests/it-review/pure.cjs [--n 400] [--seed 1] | python3 tests/it-review/pure.py        exit code 1 when anything is not the same
const { start, ASSETS } = require('./harness.cjs'), fs = require('node:fs'), path = require('node:path');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); };
(async () => {
  const S = await start();
  await S.run('en', false, () => 0);
  const page = S.browser.contexts().flatMap((c) => c.pages())[0];
  for (const f of ['it-nt.js', 'it-prac.js', 'it-sys.js', 'it-code.js', 'it-la.js', 'it-prob.js', 'it-mgmt.js', 'it-circ.js', 'it-syn.js', 'it-emb.js', 'it-algo.js', 'it-ml.js', 'it-test.js']) await page.addScriptTag({ content: fs.readFileSync(path.join(ASSETS, f), 'utf8') });
  const out = await page.evaluate(([N, seed]) => {
    let s = seed >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (l) => l[int(0, l.length - 1)], digits = (n) => { let t = String(int(1, 9)); while (t.length < n) t += int(0, 9); return t; };
    const Q = window.QIT, L = [];
    try { Q.open('nothing', null, window.T_.api); } catch (e) { /* (the helpers are given) */ }
    const X = Q._, J = (v) => JSON.stringify(v, (k, x) => (typeof x === 'bigint' ? String(x) : x instanceof Map ? Array.from(x) : x === undefined ? null : typeof x === 'number' && !Number.isFinite(x) ? String(x) : x));
    const ask = (name, args, f) => { let r; try { r = f(); } catch (e) { r = { error: String(e && (e.en || e.message)) }; } L.push(J({ name, args, r })); };
    for (let i = 0; i < N; i++) {
      // whole numbers
      const a = BigInt(digits(int(1, 40))) * (rnd() < 0.3 ? -1n : 1n), b = BigInt(digits(int(1, 30))), m = BigInt(digits(int(1, 25)));
      ask('powmod', [a, b, m], () => X.nt.powmod(a, b, m)); ask('egcd', [a < 0n ? -a : a, b], () => X.nt.egcd(a < 0n ? -a : a, b)); ask('isqrt', [b * b + BigInt(int(-1, 1))], () => X.nt.isqrt(b * b + BigInt(0))); L.pop();
      { const q = b * b + BigInt(int(-1, 1)); ask('isqrt', [q], () => X.nt.isqrt(q)); }
      const n = BigInt(digits(int(1, 16))); ask('factor', [n], () => Array.from(X.nt.factorize(n, 4000).f)); ask('prime', [n], () => X.nt.isPrime(n).p);
      // bases
      { const B = int(2, 36), C = int(2, 36), D = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', w = (k) => Array.from({ length: k }, () => D[int(0, B - 1)]).join(''), t = pick(['', '-']) + w(int(1, 12)) + (rnd() < 0.6 ? '.' + w(int(1, 5)) : ''); ask('base', [t, B, C], () => { const r = X.num.baseParse(t, B), y = X.num.baseWrite(r.p, r.q, C); return [r.neg, y.whole, y.pre, y.rep, y.cut]; }); }
      { const w = int(2, 64), v = BigInt(digits(int(1, 18))) * (rnd() < 0.5 ? -1n : 1n) % (1n << BigInt(w)); ask('compl', [v, w], () => { const r = X.num.compl(v, w); return [r.unsigned, r.two, r.one, r.sm, r.wrap]; }); const bits = Array.from({ length: w }, () => int(0, 1)).join(''); ask('complread', [bits], () => { const r = X.num.complRead(bits); return [r.unsigned, r.two, r.one, r.sm]; }); }
      // floating point
      { const F = pick(['half', 'single', 'double']), E = { half: 9, single: 46, double: 330 }[F], t = pick(['', '-']) + digits(int(1, 20)).replace(/^(\d)/, '$1.') + 'e' + int(-E, E), t2 = rnd() < 0.3 ? int(1, 99) + '/' + int(1, 99) : t; ask('ieee', [t2, F], () => { const f = X.num.FMT[F]; return X.num.ieeeBits(X.num.ieeeEncode(X.num.decParse(t2), f), f); });
        const h = Array.from({ length: { half: 16, single: 32, double: 64 }[F] }, () => int(0, 1)).join(''); ask('ieeeval', [h, F], () => { const f = X.num.FMT[F], r = X.num.ieeeValue(+h[0], parseInt(h.slice(1, 1 + f.e), 2), BigInt('0b' + h.slice(1 + f.e)), f); return [r.neg, r.nan ? 'nan' : r.inf ? 'inf' : r.p, r.q]; }); }
      { const t = pick(['', '-']) + digits(int(1, 20)); ask('zoned', [t], () => { const r = X.num.zoned(t, true); return [r.zoned.join(''), r.packed.join(''), X.num.unzone(r.zoned.join(''), 'zoned').v, X.num.unzone(r.packed.join(''), 'packed').v]; }); }
      // addresses
      { const ip = [0, 0, 0, 0].map(() => int(0, 255)).join('.'), p = int(0, 32); ask('net4', [ip, p], () => { const r = X.prac.net4(ip + '/' + p), i2 = X.sys.ipInfo(r.ip, p); return [r.net, r.bc, i2.mask, i2.hosts, i2.first, i2.last]; }); const x = int(0, 4294967295), y = Math.min(4294967295, x + int(0, pick([10, 1000, 4000000]))); ask('blocks', [x, y], () => X.prac.rangeBlocks(x, y)); }
      { const g = Array.from({ length: 8 }, () => (rnd() < 0.5 ? 0 : int(0, 65535))), t = g.map((v) => v.toString(16)).join(':'), p = int(0, 128); ask('net6', [t, p], () => { const r = X.prac.net6(t + '/' + p); return [X.prac.short6(r.v), X.prac.full6(r.v), r.net, r.last, String(X.prac.ip6(X.prac.short6(r.v)) === r.v)]; }); }
      // times
      { const z = pick(['Asia/Tokyo', 'America/New_York', 'Europe/Paris', 'Australia/Lord_Howe', 'America/Lima', 'Asia/Kathmandu', 'America/St_Johns', 'UTC', '-03:30', '+09']), sec = int(-1500000000, 4000000000); ask('time', [z, sec], () => { const zz = X.prac.zoneOf(z), r = X.prac.timeLine(String(sec) + ' s', zz), o = X.prac.offAt(zz, r.ms), iso = X.prac.isoAt(r, o); return [o, iso, X.prac.secText(X.prac.timeLine(iso, zz))]; }); }
      { const w = pick([8, 16, 32, 64]), v = BigInt(digits(int(1, 19))), t = pick(['', '-']) + pick([String(v), '0x' + v.toString(16), '0b' + v.toString(2), '0o' + v.toString(8)]); ask('intin', [t, w], () => X.prac.intIn(t, 'a', w)); }
      { const y = Array.from({ length: int(1, 40) }, () => int(0, 255)); ask('crc32', y, () => X.prac.crc32(new Uint8Array(y))); }
      { const c = [0, 0, 0].map(() => int(0, 255)), d = [0, 0, 0].map(() => int(0, 255)); ask('colour', [c, d], () => [X.prac.ratio(c, d), ...X.prac.rgb2hsl(c)]); }
      // codes
      { const d = Array.from({ length: int(1, 40) }, () => int(0, 1)).join(''), g = '1' + Array.from({ length: int(1, 16) }, () => int(0, 1)).join(''); ask('crc', [d, g], () => X.code.crc(d, g).rem); }
      { const d = Array.from({ length: 4 }, () => int(0, 1)).join(''), k = int(0, 7); ask('ham', [d, k], () => { const c = X.code.hamEnc(d), e = Array.from(c); if (k) e[k - 1] = e[k - 1] === '1' ? '0' : '1'; return [c, X.code.hamDec(e.join('')).data, X.code.hamDec(e.join('')).pos]; }); }
      { const t = Array.from({ length: int(2, 60) }, () => pick(Array.from('ABCDEF').slice(0, int(1, 6)))).join(''); ask('huff', [t], () => { const W = X.code.weights(t, 'text'), h = X.code.huffman(W); return [X.code.entropy(W), h.codes, W.list.map((x) => [x.k, x.w])]; }); ask('rle', [t], () => X.code.unrle(X.code.rle(t).map((r) => r.c + r.n).join(''))); }
      ask('luhn', [digits(15)], () => 0); L.pop(); { const d = digits(int(8, 18)); ask('luhn', [d], () => X.code.checkDigit(d, { luhn: true }).c); }
      { const R = int(1, 5), O = int(0, 1) === 1, rows = Array.from({ length: R }, () => '').map(() => Array.from({ length: 4 }, () => int(0, 1)).join('')), r0 = int(0, R), c0 = int(0, 4); ask('parity', [R, O, r0, c0], () => { const y = X.code.parityBlock(rows, O), all = y.withRow.concat(y.colRow), ok = X.code.parityCheck(all, O), e = all.map((l) => Array.from(l)); e[r0][c0] = e[r0][c0] === '1' ? '0' : '1'; const no = X.code.parityCheck(e.map((l) => l.join('')), O); return [ok.badR, ok.badC, no.badR, no.badC]; }); }
      // matrices, probability, waiting lines
      { const k = int(1, 5), M = Array.from({ length: k }, () => Array.from({ length: k }, () => (rnd() < 0.25 ? '0' : rnd() < 0.3 ? int(-9, 9) + '/' + int(1, 9) : rnd() < 0.3 ? int(-9, 9) + '.' + int(0, 99) : String(int(-9, 9))))); ask('det', M, () => { const P = X.la.matParse(M.map((r) => r.join(' ')).join('\n')).M, d = X.la.det(P), g = X.la.gaussJordan(P); return [d.n, d.d, g.rank]; }); }
      { const p = rnd() < 0.5 ? rnd() * 0.02 + 1e-9 : 1 - rnd() * 0.02, q = rnd(), z = (rnd() - 0.5) * 16; ask('normal', [z, p, q], () => [X.prob.erfc(z), X.prob.Phi(z), X.prob.invPhi(p), X.prob.invPhi(q)]); }
      { const k = int(1, 3000), c = int(0, k), p = pick([rnd(), rnd() * 0.01, 1 - rnd() * 0.01]); ask('binom', [c, k, p], () => X.prob.binomCdf(c, k, p)); }
      { const c = int(1, 60), a = rnd() * c * 1.2; ask('erlang', [c, a], () => [X.sys.erlangB(c, a), X.sys.erlangC(c, a)]); }
      { const k = int(2, 5), P = Array.from({ length: k }, () => { const r = Array.from({ length: k }, () => rnd() + 0.01), t = r.reduce((x, y) => x + y, 0); return r.map((x) => x / t); }); ask('markov', P, () => X.prob.stationary(P)); }
      { const cf = ['-' + int(1, 1000)].concat(Array.from({ length: int(1, 6) }, () => String(int(1, 500)))); ask('irr', cf, () => { const F = X.la.F, c = cf.map((x) => F(BigInt(x))); return X.mgmt.irrOf(c); }); }
      { const k = int(1, 3), names = ['x', 'y', 'z'].slice(0, k), lin = (lo) => names.map(() => int(lo, 9)), sense = pick(['max', 'min']), c = lin(-3), cons = Array.from({ length: int(1, 4) }, () => [lin(rnd() < 0.5 ? 0 : -4), pick(['<=', '<=', '>=', '=']), int(0, 40)]), tx = (v) => names.map((x, j) => (v[j] < 0 ? '- ' : '+ ') + Math.abs(v[j]) + ' ' + x).join(' ').replace(/^\+ /, ''); ask('lp', [sense, c, cons], () => { const P = X.mgmt.lpParse(sense + ' ' + tx(c), cons.map(([v, o, b]) => tx(v) + ' ' + o + ' ' + b).join('\n')), r = X.mgmt.lpSolve(P); return r.infeasible ? 'infeasible' : r.unbounded ? 'unbounded' : [r.best ? r.best.z : null, Object.keys(r)]; }); }
      { const k = int(2, 4), on = [], dc = []; for (let j = 0; j < 1 << k; j++) { const r = rnd(); if (r < 0.45) on.push(j); else if (r < 0.55) dc.push(j); } if (on.length) ask('qm', [k, on, dc], () => X.simp.qm(k, on, dc)); }
    }
    return L;
  }, [arg('n', 400), arg('seed', 1)]);
  await S.close();
  process.stdout.write(out.join('\n') + '\n');
})().catch((e) => { console.error(e); process.exitCode = 2; });
