// Two builds of occt-import-js compared on the same files: node compare.cjs <old folder> <new folder> <files or folders …> [--json out.json]
// The files of the tests of QCalc (tests/ui/lib-cadfiles.js, test-cadstep200.js, the plate that the tool makes) and broken ones are made
// here; STEP and IGES in the folders given are added. Each file is read in a process of its own (measure.cjs). Ends with 1 when the
// values differ.
const fs = require('fs'), path = require('path'), os = require('os'), zlib = require('zlib');
const { spawnSync } = require('child_process');
const args = process.argv.slice(2), at = args.indexOf('--json'), json = at >= 0 ? args.splice(at, 2)[1] : null;
const [old, neu, ...given] = args;
const L = require(path.resolve(__dirname, '../../../tests/ui/lib-cadfiles.js'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'occt-cmp-'));
const files = [];
const make = (name, text, broken) => { const p = path.join(tmp, name); fs.writeFileSync(p, text); files.push({ name, path: p, broken }); return p; };
// the files of the tests
const plate = L.igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]]), inch = L.stepFile('inch plate', L.boxWithHoles(4, 2, 0.5, [[1, 1, 0.25]]), 'in');
make('faces.igs', plate);
make('faces2.igs', L.igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]], true));
make('faces3.igs', L.igesFacePlate(300, 160, 10, [[261.3, 123.7, 6.35], [38.9, 41.3, 4]], 'f32'));
make('inch.step', inch);
make('shaft.step', L.stepFile('stepped shaft', L.shaft([[15, 40], [10, 20]])));
make('sphere.step', L.stepFile('sphere', L.sphere(20)));
make('plate.step', L.stepFile('plate', L.boxWithHoles(100, 60, 8, [[25, 30, 5], [75, 30, 5]])));
make('cone.step', L.stepFile('cone', L.frustum(10, 5, 10)));
const walk = (p) => (fs.statSync(p).isDirectory() ? fs.readdirSync(p).sort().flatMap((f) => walk(path.join(p, f))) : /\.(stp|step|igs|iges)$/i.test(p) ? [p] : []);
for (const g of given) for (const p of walk(g)) files.push({ name: fs.statSync(g).isDirectory() ? path.relative(g, p) : path.basename(p), path: p });
// broken files: each made from a good one, always the same way
const half = (t) => t.slice(0, Math.floor(t.length / 2)), lines = inch.split('\n');
let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
const spoil = (t, n) => { const b = Buffer.from(t, 'latin1'); for (let i = 0; i < n; i++) b[200 + rnd(b.length - 200)] = 32 + rnd(94); return b; };
make('empty.step', '', 1); make('empty.igs', '', 1);
make('nothing.step', 'ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\n#1=NOTHING();\nENDSEC;\nEND-ISO-10303-21;\n', 1);
make('text.step', 'This is not a STEP file.\n'.repeat(40), 1); make('text.igs', 'This is not an IGES file.\n'.repeat(40), 1);
make('cut.step', half(inch), 1); make('cut.igs', half(plate), 1);
make('no-shell.step', lines.filter((l) => !/CLOSED_SHELL/.test(l)).join('\n'), 1);
make('no-face.step', lines.filter((l, i, a) => i !== a.findIndex((x) => /ADVANCED_FACE/.test(x))).join('\n'), 1);
make('no-points.step', lines.filter((l) => !/CARTESIAN_POINT/.test(l)).join('\n'), 1);
make('nan.step', inch.replace(/CARTESIAN_POINT\('',\([^)]*\)\)/, "CARTESIAN_POINT('',(1.E400,-1.E400,0.))"), 1);
make('itself.step', inch.replace(/=CLOSED_SHELL\('',\(([^)]*)\)\)/, (m, a) => "=CLOSED_SHELL('',(" + a + ',' + (inch.match(/#(\d+)=CLOSED_SHELL/) || ['#1'])[0].replace('=CLOSED_SHELL', '') + '))'), 1);
for (let k = 1; k <= 12; k++) { make('spoilt-' + k + '.step', spoil(inch, k * 4), 1); make('spoilt-' + k + '.igs', spoil(plate, k * 4), 1); }

const run = (dir, f, times, finer) => {
  const format = f && /\.(igs|iges)$/i.test(f.path) ? 'iges' : 'step';
  const t = Date.now(), p = spawnSync('node', [path.join(__dirname, 'measure.cjs'), dir, f ? f.path : '-', format, String(times), String(finer || 1)], { timeout: 180000, maxBuffer: 1 << 28 });
  try { return JSON.parse(String(p.stdout).trim().split('\n').pop()); } catch (e) { return { failed: p.error ? String(p.error.code) : 'exit ' + p.status + ' ' + String(p.stderr).slice(0, 200), ms: Date.now() - t }; }
};
const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
const near = (a, b, t) => a === b || (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) <= t * Math.max(1e-9, Math.abs(a), Math.abs(b)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const listNear = (a, b, t) => a.length === b.length && a.every((x, i) => near(x, b[i], t));
const res = { size: {}, load: {}, files: [], broken: [] };
for (const [k, d] of [['old', old], ['new', neu]]) {
  const js = fs.readFileSync(path.join(d, 'occt-import-js.js')), wasm = fs.readFileSync(path.join(d, 'occt-import-js.wasm'));
  res.size[k] = { js: js.length, wasm: wasm.length, jsGz: zlib.gzipSync(js, { level: 9 }).length, wasmGz: zlib.gzipSync(wasm, { level: 9 }).length };
}
// loaded eleven times each, one after the other in turn
const loads = { old: [], new: [] }, mem = {};
for (let i = 0; i < 11; i++) for (const [k, d] of [['old', old], ['new', neu]]) { const r = run(d, null, 1); loads[k].push(r.load); mem[k] = r.mem0; }
for (const k of ['old', 'new']) res.load[k] = { ms: med(loads[k]), mem: mem[k] };
let differ = 0;
for (const f of files) {
  // (a good file: five processes of each build in turn, its first reading as the app does it, and the next ones)
  const A = [], B = []; for (let i = 0; i < (f.broken ? 1 : 5); i++) { A.push(run(old, f, f.broken ? 1 : 3)); B.push(run(neu, f, f.broken ? 1 : 3)); }
  const a = A[0], b = B[0];
  for (const [r, R] of [[a, A], [b, B]]) if (!r.failed) for (const k of ['first', 'read']) r[k] = med(R.map((x) => x[k]));
  if (f.broken) {
    const say = (r) => (r.failed ? 'FAILED ' + r.failed : r.threw ? 'threw ' + r.threw : !r.ok ? 'refused' : r.app && r.app.error ? 'read, the app says ' + r.app.error : 'read: ' + r.faces + ' faces, ' + r.tris + ' triangles');
    res.broken.push({ name: f.name, old: say(a), new: say(b), msOld: a.read, msNew: b.read });
    continue;
  }
  const d = [];
  if (a.failed || b.failed || !a.ok || !b.ok) { if (!!a.ok !== !!b.ok || a.failed || b.failed) d.push('read: ' + (a.failed || a.ok) + ' → ' + (b.failed || b.ok)); }
  else {
    for (const k of ['meshes', 'faces', 'empty', 'tris']) if (a[k] !== b[k]) d.push(k + ' ' + a[k] + ' → ' + b[k]);
    if (!near(a.vol, b.vol, 1e-9)) d.push('volume of the triangles ' + a.vol + ' → ' + b.vol);
    if (!near(a.area, b.area, 1e-9)) d.push('surface of the triangles ' + a.area + ' → ' + b.area);
    if (!same(a.names, b.names)) d.push('names'); if (!same(a.root, b.root)) d.push('the tree');
    const flat = (r) => r.colors.map((c) => [c[0], ...c[1]].map((x) => (x ? x.map((v) => v.toFixed(6)) : x)));
    if (!same(flat(a), flat(b))) d.push('colours');
    const p = a.app, q = b.app;
    if (p.error || q.error) { if (p.error !== q.error) d.push('the app: ' + p.error + ' → ' + q.error); }
    else {
      for (const k of ['closed', 'edges']) if (p[k] !== q[k]) d.push('the app: ' + k + ' ' + p[k] + ' → ' + q[k]);
      if (!same(p.kinds, q.kinds)) d.push('the app: kinds of faces ' + JSON.stringify(p.kinds) + ' → ' + JSON.stringify(q.kinds));
      if (!listNear(p.box, q.box, 1e-8)) d.push('the app: box ' + p.box + ' → ' + q.box);
      if (!near(p.vol, q.vol, 1e-9)) d.push('the app: volume ' + p.vol + ' → ' + q.vol);
      if (!near(p.area, q.area, 1e-9)) d.push('the app: surface ' + p.area + ' → ' + q.area);
      if (!listNear(p.holes, q.holes, 1e-9)) d.push('the app: holes ' + p.holes + ' → ' + q.holes);
      if (!listNear(p.bosses, q.bosses, 1e-9)) d.push('the app: round outside ' + p.bosses + ' → ' + q.bosses);
    }
  }
  if (d.length) differ++;
  // which one is nearer: the volume and the surface of a mesh 30 times as fine (of the old build, looked at with the new one as well)
  let off = null;
  if (a.ok && b.ok && a.tris !== b.tris) {
    const x = run(old, f, 1, 30), y = run(neu, f, 1, 30), pc = (v, w) => Math.abs(v / w - 1) * 100;
    if (x.ok && y.ok) off = { vol: [pc(a.vol, x.vol), pc(b.vol, x.vol)], area: [pc(a.area, x.area), pc(b.area, x.area)], fine: [x.tris, y.tris], apart: [pc(x.vol, y.vol), pc(x.area, y.area)] };
  }
  res.files.push({ name: f.name, faces: [a.faces, b.faces], tris: [a.tris, b.tris], vol: [a.vol, b.vol], area: [a.area, b.area], holes: [(a.app || {}).holes, (b.app || {}).holes], first: [a.first, b.first], read: [a.read, b.read], off, mem: [a.mem1, b.mem1], points: a.points === b.points, ok: [a.ok, b.ok], diff: d });
}
const kb = (n) => (n / 1e6).toFixed(2) + ' MB', pct = (a, b) => ((b / a - 1) * 100).toFixed(1) + ' %';
console.log('| | old | new | |\n|---|---|---|---|');
for (const [k, t] of [['js', 'js'], ['wasm', 'wasm'], ['jsGz', 'js, gzip'], ['wasmGz', 'wasm, gzip']]) console.log('| ' + t + ' | ' + res.size.old[k] + ' | ' + res.size.new[k] + ' | ' + pct(res.size.old[k], res.size.new[k]) + ' |');
console.log('| load, ms | ' + res.load.old.ms + ' | ' + res.load.new.ms + ' | ' + pct(res.load.old.ms, res.load.new.ms) + ' |');
console.log('| memory when loaded | ' + kb(res.load.old.mem) + ' | ' + kb(res.load.new.mem) + ' | |');
const sum = (k, i) => res.files.reduce((s, f) => s + (f[k][i] || 0), 0);
for (const [k, t] of [['first', 'all files, read the first time'], ['read', 'all files, read again']]) console.log('| ' + t + ', ms (sum of the medians) | ' + sum(k, 0).toFixed(0) + ' | ' + sum(k, 1).toFixed(0) + ' | ' + pct(sum(k, 0), sum(k, 1)) + ' |');
console.log('| largest memory | ' + kb(Math.max(...res.files.map((f) => f.mem[0] || 0))) + ' | ' + kb(Math.max(...res.files.map((f) => f.mem[1] || 0))) + ' | |\n');
console.log(res.files.length + ' files, ' + differ + ' with a difference; the same points and triangles to the last bit: ' + res.files.filter((f) => f.points).length + '\n');
console.log('| file | faces | triangles | volume | surface | holes ⌀ | ms | difference |\n|---|---|---|---|---|---|---|---|');
const two = (p) => (p[0] === p[1] ? String(p[0] === undefined ? '—' : p[0]) : p[0] + ' → ' + p[1]);
for (const f of res.files) console.log('| ' + f.name + ' | ' + two(f.faces) + ' | ' + two(f.tris) + ' | ' + two(f.vol) + ' | ' + two(f.area) + ' | ' + two(f.holes.map((h) => (h ? h.join(', ') || '—' : '—'))) + ' | ' + f.first.map((x) => (x === undefined ? '—' : x.toFixed(0))).join(' → ') + ' | ' + (f.diff.join('; ') || (f.points ? 'none, to the last bit' : 'none')) + ' |');
const O = res.files.filter((f) => f.off), e2 = (x) => x.toPrecision(2) + ' %';
console.log('\n| other triangles: off from a mesh 30 times as fine | volume, old | volume, new | surface, old | surface, new | the two fine ones apart (volume, surface) |\n|---|---|---|---|---|---|');
for (const f of O) console.log('| ' + [f.name, ...f.off.vol.map(e2), ...f.off.area.map(e2), f.off.apart.map(e2).join(', ')].join(' | ') + ' |');
for (const k of ['vol', 'area']) console.log('\n' + (k === 'vol' ? 'volume' : 'surface') + ': the new one nearer in ' + O.filter((f) => f.off[k][1] < f.off[k][0]).length + ' of ' + O.length + '; the largest error ' + e2(Math.max(...O.map((f) => f.off[k][0]))) + ' → ' + e2(Math.max(...O.map((f) => f.off[k][1]))) + ', the mean ' + e2(O.reduce((s, f) => s + f.off[k][0], 0) / O.length) + ' → ' + e2(O.reduce((s, f) => s + f.off[k][1], 0) / O.length));
console.log('\n| broken file | old | new | ms |\n|---|---|---|---|');
for (const f of res.broken) console.log('| ' + f.name + ' | ' + f.old + ' | ' + (f.old === f.new ? 'the same' : f.new) + ' | ' + [f.msOld, f.msNew].map((x) => (x === undefined ? '—' : x.toFixed(0))).join(' → ') + ' |');
if (json) fs.writeFileSync(json, JSON.stringify(res, null, 1));
process.exitCode = differ ? 1 : 0;
