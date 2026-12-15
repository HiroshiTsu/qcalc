// (2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) "Realistic view": the model of the 3D view (a solid of "Shapes", a solid from a
// profile, a file of the CAD tool) drawn by Filament on the phone (RealViewActivity, Vulkan or OpenGL ES), handed over as glTF 2.0 (GLB).
// Read when the button is first tapped. The positions go as they are (the float32 numbers the 3D view draws, in the unit of the model:
// a picture, not a value; the values of the 3D view are worked out as before): nothing is scaled, so the sizes do not change; the viewer
// gives back the box it drew, what drew it, the time it took to open and the frames per second.
(function () {
  'use strict';
  const MV = 11; // (x, y, z, the normal, r, g, b, gi, gj: app.js)

  // GLB of a mesh {v, t}: positions (float32, as they are), normals (length 1), colours (COLOR_0), indices (uint32). The box is that
  // of the float32 positions: [x min, x max, y min, y max, z min, z max]
  function glb(M, name) {
    const V = M.v, T = M.t, n = Math.floor(V.length / MV), nt = T.length - (T.length % 3);
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < n; i++) {
      const o = i * MV, p = i * 3;
      for (let k = 0; k < 3; k++) {
        pos[p + k] = V[o + k];
        const f = pos[p + k]; // (as float32, what is sent and drawn)
        if (f < lo[k]) lo[k] = f;
        if (f > hi[k]) hi[k] = f;
      }
      let nx = V[o + 3], ny = V[o + 4], nz = V[o + 5];
      const l = Math.hypot(nx, ny, nz);
      if (l > 0 && isFinite(l)) { nx /= l; ny /= l; nz /= l; } else { nx = 0; ny = 0; nz = 1; }
      nor[p] = nx; nor[p + 1] = ny; nor[p + 2] = nz;
      for (let k = 0; k < 3; k++) { const c = V[o + 6 + k]; col[p + k] = c >= 0 && c <= 1 ? c : c > 1 ? 1 : 0; }
    }
    for (let k = 0; k < 3; k++) if (!(lo[k] <= hi[k])) { const x = new Error('no-mesh'); x.code = 'no-mesh'; throw x; }
    const idx = new Uint32Array(nt);
    for (let i = 0; i < nt; i++) {
      const j = T[i];
      if (!(j >= 0 && j < n)) { const x = new Error('bad-mesh'); x.code = 'bad-mesh'; throw x; }
      idx[i] = j;
    }
    const views = [pos, nor, col, idx], offs = [];
    let len = 0;
    for (const a of views) { offs.push(len); len += a.byteLength; }
    const json = {
      asset: { version: '2.0', generator: 'QCalc' },
      scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: String(name || 'model').slice(0, 80) }],
      meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1, COLOR_0: 2 }, indices: 3, material: 0, mode: 4 }] }],
      materials: [{ name: 'solid', pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.45 }, doubleSided: true }],
      buffers: [{ byteLength: len }],
      bufferViews: [
        { buffer: 0, byteOffset: offs[0], byteLength: pos.byteLength, target: 34962 },
        { buffer: 0, byteOffset: offs[1], byteLength: nor.byteLength, target: 34962 },
        { buffer: 0, byteOffset: offs[2], byteLength: col.byteLength, target: 34962 },
        { buffer: 0, byteOffset: offs[3], byteLength: idx.byteLength, target: 34963 }],
      accessors: [
        { bufferView: 0, componentType: 5126, count: n, type: 'VEC3', min: lo.slice(), max: hi.slice() },
        { bufferView: 1, componentType: 5126, count: n, type: 'VEC3' },
        { bufferView: 2, componentType: 5126, count: n, type: 'VEC3' },
        { bufferView: 3, componentType: 5125, count: nt, type: 'SCALAR' }]
    };
    let js = new TextEncoder().encode(JSON.stringify(json));
    const jpad = (4 - (js.length % 4)) % 4, total = 12 + 8 + js.length + jpad + 8 + len;
    const out = new Uint8Array(total), dv = new DataView(out.buffer);
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
    dv.setUint32(12, js.length + jpad, true); dv.setUint32(16, 0x4E4F534A, true);
    out.set(js, 20); out.fill(0x20, 20 + js.length, 20 + js.length + jpad);
    let at = 20 + js.length + jpad;
    dv.setUint32(at, len, true); dv.setUint32(at + 4, 0x004E4942, true); at += 8;
    for (let i = 0; i < views.length; i++) out.set(new Uint8Array(views[i].buffer, views[i].byteOffset, views[i].byteLength), at + offs[i]);
    js = null;
    return { bytes: out, box: [lo[0], hi[0], lo[1], hi[1], lo[2], hi[2]], tris: nt / 3, verts: n };
  }

  function b64(u8, from, to) {
    let s = '';
    for (let i = from; i < to; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, Math.min(i + 0x8000, to)));
    return btoa(s);
  }

  // what was sent last (for the result and the tests)
  let last = null;
  const PART = 768 * 1024;

  // hand the model to the phone's viewer (host: QalcNative, or a stand-in of the tests): the GLB in parts, then the viewer opens;
  // false when this build has none
  function open(M, info, host) {
    const N = host || window.QalcNative;
    if (!N || !N.realBegin || !N.realPart || !N.realOpen) return false;
    const t0 = performance.now(), g = glb(M, info && info.title);
    const t1 = performance.now();
    if (!N.realBegin(g.bytes.length)) return false;
    for (let at = 0; at < g.bytes.length; at += PART) if (!N.realPart(b64(g.bytes, at, Math.min(at + PART, g.bytes.length)))) return false;
    const t2 = performance.now();
    last = { box: g.box, tris: g.tris, verts: g.verts, bytes: g.bytes.length, glbMs: t1 - t0, sendMs: t2 - t1, unit: (info && info.unit) || '' };
    // (and what the page's settings ask for: Vulkan or not, the frames per second or not; the decimal sign and the texts of the viewer)
    N.realOpen(JSON.stringify({ title: String((info && info.title) || '').slice(0, 120), unit: last.unit, box: g.box, tris: g.tris, simplified: !!(info && info.simplified),
      vulkan: !(info && info.vulkan === false), fps: !!(info && info.fps), dec: (info && info.dec) === ',' ? ',' : '.', t: (info && info.t) || {} }));
    return true;
  }

  // the viewer's answer: {box (what Filament drew), openMs, ...} compared with what was sent. Filament keeps a box as its center and
  // half sizes in float32 ((min + max) / 2, (max − min) / 2), so its corners may differ from the ones sent by the rounding of those
  // (a few units in the last place of float32): "the same" allows 2^−20 of the largest coordinate (about 1e−6), no more
  function result(ev) {
    const r = { ev, sent: last };
    if (last && Array.isArray(ev.box) && ev.box.length === 6 && ev.box.every((x) => typeof x === 'number' && isFinite(x))) {
      const big = Math.max(...last.box.map(Math.abs));
      r.maxDiff = Math.max(...ev.box.map((x, i) => Math.abs(x - last.box[i])));
      r.tol = big * Math.pow(2, -20);
      r.same = r.maxDiff <= r.tol;
    }
    window.QREAL_LAST = r;
    return r;
  }

  window.QREAL = { glb, open, result, lastSent: () => last };
})();
