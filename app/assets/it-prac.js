'use strict';
/* QCalc 2.0.0 (group 3, item 23) — practical IT calculations at the scale of real work: IPv4 subnets split (equal or VLSM), aggregated
 * and looked up (longest prefix, thousands of lines), IPv6 (compressed, ranges, subnets, EUI-64), KB and KiB, backup windows, SLA and
 * downtime, the number of servers for a target wait (M/M/c), text as Unicode, UTF-8, UTF-16, Shift_JIS, Base64, URL and a hex dump, bytes
 * decoded (mojibake compared), CRC-32 and SHA, UNIX time and ISO 8601, chmod and umask, bit masks, colours and contrast ratio. Reuses the
 * IPv4, Erlang and transfer parts of it-sys.js (read before this file). Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, eng, show, showN, numIn, countIn, realIn, FR } = H;
  // ((2.0.0) more than 10 lines at once: the gate prac_many, QCalc Pro (the owner's choice of 12-07 23:58); up to 10 lines are free
  const many = (n) => { if (n > 10 && A.proMark && A.proMark('prac_many')) throw SetErr('t.more-than-10-lines-at-once.601c55', 'More than 10 lines at once is a QCalc Pro feature (up to 10 lines are free)', '11 行以上をまとめて計算するのは QCalc Pro の機能です（10 行までは無料）'); };
  const SY = Q._.sys || {};
  Q._.prac = Q._.prac || {};
  const S = (x, d) => showN(x, d || 6);
  const S0 = (x, d) => S(x, d).replace(/^≈ /, '');
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const G = (n) => A.groupText(String(n)).replace(/-/g, '−'); // a whole number grouped as in the settings (all its digits)
  const txtW = (t, fs) => H.txtW(t, fs);
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  const DW = 320;
  // a button that opens another tool with values
  const linkBtn = (label, f) => el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: label + ' ›' }, f));
  const openTool = (id, st) => Q.open(id, { state: st }, H.A());

  // ------------------------------------------------------------ IPv4 (the reading of it-sys.js, with ranges)
  const ipStr = (n) => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255].join('.');
  const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
  function ip4(s) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(s).trim());
    if (!m) return null;
    const o = m.slice(1).map(Number);
    if (o.some((x) => x > 255)) return null;
    return ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
  }
  // "10.1.2.0/24", "10.1.2.0 255.255.255.0" or an address alone (/32); returns { ip, p, net, bc, set } (set: host bits were given)
  function net4(t, alone) {
    const s = String(t || '').trim().replace(/\s+/g, ' ');
    const m = /^([\d.]+)(?:\s*\/\s*(\d{1,2})|\s+([\d.]+))?$/.exec(s);
    const ip = m ? ip4(m[1]) : null;
    if (ip === null) throw SetErr('t.not-an-ipv4-address-as-192.1cb6c2', 'Not an IPv4 address: {0} (as 192.168.10.77/26)', 'IPv4 アドレスとして読めません：{0}（192.168.10.77/26 のように）', H.clipT(s, 24));
    let p = 32;
    if (m[2] !== undefined) { p = Number(m[2]); if (p > 32) throw SetErr('t.the-prefix-length-is-0-to-32.f80246', 'The prefix length is 0 to 32', 'プレフィックス長は 0〜32 です'); }
    else if (m[3] !== undefined) {
      const mk = ip4(m[3]);
      if (mk === null) throw SetErr('t.not-a-subnet-mask.8bbe8a', 'Not a subnet mask: {0}', 'サブネットマスクとして読めません：{0}', m[3]);
      const inv = ~mk >>> 0;
      if ((inv & (inv + 1)) !== 0) throw SetErr('t.the-1s-of-a-mask-must-be.a1fd65', 'The 1s of a mask must be together on the left: {0}', 'マスクの 1 は左に続けて並べます：{0}', m[3]);
      p = 32 - Math.round(Math.log2(inv + 1));
    } else if (!alone) throw SetErr('t.add-the-prefix-26-or-the.831892', 'Add the prefix (/26) or the mask (255.255.255.192)', 'プレフィックス（/26）かマスク（255.255.255.192）を付けてください');
    const mask = maskOf(p), net = (ip & mask) >>> 0, bc = (net | (~mask >>> 0)) >>> 0;
    return { ip, p, net, bc, set: ip !== net };
  }
  const hostsOf = (p) => (p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2);
  const cidr = (n, p) => ipStr(n) + '/' + p;
  // a range [a, b] as the fewest CIDR blocks
  function rangeBlocks(a, b) {
    const out = [];
    while (a <= b) {
      let p = 32;
      while (p > 0) { const q = p - 1, sz = 2 ** (32 - q); if (a % sz !== 0 || a + sz - 1 > b) break; p = q; }
      out.push([a, p]); a += 2 ** (32 - p);
    }
    return out;
  }
  // the 32 bits as spans, the first p marked as the network part (and an optional second mark, the common prefix)
  function bitsSpan(n, p) {
    const box = el('span', { class: 'it-ipb' });
    for (let i = 0; i < 32; i++) {
      if (i && i % 8 === 0) box.append(el('span', { class: 'it-ipd', text: '.' }));
      box.append(el('span', { class: i < p ? 'it-ipn' : 'it-iph', text: String(n >>> (31 - i) & 1) }));
    }
    return box;
  }
  // a bar of the address range of a network with the blocks in it (the rest free); each block linked by data-lk
  function rangeBar(base, size, blocks, title) {
    const W = DW, PL = 6, PR = W - 6, X = (a) => PL + (a - base) / size * (PR - PL), top = 20, h = 30;
    const s = svg('svg', { viewBox: `0 0 ${W} 86`, width: W, height: 86, class: 'it-chart it-mgd', role: 'img', 'aria-label': title });
    s.append(svg('rect', { x: PL, y: top, width: PR - PL, height: h, class: 'it-pr-free' }));
    blocks.forEach((b, i) => {
      const g = svg('g', { 'data-lk': 'b' + i, tabindex: '0' }, svg('title', {}, b.label));
      const x1 = X(b.a), x2 = X(b.a + b.n);
      g.append(svg('rect', { x: x1, y: top, width: Math.max(0.8, x2 - x1 - 0.6), height: h, class: 'it-pr-blk c' + (i % 6) }));
      if (x2 - x1 > txtW(String(i + 1), 10) + 4) g.append(svg('text', { x: (x1 + x2) / 2, y: top + h / 2 + 4, 'text-anchor': 'middle', class: 'it-pr-bt' }, String(i + 1)));
      s.append(g);
    });
    const l = ipStr(base), r = ipStr(base + size - 1);
    s.append(svg('text', { x: PL, y: 13, class: 'it-ch-t' }, title), svg('text', { x: PL, y: top + h + 14, class: 'it-ch-t' }, l), svg('text', { x: PR, y: top + h + 14, 'text-anchor': 'end', class: 'it-ch-t' }, r));
    const used = blocks.reduce((t, b) => t + b.n, 0);
    const ut = TF('t.used-of-addresses.4eab6b', 'Used {0} of {1} addresses ({2})', '{1} 個のうち {0} 個を使用（{2}）', G(used), G(size), S0(used / size * 100, 4) + A.PCT);
    s.append(svg('text', { x: PL, y: top + h + 30, class: 'it-ch-t' }, ut));
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ IPv6
  // 8 groups of 16 bits as one BigInt; "::" once, an IPv4 address at the end, a zone (%eth0) dropped
  // ((2.0.0, the review of 12-07 16:28, 33) the writing of URLs: [2001:db8::1] and [2001:db8::1]:8080, the address in [ ], the port after)
  function unbracket(t) {
    const m = /^\s*\[([^\]]+)\](?::(\d{1,5}))?\s*(\/\s*\d{1,3})?\s*$/.exec(String(t || ''));
    if (!m) return { s: String(t || ''), port: null, url: false };
    if (m[2] !== undefined && Number(m[2]) > 65535) throw SetErr('t.a-port-is-0-to-65535.294e96', 'A port is 0 to 65535: {0}', 'ポート番号は 0〜65535 です：{0}', m[2]);
    return { s: m[1] + (m[3] || ''), port: m[2] !== undefined ? Number(m[2]) : null, url: true };
  }
  function ip6(t) {
    let s = unbracket(t).s.trim().toLowerCase().replace(/%[\w.-]+$/, '');
    if (!s || /[^0-9a-f:.]/.test(s)) return null;
    let tail = [];
    const v4 = /(\d{1,3}(?:\.\d{1,3}){3})$/.exec(s);
    if (v4) { const n = ip4(v4[1]); if (n === null) return null; tail = [n >>> 16, n & 0xffff]; s = s.slice(0, -v4[1].length); if (s.endsWith(':') && !s.endsWith('::')) s = s.slice(0, -1); }
    const parts = s.split('::');
    if (parts.length > 2) return null;
    const grp = (x) => (x === '' ? [] : x.split(':'));
    const a = grp(parts[0]), b = parts.length === 2 ? grp(parts[1]) : [];
    if (a.concat(b).some((g) => !/^[0-9a-f]{1,4}$/.test(g))) return null;
    const have = a.length + b.length + tail.length;
    if (parts.length === 1 ? have !== 8 : have > 7) return null;
    const gs = a.map((g) => parseInt(g, 16)).concat(new Array(8 - have).fill(0), b.map((g) => parseInt(g, 16)), tail);
    return gs.reduce((v, g) => (v << 16n) | BigInt(g), 0n);
  }
  const groups6 = (v) => Array.from({ length: 8 }, (_, i) => Number((v >> BigInt(16 * (7 - i))) & 0xffffn));
  const full6 = (v) => groups6(v).map((g) => g.toString(16).padStart(4, '0')).join(':');
  // RFC 5952: lower case, no leading zeros, the longest run of two or more zero groups as "::" (the first when equal)
  function short6(v) {
    const g = groups6(v);
    let best = -1, len = 0;
    for (let i = 0; i < 8;) { if (g[i] !== 0) { i++; continue; } let j = i; while (j < 8 && g[j] === 0) j++; if (j - i > len && j - i >= 2) { best = i; len = j - i; } i = j; }
    // an IPv4-mapped address with the IPv4 part dotted (RFC 5952, 5)
    if (g.slice(0, 5).every((x) => x === 0) && g[5] === 0xffff) return '::ffff:' + [g[6] >> 8, g[6] & 255, g[7] >> 8, g[7] & 255].join('.');
    const h = g.map((x) => x.toString(16));
    if (best < 0) return h.join(':');
    return h.slice(0, best).join(':') + '::' + h.slice(best + len).join(':');
  }
  const M128 = (1n << 128n) - 1n;
  const mask6 = (p) => (p === 0 ? 0n : (M128 << BigInt(128 - p)) & M128);
  function type6(v) {
    const inP = (pre, p) => (v & mask6(p)) === (ip6(pre) & mask6(p));
    if (v === 0n) return T('t.unspecified.47f0a0', 'Unspecified (::)', '未指定（::）');
    if (v === 1n) return T('t.loopback-1.ffbd00', 'Loopback (::1)', 'ループバック（::1）');
    if (inP('::ffff:0:0', 96)) return T('t.ipv4-mapped-ffff-0-0-96.ec90ec', 'IPv4-mapped (::ffff:0:0/96)', 'IPv4 射影（::ffff:0:0/96）');
    if (inP('fe80::', 10)) return T('t.link-local-fe80-10.9fbecb', 'Link-local (fe80::/10)', 'リンクローカル（fe80::/10）');
    if (inP('fc00::', 7)) return T('t.unique-local-ula-fc00-7.ddcf28', 'Unique local, ULA (fc00::/7)', 'ユニークローカル ULA（fc00::/7）');
    if (inP('ff00::', 8)) return T('t.multicast-ff00-8.d33ec7', 'Multicast (ff00::/8)', 'マルチキャスト（ff00::/8）');
    if (inP('2001:db8::', 32)) return T('t.documentation-2001-db8-32.e27e67', 'Documentation (2001:db8::/32)', '文書用（2001:db8::/32）');
    if (inP('2000::', 3)) return T('t.global-unicast-2000-3.cdf35b', 'Global unicast (2000::/3)', 'グローバルユニキャスト（2000::/3）');
    return T('t.other-reserved.84a7ae', 'Other (reserved)', 'その他（予約）');
  }
  function net6(t) {
    const ub = unbracket(t), s = ub.s.trim();
    const m = /^([^/\s]+)(?:\s*\/\s*(\d{1,3}))?$/.exec(s);
    const v = m ? ip6(m[1]) : null;
    if (v === null) throw SetErr('t.not-an-ipv6-address-as-2001.02e04e', 'Not an IPv6 address: {0} (as 2001:db8:a:b::1/64)', 'IPv6 アドレスとして読めません：{0}（2001:db8:a:b::1/64 のように）', H.clipT(s, 30));
    const p = m[2] === undefined ? 128 : Number(m[2]);
    if (p > 128) throw SetErr('t.the-prefix-length-is-0-to.7f70c3', 'The prefix length is 0 to 128', 'プレフィックス長は 0〜128 です');
    const net = v & mask6(p), last = net | (~mask6(p) & M128);
    return { v, p, net, last, port: ub.port, url: ub.url };
  }
  // 2^k as an exact whole number and, when long, ≈ a × 10^b
  const pow2 = (k) => { const s = (1n << BigInt(k)).toString(); if (s.length <= 24) return (k > 16 ? '2^' + k + ' = ' : '') + G(s); return '2^' + k + ' ≈ ' + A.toDisplay(s[0] + '.' + s.slice(1, 4)) + ' × 10^' + (s.length - 1); };
  // the hex groups with the network part marked (the group at the boundary also in bits)
  function hexMarked(v, p) {
    const box = el('span', { class: 'it-v6' });
    groups6(v).forEach((g, i) => {
      if (i) box.append(el('span', { class: 'it-ipd', text: ':' }));
      const hs = g.toString(16).padStart(4, '0');
      for (let j = 0; j < 4; j++) {
        const bit0 = i * 16 + j * 4;
        box.append(el('span', { class: bit0 + 4 <= p ? 'it-ipn' : bit0 >= p ? 'it-iph' : 'it-ipm', text: hs[j] }));
      }
    });
    return box;
  }

  Object.assign(Q._.prac, { ip4, net4, rangeBlocks, ip6, short6, full6, net6, type6 });

  // ------------------------------------------------------------ amounts with units (read here, checked by the engine where it matters)
  const jpU = (t) => String(t || '').trim().replace(/ミリ秒/g, ' ms').replace(/秒/g, ' s').replace(/分/g, ' min').replace(/時間/g, ' h').replace(/日/g, ' d').replace(/週/g, ' w').replace(/年/g, ' y')
    .replace(/バイト/g, ' B').replace(/ビット/g, ' bit').replace(/／/g, '/').replace(/\s+/g, ' ').trim();
  const TU = { ms: 1e-3, s: 1, sec: 1, min: 60, h: 3600, hr: 3600, d: 86400, day: 86400, w: 604800, wk: 604800, y: 31536000 };
  // a time in seconds ("90 s", "4 min", "1.5 h", "2 h 30 min"), as an exact fraction (timeFr) or a number
  const timeIn = (t, what) => { const r = timeFr(t, what); return r && FR.num(r); };
  function timeFr(t, what) {
    const s = jpU(t);
    if (!s) return null;
    const parts = s.split(/\s+(?=[\d.,])/);
    let tot = FR.ZERO;
    for (const p of parts) {
      const m = /^([\d.,]+)\s*([a-zµ]+)?$/i.exec(p.trim());
      const u = m && (m[2] ? H.unitKey(m[2], TU) : parts.length > 1 ? null : 's'); // ((2.3.1, T-19) 1 000 s was 1 s + 0 s, 2 h 30 was 2 h 30 s)
      if (!u) throw SetErr('t.a-time-90-s-4-min-1-5-h.2bb702', '{0}: a time (90 s, 4 min, 1.5 h)', '{0}：時間です（90 s、4 min、1.5 h）', what);
      tot = FR.add(tot, FR.mul(FR.rIn(m[1], what), FR.rDec(String(TU[u]))));
    }
    return tot;
  }
  // a time in a period, "4 h a year", as it is said in any of the languages of the app: [the time as typed, the seconds of the period], or null
  // ((feature/next-8) the period first too, as in Japanese, Korean and Chinese: 年 4 h, 연간 4 h, 每年 4 h; and 4 h all’anno, a la semana, in der Woche)
  const PERIODS = [[365 * 86400, 'year y jahr año ano an année anno tahun 년 年 年間 年间'], [30 * 86400, 'month mo monat mes mês mois mese bulan 월 月 か月 ヶ月 개월 個月'], [604800, 'week w woche semana semaine settimana minggu 주 週 周 週間 星期'], [86400, 'day d tag día dia jour giorno hari 일 日 天 日間']];
  function perPeriod(t) {
    const raw = String(t || '').trim(), per = {}; for (const [n, ws] of PERIODS) for (const w of ws.split(' ')) per[w] = n;
    const f = /^(?:[毎每매]?\s*([年月週周日년월주일])[間间간]?に?|연간?)\s*(\d.*)$/.exec(raw); // (first: in 年 3 日 the 日 is of the time)
    if (f) return [f[2], per[f[1] || '년']];
    const m = /^(.+?)(?:\s*\/\s*|\s+(?:(?:per|every|each|a|pro|im|in der|jede[ns]?|por|al|a la|cada|ao|à|par|chaque|au|alla|ogni|setiap|tiap)\s+|all['’]|l['’])?)([^\s\d/]+)$/i.exec(raw);
    return m && Object.hasOwn(per, m[2].toLowerCase()) ? [m[1], per[m[2].toLowerCase()]] : null;
  }
  // a rate per second ("120/h", "2 per min") or the mean interval ("30 s")
  function rateIn(t, what) {
    const s = jpU(t).replace(/\s*per\s*/i, '/');
    if (!s) return null;
    const m = /^([\d.,]+)\s*\/\s*([a-z]+)$/i.exec(s);
    if (m) { const u = TU[H.unitKey(m[2], TU)]; if (!u) throw SetErr('t.per-a-time-120-h-or-the-mean.745940', '{0}: a rate (120/h) or the mean interval (30 s)', '{0}：時間あたり（120/h）か平均の間隔（30 s）です', what); return realIn(m[1], what) / u; }
    const iv = timeIn(s, what);
    if (!(iv > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', what);
    return 1 / iv;
  }
  // (1 − an availability) × a period, and a share as per cent: the fraction to the end, then its number
  const downOf = (av, p) => FR.num(FR.mul(FR.sub(FR.ONE, av), FR.R(BigInt(p)))), pc = (r, d) => S0(FR.near(FR.mul(r, FR.R(100n)), d), d) + A.PCT;
  // a time in seconds shown as h min s
  function hms(sec) {
    if (!Number.isFinite(sec)) return '∞';
    if (sec < 1) return S0(sec * 1000, 4) + ' ms';
    if (sec < 60) return S0(sec, 4) + ' s';
    const r = Math.round(sec), big = r >= 86400, v = [Math.floor(r / 86400), Math.floor(r % 86400 / 3600), Math.floor(r % 3600 / 60), big ? 0 : r % 60], u = ['d', 'h', 'min', 's'];
    if (big && r % 60 >= 30) { v[2]++; if (v[2] === 60) { v[2] = 0; v[1]++; if (v[1] === 24) { v[1] = 0; v[0]++; } } }
    const i0 = v.findIndex((x) => x), i1 = 3 - v.slice().reverse().findIndex((x) => x);
    return v.slice(i0, i1 + 1).map((x, k) => x + ' ' + u[i0 + k]).join(' ');
  }
  // data: bytes as a fraction { n, d } of BigInts; "2 TB", "500 GiB", "8 Gbit", "1.5 MB"; KB, MB … as 1000 or 1024 (kb: 'si' or 'jedec')
  const PFX = ['', 'k', 'M', 'G', 'T', 'P', 'E'];
  function sizeIn(t, what, kb) {
    const s = jpU(t).replace(/bytes?$/i, 'B');
    const m = /^([\d.,]+)\s*([kKMGTPE]?)(i?)(B|bit|b)$/.exec(s);
    if (!m) throw SetErr('t.an-amount-of-data-2-tb-500.eae8b4', '{0}: an amount of data (2 TB, 500 GiB, 8 Gbit)', '{0}：データ量です（2 TB、500 GiB、8 Gbit）', what);
    const v = numIn(m[1], what);
    const [, , pf, bi, u] = m;
    const k = PFX.indexOf(pf === 'K' ? 'k' : pf);
    const base = bi || (kb === 'jedec' && pf && u === 'B') ? 1024n : 1000n;
    const f = base ** BigInt(k);
    const [mn, md] = u === 'B' ? [1n, 1n] : [1n, 8n];
    const dm = /^(-?)(\d*)(?:\.(\d*))?$/.exec(v);
    const n = BigInt((dm[2] || '0') + (dm[3] || '')), d = 10n ** BigInt((dm[3] || '').length);
    return { n: n * f * mn, d: d * md, unit: (pf === 'K' && !bi ? 'K' : pf) + bi + u, binary: base === 1024n };
  }
  // a data rate in bytes per second ("200 MB/s", "1 Gbit/s", "100 Mbps")
  function bpsIn(t, what) {
    const s = jpU(t).replace(/([kKMGT]?)bps$/, (x, p) => (p === 'K' ? 'k' : p) + 'bit/s');
    const m = /^(.*?)\s*\/\s*s$/.exec(s);
    if (!m) throw SetErr('t.a-data-rate-200-mb-s-1-gbit.f0d956', '{0}: a data rate (200 MB/s, 1 Gbit/s)', '{0}：データの速さです（200 MB/s、1 Gbit/s）', what);
    const b = sizeIn(m[1], what, 'si');
    return Number(b.n) / Number(b.d);
  }
  const fracNum = (f) => Number(f.n) / Number(f.d);
  // bytes in the largest SI unit, 4 digits
  const bShort = (x) => { let k = 0; while (Math.abs(x) >= 1000 && k < 6) { x /= 1000; k++; } return S0(x, 4) + ' ' + (PFX[k] || '') + 'B'; };
  // a fraction of BigInts divided by a power, shown: exact when it ends in up to 12 decimals, else ≈ 10 digits
  function fracShow(n, d) {
    const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
    const k = g(n < 0n ? -n : n, d) || 1n; n /= k; d /= k;
    let dd = d, a = 0, b = 0;
    while (dd % 2n === 0n) { dd /= 2n; a++; }
    while (dd % 5n === 0n) { dd /= 5n; b++; }
    const pl = Math.max(a, b);
    if (dd === 1n && pl <= 12) { const q = n * 10n ** BigInt(pl) / d; let t = q.toString().padStart(pl + 1, '0'); if (pl) t = t.slice(0, t.length - pl) + '.' + t.slice(t.length - pl); t = t.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); return show(t, false); }
    return showN(Number(n) / Number(d), 10);
  }

  // ------------------------------------------------------------ text and bytes
  const hex2 = (b) => b.toString(16).toUpperCase().padStart(2, '0');
  const utf8 = (t) => new TextEncoder().encode(t);
  // Shift_JIS as the WHATWG encoder does it: ASCII and U+0080 as bytes, ¥ 0x5C, ‾ 0x7E, half-width katakana 0xA1–0xDF, − as －, else the
  // first pointer of the index (without 8272–8835) — the index read back from the browser's own Shift_JIS decoder
  let SJ = null;
  function sjMap() {
    if (SJ) return SJ;
    SJ = new Map();
    let dec;
    try { dec = new TextDecoder('shift_jis'); } catch (e) { return SJ; }
    const b = new Uint8Array(2);
    for (let lead = 0x81; lead <= 0xfc; lead++) {
      if (lead > 0x9f && lead < 0xe0) continue;
      for (let tr = 0x40; tr <= 0xfc; tr++) {
        if (tr === 0x7f) continue;
        const ptr = (lead - (lead < 0xa0 ? 0x81 : 0xc1)) * 188 + (tr - (tr < 0x7f ? 0x40 : 0x41));
        if (ptr >= 8272 && ptr <= 8835) continue;
        b[0] = lead; b[1] = tr;
        const ch = dec.decode(b);
        if (ch.length && ch !== '�' && Array.from(ch).length === 1 && !SJ.has(ch)) SJ.set(ch, [lead, tr]);
      }
    }
    return SJ;
  }
  // ((2.0.0, the review of 12-07 16:14, 30) the characters of JIS X 0208 that Windows (CP932) maps to other code points: 〜 (U+301C) is
  // 81 60 as ～ (U+FF5E) is, and so − ‖ — ¢ £ ¬; either form is written, the JIS one with a note of what Windows reads back)
  const SJ_JIS = { 0x301c: 0xff5e, 0x2212: 0xff0d, 0x2016: 0x2225, 0x2014: 0x2015, 0xa2: 0xffe0, 0xa3: 0xffe1, 0xac: 0xffe2 };
  function sjis(cp) {
    if (cp <= 0x80) return [cp];
    if (cp === 0xa5) return [0x5c];
    if (cp === 0x203e) return [0x7e];
    if (cp >= 0xff61 && cp <= 0xff9f) return [cp - 0xff61 + 0xa1];
    if (SJ_JIS[cp]) cp = SJ_JIS[cp];
    return sjMap().get(String.fromCodePoint(cp)) || null;
  }
  const SJ_NAME = () => T('t.shift-jis-cp932-of-windows.701a15', 'Shift_JIS (CP932 of Windows)', 'Shift_JIS（Windows の CP932）');
  const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  // a character shown: control characters and spaces by their names
  const CTRL = { 0: 'NUL', 9: 'TAB', 10: 'LF', 13: 'CR', 27: 'ESC', 32: 'SP', 127: 'DEL', 160: 'NBSP', 0x200b: 'ZWSP', 0x200d: 'ZWJ', 0xfeff: 'BOM', 0x3000: 'IDSP' };
  const chShow = (cp) => (CTRL[cp] !== undefined ? '‹' + CTRL[cp] + '›' : cp < 32 ? '‹' + hex2(cp) + '›' : (cp >= 0xfe00 && cp <= 0xfe0f) ? '‹VS' + (cp - 0xfdff) + '›' : String.fromCodePoint(cp));
  // a hex dump: 16 bytes a line, the offset, the bytes and the ASCII
  function hexDump(bytes, max) {
    const n = Math.min(bytes.length, max), out = [];
    for (let i = 0; i < n; i += 16) {
      const row = Array.from(bytes.subarray(i, Math.min(i + 16, n)));
      out.push(i.toString(16).padStart(8, '0') + '  ' + row.map(hex2).join(' ').padEnd(47, ' ') + '  ' + row.map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : '.')).join(''));
    }
    return out.join('\n');
  }
  // bytes typed as hex ("E3 81 82", "e38182", "0xE3,0x81", "\\xe3\\x81"), Base64 or %-escapes
  function bytesIn(t, fmt) {
    const s = String(t || '').trim();
    if (!s) return null;
    if (fmt === 'b64') {
      const c = s.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
      if (!/^[A-Za-z0-9+/]*={0,2}$/.test(c)) throw SetErr('t.not-base64-only-a-z-a-z-0-9.82d4ca', 'Not Base64: only A–Z, a–z, 0–9, + / (or - _) and = at the end', 'Base64 ではありません：使える文字は A–Z・a–z・0–9・+ /（または - _）と最後の =');
      let bin; try { bin = atob(c.padEnd(Math.ceil(c.length / 4) * 4, '=')); } catch (e) { throw SetErr('t.not-base64-only-a-z-a-z-0-9.82d4ca', 'Not Base64: only A–Z, a–z, 0–9, + / (or - _) and = at the end', 'Base64 ではありません：使える文字は A–Z・a–z・0–9・+ /（または - _）と最後の ='); }
      return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    }
    if (fmt === 'url') {
      const out = [];
      const enc = new TextEncoder();
      for (let i = 0; i < s.length;) {
        if (s[i] === '%' && /^[0-9a-f]{2}$/i.test(s.slice(i + 1, i + 3))) { out.push(parseInt(s.slice(i + 1, i + 3), 16)); i += 3; }
        else if (s[i] === '+') { out.push(32); i++; }
        else { const cp = s.codePointAt(i); out.push(...enc.encode(String.fromCodePoint(cp))); i += cp > 0xffff ? 2 : 1; }
      }
      return Uint8Array.from(out);
    }
    const c = s.replace(/0x|\\x/gi, ' ').replace(/[\s,:;-]+/g, ' ').trim();
    const toks = c.split(' ').filter(Boolean);
    const hx = toks.every((x) => x.length <= 2) ? toks.map((x) => x.padStart(2, '0')).join('') : toks.join('');
    if (!/^[0-9a-f]*$/i.test(hx)) throw SetErr('t.not-hex.252c13', 'Not hex: {0}', '16 進ではありません：{0}', H.clipT((hx.match(/[^0-9a-f]+/i) || [''])[0], 12));
    if (hx.length % 2) throw SetErr('t.an-odd-number-of-hex-digits.fc6f77', 'An odd number of hex digits', '16 進の桁数が奇数です');
    return Uint8Array.from(hx.match(/../g) || [], (x) => parseInt(x, 16));
  }
  // CRC-32 (IEEE 802.3, as zip and PNG): reflected, polynomial 0xEDB88320, start and end ~0
  let CRCT = null;
  function crc32(bytes) {
    if (!CRCT) { CRCT = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRCT[n] = c >>> 0; } }
    let c = 0xffffffff;
    for (const b of bytes) c = CRCT[(c ^ b) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  const hexOf = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  Object.assign(Q._.prac, { sjis, crc32, bytesIn, utf8 });

  // ------------------------------------------------------------ time: UNIX time, ISO 8601, a zone as an offset or a name (Asia/Tokyo)
  // ((2.0.0, the review of 12-07 16:28, 33) an abbreviation (EST, JST, IST, CST …) was tied silently by the browser to a zone (CST → America/
  // Chicago with its summer time, IST → India, BST → Dhaka, AST → Anchorage). Now it is the fixed offset it names, and said in one line: the
  // zone with its summer time, and the other meanings of the same letters. [offset in minutes, the zone, s: standard time of a zone with summer
  // time, d: its summer time, n: no summer time, the other meanings]
  const TZ_ABBR = {
    EST: [-300, 'America/New_York', 's'], EDT: [-240, 'America/New_York', 'd'], CST: [-360, 'America/Chicago', 's', 'Asia/Shanghai +08:00, America/Havana −05:00'], CDT: [-300, 'America/Chicago', 'd'],
    MST: [-420, 'America/Denver', 's', 'America/Phoenix −07:00'], MDT: [-360, 'America/Denver', 'd'], PST: [-480, 'America/Los_Angeles', 's', 'Asia/Manila +08:00'], PDT: [-420, 'America/Los_Angeles', 'd'],
    AKST: [-540, 'America/Anchorage', 's'], AKDT: [-480, 'America/Anchorage', 'd'], HST: [-600, 'Pacific/Honolulu', 'n'], AST: [-240, 'America/Halifax', 's', 'Asia/Riyadh +03:00'], ADT: [-180, 'America/Halifax', 'd'],
    NST: [-210, 'America/St_Johns', 's'], NDT: [-150, 'America/St_Johns', 'd'], BRT: [-180, 'America/Sao_Paulo', 'n'], ART: [-180, 'America/Argentina/Buenos_Aires', 'n'], PET: [-300, 'America/Lima', 'n'],
    WET: [0, 'Europe/Lisbon', 's'], WEST: [60, 'Europe/Lisbon', 'd'], BST: [60, 'Europe/London', 'd', 'Asia/Dhaka +06:00'], IST: [330, 'Asia/Kolkata', 'n', 'Europe/Dublin +01:00, Asia/Jerusalem +02:00'],
    CET: [60, 'Europe/Paris', 's'], MET: [60, 'Europe/Paris', 's'], CEST: [120, 'Europe/Paris', 'd'], EET: [120, 'Europe/Athens', 's'], EEST: [180, 'Europe/Athens', 'd'], MSK: [180, 'Europe/Moscow', 'n'],
    WAT: [60, 'Africa/Lagos', 'n'], CAT: [120, 'Africa/Maputo', 'n'], SAST: [120, 'Africa/Johannesburg', 'n'], EAT: [180, 'Africa/Nairobi', 'n'], PKT: [300, 'Asia/Karachi', 'n'], NPT: [345, 'Asia/Kathmandu', 'n'],
    ICT: [420, 'Asia/Bangkok', 'n'], WIB: [420, 'Asia/Jakarta', 'n'], SGT: [480, 'Asia/Singapore', 'n'], HKT: [480, 'Asia/Hong_Kong', 'n'], PHT: [480, 'Asia/Manila', 'n'], AWST: [480, 'Australia/Perth', 'n'],
    JST: [540, 'Asia/Tokyo', 'n'], KST: [540, 'Asia/Seoul', 'n'], ACST: [570, 'Australia/Adelaide', 's', 'Australia/Darwin +09:30'], ACDT: [630, 'Australia/Adelaide', 'd'], AEST: [600, 'Australia/Sydney', 's', 'Australia/Brisbane +10:00'],
    AEDT: [660, 'Australia/Sydney', 'd'], ChST: [600, 'Pacific/Guam', 'n'], NZST: [720, 'Pacific/Auckland', 's'], NZDT: [780, 'Pacific/Auckland', 'd']
  };
  function zoneOf(t) {
    const s = String(t || '').trim();
    if (!s) { let n = 'UTC'; try { n = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { } return { name: n }; }
    if (/^(utc|gmt|z)$/i.test(s)) return { fixed: 0, label: 'UTC' };
    const ab = Object.prototype.hasOwnProperty.call(TZ_ABBR, s) ? TZ_ABBR[s] : /^[A-Za-z]{2,5}$/.test(s) && Object.prototype.hasOwnProperty.call(TZ_ABBR, s.toUpperCase()) && s.toUpperCase() !== 'CHST' ? TZ_ABBR[s.toUpperCase()] : null;
    if (ab) {
      const [o, zone, kind, other] = ab, k = Object.keys(TZ_ABBR).find((x) => TZ_ABBR[x] === ab);
      const base = (kind === 'd' ? TF('t.read-as-fixed-the-summer.8f16c8', 'Read {0} as {1} fixed (the summer time of {2}).', '{0} を {1} 固定（{2} の夏時間）として読みました。', k, offS(o), zone)
        : kind === 's' ? TF('t.read-as-fixed-no-summer-time.7f6fb2', 'Read {0} as {1} fixed (no summer time). With its summer time: {2}.', '{0} を {1} 固定（夏時間なし）として読みました。夏時間も入れるなら {2}。', k, offS(o), zone)
          : TF('t.read-as-fixed-has-no-summer.477375', 'Read {0} as {1} fixed ({2} has no summer time).', '{0} を {1} 固定として読みました（{2} には夏時間がありません）。', k, offS(o), zone))
;
      const note = other ? TF('t.is-also-used-for.c429c1', '{0} {1} is also used for {2}.', '{0}{1} はほかの意味にも使われます：{2}。', base, k, other) : base;
      return { fixed: o, label: k + ' ' + offS(o), note };
    }
    // ((2.2.1, TM-1) the sign is one of + - −: written [+-−] it was a range that holds the digits and the letters, and 09:00 was read −9:00)
    const m = /^(?:utc|gmt)?\s*([+\-−])(\d{1,2})(?::?(\d{2}))?$/i.exec(s);
    if (m) { const o = (m[1] === '+' ? 1 : -1) * (Number(m[2]) * 60 + Number(m[3] || 0)); if (Math.abs(o) > 14 * 60) throw SetErr('t.an-offset-from-14-00-to-14.a533d9', 'An offset from −14:00 to +14:00', 'オフセットは −14:00〜+14:00 です'); return { fixed: o, label: offS(o) }; }
    try { new Intl.DateTimeFormat('en-US', { timeZone: s }).format(0); } catch (e) { throw SetErr('t.not-a-time-zone-09-00-utc.4528cc', 'Not a time zone: {0} (+09:00, UTC, Asia/Tokyo)', 'タイムゾーンとして読めません：{0}（+09:00、UTC、Asia/Tokyo）', H.clipT(s, 30)); }
    return { name: s };
  }
  const offS = (o) => (o < 0 ? '−' : '+') + String(Math.floor(Math.abs(o) / 60)).padStart(2, '0') + ':' + String(Math.abs(o) % 60).padStart(2, '0');
  const offA = (o) => offS(o).replace('−', '-');
  // the offset in minutes of a zone at an instant
  function offAt(z, ms) {
    if (z.fixed !== undefined) return z.fixed;
    const f = new Intl.DateTimeFormat('en-US', { timeZone: z.name, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = {}; for (const x of f.formatToParts(new Date(ms))) p[x.type] = Number(x.value);
    const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour === 24 ? 0 : p.hour, p.minute, p.second);
    return Math.round((wall - Math.floor(ms / 1000) * 1000) / 60000);
  }
  // ((2.2.1, NG-702) a time is { sec, ms }: the seconds after 1970 as the decimal typed, every digit, and the whole milliseconds of the date (down))
  function timeAt(sec) {
    const e = sec.e + 3, p = 10n ** BigInt(Math.abs(e)), n = e >= 0 ? sec.m * p : (sec.m - ((sec.m % p) + p) % p) / p;
    return { sec, ms: Number(n) }; // num-ok: count (beyond 8.64e15 it is refused as no date)
  }
  const secText = (r) => H.NUMS.decText(r.sec);
  const isoAt = (r, o) => { const d = new Date(Math.floor(r.ms / 1000) * 1000 + o * 60000); if (!(Math.abs(r.ms + o * 60000) <= 8.64e15)) return '—';
    const f = H.NUMS.decText(H.NUMS.decAdd(r.sec, H.NUMS.dec(BigInt(-Math.floor(r.ms / 1000)), 0))).slice(2); // (0.5 → 5)
    let s = d.toISOString().replace(/\.000Z$/, '') + (f ? '.' + f.padEnd(3, '0') : ''); if (d.getUTCFullYear() < 0 || d.getUTCFullYear() > 9999) s = s.replace(/^([+-])0*(\d+)/, '$1$2'); return s + (o === 0 ? 'Z' : offA(o)); };
  // a line read as a time: a number (UNIX seconds; milliseconds when "ms" or 13 digits or more) or ISO 8601 (a wall time without an offset is in the zone)
  function timeLine(l, z) {
    const s = String(l).trim();
    const n = /^([-−]?[\d.,\s_']+?)\s*(ms|s)?$/i.exec(s), v = n ? H.NUMS.readField(n[1].replace(/'/g, ''), H.numFormat()) : null;
    if (v && v.kind === 'num') {
      const x = H.NUMS.parseDec(v.dec), E11 = H.NUMS.dec(1n, 11), how = n[2] ? n[2].toLowerCase() : H.NUMS.decCmp(x.m < 0n ? H.NUMS.dec(-x.m, x.e) : x, E11) >= 0 ? 'ms' : 's';
      return Object.assign(timeAt(how === 'ms' ? H.NUMS.dec(x.m, x.e - 3) : x), { how });
    }
    const m = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?)?\s*(Z|[+\-−]\d{2}:?\d{2})?$/i.exec(s);
    if (!m) throw SetErr('t.not-a-time-1796548260-2026.3ee6f0', 'Not a time: {0} (1796548260, 2026-12-06T18:11:00+09:00)', '時刻として読めません：{0}（1796548260、2026-12-06T18:11:00+09:00）', H.clipT(s, 30));
    const [Y, Mo, D, h, mi, se] = [m[1], m[2], m[3], m[4] || 0, m[5] || 0, m[6] || 0].map(Number);
    const wall = Date.UTC(Y, Mo - 1, D, h, mi, se);
    const at = (o, how) => Object.assign(timeAt(H.NUMS.decAdd(H.NUMS.dec(BigInt(wall - o * 60000), -3), H.NUMS.parseDec('0.' + (m[7] || '0')))), { how });
    const back = new Date(wall);
    if (back.getUTCFullYear() !== Y || back.getUTCMonth() !== Mo - 1 || back.getUTCDate() !== D || h > 23 || mi > 59 || se > 59) throw SetErr('t.no-such-date-or-time.c1c7ec', 'No such date or time: {0}', 'その日付や時刻はありません：{0}', s);
    let o;
    if (m[8]) { o = /z/i.test(m[8]) ? 0 : ((m[8][0] === '+' ? 1 : -1) * (Number(m[8].slice(1, 3)) * 60 + Number(m[8].slice(-2)))); return at(o, 'iso'); }
    o = offAt(z, wall); o = offAt(z, wall - o * 60000);
    // ((2.2.1, TM-2) a time that the clock of the zone leaves out, when summer time begins: it was read an hour early without a word)
    if (offAt(z, wall - o * 60000) !== o) throw SetErr('t.no-such-date-or-time.c1c7ec', 'No such date or time: {0}', 'その日付や時刻はありません：{0}', H.clipT(s, 30));
    return at(o, 'local');
  }
  function isoWeek(d) {
    const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
    const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + '-W' + String(Math.ceil(((t - y0) / 86400000 + 1) / 7)).padStart(2, '0');
  }
  // ------------------------------------------------------------ whole numbers with a width (BigInt): 0x…, 0b…, 0o…, decimal, − in two's complement
  function intIn(t, what, w) {
    const s = String(t || '').trim().replace(/[_\s]/g, '').replace(/^−/, '-');
    if (!s) return null;
    const m = /^(-?)(0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+)$/i.exec(s);
    if (!m) throw SetErr('t.a-whole-number-182-0xb6.0a4775', '{0}: a whole number (182, 0xB6, 0b1011_0110)', '{0}：整数です（182、0xB6、0b1011_0110）', what);
    let v = BigInt(m[2].toLowerCase().startsWith('0o') ? '0o' + m[2].slice(2) : m[2]);
    const M = (1n << BigInt(w)) - 1n;
    if (m[1]) { if (v > (1n << BigInt(w - 1))) throw SetErr('t.does-not-fit-in-bits.d792cc', '{0}: does not fit in {1} bits', '{0}：{1} ビットに入りません', what, w); v = (-v) & M; }
    if (v > M) throw SetErr('t.does-not-fit-in-bits.d792cc', '{0}: does not fit in {1} bits', '{0}：{1} ビットに入りません', what, w);
    return v;
  }
  const binG = (v, w) => v.toString(2).padStart(w, '0').replace(/(\d{4})(?=\d)/g, '$1 ');
  const hexW = (v, w) => '0x' + v.toString(16).toUpperCase().padStart(Math.ceil(w / 4), '0');
  const signed = (v, w) => (v >> BigInt(w - 1) & 1n ? v - (1n << BigInt(w)) : v);
  const sgn = (v, w) => signed(v, w).toString().replace('-', '−');
  // ------------------------------------------------------------ colours: #rgb, #rrggbb, rgb(…), "r g b", hsl(…); WCAG 2 relative luminance
  function colIn(t, what) {
    const s = String(t || '').trim().toLowerCase();
    if (!s) return null;
    let m;
    if ((m = /^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(s))) { let h = m[1]; if (h.length <= 4) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
    if ((m = /^(?:rgba?\s*\()?\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*(?:[,/]\s*[\d.]+%?\s*)?\)?$/.exec(s))) { const c = m.slice(1, 4).map(Number); if (c.some((x) => x > 255)) throw SetErr('t.each-of-r-g-b-from-0-to-255.675039', '{0}: each of r, g, b from 0 to 255', '{0}：r・g・b はそれぞれ 0〜255 です', what); return c; }
    if ((m = /^hsla?\s*\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%\s*(?:[,/]\s*[\d.]+%?\s*)?\)$/.exec(s))) return hsl2rgb(Number(m[1]), Number(m[2]) / 100, Number(m[3]) / 100).map(Math.round);
    const named = { white: [255, 255, 255], black: [0, 0, 0], red: [255, 0, 0], green: [0, 128, 0], blue: [0, 0, 255], gray: [128, 128, 128], grey: [128, 128, 128], yellow: [255, 255, 0], orange: [255, 165, 0] };
    if (named[s]) return named[s].slice();
    throw SetErr('t.a-colour-1b2130-rgb-27-33-48.dd9aa6', '{0}: a color (#1b2130, rgb(27, 33, 48), hsl(222, 28%, 15%))', '{0}：色です（#1b2130、rgb(27, 33, 48)、hsl(222, 28%, 15%)）', what);
  }
  function hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
  }
  function rgb2hsl(c) {
    const [r, g, b] = c.map((x) => x / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? 60 * (((g - b) / d) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
    return [(h + 360) % 360, s, l];
  }
  const lin = (x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hexC = (c) => '#' + c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  Object.assign(Q._.prac, { downOf, timeLine, secText, zoneOf, offAt, isoAt, intIn, colIn, ratio, lum, rgb2hsl });

  // a line of the VLSM: "Tokyo 400", "Tokyo: 1,000", "Tokyo400", or the hosts alone. ((2.3.1, VL-1) of "Tokyo 1,000" the last digits were taken, 0 hosts, and of "Lab 1 000" and "Lab 40.5" too,
  // with no word: the number is read as in every tool, with its groups, and what is no whole number is said)
  function hostLine(l, i) {
    const bad = () => SetErr('t.line-a-name-and-the-number.f4e5af', 'Line {0}: a name and the number of hosts', '{0} 行目：名前とホスト数', i + 1);
    // (the last word: a number alone, or the end of a name, LAN1,200)
    const w = /^(?:(.*?)[\s:：,;]*(?<=^|[\s:：;]))?([\d.,]+)$/.exec(l), m = w || /^(.*[^\d.,\s:：]\d*[,;]|.*[^\d.,])(\d+)$/.exec(l), g = A.commaMode() ? '.' : ',';
    if (!m || !(/^(?:0|[1-9]\d*)$/.test(m[2]) || (/^[1-9]\d{0,2}(?:[.,]\d{3})+$/.test(m[2]) && m[2].replace(/\d/g, '').split('').every((c) => c === g)))) throw bad();
    if (/(?:^|[\s:：,;])[-−+]\s*$/.test(m[1] || '') || (!w && /(?:^|[\s:：,;])\d[\d.,]*e[-−+]?$/i.test(m[1] || ''))) throw bad(); // ((2.4.0, TL-6, A15) −5, Tokyo:-5, 1e30 and Tokyo 1e3 are no names "−", "Tokyo:-", "1e", "Tokyo 1e" with the hosts after them)
    const name = (m[1] || '').replace(/[\s:：,;]+$/, '') || '#' + (i + 1);
    return { name, h: H.countIn(m[2], name, { min: 0 }), i };
  }
  Object.assign(Q._.prac, { hostLine });

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'v4s', label: T('t.ipv4-split-vlsm.d66df5', 'IPv4: split, VLSM', 'IPv4：分割・VLSM'),
      fields: [['net', TC('IP', 't.network.53ebc5', 'Network', 'ネットワーク'), '10.20.0.0/22', { keys: 'ip' }],
        ['need', T('t.subnets-a-number-8-a-prefix.294137', 'Subnets: a number (8), a prefix (/26), or each subnet’s hosts, one per line (name and hosts, VLSM)', 'サブネット：数（8）、プレフィックス（/26）、または 1 行に 1 つずつ名前とホスト数（VLSM）'), 'Tokyo 400\nOsaka 200\nLab 50\nWAN link 2', { multi: true, rows: 4, keys: 'named' }]],
      ex: [[T('t.vlsm-by-hosts.ce2b23', 'VLSM by hosts', 'ホスト数で VLSM'), { net: '10.20.0.0/22', need: 'Tokyo 400\nOsaka 200\nLab 50\nWAN link 2' }], [T('t.8-equal-subnets.ecde4d', '8 equal subnets', '8 つに等分'), { net: '172.16.32.0/20', need: '8' }],
        [T('t.by-prefix.ff764e', 'By prefix', 'プレフィックスで'), { net: '192.168.40.0/24', need: '/27' }], [T('t.too-big.396ffc', 'Too big', '入らない'), { net: '192.168.7.0/24', need: 'Floor 1 120\nFloor 2 120\nFloor 3 30' }]],
      hint: T('t.equal-subnets-borrow-k-host.8d41a5', 'Equal subnets: borrow k host bits so that 2^k ≥ the number; the new prefix is the old one + k and each subnet has 2^(32 − prefix) addresses (2 fewer hosts: the network and broadcast addresses). VLSM: the largest first, each one the smallest block of 2^n addresses with 2^n − 2 ≥ its hosts, placed on a boundary of its size. Up to 65,536 subnets (256 shown, all in the table copy).', '等分：2^k ≥ 数になるようにホスト部から k ビット借ります。新しいプレフィックスは元 + k、各サブネットのアドレスは 2^(32 − プレフィックス) 個（ホストはネットワークアドレスとブロードキャストの 2 つ少ない）。VLSM：大きいものから順に、2^n − 2 ≥ ホスト数となる最小の 2^n 個のブロックを、その大きさの境目に置きます。サブネットは 65,536 個まで（表示は 256 個、表としてコピーにはすべて）。'),
      input: (v) => v.net + ' → ' + H.oneLine(v.need),
      compute: async (v) => {
        if (!opt(v.net) || !opt(v.need)) return null;
        const N = net4(v.net), size = 2 ** (32 - N.p), notes = [], steps = [];
        if (N.set) notes.push(TF('t.has-host-bits-the-network-is.076dd8', '{0} has host bits; the network is {1}', '{0} にはホスト部があります。ネットワークは {1}', v.net.trim(), cidr(N.net, N.p)));
        const L = H.lines(v.need, 512);
        const head = ['#', T('t.subnet.3678f1', 'Subnet', 'サブネット'), T('t.first-host.c9f3b9', 'First host', '先頭ホスト'), T('t.last-host.b15ba3', 'Last host', '最終ホスト'), T('t.broadcast.77ca3f', 'Broadcast', 'ブロードキャスト'), T('t.hosts.53103a', 'Hosts', 'ホスト数')];
        const one = L.length === 1 && /^\/?\s*\d+$/.test(L[0]) ? L[0].replace(/\s/g, '') : L.length === 1 && /^[\d.,]+$/.test(L[0]) ? String(hostLine(L[0], 0).h) : null;
        if (one !== null) {
          let q;
          if (one[0] === '/') { q = Number(one.slice(1)); if (q < N.p || q > 32) throw SetErr('t.the-new-prefix-must-be-from.ca61ad', 'The new prefix must be from /{0} to /32', '新しいプレフィックスは /{0}〜/32 です', N.p); steps.push(TF('t.bits-borrowed-2-subnets.828a3f', '/{0} → /{1}: {2} bits borrowed, 2^{2} = {3} subnets', '/{0} → /{1}：{2} ビット借りる、2^{2} = {3} 個のサブネット', N.p, q, q - N.p, G(2 ** (q - N.p)))); }
          else {
            const n = Number(one); if (n < 1) throw SetErr('t.at-least-1-subnet.33060f', 'At least 1 subnet', 'サブネットは 1 つ以上です');
            const k = Math.ceil(Math.log2(n) - 1e-12); q = N.p + k;
            if (q > 32) throw SetErr('t.subnets-do-not-fit-in.ad01c8', '{0} subnets do not fit in /{1}', '/{1} に {0} 個のサブネットは入りません', n, N.p);
            steps.push(TF('t.2-borrow-bits.073337', '2^{0} = {1} ≥ {2}: borrow {0} bits, /{3} → /{4}', '2^{0} = {1} ≥ {2}：{0} ビット借りて /{3} → /{4}', k, G(2 ** k), n, N.p, q));
          }
          if (q - N.p > 16) throw SetErr('t.up-to-subnets.156582', 'Up to {0} subnets', 'サブネットは {0} 個までです', '65,536');
          const cnt = 2 ** (q - N.p), sz = 2 ** (32 - q);
          steps.push(TF('t.each-subnet-2-addresses.a7cbe3', 'Each subnet: 2^{0} = {1} addresses, {2} hosts; mask {3}', '各サブネット：2^{0} = {1} 個のアドレス、ホスト {2} 個、マスク {3}', 32 - q, G(sz), G(hostsOf(q)), ipStr(maskOf(q))));
          const oct = Math.ceil(q / 8), stepO = 2 ** (8 * oct - q);
          if (q % 8 !== 0) steps.push(TF('t.the-subnets-go-up-by-in.1bfd05', 'The subnets go up by {0} in octet {1}', 'サブネットは第 {1} オクテットで {0} ずつ進む', stepO, oct));
          const rows = [], lrows = [];
          for (let i = 0; i < cnt; i++) {
            const a = (N.net + i * sz) >>> 0, b = a + sz - 1;
            const r = [String(i + 1), cidr(a, q), q >= 31 ? ipStr(a) : ipStr(a + 1), q >= 31 ? ipStr(b) : ipStr(b - 1), q >= 31 ? '—' : ipStr(b), G(hostsOf(q))];
            rows.push(r); if (i < 256) lrows.push(lkRow('b' + i, r));
          }
          const blocks = rows.slice(0, 64).map((r, i) => ({ a: N.net + i * sz, n: sz, label: r[1] }));
          return { ans: TF('t.subnets-of.50f6a5', '{0} subnets of /{1}', '/{1} のサブネット {0} 個', G(cnt), q), sub: TF('t.hosts-each.85cb10', '({0} hosts each)', '（各ホスト {0}）', G(hostsOf(q))), note: notes.join(' · ') + (cnt > 256 ? (notes.length ? ' · ' : '') + TF('t.the-first-of-rows-shown-all.9087d1', 'The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 256, G(cnt)) : ''), steps,
            blocks: [rangeBar(N.net, size, blocks, cidr(N.net, N.p)), table(head, lrows)], answer: TF('t.subnets-of.50f6a5', '{0} subnets of /{1}', '/{1} のサブネット {0} 個', G(cnt), q) + ': ' + rows.slice(0, 4).map((r) => r[1]).join(LJ()) + (cnt > 4 ? ' …' : ''), table: { head, rows, title: cidr(N.net, N.p) } };
        }
        // VLSM: "name hosts" a line (a number alone: hosts with a number for the name)
        const want = L.map((l, i) => hostLine(l, i));
        const need = want.map((w) => { let n = 0; while (2 ** n - 2 < w.h || n < 2) n++; return Object.assign(w, { bits: n, sz: 2 ** n, q: 32 - n }); });
        const order = need.slice().sort((a, b) => b.sz - a.sz || a.i - b.i);
        const total = order.reduce((t, w) => t + w.sz, 0);
        if (total > size) throw SetErr('t.it-does-not-fit-addresses.51f65f', 'It does not fit: {0} addresses are needed, /{1} has {2}', '入りません：{0} 個のアドレスが必要ですが、/{1} は {2} 個です', G(total), N.p, G(size));
        let at = N.net;
        for (const w of order) { at = Math.ceil((at - N.net) / w.sz) * w.sz + N.net; w.a = at; at += w.sz; }
        steps.push(...order.slice(0, 12).map((w) => TF('t.hosts-2-2-at.61366e', '{0}: {1} hosts → 2^{2} − 2 = {3} ≥ {1} → /{4} at {5}', '{0}：ホスト {1} → 2^{2} − 2 = {3} ≥ {1} → /{4}、{5} から', w.name, G(w.h), w.bits, G(w.sz - 2), w.q, ipStr(w.a))));
        const vhead = ['#', T('t.name.709a23', 'Name', '名前'), T('t.needed.27c0ee', 'Needed', '必要'), T('t.subnet.3678f1', 'Subnet', 'サブネット'), T('t.first-host.c9f3b9', 'First host', '先頭ホスト'), T('t.last-host.b15ba3', 'Last host', '最終ホスト'), T('t.broadcast.77ca3f', 'Broadcast', 'ブロードキャスト'), T('t.spare.ffff20', 'Spare', '余り')];
        const rows = order.map((w, i) => [String(i + 1), w.name, G(w.h), cidr(w.a, w.q), ipStr(w.a + 1), ipStr(w.a + w.sz - 2), ipStr(w.a + w.sz - 1), G(w.sz - 2 - w.h)]);
        const freeA = size - total;
        const blocks = order.map((w) => ({ a: w.a, n: w.sz, label: w.name + ' ' + cidr(w.a, w.q) }));
        return { ans: TF('t.subnets-addresses-used.ccf913', '{0} subnets, {1} addresses used', 'サブネット {0} 個、{1} 個のアドレスを使用', order.length, G(total)), sub: TF('t.left-in.05040c', '({0} left in /{1})', '（/{1} の残り {0}）', G(freeA), N.p), note: notes.join(' · '), steps,
          blocks: [rangeBar(N.net, size, blocks, cidr(N.net, N.p)), table(vhead, rows.map((r, i) => lkRow('b' + i, r)))],
          answer: 'VLSM ' + cidr(N.net, N.p) + ': ' + order.map((w) => w.name + ' ' + cidr(w.a, w.q)).join(LJ()), table: { head: vhead, rows, title: 'VLSM ' + cidr(N.net, N.p) } };
      } },
    { k: 'v4a', label: T('t.ipv4-aggregate.877acb', 'IPv4: aggregate', 'IPv4：集約'),
      fields: [['x', T('t.networks-or-addresses-one-a.530a71', 'Networks or addresses, one per line (up to 5000)', 'ネットワークかアドレス（1 行に 1 つ、5000 行まで）'), '10.8.0.0/24\n10.8.1.0/24\n10.8.2.0/23\n10.8.5.0/24', { multi: true, rows: 5, keys: 'ip' }]],
      ex: [[T('t.four-routes.75e6a0', 'Four routes', '4 つの経路'), { x: '10.8.0.0/24\n10.8.1.0/24\n10.8.2.0/23\n10.8.5.0/24' }], [T('t.overlaps.a8f9e7', 'Overlaps', '重なり'), { x: '172.20.0.0/16\n172.20.64.0/18\n172.21.0.0/16\n172.20.200.7' }], [T('t.addresses-in-a-row.fae725', 'Consecutive addresses', '連続したアドレス'), { x: '192.168.3.0\n192.168.3.1\n192.168.3.2\n192.168.3.3\n192.168.3.4' }]],
      hint: T('t.the-networks-are-joined.146e44', 'The networks are joined where they overlap or touch, then each joined range is written as the fewest CIDR blocks (a block of 2^n addresses starts at a multiple of 2^n). The single summary route is the common prefix of the first and the last address: shorter, it may cover addresses that are not in the list.', '重なったり接したりするネットワークをつなぎ、つないだ範囲をそれぞれ最少の CIDR ブロックで書きます（2^n 個のブロックは 2^n の倍数から始まる）。1 本にまとめた経路は、最初と最後のアドレスに共通するプレフィックスです。短くまとめると、一覧にないアドレスまで含むことがあります。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const L = H.lines(v.x, 5000);
        many(L.length);
        if (!L.length) return null;
        const rs = L.map((l, i) => { try { const n = net4(l, true); return [n.net, n.bc]; } catch (e) { throw SetErr('t.line.d9b8b8', 'Line {0}: {1}', '{0} 行目：{1}', i + 1, H.errText(e)); } }).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const merged = [];
        for (const r of rs) { const m = merged[merged.length - 1]; if (m && r[0] <= m[1] + 1) m[1] = Math.max(m[1], r[1]); else merged.push(r.slice()); }
        const blocks = merged.flatMap(([a, b]) => rangeBlocks(a, b));
        const lo = merged[0][0], hi = merged[merged.length - 1][1];
        let cp = 0; while (cp < 32 && ((lo ^ hi) >>> (31 - cp) & 1) === 0) cp++;
        const sn = (lo & maskOf(cp)) >>> 0, cover = 2 ** (32 - cp), have = merged.reduce((t, [a, b]) => t + (b - a + 1), 0);
        const rows = blocks.map(([a, p]) => [cidr(a, p), ipStr(a), ipStr(a + 2 ** (32 - p) - 1), G(2 ** (32 - p))]);
        const head = [T('t.block.82dd2c', 'Block', 'ブロック'), TC('range', 't.from.3f6605', 'From', '最初'), TC('range', 't.to.ae79ea', 'To', '最後'), T('t.addresses.4ca7b9', 'Addresses', 'アドレス数')];
        const steps = [TF('t.lines-ranges-after-joining.c6c17c', '{0} lines → {1} ranges after joining → {2} CIDR blocks', '{0} 行 → つなぐと {1} 範囲 → CIDR ブロック {2} 個', L.length, merged.length, blocks.length),
          TF('t.first-last-the-first-bits.3a35f9', 'First {0}, last {1}: the first {2} bits are the same → {3}', '最初 {0}、最後 {1}：先頭 {2} ビットが同じ → {3}', ipStr(lo), ipStr(hi), cp, cidr(sn, cp))];
        const bitsBox = el('div', { class: 'it-iprows' }, ...[[T('t.first.916a78', 'First', '最初'), lo], [T('t.last.d1c69a', 'Last', '最後'), hi], [T('t.summary.12b71c', 'Summary', 'まとめ'), sn]].map(([n, x]) => el('div', { class: 'it-iprow' }, el('span', { class: 'it-iprow-n', text: n + ' ' + ipStr(x) }), bitsSpan(x, cp))));
        return { ans: TF('t.blocks.672284', '{0} blocks', 'ブロック {0} 個', blocks.length) + ': ' + blocks.slice(0, 3).map(([a, p]) => cidr(a, p)).join(LJ()) + (blocks.length > 3 ? ' …' : ''),
          sub: TF('t.one-route-addresses-more.97d1cc', '(one route: {0}, {1} addresses more than listed)', '（1 本なら {0}、一覧より {1} 個多い）', cidr(sn, cp), G(cover - have)), steps,
          blocks: [block(T('t.the-common-prefix.386f7b', 'The common prefix', '共通のプレフィックス'), el('div', { class: 'it-tw' }, bitsBox)), table(head, rows.slice(0, 500))].concat(rows.length > 500 ? [el('div', { class: 'it-note', text: TF('t.the-first-of-rows-shown-all.9087d1', 'The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 500, G(rows.length)) })] : []),
          answer: blocks.map(([a, p]) => cidr(a, p)).slice(0, 50).join(LJ()) + (blocks.length > 50 ? ' …' : ''), table: { head, rows, title: T('t.ipv4-aggregate.877acb', 'IPv4: aggregate', 'IPv4：集約') } };
      } },
    { k: 'v4c', label: T('t.ipv4-which-network.4c9810', 'IPv4: which network', 'IPv4：どのネットワーク'),
      fields: [['nets', T('t.networks-a-name-after-it-if.c0c51b', 'Networks (a name after it if you like), one per line', 'ネットワーク（後ろに名前も書ける）、1 行に 1 つ'), '10.0.0.0/8 Inside\n10.20.0.0/16 Branch\n10.20.4.0/22 Lab\n0.0.0.0/0 Internet', { multi: true, rows: 4, keys: 'named' }],
        ['addrs', T('t.addresses-one-a-line-up-to.8e3e53', 'Addresses, one per line (up to 5000)', 'アドレス（1 行に 1 つ、5000 行まで）'), '10.20.5.9\n10.20.200.1\n10.3.3.3\n8.8.4.4', { multi: true, rows: 4, keys: 'ip' }]],
      ex: [[T('t.routing-table.5f1947', 'Routing table', 'ルーティングテーブル'), { nets: '10.0.0.0/8 Inside\n10.20.0.0/16 Branch\n10.20.4.0/22 Lab\n0.0.0.0/0 Internet', addrs: '10.20.5.9\n10.20.200.1\n10.3.3.3\n8.8.4.4' }],
        [T('t.allowed-list.15f154', 'Allowed list', '許可リスト'), { nets: '192.168.10.0/25 Office\n192.168.10.128/26 Guests\n203.0.113.16/28 Partner', addrs: '192.168.10.130\n192.168.10.200\n203.0.113.20\n198.51.100.1' }]],
      hint: T('t.each-address-is-checked.9eadfb', 'Each address is checked against every network: (address AND mask) = network. When several contain it, the longest prefix wins (as a router chooses its route). Up to 2000 networks and 5000 addresses.', '各アドレスをすべてのネットワークと比べます：(アドレス AND マスク) = ネットワーク。いくつにも入るときは、プレフィックスがいちばん長いものを選びます（ルーターが経路を選ぶのと同じ）。ネットワークは 2000 行、アドレスは 5000 行まで。'),
      input: (v) => H.oneLine(v.addrs),
      compute: async (v) => {
        const NL = H.lines(v.nets, 2000), AL = H.lines(v.addrs, 5000);
        many(Math.max(NL.length, AL.length));
        if (!NL.length || !AL.length) return null;
        const nets = NL.map((l, i) => { const m = /^(\S+(?:\s+\d{1,3}(?:\.\d{1,3}){3})?)\s*(.*)$/.exec(l); let n; try { n = net4(m[1]); } catch (e) { throw SetErr('t.line.d9b8b8', 'Line {0}: {1}', '{0} 行目：{1}', i + 1, H.errText(e)); } return Object.assign(n, { name: m[2] || cidr(n.net, n.p), mask: maskOf(n.p) }); });
        const head = [T('t.address.d70f93', 'Address', 'アドレス'), TC('IP', 't.network.53ebc5', 'Network', 'ネットワーク'), T('t.name.709a23', 'Name', '名前'), T('t.matches.ee2dbd', 'Matches', '一致')];
        let hit = 0;
        const rows = AL.map((l, i) => {
          const a = ip4(l); if (a === null) throw SetErr('t.address-line.4e0661', 'Address line {0}: {1}', 'アドレスの {0} 行目：{1}', i + 1, H.clipT(l, 24));
          const ms = nets.filter((n) => ((a & n.mask) >>> 0) === n.net);
          const best = ms.reduce((b, n) => (!b || n.p > b.p ? n : b), null);
          if (best) hit++;
          return [ipStr(a), best ? cidr(best.net, best.p) : '—', best ? best.name : T('t.none.71f8e7', 'none', 'なし'), String(ms.length)];
        });
        const ex0 = rows[0], a0 = ip4(AL[0]), m0 = nets.filter((n) => ((a0 & n.mask) >>> 0) === n.net);
        const steps = [TF('t.and-each-mask.f72c93', '{0}: AND each mask', '{0}：それぞれのマスクと AND', ex0[0])].concat(nets.slice(0, 8).map((n) => ipStr(a0) + ' AND ' + ipStr(n.mask) + ' = ' + ipStr((a0 & n.mask) >>> 0) + (((a0 & n.mask) >>> 0) === n.net ? ' = ' + cidr(n.net, n.p) + ' ✓' : ' ≠ ' + ipStr(n.net))));
        if (m0.length > 1) steps.push(TF('t.the-longest-prefix.452cee', 'The longest prefix: /{0} ({1})', 'いちばん長いプレフィックス：/{0}（{1}）', Math.max(...m0.map((n) => n.p)), ex0[2]));
        return { ans: AL.length === 1 ? (rows[0][1] === '—' ? T('t.in-none-of-the-networks.aa8063', 'In none of the networks', 'どのネットワークにも入らない') : rows[0][2] + ' (' + rows[0][1] + ')') : TF('t.of-addresses-matched.223e56', '{0} of {1} addresses matched', '{1} 個のうち {0} 個が一致', G(hit), G(AL.length)),
          steps, blocks: [table(head, rows.slice(0, 500).map((r) => ({ cells: r, cls: r[1] === '—' ? 'it-bad-r' : '' })))].concat(rows.length > 500 ? [el('div', { class: 'it-note', text: TF('t.the-first-of-rows-shown-all.9087d1', 'The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 500, G(rows.length)) })] : []),
          answer: rows.slice(0, 20).map((r) => r[0] + ' → ' + r[2]).join(LJ()) + (rows.length > 20 ? ' …' : ''), table: { head, rows, title: T('t.ipv4-which-network.4c9810', 'IPv4: which network', 'IPv4：どのネットワーク') } };
      } },
    { k: 'v6', label: 'IPv6',
      fields: [['a', T('t.address-and-prefix.f58b95', 'Address and prefix', 'アドレスとプレフィックス'), '2001:db8:4a0:1200::2b/56', { keys: 'ip6' }], ['sub', T('t.split-into-a-longer-prefix.729529', 'Split into (a longer prefix, optional)', '分割（より長いプレフィックス、省略可）'), '/64', { keys: 'ip6' }],
        ['mac', T('t.mac-address-for-eui-64.c3f5ab', 'MAC address for EUI-64 (optional)', 'EUI-64 にする MAC アドレス（省略可）'), '3c:52:a1:07:9e:f4', { keys: 'ip6', units: '-' }], ['chk', T('t.is-this-address-in-it.d3ef86', 'Is this address in it? (optional)', '含まれるかを調べるアドレス（省略可）'), '2001:db8:4a0:12ff::1', { keys: 'ip6' }]],
      ex: [[T('t.a-site-56.059993', 'A site /56', 'サイトの /56'), { a: '2001:db8:4a0:1200::2b/56', sub: '/64', mac: '3c:52:a1:07:9e:f4', chk: '2001:db8:4a0:12ff::1' }], [T('t.link-local.9320d7', 'Link-local', 'リンクローカル'), { a: 'fe80::3e52:a1ff:fe07:9ef4%wlan0/64', sub: '', mac: '', chk: '' }],
        [T('t.zeros-to-compress.ef4cdb', 'Zeros to compress', '0 の省略'), { a: '2001:0db8:0000:0000:0001:0000:0000:00a0/48', sub: '/52', mac: '', chk: '2001:db8:0:f::1' }], [T('t.ipv4-mapped.52dccc', 'IPv4-mapped', 'IPv4 射影'), { a: '::ffff:192.0.2.33/128', sub: '', mac: '', chk: '' }]],
      hint: T('t.128-bits-written-as-8-groups.d94091', '128 bits written as 8 groups of 4 hex digits. Shortened (RFC 5952): leading zeros dropped, the longest run of zero groups (two or more) once as ::, lower case. The network part is the first prefix-length bits; a /64 is one LAN. EUI-64: the MAC split in the middle with ff:fe put in, and the 7th bit of the first byte flipped.', '128 ビットを 4 桁の 16 進 8 組で書きます。省略形（RFC 5952）：先頭の 0 を省き、0 の組がいちばん長く続く所（2 組以上）を 1 回だけ :: にし、小文字で書く。プレフィックス長のビットがネットワーク部で、/64 が 1 つの LAN。EUI-64：MAC を真ん中で分けて ff:fe を入れ、最初のバイトの 7 ビット目を反転します。'),
      input: (v) => v.a + (opt(v.sub) ? ' → ' + v.sub : ''),
      compute: async (v) => {
        if (!opt(v.a)) return null;
        const N = net6(v.a), rows = [], steps = [], notes = [];
        const hostBits = 128 - N.p;
        rows.push([T('t.shortened.f82298', 'Shortened', '省略形'), short6(N.v)], [TC('whole', 't.full.10b28a', 'Full', '完全形'), full6(N.v)], [T('t.kind.e00ac2', 'Kind', '種類'), type6(N.v)]);
        if (N.url) { if (N.port !== null) rows.push([T('t.port.fe0351', 'Port', 'ポート番号'), String(N.port)]); notes.push(N.port !== null ? TF('t.read-as-written-in-a-url-the.0f279a', 'Read as written in a URL: the address in [ ], the port {0}', 'URL の書き方として読みました：[ ] の中がアドレス、ポート番号は {0}', N.port) : T('t.read-as-written-in-a-url-the.33a0cc', 'Read as written in a URL: the address in [ ]', 'URL の書き方として読みました：[ ] の中がアドレス')); }
        if (N.p < 128) rows.push([TC('IP', 't.network.53ebc5', 'Network', 'ネットワーク'), short6(N.net) + '/' + N.p], [T('t.first.916a78', 'First', '最初'), short6(N.net)], [T('t.last.d1c69a', 'Last', '最後'), short6(N.last)], [T('t.addresses.4ca7b9', 'Addresses', 'アドレス数'), pow2(hostBits)]);
        steps.push(TF('t.full.6589eb', 'Full: {0}', '完全形：{0}', full6(N.v)), TF('t.shortened.45b174', 'Shortened: {0}', '省略形：{0}', short6(N.v)));
        if (N.p < 128) steps.push(TF('t.the-first-bits-kept-the.ce4cfb', 'The first {0} bits kept, the other {1} set to 0 → {2}', '先頭 {0} ビットを残し、残り {1} ビットを 0 に → {2}', N.p, hostBits, short6(N.net)));
        const blocks = [block(T('t.the-network-part.a7852e', 'The network part', 'ネットワーク部'), el('div', { class: 'it-iprows' }, el('div', { class: 'it-iprow' }, hexMarked(N.v, N.p))))];
        if (opt(v.sub)) {
          const q = Number(String(v.sub).trim().replace(/^\//, ''));
          if (!Number.isInteger(q) || q < N.p || q > 128) throw SetErr('t.split-into-to-128.630d65', 'Split into /{0} to /128', '/{0}〜/128 に分割します', N.p);
          const k = q - N.p, cnt = 1n << BigInt(k), step = 1n << BigInt(128 - q);
          const show_ = Number(cnt < 16n ? cnt : 16n);
          const srows = [];
          for (let i = 0; i < show_; i++) srows.push([String(i + 1), short6(N.net + BigInt(i) * step) + '/' + q]);
          if (cnt > 16n) srows.push(['…', '…'], [cnt.toString(), short6(N.net + (cnt - 1n) * step) + '/' + q]);
          steps.push(TF('t.2-subnets.15fc62', '/{0} → /{1}: 2^{2} = {3} subnets', '/{0} → /{1}：2^{2} = {3} 個のサブネット', N.p, q, k, pow2(k)));
          rows.push([TF('t.subnets.c19eda', 'Subnets /{0}', '/{0} のサブネット', q), pow2(k)]);
          blocks.push(block(TF('t.subnets.c19eda', 'Subnets /{0}', '/{0} のサブネット', q), table(['#', T('t.subnet.3678f1', 'Subnet', 'サブネット')], srows)));
        }
        if (opt(v.mac)) {
          const hx = String(v.mac).toLowerCase().replace(/[^0-9a-f]/g, '');
          if (hx.length !== 12) throw SetErr('t.a-mac-address-has-12-hex.4bd022', 'A MAC address has 12 hex digits (3c:52:a1:07:9e:f4)', 'MAC アドレスは 16 進 12 桁です（3c:52:a1:07:9e:f4）');
          const b = hx.match(/../g).map((x) => parseInt(x, 16)), b0 = b[0] ^ 2;
          const iid = [b0, b[1], b[2], 0xff, 0xfe, b[3], b[4], b[5]];
          const iidV = iid.reduce((t, x) => (t << 8n) | BigInt(x), 0n);
          const addr = (N.net & mask6(64)) | iidV;
          steps.push(TF('t.eui-64-ff-fe-in-the-middle.9c305a', 'EUI-64: {0} → ff:fe in the middle → {1}; 7th bit: {2} → {3}', 'EUI-64：{0} → 真ん中に ff:fe → {1}、7 ビット目：{2} → {3}', hx.match(/../g).join(':'), [b[0], b[1], b[2], 0xff, 0xfe, b[3], b[4], b[5]].map((x) => x.toString(16).padStart(2, '0')).join(':'), b[0].toString(16).padStart(2, '0'), b0.toString(16).padStart(2, '0')));
          rows.push([T('t.interface-id-eui-64.3218c9', 'Interface ID (EUI-64)', 'インターフェース ID（EUI-64）'), short6(iidV).replace(/^::/, '')], [T('t.address-with-eui-64.aad95e', 'Address with EUI-64', 'EUI-64 のアドレス'), short6(addr)]);
          if (N.p > 64) notes.push(T('t.eui-64-needs-a-64-the-first.624dc8', 'EUI-64 needs a /64; the first 64 bits were used', 'EUI-64 は /64 で使います。先頭 64 ビットを使いました'));
        }
        if (opt(v.chk)) {
          const c = ip6(v.chk); if (c === null) throw SetErr('t.not-an-ipv6-address-as-2001.02e04e', 'Not an IPv6 address: {0} (as 2001:db8:a:b::1/64)', 'IPv6 アドレスとして読めません：{0}（2001:db8:a:b::1/64 のように）', H.clipT(v.chk, 30));
          const inside = (c & mask6(N.p)) === N.net;
          notes.push(TF('t.is.56fc3d', '{0} is {1}', '{0} は {1}', short6(c), inside ? TF('t.in.3e3aba', 'in {0}', '{0} に入る', short6(N.net) + '/' + N.p) : TF('t.not-in.ea4a5c', 'not in {0}', '{0} に入らない', short6(N.net) + '/' + N.p)));
          rows.push([short6(c), inside ? '✓' : '✗']);
        }
        const head = [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')];
        blocks.push(table(head, rows));
        const portT = N.port !== null ? ', ' + TF('t.port.1de603', 'port {0}', 'ポート {0}', N.port) : '';
        return { ans: short6(N.v) + (N.p < 128 ? '/' + N.p : '') + portT, sub: '(' + type6(N.v) + ')', note: notes.join(' · '), steps, blocks,
          answer: short6(N.v) + (N.p < 128 ? '/' + N.p + ' = ' + short6(N.net) + ' – ' + short6(N.last) : '') + portT, table: { head, rows, title: 'IPv6' } };
      } },
    { k: 'size', label: T('t.kb-and-kib.90bcd0', 'KB and KiB', 'KB と KiB'),
      fields: [['x', T('t.amount-of-data.a5cba5', 'Amount of data', 'データ量'), '2 TB', { keys: 'amount', units: 'GB MB TB kB KiB MiB GiB TiB Mbit Gbit' }], ['kb', T('t.kb-mb-gb-mean.5540b8', 'KB, MB, GB … mean', 'KB・MB・GB … の意味'), 'si', { pick: [['si', T('t.1000-si.23f63f', '1000 (SI)', '1000（SI）')], ['jedec', T('t.1024-as-windows-shows.f73093', '1024 (as Windows shows)', '1024（Windows の表示）')]] }]],
      ex: [[T('t.a-2-tb-disk.b90b39', 'A 2 TB disk', '2 TB のディスク'), { x: '2 TB', kb: 'si' }], [T('t.memory-16-gib.2c1551', 'Memory 16 GiB', 'メモリー 16 GiB'), { x: '16 GiB', kb: 'si' }], [T('t.a-4-7-gb-disc.0c820e', 'A 4.7 GB disc', '4.7 GB のディスク'), { x: '4.7 GB', kb: 'si' }], [T('t.10-gbit.83609d', '10 Gbit', '10 Gbit'), { x: '10 Gbit', kb: 'si' }]],
      hint: T('t.si-prefixes-go-by-1000-kb-mb.1b9d7e', 'SI prefixes go by 1000 (kB, MB, GB, TB); binary ones by 1024 (KiB, MiB, GiB, TiB). Disks and networks are sold in SI units; Windows divides by 1024 but writes GB, so a 2 TB disk shows as about 1.82 TB. 1 byte = 8 bits.', 'SI 接頭語は 1000 ずつ（kB・MB・GB・TB）、2 進接頭語は 1024 ずつ（KiB・MiB・GiB・TiB）。ディスクや回線は SI の単位で売られ、Windows は 1024 で割って GB と書くので、2 TB のディスクは約 1.82 TB と表示されます。1 バイト = 8 ビット。'),
      input: (v) => v.x,
      compute: async (v, ctx) => {
        if (!opt(v.x)) return null;
        const b = sizeIn(v.x, T('t.amount-of-data.a5cba5', 'Amount of data', 'データ量'), v.kb);
        const rows = [];
        for (let k = 0; k < PFX.length; k++) {
          const dv = 1000n ** BigInt(k), bv = 1024n ** BigInt(k), x = fracNum(b) / Number(dv);
          if (k > 1 && x < 1e-4) break;
          rows.push([(PFX[k] || '') + 'B', fracShow(b.n, b.d * dv), (k ? PFX[k].toUpperCase() + 'iB' : 'B'), fracShow(b.n, b.d * bv)]);
        }
        rows[0][2] = 'bit'; rows[0][3] = fracShow(b.n * 8n, b.d);
        const bytes = b.n / b.d, exact = b.n % b.d === 0n && bytes < 10n ** 24n;
        if (exact) { rows[0][1] = G(bytes.toString()); rows[0][3] = G((bytes * 8n).toString()); }
        const head = [T('t.si.2cd845', 'SI', 'SI'), T('t.value.8dce17', 'Value', '値'), T('t.binary.66639f', 'Binary', '2 進'), T('t.value.8dce17', 'Value', '値')];
        // the conversion asked for most: decimal ↔ binary of the same prefix
        const u = b.unit, pf = u.replace(/i?(B|bit|b)$/, ''), k = PFX.indexOf(pf === 'K' ? 'k' : pf);
        let ans, chk = null;
        if (k > 0) {
          const toBin = !b.binary, other = toBin ? 1024n ** BigInt(k) : 1000n ** BigInt(k);
          const name = toBin ? (pf === 'k' || pf === 'K' ? 'K' : pf) + 'iB' : (k === 1 ? 'kB' : pf + 'B');
          const asJ = b.binary && !/i/.test(u);
          ans = v.x.trim() + (asJ ? ' (' + T('t.as-1024.ba7d3c', 'as 1024', '1024 で') + ')' : '') + ' = ' + fracShow(b.n, b.d * other) + ' ' + name + (asJ ? ' (SI)' : '');
          const engU = (x) => x.replace(/^K(?!i)/, 'k');
          const inU = engU(pf) + (b.binary ? 'i' : '') + (/bit|b$/.test(u) && !/B$/.test(u) ? 'bit' : 'B');
          const e = await eng('(' + numIn(v.x.replace(/[^\d.,]/g, ''), 'x') + ' ' + inU + ')/(1 ' + engU(name) + ')').catch(() => null);
          if (ctx.stale()) return null;
          if (e) chk = Math.abs(Number(e.v) / (fracNum(b) / Number(other)) - 1) < 1e-9;
        } else ans = (exact ? G(bytes.toString()) : fracShow(b.n, b.d)) + ' B'; // (all its digits: 18446744073709551615 B was 18,446,744,073,709,552,000 B, through a double)
        const steps = [TF('t.bytes.a2c45e', '{0} = {1} bytes', '{0} = {1} バイト', v.x.trim(), exact ? G(bytes.toString()) : fracShow(b.n, b.d))];
        if (k > 0) steps.push(TF('t.1000-1024-more.254ef3', '1000^{0} = {1}, 1024^{0} = {2}: {3}% more', '1000^{0} = {1}、1024^{0} = {2}：{3}% 多い', k, G((1000n ** BigInt(k)).toString()), G((1024n ** BigInt(k)).toString()), S0((1.024 ** k - 1) * 100, 4)));
        const note = chk === null ? '' : chk ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : T('t.the-engine-gives-another.1cab68', 'The engine gives another value', 'エンジンの値と違います');
        return { val: H.valueFor(b, 'B'), ans, note, steps, blocks: [table(head, rows)], answer: ans, table: { head, rows, title: T('t.kb-and-kib.90bcd0', 'KB and KiB', 'KB と KiB') } };
      } },
    { k: 'backup', label: T('t.backup-time.81557a', 'Backup time', 'バックアップ時間'),
      fields: [['size', T('t.data.e5e429', 'Data', 'データ量'), '4 TB', { keys: 'amount', units: 'TB GB MB' }], ['chg', T('t.changed-each-day.17085e', 'Changed each day', '1 日の変更量'), '3%', { keys: 'percent' }], ['rate', T('t.throughput.fc65cf', 'Throughput', 'スループット'), '400 MB/s', { keys: 'amount', units: 'MB/s GB/s Mbps Gbps Mbit/s Gbit/s' }],
        ['type', T('t.daily-backups.103af8', 'Daily backups', '毎日のバックアップ'), 'inc', { pick: [['inc', T('t.incremental.2813f6', 'Incremental', '増分')], ['diff', T('t.differential.502c5d', 'Differential', '差分')]] }], ['win', T('t.backup-window-optional.a21234', 'Backup window (optional)', 'バックアップに使える時間（省略可）'), '6 h', { keys: 'amount', units: 'h min' }],
        ['keep', T('t.weeks-kept.3138be', 'Weeks kept', '保存する週数'), '4', { mode: 'numeric', keys: 'count' }], ['comp', T('t.compression-on-the-storage-2.116565', 'Compression on the storage (2:1 or 50%, optional)', '保存先での圧縮（2:1 か 50%、省略可）'), '', { keys: 'ratio' }]],
      ex: [[T('t.file-server.45ba4a', 'File server', 'ファイルサーバー'), { size: '4 TB', chg: '3%', rate: '400 MB/s', type: 'inc', win: '6 h', keep: '4', comp: '' }], [T('t.differential.502c5d', 'Differential', '差分'), { size: '4 TB', chg: '3%', rate: '400 MB/s', type: 'diff', win: '6 h', keep: '4', comp: '2:1' }],
        [T('t.over-1-gbit-s.aa4e8c', 'Over 1 Gbit/s', '1 Gbit/s の回線'), { size: '800 GB', chg: '10%', rate: '1 Gbit/s', type: 'inc', win: '2 h', keep: '2', comp: '' }]],
      hint: T('t.a-full-backup-once-a-week.b69c14', 'A full backup once a week, then each day: incremental (what changed since the day before) or differential (what changed since the full one; here the changes of different days taken as different data, so it grows each day). Time = data ÷ throughput. To restore the last day: the full one plus every incremental, or plus only the last differential.', '週に 1 回フルバックアップ、その後は毎日：増分（前の日からの変更）か差分（フルからの変更。ここでは日ごとの変更を別のデータとみなすので毎日増える）。時間 = データ量 ÷ スループット。最後の日に戻すには、フルとすべての増分、または、フルと最後の差分だけ。'),
      input: (v) => v.size + ', ' + v.chg + ', ' + v.rate,
      compute: async (v) => {
        if (![v.size, v.chg, v.rate].every(opt)) return null;
        const B = fracNum(sizeIn(v.size, T('t.data.e5e429', 'Data', 'データ量'), 'si')), rate = bpsIn(v.rate, T('t.throughput.fc65cf', 'Throughput', 'スループット'));
        let ch = realIn(String(v.chg).replace(/\s*%$/, ''), T('t.changed-each-day.17085e', 'Changed each day', '1 日の変更量')); if (/%\s*$/.test(v.chg) || ch > 1) ch /= 100;
        if (!(ch >= 0 && ch <= 1)) throw SetErr('t.from-0-to-100.f6a46d', '{0}: from 0 to 100%', '{0}：0〜100% です', T('t.changed-each-day.17085e', 'Changed each day', '1 日の変更量'));
        if (!(rate > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', T('t.throughput.fc65cf', 'Throughput', 'スループット'));
        const win = opt(v.win) ? timeIn(v.win, T('t.backup-window.05043e', 'Backup window', 'バックアップに使える時間')) : null;
        const keep = opt(v.keep) ? countIn(v.keep, T('t.weeks-kept.3138be', 'Weeks kept', '保存する週数'), { min: 1, max: 520 }) : 1;
        let comp = 1;
        if (opt(v.comp)) { const c = String(v.comp).trim(), m = /^([\d.,]+)\s*:\s*([\d.,]+)$/.exec(c), q = m ? 0 : realIn(c.replace(/\s*%$/, ''), 'x'); comp = m ? realIn(m[1], 'x') / realIn(m[2], 'x') : (q <= 1 && !/%$/.test(c) ? 1 : 100) / q; /* (NG-743: 0.5 was 200:1) */ if (!(comp >= 1)) throw SetErr('t.compression-2-1-or-50-the.ec700e', 'Compression: 2:1 or 50% (the size after it)', '圧縮：2:1 か 50%（圧縮後の大きさ）'); }
        const days = [T('t.day-1.1d3921', 'Day 1', '1 日目')].concat([2, 3, 4, 5, 6, 7].map((d) => TF('t.day.e97faa', 'Day {0}', '{0} 日目', d)));
        const data = [B].concat([1, 2, 3, 4, 5, 6].map((k) => B * ch * (v.type === 'diff' ? k : 1)));
        const rows = data.map((d, i) => { const t = d / rate; return [days[i], i ? (v.type === 'diff' ? T('t.differential.502c5d', 'Differential', '差分') : T('t.incremental.2813f6', 'Incremental', '増分')) : TC('whole', 't.full.10b28a', 'Full', 'フル'), bShort(d), hms(t), win === null ? '' : t <= win ? '✓' : '✗']; });
        const week = data.reduce((a, b) => a + b, 0), store = week * keep / comp;
        const restore = v.type === 'diff' ? (B + data[6]) / rate : (B + data.slice(1).reduce((a, b) => a + b, 0)) / rate;
        const over = win === null ? [] : rows.filter((r) => r[4] === '✗').map((r) => r[0]);
        const head = [T('t.day.987b9c', 'Day', '日'), T('t.kind.e00ac2', 'Kind', '種類'), T('t.data.e5e429', 'Data', 'データ量'), T('t.time.6c82e6', 'Time', '時間'), T('t.in-the-window.46f255', 'In the window', '時間内')];
        const steps = [TF('t.full-s.1a107c', 'Full: {0} ÷ {1}/s = {2}', 'フル：{0} ÷ {1}/s = {2}', bShort(B), bShort(rate), hms(B / rate)),
          v.type === 'diff' ? TF('t.differential-day-7-6.4cbfa2', 'Differential, day 7: {0} × {1} × 6 = {2} → {3}', '差分、7 日目：{0} × {1} × 6 = {2} → {3}', bShort(B), S0(ch * 100, 4) + A.PCT, bShort(data[6]), hms(data[6] / rate)) : TF('t.incremental.57d483', 'Incremental: {0} × {1} = {2} → {3}', '増分：{0} × {1} = {2} → {3}', bShort(B), S0(ch * 100, 4) + A.PCT, bShort(data[1]), hms(data[1] / rate)),
          TF('t.a-week-kept-weeks.749ed4', 'A week: {0}; kept {1} weeks{2}: {3}', '1 週間：{0}、{1} 週保存{2}：{3}', bShort(week), keep, comp > 1 ? ' ÷ ' + S0(comp, 4) : '', bShort(store))];
        const W = DW, PL = 8, PR = W - 8, top = 22, base = 120, tmax = Math.max(...data.map((d) => d / rate), win || 0) * 1.1;
        const Y = (t) => base - t / tmax * (base - top), bw = (PR - PL) / 7;
        const s = svg('svg', { viewBox: `0 0 ${W} 150`, width: W, height: 150, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.backup-time-of-each-day.608ebe', 'Backup time of each day', '日ごとのバックアップ時間') });
        s.append(svg('line', { x1: PL, x2: PR, y1: base, y2: base, class: 'it-ch-ax' }));
        data.forEach((d, i) => {
          const t = d / rate, g = svg('g', { 'data-lk': 'd' + i, tabindex: '0' }, svg('title', {}, rows[i][0] + ': ' + rows[i][3]));
          g.append(svg('rect', { x: PL + i * bw + bw * 0.18, y: Y(t), width: bw * 0.64, height: Math.max(0.5, base - Y(t)), class: 'it-mgd-b1' + (i ? '' : ' sel') + (win !== null && t > win ? ' it-pr-over' : '') }),
            svg('text', { x: PL + i * bw + bw / 2, y: base + 13, 'text-anchor': 'middle', class: 'it-ch-t' }, String(i + 1)));
          s.append(g);
        });
        if (win !== null) { const wl = TF('t.window.587e2b', 'Window {0}', '時間 {0}', hms(win)); s.append(svg('line', { x1: PL, x2: PR, y1: Y(win), y2: Y(win), class: 'it-ch-l c5' }), svg('line', { x1: PL, x2: PL + 14, y1: 9, y2: 9, class: 'it-ch-l c5' }), svg('text', { x: PL + 18, y: 12, class: 'it-ch-t' }, wl)); }
        s.append(svg('text', { x: PL, y: 145, class: 'it-ch-t' }, T('t.day.987b9c', 'Day', '日') + ' 1–7 · ' + T('t.the-height-the-time.77e219', 'the height: the time', '高さ：時間')));
        const ans = TF('t.full-each-day-up-to.1ca5bd', 'Full {0}, each day up to {1}', 'フル {0}、毎日 最大 {1}', hms(B / rate), hms(Math.max(...data.slice(1)) / rate));
        return { ans, sub: TF('t.restore-of-day-7.487d63', '(restore of day 7: {0})', '（7 日目の復元：{0}）', hms(restore)),
          note: [win === null ? '' : over.length ? TF('t.not-in-the-window.aca2c1', 'Not in the window: {0}', '時間内に終わらない：{0}', over.join(LJ())) : T('t.every-day-fits-in-the-window.47bc77', 'Every day fits in the window', '毎日、時間内に終わります'), TF('t.storage-for-weeks.a4bbd8', 'Storage for {0} weeks: {1}', '{0} 週分の保存容量：{1}', keep, bShort(store))].filter(Boolean).join(' · '),
          steps, blocks: [el('div', { class: 'it-tw' }, s), table(head, rows.map((r, i) => lkRow('d' + i, r, r[4] === '✗' ? 'it-bad-r' : '')))],
          answer: ans + '; ' + TF('t.storage-for-weeks.a4bbd8', 'Storage for {0} weeks: {1}', '{0} 週分の保存容量：{1}', keep, bShort(store)), table: { head, rows, title: T('t.backup-time.81557a', 'Backup time', 'バックアップ時間') } };
      } },
    { k: 'sla', label: T('t.sla-and-downtime.dd28cb', 'SLA and downtime', 'SLA と停止時間'),
      fields: [['a', T('t.availability-99-95-or.0a6c1c', 'Availability (99.95%) or downtime (4 h a year)', '稼働率（99.95%）か停止時間（4 h / 年）'), '99.95%', { keys: 'span' }], ['parts', T('t.services-in-series-each-one.9e256e', 'Services in series (each one’s SLA, optional)', '直列のサービス（それぞれの SLA、省略可）'), '', { keys: 'list', units: '%' }]],
      ex: [[T('t.three-and-a-half-nines.3a77bd', 'Three and a half nines', 'スリーナインハーフ'), { a: '99.95%', parts: '' }], [T('t.downtime-given.856665', 'Downtime given', '停止時間から'), { a: T('t.8-h-45-min-a-year.6f178b', '8 h 45 min a year', '年 8 h 45 min'), parts: '' }], [T('t.web-app-and-db.b4c05f', 'Web, app and DB', 'Web・アプリ・DB'), { a: '', parts: '99.99 % 99.95 % 99.9 %' }]],
      hint: T('t.allowed-downtime-1.307701', 'Allowed downtime = (1 − availability) × the period: a year of 365 days, a month of 30 days, a week, a day. Services that all must work (in series) multiply: 99.99% × 99.95% × 99.9% ≈ 99.84%. For devices side by side (in parallel) and k of n: the availability in “Queues, reliability, performance and networks”.', '許される停止時間 = (1 − 稼働率) × 期間：1 年は 365 日、1 か月は 30 日、1 週間、1 日。すべて動く必要のあるサービス（直列）は掛け算：99.99% × 99.95% × 99.9% ≈ 99.84%。並列や n 台中 k 台は「待ち行列・信頼性・性能・ネットワーク」の稼働率で計算できます。'),
      input: (v) => (opt(v.a) ? v.a : '') + (opt(v.parts) ? ' ' + v.parts : ''),
      compute: async (v, ctx) => {
        if (!opt(v.a) && !opt(v.parts)) return null;
        const steps = [], notes = [];
        // ((2.2.1, NG-703) exact fractions: 1 − 0.99999999999 lost its digits after the fifth)
        const pct = (t, what) => { let x = FR.rIn(t, what); if (!/%$/.test(String(t).trim()) && FR.cmp(x, FR.ONE) > 0) x = FR.div(x, FR.R(100n)); if (x.n < 0n || x.n > x.d) throw SetErr('t.from-0-to-100.f6a46d', '{0}: from 0 to 100%', '{0}：0〜100% です', what); return x; };
        let av = null;
        if (opt(v.parts)) {
          const ps = String(v.parts).trim().split(A.commaMode() ? /\s*;\s*|\s+(?![%])/ : /\s*[,;]\s*|\s+(?![%])/).filter(Boolean).map((t) => pct(t, T('t.sla.62b12a', 'SLA', 'SLA')));
          if (ps.length < 2) throw SetErr('t.two-or-more-services.eac771', 'Two or more services', 'サービスは 2 つ以上です');
          av = ps.reduce((a, b) => FR.mul(a, b), FR.ONE);
          steps.push(ps.map((x) => pc(x, 6)).join(' × ') + ' = ' + pc(av, 6));
        }
        if (opt(v.a)) {
          const s = jpU(v.a);
          if (/^[\d.,]+\s*%?$/.test(s)) { const a0 = pct(v.a, T('t.availability.681b5b', 'Availability', '稼働率')); av = av === null ? a0 : FR.mul(a0, av); }
          else {
            const mm = perPeriod(v.a);
            if (!mm) throw SetErr('t.downtime-a-time-and-the.895408', 'Downtime: a time and the period (4 h a year, 20 min / month)', '停止時間：時間と期間（4 h / 年、20 min / 月）');
            const dtF = timeFr(mm[0], T('t.downtime.99b2b5', 'Downtime', '停止時間')), P = mm[1], PF = FR.R(BigInt(P)), dt = FR.num(dtF);
            if (FR.cmp(dtF, PF) > 0) throw SetErr('t.the-downtime-is-longer-than.3b74b6', 'The downtime is longer than the period', '停止時間が期間を超えています');
            const a0 = FR.sub(FR.ONE, FR.div(dtF, PF));
            steps.push(TF('t.1.a968bb', '1 − {0} ÷ {1} = {2}', '1 − {0} ÷ {1} = {2}', hms(dt), hms(P), pc(a0, 8)));
            if (av !== null) notes.push(TF('t.together-with-the-services.2b4eb6', 'Together with the services: {0}', 'サービスと合わせると {0}', pc(FR.mul(a0, av), 6)));
            av = av === null ? a0 : FR.mul(a0, av);
          }
        }
        const P = [[T('t.a-year-365-days.f1bec2', 'A year (365 days)', '1 年（365 日）'), 365 * 86400], [T('t.a-month-30-days.3bfa26', 'A month (30 days)', '1 か月（30 日）'), 30 * 86400], [T('t.a-week.51e2a8', 'A week', '1 週間'), 604800], [T('t.a-day.4286c1', 'A day', '1 日'), 86400]];
        const rows = P.map(([n, p]) => [n, hms(downOf(av, p)), S0(downOf(av, p / 60), 6) + ' min']);
        steps.push(TF('t.a-year-1-365-24-h.aa19cc', 'A year: (1 − {0}) × 365 × 24 h = {1}', '1 年：(1 − {0}) × 365 × 24 h = {1}', S0(FR.near(av, 10), 10), hms(downOf(av, 365 * 86400))));
        const e = await eng('(1-(' + av.n + ')/(' + av.d + '))*365*24*60').catch(() => null), down = downOf(av, 525600);
        if (ctx.stale()) return null;
        if (e && Math.abs(FR.num(FR.rDec(e.v)) - down) <= 1e-9 * down) notes.push(T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました'));
        const nines = down > 0 ? -Math.log10(downOf(av, 1)) : Infinity;
        const head = [T('t.period.170a28', 'Period', '期間'), T('t.allowed-downtime.117519', 'Allowed downtime', '許される停止時間'), T('t.minutes.092f99', 'Minutes', '分')];
        const ans = TF('t.availability.e789e2', 'Availability {0}', '稼働率 {0}', pc(av, 8));
        return { val: H.valueFor(av), ans, sub: TF('t.a-year-down.a4720f', '(down {0} a year)', '（年 {0} 停止）', hms(downOf(av, 365 * 86400))), note: [Number.isFinite(nines) ? TF('t.nines.0daf8a', '{0} nines', '{0} ナイン', S0(nines, 3)) : T('t.no-downtime-at-all.3f2cc3', 'No downtime at all', '停止なし')].concat(notes).join(' · '), steps,
          blocks: [table(head, rows), linkBtn(T('t.parallel-and-k-of-n.e85de5', 'Parallel and k of n: availability', '並列・n 台中 k 台：稼働率'), () => openTool('sysperf', { m: 'rel' }))],
          answer: ans + '; ' + rows.map((r) => r[0] + ' ' + r[1]).join(LJ()), table: { head, rows, title: T('t.sla-and-downtime.dd28cb', 'SLA and downtime', 'SLA と停止時間') } };
      } },
    { k: 'mmc', label: T('t.servers-needed-m-m-c.737f90', 'Servers needed (M/M/c)', '必要な台数（M/M/c）'),
      fields: [['lam', T('t.arrivals-180-h-or-the-mean.7381ec', 'Arrivals (180/h) or the mean interval (20 s)', '到着（180/h）か平均の間隔（20 s）'), '180/h', { keys: 'amount', units: '/s /min /h s min h' }], ['ts', T('t.mean-service-time.118ecf', 'Mean service time', '平均サービス時間'), '4 min', { keys: 'amount', units: 's min h ms' }],
        ['goal', T('t.target.61ad50', 'Target', '目標'), 'sl', { pick: [['sl', T('t.share-served-within-a-time.1f8c5f', 'Share served within a time', '時間内に対応する割合')], ['wq', T('t.mean-wait.a45169', 'Mean wait', '平均待ち時間')], ['pw', T('t.chance-of-waiting.f620d8', 'Chance of waiting', '待つ確率')]] }],
        ['t', T('t.time-for-the-share-and-the.8586a5', 'Time (for the share and the mean wait)', '時間（割合と平均待ち時間）'), '20 s', { keys: 'amount', units: 's min h' }], ['p', T('t.share-or-chance-of-waiting.3d2fa7', 'Share (or chance of waiting)', '割合（または待つ確率）'), '80%', { keys: 'percent' }]],
      ex: [[T('t.call-centre-80-20.56848b', 'Call center 80/20', 'コールセンター 80/20'), { lam: '180/h', ts: '4 min', goal: 'sl', t: '20 s', p: '80%' }], [T('t.checkouts-wait-1-min.b37028', 'Checkouts, wait ≤ 1 min', 'レジ、待ち 1 分以内'), { lam: '2/min', ts: '2.5 min', goal: 'wq', t: '1 min', p: '' }],
        [T('t.servers-waiting-5.89da2b', 'Servers, waiting ≤ 5%', 'サーバー、待つ確率 5% 以下'), { lam: '50/s', ts: '120 ms', goal: 'pw', t: '', p: '5%' }]],
      hint: T('t.random-arrivals-and-service.d6c64c', 'Random arrivals and service times, c servers sharing one queue (M/M/c). Traffic A = λ × Ts (erlangs); c must be more than A. Chance of waiting: Erlang C. Mean wait Wq = C × Ts ÷ (c − A). Share served within t: 1 − C × e^(−(c − A) t ÷ Ts). The smallest c that meets the target is chosen.', '到着もサービス時間もランダムで、c 台が 1 本の列を分け合う（M/M/c）。呼量 A = λ × Ts（アーラン）、c は A より大きくします。待つ確率：アーラン C 式。平均待ち時間 Wq = C × Ts ÷ (c − A)。t 以内に対応する割合：1 − C × e^(−(c − A) t ÷ Ts)。目標を満たす最小の c を選びます。'),
      input: (v) => 'λ ' + v.lam + ', Ts ' + v.ts,
      compute: async (v, ctx) => {
        if (!opt(v.lam) || !opt(v.ts)) return null;
        const lam = rateIn(v.lam, 'λ'), ts = timeIn(v.ts, 'Ts');
        if (!(ts > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', 'Ts');
        const Aa = lam * ts;
        const pct = (t, what) => { let x = realIn(String(t).replace(/\s*%$/, ''), what); if (/%$/.test(String(t).trim()) || x > 1) x /= 100; if (!(x > 0 && x < 1)) throw SetErr('t.between-0-and-100.e07d15', '{0}: between 0 and 100%', '{0}：0〜100% の間です', what); return x; };
        const tt = v.goal !== 'pw' ? timeIn(v.t, T('t.time.6c82e6', 'Time', '時間')) : 0;
        if (v.goal !== 'pw' && tt === null) return null;
        const pp = v.goal !== 'wq' ? (opt(v.p) ? pct(v.p, TC('part', 't.share.09ca55', 'Share', '割合')) : null) : null;
        if (v.goal !== 'wq' && pp === null) return null;
        const EB = (c, a) => { let b = 1; for (let k = 1; k <= c; k++) b = a * b / (k + a * b); return b; };
        const EC = (c, a) => { if (a >= c) return 1; const b = EB(c, a); return c * b / (c - a * (1 - b)); };
        const at = (c) => { const C = EC(c, Aa), wq = c > Aa ? C * ts / (c - Aa) : Infinity, sl = c > Aa ? 1 - C * Math.exp(-(c - Aa) * tt / ts) : 0; return { c, C, wq, sl, rho: Aa / c }; };
        const ok = (r) => (v.goal === 'sl' ? r.sl >= pp - 1e-12 : v.goal === 'wq' ? r.wq <= tt + 1e-12 : r.C <= pp + 1e-12);
        let c = Math.floor(Aa) + 1;
        while (!ok(at(c))) { c++; if (c > 100000) throw SetErr('t.more-than-servers.0c092f', 'More than {0} servers', '{0} 台を超えます', '100,000'); }
        const from = Math.max(Math.floor(Aa) + 1, c - 3), list = [];
        for (let k = from; k <= c + 3; k++) list.push(at(k));
        const head = ['c', 'ρ', T('t.chance-of-waiting.f620d8', 'Chance of waiting', '待つ確率'), 'Wq', v.goal === 'sl' ? TF('t.within.080aa5', 'Within {0}', '{0} 以内', hms(tt)) : T('t.within-t.7f9069', 'Within t', 't 以内')];
        const rows = list.map((r) => [String(r.c), S0(r.rho, 4), S0(r.C * 100, 4) + A.PCT, hms(r.wq), v.goal === 'sl' ? S0(r.sl * 100, 4) + A.PCT : '—']);
        const best = at(c);
        const steps = [TF('t.a-ts-s-s-erlangs.3472ba', 'A = λ × Ts = {0}/s × {1} s = {2} erlangs', 'A = λ × Ts = {0}/s × {1} s = {2} アーラン', S0(lam, 6), S0(ts, 6), S0(Aa, 6)), TF('t.c-a-at-least.811034', 'c > A: at least {0}', 'c > A：{0} 台以上', Math.floor(Aa) + 1)]
          .concat(list.filter((r) => r.c <= c).map((r) => TF('t.c-c-wq.5d08f5', 'c = {0}: C = {1}, Wq = {2}{3}', 'c = {0}：C = {1}、Wq = {2}{3}', r.c, S0(r.C, 5), hms(r.wq), v.goal === 'sl' ? ', ' + S0(r.sl * 100, 4) + A.PCT : '') + (ok(r) ? ' ✓' : '')));
        // a chart of the measure of the target for each c, the target as a line
        const val = (r) => (v.goal === 'sl' ? r.sl * 100 : v.goal === 'wq' ? r.wq : r.C * 100), tgt = v.goal === 'sl' ? pp * 100 : v.goal === 'wq' ? tt : pp * 100;
        const W = DW, PL = 8, PR = W - 8, top = 22, base = 118, vmax = Math.max(tgt, ...list.map((r) => (Number.isFinite(val(r)) ? val(r) : 0))) * 1.12 || 1, bw = (PR - PL) / list.length;
        const Y = (x) => base - Math.min(x, vmax) / vmax * (base - top);
        const s = svg('svg', { viewBox: `0 0 ${W} 150`, width: W, height: 150, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.the-target-for-each-number.42a27c', 'The target for each number of servers', '台数ごとの目標の値') });
        s.append(svg('line', { x1: PL, x2: PR, y1: base, y2: base, class: 'it-ch-ax' }));
        list.forEach((r, i) => {
          const g = svg('g', { 'data-lk': 'c' + r.c, tabindex: '0' }, svg('title', {}, 'c = ' + r.c));
          g.append(svg('rect', { x: PL + i * bw + bw * 0.2, y: Y(val(r)), width: bw * 0.6, height: Math.max(0.5, base - Y(val(r))), class: 'it-mgd-b1' + (ok(r) ? ' sel' : '') }), svg('text', { x: PL + i * bw + bw / 2, y: base + 13, 'text-anchor': 'middle', class: 'it-ch-t' + (r.c === c ? '2' : '') }, String(r.c)));
          s.append(g);
        });
        const tl = (v.goal === 'wq' ? T('t.target.61ad50', 'Target', '目標') + ' ' + hms(tt) : T('t.target.61ad50', 'Target', '目標') + ' ' + S0(tgt, 4) + A.PCT);
        s.append(svg('line', { x1: PL, x2: PR, y1: Y(tgt), y2: Y(tgt), class: 'it-ch-l c5' }), svg('line', { x1: PL, x2: PL + 14, y1: 9, y2: 9, class: 'it-ch-l c5' }), svg('text', { x: PL + 18, y: 12, class: 'it-ch-t' }, tl),
          svg('text', { x: PL, y: 145, class: 'it-ch-t' }, 'c · ' + (v.goal === 'sl' ? T('t.share-served-in-time.e19309', 'share served in time', '時間内の割合') : v.goal === 'wq' ? T('t.mean-wait.353abb', 'mean wait', '平均待ち時間') : T('t.chance-of-waiting.cf7569', 'chance of waiting', '待つ確率'))));
        const ans = TF('t.servers.bd6e92', '{0} servers', '{0} 台', c);
        return { val: H.valueFor(c), ans: el('span', { 'data-lk': 'c' + c, tabindex: '0', text: ans }), sub: '(A = ' + S0(Aa, 5) + ', ρ = ' + S0(best.rho, 4) + ')',
          note: TF('t.with-waiting-wq.c5e239', 'With {0}: waiting {1}, Wq {2}', '{0} 台：待つ確率 {1}、Wq {2}', c, S0(best.C * 100, 4) + A.PCT, hms(best.wq)) + (v.goal === 'sl' ? ', ' + TF('t.within.396dc2', '{0} within {1}', '{1} 以内 {0}', S0(best.sl * 100, 4) + A.PCT, hms(tt)) : ''), steps,
          blocks: [el('div', { class: 'it-tw' }, s), table(head, list.map((r, i) => lkRow('c' + r.c, rows[i], r.c === c ? 'it-ok' : ''))), linkBtn(T('t.erlang-b-c.987534', 'Erlang B, C', 'アーラン B・C'), () => openTool('sysperf', { m: 'erl', v: { a: S0(Aa, 8), c: String(c), tgt: '', ts: v.ts } }))],
          answer: ans + ' (A = ' + S0(Aa, 5) + ')', table: { head, rows, title: T('t.servers-needed-m-m-c.737f90', 'Servers needed (M/M/c)', '必要な台数（M/M/c）') } };
      } },
    { k: 'text', label: T('t.text-as-bytes.3538ca', 'Text as bytes', '文字とバイト'),
      fields: [['x', T('t.text.c3328c', 'Text', '文字列'), 'Café ☕ 日本語 ｶﾅ 👨‍👩‍👧', { multi: true, rows: 3, keys: 'words' }]],
      ex: [[T('t.mixed.c0dcb8', 'Mixed', 'いろいろ'), { x: 'Café ☕ 日本語 ｶﾅ 👨‍👩‍👧' }], [T('t.japanese.9239c2', 'Japanese', '日本語'), { x: '計算メモ①～③　髙橋' }], [T('t.url-query.69d7bf', 'URL query', 'URL の値'), { x: 'q=東京 駅&lang=ja' }], [T('t.control-characters.bce115', 'Control characters', '制御文字'), { x: 'A\tB\r\nC' }]],
      hint: T('t.each-character-is-a-unicode.6d1767', 'Each character is a Unicode code point (U+…). UTF-8 writes it in 1 to 4 bytes, UTF-16 in one or two 16-bit units (a surrogate pair above U+FFFF), Shift_JIS in 1 or 2 bytes (only the characters of JIS X 0208 and the half-width katakana, with the Windows extensions). What looks like one character (an emoji family, a letter with an accent mark) can be several code points. Base64 and URL encoding are of the UTF-8 bytes.', '1 文字は Unicode のコードポイント（U+…）です。UTF-8 は 1〜4 バイト、UTF-16 は 16 ビットの単位 1 つか 2 つ（U+FFFF より上はサロゲートペア）、Shift_JIS は 1 か 2 バイト（JIS X 0208 の文字と半角カタカナ、Windows の拡張だけ）で書きます。1 文字に見えるもの（絵文字の家族、アクセント付きの文字）が、いくつかのコードポイントのこともあります。Base64 と URL エンコードは UTF-8 のバイトから作ります。'),
      input: (v) => H.clipT(H.oneLine(v.x), 40),
      compute: async (v) => {
        const t = String(v.x || '');
        if (!t) return null;
        if (t.length > 20000) throw SetErr('t.up-to-characters.8d9770', 'Up to {0} characters', '{0} 文字までです', '20,000');
        const cps = Array.from(t, (c) => c.codePointAt(0)), u8 = utf8(t);
        let sjLen = 0, sjBad = 0;
        const rows = cps.map((cp, i) => {
          const ch = String.fromCodePoint(cp), b8 = Array.from(utf8(ch)).map(hex2).join(' ');
          const u16 = ch.length === 2 ? hex2(ch.charCodeAt(0) >> 8) + hex2(ch.charCodeAt(0) & 255) + ' ' + hex2(ch.charCodeAt(1) >> 8) + hex2(ch.charCodeAt(1) & 255) : hex2(cp >> 8) + hex2(cp & 255);
          const sj = sjis(cp);
          if (sj) sjLen += sj.length; else sjBad++;
          return [String(i + 1), chShow(cp), 'U+' + cp.toString(16).toUpperCase().padStart(4, '0'), b8, u16, sj ? sj.map(hex2).join(' ') : '—'];
        });
        const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(t)).length : null;
        const head = ['#', T('t.character.ee9946', 'Character', '文字'), T('t.code-point.f60f36', 'Code point', 'コードポイント'), 'UTF-8', 'UTF-16', SJ_NAME()];
        // ((30) the JIS forms written, and what Windows reads back)
        const U = (c) => 'U+' + c.toString(16).toUpperCase().padStart(4, '0');
        const splits = Array.from(new Set(cps.filter((c) => SJ_JIS[c]))).map((c) => TF('t.is-written-windows-reads-it.6e5847', '{0} ({1}) is written {2}: Windows reads it back as {3} ({4}).', '{0}（{1}）は {2} にしました。Windows では {3}（{4}）として読まれます。', String.fromCodePoint(c), U(c), sjis(c).map(hex2).join(' '), String.fromCodePoint(SJ_JIS[c]), U(SJ_JIS[c])));
        const sum = [[T('t.characters-as-seen.0d6fe5', 'Characters as seen', '見た目の文字数'), seg === null ? '—' : G(seg)], [T('t.code-points.2c2833', 'Code points', 'コードポイント数'), G(cps.length)], [T('t.utf-16-units-length-in.5a7e45', 'UTF-16 units (length in JavaScript, Java)', 'UTF-16 の単位（JavaScript・Java の length）'), G(t.length)],
          ['UTF-8', TF('t.bytes.beedf5', '{0} bytes', '{0} バイト', G(u8.length))], [SJ_NAME(), sjBad ? TF('t.characters-not-in-shift-jis.2e1ae7', '{0} characters not in Shift_JIS', 'Shift_JIS にない文字 {0} 個', sjBad) : TF('t.bytes.beedf5', '{0} bytes', '{0} バイト', G(sjLen))],
          ['Base64', H.clipT(b64(u8), 200)], [T('t.url-encoded.210ced', 'URL encoded', 'URL エンコード'), H.clipT(encodeURIComponent(t), 200)]];
        const steps = rows.slice(0, 6).map((r) => r[1] + ' ' + r[2] + ' → UTF-8 ' + r[3] + ', UTF-16 ' + r[4] + (r[5] !== '—' ? ', Shift_JIS ' + r[5] : ''));
        if (cps.some((cp) => cp > 0xffff)) { const cp = cps.find((x) => x > 0xffff), v20 = cp - 0x10000; steps.push(TF('t.above-u-ffff-10000-d800-the.04c5ff', 'Above U+FFFF: {0} − 10000 = {1}; D800 + the upper 10 bits, DC00 + the lower 10 bits', 'U+FFFF より上：{0} − 10000 = {1}、D800 + 上位 10 ビット、DC00 + 下位 10 ビット', cp.toString(16).toUpperCase(), v20.toString(16).toUpperCase())); }
        const dump = el('pre', { class: 'it-code it-dump', tabindex: '0', text: hexDump(u8, 4096) });
        return { ans: TF('t.characters-bytes-in-utf-8.c77985', '{0} characters, {1} bytes in UTF-8', '{0} 文字、UTF-8 で {1} バイト', G(seg === null ? cps.length : seg), G(u8.length)), sub: seg !== null && seg !== cps.length ? TF('t.code-points-utf-16-units.944635', '({0} code points, {1} UTF-16 units)', '（コードポイント {0} 個、UTF-16 の単位 {1} 個）', G(cps.length), G(t.length)) : '', steps,
          blocks: [table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], sum), ...splits.map((x) => el('div', { class: 'it-note it-read', role: 'note', text: x })), table(head, rows.slice(0, 300)), rows.length > 300 ? el('div', { class: 'it-note', text: TF('t.the-first-of-rows-shown-all.9087d1', 'The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 300, G(rows.length)) }) : '', block(T('t.utf-8-bytes-hex-dump.57e1f3', 'UTF-8 bytes (hex dump)', 'UTF-8 のバイト（16 進ダンプ）'), dump)],
          answer: TF('t.characters-bytes-in-utf-8.c77985', '{0} characters, {1} bytes in UTF-8', '{0} 文字、UTF-8 で {1} バイト', G(seg === null ? cps.length : seg), G(u8.length)) + '; Base64 ' + H.clipT(b64(u8), 80), copy: b64(u8), table: { head, rows, title: T('t.text-as-bytes.3538ca', 'Text as bytes', '文字とバイト') } };
      } },
    { k: 'dec', label: T('t.bytes-to-text.5d323a', 'Bytes to text', 'バイトから文字'),
      fields: [['x', T('t.bytes.8e5fda', 'Bytes', 'バイト列'), 'E6 96 87 E5 AD 97 E5 8C 96 E3 81 91', { multi: true, rows: 3, keys: 'bytes' }], ['fmt', T('t.written-as.d92853', 'Written as', '書き方'), 'hex', { pick: [['hex', T('t.hex.2eb18b', 'Hex', '16 進')], ['b64', 'Base64'], ['url', T('t.url-xx.2ca94f', 'URL (%XX)', 'URL（%XX）')]] }]],
      ex: [[T('t.utf-8-or-shift-jis.735d00', 'UTF-8 or Shift_JIS?', 'UTF-8 か Shift_JIS か'), { x: 'E6 96 87 E5 AD 97 E5 8C 96 E3 81 91', fmt: 'hex' }], [T('t.shift-jis-bytes.b5f5cc', 'Shift_JIS bytes', 'Shift_JIS のバイト'), { x: '95 B6 8E 9A 89 BB 82 AF', fmt: 'hex' }], [T('t.base64.895c33', 'Base64', 'Base64'), { x: '5pel5pys6Kqe44Gn44GZ', fmt: 'b64' }],
        [T('t.url.0e2d9b', 'URL', 'URL'), { x: '%E6%9D%B1%E4%BA%AC+%E9%A7%85', fmt: 'url' }], [T('t.accents-read-wrong.fba431', 'Garbled accents', 'アクセントの化け'), { x: '43 61 66 C3 A9', fmt: 'hex' }]],
      hint: T('t.the-same-bytes-read-in.67b7b2', 'The same bytes read in several encodings side by side: mojibake shows which one the bytes were written in. A byte sequence that is not allowed in an encoding becomes � there. Up to 100,000 bytes.', '同じバイト列をいくつかの文字コードで読んで並べます。文字化けを見れば、どの文字コードで書かれたかが分かります。その文字コードで許されない並びは � になります。100,000 バイトまで。'),
      input: (v) => H.clipT(H.oneLine(v.x), 40),
      compute: async (v) => {
        const bytes = bytesIn(v.x, v.fmt);
        if (!bytes || !bytes.length) return null;
        if (bytes.length > 100000) throw SetErr('t.up-to-bytes.34916a', 'Up to {0} bytes', '{0} バイトまでです', '100,000');
        const encs = [['utf-8', 'UTF-8'], ['shift_jis', SJ_NAME()], ['euc-jp', 'EUC-JP'], ['iso-2022-jp', 'ISO-2022-JP'], ['utf-16be', 'UTF-16BE'], ['utf-16le', 'UTF-16LE'], ['windows-1252', 'Windows-1252 (Latin-1)']];
        const rows = [];
        for (const [e, n] of encs) {
          let txt; try { txt = new TextDecoder(e).decode(bytes); } catch (er) { continue; }
          const bad = (txt.match(/�/g) || []).length;
          rows.push({ e, n, txt, bad });
        }
        // the likely one: the first in this order read without � or control characters (UTF-16 only for an even number of bytes)
        const pick = rows.find((r) => r.bad === 0 && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u0080-\u009f]/.test(r.txt) && !(r.e.startsWith('utf-16') && bytes.length % 2)) || null;
        const head = [T('t.encoding.5821fe', 'Encoding', '文字コード'), T('t.text.c3328c', 'Text', '文字列'), '�'];
        const show_ = (t) => H.clipT(Array.from(t).map((c) => { const cp = c.codePointAt(0); return cp < 32 && cp !== 10 ? chShow(cp) : c; }).join(''), 400);
        const tr = rows.map((r) => ({ cells: [r.n, show_(r.txt), String(r.bad)], cls: pick && r.e === pick.e ? 'it-ok' : r.bad ? 'it-bad-r' : '' }));
        const steps = [TF('t.bytes.5e6c83', '{0} bytes: {1}', '{0} バイト：{1}', G(bytes.length), H.clipT(Array.from(bytes.subarray(0, 24)).map(hex2).join(' '), 80))];
        if (pick && pick.e === 'utf-8') { const b0 = bytes.find((b) => b >= 0x80); if (b0 !== undefined) steps.push(TF('t.utf-8-a-lead-byte-starts-a.5fba58', 'UTF-8: a lead byte {0} = {1}… starts a {2}-byte character', 'UTF-8：先頭のバイト {0} = {1}… は {2} バイトの文字の始まり', hex2(b0), b0.toString(2).padStart(8, '0').slice(0, 4), b0 >= 0xf0 ? 4 : b0 >= 0xe0 ? 3 : 2)); }
        return { ans: pick ? pick.n + ': ' + H.clipT(pick.txt, 60) : T('t.no-encoding-reads-it-without.8168f7', 'No encoding reads it without �', '� なしで読める文字コードがありません'), sub: pick ? '' : '', steps, blocks: [table(head, tr), block(T('t.hex-dump.14656d', 'Hex dump', '16 進ダンプ'), el('pre', { class: 'it-code it-dump', tabindex: '0', text: hexDump(bytes, 4096) }))],
          answer: pick ? pick.n + ': ' + pick.txt.slice(0, 500) : '—', copy: pick ? pick.txt : '', table: { head, rows: rows.map((r) => [r.n, r.txt, String(r.bad)]), title: T('t.bytes-to-text.5d323a', 'Bytes to text', 'バイトから文字') } };
      } },
    { k: 'hash', label: 'CRC-32, SHA',
      fields: [['x', T('t.text-or-hex-bytes.ff014c', 'Text (or hex bytes)', '文字列（または 16 進のバイト）'), 'QCalc 2.0.0', { multi: true, rows: 3, keys: 'words' }], ['as', T('t.read-as.a5f9ce', 'Read as', '読み方'), 'text', { pick: [['text', T('t.text-utf-8.bbc803', 'Text (UTF-8)', '文字列（UTF-8）')], ['hex', T('t.hex-bytes.736a12', 'Hex bytes', '16 進のバイト')], ['line', T('t.each-line-apart.5ba686', 'Each line separately', '1 行ずつ')]] }]],
      ex: [[T('t.text.c3328c', 'Text', '文字列'), { x: 'QCalc 2.0.0', as: 'text' }], [T('t.the-check-value.b19088', 'The check value', 'チェック値'), { x: '123456789', as: 'text' }], [T('t.each-line.3350b6', 'Each line', '1 行ずつ'), { x: 'apple\nApple\napple \nりんご', as: 'line' }], [T('t.bytes.8e5fda', 'Bytes', 'バイト'), { x: '00 FF 10 20', as: 'hex' }]],
      hint: T('t.crc-32-as-in-zip-png-and.c2ab1b', 'CRC-32 (as in zip, PNG and Ethernet) finds accidental changes; SHA-256 and the other SHA-2 functions are made so that no one can find two inputs with the same value. One letter, a space or a line end changed: a completely different value. SHA-1 is broken for collisions: use it only to compare with old systems.', 'CRC-32（zip・PNG・イーサネットと同じ）は偶然の変化を見つけます。SHA-256 などの SHA-2 は、同じ値になる 2 つの入力を誰も見つけられないように作られています。1 文字、空白、改行が変わるだけで、まったく違う値になります。SHA-1 は衝突が見つかっているので、古いシステムとの照合だけに使います。'),
      input: (v) => H.clipT(H.oneLine(v.x), 40),
      compute: async (v, ctx) => {
        const t = String(v.x || '');
        if (!t) return null;
        if (!(window.crypto && crypto.subtle)) throw SetErr('t.sha-needs-a-secure-page.57a1ee', 'SHA needs a secure page (crypto.subtle)', 'SHA には安全なページ（crypto.subtle）が必要です');
        const algs = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
        if (v.as === 'line') {
          const L = t.split(/\r?\n/);
          if (L.length > 2000) throw SetErr('t.up-to-lines.d752a5', 'Up to {0} lines', '{0} 行までです', 2000);
          const rows = [];
          for (const [i, l] of L.entries()) { const b = utf8(l); rows.push([String(i + 1), H.clipT(l.replace(/ /g, '␣'), 30), crc32(b).toString(16).padStart(8, '0'), hexOf(await crypto.subtle.digest('SHA-256', b))]); }
          if (ctx.stale()) return null;
          const head = ['#', T('t.line.ea9676', 'Line', '行'), 'CRC-32', 'SHA-256'];
          const dupes = rows.length - new Set(rows.map((r) => r[3])).size;
          return { ans: TF('t.lines.64d16b', '{0} lines', '{0} 行', rows.length), sub: dupes ? TF('t.the-same-as-an-earlier-line.bc8de4', '({0} the same as an earlier line)', '（前の行と同じもの {0}）', dupes) : '', blocks: [table(head, rows.slice(0, 500))], answer: rows.slice(0, 20).map((r) => r[1] + ' ' + r[3].slice(0, 16) + '…').join(LJ()), table: { head, rows, title: 'SHA-256' } };
        }
        const bytes = v.as === 'hex' ? bytesIn(t, 'hex') : utf8(t);
        if (bytes.length > 10000000) throw SetErr('t.up-to-bytes.34916a', 'Up to {0} bytes', '{0} バイトまでです', '10,000,000');
        const out = [['CRC-32', crc32(bytes).toString(16).padStart(8, '0').toUpperCase()]];
        for (const a of algs) out.push([a, hexOf(await crypto.subtle.digest(a, bytes))]);
        if (ctx.stale()) return null;
        const head = [T('t.function.f1e410', 'Function', '関数'), T('t.value-hex.f00df1', 'Value (hex)', '値（16 進）')];
        return { ans: 'SHA-256: ' + out[2][1].slice(0, 16) + '…', sub: '(CRC-32 ' + out[0][1] + ')', note: TF('t.bytes.beedf5', '{0} bytes', '{0} バイト', G(bytes.length)),
          blocks: [table(head, out.map((r) => [r[0], { text: r[1], class: 'it-hex' }])), el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.crc-step-by-step.5d6a2e', 'CRC step by step', 'CRC を 1 段ずつ') + ' ›' }, () => openTool('coding', { m: 'crc' })), A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.sha-256-and-the-avalanche.84dead', 'SHA-256 and the avalanche effect', 'SHA-256 と雪崩効果') + ' ›' }, () => openTool('ntheory', { m: 'hash', v: { a: t.slice(0, 200) } })))],
          answer: out.map((r) => r[0] + ' ' + r[1]).join('; '), copy: out[2][1], table: { head, rows: out, title: 'CRC-32, SHA' } };
      } },
    { k: 'time', label: T('t.unix-time-iso-8601.c40f3d', 'UNIX time, ISO 8601', 'UNIX 時間・ISO 8601'),
      fields: [['x', T('t.times-one-a-line-unix.6b148a', 'Times, one per line: UNIX seconds or milliseconds, or ISO 8601', '時刻（1 行に 1 つ）：UNIX 秒かミリ秒、または ISO 8601'), '1796548260\n2027-01-01T00:00:00+09:00', { multi: true, rows: 3, keys: 'stamp' }],
        ['tz', T('t.time-zone-empty-this-device.6fdb2b', 'Time zone (empty: this device’s; +09:00, UTC, Asia/Tokyo)', 'タイムゾーン（空ならこの端末の；+09:00、UTC、Asia/Tokyo）'), 'Asia/Tokyo', { keys: 'latin' }]],
      ex: [[T('t.both-ways.1becbb', 'Both ways', '両方向'), { x: '1796548260\n2027-01-01T00:00:00+09:00', tz: 'Asia/Tokyo' }], [T('t.milliseconds-of-a-log.7dbb5a', 'Milliseconds of a log', 'ログのミリ秒'), { x: '1796548260123\n1796548321987', tz: 'UTC' }], [T('t.the-2038-limit.b9ce77', 'The 2038 limit', '2038 年の限界'), { x: '2147483647\n2147483648', tz: 'UTC' }],
        [T('t.summer-time-in-new-york.434207', 'Summer time in New York', 'ニューヨークの夏時間'), { x: '2026-03-08 01:30\n2026-03-08 03:30', tz: 'America/New_York' }]],
      hint: T('t.unix-time-counts-the-seconds.811063', 'UNIX time counts the seconds since 1970-01-01T00:00:00Z without leap seconds; numbers of 13 digits or more are taken as milliseconds (or write ms after it). ISO 8601: date T time and the offset (Z = UTC). A time without an offset is read in the time zone given; summer time comes from the zone’s rules. A 32-bit signed time ends at 2038-01-19T03:14:07Z. Two lines: the time between them.', 'UNIX 時間は 1970-01-01T00:00:00Z からの秒数で、うるう秒は数えません。13 桁以上の数はミリ秒とみなします（後ろに ms と書いてもよい）。ISO 8601：日付 T 時刻とオフセット（Z = UTC）。オフセットのない時刻は、指定したタイムゾーンで読みます。夏時間は、そのゾーンの規則に従います。32 ビット符号付きの時刻は 2038-01-19T03:14:07Z で終わります。2 行なら、その間の時間も出します。'),
      input: (v) => H.oneLine(v.x) + (opt(v.tz) ? ' @ ' + v.tz : ''),
      compute: async (v) => {
        const L = H.lines(v.x, 1000);
        many(L.length);
        if (!L.length) return null;
        const z = zoneOf(v.tz), zl = z.label || z.name;
        const lang = document.documentElement.lang || undefined;
        const wd = (ms, o) => { try { return new Intl.DateTimeFormat(lang, { weekday: 'long', timeZone: 'UTC' }).format(new Date(ms + o * 60000)); } catch (e) { return ''; } };
        const R_ = L.map((l, i) => { try { return Object.assign(timeLine(l, z), { l }); } catch (e) { throw SetErr('t.line.d9b8b8', 'Line {0}: {1}', '{0} 行目：{1}', i + 1, H.errText(e)); } });
        const plain = (r) => A.toDisplay(secText(r));
        const notes = z.note ? [z.note] : [], steps = [];
        for (const r of R_) if (Math.abs(r.ms / 1000) > 2147483647) { notes.push(TF('t.is-beyond-the-32-bit-signed.927a18', '{0} is beyond the 32-bit signed time (2038-01-19T03:14:07Z)', '{0} は 32 ビット符号付きの時刻（2038-01-19T03:14:07Z）を超えています', H.clipT(r.l, 24))); break; }
        if (!R_.every((r) => Number.isFinite(r.ms) && Math.abs(r.ms) <= 8.64e15)) throw SetErr('t.out-of-the-range-of-dates.6c459f', 'Out of the range of dates', '日付の範囲を超えています');
        const r0 = R_[0], o0 = offAt(z, r0.ms);
        steps.push(r0.how === 'iso' || r0.how === 'local' ? TF('t.utc-s-after-1970-01-01t00-00.a7ac90', '{0} → UTC {1} → {2} s after 1970-01-01T00:00:00Z', '{0} → UTC {1} → 1970-01-01T00:00:00Z から {2} 秒', r0.l, isoAt(r0, 0), plain(r0)) : TF('t.after-1970-01-01t00-00-00z.d8d434', '{0} {1} after 1970-01-01T00:00:00Z → UTC {2}', '1970-01-01T00:00:00Z から {0} {1} → UTC {2}', r0.l.replace(/\s*(ms|s)$/i, ''), r0.how === 'ms' ? 'ms' : 's', isoAt(r0, 0)));
        if (o0) steps.push(TF('t.x.afa55c', '{0}: {1} → {2}', '{0}：{1} → {2}', zl, offS(o0), isoAt(r0, o0)));
        let blocks, head, rows;
        if (R_.length <= 2) {
          head = [T('t.quantity.44f6af', 'Quantity', '項目')].concat(R_.map((_, i) => '#' + (i + 1)));
          const col = R_.map((r) => { const o = offAt(z, r.ms), d = new Date(r.ms + o * 60000); return [plain(r), A.toDisplay(H.NUMS.decText(H.NUMS.dec(r.sec.m, r.sec.e + 3))), isoAt(r, 0), isoAt(r, o), wd(r.ms, o), isoWeek(d), String(Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000) + 1)]; });
          const names = [T('t.unix-seconds.91ce21', 'UNIX seconds', 'UNIX 秒'), T('t.unix-milliseconds.33a621', 'UNIX milliseconds', 'UNIX ミリ秒'), 'UTC (ISO 8601)', zl + ' (ISO 8601)', T('t.day-of-the-week.a2dfed', 'Day of the week', '曜日'), T('t.iso-week.9bd22d', 'ISO week', 'ISO 週'), T('t.day-of-the-year.7c9881', 'Day of the year', '年の通算日')];
          const utcOnly = z.fixed === 0 || z.name === 'UTC' || z.name === 'Etc/UTC';
          rows = names.map((n, k) => [n].concat(col.map((c) => c[k]))).filter((r, k) => !(utcOnly && k === 3));
          blocks = [table(head, rows)];
        } else {
          head = [T('t.input.b568d4', 'Input', '入力'), T('t.unix-seconds.91ce21', 'UNIX seconds', 'UNIX 秒'), 'UTC', zl];
          rows = R_.map((r) => [H.clipT(r.l, 32), plain(r), isoAt(r, 0), isoAt(r, offAt(z, r.ms))]);
          blocks = [table(head, rows.slice(0, 500))];
        }
        let ans = isoAt(r0, o0), sub = '(' + plain(r0) + ' s)';
        if (R_.length === 2) { const dt = H.NUMS.decAdd(R_[1].sec, H.NUMS.dec(-R_[0].sec.m, R_[0].sec.e)), dT = H.NUMS.decText(dt), d = FR.num(FR.rDec(dT)); sub = ''; ans = TF('t.between-them.dd8085', 'Between them: {0}', '間の時間：{0}', (d < 0 ? '−' : '') + hms(Math.abs(d))); notes.unshift(TF('t.s.5cd8bc', '{0} s', '{0} 秒', G(A.toDisplay(dT)))); }
        return { ans, sub, note: notes.join(' · '), steps, blocks, answer: R_.length === 2 ? ans : rows.length && R_.length > 2 ? rows.slice(0, 10).map((r) => r[0] + ' = ' + r[2]).join(LJ()) : isoAt(r0, o0) + ' = ' + plain(r0), table: { head, rows, title: T('t.unix-time-iso-8601.c40f3d', 'UNIX time, ISO 8601', 'UNIX 時間・ISO 8601') } };
      } },
    { k: 'perm', label: 'chmod, umask',
      fields: [['x', T('t.permissions-755-rwxr-xr-x-u.e2eb47', 'Permissions (755, rwxr-xr-x, u=rwx,g=rx,o=, 4755)', 'パーミッション（755、rwxr-xr-x、u=rwx,g=rx,o=、4755）'), '754', { keys: 'perm' }], ['um', T('t.umask-optional.346b5d', 'umask (optional)', 'umask（省略可）'), '027', { keys: 'perm' }]],
      ex: [[T('t.a-script.0956e0', 'A script', 'スクリプト'), { x: '754', um: '027' }], [T('t.from-ls-l.70af11', 'From ls -l', 'ls -l から'), { x: '-rwsr-xr-x', um: '' }], [T('t.symbolic.a73744', 'Symbolic', '記号で'), { x: 'u=rw,g=r,o=', um: '022' }], [T('t.shared-folder.afaab5', 'Shared folder', '共有フォルダー'), { x: '1777', um: '002' }]],
      hint: T('t.three-digits-for-the-owner.f332e7', 'Three digits for the owner, the group and the others; each digit adds r = 4, w = 2, x = 1. A fourth digit in front: setuid 4, setgid 2, sticky 1 (shown as s or t in the place of x; S or T when x is not set). umask takes bits away from 666 for new files and 777 for new folders.', '所有者・グループ・その他の 3 桁。各桁は r = 4、w = 2、x = 1 の和。前に 4 桁目：setuid 4、setgid 2、スティッキー 1（x の位置に s や t、x がなければ S や T）。umask は、新しいファイルでは 666、新しいフォルダーでは 777 からビットを取り除きます。'),
      input: (v) => v.x + (opt(v.um) ? ', umask ' + v.um : ''),
      compute: async (v) => {
        if (!opt(v.x) && !opt(v.um)) return null;
        const parse = (t) => {
          const s = String(t || '').trim();
          if (/^[0-7]{3,4}$/.test(s)) return parseInt(s, 8);
          const m = /^[-dlcbps]?([r-][w-][xsS-])([r-][w-][xsS-])([r-][w-][xtT-])$/.exec(s);
          if (m) { let v = 0; [m[1], m[2], m[3]].forEach((g, i) => { const sh = 6 - 3 * i; if (g[0] === 'r') v |= 4 << sh; if (g[1] === 'w') v |= 2 << sh; if (/[xst]/.test(g[2])) v |= 1 << sh; if (/[sStT]/.test(g[2])) v |= (4 >> i) << 9; }); return v; }
          if (/^([ugoa]+[=+][rwxstX]*)(,[ugoa]+[=+][rwxstX]*)*$/.test(s)) {
            let v = 0;
            for (const part of s.split(',')) {
              const [, who, , what] = /^([ugoa]+)([=+])([rwxstX]*)$/.exec(part);
              const ws = who.includes('a') ? 'ugo' : who;
              for (const w of ws) { const sh = { u: 6, g: 3, o: 0 }[w]; v &= ~(7 << sh); for (const c of what) { if (c === 'r') v |= 4 << sh; if (c === 'w') v |= 2 << sh; if (c === 'x' || c === 'X') v |= 1 << sh; if (c === 's' && w !== 'o') v |= (w === 'u' ? 4 : 2) << 9; if (c === 't') v |= 1 << 9; } }
            }
            return v;
          }
          throw SetErr('t.not-permissions-755-rwxr-xr.fffd18', 'Not permissions: {0} (755, rwxr-xr-x or u=rwx,g=rx,o=)', 'パーミッションとして読めません：{0}（755、rwxr-xr-x、u=rwx,g=rx,o=）', H.clipT(s, 20));
        };
        const sym = (p) => [0, 1, 2].map((i) => { const sh = 6 - 3 * i, r = p >> sh & 7, sp = p >> 9 & (4 >> i); const x = r & 1 ? (sp ? (i === 2 ? 't' : 's') : 'x') : (sp ? (i === 2 ? 'T' : 'S') : '-'); return (r & 4 ? 'r' : '-') + (r & 2 ? 'w' : '-') + x; }).join('');
        const oct = (p) => (p >> 9 ? (p >> 9).toString(8) : '') + (p & 511).toString(8).padStart(3, '0');
        const steps = [], blocks = [], notes = [];
        let ans = '', answer = '', rows = [];
        const head = [T('t.who.7d5316', 'Who', '対象'), 'r (4)', 'w (2)', 'x (1)', T('t.digit.2f093c', 'Digit', '桁')];
        if (opt(v.x)) {
          const p = parse(v.x);
          const who = [T('t.owner-u.385429', 'Owner (u)', '所有者（u）'), T('t.group-g.5fc888', 'Group (g)', 'グループ（g）'), T('t.others-o.9278ed', 'Others (o)', 'その他（o）')];
          rows = who.map((n, i) => { const d = p >> (6 - 3 * i) & 7; return [n, d & 4 ? '✓' : '', d & 2 ? '✓' : '', d & 1 ? '✓' : '', String(d)]; });
          if (p >> 9) rows.push([T('t.special.942078', 'Special', '特殊'), p >> 9 & 4 ? 'setuid' : '', p >> 9 & 2 ? 'setgid' : '', p >> 9 & 1 ? 'sticky' : '', String(p >> 9)]);
          steps.push(...[0, 1, 2].map((i) => { const d = p >> (6 - 3 * i) & 7; return sym(p).slice(3 * i, 3 * i + 3).replace(/[sStT]$/, (c) => c) + ' = ' + [d & 4 ? 4 : 0, d & 2 ? 2 : 0, d & 1 ? 1 : 0].join(' + ') + ' = ' + d; }));
          const ugo = ['u', 'g', 'o'].map((w, i) => w + '=' + sym(p).slice(3 * i, 3 * i + 3).replace(/-/g, '').replace(/[sS]/, 's').replace(/[tT]/, 't').replace(/s$/, (c) => (i === 2 ? 't' : c))).join(',');
          ans = oct(p) + ' = ' + sym(p);
          answer = ans + '; chmod ' + oct(p) + ' / chmod ' + ugo;
          blocks.push(table(head, rows), el('pre', { class: 'it-code', tabindex: '0', text: 'chmod ' + oct(p) + ' file\nchmod ' + ugo + ' file\nls -l: -' + sym(p) }));
          if ((p >> 9 & 4) && !(p >> 6 & 1)) notes.push(T('t.setuid-without-x-for-the.45aa3f', 'setuid without x for the owner: shown as S, it has no effect', '所有者に x のない setuid：S と表示され、効きません'));
          if ((p & 2) && !(p >> 9 & 1)) notes.push(T('t.anyone-may-write-o-w.a1bb52', 'Anyone may write (o+w)', '誰でも書き込めます（o+w）'));
        }
        if (opt(v.um)) {
          const um = String(v.um).trim();
          if (!/^[0-7]{3,4}$/.test(um)) throw SetErr('t.umask-three-or-four-octal.bac97c', 'umask: three or four octal digits (022)', 'umask：8 進 3〜4 桁です（022）');
          const u = parseInt(um, 8) & 511, f = 0o666 & ~u, d = 0o777 & ~u;
          steps.push(TF('t.files-666-and-not.6b4144', 'Files: 666 AND NOT {0} = {1} ({2})', 'ファイル：666 AND NOT {0} = {1}（{2}）', um.slice(-3), oct(f), sym(f)), TF('t.folders-777-and-not.45abf3', 'Folders: 777 AND NOT {0} = {1} ({2})', 'フォルダー：777 AND NOT {0} = {1}（{2}）', um.slice(-3), oct(d), sym(d)));
          const t = TF('t.umask-new-files-new-folders.83dbb1', 'umask {0}: new files {1}, new folders {2}', 'umask {0}：新しいファイル {1}、新しいフォルダー {2}', um, oct(f) + ' (' + sym(f) + ')', oct(d) + ' (' + sym(d) + ')');
          if (ans) notes.push(t); else { ans = t; answer = t; }
        }
        return { ans, note: notes.join(' · '), steps, blocks, answer, table: rows.length ? { head, rows, title: 'chmod' } : undefined };
      } },
    { k: 'mask', label: T('t.bit-masks.fcf1da', 'Bit masks', 'ビットマスク'),
      fields: [['a', T('t.value.8dce17', 'Value', '値'), '0b1011_0110', { keys: 'mask' }], ['op', TC('bits', 't.operation.430d32', 'Operation', '演算'), 'and', { pick: [['and', 'AND'], ['or', 'OR'], ['xor', 'XOR'], ['clr', 'AND NOT'], ['not', 'NOT'], ['shl', '<<'], ['shr', '>>'], ['sar', T('t.signed.66f77d', '>> (signed)', '>>（符号付き）')]] }],
        ['b', T('t.mask-or-shift.3ff565', 'Mask or shift', 'マスクかシフト量'), '0x0F', { keys: 'mask' }], ['w', T('t.width.a58ddf', 'Width', '幅'), '8', { pick: [['8', '8'], ['16', '16'], ['32', '32'], ['64', '64']] }], ['fl', T('t.flags-optional-name-value.56c43c', 'Flags (optional): NAME=value …', 'フラグ（省略可）：名前=値 …'), 'READ=1 WRITE=2 EXEC=4 HIDDEN=0x10 ADMIN=0x80', { keys: 'flags' }]],
      ex: [[T('t.low-4-bits.c82f71', 'Low 4 bits', '下位 4 ビット'), { a: '0b1011_0110', op: 'and', b: '0x0F', w: '8', fl: 'READ=1 WRITE=2 EXEC=4 HIDDEN=0x10 ADMIN=0x80' }], [T('t.set-a-flag.8fc321', 'Set a flag', 'フラグを立てる'), { a: '0x05', op: 'or', b: '0x80', w: '8', fl: 'READ=1 WRITE=2 EXEC=4 HIDDEN=0x10 ADMIN=0x80' }],
        [T('t.clear-a-flag.8b0134', 'Clear a flag', 'フラグを下ろす'), { a: '0x97', op: 'clr', b: '0x02', w: '8', fl: 'READ=1 WRITE=2 EXEC=4 HIDDEN=0x10 ADMIN=0x80' }], [T('t.shift-right-signed.b79a99', 'Shift right, signed', '符号付き右シフト'), { a: '-100', op: 'sar', b: '2', w: '16', fl: '' }]],
      hint: T('t.and-keeps-the-bits-where-the.371009', 'AND keeps the bits where the mask has 1 (to test or take out), OR sets them, XOR flips them, AND NOT clears them, NOT inverts every bit. << and >> move the bits; >> (signed) copies the sign bit in from the left (the same as dividing by 2ⁿ and rounding down). Negative values are kept in two’s complement in the width.', 'AND はマスクが 1 のビットを残し（調べる・取り出す）、OR は立て、XOR は反転し、AND NOT は下ろし、NOT はすべてを反転します。<< と >> はビットをずらし、>>（符号付き）は左から符号ビットを入れます（2ⁿ で割って切り下げるのと同じ）。負の数は、その幅の 2 の補数で持ちます。'),
      input: (v) => v.a + ' ' + v.op + ' ' + v.b,
      compute: async (v) => {
        const w = Number(v.w) || 8, M = (1n << BigInt(w)) - 1n;
        const a = intIn(v.a, T('t.value.8dce17', 'Value', '値'), w);
        if (a === null) return null;
        const one = v.op === 'not';
        let b = null;
        if (!one) { if (/^(shl|shr|sar)$/.test(v.op)) { const n = countIn(v.b, T('t.shift.469d5b', 'Shift', 'シフト量'), { min: 0, max: w }); b = BigInt(n); } else { b = intIn(v.b, T('t.mask.8aadf1', 'Mask', 'マスク'), w); if (b === null) return null; } }
        const r = { and: () => a & b, or: () => a | b, xor: () => a ^ b, clr: () => a & ~b & M, not: () => ~a & M, shl: () => (a << b) & M, shr: () => a >> b, sar: () => (signed(a, w) >> b) & M }[v.op]();
        const opn = { and: 'AND', or: 'OR', xor: 'XOR', clr: 'AND NOT', not: 'NOT', shl: '<<', shr: '>>', sar: '>>' }[v.op];
        const line = (lab, x, cls) => el('div', { class: 'it-bitrow' + (cls ? ' ' + cls : '') }, el('span', { class: 'it-bitlab', text: lab }), el('span', { class: 'it-bitv' }, ...binG(x, w).split('').map((c, i, all) => el('span', { class: c === ' ' ? 'it-bitsp' : c === '1' ? 'it-b1' : 'it-b0', text: c }))));
        const rowsBox = el('div', { class: 'it-bits' }, line('a', a), one ? '' : /^(shl|shr|sar)$/.test(v.op) ? el('div', { class: 'it-bitrow' }, el('span', { class: 'it-bitlab', text: opn + ' ' + b }), '') : line(v.op === 'clr' ? 'NOT b' : 'b', v.op === 'clr' ? ~b & M : b), line('=', r, 'it-bitres'));
        const rows = [['a', binG(a, w), hexW(a, w), a.toString(), sgn(a, w)]];
        if (b !== null && !/^(shl|shr|sar)$/.test(v.op)) rows.push(['b', binG(b, w), hexW(b, w), b.toString(), sgn(b, w)]);
        rows.push([T('t.result.5faa59', 'Result', '結果'), binG(r, w), hexW(r, w), r.toString(), sgn(r, w)]);
        const head = ['', T('t.binary.66639f', 'Binary', '2 進'), T('t.hex.2eb18b', 'Hex', '16 進'), T('t.unsigned.e91344', 'Unsigned', '符号なし'), T('t.signed.6e3665', 'Signed', '符号付き')];
        const notes = [];
        if (opt(v.fl)) {
          const fl = String(v.fl).trim().split(/[\s,;]+/).filter(Boolean).map((p) => { const m = /^([^=]+)=(.+)$/.exec(p); if (!m) throw SetErr('t.flags-name-value-read-1.140279', 'Flags: NAME=value (READ=1 WRITE=2)', 'フラグ：名前=値（READ=1 WRITE=2）'); return [m[1], intIn(m[2], m[1], w)]; });
          const on = fl.filter(([, x]) => x && (r & x) === x).map(([n]) => n);
          notes.push(TF('t.flags-set.febed5', 'Flags set: {0}', '立っているフラグ：{0}', on.length ? on.join(' | ') : T('t.none.71f8e7', 'none', 'なし')));
        }
        const steps = [one ? 'NOT ' + binG(a, w) + ' = ' + binG(r, w) : /^(shl|shr|sar)$/.test(v.op) ? binG(a, w) + ' ' + opn + ' ' + b + ' = ' + binG(r, w) : binG(a, w) + ' ' + opn + ' ' + binG(b, w) + ' = ' + binG(r, w)];
        if (v.op === 'sar') steps.push(TF('t.2-rounded-down.cecac3', '{0} ÷ 2^{1} rounded down = {2}', '{0} ÷ 2^{1} を切り下げ = {2}', sgn(a, w), b.toString(), sgn(r, w)));
        const ans = hexW(r, w) + ' = ' + r.toString();
        return { val: H.valueFor(r), ans, sub: signed(r, w) !== r ? '(' + T('t.signed.07235a', 'signed', '符号付き') + ' ' + sgn(r, w) + ')' : '', note: notes.join(' · '), steps, blocks: [rowsBox, table(head, rows)], answer: (one ? 'NOT ' + hexW(a, w) : hexW(a, w) + ' ' + opn + ' ' + (/^(shl|shr|sar)$/.test(v.op) ? b.toString() : hexW(b, w))) + ' = ' + ans, table: { head, rows, title: T('t.bit-masks.fcf1da', 'Bit masks', 'ビットマスク') } };
      } },
    { k: 'color', label: T('t.colours-and-contrast.9fef0f', 'Colors and contrast', '色とコントラスト'),
      fields: [['fg', T('t.text-colour.d16059', 'Text color', '文字の色'), '#5f6778', { keys: 'color' }], ['bg', T('t.background-colour.1876e3', 'Background color', '背景の色'), '#eef1f5', { keys: 'color' }]],
      ex: [[T('t.grey-on-light-grey.9e6e12', 'Gray on light gray', '薄い灰色に灰色'), { fg: '#5f6778', bg: '#eef1f5' }], [T('t.too-pale.ee6a4b', 'Too pale', '薄すぎる'), { fg: '#9aa3b5', bg: '#ffffff' }], [T('t.dark-theme.d51c59', 'Dark theme', 'ダーク'), { fg: 'rgb(232, 234, 240)', bg: '#121418' }], [T('t.hsl.96b940', 'HSL', 'HSL'), { fg: 'hsl(14, 90%, 40%)', bg: 'white' }]],
      hint: T('t.contrast-ratio-wcag-2-l1-0.7a20cd', 'Contrast ratio (WCAG 2) = (L1 + 0.05) ÷ (L2 + 0.05), L the relative luminance of the lighter and the darker color (sRGB made linear, 0.2126 R + 0.7152 G + 0.0722 B). From 1:1 to 21:1. Text needs 4.5:1 (AA; large text 18 pt or 14 pt bold: 3:1), 7:1 for AAA; buttons and icons 3:1. Not rounded up: 4.49 fails.', 'コントラスト比（WCAG 2）= (L1 + 0.05) ÷ (L2 + 0.05)。L は明るい色と暗い色の相対輝度（sRGB を線形にして 0.2126 R + 0.7152 G + 0.0722 B）。1:1〜21:1。文字は 4.5:1（AA。大きな文字 18 pt か太字 14 pt は 3:1）、AAA は 7:1、ボタンやアイコンは 3:1。値は切り上げません（4.49 は不合格）。'),
      input: (v) => v.fg + ' / ' + v.bg,
      compute: async (v) => {
        const f = colIn(v.fg, T('t.text-colour.d16059', 'Text color', '文字の色')), b = colIn(v.bg, T('t.background-colour.1876e3', 'Background color', '背景の色'));
        if (!f || !b) return null;
        const cr = ratio(f, b), crS = (Math.floor(cr * 100) / 100).toFixed(2);
        const pass = (x) => (cr >= x - 1e-12 ? '✓' : '✗');
        const info = (c) => { const [h, s, l] = rgb2hsl(c); return [hexC(c), 'rgb(' + c.join(', ') + ')', 'hsl(' + Math.round(h) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)', S0(lum(c), 5)]; };
        const fi = info(f), bi = info(b);
        const head = ['', T('t.text.c3328c', 'Text', '文字'), T('t.background.64dd60', 'Background', '背景')];
        const rows = [['HEX', fi[0], bi[0]], ['RGB', fi[1], bi[1]], ['HSL', fi[2], bi[2]], [T('t.relative-luminance.9fa6da', 'Relative luminance', '相対輝度'), fi[3], bi[3]]];
        const lv = [[T('t.text-aa-4-5-1.c7056a', 'Text, AA (4.5:1)', '文字 AA（4.5:1）'), pass(4.5)], [T('t.large-text-aa-3-1.b89a51', 'Large text, AA (3:1)', '大きな文字 AA（3:1）'), pass(3)], [T('t.text-aaa-7-1.d7f37c', 'Text, AAA (7:1)', '文字 AAA（7:1）'), pass(7)], [T('t.large-text-aaa-4-5-1.6d820f', 'Large text, AAA (4.5:1)', '大きな文字 AAA（4.5:1）'), pass(4.5)], [T('t.buttons-icons-3-1.498ebf', 'Buttons, icons (3:1)', 'ボタン・アイコン（3:1）'), pass(3)]];
        const steps = [TF('t.l-of-the-text-l-of-the.d6efb4', 'L of the text: {0}; L of the background: {1}', '文字の L：{0}、背景の L：{1}', fi[3], bi[3]), TF('t.0-05-0-05.ce5238', '({0} + 0.05) ÷ ({1} + 0.05) = {2}', '({0} + 0.05) ÷ ({1} + 0.05) = {2}', S0(Math.max(lum(f), lum(b)), 5), S0(Math.min(lum(f), lum(b)), 5), S0(cr, 6))];
        // the nearest text colour of the same hue that reaches 4.5:1 (lighter or darker, whichever is the smaller change)
        let sug = null;
        if (cr < 4.5) {
          const [h, s, l] = rgb2hsl(f);
          const at = (L) => hsl2rgb(h, s, L).map(Math.round);
          const find = (lo, hi) => { if (ratio(at(lo), b) < 4.5) return null; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (ratio(at(m), b) >= 4.5) lo = m; else hi = m; } return lo; };
          const dark = find(0, l), light = find(1, l);
          const cand = [dark, light].filter((x) => x !== null).sort((x, y) => Math.abs(x - l) - Math.abs(y - l))[0];
          if (cand !== undefined) { let c = at(cand); if (ratio(c, b) < 4.5) c = at(cand < l ? cand - 0.004 : cand + 0.004); sug = c; }
        }
        const pv = (c, t) => el('div', { class: 'it-swatch', style: 'background:' + hexC(b) + ';color:' + hexC(c) }, el('span', { class: 'it-sw-big', text: 'Aa 文字 123' }), el('span', { text: t }));
        const blocks = [pv(f, crS + ':1')];
        if (sug) blocks.push(el('div', { class: 'it-note', text: TF('t.nearest-text-colour-with-4-5.bcf236', 'Nearest text color with 4.5:1: {0} ({1}:1)', '4.5:1 になるいちばん近い文字の色：{0}（{1}:1）', hexC(sug), (Math.floor(ratio(sug, b) * 100) / 100).toFixed(2)) }), pv(sug, hexC(sug)));
        blocks.push(table([TC('grade', 't.level.7c7f5d', 'Level', '基準'), T('t.result.5faa59', 'Result', '結果')], lv.map((r) => ({ cells: r, cls: r[1] === '✗' ? 'it-bad-r' : '' }))), table(head, rows));
        const ans = TF('t.contrast-1.39d30d', 'Contrast {0}:1', 'コントラスト比 {0}:1', A.toDisplay(crS));
        return { ans, sub: '(' + (cr >= 7 ? 'AAA' : cr >= 4.5 ? 'AA' : cr >= 3 ? T('t.aa-for-large-text-only.04069d', 'AA for large text only', '大きな文字だけ AA') : T('t.fails.e0b168', 'fails', '不合格')) + ')', steps, blocks, answer: ans + ' (' + hexC(f) + ' / ' + hexC(b) + ')', table: { head, rows, title: T('t.colours-and-contrast.9fef0f', 'Colors and contrast', '色とコントラスト') } };
      } }
  ];
  Q.add('prac', (arg) => H.modeTool('prac', T('t.practical-it-calculations.590897', 'Practical IT calculations', '実務の IT 計算'), MODES(), arg));
})();
