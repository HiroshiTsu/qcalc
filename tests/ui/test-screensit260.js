// QCalc 2.6.0 (fix/screens-it-260, the review on pictures of 2027-01-02): the tables and the pictures of the tools of IT with long examples
// (the same as tests/ui/shots.cjs), at 360 px.
//   SC01 a table or a picture that goes sideways says so (how many columns, or that it goes on), and the words are right when it is moved
//   SC02 no column is half under a column that stays in sight, and the name of the row stays
//   SC03 no panel goes sideways itself (a long number in a note made one 905 px wide), in Japanese and in German at 200 %
//   SC04 graphs, PERT, automata, pushdown automata, Turing machines, Mealy machines: no word on another word, a vertex or another line
//   SC05 the heads of the arrows are of the same picture (they were lost when two tools were open)
//   SC06 Venn: every element and name off the lines of the circles, and in its own region
//   SC07 under an answer with a table two buttons; the others, by the same names, under the second
//   SC08 the bars of a sort: all 16 in the screen; with numbers of 6 digits "1–n / 16", and the step is in sight
//   SC09 linear programming: the best value has no letter that a product has
//   SC10 a sentence where symbols go: the error offers to count it as a text, and that works
//   SC11 the row of the step of an automaton is in sight; a number that is cut off says so over it
//   SC12 the classes of a test: numbers in the picture, their names in full under it
//   SC13 one more column: "1 more column" (the word after 1), in English and German
//   SC14 a column that stays in sight is one column: its head and all its cells (the conclusion of an argument stood over the cells of two other columns)
//   SC15 the words of every chart inside it and none on another; a curve that leaves it is not drawn along its edge
//   SC16 no cell breaks between ≈ and its number, and no name of a box runs under the box (Japanese, and German at 200 %)
//   SC17 exact: 18446744073709551615 B with all its digits; x = 0.15 in the third step of Euler; P(6.25) = 244.140625; the names of the rows and the last column of a parity block
//   SC--  no page errors
// Usage: node test-screensit260.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const { LONG } = require('./shots.cjs');
const BASE = ARGS.base(8787);
const of = (n) => LONG.find((x) => x[0] === n) || [n, n.split('-')[0], n.split('-')[1], null]; // (testd-ep: the mode ep of testd)
const click = (H, sel) => H.page.evaluate((q) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); (p.querySelector('.it-form:not([hidden])') || p).querySelector(q).click(); }, sel);
const home = async (H) => { for (let i = 0; i < 6 && await H.page.evaluate(() => window.qalcBack()); i++) await sleep(60); await sleep(120); };
async function show(H, name) {
  const [, tool, mode, v] = of(name);
  await H.page.evaluate(([id, st]) => window.QalcLearn.it(id, st ? { state: st } : undefined), [tool, mode === null ? v : null]);
  await H.page.waitForSelector('.panel.open .it-tool', { timeout: 9000 }); await sleep(500);
  if (mode) { await H.mode(mode); if (v) await H.set(v); }
  await sleep(700);
}
// every box of the panel in front that goes sideways: its mark, and what is under the columns that stay
const sideways = (page) => page.evaluate(async () => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), out = [];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const b of P.querySelectorAll('.tbl-wrap, .it-tw, .it-dia')) {
    if (b.matches('.it-dia') && b.style.overflowX !== 'auto') continue; // (fitted to the screen)
    if (!b.clientWidth || b.scrollWidth <= b.clientWidth + 2 || b.matches('.it-code, .it-mono')) continue;
    const row = b.querySelector('tr'), cells = row ? Array.from(row.cells) : [], X = () => b.getBoundingClientRect();
    const line = () => { const l = b.previousElementSibling; return l && l.matches('.side-line') && !l.hidden ? l.textContent : ''; };
    const half = () => { // a column of which a part only is under one that stays
      const fix = cells.filter((c) => { const g = getComputedStyle(c); return g.position === 'sticky' && b.classList.contains(g.right !== 'auto' ? 'side-at-r' : 'side-at-l') && g.right !== 'auto'; }), lim = fix.length ? fix[0].getBoundingClientRect().left : 0;
      return fix.length ? cells.filter((c) => !fix.includes(c)).filter((c) => { const r = c.getBoundingClientRect(); return r.left < lim - 2 && r.right > lim + 2; }).length : 0;
    };
    const name = cells.length ? cells.map((c) => c.textContent).slice(0, 3).join('|') : (b.firstElementChild && b.firstElementChild.getAttribute('aria-label')) || b.className;
    const q = { name, n: cells.length, at0: line(), half0: half(), from: b.scrollLeft }; // (as it is opened: at its left)
    b.scrollLeft = (b.scrollWidth - b.clientWidth) / 2; await wait(330); q.at1 = line(); q.half1 = half();
    b.scrollLeft = b.scrollWidth; await wait(330); q.at2 = line(); q.first = cells.length ? Math.round(cells[0].getBoundingClientRect().left - X().left) : null; q.key = b.classList.contains('side-key');
    b.scrollLeft = 0; out.push(q);
  }
  return out;
});
// what every screen of a tool has to keep: the column that stays, the words of the charts, the numbers of the cells, the names of the boxes
const kept = (page) => page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), F = P.querySelector('.it-form:not([hidden])') || P, out = { col: [], chart: [], cell: [], name: [], charts: 0 }, seen = (e) => e.getClientRects().length > 0;
  for (const t of F.querySelectorAll('table')) if (seen(t) && t.rows.length > 1) {
    const st = (c) => { const g = getComputedStyle(c); return g.position === 'sticky' ? (g.right !== 'auto' ? 'r' : g.left !== 'auto' ? 'l' : '') : ''; }, // (a head is sticky at the top in any case)
      a = Array.from(t.rows[0].cells, st), b = Array.from(t.rows[1].cells, st);
    if (a.length === b.length && a.join() !== b.join()) out.col.push(t.getAttribute('aria-label'));
  }
  for (const s of F.querySelectorAll('svg.it-chart')) if (seen(s)) {
    out.charts++;
    const R = s.getBoundingClientRect(), T = Array.from(s.querySelectorAll('text')).filter((x) => x.textContent.trim() && seen(x)).map((x) => ({ t: x.textContent, r: x.getBoundingClientRect() }));
    for (const x of T) if (x.r.left < R.left - 1 || x.r.right > R.right + 1 || x.r.top < R.top - 2 || x.r.bottom > R.bottom + 2) out.chart.push(['out', x.t]);
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i].r, b = T[j].r; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 3 && b.top < a.bottom - 3) out.chart.push([T[i].t, 'on', T[j].t]); }
    for (const l of s.querySelectorAll('path.it-ch-l')) { const m = Array.from((l.getAttribute('d') || '').matchAll(/[ML]([\d.-]+) ([\d.-]+)/g), (k) => [Number(k[1]), Number(k[2])]), top = Math.min(...m.map((q) => q[1])); let run = 0, best = 0; for (let k = 1; k < m.length; k++) { run = m[k][1] === top && m[k - 1][1] === top ? run + 1 : 0; best = Math.max(best, run); } if (best > 2 && top < 12 && m.some((q) => q[1] > top + 20)) out.chart.push(['along the edge', best]); }
  }
  for (const c of F.querySelectorAll('td')) if (seen(c) && /[≈±] ?[−\d]/.test(c.textContent)) for (const x of c.querySelectorAll('.it-pc')) if (new Set(Array.from(x.getClientRects(), (q) => Math.round(q.top / 6))).size > 1) out.cell.push(x.textContent);
  for (const l of F.querySelectorAll('.it-lbl')) if (seen(l)) { const r = document.createRange(), i = l.parentElement.querySelector(l.parentElement.classList.contains('whole') ? '.it-whole' : '.it-in'); r.selectNodeContents(l); if (i && seen(i)) { const a = r.getBoundingClientRect(), b = i.getBoundingClientRect(); if (a.right > b.left + 1 && a.left < b.right && a.bottom > b.top + 2 && a.top < b.bottom - 2) out.name.push(l.textContent); } }
  return out;
});
// the words of a picture against its lines, its vertices and one another
const words = (page) => page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), bad = [], heads = [];
  let n = 0;
  for (const s of P.querySelectorAll('svg.it-graph, svg.it-auto')) {
    const T = Array.from(s.querySelectorAll('.it-g-w, .it-a-t')).map((e) => { const b = e.getBBox(); return { e, k: e.getAttribute('data-e'), t: e.textContent, b: [b.x + 0.5, b.y + 2, b.x + b.width - 0.5, b.y + b.height - 2] }; });
    const V = Array.from(s.querySelectorAll('.it-g-c, .it-a-c')).map((e) => { const b = e.getBBox(); return [b.x, b.y, b.x + b.width, b.y + b.height]; });
    const E = Array.from(s.querySelectorAll('path.it-g-e, path.it-a-e')).map((e) => { const L = e.getTotalLength(), pts = []; for (let d = 0; d <= L; d += 1.5) { const q = e.getPointAtLength(d); pts.push([q.x, q.y]); } return { k: e.getAttribute('data-e'), pts }; });
    const on = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    n += T.length;
    T.forEach((a, i) => {
      for (let j = i + 1; j < T.length; j++) if (on(a.b, T[j].b)) bad.push([a.t, 'on the word', T[j].t]);
      if (V.some((v) => on(a.b, v))) bad.push([a.t, 'on a vertex']);
      for (const l of E) if (l.k !== a.k && l.pts.some((q) => q[0] > a.b[0] && q[0] < a.b[2] && q[1] > a.b[1] && q[1] < a.b[3])) bad.push([a.t, 'on the line', l.k]);
    });
    // (the lines against the vertices that are not their ends: a line is in them only at its two ends)
    for (const l of E) { const inner = l.pts.slice(4, -4); V.forEach((v, k) => { if (inner.some((q) => q[0] > v[0] + 3 && q[0] < v[2] - 3 && q[1] > v[1] + 3 && q[1] < v[3] - 3)) bad.push(['the line ' + l.k, 'through the vertex', k]); }); }
    for (const e of s.querySelectorAll('[marker-end]')) { const m = /#([^)]+)\)/.exec(e.getAttribute('marker-end')), h = m && document.getElementById(m[1]); if (!h || h.ownerSVGElement !== s) heads.push(m && m[1]); }
  }
  return { n, bad: bad.slice(0, 8), heads: heads.slice(0, 4) };
});
const venn = (page) => page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('svg.it-venn');
  const C = Array.from(s.querySelectorAll('circle.it-v-c')).map((e) => [e.cx.baseVal.value, e.cy.baseVal.value, e.r.baseVal.value]), U = s.querySelector('.it-v-u').getBBox(), bad = [], reg = {};
  for (const t of s.querySelectorAll('text')) {
    const b = t.getBBox(), q = [[b.x, b.y + 3], [b.x + b.width, b.y + 3], [b.x, b.y + b.height - 3], [b.x + b.width, b.y + b.height - 3], [b.x + b.width / 2, b.y + b.height / 2]];
    const m = q.map(([x, y]) => C.reduce((a, c, i) => a | (Math.hypot(x - c[0], y - c[1]) < c[2] ? 1 << i : 0), 0));
    if (new Set(m).size > 1 || b.x < U.x || b.x + b.width > U.x + U.width || b.y + b.height > U.y + U.height) bad.push(t.textContent);
    for (const e of t.querySelectorAll('tspan[data-k]')) reg[e.textContent] = m[4];
  }
  return { bad, reg, more: Array.from(s.querySelectorAll('.it-v-more')).map((x) => x.textContent) };
});
const wide = (page) => page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.panel-body'); return b.scrollWidth - b.clientWidth > 1 ? [b.clientWidth, b.scrollWidth] : null; });
(async () => {
  const browser = await chromium.launch(), C = counter();
  const H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'ja' }), page = H.page;
  // ---- the tables and the pictures that go sideways, and the width of every panel
  const mute = [], half = [], lost = [], big = [], seen = [], said = [];
  let boxes = 0;
  const modesOf = () => page.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), s = q.querySelector('.it-mode-pick'); return s ? Array.from(s.options).map((o) => o.value) : Array.from(q.querySelectorAll('.it-modes [data-k]')).map((x) => x.dataset.k); });
  const PIC = ['graph', 'graph-directed', 'pert', 'automata', 'pda', 'turing', 'machines'], over = [], noHead = [];
  let nWords = 0;
  const lost4 = { col: [], chart: [], cell: [], name: [] }; let charts = 0;
  for (const [name, tool, mode, v] of process.env.REST ? [] : LONG) { // (REST=1: the rest alone, while writing)
    await page.evaluate(([id, st]) => window.QalcLearn.it(id, st ? { state: st } : undefined), [tool, mode === null ? v : null]);
    await page.waitForSelector('.panel.open .it-tool', { timeout: 9000 }); await sleep(450);
    for (const m of mode === '*' ? await modesOf() : [mode]) {
      const id = name + (mode === '*' ? '-' + m : '');
      if (m !== null) { await H.mode(m); if (v) await H.set(v); }
      await sleep(650);
      const w = await wide(page); if (w) big.push([id, w]);
      const k = await kept(page); charts += k.charts; for (const x of ['col', 'chart', 'cell', 'name']) if (k[x].length) lost4[x].push([id, k[x].slice(0, 4)]);
      for (const q of await sideways(page)) {
        boxes++;
        const num = (t, a) => { const k = (a === 'l' ? /← (\d+) 列/ : /あと (\d+) 列/).exec(t); return k ? Number(k[1]) : 0; };
        if (q.from > 2 || !q.at0 || !q.at2 || /→/.test(q.at2) || /←/.test(q.at0)) mute.push([id, q]);
        else if (q.n > 1 && num(q.at0) && !(num(q.at0) < q.n && (num(q.at2, 'l') > 0 || /左に続き/.test(q.at2)))) mute.push([id, 'the count', q]);
        if (q.half0 || q.half1) half.push([id, q]);
        if (q.key && q.first !== 0) lost.push([id, q]);
        if (q.key) seen.push(id);
        said.push(q.at0);
      }
      if (PIC.includes(name)) { const r = await words(page); nWords += r.n; if (r.bad.length) over.push([id, r.bad]); if (r.heads.length) noHead.push([id, r.heads]); }
    }
    await home(H);
  }
  C.check('SC01', `each of the ${boxes} tables and pictures that go sideways says so, at the left, in the middle and at the right`, boxes > 25 && !mute.length, { boxes, mute });
  C.check('SC14', 'the head of a column that stays and its cells are one column', !lost4.col.length, lost4.col);
  C.check('SC15', `the words of ${charts} charts: inside, none on another; no line along the edge`, charts > 25 && !lost4.chart.length, lost4.chart);
  C.check('SC16', 'no number broken from its ≈ in a cell, no name under its box', !lost4.cell.length && !lost4.name.length, { cell: lost4.cell, name: lost4.name });
  C.check('SC02', `no column half under one that stays; the names of the rows of ${seen.length} tables stay`, !half.length && !lost.length && seen.length > 5, { half, lost, seen });
  C.check('SC04', `${nWords} words of the pictures: none on another word, a vertex or another line; no line through a vertex`, nWords > 40 && !over.length, { nWords, over });
  C.check('SC05', 'the heads of the arrows belong to their own picture', !noHead.length, noHead);
  // ---- Venn
  await show(H, 'sets'); const v3 = await venn(page);
  await page.evaluate(() => window.QalcLearn.it('sets', { state: { defs: 'U = {1..30}\nAlpha = {1..9, 20..28}\nB = {5..16}', ex: 'Alpha ∩ B' } })); await sleep(900); const v2 = await venn(page);
  const R3 = { 2: 5, 3: 6, 6: 3, 12: 3, 18: 3, 4: 1, 8: 1, 9: 2, 15: 2, 1: 4, 19: 4 };
  C.check('SC06', 'Venn of 3 and 2 sets: each element in its region, off the circles; what has no room is +n', !v3.bad.length && Object.keys(R3).every((k) => v3.reg[k] === R3[k]) && !v2.bad.length && v2.reg[5] === 3 && v2.reg[1] === 1 && v2.reg[10] === 2, { v3, v2 });
  // ---- the buttons
  await show(H, 'sysperf-ipv4');
  const bar = () => page.evaluate(() => { const r = ((p) => p.querySelector('.it-form:not([hidden])') || p)(Array.from(document.querySelectorAll('.panel.open')).pop()).querySelector('.it-abar'); return Array.from(r.querySelectorAll('button')).filter((b) => b.getClientRects().length).map((b) => b.textContent.trim()); });
  const b0 = await bar();
  await click(H, '.it-amoreb'); await sleep(200); const b1 = await bar(); await page.evaluate(() => { const i = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) .it-in'); i.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(900); const b2 = await bar();
  C.check('SC07', 'Copy and one more button; under it the five others by their names, still open when the answer is worked out again', b0.length === 2 && b0[0] === 'コピー' && /^保存・表の出力 ▾$/.test(b0[1]) && ['履歴に残す', '計算メモへ', '表としてコピー', '計算メモの表へ', 'CSV で保存'].every((t) => b1.includes(t)) && b1.length === 7 && b2.length === 7, { b0, b1, b2 });
  // ---- the bars
  await show(H, 'algo-sort');
  const bars = () => page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q, w = P.querySelector('.it-player .it-tw'), W = w.getBoundingClientRect(), l = w.previousElementSibling; return { n: w.querySelectorAll('.it-bar').length, in: Array.from(w.querySelectorAll('.it-bar')).filter((b) => { const r = b.getBoundingClientRect(); return r.left >= W.left - 1 && r.right <= W.right + 1; }).length, now: Array.from(w.querySelectorAll('.it-bar.cm, .it-bar.sw')).every((b) => { const r = b.getBoundingClientRect(); return r.left >= W.left - 1 && r.right <= W.right + 1; }), line: l && l.matches('.side-line') && !l.hidden ? l.textContent : '' }; });
  const s0 = await bars(); await H.set({ a: '420017 170023 800001 990004 230088 560012 400009 710033 380021 650040 120006 870015 300051 510062 770077 900018' }); await sleep(900); const s1 = await bars();
  for (let i = 0; i < 29; i++) await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) .it-player button')[2].click()); await sleep(400); const s2 = await bars();
  C.check('SC08', '16 bars in the screen; with 6 digits "1〜n / 16", and the two compared in sight', s0.n === 16 && s0.in === 16 && !s0.line && s1.in < 16 && /^1〜\d+ \/ 16$/.test(s1.line) && s2.now && /^\d+〜\d+ \/ 16$/.test(s2.line) && !/^1〜/.test(s2.line), { s0, s1, s2 });
  // ---- linear programming
  await show(H, 'mgmt-lp');
  const lp = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q; return { ans: P.querySelector('.it-ans').textContent.replace(/\s+/g, ' ').trim(), heads: Array.from(P.querySelectorAll('.it-tbl')).slice(0, 2).map((t) => Array.from(t.rows[0].cells).map((c) => c.textContent)), last: Array.from(P.querySelectorAll('.it-simplex .it-zrow td:first-child')).map((x) => x.textContent) }; });
  C.check('SC09', 'the best value, with a product called z', /^最大値 111,300 \(x = 600, y = 420, z = 60\)/.test(lp.ans) && lp.heads[0][1] === '値' && lp.last.length > 1 && lp.last.every((t) => t === '目的'), lp);
  // ---- a sentence for symbols
  await show(H, 'coding-huff'); await H.set({ p: 'to be or not to be that is the question', src: 'list' }); await sleep(700);
  const e0 = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q; return { msg: P.querySelector('.it-msg').textContent, b: (P.querySelector('.it-fix button') || {}).textContent }; });
  await click(H, '.it-fix button'); await sleep(900);
  const e1 = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q; return { ans: (P.querySelector('.it-ans-v') || {}).textContent, msg: P.querySelector('.it-msg').textContent }; });
  await H.set({ p: 'A 0.4\nB x', src: 'list' }); await sleep(700); const e2 = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q; return { msg: P.querySelector('.it-msg').textContent, b: !!P.querySelector('.it-fix') }; });
  C.check('SC10', '"Count it as a text" under the error, and it does; not under a slip in a list', e0.b === '文章として数える' && /ビット/.test(e1.ans || '') && !e1.msg && e2.msg && !e2.b, { e0, e1, e2 });
  // ---- the step of an automaton, a number cut off
  await show(H, 'automata'); await page.evaluate(() => window.QalcLearn.it('automata', { state: { text: 'start a\naccept b\na 0 b\nb 1 a\na 1 a\nb 0 b', word: Array.from({ length: 40 }, (x, i) => String(i % 2)).join('') } })); await sleep(1000);
  const a0 = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q, L = P.querySelector('.it-log'), r = L.querySelector('tr.on').getBoundingClientRect(), b = L.getBoundingClientRect(); return { rows: L.querySelectorAll('tbody tr').length, in: r.top >= b.top - 1 && r.bottom <= b.bottom + 1, tall: L.scrollHeight > L.clientHeight }; });
  await show(H, 'numrep-base'); await H.set({ x: '0.1234567890123456789', from: '10', to: '2' }); await sleep(900);
  const c0 = await page.evaluate(() => { const A = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) .it-ans'); return { first: A.firstElementChild.className, t: A.firstElementChild.textContent }; });
  C.check('SC11', 'step 40 of 40 is in sight; "cut off" is over the digits', a0.rows === 40 && a0.tall && a0.in && c0.first === 'it-ans-cut' && /途中まで/.test(c0.t), { a0, c0 });
  // ---- the classes
  await show(H, 'testd-ep');
  const ep = await page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), P = Q.querySelector('.it-form:not([hidden])') || Q; return { pic: Array.from(P.querySelectorAll('.it-td-segt')).map((x) => x.textContent), names: Array.from(P.querySelectorAll('.it-td-names li')).map((x) => x.textContent) }; });
  C.check('SC12', 'the numbers of the classes in the picture, the names and the values under it', ep.pic.join() === ep.names.map((x, i) => i + 1).join() && ep.names.length > 4 && !ep.names.some((x) => /…[^ ]/.test(x) || !/\d/.test(x)), ep);
  // ---- exact values
  const got = async (n) => { await show(H, n); const r = await page.evaluate(() => { const F = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), t = F.querySelector('table'); return { ans: F.querySelector('.it-ans-v').textContent, all: F.querySelector('.it-ans').textContent, rows: t ? Array.from(t.rows, (x) => Array.from(x.cells, (c) => c.textContent)) : [] }; }); await home(H); return r; };
  const x1 = await got('prac-size'), x2 = await got('linalg-euler'), x3 = await got('linalg-interp'), x4 = await got('coding-parity'), x5 = await got('prob-xr'), plain = (t) => t.replace(/[\u2009\u202f]/g, '');
  C.check('SC17', 'exact: 18,446,744,073,709,551,615 B; x = 0.15 in the third step of Euler, and no empty column; P(6.25) = 244.140625; R = 0.4; the rows of a parity block have names', x1.ans === '18,446,744,073,709,551,615 B' && x2.rows[4][1] === '0.15' && x2.rows[0].length === 4 && plain(x3.ans) === 'P(6.25) = 244.140625' && x4.rows[0].length === 18 && x4.rows[7][0] === 'P' && x5.rows[4][2] === '0.4', [x1.ans, x2.rows[4], x3.all, x4.rows[7], x5.rows[4]]);
  await H.ctx.close();
  // ---- German at 200 %: no panel goes sideways
  const G = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'de', big: true });
  for (const n of ['logic', 'graph', 'pert', 'sets', 'mgmt-lp', 'mgmt-tree', 'numrep-base', 'algo-sort', 'testd-ep', 'coding-huff', 'turing', 'prac-text']) { await show(G, n); const w = await wide(G.page); if (w) big.push(['de 200 % ' + n, w]); await home(G); }
  const de4 = [];
  for (const n of ['prob-oc', 'prob-smooth', 'ml-perc', 'ml-reg', 'coding-ham', 'numrep-zoned', 'numrep-ieee', 'mgmt-npv', 'mgmt-eoq', 'mgmt-bep', 'mgmt-dep', 'sysperf-erl', 'sysperf-cache', 'sysperf-mm1', 'linalg-root', 'emb-pid', 'emb-adc', 'prac-v4s', 'prac-v6', 'prac-mmc']) { await show(G, n); const k = await kept(G.page), w = await wide(G.page); if (w) big.push(['de 200 % ' + n, w]); if (k.col.length || k.chart.length || k.cell.length || k.name.length) de4.push([n, k.col, k.chart, k.cell, k.name]); await home(G); }
  C.check('SC16', 'the same in German at 200 %', !de4.length, de4);
  C.check('SC03', 'no panel goes sideways itself', !big.length, big);
  await show(G, 'graph'); await G.ctx.close();
  // ---- one column
  const one = [];
  for (const lang of ['en', 'de']) {
    const E = await open(browser, BASE, C, { w: 360, h: 780, lang });
    await E.page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel')).pop(); window.QalcLearn.it('logic'); void b; }); await sleep(700);
    one.push(await E.page.evaluate(async () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.panel-body'), d = document.createElement('div'); d.className = 'tbl-wrap'; d.innerHTML = '<table class="tool-tbl"><tr>' + [90, 90, 90, 110].map((w) => '<td style="min-width:' + w + 'px">x</td>').join('') + '</tr></table>'; P.append(d); await new Promise((r) => setTimeout(r, 400)); return d.previousElementSibling.textContent; }));
    await E.ctx.close();
  }
  C.check('SC13', 'one more column', one[0] === '→ 1 more column' && one[1] === '→ noch 1 Spalte', one);
  C.check('SC--', 'no page errors', !C.errors.length, C.errors);
  await browser.close();
  console.log(`test-screensit260: ${C.passed} passed, ${C.failed} failed`);
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
