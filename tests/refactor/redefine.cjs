// Defining a variable or a function again (2.2.0, ChatGPT's review of 12-20, QRF-40): an answer of the engine that is not a success (a
// time limit, an engine that starts again, a file not saved, a delete that failed) is a failure, and nothing is done on it. In a Node vm
// of the page (tests/lib/page-vm.cjs) with a fake engine: it keeps the saved and the temporary definitions, gives the answers the test
// sets, and forgets the temporary ones when its answer says it starts again (as the real engine: a new one reads the file only).
//   RD1 a temporary function (save()) stopped by the time limit (ok, timeout, restart): a message, not kept as a temporary function
//   RD2 a saved function or variable not written to the file (ok, saved false): a message
//   RD3 the answers of success: '' and a temporary function kept (as before)
//   RD4 a rename whose new name failed (saved false, or the time limit): no request to delete the old name, a message
//   RD5 a rename whose delete of the old name failed: the message of the engine; the old name still listed, the new one too
//   RD6 the definitions of a data file, the third stopped by the time limit: 3 not brought back (the first two were made in an engine
//       that started again, so they are gone too), and the list has none of them
//   RD7 the same with all answered: 0 not brought back, all three listed
//   RD8 (QRF-41) a temporary definition of 20,001 characters (an astral letter counts 1): refused before anything is sent; 20,000 sent
// Usage: node tests/refactor/redefine.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const HOOK = [
  'window.qaAsked = []; window.qaNext = {}; window.qaEngine = { vars: {}, funcs: {}, tvars: {}, tfuncs: {} };',
  // the fake engine: an answer set by the test for the next request of a kind (qaNext[op], used once), else a success
  'Bridge.send = async (op, x) => { x = x || {}; const E = window.qaEngine; window.qaAsked.push([op, JSON.parse(JSON.stringify(x))]);',
  '  const set = window.qaNext[op] && window.qaNext[op].shift(); let r;',
  '  if (op === "user_defs") r = { ok: true, variables: Object.keys(E.vars).map((n) => ({ name: n, value: E.vars[n] })).concat(Object.keys(E.tvars).map((n) => ({ name: n, value: E.tvars[n], temporary: true }))), functions: Object.keys(E.funcs).map((n) => ({ name: n, expr: E.funcs[n] })) };',
  '  else if (op === "catalog") r = { ok: true, items: Object.keys(E.funcs).concat(Object.keys(E.tfuncs)).map((n) => ({ name: n, local: true, title: n })) };',
  '  else r = set || { ok: true, saved: true, messages: [], result: "" };',
  '  if (r.ok && !r.timeout && !r.restart) {',
  '    if (op === "define_var") E.vars[x.name] = x.value; if (op === "define_func") E.funcs[x.name] = x.expr;',
  '    if (op === "delete_def") { delete E.vars[x.name]; delete E.funcs[x.name]; delete E.tvars[x.name]; delete E.tfuncs[x.name]; }',
  '    const m = op === "calc" && /^save\\(\\((.*)\\), "([^"(]+)(\\(.*\\))?"\\)$/.exec(x.expr); if (m) { if (m[3]) E.tfuncs[m[2]] = m[1]; else E.tvars[m[2]] = m[1]; }',
  // ((2.2.1, NG-32) a temporary function is made by f(x) := (…), its arguments unknowns, not by save((…), "f(x)"))
  '    const d = op === "calc" && /^([^\\s(]+)(\\(.*?\\)) := \\((.*)\\)$/.exec(x.expr); if (d) E.tfuncs[d[1]] = d[3];',
  '  }',
  '  if (r.restart) { E.tvars = {}; E.tfuncs = {}; }',
  '  return JSON.parse(JSON.stringify(r)); };',
  'window.qa = { defineAgain, tempFuncs, userDefs, invalidateCatalogs, renameDef: typeof renameDef === "function" ? renameDef : null, defineAll: typeof defineAll === "function" ? defineAll : null, win: window };',
].join('\n');
const TIMEOUT = { ok: true, result: '', parsed: '', approx: false, comparison: false, timeout: true, restart: true, messages: [] };
const UNSAVED = { ok: true, saved: false, messages: [] };
// a page with its fake engine: next(op, answer) sets the answer of the next request op; asked(op) the requests op made
function fresh() {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK), W = q.win;
  const next = (op, a) => { W.qaNext[op] = (W.qaNext[op] || []).concat([a]); };
  const asked = (op) => W.qaAsked.filter((a) => a[0] === op).map((a) => a[1]);
  const listed = async () => { q.invalidateCatalogs(); const r = await q.userDefs(); return r.ok ? r.variables.map((v) => 'v:' + v.name).concat(r.functions.map((f) => 'f:' + f.name)).sort() : r; };
  return { q, W, next, asked, listed };
}
const fnDef = (name, expr, temporary) => ({ name, sig: name + '(x)', expr, temporary });

(async () => {
  {
    const { q, next } = fresh();
    next('calc', TIMEOUT);
    const e = await q.defineAgain('function', 'f', 'f(x)', 'x^2', true);
    check('RD1', 'a temporary function stopped by the time limit: a message, not kept as a temporary function', !!e && !q.tempFuncs.has('f'), { e, kept: q.tempFuncs.has('f') });
  }
  {
    const { q, next } = fresh();
    next('define_func', UNSAVED); next('define_var', UNSAVED);
    const e1 = await q.defineAgain('function', 'g', 'g(x)', 'x+1', false), e2 = await q.defineAgain('variable', 'k', 'k', '2', false);
    check('RD2', 'a saved function and a saved variable not written to the file: a message each', !!e1 && !!e2, { e1, e2 });
  }
  {
    const { q } = fresh();
    const e1 = await q.defineAgain('function', 'f', 'f(x)', 'x^2', true), e2 = await q.defineAgain('variable', 'k', 'k', '2', false), e3 = await q.defineAgain('function', 'g', 'g(x)', 'x+1', false);
    check('RD3', 'the answers of success: "" each, the temporary function kept', e1 === '' && e2 === '' && e3 === '' && q.tempFuncs.has('f'), { e1, e2, e3, kept: q.tempFuncs.has('f') });
  }
  {
    const got = [];
    for (const [d, kind, ans, op] of [[{ name: 'k', value: '2', temporary: false }, 'variable', UNSAVED, 'define_var'], [fnDef('f', 'x^2', true), 'function', TIMEOUT, 'calc']]) {
      const { q, next, asked } = fresh();
      if (!q.renameDef) { got.push({ missing: 'renameDef' }); continue; }
      next(op, ans);
      const r = await q.renameDef(kind, d, 'neu', kind === 'function' ? 'neu(x)' : 'neu');
      got.push({ kind, error: r && r.error, deletes: asked('delete_def') });
    }
    check('RD4', 'a rename whose new name failed (not saved to the file, the time limit): a message, and no request to delete the old name',
      got.length === 2 && got.every((g) => g.error && Array.isArray(g.deletes) && !g.deletes.length), got);
  }
  {
    const { q, next, asked, listed } = fresh();
    let r = null, before = null, after = null;
    if (q.renameDef) {
      await q.defineAgain('function', 'f', 'f(x)', 'x^2', false);
      before = await listed();
      next('delete_def', { ok: false, error: 'There is no user definition "f"' });
      r = await q.renameDef('function', fnDef('f', 'x^2', false), 'neu', 'neu(x)');
      after = await listed();
    }
    check('RD5', 'a rename whose delete of the old name failed: the message of the engine, both names listed', !!(r && r.error && /no user definition/.test(r.error)) && JSON.stringify(after) === JSON.stringify(['f:f', 'f:neu']),
      { r, before, after, deletes: asked('delete_def') });
  }
  for (const [id, stop] of [['RD6', true], ['RD7', false]]) {
    const { q, next, listed } = fresh();
    const defs = { variables: [], functions: [fnDef('a', 'x+1', true), fnDef('b', 'x+2', true), fnDef('c', 'x+3', true)] };
    let n = null, list = null;
    if (q.defineAll) {
      if (stop) { next('calc', { ok: true, result: '', messages: [] }); next('calc', { ok: true, result: '', messages: [] }); next('calc', TIMEOUT); }
      n = await q.defineAll(defs);
      list = await listed();
    }
    check(id, stop ? 'a data file whose third definition was stopped: 3 not brought back, none listed' : 'the same answered: 0 not brought back, all three listed',
      stop ? n === 3 && JSON.stringify(list) === '[]' : n === 0 && JSON.stringify(list) === JSON.stringify(['f:a', 'f:b', 'f:c']), { n, list, missing: q.defineAll ? null : 'defineAll' });
  }
  {
    const { q, asked } = fresh();
    const e1 = await q.defineAgain('variable', 'k', 'k', '1'.repeat(20001), true), n1 = asked('calc').length;
    const e2 = await q.defineAgain('function', 'f', 'f(x)', '\u{1d465}'.repeat(20000), true), n2 = asked('calc').length;
    check('RD8', 'a temporary definition of 20,001 characters: refused, nothing sent; 20,000 (astral letters) sent', /too long/.test(e1) && n1 === 0 && e2 === '' && n2 === 1, { e1, n1, e2, n2 });
  }
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 8 ? 1 : 0);
})().catch((e) => { console.log('FAIL threw ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
