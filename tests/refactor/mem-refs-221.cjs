// fix/mem-refs-221 (2.2.1): what M+ and M− add to the memory.
//   MR-01  (MM-2) the line just worked out and kept in the field: its answer. Until then its expression was worked out again: after 7 and
//          ans × 3 (= 21), ans is 21 and M+ added 63
//   MR-02  (MM-1) #n in the field: the answer of that line. Until then "#1" was sent as it stands, where # starts a comment: 0 was added
//   MR-03  a line that is gone: said, nothing sent
//   MR-04  an approximate line: with its ±, as #n of it (the memory says ≈)
//   MR-05  the field empty (the newest line), a value typed, the memory kept: as before
//   MR-06  M+ pressed, then another line worked out before its turn: the value of when it was pressed
//   MR-07  (MM-3) the band of the programmer's page in base 16 after ans × 3 =: the answer of that line, asked in base 10
// ((2.3.0, NG-570) into an empty memory the value goes as it is worked out by itself, as = does: no "(0) + (…)" around it)
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/mem-refs-221.cjs, on another tree: node tests/refactor/mem-refs-221.cjs <tree>
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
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
const line = (n, expr, result, more) => Object.assign({ n, t: n, expr, result, approx: false, base: 10, angle: 'deg', msgs: [], input: result, prec: 15 }, more);
function setup(lines, field) {
  const q = pageVm(root, 'en-US', 'dot', 'en', lines, `
engineReady = true;
window.qa = { S, Bridge, exprEl, history, memOp, band: () => { page = 'prog'; progEl = progEl || el('div'); return progPaint(); }, msg: [], keep: (h, raw) => { kept = { h, raw, opts: '' }; } };
toast = (t) => { window.qa.msg.push(String(t)); };`, {});
  q.sent = [];
  q.Bridge.send = async (cmd, p) => { if (cmd === 'calc') q.sent.push(p.expr); return { ok: true, result: '1', input: '1', approx: false, messages: [] }; };
  q.exprEl.value = field || '';
  q.plus = async () => { await q.memOp('M+'); const l = q.sent.filter((t) => !/^upperEndpoint\(/.test(t)); return l[l.length - 1]; }; // (NG-97: then how far the answer may be is asked)
  return q;
}
test('MR-01 the line kept in the field', async () => {
  const q = setup([line(1, '7', '7'), line(2, 'ans × 3', '21', { ansAt: [1] })], 'ans × 3');
  q.keep(q.history[1], 'ans × 3');
  assert.equal(await q.plus(), '(21)');
});
test('MR-02 #n in the field', async () => { assert.equal(await setup([line(1, '10/4', '2.5')], '#1 + 2').plus(), '(2.5)+2'); });
test('MR-03 a line that is gone', async () => {
  const q = setup([line(2, '1', '1')], '#1');
  assert.equal(await q.plus(), undefined); assert.match(q.msg[0], /#1/);
});
test('MR-04 an approximate line', async () => {
  const q = setup([line(1, 'x', '0.333333333333333', { approx: true })], '#1');
  assert.match(await q.plus(), /^\(0\.333333333333333±5E-16\)$/);
});
test('MR-05 the newest line, a value typed', async () => {
  assert.match(await setup([line(1, '7', '7')], '').plus(), /^\(*7\)*$/);
  assert.equal(await setup([line(1, '7', '7')], '2 × 3').plus(), '2*3');
  const q = setup([], ''); assert.equal(await q.plus(), undefined); assert.equal(q.msg.length, 1);
});
test('MR-06 the value of when the key was pressed', async () => {
  const q = setup([line(1, '7', '7')], '#1'), first = q.memOp('M+');
  q.history[0].result = q.history[0].input = '9'; q.exprEl.value = '5';
  await first; assert.equal(q.sent[0], '(7)');
});
test('MR-07 the band of the programmer\'s page', async () => {
  const q = setup([line(1, '7', '7', { base: 16 }), line(2, 'ans × 3', '15', { ansAt: [1], base: 16, input: '21' })], 'ans × 3');
  q.S.base = 16; q.S.prog_keys = true; q.keep(q.history[1], 'ans × 3');
  try { await q.band(); } catch (e) { /* (drawing: the stand-in has no page) */ }
  assert.deepEqual(q.sent, ['(21)']);
});
