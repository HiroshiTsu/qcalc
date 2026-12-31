// One file read with one build of occt-import-js, in a process of its own; prints one line of JSON (used by compare.cjs).
// node measure.cjs <folder of occt-import-js.js and .wasm> <file | - (only loaded)> <step | iges> [times read] [finer, times]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [dir, file, format, times] = [path.resolve(process.argv[2]), process.argv[3], process.argv[4], Number(process.argv[5] || 1)], finer = Number(process.argv[6] || 1);
const root = path.resolve(__dirname, '../../..');
const ms = () => Number(process.hrtime.bigint()) / 1e6;
const round = (x, n) => (typeof x === 'number' && isFinite(x) ? Number(x.toPrecision(n || 10)) : x);
// the readers of the app itself (app/assets/cadp.js): what it makes of the triangles
const window = {};
new Function('window', fs.readFileSync(path.join(root, 'app/assets/cadp.js'), 'utf8') + '\n;window.CADP = window.CADP || CADP;')(window);
const C = window.CADP();
(async () => {
  const out = {};
  const js = require(path.join(dir, 'occt-import-js.js')), wasm = fs.readFileSync(path.join(dir, 'occt-import-js.wasm'));
  let mem = null;
  const inst = WebAssembly.instantiate;
  WebAssembly.instantiate = async (...a) => { const r = await inst.apply(WebAssembly, a); const e = (r.instance || r).exports; for (const k of Object.keys(e)) if (e[k] instanceof WebAssembly.Memory) mem = e[k]; return r; };
  let t = ms();
  const said = [];
  const occt = await js({ wasmBinary: wasm, print: (s) => said.push(s), printErr: (s) => said.push(s) });
  out.load = round(ms() - t, 4);
  out.mem0 = mem ? mem.buffer.byteLength : 0;
  if (file !== '-') {
    const bytes = new Uint8Array(fs.readFileSync(file));
    const unit = C.fileUnit ? C.fileUnit(format, bytes) : null, target = { in: 'inch', ft: 'foot', mm: 'millimeter', cm: 'centimeter', m: 'meter' }[unit || 'mm'] || 'millimeter';
    const params = { linearUnit: target, linearDeflectionType: 'bounding_box_ratio', linearDeflection: C.OCCT_DEFL / finer, angularDeflection: 0.25 / Math.sqrt(finer) };
    let r = null; const each = [];
    for (let k = 0; k < times; k++) {
      t = ms();
      try { r = format === 'iges' ? occt.ReadIgesFile(bytes, params) : occt.ReadStepFile(bytes, params); } catch (e) { r = null; out.threw = String((e && e.constructor && e.constructor.name) || e); }
      each.push(ms() - t);
    }
    out.first = round(each[0], 4);
    out.read = round(each.sort((a, b) => a - b)[Math.floor(each.length / 2)], 4);
    out.mem1 = mem ? mem.buffer.byteLength : 0;
    out.ok = !!(r && r.success);
    if (out.ok) {
      let tris = 0, faces = 0, empty = 0, vol = 0, area = 0;
      const colors = [], names = [], points = crypto.createHash('sha256');
      for (const m of r.meshes) {
        const X = m.attributes.position.array, I = m.index.array;
        tris += I.length / 3; faces += m.brep_faces.length; empty += m.brep_faces.filter((f) => f.last < f.first).length;
        names.push(m.name); colors.push([m.color || null, m.brep_faces.map((f) => f.color)]);
        points.update(JSON.stringify([X, I]));
        for (let k = 0; k < I.length; k += 3) {
          const p = (i) => [X[I[i] * 3], X[I[i] * 3 + 1], X[I[i] * 3 + 2]], a = p(k), b = p(k + 1), c = p(k + 2);
          const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
          area += Math.hypot(...n) / 2; vol += (a[0] * n[0] + a[1] * n[1] + a[2] * n[2]) / 6;
        }
      }
      Object.assign(out, { meshes: r.meshes.length, faces, empty, tris, vol: round(vol), area: round(area), names, colors, root: r.root, points: points.digest('hex').slice(0, 16) });
      if (finer === 1) try {
        const d = C.fromOcct(r, format, 40000, 12000, unit, bytes), B = d.brep;
        const kinds = {}; for (const f of B.faces) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
        out.app = { closed: d.stats.closed, sewn: d.stats.sewn === undefined ? null : round(d.stats.sewn, 6), vol: round(d.stats.vol), area: round(d.stats.area), box: Array.from(d.stats.box).map((x) => round(x, 9)), kinds, edges: B.edges.length, holes: B.holes.map((h) => round(h.d, 9)).sort((a, b) => a - b), bosses: (B.bosses || []).map((h) => round(h.d, 9)).sort((a, b) => a - b) };
      } catch (e) { out.app = { error: e.code || String(e) }; }
    }
  }
  out.said = said.length;
  console.log(JSON.stringify(out));
})().catch((e) => { console.log(JSON.stringify({ failed: String(e).slice(0, 300) })); });
