// QCalc 2.0.0 (group 5, item 32): STEP and IGES with occt-import-js (Open CASCADE, LGPL 2.1), loaded only when such a file is opened; the
// faces and edges of the solid: holes, face areas, edge lengths, checked against the plate the tool makes (80 × 50 × 10, four holes ⌀8.6
// and one ⌀22) and a flat face in IGES written here
//   CS01 the STEP sample: in mm, 11 faces, 22 edges, 5 holes; the values: holes ⌀8.6 × 4 and ⌀22 × 1, the surface as the sum of its
//        exact faces, the volume close to 40000 − 10π(4·4.3² + 11²), 80 × 50 × 10; the reader loaded only now (not before the file)
//   CS02 a face tapped: the wall of the big hole (⌀ 22, depth 10, area 2π·11·10, exact), the top (4000 − π(4·4.3² + 11²), exact)
//   CS03 an edge tapped: a straight edge 80, the circle of the big hole (⌀ 22, around 22π)
//   CS04 on the phone: the two files of the reader taken from the app in parts (js, wasm) and let go; the plate read from them
//   CS05 IGES: a flat face 20 × 10 at z = 5 (one face, area 200 exact, edges 20, 10, 20, 10), not closed (no volume); a broken STEP said
//   CS06 German at 360 px, dark, text 200 %: the plate's values and the face measured, nothing wider; no page errors
//   CS07 the LGPL: About this app says it; the licenses: occt-import-js and Open CASCADE with the texts and where their source is
// Usage: node test-cadstep200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9) * Math.max(1, Math.abs(b));
const num = (s) => { const m = String(s).replace(/[  ]/g, '').replace(/,(?=\d{3}\b)/g, '').replace(/−/g, '-').match(/-?[\d.]+(e-?\d+)?/); return m ? Number(m[0]) : NaN; };
// a minimal IGES file: one flat square 20 × 10 at z = 5 as an untrimmed B-spline surface (entity 128, degree 1 × 1), written here
function iges() {
  const pad = (s, n) => (s + ' '.repeat(n)).slice(0, n), lines = [], g = (s) => s.length + 'H' + s;
  lines.push(pad('A flat face of QCalc (sample)', 72) + 'S' + String(1).padStart(7));
  const G = ['1H,', '1H;', g('qcalc-face.igs'), g('qcalc-face.igs'), g('QCalc'), g('QCalc'), '32', '38', '6', '308', '15', g('qcalc-face.igs'), '1.', '2', g('MM'), '1', '0.01', g('20261206.000000'), '1.E-07', '100.', g('QCalc'), g('QCalc'), '11', '0'].join(',') + ';';
  const gl = []; for (let i = 0; i < G.length; i += 72) gl.push(G.slice(i, i + 72));
  gl.forEach((s, i) => lines.push(pad(s, 72) + 'G' + String(i + 1).padStart(7)));
  const P = '128,1,1,1,1,0,0,1,0,0,0.,0.,1.,1.,0.,0.,1.,1.,1.,1.,1.,1.,0.,0.,5.,20.,0.,5.,0.,10.,5.,20.,10.,5.,0.,1.,0.,1.;';
  const pl = []; for (let i = 0; i < P.length; i += 64) pl.push(P.slice(i, i + 64));
  const de = (n) => String(n).padStart(8);
  lines.push(de(128) + de(1) + de(0) + de(0) + de(0) + de(0) + de(0) + de(0) + '00000000' + 'D' + String(1).padStart(7));
  lines.push(de(128) + de(0) + de(0) + de(pl.length) + de(0) + ' '.repeat(16) + pad('FACE', 8) + de(0) + 'D' + String(2).padStart(7));
  pl.forEach((s, i) => lines.push(pad(s, 64) + String(1).padStart(8) + 'P' + String(i + 1).padStart(7)));
  lines.push(pad('S' + String(1).padStart(7) + 'G' + String(gl.length).padStart(7) + 'D' + String(2).padStart(7) + 'P' + String(pl.length).padStart(7), 72) + 'T' + String(1).padStart(7));
  return lines.join('\n') + '\n';
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const top = 'Array.from(document.querySelectorAll(".panel.open")).pop()';
  const res = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-mres .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]), top);
  const vals = () => ev((t) => Array.from(eval(t).querySelectorAll('.cad-vrows .geo-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]), top);
  const mode = (k) => ev(([k, t]) => { const b = eval(t).querySelector('.cad-mode[data-m="' + k + '"]'); if (!b.classList.contains('on')) b.click(); }, [k, top]);
  const tap3 = async (p, d) => { const s = await ev((p) => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), r = c.getBoundingClientRect(), s = M.P3(p); return [r.left + s[0], r.top + s[1]]; }, p); await page.mouse.click(s[0] + (d ? d[0] : 0), s[1] + (d ? d[1] : 0)); await sleep(500); };
  const waitDoc = (G) => (G || H).page.waitForFunction(() => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.stats && S.model) || !!(document.querySelector('.panel.open .cad-msg') || {}).textContent; }, null, { timeout: 90000 }).catch(() => {});
  // CS01
  const before = await ev(() => ({ occt: typeof window.occtimportjs, scripts: Array.from(document.scripts).filter((s) => /occt/.test(s.src || '')).length }));
  await ev(() => window.QalcCad.open({ sample: 'step' }));
  await waitDoc(); await sleep(3000);
  const s1 = await ev(() => { const S = window.QCAD._.state, B = S.doc.brep; return { format: S.doc.format, unit: S.doc.unit, file: S.doc.fileUnit, faces: B.faces.length, edges: B.edges.length, holes: B.holes.map((h) => +h.d.toFixed(9)).sort((a, b) => a - b), closed: S.doc.stats.closed, vol: S.doc.stats.vol, info: document.querySelector('.cad-info').textContent }; });
  const v1 = await vals();
  const g = (v, k) => num((v.find((r) => r[0] === k) || [])[1]);
  const exactTop = 4000 - Math.PI * (4 * 4.3 * 4.3 + 121), surf = 2 * exactTop + 1600 + 1000 + 4 * 2 * Math.PI * 4.3 * 10 + 2 * Math.PI * 11 * 10, volX = 10 * exactTop;
  check('CS01', 'STEP: mm, 11 faces, 22 edges, holes ' + s1.holes.join(', ') + '; surface ' + g(v1, 'Surface area') + ' (' + surf.toFixed(3) + '), volume ' + s1.vol.toFixed(1) + ' (' + volX.toFixed(1) + ', from triangles); the reader not loaded before (' + before.occt + ')',
    s1.format === 'STEP' && s1.unit === 'mm' && s1.file === 'mm' && s1.faces === 11 && s1.edges === 22 && s1.holes.join() === '8.6,8.6,8.6,8.6,22' && s1.closed && near(s1.vol, volX, 1e-3) && near(g(v1, 'Surface area'), surf, 1e-5) &&
    g(v1, 'Hole diameter (× 4)') === 8.6 && g(v1, 'Hole diameter (× 1)') === 22 && g(v1, 'Width (x)') === 80 && g(v1, 'Depth (y)') === 50 && g(v1, 'Height (z)') === 10 && before.occt === 'undefined' && /11 faces, 22 edges, 5 holes/.test(s1.info), [s1, v1, before]);
  // CS02 faces
  await mode('face'); await tap3([40, 36, 6]);
  const f1 = await res();
  await tap3([22, 42, 10]);
  const f2 = await res();
  check('CS02', 'faces: the wall of the big hole ' + JSON.stringify(f1.slice(0, 3)) + '; the top ' + JSON.stringify(f2[0]),
    f1[1] && /Hole: diameter/.test(f1[1][0]) && f1[1][1] === '= 22 mm' && f1[2][1] === '= 10 mm' && near(num(f1[0][1]), 2 * Math.PI * 11 * 10, 1e-5) && f2[0] && near(num(f2[0][1]), exactTop, 1e-5) && f2.length === 2, [f1, f2]);
  // CS03 edges
  await mode('edge'); await tap3([20, 0, 10], [0, 1]);
  const e1 = await res();
  await tap3([40, 14, 10], [0, 1]);
  const e2 = await res();
  check('CS03', 'edges: a straight edge ' + JSON.stringify(e1[0]) + ', the circle of the big hole ' + JSON.stringify(e2.slice(0, 2)),
    e1[0] && e1[0][0] === 'Edge' && e1[0][1] === '= 80 mm' && e2[0] && /Round edge/.test(e2[0][0]) && e2[0][1] === '= 22 mm' && near(num(e2[1][1]), 22 * Math.PI, 1e-5), [e1, e2]);
  // CS04 the phone's way: the files in parts
  const P = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const r4 = await P.page.evaluate(async () => {
    const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); };
    const js = new Uint8Array(await (await fetch('occt/occt-import-js.js')).arrayBuffer()), wasm = new Uint8Array(await (await fetch('occt/occt-import-js.wasm')).arrayBuffer());
    const PART = 1024 * 1024, files = { js, wasm }, log = [];
    window.QalcNative = { occtSize: (w) => { log.push('size ' + w); return files[w] ? files[w].length : -1; }, occtPart: (w, k) => { log.push(w + k); const f = files[w]; return f && k * PART < f.length ? b64(f.subarray(k * PART, (k + 1) * PART)) : ''; }, occtDone: () => log.push('done') };
    window.QalcCad.open({ sample: 'step' });
    for (let i = 0; i < 300; i++) { await new Promise((r) => setTimeout(r, 300)); const S = window.QCAD && window.QCAD._.state; if (S && S.doc && S.doc.brep) break; }
    const S = window.QCAD._.state;
    delete window.QalcNative;
    return { log, faces: S.doc && S.doc.brep ? S.doc.brep.faces.length : 0, wasmParts: Math.ceil(wasm.length / PART) };
  });
  check('CS04', 'on the phone: the reader taken in parts (' + r4.log.filter((x) => /^wasm\d/.test(x)).length + ' of the wasm, then let go), the plate read (' + r4.faces + ' faces)',
    r4.log[0] === 'size js' && r4.log.includes('js0') && r4.log.includes('size wasm') && r4.log.filter((x) => /^wasm\d/.test(x)).length === r4.wasmParts && r4.log[r4.log.length - 1] === 'done' && r4.faces === 11, r4);
  await P.ctx.close();
  // CS05 IGES; a broken STEP
  await ev(() => window.qalcBack()); await sleep(800);
  await ev((t) => window.QalcCad.load('face.igs', new TextEncoder().encode(t)), iges());
  await waitDoc(); await sleep(2500);
  const s5 = await ev(() => { const S = window.QCAD._.state, B = S.doc.brep; return { format: S.doc.format, faces: B.faces.map((f) => [f.kind, f.area, !!f.exact]), edges: B.edges.map((e) => e.kind + ' ' + e.len).sort(), closed: S.doc.stats.closed, box: S.doc.stats.box }; });
  await ev(() => window.qalcBack()); await sleep(800);
  const v5 = await vals();
  await ev(() => window.QalcCad.load('bad.step', new TextEncoder().encode('ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\n#1=NOTHING();\nENDSEC;\nEND-ISO-10303-21;\n')));
  await sleep(4000);
  const bad = await ev(() => document.querySelector('.panel.open .cad-msg').textContent);
  check('CS05', 'IGES: one flat face, area 200 (exact), edges 10, 10, 20, 20, at z = 5, not closed (no volume); a broken STEP: “' + bad + '”',
    s5.format === 'IGES' && s5.faces.length === 1 && s5.faces[0][0] === 'plane' && near(s5.faces[0][1], 200, 1e-9) && s5.faces[0][2] && s5.edges.join() === 'line 10,line 10,line 20,line 20' && !s5.closed && s5.box[4] === 5 && s5.box[5] === 5 &&
    v5.some((r) => r[0] === 'Volume' && /Not a closed shape/.test(r[1])) && /could not be read/.test(bad), [s5, v5, bad]);
  // CS06 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true, pro: true });
  await G.page.evaluate(() => window.QalcCad.open({ sample: 'step' }));
  await waitDoc(G); await sleep(3500);
  await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.cad-mode[data-m="face"]').click(); });
  const sG = await G.page.evaluate((p) => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), s = M.P3(p); return [s[0], s[1]]; }, [40, 36, 6]);
  await G.page.evaluate(([x, y]) => window.QCAD._.state.model.tap(x, y), sG); await sleep(500);
  const w = await G.wide();
  const gr = await G.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.cad-mres .geo-row')).map((r) => r.textContent));
  check('CS06', 'German, 360 px, dark, text 200 %: the plate and the hole measured (' + (gr[1] || '') + '), nothing wider; no page errors', !w.bad.length && w.sw <= w.W + 1 && /Loch/.test(gr[1] || '') && C.errors.length === 0, [w, gr, C.errors]);
  // CS07 the LGPL: About this app says it, and the licenses list occt-import-js and Open CASCADE with the LGPL 2.1, the exception and where
  // their source is
  await ev(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await sleep(300);
  await ev(() => document.getElementById('btn-menu').click()); await sleep(400);
  await ev(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /About this app/.test(b.textContent)).click()); await sleep(900);
  const about = await ev(() => Array.from(document.querySelectorAll('.panel.open .card')).map((c) => c.textContent).join(' '));
  await ev(() => Array.from(document.querySelectorAll('.panel.open a')).find((a) => a.textContent === 'Open source licenses').click()); await sleep(1500);
  const lic = await ev(() => Array.from(document.querySelectorAll('.panel.open .card.lic')).filter((c) => /occt-import-js|Open CASCADE/.test(c.firstChild.textContent)).map((c) => ({ name: c.firstChild.textContent, lic: c.children[1].textContent, src: (c.querySelector('.lic-src') || {}).textContent || '', texts: Array.from(c.querySelectorAll('summary')).map((x) => x.textContent) })));
  check('CS07', 'the LGPL: About this app names occt-import-js and Open CASCADE (LGPL v2.1); the licenses: ' + lic.map((x) => x.name + ' — ' + x.lic).join('; '),
    /occt-import-js and Open CASCADE Technology \(GNU LGPL v2\.1\)/.test(about) && lic.length === 2 && lic[0].name === 'occt-import-js 0.0.23' && lic[0].texts.includes('GNU Lesser General Public License v2.1') && /third_party\/occt-import-js-0\.0\.23\.tgz/.test(lic[0].src) &&
    /^Open CASCADE Technology 7\.6\.1/.test(lic[1].name) && lic[1].texts.some((t) => /Open CASCADE exception/.test(t)) && /V7_6_1/.test(lic[1].src) && /hiroshitsu\.apps@gmail\.com/.test(lic[1].src), [about.slice(0, 200), lic]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
