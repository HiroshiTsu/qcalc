// The build of app.js from its parts (R4) refuses what it should and puts an older change back into the parts: a copy of page/app and
// app/assets/app.js in a temporary folder, changed one way at a time. Exit 0 only when every case gives what it should.
// Usage: node tests/refactor/build-app-guard.mjs [checkout]
import { mkdtempSync, mkdirSync, readdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] || '.');
const tool = join(root, 'core', 'tools', 'build-app.mjs');
const results = [];
const check = (id, what, ok, info) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + info)); };
const tmp = mkdtempSync(join(tmpdir(), 'build-app-guard-'));
const fresh = (id) => {
  const d = join(tmp, id);
  mkdirSync(join(d, 'page', 'app'), { recursive: true }); mkdirSync(join(d, 'app', 'assets'), { recursive: true });
  for (const f of readdirSync(join(root, 'page', 'app'))) copyFileSync(join(root, 'page', 'app', f), join(d, 'page', 'app', f));
  for (const f of ['app.js', 'app-1.js', 'app-2.js']) copyFileSync(join(root, 'app', 'assets', f), join(d, 'app', 'assets', f)); // (item 46: the two scripts of the app too)
  return d;
};
const run = (d, ...a) => spawnSync(process.execPath, [tool, ...a], { env: Object.assign({}, process.env, { QCALC_REPO: d }), encoding: 'utf8' });
const parts = readdirSync(join(root, 'page', 'app')).filter((f) => f.endsWith('.js')).sort();
const mid = parts[Math.floor(parts.length / 2)];
try {
  { const d = fresh('a'); const r = run(d, '--check'); check('BA01', 'as committed: the same', r.status === 0, r.stderr); }
  { const d = fresh('b'); const p = join(d, 'app', 'assets', 'app.js'); writeFileSync(p, readFileSync(p, 'utf8').replace('\n', '\n// changed by hand\n')); const r = run(d, '--check'); check('BA02', 'app.js changed by hand (not in the parts): refused', r.status === 1 && /not the join/.test(r.stderr), r.stderr); }
  { const d = fresh('c'); const p = join(d, 'page', 'app', mid); writeFileSync(p, readFileSync(p, 'utf8') + '// x\n'.repeat(1600)); const r = run(d, '--check'); check('BA03', 'a part of more than 1,500 lines: refused, with its name', r.status === 1 && r.stderr.indexOf(mid) >= 0 && /longer than 1500/.test(r.stderr), r.stderr); }
  { const d = fresh('d'); const p = join(d, 'page', 'app', mid); writeFileSync(p, readFileSync(p, 'utf8') + '  function broken( {\n'); const r = run(d); check('BA04', 'a part that breaks the script: refused, with where the parser stopped (a part and its line: that part or one after it)', r.status === 1 && /not a script/.test(r.stderr) && /\(\d{4}-[a-z0-9-]+\.js line \d+\)/.test(r.stderr) && parts.indexOf((/\((\d{4}-[a-z0-9-]+\.js)/.exec(r.stderr) || [])[1]) >= parts.indexOf(mid), r.stderr); }
  { const d = fresh('e'); const p = join(d, 'page', 'app', mid); writeFileSync(p, readFileSync(p, 'utf8').replace(/\n$/, '')); const r = run(d); check('BA05', 'a part that does not end with a new line: refused', r.status === 1 && /new line/.test(r.stderr), r.stderr); }
  {
    // an older branch changed app.js: two lines inserted inside the middle part; --resplit puts them in that part, and --check is then the same
    const d = fresh('f'); const p = join(d, 'app', 'assets', 'app.js'), t = readFileSync(join(d, 'page', 'app', mid), 'utf8');
    const second = t.slice(t.indexOf('\n') + 1, t.indexOf('\n', t.indexOf('\n') + 1) + 1);
    const app = readFileSync(p, 'utf8'), at = app.indexOf(t) + t.indexOf('\n') + 1;
    writeFileSync(p, app.slice(0, at) + '  // an older branch\n  const olderBranch = 1;\n' + app.slice(at));
    const r1 = run(d, '--resplit'), r2 = run(d).status ? { status: 1, stderr: 'build' } : run(d, '--check'), // (the two scripts are made again from the parts)
      now = readFileSync(join(d, 'page', 'app', mid), 'utf8');
    check('BA06', '--resplit: a change of app.js made before R4 goes into its part; then the same', r1.status === 0 && r2.status === 0 && now.indexOf('const olderBranch = 1;') > 0 && now.indexOf(second) > 0, r1.stderr + r2.stderr);
  }
  { const d = fresh('g'); const p = join(d, 'app', 'assets', 'app.js'), first = readFileSync(join(d, 'page', 'app', mid), 'utf8').split('\n')[0]; writeFileSync(p, readFileSync(p, 'utf8').replace('\n' + first + '\n', '\n' + first + ' // moved\n')); const r = run(d, '--resplit'); check('BA07', '--resplit: the first line of a part no longer there: refused, with the part', r.status === 1 && r.stderr.indexOf(mid) >= 0, r.stderr); }
} finally { rmSync(tmp, { recursive: true, force: true }); }
const failed = results.filter((x) => !x).length;
console.log(results.length - failed + ' passed, ' + failed + ' failed');
process.exit(failed || results.length !== 7 ? 1 : 0);
