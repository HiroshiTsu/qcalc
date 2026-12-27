// QCalc 2.0.0 (the review of 12-06, 11:50): the pictures linked to the calculation, both ways
//   LK01 Sets: a tap on an element of the answer lights it in the Venn diagram and the circles of its sets, and says where it is
//        ("3: in A, C; not in B · in the answer"); a tap on an element in the diagram lights it in the answer
//   LK02 Sets: a tap in a region lights the region, its elements and those of the answer, and names it ("In A, not in B, C: 1, 5 · …"); every
//        region of 3 circles is checked against the definitions (the elements said are those inside exactly the circles of the region)
//   LK03 Sets: a tap on a name in the expression lights its circle and its elements
//   LK04 Logic: a tap on a row of the truth table lights its region of the truth set; a tap on a region lights its row (all 8 rows of
//        p, q, r: the region and the row agree)
//   LK05 Simplification: a tap on a term of the answer lights its frame and its minterms; a tap on a cell lights the frames that cover it;
//        a second tap on a cell covered by two frames lights one, then the other, then both again
//   LK06 Finite automata: a tap on a state lights its row of the transition table (the table opened), a tap on a row lights its state;
//        a state moved with a finger is not picked; Enter on a row picks it too
//   LK07 Sequential machines: a row lights its state; Regular expressions: a state of the NFA lights its row
//   LK08 German, 360 px, dark: the words said are German, nothing wider than the screen
//   LK--  no page errors
// Usage: node test-link200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('lk')) return; sessionStorage.setItem('lk', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, it_sym: 'math' }, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.tool = async (id) => { await page.evaluate((id) => window.QalcLearn.it(id), id); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(900); };
  H.closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(400); };
  H.set = async (vals) => { await page.evaluate((vals) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = Array.from(p.querySelectorAll('.it-in')).filter((x) => !x.closest('.it-autoview') && !x.closest('.it-machview')); vals.forEach((v, i) => { if (v !== null) ins[i].value = v; }); ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, vals); await sleep(900); };
  // a click at a point of the picture (in its own units)
  H.svgClick = (sel, x, y, nth) => page.evaluate(([sel, x, y, nth]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const s = p.querySelectorAll(sel)[nth || 0]; const pt = s.createSVGPoint(); pt.x = x; pt.y = y; const q = pt.matrixTransform(s.getScreenCTM()); s.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: q.x, clientY: q.y })); }, [sel, x, y, nth || 0]);
  H.click = (sel, nth) => page.evaluate(([sel, nth]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelectorAll(sel)[nth || 0].dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [sel, nth || 0]);
  H.st = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const names = (s) => Array.from(p.querySelectorAll(s));
    return { info: names('.it-v-info').map((x) => x.textContent).filter(Boolean), circ: names('.it-v-c').map((c, i) => (c.classList.contains('on') ? i : -1)).filter((i) => i >= 0), tsel: names('tspan.sel').map((x) => x.dataset.k), chips: names('.it-el.sel').map((x) => x.textContent),
      region: names('.it-v-sel').length, rows: names('tr.sel').map((x) => Array.from(x.cells).map((c) => c.textContent).join('|')), nm: names('.it-nm.sel').map((x) => x.textContent), fr: names('.it-k-g.on').map((x) => x.dataset.term),
      lit: names('.it-k-c.lit').map((x) => Number(x.dataset.m)).sort((a, b) => a - b), term: names('.it-term.sel').map((x) => x.textContent), q: names('.it-a-q.sel').map((x) => x.dataset.q), open: names('details.it-fold').filter((d) => d.open).map((d) => d.querySelector('summary').textContent) };
  });
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // LK01
  await H.tool('sets');
  await H.set(['U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}', '(A ∪ B) ∩ C']);
  await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-el')).find((x) => x.textContent === '3').click()); await sleep(200);
  const a1 = await H.st();
  await page.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open .it-venn tspan[data-k]')).find((x) => x.textContent === '6'); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }); await sleep(200);
  const b1 = await H.st();
  check('LK01', 'Sets: an element of the answer lights it and the circles of its sets in the diagram, and back', a1.info[0] === '3: in A, C; not in B · in the answer' && a1.tsel.length === 1 && a1.circ.join() === '0,2' && a1.chips.join() === '3' &&
    b1.chips.join() === '6' && b1.circ.join() === '1,2' && /6: in B, C; not in A · in the answer/.test(b1.info[0]), { a1, b1 });
  // LK02: every region of A, B, C against the definitions
  const D = { A: [1, 2, 3, 4, 5], B: [2, 4, 6, 8], C: [3, 6, 9] }, U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], NM = ['A', 'B', 'C'];
  const P3 = { 1: [92, 82], 2: [228, 82], 4: [160, 200], 3: [160, 72], 5: [122, 145], 6: [198, 145], 7: [160, 120], 0: [290, 220] };
  const bad2 = [];
  let r1 = null;
  for (let mask = 0; mask < 8; mask++) {
    await H.svgClick('.it-venn', P3[mask][0], P3[mask][1]); await sleep(120);
    const r = await H.st();
    if (mask === 1) r1 = r;
    const want = U.filter((x) => NM.every((n, k) => D[n].includes(x) === !!(mask >> k & 1))).map(String);
    const said = ((r.info[0] || '').split(': ')[1] || '').split(' · ')[0];
    const saidList = said === 'no elements' ? [] : said.split(', ');
    const inAns = want.filter((x) => ['3', '6'].includes(x));
    if (r.region !== 1 || saidList.join() !== want.join() || r.circ.join() !== [0, 1, 2].filter((k) => mask >> k & 1).join() || r.chips.join() !== inAns.join() || r.tsel.length !== want.length) bad2.push({ mask, want, said, r });
  }
  check('LK02', 'Sets: a tap in each of the 8 regions lights it and says exactly its elements (checked against the definitions)', bad2.length === 0 && /^In A, not in B, C: 1, 5 · not part of the answer$/.test(r1.info[0]), { bad2, r1 });
  // LK03
  await H.click('.it-nm', 1); await sleep(200);
  const a3 = await H.st();
  check('LK03', 'Sets: a name in the expression lights its circle and its elements', a3.nm.join() === 'B' && a3.circ.join() === '1' && a3.info[0] === 'B = {2, 4, 6, 8}' && a3.tsel.length === 4 && a3.chips.join() === '6', a3);
  await H.closeAll();
  // LK04
  await H.tool('logic');
  await H.set(['(p ∧ q) ∨ (¬p ∧ r)', '']);
  const bad4 = [];
  const ven = { 0: [290, 220], 1: [92, 82], 2: [228, 82], 3: [160, 72], 4: [160, 200], 5: [122, 145], 6: [198, 145], 7: [160, 120] };
  for (let i = 0; i < 8; i++) {
    await H.click('.it-truth tbody tr', i); await sleep(120);
    const r = await H.st();
    const p = i >> 2 & 1, q = i >> 1 & 1, rr = i & 1, mask = p | q << 1 | rr << 2;
    if (r.region !== 1 || r.rows.length !== 1 || !r.rows[0].startsWith([p, q, rr].join('|')) || r.circ.join() !== [0, 1, 2].filter((k) => mask >> k & 1).join() || r.info[0] !== 'p = ' + p + ', q = ' + q + ', r = ' + rr + ' → ' + ((p && q) || (!p && rr) ? 'true' : 'false')) bad4.push({ i, r });
    await H.svgClick('.it-venn', ven[mask][0], ven[mask][1]); await sleep(120);
    const r2 = await H.st();
    if (r2.rows.length !== 1 || r2.rows[0] !== r.rows[0]) bad4.push({ i, back: r2 });
  }
  check('LK04', 'Logic: each of the 8 rows lights its region, and each region its row', bad4.length === 0, bad4);
  await H.closeAll();
  // LK05
  await H.tool('simplify');
  await H.set(['Σm(0, 2, 5, 7, 8, 10, 13, 15)', 'A, B, C, D']);
  await H.click('.it-term', 1); await sleep(200);
  const a5 = await H.st();
  await H.set(['Σm(0, 1, 2, 3, 5, 7)', 'A, B, C']);
  const sop5 = await page.evaluate(() => document.querySelector('.panel.open .it-ans-v').textContent);
  const cell = [64 + 46 * 1.5, 52 + 46 * 0.5]; // A = 0, BC = 01: m1, in ¬A and in C
  const c5 = [];
  for (let k = 0; k < 4; k++) { await H.svgClick('.it-kmap', cell[0], cell[1]); await sleep(150); c5.push(await H.st()); }
  check('LK05', 'Simplification: a term lights its frame and minterms; a cell its frames; a second tap goes one frame at a time', a5.term.join() === '(B ∧ D)' && a5.fr.join() === '1' && a5.lit.join() === '5,7,13,15' && a5.info[0] === 'B ∧ D: the minterms 5, 7, 13, 15' &&
    /¬A ∨ C|C ∨ ¬A/.test(sop5) && c5[0].fr.length === 2 && c5[1].fr.length === 1 && c5[2].fr.length === 1 && c5[1].fr[0] !== c5[2].fr[0] && c5[3].fr.length === 2 && /^m1 \(A=0, B=0, C=1\): 1 · in /.test(c5[0].info[0]), { a5, sop5, c5: c5.map((x) => [x.fr, x.lit, x.info]) });
  await H.closeAll();
  // LK06
  await H.tool('automata');
  const tapQ = (k, move) => page.evaluate(([k, move]) => { const g = document.querySelectorAll('.panel.open .it-autoview .it-a-q')[k]; const r = g.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const ev = (t, dx) => g.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x + dx, clientY: y, pointerId: 1 })); ev('pointerdown', 0); if (move) { ev('pointermove', 20); ev('pointermove', 40); } ev('pointerup', move ? 40 : 0); }, [k, move]);
  await tapQ(1); await sleep(300);
  const a6 = await H.st();
  await H.click('.it-autoview tbody tr', 2); await sleep(300);
  const b6 = await H.st();
  await H.click('.it-autoview tbody tr', 2); await sleep(300);
  const c6 = await H.st();
  await tapQ(0, true); await sleep(300);
  const d6 = await H.st();
  await page.evaluate(() => { const tr = document.querySelectorAll('.panel.open .it-autoview tbody tr')[0]; tr.focus(); tr.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }); await sleep(300);
  const e6 = await H.st();
  check('LK06', 'Finite automata: a state lights its row (the table opened), a row its state; a moved state is not picked; Enter on a row', a6.q.join() === 'b' && a6.rows.length === 1 && /^b\|/.test(a6.rows[0]) && a6.open.some((x) => /Transition table/.test(x)) &&
    b6.q.join() === 'c' && /^◎?c\|/.test(b6.rows[0]) && c6.q.length === 0 && c6.rows.length === 0 && d6.q.length === 0 && e6.q.join() === 'a', { a6, b6, c6, d6, e6 });
  await H.closeAll();
  // LK07
  await H.tool('machines');
  await H.click('.it-machview tbody tr', 1); await sleep(300);
  const a7 = await H.st();
  await H.closeAll();
  await H.tool('regex');
  await H.set(['(a|b)*abb']);
  await sleep(600);
  const hasNfa = await page.evaluate(() => !!document.querySelector('.panel.open .it-autoview .it-a-q'));
  if (hasNfa) { await page.evaluate(() => { const g = document.querySelectorAll('.panel.open .it-autoview .it-a-q')[0]; const r = g.getBoundingClientRect(); const ev = (t) => g.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); }); await sleep(300); }
  const b7 = await H.st();
  check('LK07', 'Sequential machines: a row lights its state; Regular expressions: a state of the NFA lights its row', a7.q.join() === 'B' && /^B\|/.test(a7.rows[0] || '') && hasNfa && b7.q.length === 1 && b7.rows.length === 1, { a7, hasNfa, b7 });
  await H.ctx.close();
  // LK08
  const G = await open(browser, { lang: 'de', locale: 'de-DE', w: 360, dark: true });
  await G.tool('sets');
  await G.set(['U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}', '(A ∪ B) ∩ C']);
  await G.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-el')).find((x) => x.textContent === '3').click()); await sleep(200);
  const g1 = await G.st();
  await G.svgClick('.it-venn', 92, 82); await sleep(200);
  const g2 = await G.st();
  const lay = await G.page.evaluate(() => ({ W: document.documentElement.clientWidth, sw: Array.from(document.querySelectorAll('.panel.open')).pop().scrollWidth, cw: Array.from(document.querySelectorAll('.panel.open')).pop().clientWidth, pick: getComputedStyle(document.querySelector('.panel.open .it-el.sel, .panel.open .it-v-c.on') || document.body).getPropertyValue('--pick').trim() }));
  check('LK08', 'German, 360 px, dark: the words are German, the light in the colour of the dark theme, nothing wider than the screen', /^3: in A, C; nicht in B · im Ergebnis$/.test(g1.info[0] || '') && /^In A, nicht in B, C: 1, 5/.test(g2.info[0] || '') && lay.sw <= lay.cw + 1 && lay.pick === '#fb923c', { g1, g2, lay });
  await G.ctx.close();
  check('LK--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
