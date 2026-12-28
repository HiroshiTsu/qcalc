// refactor/function-names-221 (2.2.1, D-126): the names of the functions read without brackets are written in one place, core/src/functions.ts. Until then
// the core, the drawing, the tools and the page had a copy each, and exp2 and exp10 were missing in one: exp10(2e-2) was exp(10(2e-2)).
//   FN01  every name of the list is read by each reader: the engine's text (write.ts), the drawing (QMath.toTeX) and the textbook input
//   FN02  a reader with a table of its own (it.js FX_FN: how each is worked out) has no name that the list has not
//   FN04  the lists are the engine's (its data in third_party); FN05 gamma²(5) is gamma(5)², arcsinh is the engine's arsinh
//   FN03  no list of them is written by hand again in the core, the page or the scripts (what is left: listed in HAND with why)
// node --test tests/refactor/function-names-221.cjs, on another tree: node tests/refactor/function-names-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(T.read('app/assets', f), W);
const NAMES = Array.from(W.QalcCore.functions.BARE_NAMES), isPowered = W.QalcCore.functions.isPowered;
const { alike, read, sent: engine } = require('../lib/alike.cjs')(W), back = (t) => read(W.QMath.toTeX(t, { unk: true }).tex).replace(/^\(?log\((.*), 10\)/, 'log10($1)').replace(/^\(?log\((.*), 2\)/, 'log2($1)');
const sent = (n) => n.replace(/^arc((?:sin|cos|tan|sec|csc|cot)h)$/, 'ar$1'); // (the engine's name)
test('FN01 each name in each reader', () => {
  assert.ok(NAMES.length >= 46);
  for (const n of NAMES) {
    alike(n + ' sin x', n + '(sin(x))', n); assert.ok(engine(n + ' x').startsWith(sent(n)) || /^log/.test(n), n);
    if (!isPowered(n)) alike(n + '²(x)', '(' + n + '(x))^2', n);
    alike(back(n + '² 2x'), back('(' + n + '(2x))^2'), n);
    alike(back(n + ' 2x'), back(n + '(2x)'), n);
  }
});
test('FN02 the tables of the other readers', () => {
  // (it.js: FX_ONE, the functions of one number the tools work out; sin1 there is the inverse of sin)
  const names = Array.from(/const FX_ONE = [^]*?, true\)\)\);/.exec(T.read('app/assets', 'it.js'))[0].matchAll(/(?:^|, |\{ )\s*([a-z]+\d*): /gm), (m) => m[1]);
  assert.ok(names.length > 40); assert.deepEqual(names.filter((n) => !NAMES.includes(n.replace(/^(.*)1$/, 'arc$1')) && !W.QalcCore.functions.isBare(n) && !W.QalcCore.functions.OTHER_NAMES.includes(n) && !W.QalcCore.functions.CALL_NAMES.includes(n)), []);
});
// (the lines that name three of sin, cos, tan … in a row as a list: words of a card, the subset one tool works out itself, a table with a meaning for each)
const HAND = {
  '0140-next-steps-and-details-2.js': 1, // the functions of an angle in the steps of ∫ and d/dx (\\b(sin|cos|tan)\\b)
  '0460-statistics-1.js': 1, // the words of a formula in a list of data
  '0490-tools-2.js': 1, // the cards of trigonometry: sin(…) alone, in radians
  'cas.js': 1, // what Giac is given: its own names
  'functions.ts': 1, // the list
  'tree.ts': 1, // Asinωt, AcosB: A times the wave, or the inverse function as a keyboard begins it with a capital: of these three only (2.3.1, U-07: asked)
  'localwords.ts': 1, 'qalc-words.js': 1, 'phrases.ts': 1, 'qalc-phrases.js': 1, // the same three, as the words that take one value (ルート16 and the like)
  'voice.ts': 2, 'qalc-voice.js': 2, // the sine, the cosine and the tangent that spoken.ts knows, in the line that voice.ts makes itself
  'write.ts': 1 // arcsinh … as the engine calls them, arsinh …: the six of a triangle, and no name of the user's such as arcsenh (OF-1)
};
test('FN04 the lists are those of the engine (libqalculate in third_party, data/functions.xml): an engine with more functions shows here', () => {
  const data = (f) => execFileSync('tar', ['-xJOf', T.at('third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/' + f], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const names = (f) => Array.from(data(f).matchAll(/<_?names[^>]*>([^<]*)<\/_?names>/g)).flatMap((m) => m[1].split(',').map((p) => p.trim().replace(/^[^:]*:/, '')));
  const other = new Set(names('variables.xml.in').concat(names('units.xml.in'))), F = new Set(names('functions.xml.in').filter((n) => /^[A-Za-z][A-Za-z0-9_]+$/.test(n)));
  assert.ok(F.size > 400);
  // (arcsinh …: the page writes them arsinh, forms.ts; the rest the engine must have)
  assert.deepEqual(NAMES.filter((n) => !F.has(n) && !/^arc(?:sin|cos|tan|sec|csc|cot)h$/.test(n)), []);
  assert.deepEqual(Array.from(W.QalcCore.functions.OTHER_NAMES).sort(), Array.from(F).filter((n) => !other.has(n) && !NAMES.includes(n)).sort());
  // (NG-1: min is a unit too, so in neither list, and min(0.5, 2)! was minutes · gamma. All of these are in CALL_NAMES; four more the engine has in its own code)
  assert.deepEqual(Array.from(W.QalcCore.functions.CALL_NAMES).filter((n) => !['atom', 'planet', 'taylor', 'trace'].includes(n)).sort(), Array.from(F).filter((n) => other.has(n) && !NAMES.includes(n)).sort());
});
test('FN06 every function of one number with a second value of its own is read without brackets (RD-5): the names are the engine\'s', () => {
  const xml = execFileSync('tar', ['-xJOf', T.at('third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/functions.xml.in'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  assert.deepEqual(Array.from(W.QalcCore.functions.REST_NAMES).filter((n) => !new RegExp('[:,>]' + n + '[,<]').test(xml)), []);
  for (const n of W.QalcCore.functions.REST_NAMES) { assert.ok(!NAMES.includes(n), n); alike(n + ' 1.3 + 0.9', n + '(1.3) + 0.9', n); }
});
test('FN05 the power of the other functions, and arcsinh, in the text for the engine and in the drawing', () => {
  for (const [t, want] of [['gamma²(5)', 'gamma(5)^(2)'], ['max^2(1, 2)', 'max(1, 2)^(2)'], ['arcsinh(2)', 'arsinh(2)'], ['km²(3)', 'km²(3)'], ['min²(3)', 'min²(3)']]) alike(t, want, t);
  alike(back('gamma²(5)'), '(gamma(5))^2'); alike(back('max²(1, 2)'), 'max(1, 2)^(2)');
});
test('FN03 no copy written by hand', () => {
  const found = {};
  const at = (dir, files) => { for (const f of files) T.read(dir, f).split('\n').forEach((l) => { if (/\(?(?:\?:)?\bsin\|cos\|tan\b/.test(l.replace(/^\s*\/\/.*/, '')) || /'sin', 'cos', 'tan'/.test(l.replace(/^\s*\/\/.*/, ''))) found[f] = (found[f] || 0) + 1; }); };
  at('page/app', T.list('page/app', '.js')); at('core/src', T.list('core/src', '.ts'));
  at('app/assets', T.list('app/assets', '.js').filter((f) => !/^(?:app|app-[12]|qalc-core|i18n.*|mathlive.*)\.js$/.test(f)));
  assert.deepEqual(found, HAND);
});
