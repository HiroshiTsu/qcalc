// One case of the tool of sets, run alone (tests/refactor/qrf-symbols.cjs starts it as a child process with a time limit: QRF-31 hung the
// thread for ever). it.js in a Node vm with a stand-in for the page's helpers (English texts, no storage). Prints one line of JSON:
// { answer } or { error }.  Usage: node qrf-sets-case.cjs <assets folder> <expression>
'use strict';
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
const [dir, expr] = process.argv.slice(2);
if (!expr) { console.log('usage: node tests/refactor/qrf-sets-case.cjs <assets folder> <expression>  (a part of qrf-symbols.cjs)'); process.exit(2); }
const s = { console };
s.window = s;
vm.createContext(s);
// (the core first, as in the page: the tools take their "no value" from it, core/src/real.ts)
for (const f of ['qalc-core.js', 'it.js']) if (fs.existsSync(path.join(dir, f))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), s, { filename: f });
const fill = (en, p) => String(en).replace(/\{(\d)\}/g, (a, i) => (Number(i) < p.length ? String(p[i]) : a));
const api = { tr: (id, en) => en, trf: (id, en, ja, ...p) => fill(en, p), store: { get: (k, d) => d, set() {}, kept: (k, d) => d, persist() {} }, commaMode: () => false, sym: () => 'math', el: () => ({}) };
try {
  const r = s.QIT.calc('sets', expr, api, true);
  console.log(JSON.stringify({ answer: r.answer }));
} catch (e) {
  console.log(JSON.stringify({ error: e && e.user ? fill(e.en, e.p || []) : String(e && e.message || e) }));
}
