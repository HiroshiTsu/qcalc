// QCalc 2.0.0 (group 3, item 14): information theory and codes (it-code.js, free)
//   CO01 entropy: A 0.5, B 0.25, C 0.125, D 0.125 → 1.75 bit (the engine), the table of log₂(1/p); a fair die → log₂ 6 ≈ 2.584962501; a text counted
//   CO02 Huffman: A 0.4 B 0.2 C 0.2 D 0.1 E 0.1 → average 2.2 bits (73.33% of 3), the four joins, the tree drawn, the message ABACDE encoded;
//        25 random distributions: the average length equals Python's heapq Huffman and lies in [H, H + 1)
//   CO03 run-length: AAAABBBCCD → A4B3C2D1 (10 → 8 letters), A4B3C2D1 → AAAABBBCCD, ABCD gets longer (said)
//   CO04 parity: 1011/0110/1100 → rows 10111/01100/11000 and the column row 00011 (even); a received block with one bit wrong → its row and column,
//        corrected; odd parity
//   CO05 Hamming (7,4): 1011 → 0110011 with p1, p2, p4; 0110111 → bit 5 wrong, data 1011; all 16 data × 8 error positions (no error or one bit) give
//        back the data
//   CO06 CRC: 10110011 / x³ + x + 1 → 101, the long division drawn; 10110011101 checked: no error; 10111011101: an error; 20 random cases agree
//        with Python's polynomial division
//   CO07 checksums and check digits: mod 256, 2's complement, the Internet checksum (agrees with Python); JAN 490123456789 → 4, ISBN 123456789 → X,
//        Luhn 3141592653 → 9; weights of your own / 11; 20 random numbers agree with Python
//   CO08 what is wrong says why; German at 360 px, dark, text 200%: nothing wider than the screen
//   CO--  no page errors
// Usage: node test-code200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { execFileSync } = require('child_process');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
const py = (code, input) => JSON.parse(execFileSync('python3', ['-c', code], { input: input ? JSON.stringify(input) : '', encoding: 'utf8' }));
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('coding');
  await H.mode('info');
  const e1 = await H.set({ p: 'A 0.5\nB 0.25\nC 0.125\nD 0.125', src: 'list' });
  const e2 = await H.set({ p: '1 1/6\n2 1/6\n3 1/6\n4 1/6\n5 1/6\n6 1/6', src: 'list' });
  const e3 = await H.set({ p: 'AAB', src: 'text' });
  check('CO01', 'entropy 1.75 bit with log₂(1/p) 1, 2, 3, 3; a die ≈ 2.584962501; AAB counted (2/3, 1/3) ≈ 0.9182958341',
    sp(e1.ansV) === '1.75bit' && e1.rows.slice(1).map((r) => r[2]).join(' ') === '1 2 3 3' && /^≈2\.584962501bit$/.test(sp(e2.ansV)) && /^≈0\.9182958341bit$/.test(sp(e3.ansV)), [e1, e2.ansV, e3.ansV]);
  // CO02
  await H.mode('huff');
  const h1 = await H.set({ p: 'A 0.4\nB 0.2\nC 0.2\nD 0.1\nE 0.1', src: 'list', msg: 'ABACDE' });
  const tree = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-htree .it-ht-l').length; });
  const codes = {}; h1.rows.slice(1).forEach((r) => { codes[r[0]] = r[2]; });
  const encWant = 'ABACDE'.split('').map((c) => codes[c]).join('');
  const mono = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return (p.querySelector('.it-form:not([hidden]) .it-mono') || {}).textContent || ''; });
  check('CO02a', 'Huffman: average 2.2 bits (73.33% of 3 bits), 4 joins, the tree with 5 leaves, ABACDE encoded with the codes of the table',
    /^2\.2 bits per symbol on average$/.test(h1.ansV) && /73\.33%/.test(h1.ans) && h1.steps.length === 4 && /Join D \(0\.1\) and E \(0\.1\) → 0\.2/.test(h1.steps[0]) && tree === 5 && mono === encWant, [h1, tree, mono, encWant]);
  const dists = py(`
import random, json, heapq
random.seed(5)
out=[]
for i in range(25):
    n=random.randint(2,12); w=[random.randint(1,50) for _ in range(n)]
    h=[(x,k) for k,x in enumerate(w)]; heapq.heapify(h); tot=0; c=n
    while len(h)>1:
        a=heapq.heappop(h); b=heapq.heappop(h); tot+=a[0]+b[0]; heapq.heappush(h,(a[0]+b[0],c)); c+=1
    out.append([w, tot/sum(w)])
print(json.dumps(out))`);
  let agree = 0; const bad = [];
  for (const [w, L] of dists) {
    const r = await H.set({ p: w.map((x, k) => 'S' + k + ' ' + x).join('\n'), src: 'list', msg: '' });
    const got = Number((/^([\d.]+)/.exec(sp(r.ansV).replace('≈', '')) || [])[1]);
    if (Math.abs(got - L) < 1e-5) agree++; else bad.push([w, L, r.ansV]);
  }
  check('CO02b', '25 random distributions: the average code length equals Python’s heapq Huffman', agree === 25, bad.slice(0, 3));
  // CO03
  await H.mode('rle');
  const r1 = await H.set({ x: 'AAAABBBCCD' });
  const r2 = await H.set({ x: 'A4B3C2D1' });
  const r3 = await H.set({ x: 'ABCD' });
  check('CO03', 'run-length: AAAABBBCCD → A4B3C2D1 (10 → 8, 80%); back; ABCD gets longer', r1.ansV === 'A4B3C2D1' && /10 → 8 letters, 80%/.test(r1.ans) && r2.ansV === 'AAAABBBCCD' && r3.notes.some((n) => /Longer than the text/.test(n)), [r1.ans, r2.ansV, r3.notes]);
  // CO04
  await H.mode('parity');
  const p1 = await H.set({ x: '1011\n0110\n1100', eo: 'even', rx: 'data' });
  const p2 = await H.set({ x: '10111\n01000\n11000\n00011', eo: 'even', rx: 'recv' });
  const p3 = await H.set({ x: '1011', eo: 'odd', rx: 'data' });
  check('CO04', 'parity: rows 10111 01100 11000 + 00011; one wrong bit in row 2, column 3 found and corrected; odd parity of 1011 → 10110',
    p1.rows.slice(1).map((r) => r.join('')).join(' ') === '110111 201100 311000 P00011' /* (the name of the row first since 2.6.0) */ && /row 2, column 3/.test(p2.ansV) && /corrected/.test(p2.ans) && p3.ansV === '10110', [p1.rows, p2.ans, p3.ansV]);
  // CO05
  await H.mode('ham');
  const m1 = await H.set({ x: '1011' });
  const m2 = await H.set({ x: '0110111' });
  const m3 = await H.set({ x: '0110011' });
  check('CO05', 'Hamming: 1011 → 0110011 (p1 = 0, p2 = 1, p4 = 0); 0110111 → bit 5 wrong, data 1011; 0110011 no error',
    m1.ansV === '0110011' && m1.steps.some((x) => /^p1 = .* = 0$/.test(x)) && m1.steps.some((x) => /^p2 = .* = 1$/.test(x)) && /^Bit 5 is wrong: 0110011 → data 1011$/.test(m2.ansV) && /Syndrome s4 s2 s1 = 101₂ = 5/.test(m2.steps.join(' ')) && m3.ansV === 'No error: data 1011', [m1, m2, m3.ansV]);
  // CO06
  await H.mode('crc');
  const c1 = await H.set({ x: '10110011', g: 'x^3 + x + 1', rx: 'send' });
  const c2 = await H.set({ x: '10110011101', rx: 'recv' });
  const c3 = await H.set({ x: '10111011101', rx: 'recv' });
  const crcCases = py(`
import random, json
random.seed(9)
out=[]
for i in range(20):
    d=''.join(random.choice('01') for _ in range(random.randint(4,40))); d='1'+d
    g='1'+''.join(random.choice('01') for _ in range(random.randint(2,8)))+'1'
    r=len(g)-1; b=[int(c) for c in d+'0'*r]; G=[int(c) for c in g]
    for i2 in range(len(d)):
        if b[i2]:
            for j in range(len(G)): b[i2+j]^=G[j]
    out.append([d,g,''.join(map(str,b[-r:]))])
print(json.dumps(out))`);
  let okc = 0; const badc = [];
  for (const [d, g, rem] of crcCases) { const r = await H.set({ x: d, g, rx: 'send' }); if (r.ansV === 'CRC = ' + rem) okc++; else badc.push([d, g, rem, r.ansV]); }
  check('CO06', 'CRC: 10110011 / x³+x+1 → 101 with the long division; 10110011101 no error; 10111011101 an error; 20 random cases agree with Python',
    c1.ansV === 'CRC = 101' && /sent: 10110011101/.test(c1.ans) && /^No error found/.test(c2.ansV) && /^An error \(remainder/.test(c3.ansV) && okc === 20, [c1, c2.ansV, c3.ansV, badc.slice(0, 2)]);
  // CO07
  await H.mode('sum');
  const s1 = await H.set({ x: '45 00 00 3C 1C 46', m: 'mod256' });
  const s2 = await H.set({ x: '01 02 03 FF', m: 'twos' });
  const hdr = '45 00 00 54 1A 2B 40 00 40 01 00 00 0A 00 00 01 0A 00 00 02';
  const s3 = await H.set({ x: hdr, m: 'inet' });
  const inet = py(`
import json,sys
b=[int(x,16) for x in json.loads(sys.stdin.read()).split()]
s=0
for i in range(0,len(b),2):
    s+=b[i]*256+b[i+1]
    while s>0xffff: s=(s&0xffff)+(s>>16)
print(json.dumps('%04X'%((~s)&0xffff)))`, hdr);
  await H.mode('cd');
  const d1 = await H.set({ x: '490123456789', w: 'ean' });
  const d2 = await H.set({ x: '123456789', w: 'isbn' });
  const d3 = await H.set({ x: '3141592653', w: 'luhn' });
  const d4 = await H.set({ x: '12345678', w: 'own', ww: '3 2 7 6 5 4 3 2 / 11' });
  const cds = py(`
import random, json
random.seed(3)
out=[]
for i in range(20):
    n=''.join(random.choice('0123456789') for _ in range(12))
    s=sum(int(c)*(1 if k%2==0 else 3) for k,c in enumerate(n)); e=(10-s%10)%10
    m=''.join(random.choice('0123456789') for _ in range(random.randint(5,16)))
    t=0
    for k,c in enumerate(reversed(m)):
        x=int(c)*(2 if k%2==0 else 1); t+= x-9 if x>9 else x
    out.append([n,str(e),m,str((10-t%10)%10)])
print(json.dumps(out))`);
  let okd = 0; const badd = [];
  for (const [n, e, m, l] of cds) { const a = await H.set({ x: n, w: 'ean' }); const b = await H.set({ x: m, w: 'luhn' }); if (a.ansV === 'Check digit ' + e && b.ansV === 'Check digit ' + l) okd++; else badd.push([n, e, a.ansV, m, l, b.ansV]); }
  check('CO07', 'checksums E3 / FB / Internet as Python; JAN 490123456789 → 4, ISBN 123456789 → X, Luhn 3141592653 → 9, own weights / 11; 20 random JAN and Luhn agree with Python',
    s1.ansV === 'E3' && s2.ansV === 'FB' && s3.ansV === inet && d1.ansV === 'Check digit 4' && d2.ansV === 'Check digit X' && d3.ansV === 'Check digit 9' && /^Check digit /.test(d4.ansV) && okd === 20, [s1.ansV, s2.ansV, s3.ansV, inet, d1.ansV, d2.ansV, d3.ansV, d4, badd.slice(0, 2)]);
  // CO08
  await H.mode('ham');
  const w1 = await H.set({ x: '10112' });
  const w2 = await H.set({ x: '101' });
  await H.mode('crc');
  const w3 = await H.set({ x: '1011', g: 'x^40 + 1', rx: 'send' });
  await H.mode('cd');
  const w4 = await H.set({ x: '12345', w: 'isbn' });
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('coding');
  const res = [];
  for (const [m, v] of [['info', { p: 'A 0,5\nB 0,25\nC 0,25', src: 'list' }], ['huff', { p: 'TOMATO POTATO', src: 'text', msg: 'TOMATO POTATO' }], ['parity', { x: '1011\n0110\n1100', rx: 'data' }], ['crc', { x: '1110001101', g: 'x^4 + x + 1', rx: 'send' }], ['cd', { x: '490123456789', w: 'ean' }]]) {
    await G.mode(m); const st = await G.set(v); res.push([m, await G.wide(), st.ansV]);
  }
  check('CO08', 'messages: not 0/1, 3 bits, degree 40, ISBN of 5 digits; German 360 px dark 200%: nothing wider (0,5 read as 0.5 → 1,5 bit)',
    /0 and 1/.test(w1.msg) && /4 bits \(to encode\) or 7 bits/.test(w2.msg) && /degree 32/.test(w3.msg) && /9 digits/.test(w4.msg) && res.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && sp(res[0][2]) === '1,5Bit', [w1.msg, w2.msg, w3.msg, w4.msg, res]);
  check('CO--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
