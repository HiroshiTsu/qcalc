// refactor/reply-kinds-221 (2.2.1, R5 and R6 of handoff/quality/root-causes-221.md): what the page does with each kind of a reply of the engine (core/src/answer.ts, kindOf).
//   AK01  no answer came (the time limit, the engine stopped, none there): that is said, and what is typed is not called wrong (NG-303). Until then: "Enter a number", "The size
//         must be a positive number", "This is not a number", "Check the sizes"
//   AK02  what has no value is still said to be wrong
//   AK03  the points of a curve that goes to infinity, not answered: no length and no volume, not one over the gap (NG-301)
//   AK04  the radius of a disk, not answered: the region is not kept as none (NG-302)
// No engine: the bridge answers what the test gives. node --test tests/refactor/reply-kinds-221.cjs, on another tree: node tests/refactor/reply-kinds-221.cjs <tree>
'use strict';
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const HOOK = 'engineReady = true; const said = []; toast = (t) => { said.push(String(t)); }; window.qa = { said, Bridge, vtXs, customRegion, geoSizeProblem, drawShape2d, drawSphere, plotMatrixRows, curveLength, revIntegral, findRealRegion, Q3 };';
const NONE = { late: { ok: true, timeout: true, result: '', messages: [] }, stopped: { ok: false, code: 'cancelled', error: 'stopped', messages: [] }, lost: { ok: false, code: 'engine', error: 'none' } };
function page(reply) {
  const q = pageVm(path.join(T.root, 'app/assets'), 'en-US', 'dot', 'en', [], HOOK, {});
  q.Bridge.send = async (cmd, p) => (typeof reply === 'function' ? reply(cmd, p) : reply);
  return q;
}
const ok = (result, more) => Object.assign({ ok: true, result, messages: [] }, more);
const BLAME = /enter|must be|not a number|check|positive/i, SAYS = /took too long|No reply|was stopped/;
// each: what is said of an input for which the engine gave this reply
const SAYERS = {
  'the table of values': async (q) => (await q.vtXs('π/6', '2π', 'π/6')).msg,
  'a region': async (q) => (await q.customRegion('rect', { a: '√(2)', b: '3', c: '0', d: '1' }, 'rad')).error,
  'the sizes of a shape': async (q) => q.geoSizeProblem('√(2)', ''),
  'a circle in the graph': async (q) => { q.said.length = 0; await q.drawShape2d('circle', { r: '√(2)' }); return q.said.pop(); },
  'a sphere': async (q) => { q.said.length = 0; try { await q.drawSphere('√(2)'); } catch (e) { return q.said.pop() || String(e); } return q.said.pop(); },
  'the rows of a matrix': async (q) => { q.said.length = 0; await q.plotMatrixRows([['√(2)', '1']]); return q.said.pop(); }
};
test('AK01 no answer came: said, and nothing typed is called wrong', async () => {
  for (const [none, reply] of Object.entries(NONE)) for (const [name, say] of Object.entries(SAYERS)) { const t = await say(page(reply)); assert.match(String(t), SAYS, name + ', ' + none); assert.doesNotMatch(String(t), BLAME, name + ', ' + none); }
});
test('AK02 no value: what is typed is wrong', async () => {
  for (const [name, say] of Object.entries(SAYERS)) for (const r of [ok('i'), ok('5 kg'), ok('gamma(−1)')]) { const t = await say(page(r)); assert.match(String(t), /number|size/i, name + ', ' + r.result); assert.doesNotMatch(String(t), SAYS, name); }
});
test('AK03 whether the curve goes to infinity inside is not known: no length, no volume', async () => {
  const none = (point) => (cmd, p) => (p.expr === point ? NONE.late : /diff/.test(p.expr) ? ok('sqrt(x)', { messages: [{ type: 'warning', text: 'To avoid division by zero, the following must be true: x != ' + point + '.' }] }) : ok('1'));
  assert.equal(await page(none('√(2)')).curveLength('x^2', '0', '3', 0, 3), null);
  assert.equal(await page(none('√(2)')).revIntegral('x', { a: '0', b: '3', lo: 0, hi: 3 }, ['√(2)']), null);
});
test('AK04 the radius not answered: not kept as no region', async () => {
  const look = async (r) => { const q = page(r), told = {}; q.Q3.data = { xs: [-1, 1], ys: [-1, 1], nx: 2, ny: 2 }; const v = await q.findRealRegion({ es: [], f: { z: [0, 0, 0, 0] }, disk: true, R: '√(2)' }, told); return [v, !!told.unsure]; };
  assert.deepEqual(await look(NONE.late), [null, true]); assert.deepEqual(await look(ok('i')), [null, false]);
});
