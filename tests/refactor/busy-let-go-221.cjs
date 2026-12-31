// fix/busy-let-go-221 (2.2.1, T5 of appendix D of handoff/plan/refactor-prevention-221.md): a mark put on for the time of a wait is taken off
// whatever ends the wait.
//   BL-01  a preview that ends with an exception (a request that could not be sent) does not stop the previews after it (until then the mark
//          "a preview is being worked out" stayed, and no preview came until the app was started again)
//   BL-02  what was typed meanwhile is previewed after it, as after an answer
//   BL-03  the guard: in the whole page, a mark (a name or a property) set to true before an await and to false after it,
//          in the same async function, is set to false in a finally, or the line where the function starts says who does ("// busy-ok: <why>").
//          (.hidden is not counted: what is seen, drawn again by the next run)
//   BL-04  the guard finds a violation put in
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/busy-let-go-221.cjs, on another tree: node tests/refactor/busy-let-go-221.cjs <tree>
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('../../core/tools/ts.mjs').default;
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const files = tree.list('page/app', '.js').map((f) => [f, tree.read('page/app', f)]), page = files.map((f) => f[1]).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
function setup(send) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, exprEl, runPreview, previewEl };', {});
  q.previewEl.childNodes = []; // (the stand-in of the page has none)
  q.asks = [];
  q.Bridge.send = async (cmd, p) => { if (cmd !== 'calc') return { ok: true, items: [] }; q.asks.push(p.expr); return send(p.expr, q); };
  q.preview = async (t) => { q.exprEl.value = t; try { await q.runPreview(); } catch (e) { /* (the exception itself is not what is tested) */ } };
  return q;
}
const answer = { ok: true, result: '3', parsed: '1 + 2', messages: [] };

test('BL-01 a preview that ends with an exception does not stop the ones after it', async () => {
  const q = setup((e) => { if (e === '1+1') throw new Error('not sent'); return answer; });
  await q.preview('1 + 1');
  await q.preview('1 + 2');
  assert.deepEqual(q.asks.filter((e) => /^1\+[12]$/.test(e)), ['1+1', '1+2']);
});
test('BL-02 what was typed while it was worked out is previewed after it', async () => {
  const q = setup((e, p) => { if (e === '1+1') { p.exprEl.value = '1 + 2'; p.runPreview(); throw new Error('not sent'); } return answer; });
  await q.preview('1 + 1');
  await new Promise((r) => setTimeout(r, 50));
  assert.ok(q.asks.indexOf('1+2') >= 0, q.asks.join(' | '));
});

function marks(parts) {
  const text = parts.map((f) => f[1]).join(''), src = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true), out = [];
  const where = (p) => { let at = 0; for (const [name, t] of parts) { if (p < at + t.length) return name + ':' + text.slice(at, p).split('\n').length; at += t.length; } return ''; };
  const mark = (x) => (x.kind === ts.SyntaxKind.TrueKeyword ? 1 : x.kind === ts.SyntaxKind.FalseKeyword ? 0 : -1);
  const look = (fn) => {
    const sets = new Map(), waits = [], own = new Set();
    const walk = (m) => {
      if (ts.isFunctionLike(m)) return;
      if (ts.isVariableDeclaration(m) && ts.isIdentifier(m.name)) own.add(m.name.text);
      if (ts.isAwaitExpression(m)) waits.push(m.pos);
      if (ts.isBinaryExpression(m) && m.operatorToken.kind === ts.SyntaxKind.EqualsToken && mark(m.right) >= 0) {
        const t = m.left.getText();
        if (!/\.hidden$/.test(t)) sets.set(t, (sets.get(t) || []).concat(m));
      }
      ts.forEachChild(m, walk);
    };
    walk(fn.body);
    for (const [t, list] of sets) {
      if (own.has(t)) continue;
      // (put on, and the function not left at once: "again = true; return;" is a wish for another run)
      const on = list.find((x) => mark(x.right) === 1 && !(ts.isExpressionStatement(x.parent) && x.parent.parent.statements && (x.parent.parent.statements[x.parent.parent.statements.indexOf(x.parent) + 1] || {}).kind === ts.SyntaxKind.ReturnStatement));
      if (!on) continue;
      const back = list.filter((x) => mark(x.right) === 0 && waits.some((p) => p > on.pos && p < x.pos));
      if (!back.length) continue;
      const inFinally = (x) => { for (let q = x; q !== fn; q = q.parent) if (q.parent && ts.isTryStatement(q.parent) && q.parent.finallyBlock === q) return true; return false; };
      if (back.some(inFinally)) continue;
      const from = text.lastIndexOf('\n', fn.getStart()) + 1, line = text.slice(from, text.indexOf('\n', fn.getStart()));
      if (/\/\/.*\bbusy-ok: \S/.test(line)) continue;
      out.push(where(on.getStart()) + ' ' + t);
    }
  };
  const visit = (n) => { if (ts.isFunctionLike(n) && n.body && (n.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) look(n); ts.forEachChild(n, visit); };
  visit(src);
  return out;
}
test('BL-03 every mark put on for a wait is let go in a finally', () => { assert.deepEqual(marks(files), []); });
test('BL-04 the guard finds a violation put in, and not the ways that are right', () => {
  const f = (body, note) => marks([['x.js', 'let busy = false; const b = {};\nasync function f() {' + (note || '') + '\n' + body + '\n}\n']]);
  assert.deepEqual(f('busy = true; await g(); busy = false;'), ['x.js:3 busy']);
  assert.deepEqual(f('b.disabled = true;\nconst r = await g();\nif (r) b.disabled = false;'), ['x.js:3 b.disabled']);
  assert.deepEqual(f('busy = true; try { await g(); } catch (e) { h(); } busy = false;'), ['x.js:3 busy']);
  assert.deepEqual(f('busy = true; try { await g(); } finally { busy = false; }'), []);
  assert.deepEqual(f('if (busy) { busy = true; return; } await g(); busy = false;'), []);
  assert.deepEqual(f('busy = true; g(); busy = false; await h();'), []);
  assert.deepEqual(f('let own = true; await g(); own = false;'), []);
  assert.deepEqual(f('busy = true; await g(); busy = false;', ' // busy-ok: its caller lets it go'), []);
});
