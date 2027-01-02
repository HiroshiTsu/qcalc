'use strict';
/* QCalc 2.0.0 (group 3, item 16) — algorithms and data structures: seven sorts step by step with their comparisons and swaps, linear and binary
 * search, hashing (open addressing and chaining), stacks, queues and lists, binary search trees, heaps, B-trees, recursion (Hanoi, the tree of
 * calls), the growth of O(…) in seconds, dynamic programming (knapsack, LCS), greedy methods, minimum spanning trees (Kruskal, Prim) and
 * Bellman–Ford. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, clipT, showN, countIn, realIn } = H;
  Q._.algo = Q._.algo || {};
  const fmtN = (x) => String(x).replace('-', '−');

  // ------------------------------------------------------------ a player of frames (⏮ ◀ ▶ ⏭ Play) over a picture and a line of text
  function player(frames, draw) {
    const wrap = el('div', { class: 'it-player' }), pic = el('div', { class: 'it-tw it-scroll' }), cap = el('div', { class: 'it-note', 'aria-live': 'polite' }), count = el('div', { class: 'it-note it-play-n' });
    let k = 0;
    // ((2.6.0, SCREENS 23) the picture as wide as there is room; one that goes sideways stays where it was moved to, or goes where this step is: data-now="from to")
    const go = (i) => {
      k = Math.max(0, Math.min(frames.length - 1, i));
      const at = pic.scrollLeft, d = draw(frames[k], k, pic.clientWidth), now = (d.getAttribute('data-now') || '').split(' ').map(Number); // num-ok: draw
      pic.replaceChildren(d);
      if (pic.scrollWidth > pic.clientWidth + 1) pic.scrollLeft = now.length < 2 ? at : now[0] < at + 8 ? now[0] - 24 : now[1] > at + pic.clientWidth - 8 ? now[1] - pic.clientWidth + 24 : at;
      cap.textContent = frames[k].note || ''; count.textContent = TF('t.step-of.93780b', 'Step {0} of {1}', '{1} 手中 {0} 手目', k, frames.length - 1);
    };
    const tc = H.tapeControls(wrap, go, () => k, () => frames.length - 1);
    wrap.append(tc.row, count, pic, cap);
    go(0);
    window.QC.ui.onSize(pic, () => go(k), true);
    wrap._go = go;
    return wrap;
  }

  // ------------------------------------------------------------ sorts (frames: the array, the places compared, swapped, done)
  const SORT_N = 64, SORT_COUNT = 3000, SORT_FRAMES = 6000;
  function sortRun(kind, a0, rec) {
    const a = a0.slice(), n = a.length, fr = [];
    let cmp = 0, swp = 0;
    const snap = (o) => { if (rec && fr.length < SORT_FRAMES) fr.push(Object.assign({ a: a.slice(), cmp, swp }, o)); };
    const less = (i, j) => { cmp++; return a[i] < a[j]; };
    const sw = (i, j) => { if (i === j) return; [a[i], a[j]] = [a[j], a[i]]; swp++; };
    snap({ note: T('t.the-start.7eff75', 'Start', '最初') });
    if (kind === 'bubble') {
      for (let end = n - 1; end > 0; end--) {
        let any = false;
        for (let j = 0; j < end; j++) { const gt = less(j + 1, j); snap({ c: [j, j + 1], done: n - 1 - end }); if (gt) { sw(j, j + 1); any = true; snap({ s: [j, j + 1], done: n - 1 - end, note: TF('t.swap.1baca7', '{0} > {1}: swap', '{0} > {1} なので交換', fmtN(a[j + 1]), fmtN(a[j])) }); } }
        snap({ done: n - end, note: TF('t.is-in-its-place.d4b038', '{0} is in its place', '{0} の位置が決まった', fmtN(a[end])) });
        if (!any) break;
      }
    } else if (kind === 'select') {
      for (let i = 0; i < n - 1; i++) {
        let m = i;
        for (let j = i + 1; j < n; j++) { if (less(j, m)) m = j; snap({ c: [m, j], done: i }); }
        sw(i, m);
        snap({ s: [i, m], done: i + 1, note: TF('t.the-smallest-of-the-rest-to.b4780b', 'The smallest of the rest, {0}, to place {1}', '残りの最小 {0} を {1} 番目へ', fmtN(a[i]), i + 1) });
      }
    } else if (kind === 'insert') {
      for (let i = 1; i < n; i++) {
        let j = i;
        while (j > 0) { const lt = less(j, j - 1); snap({ c: [j - 1, j], sortedTo: i }); if (!lt) break; sw(j, j - 1); snap({ s: [j - 1, j], sortedTo: i }); j--; }
        snap({ sortedTo: i + 1, note: TF('t.the-first-are-in-order.65ce08', 'The first {0} are in order', '先頭 {0} 個が整列済み', i + 1) });
      }
    } else if (kind === 'shell') {
      for (let h = Math.floor(n / 2); h > 0; h = Math.floor(h / 2)) {
        for (let i = h; i < n; i++) {
          let j = i;
          while (j >= h) { const lt = less(j, j - h); snap({ c: [j - h, j], gap: h }); if (!lt) break; sw(j, j - h); snap({ s: [j - h, j], gap: h }); j -= h; }
        }
        snap({ gap: h, note: TF('t.gap-done.66b26d', 'Gap {0} done', '間隔 {0} が終わり', h) });
      }
    } else if (kind === 'quick') {
      const qs = (lo, hi) => {
        if (lo >= hi) return;
        // the pivot: the last of the part (Lomuto)
        let i = lo;
        for (let j = lo; j < hi; j++) { const lt = less(j, hi); snap({ c: [j, hi], piv: hi, rng: [lo, hi] }); if (lt) { sw(i, j); if (i !== j) snap({ s: [i, j], piv: hi, rng: [lo, hi] }); i++; } }
        sw(i, hi);
        snap({ s: [i, hi], piv: i, rng: [lo, hi], note: TF('t.pivot-in-its-place-the.29f69e', 'Pivot {0} in its place; the smaller to its left', '基準 {0} の位置が決まり、小さいものは左', fmtN(a[i])) });
        qs(lo, i - 1); qs(i + 1, hi);
      };
      qs(0, n - 1);
    } else if (kind === 'merge') {
      const ms = (lo, hi) => {
        if (hi - lo < 1) return;
        const mid = (lo + hi) >> 1;
        ms(lo, mid); ms(mid + 1, hi);
        const left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        while (i < left.length && j < right.length) { cmp++; a[k++] = right[j] < left[i] ? right[j++] : left[i++]; swp++; snap({ rng: [lo, hi], s: [k - 1] }); }
        while (i < left.length) { a[k++] = left[i++]; swp++; }
        while (j < right.length) { a[k++] = right[j++]; swp++; }
        snap({ rng: [lo, hi], note: TF('t.merged-places.a95aa4', 'Merged places {0}–{1}', '{0}〜{1} 番目を併合', lo + 1, hi + 1) });
      };
      ms(0, n - 1);
    } else if (kind === 'heap') {
      const down = (i, size) => {
        for (;;) {
          let m = i; const l = 2 * i + 1, r = l + 1;
          if (l < size && less(m, l)) m = l;
          if (r < size && less(m, r)) m = r;
          if (m === i) return;
          sw(i, m); snap({ s: [i, m], heap: size });
          i = m;
        }
      };
      for (let i = (n >> 1) - 1; i >= 0; i--) down(i, n);
      snap({ heap: n, note: T('t.a-max-heap-the-largest-on.ffbaaf', 'A max-heap: the largest on top', '最大ヒープ：最大が先頭') });
      for (let end = n - 1; end > 0; end--) { sw(0, end); snap({ s: [0, end], heap: end, note: TF('t.the-largest-to-the-end.99b27d', 'The largest, {0}, to the end', '最大の {0} を末尾へ', fmtN(a[end])) }); down(0, end); }
    }
    snap({ done: n, note: T('t.sorted.acb384', 'Sorted', '整列済み') });
    return { a, cmp, swp, frames: fr };
  }
  const SORTS = () => [['bubble', T('t.bubble.c763b2', 'Bubble', 'バブル')], ['select', T('t.selection.d1f8e5', 'Selection', '選択')], ['insert', T('t.insertion.6ffaef', 'Insertion', '挿入')], ['shell', T('t.shell.bdc1fd', 'Shell', 'シェル')], ['quick', T('t.quick.7ef6f2', 'Quick', 'クイック')], ['merge', T('t.merge.ea8f0d', 'Merge', 'マージ')], ['heap', T('t.heap.977169', 'Heap', 'ヒープ')]];
  // (room: the width there is. The bars are made narrower to be there all, as long as their numbers have room; else the picture goes sideways and
  // says "1–13 of 16": with 24 px a bar whatever the screen, three of sixteen were off it)
  function bars(f, k, room) {
    const n = f.a.length, max = Math.max(1, ...f.a.map((x) => Math.abs(x))), need = n <= 16 ? Math.ceil(Math.max(...f.a.map((x) => H.txtW(fmtN(x), 11)))) + 3 : 3;
    const wide = Math.max(need, n > 32 ? 8 : n > 16 ? 14 : 24), bw = room && n * (wide + 2) + 4 > room ? Math.max(need, Math.floor((room - 4) / n) - 2) : wide, W = n * (bw + 2) + 4, Hh = 140;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh + (n <= 16 ? 18 : 0)}`, width: W, height: Hh + (n <= 16 ? 18 : 0), class: 'it-bars', role: 'img', 'aria-label': f.a.join(', '), 'data-side': n + ' ' + (bw + 2) });
    const now = (f.s || f.c || []).concat(f.piv !== undefined ? [f.piv] : []);
    if (now.length) s.setAttribute('data-now', Math.min(...now) * (bw + 2) + ' ' + (Math.max(...now) + 1) * (bw + 2));
    f.a.forEach((v, i) => {
      const h = Math.max(2, Math.abs(v) / max * (Hh - 6)), x = 2 + i * (bw + 2);
      let cls = 'it-bar';
      if (f.s && f.s.indexOf(i) >= 0) cls += ' sw'; else if (f.c && f.c.indexOf(i) >= 0) cls += ' cm';
      if (f.piv === i) cls += ' pv';
      if ((f.done !== undefined && i >= n - f.done && f.done) || (f.sortedTo !== undefined && i < f.sortedTo) || (f.heap !== undefined && i >= f.heap)) cls += ' ok';
      if (f.rng && (i < f.rng[0] || i > f.rng[1])) cls += ' dim';
      s.append(svg('rect', { x, y: Hh - h, width: bw, height: h, rx: 2, class: cls }));
      if (n <= 16) s.append(svg('text', { x: x + bw / 2, y: Hh + 13, 'text-anchor': 'middle', class: 'it-bar-t' }, fmtN(v)));
    });
    return s;
  }
  Object.assign(Q._.algo, { sortRun });

  // ------------------------------------------------------------ hashing
  function hashKey(k, m) {
    if (/^-?\d+$/.test(k)) { const M = BigInt(m); return Number(((BigInt(k) % M) + M) % M); } // ((2.2.1, HK-1) exact: a key of 17 digits or more was rounded)
    let s = 0; for (const c of Array.from(k)) s += c.codePointAt(0); return s % m;
  }
  function hashRun(keys, m, way) {
    const tab = way === 'chain' ? Array.from({ length: m }, () => []) : Array(m).fill(null), rows = [];
    let probes = 0;
    for (const k of keys) {
      const h = hashKey(k, m);
      if (way === 'chain') { tab[h].push(k); rows.push({ k, h, at: h, tries: 1, coll: tab[h].length > 1 }); probes += 1; continue; }
      let i = 0, at = h;
      while (tab[at] !== null && i < m) { i++; at = (h + i) % m; }
      if (i >= m) throw SetErr('t.the-table-is-full-places.4849fe', 'The table is full ({0} places)', '表がいっぱいです（{0} 個）', m);
      tab[at] = k; rows.push({ k, h, at, tries: i + 1, coll: i > 0 }); probes += i + 1;
    }
    return { tab, rows, avg: keys.length ? probes / keys.length : 0 };
  }
  Object.assign(Q._.algo, { hashKey, hashRun });

  // ------------------------------------------------------------ binary search trees and heaps and B-trees
  function bstInsert(root, v, path) {
    if (!root) return { v };
    let n = root;
    for (;;) { if (path) path.push(n.v); if (v < n.v) { if (!n.l) { n.l = { v }; break; } n = n.l; } else if (v > n.v) { if (!n.r) { n.r = { v }; break; } n = n.r; } else break; }
    return root;
  }
  function bstDelete(root, v) {
    if (!root) return null;
    if (v < root.v) { root.l = bstDelete(root.l, v); return root; }
    if (v > root.v) { root.r = bstDelete(root.r, v); return root; }
    if (!root.l) return root.r;
    if (!root.r) return root.l;
    let s = root.r; while (s.l) s = s.l; // the smallest of the right
    root.v = s.v; root.r = bstDelete(root.r, s.v);
    return root;
  }
  const bstOrder = (n, o, out) => { if (!n) return out; if (o === 'pre') out.push(n.v); bstOrder(n.l, o, out); if (o === 'in') out.push(n.v); bstOrder(n.r, o, out); if (o === 'post') out.push(n.v); return out; };
  const height = (n) => (n ? 1 + Math.max(height(n.l), height(n.r)) : 0);
  // a binary tree drawn: in order across, by depth down (places left free for the missing children)
  function binTree(root, o) {
    o = o || {};
    if (!root) return el('div', { class: 'it-note', text: T('t.empty.48b2f0', '(empty)', '（空）') });
    const nodes = [];
    let x = 0;
    const walk = (n, d) => { if (!n) return; walk(n.l, d + 1); n._x = x++; n._d = d; nodes.push(n); walk(n.r, d + 1); };
    walk(root, 0);
    const lab = (n) => fmtN(o.label ? o.label(n) : n.v);
    const nw = Math.max(30, ...nodes.map((n) => H.txtW(lab(n), 13) + 12)), cw = nw + 4, rh = 50, D = Math.max(...nodes.map((n) => n._d));
    const W = nodes.length * cw + 8, Hh = (D + 1) * rh + 10;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-stree', role: 'img', 'aria-label': o.aria || T('t.tree.99f5ff', 'Tree', '木') });
    const P = (n) => [4 + n._x * cw + cw / 2, 18 + n._d * rh];
    for (const n of nodes) for (const c of [n.l, n.r]) if (c) { const [x1, y1] = P(n), [x2, y2] = P(c); s.append(svg('line', { x1, y1, x2, y2, class: 'it-st-e' })); }
    for (const n of nodes) { const [cx, cy] = P(n); const g = svg('g', { class: 'it-st-n' + (o.mark && o.mark.has(n.v) ? ' leaf' : '') }); g.append(svg('rect', { x: cx - nw / 2 + 2, y: cy - 12, width: nw - 4, height: 24, rx: 12 }), svg('text', { x: cx, y: cy + 4, 'text-anchor': 'middle' }, lab(n))); s.append(g); }
    return el('div', { class: 'it-tw it-scroll' }, s);
  }
  // a heap as an array, built by inserting (sift up) or from the bottom (heapify); max or min
  function heapBuild(keys, max, way) {
    const a = [], steps = [];
    const better = (x, y) => (max ? x > y : x < y);
    if (way === 'insert') {
      for (const k of keys) {
        a.push(k); let i = a.length - 1, moves = 0;
        while (i > 0) { const p = (i - 1) >> 1; if (better(a[i], a[p])) { [a[i], a[p]] = [a[p], a[i]]; i = p; moves++; } else break; }
        steps.push([TF('t.insert.78a265', 'insert {0}', '{0} を追加', fmtN(k)), a.map(fmtN).join(' '), String(moves)]);
      }
    } else {
      a.push(...keys);
      const n = a.length;
      for (let s = (n >> 1) - 1; s >= 0; s--) {
        let i = s, moves = 0;
        for (;;) { let m = i; const l = 2 * i + 1, r = l + 1; if (l < n && better(a[l], a[m])) m = l; if (r < n && better(a[r], a[m])) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; moves++; }
        steps.push([TF('t.sift-down-from-place.de6254', 'sift down from place {0}', '{0} 番目から下へ', s + 1), a.map(fmtN).join(' '), String(moves)]);
      }
    }
    return { a, steps };
  }
  const isHeap = (a, max) => a.every((x, i) => i === 0 || (max ? a[(i - 1) >> 1] >= x : a[(i - 1) >> 1] <= x));
  function heapTree(a) { const mk = (i) => (i < a.length ? { v: a[i], l: mk(2 * i + 1), r: mk(2 * i + 2) } : null); return mk(0); }
  // a B-tree of order m (at most m − 1 keys a node): insertion with splits from the bottom
  function btInsert(root, k, m, log) {
    const maxK = m - 1;
    const ins = (n) => {
      if (n.keys.indexOf(k) >= 0) return null;
      let i = 0; while (i < n.keys.length && n.keys[i] < k) i++;
      if (!n.kids) n.keys.splice(i, 0, k);
      else { const up = ins(n.kids[i]); if (up) { n.keys.splice(i, 0, up.mid); n.kids.splice(i, 1, up.l, up.r); } }
      if (n.keys.length > maxK) {
        const mi = Math.floor((n.keys.length - 1) / 2), mid = n.keys[mi];
        const l = { keys: n.keys.slice(0, mi), kids: n.kids ? n.kids.slice(0, mi + 1) : null }, r = { keys: n.keys.slice(mi + 1), kids: n.kids ? n.kids.slice(mi + 1) : null };
        log.push(TF('t.split-goes-up.95b79f', 'split [{0}]: {1} goes up', '[{0}] を分割：{1} を上へ', n.keys.map(fmtN).join(' '), fmtN(mid)));
        return { mid, l, r };
      }
      return null;
    };
    if (!root) return { keys: [k], kids: null };
    const up = ins(root);
    return up ? { keys: [up.mid], kids: [up.l, up.r] } : root;
  }
  function btDraw(root) {
    const levels = [];
    const walk = (n, d) => { (levels[d] = levels[d] || []).push(n); if (n.kids) n.kids.forEach((c) => walk(c, d + 1)); };
    walk(root, 0);
    const kw = Math.max(26, ...levels.flat().flatMap((n) => n.keys.map((k) => Math.ceil(H.txtW(fmtN(k), 13)) + 8))), gap = 10, rh = 56;
    const wOf = (n) => n.keys.length * kw + 8;
    const rowW = levels.map((L) => L.reduce((s, n) => s + wOf(n) + gap, 0));
    const W = Math.max(...rowW) + 10, Hh = levels.length * rh + 10;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-stree it-btree', role: 'img', 'aria-label': T('t.b-tree.b149af', 'B-tree', 'B 木') });
    levels.forEach((L, d) => { let x = 5 + (W - 10 - rowW[d]) / 2; for (const n of L) { n._x = x; n._y = 10 + d * rh; x += wOf(n) + gap; } });
    levels.forEach((L) => L.forEach((n) => { if (n.kids) n.kids.forEach((c, i) => s.append(svg('line', { x1: n._x + 4 + i * kw, y1: n._y + 24, x2: c._x + wOf(c) / 2, y2: c._y, class: 'it-st-e' }))); }));
    levels.forEach((L) => L.forEach((n) => { s.append(svg('rect', { x: n._x, y: n._y, width: wOf(n), height: 24, rx: 4, class: 'it-bt-n' })); n.keys.forEach((k, i) => { s.append(svg('text', { x: n._x + 4 + i * kw + kw / 2, y: n._y + 16, 'text-anchor': 'middle', class: 'it-bt-k' }, fmtN(k))); if (i) s.append(svg('line', { x1: n._x + 4 + i * kw, y1: n._y, x2: n._x + 4 + i * kw, y2: n._y + 24, class: 'it-bt-sep' })); }); }));
    return el('div', { class: 'it-tw it-scroll' }, s);
  }
  Object.assign(Q._.algo, { bstInsert, bstDelete, bstOrder, heapBuild, isHeap, btInsert });

  // ------------------------------------------------------------ dynamic programming, greedy
  function knapsack(items, cap) {
    const n = items.length, dp = Array.from({ length: n + 1 }, () => Array(cap + 1).fill(0));
    for (let i = 1; i <= n; i++) for (let c = 0; c <= cap; c++) { dp[i][c] = dp[i - 1][c]; const it = items[i - 1]; if (it.w <= c && dp[i - 1][c - it.w] + it.v > dp[i][c]) dp[i][c] = dp[i - 1][c - it.w] + it.v; }
    const take = []; let c = cap;
    for (let i = n; i >= 1; i--) if (dp[i][c] !== dp[i - 1][c]) { take.unshift(i - 1); c -= items[i - 1].w; }
    return { dp, best: dp[n][cap], take };
  }
  function lcs(a, b) {
    const A2 = Array.from(a), B2 = Array.from(b), dp = Array.from({ length: A2.length + 1 }, () => Array(B2.length + 1).fill(0));
    for (let i = 1; i <= A2.length; i++) for (let j = 1; j <= B2.length; j++) dp[i][j] = A2[i - 1] === B2[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    let i = A2.length, j = B2.length; const out = [], path = new Set();
    while (i > 0 && j > 0) { if (A2[i - 1] === B2[j - 1]) { out.unshift(A2[i - 1]); path.add(i + ',' + j); i--; j--; } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--; }
    return { dp, s: out.join(''), path, A2, B2 };
  }
  function coinDP(coins, amt) {
    const best = Array(amt + 1).fill(Infinity), from = Array(amt + 1).fill(-1); best[0] = 0;
    for (let x = 1; x <= amt; x++) for (const c of coins) if (c <= x && best[x - c] + 1 < best[x]) { best[x] = best[x - c] + 1; from[x] = c; }
    if (best[amt] === Infinity) return null;
    const use = []; let x = amt; while (x > 0) { use.push(from[x]); x -= from[x]; }
    return use;
  }
  Object.assign(Q._.algo, { knapsack, lcs, coinDP });

  // ------------------------------------------------------------ minimum spanning trees and Bellman–Ford
  // ((2.3.2, AL-1) decimals as whole numbers of their last place, and back: 0.1 + 0.2 was 0.30000000000000004, and a cycle of 1.7, −0.3, 0.2 and −1.6 a negative one)
  function inWhole(xs) {
    const places = (x) => { const [m, e] = String(x).split('e'), f = (m.split('.')[1] || '').length; return Math.max(0, f - (parseInt(e, 10) || 0)); }; // num-ok: count (of the places)
    const k = Math.pow(10, Math.max(0, ...xs.map(places))), w = xs.map((x) => Math.round(x * k)), fits = k < 1e15 && w.reduce((t, x) => t + Math.abs(x), 0) < 2 ** 53;
    return fits ? { w, back: (x) => x / k } : { w: xs, back: (x) => x };
  }
  const wholeGraph = (G) => { const W = inWhole(G.E.map((e) => e.w)); return { G: Object.assign({}, G, { E: G.E.map((e, i) => Object.assign({}, e, { w: W.w[i] })) }), back: W.back }; };
  function kruskal(G) {
    const par = G.V.map((x, i) => i), find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
    const order = G.E.map((e, i) => i).sort((a, b) => G.E[a].w - G.E[b].w || a - b), rows = [], used = [];
    let total = 0;
    for (const i of order) {
      const e = G.E[i], ru = find(e.u), rv = find(e.v), ok = ru !== rv && e.u !== e.v;
      if (ok) { par[ru] = rv; used.push(i); total += e.w; }
      rows.push({ e: i, ok });
    }
    return { rows, used, total, spanning: used.length === G.V.length - 1 };
  }
  function prim(G) {
    const n = G.V.length, inT = Array(n).fill(false), rows = [], used = [];
    inT[0] = true; let total = 0;
    for (let k = 1; k < n; k++) {
      let best = -1;
      G.E.forEach((e, i) => { if (inT[e.u] !== inT[e.v] && (best < 0 || e.w < G.E[best].w)) best = i; });
      if (best < 0) { inT[inT.indexOf(false)] = true; continue; } // (AL-2: another part of a graph that is not connected, from its first vertex: only the part of the first one was there)
      const e = G.E[best]; const nv = inT[e.u] ? e.v : e.u; inT[nv] = true; used.push(best); total += e.w;
      rows.push({ e: best, add: nv });
    }
    return { rows, used, total, spanning: used.length === n - 1 };
  }
  function bellman(G, s) {
    const n = G.V.length, d = Array(n).fill(Infinity), arcs = [];
    G.E.forEach((e) => { arcs.push([e.u, e.v, e.w]); if (!G.dir && e.u !== e.v) arcs.push([e.v, e.u, e.w]); });
    d[s] = 0;
    const rounds = [d.slice()];
    for (let r = 1; r < n; r++) { let ch = false; for (const [u, v, w] of arcs) if (d[u] + w < d[v]) { d[v] = d[u] + w; ch = true; } rounds.push(d.slice()); if (!ch) break; }
    const neg = arcs.some(([u, v, w]) => d[u] + w < d[v]);
    return { rounds, d, neg };
  }
  Object.assign(Q._.algo, { inWhole, kruskal, prim, bellman });

  // ------------------------------------------------------------ the modes
  // the keys to sort or to search, each a key of its own ((2.2.1, NG-706) 9007199254740993 and 9007199254740992 were the same key)
  const keyIn = (t, what) => { const x = realIn(t, what); if (!H.NUMS.decEq(String(x), H.numIn(t, what))) throw SetErr('t.too-many-digits.1dca93', 'Too many digits: {0}', '桁が多すぎます：{0}', clipT(String(t), 24)); return x; };
  const nums = (t, what, max) => H.numList(t, what, max, keyIn), keyNums = (t, max) => nums(t, 'x', max);
  const keysIn = (t, max) => { const a = H.numParts(String(t || '').trim(), A.commaMode() ? /[;\s]+/ : /[,;\s]+/); if (a.length > max) throw SetErr('t.up-to-keys.a8e3e3', 'Up to {0} keys', 'キーは {0} 個までです', max); return a; };
  const intKeys = (t, max) => keysIn(t, max).map((x) => { const s = H.toEng(x).replace(/[−–]/g, '-'); if (!/^-?\d{1,9}$/.test(s)) throw SetErr('t.keys-whole-numbers.12f187', 'Keys: whole numbers ({0})', 'キーは整数です（{0}）', clipT(x, 10)); return Number(s); });
  // the items of a knapsack: a weight, a value and a name (one a line). ((2.2.1, KN-1) 3 1,000 was a value of 1 named 000)
  const knapItems = (t) => H.lines(t, 40).map((l, i) => {
    const p = H.numParts(l, A.commaMode() ? /[;\s]+|,(?=\s)/ : /[,;\s]+/);
    if (p.length < 2) throw SetErr('t.line-a-weight-and-a-value.24736d', 'Line {0}: a weight and a value', '{0} 行目：重さと価値を書いてください', i + 1);
    return { w: countIn(p[0], T('t.weight.69c0b8', 'Weight', '重さ'), { min: 1, max: 10000 }), v: realIn(p[1], T('t.value.8dce17', 'Value', '価値'), { min: 0 }), name: p[2] || String(i + 1) };
  });
  // the values after the word of an operation, n of them. ((2.2.1, ST-1) push 3 5 dropped the 5, and append alone put "undefined")
  const opWords = (line, n) => { const a = line.split(/\s+/).slice(1); if (a.length !== n) throw SetErr('t.one-operation-on-each-line.ddac2e', 'One operation on each line, with its value: {0}', '1 行に 1 つの操作と、その値を書いてください：{0}', clipT(line, 24)); return a; };
  Object.assign(Q._.algo, { knapItems, opWords, keysIn, intKeys, keyNums });
  const DATA0 = '5 3 8 1 9 2 7 4 6';
  const MODES = () => [
    { k: 'sort', label: T('t.sorting.378e9e', 'Sorting', '整列（ソート）'),
      fields: [['a', T('t.numbers.7e5382', 'Numbers', '数'), DATA0, { ph: '5 3 8 1 9 2', keys: 'list' }], ['alg', T('t.algorithm.02f024', 'Algorithm', '方法'), 'bubble', { pick: SORTS() }]],
      ex: [[T('t.9-numbers.3cab63', '9 numbers', '9 個'), { a: DATA0 }], [T('t.already-sorted.85dec1', 'Already sorted', '整列済み'), { a: '1 2 3 4 5 6 7 8' }], [T('t.reversed.307404', 'Reversed', '逆順'), { a: '8 7 6 5 4 3 2 1' }], [T('t.with-equal-values.042923', 'With equal values', '同じ値あり'), { a: '4 2 4 1 3 2' }]],
      hint: T('t.step-through-the-sort-orange.447849', 'Step through the sort (orange: compared, red: swapped or written, green: in its place). The table compares the seven methods on the same numbers: comparisons and swaps (for merge sort: the writes). Bubble, selection, insertion: O(n²); Shell about O(n^1.3); quick O(n log n) on average (O(n²) at worst); merge and heap: O(n log n).',
        '整列を 1 手ずつ見られます（橙：比較、赤：交換・書き込み、緑：位置が決まった）。表は同じ数で 7 つの方法の比較回数と交換回数（マージソートは書き込み回数）を比べます。バブル・選択・挿入は O(n²)、シェルは約 O(n^1.3)、クイックは平均 O(n log n)（最悪 O(n²)）、マージとヒープは O(n log n)。'),
      input: (v) => v.a + ' (' + v.alg + ')',
      compute: async (v) => {
        const a = nums(v.a, T('t.numbers.7e5382', 'Numbers', '数'), SORT_COUNT);
        if (!a.length) return null;
        const r = sortRun(v.alg, a, a.length <= SORT_N);
        const all = SORTS().map(([k, nm]) => { const x = k === v.alg ? r : sortRun(k, a, false); return { cells: [nm, A.groupText(String(x.cmp)), A.groupText(String(x.swp))], cls: k === v.alg ? 'it-one' : '' }; });
        const blocks = [];
        if (r.frames.length) blocks.push(player(r.frames, bars));
        else blocks.push(el('div', { class: 'it-note', text: TF('t.more-than-numbers-the-steps.454eae', 'More than {0} numbers: the steps are not drawn', '{0} 個を超えるので、1 手ずつの図は出しません', SORT_N) }));
        blocks.push(table([T('t.method.883069', 'Method', '方法'), T('t.comparisons.e46ee0', 'Comparisons', '比較'), T('t.swaps-writes.157d6a', 'Swaps / writes', '交換・書き込み')], all));
        return { ans: clipT(r.a.map(fmtN).join(' '), 300), sub: TF('t.comparisons-swaps.f4a572', '({0} comparisons, {1} swaps)', '（比較 {0} 回、交換 {1} 回）', r.cmp, r.swp), blocks,
          answer: SORTS().find((x) => x[0] === v.alg)[1] + ': ' + clipT(r.a.join(' '), 200) + ' (' + r.cmp + '/' + r.swp + ')', copy: r.a.join(' '), table: { head: [T('t.method.883069', 'Method', '方法'), T('t.comparisons.e46ee0', 'Comparisons', '比較'), T('t.swaps-writes.157d6a', 'Swaps / writes', '交換・書き込み')], rows: all.map((x) => x.cells), title: v.a } };
      } },
    { k: 'search', label: T('t.searching.98cc36', 'Searching', '探索'),
      fields: [['a', T('t.numbers.7e5382', 'Numbers', '数'), '3 8 12 19 23 31 42 56 67 78', { ph: '3 8 12 19 23', keys: 'list' }], ['x', T('t.key-to-find.da3ac1', 'Key to find', '探す値'), '42', { mode: 'decimal', keys: 'dec' }], ['m', T('t.method.883069', 'Method', '方法'), 'bin', { pick: [['bin', TC('search', 't.binary.66639f', 'Binary', '2 分探索')], ['lin', T('t.linear.af502f', 'Linear', '線形探索')]] }]],
      ex: [[T('t.found.bbba84', 'Found', '見つかる'), { a: '3 8 12 19 23 31 42 56 67 78', x: '42' }], [T('t.not-there.db50d7', 'Not there', 'ない'), { a: '3 8 12 19 23 31 42 56 67 78', x: '40' }], [T('t.1000-numbers.6ad010', '1000 numbers', '1000 個'), { a: '__1000', x: '777' }]],
      hint: T('t.linear-search-looks-at-each.e024ad', 'Linear search looks at each in turn (n/2 on average, n at worst). Binary search needs the numbers in order: it looks at the middle and keeps the half that can hold the key (at most ⌊log₂ n⌋ + 1 looks).', '線形探索は順に 1 つずつ調べます（平均 n/2 回、最悪 n 回）。2 分探索は整列済みの数で、真ん中を見て、キーがありうる半分を残します（最大 ⌊log₂ n⌋ + 1 回）。'),
      input: (v) => v.x + ' in ' + clipT(v.a, 40),
      compute: async (v) => {
        const raw = v.a === '__1000' ? Array.from({ length: 1000 }, (x, i) => String(i * 3 + 1)).join(' ') : v.a;
        const a = nums(raw, T('t.numbers.7e5382', 'Numbers', '数'), 100000);
        if (!a.length || !String(v.x).trim()) return null;
        const x = keyIn(v.x, T('t.key-to-find.da3ac1', 'Key to find', '探す値'));
        const rows = [];
        let at = -1, looks = 0;
        if (v.m === 'lin') { for (let i = 0; i < a.length; i++) { looks++; if (rows.length < 40) rows.push([String(looks), String(i + 1), fmtN(a[i]), a[i] === x ? '=' : '≠']); if (a[i] === x) { at = i; break; } } }
        else {
          for (let i = 1; i < a.length; i++) if (a[i] < a[i - 1]) throw SetErr('t.binary-search-needs-the.5c0e6b', 'Binary search needs the numbers in order (sort them first)', '2 分探索では、数が整列している必要があります（先に整列してください）');
          let lo = 0, hi = a.length - 1;
          while (lo <= hi) { const mid = (lo + hi) >> 1; looks++; const c = a[mid] === x ? '=' : a[mid] < x ? '<' : '>'; rows.push([String(looks), (lo + 1) + '–' + (hi + 1), String(mid + 1), fmtN(a[mid]) + ' ' + c + ' ' + fmtN(x)]); if (c === '=') { at = mid; break; } if (c === '<') lo = mid + 1; else hi = mid - 1; }
        }
        const maxB = Math.floor(Math.log2(a.length)) + 1;
        return { ans: at >= 0 ? TF('t.found-at-place.60b5f9', 'Found at place {0}', '{0} 番目で見つかった', at + 1) : T('t.not-found.475c84', 'Not found', '見つからない'), sub: TF('t.looks.dc2927', '({0} looks)', '（{0} 回）', looks),
          note: v.m === 'bin' ? TF('t.at-most-looks-for-numbers.db9c3b', 'At most {0} looks for {1} numbers (linear: up to {1})', '{1} 個なら最大 {0} 回（線形なら最大 {1} 回）', maxB, a.length) : TF('t.linear-on-average-for.369b11', 'Linear: {0} on average for {1} numbers', '線形：{1} 個で平均 {0} 回', showN((a.length + 1) / 2, 6), a.length),
          blocks: [table(v.m === 'bin' ? ['#', TC('values', 't.range.a16c5b', 'Range', '範囲'), T('t.middle.ced028', 'Middle', '中央'), T('t.compare.8d105c', 'Compare', '比較')] : ['#', T('t.place.c32a01', 'Place', '位置'), T('t.value.8dce17', 'Value', '値'), T('t.compare.8d105c', 'Compare', '比較')], rows)], answer: fmtN(x) + ': ' + (at >= 0 ? '#' + (at + 1) : '—') + ' (' + looks + ')' };
      } },
    { k: 'hash', label: T('t.hashing.53e49a', 'Hashing', 'ハッシュ'),
      fields: [['k', TC('data', 't.keys.e5651c', 'Keys', 'キー'), '34 19 52 23 41 15 27', { ph: '34 19 52', keys: 'labels' }], ['m', T('t.table-size-m.a8e45f', 'Table size m', '表の大きさ m'), '11', { mode: 'numeric', keys: 'count' }], ['w', T('t.on-a-collision.dea967', 'On a collision', '衝突したとき'), 'open', { pick: [['open', T('t.open-addressing-next-place.5954a2', 'Open addressing (next place)', 'オープンアドレス（次の場所）')], ['chain', T('t.chaining-a-list.b684fa', 'Chaining (a list)', 'チェイン法（リスト）')]] }]],
      ex: [[T('t.numbers-m-11.3b218f', 'Numbers, m = 11', '数、m = 11'), { k: '34 19 52 23 41 15 27', m: '11' }], [T('t.words.d26d55', 'Words', '単語'), { k: 'apple melon grape peach lemon', m: '7' }], [T('t.many-collisions.30b0a3', 'Many collisions', '衝突が多い'), { k: '10 20 30 40 50', m: '10' }]],
      hint: T('t.h-k-k-mod-m-a-word-the-sum.cc09d2', 'h(k) = k mod m (a word: the sum of its character codes mod m). Open addressing: on a collision the next free place (h + 1, h + 2 … mod m). Chaining: the keys of a place in a list. A prime m spreads the keys better.', 'h(k) = k mod m（単語は文字コードの合計 mod m）。オープンアドレス法：衝突したら次の空き（h + 1、h + 2 … mod m）。チェイン法：同じ場所のキーをリストでつなぐ。m を素数にするとばらつきます。'),
      input: (v) => v.k + ' (m = ' + v.m + ', ' + v.w + ')',
      compute: async (v) => {
        const keys = keysIn(v.k, 500);
        if (!keys.length) return null;
        const m = countIn(v.m, T('t.table-size-m.a8e45f', 'Table size m', '表の大きさ m'), { min: 1, max: 1000 });
        if (v.w === 'open' && keys.length > m) throw SetErr('t.open-addressing-up-to-keys.5fa2cf', 'Open addressing: up to {0} keys for {0} places', 'オープンアドレス法：場所 {0} 個にキーは {0} 個まで', m);
        const r = hashRun(keys, m, v.w);
        const steps = r.rows.slice(0, 60).map((x) => TF('t.h.6154e3', '{0}: h = {1}{2}', '{0}：h = {1}{2}', x.k, x.h, v.w === 'open' ? (x.coll ? TF('t.collision-place-tries.e81141', ', collision → place {0} ({1} tries)', '、衝突 → {0} 番地（{1} 回目）', x.at, x.tries) : '') : (x.coll ? T('t.added-to-the-list.37930f', ', added to the list', '、リストに追加') : '')));
        const rows = (v.w === 'chain' ? r.tab.map((L, i) => [String(i), L.length ? L.join(' → ') : '—']) : r.tab.map((k, i) => [String(i), k === null ? '—' : k]));
        const coll = r.rows.filter((x) => x.coll).length;
        return { ans: TF('t.collisions.6474e9', '{0} collisions', '衝突 {0} 回', coll), sub: TF('t.on-average-tries-a-key-load.9b81e6', '(on average {0} tries per key; load {1})', '（1 キー平均 {0} 回、使用率 {1}）', showN(r.avg, 4), showN(keys.length / m, 3)), steps, blocks: [table([T('t.place.c32a01', 'Place', '番地'), T('t.key.c67dd2', 'Key', 'キー')], rows)],
          answer: keys.length + ' keys, m = ' + m + ': ' + coll + ' collisions', table: { head: [T('t.place.c32a01', 'Place', '番地'), T('t.key.c67dd2', 'Key', 'キー')], rows, title: 'hash m = ' + m } };
      } },
    { k: 'ds', label: T('t.stack-queue-list.0d8517', 'Stack, queue, list', 'スタック・キュー・リスト'),
      fields: [['kind', T('t.kind.e00ac2', 'Kind', '種類'), 'stack', { pick: [['stack', T('t.stack-lifo.8ee688', 'Stack (LIFO)', 'スタック（後入れ先出し）')], ['queue', T('t.queue-fifo.d409ee', 'Queue (FIFO)', 'キュー（先入れ先出し）')], ['list', T('t.list.a1fffa', 'List', 'リスト')]] }],
        ['ops', T('t.operations-one-a-line.1b266b', 'Operations (one per line)', '操作（1 行に 1 つ）'), 'push 3\npush 5\npush 7\npop\npush 2\npop\npop', { multi: true, rows: 5, keys: 'ops' }]],
      ex: [[T('t.stack.83e5a0', 'Stack', 'スタック'), { kind: 'stack', ops: 'push 3\npush 5\npush 7\npop\npush 2\npop\npop' }], [T('t.queue.d325fc', 'Queue', 'キュー'), { kind: 'queue', ops: 'enqueue A\nenqueue B\nenqueue C\ndequeue\nenqueue D\ndequeue' }], [T('t.list.a1fffa', 'List', 'リスト'), { kind: 'list', ops: 'append 10\nappend 30\ninsert 2 20\ndelete 1\nappend 40' }]],
      hint: T('t.stack-push-x-pop-the-last-in.442b79', 'Stack: push x, pop (the last in comes out first). Queue: enqueue x, dequeue (the first in comes out first). List: append x, insert i x (before place i), delete i. Also: peek / front.', 'スタック：push x、pop（最後に入れたものが先に出る）。キュー：enqueue x、dequeue（最初に入れたものが先に出る）。リスト：append x、insert i x（i 番目の前）、delete i。peek / front も使えます。'),
      input: (v) => v.kind + ': ' + H.oneLine(v.ops),
      compute: async (v) => {
        const ops = H.lines(v.ops, 200);
        if (!ops.length) return null;
        const a = [], rows = [], outs = [];
        for (const line of ops) {
          const [cmd0, ...args] = line.split(/\s+/), cmd = cmd0.toLowerCase();
          let res = '';
          if (v.kind === 'stack') {
            if (cmd === 'push') { if (!args[0]) throw SetErr('t.push-needs-a-value.7980c4', 'push needs a value', 'push には値が必要です'); opWords(line, 1); a.push(args[0]); }
            else if (cmd === 'pop') { if (!a.length) throw SetErr('t.the-stack-is-empty.65c4f6', '“{0}”: the stack is empty', '「{0}」：スタックが空です', line); opWords(line, 0); res = a.pop(); outs.push(res); }
            else if (cmd === 'peek' || cmd === 'top') { if (!a.length) throw SetErr('t.the-stack-is-empty.65c4f6', '“{0}”: the stack is empty', '「{0}」：スタックが空です', line); opWords(line, 0); res = a[a.length - 1]; }
            else throw SetErr('t.not-an-operation-of-a-stack.3637bd', 'Not an operation of a stack: {0} (push, pop, peek)', 'スタックの操作ではありません：{0}（push・pop・peek）', cmd0);
          } else if (v.kind === 'queue') {
            if (cmd === 'enqueue' || cmd === 'enq' || cmd === 'push') { if (!args[0]) throw SetErr('t.enqueue-needs-a-value.8788c8', 'enqueue needs a value', 'enqueue には値が必要です'); opWords(line, 1); a.push(args[0]); }
            else if (cmd === 'dequeue' || cmd === 'deq' || cmd === 'pop') { if (!a.length) throw SetErr('t.the-queue-is-empty.1a4429', '“{0}”: the queue is empty', '「{0}」：キューが空です', line); opWords(line, 0); res = a.shift(); outs.push(res); }
            else if (cmd === 'front' || cmd === 'peek') { if (!a.length) throw SetErr('t.the-queue-is-empty.1a4429', '“{0}”: the queue is empty', '「{0}」：キューが空です', line); opWords(line, 0); res = a[0]; }
            else throw SetErr('t.not-an-operation-of-a-queue.0f6f9a', 'Not an operation of a queue: {0} (enqueue, dequeue, front)', 'キューの操作ではありません：{0}（enqueue・dequeue・front）', cmd0);
          } else {
            if (cmd === 'append' || cmd === 'add') a.push(opWords(line, 1)[0]);
            else if (cmd === 'insert') { const i = Number(args[0]); if (!Number.isInteger(i) || i < 1 || i > a.length + 1 || args[1] === undefined) throw SetErr('t.insert-i-x-with-i-from-1-to.32a5a5', '“{0}”: insert i x with i from 1 to {1}', '「{0}」：insert i x（i は 1〜{1}）', line, a.length + 1); a.splice(i - 1, 0, opWords(line, 2)[1]); }
            else if (cmd === 'delete' || cmd === 'remove') { const i = Number(args[0]); if (!Number.isInteger(i) || i < 1 || i > a.length) throw SetErr('t.delete-i-with-i-from-1-to.8f9ad4', '“{0}”: delete i with i from 1 to {1}', '「{0}」：delete i（i は 1〜{1}）', line, a.length); opWords(line, 1); res = a.splice(i - 1, 1)[0]; }
            else throw SetErr('t.not-an-operation-of-a-list.9a7ffb', 'Not an operation of a list: {0} (append, insert, delete)', 'リストの操作ではありません：{0}（append・insert・delete）', cmd0);
          }
          rows.push([line, res, a.length ? (v.kind === 'stack' ? '[' + a.join(' ') + ' ←' : v.kind === 'queue' ? '← ' + a.join(' ') + ' ←' : a.join(' → ')) : T('t.empty.48b2f0', '(empty)', '（空）')]);
        }
        return { ans: a.length ? a.join(' ') : T('t.empty.48b2f0', '(empty)', '（空）'), sub: outs.length ? TF('t.out.7a7681', '(out: {0})', '（取り出し：{0}）', outs.join(' ')) : '', blocks: [table([TC('bits', 't.operation.430d32', 'Operation', '操作'), TC('bits', 't.out.220e06', 'Out', '出力'), T('t.contents.f5cbdf', 'Contents', '中身')], rows)],
          note: v.kind === 'stack' ? T('t.is-the-bottom-the-top.b8b685', '[ is the bottom, ← the top', '[ が底、← が先頭（top）') : v.kind === 'queue' ? T('t.out-on-the-left-in-on-the.91b1c6', 'Out on the left, in on the right', '左から出て、右から入る') : '', answer: v.kind + ': ' + (a.join(' ') || '∅') + (outs.length ? ' (out ' + outs.join(' ') + ')' : '') };
      } },
    { k: 'bst', label: T('t.binary-search-tree.a88a9c', 'Binary search tree', '2 分探索木'),
      fields: [['k', T('t.keys-in-the-order-inserted.7878a4', 'Keys in the order inserted', '追加する順のキー'), '45 25 70 15 35 60 85 30', { ph: '45 25 70', keys: 'list' }], ['f', TC('search', 't.find.df251b', 'Find', '探す'), '30', { mode: 'decimal', keys: 'dec' }], ['d', T('t.delete.f6fdbe', 'Delete', '削除'), '', { mode: 'decimal', keys: 'dec' }]],
      ex: [[T('t.balanced.03342d', 'Balanced', 'つり合い'), { k: '45 25 70 15 35 60 85 30', f: '30', d: '' }], [T('t.in-order-a-list.72912a', 'In order: a list', '整列順：リストに'), { k: '1 2 3 4 5 6', f: '6', d: '' }], [T('t.delete-25.ecb302', 'Delete 25', '25 を削除'), { k: '45 25 70 15 35 60 85 30', f: '', d: '25' }]],
      hint: T('t.smaller-keys-go-left-larger.e2a146', 'Smaller keys go left, larger right. A search follows one path (the height at most). Keys inserted in order make a list (height n). Deleting a key with two children puts the smallest key of its right subtree in its place. The inorder lists the keys sorted.', '小さいキーは左、大きいキーは右へ。探索は 1 本の道をたどります（最大で木の高さ）。整列順に入れるとリストのようになります（高さ n）。子が 2 つのキーを削除すると、右の部分木の最小のキーがその位置に来ます。間順（通りがけ順）でキーが整列して並びます。'),
      input: (v) => v.k,
      compute: async (v) => {
        const keys = intKeys(v.k, 300);
        if (!keys.length) return null;
        let root = null;
        for (const k of keys) root = bstInsert(root, k);
        if (String(v.d).trim()) root = bstDelete(root, countIn(v.d, T('t.delete.f6fdbe', 'Delete', '削除')));
        let path = null, found = false;
        if (String(v.f).trim()) {
          const x = countIn(v.f, TC('search', 't.find.df251b', 'Find', '探す'));
          path = []; let n = root; while (n) { path.push(n.v); if (x === n.v) { found = true; break; } n = x < n.v ? n.l : n.r; }
        }
        const rows = [['inorder', bstOrder(root, 'in', []).map(fmtN).join(' ')], ['preorder', bstOrder(root, 'pre', []).map(fmtN).join(' ')], ['postorder', bstOrder(root, 'post', []).map(fmtN).join(' ')]].map(([k, x]) => [{ inorder: T('t.inorder.fa5c71', 'Inorder', '間順'), preorder: T('t.preorder.d41018', 'Preorder', '前順'), postorder: T('t.postorder.bccab8', 'Postorder', '後順') }[k], x]);
        return { ans: path ? (found ? TF('t.found-in-steps.ea4179', 'Found in {0} steps: {1}', '{0} 回で見つかった：{1}', path.length, path.map(fmtN).join(' → ')) : TF('t.not-found-steps.28f298', 'Not found ({0} steps: {1})', '見つからない（{0} 回：{1}）', path.length, path.map(fmtN).join(' → '))) : TF('t.height.90f2a1', 'Height {0}', '高さ {0}', height(root)),
          sub: path ? TF('t.height.ada6eb', '(height {0})', '（高さ {0}）', height(root)) : '', blocks: [binTree(root, { mark: new Set(path || []), aria: T('t.binary-search-tree.a88a9c', 'Binary search tree', '2 分探索木') }), table([T('t.order.1d7577', 'Order', '順'), TC('data', 't.keys.e5651c', 'Keys', 'キー')], rows)], answer: 'BST ' + v.k + ': h ' + height(root) };
      } },
    { k: 'heap', label: T('t.heap.977169', 'Heap', 'ヒープ'),
      fields: [['k', TC('data', 't.keys.e5651c', 'Keys', 'キー'), '42 17 33 58 21 64 70', { ph: '42 17 33', keys: 'list' }], ['mx', T('t.kind.e00ac2', 'Kind', '種類'), 'max', { pick: [['max', T('t.max-heap.b967cd', 'Max-heap', '最大ヒープ')], ['min', T('t.min-heap.779f4c', 'Min-heap', '最小ヒープ')]] }], ['w', T('t.built-by.5d150c', 'Built by', '作り方'), 'insert', { pick: [['insert', T('t.inserting-one-by-one.266a39', 'Inserting one by one', '1 つずつ追加')], ['heapify', T('t.from-the-bottom-heapify.e7e5c5', 'From the bottom (heapify)', '下から整える')]] }]],
      ex: [['42 17 33 58 21 64 70', { k: '42 17 33 58 21 64 70' }], [T('t.min-heap.779f4c', 'Min-heap', '最小ヒープ'), { k: '42 17 33 58 21 64 70', mx: 'min' }], [T('t.from-the-bottom.6070d1', 'From the bottom', '下から'), { k: '1 2 3 4 5 6 7 8 9 10', w: 'heapify' }]],
      hint: T('t.a-heap-every-parent-is-its.1a0737', 'A heap: every parent is ≥ its children (max-heap; min-heap ≤), kept in an array: the children of place i are 2i and 2i + 1 (from 1). Inserting: at the end, then up while larger than the parent. Heapify: each parent from the last one down to its place (O(n)).', 'ヒープ：どの親も子以上（最大ヒープ。最小ヒープは以下）で、配列に入れます：i 番目の子は 2i 番目と 2i + 1 番目（1 から数えて）。追加：末尾に入れ、親より大きい間は上へ。下から整える：最後の親から順に下へ（O(n)）。'),
      input: (v) => v.k + ' (' + v.mx + ')',
      compute: async (v) => {
        const keys = intKeys(v.k, 255);
        if (!keys.length) return null;
        const r = heapBuild(keys, v.mx === 'max', v.w);
        return { ans: r.a.map(fmtN).join(' '), sub: '(' + (v.mx === 'max' ? T('t.max-heap-as-an-array.28e6b0', 'max-heap, as an array', '最大ヒープ、配列で') : T('t.min-heap-as-an-array.ae973f', 'min-heap, as an array', '最小ヒープ、配列で')) + ')', note: isHeap(r.a, v.mx === 'max') ? T('t.checked-every-parent-and-its.3350b1', 'Checked: every parent and its children', '確認済み：すべての親と子') : '',
          blocks: [binTree(heapTree(r.a), { aria: T('t.heap.977169', 'Heap', 'ヒープ') }), table([TC('trace', 't.step.dc416e', 'Step', '手順'), T('t.array.107004', 'Array', '配列'), T('t.moves.c81c94', 'Moves', '移動')], r.steps)], answer: (v.mx === 'max' ? 'max' : 'min') + '-heap: ' + r.a.join(' ') };
      } },
    { k: 'btree', label: T('t.b-tree.b149af', 'B-tree', 'B 木'),
      fields: [['k', T('t.keys-in-the-order-inserted.7878a4', 'Keys in the order inserted', '追加する順のキー'), '10 20 30 40 50 60 70 80 90', { ph: '10 20 30', keys: 'list' }], ['m', T('t.order-m-children-at-most.12a3d0', 'Order m (children at most)', '次数 m（子の最大数）'), '3', { pick: [['3', '3'], ['4', '4'], ['5', '5']] }]],
      ex: [['10 … 90, m = 3', { k: '10 20 30 40 50 60 70 80 90', m: '3' }], [T('t.mixed-order-m-5.f49508', 'Mixed order, m = 5', 'ばらばら、m = 5'), { k: '25 8 41 3 17 30 12 50 6 22 35 1', m: '5' }]],
      hint: T('t.a-node-holds-at-most-m-1.3bb46b', 'A node holds at most m − 1 keys in order; a full node splits and its middle key goes up. All the leaves stay at the same depth, so a search takes about log_m n steps (databases and file systems).', '1 つの節にはキーを最大 m − 1 個、順に入れます。あふれた節は分割し、真ん中のキーを上へ送ります。葉はいつも同じ深さなので、探索は約 log_m n 回です（データベースやファイルシステム）。'),
      input: (v) => v.k + ' (m = ' + v.m + ')',
      compute: async (v) => {
        const keys = intKeys(v.k, 200), has = keys.filter((k, i) => keys.indexOf(k) === i).length; // (a key typed twice is in the tree once)
        if (!keys.length) return null;
        const m = Number(v.m), log = [];
        let root = null;
        for (const k of keys) { const before = log.length; root = btInsert(root, k, m, log); if (log.length === before) log.push(TF('t.insert.78a265', 'insert {0}', '{0} を追加', fmtN(k))); else log.splice(before, 0, TF('t.insert.78a265', 'insert {0}', '{0} を追加', fmtN(k))); }
        let d = 0; for (let n = root; n; n = n.kids ? n.kids[0] : null) d++;
        return { ans: TF('t.height.90f2a1', 'Height {0}', '高さ {0}', d), sub: TF('t.keys-order.50ca02', '({0} keys, order {1})', '（キー {0} 個、次数 {1}）', has, m), steps: log, blocks: [btDraw(root)], answer: 'B-tree m = ' + m + ': ' + has + ' keys, height ' + d };
      } },
    { k: 'rec', label: T('t.recursion.8f1975', 'Recursion', '再帰'),
      fields: [['f', T('t.recursion.8f1975', 'Recursion', '再帰'), 'hanoi', { pick: [['hanoi', T('t.tower-of-hanoi.ee1fd4', 'Tower of Hanoi', 'ハノイの塔')], ['fib', T('t.fibonacci-the-calls.c57a94', 'Fibonacci (the calls)', 'フィボナッチ（呼び出し）')], ['fact', T('t.factorial.8e4e87', 'Factorial', '階乗')]] }], ['n', 'n', '3', { mode: 'numeric', keys: 'count' }]],
      ex: [[T('t.hanoi-3.e5d451', 'Hanoi 3', 'ハノイ 3'), { f: 'hanoi', n: '3' }], ['fib(5)', { f: 'fib', n: '5' }], ['5!', { f: 'fact', n: '5' }]],
      hint: T('t.hanoi-move-n-1-discs-out-of.59abcc', 'Hanoi: move n − 1 discs out of the way, the largest, then the n − 1 again: 2ⁿ − 1 moves. fib(n) = fib(n − 1) + fib(n − 2) calls itself again and again (the tree of calls grows like 1.6ⁿ; with a table it is n steps). n! = n × (n − 1)!.', 'ハノイ：n − 1 枚をよけて、一番大きい 1 枚を動かし、また n − 1 枚を動かす：2ⁿ − 1 回。fib(n) = fib(n − 1) + fib(n − 2) は同じ呼び出しを何度も繰り返します（呼び出しの木は約 1.6ⁿ で増え、表を使えば n 回）。n! = n × (n − 1)!。'),
      input: (v) => v.f + ' ' + v.n,
      compute: async (v) => {
        const n = countIn(v.n, 'n', { min: 0, max: v.f === 'hanoi' ? 20 : v.f === 'fib' ? 30 : 170 });
        if (v.f === 'hanoi') {
          const moves = [];
          const h = (k, a, b, c) => { if (!k) return; h(k - 1, a, c, b); if (moves.length < 1100) moves.push([k, a, c]); h(k - 1, b, a, c); };
          h(n, 'A', 'B', 'C');
          const total = Math.pow(2, n) - 1;
          return { val: H.valueFor(total), ans: TF('t.moves.7cc4a6', '{0} moves', '{0} 回', A.groupText(String(total))), sub: '(2^' + n + ' − 1)', steps: moves.slice(0, 64).map(([k, a, c]) => TF('t.disc.3b46ca', 'disc {0}: {1} → {2}', '円盤 {0}：{1} → {2}', k, a, c)).concat(total > 64 ? [TF('t.more.27ba33', '… {0} more', '…あと {0} 回', A.groupText(String(total - 64)))] : []), answer: 'Hanoi ' + n + ': ' + total };
        }
        if (v.f === 'fib') {
          let calls = 0;
          const mk = (k, d) => { calls++; if (k < 2 || d > 6) return { v: 'f(' + k + ')', kids: k < 2 ? [] : [{ v: '…', kids: [] }] }; return { v: 'f(' + k + ')', kids: [mk(k - 1, d + 1), mk(k - 2, d + 1)] }; };
          const tree = n <= 7 ? mk(n, 0) : null;
          const fib = [0, 1]; for (let i = 2; i <= n; i++) fib.push(fib[i - 1] + fib[i - 2]);
          let c = [1, 1]; for (let i = 2; i <= n; i++) c.push(c[i - 1] + c[i - 2] + 1);
          const blocks = [];
          if (tree) blocks.push(binTree(toBin(tree), { label: (x) => x.v, aria: T('t.tree-of-calls.17283f', 'Tree of calls', '呼び出しの木') }));
          return { val: H.valueFor(fib[n]), ans: 'fib(' + n + ') = ' + A.groupText(String(fib[n])), sub: TF('t.calls-without-a-table-with.ab34d7', '({0} calls without a table, {1} with one)', '（表なしで {0} 回の呼び出し、表ありで {1} 回）', A.groupText(String(c[n])), n + 1), blocks, answer: 'fib(' + n + ') = ' + fib[n] + ', ' + c[n] + ' calls' };
        }
        let f = 1n; const st = []; for (let i = n; i >= 1; i--) { if (st.length < 12) st.push(i + '! = ' + i + ' × ' + (i - 1) + '!'); }
        for (let i = 2n; i <= BigInt(n); i++) f *= i;
        return { val: H.valueFor(f), ans: n + '! = ' + clipT(A.groupText(f.toString()), 300), steps: st.concat(['0! = 1']), answer: n + '! = ' + f.toString(), copy: f.toString() };
      } },
    { k: 'big', label: T('t.o-and-time.e88a54', 'O( ) and time', '計算量と時間'),
      fields: [['n', 'n', '1000', { mode: 'numeric', keys: 'count' }], ['s', T('t.steps-a-second.b20cb2', 'Steps per second', '1 秒の処理回数'), '1e9', { ph: '1e9', keys: 'value' }]],
      ex: [['n = 10', { n: '10' }], ['n = 1000', { n: '1000' }], ['n = 10⁶', { n: '1000000' }], ['n = 30', { n: '30' }]],
      hint: T('t.the-steps-of-each-order-for.803f5d', 'The steps of each order for n, and the time at the given speed (10⁹ steps per second: roughly what a computer of today does). 2ⁿ and n! grow so fast that n = 50 is already beyond the age of the universe.', '各オーダーの n での処理回数と、その速さでの時間（1 秒に 10⁹ 回：今のコンピュータ程度）。2ⁿ と n! は増え方がとても速く、n = 50 で宇宙の年齢を超えます。'),
      input: (v) => 'n = ' + v.n,
      compute: async (v) => {
        const n = realIn(v.n, 'n', { min: 1, max: 1e18 }), sp = realIn(v.s, T('t.steps-a-second.b20cb2', 'Steps per second', '1 秒の処理回数'), { min: 1 });
        const lg = Math.log2(n);
        const lf = (x) => { let s = 0; for (let i = 2; i <= Math.min(x, 1e6); i++) s += Math.log10(i); if (x > 1e6) s = x * Math.log10(x) - x / Math.LN10 + 0.5 * Math.log10(2 * Math.PI * x); return s; };
        const orders = [['O(1)', 0], ['O(log n)', Math.log10(Math.max(1, lg))], ['O(n)', Math.log10(n)], ['O(n log n)', Math.log10(n * Math.max(1, lg))], ['O(n²)', 2 * Math.log10(n)], ['O(n³)', 3 * Math.log10(n)], ['O(2ⁿ)', n * Math.log10(2)], ['O(n!)', lf(n)]];
        // the time: µs … days, then years (a power of 10 when very long)
        const time = (l10) => {
          const sec = l10 - Math.log10(sp);
          if (sec < -6) return '< 1 µs';
          const yr = sec - Math.log10(3.15576e7);
          if (yr >= 15) return '≈ 10^' + showN(Math.round(yr), 4).replace(/^≈ /, '') + ' ' + T('t.years.e21ee7', 'years', '年');
          const s = Math.pow(10, sec);
          const u = [[3.15576e7, T('t.years.e21ee7', 'years', '年')], [86400, T('t.days.5548ae', 'days', '日')], [3600, T('t.hours.5aedee', 'hours', '時間')], [60, T('t.minutes.be2e2b', 'minutes', '分')], [1, T('t.seconds.7febce', 'seconds', '秒')], [1e-3, 'ms'], [1e-6, 'µs']];
          for (const [k, nm] of u) if (s >= k) return showN(s / k, 3) + ' ' + nm;
          return showN(s, 3);
        };
        const steps = (l10) => (l10 < 15 ? A.groupText(String(Math.round(Math.pow(10, l10)))) : '10^' + showN(l10, 4).replace(/^≈ /, ''));
        const rows = orders.map(([nm, l10]) => [nm, steps(l10), time(l10)]);
        // a small chart: log10 of the steps for n = 1 … the n given
        const W = 300, Hh = 150, s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-bigo', role: 'img', 'aria-label': T('t.growth.f3b21e', 'Growth', '増え方') });
        const N = Math.min(n, 40), ymax = 15;
        const fns = [(x) => 0, (x) => Math.log10(Math.max(1, Math.log2(x))), (x) => Math.log10(x), (x) => Math.log10(x * Math.max(1, Math.log2(x))), (x) => 2 * Math.log10(x), (x) => 3 * Math.log10(x), (x) => x * Math.log10(2), (x) => lf(x)];
        s.append(svg('line', { x1: 30, y1: Hh - 20, x2: W - 6, y2: Hh - 20, class: 'it-st-e' }), svg('line', { x1: 30, y1: 6, x2: 30, y2: Hh - 20, class: 'it-st-e' }), svg('text', { x: 2, y: 14, class: 'it-bar-t' }, '10¹⁵'), svg('text', { x: W - 30, y: Hh - 4, class: 'it-bar-t' }, 'n=' + N));
        // (a line that passes 10¹⁵ leaves the picture there, and each is named after its colour: the eight names under it said nothing of which line was whose)
        fns.forEach((f, i) => { const P = []; for (let x = 1; x <= N; x++) P.push([x, f(x)]); for (const part of H.lineParts(P, 0, ymax)) s.append(svg('path', { d: part.map(([x, y], k) => (k ? 'L' : 'M') + (30 + (x - 1) / Math.max(1, N - 1) * (W - 40)).toFixed(1) + ' ' + (Hh - 20 - y / ymax * (Hh - 30)).toFixed(1)).join(' '), class: 'it-bigo-l c' + i })); }); // num-ok: draw
        const hb = H.chartLegend(s, W, Hh, orders.map((o, i) => ({ label: o[0], cls: 'it-bigo-l c' + i })));
        s.setAttribute('viewBox', `0 0 ${W} ${hb}`); s.setAttribute('height', String(hb));
        return { ans: TF('t.o-n-steps.463c99', 'O(n²): {0} steps', 'O(n²)：{0} 回', rows[4][1]), sub: '(' + rows[4][2] + ')', blocks: [table([TC('growth', 't.order.1d7577', 'Order', 'オーダー'), TC('count', 't.steps.cdde4f', 'Steps', '回数'), T('t.time.6c82e6', 'Time', '時間')], rows), el('div', { class: 'it-tw' }, s)],
          answer: 'n = ' + v.n + ': ' + rows.map((r) => r[0] + ' ' + r[2]).join('; '), table: { head: [TC('growth', 't.order.1d7577', 'Order', 'オーダー'), TC('count', 't.steps.cdde4f', 'Steps', '回数'), T('t.time.6c82e6', 'Time', '時間')], rows, title: 'n = ' + v.n } };
      } },
    { k: 'knap', label: T('t.knapsack-dp.b92046', 'Knapsack (DP)', 'ナップサック（DP）'),
      fields: [['it', T('t.items-weight-value-one-a.4dbf79', 'Items: weight value (one per line)', '品物：重さ 価値（1 行に 1 つ）'), '3 40\n4 50\n2 15\n5 65', { multi: true, rows: 4, keys: 'list' }], ['c', T('t.capacity.45bd90', 'Capacity', '容量'), '7', { mode: 'numeric', keys: 'count' }]],
      ex: [[T('t.4-items-7.36a47a', '4 items, capacity 7', '4 品、容量 7'), { it: '3 40\n4 50\n2 15\n5 65', c: '7' }], [T('t.greedy-fails.12db11', 'Greedy fails', '貪欲法では失敗'), { it: '1 1\n5 10\n6 11\n7 12', c: '11' }]],
      hint: T('t.dp-i-c-the-best-value-with.88135d', 'dp[i][c]: the best value with the first i items and capacity c = max(dp[i−1][c], dp[i−1][c − wᵢ] + vᵢ). The table is filled row by row; the items taken are found by going back. (Each item at most once: 0-1 knapsack.)', 'dp[i][c]：最初の i 個の品物・容量 c での最大の価値 = max(dp[i−1][c], dp[i−1][c − wᵢ] + vᵢ)。表を 1 行ずつ埋め、逆にたどって選んだ品物を求めます（各品物は 1 回まで：0-1 ナップサック）。'),
      input: (v) => H.oneLine(v.it) + ' / ' + v.c,
      compute: async (v) => {
        const items = knapItems(v.it);
        if (!items.length) return null;
        const cap = countIn(v.c, T('t.capacity.45bd90', 'Capacity', '容量'), { min: 0, max: 2000 });
        const W = inWhole(items.map((x) => x.v)), r = knapsack(items.map((x, i) => ({ w: x.w, v: W.w[i] })), cap);
        const showCols = cap <= 30;
        const head = [T('t.item.ecdda5', 'Item', '品物')].concat(showCols ? Array.from({ length: cap + 1 }, (x, c) => String(c)) : [String(cap)]);
        const rows = r.dp.map((row, i) => ({ cells: [i ? '#' + i + ' (' + items[i - 1].w + ', ' + fmtN(items[i - 1].v) + ')' : '—'].concat(showCols ? row.map((x) => fmtN(W.back(x))) : [fmtN(W.back(row[cap]))]), cls: r.take.indexOf(i - 1) >= 0 ? 'it-one' : '' }));
        const w = r.take.reduce((s, i) => s + items[i].w, 0);
        return { val: H.valueFor(W.back(r.best)), ans: TF('t.best-value.78f6a1', 'Best value {0}', '最大の価値 {0}', fmtN(W.back(r.best))), sub: TF('t.items-weight.630bd1', '(items {0}, weight {1})', '（品物 {0}、重さ {1}）', r.take.map((i) => '#' + (i + 1)).join(' ') || '—', w), blocks: [table(head, rows)], answer: 'knapsack ' + cap + ': ' + W.back(r.best) + ' (' + r.take.map((i) => i + 1).join(',') + ')' };
      } },
    { k: 'lcs', label: T('t.lcs-dp.5e235d', 'LCS (DP)', 'LCS（DP）'),
      fields: [['a', 'A', 'TOKYO2026', { keys: 'latin' }], ['b', 'B', 'KYOTO2025', { keys: 'latin' }]],
      ex: [['TOKYO2026 / KYOTO2025', { a: 'TOKYO2026', b: 'KYOTO2025' }], ['ACGTAC / CAGTTC', { a: 'ACGTAC', b: 'CAGTTC' }], ['ねこがすき / こねこすき', { a: 'ねこがすき', b: 'こねこすき' }]],
      hint: T('t.the-longest-common.dba130', 'The longest common subsequence (not necessarily side by side): dp[i][j] = dp[i−1][j−1] + 1 when the letters are equal, else max(dp[i−1][j], dp[i][j−1]). Going back from the corner gives one LCS (there may be others of the same length).', '最長共通部分列（隣り合っていなくてよい）：文字が同じなら dp[i][j] = dp[i−1][j−1] + 1、違えば max(dp[i−1][j], dp[i][j−1])。右下からさかのぼると LCS が 1 つ得られます（同じ長さの別のものもありえます）。'),
      input: (v) => v.a + ' / ' + v.b,
      compute: async (v) => {
        if (!String(v.a) || !String(v.b)) return null;
        if (Array.from(v.a).length > 200 || Array.from(v.b).length > 200) throw SetErr('t.up-to-letters.c4379a', 'Up to {0} letters', '{0} 文字までです', 200);
        const r = lcs(v.a, v.b);
        const small = r.A2.length <= 20 && r.B2.length <= 20;
        const blocks = [];
        if (small) blocks.push(table([''].concat(['ε'], r.B2), r.dp.map((row, i) => [i ? r.A2[i - 1] : 'ε'].concat(row.map((x, j) => (r.path.has(i + ',' + j) ? { text: String(x), class: 'it-bad' } : String(x)))))));
        return { ans: r.s ? '“' + r.s + '”' : T('t.none.3c6b18', '(none)', '（なし）'), sub: TF('t.length.22921f', '(length {0})', '（長さ {0}）', r.s.length), blocks, answer: 'LCS(' + v.a + ', ' + v.b + ') = ' + r.s, copy: r.s };
      } },
    { k: 'greedy', label: T('t.greedy.9858db', 'Greedy', '貪欲法'),
      fields: [['c', T('t.coins.2bef47', 'Coins', '硬貨'), '1 5 10 50 100 500', { keys: 'list' }], ['x', T('t.amount.43dc85', 'Amount', '金額'), '863', { mode: 'numeric', keys: 'count' }]],
      ex: [[T('t.yen-863.6ac5be', 'Yen: 863', '円：863'), { c: '1 5 10 50 100 500', x: '863' }], [T('t.greedy-fails-1-4-6-8.a0b3f5', 'Greedy fails: 1 4 6, 8', '貪欲法の失敗：1 4 6、8'), { c: '1 4 6', x: '8' }]],
      hint: T('t.greedy-take-the-largest-coin.365150', 'Greedy: take the largest coin that fits, again and again. It is the best for yen and euro coins, but not for every set (1, 4, 6 for 8: greedy 6 + 1 + 1, best 4 + 4). The best is found by dynamic programming.', '貪欲法：入る最大の硬貨を繰り返し使います。円やユーロの硬貨では最適ですが、どの組でもそうとは限りません（1・4・6 で 8：貪欲は 6 + 1 + 1、最適は 4 + 4）。最適は動的計画法で求めます。'),
      input: (v) => v.x + ' (' + v.c + ')',
      compute: async (v) => {
        const coins = H.numList(v.c, T('t.coins.2bef47', 'Coins', '硬貨'), 30).map((x) => { if (!Number.isInteger(x) || x < 1) throw SetErr('t.coins-whole-numbers-from-1.421bee', 'Coins: whole numbers from 1', '硬貨は 1 以上の整数です'); return x; }).sort((a, b) => b - a);
        if (!coins.length || !String(v.x).trim()) return null;
        const amt = countIn(v.x, T('t.amount.43dc85', 'Amount', '金額'), { min: 0, max: 100000 });
        const g = []; let rest = amt; for (const c of coins) while (rest >= c) { g.push(c); rest -= c; }
        const best = coinDP(coins.slice().sort((a, b) => a - b), amt);
        const cnt = (a) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return Array.from(m.entries()).map(([c, k]) => c + ' × ' + k).join(', '); };
        const rows = [[T('t.greedy.9858db', 'Greedy', '貪欲法'), rest ? T('t.cannot-pay.b80ffe', 'cannot pay', '払えない') : String(g.length), rest ? '—' : cnt(g)], [T('t.best-dp.140e57', 'Best (DP)', '最適（DP）'), best ? String(best.length) : T('t.cannot-pay.b80ffe', 'cannot pay', '払えない'), best ? cnt(best) : '—']];
        const same = best && !rest && best.length === g.length;
        // (AL-3: an amount that cannot be made with the coins, 4 of 3 and 5, was "greedy 1", and "Greedy is not the best here")
        return { ans: rest ? T('t.greedy.9858db', 'Greedy', '貪欲法') + ': ' + T('t.cannot-pay.b80ffe', 'cannot pay', '払えない') : TF('t.coins-greedy.894951', '{0} coins (greedy)', '{0} 枚（貪欲法）', g.length), sub: best ? TF('t.best.03d68a', '(best {0})', '（最適 {0}）', best.length) : '', note: !best ? T('t.best-dp.140e57', 'Best (DP)', '最適（DP）') + ': ' + T('t.cannot-pay.b80ffe', 'cannot pay', '払えない') : same ? T('t.greedy-is-the-best-here.20857e', 'Greedy is the best here', 'ここでは貪欲法が最適') : T('t.greedy-is-not-the-best-here.96de53', 'Greedy is not the best here', 'ここでは貪欲法は最適ではありません'), blocks: [table([TC('method', 't.way.1b4a70', 'Method', '方法'), T('t.coins.2bef47', 'Coins', '枚数'), T('t.which.343e80', 'Breakdown', '内訳')], rows)], answer: amt + ': greedy ' + (rest ? '—' : g.length) + ', best ' + (best ? best.length : '—') };
      } },
    { k: 'mst', label: T('t.minimum-spanning-tree.c0342f', 'Minimum spanning tree', '最小全域木'),
      fields: [['g', T('t.edges-with-weights-one-a.0264f1', 'Edges with weights (one per line)', '重みつきの辺（1 行に 1 本）'), 'A - B 4\nA - C 2\nB - C 1\nB - D 5\nC - D 8\nC - E 10\nD - E 2\nD - F 6\nE - F 3', { multi: true, rows: 5, keys: 'graph' }], ['w', T('t.method.883069', 'Method', '方法'), 'kruskal', { pick: [['kruskal', T('t.kruskal.0780ff', 'Kruskal', 'クラスカル法')], ['prim', T('t.prim.c4a698', 'Prim', 'プリム法')]] }]],
      ex: [[T('t.6-towns.746ea7', '6 towns', '6 つの町'), { g: 'A - B 4\nA - C 2\nB - C 1\nB - D 5\nC - D 8\nC - E 10\nD - E 2\nD - F 6\nE - F 3' }], [T('t.office-network.0cd53f', 'Office network', '事務所の回線'), { g: '本社 - 支店1 12\n本社 - 支店2 9\n支店1 - 支店2 4\n支店2 - 倉庫 7\n支店1 - 倉庫 15' }]],
      hint: T('t.kruskal-the-edges-from-the.7037d5', 'Kruskal: the edges from the lightest; an edge is taken unless it closes a cycle. Prim: from one vertex, always the lightest edge to a new vertex. Both give a tree of the least total weight (the same total). The graph can also be seen in “Graph theory”.', 'クラスカル法：軽い辺から順に、閉路にならなければ採用。プリム法：1 つの頂点から、新しい頂点へ行く一番軽い辺を繰り返し採用。どちらも重みの合計が最小の木になります（合計は同じ）。グラフは「グラフ理論」でも見られます。'),
      input: (v) => H.oneLine(v.g),
      compute: async (v) => {
        const G = Q._.graph.graphParse(v.g);
        if (!G) return null;
        if (G.dir) throw SetErr('t.a-spanning-tree-needs.7fa955', 'A spanning tree needs undirected edges (A - B)', '全域木には向きのない辺（A - B）が必要です');
        const { G: Gw, back } = wholeGraph(G), r = v.w === 'prim' ? prim(Gw) : kruskal(Gw), total = fmtN(back(r.total));
        const ed = (i) => G.V[G.E[i].u] + ' – ' + G.V[G.E[i].v] + ' (' + fmtN(G.E[i].w) + ')';
        const rows = v.w === 'prim' ? r.rows.map((x, k) => [String(k + 1), ed(x.e), TF('t.add.a7cc5a', 'add {0}', '{0} を加える', G.V[x.add])]) : r.rows.map((x, k) => ({ cells: [String(k + 1), ed(x.e), x.ok ? '✓ ' + T('t.taken.13ed36', 'taken', '採用') : '✗ ' + T('t.a-cycle.2d83c6', 'a cycle', '閉路になる')], cls: x.ok ? 'it-one' : 'it-bad-r' }));
        const other = v.w === 'prim' ? kruskal(Gw) : prim(Gw);
        return { val: H.valueFor(total), ans: TF('t.total-weight.ec9c36', 'Total weight {0}', '重みの合計 {0}', total), sub: TF('t.edges.368dab', '({0} edges)', '（辺 {0} 本）', r.used.length), note: [r.spanning ? '' : T('t.the-graph-is-not-connected-a.3c0a9a', 'The graph is not connected: a spanning forest', 'グラフがつながっていないので全域森になります ').trim(), back(other.total) === back(r.total) ? TF('t.the-other-method-gives-the.c880ad', 'The other method gives the same total ({0})', 'もう一方の方法でも合計は同じ（{0}）', total) : ''].filter(Boolean).join(' · '),
          blocks: [table(['#', T('t.edge.8440b9', 'Edge', '辺'), T('t.action.97c89a', 'Action', '動作')], rows), block(T('t.edges-of-the-tree.989a5b', 'Edges of the tree', '木の辺'), el('div', { class: 'it-note', text: r.used.map(ed).join('; ') })), el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.graph-theory.cfb9a1', 'Graph theory', 'グラフ理論') + ' ›' }, () => Q.open('graph', { state: { text: v.g } }, H.A())))],
          answer: (v.w === 'prim' ? 'Prim' : 'Kruskal') + ': ' + back(r.total) + ' (' + r.used.map(ed).join(', ') + ')' };
      } },
    { k: 'bf', label: 'Bellman–Ford',
      fields: [['g', T('t.directed-edges-with-weights.ff0e28', 'Directed edges with weights', '向きと重みのある辺'), 'S → A 4\nS → B 5\nA → C -3\nB → A -2\nC → D 4\nB → D 6', { multi: true, rows: 5, keys: 'graph' }], ['s', TC('place', 't.start.952f37', 'Start', '出発点'), 'S', { keys: 'word' }]],
      ex: [[T('t.negative-weights.f010a1', 'Negative weights', '負の重み'), { g: 'S → A 4\nS → B 5\nA → C -3\nB → A -2\nC → D 4\nB → D 6', s: 'S' }], [T('t.a-negative-cycle.1a9b4d', 'A negative cycle', '負の閉路'), { g: 'S → A 1\nA → B 2\nB → C -4\nC → A 1\nC → D 3', s: 'S' }]],
      hint: T('t.every-edge-is-relaxed-again.4ff3d1', 'Every edge is relaxed again and again (at most n − 1 rounds): d(v) = min(d(v), d(u) + w). It works with negative weights (Dijkstra does not). If a round still improves a distance after n − 1 rounds, there is a negative cycle and no shortest path.', 'すべての辺を繰り返し緩和します（最大 n − 1 回）：d(v) = min(d(v), d(u) + w)。負の重みでも使えます（ダイクストラ法は使えない）。n − 1 回のあとでもまだ短くなるなら、負の閉路があり最短経路はありません。'),
      input: (v) => H.oneLine(v.g) + ' from ' + v.s,
      compute: async (v) => {
        const G = Q._.graph.graphParse(v.g);
        if (!G) return null;
        const s = G.V.indexOf(String(v.s).trim());
        if (s < 0) throw SetErr('t.is-not-a-vertex.e3b924', '{0} is not a vertex', '{0} は頂点ではありません', v.s);
        const { G: Gw, back } = wholeGraph(G), r = bellman(Gw, s);
        const f = (x) => (x === Infinity ? '∞' : fmtN(back(x)));
        const rows = r.rounds.map((d, k) => [String(k)].concat(d.map(f)));
        return { ans: r.neg ? T('t.a-negative-cycle-no-shortest.f94a2f', 'A negative cycle: no shortest paths', '負の閉路あり：最短経路はありません') : G.V.map((x, i) => x + ' ' + f(r.d[i])).join(', '), sub: r.neg ? '' : TF('t.from-rounds.494fe1', '(from {0}, {1} rounds)', '（{0} から、{1} 回）', G.V[s], r.rounds.length - 1),
          blocks: [table([T('t.round.ec7b59', 'Round', '回')].concat(G.V), rows)], answer: 'Bellman–Ford ' + G.V[s] + ': ' + (r.neg ? 'negative cycle' : G.V.map((x, i) => x + '=' + f(r.d[i])).join(' ')) };
      } }
  ].concat(Q._.trace ? [Q._.trace.mode()] : []); // ((2.0.0) the trace table of the pseudo-language of the FE exam: it-trace.js)
  // (fib: the tree of calls as a binary tree for binTree)
  function toBin(t) { return { v: t.v, l: t.kids[0] ? toBin(t.kids[0]) : null, r: t.kids[1] ? toBin(t.kids[1]) : null }; }
  Q.add('algo', (arg) => H.modeTool('algo', T('t.algorithms-and-data.d28558', 'Algorithms and data structures', 'アルゴリズムとデータ構造'), MODES(), arg));
})();
