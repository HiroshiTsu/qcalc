// QCalc 2.0.0 (the review of 12-07): files of parts written here, without a library, for the tests of the CAD tool (test-cadfix200.js):
// STEP solids (a plate in inches, a stepped shaft, a sphere, a frustum of a cone) and an IGES of faces (a plate with two holes, as
// IGESControl_Writer writes in its mode 0). Not a test by itself; node lib-cadfiles.js <folder> writes the files there.
function stepFile(name, build, unit) {
  const out = [];
  let n = 0;
  const E = (s) => { n++; out.push('#' + n + '=' + s + ';'); return '#' + n; };
  const f = (x) => { const t = String(Number(Number(x).toPrecision(12))); return /[.e]/.test(t) ? t : t + '.'; };
  const P = (x, y, z) => E("CARTESIAN_POINT('',(" + f(x) + ',' + f(y) + ',' + f(z) + '))');
  const Dr = (x, y, z) => E("DIRECTION('',(" + f(x) + ',' + f(y) + ',' + f(z) + '))');
  const AX = (p, z, x) => E("AXIS2_PLACEMENT_3D(''," + P(...p) + ',' + Dr(...z) + ',' + Dr(...x) + ')');
  const app = E("APPLICATION_CONTEXT('automotive design')");
  E("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000," + app + ')');
  const pc = E("PRODUCT_CONTEXT(''," + app + ",'mechanical')");
  const prod = E("PRODUCT('" + name + "','" + name + "','',(" + pc + '))');
  const pdf = E("PRODUCT_DEFINITION_FORMATION('',''," + prod + ')');
  const pdc = E("PRODUCT_DEFINITION_CONTEXT('part definition'," + app + ",'design')");
  const pds = E("PRODUCT_DEFINITION_SHAPE('',''," + E("PRODUCT_DEFINITION('design',''," + pdf + ',' + pdc + ')') + ')');
  const mm = E('(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))');
  let lu = mm;
  if (unit === 'in') {
    const dim = E('DIMENSIONAL_EXPONENTS(1.,0.,0.,0.,0.,0.,0.)');
    const conv = E('LENGTH_MEASURE_WITH_UNIT(LENGTH_MEASURE(25.4),' + mm + ')');
    lu = E("(CONVERSION_BASED_UNIT('INCH'," + conv + ')LENGTH_UNIT()NAMED_UNIT(' + dim + '))');
  }
  const au = E('(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))'), su = E('(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())');
  const unc = E("UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07)," + lu + ",'distance_accuracy_value','confusion accuracy')");
  const gctx = E('(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((' + unc + '))GLOBAL_UNIT_ASSIGNED_CONTEXT((' + lu + ',' + au + ',' + su + "))REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))");
  const H = { E, P, Dr, AX, f };
  const VP = new Map(), key = (p) => p.map((x) => f(x)).join(',');
  H.vertex = (p) => { const k = key(p); if (!VP.has(k)) VP.set(k, E("VERTEX_POINT(''," + P(...p) + ')')); return VP.get(k); };
  const EC = new Map();
  H.line = (a, b) => {
    const k1 = key(a) + '|' + key(b), k2 = key(b) + '|' + key(a);
    if (EC.has(k1)) return [EC.get(k1), true];
    if (EC.has(k2)) return [EC.get(k2), false];
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
    const e = E("EDGE_CURVE(''," + H.vertex(a) + ',' + H.vertex(b) + ',' + E("LINE(''," + P(...a) + ',' + E("VECTOR(''," + Dr(...d.map((t) => t / L)) + ',' + f(L) + ')') + ')') + ',.T.)');
    EC.set(k1, e);
    return [e, true];
  };
  H.oe = (e, s) => E("ORIENTED_EDGE('',*,*," + e + ',' + (s ? '.T.' : '.F.') + ')');
  H.loopPts = (pts) => E("EDGE_LOOP('',(" + pts.map((p, i) => { const [e, s] = H.line(p, pts[(i + 1) % pts.length]); return H.oe(e, s); }).join(',') + '))');
  // a circle about +z (centre c, radius r) as an edge from its point at +x back to it
  H.circle = (c, r) => { const v = H.vertex([c[0] + r, c[1], c[2]]); return E("EDGE_CURVE(''," + v + ',' + v + ',' + E("CIRCLE(''," + AX(c, [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',.T.)'); };
  H.loop = (oes) => E("EDGE_LOOP('',(" + oes.join(',') + '))');
  H.plane = (o, nrm, outer, inner) => {
    const bounds = [E("FACE_OUTER_BOUND(''," + outer + ',.T.)')].concat((inner || []).map((l) => E("FACE_BOUND(''," + l + ',.T.)')));
    return E("ADVANCED_FACE('',(" + bounds.join(',') + '),' + E("PLANE(''," + AX(o, nrm, Math.abs(nrm[0]) < 0.5 ? [1, 0, 0] : [0, 1, 0]) + ')') + ',.T.)');
  };
  // a cylinder about +z from z0 to z1 (radius r, centre x, y): outward (a shaft) or toward its axis (a hole); its circles given
  H.cylinder = (c, r, z0, z1, cb, ct, outward) => {
    const seam = E("EDGE_CURVE(''," + H.vertex([c[0] + r, c[1], z0]) + ',' + H.vertex([c[0] + r, c[1], z1]) + ',' + E("LINE(''," + P(c[0] + r, c[1], z0) + ',' + E("VECTOR(''," + Dr(0, 0, 1) + ',' + f(z1 - z0) + ')') + ')') + ',.T.)');
    const lp = outward ? H.loop([H.oe(cb, true), H.oe(seam, true), H.oe(ct, false), H.oe(seam, false)]) : H.loop([H.oe(seam, true), H.oe(ct, true), H.oe(seam, false), H.oe(cb, false)]);
    return E("ADVANCED_FACE('',(" + E("FACE_OUTER_BOUND(''," + lp + ',.T.)') + '),' + E("CYLINDRICAL_SURFACE(''," + AX([c[0], c[1], z0], [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',' + (outward ? '.T.' : '.F.') + ')');
  };
  // half a sphere (centre c, radius r) above (up) or below its equator, the circle eq
  H.halfSphere = (c, r, eq, up) => E("ADVANCED_FACE('',(" + E("FACE_OUTER_BOUND(''," + H.loop([H.oe(eq, up)]) + ',.T.)') + '),' + E("SPHERICAL_SURFACE(''," + AX(c, [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',.T.)');
  const faces = build(H);
  const solid = E("MANIFOLD_SOLID_BREP('" + name + "'," + E("CLOSED_SHELL('',(" + faces.join(',') + '))') + ')');
  E('SHAPE_DEFINITION_REPRESENTATION(' + pds + ',' + E("ADVANCED_BREP_SHAPE_REPRESENTATION('',(" + solid + ',' + AX([0, 0, 0], [0, 0, 1], [1, 0, 0]) + '),' + gctx + ')') + ')');
  return "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('" + name + " (a test of QCalc)'),'2;1');\nFILE_NAME('" + name + ".step','2026-12-07T00:00:00',('QCalc'),(''),'','QCalc test','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n" + out.join('\n') + '\nENDSEC;\nEND-ISO-10303-21;\n';
}
// a box W × D × T (in the unit of the file) with round holes [x, y, r] through it
function boxWithHoles(W, D, T, holes) {
  return (H) => {
    const hs = holes.map(([x, y, r]) => { const cb = H.circle([x, y, 0], r), ct = H.circle([x, y, T], r); return { cb, ct, face: H.cylinder([x, y], r, 0, T, cb, ct, false) }; });
    const F = [];
    F.push(H.plane([0, 0, 0], [0, 0, -1], H.loopPts([[0, 0, 0], [0, D, 0], [W, D, 0], [W, 0, 0]]), hs.map((h) => H.loop([H.oe(h.cb, true)]))));
    F.push(H.plane([0, 0, T], [0, 0, 1], H.loopPts([[0, 0, T], [W, 0, T], [W, D, T], [0, D, T]]), hs.map((h) => H.loop([H.oe(h.ct, false)]))));
    F.push(H.plane([0, 0, 0], [0, -1, 0], H.loopPts([[0, 0, 0], [W, 0, 0], [W, 0, T], [0, 0, T]])));
    F.push(H.plane([W, D, 0], [0, 1, 0], H.loopPts([[W, D, 0], [0, D, 0], [0, D, T], [W, D, T]])));
    F.push(H.plane([0, D, 0], [-1, 0, 0], H.loopPts([[0, D, 0], [0, 0, 0], [0, 0, T], [0, D, T]])));
    F.push(H.plane([W, 0, 0], [1, 0, 0], H.loopPts([[W, 0, 0], [W, D, 0], [W, D, T], [W, 0, T]])));
    for (const h of hs) F.push(h.face);
    return F;
  };
}
// a shaft about z: [radius, length] from z = 0 up (each step narrower)
function shaft(steps) {
  return (H) => {
    const F = [];
    let z = 0, prevTop = null, prevR = 0;
    steps.forEach(([r, L], i) => {
      const cb = H.circle([0, 0, z], r), ct = H.circle([0, 0, z + L], r);
      if (i === 0) F.push(H.plane([0, 0, 0], [0, 0, -1], H.loop([H.oe(cb, false)])));
      else F.push(H.plane([0, 0, z], [0, 0, 1], H.loop([H.oe(prevTop, true)]), [H.loop([H.oe(cb, false)])]));
      F.push(H.cylinder([0, 0], r, z, z + L, cb, ct, true));
      prevTop = ct; prevR = r; z += L;
    });
    F.push(H.plane([0, 0, z], [0, 0, 1], H.loop([H.oe(prevTop, true)])));
    return F;
  };
}
// a frustum of a cone about z: radius R at z = 0, r at z = h (a round face not known exactly: its volume from the triangles)
function frustum(R, r, h) {
  return (H) => {
    const cb = H.circle([0, 0, 0], R), ct = H.circle([0, 0, h], r);
    const seam = H.E("EDGE_CURVE(''," + H.vertex([R, 0, 0]) + ',' + H.vertex([r, 0, h]) + ',' + H.E("LINE(''," + H.P(R, 0, 0) + ',' + H.E("VECTOR(''," + H.Dr((r - R) / Math.hypot(r - R, h), 0, h / Math.hypot(r - R, h)) + ',' + H.f(Math.hypot(r - R, h)) + ')') + ')') + ',.T.)');
    const lp = H.loop([H.oe(cb, true), H.oe(seam, true), H.oe(ct, false), H.oe(seam, false)]);
    const cone = H.E("ADVANCED_FACE('',(" + H.E("FACE_OUTER_BOUND(''," + lp + ',.T.)') + '),' + H.E("CONICAL_SURFACE(''," + H.AX([0, 0, h], [0, 0, -1], [1, 0, 0]) + ',' + H.f(r) + ',' + H.f(Math.atan((R - r) / h)) + ')') + ',.T.)');
    return [H.plane([0, 0, 0], [0, 0, -1], H.loop([H.oe(cb, false)])), cone, H.plane([0, 0, h], [0, 0, 1], H.loop([H.oe(ct, true)]))];
  };
}
function sphere(r) {
  return (H) => { const eq = H.circle([0, 0, 0], r); return [H.halfSphere([0, 0, 0], r, eq, true), H.halfSphere([0, 0, 0], r, eq, false)]; };
}
// IGES of faces: the plate W × D × T with two holes, each face its own: the four sides and the two ends of the holes as bilinear
// B-spline patches (entity 128), the top and the bottom as such a patch trimmed by the circles of the holes (144 with 142 and 100), and
// each hole a surface of revolution (120 of two lines 110), as faces that share no edges; mixed: some faces the other way round;
// mixed 'f32' (the review of 12-07 06:51): each hole a rational B-spline surface with its numbers in 32 bits
function igesFacePlate(W, D, T, holes, mixed) {
  const ents = []; // [type, params (string), form]
  const add = (type, params, form) => { ents.push({ type, params, form: form || 0 }); return ents.length * 2 - 1; }; // its DE line number
  const n = (x) => { const t = String(Number(Number(x).toPrecision(12))); return /[.e]/.test(t) ? t : t + '.'; };
  // a bilinear patch through four corners p00, p10, p01, p11
  const patch = (p00, p10, p01, p11) => add(128, ['1', '1', '1', '1', '0', '0', '1', '0', '0', '0.', '0.', '1.', '1.', '0.', '0.', '1.', '1.', '1.', '1.', '1.', '1.'].concat([p00, p10, p01, p11].flatMap((p) => p.map(n)), ['0.', '1.', '0.', '1.']).join(','));
  const circleAt = (x, y, r, z) => add(100, [n(z), n(x), n(y), n(x + r), n(y), n(x + r), n(y)].join(','));
  const sides = [
    [[0, 0, 0], [W, 0, 0], [0, 0, T], [W, 0, T]], [[W, 0, 0], [W, D, 0], [W, 0, T], [W, D, T]],
    [[W, D, 0], [0, D, 0], [W, D, T], [0, D, T]], [[0, D, 0], [0, 0, 0], [0, D, T], [0, 0, T]]
  ];
  const faces = [];
  // (mixed: some faces the other way round, as a file of faces may have them)
  sides.forEach((s, i) => faces.push(mixed && i % 2 === 0 ? patch(s[0], s[2], s[1], s[3]) : patch(...s)));
  for (const z of [0, T]) {
    const base = (z === 0) !== !!mixed ? patch([0, 0, z], [0, D, z], [W, 0, z], [W, D, z]) : patch([0, 0, z], [W, 0, z], [0, D, z], [W, D, z]);
    const inner = holes.map(([x, y, r]) => add(142, ['0', String(base), '0', String(circleAt(x, y, r, z)), '2'].join(',')));
    faces.push(add(144, [String(base), '0', String(inner.length), '0'].concat(inner.map(String)).join(',')));
  }
  holes.forEach(([x, y, r], i) => {
    if (mixed === 'f32') {
      // ((2.0.0, the review of 12-07 06:51) the wall as a rational B-spline surface (entity 128: the circle of degree 2 with 9 control
      // points and weights 1 and √2/2, a line of degree 1 along z), its numbers rounded to 32 bits (Math.fround), as files of faces
      // may have them: the points of the wall are then off the true circle by about 0.000 004 mm (the reviewer measured 0.000 01)
      const f = (v) => n(Math.fround(v)), w2 = Math.SQRT1_2;
      const ring = [[1, 0, 1], [1, 1, w2], [0, 1, 1], [-1, 1, w2], [-1, 0, 1], [-1, -1, w2], [0, -1, 1], [1, -1, w2], [1, 0, 1]];
      const W8 = ring.map((q) => q[2]), pts = (z) => ring.flatMap(([a, b]) => [f(x + a * r), f(y + b * r), f(z)]);
      faces.push(add(128, ['8', '1', '2', '1', '1', '0', '0', '0', '0', '0.', '0.', '0.', '0.25', '0.25', '0.5', '0.5', '0.75', '0.75', '1.', '1.', '1.', '0.', '0.', '1.', '1.']
        .concat(W8.concat(W8).map(f), pts(0), pts(T), ['0.', '1.', '0.', '1.']).join(',')));
      return;
    }
    const axis = add(110, [x, y, 0, x, y, T].map(n).join(',')), gen = add(110, (mixed && i === 0 ? [x + r, y, T, x + r, y, 0] : [x + r, y, 0, x + r, y, T]).map(n).join(','));
    faces.push(add(120, [String(axis), String(gen), '0.', n(2 * Math.PI)].join(',')));
  });
  const pad = (s, k) => (s + ' '.repeat(k)).slice(0, k), g = (s) => s.length + 'H' + s, lines = [];
  lines.push(pad('A plate of faces (a test of QCalc)', 72) + 'S' + String(1).padStart(7));
  const G = ['1H,', '1H;', g('qcalc-faces.igs'), g('qcalc-faces.igs'), g('QCalc'), g('QCalc'), '32', '38', '6', '308', '15', g('qcalc-faces.igs'), '1.', '2', g('MM'), '1', '0.01', g('20261207.000000'), '1.E-07', '100.', g('QCalc'), g('QCalc'), '11', '0'].join(',') + ';';
  const gl = []; for (let i = 0; i < G.length; i += 72) gl.push(G.slice(i, i + 72));
  gl.forEach((s, i) => lines.push(pad(s, 72) + 'G' + String(i + 1).padStart(7)));
  const de = (v) => String(v).padStart(8);
  const plines = [];
  const pstart = [];
  ents.forEach((e, i) => {
    const txt = e.type + ',' + e.params + ';', dl = 2 * i + 1;
    pstart.push(plines.length + 1);
    // (whole parameters on each line: a number is never cut between two lines)
    let cur = '';
    for (const tok of txt.match(/[^,;]*[,;]/g)) { if (cur.length + tok.length > 64) { plines.push(pad(cur, 64) + de(dl)); cur = ''; } cur += tok; }
    if (cur) plines.push(pad(cur, 64) + de(dl));
    e.pc = plines.length + 1 - pstart[i];
  });
  // (the surfaces used by others are "physically dependent" (status 01 in the subordinate digits), the faces are not)
  const used = new Set();
  ents.forEach((e) => { if (e.type === 144 || e.type === 142 || e.type === 120) e.params.split(',').slice(0, 4).forEach((p) => used.add(Number(p))); });
  ents.forEach((e, i) => {
    const dl = 2 * i + 1, st = '000' + (used.has(dl) ? '01' : '00') + '000';
    lines.push(de(e.type) + de(pstart[i]) + de(0) + de(0) + de(0) + de(0) + de(0) + de(0) + st.padStart(8, '0') + 'D' + String(dl).padStart(7));
    lines.push(de(e.type) + de(0) + de(0) + de(e.pc) + de(e.form) + ' '.repeat(16) + pad('', 8) + de(0) + 'D' + String(dl + 1).padStart(7));
  });
  plines.forEach((s, i) => lines.push(s + 'P' + String(i + 1).padStart(7)));
  lines.push(pad('S' + String(1).padStart(7) + 'G' + String(gl.length).padStart(7) + 'D' + String(ents.length * 2).padStart(7) + 'P' + String(plines.length).padStart(7), 72) + 'T' + String(1).padStart(7));
  return lines.join('\n') + '\n';
}
// ((the review of 12-07 06:51) triangles of one face whose points are on its two edges only, as OCCT makes a cylinder or a cone between
// two circles: radius r0 at z = 0 and r1 at z = L about (cx, cy), N pieces through the angle sweep, the points of the lower edge turned by
// skew of a piece (they do not face those of the upper edge, so the triangles lean); a flat list of corners, 9 numbers a triangle
function band(r0, r1, L, N, sweep, skew, cx, cy) {
  const T = [], top = [], bot = [[cx + r0, cy, 0]];
  for (let k = 0; k <= N; k++) { const a = sweep * k / N, b = sweep * Math.min(N, k + skew) / N; top.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), L]); bot.push([cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), 0]); }
  let i = 0, j = 0;
  while (i < N || j < bot.length - 1) {
    if (j < bot.length - 1 && (i >= N || j <= i)) { T.push(bot[j], bot[j + 1], top[i]); j++; } else { T.push(top[i], bot[j], top[i + 1]); i++; }
  }
  return T.flat();
}
module.exports = { stepFile, boxWithHoles, shaft, sphere, frustum, igesFacePlate, band };
if (require.main === module) {
  const fs = require('fs');
  const d = process.argv[2] || '.';
  fs.writeFileSync(d + '/inch.step', stepFile('inch plate', boxWithHoles(4, 2, 0.5, [[1, 1, 0.25]]), 'in'));
  fs.writeFileSync(d + '/shaft.step', stepFile('stepped shaft', shaft([[15, 40], [10, 20]])));
  fs.writeFileSync(d + '/sphere.step', stepFile('sphere', sphere(20)));
  fs.writeFileSync(d + '/plate.step', stepFile('plate', boxWithHoles(100, 60, 8, [[25, 30, 5], [75, 30, 5]])));
  fs.writeFileSync(d + '/cone.step', stepFile('cone', frustum(10, 5, 10)));
  fs.writeFileSync(d + '/faces.igs', igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]]));
  fs.writeFileSync(d + '/faces2.igs', igesFacePlate(100, 60, 8, [[25, 30, 5], [75, 30, 5]], true));
  fs.writeFileSync(d + '/faces3.igs', igesFacePlate(300, 160, 10, [[261.3, 123.7, 6.35], [38.9, 41.3, 4]], 'f32'));
}
