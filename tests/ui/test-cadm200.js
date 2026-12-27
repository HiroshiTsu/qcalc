// QCalc 2.0.0 (group 4, item 30): measuring with the CAD tool; every value checked against the geometry of the sample (made here)
//   CM01 2D distance: the centres of two holes of the plate (snapped to their centres), 102.956 = √(90² + 50²), Δx 90, Δy 50; a point
//        near the middle of an edge snaps to it
//   CM02 2D circle and arc: the hole ⌀ 32 (r 16, exact: “=”), the arc ⌀ 48 with its length 24·(140°) ≈ 58.6431 and its angle 140°
//   CM03 2D area: the outline (a corner rounded by a bulge of 90°, r 10): 9600 − 100 + 25π and 380 + 5π; an outline tapped by its corners
//        (0, 0) (110, 0) (0, 80) and closed on the first: 4400 and 190 + √(110² + 80²); the angle at (0, 0): 90°
//   CM04 a value kept in the history with its note (“sample-plate.dxf: Distance”), ≈; the table of what was measured (6 rows), copied
//   CM05 3D values of the part: size 60 × 60 × 8, surface, volume 8·(3600 − 2400 sin 7.5°), centroid (0, 0, 4), weight with aluminium
//        2.70 g/cm³, iron 7.85, a density typed (1.5); in cm: the weight in kg
//   CM06 3D on the vertices and edges: the distance of two corners 60 (the corner itself, not a vertex beside it on the edge), an edge 60
//        (its 12 pieces in one line), the hole’s edge ⌀ 20 (round: its 48 corners), the angle at a corner 90°, a point (−30, −30, 8)
//   CM07 German at 360 px, dark, text 200 %: the 2D measuring and the 3D values, nothing wider; no page errors
// Usage: node test-cadm200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9) * Math.max(1, Math.abs(b));
const num = (s) => { const m = String(s).replace(/[  ]/g, '').replace(/,(?=\d{3}\b)/g, '').replace(/−/g, '-').match(/-?[\d.]+(e-?\d+)?/); return m ? Number(m[0]) : NaN; };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const top = () => 'Array.from(document.querySelectorAll(".panel.open")).pop()';
  const res = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-mres .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]), top());
  const mode = async (k) => { await ev(([k, t]) => { const b = eval(t).querySelector('.cad-mode[data-m="' + k + '"]'); if (!b.classList.contains('on')) b.click(); }, [k, top()]); await sleep(200); };
  await ev(() => window.QalcCad.open({ sample: 'plate' }));
  await sleep(2500);
  await ev(() => window.QCAD._.state.view.cv.scrollIntoView({ block: 'center' }));
  await sleep(300);
  const tap2 = async (p, off) => { const s = await ev((p) => { const V = window.QCAD._.state.view, r = V.cv.getBoundingClientRect(), q = V.toScreen(p); return [r.left + q[0], r.top + q[1]]; }, p); await page.mouse.click(s[0] + (off ? off[0] : 0), s[1] + (off ? off[1] : 0)); await sleep(250); };
  // CM01
  await mode('dist'); await tap2([15, 15], [4, -3]); await tap2([105, 65], [-3, 4]);
  const d1 = await res();
  await mode('pt'); await tap2([120, 40]);
  const p1 = await res();
  check('CM01', '2D distance of the hole centres (snapped): ' + (d1[0] && d1[0][1]) + ', Δx 90, Δy 50; a point snapped to the middle of an edge: ' + (p1[0] && p1[0][1]),
    d1.length === 3 && near(num(d1[0][1]), Math.hypot(90, 50), 1e-5) && /^≈/.test(d1[0][1]) && d1[1][1] === '= 90 mm' && d1[2][1] === '= 50 mm' && p1[0] && /middle/.test(p1[0][0]) && /\(120, 45\) mm/.test(p1[0][1]), [d1, p1]);
  // CM02
  await mode('circ'); await tap2([76, 40]);
  const c1 = await res();
  await tap2([60, 64]);
  const c2 = await res();
  check('CM02', '2D circle ⌀ 32 r 16 (exact), arc ⌀ 48, its length ≈ 58.6431 and angle 140°',
    c1[0] && c1[0][1] === '= 32 mm' && c1[1][1] === '= 16 mm' && near(num(c1[2][1]), 32 * Math.PI, 1e-5) && c2[0] && c2[0][1] === '= 48 mm' && near(num(c2[2][1]), 24 * 140 * Math.PI / 180, 1e-5) && c2[3][1] === '= 140°', [c1, c2]);
  // CM03
  await mode('area'); await tap2([40, 70]);
  const a1 = await res();
  await tap2([60, 76]); // (between the arc and the top edge: not in a hole; inside the outline only)
  const a1b = await res();
  const angle = await (async () => { await mode('ang'); await tap2([0, 80], [3, 3]); await tap2([0, 0], [3, 3]); await tap2([110, 0], [-3, 3]); return res(); })();
  check('CM03', '2D area of the outline ' + (a1[0] && a1[0][1]) + ' (9500 + 25π), around ' + (a1[1] && a1[1][1]) + ' (380 + 5π); the same from a tap elsewhere inside; the angle at (0, 0): 90°',
    a1[0] && near(num(a1[0][1]), 9500 + 25 * Math.PI, 1e-5) && near(num(a1[1][1]), 380 + 5 * Math.PI, 1e-5) && a1b[0] && a1b[0][1] === a1[0][1] && angle[0] && angle[0][1] === '= 90°', [a1, a1b, angle]);
  // CM03b an outline by its corners (a fresh view: the tool's tap at the screen places of the corners)
  await ev(() => window.QCAD._.state.view.fit());
  await sleep(200);
  await mode('pt'); await mode('area');
  const poly = await ev(() => {
    const V = window.QCAD._.state.view, at = (p, d) => { const q = V.toScreen(p); V.onTap(q[0] + (d ? d[0] : 0), q[1] + (d ? d[1] : 0)); };
    at([-8, -8]); // outside the plate: an outline starts at this free point
    const r0 = document.querySelector('.panel.open .cad-mres').textContent;
    return r0;
  });
  // (the outline from a free point outside, then the corners (110, 0) and (0, 80), closed on the first point)
  await ev(() => { const V = window.QCAD._.state.view, at = (p) => { const q = V.toScreen(p); V.onTap(q[0], q[1]); }; at([110, 0]); at([0, 80]); at([-8, -8]); });
  await sleep(200);
  const pr = await res();
  const fp = await ev(() => { const V = window.QCAD._.state.view; return V.toWorld(...V.toScreen([-8, -8])); });
  const triA = Math.abs(((110 - fp[0]) * (80 - fp[1]) - (0 - fp[0]) * (0 - fp[1])) / 2), triP = Math.hypot(110 - fp[0], 0 - fp[1]) + Math.hypot(110, 80) + Math.hypot(0 - fp[0], 80 - fp[1]);
  check('CM03b', '2D outline by its corners: started outside, through the corners (110, 0) and (0, 80), closed on the first point: area ' + (pr[0] && pr[0][1]) + ', around ' + (pr[1] && pr[1][1]),
    /outline is started/.test(poly) && pr[0] && near(num(pr[0][1]), triA, 1e-5) && near(num(pr[1][1]), triP, 1e-5) && /3 corners/.test(await ev(() => document.querySelector('.panel.open .cad-tbl tbody tr:last-child').previousSibling.textContent)), [poly, pr, triA, triP]);
  // CM04 a value kept in the history; the table
  await mode('dist'); await tap2([15, 15]); await tap2([105, 65]);
  await ev((t) => eval(t).querySelector('.cad-mres .geo-row').click(), top());
  await sleep(500);
  await ev(() => Array.from(document.querySelectorAll('#sheet button')).find((b) => /Keep it in the history/.test(b.textContent)).click());
  await sleep(600);
  const hist = await ev(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).pop(); return { note: (it.querySelector('.h-note') || {}).textContent, res: (it.querySelector('.h-res') || {}).textContent, expr: (it.querySelector('.h-expr') || {}).textContent }; });
  const tab = await ev((t) => { const p = eval(t); return { rows: p.querySelectorAll('.cad-tbl tbody tr').length, head: Array.from(p.querySelectorAll('.cad-tbl th')).map((x) => x.textContent), first: Array.from(p.querySelectorAll('.cad-tbl tbody tr:first-child td')).map((x) => x.textContent) }; }, top());
  check('CM04', 'kept in the history with its note: ' + JSON.stringify(hist) + '; the table: ' + tab.rows + ' rows',
    hist.note === 'sample-plate.dxf: Distance' && /≈/.test(hist.res) && /102\.95/.test(hist.res.replace(/[  ]/g, '')) && tab.rows >= 10 && tab.head.join('|') === 'No.|Measured|Value|Unit|Where' && tab.first[1] === 'Distance', [hist, tab]);
  // CM05 3D values
  await ev(() => window.QalcCad.open({ sample: 'part' }));
  await sleep(3500);
  const vals = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-vrows .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]), top());
  const v1 = await vals();
  const vol = 8 * (3600 - 2400 * Math.sin(7.5 * Math.PI / 180)), area = 2 * (3600 - 2400 * Math.sin(7.5 * Math.PI / 180)) + 8 * 240 + 8 * 960 * Math.sin(3.75 * Math.PI / 180);
  const setMat = async (k, own) => { await ev(([k, own, t]) => { const p = eval(t), s = p.querySelector('.cad-mat'); s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); if (own !== undefined) { const i = p.querySelector('.cad-own'); i.value = own; i.dispatchEvent(new Event('input', { bubbles: true })); } }, [k, own, top()]); await sleep(200); return vals(); };
  const vIron = await setMat('iron'), vOwn = await setMat('own', '1.5');
  await setMat('aluminium');
  await ev(() => Array.from(document.querySelectorAll('.panel.open .cad-unit')).find((b) => b.dataset.u === 'cm').click());
  await sleep(300);
  const vcm = await ev(() => Array.from(document.querySelectorAll('.panel.open .cad-vals')).map((b) => Array.from(b.querySelectorAll('.geo-row')).map((r) => r.querySelector('.geo-val').textContent)));
  await ev(() => Array.from(document.querySelectorAll('.panel.open .cad-unit')).find((b) => b.dataset.u === 'mm').click());
  await sleep(300);
  const g = (v, k) => num((v.find((r) => r[0] === k) || [])[1]);
  check('CM05', '3D values: 60 × 60 × 8, surface ≈ ' + area.toFixed(3) + ', volume ≈ ' + vol.toFixed(2) + ', centroid (0, 0, 4), weight Al ' + (vol * 2.7 / 1000).toFixed(4) + ' g, iron, 1.5 g/cm³; in cm ≈ ' + (vol * 2.7 / 1000).toFixed(4) + ' kg',
    g(v1, 'Width (x)') === 60 && g(v1, 'Depth (y)') === 60 && g(v1, 'Height (z)') === 8 && near(g(v1, 'Surface area'), area, 1e-5) && near(g(v1, 'Volume'), vol, 1e-5) && /^\(0, 0, 4\) mm$/.test((v1.find((r) => r[0] === 'Centroid') || [])[1]) &&
    near(g(v1, 'Weight'), vol * 2.7 / 1000, 1e-5) && / g$/.test((v1.find((r) => r[0] === 'Weight') || [])[1]) && near(g(vIron, 'Weight'), vol * 7.85 / 1000, 1e-5) && near(g(vOwn, 'Weight'), vol * 1.5 / 1000, 1e-5) &&
    vcm.length >= 1 && vcm[vcm.length - 1].some((t) => / kg$/.test(t) && near(num(t), vol * 2.7 / 1000, 1e-5)), [v1, vIron, vOwn, vcm]);
  // CM06 3D picking (the view of the 3D graph: points on the left, away from its buttons)
  const scr = (p) => ev((p) => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), r = c.getBoundingClientRect(), s = M.P3(p); return [r.left + s[0], r.top + s[1]]; }, p);
  const tap3 = async (p, d) => { const s = await scr(p); await page.mouse.click(s[0] + (d ? d[0] : 0), s[1] + (d ? d[1] : 0)); await sleep(450); };
  await tap3([-30, -30, 8], [9, 2]); await tap3([-30, 30, 8], [3, 3]); // (with the 3D mode off: taps do nothing; mode chosen below)
  await mode('dist'); await tap3([-30, -30, 8], [9, 2]); await tap3([-30, 30, 8], [3, 3]);
  const m1 = await res();
  await mode('edge'); await tap3([-30, 0, 8], [0, 2]);
  const m2 = await res();
  await tap3([-10, 0, 8], [0, 1]);
  const m3 = await res();
  await mode('ang'); await tap3([-30, 30, 8]); await tap3([-30, -30, 8], [9, 2]); await tap3([-30, -30, 0], [3, 0]);
  const m4 = await res();
  await mode('pt'); await tap3([-30, -30, 8], [9, 2]);
  const m5 = await res();
  const marks = await ev(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model); return JSON.parse(c.dataset.model).cad; });
  check('CM06', '3D: distance of two corners 60, the straight edge 60, the hole ⌀ 20 (round), the angle at a corner 90°, the point (−30, −30, 8)',
    m1[0] && near(num(m1[0][1]), 60, 1e-9) && m2[0] && m2[0][0] === 'Edge' && near(num(m2[0][1]), 60, 1e-9) && m3[0] && /diameter/.test(m3[0][0]) && near(num(m3[0][1]), 20, 1e-6) && m4[0] && near(num(m4[0][1]), 90, 1e-9) &&
    m5[0] && m5[0][1] === '(−30, −30, 8) mm' && marks && marks.marks && marks.marks.pts === 1, [m1, m2, m3, m4, m5, marks]);
  // CM07 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true, pro: true });
  await G.page.evaluate(() => window.QalcCad.open({ sample: 'plate' }));
  await sleep(2500);
  await G.page.evaluate(() => document.querySelector('.panel.open .cad-mode[data-m="circ"]').click());
  await G.page.evaluate(() => { const V = window.QCAD._.state.view, q = V.toScreen([76, 40]); V.onTap(q[0], q[1]); });
  await sleep(300);
  const w1 = await G.wide();
  const gr = await G.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cad-mres .geo-row')).map((r) => r.textContent));
  await G.page.evaluate(() => window.QalcCad.open({ sample: 'part' }));
  await sleep(3500);
  const w2 = await G.wide();
  const gv = await G.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.cad-vrows .geo-name')).map((r) => r.textContent));
  check('CM07', 'German, 360 px, dark, text 200 %: the 2D measuring (' + gr[0] + ') and the 3D view with the values, nothing wider; no page errors',
    !w1.bad.length && w1.sw <= w1.W + 1 && !w2.bad.length && w2.sw <= w2.W + 1 && /Durchmesser/.test(gr[0] || '') && gv.includes('Volumen') && C.errors.length === 0, [w1, w2, gr, gv, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
