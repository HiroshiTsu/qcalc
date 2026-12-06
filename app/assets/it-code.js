'use strict';
/* QCalc 2.0.0 (group 3, item 14) — information theory and codes: the amount of information and the entropy, Huffman codes step by step with
 * the tree, the table, the average length and the compression, run-length encoding, parity (horizontal and vertical, with the error found),
 * Hamming (7,4) with the syndrome, CRC by long division, checksums and check digits (mod 10 and mod 11 with weights, Luhn). Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, block, table, SetErr, clipT, eng, show, showN, numIn } = H;
  Q._.code = Q._.code || {};

  // ------------------------------------------------------------ the symbols and their weights (probabilities, counts, or a text counted)
  const SYM_MAX = 64, TEXT_MAX = 20000;
  // "A 0.5, B 0.25, C 0.25" or "A:5 B:3" or lines "A 0.5"; plain text (when no number is in it) is counted letter by letter
  function weights(t, mode) {
    const s = String(t || '').trim();
    if (!s) return null;
    if (s.length > TEXT_MAX) throw SetErr('Up to {0} letters', '{0} 文字までです', TEXT_MAX);
    if (mode === 'text') {
      const m = new Map();
      for (const c of Array.from(s)) m.set(c, (m.get(c) || 0) + 1);
      if (m.size > SYM_MAX) throw SetErr('Up to {0} kinds of symbols', '記号は {0} 種類までです', SYM_MAX);
      const list = Array.from(m.entries()).map(([k, w]) => ({ k: k === ' ' ? '␣' : k === '\n' ? '↵' : k, w }));
      return { list, total: Array.from(s).length, counts: true };
    }
    const parts = s.split(/\n|;|,(?=\s*[^\d\s])/).map((x) => x.trim()).filter(Boolean);
    const list = [];
    for (const p of parts) {
      const m = /^(\S+?)\s*[:=\s]\s*(\S+)$/.exec(p) || /^(\S+)$/.exec(p);
      if (!m || m[2] === undefined) throw SetErr('Write a symbol and its probability or count: {0}', '記号と確率（または回数）を書いてください：{0}', clipT(p, 16));
      const fr = /^(\d+)\/(\d+)$/.exec(m[2]);
      const w = fr ? Number(fr[1]) / Number(fr[2]) : Number(numIn(m[2].replace(/%$/, ''), m[1], { min: 0 })) / (/%$/.test(m[2]) ? 100 : 1);
      if (fr && Number(fr[2]) === 0) throw SetErr('Divided by 0', '0 で割っています');
      if (list.some((x) => x.k === m[1])) throw SetErr('{0} is written twice', '{0} が 2 回あります', m[1]);
      list.push({ k: m[1], w });
    }
    if (list.length > SYM_MAX) throw SetErr('Up to {0} kinds of symbols', '記号は {0} 種類までです', SYM_MAX);
    const total = list.reduce((a, x) => a + x.w, 0);
    if (!(total > 0)) throw SetErr('The probabilities add up to 0', '確率の合計が 0 です');
    return { list, total, counts: list.every((x) => Number.isInteger(x.w)) && Math.abs(total - 1) > 1e-9 };
  }
  // the entropy H = Σ p log2(1/p) (bits a symbol)
  function entropy(W) { let h = 0; for (const x of W.list) { const p = x.w / W.total; if (p > 0) h -= p * Math.log2(p); } return h; }

  // ------------------------------------------------------------ Huffman
  // the two smallest merged again and again (ties: the one made first); the codes: 0 to the left (the smaller), 1 to the right
  function huffman(W) {
    let id = 0;
    let nodes = W.list.filter((x) => x.w > 0).map((x) => ({ k: x.k, w: x.w, id: id++, leaf: true }));
    if (!nodes.length) throw SetErr('No symbol has a weight', '重みのある記号がありません');
    const steps = [];
    if (nodes.length === 1) { nodes[0].code = '0'; return { root: nodes[0], steps, codes: { [nodes[0].k]: '0' } }; }
    while (nodes.length > 1) {
      nodes.sort((a, b) => a.w - b.w || a.id - b.id);
      const a = nodes.shift(), b = nodes.shift();
      const n = { k: a.k + b.k, w: a.w + b.w, id: id++, l: a, r: b };
      steps.push({ a, b, n });
      nodes.push(n);
    }
    const root = nodes[0], codes = {};
    const walk = (n, c) => { n.code = c; if (n.leaf) { codes[n.k] = c || '0'; return; } walk(n.l, c + '0'); walk(n.r, c + '1'); };
    walk(root, '');
    return { root, steps, codes };
  }
  Object.assign(Q._.code, { weights, entropy, huffman });
  // the tree drawn (leaves at the bottom; the weights in the nodes)
  function huffTree(root, total, counts) {
    const leaves = [];
    const depth = (n, d) => { n.d = d; if (n.leaf) { n.x = leaves.length; leaves.push(n); return; } depth(n.l, d + 1); depth(n.r, d + 1); n.x = (n.l.x + n.r.x) / 2; };
    depth(root, 0);
    let maxD = 0; const all = [];
    const coll = (n) => { all.push(n); maxD = Math.max(maxD, n.d); if (!n.leaf) { coll(n.l); coll(n.r); } };
    coll(root);
    const lw = Math.max(34, ...leaves.map((n) => H.txtW(n.k, 12) + 12)), cw = lw + 8, rh = 52, W = leaves.length * cw + 10, Hh = (maxD + 1) * rh + 30;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-htree', role: 'img', 'aria-label': T('Huffman tree', 'ハフマン木') });
    const pos = (n) => [5 + n.x * cw + cw / 2, 18 + n.d * rh];
    const wt = (w) => (counts ? String(w) : showN(w / total, 3).replace(/^≈ /, ''));
    for (const n of all) if (!n.leaf) for (const [c, bit] of [[n.l, '0'], [n.r, '1']]) {
      const [x1, y1] = pos(n), [x2, y2] = pos(c);
      s.append(svg('line', { x1, y1, x2, y2, class: 'it-ht-e' }), svg('text', { x: (x1 + x2) / 2 + (bit === '0' ? -8 : 8), y: (y1 + y2) / 2, 'text-anchor': 'middle', class: 'it-ht-b' }, bit));
    }
    for (const n of all) {
      const [x, y] = pos(n);
      if (n.leaf) { s.append(svg('rect', { x: x - lw / 2, y: y - 13, width: lw, height: 26, rx: 6, class: 'it-ht-l' }), svg('text', { x, y: y - 1, 'text-anchor': 'middle', class: 'it-ht-k' }, n.k), svg('text', { x, y: y + 24, 'text-anchor': 'middle', class: 'it-ht-w' }, wt(n.w))); }
      else s.append(svg('circle', { cx: x, cy: y, r: 13, class: 'it-ht-n' }), svg('text', { x, y: y + 4, 'text-anchor': 'middle', class: 'it-ht-w' }, wt(n.w)));
    }
    return el('div', { class: 'it-tw it-scroll' }, s);
  }

  // ------------------------------------------------------------ run-length
  const RL_MAX = 20000;
  function rle(t) {
    const a = Array.from(String(t));
    if (a.length > RL_MAX) throw SetErr('Up to {0} letters', '{0} 文字までです', RL_MAX);
    const runs = [];
    for (const c of a) { const last = runs[runs.length - 1]; if (last && last.c === c) last.n++; else runs.push({ c, n: 1 }); }
    return runs;
  }
  function unrle(t) {
    const out = [];
    let n = 0;
    for (const m of String(t).matchAll(/(\D)(\d+)/g)) { const k = Number(m[2]); n += k; if (n > RL_MAX) throw SetErr('Up to {0} letters', '{0} 文字までです', RL_MAX); out.push(m[1].repeat(k)); }
    if (!out.length) throw SetErr('Write each letter and its count: A4B3', '文字と回数を続けて書いてください：A4B3');
    return out.join('');
  }
  Object.assign(Q._.code, { rle, unrle });

  // ------------------------------------------------------------ parity, Hamming (7,4), CRC
  const ones = (b) => b.split('').filter((x) => x === '1').length;
  // a block of rows of bits; even (or odd) parity on each row and each column, the corner checking both
  function parityBlock(rows, odd) {
    const w = rows[0].length;
    const p = (b) => String((ones(b) + (odd ? 1 : 0)) % 2);
    const withRow = rows.map((r) => r + p(r));
    const cols = []; for (let j = 0; j <= w; j++) cols.push(p(withRow.map((r) => r[j]).join('')));
    return { withRow, colRow: cols.join('') };
  }
  // a received block (the parity bits included): which row and column fail
  function parityCheck(rows, odd) {
    const want = odd ? 1 : 0;
    const badR = rows.map((r, i) => (ones(r) % 2 !== want ? i : -1)).filter((i) => i >= 0);
    const w = rows[0].length, badC = [];
    for (let j = 0; j < w; j++) if (ones(rows.map((r) => r[j]).join('')) % 2 !== want) badC.push(j);
    return { badR, badC };
  }
  // Hamming (7,4): the positions 1 … 7, parity at 1, 2, 4 (even), the data d1 d2 d3 d4 at 3, 5, 6, 7
  function hamEnc(d) {
    const b = [0, 0, 0, Number(d[0]), 0, Number(d[1]), Number(d[2]), Number(d[3])];
    b[1] = b[3] ^ b[5] ^ b[7]; b[2] = b[3] ^ b[6] ^ b[7]; b[4] = b[5] ^ b[6] ^ b[7];
    return b.slice(1).join('');
  }
  function hamDec(c) {
    const b = [0].concat(c.split('').map(Number));
    const s1 = b[1] ^ b[3] ^ b[5] ^ b[7], s2 = b[2] ^ b[3] ^ b[6] ^ b[7], s4 = b[4] ^ b[5] ^ b[6] ^ b[7];
    const pos = s1 + 2 * s2 + 4 * s4;
    const fixed = b.slice();
    if (pos) fixed[pos] ^= 1;
    return { s: [s4, s2, s1], pos, fixed: fixed.slice(1).join(''), data: '' + fixed[3] + fixed[5] + fixed[6] + fixed[7] };
  }
  // CRC: the data with r zeros, divided by the generator (XOR, no carries); the steps for the long division
  function crc(data, gen) {
    const r = gen.length - 1;
    const bits = (data + '0'.repeat(r)).split('').map(Number), g = gen.split('').map(Number), steps = [];
    for (let i = 0; i + r < bits.length; i++) {
      if (!bits[i]) continue;
      const before = bits.join('');
      for (let j = 0; j <= r; j++) bits[i + j] ^= g[j];
      steps.push({ at: i, before, after: bits.join('') });
    }
    return { rem: bits.slice(-r).join(''), steps, r };
  }
  // polynomial text (x^3 + x + 1) or bits (1011) → bits
  function polyBits(t) {
    const s = String(t).trim().replace(/\s+/g, '');
    if (/^[01]+$/.test(s)) { const b = s.replace(/^0+/, ''); if (b.length < 2) throw SetErr('The generator needs at least 2 bits (degree 1)', '生成多項式は 2 ビット（1 次）以上です'); if (b.length > 33) throw SetErr('Up to degree 32', '32 次までです'); return b; }
    const terms = s.replace(/[−]/g, '-').replace(/X/g, 'x').replace(/\*\*/g, '^').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + Array.from(m).map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).split('+');
    const deg = [];
    for (const tm of terms) {
      if (tm === '1') deg.push(0); else if (tm === 'x') deg.push(1);
      else { const m = /^x\^(\d+)$/.exec(tm); if (!m) throw SetErr('Not a term of a polynomial: {0}', '多項式の項として読めません：{0}', tm); deg.push(Number(m[1])); }
    }
    const top = Math.max(...deg);
    if (top < 1 || top > 32) throw SetErr('Up to degree 32', '32 次までです');
    let b = ''; for (let k = top; k >= 0; k--) b += deg.indexOf(k) >= 0 ? '1' : '0';
    return b;
  }
  const polyText = (b) => b.split('').map((c, i) => (c === '1' ? b.length - 1 - i : -1)).filter((k) => k >= 0).map((k) => (k === 0 ? '1' : k === 1 ? 'x' : 'x^' + k)).join(' + ');
  Object.assign(Q._.code, { parityBlock, parityCheck, hamEnc, hamDec, crc, polyBits });

  // ------------------------------------------------------------ check digits
  // digits and weights (from the left, repeated); the check digit: (m − sum mod m) mod m, or sum mod m; Luhn doubles every second from the right
  function checkDigit(digits, o) {
    const d = digits.split('').map(Number);
    if (o.luhn) {
      const rows = [];
      let sum = 0;
      for (let i = d.length - 1, k = 0; i >= 0; i--, k++) { let x = d[i] * (k % 2 === 0 ? 2 : 1); const y = x > 9 ? x - 9 : x; rows.unshift({ dg: d[i], w: k % 2 === 0 ? 2 : 1, x, y }); sum += y; }
      const c = (10 - (sum % 10)) % 10;
      return { rows, sum, rem: sum % 10, c: String(c) };
    }
    const w = o.w;
    const rows = d.map((x, i) => { const ww = w[i % w.length]; return { dg: x, w: ww, x: x * ww, y: x * ww }; });
    const sum = rows.reduce((a, r) => a + r.y, 0), m = o.m, rem = sum % m;
    let c = o.minus ? (m - rem) % m : rem;
    return { rows, sum, rem, c: c === 10 ? 'X' : String(c), big: c >= 10 && c !== 10 };
  }
  Object.assign(Q._.code, { checkDigit });

  // ------------------------------------------------------------ the modes
  const bitsIn = (t, nm, n) => {
    const s = String(t || '').replace(/[\s_]/g, '');
    if (!s) return null;
    if (!/^[01]+$/.test(s)) throw SetErr('{0}: bits of 0 and 1', '{0}：0 と 1 のビットで書いてください', nm);
    if (n && s.length !== n) throw SetErr('{0}: {1} bits', '{0}：{1} ビットです', nm, n);
    return s;
  };
  const mono = (t) => el('pre', { class: 'it-mono', tabindex: '0' }, t);
  const MODES = () => [
    { k: 'info', label: T('Information and entropy', '情報量とエントロピー'),
      fields: [['p', T('Symbols and probabilities (or counts)', '記号と確率（または回数）'), 'A 0.5\nB 0.25\nC 0.125\nD 0.125', { multi: true, rows: 4 }], ['src', T('Read as', '読み方'), 'list', { pick: [['list', T('Symbol and number', '記号と数')], ['text', T('Count a text', '文章を数える')]] }]],
      ex: [[T('4 symbols', '記号 4 つ'), { p: 'A 0.5\nB 0.25\nC 0.125\nD 0.125', src: 'list' }], [T('A fair die', '公平なさいころ'), { p: '1 1/6\n2 1/6\n3 1/6\n4 1/6\n5 1/6\n6 1/6', src: 'list' }], [T('Weather', '天気'), { p: '晴 0.6\n曇 0.3\n雨 0.1', src: 'list' }], [T('A text', '文章'), { p: 'TOMATO POTATO', src: 'text' }]],
      hint: T('The information of a symbol of probability p: I = log₂(1/p) bits (an unlikely symbol tells more). The entropy H = Σ p·log₂(1/p) is the average: no code can be shorter on average. Counts are turned into probabilities.', '確率 p の記号の情報量は I = log₂(1/p) ビット（起こりにくいほど大きい）。エントロピー H = Σ p・log₂(1/p) はその平均で、平均でこれより短い符号はありません。回数は確率に直します。'),
      input: (v) => H.oneLine(v.p),
      compute: async (v, ctx) => {
        const W = weights(v.p, v.src);
        if (!W) return null;
        const n = W.list.length, h = entropy(W);
        // the engine: H exactly as far as it goes
        const expr = W.list.filter((x) => x.w > 0).map((x) => '(' + x.w + '/' + W.total + ')*log2(' + W.total + '/' + x.w + ')').join('+');
        const he = expr.length < 4000 ? await eng(expr) : null;
        if (ctx.stale()) return null;
        const hmax = Math.log2(n);
        const rows = W.list.map((x) => { const p = x.w / W.total; return [x.k, (W.counts ? x.w + ' → ' : '') + showN(p, 6).replace(/^≈ /, ''), p ? showN(-Math.log2(p), 6) : '—', p ? showN(-p * Math.log2(p), 6) : '0']; });
        const notes = [];
        if (!W.counts && Math.abs(W.total - 1) > 1e-6) notes.push(TF('The probabilities add up to {0}: each divided by it', '確率の合計が {0} なので、合計で割りました', showN(W.total, 6)));
        return { ans: (he ? show(he.v, he.approx) : showN(h, 10)) + ' ' + T('bit', 'ビット'), sub: T('(entropy, bits a symbol)', '（エントロピー、1 記号あたり）'), note: notes.join(' '),
          steps: [TF('H = Σ p·log₂(1/p) = {0}', 'H = Σ p・log₂(1/p) = {0}', W.list.filter((x) => x.w > 0).slice(0, 8).map((x) => showN(x.w / W.total, 4).replace(/^≈ /, '') + '·log₂(' + showN(W.total / x.w, 4).replace(/^≈ /, '') + ')').join(' + ') + (W.list.length > 8 ? ' + …' : '')),
            TF('The largest for {0} symbols: log₂ {0} = {1} bit (all equally likely)', '{0} 種類の最大値：log₂ {0} = {1} ビット（すべて同じ確率のとき）', n, showN(hmax, 6)),
            TF('Redundancy 1 − H/Hmax = {0}', '冗長度 1 − H/Hmax = {0}', n > 1 ? showN(1 - h / hmax, 4) : '0')],
          blocks: [table([T('Symbol', '記号'), 'p', 'log₂(1/p)', 'p·log₂(1/p)'], rows)],
          answer: 'H = ' + (he ? show(he.v, he.approx) : showN(h, 10)) + ' bit', table: { head: [T('Symbol', '記号'), 'p', 'log2(1/p)', 'p*log2(1/p)'], rows, title: T('Entropy', 'エントロピー') } };
      } },
    { k: 'huff', label: T('Huffman code', 'ハフマン符号'),
      fields: [['p', T('Symbols and probabilities (or counts)', '記号と確率（または回数）'), 'A 0.4\nB 0.2\nC 0.2\nD 0.1\nE 0.1', { multi: true, rows: 4 }], ['src', T('Read as', '読み方'), 'list', { pick: [['list', T('Symbol and number', '記号と数')], ['text', T('Count a text', '文章を数える')]] }],
        ['msg', T('A message to encode (optional)', '符号化する文（なくてもよい）'), '', { ph: 'ABAC' }]],
      ex: [[T('5 symbols', '記号 5 つ'), { p: 'A 0.4\nB 0.2\nC 0.2\nD 0.1\nE 0.1', src: 'list', msg: 'ABACDE' }], [T('A text', '文章'), { p: 'TOMATO POTATO', src: 'text', msg: 'TOMATO POTATO' }], [T('Weather', '天気'), { p: '晴 0.6\n曇 0.3\n雨 0.1', src: 'list', msg: '晴晴曇雨晴' }]],
      hint: T('The two smallest are joined again and again (the smaller one gets 0, the other 1); the code of a symbol is the bits on the way from the top. A likely symbol gets a short code; no code is the start of another (a prefix code). Ties may give other codes of the same average length.',
        '一番小さい 2 つをつなぐことを繰り返し（小さい方が 0、もう一方が 1）、根から記号までのビットが符号になります。よく出る記号ほど短く、どの符号もほかの符号の先頭になりません（接頭符号）。同じ値があると、平均の長さが同じ別の符号になることがあります。'),
      input: (v) => H.oneLine(v.p),
      compute: async (v) => {
        const W = weights(v.p, v.src);
        if (!W) return null;
        const h = huffman(W);
        const L = W.list.reduce((a, x) => a + (x.w / W.total) * (h.codes[x.k] ? h.codes[x.k].length : 0), 0), Hn = entropy(W);
        const fixed = Math.max(1, Math.ceil(Math.log2(W.list.length)));
        const rows = W.list.slice().sort((a, b) => b.w - a.w).map((x) => [x.k, W.counts ? String(x.w) : showN(x.w / W.total, 6).replace(/^≈ /, ''), h.codes[x.k] || '—', String((h.codes[x.k] || '').length)]);
        const wt = (n) => (W.counts ? String(n.w) : showN(n.w / W.total, 4).replace(/^≈ /, ''));
        const steps = h.steps.map((s) => TF('Join {0} ({1}) and {2} ({3}) → {4}', '{0}（{1}）と {2}（{3}）をつなぐ → {4}', clipT(s.a.k, 10), wt(s.a), clipT(s.b.k, 10), wt(s.b), wt(s.n)));
        let enc = null;
        if (String(v.msg || '').trim()) {
          const a = Array.from(String(v.msg).trim());
          if (a.length > 2000) throw SetErr('Up to {0} letters', '{0} 文字までです', 2000);
          const miss = a.find((c) => !h.codes[c]);
          if (miss) throw SetErr('“{0}” has no code', '「{0}」には符号がありません', miss);
          enc = a.map((c) => h.codes[c]).join('');
        }
        const ratio = L / fixed;
        return { ans: TF('{0} bits a symbol on average', '平均 {0} ビット／記号', showN(L, 6)), sub: TF('(fixed length {0} bits: {1} %)', '（固定長 {0} ビットの {1} %）', fixed, showN(ratio * 100, 4).replace(/^≈ /, '')),
          note: TF('Entropy {0} ≤ average length {1} < entropy + 1', 'エントロピー {0} ≤ 平均符号長 {1} < エントロピー + 1', showN(Hn, 6), showN(L, 6)),
          steps, blocks: [table([T('Symbol', '記号'), W.counts ? T('Count', '回数') : 'p', T('Code', '符号'), T('Length', '長さ')], rows), block(T('Huffman tree', 'ハフマン木'), huffTree(h.root, W.total, W.counts)),
            enc ? block(T('The message encoded', '符号化した文'), mono(enc), el('div', { class: 'it-note', text: TF('{0} bits (fixed length: {1} bits; compression {2} %)', '{0} ビット（固定長なら {1} ビット、圧縮率 {2} %）', enc.length, Array.from(String(v.msg).trim()).length * fixed, showN(enc.length / (Array.from(String(v.msg).trim()).length * fixed) * 100, 4).replace(/^≈ /, '')) })) : ''],
          answer: TF('Huffman: average {0} bits ({1})', 'ハフマン：平均 {0} ビット（{1}）', showN(L, 6), rows.map((r) => r[0] + '=' + r[2]).join(' ')),
          table: { head: [T('Symbol', '記号'), W.counts ? T('Count', '回数') : 'p', T('Code', '符号'), T('Length', '長さ')], rows, title: T('Huffman code', 'ハフマン符号') } };
      } },
    { k: 'rle', label: T('Run-length', 'ランレングス'),
      fields: [['x', T('Text (or A4B3 to decode)', '文字列（A4B3 なら元に戻す）'), 'AAAABBBCCD', { ph: 'AAAABBBCCD, 0001111' }]],
      ex: [['AAAABBBCCD', { x: 'AAAABBBCCD' }], ['0000011100000000', { x: '0000011100000000' }], ['A4B3C2D1', { x: 'A4B3C2D1' }], ['ABCD', { x: 'ABCD' }]],
      hint: T('A run of the same letter is written as the letter and its count. It shortens long runs (faxes, simple pictures) but makes text without runs longer.', '同じ文字の並びを、文字と回数で書きます。長い並び（ファクス、単純な画像）は短くなりますが、並びのない文字列はかえって長くなります。'),
      input: (v) => v.x,
      compute: async (v) => {
        const x = String(v.x || '').trim();
        if (!x) return null;
        if (/^(\D\d+)+$/.test(x)) {
          const d = unrle(x);
          return { ans: clipT(d, 200), sub: TF('({0} letters)', '（{0} 文字）', Array.from(d).length), answer: x + ' → ' + clipT(d, 200), copy: d };
        }
        const runs = rle(x);
        const enc = runs.map((r) => r.c + r.n).join('');
        const n0 = Array.from(x).length, n1 = Array.from(enc).length;
        return { ans: clipT(enc, 400), sub: TF('({0} → {1} letters, {2} %)', '（{0} → {1} 文字、{2} %）', n0, n1, showN(n1 / n0 * 100, 4).replace(/^≈ /, '')),
          note: n1 > n0 ? T('Longer than the text: run-length only helps long runs', '元より長くなりました：ランレングスは長い並びにだけ効きます') : '',
          blocks: [table([T('Letter', '文字'), T('Run', '回数')], runs.slice(0, 200).map((r) => [r.c, String(r.n)]))], answer: clipT(x, 60) + ' → ' + clipT(enc, 200), copy: enc };
      } },
    { k: 'parity', label: T('Parity', 'パリティ'),
      fields: [['x', T('Rows of bits (one row a line)', 'ビットの行（1 行に 1 つ）'), '1011\n0110\n1100', { multi: true, rows: 4 }], ['eo', T('Parity', 'パリティ'), 'even', { pick: [['even', T('Even', '偶数')], ['odd', T('Odd', '奇数')]] }],
        ['rx', T('The rows are', '行の内容'), 'data', { pick: [['data', T('Data (add the parity)', 'データ（パリティを付ける）')], ['recv', T('Received (check)', '受信（検査する）')]] }]],
      ex: [[T('Add the parity', 'パリティを付ける'), { x: '1011\n0110\n1100', rx: 'data', eo: 'even' }], [T('One bit wrong', '1 ビット誤り'), { x: '10111\n01000\n11000\n00011', rx: 'recv', eo: 'even' }], [T('One row', '1 行'), { x: '1101001', rx: 'data', eo: 'even' }]],
      hint: T('Even parity: the parity bit makes the number of 1s even (odd parity: odd). One parity bit finds an odd number of wrong bits but not where. With a parity on every row and every column (horizontal and vertical), one wrong bit is found where its row and column fail, and corrected.',
        '偶数パリティ：1 の数が偶数になるようにパリティビットを付けます（奇数パリティは奇数）。パリティ 1 ビットでは奇数個の誤りがわかりますが、場所はわかりません。行と列の両方に付けると（垂直水平パリティ）、1 ビットの誤りは行と列が交わる場所として見つかり、訂正できます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const rows = H.lines(v.x, 32).map((r) => r.replace(/[\s_]/g, ''));
        if (!rows.length) return null;
        rows.forEach((r) => { if (!/^[01]{1,32}$/.test(r)) throw SetErr('Each row: up to 32 bits of 0 and 1', '各行は 0 と 1 で 32 ビットまでです'); });
        if (rows.some((r) => r.length !== rows[0].length)) throw SetErr('All rows need the same number of bits', 'すべての行を同じビット数にしてください');
        const odd = v.eo === 'odd';
        if (v.rx === 'data') {
          const pb = parityBlock(rows, odd);
          const all = pb.withRow.concat(rows.length > 1 ? [pb.colRow] : []);
          const trs = all.map((r, i) => ({ cells: r.split('').concat([]), cls: i === rows.length ? 'it-par-row' : '' }));
          return { ans: rows.length === 1 ? pb.withRow[0] : TF('{0} rows + parity', '{0} 行 + パリティ', rows.length), sub: '(' + (odd ? T('odd', '奇数') : T('even', '偶数')) + ')',
            steps: rows.map((r, i) => TF('Row {0}: {1} has {2} ones → parity {3}', '{0} 行目：{1} の 1 は {2} 個 → パリティ {3}', i + 1, r, ones(r), pb.withRow[i].slice(-1))),
            blocks: [table(rows[0].split('').map((x, j) => 'b' + (j + 1)).concat(['P']), trs, { cls: 'it-partbl' })], answer: all.join(' / ') };
        }
        if (rows.length === 1) {
          const ok = ones(rows[0]) % 2 === (odd ? 1 : 0);
          return { ans: ok ? T('No error found', '誤りは見つかりません') : T('An error (an odd number of bits wrong)', '誤りあり（奇数個のビットが誤り）'), note: T('One parity bit cannot tell where the error is', 'パリティ 1 ビットでは誤りの場所はわかりません'), answer: rows[0] + ': ' + (ok ? 'OK' : 'NG') };
        }
        const c = parityCheck(rows, odd);
        let ans, fixedRows = null;
        if (!c.badR.length && !c.badC.length) ans = T('No error found', '誤りは見つかりません');
        else if (c.badR.length === 1 && c.badC.length === 1) {
          ans = TF('The bit in row {0}, column {1} is wrong', '{0} 行目・{1} 列目のビットが誤り', c.badR[0] + 1, c.badC[0] + 1);
          fixedRows = rows.map((r, i) => (i === c.badR[0] ? r.slice(0, c.badC[0]) + (r[c.badC[0]] === '1' ? '0' : '1') + r.slice(c.badC[0] + 1) : r));
        } else ans = TF('More than one bit is wrong (rows {0}, columns {1}): found, not corrected', '2 ビット以上の誤り（行 {0}、列 {1}）：検出のみで訂正できません', c.badR.map((x) => x + 1).join(', ') || '—', c.badC.map((x) => x + 1).join(', ') || '—');
        const trs = rows.map((r, i) => ({ cells: r.split('').map((b, j) => (i === c.badR[0] && j === c.badC[0] && fixedRows ? { text: b, class: 'it-bad' } : b)), cls: c.badR.indexOf(i) >= 0 ? 'it-bad-r' : '' }));
        return { ans, sub: fixedRows ? T('(corrected)', '（訂正済み）') : '', blocks: [table(rows[0].split('').map((x, j) => (c.badC.indexOf(j) >= 0 ? '✗' : '') + (j + 1)), trs, { cls: 'it-partbl' }), fixedRows ? block(T('Corrected', '訂正後'), mono(fixedRows.join('\n'))) : ''],
          answer: H.oneLine(v.x) + ': ' + ans };
      } },
    { k: 'ham', label: T('Hamming (7,4)', 'ハミング符号 (7,4)'),
      fields: [['x', T('4 data bits, or 7 received bits', 'データ 4 ビット、または受信した 7 ビット'), '1011', { ph: '1011 / 0110011' }]],
      ex: [[T('Encode 1011', '1011 を符号化'), { x: '1011' }], [T('Received, no error', '受信・誤りなし'), { x: '0110011' }], [T('Received, bit 5 wrong', '受信・5 ビット目が誤り'), { x: '0110111' }]],
      hint: T('The positions 1–7: the parity bits p1, p2, p4 at 1, 2, 4 and the data d1–d4 at 3, 5, 6, 7. p1 checks 1 3 5 7, p2 checks 2 3 6 7, p4 checks 4 5 6 7 (even). The checks of a received word (the syndrome) read as a binary number give the position of one wrong bit.',
        '位置 1〜7：パリティ p1・p2・p4 が 1・2・4、データ d1〜d4 が 3・5・6・7。p1 は 1 3 5 7、p2 は 2 3 6 7、p4 は 4 5 6 7 を検査します（偶数パリティ）。受信した語の検査結果（シンドローム）を 2 進数として読むと、誤った 1 ビットの位置になります。'),
      input: (v) => v.x,
      compute: async (v) => {
        const x = bitsIn(v.x, T('Bits', 'ビット'));
        if (!x) return null;
        if (x.length === 4) {
          const c = hamEnc(x), b = [0].concat(c.split('').map(Number));
          const steps = [TF('Data at 3, 5, 6, 7: d1 d2 d3 d4 = {0}', '3・5・6・7 にデータ：d1 d2 d3 d4 = {0}', x.split('').join(' ')),
            TF('p1 = d1 ⊕ d2 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', 'p1 = d1 ⊕ d2 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', b[3], b[5], b[7], b[1]),
            TF('p2 = d1 ⊕ d3 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', 'p2 = d1 ⊕ d3 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', b[3], b[6], b[7], b[2]),
            TF('p4 = d2 ⊕ d3 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', 'p4 = d2 ⊕ d3 ⊕ d4 = {0} ⊕ {1} ⊕ {2} = {3}', b[5], b[6], b[7], b[4])];
          return { ans: c, sub: '(p1 p2 d1 p4 d2 d3 d4)', steps, blocks: [table(['1', '2', '3', '4', '5', '6', '7'], [{ cells: ['p1', 'p2', 'd1', 'p4', 'd2', 'd3', 'd4'] }, { cells: c.split('') }])], answer: x + ' → ' + c };
        }
        if (x.length !== 7) throw SetErr('4 bits (to encode) or 7 bits (to check)', '4 ビット（符号化）か 7 ビット（検査）です');
        const d = hamDec(x), b = [0].concat(x.split('').map(Number));
        const steps = [TF('s1 = b1 ⊕ b3 ⊕ b5 ⊕ b7 = {0}', 's1 = b1 ⊕ b3 ⊕ b5 ⊕ b7 = {0}', d.s[2]), TF('s2 = b2 ⊕ b3 ⊕ b6 ⊕ b7 = {0}', 's2 = b2 ⊕ b3 ⊕ b6 ⊕ b7 = {0}', d.s[1]),
          TF('s4 = b4 ⊕ b5 ⊕ b6 ⊕ b7 = {0}', 's4 = b4 ⊕ b5 ⊕ b6 ⊕ b7 = {0}', d.s[0]), TF('Syndrome s4 s2 s1 = {0}₂ = {1}', 'シンドローム s4 s2 s1 = {0}₍₂₎ = {1}', d.s.join(''), d.pos)];
        return { ans: d.pos ? TF('Bit {0} is wrong: {1} → data {2}', '{0} ビット目が誤り：{1} → データ {2}', d.pos, d.fixed, d.data) : TF('No error: data {0}', '誤りなし：データ {0}', d.data),
          steps, blocks: [table(['1', '2', '3', '4', '5', '6', '7'], [{ cells: ['p1', 'p2', 'd1', 'p4', 'd2', 'd3', 'd4'] }, { cells: x.split('').map((c, i) => (i + 1 === d.pos ? { text: c + '→' + (c === '1' ? '0' : '1'), class: 'it-bad' } : c)) }])],
          note: T('Two wrong bits are not found right by (7,4): it corrects one bit', '(7,4) は 1 ビットの訂正までで、2 ビットの誤りは正しく見つけられません'), answer: x + ': ' + (d.pos ? 'bit ' + d.pos + ' → ' + d.fixed : 'OK') + ', data ' + d.data };
      } },
    { k: 'crc', label: 'CRC',
      fields: [['x', T('Data bits', 'データのビット'), '11010011101100', { ph: '1101011011' }], ['g', T('Generator polynomial', '生成多項式'), 'x^3 + x + 1', { ph: 'x^3 + x + 1, 1011' }],
        ['rx', T('The data is', 'データの内容'), 'send', { pick: [['send', T('To send (make the CRC)', '送る（CRC を作る）')], ['recv', T('Received with its CRC (check)', 'CRC つきで受信（検査）')]] }]],
      ex: [['10110011 / x³+x+1', { x: '10110011', g: 'x^3 + x + 1', rx: 'send' }], ['1110001101 / x⁴+x+1', { x: '1110001101', g: 'x^4 + x + 1', rx: 'send' }], [T('Check: no error', '検査：誤りなし'), { x: '10110011101', g: 'x^3 + x + 1', rx: 'recv' }], [T('Check: an error', '検査：誤りあり'), { x: '10111011101', g: 'x^3 + x + 1', rx: 'recv' }]],
      hint: T('The data with as many 0s as the degree is divided by the generator, subtracting by XOR (no carries). The remainder is the CRC, sent after the data. The receiver divides all of it: a remainder of 0 means no error found.', 'データの後ろに次数と同じ数の 0 を付け、生成多項式で割ります（引き算は XOR、桁借りなし）。余りが CRC で、データの後ろに付けて送ります。受信側は全体を割り、余りが 0 なら誤りは見つかりません。'),
      input: (v) => v.x + ' / ' + v.g,
      compute: async (v) => {
        const x = bitsIn(v.x, T('Data bits', 'データのビット'));
        if (!x) return null;
        if (x.length > 256) throw SetErr('Up to {0} bits', '{0} ビットまでです', 256);
        const g = polyBits(v.g), r = g.length - 1;
        if (v.rx === 'recv') {
          if (x.length <= r) throw SetErr('The received bits must be longer than the degree', '受信したビットは次数より長くしてください');
          const c = crc(x.slice(0, -r), g);
          // the division of the whole word: its remainder (the zeros are added again, so use the plain remainder of x by g)
          const rem = (() => { const bits = x.split('').map(Number), gg = g.split('').map(Number); for (let i = 0; i + r < bits.length; i++) if (bits[i]) for (let j = 0; j <= r; j++) bits[i + j] ^= gg[j]; return bits.slice(-r).join(''); })();
          const ok = /^0+$/.test(rem);
          return { ans: ok ? T('No error found (remainder 0)', '誤りなし（余り 0）') : TF('An error (remainder {0})', '誤りあり（余り {0}）', rem), sub: '(' + polyText(g) + ' = ' + g + ')', answer: x + ' / ' + g + ': ' + (ok ? 'OK' : 'NG ' + rem),
            note: TF('The CRC of the data part would be {0}', 'データ部分の CRC は {0} のはず', c.rem) };
        }
        const c = crc(x, g);
        // the long division, aligned
        const lines = [x + '0'.repeat(r)];
        for (const s of c.steps) { lines.push(' '.repeat(s.at) + g); lines.push(' '.repeat(s.at) + '-'.repeat(g.length)); lines.push(s.after.replace(/^0+(?=.)/, (m) => ' '.repeat(m.length))); }
        return { ans: TF('CRC = {0}', 'CRC = {0}', c.rem), sub: TF('(sent: {0})', '（送信：{0}）', x + c.rem),
          steps: [TF('Generator {0} = {1} (degree {2}): add {2} zeros', '生成多項式 {0} = {1}（{2} 次）：0 を {2} 個付ける', polyText(g), g, r), TF('Divide by XOR, {0} times', 'XOR で {0} 回割る', c.steps.length), TF('The remainder (the last {0} bits) is the CRC: {1}', '余り（最後の {0} ビット）が CRC：{1}', r, c.rem)],
          blocks: [block(T('Long division (XOR)', '筆算（XOR）'), mono(lines.join('\n')))], answer: x + ' / ' + polyText(g) + ' → CRC ' + c.rem + ', ' + x + c.rem, copy: x + c.rem };
      } },
    { k: 'sum', label: T('Checksum', 'チェックサム'),
      fields: [['x', T('Bytes (hexadecimal) or numbers', 'バイト（16 進数）または数'), '45 00 00 3C 1C 46', { ph: '45 00 1C 46' }], ['m', T('Way', '方法'), 'mod256', { pick: [['mod256', T('Sum mod 256', '合計 mod 256')], ['twos', T('2’s complement of the sum (8 bits)', '合計の 2 の補数（8 ビット）')], ['inet', T('Internet (16 bits, 1’s complement)', 'インターネット（16 ビット・1 の補数）')]] }]],
      ex: [['45 00 00 3C 1C 46', { x: '45 00 00 3C 1C 46', m: 'mod256' }], ['01 02 03 FF', { x: '01 02 03 FF', m: 'twos' }], [T('A header of 20 bytes', '20 バイトのヘッダー'), { x: '45 00 00 54 1A 2B 40 00 40 01 00 00 0A 00 00 01 0A 00 00 02', m: 'inet' }]],
      hint: T('Sum mod 256: the bytes added, only the last 8 bits kept. 2’s complement: the byte that makes the total 0 (mod 256). Internet checksum: 16-bit words added with the carry wrapped around, then every bit turned over.', '合計 mod 256：バイトを足して下位 8 ビットだけ残します。2 の補数：合計を 0（mod 256）にするバイト。インターネットのチェックサム：16 ビットずつ足し、あふれた桁は下に戻し、最後にすべてのビットを反転します。'),
      input: (v) => v.x,
      compute: async (v) => {
        const toks = String(v.x || '').trim().split(/[\s,]+/).filter(Boolean);
        if (!toks.length) return null;
        if (toks.length > 4096) throw SetErr('Up to {0} bytes', '{0} バイトまでです', 4096);
        const bytes = toks.map((t) => { if (!/^[0-9A-Fa-f]{1,2}$/.test(t)) throw SetErr('A byte in hexadecimal: 00 to FF ({0})', 'バイトは 16 進数で 00〜FF です（{0}）', clipT(t, 8)); return parseInt(t, 16); });
        const hx = (n, w) => n.toString(16).toUpperCase().padStart(w, '0');
        if (v.m === 'inet') {
          if (bytes.length % 2) bytes.push(0);
          let s = 0; const st = [];
          for (let i = 0; i < bytes.length; i += 2) { const w = bytes[i] * 256 + bytes[i + 1]; s += w; while (s > 0xffff) s = (s & 0xffff) + (s >> 16); if (st.length < 30) st.push('+ ' + hx(w, 4) + ' = ' + hx(s, 4)); }
          const c = (~s) & 0xffff;
          return { ans: hx(c, 4), sub: TF('(the sum {0} turned over)', '（合計 {0} を反転）', hx(s, 4)), steps: st.concat([TF('Turned over: {0}', '反転：{0}', hx(c, 4))]), answer: 'checksum ' + hx(c, 4) };
        }
        const sum = bytes.reduce((a, b) => a + b, 0), m = sum % 256;
        const c = v.m === 'twos' ? (256 - m) % 256 : m;
        return { ans: hx(c, 2), sub: TF('(the sum {0} = {1})', '（合計 {0} = {1}）', hx(sum, 2), A.groupText(String(sum))),
          steps: [TF('Sum of {0} bytes = {1} = {2}₁₆', '{0} バイトの合計 = {1} = {2}₁₆', bytes.length, A.groupText(String(sum)), hx(sum, 2)), TF('mod 256 (the last 8 bits): {0}', 'mod 256（下位 8 ビット）：{0}', hx(m, 2))].concat(v.m === 'twos' ? [TF('256 − {0} = {1}: the total with it is 0 (mod 256)', '256 − {0} = {1}：これを足すと合計が 0（mod 256）', m, c)] : []),
          answer: 'checksum ' + hx(c, 2) };
      } },
    { k: 'cd', label: T('Check digits', 'チェックディジット'),
      fields: [['x', T('Digits (without the check digit)', '数字（チェックディジットなし）'), '490123456789', { ph: '490123456789', mode: 'numeric' }],
        ['w', T('Kind', '種類'), 'ean', { pick: [['ean', T('JAN/EAN-13 (mod 10, 1·3)', 'JAN/EAN-13（mod 10、重み 1・3）')], ['isbn', T('ISBN-10 (mod 11, 10…2)', 'ISBN-10（mod 11、重み 10〜2）')], ['luhn', T('Luhn (mod 10)', 'ルーン（mod 10）')], ['own', T('Weights of your own', '重みを指定')]] }],
        ['ww', T('Weights and modulus (own)', '重みと法（指定するとき）'), '3 2 7 6 5 4 3 2 / 11', { ph: '3 2 7 6 5 4 3 2 / 11' }]],
      ex: [['JAN 490123456789', { x: '490123456789', w: 'ean' }], ['ISBN 123456789', { x: '123456789', w: 'isbn' }], ['Luhn 3141592653', { x: '3141592653', w: 'luhn' }], [T('Own: mod 11', '指定：mod 11'), { x: '12345678', w: 'own', ww: '3 2 7 6 5 4 3 2 / 11' }]],
      hint: T('Each digit times its weight, added; the check digit makes the total a multiple of the modulus: (m − sum mod m) mod m. ISBN-10 writes 10 as X. Luhn doubles every second digit from the right (a product over 9 minus 9). A wrong digit or two digits swapped change the check digit.',
        '各桁に重みを掛けて足し、合計が法の倍数になるようにチェックディジットを決めます：(m − 合計 mod m) mod m。ISBN-10 では 10 を X と書きます。ルーンは右から 1 つおきに 2 倍します（9 を超えたら 9 を引く）。1 桁の誤りや隣どうしの入れ替えで値が変わります。'),
      input: (v) => v.x + ' (' + v.w + ')',
      compute: async (v) => {
        const x = String(v.x || '').replace(/[\s-]/g, '');
        if (!x) return null;
        if (!/^\d{1,40}$/.test(x)) throw SetErr('Digits 0–9, up to 40', '数字 0〜9、40 桁までです');
        let o;
        if (v.w === 'ean') o = { w: x.length % 2 ? [3, 1] : [1, 3], m: 10, minus: true };
        else if (v.w === 'isbn') { if (x.length !== 9) throw SetErr('ISBN-10: 9 digits before the check digit', 'ISBN-10 はチェックディジットの前に 9 桁です'); o = { w: [10, 9, 8, 7, 6, 5, 4, 3, 2], m: 11, minus: true }; }
        else if (v.w === 'luhn') o = { luhn: true };
        else {
          const [ws, ms] = String(v.ww || '').split('/');
          const w = (ws || '').trim().split(/[\s,]+/).filter(Boolean).map((t) => Number(numIn(t, T('Weight', '重み'), { int: true, min: 0, max: 99 })));
          if (!w.length) throw SetErr('Weights are needed: 3 2 7 … / 11', '重みを入れてください：3 2 7 … / 11');
          o = { w, m: Number(numIn((ms || '10').trim(), T('Modulus', '法'), { int: true, min: 2, max: 97 })), minus: true };
        }
        const r = checkDigit(x, o);
        const rows = r.rows.map((q) => [String(q.dg), '×' + q.w, String(q.x) + (q.y !== q.x ? ' → ' + q.y : '')]);
        const steps = [TF('Weighted sum = {0}', '重みつきの合計 = {0}', r.rows.map((q) => q.dg + '×' + q.w).join(' + ') + ' = ' + r.sum)];
        steps.push(o.luhn ? TF('{0} mod 10 = {1}, 10 − {1} → {2}', '{0} mod 10 = {1}、10 − {1} → {2}', r.sum, r.rem, r.c) : TF('{0} mod {1} = {2}, {1} − {2} → {3}', '{0} mod {1} = {2}、{1} − {2} → {3}', r.sum, o.m, r.rem, r.c));
        return { ans: TF('Check digit {0}', 'チェックディジット {0}', r.c), sub: '→ ' + x + r.c, steps, note: r.big ? TF('The check digit {0} needs two digits: this number cannot be used with these weights', 'チェックディジットが {0} で 2 桁になるので、この重みでは使えない番号です', r.c) : '',
          blocks: [table([T('Digit', '桁'), T('Weight', '重み'), T('Product', '積')], rows)], answer: x + ' → ' + x + r.c, copy: x + r.c };
      } }
  ];
  Q.add('coding', (arg) => H.modeTool('coding', T('Information theory and codes', '情報理論と符号'), MODES(), arg));
})();
