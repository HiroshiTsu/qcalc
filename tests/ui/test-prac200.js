// QCalc 2.0.0 (group 3, item 23): practical IT calculations, against Python (ipaddress, zlib, hashlib, base64, cp932, zoneinfo, colorsys,
// the WCAG formula) and the M/M/c formulas
//   PR01 IPv4 split: VLSM by hosts (largest first, on boundaries; 836 used, 188 left), 8 equal /23, by prefix /27, too big said; the bar
//        of the range with a block for each subnet, a table row lights its block
//   PR02 IPv4 aggregate: the fewest CIDR blocks and the one summary route with the extra addresses; overlaps joined (172.20.0.0/15);
//        5000 addresses in a few seconds, as many blocks as Python's collapse_addresses (4619)
//   PR03 IPv4 lookup: the longest prefix wins (Lab, Branch, Inside, Internet); an allowed list, 2 of 4; 5000 addresses
//        (PR01–PR15 with Pro: more than 10 lines at once is QCalc Pro since 12-07 23:58)
//   PR04 IPv6: RFC 5952 form (2001:db8::1:0:0:a0), the /56's last address and 2^72 addresses exactly, /64 subnets, EUI-64, in or not,
//        IPv4-mapped dotted, link-local with a zone
//   PR05 KB and KiB: 2 TB ≈ 1.818989404 TiB, 16 GiB = 17.179869184 GB, 10 Gbit ≈ 1.164153218 GiB (each checked by the engine); KB as 1024
//   PR06 backup: full 2 h 46 min 40 s, incremental 5 min, storage for 4 weeks 18.88 TB, restore 3 h 16 min 40 s; differential day 7
//        720 GB → 30 min, 13.04 TB with 2:1; a day out of the window marked
//   PR07 SLA: 99.95 % → 4 h 22 min 48 s a year, 21 min 36 s a month; 8 h 45 min a year → 99.900114 %; three in series ≈ 99.840065 %
//   PR08 servers (M/M/c): 16 for 80 % in 20 s (85.34 %), 7 for a mean wait ≤ 1 min (24.31 s), 11 for waiting ≤ 5 % (4.922 %)
//   PR09 text: 15 characters seen, 19 code points, 22 UTF-16 units, 45 UTF-8 bytes, 7 not in Shift_JIS, Base64; Shift_JIS bytes as cp932
//        (髙 as FB FC, the WHATWG encoder)
//   PR10 bytes to text: UTF-8 文字化け, Shift_JIS 文字化け (and its mojibake as UTF-8), Base64, URL, Café
//        (PR09, PR10: the label "Shift_JIS (CP932 of Windows)" since item 30 of the review of 12-07 16:14)
//   PR11 CRC-32 CBF43926 of 123456789, SHA-1 and SHA-256 as hashlib; each line apart
//   PR12 time: 1796548260 = 2026-12-06T18:11:00+09:00; 25 d 5 h 49 min to the new year; the 2038 limit said; New York summer time
//        (−05:00 → −04:00, 1 h); no 30 February
//   PR13 chmod: 754 = rwxr-xr--, umask 027 → 640 and 750; -rwsr-xr-x = 4755; u=rw,g=r,o= = 640; 1777 = rwxrwxrwt
//   PR14 bit masks: 0xB6 AND 0x0F = 0x06 (WRITE | EXEC); OR 0x80 → 0x85; AND NOT 0x02 → 0x95; −100 >> 2 = −25 (0xFFE7); NOT of 64 ones
//   PR15 colours: 5.01:1 AA; 2.53:1 fails with the nearest colour at 4.5:1; 15.32:1 AAA; hsl(14, 90%, 40%) = #c2350a 5.51:1
//   PR16 German at 360 px, dark, text 200 %: SLA "8 h 45 min pro Jahr", nothing wider, no diagram text cut in any mode; no page errors
// Usage: node test-prac200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
const col = (st, i) => st.rows.slice(1).map((r) => r[i]);
(async () => {
  const browser = await chromium.launch();
  // ((12-07 23:58) more than 10 lines at once is QCalc Pro (PRO_GATES.prac_many; the gate itself: test-pracgate200.js): PR02 and PR03 work
  // out 5000 addresses, so this page has Pro)
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const lit = () => ev(() => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); return Array.from(f.querySelectorAll('.lk-on')).map((x) => x.tagName.toLowerCase() + ':' + x.dataset.lk); });
  const clickLk = (k, where) => ev(([k, where]) => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); const x = f.querySelector((where || '') + '[data-lk="' + k + '"]'); x.scrollIntoView({ block: 'center' }); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [k, where || '']);
  const findRow = (st, k) => st.rows.find((r) => r[0] === k) || [];
  await H.openTool('prac');
  // IPv4 split
  await H.mode('v4s');
  const s1 = await H.set({ net: '10.20.0.0/22', need: 'Tokyo 400\nOsaka 200\nLab 50\nWAN link 2' });
  const bars1 = await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) svg.it-mgd .it-pr-blk').length);
  await clickLk('b1', 'tr');
  const l1 = await lit();
  const s2 = await H.set({ net: '172.16.32.0/20', need: '8' });
  const s3 = await H.set({ net: '192.168.40.0/24', need: '/27' });
  const s4 = await H.set({ net: '192.168.7.0/24', need: 'Floor 1 120\nFloor 2 120\nFloor 3 30' });
  check('PR01', 'VLSM: /23 /24 /26 /30 at .0 .2.0 .3.0 .3.64, 836 used, 188 left; 8 × /23 to 172.16.46.0/23; /27 × 8; too big said; a row lights its block',
    col(s1, 3).join(' ') === '10.20.0.0/23 10.20.2.0/24 10.20.3.0/26 10.20.3.64/30' && /4 subnets, 836 addresses used/.test(sp(s1.ans)) && /188 left in \/22/.test(sp(s1.ans)) && bars1 === 4 && l1.includes('tr:b1') && l1.includes('g:b1') &&
    s2.rows.length === 9 && s2.rows[8][1] === '172.16.46.0/23' && /^8 subnets of \/23/.test(s2.ans) && s3.rows.length === 9 && s3.rows[8][1] === '192.168.40.224/27' && /288 addresses are needed, \/24 has 256/.test(s4.msg), [s1.ans, col(s1, 3), bars1, l1, s2.ans, s3.rows[8], s4.msg]);
  // IPv4 aggregate
  await H.mode('v4a');
  const a1 = await H.set({ x: '10.8.0.0/24\n10.8.1.0/24\n10.8.2.0/23\n10.8.5.0/24' });
  const a2 = await H.set({ x: '172.20.0.0/16\n172.20.64.0/18\n172.21.0.0/16\n172.20.200.7' });
  // 5000 addresses in 10.0.0.0/16 from a small generator (x = 1103515245 x + 12345 mod 2^31, from 7); Python: 4803 different, 4619 blocks
  let xg = 7n; const addrs = Array.from({ length: 5000 }, () => { xg = (1103515245n * xg + 12345n) % 2147483648n; const n = Number(xg >> 15n); return '10.0.' + (n >> 8) + '.' + (n & 255); }).join('\n');
  const t0 = Date.now();
  const a3 = await H.set({ x: addrs });
  const ms3 = Date.now() - t0;
  check('PR02', 'aggregate: 10.8.0.0/22 + 10.8.5.0/24, one route /21 (768 more); overlaps → 172.20.0.0/15; 5000 addresses → 4619 blocks in a few seconds',
    col(a1, 0).join(' ') === '10.8.0.0/22 10.8.5.0/24' && /10\.8\.0\.0\/21, 768 addresses more/.test(sp(a1.ans)) && col(a2, 0).join(' ') === '172.20.0.0/15' && /^4619 blocks/.test(sp(a3.ans)) && ms3 < 8000, [a1.ans, a2.ans, a3.ans, ms3]);
  // IPv4 lookup
  await H.mode('v4c');
  const c1 = await H.set({ nets: '10.0.0.0/8 Inside\n10.20.0.0/16 Branch\n10.20.4.0/22 Lab\n0.0.0.0/0 Internet', addrs: '10.20.5.9\n10.20.200.1\n10.3.3.3\n8.8.4.4' });
  const c2 = await H.set({ nets: '192.168.10.0/25 Office\n192.168.10.128/26 Guests\n203.0.113.16/28 Partner', addrs: '192.168.10.130\n192.168.10.200\n203.0.113.20\n198.51.100.1' });
  const c3 = await H.set({ nets: '10.0.0.0/18 A\n10.0.64.0/18 B\n10.0.128.0/17 C', addrs });
  check('PR03', 'lookup: Lab, Branch, Inside, Internet (longest prefix); allowed list 2 of 4; 5000 addresses all in A, B or C',
    col(c1, 2).join(' ') === 'Lab Branch Inside Internet' && col(c1, 3).join(' ') === '4 3 2 1' && /^2 of 4 addresses matched/.test(sp(c2.ans)) && col(c2, 2).join(' ') === 'Guests none Partner none' && /^5,?000 of 5,?000 addresses matched/.test(sp(c3.ans)), [c1.rows, c2.ans, col(c2, 2), c3.ans]);
  // IPv6
  await H.mode('v6');
  const v1 = await H.set({ a: '2001:db8:4a0:1200::2b/56', sub: '/64', mac: '3c:52:a1:07:9e:f4', chk: '2001:db8:4a0:12ff::1' });
  const v2 = await H.set({ a: '2001:0db8:0000:0000:0001:0000:0000:00a0/48', sub: '/52', mac: '', chk: '2001:db8:1::1' });
  const v3 = await H.set({ a: '::ffff:192.0.2.33/128', sub: '', mac: '', chk: '' });
  const v4 = await H.set({ a: 'fe80::3e52:a1ff:fe07:9ef4%wlan0/64', sub: '', mac: '', chk: '' });
  check('PR04', 'IPv6: /56 last …12ff:ffff:ffff:ffff:ffff, 2^72 exact, 256 /64s, EUI-64 3e52:a1ff:fe07:9ef4, in; 2001:db8::1:0:0:a0, 2nd /52 2001:db8:0:1000::/52, not in; ::ffff:192.0.2.33; link-local',
    findRow(v1, 'Last')[1] === '2001:db8:4a0:12ff:ffff:ffff:ffff:ffff' && sp(findRow(v1, 'Addresses')[1]) === '2^72 = 4,722,366,482,869,645,213,696' && sp(findRow(v1, 'Subnets /64')[1]) === '256' && findRow(v1, 'Interface ID (EUI-64)')[1] === '3e52:a1ff:fe07:9ef4' &&
    findRow(v1, 'Address with EUI-64')[1] === '2001:db8:4a0:1200:3e52:a1ff:fe07:9ef4' && /is in 2001:db8:4a0:1200::\/56/.test(v1.notes[0]) && /^2001:db8::1:0:0:a0\/48/.test(v2.ans) && v2.rows.some((r) => r[1] === '2001:db8:0:1000::/52') && /not in/.test(v2.notes[0]) &&
    /^::ffff:192\.0\.2\.33 \(IPv4-mapped/.test(v3.ans) && /^fe80::3e52:a1ff:fe07:9ef4\/64 \(Link-local/.test(v4.ans), [findRow(v1, 'Last'), findRow(v1, 'Addresses'), v1.notes, v2.ans, v2.notes, v3.ans, v4.ans]);
  // KB and KiB
  await H.mode('size');
  const z1 = await H.set({ x: '2 TB', kb: 'si' }), z2 = await H.set({ x: '16 GiB', kb: 'si' }), z3 = await H.set({ x: '10 Gbit', kb: 'si' }), z4 = await H.set({ x: '4.7 GB', kb: 'jedec' });
  check('PR05', '2 TB ≈ 1.818989404 TiB, 16 GiB = 17.179869184 GB, 10 Gbit ≈ 1.164153218 GiB (engine); 4.7 GB as 1024 = 5.0465865728 GB',
    sp(z1.ans) === '2 TB ≈ 1.818989404 TiB' && sp(z2.ans) === '16 GiB = 17.179869184 GB' && sp(z3.ans) === '10 Gbit ≈ 1.164153218 GiB' && [z1, z2, z3, z4].every((z) => z.notes[0] === 'Checked by the engine') && sp(z4.ans) === '4.7 GB (as 1024) = 5.0465865728 GB (SI)', [z1.ans, z2.ans, z3.ans, z4.ans, z1.notes, z3.notes]);
  // backup
  await H.mode('backup');
  const b1 = await H.set({ size: '4 TB', chg: '3 %', rate: '400 MB/s', type: 'inc', win: '6 h', keep: '4', comp: '' });
  const b2 = await H.set({ size: '4 TB', chg: '3 %', rate: '400 MB/s', type: 'diff', win: '6 h', keep: '4', comp: '2:1' });
  const b3 = await H.set({ size: '4 TB', chg: '3 %', rate: '200 MB/s', type: 'inc', win: '5 h', keep: '4', comp: '' });
  check('PR06', 'backup: full 2 h 46 min 40 s, 5 min a day, 18.88 TB, restore 3 h 16 min 40 s; differential 720 GB → 30 min, 13.04 TB; at 200 MB/s the full one out of a 5 h window',
    /^Full 2 h 46 min 40 s, each day up to 5 min/.test(b1.ans) && /restore of day 7: 3 h 16 min 40 s/.test(b1.ans) && /Storage for 4 weeks: 18\.88 TB/.test(b1.notes[0]) && findRow(b2, 'Day 7')[2] === '720 GB' && findRow(b2, 'Day 7')[3] === '30 min' && /13\.04 TB/.test(b2.notes[0]) &&
    findRow(b3, 'Day 1')[4] === '✗' && /Not in the window: Day 1/.test(b3.notes[0]), [b1.ans, b1.notes, findRow(b2, 'Day 7'), b2.notes, b3.notes]);
  // SLA
  await H.mode('sla');
  const q1 = await H.set({ a: '99.95 %', parts: '' }), q2 = await H.set({ a: '8 h 45 min per year', parts: '' }), q3 = await H.set({ a: '', parts: '99.99 % 99.95 % 99.9 %' });
  check('PR07', 'SLA 99.95 %: 4 h 22 min 48 s a year, 21 min 36 s a month; 8 h 45 min a year → 99.900114 %; in series 99.840065 %',
    findRow(q1, 'A year (365 days)')[1] === '4 h 22 min 48 s' && findRow(q1, 'A month (30 days)')[1] === '21 min 36 s' && /99\.900114 %/.test(sp(q2.ans)) && /99\.840065 %/.test(sp(q3.ans)) && /Checked by the engine/.test(q1.notes[0]), [q1.rows, q2.ans, q3.ans]);
  // servers
  await H.mode('mmc');
  const m1 = await H.set({ lam: '180/h', ts: '4 min', goal: 'sl', t: '20 s', p: '80 %' });
  await clickLk('c16', 'tr');
  const l2 = await lit();
  const m2 = await H.set({ lam: '2/min', ts: '2.5 min', goal: 'wq', t: '1 min', p: '' });
  const m3 = await H.set({ lam: '50/s', ts: '120 ms', goal: 'pw', t: '', p: '5 %' });
  check('PR08', 'M/M/c: 16 (85.34 % in 20 s), 7 (Wq 24.31 s), 11 (waiting 4.922 %); the row of 16 lights its bar and the answer',
    /^16 servers/.test(m1.ans) && findRow(m1, '16')[4] === '85.34 %' && findRow(m1, '15')[4] === '75.14 %' && /^7 servers/.test(m2.ans) && findRow(m2, '7')[3] === '24.31 s' && /^11 servers/.test(m3.ans) && findRow(m3, '11')[2] === '4.922 %' &&
    l2.includes('tr:c16') && l2.includes('g:c16') && l2.includes('span:c16'), [m1.ans, findRow(m1, '16'), m2.ans, m3.ans, l2]);
  // text
  await H.mode('text');
  const x1 = await H.set({ x: 'Café ☕ 日本語 ｶﾅ 👨‍👩‍👧' }), x2 = await H.set({ x: '計算メモ①～③　髙橋' });
  const sj = x2.rows.filter((r) => /^\d+$/.test(r[0]) && r.length === 6).map((r) => r[5]).join(' ');
  check('PR09', 'text: 15 seen, 19 code points, 22 UTF-16, 45 UTF-8, 7 not in Shift_JIS, Base64; Shift_JIS 8C 76 … 87 42 81 40 FB FC 8B B4',
    findRow(x1, 'Characters as seen')[1] === '15' && findRow(x1, 'Code points')[1] === '19' && findRow(x1, 'UTF-16 units (length in JavaScript, Java)')[1] === '22' && findRow(x1, 'UTF-8')[1] === '45 bytes' && findRow(x1, 'Shift_JIS (CP932 of Windows)')[1] === '7 characters not in Shift_JIS' &&
    findRow(x1, 'Base64')[1] === 'Q2Fmw6kg4piVIOaXpeacrOiqniDvvbbvvoUg8J+RqOKAjfCfkanigI3wn5Gn' && sj === '8C 76 8E 5A 83 81 83 82 87 40 81 60 87 42 81 40 FB FC 8B B4', [x1.rows.slice(0, 8), sj]);
  // bytes to text
  await H.mode('dec');
  const d1 = await H.set({ x: 'E6 96 87 E5 AD 97 E5 8C 96 E3 81 91', fmt: 'hex' }), d2 = await H.set({ x: '95 B6 8E 9A 89 BB 82 AF', fmt: 'hex' });
  const d3 = await H.set({ x: '5pel5pys6Kqe44Gn44GZ', fmt: 'b64' }), d4 = await H.set({ x: '%E6%9D%B1%E4%BA%AC+%E9%A7%85', fmt: 'url' }), d5 = await H.set({ x: '43 61 66 C3 A9', fmt: 'hex' });
  check('PR10', 'bytes: UTF-8 文字化け (as Shift_JIS 譁…), Shift_JIS 文字化け, Base64 日本語です, URL 東京 駅, Café (CafÃ© in Latin-1)',
    d1.ans === 'UTF-8: 文字化け' && /^譁/.test(findRow(d1, 'Shift_JIS (CP932 of Windows)')[1]) && d2.ans === 'Shift_JIS (CP932 of Windows): 文字化け' && d3.ans === 'UTF-8: 日本語です' && d4.ans === 'UTF-8: 東京 駅' && d5.ans === 'UTF-8: Café' && findRow(d5, 'Windows-1252 (Latin-1)')[1] === 'CafÃ©', [d1.ans, d2.ans, d3.ans, d4.ans, d5.ans, findRow(d1, 'Shift_JIS')]);
  // hash
  await H.mode('hash');
  const h1 = await H.set({ x: '123456789', as: 'text' }), h2 = await H.set({ x: 'apple\nApple\napple \nりんご', as: 'line' });
  check('PR11', 'CRC-32 CBF43926, SHA-1 f7c3bc1d…, SHA-256 15e2b0d3…; lines a92ed050 68efff54 82aeb061 5297caa1',
    findRow(h1, 'CRC-32')[1] === 'CBF43926' && findRow(h1, 'SHA-1')[1] === 'f7c3bc1d808e04732adf679965ccc34ca7ae3441' && findRow(h1, 'SHA-256')[1] === '15e2b0d3c33891ebb0f1ef609ec419420c20e320ce94c65fbc8c3312448eb225' &&
    col(h2, 2).join(' ') === 'a92ed050 68efff54 82aeb061 5297caa1' && h2.rows[4][3].startsWith('4261abfc9132'), [h1.rows, col(h2, 2)]);
  // time
  await H.mode('time');
  const t1 = await H.set({ x: '1796548260', tz: 'Asia/Tokyo' }), t2 = await H.set({ x: '1796548260\n2027-01-01T00:00:00+09:00', tz: 'Asia/Tokyo' });
  const t3 = await H.set({ x: '2147483647\n2147483648', tz: 'UTC' }), t4 = await H.set({ x: '2026-03-08 01:30\n2026-03-08 03:30', tz: 'America/New_York' }), t5 = await H.set({ x: '2026-02-30', tz: 'UTC' });
  check('PR12', 'time: 2026-12-06T18:11:00+09:00 (Sunday, 2026-W49); 25 d 5 h 49 min; the 2038 limit; New York −05:00 → −04:00, 1 h; no 30 February',
    t1.ansV === '2026-12-06T18:11:00+09:00' && findRow(t1, 'Day of the week')[1] === 'Sunday' && findRow(t1, 'ISO week')[1] === '2026-W49' && t2.ans === 'Between them: 25 d 5 h 49 min' && /beyond the 32-bit signed time/.test(t3.notes.join(' ')) &&
    findRow(t4, 'America/New_York (ISO 8601)').slice(1).join(' ') === '2026-03-08T01:30:00-05:00 2026-03-08T03:30:00-04:00' && t4.ans === 'Between them: 1 h' && /No such date or time: 2026-02-30/.test(t5.msg), [t1.ans, t1.rows, t2.ans, t3.notes, t4.rows, t5.msg]);
  // chmod
  await H.mode('perm');
  const p1 = await H.set({ x: '754', um: '027' }), p2 = await H.set({ x: '-rwsr-xr-x', um: '' }), p3 = await H.set({ x: 'u=rw,g=r,o=', um: '' }), p4 = await H.set({ x: '1777', um: '' });
  check('PR13', 'chmod: 754 rwxr-xr--, umask 027 → 640 750; 4755; 640; 1777 rwxrwxrwt',
    p1.ans === '754 = rwxr-xr--' && /new files 640 \(rw-r-----\), new folders 750 \(rwxr-x---\)/.test(p1.notes[0]) && p2.ans === '4755 = rwsr-xr-x' && p3.ans === '640 = rw-r-----' && p4.ans === '1777 = rwxrwxrwt', [p1.ans, p1.notes, p2.ans, p3.ans, p4.ans]);
  // bit masks
  await H.mode('mask');
  const k1 = await H.set({ a: '0b1011_0110', op: 'and', b: '0x0F', w: '8', fl: 'READ=1 WRITE=2 EXEC=4 HIDDEN=0x10 ADMIN=0x80' });
  const k2 = await H.set({ a: '0x05', op: 'or', b: '0x80' }), k3 = await H.set({ a: '0x97', op: 'clr', b: '0x02' });
  const k4 = await H.set({ a: '-100', op: 'sar', b: '2', w: '16', fl: '' }), k5 = await H.set({ a: '0xFFFFFFFFFFFFFFFF', op: 'not', b: '', w: '64' });
  check('PR14', 'masks: 0x06 WRITE | EXEC; 0x85 READ | EXEC | ADMIN; 0x95; −25 = 0xFFE7; NOT of 64 ones = 0',
    k1.ans === '0x06 = 6' && k1.notes[0] === 'Flags set: WRITE | EXEC' && /^0x85 = 133/.test(k2.ans) && k2.notes[0] === 'Flags set: READ | EXEC | ADMIN' && /^0x95 = 149/.test(k3.ans) && k4.ans === '0xFFE7 = 65511 (signed −25)' && k5.ans === '0x0000000000000000 = 0', [k1.ans, k1.notes, k2.ans, k2.notes, k3.ans, k4.ans, k5.ans]);
  // colours
  await H.mode('color');
  const r1 = await H.set({ fg: '#5f6778', bg: '#eef1f5' }), r2 = await H.set({ fg: '#9aa3b5', bg: '#ffffff' }), r3 = await H.set({ fg: 'rgb(232, 234, 240)', bg: '#121418' }), r4 = await H.set({ fg: 'hsl(14, 90%, 40%)', bg: 'white' });
  check('PR15', 'contrast 5.01 AA, 2.53 fails (nearest at 4.5:1), 15.32 AAA, #c2350a 5.51',
    r1.ans === 'Contrast 5.01:1 (AA)' && r2.ans === 'Contrast 2.53:1 (fails)' && /Nearest text color with 4\.5:1: #[0-9a-f]{6} \(4\.5\d:1\)/.test(r2.notes[0]) && r3.ans === 'Contrast 15.32:1 (AAA)' && r4.ans === 'Contrast 5.51:1 (AA)' && findRow(r4, 'HEX')[1] === '#c2350a', [r1.ans, r2.ans, r2.notes, r3.ans, r4.ans]);
  // German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('prac');
  const res = [];
  let gsla = null;
  for (const m of ['v4s', 'v4a', 'v4c', 'v6', 'size', 'backup', 'sla', 'mmc', 'text', 'dec', 'hash', 'time', 'perm', 'mask', 'color']) {
    await G.mode(m); await sleep(300);
    if (m === 'sla') gsla = await G.set({ a: '8 h 45 min pro Jahr', parts: '' });
    const r = await G.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, o = { texts: 0, cut: [] };
      for (const s of p.querySelectorAll('.it-form:not([hidden]) svg.it-mgd')) {
        s.scrollIntoView({ block: 'center' });
        const sb = s.getBoundingClientRect();
        if (sb.right > W + 0.5) o.cut.push('svg wider');
        for (const t of s.querySelectorAll('text')) { if (!t.textContent.trim()) continue; o.texts++; const q = t.getBoundingClientRect(); if (q.left < sb.left - 0.5 || q.right > sb.right + 0.5 || q.top < sb.top - 0.5 || q.bottom > sb.bottom + 0.5) o.cut.push(t.textContent); }
      }
      return o;
    });
    res.push([m, r, await G.wide(), (await G.state()).msg]);
  }
  const bad = res.filter(([, r, w, msg]) => r.cut.length || w.bad.length || w.sw > w.W + 1 || msg);
  check('PR16', 'German, 360 px, dark, text 200 %: "8 h 45 min pro Jahr" read; ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' diagram texts none cut, nothing wider in 15 modes; no page errors',
    gsla && /99,900114 %/.test(sp(gsla.ans)) && bad.length === 0 && C.errors.length === 0, [gsla && gsla.ans, gsla && gsla.msg, bad, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
