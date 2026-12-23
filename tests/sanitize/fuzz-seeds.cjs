// The first units of the fuzzing of the engine (fuzz-engine.cc) and its dictionary: what people type (tests/reading/people.txt) as the page writes it to the engine, and the expressions of the patches.
//   node tests/sanitize/fuzz-seeds.cjs <folder for the units> <dictionary file>
'use strict';
const fs = require('node:fs'), path = require('node:path'), ROOT = path.join(__dirname, '../..');
const { pageVm } = require('../lib/page-vm.cjs');
const [dir, dict] = process.argv.slice(2), page = pageVm(ROOT + '/app/assets', 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, formatProblem };', {});
fs.mkdirSync(dir, { recursive: true });
const all = new Set();
for (const t of fs.readFileSync(ROOT + '/tests/reading/people.txt', 'utf8').split('\n')) if (t && !page.formatProblem(t)) { const f = page.engineForm(page.normalizeExpr(t)); if (!f.error) all.add(f.expr); }
for (const [, e] of JSON.parse(fs.readFileSync(ROOT + '/tests/engine/values.json', 'utf8'))) all.add(e);
let n = 0;
for (const e of all) { fs.writeFileSync(path.join(dir, 'seed-' + n), Buffer.concat([Buffer.from([n % 14]), Buffer.from(e)])); n++; }
for (const j of ['{"cmd":"calc","id":1,"expr":"1+1"}', '{"cmd":"calc","id":"a","expr":"2","opts":{"precision":1e9,"base":-3}}', '{"cmd":"plot3d","id":2,"exprs":["x*y"],"xmin":"0","xmax":"1","ymin":"0","ymax":"1","steps":4,"timeout":300}', '{"cmd":"commands","id":3}', '{"id":[],"cmd":{}}'])
  fs.writeFileSync(path.join(dir, 'seed-' + n++), Buffer.concat([Buffer.from([15]), Buffer.from(j)]));
const words = new Set(Array.from(all).flatMap((e) => e.match(/\p{L}[\p{L}\p{N}_]*\(?|[^\p{L}\p{N}\s]{1,2}/gu) || []));
for (const f of require('../reading/engine.cjs') && fs.readFileSync(ROOT + '/core/src/functions.ts', 'utf8').matchAll(/\b[a-z][a-zA-Z0-9_]{2,}\b/g)) words.add(f[0] + '(');
fs.writeFileSync(dict, Array.from(words).map((w) => '"' + Array.from(Buffer.from(w)).map((b) => (b > 32 && b < 127 && b !== 34 && b !== 92 ? String.fromCharCode(b) : '\\x' + b.toString(16).padStart(2, '0'))).join('') + '"').join('\n') + '\n');
console.log(n + ' units, ' + words.size + ' words');
