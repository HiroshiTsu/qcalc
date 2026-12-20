// The guard of core/tools/types.mjs (2.2.0, D-056 【２】): on a copy of the page, the check passes as it is, stops when app.js gets one
// TypeScript error more, and stops for an error in the declarations (page/types/globals.d.ts). Exit code 0 only when all three are so.
// Usage: node tests/refactor/types-guard.mjs [checkout]
import { mkdtempSync, mkdirSync, cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const src = resolve(process.argv[2] || '.');
const tool = join(src, 'core', 'tools', 'types.mjs');
const cases = [
  ['TG01', 'the page as it is → exit 0', null, 0],
  ['TG02', 'one error more in app.js (a property of a number) → exit 1', ['app/assets/app.js', '\n;(function () { const n = 1; return n.nope; })();\n'], 1],
  ['TG03', 'an error in the declarations → exit 1', ['page/types/globals.d.ts', '\ndeclare const broken: NoSuchType;\n'], 1]
];
const dir = mkdtempSync(join(tmpdir(), 'types-guard-'));
const fails = [];
try {
  for (const [id, what, change, want] of cases) {
    const r0 = join(dir, id);
    for (const p of ['app/assets/app.js', 'page/types', 'core/src', 'tsconfig.page.json']) cpSync(join(src, p), join(r0, p), { recursive: true });
    mkdirSync(join(r0, 'core', 'tools'), { recursive: true });
    if (change) writeFileSync(join(r0, change[0]), readFileSync(join(r0, change[0]), 'utf8') + change[1]);
    const r = spawnSync(process.execPath, [tool], { env: Object.assign({}, process.env, { QCALC_REPO: r0 }), encoding: 'utf8' });
    const ok = r.status === want;
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + ' → exit ' + r.status + ' (want ' + want + ')');
    if (!ok) { fails.push(id); console.log(r.stdout + r.stderr); }
  }
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log((cases.length - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
