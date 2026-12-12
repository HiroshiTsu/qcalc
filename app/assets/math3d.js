'use strict';

// (refactor/math3d, C-1 of handoff/agents/qcalc-impl.md, 12-12) The pure calculations of the view of the 3D graph, moved out of
// app.js as they were, in the same kind of file as engine-bridge.js: the rotation of the view as a 3 × 3 matrix by rows (rotAzEl,
// rotMul, rotAxis, rotFix) and the quaternions of the smooth turn to a set view (flipZ, rotQuat, quatRot, quatSlerp). They touch
// neither the page nor a state; app.js takes them from window.QalcMath3d (index.html loads this file before app.js).
window.QalcMath3d = (() => {
  // ---- the view of the 3D graph (feature/3d-view): a rotation, so that the graph turns any way (over the top
  // and under the bottom too), not two angles. R is a 3 × 3 matrix by rows: the camera's axes (x to the right,
  // y up, z away from the eye) in the box's axes (u, v, w), so that a point of the box is (R[0] u + R[1] v +
  // R[2] w, R[3] u + …, R[6] u + …) in the camera's axes and the other way round with R's columns. Until
  // 1.13.0 the view was az (turned about the box's z axis) and el (tilted toward looking from above, at most
  // ±1.5): rotAzEl makes that rotation (the first view and the thumbnails are as before).
  function rotAzEl(az, el) {
    const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
    return [ca, -sa, 0, sa * se, ca * se, ce, sa * ce, ca * ce, -se];
  }
  function rotMul(A, B) {
    const C = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[3 * i + j] = A[3 * i] * B[j] + A[3 * i + 1] * B[3 + j] + A[3 * i + 2] * B[6 + j];
    return C;
  }
  // a turn by a (radians) about the axis (x, y, z) of length 1 (Rodrigues)
  function rotAxis(x, y, z, a) {
    const c = Math.cos(a), s = Math.sin(a), t = 1 - c;
    return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
  }
  // the rows made of length 1 and at right angles again (many small turns add up rounding errors)
  function rotFix(R) {
    const a = R.slice(0, 3), b = R.slice(3, 6);
    const la = Math.hypot(a[0], a[1], a[2]) || 1; a[0] /= la; a[1] /= la; a[2] /= la;
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; b[0] -= d * a[0]; b[1] -= d * a[1]; b[2] -= d * a[2];
    const lb = Math.hypot(b[0], b[1], b[2]) || 1; b[0] /= lb; b[1] /= lb; b[2] /= lb;
    // (z = y × x: the camera's axes are left-handed, x right, y up, z away, as rotAzEl makes them)
    return [a[0], a[1], a[2], b[0], b[1], b[2], b[1] * a[2] - b[2] * a[1], b[2] * a[0] - b[0] * a[2], b[0] * a[1] - b[1] * a[0]];
  }
  // quaternions (w, x, y, z) for the smooth turn to a set view, of a proper rotation: R with its last row
  // turned round (flipZ), as the camera's axes are left-handed
  const flipZ = (R) => [R[0], R[1], R[2], R[3], R[4], R[5], -R[6], -R[7], -R[8]];
  function rotQuat(R) {
    const t = R[0] + R[4] + R[8];
    let q;
    if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [s / 4, (R[7] - R[5]) / s, (R[2] - R[6]) / s, (R[3] - R[1]) / s]; }
    else if (R[0] > R[4] && R[0] > R[8]) { const s = Math.sqrt(1 + R[0] - R[4] - R[8]) * 2; q = [(R[7] - R[5]) / s, s / 4, (R[1] + R[3]) / s, (R[2] + R[6]) / s]; }
    else if (R[4] > R[8]) { const s = Math.sqrt(1 + R[4] - R[0] - R[8]) * 2; q = [(R[2] - R[6]) / s, (R[1] + R[3]) / s, s / 4, (R[5] + R[7]) / s]; }
    else { const s = Math.sqrt(1 + R[8] - R[0] - R[4]) * 2; q = [(R[3] - R[1]) / s, (R[2] + R[6]) / s, (R[5] + R[7]) / s, s / 4]; }
    return q;
  }
  function quatRot(q) {
    const [w, x, y, z] = q;
    return [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
  }
  function quatSlerp(a, b, t) {
    let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    if (d < 0) { b = b.map((v) => -v); d = -d; }
    if (d > 0.9995) { const q = a.map((v, i) => v + (b[i] - v) * t), l = Math.hypot(...q); return q.map((v) => v / l); }
    const th = Math.acos(d), s = Math.sin(th), ka = Math.sin((1 - t) * th) / s, kb = Math.sin(t * th) / s;
    return a.map((v, i) => v * ka + b[i] * kb);
  }
  return Object.freeze({ rotAzEl, rotMul, rotAxis, rotFix, flipZ, rotQuat, quatRot, quatSlerp });
})();
