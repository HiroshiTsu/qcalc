// What a tool wrote is out before it ends by process.exit() (2.3.2, fix/reasons-65b, tests/lib/whole-output.cjs): 1 MB to a reader that comes late, by a tool that has it, by one that tests/ci/counted.mjs starts,
// and by one that such a tool starts: all of it is read. Without it some 1,200 of the 20,000 lines are.
// Usage: node tests/refactor/whole-output.cjs
// tree-ok: it looks at the tools themselves, not at the app
'use strict';
const { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'whole-')), N = 20000;
const put = (name, head) => { const f = path.join(dir, name); fs.writeFileSync(f, head + "let t = ''; for (let i = 0; i < " + N + "; i++) t += 'PASS line ' + i + ' ' + '.'.repeat(40) + '\\n'; console.log(t + 'END'); process.exit(3);\n"); return f; };
const own = put('own.cjs', 'require(' + JSON.stringify(path.join(__dirname, '../lib/whole-output.cjs')) + '); '), bare = put('bare.cjs', ''), up = path.join(dir, 'up.cjs');
fs.writeFileSync(up, "process.exit(require('child_process').spawnSync(process.execPath, [" + JSON.stringify(bare) + "], { stdio: 'inherit' }).status);\n");
const read = (...a) => { const r = spawnSync('bash', ['-c', 'set -o pipefail; "$@" | (sleep 1; cat)', '-', process.execPath, ...a], { encoding: 'utf8', maxBuffer: 1 << 26, env: Object.assign({}, process.env, { NODE_OPTIONS: '' }) }); return { status: r.status, lines: r.stdout.split('\n').filter((l) => /^PASS line/.test(l)).length, end: /^END$/m.test(r.stdout) }; };
const counted = path.join(__dirname, '../ci/counted.mjs'); let bad = 0;
for (const [what, ...a] of [['a tool that has it', own], ['a tool started by counted.mjs', counted, bare], ['a tool started by a tool of counted.mjs', counted, up]]) {
  const r = read(...a), ok = r.status === 3 && r.lines === N && r.end; if (!ok) bad++;
  console.log((ok ? 'PASS ' : 'FAIL ') + what + ': ' + r.lines + ' of ' + N + ' lines, exit ' + r.status);
}
const b = read(bare); console.log('(without it: ' + b.lines + ' of ' + N + ' lines)');
console.log(3 - bad + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
