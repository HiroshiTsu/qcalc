// QCalc 2.0.0 (group 4, item 28): CAD drawings, DXF and SVG; the geometry read is checked here against what each file says
//   CD01 the sample plate (DXF): units mm from $INSUNITS, 4 layers, a block inserted as a 2 × 2 array (4 holes at the right places), the
//        rounded corner of the polyline (its points on the circle of radius 10 about (110, 10)), the arc, the text with ⌀; 120 × 88
//   CD02 layers: turned off and on, the shapes drawn change with them (and the size seen fits what is on)
//   CD03 units: $INSUNITS 1 is inches; no $INSUNITS: mm assumed and said; another unit chosen is shown
//   CD04 SVG: 80 mm wide with a viewBox 0 0 80 50 (1 unit = 1 mm), y turned up, a transform, a quadratic curve, a text; an SVG in pixels
//        (1 px = 25.4/96 mm); a script and onload in the file are never run
//   CD05 DXF parts: an ellipse, a clamped spline (from its first to its last control point), MTEXT without its codes, a dimension drawn
//        from its block, an old POLYLINE with VERTEX, Japanese text in Shift_JIS ($DWGCODEPAGE ANSI_932); a binary DXF, a broken DXF and
//        a DWG refused with a message
//   CD06 German at 360 px, dark, text 200 %: nothing wider; no page errors
// Usage: node test-cad200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9) * Math.max(1, Math.abs(b));
const dxfOf = (L) => L.join('\n');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const st = () => ev(() => { const S = window.QCAD._.state, p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { doc: S.doc ? { format: S.doc.format, unit: S.doc.unit, fileUnit: S.doc.fileUnit, n: S.doc.ents.length, layers: S.doc.layers.map((L) => [L.name, L.color, L.on, L.n]), ents: S.doc.ents } : null, drawn: S.view ? S.view.drawn : -1, info: (p.querySelector('.cad-info') || {}).textContent || '', msg: (p.querySelector('.cad-msg') || {}).textContent || '' }; });
  const load = async (name, text) => { await ev(([n, t]) => window.QalcCad.load(n, new TextEncoder().encode(t)), [name, text]); await sleep(1200); return st(); };
  await ev(() => window.QalcCad.open({ sample: 'plate' }));
  await sleep(2500);
  // CD01
  const s1 = await st();
  const E = s1.doc.ents, holes = E.filter((e) => e.t === 'circle' && near(e.r, 4.5)).map((e) => e.c.map((x) => Math.round(x * 1e6) / 1e6).join(',')).sort();
  const outline = E.find((e) => e.t === 'poly' && e.layer === 'OUTLINE');
  const corner = outline.pts.filter((p) => p[0] > 110 + 1e-9 && p[1] < 10 - 1e-9);
  const onArc = corner.length >= 3 && corner.every((p) => near(Math.hypot(p[0] - 110, p[1] - 10), 10, 1e-7));
  const arc = E.find((e) => e.t === 'arc'), text = E.find((e) => e.t === 'text' && e.layer === 'TEXT');
  check('CD01', 'the plate (DXF): mm, 4 layers, 4 holes of the block array at (15, 15) (105, 15) (15, 65) (105, 65), the rounded corner on its circle (' + corner.length + ' points), the arc 20°–160°, “PLATE t6 ⌀32”; 120 × 88 mm',
    s1.doc.unit === 'mm' && s1.doc.fileUnit === 'mm' && s1.doc.layers.length === 4 && holes.join(' ') === ['105,15', '105,65', '15,15', '15,65'].join(' ') && onArc &&
    arc && near(arc.a0, 20 * Math.PI / 180) && near(arc.a1, 160 * Math.PI / 180) && arc.r === 24 && text && text.s === 'PLATE t6 ⌀32' && /120 × 88 mm/.test(s1.info.replace(/ | /g, ' ')), [s1.doc.layers, holes, corner.length, arc, text && text.s, s1.info]);
  // CD02 layers
  const d0 = s1.drawn;
  await ev(() => Array.from(document.querySelectorAll('.panel.open .cad-layer')).find((c) => c.dataset.layer === 'HOLES').click());
  await sleep(300);
  const d1 = (await st()).drawn;
  await ev(() => Array.from(document.querySelectorAll('.panel.open .cad-layer')).find((c) => c.dataset.layer === 'HOLES').click());
  await sleep(300);
  const d2 = (await st()).drawn;
  const holesN = E.filter((e) => e.layer === 'HOLES').length;
  check('CD02', 'layers: HOLES off draws ' + holesN + ' shapes fewer (' + d0 + ' → ' + d1 + '), on again ' + d2, d1 === d0 - holesN && d2 === d0 && holesN === 5, [d0, d1, d2, holesN]);
  // CD03 units
  const inch = await load('inch.dxf', dxfOf(['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '1', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES', '0', 'LINE', '8', '0', '10', '0', '20', '0', '11', '3', '21', '4', '0', 'ENDSEC', '0', 'EOF']));
  const none = await load('none.dxf', dxfOf(['0', 'SECTION', '2', 'ENTITIES', '0', 'LINE', '8', '0', '10', '0', '20', '0', '11', '30', '21', '40', '0', 'ENDSEC', '0', 'EOF']));
  await ev(() => document.querySelector('.panel.open .cad-unit[data-u="cm"]').click());
  await sleep(200);
  const cm = await st();
  check('CD03', 'units: $INSUNITS 1 → in (3 × 4 in); none → mm assumed and said; cm chosen → 30 × 40 cm',
    inch.doc.unit === 'in' && /3 × 4 in/.test(inch.info.replace(/ | /g, ' ')) && none.doc.fileUnit === '' && none.doc.unit === 'mm' && /no units: mm is assumed/.test(none.info) && /30 × 40 cm/.test(cm.info.replace(/ | /g, ' ')), [inch.info, none.info, cm.info]);
  // CD04 SVG
  const svg1 = await load('logo.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="50mm" viewBox="0 0 80 50" onload="window.__cadX=1"><script>window.__cadY=1</script><g id="frame"><rect x="2" y="2" width="76" height="46" stroke="#1e88e5" fill="none"/></g>'
    + '<g id="mark" transform="translate(40 25)"><circle cx="0" cy="0" r="15" stroke="#f4511e" fill="none"/><path d="M -10 0 L 0 -10 L 10 0 Q 0 14 -10 0 Z" fill="none"/></g><g id="text"><text x="40" y="46" font-size="5" text-anchor="middle">QCALC</text></g></svg>');
  const rect = svg1.doc.ents.find((e) => e.layer === 'frame'), circ = svg1.doc.ents.find((e) => e.t === 'circle'), path = svg1.doc.ents.find((e) => e.t === 'poly' && e.layer === 'mark'), txt = svg1.doc.ents.find((e) => e.t === 'text');
  const qMid = path ? path.pts.reduce((m, p) => (p[1] < m[1] ? p : m), [0, 1e9]) : null;
  const svg2 = await load('px.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><line x1="0" y1="0" x2="96" y2="0" stroke="black"/></svg>');
  const ln = svg2.doc.ents[0];
  const ran = await ev(() => [window.__cadX, window.__cadY]);
  check('CD04', 'SVG: 1 unit = 1 mm, the rect 76 × 46 from (2, −2), the circle r 15 at (40, −25), the curve reaching y = −32 (Q: 25 + 7), the text; 96 px = 25.4 mm; script and onload not run',
    rect && near(rect.pts[0][0], 2) && near(rect.pts[0][1], -2) && near(rect.pts[2][0], 78) && near(rect.pts[2][1], -48) && circ && near(circ.r, 15) && near(circ.c[0], 40) && near(circ.c[1], -25) &&
    qMid && near(qMid[1], -32, 1e-6) && txt && txt.s === 'QCALC' && ln && near(ln.b[0], 25.4, 1e-9) && ran[0] === undefined && ran[1] === undefined && svg1.doc.layers.map((L) => L[0]).join(',') === 'frame,mark,text', [rect, circ, qMid, txt && txt.s, ln, ran, svg1.doc.layers]);
  // CD05 DXF parts
  const parts = await load('parts.dxf', dxfOf(['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC',
    '0', 'SECTION', '2', 'BLOCKS', '0', 'BLOCK', '2', '*D1', '10', '0', '20', '0', '0', 'LINE', '8', '0', '10', '0', '20', '-5', '11', '50', '21', '-5', '0', 'MTEXT', '8', '0', '10', '25', '20', '-4', '40', '3', '1', '50', '0', 'ENDBLK', '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'ELLIPSE', '8', 'E', '10', '0', '20', '0', '11', '20', '21', '0', '40', '0.5', '41', '0', '42', '6.283185307179586',
    '0', 'SPLINE', '8', 'S', '70', '0', '71', '3', '72', '8', '73', '4', '40', '0', '40', '0', '40', '0', '40', '0', '40', '1', '40', '1', '40', '1', '40', '1', '10', '0', '20', '0', '10', '10', '20', '20', '10', '30', '20', '20', '10', '40', '20', '0',
    '0', 'MTEXT', '8', 'T', '10', '0', '20', '30', '40', '3', '1', '{\\fArial|b1;Line one}\\PLine two %%d',
    '0', 'DIMENSION', '8', 'D', '2', '*D1', '10', '50', '20', '-5', '70', '0', '42', '50',
    '0', 'POLYLINE', '8', 'P', '66', '1', '70', '1', '0', 'VERTEX', '8', 'P', '10', '0', '20', '50', '0', 'VERTEX', '8', 'P', '10', '10', '20', '50', '0', 'VERTEX', '8', 'P', '10', '10', '20', '60', '0', 'SEQEND',
    '0', 'ENDSEC', '0', 'EOF']));
  const pe = parts.doc ? parts.doc.ents : [];
  const ell = pe.find((e) => e.layer === 'E'), spl = pe.find((e) => e.layer === 'S'), mt = pe.find((e) => e.layer === 'T'), dims = pe.filter((e) => e.layer === 'D'), pl = pe.find((e) => e.layer === 'P');
  // Shift_JIS: “図面” is 0x90 0x7D 0x96 0xCA
  const sj = await ev(async () => {
    const head = '0\nSECTION\n2\nHEADER\n9\n$DWGCODEPAGE\n3\nANSI_932\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nTEXT\n8\n0\n10\n0\n20\n0\n40\n5\n1\n', tail = '\n0\nENDSEC\n0\nEOF';
    const a = new TextEncoder().encode(head), b = new Uint8Array([0x90, 0x7D, 0x96, 0xCA]), c = new TextEncoder().encode(tail), all = new Uint8Array(a.length + b.length + c.length);
    all.set(a); all.set(b, a.length); all.set(c, a.length + b.length);
    await window.QalcCad.load('sjis.dxf', all); await new Promise((r) => setTimeout(r, 1000));
    const S = window.QCAD._.state; return S.doc && S.doc.ents[0] ? S.doc.ents[0].s : '';
  });
  const bin = await ev(async () => { const b = new TextEncoder().encode('AutoCAD Binary DXF\r\n\x1a\x00' + 'x'.repeat(40)); await window.QalcCad.load('b.dxf', b); await new Promise((r) => setTimeout(r, 800)); return document.querySelector('.panel.open .cad-msg').textContent; });
  const broken = await ev(async () => { await window.QalcCad.load('x.dxf', new TextEncoder().encode('0\nSECTION\nfoo\nbar\n')); await new Promise((r) => setTimeout(r, 800)); return document.querySelector('.panel.open .cad-msg').textContent; });
  const dwg = await ev(async () => { await window.QalcCad.load('plan.dwg', new TextEncoder().encode('AC1032' + 'x'.repeat(100))); await new Promise((r) => setTimeout(r, 500)); return document.querySelector('.panel.open .cad-msg').textContent; });
  check('CD05', 'DXF: ellipse 20 × 10, clamped spline (0, 0) → (40, 0), MTEXT “Line one / Line two °”, the dimension from its block (line + 50), POLYLINE closed with 3 vertices, Shift_JIS “図面”; binary, broken and DWG said',
    ell && ell.ellipse && near(ell.ellipse.a, 20) && near(ell.ellipse.b, 10) && ell.closed && spl && near(spl.pts[0][0], 0) && near(spl.pts[spl.pts.length - 1][0], 40, 1e-6) && mt && mt.s === 'Line one\nLine two °' &&
    dims.length === 2 && dims.some((e) => e.t === 'text' && e.s === '50') && pl && pl.closed && pl.pts.length === 3 && sj === '図面' && /binary/.test(bin) && /could not be read/.test(broken) && /DWG files cannot be read/.test(dwg),
    [ell && ell.ellipse, spl && [spl.pts[0], spl.pts[spl.pts.length - 1]], mt && mt.s, dims.map((d) => d.t + ':' + (d.s || '')), pl && pl.pts, sj, bin, broken, dwg]);
  // CD06 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true, pro: true });
  await G.page.evaluate(() => window.QalcCad.open({ sample: 'plate' }));
  await sleep(2500);
  const w = await G.wide();
  const gi = await G.page.evaluate(() => (document.querySelector('.panel.open .cad-info') || {}).textContent || '');
  check('CD06', 'German, 360 px, dark, text 200 %: nothing wider; “Formen … Ebenen”; no page errors', !w.bad.length && w.sw <= w.W + 1 && /Formen/.test(gi) && /Ebenen/.test(gi) && C.errors.length === 0, [w, gi, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
