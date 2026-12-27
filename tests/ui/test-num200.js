// QCalc 2.0.0 (group 3, item 12): number representation and errors (it-num.js, free)
//   NR01 bases: 0.1 → base 2 is 0.0(0011) (recurring, 4 digits), the steps multiply by 2 (0.1 × 2 = 0 + 0.2 …) and say the digits recur; 1A.8₁₆ = 26.5
//        by the places; 255 → FF; 0.(3) → base 3 = 0.1; ZZ₃₆ = 1295; 40 random numbers p/q into random bases agree with Python's Fraction
//   NR02 complements: −5 in 8 bits = 1111 1011 (steps: 0000 0101, turned over 1111 1010, + 1); −128 = 1000 0000; 200 in 8 bits is out of the range
//        (overflow said, the bits kept read as −56); 0b10000000 read as 128 / −128 / −127 / −0
//   NR03 IEEE 754: 0.1 single = 0x3DCCCCCD with the error 1/671088640 ≈ 1.490116119 × 10^−9; −118.625 single = 0xC2ED4000 exactly; double 0.1 =
//        0x3FB999999999999A; 0x00000001 is the smallest subnormal; inf = 0x7F800000; nan = 0x7FC00000; −0 = 0x80000000; half 0x3C00 = 1;
//        30 random decimals in double and single agree with Python's struct
//   NR04 zoned and packed: −123 → F1 F2 D3 and 12 3D; F1 F2 D3 → −123; 00 12 5D (packed) → −125; 4096 → 04 09 6C
//   NR05 the errors of floating point: √1000001 − √1000000: exact ≈ 0.000499999875, double 0.000499999875046…, cancellation said; 1e16 + 1 − 1e16:
//        double 0, loss of information said; 1e308 × 10: overflow; 1 + 1 + 1/2 + 1/6 + 1/24: the truncation error ≈ 0.009948495126; 4 digits:
//        rounded 2.709, cut 2.707
//   NR06 absolute and relative error: π ≈ 3.14 → ≈ 0.00159265359 and ≈ 0.0005069573829 (≈ 0.05069573829%) (the engine)
//   NR07 what is wrong says why: base 37, “G” in base 16, 300 bits, 33 bytes; nothing breaks
//   NR08 German (decimal comma): 0,1 is read; the error with a comma; 360 px, dark, text 200%: nothing wider than the screen; Keep in the history
//        makes a line with the tool's mark that opens the tool again with the same input
//   NR--  no page errors
// Usage: node test-num200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { execFileSync } = require('child_process');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
const py = (code) => execFileSync('python3', ['-c', code], { encoding: 'utf8' });
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  await H.openTool('numrep');
  // NR01
  let s = await H.mode('base');
  s = await H.set({ x: '0.1', from: '10', to: '2' });
  const a1 = s;
  const b2 = await H.set({ x: '1A.8', from: '16', to: '10' });
  const b3 = await H.set({ x: '255', from: '10', to: '16' });
  const b4 = await H.set({ x: '0.(3)', from: '10', to: '3' });
  const b5 = await H.set({ x: 'ZZ', from: '36', to: '10' });
  check('NR01a', '0.1 → base 2: 0.0(0011), recurring 4 digits, steps × 2; 1A.8₁₆ = 26.5 by the places; 255 → FF; 0.(3) → 0.1₃; ZZ₃₆ = 1295',
    /^0\.0\(0011\)₍₂₎/.test(sp(a1.ansV)) && a1.notes.some((n) => /Recurring \(4 digits/.test(n)) && a1.steps.some((x) => /^0\.1 × 2 = 0 \+ 0\.2/.test(x)) && a1.steps.some((x) => /recur/.test(x)) &&
    b2.ansV === '26.5' && b2.steps.some((x) => /1×16\^1 \+ 10×16 \+ 8×16\^−1|1×16\^1 \+ 10×16 \+ 8×16\^−1/.test(x) || /By the places/.test(x)) && sp(b3.ansV) === 'FF₍₁₆₎' && sp(b4.ansV) === '0.1₍₃₎' && b5.ansV === '1295', [a1, b2.ansV, b2.steps, b3.ansV, b4.ansV, b5.ansV]);
  // random fractions against Python
  const cases = JSON.parse(py(`
import random, json
from fractions import Fraction as F
random.seed(12)
D='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
out=[]
for i in range(40):
    b=random.randint(2,36); q=random.choice([1,2,3,4,5,7,8,10,12,16,25,49,100,128]); p=random.randint(0,10**6)
    x=F(p,q)
    ip=x.numerator//x.denominator; r=x-ip
    w=''
    n=ip
    while True:
        w=D[n%b]+w; n//=b
        if n==0: break
    seen={}; fr=''; start=-1
    while r!=0:
        if r in seen: start=seen[r]; break
        seen[r]=len(fr); r*=b; d=r.numerator//r.denominator; fr+=D[d]; r-=d
    if start<0: t=w+('.'+fr if fr else '')
    else: t=w+'.'+fr[:start]+'('+fr[start:]+')'
    # the input in base 10 as a decimal when it ends, else skip
    dec=str(p/q) if q in (1,2,4,5,8,10,16,25,100,128) else None
    if dec is None: continue
    from decimal import Decimal, getcontext
    getcontext().prec=60
    dec=format(Decimal(p)/Decimal(q),'f')
    out.append([dec,b,t])
print(json.dumps(out))`));
  let agree = 0, bad = [];
  for (const [dec, b, want] of cases) {
    const r = await H.set({ x: dec, from: '10', to: String(b) });
    const got = sp(r.ansV).replace(/₍[₀-₉]+₎$/, '');
    if (got === want) agree++; else bad.push([dec, b, want, got]);
  }
  check('NR01b', cases.length + ' random numbers into random bases agree with Python’s Fraction (recurring parts too)', agree === cases.length && cases.length >= 20, bad.slice(0, 4));
  // NR02
  await H.mode('compl');
  const c1 = await H.set({ x: '-5', n: '8' });
  const c2 = await H.set({ x: '-128', n: '8' });
  const c3 = await H.set({ x: '200', n: '8' });
  const c4 = await H.set({ x: '0b10000000', n: '8' });
  const rowv = (s, re) => (s.rows.find((r) => re.test(r[0])) || [])[1];
  check('NR02', 'complements: −5 → 1111 1011 (0000 0101, 1111 1010, + 1); −128 → 1000 0000; 200 overflows (−56 kept); 0b10000000 = 128 / −128 / −127 / −0',
    sp(c1.ansV) === '11111011' && c1.steps.some((x) => /0000 0101/.test(x)) && c1.steps.some((x) => /1111 1010/.test(x)) && c1.steps.some((x) => /Add 1.*1111 1011/.test(x)) &&
    sp(c2.ansV) === '10000000' && c3.notes.some((n) => /overflow/.test(n) && /−56/.test(n)) &&
    c4.ansV === '−128' && rowv(c4, /Unsigned/) === '128' && rowv(c4, /^1’s/) === '−127' && rowv(c4, /Sign and/) === '−0', [c1, c3.notes, c4.rows]);
  // NR03
  await H.mode('ieee');
  const i1 = await H.set({ x: '0.1', f: 'single' });
  const i2 = await H.set({ x: '-118.625', f: 'single' });
  const i3 = await H.set({ x: '0.1', f: 'double' });
  const i4 = await H.set({ x: '0x00000001', f: 'single' });
  const i5 = await H.set({ x: 'inf', f: 'single' });
  const i6 = await H.set({ x: 'nan', f: 'single' });
  const i7 = await H.set({ x: '-0', f: 'single' });
  const i8 = await H.set({ x: '0x3C00', f: 'half' });
  check('NR03a', 'IEEE: 0.1 single 0x3DCCCCCD, error ≈ 1.490116119 × 10^−9; −118.625 = 0xC2ED4000 exact; double 0.1 = 0x3FB999999999999A; 0x00000001 subnormal; inf 0x7F800000; nan 0x7FC00000; −0 0x80000000; half 0x3C00 = 1',
    /0x3DCCCCCD/.test(i1.ans) && /^≈1\.490116119×10\^−9$/.test(sp(rowv(i1, /^Error/) || '')) && /0x3DCCCCCD/.test(i1.last.answer) &&
    /0xC2ED4000/.test(i2.ans) && /0 \(exact\)/.test(rowv(i2, /^Error/) || '') && /0x3FB999999999999A/.test(i3.ans), [i1.rows, i2.rows, i3.ans]);
  check('NR03b', 'special values: 0x00000001 subnormal (kept ≈ 1.4 × 10^−45 as all its digits), inf, nan, −0, half 1',
    rowv(i4, /Kind/) === 'subnormal' && /^0\.0{44}14012984643/.test(rowv(i4, /Stored value/) || '') && /0x7F800000/.test(i5.ans) && rowv(i5, /Kind/) === 'infinity' &&
    /0x7FC00000/.test(i6.ans) && /NaN/.test(rowv(i6, /Kind/)) && /0x80000000/.test(i7.ans) && rowv(i7, /Stored value/) === '−0' && rowv(i8, /Stored value/) === '1', [i4.rows, i5.ans, i6.ans, i7.rows, i8.rows]);
  const rnd = JSON.parse(py(`
import random, json, struct
random.seed(7)
out=[]
for i in range(30):
    t=('-' if random.random()<0.3 else '')+str(round(random.uniform(0,10),random.randint(0,12)))+'e'+str(random.randint(-30,30))
    d=struct.unpack('>Q',struct.pack('>d',float(t)))[0]; s=struct.unpack('>I',struct.pack('>f',float(t)))[0]
    out.append([t,'0x%016X'%d,'0x%08X'%s])
print(json.dumps(out))`));
  let okI = 0; const badI = [];
  for (const [t, d, sg] of rnd) {
    const r1 = await H.set({ x: t, f: 'double' });
    const r2 = await H.set({ x: t, f: 'single' });
    if (r1.ans.indexOf(d) >= 0 && r2.ans.indexOf(sg) >= 0) okI++; else badI.push([t, d, sg, r1.ans, r2.ans]);
  }
  check('NR03c', '30 random decimals in double and single agree with Python’s struct', okI === rnd.length, badI.slice(0, 3));
  // NR04
  await H.mode('zoned');
  const z1 = await H.set({ x: '-123', sg: 'yes', k: 'zoned' });
  const z2 = await H.set({ x: 'F1 F2 D3', k: 'zoned' });
  const z3 = await H.set({ x: '00 12 5D', k: 'packed' });
  const z4 = await H.set({ x: '4096', sg: 'yes', k: 'packed' });
  check('NR04', 'zoned and packed: −123 → F1 F2 D3 / 12 3D; F1 F2 D3 → −123; 00 12 5D → −125; 4096 → 04 09 6C',
    z1.ansV === 'F1 F2 D3' && rowv(z1, /Packed/) === '12 3D' && z2.ansV === '−123' && z3.ansV === '−125' && z4.ansV === '04 09 6C', [z1, z2.ansV, z3.ansV, z4.ansV]);
  // NR05
  await H.mode('err');
  const e1 = await H.set({ x: 'sqrt(1000001) - sqrt(1000000)', k: '4' });
  const e2 = await H.set({ x: '1e16 + 1 - 1e16' });
  const e3 = await H.set({ x: '1e308 * 10' });
  const e4 = await H.set({ x: '1 + 1 + 1/2 + 1/6 + 1/24' });
  check('NR05', 'errors: cancellation (exact ≈ 0.000499999875, double 0.0004999998750463419); loss of information (double 0); overflow (∞); truncation ≈ 0.009948495126; 4 digits 2.709 / 2.707',
    /^≈0\.000499999875/.test(sp(e1.ansV)) && sp(rowv(e1, /^Double/)) === '0.0004999998750463419' && e1.notes.some((n) => /Cancellation/.test(n)) &&
    rowv(e2, /^Double/) === '0' && e2.notes.some((n) => /Loss of information/.test(n)) && rowv(e3, /^Double/) === '+∞' && sp(rowv(e3, /^Exact/)) === '1×10^309' && e3.notes.some((n) => /Overflow/.test(n)) &&
    /^≈0\.009948495126/.test(sp(rowv(e4, /Truncation/) || '')) && rowv(e4, /digits, rounded/) === '2.709' && rowv(e4, /digits, truncated/) === '2.707', [e1.rows, e1.notes, e2.notes, e3.rows, e4.rows]);
  // NR06
  await H.mode('abs');
  const r6 = await H.set({ t: 'pi', a: '3.14' });
  check('NR06', 'absolute and relative error of 3.14 for π: ≈ 0.00159265359, relative ≈ 0.0005069573829 (≈ 0.05069573829%) (the engine)',
    /^≈0\.00159265359/.test(sp(r6.ansV)) && /relative≈0\.0005069573829\(0\.05069573829%\)/.test(sp(r6.ans)), r6);
  // NR07
  await H.mode('base');
  const w1 = await H.set({ x: '10', from: '37', to: '2' });
  const w2 = await H.set({ x: 'G', from: '16', to: '2' });
  await H.mode('compl');
  const w3 = await H.set({ x: '5', n: '300' });
  await H.mode('zoned');
  const w4 = await H.set({ x: 'F1'.repeat(33), k: 'zoned' });
  check('NR07', 'what is wrong says why: base 37, G in base 16, 300 bits, 33 bytes',
    /2 to 36/.test(w1.msg) && /“G” is not a digit of base 16/.test(w2.msg) && /at most 256/.test(w3.msg) && /up to 32 bytes/.test(w4.msg), [w1.msg, w2.msg, w3.msg, w4.msg]);
  // NR08: German, 360 px, dark, text 200%
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('numrep');
  await G.mode('ieee');
  const g1 = await G.set({ x: '0,1', f: 'single' });
  const wd = await G.wide();
  // keep in the history and open it again
  await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-abtn'))[1].click(); });
  await sleep(500);
  const line = await G.page.evaluate(() => { const h = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); return h ? h.textContent : ''; });
  // a tap on it opens the tool with the same input (the mode and the number)
  await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = p.querySelector('.it-form[data-mode="ieee"] .it-in[data-k="x"]'); f.value = '7'; f.dispatchEvent(new Event('input', { bubbles: true })); });
  await sleep(600);
  await G.page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); const r = it.querySelector('.h-res'); const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); });
  await sleep(1500);
  const back = await G.state();
  check('NR08', 'German: 0,1 read (0x3DCCCCCD, error ≈ 1,490116119 × 10^-9); 360 px dark 200%: nothing wider; Keep in the history makes a line that opens the tool again with 0,1',
    /0x3DCCCCCD/.test(g1.ans) && g1.rows.some((r) => /^≈1,490116119×10\^−9$/.test(sp(r[1] || ''))) && !wd.bad.length && wd.sw <= wd.W + 1 && /0x3DCCCCCD/.test(line) && /0x3DCCCCCD/.test(back.ans), [g1.rows, wd, line, back.ans]);
  check('NR--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
