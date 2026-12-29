// (refactor/math3d, C-1 of handoff/agents/qcalc-impl.md, 12-12) The functions moved from app.js to math3d.js are the same:
//   M01 each of the eight has the same text in math3d.js as in app.js of the commit before (the comments with them too)
//   M02 app.js has none of them any more and takes all eight from window.QalcMath3d; index.html loads math3d.js before app.js
//   M03 the same numbers as before, bit for bit: rotAzEl, rotAxis (about z and about a slanted axis), rotMul, rotFix (of a rotation
//       with rounding errors added), flipZ, rotQuat, quatRot and quatSlerp, at the 361 angles from −180° to 180° (1° apart)
//   M04 a turn and its turn back give the identity (|ΔR| < 1e-14), quatRot(rotQuat(flipZ(R))) gives flipZ(R) back (< 1e-14)
// Usage, from the root of the repository: node tests/refactor/math3d.cjs [the commit before; default: the parent of the commit that
// added math3d.js]
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
// (".", the root as the other tests take it: the default)
const BEFORE = (process.argv[2] === '.' ? '' : process.argv[2]) || execFileSync('git', ['log', '-n', '1', '--diff-filter=A', '--format=%H', '--', 'app/assets/math3d.js'], { encoding: 'utf8' }).trim() + '~1';
const NAMES = ['rotAzEl', 'rotMul', 'rotAxis', 'rotFix', 'flipZ', 'rotQuat', 'quatRot', 'quatSlerp'];
let passed = 0, failed = 0;
function check(id, name, f) {
  try { f(); passed++; console.log('PASS ' + id + '  ' + name); } catch (e) { failed++; console.log('FAIL ' + id + '  ' + name + '  | ' + String(e.message).slice(0, 400)); }
}
// the text of a function of the IIFE's level (two spaces), with the comment lines just above it
function piece(js, name) {
  const lines = js.split('\n');
  const at = lines.findIndex((l) => l.startsWith('  function ' + name + '(') || l.startsWith('  const ' + name + ' = '));
  assert(at >= 0, name + ' not found');
  let a = at;
  while (a > 0 && /^  \/\/ /.test(lines[a - 1]) && !/^  \/\/ ---- the view of the 3D graph/.test(lines[a - 1])) a--;
  let b = at;
  if (!lines[at].endsWith(';')) while (lines[b] !== '  }') b++;
  return lines.slice(a, b + 1).join('\n');
}
const oldApp = execFileSync('git', ['show', BEFORE + ':app/assets/app.js'], { encoding: 'utf8', maxBuffer: 1 << 26 });
const newApp = fs.readFileSync('app/assets/app.js', 'utf8');
const m3 = fs.readFileSync('app/assets/math3d.js', 'utf8');
const html = fs.readFileSync('app/assets/index.html', 'utf8');
check('M01', 'the eight functions have the same text as in app.js of ' + BEFORE, () => {
  for (const n of NAMES) assert.equal(piece(m3, n), piece(oldApp, n), n);
});
check('M02', 'app.js takes all eight from window.QalcMath3d and defines none; math3d.js before app.js', () => {
  for (const n of NAMES) assert(!new RegExp('^\\s*(function ' + n + '\\(|const ' + n + ' = )', 'm').test(newApp), n + ' still in app.js');
  const m = /const \{ ([^}]*) \} = window\.QalcMath3d;/.exec(newApp);
  assert(m, 'no destructuring of window.QalcMath3d');
  assert.deepEqual(m[1].split(',').map((s) => s.trim()).sort(), NAMES.slice().sort());
  // ((refactor/pilot-price-split, 12-15) the core, qalc-core.js, may come between: math3d.js is still loaded before app.js
  // ((2.2.0, refactor/parts-qc) and qc-num.js, the page's own script under QC, after the core
  assert.match(html, /src="engine-bridge\.js"><\/script>\s*<script src="math3d\.js"><\/script>\s*(?:<script src="qalc-core\.js"><\/script>\s*)?(?:<script src="qc-num\.js"><\/script>\s*)?(?:<script src="qc-(?:one|gone)\.js"><\/script>\s*)*<script src="app-1\.js">/);
});
// the functions before (from the old app.js) and after (math3d.js run as the page runs it)
const old = vm.runInNewContext(NAMES.map((n) => piece(oldApp, n)).join('\n') + '\n({' + NAMES.join(',') + '})');
const win = {};
vm.runInNewContext(m3, { window: win, Math });
const next = win.QalcMath3d;
const same = (a, b, what) => assert.deepEqual(Array.from(a), Array.from(b), what);
check('M03', 'the same numbers, bit for bit, at 361 angles', () => {
  const k = 1 / Math.sqrt(3);
  for (let i = -180; i <= 180; i++) {
    const a = i * Math.PI / 180;
    same(next.rotAzEl(a, a / 2), old.rotAzEl(a, a / 2), 'rotAzEl ' + i);
    same(next.rotAxis(0, 0, 1, a), old.rotAxis(0, 0, 1, a), 'rotAxis z ' + i);
    same(next.rotAxis(k, -k, k, a), old.rotAxis(k, -k, k, a), 'rotAxis slanted ' + i);
    const R = next.rotMul(next.rotAxis(k, -k, k, a), next.rotAzEl(a, a / 2));
    same(R, old.rotMul(old.rotAxis(k, -k, k, a), old.rotAzEl(a, a / 2)), 'rotMul ' + i);
    const noisy = R.map((v, j) => v + 1e-9 * Math.sin(7 * i + j));
    same(next.rotFix(noisy), old.rotFix(noisy), 'rotFix ' + i);
    same(next.flipZ(R), old.flipZ(R), 'flipZ ' + i);
    const q = next.rotQuat(next.flipZ(R));
    same(q, old.rotQuat(old.flipZ(R)), 'rotQuat ' + i);
    same(next.quatRot(q), old.quatRot(q), 'quatRot ' + i);
    const q2 = next.rotQuat(next.flipZ(next.rotAzEl(-a / 3, a / 5)));
    for (const t of [0, 0.25, 0.5, 0.999, 1]) same(next.quatSlerp(q, q2, t), old.quatSlerp(q, q2, t), 'quatSlerp ' + i + ' ' + t);
  }
});
check('M04', 'a turn and its turn back: the identity; quaternion and back: the same rotation', () => {
  const I = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  for (let i = -180; i <= 180; i++) {
    const a = i * Math.PI / 180, P = next.rotMul(next.rotAxis(0, 0, 1, a), next.rotAxis(0, 0, 1, -a));
    assert(I.every((v, j) => Math.abs(P[j] - v) < 1e-14), 'turn back ' + i);
    const F = next.flipZ(next.rotAzEl(a, a / 2)), B = next.quatRot(next.rotQuat(F));
    assert(F.every((v, j) => Math.abs(B[j] - v) < 1e-14), 'quaternion ' + i);
  }
});
console.log(passed + ' passed, ' + failed + ' failed');
if (failed) process.exitCode = 1;
