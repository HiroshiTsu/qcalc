// QCalc 2.2.1 (fix/tool-scripts-221; SV-1 to SV-5 of handoff/reviews/qcalc-impl4-all.md): the sizes read from an SVG drawing.
//   SG01 the flags of an arc written without spaces, as programs that make files small write them (a5 5 0 0110 0): the same circle
//   SG02 a rectangle with round corners (rx): its corners round, as every program draws them
//   SG03 sizes with a unit (width="50mm", cx="1in"): read; until then such a shape was not there, and nothing said so
//   SG04 width="100mm" without a viewBox: a unit of the drawing is a CSS pixel (1/96 in), not 1 mm
//   SG05 numbers with no space before "−" in translate(10-5) and points="0,0 10-5": read
//   SG06 a control: the same shapes written with spaces, as before; sizes with a viewBox
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-cadsvg221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('SG');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: {} });
    await H.tool('cad'); await sleep(1500);
    // the box (mm) and, of the first closed shape, the area
    const read = (inner, root) => H.page.evaluate(([inner, root]) => {
      const S = window.QCAD._;
      let d; try { d = S.readSvg('<svg xmlns="http://www.w3.org/2000/svg" ' + root + '>' + inner + '</svg>'); } catch (e) { return { err: e.code || String(e) }; }
      const b = S.bbox(d.ents), e = d.ents[0]; let a = 0;
      if (e.t === 'poly') e.pts.forEach((p, i) => { const q = e.pts[(i + 1) % e.pts.length]; a += p[0] * q[1] - q[0] * p[1]; });
      return { w: b[1] - b[0], h: b[3] - b[2], x: b[0], y: -b[3], n: d.ents.length, arcs: (e.arcs || []).map((q) => { const f = e.pts[q.from], g = e.pts[q.to % e.pts.length], on = (p) => Math.abs(Math.hypot(p[0] - q.c[0], p[1] - q.c[1]) - q.r) < 1e-6; return on(f) && on(g) ? q.r : 0; }), a: e.t === 'circle' ? Math.PI * e.r * e.r : Math.abs(a / 2) };
    }, [inner, root]);
    const MM = 'width="100mm" height="100mm" viewBox="0 0 100 100"', near = (a, b, t) => Math.abs(a - b) <= (t || 1e-6) * Math.max(1, Math.abs(b));
    const s1 = await read('<path d="M10 20a5 5 0 0110 0 5 5 0 01-10 0z"/>', MM), s1b = await read('<path d="M10 20a5 5 0 1110 0 5 5 0 11-10 0z"/>', MM);
    C.check('SG01', 'an arc with its flags written together', [s1, s1b].every((r) => near(r.w, 10, 1e-3) && near(r.h, 10, 5e-3) && near(r.x, 10, 1e-3) && near(r.a, 25 * Math.PI, 0.01)), { s1, s1b });
    const s2 = await read('<rect x="10" y="10" width="40" height="20" rx="5"/>', MM), s2b = await read('<rect x="0" y="0" width="40" height="20" rx="30" ry="4"/>', MM);
    C.check('SG02', 'a rectangle with round corners', near(s2.a, 800 - (4 - Math.PI) * 25, 1e-3) && near(s2.w, 40) && near(s2.h, 20) && near(s2b.a, 800 - (4 - Math.PI) * 80, 5e-3) && s2.arcs.join() === '5,5,5,5' && !s2b.arcs.length, { s2, s2b });
    const s3 = await read('<rect x="10mm" y="1cm" width="50mm" height="25mm"/>', 'width="200mm" height="200mm"'), s3b = await read('<circle cx="1in" cy="1in" r="0.5in"/>', '');
    C.check('SG03', 'sizes with a unit', near(s3.w, 50) && near(s3.h, 25) && near(s3.x, 10) && near(s3b.w, 25.4) && near(s3b.x, 12.7), { s3, s3b });
    const s4 = await read('<rect width="96" height="48"/>', 'width="100mm" height="100mm"');
    C.check('SG04', 'width="100mm" without a viewBox: 96 units are 1 in', near(s4.w, 25.4) && near(s4.h, 12.7), s4);
    const s5 = await read('<g transform="translate(10-5)"><polygon points="0,10 10,10 10-5"/></g>', MM);
    C.check('SG05', 'numbers with no space before the minus', near(s5.x, 10) && near(s5.w, 10) && near(s5.h, 15) && near(s5.a, 75), s5);
    const s6 = await read('<path d="M 10 20 a 5 5 0 0 1 10 0 a 5 5 0 0 1 -10 0 z"/>', MM), s6b = await read('<rect width="96" height="48"/>', ''), s6c = await read('<path d="M1.5.5l10-2e1H3v4"/>', MM);
    C.check('SG06', 'a control: written with spaces, no size, numbers run together in a path', near(s6.a, 25 * Math.PI, 0.01) && near(s6b.w, 25.4) && near(s6c.w, 10) && near(s6c.h, 20), { s6, s6b, s6c });
  } catch (e) { C.check('SG..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SG--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
