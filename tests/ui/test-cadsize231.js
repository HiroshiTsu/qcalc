// QCalc 2.3.2 (fix/more-6d-231, CB-1): the size of a drawing with curves. Until then it was measured from the points that a curve is drawn with, and the outermost
// place of a curve is mostly between two of them: a slot 50.737 wide was said to be 50.728. The right values here are from formulas.
//   CB01 a polyline with arcs (bulges) that is turned: the arcs by their centers
//   CB02 an ellipse that is turned: 2·√(a²cos²φ + b²sin²φ); a circle in a block stretched one way only (an ellipse too)
//   CB03 a Bézier curve of an SVG; CB04 a B-spline (its top between two knots, and near its end)
//   CB05 controls: a polygon, a circle, a rectangle with round corners and a line, exact as before; a corner is not rounded off
//   CB06 the line under the name of the drawing says it
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-cadsize231.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CB');
const ent = (...l) => l.map(([c, v]) => c + '\n' + v).join('\n') + '\n';
const dxf = (ents, blocks) => ent([0, 'SECTION'], [2, 'HEADER'], [9, '$INSUNITS'], [70, 4], [0, 'ENDSEC']) + (blocks ? ent([0, 'SECTION'], [2, 'BLOCKS']) + blocks + ent([0, 'ENDSEC']) : '') + ent([0, 'SECTION'], [2, 'ENTITIES']) + ents + ent([0, 'ENDSEC'], [0, 'EOF']);
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-6) * Math.max(1, Math.abs(b));
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: {} });
    await H.tool('cad'); await sleep(1500);
    const size = (kind, text) => H.page.evaluate(([kind, text]) => { const d = kind === 'dxf' ? window.CADP().read('a.dxf', new TextEncoder().encode(text)) : window.QCAD._.readSvg(text), b = window.QCAD._.bbox(d.ents); return { w: b[1] - b[0], h: b[3] - b[2], n: d.ents.length }; }, [kind, text]);
    // a slot: two sides of length L and half circles of radius r, turned by f: L·cos f + 2r wide
    const L = 40, r = 6, f = 0.37, c = Math.cos(f), s = Math.sin(f), at = (x, y) => [x * c - y * s, x * s + y * c], slot = [[at(0, -r), 0], [at(L, -r), 1], [at(L, r), 0], [at(0, r), 1]];
    const s1 = await size('dxf', dxf(ent([0, 'LWPOLYLINE'], [8, '0'], [90, 4], [70, 1], ...slot.flatMap(([p, b]) => [[10, p[0]], [20, p[1]], [42, b]]))));
    C.check('CB01', 'a slot that is turned', near(s1.w, L * c + 2 * r) && near(s1.h, L * s + 2 * r), [s1, L * c + 2 * r, L * s + 2 * r]);
    const a = 20, b = 7, g = 0.61, s2 = await size('dxf', dxf(ent([0, 'ELLIPSE'], [8, '0'], [10, 3], [20, 4], [30, 0], [11, a * Math.cos(g)], [21, a * Math.sin(g)], [31, 0], [40, b / a], [41, 0], [42, 2 * Math.PI])));
    const s2b = await size('dxf', dxf(ent([0, 'INSERT'], [8, '0'], [2, 'B'], [10, 0], [20, 0], [41, 2], [42, 0.7], [50, g * 180 / Math.PI]), ent([0, 'BLOCK'], [2, 'B'], [10, 0], [20, 0], [0, 'CIRCLE'], [8, '0'], [10, 0], [20, 0], [40, 10], [0, 'ENDBLK'])));
    const W = (a, b, t) => 2 * Math.hypot(a * Math.cos(t), b * Math.sin(t));
    C.check('CB02', 'an ellipse that is turned, a circle stretched', near(s2.w, W(a, b, g)) && near(s2.h, W(b, a, g)) && near(s2b.w, W(20, 7, g)) && near(s2b.h, W(7, 20, g)), [s2, s2b, W(a, b, g), W(b, a, g)]);
    // y = 3t(1−t)²·30 + 3t²(1−t)·80 of the points 0, 30, 80, 0; its top where the derivative is 0
    const y = (t) => 90 * t * (1 - t) ** 2 + 240 * t * t * (1 - t), A = 3 * (90 - 240), B = 2 * (240 - 180), D = 90, t0 = (-B - Math.sqrt(B * B - 4 * A * D)) / (2 * A);
    const s3 = await size('svg', '<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="100mm" viewBox="0 0 100 100"><path d="M0 0C10 30 70 80 90 0"/></svg>');
    C.check('CB03', 'a Bézier curve of an SVG', near(s3.w, 90) && near(s3.h, y(t0)), [s3, y(t0)]);
    // the same as a B-spline of one piece (its knots 0 0 0 0 1 1 1 1); and a parabola whose top is on its last sixteenth
    const spl = (p, U, P) => dxf(ent([0, 'SPLINE'], [8, '0'], [70, 8], [71, p], [72, U.length], [73, P.length], ...U.map((u) => [40, u]), ...P.flatMap(([x, y]) => [[10, x], [20, y], [30, 0]])));
    const s4 = await size('dxf', spl(3, [0, 0, 0, 0, 1, 1, 1, 1], [[0, 0], [10, 30], [70, 80], [90, 0]])), s4b = await size('dxf', spl(2, [0, 0, 0, 1, 1, 1], [[0, 0], [5, 10], [10, 9.8]]));
    const top = (() => { const q = (t) => 20 * t * (1 - t) + 9.8 * t * t, t = 20 / (2 * 10.2); return q(t); })();
    C.check('CB04', 'a B-spline, its top near its end', near(s4.h, y(t0)) && near(s4b.h, top) && near(s4b.w, 10), [s4, y(t0), s4b, top]);
    const s5 = await size('dxf', dxf(ent([0, 'LWPOLYLINE'], [8, '0'], [90, 3], [70, 1], [10, 0], [20, 0], [10, 10], [20, 0.5], [10, 4], [20, 7])) ), s5b = await size('dxf', dxf(ent([0, 'CIRCLE'], [8, '0'], [10, 1], [20, 2], [40, 3.3]) + ent([0, 'LINE'], [8, '0'], [10, 0], [20, 0], [11, 9], [21, 1])));
    const s5c = await size('svg', '<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="100mm" viewBox="0 0 100 100"><rect x="10" y="10" width="40" height="20" rx="5"/><path d="M60 60C60 70 70 80 80 80L95 60"/></svg>');
    C.check('CB05', 'a polygon, a circle and a line, round corners, a corner after a curve', s5.w === 10 && s5.h === 7 && near(s5b.w, 11.3, 1e-9) && near(s5b.h, 6.6, 1e-9) && near(s5c.w, 85, 1e-9) && near(s5c.h, 70, 1e-9), [s5, s5b, s5c]);
    await H.page.evaluate((t) => window.QCAD.load('slot.dxf', new TextEncoder().encode(t)), dxf(ent([0, 'LWPOLYLINE'], [8, '0'], [90, 4], [70, 1], ...slot.flatMap(([p, b]) => [[10, p[0]], [20, p[1]], [42, b]]))));
    await H.page.waitForFunction(() => /slot/.test((document.querySelector('.panel.open .cad-name') || {}).textContent || ''), null, { timeout: 20000 });
    const said = await H.page.evaluate(() => document.querySelector('.panel.open .cad-sub').textContent), num = (said.match(/[\d.,]+ × [\d.,]+/) || [''])[0].split(' × ').map((x) => Number(x.replace(',', '.'))); // num-ok: draw
    C.check('CB06', 'the size under the name', near(num[0], L * c + 2 * r, 5e-6) && near(num[1], L * s + 2 * r, 5e-6), said);
  } catch (e) { C.check('CB..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('CB--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
