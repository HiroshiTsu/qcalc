// S3 of handoff/plan/one-parser-221.md (2.2.1, D-133): the tree of an expression (core/src/node.ts) drawn (QMath.treeTeX, app/assets/mathview.js) and read back
// by the textbook input (QalcCore.texread.readTeX, core/src/texread.ts): the same tree. No text of an expression in between, and no engine.
//   TD01  trees made at random, every kind of node in every place of another
//   TD02  LaTeX as MathLive writes it, read
//   TD03  what is no expression is refused
// The trees are the same when their values are for every number: 2·(3·x) and (2·3)·x, exp(x) and e^x, log10(x) and log(x, 10), brackets around one thing.
// node --test tests/refactor/tree-draw-221.cjs; more trees: TREES=600000 SEED=2 node tests/refactor/tree-draw-221.cjs
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js']) vm.runInContext(T.read('app/assets', f), W);
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
const { QMath } = W, { readTeX } = W.QalcCore.texread;
const COUNT = Number(process.env.TREES || 20000), at = { a: -1, b: -1 };

// ---- one way to write a tree
const isNum = (n, t) => Array.isArray(n) && n[0] === 'num' && n[1] === t;
function same(n) {
  const S = same;
  // a product or a quotient: its factors, each up or down, and its sign
  const factors = (m, up, out) => {
    if (m.k === 'group' && m.x.length === 1) return factors(m.x[0], up, out);
    if (m.k === 'mul') { for (const c of m.x) factors(c, up, out); return out; }
    if (m.k === 'div') { factors(m.l, up, out); return factors(m.r, !up, out); }
    if (m.k === 'neg') { if (m.op === '−') out.minus = !out.minus; return factors(m.x, up, out); }
    const e = m.k === 'num' && /^([\d.]+)[eE]([+\-−]?)(\d+)$/.exec(m.text);
    if (e) { out.push([up, ['num', e[1]]], [up, ['pow', ['num', '10'], e[2] && e[2] !== '+' ? ['−', ['num', e[3]]] : ['num', e[3]]]]); return out; }
    out.push([up, S(m)]);
    return out;
  };
  switch (n.k) {
    case 'num': n = Object.assign({}, n, { text: n.text.replace(/ /g, '') }); return /^\d.*[eE]/.test(n.text) && !/^0x/i.test(n.text) ? ['·', factors(n, true, [])] : ['num', n.text];
    case 'name': return ['name', n.name];
    case 'text': case 'date': return [n.k, n.text];
    case 'hole': return ['hole'];
    case 'group': return n.x.length === 1 ? S(n.x[0]) : ['group', n.x.map(S)];
    case 'mul': case 'div': case 'neg': { const f = factors(n, true, []), e = f.length === 1 && f[0][0] ? f[0][1] : ['·', f]; return f.minus ? ['−', e] : e; }
    case 'add': {
      const out = [], bare = (m) => (m.k === 'group' && m.x.length === 1 ? bare(m.x[0]) : m);
      const strange = (m) => m.k === 'add' && m.x.some((c) => '±∓'.includes(c.sign) || strange(bare(c.v)));
      const go = (m, sign) => {
        m = bare(m);
        if (m.k === 'add' && (out.length === 0 || (!strange(m) && sign.length === 1 && '+−'.includes(sign)))) { m.x.forEach((c, i) => go(c.v, i || c.sign !== '+' ? (sign === '−' && c.sign !== '±' && c.sign !== '∓' ? (c.sign === '−' ? '+' : '−') : c.sign) : sign)); return; }
        const v = S(m);
        out.push(v[0] === '−' && '+−'.includes(sign) ? [sign === '−' ? '+' : '−', v[1]] : [sign, v]);
      };
      go(n, '+');
      return ['+', out];
    }
    case 'pow': { const b = S(n.base); return ['pow', b, S(n.exp)]; }
    case 'post': return [n.op, S(n.x)];
    case 'abs': case 'norm': return [n.k, S(n.x)];
    case 'matrix': { const r = n.rows.map((l) => l.map(S)); return ['matrix', r.length === 1 && r[0].length && r[0].every((m) => m[0] === 'matrix' && m[1].length === 1 && m[1][0].length === r[0][0][1][0].length) ? r[0].map((m) => m[1][0]) : r]; }
    case 'call': {
      const a = n.args.map(S), f = n.name;
      if (f === 'exp') return ['pow', ['name', 'e'], a[0]];
      if (f === 'log10') return ['log', [a[0], ['num', '10']]];
      if (f === 'log2') return ['log', [a[0], ['num', '2']]];
      if (f === 'sqrt' || f === 'cbrt') return ['root', [a[0], ['num', f === 'sqrt' ? '2' : '3']]];
      if (f === 'factorial') return ['!', a[0]];
      if (f === 'diff' && a.length === 4 && a[3][0] === 'hole') a.pop();
      if (f === 'diff' && a.length === 3 && isNum(a[2], '1')) a.pop();
      return [f.replace(/^asin$/, 'arcsin').replace(/^acos$/, 'arccos').replace(/^atan$/, 'arctan'), a];
    }
    case 'mod': case 'rem': case 'compare': case 'logic': return [n.op, S(n.l), S(n.r)];
    case 'to': case 'where': return [n.k, S(n.x), S(n.by)];
  }
  throw new Error(n.k);
}

// ---- trees at random
let seed = Number(process.env.SEED || 1) * 7919 + 13;
const rnd = (n) => { seed = Math.imul(seed ^ (seed >>> 15), 2246822519) + 1831565813 | 0; return (seed >>> 8) % n; }, pick = (l) => l[rnd(l.length)];
const N = (k, more) => Object.assign({ k }, at, more), num = (text) => N('num', { text }), name = (n, as) => N('name', { name: n, as: as || 'var' });
const VAR = ['x', 'y', 'n', 't', 'k'];
function tree(d) {
  const e = () => tree(d - 1);
  if (d <= 0) return pick([() => num(pick(['2', '3', '12', '0.5', '4.75', '2e3', '1.5e-2', '0xF', '0b101', '7', '1 000 000', '1 234.5', '0.583 333'])), () => name(pick(VAR)), () => name(pick(['π', 'e', 'i', '∞', 'α', 'km', 'x_1', 'foo'])), () => name(pick(['t', 'foo', 'g']), 'unknown'), () => (rnd(6) ? num(String(1 + rnd(99))) : N('hole'))])();
  const small = () => tree(rnd(2)), v = () => name(pick(VAR), pick(['var', 'unknown']));
  return pick([
    () => N('add', { x: Array.from({ length: 2 + rnd(2) }, (x, i) => ({ sign: i ? pick(['+', '−', '−', '±']) : '+', pct: false, v: e() })) }),
    () => N('mul', { how: '×', x: Array.from({ length: 2 + rnd(2) }, e) }), () => N('mul', { how: pick(['tight', 'space']), x: Array.from({ length: 2 + rnd(2) }, e) }),
    () => N('div', { op: pick(['/', '÷']), l: e(), r: e() }), () => { const op = pick(['mod', 'rem', '%']); return N(op === 'mod' ? 'mod' : 'rem', { op, l: e(), r: e() }); },
    () => N('neg', { op: pick(['−', '−', '+']), x: e() }), () => N('post', { op: pick(['!', '%', '°']), x: e() }), () => N('pow', { base: e(), exp: e() }), () => N('pow', { base: e(), exp: num('2') }),
    () => N('abs', { x: e() }), () => N('norm', { x: e() }), () => N('group', { x: [e()] }), () => N('matrix', { rows: rnd(2) ? [[e(), small()], [small(), small()]] : [[e(), small()]] }),
    () => N('call', { name: pick(['sin', 'cos', 'tan', 'ln', 'log', 'sqrt', 'cbrt', 'exp', 'log10', 'log2', 'floor', 'ceil', 'gamma', 'arcsin', 'asin', 'sinh', 'abs1', 'f', 're']), args: [e()], bare: !!rnd(2) }),
    () => N('call', { name: pick(['arcsin', 'arctan']), args: [e()], bare: false, inv: true }), () => N('call', { name: pick(['max', 'gcd', 'log', 'root', 'atan2', 'rem', 'mod']), args: [e(), e()], bare: false }),
    () => N('call', { name: pick(['sum', 'product']), args: [e(), small(), small(), v()], bare: false }), () => N('call', { name: 'integrate', args: rnd(2) ? [e(), small(), small(), v()] : [e(), v()], bare: false }),
    () => N('call', { name: 'diff', args: [e(), v()].concat(rnd(2) ? [num('2')] : [], []), bare: false }), () => N('call', { name: 'diff', args: [e(), v(), num(pick(['1', '3'])), small()], bare: false }),
    () => N('call', { name: 'limit', args: [e(), small(), v()].concat(rnd(3) ? [] : [pick([num('1'), N('neg', { op: '−', x: num('1') })])]), bare: false }),
    () => N('compare', { op: pick(['=', '<', '≥', '≠']), l: e(), r: e() }), () => N('logic', { op: pick(['and', 'or']), l: e(), r: e() }), e, e
  ])();
}
const said = (n) => JSON.stringify(same(n));
function check(n) {
  const r = QMath.treeTeX(n, { unk: true });
  if (!r) return 'not drawn';
  let back;
  try { back = readTeX(r.tex); } catch (e) { return r.tex + '  ' + e.message; }
  const a = said(n), b = said(back);
  return a === b ? null : r.tex + '\n  ' + a + '\n  ' + b;
}
const kids = (n) => (n.k === 'add' ? n.x.map((c) => c.v) : [].concat(n.x || [], n.l || [], n.r || [], n.base || [], n.exp || [], n.args || [], n.by || [], n.rows ? n.rows.flat() : []));
const size = (n) => 1 + kids(n).reduce((s, c) => s + size(c), 0);
// a smaller tree that is wrong too: a part of it, or a part in the place of the part around it
function least(n) {
  for (let again = true; again;) {
    again = false;
    const put = (m, f) => { const o = f(m); if (o !== m) return o; if (m.k === 'add') return Object.assign({}, m, { x: m.x.map((c) => Object.assign({}, c, { v: put(c.v, f) })) }); const c = Object.assign({}, m); for (const k of ['l', 'r', 'base', 'exp', 'by']) if (m[k]) c[k] = put(m[k], f); if (m.args) c.args = m.args.map((x) => put(x, f)); if (Array.isArray(m.x)) c.x = m.x.map((x) => put(x, f)); else if (m.x) c.x = put(m.x, f); if (m.rows) c.rows = m.rows.map((l) => l.map((x) => put(x, f))); return c; };
    const all = []; (function go(m) { all.push(m); kids(m).forEach(go); })(n);
    for (const m of all) for (const c of [num('5'), name('x')].concat(kids(m))) { if (size(c) >= size(m)) continue; const s = put(n, (y) => (y === m ? c : y)); let bad; try { bad = check(s); } catch (e) { continue; } if (bad) { n = s; again = true; break; } }
  }
  return n;
}
test('TD01 ' + COUNT + ' trees drawn and read back', () => {
  let made = 0;
  const wrong = new Map();
  for (; made < COUNT; made++) {
    const n = tree(1 + rnd(4)), bad = check(n);
    if (bad) { const l = least(n), k = check(l); if (!wrong.has(k)) wrong.set(k, l); if (wrong.size > 11) break; }
    else if (made % 50 === 0) katex.renderToString(QMath.treeTeX(n).tex, { throwOnError: true, strict: 'ignore' });
  }
  assert.equal(wrong.size, 0, made + ' trees\n' + Array.from(wrong.keys()).join('\n'));
});
const all = (list) => { for (const [t, want] of list) assert.equal(said(readTeX(t)), said(readTeX(want)), t); };
test('TD02 as MathLive writes it, and as it means with every bracket', () => {
  all([['\\frac14+\\sqrt23', '\\frac{1}{4}+\\sqrt{2}\\cdot3'], ['\\frac14^2', '\\left(\\frac{1}{4}\\right)^{2}'], ['x^23', 'x^{2}\\cdot3'], ['1{,}5+2', '1.5+2'], ['2^{-x}y', '\\left(2^{-x}\\right)y']]);
  // (a function without brackets takes the factors after it, up to the next function; a sign)
  all([['\\sin x\\cos x', '\\sin(x)\\cos(x)'], ['\\ln\\sin x', '\\ln(\\sin(x))'], ['\\sin 2x+1', '\\sin(2x)+1'], ['\\sin\\frac{x}{2}\\cos\\frac{x}{2}', '\\sin(\\frac{x}{2})\\cos(\\frac{x}{2})'], ['\\sin -x', '\\sin(-x)'], ['\\sin^2x', '\\sin(x)^2'], ['\\sin^{-1}x', '\\arcsin(x)'],
    ['\\sin^2(x)^3', '\\left(\\sin(x)^2\\right)^3'], ['\\sin(x)^{-1}', '\\left(\\sin(x)\\right)^{-1}'], ['\\log_2 8', '\\log_{2}(8)'], ['\\log_{3}(9)', '\\log(9,3)'], ['\\operatorname{gamma}(5)!', '\\left(\\operatorname{gamma}(5)\\right)!'], ['\\mathrm{erf}(2)', '\\operatorname{erf}(2)'], ['\\ln|x|', '\\ln(\\left|x\\right|)']]);
  // (the divisor of ÷ goes up to a space or a sign; ×, ÷ and the remainders from the left)
  all([['7\\div2\\pi', '7\\div(2\\pi)'], ['7\\div2\\,\\pi', '(7\\div2)\\pi'], ['7\\div-2x', '7\\div(-(2x))'], ['8\\div4\\div2', '(8\\div4)\\div2'], ['7\\bmod4\\times2', '(7\\bmod4)\\times2'], ['5\\mathbin{\\%}3x', '5\\mathbin{\\%}(3x)'], ['5\\%x', '(5\\%)x'], ['3!^2', '(3!)^2'], ['-x^2', '-(x^2)'], ['-5\\bmod3', '(-5)\\bmod3']]);
  // (∫ up to its d x, also right after a letter; one ∫ in another)
  all([['\\int_0^1xdx', '\\int_{0}^{1}x\\,\\mathrm{d}x'], ['\\int_0^1\\int_0^2xydxdy', '\\int_{0}^{1}(\\int_{0}^{2}(xy)\\,\\mathrm{d}x)\\,\\mathrm{d}y'], ['\\int_0^1dx', '\\int_{0}^{1}1\\,\\mathrm{d}x'], ['\\int_0^1x^2dx+1', '(\\int_{0}^{1}(x^{2})\\,\\mathrm{d}x)+1'], ['\\int xdx', '\\int (x)\\differentialD x']]);
  all([['\\sum_{n=1}^{3}n\\sin x', '\\sum_{n=1}^{3}(n\\sin(x))'], ['\\sum_{n=1}^3n+1', '(\\sum_{n=1}^{3}n)+1'], ['\\prod_{k=1}^{3}k\\times2', '(\\prod_{k=1}^{3}k)\\times2'], ['\\lim_{x\\to0^{+}}\\frac1x', '\\lim_{x\\rightarrow 0^+}\\frac{1}{x}'], ['\\frac{d}{dx}x^2', '\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^2)'], ['\\frac{d^2}{dx^2}x^3', '\\frac{\\mathrm{d}^{2}}{\\mathrm{d}x^{2}}(x^3)']]);
  // (three numbers with − are a date only with two digits for the month and the day; 0xF · e is not 0xFe)
  assert.equal(readTeX('2026-12-23').k, 'date'); assert.equal(readTeX('4878 - 7 - 2').k, 'add'); assert.equal(readTeX('4878-07-02+1').k, 'add'); assert.equal(readTeX('2026-13-23').k, 'add');
  assert.equal(said(readTeX('\\mathrm{0xF}\\,e')), said(N('mul', { how: 'tight', x: [num('0xF'), name('e')] }))); assert.equal(said(readTeX('\\mathrm{0xF e}')), said(num('0xFe')));
  assert.equal(readTeX('p(2)').k, 'mul'); assert.equal(readTeX('p(2)', (l) => l === 'p').k, 'call'); assert.equal(readTeX('5\\bmod\\left(7\\right)').k, 'mod');
});
test('TD03 no expression', () => {
  for (const t of ['\\', '\\frac{1}', '(2', '2)', '\\left(2', '\\sin', '\\sum_{k}^{3}k', '\\sum_{k=1}k', '\\int_0 x dx', '\\int x', '\\lim_{x}x', '^2', '\\foo', '2+\\left.x^2\\right|_{x=3}', '\\left.x^2\\right|_{x=3}+1', '\\left.x\\right|_{3}', '\\begin{bmatrix}1', '\\begin{foo}1\\end{foo}', '1\\right)', '\\sin_2(x)', '|x']) { let e = null; try { e = JSON.stringify(readTeX(t)); } catch (x) { continue; } assert.fail(t + ' read ' + e); }
  for (const t of ['2+', '\\frac{1}{}', 'x^{}', '\\sqrt{\\placeholder{}}', '\\square+1']) assert.ok(JSON.stringify(readTeX(t)).includes('"hole"'), t);
});
module.exports = { same, readTeX, QMath };
