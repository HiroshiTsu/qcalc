// QCalc 2.0.0 (group 4, item 29): CAD models (STL, OBJ, PLY) in the 3D view, turned, zoomed and cut; the numbers checked against
// what each shape is
//   C3D01 the sample part (a binary STL made in the tool: a plate 60 × 60 × 8 with a hole of 48 straight pieces): 384 triangles, closed,
//         its volume 8·(3600 − 24·100·sin 7.5°); opened in the 3D view as a model with its 384 triangles; “← Back to the file” and “View
//         in 3D” again
//   C3D02 the formats: an ASCII STL, an OBJ with squares and negative indices, PLY in ASCII, binary little endian and big endian: each the
//         cube of 10 (12 triangles, closed, volume 1000, surface 600, centroid (5, 5, 5)); an open box (no lid) said not closed
//   C3D03 the cut: across z in the middle (area 3600 − 24·100·sin 7.5°, around 240 + 960·sin 3.75°, its face filled from above); across x
//         through the hole (two pieces 20 × 8: 320 and 112), the side away from the eye kept (its face filled), ⇄ the other side (its
//         face behind: an outline); off again: the whole part
//   C3D04 a big mesh (a sphere of 159,200 triangles, made in the page): drawn with no more than 40,000, measured on all (the cut at z = 0 is
//         the ring of 400 vertices: area 200·100·sin(2π/400)); while it is turned, no more than 12,000; the whole after
//   C3D05 broken files said: an STL cut short, an OBJ with a vertex it does not have, a broken PLY, an STL of more than 1,000,000 triangles
//   C3D06 German at 360 px, dark, text 200 %: the 3D view with the cut, nothing wider; no page errors
// Usage: node test-cad3d200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9) * Math.max(1, Math.abs(b));
// the cube of 10 as 8 corners and 6 squares (turned outward)
const CV = [[0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0], [0, 0, 10], [10, 0, 10], [10, 10, 10], [0, 10, 10]];
const CF = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]];
const cubeTris = () => { const t = []; for (const f of CF) t.push([f[0], f[1], f[2]], [f[0], f[2], f[3]]); return t; };
const asciiStl = () => 'solid cube\n' + cubeTris().map((t) => ' facet normal 0 0 0\n  outer loop\n' + t.map((i) => '   vertex ' + CV[i].join(' ')).join('\n') + '\n  endloop\n endfacet').join('\n') + '\nendsolid cube\n';
const objText = () => '# a cube\no cube\n' + CV.map((v) => 'v ' + v.join(' ')).join('\n') + '\n' + CF.map((f) => 'f ' + f.map((i) => (i - 8) + '/1/1').join(' ')).join('\n') + '\n';
const plyAscii = () => 'ply\nformat ascii 1.0\nelement vertex 8\nproperty float x\nproperty float y\nproperty float z\nelement face 6\nproperty list uchar int vertex_indices\nend_header\n' + CV.map((v) => v.join(' ')).join('\n') + '\n' + CF.map((f) => '4 ' + f.join(' ')).join('\n') + '\n';
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const st = () => ev(() => {
    const S = window.QCAD._.state, ps = Array.from(document.querySelectorAll('.panel.open')), p = ps[ps.length - 1];
    const cv = Array.from(document.querySelectorAll('.panel.open canvas')).find((c) => c.dataset.model);
    const d = S.doc;
    return { top: p.querySelector('.ptitle').textContent, n: ps.length, doc: d && d.stats ? { format: d.format, tris: d.tris, shown: d.shown, simplified: d.simplified, stats: d.stats, lo: d.shownLo } : null,
      model: cv && cv.offsetParent ? JSON.parse(cv.dataset.model) : null, info: (document.querySelector('.cad-info') || {}).textContent || '', msg: (document.querySelector('.cad-msg') || {}).textContent || '',
      cut: (p.querySelector('.cut-out') || {}).textContent || '', cutLbl: (p.querySelector('.cut-v') || {}).textContent || '' };
  });
  const load = async (name, data, ms) => { await ev(([n, t]) => window.QalcCad.load(n, typeof t === 'string' ? new TextEncoder().encode(t) : new Uint8Array(t)), [name, data]); await sleep(ms || 1500); return st(); };
  const back = async () => { await ev(() => Array.from(document.querySelectorAll('.panel.open .rev3d-back-btn')).pop().click()); await sleep(700); };
  await ev(() => window.QalcCad.open({ sample: 'part' }));
  await sleep(3500);
  // C3D01
  const s1 = await st();
  const vol = 8 * (3600 - 24 * 100 * Math.sin(7.5 * Math.PI / 180));
  await back();
  const s1b = await st();
  await ev(() => document.querySelector('.panel.open .cad-3d').click());
  await sleep(1500);
  const s1c = await st();
  check('C3D01', 'the sample part (binary STL): 384 triangles, closed, volume ' + vol.toFixed(4) + ' (' + (s1.doc && s1.doc.stats.vol.toFixed(4)) + '), 60 × 60 × 8; in the 3D view with 384 triangles; back to the file, and in 3D again',
    s1.doc && s1.doc.tris === 384 && s1.doc.stats.closed && near(s1.doc.stats.vol, vol, 1e-6) && s1.model && s1.model.k === 'cad' && s1.model.tris === 384 && /60 × 60 × 8 mm/.test(s1.info.replace(/ | /g, ' ')) &&
    s1b.n === s1.n - 1 && !s1b.model && /CAD/.test(s1b.top) && s1c.model && s1c.model.tris === 384, [s1.doc && s1.doc.stats, s1.model, s1.info, s1b.top, s1c.model && s1c.model.tris]);
  // C3D02 formats
  await back();
  const bin = (le) => {
    const T = cubeTris(), head = 'ply\nformat binary_' + (le ? 'little' : 'big') + '_endian 1.0\nelement vertex 8\nproperty double x\nproperty double y\nproperty double z\nelement face 12\nproperty list uchar uint vertex_indices\nend_header\n';
    const h = Buffer.from(head, 'latin1'), b = Buffer.alloc(h.length + 8 * 24 + 12 * 13);
    h.copy(b); let o = h.length;
    for (const v of CV) for (const x of v) { if (le) b.writeDoubleLE(x, o); else b.writeDoubleBE(x, o); o += 8; }
    for (const t of T) { b.writeUInt8(3, o++); for (const i of t) { if (le) b.writeUInt32LE(i, o); else b.writeUInt32BE(i, o); o += 4; } }
    return Array.from(b);
  };
  const forms = [];
  for (const [name, data] of [['cube.stl', asciiStl()], ['cube.obj', objText()], ['cube.ply', plyAscii()], ['le.ply', bin(true)], ['be.ply', bin(false)]]) {
    const r = await load(name, data);
    forms.push([name, r.doc && r.doc.format, r.doc && r.doc.tris, r.doc && r.doc.stats.closed, r.doc && +r.doc.stats.vol.toFixed(9), r.doc && +r.doc.stats.area.toFixed(9), r.doc && r.doc.stats.centroid.map((x) => +x.toFixed(9)).join(','), r.msg]);
    await back();
  }
  const openBox = cubeTris().slice(0, 10).map((t) => t.map((i) => CV[i]));
  const ob = await load('open.stl', 'solid o\n' + openBox.map((t) => 'facet normal 0 0 0\nouter loop\n' + t.map((p) => 'vertex ' + p.join(' ')).join('\n') + '\nendloop\nendfacet').join('\n') + '\nendsolid o\n');
  await back();
  check('C3D02', 'ASCII STL, OBJ (squares, negative indices), PLY ASCII / binary LE / binary BE: each 12 triangles, closed, volume 1000, surface 600, centroid (5, 5, 5); an open box: not closed (4 open edges)',
    forms.every((f) => f[2] === 12 && f[3] === true && f[4] === 1000 && f[5] === 600 && f[6] === '5,5,5' && !f[7]) && forms.map((f) => f[1]).join() === 'STL,OBJ,PLY,PLY,PLY' &&
    ob.doc && !ob.doc.stats.closed && ob.doc.stats.open === 4 && /Not a closed shape \(4 open edges/.test(ob.info), [forms, ob.doc && ob.doc.stats, ob.info]);
  // C3D03 the cut
  await ev(() => document.querySelector('.panel.open .cad-sample[data-s="part"]').click());
  await sleep(3000);
  const cutAt = async (ax, f) => { await ev(([ax, f]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.cut-ax[data-ax="' + ax + '"]').click(); const r = p.querySelector('.cut-row input[type=range]'); r.value = String(Math.round(f * 1000)); r.dispatchEvent(new Event('input', { bubbles: true })); }, [ax, f]); await sleep(900); return st(); };
  const z = await cutAt(2, 0.5), zA = 3600 - 24 * 100 * Math.sin(7.5 * Math.PI / 180), zP = 240 + 960 * Math.sin(3.75 * Math.PI / 180);
  const x = await cutAt(0, 0.5);
  const cutState = await ev(() => { const M = window.QCAD._.state.model; return M.cut.exact; });
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.cut-flip').click());
  await sleep(800);
  const fl = await st();
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.cut-btn').click());
  await sleep(800);
  const off = await st();
  const num = (s, k) => { const m = s.replace(/ | |,/g, '').match(/≈ ([\d.]+)/g); return m ? Number(m[k].slice(2)) : NaN; };
  check('C3D03', 'the cut: z = 4: area ≈ ' + zA.toFixed(2) + ', around ≈ ' + zP.toFixed(3) + ', its face filled; x = 0: 320 and 112 (two pieces); off: the whole part again',
    z.model && z.model.cad && z.model.cad.axis === 2 && z.model.cad.c === 4 && z.model.cad.fill && z.model.cad.loops === 2 && near(num(z.cut, 0), zA, 1e-5) && near(num(z.cut, 1), zP, 1e-5) && /z = 4 mm/.test(z.cutLbl) &&
    x.model && x.model.cad && x.model.cad.axis === 0 && x.model.cad.loops === 2 && x.model.cad.fill && near(cutState.area, 320, 1e-6) && near(cutState.per, 112, 1e-6) &&
    fl.model && fl.model.cad && fl.model.cad.side === -x.model.cad.side && !fl.model.cad.fill && off.model && !off.model.cad && off.model.tris === 384 && !off.cut,
    [z.model && z.model.cad, z.cut, z.cutLbl, x.model && x.model.cad, fl.model && fl.model.cad, cutState, off.model && off.model.tris, off.cut]);
  // C3D04 a big mesh
  await back();
  await ev(async () => {
    const nu = 400, nv = 200, R = 10, P = (i, j) => { const th = Math.PI * j / nv, ph = 2 * Math.PI * i / nu; return [R * Math.sin(th) * Math.cos(ph), R * Math.sin(th) * Math.sin(ph), R * Math.cos(th)]; };
    const n = nu * (nv - 1) * 2 - 0, buf = new ArrayBuffer(84 + (nu * 2 * (nv - 1)) * 50), dv = new DataView(buf);
    dv.setUint32(80, nu * 2 * (nv - 1), true);
    let k = 0; const put = (a, b, c) => { let o = 84 + k * 50 + 12; for (const p of [a, b, c]) for (const x of p) { dv.setFloat32(o, x, true); o += 4; } k++; };
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); if (j > 0) put(a, c, b); if (j < nv - 1) put(b, c, d); }
    await window.QalcCad.load('ball.stl', new Uint8Array(buf)); return n;
  });
  await sleep(3500);
  const b0 = await st();
  const ring = 200 * 100 * Math.sin(2 * Math.PI / 400);
  const bc = await cutAt(2, 0.5);
  await sleep(1500);
  const exact = await ev(() => window.QCAD._.state.model.cut.exact);
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.cut-btn').click());
  await sleep(600);
  // a turn: a finger down, moved, and up
  const box = await ev(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model); const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await page.mouse.move(box[0], box[1]); await page.mouse.down();
  for (let i = 1; i <= 6; i++) { await page.mouse.move(box[0] + i * 12, box[1] + i * 3); await sleep(120); }
  const turning = await st();
  await page.mouse.up(); await sleep(1200);
  const after = await st();
  check('C3D04', 'a sphere of 159,200 triangles: drawn with ≤ 40,000 (' + (b0.doc && b0.doc.shown) + '), measured on all: the cut at z = 0 ≈ ' + ring.toFixed(4) + ' (' + (exact && exact.area) + '); turned with ≤ 12,000 (' + (turning.model && turning.model.tris) + '), the whole after',
    b0.doc && b0.doc.tris === 159200 && b0.doc.simplified && b0.doc.shown <= 40000 && b0.doc.shown > 20000 && b0.model && b0.model.tris === b0.doc.shown && b0.doc.stats.closed && /Drawn with/.test(b0.info) &&
    exact && near(exact.area, ring, 2e-5) && exact.loops === 1 && !exact.open && bc.model.cad.fill && turning.model && turning.model.tris <= 12000 && turning.model.tris > 3000 && after.model && after.model.tris === b0.doc.shown,
    [b0.doc && [b0.doc.tris, b0.doc.shown, b0.doc.lo], exact, turning.model && turning.model.tris, after.model && after.model.tris]);
  // C3D05 broken files
  await back();
  const cutShort = await load('short.stl', (() => { const b = Buffer.alloc(84 + 50 * 3 - 20); b.writeUInt32LE(3, 80); return Array.from(b); })());
  const badObj = await load('bad.obj', 'v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 9\n');
  const badPly = await load('bad.ply', 'ply\nformat ascii 1.0\nelement vertex 3\nproperty float x\nproperty float y\nend_header\n0 0\n1 0\n0 1\n');
  const many = await ev(async () => { const n = 1000001, b = new Uint8Array(84 + n * 50); new DataView(b.buffer).setUint32(80, n, true); await window.QalcCad.load('many.stl', b); await new Promise((r) => setTimeout(r, 1500)); return document.querySelector('.panel.open .cad-msg').textContent; });
  check('C3D05', 'broken files: an STL cut short, an OBJ with a vertex it does not have, a PLY without z, an STL of 1,000,001 triangles: each said',
    /does not match its number of triangles/.test(cutShort.msg) && /vertices that it does not have/.test(badObj.msg) && /This PLY could not be read/.test(badPly.msg) && /Too many triangles in this file \(up to 1,000,000\)/.test(many), [cutShort.msg, badObj.msg, badPly.msg, many]);
  // C3D06 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true, pro: true });
  await G.page.evaluate(() => window.QalcCad.open({ sample: 'part' }));
  await sleep(3500);
  await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.cut-ax[data-ax="1"]').click(); });
  await sleep(800);
  const w = await G.wide();
  const gt = await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return [(p.querySelector('.cut-btn') || {}).textContent, (p.querySelector('.cut-out') || {}).textContent, (p.querySelector('.rev3d-back-btn') || {}).textContent]; });
  const gm = await G.page.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model); return JSON.parse(c.dataset.model).cad; });
  check('C3D06', 'German, 360 px, dark, text 200 %: the 3D view cut across y (its face seen), nothing wider (“Volumen und Oberfläche ▾” wraps); the words in German; no page errors', !w.bad.length && w.sw <= w.W + 1 && gt[0] === 'Schnitt' && /^Schnitt: Fläche ≈ 320 mm², Umfang ≈ 112 mm$/.test(gt[1]) && /Zurück zur Datei/.test(gt[2]) && gm && gm.axis === 1 && gm.fill && C.errors.length === 0, [w, gt, gm, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
