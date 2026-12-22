// The ways into the app that a tree of an expression is compared through (tests/reading/tree-oracle.cjs --door …, 2.2.1): the same trees, the same right
// values. Each door runs the app's own code (app.js, cas.js, it.js, mltex.js in a Node vm) and the app's own engines.
//   calc      the field → normalizeExpr, engineForm → the engine
//   textbook  the textbook input: the tree as MathLive writes it (LaTeX) → QalcLatex.toExpr, tidy → the field, as calc
//   tool      the f(x) of the tools: fxParse (it.js), JavaScript's numbers; log is log10 there (FX-G), so a bare log is not written
//   graph     a line of the graph: plotItems → the engine's plot, the value drawn at x = 1.7
//   table     the table of values: its f(x) → vtValue at x = 1.7
//   refs      a part worked out before, a line of the history, used as #n or ans: the line kept by the page's own code (its exact form or its decimal)
//   giac      what Giac is asked: engineForm → QCAS.toGiac → the app's Giac, evalf
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { pageVm } = require('../lib/page-vm.cjs');
const { Engine, OPTS } = require('./engine.cjs');
const { write, free, Undecided } = require('./tree-write.cjs');
const { texOf } = require('./tree-latex.cjs');
const X = '1.7';

// (only the native side is the test's: what the page sends goes through all of its own Bridge.send, which reads an expression once more for a graph or a table)
const HOOK = `QalcNative.send = (t) => { const q = JSON.parse(t); native(q).then((r) => QalcBridge.receiveText(JSON.stringify(Object.assign({}, r || { ok: false, error: 'engine' }, { id: q.id })))); };
  let native = null;
  window.qa = { normalizeJa, connect: (f) => { native = f; }, send: (cmd, p) => Bridge.send(cmd, p), normalizeExpr, engineForm, formatProblem, toDisplay, toInternal, plotItems, vtValue, engineOpts, histStore, setInput, expandHistRefs, hasX };`;
function pages(root) {
  const assets = path.join(root, 'app/assets');
  return { dot: pageVm(assets, 'en-US', 'dot', 'en', [], HOOK, {}), comma: pageVm(assets, 'de-DE', 'comma', 'en', [], HOOK, {}) };
}
function script(root, files, ctx) { vm.createContext(ctx); for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, 'app/assets', f), 'utf8'), ctx); return ctx; }
const says = (r) => ((r && r.messages) || []).map((m) => String(m.text)).join(' / ');

// what a field of the app says to a text before anything is worked out
function field(P, typed) {
  const stop = P.formatProblem(typed);
  return stop ? { refused: String(stop) } : null;
}
const TREE = require('./read-tree.cjs'); // (READ=tree: the new way, plan/one-parser-221)
function sent(P, typed) {
  typed = P.normalizeJa(typed); // (the field itself writes ［４ ６］ as [4 6] as it is typed)
  const no = field(P, typed);
  if (no) return no;
  if (TREE.on) return TREE.read(P, typed);
  const r = P.engineForm(P.normalizeExpr(typed));
  return r.error ? { refused: String(r.error) } : { expr: r.expr };
}

// A door: { needs: which trees go through it, change: what is done to a tree first, write: the text typed, run: (w, tree, typed, x) → { refused } |
// { reply, sent } (an answer of the engine) | { got, sent, word } (a number), eps }
const calc = {
  write,
  async run(w, tree, typed, x, more) {
    const s = sent(w.page(tree), typed);
    return s.refused ? s : { reply: await (TREE.on ? (c, q) => w.E.ask(Object.assign({ cmd: c }, q)) : w.page(tree).send)('calc', { expr: s.expr + (x ? ' where x = ' + X : ''), opts: more ? Object.assign({}, OPTS, more) : OPTS, store: false, timeout: 4000, max_chars: 4000 }), sent: s.expr };
  }
};
const textbook = {
  write: (tree) => texOf(tree),
  oneWay: true, // (the LaTeX has its bars as \left| \right|)
  async run(w, tree, tex, x) {
    let e;
    const L = w.shared.latex || (w.shared.latex = script(w.root, ['qalc-core.js', 'mathview.js', 'mltex.js'], { window: {} }).window.QalcLatex);
    try { e = L.toExpr(tex).expr; } catch (err) { return { refused: 'LaTeX: ' + (err && err.message) }; }
    const r = await calc.run(w, tree, w.page(tree).toDisplay(L.tidy(e)), x);
    return r.sent ? Object.assign(r, { sent: L.tidy(e) + '  →  ' + r.sent }) : r;
  }
};
const tool = {
  only: { fns: /^(?:sin|cos|tan|ln|exp|sqrt|√|tanh|sinh|cosh|log10|log2|exp2|exp10|abs|asin|acos|atan|floor|ceil)$/ },
  needs: (tree) => free(tree, 'x'),
  enough: 0.6, // (it refuses x⋅x, ℯ, x⁻¹, lnx: said, no wrong value)
  write(tree) { const t = write(tree); if (/log(?![\d₀-₉])/.test(t)) throw new Undecided(); return t; },
  eps: 1e-6,
  async run(w, tree, typed) {
    const IT = w.shared.it || (w.shared.it = (() => {
      const P = w.pages.dot, comma = w.pages.comma, c = { document: { createElement: () => ({}), head: { append() { } } } };
      c.window = c;
      c.lossy = () => { w.shared.lossy = true; };
      c.now = P;
      script(w.root, ['qalc-core.js', 'it.js'], c);
      vm.runInContext("for (const f of ['sin', 'cos', 'tan']) { const g = Math[f]; Math[f] = (v) => { const r = g(v); if (Math.abs(v) > 1e5 || Math.abs(r) < 1e-9) lossy(); return r; }; }", c);
      c.QIT.add('x', () => 0);
      c.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => c.now === comma, toInternal: (t) => c.now.toInternal(t), toDisplay: (t) => c.now.toDisplay(t), decSign: (t) => t });
      return c;
    })());
    IT.now = w.page(tree);
    let f; try { f = IT.QIT.h.fxParse(typed); } catch (e) { return { refused: String((e && (e.message || e.en || e.id)) || e).slice(0, 80) }; }
    w.shared.lossy = false;
    const v = f({ x: Number(X) });
    return w.shared.lossy || !Number.isFinite(v) ? { got: null, sent: typed, word: 'JavaScript: ' + v } : { got: v, sent: typed, word: '' };
  }
};
const graph = {
  needs: (tree) => free(tree, 'x'),
  write,
  async run(w, tree, typed) {
    const P = w.page(tree), items = P.plotItems(typed, 6).filter((q) => q.kind === 'fx');
    if (items.length !== 1) return { refused: 'a graph of ' + items.length + ' functions' };
    const r = await P.send('plot', { exprs: [items[0].f], min: X, max: '2.7', steps: 10, var: 'x', opts: P.engineOpts.shown(), timeout: 4000 });
    const s = r && r.ok && r.series && r.series[0], i = s ? s.x.findIndex((v) => Math.abs(v - Number(X)) < 1e-12) : -1, y = i < 0 ? null : s.y[i];
    return typeof y === 'number' ? { got: y, sent: items[0].f, word: says(r) } : { got: null, sent: items[0].f, word: says(r) || 'no point' };
  }
};
const table = {
  needs: (tree) => free(tree, 'x'),
  write,
  async run(w, tree, typed) {
    const P = w.page(tree), f = P.normalizeExpr(typed);
    if (!f || /[[\]=<>≤≥≠]/.test(f) || !P.hasX(f)) return { refused: 'Enter a function of x' };
    const v = await P.vtValue(f, X);
    return v.none ? { got: null, sent: f, word: v.slow ? 'time' : 'no real value' } : { got: v.num, sent: f, word: '' };
  }
};
const refs = {
  // (a part of the tree that has a value of its own, worked out first)
  change(tree, rnd) {
    const at = [];
    (function walk(n, up, i) { if (up && !['num', 'var', 'const'].includes(n.k) && !['x', 'k', 'n', 't', 'y'].some((v) => free(n, v))) at.push([up, i]); n.a.forEach((c, j) => walk(c, n, j)); })(tree, null, 0);
    if (!at.length || tree.k === 'anti' || tree.k === 'derivx') return null;
    const [up, i] = at[rnd(at.length)];
    up.a[i] = { k: 'ref', a: [up.a[i]], how: rnd(2) ? '#1' : 'ans', s: [0, 0, 0, 0, 0] };
    return tree;
  },
  write,
  eps: 1e-9,
  async run(w, tree, typed, x, more) {
    const P = w.page(tree), line = [];
    (function walk(n) { if (n.k === 'ref') line.push(n); n.a.forEach(walk); })(tree);
    if (line.length !== 1) return { refused: 'no line' };
    let first; try { first = write(Object.assign({}, line[0].a[0], { way: Object.assign({}, tree.way, { wide: false }) })); } catch (e) { return { refused: 'the line cannot be written' }; }
    const s1 = sent(P, first);
    if (s1.refused) return s1;
    let e1 = null;
    w.E.event = (o) => { if (o.event === 'ans') e1 = o; };
    let id1 = null;
    w.shared.sent = (r) => { id1 = r && r.id; };
    const r1 = await P.send('calc', { expr: s1.expr, opts: P.engineOpts.shown(more || {}), store: true, timeout: 4000, max_chars: 4000 });
    if (!r1 || !r1.ok || !r1.result || (r1.messages || []).some((m) => m.type === 'error')) return { refused: 'the line has no answer' };
    // (the line as = makes it, page/app/0100: its answer, and the exact form that comes after it)
    for (let i = 0; i < 40 && !(e1 && e1.id === id1); i++) await new Promise((yes) => setTimeout(yes, 5));
    const n = w.shared.n = (w.shared.n || 0) + 1, h = { n, expr: s1.expr, result: r1.result, approx: r1.approx, cmp: r1.comparison, base: 10, angle: (more && more.angle) || 'rad', msgs: [], t: 0, prec: 15 };
    if (e1 && e1.id === id1) P.setInput(h, e1.input);
    P.histStore.set([h]);
    const now = typed.replace(/[#＃][1１]/, '#' + n), no = field(P, now);
    if (no) return no;
    const rx = P.expandHistRefs(P.normalizeExpr(now), n + 1);
    if (rx.error) return { refused: String(rx.error) };
    return { reply: await P.send('calc', { expr: rx.expr + (x ? ' where x = ' + X : ''), opts: Object.assign({}, OPTS, more), store: false, timeout: 4000, max_chars: 4000 }), sent: rx.expr, line: first + ' = ' + r1.result, loose: /±/.test(rx.expr) || (r1.approx && !(h.input && !/^[−-]?[\d.]+(?:E[−-]?\d+)?$/.test(h.input))) };
  }
};
const giac = {
  write,
  enough: 0.4, // (%, mod, rem and many functions are not asked of Giac)
  async run(w, tree, typed, x) {
    const P = w.page(tree), s = sent(P, typed);
    if (s.refused) return s;
    const Q = w.shared.cas || (w.shared.cas = script(w.root, ['qalc-core.js', 'cas.js'], { window: {} }).window.QCAS), g = Q.toGiac(s.expr);
    if (!g) return { refused: 'not asked of Giac' };
    if (!w.G) { w.G = new Engine({ EXE: path.join(w.root, 'app/jniLibs/arm64-v8a/libgiacengine.so'), QEMU: w.at.QEMU }); await w.G.send({ cmd: 'init' }); }
    const r = await w.G.ask({ cmd: 'eval', expr: 'evalf(' + (x ? 'subst(' + g + ',x=17/10)' : g) + ',40)', timeout: 4000 }), t = r && r.ok ? String(r.result).trim() : '';
    return /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t) ? { got: Number(t), sent: g, word: '' } : { got: null, sent: g, word: 'Giac: ' + (t || (r && (r.error || r.code)) || '').slice(0, 60) };
  },
  eps: 1e-9
};
module.exports = { DOORS: { calc, textbook, tool, graph, table, refs, giac }, pages, says };
