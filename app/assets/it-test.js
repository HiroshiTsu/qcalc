'use strict';
/* QCalc 2.0.0 (group 3, item 24) — test design: equivalence classes and boundary values on a number line, decision tables checked for
 * contradictions and missing combinations (and simplified), pairwise (all pairs, or triples) with constraints, every pair checked, and the
 * coverage of a decision (decision, condition, condition/decision, MC/DC, multiple condition) with the smallest sets found by search.
 * State transition tests are in the sequential machines tool. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, show, showN, numIn, realIn } = H;
  const LG = Q._.logic;
  // a decision with its conditions as names, or written as in a program ((2.6.0, D-278) x > 5 && y < 3, age >= 18, 0 < x ≤ 10): each comparison is one condition, with its text as its name
  function decision(src) {
    const one = '(?:[\\p{L}_][\\p{L}\\p{N}_.]*|[−-]?\\d+(?:[.,]\\d+)?)', sign = '(?:<=|>=|==|!=|[<>≤≥≦≧≠])', said = [];
    const text = String(src).replace(new RegExp(one + '(?:\\s*' + sign + '\\s*' + one + ')+', 'gu'), (m) => { const t = m.replace(new RegExp('\\s*(' + sign + ')\\s*', 'gu'), ' $1 '); if (said.indexOf(t) < 0) said.push(t); return ' cmp_' + said.indexOf(t) + '_ '; });
    const name = (n) => { if (!n || typeof n !== 'object') return; if (n.op === 'v') { const k = /^cmp_(\d+)_$/.exec(n.v); if (k && said[k[1]]) n.v = said[k[1]]; } name(n.a); name(n.b); };
    const tree = LG.logTree(text);
    name(tree);
    return tree;
  }
  Q._.testd = Q._.testd || {};
  const S0 = (x, d) => showN(x, d || 6).replace(/^≈ /, '');
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const DW = 320, txtW = (t, fs) => H.txtW(t, fs);
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  const linkBtn = (label, f) => el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: label + ' ›' }, f));
  const openTool = (id, st) => Q.open(id, { state: st }, H.A());

  // ------------------------------------------------------------ equivalence classes and boundary values
  // numbers as whole multiples of the last place of the step, 0.01 → 123.45 is 12345n. ((2.2.1, NG-704) BigInt: the edge 9007199254740993 had the neighbours of ...992)
  function stepOf(t) {
    const s = numIn(String(t || '1').trim() || '1', T('t.step.dc416e', 'Step', '刻み'));
    const m = /^(\d*)(?:\.(\d+))?$/.exec(s);
    if (!m || !/[1-9]/.test(s)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', T('t.step.dc416e', 'Step', '刻み'));
    const dec = (m[2] || '').length;
    return { dec, st: BigInt(m[1] + (m[2] || '')) };
  }
  // such a number as a decimal with the places of the step ("0.10")
  function stepText(k, P) { const s = String(k < 0n ? -k : k).padStart(P.dec + 1, '0'), at = s.length - P.dec; return (k < 0n ? '-' : '') + s.slice(0, at) + (P.dec ? '.' + s.slice(at) : ''); }
  // a class line: "adult 18..64", "18-64", "18〜64 adult", "−5 .. 5"
  function classLine(l, i, P) {
    const s = String(l).replace(/[〜～]/g, '..').replace(/\s+to\s+/i, '..');
    const num = '([−-]?\\d[\\d.,]*)';
    const m = new RegExp('^(.*?)\\s*' + num + '\\s*(?:\\.\\.|–|—|-(?=\\s*[−-]?\\d)|\\s-\\s)\\s*' + num + '\\s*(.*)$').exec(s.trim());
    if (!m) throw SetErr('t.line-a-name-and-a-range.514a28', 'Line {0}: a name and a range (adult 18..64)', '{0} 行目：名前と範囲（大人 18..64）', i + 1);
    const v = (x) => { const r = H.FR.rIn(x.replace('−', '-'), TC('values', 't.range.a16c5b', 'Range', '範囲')), n = r.n * 10n ** BigInt(P.dec), k = n / r.d; if (n % r.d !== 0n) throw SetErr('t.line-is-not-a-multiple-of.f50cec', 'Line {0}: {1} is not a multiple of the step', '{0} 行目：{1} は刻みの倍数ではありません', i + 1, x); return k; };
    const a = v(m[2]), b = v(m[3]), name = (m[1] + ' ' + m[4]).trim() || '#' + (i + 1);
    if (a > b) throw SetErr('t.line-the-range-goes-from-the.dd20cf', 'Line {0}: the range goes from the smaller number', '{0} 行目：範囲は小さい数から書きます', i + 1);
    return { name, a, b, valid: true };
  }

  // ------------------------------------------------------------ decision tables
  const YN = (c) => (/^[yt1○◯✓+]$/i.test(c) ? 1 : /^[nf0×✗x]$/i.test(c) ? 0 : /^[-–—*_・]$/.test(c) ? -1 : null);
  const ynS = (v) => (v === 1 ? 'Y' : v === 0 ? 'N' : '—');
  // rules with the same action that differ in one place merged into "—" (as far as it goes)
  function dtMerge(rules) {
    let cur = rules.map((r) => ({ v: r.v.slice(), act: r.act }));
    // ((2.2.1, DT-1) until nothing merges, each merge a rule fewer: after 20 merges it stopped, and 32 rules of one action stayed 12)
    for (;;) {
      let done = false;
      outer: for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) {
        const a = cur[i], b = cur[j];
        if (a.act !== b.act) continue;
        let diff = -1, n = 0;
        for (let k = 0; k < a.v.length; k++) if (a.v[k] !== b.v[k]) { n++; diff = k; }
        if (n === 1 && a.v[diff] !== -1 && b.v[diff] !== -1) { a.v[diff] = -1; cur.splice(j, 1); done = true; break outer; }
        if (n === 0) { cur.splice(j, 1); done = true; break outer; }
      }
      if (!done) break;
    }
    // a rule inside another of the same action
    cur = cur.filter((r, i) => !cur.some((o, j) => j !== i && o.act === r.act && o.v.every((x, k) => x === -1 || x === r.v[k]) && (o.v.some((x, k) => x !== r.v[k]) || j < i)));
    return cur;
  }

  // ------------------------------------------------------------ pairwise: a small random number generator so the same input gives the same tests
  function rng(seed) { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function combos(n, t) { const out = []; const go = (s, acc) => { if (acc.length === t) { out.push(acc.slice()); return; } for (let i = s; i < n; i++) { acc.push(i); go(i + 1, acc); acc.pop(); } }; go(0, []); return out; }
  // constraints: lines "OS=Windows -> Browser!=Safari" or "not OS=Windows & Browser=Safari"
  function consParse(text, P) {
    const out = [];
    for (const [i, l] of H.lines(text, 50).entries()) {
      const s = l.replace(/[→⇒]/g, '->').replace(/[∧＆]/g, '&').trim();
      const lit = (x) => { const m = /^\s*(.+?)\s*(!=|≠|=)\s*(.+?)\s*$/.exec(x); if (!m) throw SetErr('t.constraint-as-os-windows.1371d6', 'Constraint {0}: as OS=Windows -> Browser!=Safari', '制約 {0}：OS=Windows -> Browser!=Safari のように', i + 1); const pi = P.findIndex((p) => p.name.toLowerCase() === m[1].toLowerCase()); if (pi < 0) throw SetErr('t.constraint-no-parameter.71bab2', 'Constraint {0}: no parameter “{1}”', '制約 {0}：パラメータ「{1}」がありません', i + 1, m[1]); const vi = P[pi].vals.findIndex((v) => v.toLowerCase() === m[3].toLowerCase()); if (vi < 0) throw SetErr('t.constraint-has-no-value.dda1f8', 'Constraint {0}: {1} has no value “{2}”', '制約 {0}：{1} に値「{2}」がありません', i + 1, P[pi].name, m[3]); return { p: pi, v: vi, eq: m[2] === '=' }; };
      const m = /^(.*?)\s*->\s*(.*)$/.exec(s);
      if (m) { const ifs = m[1].split('&').map(lit), th = m[2].split('&').map(lit); out.push({ bad: (t) => ifs.every((c) => (t[c.p] === c.v) === c.eq) && !th.every((c) => t[c.p] === undefined || (t[c.p] === c.v) === c.eq), part: (t) => ifs.every((c) => t[c.p] !== undefined && (t[c.p] === c.v) === c.eq) && th.some((c) => t[c.p] !== undefined && (t[c.p] === c.v) !== c.eq) }); continue; }
      const n = /^(?:not|nicht|no|non|não|bukan|ない|否)\s+(.*)$/i.exec(s);
      if (n) { const ls = n[1].split('&').map(lit); out.push({ bad: (t) => ls.every((c) => (t[c.p] === c.v) === c.eq), part: (t) => ls.every((c) => t[c.p] !== undefined && (t[c.p] === c.v) === c.eq) }); continue; }
      throw SetErr('t.constraint-as-os-windows.1371d6', 'Constraint {0}: as OS=Windows -> Browser!=Safari', '制約 {0}：OS=Windows -> Browser!=Safari のように', i + 1);
    }
    return out;
  }

  // ------------------------------------------------------------ coverage of a decision
  function covOf(rows, idx, n) {
    const sel = idx.map((i) => rows[i]);
    const dec = new Set(sel.map((r) => r.y)).size === 2;
    const cond = Array.from({ length: n }, (_, k) => new Set(sel.map((r) => r.b[k])).size === 2);
    // MC/DC (unique cause): two chosen rows that differ only in condition k and give different outcomes
    const mc = Array.from({ length: n }, (_, k) => { for (const a of sel) for (const b of sel) if (a.m < b.m && (a.m ^ b.m) === (1 << (n - 1 - k)) && a.y !== b.y) return [a.m, b.m]; return null; });
    return { dec, cond: cond.every(Boolean), condK: cond, mc, mcAll: mc.every(Boolean), multi: sel.length && new Set(sel.map((r) => r.m)).size === rows.length };
  }
  // the smallest set meeting a test (exhaustive up to a size; returns null when too many to try)
  function smallest(rowsN, ok, kmax, budget) {
    let tried = 0;
    for (let k = 1; k <= kmax; k++) {
      const pick = [];
      let found = null;
      const go = (s) => {
        if (found || tried > budget) return;
        if (pick.length === k) { tried++; if (ok(pick)) found = pick.slice(); return; }
        for (let i = s; i < rowsN; i++) { pick.push(i); go(i + 1); pick.pop(); if (found) return; }
      };
      go(0);
      if (found) return found;
      if (tried > budget) return null;
    }
    return null;
  }

  Object.assign(Q._.testd, { classLine, stepOf, stepText, dtMerge, consParse, covOf, smallest });

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'ep', label: T('t.equivalence-classes.9c7dfe', 'Equivalence classes, boundaries', '同値分割・境界値'),
      fields: [['name', T('t.input-item.a808f1', 'Input item', '入力項目'), T('t.age.ff9f1f', 'Age', '年齢'), { keys: 'words' }], ['cls', T('t.valid-classes-a-name-and-a.183939', 'Valid classes: a name and a range, one per line', '有効なクラス：名前と範囲（1 行に 1 つ）'), T('t.child-0-12-youth-13-17-adult.b5989c', 'child 0..12\nyouth 13..17\nadult 18..64\nsenior 65..120', '子ども 0..12\n中高生 13..17\n大人 18..64\nシニア 65..120'), { multi: true, rows: 4, keys: 'named' }],
        ['step', T('t.step-1-for-whole-numbers-0.7d34ab', 'Step (1 for whole numbers, 0.01 for money)', '刻み（整数は 1、金額は 0.01）'), '1', { keys: 'dec' }], ['bva', T('t.boundary-values.31a8ea', 'Boundary values', '境界値'), '2', { pick: [['2', T('t.2-a-boundary.9c6b9a', '2 per boundary', '境界ごとに 2 つ')], ['3', T('t.3-a-boundary.83829e', '3 per boundary', '境界ごとに 3 つ')]] }]],
      ex: [[T('t.ticket-prices-by-age.e0bffe', 'Ticket prices by age', '年齢で料金'), { name: T('t.age.ff9f1f', 'Age', '年齢'), cls: T('t.child-0-12-youth-13-17-adult.b5989c', 'child 0..12\nyouth 13..17\nadult 18..64\nsenior 65..120', '子ども 0..12\n中高生 13..17\n大人 18..64\nシニア 65..120'), step: '1', bva: '2' }],
        [T('t.money-with-a-gap.83154e', 'Money with a gap', '金額（すき間あり）'), { name: T('t.amount.43dc85', 'Amount', '金額'), cls: T('t.small-0-01-999-99-large-1000.27d3e8', 'small 0.01..999.99\nlarge 1000.00..50000.00\nspecial 60000.00..99999.99', '少額 0.01..999.99\n高額 1000.00..50000.00\n特別 60000.00..99999.99'), step: '0.01', bva: '3' }],
        [T('t.password-length.61107f', 'Password length', 'パスワードの長さ'), { name: T('t.length.3bade3', 'Length', '文字数'), cls: '8..64', step: '1', bva: '3' }]],
      hint: T('t.equivalence-partitioning.19b7e5', 'Equivalence partitioning: values that the program treats alike form a class; one representative of each valid and each invalid class is enough. Boundary value analysis: errors gather at the edges, so test each edge and its neighbor (2 values: the edge and the value just outside; 3 values: also the value just inside). Gaps between the classes and the values below and above them are invalid; so are values that are not numbers or not on the step.', '同値分割：プログラムが同じように扱う値の集まりがクラスです。有効・無効のクラスごとに代表値 1 つで足ります。境界値分析：誤りは端に集まるので、端とその隣を試します（2 値：端とすぐ外、3 値：すぐ内側も）。クラスの間のすき間、その下と上の値は無効。数でない値、刻みに乗らない値も無効です。'),
      input: (v) => v.name + ': ' + H.oneLine(v.cls),
      compute: async (v) => {
        if (!opt(v.cls)) return null;
        const P = stepOf(v.step), s = P.st;
        const C = H.lines(v.cls, 30).map((l, i) => classLine(l, i, P)).sort((x, y) => (x.a < y.a ? -1 : x.a > y.a ? 1 : 0));
        for (let i = 1; i < C.length; i++) if (C[i].a <= C[i - 1].b) throw SetErr('t.the-classes-and-overlap.0add98', 'The classes “{0}” and “{1}” overlap', 'クラス「{0}」と「{1}」が重なっています', C[i - 1].name, C[i].name);
        const fmt = (k) => A.groupText(A.toDisplay(stepText(k, P))).replace(/-/g, '−');
        // all the classes on the line: invalid below, the valid ones with the gaps between, invalid above
        const all = [{ name: T('t.too-small.c63e3e', 'too small', '小さすぎ'), a: -Infinity, b: C[0].a - s, valid: false }];
        C.forEach((c, i) => { if (i && c.a > C[i - 1].b + s) all.push({ name: T('t.gap.81bf01', 'gap', 'すき間'), a: C[i - 1].b + s, b: c.a - s, valid: false }); all.push(c); });
        all.push({ name: T('t.too-large.0a0105', 'too large', '大きすぎ'), a: C[C.length - 1].b + s, b: Infinity, valid: false });
        const clsOf = (x) => all.findIndex((c) => x >= c.a && x <= c.b);
        // the test values: a representative of each class, and at each edge between classes 2 or 3 values
        const vals = new Map();
        const add = (x, why) => { if (!vals.has(x)) vals.set(x, []); if (!vals.get(x).includes(why)) vals.get(x).push(why); };
        all.forEach((c) => {
          const mid = (n, d) => (n >= 0n ? n / d : -((-n + d - 1n) / d)), rep = c.a === -Infinity ? c.b - 4n * s : c.b === Infinity ? c.a + 4n * s : mid(c.a + c.b + s, 2n * s) * s;
          add(rep >= c.a && rep <= c.b ? rep : c.a, T('t.representative.8a4a18', 'representative', '代表値')); // (a class that no multiple of the step is in: its first value)
        });
        const edges = [];
        for (let i = 1; i < all.length; i++) edges.push(all[i].a);  // the first value of each class after the first
        for (const e of edges) {
          add(e - s, T('t.boundary.2db8c2', 'boundary', '境界')); add(e, T('t.boundary.2db8c2', 'boundary', '境界'));
          if (v.bva === '3') { add(e - 2n * s, T('t.boundary.2db8c2', 'boundary', '境界')); add(e + s, T('t.boundary.2db8c2', 'boundary', '境界')); }
        }
        // ((2.2.1, fix/random-walk-221, RW-17) with a step wider than a class (7, ages 13 to 17) an edge less the step is in no class: left out; the tool showed nothing, an error
        const list = Array.from(vals.keys()).filter((x) => clsOf(x) >= 0).sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
        const head = ['#', v.name || T('t.value.8dce17', 'Value', '値'), TC('kind', 't.class.41ff35', 'Class', 'クラス'), T('t.valid.a4aefa', 'Valid', '有効'), T('t.why.21e2ca', 'Why', '理由')];
        const rows = list.map((x, i) => { const k = clsOf(x), c = all[k]; return { x, k, cells: [String(i + 1), fmt(x), c.name, c.valid ? '✓' : '✗', vals.get(x).join(LJ())] }; });
        const extra = [[T('t.not-a-number.8e1c89', 'not a number', '数でない'), '“abc”, “”'], [T('t.not-on-the-step.b2411b', 'not on the step', '刻みに乗らない'), fmt(C[0].a) + (P.dec ? '5' : '.5')]];
        const steps = all.map((c) => (c.valid ? '✓ ' : '✗ ') + c.name + ': ' + (c.a === -Infinity ? '… ' + fmt(c.b) : c.b === Infinity ? fmt(c.a) + ' …' : fmt(c.a) + ' – ' + fmt(c.b)));
        // the number line: each class a part of the same width (the open ends shorter), the edges marked, the test values as dots
        const parts = all.length, PL = 8, PR = DW - 8, wEnd = 34, wMid = (PR - PL - 2 * wEnd) / Math.max(1, parts - 2);
        const segX = []; let x0 = PL;
        all.forEach((c, i) => { const w = i === 0 || i === parts - 1 ? wEnd : wMid; segX.push([x0, x0 + w]); x0 += w; });
        const by = (n, d) => H.FR.num(H.FR.R(n, d)), pos = (x) => { const k = clsOf(x), c = all[k], [l, r] = segX[k]; if (c.a === -Infinity) return r - 6 - Math.min(3, by(c.b - x, s)) * 7; if (c.b === Infinity) return l + 6 + Math.min(3, by(x - c.a, s)) * 7; return c.b === c.a ? (l + r) / 2 : l + 6 + by(x - c.a, c.b - c.a) * (r - l - 12); };
        const base = 58, sv = svg('svg', { viewBox: `0 0 ${DW} 120`, width: DW, height: 120, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.number-line-of-the-classes.bcea6b', 'Number line of the classes', 'クラスの数直線') });
        all.forEach((c, i) => {
          const [l, r] = segX[i], g = svg('g', { 'data-lk': 'k' + i, tabindex: '0' }, svg('title', {}, c.name));
          g.append(svg('rect', { x: l + 0.5, y: base - 12, width: r - l - 1, height: 24, rx: 3, class: 'it-td-seg ' + (c.valid ? 'ok' : 'ng') }));
          g.append(svg('text', { x: (l + r) / 2, y: base + 4, 'text-anchor': 'middle', class: 'it-td-segt' }, String(i + 1)));
          sv.append(g);
        });
        // edge values above, alternating rows so they do not run into each other
        let lastX = -99, row = 0, two = false;
        for (const e of edges) {
          const k = clsOf(e), xx = segX[k][0], t = fmt(e);
          row = xx - lastX < txtW(t, 10) + 4 ? 1 - row : 0; lastX = xx; two = two || row === 1;
          sv.append(svg('line', { x1: xx, x2: xx, y1: base - 14, y2: base + 14, class: 'it-td-edge' }), svg('text', { x: Math.max(PL + txtW(t, 10) / 2, Math.min(PR - txtW(t, 10) / 2, xx)), y: row ? base - 30 : base - 18, 'text-anchor': 'middle', class: 'it-ch-t' }, t));
        }
        rows.forEach((r, i) => { const g = svg('g', { 'data-lk': 'v' + i, tabindex: '0' }, svg('title', {}, r.cells[1] + ' — ' + r.cells[2])); g.append(svg('circle', { cx: pos(r.x), cy: base + 22 + (i % 2) * 7, r: 3.2, class: 'it-td-dot ' + (all[r.k].valid ? 'ok' : 'ng') })); sv.append(g); });
        sv.append(svg('text', { x: PL, y: 112, class: 'it-ch-t' }, T('t.a-test-value-valid-invalid.a4cbd5', '● a test value · ✓ valid, ✗ invalid', '● テストする値・✓ 有効、✗ 無効')));
        // ((2.6.0, SCREENS 16) in the picture the numbers of the classes, under it their names in full with what each holds: "小さ…" said nothing)
        const names = el('ol', { class: 'it-td-names' }, ...all.map((c, i) => el('li', { class: c.valid ? 'ok' : 'ng', 'data-lk': 'k' + i, tabindex: '0', text: steps[i].slice(2) + (c.valid ? ' ✓' : ' ✗') })));
        if (!two) { sv.setAttribute('viewBox', `0 22 ${DW} 98`); sv.setAttribute('height', 98); } // (no second row of values: no empty room over the picture)
        const ans = TF('t.test-values-classes.0a91f0', '{0} test values: {1} classes, {2} boundaries', 'テストする値 {0} 個：クラス {1} 個、境界 {2} か所', list.length, all.length, edges.length);
        return { ans, sub: TF('t.valid-invalid-classes.4a0fdb', '({0} valid, {1} invalid classes)', '（有効 {0}、無効 {1} クラス）', all.filter((c) => c.valid).length, all.filter((c) => !c.valid).length), steps,
          note: TF('t.also-invalid.1a50d3', 'Also invalid: {0}', 'ほかにも無効：{0}', extra.map((e) => e[0] + ' (' + e[1] + ')').join(LJ())),
          blocks: [el('div', { class: 'it-tw' }, sv), names, table(head, rows.map((r, i) => ({ cells: r.cells, attrs: { 'data-lk': 'v' + i, tabindex: '0' }, cls: all[r.k].valid ? '' : 'it-bad-r' })))],
          answer: v.name + ': ' + list.map(fmt).join(LJ()), table: { head, rows: rows.map((r) => r.cells), title: T('t.equivalence-classes.9c7dfe', 'Equivalence classes, boundaries', '同値分割・境界値') } };
      } },
    { k: 'dt', label: T('t.decision-table.09bd2b', 'Decision table', 'デシジョンテーブル'),
      fields: [['c', T('t.conditions-one-a-line.057899', 'Conditions, one per line', '条件（1 行に 1 つ）'), T('t.member-coupon-total-5000.136837', 'Member\nCoupon\nTotal ≥ 5000', '会員\nクーポンあり\n合計 5000 以上'), { multi: true, rows: 3, keys: 'named' }],
        ['r', T('t.rules-y-n-or-for-each.87c128', 'Rules: Y, N or — for each condition, then the action', 'ルール：条件ごとに Y・N・—、続けて動作'), T('t.y-y-y-20-off-y-n-y-10-off-y.f7591e', 'Y Y Y: 20% off\nY N Y: 10% off\nY - N: 5% off\nN Y -: 5% off\nN N Y: free delivery', 'Y Y Y: 20% 引き\nY N Y: 10% 引き\nY - N: 5% 引き\nN Y -: 5% 引き\nN N Y: 送料無料'), { multi: true, rows: 5, keys: 'named' }]],
      ex: [[T('t.shop-discounts.b07247', 'Shop discounts', '店の割引'), { c: T('t.member-coupon-total-5000.136837', 'Member\nCoupon\nTotal ≥ 5000', '会員\nクーポンあり\n合計 5000 以上'), r: T('t.y-y-y-20-off-y-n-y-10-off-y.f7591e', 'Y Y Y: 20% off\nY N Y: 10% off\nY - N: 5% off\nN Y -: 5% off\nN N Y: free delivery', 'Y Y Y: 20% 引き\nY N Y: 10% 引き\nY - N: 5% 引き\nN Y -: 5% 引き\nN N Y: 送料無料') }],
        [T('t.a-contradiction.13f099', 'A contradiction', '矛盾あり'), { c: T('t.logged-in-admin.c15cc1', 'Logged in\nAdmin', 'ログイン済み\n管理者'), r: T('t.y-y-admin-page-y-home-n.0fda43', 'Y Y: admin page\nY -: home\nN -: login page', 'Y Y: 管理画面\nY -: ホーム\nN -: ログイン画面') }],
        [T('t.to-simplify.af9d1b', 'To simplify', '簡単にする'), { c: 'A\nB\nC', r: 'Y Y Y: X\nY Y N: X\nY N Y: Y\nY N N: Y\nN Y Y: Z\nN Y N: Z\nN N Y: Z\nN N N: Z' }]],
      hint: T('t.each-rule-is-a-column-y-true.1fd28e', 'Each rule is a column: Y (true), N (false) or — (either) for each condition, and the action. Every one of the 2ⁿ combinations must be met by a rule (else it is missing), and the rules that meet the same combination must give the same action (else they contradict). Rules with the same action that differ in one condition can be joined with —. Up to 10 conditions.', 'ルールは 1 列：条件ごとに Y（真）・N（偽）・—（どちらでも）と、動作。2ⁿ 通りの組合せは、どれかのルールに当てはまる必要があり（なければ抜け）、同じ組合せに当てはまるルールは同じ動作でなければなりません（違えば矛盾）。動作が同じで条件 1 つだけ違うルールは — でまとめられます。条件は 10 個まで。'),
      input: (v) => H.oneLine(v.c) + ' | ' + H.oneLine(v.r),
      compute: async (v) => {
        const conds = H.lines(v.c, 10), RL = H.lines(v.r, 64);
        if (!conds.length || !RL.length) return null;
        const n = conds.length;
        const rules = RL.map((l, i) => {
          const m = /^(.*?)\s*(?::|→|->|=>|：)\s*(.*)$/.exec(l);
          if (!m) throw SetErr('t.rule-the-values-then-and-the.3db3a4', 'Rule {0}: the values, then “:” and the action', 'ルール {0}：値のあとに「:」と動作', i + 1);
          const cells = m[1].replace(/[,;|]/g, ' ').trim().split(/\s+/).flatMap((c) => (c.length > 1 && Array.from(c).every((x) => YN(x) !== null) ? Array.from(c) : [c]));
          const vv = cells.map(YN);
          if (vv.length !== n || vv.some((x) => x === null)) throw SetErr('t.rule-values-of-y-n-or.c167c7', 'Rule {0}: {1} values of Y, N or —', 'ルール {0}：Y・N・— を {1} 個', i + 1, n);
          return { v: vv, act: m[2].trim() || '—', i };
        });
        const N = 1 << n, match = [];
        const fits = (r, m) => r.v.every((x, k) => x === -1 || x === (m >> (n - 1 - k) & 1));
        for (let m = 0; m < N; m++) match.push(rules.filter((r) => fits(r, m)));
        const missing = [], clash = [];
        for (let m = 0; m < N; m++) { const ms = match[m]; if (!ms.length) missing.push(m); else if (new Set(ms.map((r) => r.act)).size > 1) clash.push(m); }
        const combo = (m) => conds.map((c, k) => ynS(m >> (n - 1 - k) & 1)).join(' ');
        // the table as in the exams: conditions as rows, rules as columns, the actions below
        const head = [T('t.condition.2f4979', 'Condition', '条件')].concat(rules.map((r, i) => 'R' + (i + 1)));
        const rows = conds.map((c, k) => [c].concat(rules.map((r) => ynS(r.v[k]))));
        const acts = Array.from(new Set(rules.map((r) => r.act)));
        acts.forEach((a) => rows.push({ cells: ['→ ' + a].concat(rules.map((r) => (r.act === a ? '✓' : ''))), cls: 'it-zrow' }));
        const merged = dtMerge(rules);
        const mhead = [T('t.condition.2f4979', 'Condition', '条件')].concat(merged.map((r, i) => 'R' + (i + 1)));
        const mrows = conds.map((c, k) => [c].concat(merged.map((r) => ynS(r.v[k])))).concat([[T('t.action.97c89a', 'Action', '動作')].concat(merged.map((r) => r.act))]);
        // a strip of the 2ⁿ combinations, each coloured by its action (missing grey, contradiction red)
        const cols = Math.min(N, N <= 16 ? N : 32), rws = Math.ceil(N / cols), cw = Math.min(18, (DW - 16) / cols), ch = Math.min(18, cw);
        const Hh = 22 + rws * (ch + 2) + 40;
        const sv = svg('svg', { viewBox: `0 0 ${DW} ${Hh}`, width: DW, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.every-combination.4a43df', 'Every combination', 'すべての組合せ') });
        sv.append(svg('text', { x: 8, y: 13, class: 'it-ch-t' }, TF('t.all-combinations-first.0cbce4', 'All {0} combinations (first condition the highest bit)', '全 {0} 通り（最初の条件が最上位ビット）', N)));
        for (let m = 0; m < N; m++) {
          const ms = match[m], st = !ms.length ? 'miss' : clash.includes(m) ? 'clash' : 'a' + (acts.indexOf(ms[0].act) % 6);
          const g = svg('g', { 'data-lk': ms.length ? 'r' + ms[0].i : 'none', tabindex: '0' }, svg('title', {}, combo(m) + ' → ' + (ms.length ? Array.from(new Set(ms.map((r) => r.act))).join(' / ') : T('t.missing.5a013c', 'missing', '抜け'))));
          g.append(svg('rect', { x: 8 + (m % cols) * cw, y: 20 + Math.floor(m / cols) * (ch + 2), width: cw - 2, height: ch, rx: 2, class: 'it-td-c ' + st }));
          sv.append(g);
        }
        let lx = 8, ly = Hh - 20;
        const leg = acts.map((a, i) => ['a' + (i % 6), a]).concat(missing.length ? [['miss', T('t.missing.5a013c', 'missing', '抜け')]] : [], clash.length ? [['clash', T('t.contradiction.7c0f68', 'contradiction', '矛盾')]] : []);
        for (const [c, t] of leg) { const ls = H.wrapT(t, DW - 36, (x) => txtW(x, 10)), w = 16 + Math.max(...ls.map((x) => txtW(x, 10))) + 10; if (lx + w > DW - 4 && lx > 8) { lx = 8; ly += 14; } sv.append(svg('rect', { x: lx, y: ly - 9, width: 11, height: 10, rx: 2, class: 'it-td-c ' + c }), ...ls.map((x, j) => svg('text', { x: lx + 15, y: ly + 13 * j, class: 'it-ch-t' }, x))); ly += 13 * (ls.length - 1); lx += ls.length > 1 ? DW : w; }
        if (ly + 8 > Hh) { sv.setAttribute('viewBox', `0 0 ${DW} ${ly + 8}`); sv.setAttribute('height', ly + 8); }
        const notes = [];
        if (missing.length) notes.push(TF('t.missing.e0d2de', 'Missing ({0}): {1}', '抜け（{0}）：{1}', missing.length, missing.slice(0, 8).map(combo).join(LJ()) + (missing.length > 8 ? ' …' : '')));
        if (clash.length) notes.push(TF('t.contradictions.138e7c', 'Contradictions ({0}): {1}', '矛盾（{0}）：{1}', clash.length, clash.slice(0, 6).map((m) => combo(m) + ' → ' + Array.from(new Set(match[m].map((r) => 'R' + (r.i + 1) + ' ' + r.act))).join(' / ')).join(LJ())));
        const steps = [TF('t.conditions-2-combinations.f861d0', '{0} conditions → 2^{0} = {1} combinations', '条件 {0} 個 → 2^{0} = {1} 通り', n, N), TF('t.each-rule-with-k-meets-2-k.c5b550', 'Each rule with k “—” meets 2^k of them', '「—」が k 個のルールは 2^k 通りに当てはまる')]
          .concat(rules.slice(0, 10).map((r, i) => { const k = r.v.filter((x) => x === -1).length; return 'R' + (i + 1) + ': ' + r.v.map(ynS).join(' ') + ' → 2^' + k + ' = ' + (1 << k); }));
        const ok = !missing.length && !clash.length;
        const ans = ok ? T('t.complete-no-contradictions.b8116c', 'Complete, no contradictions', '抜けも矛盾もありません') : TF('t.missing-contradictory.543a01', '{0} missing, {1} contradictory', '抜け {0}、矛盾 {1}', missing.length, clash.length);
        const blocks = [table(head, rows), el('div', { class: 'it-tw' }, sv)];
        if (merged.length < rules.length) blocks.push(block(TF('t.simplified-rules.353b06', 'Simplified: {0} rules', '簡単にすると {0} ルール', merged.length), table(mhead, mrows)));
        return { ans, sub: TF('t.rules-combinations.50f551', '({0} rules, {1} combinations)', '（ルール {0}、{1} 通り）', rules.length, N), note: notes.join(' · '), steps, blocks,
          answer: ans + (notes.length ? '; ' + notes.join('; ') : ''), table: { head, rows: rows.map((r) => r.cells || r), title: T('t.decision-table.09bd2b', 'Decision table', 'デシジョンテーブル') } };
      } },
    { k: 'pw', label: T('t.pairwise.25b6ab', 'Pairwise', 'ペアワイズ'),
      fields: [['p', T('t.parameters-a-name-then-its.83ee68', 'Parameters: a name, then its values, one per line', 'パラメータ：名前と値（1 行に 1 つ）'), 'OS: Windows, macOS, Linux\nBrowser: Chrome, Firefox, Safari, Edge\nLanguage: ja, en, de\nLogin: password, passkey', { multi: true, rows: 4, keys: 'named' }],
        ['c', T('t.constraints-optional-one-a.47d82f', 'Constraints (optional), one per line', '制約（省略可、1 行に 1 つ）'), 'Browser=Safari -> OS=macOS', { multi: true, rows: 2, keys: 'named' }], ['t', T('t.strength.24d3e4', 'Strength', '強さ'), '2', { pick: [['2', T('t.pairs.4076d0', 'Pairs', '2 因子間')], ['3', T('t.triples.fad185', 'Triples', '3 因子間')]] }]],
      ex: [[T('t.web-app.2c4693', 'Web app', 'Web アプリ'), { p: 'OS: Windows, macOS, Linux\nBrowser: Chrome, Firefox, Safari, Edge\nLanguage: ja, en, de\nLogin: password, passkey', c: 'Browser=Safari -> OS=macOS', t: '2' }],
        [T('t.printer-settings.84f574', 'Printer settings', 'プリンターの設定'), { p: T('t.paper-a4-a3-b5-letter-colour.ed4646', 'Paper: A4, A3, B5, Letter\nColor: color, mono\nSides: one, two\nQuality: draft, normal, best\nTray: 1, 2, manual', '用紙: A4, A3, B5, Letter\n色: カラー, モノクロ\n面: 片面, 両面\n品質: 下書き, 標準, 高品質\nトレイ: 1, 2, 手差し'), c: T('t.not-paper-a3-tray-manual.54c833', 'not Paper=A3 & Tray=manual', 'not 用紙=A3 & トレイ=手差し'), t: '2' }],
        [T('t.triples.fad185', 'Triples', '3 因子間'), { p: 'A: 1, 2, 3\nB: 1, 2, 3\nC: 1, 2, 3\nD: 1, 2, 3', c: '', t: '3' }]],
      hint: T('t.most-faults-come-from-one.42a5be', 'Most faults come from one value or from two values together. A pairwise set puts every pair of values of any two parameters in at least one test: far fewer tests than all the combinations. Constraints remove combinations that cannot happen (A -> B: when A, then B; not A & B: never both). The set is built greedily (the same input gives the same tests) and every pair (or triple) is checked.', '不具合の多くは、1 つの値か 2 つの値の組合せで起きます。ペアワイズでは、どの 2 つのパラメータの値の組も少なくとも 1 回は現れるようにします。全組合せよりずっと少ないテストで済みます。制約は起こりえない組合せを除きます（A -> B：A なら B、not A & B：両方は起きない）。テストは貪欲法で作り（同じ入力なら同じテスト）、すべての組（3 因子間なら 3 つ組）を確かめます。'),
      input: (v) => H.oneLine(v.p),
      compute: async (v, ctx) => {
        const L = H.lines(v.p, 20);
        if (L.length < 2) return null;
        const P = L.map((l, i) => { const m = /^(.+?)\s*[:：=]\s*(.+)$/.exec(l); if (!m) throw SetErr('t.line-a-name-and-the-values.11f2a7', 'Line {0}: a name, “:” and the values', '{0} 行目：名前、「:」、値', i + 1); const vals = m[2].split(/\s*[,、;]\s*/).filter(Boolean); if (vals.length < 1 || vals.length > 20) throw SetErr('t.line-1-to-20-values.b8d911', 'Line {0}: 1 to 20 values', '{0} 行目：値は 1〜20 個です', i + 1); return { name: m[1].trim(), vals }; });
        const t = Math.min(Number(v.t) || 2, P.length);
        const cons = opt(v.c) ? consParse(v.c, P) : [];
        const okFull = (tc) => !cons.some((c) => c.bad(tc));
        const okPart = (tc) => !cons.some((c) => c.part(tc));
        // every t-tuple of values that can happen
        const groups = combos(P.length, t), need = new Map();
        let total = 0;
        for (const gi of groups) {
          const sizes = gi.map((p) => P[p].vals.length), cnt = sizes.reduce((a, b) => a * b, 1);
          total += cnt; if (total > 300000) throw SetErr('t.too-many-combinations-to.495539', 'Too many combinations to cover ({0}); fewer parameters or values', '覆う組合せが多すぎます（{0}）。パラメータか値を減らしてください', '> 300,000');
          for (let k = 0; k < cnt; k++) { let r = k; const vs = []; for (let j = sizes.length - 1; j >= 0; j--) { vs.unshift(r % sizes[j]); r = Math.floor(r / sizes[j]); } const tc = {}; gi.forEach((p, j) => { tc[p] = vs[j]; }); if (okPart(tc)) need.set(gi.join(',') + ':' + vs.join(','), { gi, vs }); }
        }
        const key = (gi, tc) => gi.join(',') + ':' + gi.map((p) => tc[p]).join(',');
        const left = new Set(need.keys()), tests = [], R = rng(12345);
        const gain = (tc) => { let g = 0; for (const gi of groups) if (gi.every((p) => tc[p] !== undefined) && left.has(key(gi, tc))) g++; return g; };
        let guard = 0;
        while (left.size && guard++ < 5000) {
          if (ctx && ctx.stale && ctx.stale()) return null;
          // a few candidates: start from an uncovered tuple, fill the other parameters one by one with the value that covers most
          let best = null, bestG = -1;
          const starts = Array.from(left).slice(0, 1).concat(Array.from({ length: 24 }, () => Array.from(left)[Math.floor(R() * left.size)]));
          for (const sk of starts) {
            const { gi, vs } = need.get(sk), tc = {};
            gi.forEach((p, j) => { tc[p] = vs[j]; });
            const order = P.map((_, i) => i).filter((i) => tc[i] === undefined).sort(() => R() - 0.5);
            for (const p of order) {
              let bv = -1, bg = -1;
              for (let x = 0; x < P[p].vals.length; x++) { tc[p] = x; if (!okPart(tc)) continue; const g = gain(tc); if (g > bg) { bg = g; bv = x; } }
              if (bv < 0) { bv = 0; }
              tc[p] = bv;
            }
            if (!okFull(tc)) continue;
            const g = gain(tc);
            if (g > bestG) { bestG = g; best = Object.assign({}, tc); }
          }
          if (!best || bestG <= 0) {
            // a tuple that no full test can hold under the constraints: drop it and say so
            const sk = Array.from(left)[0]; left.delete(sk); continue;
          }
          for (const gi of groups) left.delete(key(gi, best));
          tests.push(best);
        }
        // the check: every tuple that can happen in at least one test
        let covered = 0;
        for (const [k, { gi, vs }] of need) if (tests.some((tc) => gi.every((p, j) => tc[p] === vs[j]))) covered++;
        const all = P.reduce((a, p) => a * p.vals.length, 1);
        const head = ['#'].concat(P.map((p) => p.name));
        const rows = tests.map((tc, i) => [String(i + 1)].concat(P.map((p, j) => p.vals[tc[j]])));
        const what = t === 2 ? T('t.pairs.5e0327', 'pairs', '組') : T('t.triples.2e80fe', 'triples', '3 つ組');
        const ans = TF('t.tests-instead-of.bef680', '{0} tests instead of {1}', '{1} 通りの代わりに {0} テスト', tests.length, show(String(all), false));
        const notes = [covered === need.size ? TF('t.every-one-of-the-is-in-a.5f4148', 'Every one of the {0} {1} is in a test ✓', '{0} 個の{1}はすべてどれかのテストに入っています ✓', show(String(need.size), false), what) : TF('t.of-could-not-be-put-in-a.5bbc57', '{0} of {1} {2} could not be put in a test (constraints)', '{1} 個の{2}のうち {0} 個は制約でテストに入れられません', need.size - covered, need.size, what)];
        if (cons.length) notes.push(TF('t.constraints-kept-in-every.6e5d5b', 'Constraints kept in every test: {0}', 'すべてのテストで守った制約：{0}', cons.length));
        // a bar: the tests against all the combinations (log scale when far apart)
        const sv = svg('svg', { viewBox: `0 0 ${DW} 70`, width: DW, height: 70, class: 'it-chart it-mgd', role: 'img', 'aria-label': ans });
        const lg = all > 50 * tests.length, W2 = DW - 16, wt = lg ? W2 * Math.log10(tests.length + 1) / Math.log10(all + 1) : W2 * tests.length / all;
        sv.append(svg('rect', { x: 8, y: 14, width: W2, height: 14, rx: 3, class: 'it-pr-free' }), svg('rect', { x: 8, y: 14, width: Math.max(2, wt), height: 14, rx: 3, class: 'it-mgd-b1 sel' }),
          svg('text', { x: 8, y: 44, class: 'it-ch-t' }, TF('t.tests.3b2ceb', '{0} tests', '{0} テスト', tests.length)), svg('text', { x: DW - 8, y: 44, 'text-anchor': 'end', class: 'it-ch-t' }, TF('t.all.529092', 'all: {0}', '全組合せ：{0}', show(String(all), false))),
          svg('text', { x: 8, y: 62, class: 'it-ch-t' }, lg ? T('t.the-length-on-a-log-scale.a8b003', '(the length on a log scale)', '（長さは対数目盛）') : ''));
        const steps = [TF('t.parameters-combinations-in.860719', '{0} parameters, {1} combinations in total', 'パラメータ {0} 個、全組合せ {1} 通り', P.length, show(String(all), false)), TF('t.to-cover-the-parameters.f83dfb', '{0} {1} to cover (the parameters taken {2} at a time: {3} groups)', '覆う{1} {0} 個（パラメータを {2} 個ずつ：{3} 組）', show(String(need.size), false), what, t, groups.length),
          TF('t.lower-bound-the-two-largest.5b87d4', 'Lower bound: the two largest numbers of values multiplied = {0}', '下限：値の数の大きい 2 つの積 = {0}', P.map((p) => p.vals.length).sort((a, b) => b - a).slice(0, t).reduce((a, b) => a * b, 1))];
        return { ans, sub: '(' + S0(100 * (1 - tests.length / all), 3) + A.PCT + ' ' + T('t.fewer.276d53', 'fewer', '削減') + ')', note: notes.join(' · '), steps, blocks: [el('div', { class: 'it-tw' }, sv), table(head, rows)],
          answer: ans, table: { head, rows, title: T('t.pairwise.25b6ab', 'Pairwise', 'ペアワイズ') } };
      } },
    { k: 'cov', label: T('t.coverage-of-a-decision.c16d99', 'Coverage of a decision', '判定の網羅'),
      fields: [['e', T('t.the-decision-a-and-b-or-c-a.fe12b5', 'The decision (A and (B or C), A && !B …)', '判定の式（A and (B or C)、A && !B …）'), 'A and (B or C)', { keys: 'cond' }], ['t', T('t.tests-the-values-of-the.8122b9', 'Tests: the values of the conditions, one test per line (optional)', 'テスト：条件の値（1 行に 1 テスト、省略可）'), '1 1 0\n0 1 0\n1 0 0', { multi: true, rows: 3, keys: 'vals' }]],
      ex: [[T('t.three-conditions.3ceb32', 'Three conditions', '条件 3 つ'), { e: 'A and (B or C)', t: '1 1 0\n0 1 0\n1 0 0' }], [T('t.with-names.fbf433', 'With names', '名前で'), { e: 'logged_in && (admin || owner)', t: 'logged_in=1 admin=0 owner=1\nlogged_in=0 admin=1 owner=1' }], [T('t.four-conditions.8c8920', 'Four conditions', '条件 4 つ'), { e: '(A or B) and (C or not D)', t: '' }]],
      hint: T('t.statement-coverage-c0-runs.cf1ebf', 'Statement coverage (C0) runs every statement; decision (branch) coverage (C1) makes the decision both true and false; condition coverage (C2) makes each condition both true and false; condition/decision both; MC/DC shows that each condition alone changes the outcome (two tests differing only in it); multiple condition coverage runs all 2ⁿ combinations. The smallest sets are found by trying the combinations (up to 5 conditions; with 6, a small set is shown).', '命令網羅（C0）はすべての命令を通り、判定（分岐）網羅（C1）は判定を真と偽の両方に、条件網羅（C2）は各条件を真と偽の両方にします。判定条件網羅は両方。MC/DC は、各条件が単独で結果を変えることを示します（その条件だけが違う 2 テスト）。複数条件網羅は 2ⁿ 通りすべて。最小の組は組合せを試して探します（条件 5 個まで。6 個なら小さい組を示します）。'),
      input: (v) => v.e,
      compute: async (v) => {
        if (!opt(v.e)) return null;
        const tree = decision(v.e), vars = LG.logVars(tree), n = vars.length; // in the order written
        if (n < 1 || n > 6) throw SetErr('t.1-to-6-conditions-this-has.1f566d', '1 to 6 conditions (this has {0})', '条件は 1〜6 個です（この式は {0} 個）', n);
        const rows = [];
        for (let m = 0; m < 1 << n; m++) { const env = {}, b = []; vars.forEach((x, k) => { env[x] = m >> (n - 1 - k) & 1; b.push(env[x]); }); rows.push({ m, b, y: LG.logEval(tree, env) }); }
        if (new Set(rows.map((r) => r.y)).size < 2) throw SetErr('t.the-decision-is-always.40008c', 'The decision is always {0}: nothing to cover', '判定は常に {0} です（網羅するものがありません）', rows[0].y ? T('t.true.5ffe53', 'true', '真') : T('t.false.7cb6ef', 'false', '偽'));
        // the tests typed: "1 0 1", "101" or "A=1 B=0 C=1"
        const tests = opt(v.t) ? H.lines(v.t, 64).map((l, i) => {
          const named = /=/.test(l);
          let b;
          if (named) { b = vars.map((x) => { const m = new RegExp('(?:^|[\\s,;])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*=\\s*([01tfyn])', 'i').exec(l); if (!m) throw SetErr('t.test-the-value-of.0e0b1b', 'Test {0}: the value of {1}', 'テスト {0}：{1} の値', i + 1, x); return /[1ty]/i.test(m[1]) ? 1 : 0; }); }
          else { const c = l.replace(/[\s,;]/g, '').replace(/t/gi, '1').replace(/f/gi, '0'); if (!new RegExp('^[01]{' + n + '}$').test(c)) throw SetErr('t.test-values-of-0-or-1-in-the.e9b62e', 'Test {0}: {1} values of 0 or 1 (in the order {2})', 'テスト {0}：0 か 1 を {1} 個（{2} の順）', i + 1, n, vars.join(' ')); b = Array.from(c, Number); }
          return b.reduce((a, x) => a * 2 + x, 0);
        }) : [];
        const idx = Array.from(new Set(tests));
        const cv = covOf(rows, idx, n);
        const crit = [['dec', T('t.decision-c1.b265c4', 'Decision (C1)', '判定網羅（C1）')], ['cond', T('t.condition-c2.3ba880', 'Condition (C2)', '条件網羅（C2）')], ['cd', T('t.condition-decision.7d680d', 'Condition/decision', '判定条件網羅')], ['mc', 'MC/DC'], ['multi', T('t.multiple-condition.c147fd', 'Multiple condition', '複数条件網羅')]];
        const okBy = { dec: (c) => c.dec, cond: (c) => c.cond, cd: (c) => c.dec && c.cond, mc: (c) => c.mcAll, multi: (c) => c.multi };
        // the smallest sets by search (exhaustive up to 5 conditions)
        const budget = n <= 5 ? 3e6 : 2e5;
        const small = {};
        for (const [k] of crit) {
          if (k === 'multi') { small[k] = rows.map((r) => r.m); continue; }
          let s = smallest(rows.length, (pk) => okBy[k](covOf(rows, pk, n)), k === 'mc' ? 2 * n : 4, budget);
          if (!s && k === 'mc') { // greedy: add the row that completes most MC/DC pairs
            s = []; let c0 = covOf(rows, s, n);
            while (!c0.mcAll && s.length < rows.length) { let bi = -1, bs = -1; for (let i = 0; i < rows.length; i++) { if (s.includes(i)) continue; const c = covOf(rows, s.concat(i), n); const sc = c.mc.filter(Boolean).length * 10 + (c.dec ? 1 : 0); if (sc > bs) { bs = sc; bi = i; } } s.push(bi); c0 = covOf(rows, s, n); }
            small.mcGreedy = true;
          }
          small[k] = s;
        }
        const bits = (m) => Array.from({ length: n }, (_, k) => m >> (n - 1 - k) & 1).join(' ');
        const head = [T('t.criterion.5c8283', 'Criterion', '網羅基準'), T('t.your-tests.b63ef1', 'Your tests', 'このテスト'), T('t.smallest-set.d7453f', 'Smallest set', '最小の組')];
        const crows = crit.map(([k, name]) => [name, idx.length ? (okBy[k](cv) ? '✓' : '✗') : '—', (small[k] || []).length + ': ' + (small[k] || []).slice(0, 8).map((i) => bits(rows[i].m)).join(' | ') + ((small[k] || []).length > 8 ? ' …' : '') + (k === 'mc' && small.mcGreedy ? ' *' : '')]);
        // the truth table: the tests marked, the MC/DC pairs of the smallest set shown by condition
        const smc = small.mc || [];
        const pairs = covOf(rows, smc, n).mc;
        const thead = ['#'].concat(vars, [T('t.outcome.d3f061', 'Outcome', '結果'), T('t.test.640ab2', 'Test', 'テスト'), 'MC/DC']);
        const trows = rows.map((r) => ({ cells: [String(r.m)].concat(r.b.map(String), [r.y ? T('t.true.5ffe53', 'true', '真') : T('t.false.7cb6ef', 'false', '偽'), idx.includes(r.m) ? '●' : '', smc.includes(r.m) ? vars.filter((x, k) => pairs[k] && pairs[k].includes(r.m)).join(' ') : '']), cls: idx.includes(r.m) ? 'on' : '' }));
        const steps = [TF('t.conditions-2-rows.fd0b47', '{0} conditions: {1} → 2^{2} = {3} rows', '条件 {0} 個：{1} → 2^{2} = {3} 行', n, vars.join(', '), n, rows.length)];
        if (idx.length) {
          steps.push(TF('t.outcomes-of-the-tests.422dec', 'Outcomes of the tests: {0}', 'テストの結果：{0}', idx.map((m) => bits(m) + ' → ' + (rows[m].y ? 'T' : 'F')).join(LJ())));
          vars.forEach((x, k) => { const p = cv.mc[k]; steps.push(p ? TF('t.and-differ-only-in-and-in.549980', '{0}: {1} and {2} differ only in {0} and in the outcome ✓', '{0}：{1} と {2} は {0} と結果だけが違う ✓', x, bits(p[0]), bits(p[1])) : TF('t.no-pair-of-tests-shows-it.251a18', '{0}: no pair of tests shows it alone ✗', '{0}：単独の効果を示すテストの組がない ✗', x)); });
        }
        const notes = [];
        if (small.mcGreedy) notes.push(T('t.found-step-by-step-may-not.2106f6', '* found step by step, may not be the smallest', '* 1 つずつ足して見つけた組で、最小とは限りません'));
        const got = crit.filter(([k]) => idx.length && okBy[k](cv)).map(([, nm]) => nm);
        const ans = idx.length ? (got.length ? TF('t.your-tests-meet.48d99c', 'Your tests meet: {0}', 'このテストが満たす基準：{0}', got.join(LJ())) : T('t.your-tests-meet-none-of-the.8c7e46', 'Your tests meet none of the criteria', 'このテストはどの基準も満たしません')) : TF('t.mc-dc-needs-tests.8799bd', 'MC/DC needs {0} tests', 'MC/DC には {0} テスト', (small.mc || []).length);
        return { ans, sub: idx.length ? TF('t.mc-dc-tests-at-least.b9d74f', '(MC/DC: {0} tests at least)', '（MC/DC は最低 {0} テスト）', smc.length) : TF('t.decision-condition-all.37fcb8', '(decision {0}, condition {1}, all {2})', '（判定 {0}、条件 {1}、全部 {2}）', small.dec.length, small.cond.length, rows.length), note: notes.join(' · '), steps,
          blocks: [table(head, crows), table(thead, trows), linkBtn(T('t.the-truth-table-and-the.4f5414', 'The truth table and the circuit', '真理値表と回路'), () => openTool('logic', { ex: v.e }))],
          answer: ans, table: { head, rows: crows, title: T('t.coverage-of-a-decision.c16d99', 'Coverage of a decision', '判定の網羅') } };
      } }
  ];
  Q.add('testd', (arg) => H.modeTool('testd', T('t.test-design.7b32da', 'Test design', 'テスト設計'), MODES(), arg));
})();
