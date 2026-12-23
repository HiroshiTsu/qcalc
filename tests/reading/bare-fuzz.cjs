// (2.2.1, NG-424) A function without brackets and the values after it, log 8, 2 and gcd 12, 18, in expressions made by chance, against the answers of 2.2.0: the second look at NG-235
// (bare-args.cjs has each function alone and the shapes written by hand; here they are mixed). Sums, products, powers, brackets, functions around it, [ ], | |, units, variables, #n, ans, "to",
// "where", and the decimal comma with its ";".
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C DIR
//   READ_ENGINE=… node tests/reading/bare-fuzz.cjs DIR [--old-engine FILE] [--n 2000] [--seed 1] [--out FILE] [--also FILE: expressions, one a line]
// What is written: a value without a word that is another one (2.2.0 is asked without the space before a comma: max 3 , 5 was a row; or a mistake where 2.2.0 had a value), by its kind; the refused with two ways are counted, and each way must be read.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const HOOK = 'window.qa = { formatProblem, normalizeExpr, expandHistRefs, normalizeJa, histStore, core: QalcCore, vars: (l) => { definedVars.clear(); l.forEach((n) => definedVars.add(n)); } };';
const LANGS = { dot: ['en-US', 'dot', 'en'], comma: ['de-DE', 'comma', 'de'] };
const LINES = [['8', '8'], ['2', '2'], ['12 + 6', '18'], ['1/4', '0.25'], ['3 m', '3 m']], VARS = { zz: '8', vv: '2', kk: '12' };

// ---------------------------------------------------------------- the expressions
let state = Number(opt('seed', 1)) * 7919 + 17;
const rnd = (n) => { state = (Math.imul(state ^ (state >>> 15), 2246822519) + 0x9e3779b9) | 0; let t = state ^ (state >>> 13); t = Math.imul(t, 3266489917); return ((t ^ (t >>> 16)) >>> 0) % n; };
const one = (l) => l[rnd(l.length)], chance = (p) => rnd(100) < p;
const TWO = ['log', 'log', 'log', 'gcd', 'gcd', 'lcm', 'max', 'min', 'mean', 'root', 'round', 'mod', 'atan2', 'comb', 'perm', 'hypot', 'median', 'stdev', 'powmod', 'binomial', 'div', 'total', 'beta', 'gammainc', 'power'];
const ONE = ['sin', 'ln', 'sqrt', '√', 'cos', 'abs', 'exp', 'log2', 'log10', 'cbrt', 'floor', 'tan', 'arctan', 'gamma', 'log₂'];
const num = () => one(['2', '3', '8', '12', '18', '5', '100', '2.5', '0.5', '27', '10', '64', '1.25', '7']);
function atom() {
  const k = rnd(100);
  if (k < 62) return num();
  if (k < 68) return one(['zz', 'vv', 'kk']);
  if (k < 74) return one(['#1', '#2', '#3', '#4']);
  if (k < 77) return one(['π', 'e', 'pi']);
  if (k < 81) return '-' + num();
  if (k < 85) return num() + one([' m', 'm', ' km', ' kg', ' s', '%', '°', 'k']);
  if (k < 90) return num() + one(['^2', '²', '^vv', '!', '^0.5', '^-1']);
  if (k < 94) return '(' + num() + one([' + ', '+', ' × ', '/', '^']) + num() + ')';
  if (k < 97) return '|' + one(['-', '']) + num() + '|';
  return one(ONE) + one([' ', '(']) + num();
}
const close = (t) => { let d = 0; for (const c of t) d += '([{'.includes(c) ? 1 : ')]}'.includes(c) ? -1 : 0; return t + ')'.repeat(Math.max(0, d)); };
const operand = () => { const x = close(atom()), k = rnd(100); return k < 78 ? x : x + one(['*', '×', '/', ' × ', ' / ', '+', '-', ' + ', ' - ', '^', ' ', '÷', '·']) + close(atom()); };
function bare() {
  const f = one(TWO), n = ['powmod'].includes(f) ? 3 : ['log', 'root', 'mod', 'atan2', 'comb', 'perm', 'hypot', 'binomial', 'div', 'rem', 'beta', 'gammainc', 'power', 'round'].includes(f) ? (chance(92) ? 2 : 3) : 2 + rnd(3) % 2 + (chance(10) ? 1 : 0);
  return f + (chance(6) ? one(['²', '^2']) : '') + ' ' + Array.from({ length: n }, operand).join(one([', ', ', ', ', ', ',', ' , ']));
}
function made() {
  let t = bare();
  for (let i = chance(72) ? 1 + rnd(2) : 0; i > 0; i--) {
    const k = rnd(17);
    if (k === 0) t = close(atom()) + one([' + ', '+', ' - ', ' × ', '×', '*', ' / ', '/', '^', ' ', '']) + t;
    else if (k <= 3) t = t + one([' + ', '+', ' - ', '-', ' × ', '×', '*', ' / ', '/', '^', ' ']) + close(atom());
    else if (k === 4) t = '(' + t + ')';
    else if (k === 5) t = '(' + t + ')' + one(['^2', '²', '!', ' × 3', '/2', ' + 1', '%', ' vv']);
    else if (k === 6) t = one(ONE) + '(' + t + ')';
    else if (k === 7) t = one(ONE) + ' ' + t;
    else if (k === 8) t = one(TWO) + '(' + t + one([', ', ',']) + num() + ')';
    else if (k === 9) t = one(TWO) + '(' + num() + ', ' + t + ')';
    else if (k === 10) t = '[' + t + ']';
    else if (k === 11) t = '|' + t + '|';
    else if (k === 12) t = t + one([' to hex', ' to fraction', ' to bin', ' to cm', '→hex', ' to 3 digits']);
    else if (k === 13) t = t.replace(/(?<![\d.#])\d+(?![\d.])/, 'x') + ' where x = ' + num();
    else if (k === 14) t = t + one([' = ', ' > ', ' < ', ' and ', ' or ']) + num();
    else if (k === 15) t = bare() + one([' + ', ' - ', ' × ', ', ', '; ']) + t;
    else t = t + one(['!', '²', '^2', '%', ' m', ' ', ',', ', ']);
  }
  return t;
}
const toComma = (t) => t.replace(/,/g, ';').replace(/\./g, ',');

// ---------------------------------------------------------------- one version
async function version(root, engine) {
  const at = engine ? { EXE: engine, QEMU: null } : engineOf(root, root !== ROOT);
  const P = Object.fromEntries(Object.entries(LANGS).map(([k, l]) => [k, pageVm(path.join(root, 'app/assets'), ...l, [], HOOK, {})])), V = { P };
  const names = async () => { for (const [k, v] of Object.entries(VARS)) await V.E.ask({ cmd: 'calc', expr: k + ' := ' + v, opts: OPTS, store: true }); };
  V.start = async () => { V.E = new Engine(at); await V.E.send({ cmd: 'init' }); await names(); };
  for (const p of Object.values(P)) { p.vars(Object.keys(VARS)); p.histStore.set(LINES.map(([expr, result], i) => ({ n: i + 1, expr, result, approx: false, base: 10, angle: 'rad', msgs: [], t: 0 }))); }
  V.sent = (t, comma) => { const p = comma ? P.comma : P.dot; try { const j = p.normalizeJa(t), no = p.formatProblem(j); if (no) return { no: String(no) }; const x = p.expandHistRefs(p.normalizeExpr(j), 9); return x.error ? { no: String(x.error) } : { expr: x.expr }; } catch (e) { return { no: 'THROWS ' + e.message }; } };
  V.ask = async (t, comma) => {
    const s = V.sent(t, comma); if (s.no) return s;
    if (V.E.p.exitCode !== null || V.E.p.killed) await V.start(); // (it ended itself after a calculation that did not stop: the variables again)
    let late; const r = await Promise.race([V.E.ask({ cmd: 'calc', expr: s.expr, opts: Object.assign({}, OPTS, { precision: 12 }), timeout: 4000, max_chars: 1500 }), new Promise((yes) => { late = setTimeout(() => yes('late'), 9000); })]); clearTimeout(late);
    if (r === 'late') { V.E.p.kill('SIGKILL'); await V.start(); return { expr: s.expr, no: 'TIME' }; }
    if (!r) { const c = V.E.crashed; V.E.crashed = null; await V.start(); return { expr: s.expr, no: 'CRASH ' + c }; }
    const said = (r.messages || []).map((m) => String(m.text)), error = !r.ok || r.timeout || (r.messages || []).some((m) => m.type === 'error');
    return error ? { expr: s.expr, no: r.timeout ? 'TIME' : said[0] || String(r.error) } : { expr: s.expr, v: String(r.result).replace(/\s+/g, ' '), said };
  };
  await V.start();
  return V;
}
const NUM = /−?\d+(?:\.\d+)?(?:\s?×\s?10[⁻⁰¹²³⁴-⁹]+|E−?\d+)?/g;
function same(a, b) {
  if (a === b) return true;
  const of = (t) => { const l = t.split(/ [≈=] /).pop(); return [l.replace(NUM, '#').replace(/\s/g, ''), (l.match(NUM) || []).map((x) => Number(x.replace(/−/g, '-').replace(/\s?×\s?10([⁻⁰¹²³⁴-⁹]+)/, (m, e) => 'E' + e.replace(/⁻/, '-').replace(/[⁰¹²³⁴-⁹]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)))))]; }, [x, l] = of(a), [y, m] = of(b);
  return x === y && l.length === m.length && l.every((v, i) => Math.abs(v - m[i]) <= 1e-8 * Math.max(1e-300, Math.abs(m[i])));
}
// other than in 2.2.0, looked at one by one (12-24): the reasons. What has none is written, and the exit status is 1
const FN = '(?:' + Array.from(new Set(TWO)).join('|') + ')', WHY = [
  ['an answer (#n) as the first value: a row in 2.2.0, log #1, 2 is log 8, 2 now (NG-427)', (r) => new RegExp(FN + '(?:²|\\^2)? #\\d').test(r.t)],
  ['a comparison, and, or: 2.2.0 split the values at it', (r) => /[<>=]| and | or /.test(r.t)],
  ['a comma or a sign at the end is left out (D-144); 2.2.0 had a 0 there', (r) => /[,;]\s*\)*\s*(?:to|→|$|[×*/+²!%^|÷-])/.test(r.t)],
  ['gcd, lcm, round and then a sign: 2.2.0 lost a part, gcd 12, 18 + 1 was 6', (r) => /(?:gcd|lcm|round)²? [^,;]*[,;].*[-+×*÷/· ]/.test(r.t)],
  ['| | after a comma: 2.2.0 took it for "or"', (r) => /\|/.test(r.t)],
  ['the first value ends with !: a row in 2.2.0', (r) => /!²?\s*[,;]/.test(r.t)],
  ['the factorial of a value that is not whole is worked out', (r) => /factorial/.test(r.o.v + r.w.v)],
  ['min is the minute, in both', (r) => /min/.test(r.t)],
  ['a power after %, °, ! or a bracket: of all of it (NG-9)', (r) => /[%°)!]\)?(?:\^|²)/.test(r.t)],
  ['7mod 5, 2: mod stands between two values', (r) => /[\p{L}\d)](?:mod|div) /u.test(r.t)],
  ['gammainc of a large value: the engine works it out', (r) => /igamma/.test(r.o.v)]
];
(async () => {
  const O = await version(path.resolve(argv[0]), opt('old-engine', '')), W = await version(ROOT), seen = new Set(), rows = [], count = {}, T = [];
  if (opt('also', '')) T.push(...fs.readFileSync(opt('also', ''), 'utf8').split('\n').filter(Boolean));
  for (let i = 0, n = Number(opt('n', 2000)); i < n * 3 && T.length < n; i++) { const t = made(); if (t.length <= 60 && !seen.has(t)) { seen.add(t); T.push(t); } }
  for (const [i, t] of T.entries()) {
    const comma = opt('comma', '') === 'all' || i % 4 === 3, q = comma && !(opt('also', '') && t.includes(';')) ? toComma(t) : t, o = await O.ask(q.replace(/ +([,;])/g, '$1'), comma), w = await W.ask(q, comma);
    let d = o.no && w.no ? 'none' : o.no ? 'gained' : w.no ? (/^TIME/.test(w.no) ? 'time' : /CRASH|THROWS/.test(w.no) ? 'crash' : 'refused') : same(o.v, w.v) ? 'same' : o.said.length ? 'other, 2.2.0 had a word' : w.said.length ? 'other, with a word' : 'OTHER';
    // the same expression typed with the other sign for decimals is read the same
    if (!comma && !/\[/.test(t)) { const c = W.sent(toComma(t), true), s = W.sent(t); if ((c.expr || 'no') !== (s.expr || 'no')) rows.push({ d: 'COMMA', t, o: { v: s.expr || s.no }, w: { v: c.expr || c.no } }); }
    if (d === 'refused') { const m = /: (?:type|schreibe[n]?(?: Sie)?) (.+) (?:or|oder) (.+)$/.exec(w.no); if (m) { d = 'two ways'; const v = []; for (const x of [m[1], m[2]]) { const y = await W.ask(x, comma); v.push(y.no ? 'NO ' + y.no : y.v); } w.ways = v; if (v.some((x) => x.startsWith('NO '))) d = v[0].startsWith('NO ') || !same(v[0], o.v) ? 'WAY NOT READ, first another' : 'WAY NOT READ, first as 2.2.0'; else if (!v.some((x) => same(x, o.v))) d = 'ways, none of 2.2.0'; } }
    count[d] = (count[d] || 0) + 1;
    if (opt('all', '') || !['same', 'none'].includes(d)) rows.push({ d, t: q, comma, o, w });
  }
  if (opt('out', '')) fs.writeFileSync(opt('out', ''), rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  const why = {}, none = rows.filter((r) => { const w = r.d === 'OTHER' ? WHY.find((q) => q[1](r)) : r.d === 'COMMA' || r.d === 'crash' ? null : [r.d]; if (w) why[w[0]] = (why[w[0]] || 0) + 1; return !w; });
  for (const [k, n] of Object.entries(why)) console.log(String(n).padStart(6) + '  ' + k);
  for (const r of none.slice(0, Number(opt('show', 60)))) console.log('NO REASON  ' + r.d + '  ' + r.t + '   2.2.0: ' + (r.o.v || r.o.no) + '   now: ' + (r.w.v || r.w.no));
  console.log(JSON.stringify({ expressions: T.length, count, none: none.length }));
  O.E.p.kill(); W.E.p.kill(); process.exit(none.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
