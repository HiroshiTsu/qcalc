// QCalc 2.0.0 (group 3, item 19): queues, reliability, performance and networks (it-sys.js, free); expected values from Python (Fraction, mpmath,
// ipaddress; computed when written)
//   SY01 M/M/1: 6/h and 6 min → Wq = 9 min, W = 15 min, ρ = 0.6, Lq 0.9, L 1.5; the interval 10 min and 8 min → Wq = 32 min, P(3) = 0.1024 exactly;
//        no units 0.5 and 1.6 → 6.4; ρ = 1 said; units on one side only said
//   SY02 Erlang: B(12, 10) ≈ 0.1197391884 (mpmath, and the engine's note), C ≈ 0.4493882243, Wq ≈ 40.44494 s for 3 min, c for 1 % = 18;
//        A from "120/h × 5 min" = 10, c for 0.5 % = 19
//   SY03 availability: 0.9 (0.8 | 0.8) 0.95 = 0.8208 (checked over 16 states, the diagram with 4 boxes); names 39461499/40000000; 2/3(0.9) = 0.972;
//        0.95 2/3(0.9 | 0.85 | 0.8) (0.99 | 0.97 0.98) = 0.8935083887 (Python over all states); A twice: (A B | C D) (A | E) = 0.921875, the block
//        formula 0.917717 said wrong; a missing device said
//   SY04 MTBF 980, MTTR 20 → 0.98, R(100) ≈ 0.9029926941 (mpmath), down 175.2 h a year; in series 1000/4000 → 20000/20301, MTBF 800 h; a record → 76/77
//   SY05 CPI 5 → MIPS 400, an instruction 2.5 ns, the program 2.5 s; CPI 2.5 at 500 MHz → 200; named mix → 400; ratios not adding up to 100 % said
//   SY06 cache 14 ns, two levels 3.1 ns, the hit rate for 15 ns = 0.9; disk 17 ms (track) and 20.5 ms (rate)
//   SY07 RAID 5 × 4 × 4 TB → 12 TB, availability 0.99940797; RAID 6 × 6 × 8 TB → 32 TB, 1562261071/1562500000; RAID 10 → 4 TB; RAID 5 with 2 disks said;
//        the drawing: one parity block on each disk
//   SY08 transfer 500 MB at 100 Mbps × 80 % → 50 s; 4 GiB at 1 Gbps → 34.359738368 s; utilization 80 % and 62.5 %; the link to M/M/1 → ρ 0.8, Wq 32 ms
//   SY09 IPv4: 24 random addresses and prefixes against Python's ipaddress (network, broadcast, hosts, first, last, mask); the mask form; inside or not
//   SY10 data: 4000 × 3000 × 24 bit = 36,000,000 B; 256 colours → 8 bits, 307,200 B; video 111,974,400 B; XGA 2,359,296 B = 2.25 MiB
//   SY11 German (decimal comma: 0,5 and 1,6 → Wq 6,4) at 360 px, dark, text 200 %: nothing wider; no page errors
// Usage: node test-sys200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
const num = (t) => { const m = /-?\d+(?:\.\d+)?(?:e-?\d+)?/i.exec(sp(t).replace(/−/g, '-').replace(/,(?=\d{3})/g, '')); return m ? Number(m[0]) : NaN; };
const close = (x, w, tol) => Math.abs(x - w) <= tol;
const IPC = [["22.61.102.201", 22, "22.61.100.0", "22.61.103.255", 1022, "22.61.100.1", "22.61.103.254", "255.255.252.0"], ["148.75.133.55", 16, "148.75.0.0", "148.75.255.255", 65534, "148.75.0.1", "148.75.255.254", "255.255.0.0"], ["210.167.137.55", 20, "210.167.128.0", "210.167.143.255", 4094, "210.167.128.1", "210.167.143.254", "255.255.240.0"], ["159.11.103.36", 12, "159.0.0.0", "159.15.255.255", 1048574, "159.0.0.1", "159.15.255.254", "255.240.0.0"], ["58.233.198.37", 6, "56.0.0.0", "59.255.255.255", 67108862, "56.0.0.1", "59.255.255.254", "252.0.0.0"], ["212.8.50.216", 25, "212.8.50.128", "212.8.50.255", 126, "212.8.50.129", "212.8.50.254", "255.255.255.128"], ["225.153.81.208", 14, "225.152.0.0", "225.155.255.255", 262142, "225.152.0.1", "225.155.255.254", "255.252.0.0"], ["55.106.199.98", 8, "55.0.0.0", "55.255.255.255", 16777214, "55.0.0.1", "55.255.255.254", "255.0.0.0"], ["68.252.53.234", 0, "0.0.0.0", "255.255.255.255", 4294967294, "0.0.0.1", "255.255.255.254", "0.0.0.0"], ["232.245.61.245", 32, "232.245.61.245", "232.245.61.245", 1, "232.245.61.245", "232.245.61.245", "255.255.255.255"], ["252.188.219.93", 0, "0.0.0.0", "255.255.255.255", 4294967294, "0.0.0.1", "255.255.255.254", "0.0.0.0"], ["125.46.13.238", 24, "125.46.13.0", "125.46.13.255", 254, "125.46.13.1", "125.46.13.254", "255.255.255.0"], ["231.58.134.65", 30, "231.58.134.64", "231.58.134.67", 2, "231.58.134.65", "231.58.134.66", "255.255.255.252"], ["145.230.206.150", 10, "145.192.0.0", "145.255.255.255", 4194302, "145.192.0.1", "145.255.255.254", "255.192.0.0"], ["236.224.154.157", 2, "192.0.0.0", "255.255.255.255", 1073741822, "192.0.0.1", "255.255.255.254", "192.0.0.0"], ["39.107.159.215", 6, "36.0.0.0", "39.255.255.255", 67108862, "36.0.0.1", "39.255.255.254", "252.0.0.0"], ["237.34.239.231", 1, "128.0.0.0", "255.255.255.255", 2147483646, "128.0.0.1", "255.255.255.254", "128.0.0.0"], ["89.223.140.38", 5, "88.0.0.0", "95.255.255.255", 134217726, "88.0.0.1", "95.255.255.254", "248.0.0.0"], ["64.87.220.146", 29, "64.87.220.144", "64.87.220.151", 6, "64.87.220.145", "64.87.220.150", "255.255.255.248"], ["57.103.240.34", 27, "57.103.240.32", "57.103.240.63", 30, "57.103.240.33", "57.103.240.62", "255.255.255.224"], ["78.4.196.148", 2, "64.0.0.0", "127.255.255.255", 1073741822, "64.0.0.1", "127.255.255.254", "192.0.0.0"], ["182.129.107.135", 32, "182.129.107.135", "182.129.107.135", 1, "182.129.107.135", "182.129.107.135", "255.255.255.255"], ["162.31.12.143", 13, "162.24.0.0", "162.31.255.255", 524286, "162.24.0.1", "162.31.255.254", "255.248.0.0"], ["32.100.150.238", 32, "32.100.150.238", "32.100.150.238", 1, "32.100.150.238", "32.100.150.238", "255.255.255.255"]];
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('sysperf');
  await H.mode('mm1');
  const q1 = await H.set({ lam: '6/h', ts: '6 min' });
  const q2 = await H.set({ lam: '10 min', ts: '8 min' });
  const q3 = await H.set({ lam: '0.5', ts: '1.6' });
  const q4 = await H.set({ lam: '10/h', ts: '6 min' });
  const q5 = await H.set({ lam: '6/h', ts: '6' });
  check('SY01', 'M/M/1: Wq 9 min, W 15 min, ρ 0.6, Lq 0.9, L 1.5; interval: 32 min, P(3) = 0.1024; 6.4 without units; ρ = 1 and one-sided units said',
    sp(q1.ans) === 'Wq = 9 min (W = 15 min, ρ = 0.6)' && /Lq = 0\.9, in the system L = 1\.5/.test(q1.notes[0]) && q2.ansV === 'Wq = 32 min' && q2.steps[0].includes('Ts ÷ the mean interval') && q2.rows.some((r) => r[0] === '3' && sp(r[1]) === '0.1024') &&
    q3.ansV === 'Wq = 6.4' && /ρ = 1 ≥ 1/.test(q4.msg) && /both with units/.test(q5.msg), [q1, q2.ansV, q2.rows, q3.ansV, q4.msg, q5.msg]);
  await H.mode('erl');
  const e1 = await H.set({ a: '10', c: '12', tgt: '1 %', ts: '3 min' });
  const e2 = await H.set({ a: '120/h × 5 min', c: '14', tgt: '0.5 %', ts: '5 min' });
  const en = e1.notes.join(' ');
  check('SY02', 'Erlang B(12, 10) ≈ 0.1197391884 (engine), C ≈ 0.44939, Wq ≈ 40.445 s, 18 lines for 1 %; A from 120/h × 5 min = 10, 19 lines for 0.5 %',
    close(num(e1.ansV.replace(/^B\s*[=≈]/, '')), 0.119739188444825, 1e-6) && /B\(c = 12, A = 10\) ≈ 0\.119/.test(e1.last.answer) && /The engine: B ≈ 0\.119 ?739 ?188 ?4/.test(en.replace(/[  ]/g, ' ')) && close(num(en.split('M/M/c):')[1]), 0.449388224298271, 1e-5) &&
    close(num(en.split('Wq')[1].replace(/^[^\d]+/, '')), 40.4449401868444, 1e-3) && /at most 1 %: 18/.test(en) && /A = 10 erl/.test(e2.ans) && close(num(e2.ansV.replace(/^B\s*[=≈]/, '')), 0.0568191433865209, 1e-6) && /at most 0\.5 %: 19/.test(e2.notes.join(' ')), [e1, e2.ans, e2.notes]);
  await H.mode('rel');
  const r1 = await H.set({ s: '0.9 (0.8 | 0.8) 0.95', vals: '' });
  const boxes = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-rel .it-rel-b').length; });
  const r2 = await H.set({ s: 'Web (AP1 | AP2) DB', vals: 'Web=0.99 AP1=0.95 AP2=0.95 DB=0.999' });
  const r3 = await H.set({ s: '2/3(0.9)', vals: '' });
  const r4 = await H.set({ s: '0.95 2/3(0.9 | 0.85 | 0.8) (0.99 | 0.97 0.98)', vals: '' });
  const r5 = await H.set({ s: '(A B | C D) (A | E)', vals: 'A=0.9 B=0.8 C=0.85 D=0.95 E=0.7' });
  const r6 = await H.set({ s: '0.9 (0.8 |', vals: '' });
  check('SY03', 'availability 0.8208 (16 states, 4 boxes); names 0.986537475; 2/3 0.972; mixed 0.8935083887; A twice 0.921875 (block formula 0.917717 wrong); missing device said',
    sp(r1.ansV) === 'Availability = 0.8208' && /all 16 states of the 4 devices/.test(r1.notes[0]) && boxes === 4 && sp(r2.ansV) === 'Availability = 0.986537475' && sp(r3.ansV) === 'Availability = 0.972' &&
    sp(r4.ansV) === 'Availability = 0.8935083887' && /all 128 states/.test(r4.notes[0]) && sp(r5.ansV) === 'Availability = 0.921875' && /would give 0\.917717/.test(sp(r5.notes[0])) && /Sum = 0\.921875/.test(sp(r5.steps.join('|'))) && /device is missing/.test(r6.msg),
    [r1.ansV, r1.notes, boxes, r2.ansV, r3.ansV, r4.ansV, r4.notes, r5.ansV, r5.notes, r6.msg]);
  await H.mode('mtbf');
  const m1 = await H.set({ mtbf: '980', mttr: '20', t: '100', log: '' });
  const m2 = await H.set({ mtbf: '1000 4000', mttr: '10 20', t: '', log: '' });
  const m3 = await H.set({ log: '400 6\n310 4\n520 8\n290 2' });
  check('SY04', 'A = 0.98, R(100) ≈ 0.9029926941, 175.2 h down; series ≈ 0.98517314418, MTBF 800 h; record 76/77 ≈ 0.987012987',
    sp(m1.ansV) === 'Availability = 0.98' && /R\(t\) ≈ 0\.902 ?992 ?694 ?1/.test(m1.notes[0].replace(/[  ]/g, ' ')) && /Down 175\.2 h/.test(m1.notes[0]) && close(num(m2.ansV.split(/[=≈]/)[1]), 20000 / 20301, 1e-10) && /series: 800 h/.test(m2.notes[0]) && close(num(m3.ansV.split(/[=≈]/)[1]), 76 / 77, 1e-10),
    [m1.ansV, m1.notes, m2.ansV, m2.notes, m3.ansV]);
  await H.mode('cpu');
  const c1 = await H.set({ f: '2 GHz', mix: '40 % 4\n30 % 6\n20 % 5\n10 % 6', n: '1e9' });
  const c2 = await H.set({ f: '500 MHz', mix: '2.5', n: '' });
  const c3 = await H.set({ f: '1.2 GHz', mix: 'load 0.2 5\nstore 0.1 4\nALU 0.5 2\nbranch 0.2 3', n: '' });
  const c4 = await H.set({ f: '1 GHz', mix: '40 % 4\n30 % 6', n: '' });
  check('SY05', 'CPI 5 → MIPS 400, 2.5 ns, 2.5 s; CPI 2.5 at 500 MHz → 200; named → 400 (CPI 3); 70 % said',
    sp(c1.ans) === 'MIPS = 400 (CPI = 5, an instruction 2.5 ns)' && /= 2\.5 s/.test(c1.notes[0]) && c2.ansV === 'MIPS = 200' && sp(c3.ans) === 'MIPS = 400 (CPI = 3, an instruction 2.5 ns)' && c3.rows.length === 6 && /add up to 70 %/.test(c4.msg), [c1.ans, c1.notes, c2.ansV, c3.ans, c4.msg]);
  await H.mode('cache');
  const k1 = await H.set({ h: '0.9', tc: '10', tm: '50', h2: '', t2: '', tgt: '' });
  const k2 = await H.set({ h: '0.95', tc: '2', tm: '80', h2: '0.8', t2: '10', tgt: '' });
  const k3 = await H.set({ h: '0.9', tc: '10', tm: '60', h2: '', t2: '', tgt: '15' });
  await H.mode('disk');
  const d1 = await H.set({ rpm: '6000', seek: '10', by: 'track', tr: '20000', size: '4000' });
  const d2 = await H.set({ rpm: '7500', seek: '8.5', by: 'rate', tr: '125', size: '1000000' });
  check('SY06', 'cache 14 ns, 3.1 ns, hit rate 0.9 for 15 ns; disk 17 ms (seek 10 + latency 5 + transfer 2), 20.5 ms',
    k1.ansV === 'Effective access time = 14 ns' && k2.ansV === 'Effective access time = 3.1 ns' && /= 0\.9$/.test(k3.notes[0]) && sp(d1.ans) === 'Average access time = 17 ms (seek 10 + latency 5 + transfer 2)' && d2.ansV === 'Average access time = 20.5 ms', [k1.ansV, k2.ansV, k3.notes, d1.ans, d2.ansV]);
  await H.mode('raid');
  const a1 = await H.set({ lv: '5', n: '4', size: '4 TB', r: '0.99' });
  const par = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), s = p.querySelector('.it-form:not([hidden]) .it-raid'); const xs = Array.from(s.querySelectorAll('rect.it-raid-p')).map((r) => r.getAttribute('x')); return xs.sort().join(); });
  const a2 = await H.set({ lv: '6', n: '6', size: '8 TB', r: '0.98' });
  const a3 = await H.set({ lv: '10', n: '4', size: '2 TB', r: '0.99' });
  const a4 = await H.set({ lv: '5', n: '2', size: '500 GB', r: '' });
  check('SY07', 'RAID 5: 12 TB, 0.99940797, one parity a disk; RAID 6: 32 TB, ≈ 0.9998470854; RAID 10: 4 TB; RAID 5 × 2 said',
    a1.ansV === 'Usable 12 TB' && /Availability 0\.999 ?407 ?97 /.test(a1.notes[0].replace(/[  ]/g, ' ')) && par === '142,4,50,96' && a2.ansV === 'Usable 32 TB' && close(num(a2.notes[0].split('Availability')[1]), 1562261071 / 1562500000, 1e-10) && a3.ansV === 'Usable 4 TB' && /at least 3 disks/.test(a4.msg),
    [a1, par, a2.ansV, a2.notes, a3.ansV, a4.msg]);
  await H.mode('xfer');
  const x1 = await H.set({ size: '500 MB', speed: '100 Mbps', eff: '80 %' });
  const x2 = await H.set({ size: '4 GiB', speed: '1 Gbps', eff: '100 %' });
  await H.mode('util');
  const u1 = await H.set({ size: '1000', cnt: '100/s', speed: '1 Mbps' });
  const u2 = await H.set({ size: '2 kB', cnt: '36000/h', speed: '256 kbps' });
  await H.set({ size: '1000', cnt: '100/s', speed: '1 Mbps' });
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-out .it-abtn')).find((b) => /M\/M\/1/.test(b.textContent)).click(); });
  await sleep(1500);
  const lk = await H.state();
  check('SY08', 'transfer 50 s, 4 GiB 34.359738368 s; utilization 80 % and 62.5 %; the link: M/M/1 with ρ 0.8, Wq 0.032 s',
    x1.ansV === 't = 50 s' && sp(x2.ansV) === 't = 34.359738368 s' && sp(u1.ansV) === 'Line utilization = 80 %' && sp(u2.ansV) === 'Line utilization = 62.5 %' && lk.mode === 'mm1' && sp(lk.ans) === 'Wq = 0.032 s (W = 0.04 s, ρ = 0.8)',
    [x1.ansV, x2.ansV, u1.ansV, u2.ansV, lk.mode, lk.ans]);
  await H.mode('ipv4');
  const bad = [];
  for (const [ip, p, net, bc, hosts, first, last, mask] of IPC) {
    const s = await H.set({ ip: ip + '/' + p, test: '' });
    const decs = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-iprow')).map((r) => [r.querySelector('.it-iplbl').textContent, r.querySelector('.it-ipdec').textContent]); });
    const row = (k) => (decs.find((r) => r[0].startsWith(k)) || [])[1];
    if (!(s.ansV === 'Network ' + net + '/' + p && row('Broadcast') === bc && row('First host') === first && row('Last host') === last && row('Mask') === mask && num(s.ans.split(':').pop()) === hosts)) bad.push([ip, p, s.ans, decs]);
  }
  const i2 = await H.set({ ip: '172.16.45.200 255.255.240.0', test: '172.16.47.1' });
  const i3 = await H.set({ ip: '192.168.10.77/26', test: '192.168.10.130' });
  const i4 = await H.set({ ip: '10.1.2.3/255.255.0.255', test: '' });
  check('SY09', 'IPv4: 24 random cases equal to Python ipaddress; the mask form /20 and inside; .130 not inside /26; a broken mask said',
    !bad.length && i2.ansV === 'Network 172.16.32.0/20' && /: in the subnet/.test(i2.notes[0]) && /: not in the subnet/.test(i3.notes[0]) && /Class C/.test(i3.notes[0]) && /together on the left/.test(i4.msg), [bad.slice(0, 3), i2.ansV, i2.notes, i3.notes, i4.msg]);
  await H.mode('media');
  const g1 = await H.set({ w: '4000', h: '3000', bits: '24', colors: '', fps: '', sec: '', ratio: '' });
  const g2 = await H.set({ w: '640', h: '480', bits: '', colors: '256', fps: '', sec: '', ratio: '' });
  const g3 = await H.set({ w: '1920', h: '1080', bits: '24', colors: '', fps: '30', sec: '60', ratio: '1/100' });
  const g4 = await H.set({ w: '1024', h: '768', bits: '24', colors: '', fps: '', sec: '', ratio: '' });
  check('SY10', 'data: 36,000,000 B; 256 colours 8 bits 307,200 B; video 111,974,400 B; XGA 2,359,296 B = 2.25 MiB',
    g1.ansV === '36,000,000 B' && g2.ansV === '307,200 B' && /8 bits per pixel/.test(g2.steps[0]) && g3.ansV === '111,974,400 B' && g4.ansV === '2,359,296 B' && /2\.25 MiB/.test(g4.ans), [g1.ansV, g2.ansV, g2.steps, g3.ansV, g4.ans]);
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('sysperf');
  await G.mode('mm1');
  const gm = await G.set({ lam: '0,5', ts: '1,6' });
  const wd = [];
  for (const m of ['mm1', 'erl', 'rel', 'mtbf', 'cpu', 'cache', 'disk', 'raid', 'xfer', 'util', 'ipv4', 'media']) { await G.mode(m); await sleep(300); wd.push([m, await G.wide()]); }
  check('SY11', 'German: 0,5 and 1,6 → Wq = 6,4; 360 px, dark, text 200 %: nothing wider; no page errors', gm.ansV === 'Wq = 6,4' && wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [gm.ansV, wd.filter(([m, w]) => w.bad.length || w.sw > w.W + 1), C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
