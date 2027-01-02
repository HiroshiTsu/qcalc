// S3 of handoff/plan/one-parser-221.md (2.2.1, D-133): the tree of an expression (core/src/tree.ts) drawn (QMath.treeTeX, app/assets/mathview.js) and read back
// by the textbook input (QalcCore.texread.readTeX, core/src/texread.ts): the same tree. No text of an expression in between, and no engine.
//   TD01  trees made at random, every kind of node in every place of another
//   TD02  LaTeX as MathLive writes it, read
//   TD03  what is no expression is refused
//   TD04  texts made at random, as typed: read, drawn, read back, written for the field, read again: the same tree; and the text for the engine read again
//   TD05  the same for every reading decided (tests/reading/decided.cjs)
//   TD06  letter by letter against the old way: nothing drawn before is lost; where the drawing is the same, so are the words for a screen reader (whatever the
//         language: they are made from the same parts), the places of ◀ ▶, ⌫ and the caret at every place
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
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(T.read('app/assets', f), W);
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
const { QMath } = W, { readTeX } = W.QalcCore.texread, { write, typed } = W.QalcCore, { parse } = W.QalcCore.tree;
const COUNT = Number(process.env.TREES || 20000), at = { a: -1, b: -1 };

// ---- one way to write a tree
const isNum = (n, t) => Array.isArray(n) && n[0] === 'num' && n[1] === t;
const bare = (m) => (m.k === 'group' ? bare(m.x) : m);
function same(n) {
  const S = same;
  // a product or a quotient: its factors, each up or down, and its sign
  const factors = (m, up, out) => {
    if (m.k === 'group') return factors(m.x, up, out);
    if (m.k === 'prod' && m.x.every((q) => !q.op || q.op === '×' || q.op === '/')) { for (const q of m.x) factors(q.v, q.op === '/' ? !up : up, out); return out; }
    if (m.k === 'prod' && m.x.length > 2) { // (what is after the last remainder: factors of all before it)
      let k = m.x.length - 1;
      while (m.x[k].op === '×' || m.x[k].op === '/') k--;
      if (k < m.x.length - 1) { factors(Object.assign({}, m, { x: m.x.slice(0, k + 1) }), up, out); for (const q of m.x.slice(k + 1)) factors(q.v, q.op === '/' ? !up : up, out); return out; }
    }
    if (m.k === 'neg') { out.minus = !out.minus; return factors(m.x, up, out); }
    const e = m.k === 'num' && /^([\d.]+)[eE]([+\-−]?)(\d+)$/.exec(m.text);
    if (e) { out.push([up, ['num', e[1]]], [up, ['pow', ['num', '10'], e[2] && e[2] !== '+' ? ['−', ['num', e[3]]] : ['num', e[3]]]]); return out; }
    out.push([up, m.k === 'prod' ? remainder(m) : S(m)]);
    return out;
  };
  const one = (l) => l.length === 1 ? S(l[0].v) : S({ k: 'prod', side: false, x: [{ op: '', v: l[0].v }].concat(l.slice(1)) });
  const remainder = (m) => { const q = m.x[m.x.length - 1]; return [q.op, one(m.x.slice(0, -1)), S(q.v)]; };
  switch (n.k) {
    case 'num': return /^\d.*[eE]/.test(n.text) && !/^0x/i.test(n.text) ? ['·', factors(n, true, [])] : ['num', n.text.replace(/ /g, '')];
    case 'name': return ['name', n.name === 'pi' ? 'π' : n.name === 'alpha' ? 'α' : n.name];
    case 'text': case 'date': case 'time': return [n.k, n.text.replace(/["']/g, '')];
    case 'hole': return ['hole'];
    case 'group': return S(n.x);
    case 'list': return ['list', n.x.map(S)];
    case 'prod': case 'neg': { const f = factors(n, true, []), e = f.length === 1 && f[0][0] ? f[0][1] : ['·', f]; return f.minus ? ['−', e] : e; }
    case 'sum': {
      // (a percentage is of all that is before it: the terms stay as they are, but for a sum that comes first)
      const pc = (v) => { v = bare(v); return v.k === 'neg' ? pc(v.x) : v.k === 'sum' ? v.x.some((t) => pc(t.v)) : v.k === 'post' && '%‰'.includes(v.op); };
      const out = [], go = (m, minus) => { m = bare(m); if (m.k === 'neg') return go(m.x, !minus); if (m.k === 'sum') return m.x.forEach((t) => go(t.v, minus !== (t.sign === '−'))); const v = S(m); out.push(v[0] === '−' ? [!minus, v[1]] : [minus, v]); };
      if (!n.x.some((t) => pc(t.v))) { go(n, false); return ['+', out]; }
      const terms = (m) => { const f = bare(m.x[0].v), l = m.x[0].sign === '+' && f.k === 'sum' ? terms(f) : [[m.x[0].sign, S(m.x[0].v)]]; return l.concat(m.x.slice(1).map((t) => [t.sign, S(t.v)])); };
      const l = terms(n);
      if (l[0][0] === '−') l[0] = l[0][1][0] === '−' ? ['+', l[0][1][1]] : ['+', ['−', l[0][1]]];
      return ['%+', l];
    }
    case 'pow': return ['pow', S(n.base), S(n.exp)];
    case 'post': return [n.op, S(n.x)];
    case 'matrix': { const r = n.rows.map((l) => l.map(S)); return ['matrix', r.length === 1 && r[0].length && r[0].every((m) => m[0] === 'matrix' && m[1].length === 1 && m[1][0].length === r[0][0][1][0].length) ? r[0].map((m) => m[1][0]) : r]; }
    case 'call': {
      const a = write.ordered(n.name, n.args, n.sure).map(S), f = (n.inverse ? 'arc' : '') + n.name;
      if (f === 'exp') return ['pow', ['name', 'e'], a[0]];
      if (/^(?:mod|rem)$/.test(f) && a.length === 2) return [f, a[0], a[1]];
      if (f === 'log10') return ['log', [a[0], ['num', '10']]];
      if (f === 'log2') return ['log', [a[0], ['num', '2']]];
      if (n.base !== undefined) return ['log', [a[0], [/\d/.test(n.base) ? 'num' : 'name', n.base]]];
      if (f === 'sqrt' || f === 'cbrt' || f === 'root4') return ['root', [a[0], ['num', { sqrt: '2', cbrt: '3', root4: '4' }[f]]]];
      if (f === 'factorial') return ['!', a[0]];
      if (f === 'integrate' && a.length === 1) return [f, [a[0], ['name', 'x']]];
      if (f === 'integrate' && a[1] && a[1][1] === 'undefined') return [f, [a[0], a[3] || ['name', 'x']]];
      if ((f === 'integrate' || f === 'sum' || f === 'product') && a.length === 3) return [f, a.concat([['name', 'x']])];
      if ((f === 'limit' && a.length === 2) || (f === 'diff' && a.length === 1)) return [f, a.concat([['name', 'x']])];
      if (f === 'diff' && a.length === 4 && a[3][0] === 'hole') a.pop();
      if (f === 'diff' && a.length === 3 && isNum(a[2], '1')) a.pop();
      return [f.replace(/^asin$/, 'arcsin').replace(/^acos$/, 'arccos').replace(/^atan$/, 'arctan'), a];
    }
    case 'rel': return [n.op, S(n.l), S(n.r)];
    // (5 ± 5‰ is one operation in both readers since NG-511: the trees made here have the ‰ apart; brackets: core/test/spread.test.ts)
    case 'range': { const r = S(n.r); return n.op === '±' && /^[%‰‱]$/.test(r[0]) ? ['±' + r[0], S(n.l), r[1]] : [n.op, S(n.l), r]; }
    case 'bits': return [n.op, S(n.l), S(n.r)];
    case 'not': return ['not', S(n.x)];
    case 'logic': return [n.op, n.x.map(S)];
    case 'to': return ['to', S(n.x), n.to];
    case 'where': return ['where', S(n.x), n.by.map(S)];
    case 'define': return ['=', n.head.replace(/\s*:?=$/, ''), S(n.x)];
  }
  throw new Error(n.k);
}

// ---- trees at random
let seed = Number(process.env.SEED || 1) * 7919 + 13;
const rnd = (n) => { seed = Math.imul(seed ^ (seed >>> 15), 2246822519) + 1831565813 | 0; return (seed >>> 8) % n; }, pick = (l) => l[rnd(l.length)];
const N = (k, more) => Object.assign({ k }, at, more), num = (text) => N('num', { text }), name = (n, as) => N('name', { name: n, as: as || (/^(?:π|e|i|∞)$/.test(n) ? 'const' : 'word') });
const VAR = ['x', 'y', 'n', 't', 'k'], few = (f, n) => Array.from({ length: n }, f), row = (l, op, typed) => l.map((v, i) => Object.assign({ op: i ? op : '', v }, i && typed ? { typed } : {}));
function tree(d) {
  const e = () => tree(d - 1);
  if (d <= 0) return pick([() => num(pick(['2', '3', '12', '0.5', '4.75', '2e3', '1.5e-2', '0xF', '0b101', '7', '1000000', '1234.5'])), () => name(pick(VAR)), () => name(pick(['π', 'e', 'i', '∞', 'α', 'km', 'x_1', 'foo'])), () => name(pick(['t', 'foo', 'g']), 'unknown'), () => (rnd(6) ? num(String(1 + rnd(99))) : N('hole'))])();
  const small = () => tree(rnd(2)), v = () => name(pick(VAR), pick(['word', 'unknown']));
  return pick([
    () => N('sum', { x: few((x, i) => ({ sign: i ? pick(['+', '−', '−']) : pick(['+', '+', '−']), v: e() }), 2 + rnd(2)) }),
    () => N('prod', { side: false, x: row(few(e, 2 + rnd(2)), '×') }), () => N('prod', { side: true, x: row(few(e, 2 + rnd(2)), '×') }), () => N('prod', { side: false, x: row([e(), e()], '/') }), () => N('prod', { side: false, x: row([e(), e()], '/', '÷') }),
    () => N('prod', { side: false, x: row(few(e, 3), '×').map((q, i) => (i ? pick([q, { op: '/', v: q.v }, { op: '/', v: q.v, typed: '÷' }, { op: 'mod', v: q.v }]) : q)) }),
    () => N('prod', { side: false, x: row([e(), e()], pick(['mod', 'rem', 'dot'])) }), () => N('prod', { side: false, x: row([e(), e()], 'rem', '%') }), () => N('range', { op: '±', l: e(), r: e() }),
    () => N('neg', { x: e() }), () => Object.assign({}, e(), { plus: true }), () => N('post', { op: pick(['!', '!!', '%', '°', '‰', '′']), x: e() }), () => N('pow', { base: e(), exp: e() }), () => N('pow', { base: e(), exp: num('2') }),
    () => N('call', { name: 'abs', args: [e()], bare: false }), () => N('call', { name: 'norm', args: [e()], bare: false }), () => N('group', { x: e() }), () => N('list', { x: [e(), small()] }), () => N('matrix', { rows: rnd(2) ? [[e(), small()], [small(), small()]] : [[e(), small()]] }),
    () => N('call', { name: pick(['sin', 'cos', 'tan', 'ln', 'log', 'sqrt', 'cbrt', 'exp', 'log10', 'log2', 'floor', 'ceil', 'gamma', 'arcsin', 'asin', 'sinh', 're']), args: [e()], bare: !!rnd(2) }), () => N('call', { name: 'log', args: [e()], bare: false, base: pick(['2', '3', '10']) }),
    () => N('call', { name: pick(['sin', 'tan']), args: [e()], bare: false, inverse: true }), () => N('call', { name: pick(['max', 'gcd', 'log', 'root', 'atan2', 'rem', 'mod']), args: [e(), e()], bare: false }),
    () => N('call', { sure: true, name: pick(['sum', 'product']), args: [e(), small(), small(), v()], bare: false }), () => N('call', { sure: true, name: 'integrate', args: rnd(2) ? [e(), small(), small(), v()] : [e(), v()], bare: false }),
    () => N('call', { name: 'diff', args: [e(), v()].concat(rnd(2) ? [num('2')] : [], []), bare: false }), () => N('call', { name: 'diff', args: [e(), v(), num(pick(['1', '3'])), small()], bare: false }),
    () => N('call', { sure: true, name: 'limit', args: [e(), small(), v()].concat(rnd(3) ? [] : [pick([num('1'), N('neg', { x: num('1') })])]), bare: false }),
    () => N('rel', { op: pick(['=', '<', '≥', '≠']), l: e(), r: e() }), () => N('logic', { op: pick(['and', 'or', 'xor']), x: few(e, 2 + rnd(2)) }), e, e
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
const kids = (n) => (n.k === 'sum' || n.k === 'prod' ? n.x.map((c) => c.v) : [].concat(n.x || [], n.l || [], n.r || [], n.base && n.base.k ? n.base : [], n.exp || [], n.args || [], n.by || [], n.rows ? n.rows.flat() : []));
const size = (n) => 1 + kids(n).reduce((s, c) => s + size(c), 0);
// a smaller tree that is wrong too: a part of it, or a part in the place of the part around it
function least(n) {
  for (let again = true; again;) {
    again = false;
    const put = (m, f) => { const o = f(m); if (o !== m) return o; if (m.k === 'sum' || m.k === 'prod') return Object.assign({}, m, { x: m.x.map((c) => Object.assign({}, c, { v: put(c.v, f) })) }); const c = Object.assign({}, m); for (const k of ['l', 'r', 'base', 'exp', 'by']) if (m[k] && m[k].k) c[k] = put(m[k], f); if (m.args) c.args = m.args.map((x) => put(x, f)); if (Array.isArray(m.x)) c.x = m.x.map((x) => put(x, f)); else if (m.x) c.x = put(m.x, f); if (m.rows) c.rows = m.rows.map((l) => l.map((x) => put(x, f))); return c; };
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
  all([['7\\div2\\pi', '7\\div(2\\pi)'], ['7\\div2\\,\\pi', '(7\\div2)\\pi'], ['7\\div-2x', '7\\div(-(2x))'], ['8\\div4\\div2', '(8\\div4)\\div2'], ['7\\bmod4\\times2', '(7\\bmod4)\\times2'], ['5\\mathbin{\\%}3x', '5\\mathbin{\\%}(3x)'], ['5\\%x', '5\\mathbin{\\%}x'], ['(5\\%)x', '\\left(5\\%\\right)\\,x'], ['3!^2', '(3!)^2'], ['-x^2', '-(x^2)'], ['-5\\bmod3', '(-5)\\bmod3']]);
  // (∫ up to its d x, also right after a letter; one ∫ in another)
  all([['\\int_0^1xdx', '\\int_{0}^{1}x\\,\\mathrm{d}x'], ['\\int_0^1\\int_0^2xydxdy', '\\int_{0}^{1}(\\int_{0}^{2}(xy)\\,\\mathrm{d}x)\\,\\mathrm{d}y'], ['\\int_0^1dx', '\\int_{0}^{1}1\\,\\mathrm{d}x'], ['\\int_0^1x^2dx+1', '(\\int_{0}^{1}(x^{2})\\,\\mathrm{d}x)+1'], ['\\int xdx', '\\int (x)\\differentialD x']]);
  all([['\\sum_{n=1}^{3}n\\sin x', '\\sum_{n=1}^{3}(n\\sin(x))'], ['\\sum_{n=1}^3n+1', '(\\sum_{n=1}^{3}n)+1'], ['\\prod_{k=1}^{3}k\\times2', '(\\prod_{k=1}^{3}k)\\times2'], ['\\lim_{x\\to0^{+}}\\frac1x', '\\lim_{x\\rightarrow 0^+}\\frac{1}{x}'], ['\\frac{d}{dx}x^2', '\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^2)'], ['\\frac{d^2}{dx^2}x^3', '\\frac{\\mathrm{d}^{2}}{\\mathrm{d}x^{2}}(x^3)']]);
  // (three numbers with − are a date only with two digits for the month and the day; 0xF · e is not 0xFe)
  assert.equal(readTeX(QMath.toTeX('2026 - 12 - 23', { unk: true }).tex).k, 'sum'); assert.ok(!QMath.toTeX('2026 - 12 - 23').tex.includes('('));
  assert.equal(readTeX('2026-12-23').k, 'date'); assert.equal(readTeX('4878 - 7 - 2').k, 'sum'); assert.equal(readTeX('4878-07-02+1').k, 'sum'); assert.equal(readTeX('2026-13-23').k, 'sum');
  assert.equal(said(readTeX('\\mathrm{0xF}\\,e')), said(N('prod', { side: true, x: row([num('0xF'), name('e')], '×') }))); assert.equal(said(readTeX('\\mathrm{0xF e}')), said(num('0xFe')));
  assert.equal(readTeX('p(2)').k, 'prod'); assert.equal(readTeX('p(2)', (l) => l === 'p').k, 'call'); assert.equal(readTeX('5\\bmod\\left(7\\right)').x[1].op, 'mod');
});
test('TD03 no expression', () => {
  for (const t of ['\\', '\\frac{1}', '\\sum_{k}^{3}k', '\\sum_{k=1}k', '\\int_0 x dx', '\\int x', '\\lim_{x}x', '\\foo', '2+\\left.x^2\\right|_{x=3}', '\\left.x^2\\right|_{x=3}+1', '\\left.x\\right|_{3}', '\\begin{bmatrix}1', '\\begin{foo}1\\end{foo}', '1\\right)', '\\sin_2(x)']) { let e = null; try { e = JSON.stringify(readTeX(t)); } catch (x) { continue; } assert.fail(t + ' read ' + e); }
  for (const t of ['2+', '\\frac{1}{}', 'x^{}', '\\sqrt{\\placeholder{}}', '\\square+1']) assert.ok(JSON.stringify(readTeX(t)).includes('"hole"'), t);
});
// ((2.2.1, S5) while it is typed the field has what is there so far; until then the old reader, mltex.js, was asked for it)
test('TD07 not typed to its end: the text of what is there', () => {
  for (const [t, want] of [['2+', '2+'], ['2\\times ', '2×'], ['5\\bmod ', '5 mod'], ['1<', '1<'], ['x=', 'x='], ['=2', '=2'], ['-', '-'], ['\\ln-', 'ln(-)'], ['2+\\times3', '2+×3'], ['\\sin', 'sin()'], ['\\sin\\left(\\right)', 'sin()'], ['\\max\\left(1,\\right)', 'max(1,)'],
    ['2,', '2,'], ['(2+3', '(2+3)'], ['\\left(2+3\\right.', '(2+3)'], ['2)', '(2)'], ['2)+3)4', '((2)+3)4'], ['|x', 'abs(x)'], ['[1,2', '[1, 2]'], ['\\frac{(2+x}{3}', '(2+x)/3'], ['x\\to ', 'x to'], ['\\degree ', '°'], ['5\\pm ', '5 ±'], ['5\\%', '5%'], ['5\\%3', '5 rem 3'],
    ['\\mathrm{ans}\\left(4.5\\right)', 'ans (4.5)'], ['\\sqrt{x\\to y}', '√(x to y)'], ['x²', 'x^2']]) assert.equal(typed.typedText(readTeX(t)), want, t);
  for (const t of ['\\frac{1}{}', '\\frac{1}{\\placeholder{}}', 'x^{}', '\\sqrt{\\placeholder{}}', '\\left(\\placeholder{}\\right)']) assert.ok(typed.typedText(readTeX(t)).includes('□'), t); // (a box: the page says that it is empty)
});
module.exports = { same, readTeX, QMath };
const { maker, write: typeTree, Undecided } = require('../reading/tree-write.cjs');
// as typed → its tree → drawn → read back → the text of the field → its tree: the same all the way; and the text is no longer than it need be read
function around(t) {
  const n = parse(t);
  if (n.k === 'other' || n.k === 'refused' || JSON.stringify(n).includes('"k":"hole"')) return 'unread'; // (a value left out: TD06)
  const r = QMath.toTeX(t, { unk: true });
  if (!r) return 'not drawn';
  let back, text = '';
  try { back = readTeX(r.tex); text = typed.typedText(back); } catch (e) { return ['', r.tex, e.message]; }
  // (÷ is written / in the field, as until 2.2.0: 8 ÷ 2 drawn, 8/2 in the history)
  const one = (x) => said(x).replace(/"÷"/g, '"/"'), a = said(n), b = said(back), m = parse(text), c = m.k === 'other' || m.k === 'refused' ? m.why : one(m);
  return a === b && one(n) === c ? null : [t, r.tex, text, a, a === b ? c : b].join('\n    ');
}
test('TD04 what is typed, drawn, read back and written for the field', () => {
  const N0 = Number(process.env.TEXTS || 6000), count = {}, wrong = [];
  const G = maker(Number(process.env.SEED || 1));
  for (let i = 0; i < N0 && wrong.length < 12; i++) {
    let t;
    try { t = typeTree(G()); } catch (e) { if (e instanceof Undecided) continue; throw e; }
    if (/[！-～]|\d,\d|;/.test(t)) continue; // (what the page writes the usual way first: toInternal)
    const n = parse(t), e = n.k === 'other' || n.k === 'refused' ? '' : write.forEngine(n), again = typeof e === 'string' && e && parse(e), plain = (x) => String(x).replace(/[()\s]/g, '');
    // (the text for the engine is read again when it is sent: the same again, but for its brackets; arcosh(2) was sent arosh(2))
    if (again && again.k !== 'other' && plain(write.forEngine(again)) !== plain(e)) { wrong.push(t + '\n    ' + e + '\n    ' + (again.k === 'refused' ? again.why : write.forEngine(again))); continue; }
    const w = around(t);
    if (typeof w === 'string' && w.length < 12 && !w.includes('\n')) count[w] = (count[w] || 0) + 1; else if (w) wrong.push(Array.isArray(w) ? t + '\n    ' + w.join('\n    ') : w); else count.same = (count.same || 0) + 1;
  }
  assert.equal(wrong.length, 0, JSON.stringify(count) + '\n' + wrong.join('\n'));
  assert.ok(count.same > N0 * 0.7, JSON.stringify(count));
});
const ROWS = require('../reading/decided.cjs').ROWS, DECIDED = ROWS.map((r) => r[0]), STOPPED = new Set(ROWS.filter((r) => r[1] === null || typeof r[1] === 'symbol').map((r) => r[0])); // (STOPPED: no answer, by decision)
test('TD05 the readings decided', () => {
  const wrong = [], count = {};
  for (const t of DECIDED) { if (parse(t).cut || /[！-～]|\d,\d|;|(?:diff\(|(?:d|∂)(?:²|\^2)?\/).*where|[([].*where.*[)\]]|=\s*$/.test(t)) continue; // (diff(x²) where x = 3, and d/dx x², is drawn as the derivative at 3, its value: diff(x², x, 1, 3))
    if (STOPPED.has(t) && parse(t).k === 'refused') continue; // (it was counted below until 2.3.1, and each new decision went over the limit)
    const w = around(t); if (w === 'unread' || w === 'not drawn') (count[w] = count[w] || []).push(t); else if (w) wrong.push(t + '\n    ' + (Array.isArray(w) ? w.join('\n    ') : w)); }
  assert.equal(wrong.length, 0, wrong.join('\n'));
  assert.ok(count.unread.length < 8 && count['not drawn'].length < 45, JSON.stringify(count)); // (5|3, ∖, 9//2, the signs of logic, 17 rows more with NG-314, NG-317 and NG-318: read, and shown as typed; 13 more with NG-326 to NG-330, and 4 of ¬ with and, not drawn; unread: LaTeX and words said, 4)
});
// ((2.2.1, S5) until then against the old way, which gave the same: 0 of 9,000 texts apart when it was taken out)
test('TD06 letter by letter: drawn with its caret at each place, said, and ⌫ takes something', () => {
  const said2 = new Proxy({}, { get: (o, k) => (k === 'inf' || k === 'hole' ? k : (...a) => k + '<' + a.map(String).join('|') + '>') }), G = maker(7), all = new Set(), wrong = [];
  const texts = DECIDED.slice();
  while (texts.length < DECIDED.length + Number(process.env.LETTERS || 150)) try { texts.push(typeTree(G())); } catch (e) { if (!(e instanceof Undecided)) throw e; }
  for (const t of texts) for (let i = 1; i <= t.length; i++) all.add(t.slice(0, i));
  const none = [];
  let drawn = 0, carets = 0;
  for (const s of all) {
    const r = QMath.toTeX(s);
    if (!r) continue;
    drawn++;
    if (!QMath.speak(s, said2)) wrong.push(s + ' is not said');
    const stops = QMath.stops(s);
    if (!stops.length || stops.some((p) => p[0] < 0 || p[1] > s.length)) wrong.push(s + ' stops ' + JSON.stringify(stops));
    for (const p of stops) {
      const c = QMath.toTeX(s, { sel: p }), n = c ? (c.tex.match(/q-caret/g) || []).length : 0;
      if (n > 1) wrong.push(s + ' at ' + p + ': ' + n + ' carets'); else if (n) carets++; else none.push(s + ' at ' + p[0]);
    }
    if (wrong.length > 12) break;
  }
  assert.equal(wrong.length, 0, wrong.join('\n'));
  assert.ok(none.length < carets * 0.05, none.length + ' without: ' + none.slice(0, 20)); // (before what is not closed yet, log₂( and |: as before S5)
  assert.ok(drawn > 1500 && carets > 8000, drawn + ' drawn, ' + carets + ' carets');
});
test('TD08 a remainder after a quotient with a sign, and what follows it, is read back (S5: the reader of before was asked for them)', () => {
  const { alike, read } = require('../lib/alike.cjs')(W);
  for (const f of ['-4/6 mod 5 × 2', '-8 rem .7/9.9×-π mod 6 × 0.9', '-(4×π)/π/π mod 6/6 rem π÷π', '−(7/x mod .1/pi)/pi÷.3 rem 8', 'sin²(-1/e×x mod π*e)', '-x/x×8 mod x*2.3', '-4!/π*π mod 6÷6', '−√2!/6÷pi rem 2×e', '−(x-1) mod x/e rem x÷65×42', 'sin .1⁻¹ - 5!×-0xA2 π', 'tan².4×-sgn⁻²(52) 2sin(2)!']) alike(read(QMath.toTeX(f, { unk: true }).tex), f, f);
});
test('TD09 ¬ and not, and ° alone, as MathLive may write them (S5: until then the reader of before knew them)', () => {
  const { alike, read } = require('../lib/alike.cjs')(W);
  for (const [tex, want] of [['\\neg\\left(1>2\\right)', '¬(1>2)'], ['\\lnot 5', '¬5'], ['\\neg x\\land y', '¬x and y'], ['\\text{¬}\\,2x+1', '¬2x+1'], ['\\mathrm{not}\\,1>2', 'not 1>2'], ['\\mathrm{not}\\,x', 'not x'], ['2\\circ x', '2° x'], ['30\\circ+1', '30°+1']]) alike(read(tex), want, tex);
});
// (2.6.0, NG-1401) √(3^(2)|) was no place of ◀ ▶: from the exponent the caret went out of the root at once, and √ 3 xʸ 2 ▶ + 4 xʸ 2 was √3² + 4² = 19. The rule, for every
// structure in every other: where a sign typed means something else than at the places beside it, the arrows stop. (Not inside a name, nor at a box still empty.)
test('TD10 no place is stepped over where a character typed would mean something else', () => {
  const parts = ['3', 'x', '(3)^(2)', '3^(2)', '√(3)', '√(□)', 'cbrt(8)', 'abs(−5)', 'exp(2)', '(1)/(2)', '1/2', '(□)/(2)', '2^(□)', 'x²', 'sin(3)', 'log(8, 2)', 'integrate(x, 0, 1)', 'sum(x, 1, 10)', '[1, 2; 3, 4]'];
  const into = [(a) => `√(${a})`, (a) => `cbrt(${a})`, (a) => `abs(${a})`, (a) => `exp(${a})`, (a) => `(${a})/(7)`, (a) => `(7)/(${a})`, (a) => `7^(${a})`, (a) => `(${a})^(7)`, (a) => `(${a})`, (a) => `sin(${a})`, (a) => `${a}/7`, (a) => `7/${a}`, (a) => `5+${a}`, (a) => `${a}×5`,
    (a) => `integrate(${a}, 0, 1)`, (a) => `integrate(x, 0, ${a})`, (a) => `sum(${a}, 1, 5)`, (a) => `diff(${a})`, (a) => `log(8, ${a})`, (a) => `[${a}, 1; 2, 3]`];
  const texts = new Set(parts);
  for (const a of parts) for (const f of into) { texts.add(f(a)); for (const g of into) texts.add(g(f(a))); }
  const means = (t) => { const r = parse(t.replaceAll('□', '77')); return r && r.ok !== false ? JSON.stringify(r, (k, v) => (['i', 'j', 'at', 'from', 'to', 'pos'].includes(k) ? undefined : v)) : null; };
  // (between the signs of one structure there is no place: after √ and ^, and beside the bar between brackets that are a whole part of the fraction or the whole base)
  const group = (s, p) => { let d = 0, k = p; do { d += s[k] === ')' ? 1 : s[k] === '(' ? -1 : 0; k--; } while (d && k >= 0); return !/[√^\p{L}\d]/u.test(s[k] || ''); }; // (the brackets that close at p are not those of a power, a root or a name)
  const signs = (s, p) => /[√^]/.test(s[p - 1] || '') || (s[p - 1] === '/' && s[p] === '(') || (s[p - 1] === ')' && /[/^]/.test(s[p] || '') && group(s, p - 1)) || (s[p] === '^' && s[p - 1] !== ')');
  const wrong = []; let places = 0;
  for (const s of texts) {
    const stops = QMath.stops(s); if (!stops) continue;
    const put = (a, b) => s.slice(0, a) + '+9+' + s.slice(b === undefined ? a : b), at = new Set(stops.filter(([a, b]) => a === b).map(([a]) => means(put(a))));
    for (let p = 0; p <= s.length; p++) {
      if (s[p] === '□' || s[p - 1] === '□' || (/[a-z]/i.test(s[p - 1] || '') && /[a-z(]/i.test(s[p] || '')) || signs(s, p) || stops.some(([a, b]) => a === p && b === p)) { places++; continue; }
      const m = means(put(p)); places++;
      if (m && !at.has(m)) wrong.push(s.slice(0, p) + '|' + s.slice(p));
    }
  }
  assert.equal(wrong.length, 0, wrong.length + ' of ' + places + ': ' + wrong.slice(0, 40).join('   '));
  // the owner's way: √ 3 xʸ 2 ▶ + 4 xʸ 2
  const next = (t, p) => QMath.stops(t).find(([a]) => a > p)[0];
  assert.equal(next('√(3^(2))', 6), 7);
  assert.ok(places > 2000, places);
});
