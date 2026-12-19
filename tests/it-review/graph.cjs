// QCalc 2.1.0 (fix/it-graph): the shortest paths of "Graph theory" (it.js), the reviews of ChatGPT of 12-13 (review 3, R3-05, R3-06 and
// R3-08), on the tool as shown (harness.cjs: the product's it.js opened by window.QIT.open in Chromium; the answer, the table of the
// distances, the weights in the picture, Copy as a table and the cycle shown in red are read from the page).
//   GS01 (R3-05) small weights: A → C 0.0000009, A → B 0.0000001, B → C 0.0000001 gives 0.0000002 by B (was 0 by A → C); the weights in
//        the picture, the arrays and Copy as a table as typed (not 1e−7); a cycle of −0.0000001 is negative
//   GS02 (R3-05) more digits than 9 kept exactly (0.0000000001 + 1 = 1.0000000001, was 1); weights that cannot be added exactly
//        (123456789012.123456789) refused with the reason, not rounded; whole weights up to 10¹² added exactly
//   GS03 (R3-06) a negative cycle that does not reach the end: the distance 5 (was "no shortest path"), the cycle said and shown, −∞ only
//        for the vertices it reaches; with C → T 1 no shortest path; the cycle made 0: distance 0; an end not reached from the start
//   GS04 (R3-06) two negative cycles, the one that reaches the end shown in red (the other one is found last by Bellman–Ford)
//   GS05 (R3-08) a CSV of edges with a negative weight: from,to,weight / no head / ; / tab / quotes / − / spaces / decimals; with the
//        decimal comma (German: A;B;-2,5); lines A - B and A - B 2 as before
//   GS06 3,000 graphs against Floyd–Warshall written here (three groups of 1,000: whole weights 1–9, weights 0.0000001–0.0000009, whole
//        weights −3 … 5; five vertices A B C D T, each other arc there with the chance 30 %, always A → T): "no shortest path" exactly
//        when a negative cycle reached from A reaches T, else the distance and a path of that length; the cycle in red negative and
//        reaching T (the same generator as check3.cjs of the review, for the same 3,000 graphs)
//   GS07 the new texts in the 8 languages with files (no text of the cases above missing in German, …), no page errors
//   GS08 (R3-06) 3,000 more graphs (directed and undirected, 2 to 8 vertices, weights −3 … 7, any start and end) against Floyd–Warshall:
//        the answer, every distance of the table of Bellman–Ford (−∞ for the vertices a negative cycle reaches, ∞ for those not reached),
//        the cycle in red negative and reaching the end
// Usage: node tests/it-review/graph.cjs   (QCALC_ASSETS=<another app/assets>: the same tests on another checkout)
const { start, counter } = require('./harness.cjs');

// in the page: the graph tool opened with a text, from s to t; what it shows
function show(T_, text, s, t, o) {
  o = o || {};
  const p = window.QIT.open('graph', { state: { text, s, t, k: '2', w: '' } }, T_.api);
  const b = p.body;
  const txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  // ((2.2.0, D-060【１】) tr and trf take the ID of the sentence first, as in it.js)
  const title = T_.api.trf('t.shortest-path-from-to.96b4f9', 'Shortest path from {0} to {1}', '{0} から {1} への最短経路', s, t), showText = T_.api.tr('t.show.d97d1e', 'Show', '見る');
  const sp = Array.from(b.querySelectorAll('section.it-block')).find((x) => txt(x.querySelector('h3.it-h')) === title);
  const r = { msg: txt(b.querySelector('.it-msg')), ans: sp ? txt(sp.querySelector('.it-ans-v')) : null, notes: sp ? Array.from(sp.querySelectorAll('.it-note, .it-msg')).map(txt) : [] };
  r.weights = Array.from(b.querySelectorAll('text.it-g-w')).map(txt);
  if (sp) {
    const rows = Array.from(sp.querySelectorAll('table tbody tr')).map((tr) => Array.from(tr.children).map(txt));
    r.dist = rows.length && rows[0].length === 2 ? Object.fromEntries(rows) : null;
  }
  if (o.red && sp) {
    // the button that shows the cycle: the edges in red
    const btn = Array.from(sp.querySelectorAll('button')).find((x) => txt(x) === showText);
    if (btn) { btn.click(); r.red = Array.from(b.querySelectorAll('path.it-g-e.red')).map((x) => Number(x.getAttribute('data-e'))); } else r.red = null;
  }
  if (o.copy && sp) {
    const c = Array.from(b.querySelectorAll('button')).find((x) => /^(Copy as a table|表としてコピー)/.test(txt(x)));
    T_.calls.length = 0;
    if (c) c.click();
    r.copied = (T_.calls.find((x) => x[0] === 'copy') || [])[1] || null;
    // the four representations: the text each one copies (the text that "Edit as this" puts in the field)
    const copyText = T_.api.tr('t.copy.af74f7', 'Copy', 'コピー');
    r.reps = Array.from(b.querySelectorAll('.it-rep')).map((x) => { T_.calls.length = 0; const c = Array.from(x.querySelectorAll('button')).find((y) => txt(y) === copyText); if (c) c.click(); return (T_.calls.find((y) => y[0] === 'copy') || [])[1] || null; });
    r.repCells = Array.from(b.querySelectorAll('.it-rep')).map((x) => txt(x));
    // "Edit as this" of the arrays (the form that keeps the names and the weights): the same shortest path again
    const editText = T_.api.tr('t.edit-as-this.cd601f', 'Edit as this', 'この形で直す');
    r.edited = [0].map((k) => {
      const box = b.querySelectorAll('.it-rep')[k], e = box && Array.from(box.querySelectorAll('button')).find((y) => txt(y) === editText);
      if (!e) return null;
      e.click();
      const sp2 = Array.from(b.querySelectorAll('section.it-block')).find((x) => txt(x.querySelector('h3.it-h')) === title);
      return sp2 ? txt(sp2.querySelector('.it-ans-v')) : txt(b.querySelector('.it-msg'));
    });
  }
  return r;
}

(async () => {
  const S = await start(), C = counter(), check = C.check;
  S.use(show);
  const ja = (text, s, t, o) => S.run('ja', false, show, text, s, t, o);
  try {
    // GS01
    const a1 = await ja('A -> C 0.0000009\nA -> B 0.0000001\nB -> C 0.0000001', 'A', 'C', { copy: true });
    const a10 = await ja('A -> C 0.000009\nA -> B 0.000001\nB -> C 0.000001', 'A', 'C');
    const a2 = await ja('A -> B -0.0000002\nB -> A 0.0000001', 'A', 'B');
    const a3 = await ja('A -> B -0.0000001\nB -> A 0.0000001\nA -> C 1', 'A', 'C');
    check('GS01', '(R3-05) 0.0000002 by B, not 0 by A → C; the picture, the table and the arrays as typed; −0.0000002 + 0.0000001 is a negative cycle, −0.0000001 + 0.0000001 is not',
      a1.ans === '距離 0.0000002：A → B → C' && a10.ans === '距離 0.000002：A → B → C' && a1.weights.join() === '0.0000009,0.0000001,0.0000001' &&
      a1.copied === 'from\tto\tweight\nA\tC\t0.0000009\nA\tB\t0.0000001\nB\tC\t0.0000001' && a1.reps[0] === 'from = [A, A, B]\nto = [C, B, C]\nweight = [0.0000009, 0.0000001, 0.0000001]' &&
      a1.reps[1] === '0 0.0000009 0.0000001\n0 0 0\n0 0.0000001 0' && a1.repCells[3].includes('A: C(0.0000009), B(0.0000001)') && a1.edited[0] === '距離 0.0000002：A → B → C' &&
      /最短経路はありません/.test(a2.ans) && a3.ans === '距離 1：A → C', { a1, a10: a10.ans, a2: a2.ans, a3: a3.ans });
    // GS02
    const b1 = await ja('A -> B 0.0000000001\nB -> C 1', 'A', 'C');
    const b2 = await ja('A -> B 123456789012.123456789\nB -> C 1', 'A', 'C');
    const b3 = await ja('A -> B 1000000000000\nB -> C 1000000000000\nC -> D 999999999999\nD -> E 0.001', 'A', 'E');
    const b4 = await ja('A -> B 0.1\nB -> C 0.2', 'A', 'C');
    check('GS02', '(R3-05) 10 decimals exact (1.0000000001); 123456789012.123456789 refused (not rounded); 2999999999999.001 exact; 0.1 + 0.2 = 0.3',
      b1.ans === '距離 1.0000000001：A → B → C' && !b2.ans && /重み/.test(b2.msg) && b3.ans === '距離 2999999999999.001：A → B → C → D → E' && b4.ans === '距離 0.3：A → B → C',
      { b1: b1.ans, b2: [b2.ans, b2.msg], b3: b3.ans, b4: b4.ans });
    // GS03
    const path = 'A -> T 5\nA -> B 1\nB -> C -2\nC -> B 1';
    const c1 = await ja(path, 'A', 'T', { red: true }), c2 = await ja(path + '\nC -> T 1', 'A', 'T'), c3 = await ja(path.replace('C -> B 1', 'C -> B 2') + '\nC -> T 1', 'A', 'T');
    const c4 = await ja('A -> B 1\nB -> C -2\nC -> B 1\nT -> A 1', 'A', 'T');
    const c5 = await ja('A - B -1\nA - T 5', 'A', 'T');
    check('GS03', '(R3-06) the cycle B ⇄ C does not reach T: distance 5, the cycle said and shown, B and C −∞, T 5; with C → T: none; the cycle 0: distance 0; T not reached; an undirected negative edge reaches T',
      c1.ans === '距離 5：A → T' && c1.notes.some((n) => /負の閉路/.test(n) && /T/.test(n)) && c1.dist && c1.dist.B === '−∞' && c1.dist.C === '−∞' && c1.dist.T === '5' && c1.dist.A === '0' &&
      Array.isArray(c1.red) && c1.red.slice().sort().join() === '2,3' &&
      /最短経路はありません/.test(c2.ans) && c3.ans === '距離 0：A → B → C → T' && c4.ans === 'T には A から行けません' && /最短経路はありません/.test(c5.ans),
      { c1, c2: c2.ans, c3: c3.ans, c4: c4.ans, c5: c5.ans });
    // GS04: the cycle C ⇄ D reaches T; X ⇄ Y (written last, so found last) does not
    const g4 = 'A -> C 1\nC -> D 1\nD -> C -5\nD -> T 1\nA -> X 1\nX -> Y -2\nY -> X 1';
    const d1 = await ja(g4, 'A', 'T', { red: true });
    check('GS04', '(R3-06) two negative cycles: the one that reaches T (C ⇄ D, edges 2 and 3) in red, not X ⇄ Y',
      /最短経路はありません/.test(d1.ans) && Array.isArray(d1.red) && d1.red.slice().sort().join() === '1,2', d1);
    // GS05
    const forms = { head: 'from,to,weight\nA,B,-2\nB,C,3', plain: 'A,B,-2\nB,C,3', semi: 'A;B;-2\nB;C;3', tab: 'A\tB\t-2\nB\tC\t3', quotes: '"A","B","-2"\n"B","C","3"',
      minus: 'A,B,−2\nB,C,3', spaces: 'A, B, -2\nB, C, 3', decimal: 'from,to,weight\nA,B,-2.5\nB,C,3', head2: '始点,終点,重み\nA,B,-2\nB,C,3' };
    const want = { decimal: '距離 0.5：A → B → C' };
    const got = {};
    for (const [k, t] of Object.entries(forms)) got[k] = (await ja(t, 'A', 'C')).ans;
    const de = (await S.run('de', true, show, 'from;to;weight\nA;B;-2,5\nB;C;3', 'A', 'C')).ans, de2 = (await S.run('de', true, show, 'A;B;-2,5\nB;C;3,25', 'A', 'C')).ans;
    const pos = (await ja('from,to,weight\nA,B,2\nB,C,3', 'A', 'C')).ans, und = (await ja('A - B 2\nB - C 3', 'A', 'C')).ans, und0 = (await ja('A - B\nB - C', 'A', 'C')).ans;
    const undNeg = (await ja('A - B -2\nB - C 3', 'A', 'C')).ans;
    check('GS05', '(R3-08) a CSV with −2: distance 1 in every form (a head, none, ;, tab, quotes, −, spaces), −2.5: 0.5; German A;B;-2,5: 0,5; positive CSV 5; A - B lines as before',
      Object.entries(got).every(([k, v]) => v === (want[k] || '距離 1：A → B → C')) && /^Entfernung 0,5:/.test(de) && /^Entfernung 0,75:/.test(de2) && pos === '距離 5：A → B → C' &&
      und === '距離 5：A → B → C' && und0 === '辺 2 本：A → B → C' && /最短経路はありません/.test(undNeg), { got, de, de2, pos, und, und0, undNeg });
    // GS06
    const M = await S.run('ja', false, (T_) => {
      const res = [];
      for (const group of ['positive', 'tiny', 'signed']) {
        let state = 20261213;
        const rnd = (n) => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return Math.floor(n * state / 4294967296); };
        const names = 'ABCDT', count = 1000, n = names.length;
        let mismatch = 0, bounded = 0, none = 0, falseAlarm = 0, miss = 0, badPath = 0, badRed = 0, redChecked = 0;
        const first = [];
        for (let id = 0; id < count; id++) {
          // integers (the tiny weights × 10⁷): the oracle exact
          const d = Array.from(names, (_, i) => Array.from(names, (_, j) => (i === j ? 0 : Infinity)));
          const w = Array.from(names, () => Array(n).fill(null));
          const input = [], arcs = [];
          for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v) {
            const present = rnd(100) < 30, value = 1 + rnd(9);
            if (!(u === 0 && v === n - 1) && !present) continue;
            const x = group === 'signed' ? value - 4 : value;
            d[u][v] = x; w[u][v] = x; arcs.push([u, v]);
            input.push(names[u] + ' -> ' + names[v] + ' ' + (group === 'tiny' ? '0.000000' + x : String(x)));
          }
          for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
          const unbounded = d.some((row, i) => d[0][i] < Infinity && row[i] < 0 && row[n - 1] < Infinity);
          const got = show(T_, input.join('\n'), 'A', 'T', { red: true });
          const saysNone = /最短経路はありません/.test(got.ans || '');
          if (unbounded) none++; else bounded++;
          if (saysNone && !unbounded) falseAlarm++;
          if (unbounded && !saysNone) miss++;
          const dec = (x) => (group === 'tiny' ? (x < 0 ? '−' : '') + '0.000000' + Math.abs(x) : String(x).replace('-', '−'));
          const want = unbounded ? null : '距離 ' + dec(d[0][n - 1]) + '：';
          let ok = saysNone === unbounded && (unbounded || (got.ans || '').startsWith(want));
          if (ok && !unbounded) {
            // the path: each step an edge, its weights adding up to the distance
            const vs = got.ans.slice(want.length).split(' → ').map((x) => names.indexOf(x));
            let sum = 0, good = vs[0] === 0 && vs[vs.length - 1] === n - 1;
            for (let i = 0; i + 1 < vs.length && good; i++) { if (w[vs[i]][vs[i + 1]] === null) good = false; else sum += w[vs[i]][vs[i + 1]]; }
            if (!good || sum !== d[0][n - 1]) { badPath++; ok = false; }
          }
          if (ok && unbounded) {
            // the cycle in red: negative, and T reached from it
            redChecked++;
            const es = got.red || [];
            const E = arcs; // (the edges in the order typed: e = the index)
            const sum = es.reduce((t, e) => t + w[E[e][0]][E[e][1]], 0);
            const vsOn = new Set(es.map((e) => E[e][0]));
            const closed = es.length > 0 && es.every((e) => es.some((f) => E[f][0] === E[e][1]));
            const reach = Array.from(vsOn).some((v) => d[v][n - 1] < Infinity);
            if (!(sum < 0 && closed && reach)) { badRed++; ok = false; }
          }
          if (!ok) { mismatch++; if (first.length < 3) first.push({ input: input.join('; '), unbounded, want, got: got.ans, red: got.red }); }
        }
        res.push({ group, count, bounded, none, mismatch, falseAlarm, miss, badPath, badRed, redChecked, first });
      }
      return res;
    });
    for (const r of M) check('GS06', '(R3-05, R3-06) 1,000 graphs (' + r.group + ') against Floyd–Warshall: the same answer, a path of that length, the red cycle negative and reaching T', r.mismatch === 0 && r.count === 1000, r);
    // GS08: more graphs, directed and undirected, 2 to 8 vertices, any start and end: the answer and every distance of the table
    const M8 = await S.run('ja', false, (T_) => {
      let state = 1213;
      const rnd = (n) => { state = (Math.imul(state, 1103515245) + 12345) >>> 0; return Math.floor(n * state / 4294967296); };
      let count = 0, bad = 0, tables = 0, reds = 0;
      const first = [];
      for (let id = 0; id < 3000; id++) {
        const n = 2 + rnd(7), dir = rnd(2) === 0, names = Array.from({ length: n }, (_, i) => 'V' + i);
        const d = names.map((_, i) => names.map((_, j) => (i === j ? 0 : Infinity))), lines = [], E = [];
        const m = rnd(2 * n + 1);
        for (let k = 0; k < m; k++) {
          const u = rnd(n), v = rnd(n), w = rnd(11) - 3;
          if (u === v) continue;
          lines.push(names[u] + (dir ? ' -> ' : ' - ') + names[v] + ' ' + w); E.push([u, v, w]);
          d[u][v] = Math.min(d[u][v], w); if (!dir) d[v][u] = Math.min(d[v][u], w);
        }
        if (!E.length) continue;
        // (every vertex named, so that the names are those of the input)
        for (const x of names) lines.push(x);
        for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
        const s = rnd(n), t = rnd(n);
        const inf = (v) => d.some((row, i) => d[s][i] < Infinity && row[i] < 0 && row[v] < Infinity);
        const got = show(T_, lines.join('\n'), names[s], names[t], { red: true });
        count++;
        const want = inf(t) ? 'none' : d[s][t] === Infinity ? names[t] + ' には ' + names[s] + ' から行けません' : '距離 ' + String(d[s][t]).replace('-', '−') + '：';
        let ok = want === 'none' ? /最短経路はありません/.test(got.ans || '') : (got.ans || '').startsWith(want);
        if (ok && want === 'none' && E.some((x) => x[2] < 0)) {
          // the red cycle: its edges (in the order typed) close, are negative and reach t
          reds++;
          const es = got.red || [], sum = es.reduce((a, e) => a + E[e][2], 0);
          if (!(es.length && sum < 0)) ok = false; // (an undirected edge is in red once: its two ways are the cycle)
          if (ok && !es.some((e) => d[E[e][0]][t] < Infinity || d[E[e][1]][t] < Infinity)) ok = false;
        }
        if (ok && got.dist) {
          tables++;
          for (let v = 0; v < n; v++) { const x = got.dist[names[v]], w = inf(v) ? '−∞' : d[s][v] === Infinity ? '∞' : String(d[s][v]).replace('-', '−'); if (x !== w) ok = false; }
        }
        if (!ok) { bad++; if (first.length < 3) first.push({ g: lines.join('; '), s: names[s], t: names[t], want, got: got.ans, dist: got.dist, red: got.red }); }
      }
      return { count, bad, tables, reds, first };
    });
    check('GS08', '(R3-06) ' + M8.count + ' more graphs (directed and undirected, 2–8 vertices, weights −3 … 7, any start and end) against Floyd–Warshall: the answer, every distance of the table (−∞ and ∞ too), the red cycle', M8.bad === 0 && M8.count > 2500 && M8.tables > 500, M8);
    // GS07
    for (const lang of ['de', 'es', 'fr', 'it', 'id', 'ko', 'pt-BR', 'zh-TW']) {
      for (const [t, s, e] of [[path, 'A', 'T'], [path + '\nC -> T 1', 'A', 'T'], ['A -> B 123456789012.123456789\nB -> C 1', 'A', 'C']]) await S.run(lang, lang !== 'ko' && lang !== 'zh-TW', show, t, s, e, { red: true });
    }
    const miss = await S.missing(), errs = await S.errors();
    const missed = Object.entries(miss).filter(([k, v]) => k !== 'ja.' && k !== 'en.' && v.length);
    check('GS07', 'the texts of these answers in the 8 languages with files (none missing); no page errors', !missed.length && !errs.length, { missed, errs });
  } finally { await S.close(); }
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
