// fix/integral-names-221 (2.2.1, NG-16): every function of the engine that takes a variable, with every name it has and the place of the variable, is in the
// table of core/src/vars.ts. ∫(2x, x) and integral(2x, x) were −∞: integrate( was mended, its other names were not in the table.
//   VN01  the engine's data (libqalculate in third_party, data/functions.xml): the functions, their places and names, both ways
//   VN02  each name, as the page sends it: the engine's first name, the variable as an unknown in its place
//   VN03  the letters read as units, constants and prefixes (QalcCore.vars.LETTERS) are those of the engine's data
// node --test tests/refactor/vars-names-221.cjs
// (S5 of plan/one-parser-221: the texts are those of the way of before, read alike by the tree)
'use strict';
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const P = pageVm(path.join(T.root || path.join(__dirname, '../..'), 'app/assets'), 'en-US', 'dot', 'en', [], 'engineReady = true;\nwindow.qa = { engineForm, normalizeExpr, vars: QalcCore.vars, QalcCore };', {});
const { VARIABLE_AT, OTHER_NAME } = P.vars;
// not in the data: taylor is in the engine's own code; replace(expression, what, by) has no variable by its data, but a letter there is one
const OWN = { taylor: [1], replace: [1] };
// (a title with "variable" that names none: the value of diff's; entrywise takes pairs, a matrix and its variable, as many as wanted)
const NOT = { diff: [3] }, PAIRS = { entrywise: [2, 4, 6] };
const xml = execFileSync('tar', ['-xJOf', T.at('third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/functions.xml.in'], { encoding: 'utf8', maxBuffer: 1 << 26 }).replace(/<!--[\s\S]*?-->/g, '');
const ENGINE = {}, OTHERS = {};
for (const m of xml.matchAll(/<(builtin_function|function)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
  const names = (/<_?names[^>]*>([^<]*)</.exec(m[2]) || ['', ''])[1].split(',').map((n) => n.trim().replace(/^[^:]*:/, '')).filter(Boolean);
  const at = [];
  for (const a of m[2].matchAll(/<argument\b([^>]*?)(?:\/>|>([\s\S]*?)<\/argument>)/g)) {
    const title = (/<_?title[^>]*>([^<]*)</.exec(a[2] || '') || ['', ''])[1], k = Number(/index="(\d+)"/.exec(a[1])[1]) - 1;
    if ((/type="symbol"/.test(a[1]) || /variable|respect/i.test(title)) && !(NOT[names[0]] || []).includes(k)) at.push(k);
  }
  if (!at.length) continue;
  // (its first name in letters is the one the page writes)
  const first = names.find((n) => /^[a-z]\w*$/.test(n));
  ENGINE[first] = PAIRS[first] || at.sort((a, b) => a - b);
  for (const n of names) if (n !== first) OTHERS[n] = first;
}
const { alike } = require('../lib/alike.cjs')(P);
test('VN01 the table is the engine\'s: an engine with one more function, name or place shows here', () => {
  assert.ok(Object.keys(ENGINE).length > 30, String(Object.keys(ENGINE).length));
  assert.deepEqual(JSON.parse(JSON.stringify(VARIABLE_AT)), Object.assign({}, ENGINE, OWN));
  // (∏ is no name of the engine: the ledger of symbols writes it product; lim and ∂ are QCalc's too (NG-130))
  assert.deepEqual(JSON.parse(JSON.stringify(OTHER_NAME)), Object.assign({ '∏': 'product', lim: 'limit', '∂': 'diff' }, OTHERS));
});
const sent = (t) => P.engineForm(P.normalizeExpr(t)).expr;
test('VN02 each name, as sent', () => {
  const all = Object.assign(Object.fromEntries(Object.keys(VARIABLE_AT).map((n) => [n, n])), OTHER_NAME);
  for (const [n, name] of Object.entries(all)) {
    const at = VARIABLE_AT[name], V = ['t', 's', 'm', 'g'], args = Array.from({ length: Math.max(...at) + 1 }, (_, i) => (at.includes(i) ? V[at.indexOf(i)] : i ? '1' : '2t²'));
    const own = V.slice(0, at.length), want = name + '(' + args.map((a) => a.replace(/[a-z]/, (l) => (own.includes(l) ? '\\' + l : l))).join(', ') + ')';
    alike(sent(n + '(' + args.join(', ') + ')'), want, n);
  }
});
// (low, for tree.ts: the engine takes a name in capitals as the same function, Taylor(2t², t); the tree knows the capital of the names of the keys only)
test('VN04 the same names with a capital', () => {
  for (const n of Object.keys(P.vars.VARIABLE_AT)) for (const w of [n[0].toUpperCase() + n.slice(1), n.toUpperCase()]) {
    const text = (f) => f + '(' + Array.from({ length: 8 }, (_, i) => (P.vars.VARIABLE_AT[n].includes(i) ? 't' : '2t²')).slice(0, Math.max(...P.vars.VARIABLE_AT[n]) + 1).join(', ') + ')';
    assert.equal(sent(text(w)), sent(text(n)), w);
  }
});
test('VN03 the letters alone that the engine reads as a unit, a constant or a prefix', () => {
  const data = (f) => execFileSync('tar', ['-xJOf', T.at('third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/' + f], { encoding: 'utf8', maxBuffer: 1 << 26 }).replace(/<!--[\s\S]*?-->/g, '');
  const letters = (f) => new Set(Array.from(data(f).matchAll(/<_?(?:names|abbreviation|unicode)[^>]*>([^<]*)</g)).flatMap((m) => m[1].split(',').map((n) => n.trim().replace(/^[^:]*:/, ''))).filter((n) => /^[A-Za-zΩ]$/.test(n)));
  const L = P.vars.LETTERS, unit = letters('units.xml.in'), constant = letters('variables.xml.in'), prefix = letters('prefixes.xml.in');
  // (x, y, z, n, e, i and C: the unknowns, the numbers and the constant of an integral)
  assert.deepEqual(Array.from(unit).filter((c) => !L.unit.includes(c) && !L.constant.includes(c)), []); assert.deepEqual(Array.from(L.unit).filter((c) => !unit.has(c)), []);
  assert.deepEqual(Array.from(constant).filter((c) => !L.constant.includes(c) && !L.unit.includes(c) && !'xyzneiC'.includes(c)), []); assert.deepEqual(Array.from(L.constant).filter((c) => !constant.has(c)), []);
  // (of the prefixes alone after a number the engine takes k and M: asked, the others are units or constants, or are left out with a message)
  assert.ok(Array.from(L.prefix).every((c) => prefix.has(c)));
});
