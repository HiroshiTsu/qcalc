// How much of the one parser (core/src/tree.ts, write.ts, in app/assets/qalc-core.js) the expressions with a value worked out from outside go through (2.2.1, M1 of
// handoff/plan/methods-221.md, after "expressions from what is not run yet"): the random trees and forms (tree-oracle.cjs) and the slightly broken ones (tree-broken.cjs), and the decided rows (reading-cross.cjs),
// and the 11,000 answers read by eye (accepted.cjs, 2.2.1, D-155), and name a, b of every function that takes two values (bare-args.cjs, NG-235)
// and one value written in many ways (same-ways.cjs, 2.3.2)
// and the functions of the user's with an integral, a sum … in them (own-inside.cjs, NG-739) are run with V8's coverage. The shares may not go below those in cover.json; when they rise by a point, cover.json is to be raised (said here).
//   node tests/reading/cover.cjs [--n 1500] [--seed 1] [--list DIR] [--set]
//   --list DIR: the pieces never run, one file for each module (line of qalc-core.js, text)   --set: write the shares into cover.json
// Exit codes: 0; 1 a share fell; 2 a run could not be measured. The runs' own failures are not judged here (they have their own steps in the CI).
'use strict';
require('../lib/whole-output.cjs');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = path.join(__dirname, '../..'), N = Number(opt('n', 1500)), SEED = String(opt('seed', 1)), LIST = opt('list', null), FILE = path.join(__dirname, 'cover.json');
const MODULES = ['tree.ts', 'write.ts'];
const { KINDS } = require('./tree-kinds.cjs');
const src = fs.readFileSync(path.join(ROOT, 'app/assets/qalc-core.js'), 'utf8'), run = new Uint8Array(src.length), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-'));
const RUNS = [['tree-oracle.cjs', '--n', String(2 * N)], ['own-inside.cjs', '--read'], ['same-ways.cjs', '--n', '60']].concat(Object.keys(KINDS).map((k) => ['tree-oracle.cjs', '--kind', k, '--n', String(k === 'forms' ? 4 * N : N)]), [['tree-oracle.cjs', '--door', 'giac', '--n', String(Math.round(N / 2))], ['tree-broken.cjs', '--n', String(4 * N)], ['reading-cross.cjs', '--n', '100'], ['accepted.cjs'], ['bare-args.cjs'], ['own-units.cjs'], ['names-put.cjs'], ['sliders-drawn.cjs'], ['where-inside.cjs'], ['given-letters.cjs'], ['in-ways.cjs'], ['money-ways.cjs'], ['leftover-231.cjs'], ['words-signs.cjs', '--n', '500'], ['own-angles.cjs'], ['unit-names.cjs'], ['cell-texts.cjs', '--every', '3']]); // (reading-cross: the decided rows)
let files = 0;
for (const [i, a] of RUNS.entries()) {
  const d = path.join(dir, String(i)), r = spawnSync(process.execPath, [path.join(__dirname, a[0]), ...a.slice(1), '--seed', SEED], { cwd: ROOT, env: Object.assign({}, process.env, { NODE_V8_COVERAGE: d }), encoding: 'utf8', maxBuffer: 1 << 28 });
  const sum = String(r.stdout).trim().split('\n').pop(), ok = (r.status === 0 || r.status === 1) && /"(?:compared|decided|asked|right|slider|checked|rows)":[1-9{]|^[1-9]\d* looked at/.test(sum) && fs.existsSync(d);
  if (!ok) { console.error('no run: ' + a.join(' ') + ' (exit ' + r.status + ') ' + sum.slice(0, 200) + String(r.stderr).slice(0, 400)); process.exit(2); }
  for (const f of fs.readdirSync(d)) {
    for (const s of JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')).result) {
      if (!/(^|\/)qalc-core\.js$/.test(s.url)) continue;
      files++;
      const c = new Uint8Array(src.length).fill(1), ranges = s.functions.flatMap((x) => x.ranges).sort((x, y) => x.startOffset - y.startOffset || y.endOffset - x.endOffset); // (the outer first)
      for (const q of ranges) c.fill(q.count ? 1 : 0, q.startOffset, q.endOffset);
      for (let k = 0; k < c.length; k++) run[k] |= c[k];
    }
  }
}
fs.rmSync(dir, { recursive: true, force: true });
if (!files) { console.error('no coverage of app/assets/qalc-core.js in the runs'); process.exit(2); }
const mods = []; let off = 0;
for (const l of src.split('\n')) { const m = /^\s*\/\/ (.*\.ts)$/.exec(l); if (m) mods.push([m[1], off]); off += l.length + 1; }
const now = {}, least = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { least: {} };
let bad = 0;
for (const name of MODULES) {
  const k = mods.findIndex(([m]) => m === name || m.endsWith('/' + name));
  if (k < 0) { console.error('no module ' + name + ' in app/assets/qalc-core.js'); process.exit(2); }
  const a = mods[k][1], e = k + 1 < mods.length ? mods[k + 1][1] : src.length, pieces = []; let n = 0, c = 0;
  for (let i = a; i < e; i++) if (!/\s/.test(src[i])) { n++; c += run[i]; }
  for (let i = a; i < e;) {
    if (run[i] || /\s/.test(src[i])) { i++; continue; }
    const s = i; while (i < e && (!run[i] || /\s/.test(src[i]))) i++;
    if (i - s > 25) pieces.push(src.slice(0, s).split('\n').length + '\t' + src.slice(s, i).replace(/\s+/g, ' ').slice(0, 170));
  }
  now[name] = Math.floor(1000 * c / n) / 10;
  if (LIST) { fs.mkdirSync(LIST, { recursive: true }); fs.writeFileSync(path.join(LIST, name + '.txt'), pieces.join('\n') + '\n'); }
  const l = least.least[name] || 0, fell = now[name] < l; if (fell) bad++;
  console.log((fell ? 'FELL  ' : 'ok    ') + name + '  ' + now[name] + ' % (at least ' + l + ' %), ' + pieces.length + ' pieces never run' + (now[name] >= l + 1 && !argv.includes('--set') ? '; raise cover.json' : ''));
}
// (half a point below what was measured: another seed, another count of processors)
if (argv.includes('--set')) fs.writeFileSync(FILE, JSON.stringify({ least: Object.fromEntries(MODULES.map((m) => [m, Math.round((now[m] - 0.5) * 10) / 10])), goal: least.goal || 95, why: least.why || [] }, null, 1) + '\n');
console.log(JSON.stringify({ checked: MODULES.length, bad: Number(bad) })); // num-ok: count (counted.mjs reads how many were checked from it)
process.exit(bad ? 1 : 0);
