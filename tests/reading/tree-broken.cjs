// Expressions a little broken (2.2.1, M2 of handoff/plan/methods-221.md, after Gmutator, TOSEM 2024): one place of a right expression taken away, doubled, put
// before its neighbour or put for another. The app must refuse it, or say what it left out, or give the value that the text has by the plain rules. A plain number
// without a word that is not that value is a failure.
//   node tests/reading/tree-broken.cjs [--n 10000] [--seed 1] [--jobs 2] [--said] [--show 60]
// What the text means is worked out here by a small strict reader of its own (numbers, + − × ÷ ^ ! %, brackets, a few functions, x): it takes only what the rules
// of the manual leave no doubt about. 'no': no expression; 'unclear': a form that has a rule of its own (tried by decided.cjs and the trees) or none.
// An answer with a unit, a list or a letter in it shows by itself that it was read another way: counted (shape), no failure (the reviewer, 12-23, on letters as units).
'use strict';
const os = require('node:os');
const path = require('node:path');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const N = Number(opt('n', 10000)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length))), ROOT = argv[0] && !argv[0].startsWith('--') ? path.resolve(argv[0]) : path.join(__dirname, '../..'), X = 1.7;

// ---------------------------------------------------------------- the strict reader
const FN = { sin: [1, Math.sin], cos: [1, Math.cos], tan: [1, Math.tan], ln: [1, Math.log], exp: [1, Math.exp], sqrt: [1, Math.sqrt], abs: [1, Math.abs], floor: [1, Math.floor], max: [0, Math.max], min: [0, Math.min], '√': [1, Math.sqrt] };
class No extends Error {}
class Unclear extends Error {}
const no = () => { throw new No(); }, unclear = () => { throw new Unclear(); };
function gamma(z) { // (Lanczos)
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  z -= 1; const g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  let x = g[0]; for (let i = 1; i < 9; i++) x += g[i] / (z + i);
  const t = z + 7.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}
const factorial = (v) => { if (Number.isInteger(v) && v >= 0 && v < 171) { let f = 1; for (let i = 2; i <= v; i++) f *= i; return f; } return gamma(v + 1); };
function words(s) {
  const out = []; let i = 0, sp = false;
  s = s.replace(/^\s*=/, ''); // (= before an expression, as in a table: nothing)
  if (/[|°]|!\s*!|%\s*%/.test(s)) return [{ k: 'op', v: '|' }];
  while (i < s.length) {
    const r = s.slice(i); let m;
    if ((m = /^\s+/.exec(r))) { sp = true; i += m[0].length; continue; }
    if ((m = /^(?:\d+\.?\d*|\.\d+)/.exec(r))) out.push({ k: 'num', v: m[0], sp });
    else if ((m = /^(?:x(?=x)|[a-z]+|√|π)/.exec(r))) out.push({ k: 'word', v: m[0], sp });
    else if ((m = /^(?:\*\*|\/\/|!!|.)/u.exec(r)) && m[0] === '²') out.push({ k: 'op', v: '^', sp }, { k: 'num', v: '2', raised: true });
    else if (m) out.push({ k: 'op', v: { '*': '×', '/': '÷', '-': '−', '**': '^' }[m[0]] || m[0], sp });
    sp = false; i += m[0].length;
  }
  return out;
}
// (D-140 ①: a bracket closed and never opened is opened at the start: 5)4 is (5)4)
const opened = (t) => { let d = 0, n = 0; for (const c of t) { if (c === '(') d++; else if (c === ')' && --d < 0) { n++; d = 0; } } return n; };
function strict(typed) {
  const s = '('.repeat(opened(typed)) + typed.replace(/^\s*=/, '');
  const t = words(s); let p = 0, open = 0;
  const is = (v, n = 0) => !!t[p + n] && t[p + n].k === 'op' && t[p + n].v === v, starts = (w) => !!w && (w.k !== 'op' || w.v === '(');
  function sum() {
    let v = term();
    for (;;) {
      if (!is('+') && !is('−')) return v;
      const sign = is('+') ? 1 : -1; p++;
      const b = term();
      // (A + B%: of A; a percent anywhere else in a sum has rules of its own)
      if (b.pc) { if (v.pc || v.was || b.neg) unclear(); v = { v: v.v * (1 + sign * b.v) }; } else { if (v.pc) unclear(); v = { v: v.v + sign * b.v, was: v.was || b.was }; }
    }
  }
  function term() {
    let v = unary(), n = 0, divided = false;
    for (;;) {
      if (is('×') || is('÷')) { const d = is('÷'); p++; const b = unary(); if (b.side && d) unclear(); v = { v: d ? v.v / b.v : v.v * b.v, was: v.pc || v.was || b.pc || b.was }; divided = divided || d; n++; continue; }
      if (is('//')) unclear();
      return v;
    }
  }
  // factors side by side: 2x, 2(3), (2)(3), 2sin(3)
  function unary() {
    if (is('−')) { p++; const v = unary(); return { v: -v.v, pc: v.pc, neg: true, side: v.side, was: v.was }; }
    if (is('+')) { p++; const v = unary(); return Object.assign({}, v, { neg: true }); }
    let v = power(), side = false;
    while (starts(t[p])) {
      if (t[p].k === 'num' && t[p - 1].k === 'num') no(); // (2 3, 1.2.3)
      if (v.pc) unclear(); // (5%3: the remainder)
      if (t[p].sp || (t[p].k === 'num' && t[p - 1].v !== ')')) unclear();
      const b = power(); if (b.pc) unclear();
      v = { v: v.v * b.v, was: v.was || b.was }; side = true;
    }
    return side ? Object.assign(v, { side }) : v;
  }
  function power() {
    let v = post();
    if (is('^') && t[p + 1] && t[p + 1].raised) { if (v.bare || v.pc) unclear(); p += 2; v = { v: v.v * v.v }; if (is('!') || is('%') || (is('^') && t[p + 1] && t[p + 1].raised)) unclear(); }
    if (is('^')) { p++; if (v.bare) unclear(); let neg = 1; while (is('−') || is('+')) { if (is('−')) neg = -neg; p++; if (is('−') || is('+')) unclear(); } const e = power(); if (e.pc || v.pc) unclear(); v = { v: Math.pow(v.v, neg * e.v) }; }
    return v;
  }
  function post() {
    let v = primary(), n = 0;
    for (;;) {
      if (is('!')) { p++; if (++n > 1 || v.bare || v.pc) unclear(); v = { v: factorial(v.v) }; continue; }
      if (is('!!')) unclear();
      if (is('%')) { if (t[p].sp) unclear(); p++; if (v.pc) no(); if (v.bare) unclear(); v = { v: v.v / 100, pc: true }; continue; }
      return v;
    }
  }
  function primary() {
    const w = t[p]; if (!w) no();
    if (w.v === '|' || w.v === '!' || (w.v === '^' && t[p + 1] && t[p + 1].raised)) unclear(); // (bars; ! before a value is "not")
    p++;
    if (w.k === 'num') return { v: Number(w.v) };
    if (w.k === 'word') {
      if (w.v === 'x') return { v: X };
      if (w.v === 'π' || w.v === 'pi') return { v: Math.PI };
      if (!Object.prototype.hasOwnProperty.call(FN, w.v)) { if (/^(?:e|x|sin|cos|tan|ln|exp|sqrt|abs|floor|max|min|n)+$/.test(w.v)) unclear(); no(); } // (sinx, coscos, ex, sinn: names side by side)
      const [n, f] = FN[w.v];
      if (is('(')) { p++; const a = list(); if (n && a.length > n) unclear(); if (!n && a.length < 1) no(); if (n && w.v !== 'abs' && Math.abs(a[0]) > 1e5) unclear(); const v = f(...a); if (w.v === 'floor' && Math.abs(a[0] - Math.round(a[0])) < 1e-9 && a[0] !== Math.round(a[0])) unclear(); return { v }; }
      if (n && w.v !== 'abs' && w.v !== 'floor' && t[p] && t[p].k === 'num' && (!t[p + 1] || (t[p + 1].k === 'op' && '+−×÷)'.includes(t[p + 1].v)))) { p++; return { v: f(Number(t[p - 1].v)), bare: true }; }
      if (!t[p] || (t[p].k === 'op' && !is('−') && !is('^') && !is('!'))) no();
      unclear();
    }
    if (w.v === '(') { const a = list(); if (a.length > 1) unclear(); return { v: a[0] }; }
    return no();
  }
  function list() {
    const a = []; open++;
    for (;;) { a.push(sum()); const l = a[a.length - 1]; a[a.length - 1] = l.v; if (is(',')) { p++; continue; } if (is(')')) { p++; break; } if (!t[p]) break; no(); } // (a bracket not closed at the end is closed)
    open--; return a;
  }
  try { if (!t.length) no(); const v = sum(); if (p < t.length) no(); return { v: v.v }; } catch (e) { if (e instanceof No) return { no: true }; if (e instanceof Unclear) return { unclear: true }; throw e; }
}
// (checked by hand)
for (const [t, w] of [['2+3×4', 14], ['-2^2', -4], ['2^3^2', 512], ['2(3+4', 14], ['(2)(3)', 6], ['100+10%', 110], ['1/2x', undefined], ['3×2x', 10.2], ['2++3', 5], ['2--3', 5], ['2×-3', -6], ['2××3', null], ['2+', null], ['sin()', null], ['max(2,,3)', null], ['2 3', null], ['1.2.3', null], [')2', null], ['2)', 2], ['5)4', 20], ['3)!', 6], ['2+3)4', 20], ['1)2)', 2], ['sni(2)', null], ['3!', 6], ['3%%', undefined], ['5%3', undefined], ['max(2, 7)-1', 6], ['sin(1,2)', undefined], ['√4+5', 7], ['2**3', 8], ['', null], ['.5+5.', 5.5], ['2^-1', 0.5]]) {
  const r = strict(t), got = r.no ? null : r.unclear ? undefined : r.v;
  if (!(got === w || (typeof w === 'number' && Math.abs(got - w) < 1e-9))) { console.error('the strict reader: ' + t + ' is ' + JSON.stringify(r) + ', not ' + w); process.exit(2); }
}

// what is on the board and not mended yet (a row goes when it is): counted, no failure. All of these are to be refused (D-140 ② ④)
const KNOWN = [
  ['×× ÷÷ (NG-84)', (t) => /[×÷]\s*[×÷]|[×*]\s*[*×]|[÷/]\s*[/÷]/.test(t) && !/^[^×÷]*(?:\*\*|\/\/)[^×÷]*$/.test(t)], // 7××3 is 7³, 1÷÷4 is 0
  ['% alone (NG-83)', (t) => /(?:^|[-+−×÷*/^(,=])\s*%/.test(t)],
  ['empty argument (NG-83)', (t) => /\(\s*\)|\(\s*\(\s*\)|[(,]\s*\+?\s*,|,\s*\+?\s*(?:\)|$)|,\s*\(\s*(?:[),]|$)/.test(t)], // max(5,) is 5, min(3,)3 is 9
  ['= inside (NG-83)', (t) => /\S\s*=/.test(t)], // (=70)! is 1, 30×(=π) is 0
  ['name with no bracket (NG-85)', (t) => /(?:max|min)\s*[^a-z(\s]|(?:sin|cos|tan|ln|exp|sqrt|abs|floor)\s*[+×÷*/%),.]/.test(t)], // max+(4,π) is 4, max)36,24) is 36
  ['. alone (NG-85)', (t) => /(?:^|[^\d.])\.(?!\d)|\d\.\d+\.(?!\d)/.test(t)],
];

// by hand: faulty texts that are refused (null), and what the tree cannot read but the engine works out rightly today (a value): when a text not read is refused
// instead of being sent as typed, these must be read first
const HAND = [['5 0xF', null], ['0xz1', null], ['|[1 2; 3 4]|', null], ['3%%', null], ['3‰‰', null], ['()', null], ['undefined', null], ['max⁻¹(2)', null], ['max^-1(2)', null], ['5 nCr', null], ['5 nCr 2!', 10], ['⌊2.5 + 1 3)', null], ['|2 3)', null], ['3 4', null],
  ['2ⁿ', null], ['∬(y, 0, 1)', null], ['z̄ + 1', null], ['x^2 to expand', null], ['5 to simplify', null], ['5 km + 3 to x + 2', null], ['ln⁻¹(2)', null], ['exp^-1(2)', null], ['H₃', null], ['₃5', null], ['5₃', null], ['|5|₂', null], ['||', null], ['|5||', null], ['|x|₃', null],
  ['√[3]8', 2], ['2√[3](27)', 6], ['2nCr(5, 2)', 20], ['3 + nCr(5, 2)', 13], ['1 < 2 && 2 < 3 || 4 < 3', 1], ['¬true', 0], ['3 × ¬(1 > 2)', 3], ['1 xor 3', 2],
  ['total([1 2] .* [3 4])', 11], ['total([1 2] ./ [4 4])', 0.75], ['total([1 2] .^ 2)', 5], ['5 + ½', 5.5], ['5‱', 0.0005], ['5_000', 5000], ['total(1…5)', 15],
  // (refused since D-140: nothing goes to the engine as typed that the tree does not read)
  [':5', null], ['⌊2.5)', null], ['|2, 3|', null], ['[1 2)', null], ['5 mod^2(3)', null], ['5 to', null], ['not', null], ['x where x =', null], ['7××3', null], ['1÷÷4', null], ['max(5,)', null], ['-.π', null]];
// taken today, with no word: to be refused (on the board; a row goes to the list above when it is)
const LATER = ['5 to 2026-01-01'];

// ---------------------------------------------------------------- right expressions, and one place of them broken
let seed = SEED * 7919 + 13;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % n; }, pick = (a) => a[rnd(a.length)];
function right(d) {
  const n = () => pick([() => String(1 + rnd(9)), () => String(1 + rnd(9)), () => String(10 + rnd(90)), () => (1 + rnd(9)) + '.' + (1 + rnd(9)), () => 'x', () => 'π'])(), e = () => (d <= 0 ? n() : right(d - 1)), sp = pick(['', '', ' ']);
  if (d <= 0) return n();
  return pick([() => e() + sp + '+' + sp + n(), () => e() + sp + pick(['-', '−']) + sp + n(), () => n() + sp + pick(['×', '*']) + sp + n(), () => n() + sp + pick(['÷', '/']) + sp + n(), () => '(' + e() + ')' + pick(['×', '÷', '+', '^', '−']) + n(), () => n() + pick(['+', '×', '−', '÷']) + '(' + e() + ')', () => pick(['sin', 'cos', 'ln', 'exp', 'sqrt', '√', 'abs', 'tan', 'floor']) + '(' + e() + ')', () => pick(['max', 'min']) + '(' + e() + pick([',', ', ']) + e() + ')', () => n() + '^' + pick(['2', '3', '-1', '(' + n() + ')']), () => (1 + rnd(6)) + '!', () => e() + sp + '+' + sp + (5 * (1 + rnd(9))) + '%', () => (2 + rnd(8)) + pick(['x', 'π', '(' + e() + ')', 'sin(' + n() + ')']), () => '-' + n(), () => '(' + e() + ')!', () => pick(['sin', 'ln', 'cos', '√']) + ' ' + (1 + rnd(9))])();
}
function broken(t) {
  const w = t.match(/\d+\.?\d*|[a-z]+|\s+|./gu), i = rnd(w.length), j = rnd(t.length), again = () => broken(t);
  return pick([() => w.slice(0, i).concat(w.slice(i + 1)).join(''), () => w.slice(0, i).concat(w[i], w.slice(i)).join(''), () => (i + 1 < w.length ? w.slice(0, i).concat(w[i + 1], w[i], w.slice(i + 2)).join('') : again()),
    () => w.slice(0, i).concat(pick(['+', '−', '×', '÷', '^', '!', '%', '(', ')', ',', '.', '|', 'x', '2', 'sin', '√', '=', ' ', '°', '²', '*', '/', '-']), w.slice(i)).join(''), () => w.slice(0, i).concat(pick(['+', '×', '÷', '^', '!', '%', '(', ')', ',', 'x', '2']), w.slice(i + 1)).join(''),
    () => t.slice(0, j) + t.slice(j + 1), () => t.slice(0, j) + t[j] + t.slice(j), () => (/[a-z]{2}/.test(t) ? t.replace(/[a-z]{2,}/, (m) => { const k = rnd(m.length - 1); return m.slice(0, k) + m[k + 1] + m[k] + m.slice(k + 2); }) : again())])();
}
const closing = (t) => { let d = 0; for (const c of t) d += c === '(' ? 1 : c === ')' ? -1 : 0; return ')'.repeat(Math.max(0, d)); }; // (the page closes what is open at the end; before the where here)
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask (' + at.EXE + ')'); process.exit(2); }
  const count = { compared: 0, right: 0, refused: 0, said: 0, shape: 0, unclear: 0, wrong: 0, invalid: 0, raw: 0 }, bad = new Map(), seen = new Set(), said = new Map(), known = new Map(), t0 = Date.now();
  const WORD = /ignored|left out|not a valid|ambiguous|Did you mean|at least|must |Unknown|No unknown|too many|Too many|additional|unexpected|misplaced|empty|Trailing|not used|Conversion/i;
  let hand = 0;
  {
    const E = new Engine(at), P = pages(ROOT).dot; await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
    const ask = async (t) => { const j = P.normalizeJa(t), stop = P.formatProblem(j), f = P.engineForm(P.normalizeExpr(j)); if (stop || f.error) return null; return P.send('calc', { expr: f.expr, opts: OPTS, store: false, timeout: 4000, max_chars: 300 }); };
    for (const [t, want] of HAND) { const r = await ask(t), v = r && (/^(?:true|false)$/.test(r.result) ? [r.result === 'true' ? 1 : 0, 0] : valueOf(r)); if (want === null ? r !== null : !v || !close(v, [want, 0], 1e-9)) { hand++; console.log('WRONG  ' + t + '   ' + (want === null ? 'to be refused' : want) + ', got ' + (r ? r.result : 'refused')); } }
    for (const t of LATER) if (await ask(t) === null) { hand++; console.log('REFUSED NOW  ' + t + '   put it among HAND'); }
    E.p.kill();
  }
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const E = new Engine(at), P = pages(ROOT).dot; await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q)); if (argv.includes('--old')) P.way('old');
    while (count.compared < N) {
      const from = right(1 + rnd(2)), t = broken(from);
      if (seen.has(t) || !t.trim() || t.length > 40) continue; seen.add(t);
      const s = strict(t); if (s.unclear) { count.unclear++; continue; }
      // (a value too large, or none among the real numbers: nothing to compare)
      if (!s.no && (!Number.isFinite(s.v) || Math.abs(s.v) > 1e12 || Math.abs(s.v) < 1e-7)) { count.unclear++; continue; }
      count.compared++; if (s.no) count.invalid++;
      const typed = P.normalizeJa(t), stop = P.formatProblem(typed); if (stop) { count.refused++; continue; }
      const f = P.engineForm(P.normalizeExpr(typed + (/x/.test(t) ? closing(typed) + ' where x = ' + X : ''))); if (f.error) { count.refused++; continue; }
      const r = await P.send('calc', { expr: f.expr, opts: OPTS, store: false, timeout: 4000, max_chars: 2000 });
      if (!r || !r.ok || !r.result || r.timeout || P.undoneMessage(r.result, r.messages, f.expr)) { count.refused++; continue; }
      const v = valueOf(r), msgs = (r.messages || []).map((m) => String(m.text)), word = msgs.find((m) => WORD.test(m)) || (f.notes || [])[0];
      if (v && !s.no && close(v, [s.v, 0], 1e-8)) { count.right++; continue; }
      if (word) { count.said++; const k = word.replace(/[“"][^”"]*[”"]|\d+/g, '…').slice(0, 70); if (!said.has(k)) said.set(k, []); said.get(k).push(t); continue; }
      if (!v) { count.shape++; continue; }
      const raw = P.core.tree.parse(P.normalizeExpr(typed)).k === 'other'; if (raw) count.raw++; // (the tree cannot read it: the engine gets the text as typed)
      const kn = KNOWN.find(([, f]) => f(t));
      if (kn && !argv.includes('--all')) { known.set(kn[0], (known.get(kn[0]) || []).concat((raw ? 'raw ' : '') + t + ' → ' + String(r.result).slice(0, 20))); continue; }
      count.wrong++; const key = t.replace(/\d+(?:\.\d+)?/g, '2');
      if (!bad.has(key) || bad.get(key).t.length > t.length) bad.set(key, { t, from, want: s.no ? 'no expression' : s.v, got: String(r.result).slice(0, 60), sent: f.expr, raw, n: (bad.get(key) || { n: 0 }).n + 1 }); else bad.get(key).n++;
    }
    E.p.kill();
  }));
  for (const b of Array.from(bad.values()).sort((a, b) => a.t.length - b.t.length).slice(0, Number(opt('show', 60)))) console.log('WRONG  ' + (b.raw ? '(raw) ' : '') + b.t + '   ' + b.want + ', got ' + b.got + '   sent ' + b.sent + '   ×' + b.n + '  from ' + b.from);
  for (const [k, l] of known) console.log('known  ' + k + '  ×' + l.length + '   ' + l.sort((a, b) => a.length - b.length).slice(0, 6).join('   '));
  if (argv.includes('--said')) for (const [k, l] of Array.from(said).sort((a, b) => b[1].length - a[1].length)) console.log('said ×' + l.length + '  ' + k + '\n      ' + l.sort((a, b) => a.length - b.length).slice(0, 7).join('   '));
  console.log(JSON.stringify(Object.assign({ seed: SEED }, count, { forms: bad.size, hand, seconds: Math.round((Date.now() - t0) / 1000) })));
  const enough = count.compared >= N && count.invalid > N * 0.2 && count.right > N * 0.1;
  if (!enough) console.log('too few expressions compared');
  process.exit(bad.size || hand || !enough ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
