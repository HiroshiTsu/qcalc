// QCalc 2.0.0 (group 2, item 8, with the review of 12-06 12:04): graph theory and PERT
//   GR01 the network example (weighted): the summary; Dijkstra's distance and path from R1 to R6 against every simple path (all the
//        distances of the last row of the table too); the table has one step a vertex; a row of it lights its step in the picture
//   GR02 kinds by the buttons: K5 (complete, 4-regular, Euler circuit, Hamilton cycle), C6 (bipartite, two colours shown), C5 (not
//        bipartite: an odd cycle of 5 in red), the grid 3×3 (bipartite, laid out as a grid), K1–K12 limits said
//   GR03 the four representations linked: an edge tapped in the arrays lights it in the picture, the matrix (both cells), the incidence
//        matrix (its column) and the list; a vertex in the matrix lights it and its row of the degrees; "Edit as this" (the matrix) gives the same graph
//   GR04 Mᵏ: the engine and the count the same; a tap on (R1, R4) lists 2 walks of length 2 and the sum term by term; M³ of the screens
//        checked against counting the walks in the test
//   GR05 the Euler example: Play lights every edge, one after another, as a circuit
//   GR06 screens: help not reached from top (Show: red), no way out of done, a cycle (not a DAG); the tasks: a topological order in which
//        every edge goes forward, the layers from the left
//   GR07 a negative weight: Dijkstra refused, Bellman–Ford gives −1; a negative cycle: no shortest path
//   GR08 a walk: a path, a cycle, a walk (an edge twice), no edge (said)
//   GR09 the forms (CSV, a list, arrays, a matrix with names) give the same graph; mistakes said: arrows and lines mixed, a name too long,
//        201 vertices; "Copy as a table" gives the edges as from/to/weight
//   GR10 PERT: 21 working days, the critical path spec → design → build → test → release, the floats, the finish 2027-01-05 with
//        Monday–Friday and a holiday on 2026-12-10 (the CSV); a circle of tasks said; three-point estimates (a + 4m + b) / 6
//   GR11 German at 360 px, dark, text 200 %: the words German, the page not wider than the screen
//   GR12 against exhaustive searches on random small graphs (in the page, the tool's own functions): bipartite (all 2ⁿ colourings),
//        Euler (all orders and directions of the edges), Hamilton (all orders of the vertices), shortest paths (all simple paths, both
//        Dijkstra and Bellman–Ford), Mᵏ (all walks one by one), the topological order and the cycles
//   GR--  no page errors
// Usage: node test-graph200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('graph200');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const NET = 'R1 - R2 4\nR1 - R3 2\nR2 - R3 1\nR2 - R4 5\nR3 - R4 8\nR3 - R5 10\nR4 - R5 2\nR4 - R6 6\nR5 - R6 3';
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      window.__copied = [];
      if (navigator.clipboard) navigator.clipboard.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); };
      if (o.zoom) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200% !important}'; document.head.append(st); });
      if (sessionStorage.getItem('gr')) return; sessionStorage.setItem('gr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, it_sym: 'math' }));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.tool = async (id, st) => { await page.evaluate(([id, st]) => window.QalcLearn.it(id, st ? { state: st } : undefined), [id, st]); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(1500); };
  H.state = async (st) => { await page.evaluate((st) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); window.QalcLearn.it(p.id === 'it-pert' || /PERT/.test(p.querySelector('.ptitle').textContent) ? 'pert' : 'graph', { state: st }); }, st); await sleep(1600); };
  H.closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(400); };
  H.ev = (f, a) => page.evaluate(f, a);
  H.st = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const kinds = {};
    for (const tr of p.querySelectorAll('.it-gkinds tbody tr')) kinds[tr.cells[0].textContent] = { yes: tr.cells[1].textContent === '✓', why: tr.cells[2].textContent, show: !!tr.querySelector('button') };
    return { sum: (p.querySelector('.it-ans-v') || {}).textContent || '', msg: (p.querySelector('.it-msg') || {}).textContent || '', kinds, info: Array.from(p.querySelectorAll('.it-v-info')).map((x) => x.textContent).filter(Boolean),
      litE: Array.from(p.querySelectorAll('.it-graph .it-g-e.on')).map((x) => Number(x.dataset.e)), litV: Array.from(p.querySelectorAll('.it-graph .it-g-v.on')).map((x) => Number(x.dataset.v)),
      redE: Array.from(p.querySelectorAll('.it-graph .it-g-e.red')).map((x) => Number(x.dataset.e)), redV: Array.from(p.querySelectorAll('.it-graph .it-g-v.red')).map((x) => Number(x.dataset.v)),
      cols: Array.from(p.querySelectorAll('.it-graph .it-g-v')).map((x) => (x.getAttribute('class').match(/ c(\d)/) || [])[1] || ''),
      blocks: Array.from(p.querySelectorAll('.it-block')).map((x) => x.textContent) };
  });
  H.kindBtn = (re) => page.evaluate((re) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const tr = Array.from(p.querySelectorAll('.it-gkinds tbody tr')).find((x) => new RegExp(re).test(x.cells[0].textContent)); tr.querySelector('button').click(); }, re);
  H.make = async (kind, n) => { await page.evaluate(([kind, n]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = Array.from(p.querySelectorAll('.it-in')); const mk = ins.find((x) => x.placeholder === '5, 3×4'); mk.value = n; Array.from(p.querySelectorAll('.it-fold .chip')).find((b) => b.textContent.indexOf(kind) === 0).click(); }, [kind, n]); await sleep(1400); };
  return H;
}
// every simple path from s (the test's own count): the shortest distances
function brute(text, s, dir) {
  const E = text.split('\n').map((l) => { const m = /^(\S+) [-→] (\S+)(?: (-?\d+))?$/.exec(l); return [m[1], m[2], m[3] === undefined ? 1 : Number(m[3])]; });
  const best = {}; best[s] = 0;
  const go = (v, seen, d) => { for (const [a, b, w] of E) { let to = null; if (a === v) to = b; else if (!dir && b === v) to = a; if (to === null || seen.has(to)) continue; if (!(to in best) || d + w < best[to]) best[to] = d + w; seen.add(to); go(to, seen, d + w); seen.delete(to); } };
  go(s, new Set([s]), 0);
  return best;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // GR01
  await H.tool('graph', { text: NET, s: 'R1', t: 'R6', k: '2', w: '' });
  const a1 = await H.st();
  const b1 = brute(NET, 'R1', false);
  const last = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('.it-dijk'); const head = Array.from(t.querySelectorAll('thead th')).map((x) => x.textContent); const rows = Array.from(t.querySelectorAll('tbody tr')); const lastRow = rows[rows.length - 1]; const fixed = rows.map((r) => r.cells[1].textContent); return { head, n: rows.length, fixed }; });
  const dist = {}; for (const f of last.fixed) { const m = /^(\S+) \((\d+)\)$/.exec(f); if (m) dist[m[1]] = Number(m[2]); }
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelectorAll('.it-dijk tbody tr')[2].click(); }); await sleep(300);
  const c1 = await H.st();
  const shortest = a1.blocks.find((t) => /^Shortest path from R1 to R6/.test(t)) || '';
  check('GR01', 'network: Dijkstra from R1 to R6 = 13 by R1 → R3 → R2 → R4 → R5 → R6, every fixed distance = the best of all simple paths; a row lights its step', /^6 vertices, 9 edges · undirected, weighted, simple$/.test(a1.sum) &&
    /Distance 13: R1 → R3 → R2 → R4 → R5 → R6/.test(shortest) && b1.R6 === 13 && last.n === 6 && Object.keys(b1).every((v) => dist[v] === b1[v]) && /^Step 3: R2 fixed at 3\. R4: 10 → 8\./.test(c1.info.join(' ')), { sum: a1.sum, dist, b1, info: c1.info });
  // GR02
  await H.make('Complete', '5');
  const k5 = await H.st();
  await H.make('Cycle', '6');
  await H.kindBtn('^Bipartite');
  await sleep(300);
  const c6 = await H.st();
  await H.make('Cycle', '5');
  await H.kindBtn('^Bipartite');
  await sleep(300);
  const c5 = await H.st();
  await H.make('Grid', '3×3');
  const g3 = await H.st();
  const gridPos = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.it-graph .it-g-v .it-g-c')).map((c) => { const b = c.getBBox(); return [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)]; }); });
  await H.make('Complete', '13');
  const k13 = await H.st();
  check('GR02', 'K5 complete, 4-regular, Euler circuit, Hamilton cycle; C6 bipartite (two colours); C5 an odd cycle of 5 red; the grid 3×3 bipartite on a grid; K13 refused', k5.kinds['Complete graph K5'].yes && /degree 4/.test(k5.kinds.Regular.why) && k5.kinds.Regular.yes && /circuit/.test(k5.kinds['Euler trail / circuit'].why) && k5.kinds['Hamilton cycle'].yes &&
    c6.kinds.Bipartite.yes && c6.cols.filter((x) => x === '0').length === 3 && c6.cols.filter((x) => x === '1').length === 3 && !c5.kinds.Bipartite.yes && c5.redE.length === 5 && /length 5/.test(c5.kinds.Bipartite.why) &&
    g3.kinds.Bipartite.yes && new Set(gridPos.map((p) => p[0])).size === 3 && new Set(gridPos.map((p) => p[1])).size === 3 && /1 to 12/.test(k13.msg), { k5: k5.kinds, c6: c6.cols, c5: [c5.kinds.Bipartite, c5.redE], g3: g3.kinds.Bipartite, gridPos, k13: k13.msg });
  // GR03
  await H.state({ text: NET, s: 'R1', t: 'R6', k: '2', w: '' });
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.it-reps td[data-e="1"]').click(); }); await sleep(250);
  const r3 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const reps = Array.from(p.querySelectorAll('.it-rep')); return { pic: Array.from(p.querySelectorAll('.it-graph .it-g-e.on')).map((x) => x.dataset.e), arr: reps[0].querySelectorAll('.on').length, mat: Array.from(reps[1].querySelectorAll('td.on')).map((x) => x.dataset.ij), inc: reps[2].querySelectorAll('td.on').length, list: Array.from(reps[3].querySelectorAll('.on')).map((x) => x.textContent) }; });
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelectorAll('.it-rep')[1].querySelector('th[data-v="3"]').click(); }); await sleep(250);
  const v3 = await H.st();
  const degSel = await H.ev(() => Array.from(document.querySelectorAll('.panel.open tr.sel')).map((x) => x.textContent));
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-rep')[1].querySelectorAll('button')).find((b) => b.textContent === 'Edit as this').click(); }); await sleep(1600);
  const e3 = await H.st();
  const e3in = await H.ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-in').value);
  check('GR03', 'an edge lights in the picture, the arrays, both cells of the matrix, the incidence matrix and the list; a vertex lights its row of the degrees; the matrix edited gives the same graph', r3.pic.join() === '1' && r3.arr >= 3 && r3.mat.slice().sort().join() === '0,2,2,0' && r3.inc === 6 && r3.list.length === 2 &&
    v3.litV.join() === '3' && /R4: degree 4/.test(v3.info.join()) && degSel.some((t) => /^R44$/.test(t)) && /^0 4 2 0 0 0\n/.test(e3in) && /^6 vertices, 9 edges · undirected, weighted, simple$/.test(e3.sum), { r3, v3: [v3.litV, v3.info], degSel, e3: e3.sum, e3in: e3in.slice(0, 40) });
  // GR04
  await H.state({ text: NET, s: 'R1', t: 'R6', k: '2', w: '' });
  await page.waitForFunction(() => /by the engine|by counting|differ/.test((document.querySelector('.panel.open .it-mk') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.it-mk [data-ij="0,3"]').click(); }); await sleep(300);
  const w4 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { mk: p.querySelector('.it-mk').textContent.slice(0, 60), walks: p.querySelector('.it-walks').textContent, n: p.querySelectorAll('.it-walkl li').length }; });
  const SCR = 'top → login\nlogin → home\nlogin → top\nhome → settings\nhome → cart\nsettings → home\ncart → pay\npay → done\nhelp → top';
  await H.state({ text: SCR, s: 'top', t: 'done', k: '3', w: '' });
  await page.waitForFunction(() => /by the engine|by counting|differ/.test((document.querySelector('.panel.open .it-mk') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const m3 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('.it-mk table'); return { ok: p.querySelector('.it-mk').textContent.slice(0, 50), names: Array.from(t.querySelectorAll('thead th')).slice(1).map((x) => x.textContent), rows: Array.from(t.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).slice(1).map((c) => Number(c.textContent))) }; });
  // the test's count of walks of length 3
  const E = SCR.split('\n').map((l) => l.split(' → ')), cnt = (a, b, k) => (k === 0 ? (a === b ? 1 : 0) : E.filter((e) => e[0] === a).reduce((t, e) => t + cnt(e[1], b, k - 1), 0));
  const m3ok = m3.names.every((a, i) => m3.names.every((b, j) => m3.rows[i][j] === cnt(a, b, 3)));
  check('GR04', 'M² by the engine = counted; (R1, R4): 2 walks and the sum 1·1 + 1·1; M³ of the screens = the walks counted by the test', /^✓ M² by the engine; the same as counted/.test(w4.mk) && /^2 walks of length 2 from R1 to R4/.test(w4.walks) && /= 1·1 \+ 1·1 = 2/.test(w4.walks) && w4.n === 2 && /^✓ M³/.test(m3.ok) && m3ok, { w4, m3: m3.ok, m3ok });
  // GR05
  await H.state({ text: 'A - B\nB - C\nC - A\nC - D\nD - E\nE - C', s: '', t: '', k: '2', w: '' });
  await H.kindBtn('^Euler');
  await sleep(1300);
  const p5a = await H.st();
  await sleep(3200);
  const p5b = await H.st();
  const seq = (p5b.info[0] || '').split(' — ')[1] || '';
  const vs = seq.split(' → ');
  check('GR05', 'Euler circuit played: one edge after another, at the end all 6 lit and back at the start', p5a.litE.length >= 1 && p5a.litE.length < 6 && p5b.litE.length === 6 && vs.length === 7 && vs[0] === vs[6], { a: p5a.litE, b: p5b.litE, seq });
  // GR06
  await H.state({ text: SCR, s: 'top', t: 'done', k: '2', w: '' });
  const s6 = await H.st();
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.it-check button')).find((x) => x.textContent === 'Show'); b.click(); }); await sleep(300);
  const s6b = await H.st();
  const TASKS = 'spec → design\ndesign → build\ndesign → test_plan\nbuild → test\ntest_plan → test\ntest → release';
  await H.state({ text: TASKS, s: '', t: '', k: '2', w: '' });
  const t6 = await H.st();
  const topo = (/topological order: (.*)$/.exec(t6.kinds['Without cycles (DAG)'].why) || ['', ''])[1].split(' → ');
  const fwd = TASKS.split('\n').every((l) => { const [a, b] = l.split(' → '); return topo.indexOf(a) >= 0 && topo.indexOf(a) < topo.indexOf(b); });
  // (the layers go from the left, or from the top when that is narrower than the screen: the review of 12-06 14:37)
  const xs = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const o = {}; for (const g of p.querySelectorAll('.it-graph .it-g-v')) { const c = g.querySelector('.it-g-c'), b = c.getBBox(); o[g.querySelector('title').textContent] = [b.x + b.width / 2, b.y + b.height / 2]; } return o; });
  const fw = (a, b) => xs[a][0] < xs[b][0] || xs[a][1] < xs[b][1];
  check('GR06', 'screens: help not reached (red when shown), no way out of done, a cycle; tasks: a topological order with every edge forward, layers from the left or from the top', s6.blocks.some((t) => /Not reached from top: help/.test(t)) && s6.blocks.some((t) => /No way out of: done/.test(t)) && !s6.kinds['Without cycles (DAG)'].yes && s6b.redV.length === 1 &&
    t6.kinds['Without cycles (DAG)'].yes && fwd && topo.length === 6 && fw('spec', 'design') && fw('design', 'build') && fw('build', 'test') && fw('test', 'release'), { s6k: s6.kinds['Without cycles (DAG)'], redV: s6b.redV, topo, xs });
  // GR07
  await H.state({ text: 'A → B 4\nA → C 2\nC → B -3', s: 'A', t: 'B', k: '2', w: '' });
  const n7 = await H.st();
  await H.state({ text: 'A → B 1\nB → C 1\nC → B -3', s: 'A', t: 'C', k: '2', w: '' });
  const n7b = await H.st();
  check('GR07', 'a negative weight: Dijkstra refused, Bellman–Ford gives −1 by A → C → B; a negative cycle: no shortest path', n7.blocks.some((t) => /Dijkstra’s method does not work/.test(t) && /Distance −1: A → C → B/.test(t)) && n7b.blocks.some((t) => /negative total weight/.test(t)), { a: n7.blocks.find((t) => /Shortest/.test(t)), b: n7b.blocks.find((t) => /Shortest/.test(t)) });
  // GR08
  const walks = {};
  for (const w of ['R1 R3 R2 R4', 'R1 R2 R3 R1', 'R1 R2 R1', 'R1 R5']) { await H.state({ text: NET, s: 'R1', t: 'R6', k: '2', w }); const st = await H.st(); walks[w] = (st.blocks.find((t) => /^The walk/.test(t)) || st.msg || '').slice(0, 120) + (st.blocks.find((t) => /^The walk/.test(t)) ? '' : ' |' + (await H.ev(() => Array.from(document.querySelectorAll('.panel.open .it-msg')).map((x) => x.textContent).join(' ')))); }
  check('GR08', 'walks: R1 R3 R2 R4 a path, R1 R2 R3 R1 a cycle, R1 R2 R1 a walk (an edge twice), R1 R5 no edge', /a path/.test(walks['R1 R3 R2 R4']) && /a cycle/.test(walks['R1 R2 R3 R1']) && /a walk \(an edge used twice\)/.test(walks['R1 R2 R1']) && /No edge from R1 to R5/.test(walks['R1 R5']), walks);
  // GR09
  const forms = { csv: 'from,to,weight\nA,B,3\nB,C,4\nC,A,5', arrays: 'from = [A, B, C]\nto = [B, C, A]\nweight = [3, 4, 5]', named: '  A B C\nA 0 3 0\nB 0 0 4\nC 5 0 0' };
  const sums = {};
  for (const k of Object.keys(forms)) { await H.state({ text: forms[k], s: '', t: '', k: '2', w: '' }); sums[k] = (await H.st()).sum; }
  const errs = {};
  for (const [k, t] of [['mixed', 'A - B\nB → C'], ['long', 'abcdefghijklmnopqrstuvwxyz - B'], ['many', Array.from({ length: 201 }, (x, i) => 'v' + i).join('\n')]]) { await H.state({ text: t, s: '', t: '', k: '2', w: '' }); errs[k] = (await H.st()).msg; }
  await H.state({ text: 'A → B 3\nB → C 4\nC → A 5', s: '', t: '', k: '2', w: '' });
  await H.ev(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-abtn')).find((x) => x.textContent === 'Copy as a table'); b.click(); }); await sleep(300);
  const cp = await H.ev(() => window.__copied.slice(-1)[0]);
  check('GR09', 'CSV, arrays and a matrix with names give the same weighted directed graph; mixed arrows, a long name, 201 vertices said; the edges copied as a table', sums.csv === '3 vertices, 3 edges · directed, weighted, simple' && sums.arrays === sums.csv && sums.named === sums.csv &&
    /Either arrows/.test(errs.mixed) && /up to 20 letters/.test(errs.long) && /Up to 200 vertices/.test(errs.many) && cp === 'from\tto\tweight\nA\tB\t3\nB\tC\t4\nC\tA\t5', { sums, errs, cp });
  await H.closeAll();
  // GR10
  await H.tool('pert', { text: 'spec 3\ndesign 5 spec\nbuild 8 design\ntest_plan 2 design\ntest 4 build test_plan\nmanual 3 design\nrelease 1 test manual', start: '2026-12-07', hol: '2026-12-10', days: [1, 2, 3, 4, 5] });
  const p10 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('.it-ptbl'); return { sum: p.querySelector('.it-ans-v').textContent, rows: Array.from(t.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)), crit: Array.from(t.querySelectorAll('tbody tr.it-crit')).map((r) => r.cells[0].textContent), red: p.querySelectorAll('.it-graph .it-g-v.red').length, bars: p.querySelectorAll('.it-gantt .it-gt-b.crit').length }; });
  await H.ev(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-abtn')).find((x) => x.textContent === 'Copy as a table'); b.click(); }); await sleep(300);
  const cp10 = await H.ev(() => window.__copied.slice(-1)[0]);
  await H.state({ text: 'a 1 b\nb 2 a', start: '2026-12-07' });
  const e10 = await H.ev(() => Array.from(document.querySelectorAll('.panel.open .it-msg')).map((x) => x.textContent).join(' '));
  await H.state({ text: 'order 1/2/4\nmake 3/5/10 order', start: '2026-12-07' });
  const t10 = await H.ev(() => document.querySelector('.panel.open .it-ans-v').textContent + ' | ' + Array.from(document.querySelectorAll('.panel.open .it-note')).map((x) => x.textContent).find((t) => /Three-point/.test(t)));
  const relRow = cp10 ? cp10.split('\n').find((l) => /^release\t/.test(l)) : '';
  check('GR10', 'PERT: 21 working days, critical spec → design → build → test → release, floats 6 and 9, release finishes 2027-01-05 (Mon–Fri, holiday 12-10); a circle said; three-point estimates', /^21 working days · .* · critical path: spec → design → build → test → release$/.test(p10.sum) && p10.crit.join() === 'spec,design,build,test,release' && p10.red === 5 && p10.bars === 5 &&
    p10.rows.find((r) => r[0] === 'test_plan')[6] === '6' && p10.rows.find((r) => r[0] === 'manual')[6] === '9' && relRow === 'release\t1\t20\t21\t20\t21\t0\t0\t2027-01-05\t2027-01-05' && /circle: a, b/.test(e10) && /^7\.67 working days/.test(t10) && /σ = 1\.27 days/.test(t10), { sum: p10.sum, crit: p10.crit, relRow, e10, t10 });
  // GR12
  await seedPage(page, SEED);
  const ex = await page.evaluate(() => {
    const g = window.QIT._.graph, bad = [], rnd = (n) => Math.floor(RND() * n);
    const randG = (dir, wt, nmax, mmax, loops) => { const n = 2 + rnd(nmax - 1), m = rnd(mmax + 1), L = []; for (let i = 0; i < n; i++) L.push('v' + i); for (let k = 0; k < m; k++) { const a = rnd(n), b = rnd(n); if (a === b && !loops) continue; L.push('v' + a + (dir ? ' → ' : ' - ') + 'v' + b + (wt ? ' ' + (1 + rnd(9)) : '')); } return g.graphParse(L.join('\n')); };
    const perms = (a) => { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).forEach((p) => out.push([x].concat(p)))); return out; };
    let count = 0;
    for (let t = 0; t < 300; t++) { const G = randG(false, false, 7, 10, true), n = G.V.length; let any = false; for (let c = 0; c < 1 << n && !any; c++) if (G.E.every((x) => ((c >> x.u) & 1) !== ((c >> x.v) & 1))) any = true; const b = g.grBip(G); if (!!b.col !== any || (b.odd && b.odd.E.length % 2 !== 1)) bad.push('bip'); count++; }
    for (let t = 0; t < 200; t++) {
      const dir = t % 2 === 0, G = randG(dir, false, 5, 6, true), m = G.E.length; if (!m) continue;
      let trail = false, circ = false;
      for (const p of perms(G.E.map((x, i) => i))) { for (let o = 0; o < (dir ? 1 : 1 << m); o++) { const sq = p.map((e, k) => { const x = G.E[e]; return ((o >> k) & 1) ? [x.v, x.u] : [x.u, x.v]; }); if (sq.every((q, k) => k === 0 || sq[k - 1][1] === q[0])) { trail = true; if (sq[0][0] === sq[sq.length - 1][1]) circ = true; } } if (circ) break; }
      const eu = g.grEuler(G), got = eu.kind === 'circuit' ? 'c' : eu.kind === 'trail' ? 't' : 'n';
      if (got !== (circ ? 'c' : trail ? 't' : 'n')) bad.push('euler'); count++;
    }
    for (let t = 0; t < 200; t++) {
      const dir = t % 3 === 0, G = randG(dir, false, 6, 12, false), n = G.V.length, has = (a, b) => G.E.some((x) => (x.u === a && x.v === b) || (!dir && x.u === b && x.v === a));
      let cyc = false, path = false;
      for (const p of perms(G.V.map((x, i) => i))) { if (p.every((v, k) => k === 0 || has(p[k - 1], v))) { path = true; if ((n >= 3 || (dir && n === 2)) && has(p[n - 1], p[0])) cyc = true; } if (cyc) break; }
      const h = g.grHamilton(G); if (!!h.cycle !== cyc || (!h.cycle && !!h.path !== path)) bad.push('ham'); count++;
    }
    for (let t = 0; t < 200; t++) {
      const dir = t % 2 === 0, G = randG(dir, true, 6, 10, false), n = G.V.length, best = Array(n).fill(Infinity); best[0] = 0;
      const go = (v, seen, d) => { G.E.forEach((x) => { let w = -1; if (x.u === v) w = x.v; else if (!dir && x.v === v) w = x.u; if (w < 0 || seen.has(w)) return; if (d + x.w < best[w]) best[w] = d + x.w; seen.add(w); go(w, seen, d + x.w); seen.delete(w); }); };
      go(0, new Set([0]), 0);
      const dj = g.grDijkstra(G, 0), bf = g.grBellman(G, 0);
      for (let v = 0; v < n; v++) if (dj.dist[v] / G.scale !== best[v] || bf.dist[v] / G.scale !== best[v]) bad.push('sp');
      count++;
    }
    for (let t = 0; t < 150; t++) { const dir = t % 2 === 0, G = randG(dir, false, 5, 8, true), k = 1 + rnd(4), R = g.grMatPow(g.grMat(G, false), k); for (let i = 0; i < G.V.length; i++) for (let j = 0; j < G.V.length; j++) if (BigInt(g.grWalks(G, i, j, k, 1e6).length) !== R[i][j]) bad.push('mk'); count++; }
    for (let t = 0; t < 200; t++) { const G = randG(true, false, 7, 9, false), topo = g.grTopo(G), cyc = g.grCycle(G); if (!!topo === !!cyc) bad.push('topo'); if (topo) { const at = new Map(topo.map((v, i) => [v, i])); if (!G.E.every((x) => at.get(x.u) < at.get(x.v))) bad.push('order'); } count++; }
    return { count, bad: bad.slice(0, 10), nbad: bad.length };
  });
  check('GR12', 'against exhaustive searches: ' + ex.count + ' random graphs (bipartite, Euler, Hamilton, shortest paths, Mᵏ, topological order and cycles)', ex.nbad === 0 && ex.count > 1000, ex);
  await H.ctx.close();
  // GR11
  const G = await open(browser, { lang: 'de', locale: 'de-DE', w: 360, dark: true, zoom: true });
  await G.tool('graph', { text: NET, s: 'R1', t: 'R6', k: '2', w: '' });
  const g11 = await G.st();
  const lay = await G.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: p.scrollWidth, cw: p.clientWidth, page: document.documentElement.scrollWidth }; });
  check('GR11', 'German, 360 px, dark, text 200 %: German words, the page not wider than the screen', /^6 Knoten, 9 Kanten · ungerichtet, gewichtet, einfach$/.test(g11.sum) && g11.blocks.some((t) => /Kürzester Weg von R1 nach R6/.test(t)) && !!g11.kinds['Einfacher Graph'] && lay.sw <= lay.cw + 1 && lay.page <= 360, { sum: g11.sum, kinds: Object.keys(g11.kinds), lay });
  await G.ctx.close();
  check('GR--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
