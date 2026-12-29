// QCalc 2.0.0 (the review of 12-07 04:18, items 28–32 checked with files that QCalc did not make): the CAD tool with STEP and IGES files
// written here without a library (lib-cadfiles.js), of the kinds the reviewer opened
//   CF01 an IGES of faces (the most usual kind; IGESControl_Writer's mode 0): the plate 100 × 60 × 8 with two holes ⌀10, each face on
//        its own, not joined: a closed shape (the gaps within the error of its triangles, said), holes ⌀10 × 2, the volume 48000 − 400π
//        (from the exact faces: ≈ 46,743.4), the surface 2(6000 − 50π) + 2560 + 160π, the centroid (50, 30, 4), a weight
//   CF02 the same plate with some faces the other way round (as files of faces may have them): the same values
//   CF03 a STEP in inches (4 × 2 × 0.5 in with a hole ⌀0.5, CONVERSION_BASED_UNIT('INCH')): units of the file in; = 4 in, = 2 in,
//        = 0.5 in, hole = 0.5 in; mm chosen: = 101.6 mm, = 50.8 mm, = 12.7 mm, hole = 12.7 mm, the volume in mm³; the weight the same
//   CF04 a stepped shaft (⌀30 × 40 and ⌀20 × 20): width and depth = 30 mm (from its round edges, not ≈ 29.98), height = 60; outside
//        round ⌀ 20 and 30; the surface 2050π (≈ 6440.26), the volume 11000π (≈ 34,557.5); a face tapped: round face ⌀ = 30 mm
//   CF05 a sphere r20 (two halves): 40 × 40 × 40, the centroid (0, 0, 0) (not 0.000 05…), the volume 32000π/3 (≈ 33,510.3), the
//        surface 1600π (≈ 5026.55); a face tapped: sphere ⌀ = 40 mm
//   CF06 a frustum of a cone (a round face not known exactly): its volume from the triangles with fewer digits, the true value within
//        the error said under it ("may be off by up to about … %"), and the same for the surface
//   CF07 German at 360 px, text 200 %: the shaft's values and the note of the IGES, nothing wider; no page errors
//   CF08 (the review of 12-07 06:51) an IGES of faces whose hole walls are B-spline surfaces with their numbers rounded to 32 bits (the
//        points off the true circle by some 0.000 003 mm), a hole far from 0 (x = 261.3): the walls are round faces, holes ⌀8 and ⌀12.7,
//        the volume 480000 − 563.225π, a wall tapped gives "Hole: diameter ⌀ = …" (until then "Holes: none")
//   CF09 (the same review) faces of points on their two edges only, as OCCT makes them (the cylinders of the CAx-IF file as1-oc-214):
//        a half cylinder whose triangles lean is a cylinder r 5 with its exact area; a band of a cone is not taken for a sphere
// Usage: node test-cadfix200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const L = require('./lib-cadfiles.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9) * Math.max(1, Math.abs(b));
const num = (s) => { const m = String(s).replace(/[\s   ]/g, '').replace(/,(?=\d{3}(?!\d))/g, '').replace(/−/g, '-').match(/-?[\d.]+(e-?\d+)?/); return m ? Number(m[0]) : NaN; };
const PI = Math.PI;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const top = 'Array.from(document.querySelectorAll(".panel.open")).pop()';
  const res = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-mres .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]), top);
  const vals = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-vrows .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent, (r.querySelector('.cad-vx') || {}).textContent || '']), top);
  const g = (v, k) => (v.find((r) => r[0] === k) || [])[1] || '';
  const gx = (v, k) => (v.find((r) => r[0] === k) || [])[2] || '';
  const mode = (k) => ev(([k, t]) => { const b = eval(t).querySelector('.cad-mode[data-m="' + k + '"]'); if (b && !b.classList.contains('on')) b.click(); }, [k, top]);
  const info = () => ev(() => (document.querySelector('.cad-info') || {}).textContent || '');
  const doc = () => ev(() => { const S = window.QCAD._.state, D = S.doc; return { format: D.format, unit: D.unit, file: D.fileUnit, closed: D.stats.closed, sewn: D.stats.sewn, box: D.stats.box, holes: D.brep.holes.map((h) => h.d), bosses: (D.brep.bosses || []).map((h) => h.d), sew: D.sew }; });
  const load = async (name, text) => {
    await ev(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
    await sleep(300);
    await ev(() => window.QalcCad.open());
    await sleep(800);
    await ev(([n, t]) => window.QalcCad.load(n, new TextEncoder().encode(t)), [name, text]);
    await page.waitForFunction((n) => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.name === n && S.doc.stats && S.model); }, name, { timeout: 90000 }).catch(() => { });
    await sleep(2500);
  };
  // a face tapped: the first of some points around that gives a value
  const tapFace = async (pts) => {
    await mode('face');
    for (const p of pts) {
      const s = await ev((p) => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), r = c.getBoundingClientRect(), s = M.P3(p); return [r.left + s[0], r.top + s[1], s[2]]; }, p);
      await page.mouse.click(s[0], s[1]); await sleep(500);
      const r = await res();
      if (r.length > 1) return r;
    }
    return [];
  };
  // CF01 the IGES of faces
  await load('faces.igs', L.igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]]));
  const d1 = await doc(), v1 = await vals(), i1 = await info();
  const vol1 = 48000 - 400 * PI, surf1 = 2 * (6000 - 50 * PI) + 2560 + 160 * PI;
  check('CF01', 'IGES of faces: closed (gaps ≤ ' + (d1.sewn || 0).toFixed(4) + ' mm), holes ' + d1.holes.join(', ') + '; volume ' + g(v1, 'Volume') + ' (' + vol1.toFixed(2) + '), surface ' + g(v1, 'Surface area') + ' (' + surf1.toFixed(2) + '), centroid ' + g(v1, 'Centroid'),
    d1.format === 'IGES' && d1.closed && d1.sewn > 0 && d1.sewn < 0.1 && d1.holes.length === 2 && d1.holes.every((x) => near(x, 10, 1e-9)) && g(v1, 'Hole diameter (× 2)') === '= 10 mm' &&
    g(v1, 'Volume') === '≈ 46,743.4 mm³' && g(v1, 'Surface area') === '≈ 14,748.5 mm²' && g(v1, 'Centroid') === '(50, 30, 4) mm' && /^≈ \d/.test(g(v1, 'Weight')) && !gx(v1, 'Volume') &&
    /faces are not joined in the file, but the gaps between them \(at most [\d.]+ mm\) are within the error of its triangles/.test(i1) && /Units of the file: mm/.test(i1), [d1, v1, i1]);
  // CF02 faces the other way round
  await load('faces2.igs', L.igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]], true));
  const d2 = await doc(), v2 = await vals();
  check('CF02', 'the same plate with ' + (d2.sew && d2.sew.turned) + ' faces turned back: the same values (' + g(v2, 'Volume') + ', holes ' + d2.holes.join(', ') + ')',
    d2.closed && d2.sew && d2.sew.turned > 0 && d2.holes.length === 2 && g(v2, 'Volume') === g(v1, 'Volume') && g(v2, 'Surface area') === g(v1, 'Surface area') && g(v2, 'Centroid') === g(v1, 'Centroid'), [d2, v2]);
  // CF03 inches
  await load('inch.step', L.stepFile('inch plate', L.boxWithHoles(4, 2, 0.5, [[1, 1, 0.25]]), 'in'));
  const d3 = await doc(), v3 = await vals(), i3 = await info();
  const unit = (u) => ev((u) => { const c = document.querySelector('.cad-unit[data-u="' + u + '"]'); if (c) c.click(); }, u);
  await unit('mm'); await sleep(500);
  const v3m = await vals(), i3m = await info();
  await unit('in'); await sleep(300);
  const vol3 = 4 - PI / 32;
  check('CF03', 'a STEP in inches: ' + [g(v3, 'Width (x)'), g(v3, 'Depth (y)'), g(v3, 'Height (z)'), g(v3, 'Hole diameter (× 1)'), g(v3, 'Volume')].join(', ') + '; in mm: ' + [g(v3m, 'Width (x)'), g(v3m, 'Hole diameter (× 1)'), g(v3m, 'Volume')].join(', '),
    d3.unit === 'in' && d3.file === 'in' && /Units of the file: in/.test(i3) && g(v3, 'Width (x)') === '= 4 in' && g(v3, 'Depth (y)') === '= 2 in' && g(v3, 'Height (z)') === '= 0.5 in' && g(v3, 'Hole diameter (× 1)') === '= 0.5 in' &&
    near(num(g(v3, 'Volume')), vol3, 1e-5) && / in³$/.test(g(v3, 'Volume')) &&
    g(v3m, 'Width (x)') === '= 101.6 mm' && g(v3m, 'Depth (y)') === '= 50.8 mm' && g(v3m, 'Height (z)') === '= 12.7 mm' && g(v3m, 'Hole diameter (× 1)') === '= 12.7 mm' && near(num(g(v3m, 'Volume')), vol3 * 25.4 ** 3, 1e-5) &&
    g(v3m, 'Weight') === g(v3, 'Weight') && /101\.6 × 50\.8 × 12\.7 mm/.test(i3m.replace(/[  ]/g, ' ')), [d3, v3, v3m, i3, i3m]);
  // CF04 the shaft
  await load('shaft.step', L.stepFile('stepped shaft', L.shaft([[15, 40], [10, 20]])));
  const d4 = await doc(), v4 = await vals();
  const f4 = await tapFace([[0, -15, 20], [15, 0, 20], [-15, 0, 20], [0, 15, 20], [10.6066, -10.6066, 20], [-10.6066, -10.6066, 20]]);
  check('CF04', 'the shaft: ' + [g(v4, 'Width (x)'), g(v4, 'Depth (y)'), g(v4, 'Height (z)')].join(', ') + '; outside ⌀ ' + d4.bosses.join(', ') + '; surface ' + g(v4, 'Surface area') + ', volume ' + g(v4, 'Volume') + '; the face: ' + JSON.stringify(f4[1]),
    g(v4, 'Width (x)') === '= 30 mm' && g(v4, 'Depth (y)') === '= 30 mm' && g(v4, 'Height (z)') === '= 60 mm' && g(v4, 'Outer diameter (× 1)') && v4.filter((r) => r[0] === 'Outer diameter (× 1)').map((r) => r[1]).join() === '= 20 mm,= 30 mm' &&
    g(v4, 'Surface area') === '≈ 6440.26 mm²' && g(v4, 'Volume') === '≈ 34,557.5 mm³' && g(v4, 'Holes') !== '' && f4[1] && f4[1][0] === 'Round face: diameter ⌀' && f4[1][1] === '= 30 mm', [d4, v4, f4]);
  // CF05 the sphere
  await load('sphere.step', L.stepFile('sphere', L.sphere(20)));
  const v5 = await vals();
  const f5 = await tapFace([[0, -20, 0], [0, 0, 20], [14.1421, -14.1421, 0], [-14.1421, -14.1421, 0], [20, 0, 0], [-20, 0, 0]]);
  check('CF05', 'the sphere: ' + [g(v5, 'Width (x)'), g(v5, 'Depth (y)'), g(v5, 'Height (z)')].join(', ') + '; centroid ' + g(v5, 'Centroid') + '; volume ' + g(v5, 'Volume') + ', surface ' + g(v5, 'Surface area') + '; the face: ' + JSON.stringify(f5[1]),
    g(v5, 'Width (x)') === '= 40 mm' && g(v5, 'Depth (y)') === '= 40 mm' && g(v5, 'Height (z)') === '= 40 mm' && g(v5, 'Centroid') === '(0, 0, 0) mm' &&
    g(v5, 'Volume') === '≈ 33,510.3 mm³' && g(v5, 'Surface area') === '≈ 5026.55 mm²' && f5[1] && f5[1][0] === 'Sphere: diameter ⌀' && f5[1][1] === '= 40 mm', [v5, f5]);
  // CF06 the cone
  await load('cone.step', L.stepFile('cone', L.frustum(10, 5, 10)));
  const v6 = await vals();
  const volC = PI * 10 / 3 * (100 + 50 + 25), surfC = 125 * PI + PI * 15 * Math.hypot(5, 10);
  const pct = (s) => Number((/about ([\d.]+) ?%/.exec(s) || [])[1]);
  const digits = (s) => String(num(s)).replace(/[.-]/g, '').replace(/^0+/, '').replace(/0+$/, '').length;
  const ev6 = num(g(v6, 'Volume')), es6 = num(g(v6, 'Surface area')), pv = pct(gx(v6, 'Volume')), ps = pct(gx(v6, 'Surface area'));
  check('CF06', 'a frustum of a cone: volume ' + g(v6, 'Volume') + ' (' + volC.toFixed(3) + ') ' + gx(v6, 'Volume') + '; surface ' + g(v6, 'Surface area') + ' (' + surfC.toFixed(3) + ') ' + gx(v6, 'Surface area'),
    pv > 0 && ps > 0 && Math.abs(ev6 - volC) / volC * 100 <= pv + 0.5 * 10 ** (Math.log10(volC) - digits(g(v6, 'Volume')) + 1) / volC * 100 && Math.abs(es6 - surfC) / surfC * 100 <= ps + 1 / surfC * 100 * 10 ** (Math.floor(Math.log10(surfC)) - 2) &&
    digits(g(v6, 'Volume')) <= 4 && /^≈ /.test(g(v6, 'Volume')) && /drawn with triangles: it may be off by up to about/.test(gx(v6, 'Volume')), [v6, volC, surfC]);
  // CF08 (the review of 12-07 06:51) an IGES of faces whose hole walls are B-spline surfaces with their numbers in 32 bits, the holes
  // far from 0 (one at x = 261.3)
  await load('faces3.igs', L.igesFacePlate(300, 160, 10, [[261.3, 123.7, 6.35], [38.9, 41.3, 4]], 'f32'));
  const d8 = await doc(), v8 = await vals();
  const vol8 = 480000 - 10 * PI * (6.35 ** 2 + 16);
  const wall = (x, y, r) => [2, 5, 8].flatMap((z) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [x + r * Math.cos(k * PI / 4), y + r * Math.sin(k * PI / 4), z]));
  let f8 = [];
  await mode('face');
  for (const p of wall(261.3, 123.7, 6.35).concat(wall(38.9, 41.3, 4))) {
    const s = await ev((p) => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), r = c.getBoundingClientRect(), s = M.P3(p); return [r.left + s[0], r.top + s[1]]; }, p);
    await page.mouse.click(s[0], s[1]); await sleep(400);
    const r = await res();
    if (r.some((x) => x[0] === 'Hole: diameter ⌀')) { f8 = r.find((x) => x[0] === 'Hole: diameter ⌀'); break; }
  }
  const holes8 = v8.filter((r) => /^Hole diameter/.test(r[0])).map((r) => r[0] + ' ' + r[1]);
  check('CF08', 'an IGES of faces, the walls of its holes B-spline surfaces in 32 bits, a hole at x = 261.3: closed, ' + holes8.join(', ') + '; volume ' + g(v8, 'Volume') + ' (' + vol8.toFixed(3) + '); a wall tapped: ' + JSON.stringify(f8),
    d8.closed && JSON.stringify(d8.holes.slice().sort((a, b) => a - b)) === '[8,12.7]' && holes8.join() === 'Hole diameter (× 1) = 8 mm,Hole diameter (× 1) = 12.7 mm' &&
    near(num(g(v8, 'Volume')), vol8, 2e-6) && f8[0] === 'Hole: diameter ⌀' && /^= (8|12\.7) mm$/.test(f8[1]), [d8, v8, f8]);
  // CF09 (the review of 12-07 06:51) faces with points on their two edges only (as OCCT makes them): a half cylinder whose triangles lean
  // is a cylinder (its axis put right by its points), a band of a cone is not taken for a sphere (points on two circles lie on one too)
  const bands = [['half cylinder', L.band(5, 5, 3, 30, PI, 0.5, 61.3, 23.7)], ['cylinder', L.band(5, 5, 3, 30, 2 * PI, 0.5, 61.3, 23.7)], ['cone', L.band(5, 6, 1, 30, 2 * PI, 0.5, 61.3, 23.7)], ['half cone', L.band(5, 6, 1, 30, PI, 0.5, 61.3, 23.7)]];
  const k9 = await ev((bands) => bands.map(([name, t]) => { const P = new Float64Array(t), nt = t.length / 9, B = window.CADP().brepOf(P, new Uint32Array(nt), [{ first: 0, last: nt - 1 }], 0.016, 7), f = B.faces[0]; return [name, f.kind, f.r || 0, !!f.exact]; }), bands);
  check('CF09', 'faces with points on their two edges only: ' + k9.map((x) => x[0] + ' ' + x[1] + (x[2] ? ' r ' + x[2] : '') + (x[3] ? ' exact' : '')).join(', '),
    k9[0][1] === 'cyl' && k9[0][2] === 5 && k9[0][3] && k9[1][1] === 'cyl' && k9[1][2] === 5 && k9[2][1] !== 'sph' && k9[3][1] !== 'sph', k9);
  // CF07 German, 360 px, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, big: true, pro: true });
  await G.page.evaluate(() => window.QalcCad.open()); await sleep(800);
  await G.page.evaluate((t) => window.QalcCad.load('faces.igs', new TextEncoder().encode(t)), L.igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]]));
  await G.page.waitForFunction(() => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.stats && S.model); }, null, { timeout: 90000 }).catch(() => { });
  await sleep(2500);
  const wG = await G.wide();
  const gG = await G.page.evaluate(() => ({ info: (document.querySelector('.cad-info') || {}).textContent || '', rows: Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.cad-vrows .geo-row')).map((r) => r.textContent) }));
  check('CF07', 'German, 360 px, text 200 %: the IGES of faces, its note and values in German, nothing wider; no page errors', !wG.bad.length && wG.sw <= wG.W + 1 && /nicht verbunden|nicht miteinander/.test(gG.info) && gG.rows.some((r) => /Loch|Löcher/.test(r)) && !/[ぁ-んァ-ヶ]/.test(gG.info) && C.errors.length === 0, [wG, gG, C.errors]);
  await browser.close();
  console.log(C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
