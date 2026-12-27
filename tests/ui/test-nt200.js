// QCalc 2.0.0 (group 3, item 21): number theory and cryptography (it-nt.js, free); expected values from Python (pow, math.gcd, hashlib) and SymPy
// (factorint, totient, primepi, crt, n_order); computed when written
//   NT01 mod: 123 × 456 + 789 mod 7 = 2 (each number reduced: 4 × 1 + 5), the clock with 2 lit, the engine agrees; −17 mod 5 = 3 and ≡ 3; 3^100 mod 7 = 4
//   NT02 congruences: x ≡ 1 (4), 2 (5), 3 (9) → 57 mod 180 (SymPy crt), checked over every x; 7x ≡ 3 (mod 12) → 9; (6, 8) not coprime → 21 mod 24; none said
//   NT03 Euclid: gcd(252, 198) = 18 with s = 4, t = −5 (Bézout), the table to r = 0, lcm 2772; 23⁻¹ mod 4500 = 587; gcd(2^89 − 1, 2^61 − 1) = 1 (engine)
//   NT04 primes: 360 = 2³ × 3² × 5, τ 24, σ 1170, φ 96 (engine isprime, factor); 1000003 prime; 2^61 − 1 prime; 2^67 − 1 = 193707721 × 761838257287 (SymPy);
//        2^128 + 1 composite and not factored in time, said
//   NT05 sieve: π(100) = 25 with the grid of 100 cells and 25 primes lit; π(10 000 000) = 664 579 (SymPy primepi)
//   NT06 power: 2^1104 mod 1105 = 1 (a Carmichael number said), 11 rows; 3^200 mod 1000 = 1 (engine); 2^(2^127 − 2) mod 2^127 − 1 = 1 (Fermat, prime)
//   NT07 RSA: 101 × 113, e = 3 → n 11413, φ 11200, d 7467, c(4242) = 303 and back; text "Hi!" with 65537 → 92944 … and back; e = 5 not coprime said
//   NT08 Diffie–Hellman: p 1019, g 2, 77, 205 → 553, 558, K = 955, g a primitive root; g = 4 → order 509 said; p = 2^127 − 1, g 43 → K = 1526…9173 (Python)
//   NT09 hashing: SHA-256("QCalc") = 17679f71…21feb8 (hashlib), 124 bits differ from "QCald"; birthday 50 000 in 2^32 ≈ 25.25 %, 50 % at ≈ 77 160
//   NT10 German at 360 px, dark, text 200 %: nothing wider; no page errors
// Usage: node test-nt200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
const dg = (t) => sp(t).replace(/(\d),(?=\d{3})/g, '$1');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  const dom = (sel) => page.evaluate((sel) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) ' + sel).length; }, sel);
  await H.openTool('ntheory');
  await H.mode('mod');
  const m1 = await H.set({ x: '123 × 456 + 789', n: '7', b: '' });
  const lit = await dom('.it-ck-d.on');
  const m2 = await H.set({ x: '-17', n: '5', b: '3' });
  const m3 = await H.set({ x: '3^100', n: '7', b: '' });
  check('NT01', 'mod: 2 (4 × 1 + 5, clock, engine); −17 mod 5 = 3 ≡ 3; 3^100 mod 7 = 4',
    m1.ansV === '(123 × 456 + 789) mod 7 = 2' && m1.steps[0] === 'Each number mod 7: 4 × 1 + 5' && lit === 1 && /Checked by the engine/.test(m1.notes[0]) && m2.ansV === '−17 mod 5 = 3' && /≡ 3 \(mod 5\): yes/.test(m2.notes[0]) && m3.ansV === '3^100 mod 7 = 4', [m1, lit, m2.ansV, m2.notes, m3.ansV]);
  await H.mode('cong');
  const c1 = await H.set({ x: 'x ≡ 1 (mod 4)\nx ≡ 2 (mod 5)\nx ≡ 3 (mod 9)' });
  const c2 = await H.set({ x: '7x ≡ 3 (mod 12)' });
  const c3 = await H.set({ x: 'x ≡ 3 (mod 6)\nx ≡ 5 (mod 8)' });
  const c4 = await H.set({ x: 'x ≡ 1 (mod 6)\nx ≡ 2 (mod 4)' });
  check('NT02', 'CRT 57 mod 180 (every x tried); 9 mod 12; 21 mod 24; no solution', c1.ansV === 'x ≡ 57 (mod 180)' && /every x from 0 to 179/.test(c1.notes[0]) && c2.ansV === 'x ≡ 9 (mod 12)' && c3.ansV === 'x ≡ 21 (mod 24)' && c4.ansV === 'No solution' && /no x from 0 to 11/.test(c4.notes[0]), [c1.ans, c1.notes, c2.ansV, c3.ansV, c4]);
  await H.mode('gcd');
  const g1 = await H.set({ a: '252', b: '198' });
  const g2 = await H.set({ a: '23', b: '4500' });
  const g3 = await H.set({ a: '2^89 - 1', b: '2^61 - 1' });
  check('NT03', 'gcd 18 (s 4, t −5), table to 0, lcm 2772; 23⁻¹ mod 4500 = 587; gcd of Mersenne numbers 1 (engine)',
    sp(g1.ans) === 'gcd = 18 (s = 4, t = −5)' && g1.rows.length === 7 && g1.rows[6][1] === '0' && /lcm = 2772/.test(g1.notes[0]) && /23⁻¹ mod 4500 = 587/.test(g2.notes[0]) && g3.ansV === 'gcd = 1' && /Checked by the engine/.test(g3.notes[0]), [g1.ans, g1.rows, g1.notes, g2.notes, g3.ansV, g3.notes]);
  await H.mode('prime');
  const p1 = await H.set({ n: '360' });
  const p2 = await H.set({ n: '1000003' });
  const p3 = await H.set({ n: '2^61 - 1' });
  const p4 = await H.set({ n: '2^67 - 1' });
  const p5 = await H.set({ n: '2^128 + 1' });
  check('NT04', 'primes: 360 = 2³ × 3² × 5 (τ 24, σ 1170, φ 96, engine); 1000003 prime; 2^61 − 1 prime; 2^67 − 1 = 193707721 × 761838257287; 2^128 + 1 not factored in time',
    p1.ansV === '360 = 2³ × 3² × 5' && /τ = 24, σ = 1170, φ = 96/.test(p1.notes[0]) && /isprime, factor/.test(p1.notes[0]) && dg(p2.ansV) === '1000003 is prime' && dg(p3.ansV) === '2305843009213693951 is prime' &&
    dg(p4.ansV) === '147573952589676412927 = 193707721 × 761838257287' && / is composite$/.test(p5.ansV) && /Not fully factored/.test(p5.notes[0]), [p1.ansV, p1.notes, p2.ansV, p3.ansV, p4.ansV, p4.notes, p5.ansV, p5.notes]);
  await H.mode('sieve');
  const s1 = await H.set({ n: '100' });
  const cells = [await dom('.it-sv-c'), await dom('.it-sv-c.p')];
  const s2 = await H.set({ n: '10000000' });
  check('NT05', 'π(100) = 25, 100 cells, 25 lit; π(10⁷) = 664 579', sp(s1.ansV) === 'π(100) = 25 primes' && JSON.stringify(cells) === '[100,25]' && dg(s2.ansV) === 'π(10000000) = 664579 primes', [s1.ans, cells, s2.ans]);
  await H.mode('pow');
  const w1 = await H.set({ a: '2', e: '1104', n: '1105' });
  const w2 = await H.set({ a: '3', e: '200', n: '1000' });
  const w3 = await H.set({ a: '2', e: '2^127 - 2', n: '2^127 - 1' });
  check('NT06', 'power: 2^1104 mod 1105 = 1, pseudoprime said, 11 steps; 3^200 mod 1000 = 1 (engine); Fermat for 2^127 − 1',
    w1.ansV === '2^1104 mod 1105 = 1' && /pseudoprime/.test(w1.notes[0]) && w1.rows.length === 12 && w2.ansV === '3^200 mod 1000 = 1' && /Checked by the engine/.test(w2.notes[0]) && / = 1$/.test(w3.ansV) && /Fermat: 2\^\(n−1\) ≡ 1 and n is prime/.test(w3.notes[0]), [w1.ansV, w1.notes, w1.rows.length, w2.ansV, w2.notes, w3.ansV, w3.notes]);
  await H.mode('rsa');
  const r1 = await H.set({ p: '101', q: '113', e: '3', m: '4242' });
  const r2 = await H.set({ p: '1009', q: '1013', e: '65537', m: 'Hi!' });
  const r3 = await H.set({ p: '101', q: '113', e: '5', m: '7' });
  check('NT07', 'RSA: n 11413, φ 11200, d 7467, c 303 and back; "Hi!" → 92944 … and back; e = 5 said',
    dg(r1.ansV) === 'Public key (n, e) = (11413, 3); private d = 7467' && r1.steps.some((s) => /φ\(n\) = \(101 − 1\)\(113 − 1\) = 11,200/.test(sp(s))) && JSON.stringify(r1.rows[1].map(dg)) === JSON.stringify(['4242', '303', '4242 ✓']) &&
    dg(r2.rows[1][1]) === '92944' && r2.rows.slice(1).every((r) => / ✓$/.test(r[2])) && /Decrypted back/.test(r2.notes[0]) && /gcd\(e, φ\(n\)\) = 5/.test(r3.msg), [r1.ansV, r1.steps, r1.rows, r2.rows, r3.msg]);
  await H.mode('dh');
  const d1 = await H.set({ p: '1019', g: '2', a: '77', b: '205' });
  const d2 = await H.set({ p: '1019', g: '4', a: '77', b: '205' });
  const d3 = await H.set({ p: '2^127 - 1', g: '43', a: '123456789', b: '987654321' });
  check('NT08', 'DH: 553, 558, K 955, primitive root; g = 4 order 509; 2^127 − 1 with 43 → K (Python)',
    sp(d1.ans) === 'Shared key K = 955 (the same on both sides)' && /= 553$/.test(d1.steps[0]) && /= 558$/.test(d1.steps[1]) && /primitive root mod 1019/.test(d1.notes[0]) && /order of g = 4 is 509/.test(d2.notes[0]) && dg(d3.ansV) === 'Shared key K = 152639732449398504967895849828116799173',
    [d1.ans, d1.steps, d1.notes, d2.notes, d3.ansV]);
  await H.mode('hash');
  const h1 = await H.set({ a: 'QCalc', b: 'QCald', bits: '32', k: '50000' });
  const hex = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelector('.it-form:not([hidden]) .it-mono').textContent; });
  check('NT09', 'SHA-256 of QCalc (hashlib), 124 bits differ; birthday ≈ 25.25 %, ≈ 77 160',
    sp(h1.ansV) === '124 of 256 bits differ' && hex.startsWith('17679f71fddbe1b050b472af8fdf8b08e89783cb790034fb956f04e00121feb8') && /P ≈ 25\.25 %; 50 % at about 77,160 items/.test(sp(h1.notes[0])), [h1.ans, hex, h1.notes]);
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('ntheory');
  const wd = [];
  for (const m of ['mod', 'cong', 'gcd', 'prime', 'sieve', 'pow', 'rsa', 'dh', 'hash']) { await G.mode(m); await sleep(300); wd.push([m, await G.wide()]); }
  check('NT10', 'German, 360 px, dark, text 200 %: nothing wider; no page errors', wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [wd.filter(([m, w]) => w.bad.length || w.sw > w.W + 1), C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
