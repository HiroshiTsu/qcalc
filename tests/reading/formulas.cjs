// What no other program says the value of, against formulas (2.2.1, M4 of handoff/plan/methods-221.md; after the DLMF against Maple and Mathematica, TACAS 2022): the
// two sides of an identity or a value by a formula worked out here (formulas-list.cjs); an antiderivative differentiated again, in numbers of 40 digits; the solutions of an
// equation put into it, and their number; a limit against the values close by; the answer of a differential equation, a series and an extremum put back.
// The answers are read back by the page, as a person who takes a line of the history does.
//   node tests/reading/formulas.cjs [--n 20] [--seed 1] [--only special,…,anti,solve,limit,dsolve,taylor,extremum] [--none] [--giac]
//   --n: how many of each formula (the calculus: 10 times as many)   --none: list what has no answer   --giac: the antiderivatives and the solutions by the app's Giac
// Known faults: formulas-known.json. Exit code 1: a new one, a formula with an answer less than half of the time (Hurwitz's zeta takes seconds under qemu: left out of that).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { engineOf, Engine, OPTS, valueOf } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const LIST = require('./formulas-list.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = path.join(__dirname, '../..'), N = Number(opt('n', 20)), SEED = Number(opt('seed', 1)), PARTS = ['anti', 'solve', 'limit', 'dsolve', 'taylor', 'extremum'], ONLY = String(opt('only', Object.keys(LIST).concat(PARTS).join(','))).split(','), GIAC = argv.includes('--giac');
const KNOWN = JSON.parse(fs.readFileSync(path.join(__dirname, 'formulas-known.json'), 'utf8')).map((k) => Object.assign(k, { re: new RegExp(k.form, 'u'), seen: 0 }));
let seed = SEED * 7919 + 13;
const r = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % n; }, pick = (l) => l[r(l.length)], q = (a, b) => Math.round((a + (b - a) * r(100000) / 100000) * 100) / 100 || 0.07;
const at = engineOf(ROOT);
if (!at.there) { console.error('no engine to ask'); process.exit(2); }
const E = new Engine(at), P = pages(ROOT).dot; let G = null, CAS = null;
const count = { right: 0, none: 0, wrong: 0, known: 0 }, rows = new Map(), fails = [], none = new Map();
async function ask(t, more) {
  const j = P.normalizeJa(t), stop = P.formatProblem(j); if (stop) return { refused: stop };
  const f = P.engineForm(P.normalizeExpr(j)); if (f.error) return { refused: f.error };
  const a = await P.send('calc', { expr: f.expr, opts: Object.assign({}, OPTS, { fraction: 'auto', approx: 'auto' }, more), store: false, timeout: 6000, max_chars: 6000 });
  return a && a.ok && a.result && !a.timeout ? a : { refused: String((a && (a.error || (a.timeout && 'time'))) || 'no answer') };
}
// the numbers of an answer: 3, [1  2; 3  4]
const first = (a) => String(a.result).split(/ [≈=] /)[0].trim(), last = (a) => String(a.result).split(/ [≈=] /).pop().trim();
const parts = (t) => { if (!/^\[.*\]$/.test(t)) return [t]; const out = []; let d = 0, c = ''; for (const s of t.slice(1, -1).split(/(\s{2,}|; |[()[\]])/)) { if (/^[([]$/.test(s)) d++; if (/^[)\]]$/.test(s)) d--; if (!d && /^(?:\s{2,}|; )$/.test(s)) { out.push(c); c = ''; } else c += s; } out.push(c); return out.map((x) => x.trim()).filter(Boolean); };
const numbers = (a) => { if (a.refused || (a.messages || []).some((m) => m.type === 'error')) return null; const l = parts(last(a)).map((t) => valueOf({ ok: true, result: t.replace(/^\((.*)\)$/, '$1'), messages: [] })); return l.length && l.every(Boolean) ? l : null; };
const near = (a, b, eps) => { const s = Math.max(Math.hypot(...a), Math.hypot(...b)), d = Math.hypot(a[0] - b[0], a[1] - b[1]); return d <= eps * s || d <= Math.min(1e-12, eps); };
function out(name, what, got, want) {
  const o = rows.get(name) || { right: 0, none: 0, wrong: 0 }; rows.set(name, o);
  if (got === null) { const kn = KNOWN.find((x) => x.re.test(what)); if (kn) { kn.seen++; count.known++; o.right++; return; } o.none++; count.none++; if (!none.has(name)) none.set(name, []); none.get(name).push(what + '  → ' + want); return; }
  if (got === true) { o.right++; count.right++; return; }
  const k = KNOWN.find((x) => (!x.name || x.name === name) && x.re.test(what)); if (k) { k.seen++; count.known++; o.right++; return; }
  o.wrong++; count.wrong++; fails.push([name, what, got, want]);
}
async function identities(part) {
  for (const [name, make] of LIST[part]) for (let i = 0; i < (part === 'edges' ? 1 : N); i++) {
    const c = make(r, q); if (!c) continue;
    const [left, right, more] = c, a = await ask(left);
    if (right && right.text) { out(name, left, a.refused ? null : first(a) === right.text || first(a), a.refused || right.text); continue; }
    const x = numbers(a), w = typeof right === 'string' ? numbers(await ask(right)) : [].concat(right).map((v) => [v, 0]);
    if (!x || !w) { out(name, left + ' = ' + right, null, (a.refused || a.result) + ''); continue; }
    out(name, left + ' = ' + right, (x.length === w.length && x.every((v, k) => near(v, w[k], (more && more.eps) || 1e-11))) || x.map((v) => v[0] + (v[1] ? '+' + v[1] + 'i' : '')).join(' ').slice(0, 90), w.map((v) => v[0]).join(' ').slice(0, 90));
  }
}

// ---------------------------------------------------------------- the calculus: an answer that is an expression, put back
const H = '1e-12', FINE = { precision: 45, approx: 'approximate', fraction: 'decimal' };
// the value of an expression at x, as text of 45 digits
const point = async (e, x, more) => { const a = await ask('(' + e + ') where x = ' + x, Object.assign({}, FINE, more)); return numbers(a) ? last(a) : null; };
const value = async (e, more) => { const a = await ask(e, Object.assign({}, FINE, more)), n = numbers(a); return n && n.length === 1 ? n[0] : null; };
const slope = async (F, x, more) => { const a = await point(F, x + '+' + H, more), b = await point(F, x + '-' + H, more); return a && b ? value('((' + a + ') − (' + b + '))/(2 × ' + H + ')', more) : null; };
const noC = (t) => t.replace(/(?<![\p{L}\d_])C(?![\p{L}\d_(])/u, '0');
function body(d) {
  const a = 1 + r(5), b = 1 + r(5), in1 = pick(['x', a + 'x', 'x + ' + b, a + 'x + ' + b, 'x', 'x']);
  const atom = () => pick([() => 'x^' + (1 + r(4)), () => '1/(' + in1 + ')', () => '1/(x^2 + ' + b + ')', () => '1/(x^2 + x + ' + b + ')', () => '√(' + in1 + ')', () => 'e^(' + pick(['', '-']) + a + 'x)', () => 'ln(' + in1 + ')', () => 'sin(' + in1 + ')', () => 'cos(' + in1 + ')', () => 'tan(x)', () => 'atan(' + pick(['x', a + 'x', 'x/' + b]) + ')', () => 'sinh(x)', () => 'cosh(x)', () => 'tanh(x)', () => '1/√(x^2 + ' + b + ')', () => '1/√(' + (4 + r(9)) + ' − x^2)', () => 'asin(x/4)', () => '1/x^' + (2 + r(3)), () => 'sin(x)^' + (2 + r(2)), () => 'cos(x)^' + (2 + r(2)), () => 'x^(1/' + (2 + r(3)) + ')', () => a + '^x', () => 'e^(-x^2)', () => 'erf(x)', () => '1/(x^3 + ' + b + ')', () => '1/((x + ' + a + ')(x + ' + (a + b) + '))', () => 'ln(x)^2', () => '1/sin(x)', () => '1/cos(x)^2', () => 'sec(x)', () => 'abs(x − ' + a + ')'])();
  return d <= 0 ? atom() : pick([atom, () => '(' + body(d - 1) + ') × (' + atom() + ')', () => '(' + body(d - 1) + ') + ' + atom(), () => '(' + body(d - 1) + ')/(' + atom() + ')', () => a + ' × ' + atom()])();
}
async function giac(g) { if (!G) { G = new Engine({ EXE: path.join(ROOT, 'app/jniLibs/arm64-v8a/libgiacengine.so'), QEMU: at.QEMU }); await G.send({ cmd: 'init' }); } const a = await G.ask({ cmd: 'eval', expr: g, timeout: 6000 }); return a && a.ok ? String(a.result) : null; }
async function anti() {
  for (let i = 0; i < 10 * N; i++) {
    const f = body(r(3)), angle = GIAC ? 'rad' : pick(['rad', 'rad', 'deg', 'gra']), more = { angle }, name = 'anti' + (GIAC ? ' giac' : '') + (angle === 'rad' ? '' : ' ' + angle); let F;
    if (GIAC) { const g = CAS.toGiac(P.engineForm(P.normalizeExpr(f)).expr), a = g && await giac('integrate(' + g + ',x)'); F = a && !/integrate|undef|rootof|[∫]/.test(a) ? CAS.fromGiac(a) : null; if (F && typeof F !== 'string') F = F.text || F.expr || null; }
    else { const a = await ask('integrate(' + f + ', x)', more); F = a.refused || /integrate|∫/.test(a.result) ? null : noC(first(a)); }
    if (!F) { out(name, f, null, 'no antiderivative'); continue; }
    let tried = 0, bad = '';
    for (const x of ['0.7', '1.9', '3.3']) {
      const y = await point(f, x, more), v = y && valueOf({ ok: true, result: y, messages: [] }); if (!v || Math.abs(v[1]) > 1e-15) continue;
      const s = await slope(F, x, more); if (!s) continue;
      tried++; if (!near(s, v, 1e-8)) bad = bad || 'at ' + x + ': ' + s[0] + (Math.abs(s[1]) > 1e-9 ? '+' + s[1] + 'i' : '') + ', not ' + v[0];
    }
    out(name, f + (angle === 'rad' ? '' : '  [' + angle + ']'), tried ? !bad || F.slice(0, 120) : null, bad || 'no value of ' + F.slice(0, 80));
  }
}
// an equation with the function in JavaScript: every solution is one, and between −20 and 20 none is missing
function equation() {
  const a = 1 + r(6), b = 1 + r(9), c = r(9) - 4, A = r(9) - 4, B = r(9) - 4, C = r(9) - 4, k = 2 + r(4), s = (v) => (v < 0 ? ' − ' + -v : ' + ' + v);
  return pick([() => ['x^2' + s(-(A + B)) + 'x' + s(A * B) + ' = 0', (x) => x * x - (A + B) * x + A * B], () => [a + 'x^2' + s(A) + 'x' + s(-b) + ' = 0', (x) => a * x * x + A * x - b], () => ['x^3' + s(-(A + B + C)) + 'x^2' + s(A * B + B * C + A * C) + 'x' + s(-A * B * C) + ' = 0', (x) => (x - A) * (x - B) * (x - C)], () => ['x^3' + s(A) + 'x' + s(b) + ' = 0', (x) => x ** 3 + A * x + b], () => ['x^4' + s(-(a + b)) + 'x^2 + ' + a * b + ' = 0', (x) => (x * x - a) * (x * x - b)],
    () => ['abs(x' + s(c) + ') = ' + b, (x) => Math.abs(x + c) - b], () => ['abs(' + k + 'x' + s(c) + ') = x + ' + b, (x) => Math.abs(k * x + c) - x - b], () => ['√(x + ' + b + ') = x' + s(c), (x) => (x >= -b ? Math.sqrt(x + b) - x - c : NaN)], () => ['√(' + k + 'x + ' + b + ') = ' + a, (x) => (k * x + b >= 0 ? Math.sqrt(k * x + b) - a : NaN)], () => [k + '^x = ' + b, (x) => k ** x - b], () => ['e^(' + k + 'x) = ' + b, (x) => Math.exp(k * x) - b], () => ['ln(x) + ln(x + ' + a + ') = ' + 1, (x) => (x > 0 ? Math.log(x) + Math.log(x + a) - 1 : NaN)], () => ['ln(' + k + 'x + ' + b + ') = ' + c, (x) => (k * x + b > 0 ? Math.log(k * x + b) - c : NaN)],
    () => ['1/x + 1/(x + ' + a + ') = 1', (x) => (Math.abs(x * (x + a)) < 1e-9 ? NaN : (2 * x + a - x * (x + a)))], () => [a + '/(x' + s(c) + ') = ' + b, (x) => (x === -c ? NaN : a - b * (x + c))], () => ['x^' + k + ' = ' + b, (x) => x ** k - b], () => ['e^(2x) − ' + (a + b) + 'e^x + ' + a * b + ' = 0', (x) => (Math.exp(x) - a) * (Math.exp(x) - b)], () => ['sin(' + a + 'x) = 0.5', null], () => ['cos(x) = 0.' + (1 + r(8)), null], () => ['tan(x) = ' + a, null], () => ['x e^x = ' + b, (x) => x * Math.exp(x) - b], () => ['(x' + s(A) + ')/(x' + s(B === A ? B + 1 : B) + ') = ' + (a + 1), (x) => (x + A) - (a + 1) * (x + (B === A ? B + 1 : B))]])();
}
async function solve() {
  for (let i = 0; i < 10 * N; i++) {
    const [e, f] = equation(), a = await ask('solve(' + e + ', x)'), [l, w] = e.split(' = ');
    if (a.refused || /solve|undefined|no solution/i.test(a.result)) { out('solve', e, null, a.refused || a.result); continue; }
    const S = parts(first(a)).map((t) => t.replace(/^\((.*)\)$/, '$1')); let bad = '', real = [];
    for (const t of S) for (const k of /(?<![a-z])n(?![\p{L}])/iu.test(t) ? ['0', '1', '-2'] : ['']) {
      const x = k ? '((' + t + ') where n = ' + k + ')' : '(' + t + ')', n = await value(k ? '(' + t + ') where n = ' + k : t); if (!n) { bad = bad || 'not read: ' + t; continue; }
      const p = (n[1] ? '(' + n[0] + ' + ' + n[1] + 'i)' : '(' + n[0] + ')'), d = await value('(' + l.replace(/(?<!\p{L})x(?!p)/gu, p) + ') − (' + w.replace(/(?<!\p{L})x(?!p)/gu, p) + ')');
      if (!d || Math.hypot(...d) > 1e-6 * (1 + Math.hypot(...n) ** 4)) bad = bad || 'x = ' + t + ' leaves ' + (d ? d[0] : 'no value');
      if (Math.abs(n[1]) < 1e-12) real.push(n[0]);
    }
    if (f && !bad) { let p = NaN; const seen = []; for (let x = -20.00137; x < 20; x += 0.0101) { const y = f(x); if (y === 0 || y * p < 0) seen.push(x); p = y; } const lost = seen.find((x) => !real.some((y) => Math.abs(x - y) < 0.03)); if (lost !== undefined) bad = 'missing: about ' + lost.toFixed(2); }
    out('solve', e, !bad || a.result.slice(0, 120), bad);
  }
}
async function limit() {
  for (let i = 0; i < 10 * N; i++) {
    const a = 1 + r(6), b = 1 + r(6), c = 1 + r(4), k = 2 + r(3);
    const [f, p] = pick([['sin(' + a + 'x)/(' + b + 'x)', '0'], ['(1 − cos(' + a + 'x))/x^2', '0'], ['(e^(' + a + 'x) − 1)/x', '0'], ['ln(1 + ' + a + 'x)/x', '0'], ['tan(' + a + 'x)/sin(' + b + 'x)', '0'], ['(x^' + k + ' − ' + c ** k + ')/(x − ' + c + ')', String(c)], ['(√(x + ' + c * c + ') − ' + c + ')/x', '0'], ['(x − sin(x))/x^3', '0'], ['(e^x − 1 − x)/x^2', '0'], ['atan(' + a + 'x)/x', '0'], ['asin(' + a + 'x)/(' + b + 'x)', '0'], ['(' + a + '^x − 1)/x', '0'], ['(ln(x) − ln(' + c + '))/(x − ' + c + ')', String(c)], ['x^x', '1'], ['(cos(x) − 1)/(x sin(x))', '0'], ['1/ln(1 + x) − 1/x', '0'], ['1/x − 1/sin(x)', '0'],
      ['(1 + ' + a + '/x)^(' + b + 'x)', 'inf'], ['(' + a + 'x^2 + ' + b + ')/(' + c + 'x^2 + x)', 'inf'], ['x^' + k + ' e^(-x)', 'inf'], ['ln(x)/x', 'inf'], ['√(x^2 + ' + a + 'x) − x', 'inf'], ['x sin(' + a + '/x)', 'inf'], ['atan(x)', 'inf'], ['(x + ' + a + ')/√(x^2 + 1)', 'inf'], ['x (ln(x + ' + a + ') − ln(x))', 'inf'], ['x^(1/x)', 'inf'], ['tanh(' + a + 'x)', 'inf'], ['(' + a + 'x + 1)/(x − ' + b + ')', '-inf'], ['e^x × x^' + k, '-inf'], ['atan(x)', '-inf'], ['√(x^2 + ' + a + 'x) + x', '-inf'], ['(x + ' + a + ')/√(x^2 + 1)', '-inf']]);
    const angle = pick(['rad', 'rad', 'rad', 'deg', 'gra']), more = { angle }, L = await ask('limit(' + f + ', ' + p + ')', more), v = numbers(L), name = 'limit' + (angle === 'rad' ? '' : ' ' + angle);
    const far = /inf/.test(p), x = far ? [/e\^/.test(f) ? (p[0] === '-' ? '(-300)' : '300') : p[0] === '-' ? '(-1e9)' : '1e9'] : ['(' + p + ' + 1e-9)', '(' + p + ' − 1e-9)'], ys = [];
    for (const t of x) { const y = await value('(' + f + ') where x = ' + t, Object.assign({ precision: 60 }, more)); if (y) ys.push(y); }
    if (!v || !ys.length) { out(name, f + ' at ' + p, null, L.refused || L.result); continue; }
    out(name, f + ' at ' + p + (angle === 'rad' ? '' : '  [' + angle + ']'), ys.every((y) => near(y, v[0], 1e-6) || Math.hypot(y[0] - v[0][0], y[1] - v[0][1]) < 1e-6) || last(L), 'close by: ' + ys.map((y) => y[0]).join(' '));
  }
}
async function dsolve() {
  for (let i = 0; i < 5 * N; i++) {
    const a = 1 + r(5), b = 1 + r(5), c = 1 + r(4), R = pick([a + 'y', '-' + a + 'y + ' + b, a + 'x + y', 'x × y', 'y/x', 'x^2 + ' + a, a + ' − y/x', 'e^x + y', 'y^2', 'sin(x)', 'x/y', 'cos(x) × y', a + ' × y × (1 − y)', '1/(1 + x^2)']), angle = pick(['rad', 'rad', 'deg']), more = { angle }, ans = await ask('dsolve(diff(y, x) = ' + R + ', ' + c + ', 1)', more);
    if (ans.refused || /dsolve|diff|solve/.test(ans.result) || !/[xe\d]/.test(ans.result)) { out('dsolve', R, null, ans.refused || ans.result); continue; }
    const Y = first(ans).replace(/^y = /, ''); let bad = '', tried = 0; const y1 = await point(Y, '1', more), v1 = y1 && valueOf({ ok: true, result: y1, messages: [] });
    if (v1 && !near(v1, [c, 0], 1e-9)) bad = 'y(1) = ' + v1[0] + ', not ' + c;
    for (const x of ['1.05', '1.1']) { const s = await slope(Y, x, more), y = await point(Y, x, more), w = y && await value('(' + R.replace(/y/g, '(' + y + ')') + ') where x = ' + x, more); if (!s || !w) continue; tried++; if (!near(s, w, 1e-8)) bad = bad || "y' = " + s[0] + ' at ' + x + ', not ' + w[0]; }
    out('dsolve', "y' = " + R + ', y(1) = ' + c + (angle === 'rad' ? '' : '  [' + angle + ']'), tried ? !bad || Y.slice(0, 120) : null, bad || 'no value of ' + Y.slice(0, 90));
  }
}
async function taylor() {
  for (let i = 0; i < 3 * N; i++) {
    const a = 1 + r(4), f = pick(['e^(' + a + 'x)', 'sin(' + a + 'x)', 'cos(x)', 'ln(1 + x)', '1/(1 − x)', '√(1 + x)', 'atan(x)', 'e^x × sin(x)', 'tan(x)', 'x/(1 + x^2)', 'cosh(x)', '1/(1 + x)^2']), c = pick(['0', '0', '0.5']), k = 2 + r(5), T = await ask('taylor(' + f + ', x, ' + c + ', ' + k + ')');
    if (T.refused || /taylor/.test(T.result)) { out('taylor', f, null, T.refused || T.result); continue; }
    const t = first(T).replace(/\s*\+\s*O\(.*$/, ''), x = '(' + c + ' + 1e-4)', u = await value('(' + t + ') where x = ' + x), v = await value('(' + f + ') where x = ' + x), d = u && v && await value('((' + t + ') where x = ' + x + ') − 0');
    if (!d) { out('taylor', f + ' at ' + c, null, 'no value of ' + t.slice(0, 80)); continue; }
    const e = await point(t, x), g = await point(f, x), w = e && g && await value('(' + e + ') − (' + g + ')');
    out('taylor', f + ' at ' + c + ', ' + k + ' terms', (w && Math.hypot(...w) <= 1e4 * 1e-4 ** (k + 1)) || t.slice(0, 120), 'left at 1e-4: ' + (w && w[0]));
  }
}
async function extremum() {
  for (let i = 0; i < 2 * N; i++) {
    const A = r(9) - 4, B = r(9) - 4, a = 1 + r(5); if (A === B) continue;
    // f' = 6 (x − A)(x − B): 2x³ − 3(A + B)x² + 6ABx
    const [f, want] = pick([['2x^3 − 3 × (' + (A + B) + ') × x^2 + 6 × (' + A * B + ') × x', [A, B]], ['(x − (' + A + '))^2 + ' + a, [A]], ['x^2 e^(-x)', [0, 2]], ['x e^(-' + a + 'x)', [1 / a]], ['x − ' + a + ' ln(x)', [a]], ['x + ' + a * a + '/x', [a, -a]]]), X = await ask('extremum(' + f + ')'), v = numbers(X);
    out('extremum', f, v ? (v.length === want.length && want.every((w) => v.some((y) => near(y, [w, 0], 1e-9)))) || last(X) : null, want.join(', ') + (X.refused || ''));
  }
}
(async () => {
  await E.send({ cmd: 'init' }); P.connect((m) => E.ask(m));
  if (GIAC) CAS = require('./tree-doors.cjs').cas(ROOT);
  for (const p of Object.keys(LIST)) if (ONLY.includes(p)) await identities(p);
  for (const [p, f] of Object.entries({ anti, solve, limit, dsolve, taylor, extremum })) if (ONLY.includes(p)) await f();
  E.p.kill(); if (G) G.p.kill();
  const by = new Map(); for (const f of fails) { if (!by.has(f[0])) by.set(f[0], []); by.get(f[0]).push(f); }
  for (const [n, l] of by) { console.log('WRONG  ' + n + '  ×' + l.length + ' of ' + rows.get(n).right + ' right'); for (const f of l.sort((a, b) => a[1].length - b[1].length).slice(0, Number(opt('show', 4)))) console.log('   ' + f[1] + '\n      got ' + f[2] + '   ' + f[3]); }
  const never = Array.from(rows).filter(([n, o]) => (!o.right && !o.wrong) || (!PARTS.some((p) => n.startsWith(p)) && !/^Hurwitz 25/.test(n) && o.none > o.right)).map(([n]) => n); for (const n of never) console.log('NEVER ANSWERED  ' + n + '   ' + none.get(n)[0].slice(0, 200));
  if (argv.includes('--none')) for (const [n, l] of none) if (!never.includes(n)) console.log('no answer ×' + l.length + '  ' + n + '\n   ' + l.sort((a, b) => a.length - b.length).slice(0, 4).map((x) => x.slice(0, 170)).join('\n   '));
  console.log(JSON.stringify(Object.assign({ seed: SEED, formulas: rows.size }, count, { never: never.length, knownBy: Object.fromEntries(KNOWN.map((k) => [k.id, k.seen])) })));
  process.exit(count.wrong || never.length || !count.right ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
