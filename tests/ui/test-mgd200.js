// QCalc 2.0.0 (the review of 12-06 18:11): diagrams for the four modes of "OR, projects and accounting" that had none, linked with the
// answer and the table (a tap on one lights the same thing in the others), against SciPy (norm.cdf)
//   MD01 three-point: the normal curve of the whole with te, ±1σ, ±2σ and the part up to the due time filled; the probability on the
//        diagram the same as the answer's (26: ≈ 68.75 %); one bar for each task (O to P, M, te)
//   MD02 the due line moved by a finger to 28: the probability follows while moving, on letting go the due field says 28 and the answer
//        ≈ 88.91 %; the arrow key moves it by a tenth (26.1: ≈ 70.03 %) and keeps the focus on the handle; empty due: "drag" said, no fill
//   MD03 linked: the Total row lights te in the answer and the te line; a task's bar lights its row; tapped again: off
//   MD04 EVM: PV, EV and AC as lines to today, BAC and the forecast EAC; SV and CV arrows red when behind and over (down from PV and AC to
//        EV), green when ahead and under; the SV row lights the "behind schedule" of the answer and both SV arrows (the chart and today
//        enlarged)
//   MD05 EVM with lists for each period: 3 points each for EV and AC, the PV plan dashed to its end, EAC ≈ 1421.05 at about period 7.1;
//        EV and AC of different lengths said
//   MD06 depreciation: two bars a year (straight-line and declining), the book value lines of both, the chosen one thicker; the end
//        values on the chosen line are the table's; the salvage line; a year's row lights its bars and point
//   MD07 function points: the stacked bars by type, the adjusted one each type × VAF (1.07), the difference +6.37; the EI row lights EI in
//        both bars and the legend; without VAF one bar only
//   MD08 German at 360 px, dark, text 200 %: no text of these diagrams cut (counted), none wider than the screen, the page not wider;
//        no page errors
// Usage: node test-mgd200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[\u2009\u202f\u00a0]/g, '');
const close = (x, w, tol) => Math.abs(x - w) <= tol;
const pnum = (t) => { const m = /(-?\d+(?:[.,]\d+)?)\s*%/.exec(sp(t).replace(/−/g, '-')); return m ? Number(m[1].replace(',', '.')) : NaN; };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const inForm = (sel) => '.panel.open .it-form:not([hidden]) ' + sel;
  await H.openTool('mgmt');
  await H.mode('three');
  const t1 = await H.set({ x: 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', due: '26' });
  const d1 = await ev(() => {
    const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), s = f.querySelector('svg.it-mgd-norm');
    if (!s) return null;
    const txt = Array.from(s.querySelectorAll('text')).filter((t) => t.style.display !== 'none').map((t) => t.textContent);
    return { txt, fill: (s.querySelector('.it-mgd-fill').getAttribute('d') || '').length, sd: s.querySelectorAll('[data-lk="sd"]').length, te: !!s.querySelector('[data-lk="te"] line'), bars: f.querySelectorAll('svg.it-mgd [data-lk^="t"] .it-mgd-op').length, dots: f.querySelectorAll('svg.it-mgd .it-mgd-ted').length };
  });
  const pTxt = d1 ? d1.txt.find((t) => /^P\(T ≤/.test(t)) : '';
  check('MD01', 'three-point: curve, te, ±1σ ±2σ, filled to 26, P on the diagram ≈ 68.75 % = the answer; 3 task bars', d1 && d1.fill > 50 && d1.sd === 4 && d1.te && /^P\(T ≤ 26\) ≈ 68\.75 %$/.test(sp(pTxt)) &&
    close(pnum(t1.notes[0]), 68.7465, 0.006) && d1.bars === 3 && d1.dots >= 3 && ['−2σ', '−1σ', '+1σ', '+2σ'].every((x) => d1.txt.includes(x)) && d1.txt.some((t) => /^te ≈ 24\.6667$/.test(sp(t))), [d1, pTxt, t1.notes]);
  // drag the due line to 28: the x of 28 from the te and σ lines' places
  const geo = await ev(() => {
    const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) svg.it-mgd-norm');
    s.scrollIntoView({ block: 'center' });
    const r = s.getBoundingClientRect(), k = r.width / 320;
    const xs = (sel) => Number(s.querySelector(sel).getAttribute('x1'));
    const te = xs('[data-lk="te"] line'), sds = Array.from(s.querySelectorAll('[data-lk="sd"] line')).map((l) => Number(l.getAttribute('x1')));
    const sdPx = (Math.max(...sds) - Math.min(...sds)) / 4;
    return { left: r.left, top: r.top, k, te, sdPx, h: r.height };
  });
  const xOf = (v) => geo.left + (geo.te + (v - 74 / 3) / Math.sqrt(67 / 9) * geo.sdPx) * geo.k;
  await page.mouse.move(xOf(25), geo.top + geo.h * 0.6);
  await page.mouse.down();
  await page.mouse.move(xOf(27), geo.top + geo.h * 0.6, { steps: 4 });
  const mid = await ev(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) svg.it-mgd-norm text')).map((t) => t.textContent).find((t) => /^P\(T/.test(t)) || '');
  await page.mouse.move(xOf(28), geo.top + geo.h * 0.6, { steps: 4 });
  await page.mouse.up();
  await sleep(900);
  const t2 = await H.state();
  const due2 = await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) .it-in[data-k="due"]').value);
  // the arrow key from 26
  await H.set({ due: '26' });
  await page.focus(inForm('.it-mgd-hg'));
  await page.keyboard.press('ArrowRight');
  await sleep(900);
  const t3 = await H.state();
  const k3 = await ev(() => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); return { due: f.querySelector('.it-in[data-k="due"]').value, focus: document.activeElement && document.activeElement.classList.contains('it-mgd-hg') }; });
  const t4 = await H.set({ due: '' });
  const e4 = await ev(() => { const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) svg.it-mgd-norm'); return { fill: s.querySelector('.it-mgd-fill').getAttribute('d'), hint: Array.from(s.querySelectorAll('text')).filter((t) => t.style.display !== 'none').map((t) => t.textContent).some((t) => /Drag/.test(t)) }; });
  check('MD02', 'due moved by a finger: P follows while moving; let go at 28: field 28, ≈ 88.91 %; → key: 26.1, ≈ 70.03 %, focus kept; empty: drag said, no fill',
    /^P\(T ≤ 27(\.\d)?\)/.test(mid) && Math.abs(Number(due2) - 28) <= 0.1 && close(pnum(t2.notes[0]), 100 * 0.8890884, 0.6) && k3.due === '26.1' && close(pnum(t3.notes[0]), 70.0323, 0.006) && k3.focus && !e4.fill && e4.hint && !t4.notes.length,
    [mid, due2, t2.notes, k3, t3.notes, e4]);
  // linked: the Total row, a task's bar, again off
  await H.set({ due: '26' });
  const lit = () => ev(() => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); return Array.from(f.querySelectorAll('.lk-on')).map((x) => x.tagName.toLowerCase() + ':' + x.dataset.lk); });
  const clickLk = (k, where) => ev(([k, where]) => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); const x = f.querySelector((where || '') + '[data-lk="' + k + '"]'); x.scrollIntoView({ block: 'center' }); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [k, where || '']);
  await clickLk('te', 'tr');
  const l1 = await lit();
  await clickLk('t1', 'g');
  const l2 = await lit();
  await clickLk('t1', 'tr');
  const l3 = await lit();
  check('MD03', 'the Total row lights te in the answer and the te line; the Build bar lights its row; again: off',
    l1.includes('tr:te') && l1.includes('span:te') && l1.includes('g:te') && l2.length === 2 && l2.includes('tr:t1') && l2.includes('g:t1') && l3.length === 0, [l1, l2, l3]);
  // EVM
  await H.mode('evm');
  const v1 = await H.set({ bac: '1000', pv: '400', ev: '350', ac: '420' });
  const ar = () => ev(() => {
    const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), o = {};
    for (const k of ['sv', 'cv']) o[k] = Array.from(f.querySelectorAll('svg.it-mgd g[data-lk="' + k + '"]')).map((g) => { const l = g.querySelector('line'); return { cls: (g.querySelector('.it-mgd-arh') || {}).getAttribute ? g.querySelector('.it-mgd-arh').getAttribute('class') : '', down: l ? Number(l.getAttribute('y2')) > Number(l.getAttribute('y1')) : null }; });
    o.lines = f.querySelectorAll('svg.it-mgd .it-ch-l.c2, svg.it-mgd .it-ch-l.c4, svg.it-mgd .it-ch-l.c6').length;
    o.bac = !!f.querySelector('svg.it-mgd [data-lk="bac"] line'); o.eac = !!f.querySelector('svg.it-mgd [data-lk="eac"] path');
    o.txt = Array.from(f.querySelectorAll('svg.it-mgd text')).map((t) => t.textContent);
    return o;
  });
  const a1 = await ar();
  await clickLk('sv', 'tr');
  const l4 = await lit();
  const v2 = await H.set({ bac: '2000', pv: '800', ev: '900', ac: '750' });
  const a2 = await ar();
  check('MD04', 'EVM: lines, BAC, EAC; SV and CV red, down to EV; ahead and under green, up; the SV row lights the answer\'s "behind schedule" and both SV arrows',
    a1.lines >= 4 && a1.bac && a1.eac && a1.sv.length === 2 && a1.cv.length === 2 && a1.sv.concat(a1.cv).every((x) => /bad/.test(x.cls) && x.down !== false) && a1.txt.includes('SV −50') && a1.txt.includes('CV −70') &&
    l4.filter((x) => x === 'g:sv').length === 2 && l4.includes('span:sv') && l4.includes('tr:sv') && !l4.some((x) => /cv/.test(x)) && sp(v1.ans).startsWith('behind schedule, over budget') &&
    a2.sv.concat(a2.cv).every((x) => /good/.test(x.cls) && x.down !== true) && sp(v2.ans).startsWith('ahead of schedule, under budget'), [a1, l4, a2, v2.ans]);
  const v3 = await H.set({ bac: '1200', pv: '100 250 450 700 950 1200', ev: '90 220 380', ac: '110 260 450' });
  const a3 = await ev(() => {
    const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), s = f.querySelector('svg.it-mgd');
    return { ev: s.querySelectorAll('.it-ch-d.c4').length, ac: s.querySelectorAll('.it-ch-d.c6').length, pv: s.querySelectorAll('.it-ch-d.c2').length, plan: s.querySelectorAll('.it-mgd-plan').length,
      today: Number(s.querySelector('.it-mgd-today').getAttribute('x1')), eacX: Number(s.querySelector('.it-mgd-eacv').getAttribute('x1')), pvEnd: Number(/([\d.]+) [\d.]+$/.exec(s.querySelector('.it-mgd-plan').getAttribute('d'))[1]) };
  });
  const v4 = await H.set({ ac: '110 260' });
  // the forecast end at 6 ÷ SPI ≈ 7.105 periods: its place between today (3) and the end of PV (6) scaled
  const per = (a3.pvEnd - a3.today) / 3, tfx = (a3.eacX - a3.today) / per + 3;
  check('MD05', 'EVM lists: 3 points of EV and AC, PV 6 with the plan dashed, EAC ≈ 1421.05 at ≈ period 7.1; EV and AC of different lengths said',
    a3.ev === 3 && a3.ac === 3 && a3.pv === 3 && a3.plan === 1 && /EAC ≈ 1421\.05/.test(sp(v3.notes[0])) && close(tfx, 7.105, 0.05) && /EV and AC need as many values/.test(v4.msg), [a3, tfx, v3.notes, v4.msg]);
  // depreciation
  await H.mode('dep');
  const s1 = await H.set({ c: '1000000', n: '5', sal: '100000', m: 'db', r: '' });
  const g1 = await ev(() => {
    const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), s = f.querySelector('svg.it-mgd');
    const ax = s.querySelectorAll('.it-ch-ax')[0], base = Number(ax.getAttribute('y1'));
    const topT = Array.from(s.querySelectorAll('text')).find((t) => t.getAttribute('text-anchor') === 'end' && /1/.test(t.textContent)), top = Number(topT.getAttribute('y')) - 4;
    return { b1: s.querySelectorAll('g[data-lk^="y"] rect.it-mgd-b1').length, b2: s.querySelectorAll('g[data-lk^="y"] rect.it-mgd-b2').length, l1: s.querySelector('.it-mgd-l1').getAttribute('class'), l2: s.querySelector('.it-mgd-l2').getAttribute('class'),
      sal: s.querySelectorAll('.it-ch-l.c5').length, pts: Array.from(s.querySelectorAll('.it-mgd-pt')).map((c) => (base - Number(c.getAttribute('cy'))) / (base - top) * 1000000) };
  });
  const endCol = s1.rows.slice(1).map((r) => Number(sp(r[4]).replace(/,/g, '')));
  await clickLk('y3', 'tr');
  const l5 = await lit();
  check('MD06', 'depreciation: 5 + 5 bars, both lines, the declining one chosen (thicker), salvage line; points = the table\'s end values; row 3 lights year 3',
    g1.b1 === 5 && g1.b2 === 5 && /sel/.test(g1.l2) && !/sel/.test(g1.l1) && g1.sal >= 1 && g1.pts.length === 5 && g1.pts.every((v, i) => close(v, endCol[i], 2500)) && endCol.join(' ') === '600000 360000 216000 129600 100000' &&
    l5.length === 2 && l5.includes('tr:y3') && l5.includes('g:y3'), [g1, endCol, l5]);
  // function points
  await H.mode('fp');
  const f1 = await H.set({ x: 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', tdi: '42', prod: '10' });
  const p1 = await ev(() => {
    const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'), s = f.querySelector('svg.it-mgd');
    const segs = Array.from(s.querySelectorAll('g[data-lk="fpEI"] rect.it-mgd-fp')).map((r) => Number(r.getAttribute('width')) + 1);
    return { n: s.querySelectorAll('rect.it-mgd-fp').length, ei: segs, txt: Array.from(s.querySelectorAll('text')).map((t) => t.textContent) };
  });
  await clickLk('fpEI', 'tr');
  const l6 = await lit();
  const f2 = await H.set({ tdi: '' });
  const p2 = await ev(() => { const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden]) svg.it-mgd'); return { n: s.querySelectorAll('rect.it-mgd-fp').length, outline: !!s.querySelector('g[data-lk="fpA"] .it-mgd-fpo') }; });
  check('MD07', 'FP: 5 types × 2 bars + legend, adjusted EI = 1.07 × EI, +6.37; the EI row lights EI in both bars and the legend; without VAF one bar',
    p1.n === 15 && close(p1.ei[1] / p1.ei[0], 1.07, 0.02) && p1.txt.some((t) => /^\+6\.37 \(VAF 1\.07\)$/.test(t)) && p1.txt.includes('EI 23') && l6.filter((x) => x === 'g:fpEI').length === 3 && l6.includes('tr:fpEI') &&
    sp(f1.ans) === 'FP = 97.37 (UFP = 91)' && p2.n === 10 && p2.outline && f2.ansV === 'FP = 91', [p1, l6, p2, f2.ansV]);
  // German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('mgmt');
  const cases = [['three', { x: 'Entwurf 4 6 10\nImplementierung und Integrationstest 8 12 22\nTest 3 5 9', due: '26' }], ['three', { x: '設計 4 6 10\n実装とテストの準備 8 12 22', due: '15' }],
    ['evm', { bac: '1000', pv: '400', ev: '350', ac: '420' }], ['evm', { bac: '1200', pv: '100 250 450 700 950 1200', ev: '90 220 380', ac: '110 260 450' }], ['evm', { bac: '2000000', pv: '800000', ev: '900000', ac: '750000' }],
    ['dep', { c: '1000000', n: '5', sal: '100000', m: 'sl', r: '' }], ['dep', { c: '12345678', n: '20', sal: '0', m: 'db', r: '' }],
    ['fp', { x: 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', tdi: '42', prod: '10' }], ['fp', { x: '外部入力 5 0 0\n外部出力 3 0 0\n内部論理ファイル 2 0 0', tdi: '5', prod: '' }]];
  const res = [];
  let cur = '';
  for (const [m, v] of cases) {
    if (m !== cur) { await G.mode(m); cur = m; }
    await G.set(v);
    await sleep(200);
    const r = await G.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, o = { svgs: 0, texts: 0, cut: [], wide: [], page: document.documentElement.scrollWidth };
      for (const s of p.querySelectorAll('.it-form:not([hidden]) svg.it-mgd')) {
        o.svgs++; s.scrollIntoView({ block: 'center' });
        const box = s.parentNode.getBoundingClientRect(), sb = s.getBoundingClientRect();
        if (box.right > W + 0.5 || box.left < -0.5 || sb.right > W + 0.5) o.wide.push(Math.round(sb.left) + '…' + Math.round(sb.right));
        for (const t of s.querySelectorAll('text')) { if (!t.textContent.trim() || getComputedStyle(t).display === 'none') continue; o.texts++; const q = t.getBoundingClientRect(); if (q.left < sb.left - 0.5 || q.right > sb.right + 0.5 || q.top < sb.top - 0.5 || q.bottom > sb.bottom + 0.5 || q.right > W + 0.5) o.cut.push(t.textContent); }
      }
      return o;
    });
    res.push([m, r, await G.wide()]);
  }
  const bad = res.filter(([, r, w]) => !r.svgs || r.cut.length || r.wide.length || r.page > 360 || w.bad.length);
  check('MD08', 'German, 360 px, dark, text 200 %: ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' texts in ' + res.reduce((t, [, r]) => t + r.svgs, 0) + ' diagrams of ' + cases.length + ' cases, none cut, none wider; no page errors',
    bad.length === 0 && C.errors.length === 0, [bad, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
