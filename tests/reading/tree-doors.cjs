// The ways into the app that a tree of an expression is compared through (tests/reading/tree-oracle.cjs --door …, 2.2.1): the same trees, the same right
// values. Each door runs the app's own code (app.js, cas.js, it.js in a Node vm) and the app's own engines.
//   calc      the field → normalizeExpr, engineForm → the engine
//   textbook  the textbook input: the tree as MathLive writes it (LaTeX) → read-back.cjs, as the page's Bridge.readTeX → the field, as calc
//   tool      the f(x) of the tools: fxParse (it.js), JavaScript's numbers; log is log10 there (FX-G), so a bare log is not written
//   graph     a line of the graph: plotItems → the engine's plot, the value drawn at x = 1.7
//   table     the table of values: its f(x) → vtValue at x = 1.7
//   refs      a part worked out before, a line of the history, used as #n or ans: the line kept by the page's own code (its exact form or its decimal)
//   settings  the field with other settings (digits, base, notation, fraction, complex form): the value shown and #n stay the same
//   rpn       the same tree as the keys of RPN: each number, ENTER, each operation (rpnKey, rpnEnter), with some of the settings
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

// (fullInput: the versions between 2.2.0 and answer-text-221 have one; 2.2.0, asked beside this version with --old, and this version have none)
// (only the native side is the test's: what the page sends goes through all of its own Bridge.send, which reads an expression once more for a graph or a table)
const HOOK = `QalcNative.send = (t) => { const q = JSON.parse(t); native(q).then((r) => QalcBridge.receiveText(JSON.stringify(Object.assign({}, r || { ok: false, error: 'engine' }, { id: q.id })))); };
  let native = null;
  window.qa = { fresh: Bridge.fresh, way: (x) => { if (Bridge.READ) Bridge.READ.way = x; return !!Bridge.READ; }, core: QalcCore, fullInput: (QalcCore.answer && QalcCore.answer.fullInput) || ((input) => input), normalizeJa, connect: (f) => { native = f; }, refused: (t) => Bridge.refused(t), send: (cmd, p) => Bridge.send(cmd, p), ask: (cmd, p) => Bridge.ask(cmd, p), commit: (cmd, p) => Bridge.commit(cmd, p), refreshDefined, refine: (e, n, prec) => (typeof refineRefs === 'function' ? refineRefs(e, n, prec, (typeof clock === 'undefined' ? Date.now() : clock.now()) + 8000, 0) : null), normalizeExpr, engineForm, formatProblem, toDisplay, toInternal, plotItems, vtValue, engineOpts, histStore: typeof histStore === 'undefined' ? null : histStore, setInput, expandHistRefs, hasX, S, optsFor, plainerForms, resultText, undoneMessage, inputNotes: typeof inputNotes === 'undefined' ? null : inputNotes, settleUnc, settleLoss, refineRefs, lineRefs, insertText, casKind, keptValue: typeof keptValue === 'undefined' ? null : keptValue, memory: typeof memRecall === 'undefined' ? null : memRecall,
    defs: { refresh: refreshDefined, made: definitionMade, again: defineAgain, list: userDefs, vars: definedVars, temp: tempFuncs, expand: noteExpand, assign: typeof NOTE_ASSIGN !== 'undefined' ? NOTE_ASSIGN /* (2.2.0) */ : { exec: (s) => { const m = QalcCore.names.noteLine(s); return m && [s, m.name, m.body]; } }, refs: expandLineRefs, giac: withGiac },
    own: Bridge.formulaOf || null,
    rpn: typeof RPN === 'undefined' ? null : { RPN, key: rpnKey, enter: rpnEnter, shown: rpnShown, arg: rpnArg, type: (t) => { exprEl.value = t; }, idle: () => !keyTurn.busy(), work: (f) => { commit = f; } } };`; // (work: RPN gives its = to f)
// set: settings that the page starts with, beside the usual ones of a test ({ angle: 'deg' }); history: the lines kept
function pages(root, set, history) {
  const assets = path.join(root, 'app/assets'), one = (locale, numfmt) => pageVm(assets, locale, numfmt, 'en', history || [], HOOK, set ? { 'qalc.settings': Object.assign({ natural: false, auto_rates: false, angle: 'rad', numfmt }, set) } : {});
  return { dot: one('en-US', 'dot'), comma: one('de-DE', 'comma') };
}
function script(root, files, ctx) { vm.createContext(ctx); for (const f of files) if (f !== 'qalc-tex.js' || fs.existsSync(path.join(root, 'app/assets', f))) vm.runInContext(fs.readFileSync(path.join(root, 'app/assets', f), 'utf8'), ctx); return ctx; } // (the reader of LaTeX is in a script of its own since 2.3.1)
const says = (r) => ((r && r.messages) || []).map((m) => String(m.text)).join(' / ');

// (the page of a test has its settings, and more = { angle: 'deg' } goes to the engine beside them: what is written of a line is for that unit too, NG-172)
const atUnit = (P, more, f) => (P.core.value.inUnit ? P.core.value.inUnit((more && more.angle) || 'rad', f) : f());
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
    const L = w.shared.latex || (w.shared.latex = require('./read-back.cjs')(script(w.root, ['qalc-core.js', 'qalc-tex.js', 'mathview.js'], { window: {} }).window));
    try { e = L(tex); } catch (err) { return { refused: 'LaTeX: ' + (err && err.message) }; }
    const r = await calc.run(w, tree, w.page(tree).toDisplay(e), x);
    return r.sent ? Object.assign(r, { sent: e + '  →  ' + r.sent }) : r;
  }
};
const tool = {
  only: { fns: /^(?:(?:a|ar|arc)?(?:sin|cos|tan|sec|csc|cot)h?|ln|exp|sqrt|√|cbrt|∛|root|log10|log2|exp2|exp10|abs|floor|ceil|round|trunc|sgn|mod|rem|gcd|lcm|max|min|gamma|factorial|atan2)$/ },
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
      script(w.root, ['qalc-core.js'], c); // (Math is changed before it.js, which keeps Math.tan as it finds it)
      vm.runInContext("for (const f of ['sin', 'cos', 'tan']) { const g = Math[f]; Math[f] = (v) => { const r = g(v); if (Math.abs(v) > 1e5 || Math.abs(r) < 1e-9) lossy(); return r; }; }", c);
      script(w.root, ['it.js'], c);
      c.QIT.add('x', () => 0);
      c.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => c.now === comma, toInternal: (t) => c.now.toInternal(t), toDisplay: (t) => c.now.toDisplay(t), decSign: (t) => t });
      return c;
    })());
    IT.now = w.page(tree);
    let f; try { f = IT.QIT.h.fxParse(typed); } catch (e) { return { refused: String((e && (e.message || e.en || e.id)) || e).slice(0, 80) }; }
    w.shared.lossy = false;
    const v = f({ x: Number(X) });
    // (mod(x^46, 8): the last digit of x changes the answer in its fifth; the computer's numbers have no more)
    const u = f({ x: Number(X) * (1 + 3e-16) }); if (Number.isFinite(v) && Number.isFinite(u) && Math.abs(u - v) > 1e-10 * Math.max(Math.abs(v), 1e-9)) w.shared.lossy = true;
    return w.shared.lossy || !Number.isFinite(v) ? { got: null, sent: typed, word: typeof v === 'number' ? 'JavaScript: ' + v : 'no value' } : { got: v, sent: typed, word: '' };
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
    const no = P.refused('(' + f + ') where x = (' + X + ')'); if (no) return { refused: no }; // (the page asks again after a wait, and there is no clock here: it never ended)
    const v = await P.vtValue(f, X);
    return v.none || !Number.isFinite(v.num) ? { got: null, sent: f, word: v.slow ? 'time' : v.none ? 'no real value' : 'left as it is: ' + v.shown } : { got: v.num, sent: f, word: '' };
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
    if (s1.refused) return Object.assign({}, s1, { refused: s1.refused + ' (the line: ' + first + ')' });
    let e1 = null;
    w.E.event = (o) => { if (o.event === 'ans') e1 = o; };
    let id1 = null;
    w.shared.sent = (r) => { id1 = r && r.id; };
    const r1 = await P.send('calc', { expr: s1.expr, opts: P.engineOpts.shown(more || {}), store: true, timeout: 4000, max_chars: 4000 });
    if (!r1 || !r1.ok || !r1.result || (r1.messages || []).some((m) => m.type === 'error')) return { refused: 'no answer of the line ' + first };
    // (the line as = makes it, page/app/0100: its answer, and the exact form that comes after it)
    for (let i = 0; i < 40 && !(e1 && e1.id === id1); i++) await new Promise((yes) => setTimeout(yes, 5));
    const n = w.shared.n = (w.shared.n || 0) + 1, h = { n, expr: s1.expr, result: r1.result, approx: r1.approx, cmp: r1.comparison, base: 10, angle: (more && more.angle) || 'rad', msgs: [], t: 0, prec: 15 };
    if (e1 && e1.id === id1) P.setInput(h, e1.input, e1.value);
    P.histStore.set([h]);
    const now = P.normalizeJa(typed).replace(/#1/, '#' + n), no = field(P, now);
    if (no) return no;
    const rx = atUnit(P, more, () => P.expandHistRefs(P.normalizeExpr(now), n + 1));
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
// ---------------------------------------------------------------- the settings (--door settings): a tree has the same value whatever they are
// (each a change of the page's settings; the first word is the group: --set digits)
const SETS = [
  ['digits', { precision: 5 }], ['digits', { precision: 2 }], ['digits', { precision: 10 }], ['digits', { precision: 40 }], ['decimals', { max_decimals: 0 }], ['decimals', { max_decimals: 2 }], ['decimals', { max_decimals: 4 }],
  ['fraction', { fraction: 'decimal' }], ['fraction', { fraction: 'exact' }], ['fraction', { fraction: 'fraction' }], ['fraction', { fraction: 'combined' }], ['notation', { notation: 'sci' }], ['notation', { notation: 'eng' }], ['notation', { notation: 'pure' }], ['notation', { notation: 'none' }],
  ['base', { base: 16 }], ['base', { base: 2 }], ['base', { base: 8 }], ['base', { base: 12 }], ['approx', { approx: 'exact' }], ['approx', { approx: 'approx' }], ['form', { structuring: 'factorize' }], ['form', { structuring: 'expand' }], ['form', { grouping: false }],
  ['two', { precision: 5, notation: 'eng' }], ['two', { precision: 5, fraction: 'fraction' }], ['two', { max_decimals: 2, notation: 'sci' }], ['two', { max_decimals: 2, base: 16 }], ['two', { fraction: 'fraction', base: 16 }], ['two', { approx: 'exact', fraction: 'decimal' }], ['two', { precision: 5, base: 16 }],
  ['complex', { complex: 'rect' }], ['complex', { complex: 'exp' }], ['complex', { complex: 'polar' }], ['complex', { complex: 'cis' }], ['complex', { complex: 'polar', precision: 5 }], ['complex', { complex: 'exp', approx: 'approx' }]];
// the line that = makes of an answer (page/app/0100), with its exact form
async function lineOf(w, P, expr, opts, shown, refs) {
  let event = null, id = null;
  w.E.event = (o) => { if (o.event === 'ans') event = o; };
  w.shared.sent = (r) => { id = r && r.id; };
  // (as = does: the engine, a value made from approximate lines with its right digits, an answer that lost its digits worked out again)
  const r0 = await P.send('calc', { expr, opts, store: true, timeout: 4000, max_chars: 4000 }), r1 = P.settleUnc(r0, expr, shown || expr, refs || [], Number(opts.precision));
  const r = r1 && r1.ok && r1.result && !r1.timeout ? await P.settleLoss(r1, expr, opts, 4000) : r1;
  if (!r || !r.ok || !r.result || r.timeout || (r.messages || []).some((m) => m.type === 'error')) return { r };
  for (let i = 0; i < 40 && !(event && event.id === id); i++) await new Promise((yes) => setTimeout(yes, 5));
  const n = w.shared.n = (w.shared.n || 0) + 1, h = { n, expr, result: r.result, approx: r.approx, cmp: r.comparison, base: Number(opts.base), angle: opts.angle, msgs: [], t: 0, prec: opts.precision };
  if (event && event.id === id) P.setInput(h, event.input, event.value);
  return { r, h };
}
// a number as it is shown: { v, ulp } (ulp: one of its last digit), or null. Not a function of the app
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function shownNumber(text, comma, base) {
  let t = text.replace(/[\s\u202f\u2009\u00a0]/g, '').replace(/−/g, '-');
  t = comma ? t.replace(/\.(?=\d)/g, '').replace(',', '.') : t.replace(/,/g, '');
  if (base !== 10) {
    const m = /^(-?)(?:0x|0b|0d)?([\dA-FXE↊↋]+)(?:\.([\dA-FXE↊↋]+))?$/.exec(t.replace(base === 8 ? /^(-?)0o?/ : /^$/, '$1'));
    if (!m) return null;
    const dig = (c) => (base === 12 && /[XE↊↋AB]/.test(c) ? (/[X↊A]/.test(c) ? 10 : 11) : parseInt(c, 16)), all = Array.from(m[2] + (m[3] || '')).map(dig);
    if (all.some((d) => !(d < base))) return null;
    const ulp = Math.pow(base, -(m[3] || '').length);
    // (a whole negative number of base 2 is shown as its bits, −5 as 1111 1011; 251 is 0000 0000 1111 1011)
    if (base === 2 && !m[1] && !m[3] && m[2][0] === '1' && m[2].length % 8 === 0) return { v: all.reduce((a, d) => a * 2 + d, 0) - Math.pow(2, m[2].length), ulp };
    return { v: (m[1] ? -1 : 1) * all.reduce((a, d) => a * base + d, 0) * ulp, ulp };
  }
  t = t.replace(/[×·]10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (m, e) => 'E' + Array.from(e).map((c) => (c === '⁻' ? '-' : SUPS.indexOf(c))).join('')).replace(/^(-?)10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (m, g, e) => g + '1E' + Array.from(e).map((c) => (c === '⁻' ? '-' : SUPS.indexOf(c))).join(''));
  const d = /^(-?\d+(?:\.(\d+))?)(?:E([+-]?\d+))?$/.exec(t);
  return d ? { v: Number(t), ulp: Math.pow(10, Number(d[3] || 0) - (d[2] || '').length) } : null;
}
// (an answer as a person would type it again: without the groups of its digits)
const ungroup = (t, comma) => { t = t.replace(/[\u202f\u2009]/g, ''); return comma ? t.replace(/(\d)\.(?=\d{3})/g, '$1') : t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1'); };
// 5/2, 2 + 1/2 as they are shown, or null
function shownFraction(t, comma) {
  const m = /^(−?)(?:([\d., \u202f]+) \+ )?([\d., \u202f]+)\/([\d., \u202f]+)$/.exec(t), q = (y) => (y === undefined ? 0 : (shownNumber(y, comma, 10) || { v: NaN }).v);
  return m ? (m[1] ? -1 : 1) * (q(m[2]) + q(m[3]) / q(m[4])) : null;
}
const settings = {
  change(tree, rnd) {
    if (tree.k === 'anti' || tree.k === 'derivx' || free(tree, 'x')) return null;
    const i = process.argv.indexOf('--set'), only = i < 0 ? null : process.argv[i + 1], l = SETS.filter((x) => (only ? x[0] === only : tree.kind === 'complex' ? x[0] === 'complex' : x[0] !== 'complex'));
    tree.set = l[rnd(l.length)][1];
    return tree;
  },
  write,
  async run(w, tree, typed, x, more) {
    const P = w.page(tree), s = sent(P, typed), was = Object.assign({}, P.S);
    if (s.refused) return s;
    // (one tree at a time with a page: its settings are changed for this tree)
    while (P.busy) await P.busy;
    let free1; P.busy = new Promise((yes) => { free1 = yes; });
    try {
      Object.assign(P.S, tree.set, more || {});
      const { r, h } = await lineOf(w, P, s.expr, P.optsFor(s.expr));
      const set = JSON.stringify(tree.set).replace(/["{}]/g, ''), at = s.expr + '  [' + set + ']';
      // (what the page itself says of the answer, page/app/0100: "Could not calculate" in its place. With this setting and not with the usual ones: a failure)
      const undone = (q) => (!q || !q.ok || !q.result || q.timeout ? says(q) || (q && q.error) || 'no answer' : P.undoneMessage(q.result, q.messages, s.expr, q.asked)), no = h ? undone(r) : says(r) || 'no answer';
      if (no) {
        Object.assign(P.S, was, more || {});
        const usual = await P.send('calc', { expr: s.expr, opts: P.optsFor(s.expr), store: false, timeout: 4000, max_chars: 4000 });
        return undone(usual) || (r && r.timeout) ? { check: null, sent: at, word: String(no) } : { check: { gone: String(no) + ', and ' + usual.result + ' with the usual settings [' + set + ']' }, sent: at, word: '' };
      }
      P.plainerForms(r, s.expr);
      const text = P.resultText(r), comma = !!(tree.way && tree.way.comma), base = Number(P.S.base), forms = text.split(/(?:^| )([=≈]) /).slice(1), out = [];
      for (let i = 0; i < forms.length; i += 2) {
        const t = forms[i + 1].trim(), frac = base === 10 ? shownFraction(t, comma) : null, one = shownNumber(t, comma, base);
        if (frac !== null) { out.push({ sign: forms[i], t, v: [frac, 0], ulp: 0 }); continue; }
        if (one) { out.push({ sign: forms[i], t, v: [one.v, 0], ulp: one.ulp, point: comma && base !== 10 && /\./.test(t) }); continue; }
        // (√2 + 1, 2 × e^(iπ/3): worked out by the engine with its usual settings, as it is written)
        const back = await w.E.ask({ cmd: 'calc', expr: P.toInternal(ungroup(t, comma)), opts: Object.assign({}, OPTS, more), store: false, timeout: 4000 });
        out.push({ sign: forms[i], t, reply: back, ulp: -1 });
      }
      P.histStore.set([h]);
      const rx = atUnit(P, more, () => P.expandHistRefs('#' + h.n, h.n + 1)), ref = rx.error ? null : await w.E.ask({ cmd: 'calc', expr: rx.expr, opts: Object.assign({}, OPTS, more), store: false, timeout: 4000 });
      return { check: { forms: out, ref, refExpr: rx.expr || rx.error, digits: Number(P.S.precision), places: Number(P.S.max_decimals), base, text }, sent: at, word: says(r) };
    } finally { Object.assign(P.S, was); P.busy = null; free1(); }
  }
};
// ---------------------------------------------------------------- the keys of RPN (--door rpn)
const rpn = {
  only: { fns: /^(?:(?:a|ar|arc)?(?:sin|cos|tan|sec|csc|cot)h?|ln|exp|sqrt|√|cbrt|∛|root|log10|log2|exp2|exp10|abs|floor|ceil|round|trunc|sgn|mod|rem|gcd|lcm|max|min|gamma|factorial|atan2)$/ },
  needs: (tree) => !(function has(n) { return (n.k === 'fn' && n.a.length !== 1) || (n.k === 'num' && !/^[\d.]+$/.test(n.v)) || n.a.some(has); })(tree),
  change(tree, rnd) { const l = SETS.filter((x) => !['complex', 'base'].includes(x[0]) && !x[1].base && x[1].approx !== 'exact'); tree.set = l[rnd(l.length)][1]; return tree; },
  write,
  async run(w, tree) {
    const P = w.page(tree), R = P.rpn, comma = P === w.pages.comma, was = Object.assign({}, P.S), keys = [];
    while (P.busy) await P.busy;
    let free1; P.busy = new Promise((yes) => { free1 = yes; });
    try {
      Object.assign(P.S, tree.set);
      P.histStore.set([]); R.RPN.stack.length = 0; R.RPN.undo.length = 0;
      let why = '';
      R.work(async (typed) => { // (what = makes of the line, page/app/0100)
        const no = field(P, typed), top = (w.shared.n || 0) + 1, line = no ? '' : P.normalizeExpr(typed);
        if (!no && P.lineRefs(line).length) await P.refineRefs(line, top, Number(P.S.precision), Date.now() + 8000, 0); // (a line only shown rounded, 0.3 as 0: as it is)
        const rx = no ? { error: no.refused } : P.expandHistRefs(line, top);
        if (rx.error) { why = String(rx.error); return; }
        const { r, h } = await lineOf(w, P, rx.expr, P.optsFor(rx.expr), typed, rx.approx), bad = h ? P.undoneMessage(r.result, r.messages, rx.expr, r.asked) : says(r) || 'no answer';
        if (bad) { why = String(bad); return; }
        P.histStore.add(h);
      });
      const idle = async () => { for (let i = 0; i < 4000 && !R.idle(); i++) await new Promise((yes) => setTimeout(yes, 2)); };
      const key = async (label, o, n) => { keys.push(label); if (!R.key(label, o || {})) throw new Error('no key of RPN: ' + label); await idle(); return R.RPN.stack.length === n; };
      const num = async (t, n) => { t = comma ? t.replace('.', ',') : t; keys.push(t, 'ENTER'); R.type(t); await R.enter(); return R.RPN.stack.length === n; };
      const BIN = { add: '+', sub: '−', mul: '×', div: '÷', pow: 'xʸ' };
      const go = async (n, at) => { // (at: how many values are on the stack before)
        if (n.k === 'num') return num(n.v, at + 1);
        if (n.k === 'var') return num(X, at + 1);
        if (n.k === 'const') return num(n.v === 'pi' ? 'π' : 'e', at + 1);
        if (n.k === 'neg') return await go(n.a[0], at) && await num('−1', at + 2) && key('×', {}, at + 1);
        if (n.k === 'pow' && n.a[1].k === 'num' && n.a[1].v === '2') return await go(n.a[0], at) && key('x²', {}, at + 1);
        if (BIN[n.k]) return await go(n.a[0], at) && await go(n.a[1], at + 1) && key(BIN[n.k], {}, at + 1);
        if (n.k === 'fn') return await go(n.a[0], at) && key(n.f === 'sqrt' ? '√' : /^[a-z]/.test(n.n) ? n.n : n.f, /* (∛x: the key cbrt) */ n.f === 'sqrt' ? {} : { ins: (/^[a-z]/.test(n.n) ? n.n : n.f) + '()', back: 1 }, at + 1);
        throw new Error('no RPN of ' + n.k);
      };
      const done = await go(tree, 0), sent = keys.join(' ') + '  [' + JSON.stringify(tree.set).replace(/["{}]/g, '') + ']';
      if (!done) return { check: null, sent, word: why || 'a step without an answer' };
      const it = R.RPN.stack[0], text = R.shown(it), base = 10, forms = [], ap = /^≈ /.test(text), frac = shownFraction(text, comma), one = shownNumber(text.replace(/^≈ /, ''), comma, base);
      if (frac !== null) forms.push({ sign: '=', t: text, v: [frac, 0], ulp: 0 });
      else if (one) forms.push({ sign: ap ? '≈' : '=', t: text, v: [one.v, 0], ulp: one.ulp });
      else forms.push({ sign: '=', t: text, reply: await w.E.ask({ cmd: 'calc', expr: P.toInternal(ungroup(text.replace(/^≈ /, ''), comma)), opts: OPTS, store: false, timeout: 4000 }), ulp: -1 });
      const unc = [], arg = R.arg(it, unc), rx = /^#/.test(arg) ? P.expandHistRefs(arg, (w.shared.n || 0) + 1) : { expr: arg }, ref = rx.error ? null : await w.E.ask({ cmd: 'calc', expr: rx.expr, opts: OPTS, store: false, timeout: 4000 });
      return { check: { forms, ref, refExpr: rx.expr || rx.error, digits: Number(P.S.precision), places: Number(P.S.max_decimals), base, text }, sent, word: '' };
    } finally { Object.assign(P.S, was); P.busy = null; free1(); }
  }
};
const cas = (root) => script(root, ['qalc-core.js', 'cas.js'], { window: {} }).window.QCAS; // (the app's own way to Giac and back)
module.exports = { cas, DOORS: { calc, textbook, tool, graph, table, refs, giac, settings, rpn }, pages, says };
