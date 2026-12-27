// (2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) The realistic view, the page's side: a model of the 3D view handed to the phone's
// viewer as glTF (GLB) and what the viewer gives back. The phone (RealViewActivity, Filament and gltfio) is stood in for by
// window.QalcRealDev, which keeps what it is given; its answer is sent back as the "realview" event, as MainActivity does.
//   RV01 without a viewer (a build without gltfio, or the computer): no "Realistic view" row under a model; the page as before
//   RV02 the CAD sample part (384 triangles): the GLB is glTF 2.0 (magic, version, chunks), positions bit for bit the float32 of the
//        file's whole mesh (QCAD.fullMesh), the same normals' directions (length 1), the indices, POSITION min and max = the box sent =
//        the box of that mesh = the file's box (60 × 60 × 8); the setup (title, unit mm, box, triangles, not simplified; Vulkan asked for,
//        no frames per second, the decimal sign and the viewer's texts)
//   RV03 the viewer's answers, with the setting of the frames per second off: a look (the box as Filament keeps it: float32 center and
//        half sizes) says nothing (the line hidden); a box 0.01 mm off: "The sizes drawn differ…"; Vulkan that could not start: said;
//        an error: "Could not open the realistic view"; Back (cancelled): the line hidden. With the setting on: "Filament · Vulkan ·
//        opened in 412 ms · 60 fps · sizes the same", and the setup asks for the frames per second
//   RV04 the cube of 10 (ASCII STL) and a big sphere (159,200 triangles, drawn on the page with ≤ 40,000): the GLB has all 159,200
//        (the mesh the page draws is smaller by up to 0.025 %: its box is not the file's), its box = the file's ±10 exactly; sent in parts
//        of ≤ 768 KB
//   RV05 Japanese (the frames per second on, Vulkan off in Settings): the button and the answer in Japanese, the setup asks for OpenGL ES
//        and gives the Japanese texts; no page errors
//   RV06 a solid of "Solids" (the cone, ⟳3D): the row is there; its GLB well formed, POSITION min/max = the box sent = the box of the
//        positions in it
//   RV07 Settings › More settings: "Realistic view: draw with Vulkan" (on) and "Realistic view: show the frames per second" (off);
//        "Technologies in use": the row "Realistic 3D view": Filament 1.82.0 · gltfio · Vulkan (a phone with Vulkan 1.3), available, used
//        after a look ("The last realistic view was drawn with Filament 1.82.0 · Vulkan"); Vulkan off: OpenGL ES and why; a phone with
//        Vulkan 1.0: OpenGL ES and why; Vulkan that could not start: said; a build without the viewer: not available
//   RV08 the 10 languages: the button, the two settings and the row in the language (none left in English)
// Usage: node test-realview210.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;

// the GLB read back: its JSON and the arrays of its accessors (REALVIEW_SAVE=<dir>: also written there, to check with other tools)
let saved = 0;
function readGlb(b64parts) {
  const u8 = Buffer.concat(b64parts.map((s) => Buffer.from(s, 'base64')));
  if (process.env.REALVIEW_SAVE) require('fs').writeFileSync(require('path').join(process.env.REALVIEW_SAVE, 'model-' + (++saved) + '.glb'), u8);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const head = { magic: dv.getUint32(0, true), version: dv.getUint32(4, true), length: dv.getUint32(8, true) };
  const jl = dv.getUint32(12, true), jt = dv.getUint32(16, true);
  const json = JSON.parse(u8.subarray(20, 20 + jl).toString('utf8'));
  const bl = dv.getUint32(20 + jl, true), bt = dv.getUint32(24 + jl, true), bin = 28 + jl;
  const arr = (i) => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], at = u8.byteOffset + bin + (v.byteOffset || 0);
    const copy = u8.buffer.slice(at, at + v.byteLength);
    return a.componentType === 5125 ? new Uint32Array(copy) : new Float32Array(copy);
  };
  return { bytes: u8.length, head, jt, bt, bl, json, pos: arr(0), nor: arr(1), col: arr(2), idx: arr(3) };
}

(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const row = () => ev(() => { const r = Array.from(document.querySelectorAll('.panel.open .real-row')).pop(); return r ? { shown: !!r.offsetParent && !r.hidden, out: (r.querySelector('.real-out') || {}).textContent || '', outHidden: (r.querySelector('.real-out') || {}).hidden, btn: (r.querySelector('.real-btn') || {}).textContent || '' } : null; });
  // the file's whole mesh (as the page gives it to the viewer), its float32 box, the file's box and the box of the mesh the page draws
  const drawn = () => ev(async () => {
    const S = window.QCAD._.state, Md = S.model, M = await window.QCAD.fullMesh(), D = Md.drawn || Md.mesh(1), n = M.v.length / 11, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    const dl = [Infinity, Infinity, Infinity], dh = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < D.v.length / 11; i++) for (let k = 0; k < 3; k++) { const f = Math.fround(D.v[i * 11 + k]); dl[k] = Math.min(dl[k], f); dh[k] = Math.max(dh[k], f); }
    const pos = [], nor = [];
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const f = Math.fround(M.v[i * 11 + k]); pos.push(f); nor.push(M.v[i * 11 + 3 + k]); lo[k] = Math.min(lo[k], f); hi[k] = Math.max(hi[k], f); }
    return { n, pos, nor, t: Array.from(M.t), box: [lo[0], hi[0], lo[1], hi[1], lo[2], hi[2]], file: S.doc.stats.box, unit: S.doc.base || S.doc.unit, simplified: M.simplified,
      drawnBox: [dl[0], dh[0], dl[1], dh[1], dl[2], dh[2]], drawnTris: D.t.length / 3 };
  });
  const tapReal = async () => {
    await ev(() => { window.QalcRealDev.got = { size: -1, parts: [], setup: null }; Array.from(document.querySelectorAll('.panel.open .real-btn')).pop().click(); });
    await page.waitForFunction(() => window.QalcRealDev.got.setup !== null, null, { timeout: 20000 });
    return ev(() => window.QalcRealDev.got);
  };
  const answer = (o) => ev((o) => window.QalcBridge.receiveEvent(JSON.stringify(Object.assign({ event: 'realview' }, o))), o).then(() => sleep(500)).then(row);
  // a switch of Settings › More settings flipped (by its name), and back to the panel that was open (the 3D view)
  const setFlag = async (label) => {
    await ev(() => document.getElementById('btn-menu').click()); await sleep(400);
    await ev(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
    await ev((label) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.adv-settings').open = true;
      const r = Array.from(p.querySelectorAll('.setting')).find((x) => x.querySelector('.lbl') && x.querySelector('.lbl').firstChild.textContent === label);
      if (r) r.querySelector('input[type=checkbox]').click();
    }, label);
    await sleep(300);
    await ev(() => window.qalcBack()); await sleep(600);
  };
  // Filament's box of a glTF: float32 center and half sizes of POSITION's min and max, the corners again in double (RealViewActivity)
  const filamentBox = (b) => { const f = Math.fround, r = []; for (let k = 0; k < 3; k++) { const lo = b[2 * k], hi = b[2 * k + 1], c = f(f(f(lo) + f(hi)) * 0.5), h = f(f(f(hi) - f(lo)) * 0.5); r.push(c - h, c + h); } return r; };

  // RV01 no viewer
  await ev(() => window.QalcCad.open({ sample: 'part' }));
  await sleep(3500);
  const r1 = await row();
  check('RV01', 'without a viewer (no QalcNative.realOpen): no "Realistic view" row under the model', r1 && !r1.shown, r1);

  // RV02 with the stand-in of the phone
  await ev(() => {
    window.QalcRealDev = { got: null, realBegin(n) { this.got.size = n; return true; }, realPart(b) { this.got.parts.push(b); return true; }, realOpen(s) { this.got.setup = s; } };
    Array.from(document.querySelectorAll('.panel.open .rev3d-back-btn')).pop().click();
  });
  await sleep(700);
  await ev(() => document.querySelector('.panel.open .cad-3d').click());
  await sleep(1500);
  const r2a = await row();
  const got = await tapReal();
  const d2 = await drawn();
  const g = readGlb(got.parts), setup = JSON.parse(got.setup);
  let posSame = g.pos.length === d2.n * 3, norOk = g.nor.length === d2.n * 3, colOk = g.col.length === d2.n * 3;
  for (let i = 0; posSame && i < d2.pos.length; i++) if (g.pos[i] !== d2.pos[i]) posSame = false;
  for (let i = 0; norOk && i < d2.n; i++) {
    const a = [g.nor[3 * i], g.nor[3 * i + 1], g.nor[3 * i + 2]], b = [d2.nor[3 * i], d2.nor[3 * i + 1], d2.nor[3 * i + 2]], lb = Math.hypot(...b);
    if (Math.abs(Math.hypot(...a) - 1) > 1e-6 || (lb > 0 && Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] - lb) > 1e-5 * lb)) norOk = false;
  }
  for (const c of g.col) if (!(c >= 0 && c <= 1)) colOk = false;
  const idxSame = g.idx.length === d2.t.length && d2.t.every((x, i) => g.idx[i] === x);
  const acc = g.json.accessors[0], minmax = [acc.min[0], acc.max[0], acc.min[1], acc.max[1], acc.min[2], acc.max[2]];
  const boxSame = minmax.every((x, i) => x === d2.box[i]) && setup.box.every((x, i) => x === d2.box[i]);
  const fileSame = d2.box.every((x, i) => Math.abs(x - d2.file[i]) <= 1e-6 * Math.max(1, Math.abs(d2.file[i])));
  check('RV02', 'the sample part: the row is there; GLB 2.0 (' + g.bytes + ' bytes = ' + got.size + '), positions bit for bit the file\'s whole mesh (' + d2.n + ' corners), normals of length 1 the same way, colours in 0..1, indices the same, POSITION min/max = box sent = ' + JSON.stringify(d2.box) + ' (the file: ' + JSON.stringify(d2.file) + '), setup ' + got.setup,
    r2a && r2a.shown && /Realistic view/.test(r2a.btn) && g.head.magic === 0x46546C67 && g.head.version === 2 && g.head.length === g.bytes && g.bytes === got.size && g.jt === 0x4E4F534A && g.bt === 0x004E4942 &&
    g.json.asset.version === '2.0' && posSame && norOk && colOk && idxSame && boxSame && fileSame && setup.unit === 'mm' && setup.tris === d2.t.length / 3 && setup.simplified === false && /part/i.test(setup.title) &&
    setup.vulkan === true && setup.fps === false && setup.dec === '.' && setup.t && setup.t.close === 'Close' && /^One finger turns it/.test(setup.t.hint) && /^Drawn with Filament \(\{0\}\)/.test(setup.t.tech_more),
    { r2a, posSame, norOk, colOk, idxSame, boxSame, fileSame, minmax, box: d2.box, file: d2.file, setup });

  // RV03 the viewer's answers
  const fb = filamentBox(d2.box);
  const a1 = await answer({ box: fb, openMs: 412, loadMs: 230, backend: 'vulkan', vulkan: true, fps: 60 });
  const last1 = await ev(() => window.QREAL_LAST);
  const off = fb.slice(); off[1] += 0.01;
  const a2 = await answer({ box: off, openMs: 380, backend: 'vulkan', vulkan: true, fps: 58 });
  const a2b = await answer({ box: fb, openMs: 520, backend: 'opengl', vulkan: true, vulkanWhy: 'failed', fps: 59 });
  const a3 = await answer({ error: 'failed', backend: 'vulkan', vulkan: true });
  const a4 = await answer({ cancelled: true });
  await setFlag('Realistic view: show the frames per second');
  const a5 = await answer({ box: fb, openMs: 412, loadMs: 230, backend: 'vulkan', vulkan: true, fps: 60 });
  const g5 = await tapReal(), s5 = JSON.parse(g5.setup);
  await setFlag('Realistic view: show the frames per second');
  check('RV03', 'the answers (frames per second off): a look hides the line ("' + a1.out + '", largest difference ' + (last1 && last1.maxDiff) + ', allowed ' + (last1 && last1.tol) + '); 0.01 mm off "' + a2.out + '"; Vulkan failed "' + a2b.out + '"; an error "' + a3.out + '"; Back hides it; on: "' + a5.out + '", setup fps ' + s5.fps,
    a1.outHidden === true && last1.same === true && /^The sizes drawn differ from the model by 0\.01/.test(a2.out) && a2b.out === 'Vulkan could not be started, so it was drawn with OpenGL ES' &&
    a3.out === 'Could not open the realistic view' && a4.outHidden === true && a5.out === 'Filament · Vulkan · opened in 412 ms · 60 fps · sizes the same' && s5.fps === true,
    [a1, a2.out, a2b.out, a3.out, a4, a5.out, s5.fps, last1 && [last1.maxDiff, last1.tol]]);

  // RV04 the cube of 10 and a big sphere
  const back = async () => { await ev(() => Array.from(document.querySelectorAll('.panel.open .rev3d-back-btn')).pop().click()); await sleep(700); };
  await back();
  const cube = 'solid cube\n' + [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]].flatMap((f) => [[f[0], f[1], f[2]], [f[0], f[2], f[3]]])
    .map((t) => ' facet normal 0 0 0\n  outer loop\n' + t.map((i) => '   vertex ' + [[0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0], [0, 0, 10], [10, 0, 10], [10, 10, 10], [0, 10, 10]][i].join(' ')).join('\n') + '\n  endloop\n endfacet').join('\n') + '\nendsolid cube\n';
  await ev((t) => window.QalcCad.load('cube.stl', new TextEncoder().encode(t)), cube);
  await sleep(2000);
  const gc = await tapReal(), dc = await drawn(), cg = readGlb(gc.parts), cacc = cg.json.accessors[0];
  const cubeOk = [cacc.min[0], cacc.max[0], cacc.min[1], cacc.max[1], cacc.min[2], cacc.max[2]].every((x, i) => x === dc.box[i]) && dc.box.join() === '0,10,0,10,0,10' && cg.pos.every((x, i) => x === dc.pos[i]) && cg.json.accessors[3].count === 36;
  await back();
  await ev(async () => {
    const nu = 400, nv = 200, R = 10, P = (i, j) => { const th = Math.PI * j / nv, ph = 2 * Math.PI * i / nu; return [R * Math.sin(th) * Math.cos(ph), R * Math.sin(th) * Math.sin(ph), R * Math.cos(th)]; };
    const buf = new ArrayBuffer(84 + (nu * 2 * (nv - 1)) * 50), dv = new DataView(buf);
    dv.setUint32(80, nu * 2 * (nv - 1), true);
    let k = 0; const put = (a, b, c) => { let o = 84 + k * 50 + 12; for (const p of [a, b, c]) for (const x of p) { dv.setFloat32(o, x, true); o += 4; } k++; };
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); if (j > 0) put(a, c, b); if (j < nv - 1) put(b, c, d); }
    await window.QalcCad.load('ball.stl', new Uint8Array(buf));
  });
  await sleep(4000);
  const t0 = Date.now(), gb = await tapReal(), sendMs = Date.now() - t0, db = await drawn(), bg = readGlb(gb.parts), bacc = bg.json.accessors[0];
  const tris = bg.json.accessors[3].count / 3, partsOk = gb.parts.every((p) => Buffer.from(p, 'base64').length <= 768 * 1024);
  const ballOk = [bacc.min[0], bacc.max[0], bacc.min[1], bacc.max[1], bacc.min[2], bacc.max[2]].every((x, i) => x === db.box[i]) && bg.pos.every((x, i) => x === db.pos[i]) &&
    tris === 159200 && db.drawnTris <= 40000 && db.box.every((x, i) => x === db.file[i]) && db.drawnBox.some((x, i) => x !== db.file[i]) && partsOk;
  const stats = await ev(() => window.QREAL.lastSent());
  check('RV04', 'the cube of 10: box 0..10 on each axis, 36 indices; the sphere: all ' + tris + ' triangles (the page draws ' + db.drawnTris + ', box ' + JSON.stringify(db.drawnBox) + ') in ' + bg.bytes + ' bytes, ' + gb.parts.length + ' parts of ≤ 768 KB, box ' + JSON.stringify(db.box) + ' = the file\'s ' + JSON.stringify(db.file) + '; made in ' + (stats && stats.glbMs != null ? stats.glbMs.toFixed(1) : '?') + ' ms, sent in ' + (stats && stats.sendMs != null ? stats.sendMs.toFixed(1) : '?') + ' ms (whole tap ' + sendMs + ' ms, Chromium)',
    cubeOk && ballOk, { cubeOk, ballOk, box: db.box, file: db.file, drawnBox: db.drawnBox, tris, parts: gb.parts.length });

  // RV05 Japanese
  await setFlag('Realistic view: show the frames per second'); await setFlag('Realistic view: draw with Vulkan');
  await ev(() => { localStorage.setItem('qalc.lang', JSON.stringify('ja')); });
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  await ev(() => { window.QalcRealDev = { got: null, realBegin(n) { this.got.size = n; return true; }, realPart(b) { this.got.parts.push(b); return true; }, realOpen(s) { this.got.setup = s; } }; window.QalcCad.open({ sample: 'part' }); });
  await sleep(3500);
  const rj = await row();
  const gj = await tapReal(), dj = await drawn();
  const aj = await answer({ box: filamentBox(dj.box), openMs: 455, backend: 'opengl', vulkan: false, fps: 60 });
  const sj = JSON.parse(gj.setup);
  check('RV05', 'Japanese: 「' + (rj && rj.btn) + '」, the answer 「' + aj.out + '」, the setup: Vulkan ' + sj.vulkan + ', fps ' + sj.fps + ', 「' + (sj.t && sj.t.hint) + '」; no page errors (' + C.errors.length + ')',
    rj && rj.shown && rj.btn === 'リアル表示' && aj.out === 'Filament · OpenGL ES · 開くまで 455 ms · 60 fps · 大きさ 一致' && gj.parts.length >= 1 && sj.vulkan === false && sj.fps === true &&
    sj.t.close === '閉じる' && sj.t.hint === '1 本指で回す、2 本指で拡大・縮小、2 回タップで全体' && C.errors.length === 0, [rj, aj, sj, C.errors]);

  // RV06 a solid of "Solids"
  const clickText = async (sel, text, exact) => {
    for (let i = 0; i < 20; i++) {
      const ok = await ev(([sel, text, exact]) => { const ps = document.querySelectorAll('.panel.open'), root = ps.length ? ps[ps.length - 1] : document; const x = Array.from(root.querySelectorAll(sel)).find((e) => (exact ? e.textContent.trim() === text || e.title === text : e.textContent.includes(text)) && e.offsetParent); if (x) x.click(); return !!x; }, [sel, text, exact]);
      if (ok) return true;
      await sleep(500);
    }
    return false;
  };
  await ev(() => { localStorage.setItem('qalc.lang', JSON.stringify('en')); });
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  await setFlag('Realistic view: show the frames per second'); await setFlag('Realistic view: draw with Vulkan');
  await ev(() => { window.QalcRealDev = { got: null, realBegin(n) { this.got.size = n; return true; }, realPart(b) { this.got.parts.push(b); return true; }, realOpen(s) { this.got.setup = s; } }; window.qalcOpen('tools'); });
  await sleep(1200);
  const o6 = (await clickText('button, .tool', 'Solids', false)) && (await sleep(1500), await clickText('button', 'Cone', true)) && (await sleep(1500), await clickText('button', '⟳3D', true));
  await sleep(2500);
  const r6 = await row();
  let ok6 = false, info6 = null;
  if (o6 && r6 && r6.shown) {
    const g6 = await tapReal(), G6 = readGlb(g6.parts), s6 = JSON.parse(g6.setup), a6 = G6.json.accessors[0];
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < G6.pos.length; i++) { const k = i % 3; lo[k] = Math.min(lo[k], G6.pos[i]); hi[k] = Math.max(hi[k], G6.pos[i]); }
    const own = [lo[0], hi[0], lo[1], hi[1], lo[2], hi[2]], mm = [a6.min[0], a6.max[0], a6.min[1], a6.max[1], a6.min[2], a6.max[2]];
    ok6 = G6.head.magic === 0x46546C67 && G6.head.length === G6.bytes && mm.every((x, i) => x === own[i] && x === s6.box[i]) && s6.tris === G6.idx.length / 3 && s6.tris > 0;
    info6 = { box: s6.box, tris: s6.tris, title: s6.title, bytes: G6.bytes };
  }
  check('RV06', 'a solid of "Solids" (the cone): the row is there, its GLB well formed and its box the box of its positions: ' + JSON.stringify(info6), o6 && ok6, { o6, r6, info6 });

  await H.ctx.close();

  // RV07 the settings and "Technologies in use"
  const PHONE = { android: '16', sdk: 36, device: 'SHARP SH-M26', abi: 'arm64-v8a', gles: '3.2', vulkan: '1.3.128', vulkanLevel: 1, arcore: '1.52.253020371', filament: true, realview: true };
  const settingsRows = (P) => P.page.evaluate(async () => {
    for (let i = 0; i < 10; i++) if (!window.qalcBack()) break;
    document.getElementById('btn-menu').click(); await new Promise((r) => setTimeout(r, 400));
    Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click(); await new Promise((r) => setTimeout(r, 900));
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.adv-settings').open = true;
    return Array.from(p.querySelectorAll('.adv-settings .setting')).filter((r) => r.querySelector('input[type=checkbox]')).map((r) => ({ name: r.querySelector('.lbl').firstChild.textContent, sub: (r.querySelector('.lbl .s') || {}).textContent || '', on: r.querySelector('input[type=checkbox]').checked }));
  });
  const techRow = (P, info) => P.page.evaluate(async (info) => {
    const d = window.QalcDev; d.techInfo = () => JSON.stringify(info); d.arState = () => 'ready';
    for (let i = 0; i < 10; i++) if (!window.qalcBack()) break;
    document.getElementById('btn-menu').click(); await new Promise((r) => setTimeout(r, 400));
    Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click(); await new Promise((r) => setTimeout(r, 900));
    document.querySelector('.panel.open .tech-row-link').click();
    for (let i = 0; i < 100; i++) { const ps = document.querySelectorAll('.panel.open'), b = ps[ps.length - 1].querySelector('.panel-body'); if (b && b.dataset.tech) break; await new Promise((r) => setTimeout(r, 200)); }
    const ps = document.querySelectorAll('.panel.open'), r = ps[ps.length - 1].querySelector('.tech-row[data-id="real"]');
    return r ? { state: r.dataset.state, name: r.querySelector('.tech-name').textContent, ver: (r.querySelector('.tech-ver') || {}).textContent || '', why: (r.querySelector('.tech-why') || {}).textContent || '' } : null;
  }, info);
  const look = (P, o) => P.page.evaluate((o) => window.QalcBridge.receiveEvent(JSON.stringify(Object.assign({ event: 'realview', cancelled: true }, o))), o).then(() => sleep(300));
  let P7 = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  const st7 = await settingsRows(P7), sv = st7.find((r) => r.name === 'Realistic view: draw with Vulkan') || {}, sf = st7.find((r) => r.name === 'Realistic view: show the frames per second') || {};
  const t1 = await techRow(P7, PHONE);
  await look(P7, { box: [0, 1, 0, 1, 0, 1], openMs: 300, backend: 'vulkan', vulkan: true, fps: 60 });
  const t2 = await techRow(P7, PHONE);
  const t3 = await techRow(P7, Object.assign({}, PHONE, { vulkan: '1.0.61' }));
  await look(P7, { box: [0, 1, 0, 1, 0, 1], openMs: 300, backend: 'opengl', vulkan: true, vulkanWhy: 'failed', fps: 60 });
  const t4 = await techRow(P7, PHONE);
  const t5 = await techRow(P7, Object.assign({}, PHONE, { realview: false }));
  await P7.ctx.close();
  P7 = await open(browser, BASE, C, { w: 412, h: 900, pro: true, settings: { real_vulkan: false } });
  const t6 = await techRow(P7, PHONE);
  await P7.ctx.close();
  check('RV07', 'settings: Vulkan ' + sv.on + ', fps ' + sf.on + '; the row: "' + (t1 && t1.ver) + '" ' + (t1 && t1.state) + ' (' + (t1 && t1.why) + '); after a look ' + (t2 && t2.state) + ' (' + (t2 && t2.why) + '); Vulkan 1.0 "' + (t3 && t3.ver) + '" (' + (t3 && t3.why) + '); failed (' + (t4 && t4.why) + '); no viewer ' + (t5 && t5.state) + '; Vulkan off "' + (t6 && t6.ver) + '" (' + (t6 && t6.why) + ')',
    sv.on === true && /^Off: drawn with OpenGL ES/.test(sv.sub) && sf.on === false && /time it took to open/.test(sf.sub) &&
    t1 && t1.name === 'Realistic 3D view' && t1.ver === 'Filament 1.82.0 · gltfio · Vulkan' && t1.state === 'ok' && /^Used when "Realistic view" is tapped/.test(t1.why) &&
    t2 && t2.state === 'use' && t2.why === 'The last realistic view was drawn with Filament 1.82.0 · Vulkan' &&
    t3 && t3.ver === 'Filament 1.82.0 · gltfio · OpenGL ES' && /This phone has no Vulkan 1\.1 or later: drawn with OpenGL ES/.test(t3.why) &&
    t4 && /The last realistic view was drawn with Filament 1\.82\.0 · OpenGL ES\. Vulkan could not be started, so it was drawn with OpenGL ES$/.test(t4.why) &&
    t5 && t5.state === 'no' && /Not in this version of the app/.test(t5.why) &&
    t6 && t6.ver === 'Filament 1.82.0 · gltfio · OpenGL ES' && /Vulkan turned off in Settings \("Realistic view: draw with Vulkan"\)/.test(t6.why), { sv, sf, t1, t2, t3, t4, t5, t6 });

  // RV08 the 10 languages
  const EN8 = ['Realistic view', 'Realistic view: draw with Vulkan', 'Realistic view: show the frames per second', 'Realistic 3D view'];
  const bad8 = [];
  for (const lang of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    const P8 = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang, settings: { real_vulkan: false } });
    await P8.page.evaluate(() => { window.QalcRealDev = { got: null, realBegin() { return true; }, realPart() { return true; }, realOpen() { } }; window.QalcCad.open({ sample: 'part' }); });
    await sleep(3500);
    const b8 = await P8.page.evaluate(() => { const r = Array.from(document.querySelectorAll('.panel.open .real-row')).pop(); return r ? (r.querySelector('.real-btn') || {}).textContent : null; });
    const s8 = await settingsRows(P8);
    await look(P8, { box: [0, 1, 0, 1, 0, 1], openMs: 300, backend: 'opengl', vulkan: false, fps: 60 });
    const r8 = await techRow(P8, PHONE);
    const left = [];
    if (!b8 || EN8.includes(b8)) left.push('button ' + b8);
    for (const x of s8) if (EN8.includes(x.name) || /^Off: drawn with OpenGL ES|^In the label in the corner of the realistic view/.test(x.sub)) left.push('setting ' + x.name);
    if (!r8 || EN8.includes(r8.name) || /The last realistic view|Vulkan turned off in Settings/.test(r8.why)) left.push('row ' + JSON.stringify(r8));
    if (left.length) bad8.push(lang + ': ' + left.join(', '));
    await P8.ctx.close();
  }
  check('RV08', 'the 10 languages: ' + (bad8.length ? bad8.join(' / ') : 'nothing left in English'), bad8.length === 0, bad8);
  check('RV--', 'no page errors', C.errors.length === 0, C.errors);

  console.log(`\n${C.passed} passed, ${C.failed} failed`);
  await browser.close();
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
