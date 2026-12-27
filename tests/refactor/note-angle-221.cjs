// fix/note-angle-221 (2.2.1): "Angle in radians: sin(30) is not 30°" is said for the angle unit the expression is worked out with.
//   NA-01  a line of the history made in degrees, edited or worked out again while radians are set: not said (until then it was, under 0.5)
//   NA-02  a line made in radians while degrees are set: said (until then it was not)
//   NA-04  (NA-a) then without "tap RAD at the top" (it is not there), in the 10 languages
//   NA-03  a new expression: by the unit of now, as before
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/note-angle-221.cjs, on another tree: node tests/refactor/note-angle-221.cjs <tree>
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const page = tree.list('page/app', '.js').map((f) => tree.read('page/app', f)).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const SAID = /Angle in radians/;
function setup(now, line, lang) {
  const q = pageVm(root, 'en-US', 'dot', lang || 'en', [{ n: 1, t: 1, expr: 'sin(30)', result: '0.5', approx: false, base: 10, angle: line, msgs: [], input: '1/2' }], '\nengineReady = true;\nwindow.qa = { S, Bridge, history, recalcLine, previewFor };', {});
  q.S.angle = now;
  const answer = async (cmd) => (cmd === 'catalog' ? { ok: true, items: [{ name: 'sin', category: 'T', title: 'Sine' }] } : { ok: true, id: 1, result: '0.5', approx: false, messages: [] });
  q.Bridge.send = answer; q.Bridge.commit = answer;
  q.said = async () => {
    const r = await q.recalcLine(0, 'sin(30)'), p = await q.previewFor('sin(30)', q.history[0]);
    return [((r.r || r).messages || (r.r || r).msgs || []).some((m) => SAID.test(m.text)), SAID.test(p.note || '')];
  };
  q.previewForNote = async (e) => String((await q.previewFor(e, q.history[0])).note || '');
  return q;
}
test('NA-01 a line in degrees while radians are set: not said', async () => { assert.deepEqual(await setup('rad', 'deg').said(), [false, false]); });
test('NA-02 a line in radians while degrees are set: said', async () => { assert.deepEqual(await setup('deg', 'rad').said(), [true, true]); });
test('NA-03 a new expression: by the unit of now', async () => {
  for (const [now, said] of [['rad', true], ['deg', false]]) assert.equal(SAID.test((await setup(now, 'deg').previewFor('sin(30)')).note || ''), said, now);
});
test('NA-04 no "tap RAD" when RAD is not at the top', async () => {
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'ko', 'pt-BR', 'zh-TW', 'id']) {
    const own = (await setup('deg', 'rad', lang).previewForNote('sin(30)')), now = (await setup('rad', 'rad', lang).previewForNote('sin(30)'));
    assert.match(own, /30°/, lang); assert.doesNotMatch(own, /RAD/, lang); assert.match(now, /RAD/, lang);
  }
});
