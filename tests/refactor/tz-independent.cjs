// The tests that run the page in a Node vm (tests/lib/page-vm.cjs) give the same answers in every time zone (fix/pilot-golden-tz, 12-15).
// The check on GitHub's runner (UTC) failed on the 7 saving cases of the golden: the CSV wrote "2026-12-15 03:00" where the golden, made in
// Japan, has "12:00". The clock of page-vm.cjs was fixed, the time zone was not; app.js writes the date of a row with the local time.
// This runs, each in its own process with its own TZ (the machine's own as well):
//   1. the clock inside the vm: Date.now(), new Date(), Date() and the local time read by the page are the fixed instant in the fixed zone;
//   2. every test that uses page-vm.cjs (found by reading tests/, so that a new one is not forgotten), which must exit with 0.
// Usage: node tests/refactor/tz-independent.cjs [checkout]
// Exit code 0 only when every run of every zone exits with 0 and the list of tests that use page-vm.cjs is the one found.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');

const checkout = path.resolve(process.argv[2] || '.');
const lib = path.join(checkout, 'tests/lib/page-vm.cjs');
// zones far from Japan and from each other: 03:00 UTC is 12:00 in Tokyo, 17:00 of the same day at UTC+14, 15:00 of the day before at
// UTC−12; a half hour (+05:30); one with summer time (−08:00 in December); and none set (the machine's own)
const ZONES = ['Asia/Tokyo', 'UTC', 'Pacific/Kiritimati', 'Etc/GMT+12', 'Asia/Kolkata', 'America/Los_Angeles', null];

// the tests that use page-vm.cjs: every .cjs or .mjs under tests/ that names it, but this one and the library itself
const users = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(f); continue; }
    if (!/\.(c|m)?js$/.test(e.name) || f === __filename || f === lib) continue;
    if (/require\([^)]*page-vm\.cjs['"]\)|from\s+['"][^'"]*page-vm\.cjs['"]/.test(fs.readFileSync(f, 'utf8'))) users.push(path.relative(checkout, f));
  }
})(path.join(checkout, 'tests'));
users.sort();

// 1. the clock inside the vm, read by a hook in place of boot()
const PROBE = [
  "const { pageVm, FIXED } = require(process.argv[1]);",
  "const qa = pageVm(process.argv[2], 'ja-JP', 'dot', 'ja', [], 'window.qa={t:()=>{const d=new Date();return [Date.now(),d.getTime(),d.getFullYear(),d.getMonth()+1,d.getDate(),d.getHours(),d.getMinutes(),d.getTimezoneOffset(),Date(),d.toString(),new Date(FIXED_IN).getHours()]}};'.replace('FIXED_IN', String(FIXED)));",
  "const t = qa.t();",
  "const want = [FIXED, FIXED, 2026, 12, 15, 12, 0, -540];",
  "const bad = want.map((w, i) => (t[i] === w ? null : i + ': ' + t[i] + ' (want ' + w + ')')).filter(Boolean);",
  "if (!/^Tue Dec 15 2026 12:00:00 GMT\\+0900/.test(t[8])) bad.push('Date(): ' + t[8]);",
  "if (t[8] !== t[9]) bad.push('Date() is not new Date().toString(): ' + t[8] + ' / ' + t[9]);",
  "if (t[10] !== 12) bad.push('new Date(FIXED).getHours(): ' + t[10]);",
  "console.log(JSON.stringify({ zone: process.env.TZ || null, t, bad }));",
  "process.exitCode = bad.length ? 1 : 0;",
].join('\n');

const runs = [];
for (const zone of ZONES) {
  runs.push({ zone, name: 'clock', args: ['-e', PROBE, lib, path.join(checkout, 'app/assets')] });
  for (const u of users) runs.push({ zone, name: u, args: [path.join(checkout, u), checkout] });
}

const run = (r) => new Promise((resolve) => {
  const env = Object.assign({}, process.env);
  if (r.zone) env.TZ = r.zone; else delete env.TZ;
  const t0 = Date.now();
  const p = spawn(process.execPath, r.args, { cwd: checkout, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '';
  p.stdout.on('data', (b) => { out += b; });
  p.stderr.on('data', (b) => { out += b; });
  const timer = setTimeout(() => p.kill('SIGKILL'), 300000);
  p.on('close', (code, signal) => { clearTimeout(timer); resolve(Object.assign({}, r, { code, signal, s: (Date.now() - t0) / 1000, out })); });
  p.on('error', (e) => { clearTimeout(timer); resolve(Object.assign({}, r, { code: null, signal: null, s: 0, out: String(e) })); });
});

process.exitCode = 1; // fail closed on an early exit
(async () => {
  const want = ['tests/refactor/price-split-sizes.cjs', 'tests/refactor/price-split.cjs'];
  const listOk = JSON.stringify(users) === JSON.stringify(want);
  if (!listOk) console.log('USERS of page-vm.cjs found ' + JSON.stringify(users) + ', listed here ' + JSON.stringify(want) + ' (add the new test to want)');
  const results = [];
  const width = Math.max(1, Math.min(4, (os.availableParallelism ? os.availableParallelism() : os.cpus().length)));
  let next = 0;
  await Promise.all(Array.from({ length: width }, async () => { while (next < runs.length) results.push(await run(runs[next++])); }));
  results.sort((a, b) => ZONES.indexOf(a.zone) - ZONES.indexOf(b.zone) || a.name.localeCompare(b.name));
  for (const r of results) {
    const ok = r.code === 0;
    console.log((ok ? 'PASS ' : 'FAIL ') + (r.zone || '(the machine\'s own)').padEnd(22) + r.name.padEnd(40) + 'exit ' + (r.code === null ? r.signal : r.code) + ' ' + r.s.toFixed(1) + 's');
    if (!ok) console.log(r.out.split('\n').filter((l) => /^(DIFF|THREW|USERS|\{)|bad|Error/.test(l)).slice(0, 12).map((l) => '    ' + l.slice(0, 300)).join('\n'));
  }
  const failed = results.filter((r) => r.code !== 0).length;
  const ok = listOk && failed === 0 && results.length === runs.length && runs.length === ZONES.length * (1 + users.length);
  console.log(JSON.stringify({ zones: ZONES.length, tests: users.length + 1, runs: results.length, failed, listOk, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
