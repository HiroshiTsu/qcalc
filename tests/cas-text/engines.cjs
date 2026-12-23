// What the page sends to Giac (cas.js toGiac) means what the calculation engine reads (2.2.1, CA-1 to CA-7 of handoff/reviews/qcalc-impl-all.md,
// the owner's decision of 12-22 10:15). Each expression is worked out as a number (30 digits) by both: the engine from the text as typed,
// Giac from toGiac's text; the two must agree. The expressions: the list below (FIXED), and random ones (a seed: the same each run) written
// with every way of leaving out ×, spaces, signs, superscripts, √ and "!". x and y are given values in both.
//   CT01 the fixed list: each agrees, or makes no request where it says so (null)
//   CT02 at least 1,000 random expressions compared, none apart
//   CT03 toGiac still sends most random expressions (it does not pass by refusing them)
//   CT07 (GT-a) random sums, products, integrals, derivatives and limits of any letter, the variable written or not
//   CT06 the derivatives
//   CT04 a decimal keeps every digit; CT05 x! = 6 is an equation, x!=6 is ≠
// Usage, from the root: node tests/cas-text/engines.cjs --giac "<command>" --engine "<command>" [--cas app/assets/cas.js] [--n 2500] [--seed 1] [--list]
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), cp = require('node:child_process'), os = require('node:os'), path = require('node:path');
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const win = {};
vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: win });
vm.runInNewContext(fs.readFileSync(opt('cas', 'app/assets/cas.js'), 'utf8'), { window: win, QalcCore: win.QalcCore });
const { toGiac } = win.QCAS;
// (2.2.1, S4: the engine is given what the page gives it, written from the same tree)
// (true: x! of any x)
const forEngine = (e) => { const t = win.QalcCore.tree.parse(e), s = t.k === 'other' || t.k === 'refused' ? null : win.QalcCore.write.forEngine(t, undefined, true); return typeof s === 'string' ? s : e; };

// what must be compared (the engine's readings of 12-22, and the functions of the table FN each with its arguments)
// (read by the tree since S4: until then not sure to be read as the engine reads them)
const READ = `√x!|5²!|1e2³|1e2e-1|√x ^2|√2^x ^y|1 / 2 x|1/ 2 x|1 /2 x|2 y/2 x|1+x y/2 x`.split('|');
const FIXED = `arcsinh(2)|arccosh(2)|arctanh(0.3)|gcd(12,8)|1/2x|1/2 x|1 / 2x|1/2 * x|1/2pi|1/2 pi|1/2(3)|1/2 (3)|1/(2)(3)|1/x(2)|1/x y|x/2y^2|x/2^2y|1/2√3|1/2√(3)|1/√3x|1/√(3)x|√3x|√(3)x|√x^2|√x²|√2^4|√(2)^4|∛8x|2√3√5|√√16|√2/3|√3 x|√3x^2|2√3x|√x²y|√2^x y|√3sin(x)|1/2√3 x
1/2sin(x)|1/sin(x)cos(x)|1/2 sin(x)|1/sin(x) cos(x)|1/2x/3y|1/2x*3y|2x/3y|x*1/2y|1/2x^3y|1/2(x+1)(x+2)|1/2x(x+1)|1/2x y|1/2 x(3)|2^3x|2^3(4)|2^3 x|2^x(3)|2^3^2|2^-3x|2^-3^2|2^√4x|2^3!x|2^sin(x)y|2^sin(x)^2|-2^2|-2x|3-2x|2*-3|2^-1/2|x²^3|x^2²|x²y|1/x²y|1/2x²|2²³|2²x³|x⁻¹|2^3²|-x²|2/-3x|2*-3x|-x²y|1/-x y|x*-y^2|3-+2x
2!3|3!x|3!(2)|3! 2|3!^2|3!²|(3)!|(2+1)!|5!!|3!!!|7!!x|1/2!x|5!/3!|2--3|2+-3|2*+3|--3|2**3|2÷3x|2∕3x|2·3x|1/2·x|x(2)|x(y+1)|e(2)|π(2)|2πx|1/2πx|πx|x π|(2)3|(2) 3|x²3|2e3|2E3|2e|2e x|2e+3|2e-x|2.5e-3x|.5x|2.x|3.|6/2(1+2)|1/3/2|2^0.5|1.5e-3|0.1234567890123456789|10^20+1
round(2.5)|round(-2.5)|round(3.5)|round(-3.4)|round(2.567,2)|round(-2.345,2)|log(8,2)|log(100)|log10(1000)|log2(8)|root(-8,3)|root(16,4)|cbrt(-27)|∛8|√2|√(4)|beta(2,3)|zeta(3)|digamma(3)|gamma(5)|gamma(1/2)|binomial(5,2)|sgn(-3)|arg(-1)|max(1,5,3)|min(4,2)|max([1,5,3])|min([4,2])|factorial(5)|erf(0.5)|erfc(0.5)|Si(1)|Ci(1)|Ei(1)
sin(1)|cos(1)|tan(1)|sec(1)|csc(1)|cot(1)|asin(0.3)|acos(0.3)|atan(2)|arcsin(0.3)|arccos(0.3)|arctan(2)|asec(2)|acsc(2)|acot(2)|acot(-2)|sinh(1)|cosh(1)|tanh(1)|asinh(2)|acosh(2)|atanh(0.3)|exp(2)^2|ln(5)|sqrt(7)|abs(-3)|floor(-2.5)|ceil(-2.5)|sin (x)|sin(x)2|sin(x)x|sin(x)^2|sin(x)²|x sin(x)
det([[1,2],[3,4]])|det([[1,2],[3,4]]^2)|det(inverse([[1,2],[3,4]]))|det(2[[1,2],[3,4]])|det([[1,2],[3,4]]^-1)|det(transpose([[1,2],[3,5]])*[[1,2],[3,4]])|det(2/[[1,2],[3,4]])|det([[1,2],[3,4]]+[[1,0],[0,1]])
sum(x^2,1,5)|sum(\\k^2,1,5,\\k)|product(x,1,5)|integrate(x^2,0,1)|integrate(\\t^2,0,2,\\t)|limit(sin(x)/x,0)|integrate(x^2/2pi,0,1)|sum(1/2x,1,4)
integrate(y^2,0,1)|integrate(\\t^2,0,1)|integrate(1/(y+1),0,1)|sum(y^2,1,5)|sum(\\k^2,1,5)|sum(1/\\k^2,1,40)|product(y,1,4)|product(\\k,1,4)|sum(3,1,5)|integrate(sum(\\k*y,1,3,\\k),0,1)|integrate(integrate(y*x,0,1,x),0,1,y)|limit(sin(x)/x,0,x)|limit(y^2,2,y)`.split(/[|\n]/);
// no request: the two do not read it the same, or what the engine reads is not sure
// (arcsinh, arccosh, arctanh and signum are asked since NG-204, as 2.2.0 asked them through the engine's text; [] is a value, NG-102)
const NONE = `2//3|2 3|x 2 3|1..2|1.5.2|1<x<3|x=y=2|x!!|x!!!|(-3)!!|[1,2]*[3,4]|[1,2]^2|[1,2][1,2]|[1,2]+1|1/[2,4]|[[1],[2]]|()|2()|(1,2)|zeta(3,2)|gamma(5,2)|digamma(3,1)|diff(x^3,x,1,2)|sin(1,2)|sin([1,2])|DROP(0)|foo(2)|km|2km|sum(i,1,5,i)|laplace(t,5,s)|limit(x,0,x,7)|partfrac(.,x)|root(8,x)|round(x,y)|beta(2)|1e99999|2* *3|eigenvalues([[1,2],[3,4]])*2|integrate(\\n*\\k,0,1)|integrate(sum(x*y,1,3),0,1)|integrate(integrate(y*x,0,1),0,1)|integrate(diff(x*y),0,1)|integrate(sum(\\a*\\k,1,3,\\a),0,1)|laplace(sin(x))|ilaplace(1/x)`.split('|');

// ---- the random expressions
let seed = parseInt(opt('seed', '1'), 10) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)], sp = () => (rnd() < 0.25 ? ' ' : '');
const number = () => pick(['2', '3', '4', '5', '7', '1.5', '0.25', '2.375', '.5', '3.', '1e2', '2.5e-1', '12']);
function atom(d) {
  const k = rnd();
  if (k < 0.3) return number();
  if (k < 0.58) return pick(['x', 'y', 'π', 'e', 'x', 'y', 'pi']);
  if (k < 0.68 && d > 0) return '(' + sum(d - 1) + ')';
  if (k < 0.84 && d > 0) return pick(['sin', 'cos', 'atan', 'exp', 'abs', 'sqrt', 'cbrt', 'tanh', 'floor', 'round', 'ceil', 'erf', 'sgn']) + pick(['', '', '', ' ']) + '(' + sum(d - 1) + ')';
  if (k < 0.88) return pick(['log2(', 'ln(', 'log(', 'log10(', 'gamma(']) + pick(['3', '4.5', 'x', '2y']) + ')';
  if (k < 0.93) return pick(['√', '∛', '√']) + (rnd() < 0.4 && d > 0 ? '(' + sum(d - 1) + ')' : pick(['2', 'x', '3x', '5y', 'x²', '2^x', '3π']));
  if (k < 0.97) return pick(['3', '4', '5']) + pick(['!', '!!', '!', '!!!']);
  return pick(['max(', 'min(']) + number() + ', ' + pick(['x', 'y', '2x']) + ')';
}
// (two factors written together without a sign: not a name, x3 or xy, nor a number, 3 5, which the engine reads as 35)
const joins = (a, b) => !(/[\d.]$/.test(a) && /^[\d.]/.test(b)) && !(/[A-Za-z]$/.test(a) && /^[A-Za-z\d.]/.test(b));
function pow(d) {
  let a = atom(d);
  const k = rnd();
  if (k < 0.12) a += pick(['²', '³', '⁻¹', '⁻²']); else if (k < 0.26) a += sp() + '^' + sp() + pick(['2', '3', '-1', '-2', 'x', '2^2', '(1/2)', '2²', '-x', 'y']);
  return (rnd() < 0.07 ? '-' : '') + a;
}
function term(d) {
  let a = pow(d);
  for (let n = pick([0, 1, 1, 2, 2, 3]); n > 0; n--) {
    const k = rnd(), b = pow(d);
    if (k < 0.4 && b[0] !== '-' && (joins(a, b) || /[A-Za-z]$/.test(a))) a += (joins(a, b) ? pick(['', '', '', ' ']) : ' ') + b;
    else a += sp() + pick(['*', '/', '/', '·', '×', '÷', '/']) + sp() + b;
  }
  return a;
}
function sum(d) {
  let a = term(d);
  for (let n = pick([0, 0, 1, 1, 2]); n > 0; n--) a += sp() + pick(['+', '-', '−']) + sp() + term(d);
  return a;
}

// (2.2.1, GT-a) a sum, a product, an integral, a derivative or a limit of one or two letters, with its variable written or not: which one
// it is then is the engine's (x, y, z, the alphabet: cas.js freeLetter); the other letter has a value in both
const ORDER = ['x', 'y', 'z', '\\a', '\\b', '\\k', '\\t', '\\u'];
function calculus() {
  let i = Math.floor(rnd() * ORDER.length), j = Math.floor(rnd() * ORDER.length);
  const kind = pick(['sum', 'product', 'integrate', 'integrate', 'diff', 'limit']), named = rnd() < 0.4 || kind === 'limit';
  if (!named && i > j) [i, j] = [j, i]; // (without its variable: the first in the order)
  const v = ORDER[i], p = i === j ? '' : ORDER[j];
  const f = () => pick(['V^2', '2V', 'V/2', '1/V', 'V²', '(V+1)', '√(V)', 'V^3/4', 'e^(-V)', 'sin(V)', '1/2V', '3', 'cos(2V)', '1/(V+2)']).replace('V', () => v);
  let e = f() + (rnd() < 0.6 ? pick(['+', '-', '*', ' + ']) + f() : '');
  if (p) e = pick(['P*(E)', '(E)/P', '(E)+P', 'P^2+(E)', '(E)P']).replace('P', () => p).replace('E', () => e);
  const V = named ? ', ' + v : '';
  if (kind === 'diff') return { e: 'diff(' + e + V + ')', p, v };
  if (kind === 'limit') return { e: 'limit(' + e + ', 2' + V + ')', p };
  return { e: kind + '(' + e + ', ' + (kind === 'integrate' ? '1, 2' : '1, 4') + V + ')', p };
}

// ---- the two engines
const ended = [];
function ask(cmd, reqs) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'cas-text-')), got = new Map();
  const c = cmd.split(' ').map((x) => (fs.existsSync(x) ? path.resolve(x) : x)), env = Object.assign({}, process.env, { HOME: home, XDG_DATA_HOME: home + '/d', XDG_CONFIG_HOME: home + '/c' });
  for (let left = reqs; left.length;) { // (an engine that ended: a new one for the rest)
    fs.writeFileSync(home + '/in', left.map((x) => JSON.stringify(x)).join('\n') + '\n');
    const fd = fs.openSync(home + '/in', 'r'), o = cp.spawnSync(c[0], c.slice(1), { stdio: [fd, 'pipe', 'ignore'], encoding: 'utf8', maxBuffer: 1 << 28, env, cwd: home });
    fs.closeSync(fd);
    if (o.error) throw o.error;
    let n = 0;
    for (const l of o.stdout.split('\n')) { let j = null; try { j = JSON.parse(l); } catch (e) { continue; } if (j.event) continue; got.set(j.id, j); n++; }
    if (n >= left.length) break;
    if (n && got.get(left[n - 1].id).restart) { left = left.slice(n); continue; }
    got.set(left[n].id, { ok: false, error: 'ended' }); ended.push(left[n].expr);
    left = left.slice(n + 1);
  }
  fs.rmSync(home, { recursive: true, force: true });
  return got;
}
const X = '13/10', Y = '7/10';
// (the values written into Giac's text, which has every parenthesis: subst(abs(f), x, …) works abs out with the letter first)
// (x is the function's own variable there: no value put in it)
const BOUND = /^(?:sum|product|integrate|limit|diff)\(/;
function numbers(list, value) { // (value: the letter with a value in each, or the default: x and y, none for a variable of its own)
  const g = list.map((e) => toGiac(e)), sent = list.map((e, i) => i).filter((i) => g[i] !== null);
  const L = list.map(forEngine);
  const gr = ask(opt('giac'), sent.map((i) => ({ id: i, cmd: 'approx', expr: value ? (value[i] ? g[i].replace(new RegExp('(?<![A-Za-z0-9_])' + value[i].replace('\\', '') + '(?![A-Za-z0-9_])', 'g'), '(' + Y + ')') : g[i]) : BOUND.test(list[i]) ? g[i] : g[i].replace(/\bx\b/g, '(' + X + ')').replace(/\by\b/g, '(' + Y + ')'), digits: 30, timeout: 10000 })));
  const er = ask(opt('engine'), sent.map((i) => ({ id: i, cmd: 'calc', preview: true, expr: value ? (value[i] ? '(' + L[i] + ') where ' + value[i] + ' = ' + Y : L[i]) : BOUND.test(list[i]) ? L[i] : '(' + L[i] + ') where x = ' + X + ' and y = ' + Y, timeout: 10000, opts: { angle: 'rad', approx: 'approx', precision: 30, fraction: 'decimal', units: 'none' } })));
  return list.map((e, i) => (g[i] === null ? { e, g: null } : { e, g: g[i], giac: (gr.get(i) || {}).ok ? String(gr.get(i).result) : null, eng: (er.get(i) || {}).ok && !er.get(i).timeout ? String(er.get(i).result) : null, why: (gr.get(i) || {}).error }));
}
// a complex number in text as [re, im] (doubles: the comparison only), or null
function complex(t) {
  let s = String(t).replace(/\s+/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/\*?10\^\(?(-?\d+)\)?/g, 'e$1').replace(/E/g, 'e').replace(/^≈/, '');
  if (/^[-+]?i$/.test(s)) s = s.replace('i', '1i');
  const m = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)?(?:([-+]?(?:(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)?)\*?i)?$/.exec(s);
  if (!m || !s) return null;
  if (m[1] !== undefined && m[2] === undefined && /i$/.test(s)) return [0, parseFloat(m[1])];
  return [m[1] ? parseFloat(m[1]) : 0, m[2] === undefined ? 0 : /^[-+]?$/.test(m[2]) ? parseFloat(m[2] + '1') : parseFloat(m[2])];
}
function verdict(r) {
  const a = r.giac === null ? null : complex(r.giac), b = r.eng === null ? null : complex(r.eng);
  if (!a || !b || ![...a, ...b].every(Number.isFinite)) return 'skip';
  const size = Math.max(Math.hypot(...a), Math.hypot(...b), 1e-12);
  return Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-9 * size ? 'same' : 'apart';
}
let failed = 0;
const check = (id, ok, what, got) => { console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + what + (ok ? '' : '  ← ' + JSON.stringify(got).slice(0, 3000))); if (!ok) failed++; };

const fx = numbers(FIXED.concat(READ)), bad = fx.filter((r) => r.g === null || verdict(r) !== 'same'), kept = NONE.filter((e) => toGiac(e) !== null);
check('CT01', !bad.length && !kept.length, (FIXED.length + READ.length) + ' fixed expressions agree, ' + NONE.length + ' make no request', { bad: bad.map((r) => [r.e, r.g, r.giac, r.eng, r.why]), kept: kept.map((e) => [e, toGiac(e)]) });
const n = parseInt(opt('n', '2500'), 10), list = Array.from({ length: n }, () => (rnd() < 0.5 ? term(1) : sum(1))), rr = numbers(list), by = { same: [], apart: [], skip: [] };
for (const r of rr) if (r.g !== null) by[verdict(r)].push(r);
const none = rr.filter((r) => r.g === null).length;
console.log('random: ' + n + ', compared ' + (by.same.length + by.apart.length) + ', apart ' + by.apart.length + ', one of the two gives no number ' + by.skip.length + ', no request ' + none);
if (process.argv.includes('--list')) { for (const r of by.skip.slice(0, 40)) console.log('  skip', JSON.stringify([r.e, r.g, r.giac, r.eng, r.why])); for (const r of rr.filter((q) => q.g === null).sort((a, b) => a.e.length - b.e.length).slice(0, 60)) console.log('  none ' + r.e); }
check('CT02', by.same.length >= 1000 && !by.apart.length, 'at least 1,000 random expressions agree, none apart', by.apart.sort((a, b) => a.e.length - b.e.length).slice(0, 25).map((r) => [r.e, r.g, r.giac, r.eng]));
check('CT03', none <= n * 0.15, 'at most 15 % of the random expressions make no request (' + none + ')', none);
const all = Array.from({ length: Math.max(200, Math.round(n / 5)) }, calculus), cl = all.filter((c) => !c.v), dl = all.filter((c) => c.v);
// (a derivative: each engine's own, then its value at 13/10)
const bare = (v) => v.replace('\\', ''), dg = dl.map((c) => toGiac(c.e)), at = (c, l) => (l === c.v ? '13/10' : Y);
const g1 = ask(opt('giac'), dg.map((g, i) => ({ id: i, cmd: 'eval', expr: g, timeout: 5000 })).filter((r) => r.expr !== null)), e1 = ask(opt('engine'), dl.map((c, i) => ({ id: i, cmd: 'calc', preview: true, expr: forEngine(c.e), opts: { approx: 'exact', precision: 30, fraction: 'decimal', units: 'none' }, timeout: 5000 })));
const put = (t, c) => [c.v, c.p].filter(Boolean).reduce((s, l) => s.replace(new RegExp('(?<![A-Za-z0-9_])' + bare(l) + '(?![A-Za-z0-9_])', 'g'), '(' + at(c, l) + ')'), t);
const g2 = ask(opt('giac'), dl.map((c, i) => ({ id: i, cmd: 'approx', digits: 30, expr: put(String((g1.get(i) || {}).result), c), timeout: 5000 })));
const e2 = ask(opt('engine'), dl.map((c, i) => ({ id: i, cmd: 'calc', preview: true, expr: '(' + (e1.get(i) || {}).result + ')' + ' where ' + [c.v, c.p].filter(Boolean).map((l) => l + ' = ' + at(c, l)).join(' and '), opts: { angle: 'rad', approx: 'approx', precision: 30, fraction: 'decimal', units: 'none' }, timeout: 5000 })));
const cr = numbers(cl.map((c) => c.e), cl.map((c) => c.p)).concat(dl.map((c, i) => (dg[i] === null ? { e: c.e, g: null } : { e: c.e, g: dg[i], giac: String((g2.get(i) || {}).result), eng: String((e2.get(i) || {}).result), why: [(g1.get(i) || {}).result, (e1.get(i) || {}).result] }))), cb = { same: [], apart: [], skip: [] };
for (const r of cr) if (r.g !== null) cb[verdict(r)].push(r);
console.log('sums, products, integrals, derivatives, limits: ' + all.length + ', compared ' + (cb.same.length + cb.apart.length) + ', apart ' + cb.apart.length + ', no number ' + cb.skip.length + ', no request ' + cr.filter((r) => r.g === null).length);
if (process.argv.includes('--list')) for (const r of cb.skip.slice(0, 20)) console.log('  skip', JSON.stringify([r.e, r.g, r.giac, r.eng, r.why]));
check('CT07', cb.same.length >= all.length * 0.8 && !cb.apart.length, 'at least 80 % of them agree, none apart', cb.apart.sort((a, b) => a.e.length - b.e.length).slice(0, 25).map((r) => [r.e, r.g, r.giac, r.eng]));
const df = ask(opt('giac'), [['diff(x^3,x)', '12'], ['diff(x^3)', '12'], ['diff(x^4,x,2)', '48'], ['diff(x/2pi,x)', '1/(2*pi)']].map(([e, v], i) => ({ id: i, cmd: 'eval', expr: 'simplify(subst(' + toGiac(e) + ',x,2)-(' + v + '))', timeout: 5000 })));
check('CT06', [0, 1, 2, 3].every((i) => (df.get(i) || {}).result === '0'), 'diff(x^3,x), diff(x^3), diff(x^4,x,2), diff(x/2pi,x) at x = 2', [...df.values()]);
if (ended.length) console.log('an engine ended on: ' + JSON.stringify(ended.slice(0, 10)));
// (each long number less its value made of short pieces: 0)
const long = ['1234567890123456789', '123456789012345678901', '100000000000000000000000000000000000001', '999999999999999999999999999999000000000000000000000000000001'];
const lg = ask(opt('giac'), long.map((d, i) => ({ id: i, cmd: 'eval', expr: toGiac(d) + '-(' + d.match(/.{1,9}/g).reduce((a, q) => '((' + a + ')*10^' + q.length + '+' + q.replace(/^0+(?=\d)/, '') + ')', '0') + ')', timeout: 5000 })));
const dec = toGiac('laplace(1.23456789012345678901*t, t, s)');
check('CT04', dec === 'laplace(((123456*10^15+789012345678901)/10^20)*t,t,s)' && long.every((e, i) => (lg.get(i) || {}).result === '0'), 'a decimal as a fraction with every digit; whole numbers of 19 to 60 digits exact in Giac', [dec, ...lg.values()]);
check('CT05', toGiac('solve(x! = 6, x)') === 'solve(factorial(x)=6,x)' && toGiac('solve(x!=6, x)') === 'solve(x!=6,x)' && toGiac('solve(x!!=6, x)') === null, 'x! = 6 an equation, x!=6 is ≠', [toGiac('solve(x! = 6, x)'), toGiac('solve(x!=6, x)')]);
console.log(JSON.stringify({ failed }));
process.exitCode = failed ? 1 : 0;
