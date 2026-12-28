// F-1 of handoff/plan/refactor-prevention-221.md (appendix F, 2.2.1; the owner's decision of 12-22): the readers of an expression side by
// side. An expression made at random is read in three ways, and each must give the value of the first:
//   typed   as typed in the field → normalizeExpr, engineForm (the page) → the engine
//   drawn   as typed → the notation (QMath.toTeX, app/assets/mathview.js) → the textbook input's reader (read-back.cjs, as the page's
//           Bridge.readTeX) → as typed
//   asked   an expression with gcd or lcm: the engine asked without what the page works out first (engineForm; GC-1, 2.2.1)
//   tool    an expression in x: the reader of the tools' f(x) (fxParse, app/assets/it.js), at three x
// A reader may refuse (the text is then said to be not understood): counted, not a difference. A difference is made as short as it can be
// (letters taken away while the values still differ) and listed; tests/reading/known.json holds those left as they are, with why. A new
// reader of expressions is added here (READERS).
//   node tests/reading/reading-cross.cjs --divided [--full]   (every form of a product divided, MV-F)
//   node tests/reading/reading-cross.cjs [tree] [--n 1500] [--seed 1] [--jobs 2] [--all] [--expr "√2x+1"]
// The engine: app/jniLibs/arm64-v8a/libqalcengine.so (READ_ENGINE: another), under qemu-aarch64 where the computer is not arm64.
// Exit code 0 only when every expression was compared, none differs but the known ones, and enough of them were read by each reader.
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { pageVm } = require('../lib/page-vm.cjs');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const ROOT = args[0] && !args[0].startsWith('--') ? path.resolve(args[0]) : path.join(__dirname, '../..');
const N = Number(opt('n', 1500)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length)));
const KNOWN = JSON.parse(fs.readFileSync(path.join(__dirname, 'known.json'), 'utf8')).map((k) => Object.assign(k, { re: new RegExp(k.form, 'u'), seen: 0 }));

// ---------------------------------------------------------------- the readers
const ASSETS = path.join(ROOT, 'app/assets');
const page = pageVm(ASSETS, 'en-US', 'dot', 'en', [], 'window.qa = { normalizeJa, normalizeExpr, engineForm, formatProblem, toDisplay, toInternal, functions: QalcCore.functions, useDefined: QalcCore.symbols.useDefined };', {});
const W = { window: {} };
vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(fs.readFileSync(path.join(ASSETS, f), 'utf8'), W);
const IT = { document: { createElement: () => ({}), head: { append() { } } } };
IT.window = IT;
vm.createContext(IT);
// (Math of the tools: a step that loses its digits — sin of a large number, a result near 0 that is 0 — is noted: no comparison then)
let lossy = false;
IT.lossy = () => { lossy = true; };
vm.runInContext("for (const f of ['sin', 'cos', 'tan']) { const g = Math[f]; Math[f] = (v) => { const r = g(v); if (Math.abs(v) > 1e5 || Math.abs(r) < 1e-9) lossy(); return r; }; } const l = Math.log; Math.log = (v) => { if (v === Infinity) lossy(); return l(v); };", IT);
for (const f of ['qalc-core.js', 'it.js']) vm.runInContext(fs.readFileSync(path.join(ASSETS, f), 'utf8'), IT); // (the core: it.js reads f(x) by its tree, S4)
IT.QIT.add('x', () => 0);
IT.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: page.toInternal, toDisplay: page.toDisplay, decSign: (t) => t });
const X = [1.7, 0.6, 3];
const TREE = require('./read-tree.cjs'); // (READ=tree: the new way, plan/one-parser-221; a form not read into a tree has no value here, and is counted)
const forEngine = (t) => { if (!TREE.on) return page.engineForm(page.normalizeExpr(t)).expr; const r = TREE.read(page, t); return r.refused ? '(' + r.refused + ')' : r.expr; };
const refused = (t) => !!page.formatProblem(t);
const readBack = require('./read-back.cjs')(W.window);
const drawn = (t) => {
  const r = W.window.QMath.toTeX(page.normalizeExpr(t), { unk: true });
  return r ? page.toDisplay(readBack(r.tex)) : null;
};
// (an expression is made with ⟦ ⟧ for the bars, which |…| alone does not tell apart)
const typedOf = (made) => made.replace(/[⟦⟧]/g, '|');
const TAKES = /(?:[√∛∜]|(?<!\p{L}|0(?=x)|0x[\dA-F]*)[xe]?(?:\p{L}+(?:10|2)?|log[₁₀₂]+))(?:[²³]|\^[23]|\^\([23]\))?$/u;
const takes = (before) => { const h = TAKES.exec(before.trimEnd()); return !!h && !/^(?:x|e|pi|π|k|mod|rem)(?:[²³]|\^\S*)?$/.test(h[0]); };
// (bars that can be read in another way too: |x|π|7| and ||9||2| paired otherwise, x||(2)|!| with || for "or", and 2|x|3, "or" twice)
const clear = (made) => {
  if (/⟧!+ ?[²³⁻^]|\^(?:-?[\dx]+|\([^()]*\)) ⟦[^⟦⟧]*⟧!/.test(made)) return false; // (sin|1|!² is sin((1!)²), cos^-2 |x|!: the brackets put here for the bars would be another reading)
  const at = [];
  for (let i = 0; i < made.length; i++) {
    if (made[i] === '⟧') { if (at.pop() && /⟦\d+$/.test(made.slice(0, i)) && /^\s*[\p{L}\d(√∛∜⟦]/u.test(made.slice(i + 1)) && !/^\s*(?:mod|rem)/.test(made.slice(i + 1))) return false; continue; }
    if (made[i] !== '⟦') continue;
    const after = /[\p{L}\p{N})!%⟧²³]\s*$/u.test(made.slice(0, i)) && !/(?:mod|rem)\s*$/.test(made.slice(0, i)) && !takes(made.slice(0, i));
    if (after && (at.length || made[i + 1] === '⟦')) return false;
    at.push(after);
  }
  return true;
};
function asAbs(made) {
  let s = made;
  for (let m; (m = /( *)⟦([^⟦⟧]*)⟧((?:[²³⁻¹]|\^ ?(?:-?(?:\d+|x)|\((?:[^()⟦⟧]|\([^()⟦⟧]*\))*\)))*)(!*)/.exec(s));) {
    const before = s.slice(0, m.index), own = takes(before), root = /[√∛∜]\s*$/.test(before); // (D-137: ln|x|! is ln(|x|!), √|x|! (√|x|)!)
    s = before + (own ? '(abs(' + m[2] + ')' + m[3] + (root ? ')' + m[4] : m[4] + ')') : m[1] + '(abs(' + m[2] + '))' + m[3] + m[4]) + s.slice(m.index + m[0].length);
  }
  return s;
}
const g2 = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const worked = (t) => t.replace(/(gcd|lcm)\(\s*(\d+(?:\s*,\s*\d+)+)\s*\)/g, (all, f, l) => { const n = l.split(',').map((x) => BigInt(x.trim())); return 'abs(' + (f === 'gcd' ? n.reduce(g2) : n.reduce((a, b) => (a && b ? (a / g2(a, b)) * b : 0n))) + ')'; });
// each: (typed, as made) → { expr } for the engine, { f } a function of x, or null: refused
const notBack = new Set();
const READERS = {
  // ((2.2.1, S5) what is drawn is read back: one that is not is a fault, there is no second reader behind it. A box is no fault: 2+3= is drawn with one)
  drawn: (t) => { let d = null; try { d = drawn(t); } catch (e) { if (!/box is still empty/.test(e.message)) notBack.add(t); return null; } return d === null || refused(d) ? null : { expr: forEngine(d), as: d }; },
  // (GC-1) gcd and lcm of numbers against their values as another function, abs(4): 2 gcd(12, 8) was sent as 2 4
  asked: (t) => (/gcd|lcm/.test(t) && !/sum|product/.test(t) && worked(t) !== t ? { expr: forEngine(worked(t)) } : null),
  // ((2.2.1, AB-1) |x| written abs(x) by the marks the expression was made with: √|-16| was √0 − 16. After a root or a name it is its operand with its power)
  bars: (t, made) => (made.includes('⟦') && clear(made) ? {
    expr: forEngine(asAbs(made)), as: asAbs(made) } : null),
  // (log is log10 in the tools, by decision: FX-G)
  tool: (t) => { let f; if (/log(?![\d₀-₉])/.test(t)) return null; try { f = IT.QIT.h.fxParse(t); } catch (e) { return null; } return f ? { f: (x) => { const v = f({ x }); return typeof v === 'number' ? v : NaN; } } : null; }
};

const { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs'); // (the engine, and the value of its answer)
const AT = engineOf(ROOT);

// ---------------------------------------------------------------- an expression at random (the seed fixed: the same ones each time)
let seed = SEED * 7919 + 13;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % n; };
const pick = (a) => a[rnd(a.length)];
const sp = () => pick(['', '', '', ' ']);
const digit = () => String(1 + rnd(9));
const number = () => pick([digit, digit, digit, () => digit() + rnd(10), () => digit() + '.' + digit(), () => '0.' + digit(), () => digit() + 'e' + pick(['', '-', '+']) + (1 + rnd(3)), () => '0x' + pick(['F', '1E', 'A2']), () => '.' + digit()])();
// (plain: only what the tools' f(x) knows, so that enough expressions are compared with it)
let plain = false;
const TOOLFN = ['sin', 'cos', 'tan', 'ln', 'exp', 'sqrt', 'abs', 'tanh', 'log10', 'log2', 'exp2', 'exp10'];
const FN2 = ['gcd', 'lcm', 'gcd', 'lcm', 'max', 'min'];
const FN_TWO = ['log', 'round']; // ((2.2.1, fix/atan2-forms-221) those with a second value, without brackets: log 100 + 1 lost its 1)
// (all those of the core's list but log and round, FN_TWO, and arcsec, the arcsecond without brackets)
const FN = page.functions.BARE_NAMES.filter((n) => !/^(?:log|round|arcsec)$/.test(n)).concat(['gamma', 'erf', 'sgn']);
// small: an operand that keeps the values small (an exponent, under a factorial)
const small = () => pick([() => String(1 + rnd(3)), () => String(1 + rnd(4)), () => '-' + (1 + rnd(3)), () => '(1' + sp() + '/' + sp() + (2 + rnd(3)) + ')', () => 'x', () => '(x-1)', () => '-x'])();
function operand(d, x) {
  const e = () => expr(d - 1, x), a = () => operand(d - 1, x);
  if (d <= 0) return pick([number, number, () => (x ? 'x' : 'π'), () => (x ? 'x' : digit()), () => pick(['π', 'e', 'pi'])])();
  if (plain) return pick([number, () => (x ? 'x' : number()), () => '(' + e() + ')', () => '(' + e() + ')', () => pick(TOOLFN) + '(' + e() + ')', () => pick(['sin', 'cos', 'ln', 'log2']) + ' ' + a(), () => pick(['sin', 'cos', 'tan']) + pick(['²', '^2']) + '(' + e() + ')',
    () => a() + pick(['^', '^', sp() + '^' + sp()]) + small(), () => a() + pick(['²', '³']), () => '√' + pick([number, () => (x ? 'x' : '7'), () => '(' + e() + ')'])()])();
  // (2.2.1, fix/reading-rest-221: functions of two numbers; a name run on after x or after a power: 2^xsin(3) is 2^x · sin(3), MV-A)
  if (rnd(9) === 0) return pick([() => pick(FN2) + pick(['(', '(', ' (']) + (2 + rnd(20)) + pick([',', ',', ';']) + sp() + (2 + rnd(20)) + ')', () => (x ? pick(['x', digit() + '^x', 'e^-x', 'e^x']) : 'e') + pick(['sin', 'cos', 'ln', 'exp', 'sqrt']) + pick(['', '', '²', '^2']) + '(' + e() + ')'])();
  return pick([number, () => pick(['gamma', 'erf', 'sgn', 'frac', 'arcsinh', 'max']) + pick(['²', '^2', '⁻²', '^x']) + '(' + e() + ')', () => (x ? 'x' : number()), () => '(' + e() + ')', () => '(' + e() + ')', () => pick(FN) + '(' + e() + ')', () => pick(FN) + '(' + e() + ')',
    () => pick(['sin', 'cos', 'ln', 'tan']) + ' ' + a(), () => pick(FN_TWO) + ' ' + a(), () => 'atan2(' + e() + pick([', ', '; ', ';']) + e() + ')', () => pick(['sin', 'cos', 'tan']) + pick(['²', '^2', '⁻¹']) + '(' + e() + ')', () => pick(['sin', 'cos', 'tan', 'ln']) + '²' + pick(['', ' ']) + a(), () => pick(['sin', 'cos', 'tan', 'ln']) + pick([() => pick(['^2', '^3', '^x', '^-2']) + pick([() => ' ' + a(), () => '(' + e() + ')'])(), () => '^2x', () => '^(2)' + pick(['', ' ']) + a()])(),
    () => a() + pick(['^', '^', sp() + '^' + sp()]) + small(), () => a() + pick(['²', '³', '⁻¹', '²']), () => pick(['√', '∛', '∜']) + pick([number, () => (x ? 'x' : '7'), () => '(' + e() + ')', a])(),
    () => pick(['log₂', 'log₁₀']) + pick([' ', '']) + pick([number, () => '(' + e() + ')'])(), () => 'log(' + e() + ', ' + (2 + rnd(8)) + ')', () => (1 + rnd(5)) + '!', () => '(' + (1 + rnd(3)) + sp() + '+' + sp() + '1)!',
    () => '⟦' + e() + '⟧', () => pick(['√', '∛', 'ln', 'sin', 'x', 'ln²', '2', 'log₂', 'abs ', 'gamma', 'log ', 'arctan']) + '⟦' + e() + '⟧' + pick(['', '', '²', '^2']), () => '⟦' + small() + '⟧!', () => pick(['', '2', 'x']) + pick(['sin', 'exp', 'cosh', 'sqrt', 'abs', 'min', 'max', 'floor']) + '(' + pick(['0.5', '2', '1/2', '3']) + ')!', () => pick(['(1/2)', '0.5', '(3/2)', '√2', '2.5', 'π']) + pick(['!', ' !']), () => digit() + '0%', () => 'root(' + e() + ', ' + (2 + rnd(3)) + ')', () => pick(['sum', 'product']) + '(' + pick(['k', 'k^2', 'k+1', '2k', '1/k']) + ', 1, ' + (2 + rnd(3)) + ', k)'])();
}
// side by side without a sign: not where the two run into one number or name (2 3, x3, 0xFx, 2e and a digit), which is another question
const beside = (a, b) => !/^[\d.]/.test(b) || (/[)⟧!%]$/.test(a));
const besideTight = (a, b) => beside(a, b) && !(/(^|[^\p{L}\d])0x[\dA-F]+$/u.test(a) || (/[\p{L}]$/u.test(a) && /^\p{L}/u.test(b)) || (/[\d.]$/.test(a) && /^e(?![xp])/.test(b)));
function term(d, x) {
  let t = operand(d, x);
  for (let n = pick([0, 0, 1, 1, 2]); n > 0; n--) {
    const o = operand(d - 1, x), k = pick(['×', '*', '·', '/', '/', '÷', ' × ', ' / ', ' ÷ ', ' /', '/ ', ' ÷', '', '', ' ', ' ', '×-', / $|^$/.test(t) || !/[)!²³]$/.test(t) ? '×' : pick(['mod ', 'rem ', 'mod', 'rem'])]);
    if (/^(?:mod|rem)$/.test(k)) { t += k + '(' + o + ')'; continue; } // (NG-13)
    t += (k === '' && !besideTight(t, o)) || (k === ' ' && !beside(t, o)) ? '×' + o : k + o;
  }
  return t;
}
function expr(d, x) {
  let t = pick(['', '', '', '', '-', '−']) + term(d, x);
  for (let n = pick([0, 0, 1, 1, 2]); n > 0; n--) t += pick(['+', '-', '−', ' + ', ' - ', ' mod ', ' rem ']) + term(d - 1, x);
  return t;
}

// (2.2.1, fix/brackets-221, MV-F) every form of a product divided with a factor after it (--divided): where the spaces are decides for the engine what
// is divided by what, so each of them drawn and read back must keep its value: e(x)÷e x was read back (e x)/(e x), 2x÷3 x (2 x)/(3 x)
function divided() {
  const out = [], all = args.includes('--full'), few = (n, l) => (all ? l : l.slice(0, n)); // (the first ones for the CI, some 20 s; all: 3 minutes)
  for (const a of few(13, ['1÷2 x', '1÷x x', '2x', '(x) 9x', 'x 9', 'x 1.5', 'e(x)', 'x(2)', '-2x', '2×3x', 'x sin(x)', '2 x', 'xx mod 3', 'xx', '2(x)', '(x)(3)', '√2x', '3', 'x²x', '2x+3x', 'x rem 2x', '1/2 x', '1÷2 x y', '1÷2 x 3', '2÷3x y', '1÷2 x/3 x', '1÷2·3 x', '-1÷2 x', '1÷2 (x) x', '1÷2² x', '1÷2 x÷3 x']))
    for (const o of few(6, ['÷', '/', ' ÷ ', '%', ' mod ', ' rem ', ' / ', '÷ ', ' ÷', '/ ', ' /', '×'])) for (const b of few(3, ['3', 'x', 'e(2)', '(x)', '3x']))
      for (const c of few(6, [' x', ' (x)', ' sin(x)', '(x)', '÷3 x', ' x²', '', 'x', '×2 x'])) if (!(/x$/.test(b) && c === 'x' && b === 'x')) out.push(a + o + b + c);
  return out;
}

// ---------------------------------------------------------------- one expression in each way: the readers whose value is another
const count = { made: 0, noValue: 0, refusedTyped: 0, same: {}, refused: {}, differ: {} };
async function look(E, made, only, tally) {
  const t = typedOf(made);
  const x = /(^|[^a-z])x|(?:log|ln|round)x/i.test(t), out = [];
  if (refused(t)) { if (tally) count.refusedTyped++; return out; }
  let said = null;
  const ask = async (e, at) => { const r = await E.ask({ cmd: 'calc', expr: e + (at === null ? '' : ' where x = ' + at), opts: OPTS, store: false, timeout: 4000, max_chars: 4000 }); said = said || notice(r); return valueOf(r); };
  const at = x ? X : [null], typed = forEngine(t), V = [];
  for (const v of at) V.push(await ask(typed, v));
  if (said && !(made.includes('⟦') && !clear(made)) && (!only || only === 'notice')) { out.push({ reader: 'notice', typed, x: null, want: said, got: '' }); if (tally) count.differ.notice = (count.differ.notice || 0) + 1; }
  const has = V.some((v) => v !== null);
  if (tally && !has) count.noValue++;
  if (!has) return out;
  for (const [name, read] of Object.entries(READERS)) {
    if (only && only !== name) continue;
    const r = read(t, made);
    if (!r) { if (tally) count.refused[name] = (count.refused[name] || 0) + 1; continue; }
    let bad = null;
    for (let i = 0; i < at.length && !bad; i++) {
      if (V[i] === null) continue;
      if (r.f) {
        lossy = false;
        const y = r.f(at[i] === null ? 0 : at[i]);
        if (lossy) continue;
        // (a number of JavaScript: none where a step is not real (√(−2)²), and fewer digits: cos of a large number)
        if (V[i][1] !== 0 || !Number.isFinite(y) || Math.abs(V[i][0]) > 1e14) continue;
        if (!close(V[i], [y, 0], 1e-6)) bad = [at[i], V[i], y];
      } else if (r.expr !== typed) {
        const v = await ask(r.expr, at[i]);
        if (v === null || !close(V[i], v)) bad = [at[i], V[i], v];
      }
    }
    if (bad) out.push({ reader: name, typed, x: bad[0], want: bad[1], got: bad[2], as: r.as });
    if (tally) { const k = bad ? 'differ' : 'same'; count[k][name] = (count[k][name] || 0) + 1; }
  }
  return out;
}
// the shortest text that still differs for that reader: signs, numbers and names taken away, or put for a simpler one, while what is left
// is still an expression of the kind made above (not a letter of a name)
const TOK = /0x[\dA-F]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?|log[₁₀₂]+|(?:log|exp)(?:10|2)|log\d+|atan2|\p{L}+|[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|\s+|./gu;
const WORDS = new Set(FN.concat(FN2, ['sin', 'cos', 'ln', 'exp', 'sqrt'].flatMap((f) => ['x' + f, 'e' + f]), ['exp2', 'exp10', 'atan2', 'round', 'rem', 'log', 'log₂', 'log₁₀', 'root', 'sum', 'product', 'mod', 'x', 'k', 'pi', 'π', 'e']));
const isFn = (t) => t === 'atan2' || t === 'round' || FN.includes(t.replace(/^[xe](?=sin|cos|ln|exp|sqrt)/, '')) || FN2.includes(t) || /^(log|root|sum|product|exp\d)/.test(t);
const sensible = (T) => T.every((t, i) => {
  const a = T[i - 1], b = T[i + 1];
  if (/^\p{L}/u.test(t) && !WORDS.has(t)) return false;
  if (/^[\d.]/.test(t) && a !== undefined && (/^[\d.\p{L}]/u.test(a) && !isFn(a) || (/^\s/.test(a) && /^[\d.]/.test(T[i - 2] || '')))) return false;
  if (/^[\d.]/.test(t) && b === 'e') return false;
  if (/^0x/.test(t) && b && /^\p{L}/u.test(b)) return false;
  if (/^[√∛∜]$/.test(t) && /^\s*[+×*·/÷)⁻⁰¹²³⁴⁵⁶⁷⁸⁹]|^\s*-\s/.test(T.slice(i + 1).join(''))) return false;
  if (isFn(t) && /^[²³]/.test(b || '') && !/^\s*[\d.\p{L}(√∛∜|]/u.test(T.slice(i + 2).join(''))) return false;
  if (isFn(t) && (b === undefined || !(/^[(²³⟦]/.test(b) || (b === '^' && T[i + 2] === '2' && T[i + 3] === '(') || (/^\s/.test(b) ? /^[\d.\p{L}(√∛∜|]/u.test(T[i + 2] || '') : /^log[₁₂]/.test(t) && /^[\d.(]/.test(b))))) return false;
  if ((/^(root|sum|product|atan2)$/.test(t) || FN2.includes(t)) && b !== '(') return false;
  return true;
});
// (first among the texts without a known form, so that a known one does not hide another difference)
async function shorten(E, t, reader) {
  const s = await shorter(E, t, reader, false);
  return known(reader, s) ? shorter(E, t, reader, true) : s;
}
async function shorter(E, t, reader, any) {
  let s = t;
  for (let again = true; again;) {
    again = false;
    const T = s.match(TOK), tries = new Set();
    for (let l = T.length - 1; l >= 1; l--) for (let i = 0; i + l <= T.length; i++) tries.add(T.slice(0, i).concat(T.slice(i + l)).join(''));
    T.forEach((x, i) => {
      if (/^[\d.]/.test(x) && x.length > 1) for (const n of ['2', '3', /e/.test(x) ? '2e3' : '1.5']) tries.add(T.slice(0, i).concat([n], T.slice(i + 1)).join(''));
      if (/^(pi|e)$/.test(x)) tries.add(T.slice(0, i).concat(['π'], T.slice(i + 1)).join(''));
      if (FN.includes(x)) for (const n of ['ln', 'sin']) if (n !== x) tries.add(T.slice(0, i).concat([n], T.slice(i + 1)).join(''));
    });
    const size = (c) => c.length + (/pi|sin|ln|1\.5/.test(c) ? 0.1 : 0);
    for (const c of Array.from(tries).filter((c) => c && c.trim() === c && size(c) < size(s)).sort((a, b) => size(a) - size(b))) {
      let ok = (c.match(/\(/g) || []).length === (c.match(/\)/g) || []).length && /^[^⟦⟧]*(?:⟦[^⟦⟧]*(?:⟦[^⟦⟧]*⟧[^⟦⟧]*)*⟧[^⟦⟧]*)*$/.test(c) && !/⟦\s*(?:[⟧²³⁻¹!×*·/÷^]|rem|mod)|[-−+×*·/÷^√∛∜]\s*⟧|(?:rem|mod)\s*⟧|^[!²³]/.test(c) && !/\(\s*\)|[-+×*·/÷(]\s*[+×*·/÷)]|[-+×*·/÷]$/.test(c) && sensible(c.match(TOK)) && (any || known(reader, s) || !known(reader, c));
      if (/\^\s*\+|\^-[-−]|\de-?[.\s(]|[/÷]\s*[-−]|%\s*%/.test(c)) ok = false;
      if (ok) try { ok = (await look(E, c, reader)).length > 0; } catch (e) { ok = false; }
      if (ok) { s = c; again = true; break; }
    }
  }
  return s;
}
const known = (reader, s) => KNOWN.find((k) => k.readers.includes(reader) && k.re.test(typedOf(s)));

// (2.2.1, D-130) a sign the engine says it left out of an expression that is right is a fault of the reading, also when the value happens to be the same
const LEFT_OUT = /ignored|is not a valid variable|left out/;
const notice = (r) => ((r && r.messages) || []).map((m) => String(m.text)).find((t) => LEFT_OUT.test(t)) || null;
// every function of the core's lists (--names): f(a) in the ways it stands in an expression, each against the value of f(a) alone worked out here.
// A name with no number for any of the arguments must be in no-number.cjs with why; one that is there and has a number is said too (not a reason that
// begins with "!": its number is not one to compare)
const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
// (v!, for v ≥ 0: gamma(v + 1) by Lanczos)
const fact = (v) => Math.sqrt(2 * Math.PI) * Math.pow(v + 7.5, v + 0.5) * Math.exp(-v - 7.5) * LG.reduce((s, c, i) => s + (i ? c / (v + i) : c), 0);
const ARGS = ['0.7', '2.5', '3', '5, 2', '0.4, 3', '6, 2, 3', '0.3, 2, 3'], OWN = { Li: '3, 0.2', polylog: '3, 0.2', ppmt: '0.1, 1, 12, 100', ipmt: '0.1, 1, 12, 100', ispmt: '0.1, 1, 12, 100', rate: '12, -10, 100', syd: '100, 10, 5, 1', binomdist: '2, 5, 0.5', pearson: '[1, 2, 3], [2, 4, 7]', cor: '[1, 2, 3], [2, 4, 7]', correl: '[1, 2, 3], [2, 4, 7]', spearman: '[1, 2, 3], [2, 4, 7]', pttest: '[1, 2, 3], [2, 4, 7]' };
async function names(engines) {
  const F = page.functions, none = require('./no-number.cjs'), why = new Map(Object.entries(none).flatMap(([w, l]) => l.split(' ').map((n) => [n, w]))), all = F.BARE_NAMES.concat(F.OTHER_NAMES, F.CALL_NAMES), bad = [], skip = new Set(Object.entries(none).filter(([w]) => w[0] === '!').flatMap(([, l]) => l.split(' ')));
  let k = 0, asked = 0;
  await Promise.all(engines.map(async (E) => {
    const value = async (e) => { const r = await E.ask({ cmd: 'calc', expr: e, opts: OPTS, store: false, timeout: 4000, max_chars: 4000 }); return { v: valueOf(r), n: notice(r) }; };
    while (k < all.length) {
      const f = all[k++];
      if (skip.has(f)) continue;
      let had = false;
      for (const a of ARGS.concat(OWN[f] || [])) {
        const g = f.replace(/^arc((?:sin|cos|tan|sec|csc|cot)h)$/, 'ar$1'), { v, n } = await value(g + '(' + a + ')');
        if (v === null || n) continue;
        had = true;
        const w = v, sq = [w[0] * w[0] - w[1] * w[1], 2 * w[0] * w[1]], one = !a.includes(','), at = f + '(' + a + ')';
        const ways = [[at + ' + 2', [w[0] + 2, w[1]]], ['2' + at, [2 * w[0], 2 * w[1]]], ['-' + at, [-w[0], -w[1]]], [at + '^2', sq], [f + '²(' + a + ')', sq], [f + '^2(' + a + ') + 1', [sq[0] + 1, sq[1]]], ['3 ' + at + ' ' + at, [3 * sq[0], 3 * sq[1]]], [f + ' (' + a + ') − 1', [w[0] - 1, w[1]]],
          ['1/' + at, null], [f + '(' + a.replace(/^0\.(\d)/, '$1e-1') + ')×2', [2 * w[0], 2 * w[1]]], ['x' + at, [1.7 * w[0], 1.7 * w[1]]]];
        if (one && (F.isBare(f) || F.REST_NAMES.includes(f))) ways.push([f + ' ' + a + ' + 2', [w[0] + 2, w[1]]], [f + ' ' + a + ' × 3', [3 * w[0], 3 * w[1]]], [f + '² ' + a + ' + 1', F.isBare(f) ? [sq[0] + 1, sq[1]] : null]);
        // (NG-15) the values separated by ";": gcd (12; 8) + 1 was 1. (NG-13) mod and rem right after brackets, 100 and a function's: 3 × mod(2), and 35 rem
        if (!one) { const s = a.includes('[') ? a.replace(/\], \[/g, ']; [') : a.replace(/,/g, ';'); ways.push([f + '(' + s + ') + 2', [w[0] + 2, w[1]]], [f + ' (' + s + ') − 1', [w[0] - 1, w[1]]], ['2' + f + '(' + s.replace(/ /g, '') + ')', [2 * w[0], 2 * w[1]]], [f + '²(' + s + ')', sq]); }
        if (w[1] === 0 && Math.abs(w[0]) < 1e9) ways.push([at + 'mod 97', [((w[0] % 97) + 97) % 97, 0]], ['(' + at + ')rem 97 + 1', [w[0] % 97 + 1, 0]], ['(' + at + ')mod(97)', [((w[0] % 97) + 97) % 97, 0]], [at + ' + 5!rem 97', [w[0] + 23, 0]]);
        // (NG-19) each value written as a percentage, normdist(2, 2%, 2): in 10 functions the engine read x − 2% of its own formula as x · 0.98; and (NG-17) with groups, 1 000%
        if (!one && !a.includes('[') && !/^(?:base|code|atom|planet|raid)$/.test(f)) a.split(', ').forEach((v0, i, all0) => { const pc = String(Number((v0 * 100).toPrecision(12))).replace(/^(-?\d)(\d{3})$/, '$1 $2') + '%'; ways.push([f + '(' + all0.map((z, j) => (j === i ? pc : z)).join(', ') + ')', w]); });
        for (const [t, want] of ways) {
          if (!want || (F.CALL_NAMES.includes(f) && one && /[²^]\d?\(|²\(/.test(t))) continue; // (min²(3): square minutes)
          asked++;
          const got = await value(forEngine(t) + (t[0] === 'x' ? ' where x = 1.7' : ''));
          if (got.v === null || !close(got.v, want) || got.n) bad.push(t + '  want ' + want + ', got ' + (got.v && got.v.join()) + ' of ' + forEngine(t) + (got.n ? '  (' + got.n + ')' : ''));
        }
        break;
      }
      // (NG-1 to NG-3) the factorial of its value, whole or not: min(0.5, 2)! was "minute × gamma", and sin(1)! "too large"
      let half = 0, full = 0;
      for (const a of ARGS.concat('1', OWN[f] || [])) {
        const { v, n } = await value(f.replace(/^arc((?:sin|cos|tan|sec|csc|cot)h)$/, 'ar$1') + '(' + a + ')');
        if (v === null || n || v[1] !== 0 || v[0] < 0 || v[0] > 20 || (Number.isInteger(v[0]) ? full++ : half++) > 1) continue;
        const g = fact(v[0]);
        for (const [t, want] of [[f + '(' + a + ')!', g], ['2' + f + '(' + a + ') ! + 1', 2 * g + 1], ['(' + f + '(' + a + '))!', g], ['x' + f + '(' + a + ')!', 1.7 * g], [f + '(' + a + ')!/2', g / 2]]) {
          if (t[0] === 'x' && why.has(f)) continue;
          asked++;
          const got = await value(forEngine(t) + (t[0] === 'x' ? ' where x = 1.7' : ''));
          if (got.v === null || !close(got.v, [want, 0]) || got.n) bad.push(t + '  want ' + want + ', got ' + (got.v && got.v.join()) + ' of ' + forEngine(t) + (got.n ? '  (' + got.n + ')' : ''));
        }
      }
      if (!had && !why.has(f)) bad.push(f + ': no number for ' + ARGS.join('; ') + ': write in no-number.cjs why');
      if (had && why.has(f)) bad.push(f + ': has a number, and is in no-number.cjs');
    }
  }));
  // the user's own: a function h, a variable of 0.5 and one of 3
  const E = engines[0];
  for (const q of [['define_func', { name: 'h', expr: 'x + 1' }], ['define_func', { name: 'min2', expr: 'x * y' }], ['define_var', { name: 'bq', value: '0.5' }], ['define_var', { name: 'cq', value: '3' }]]) await E.ask(Object.assign({ cmd: q[0] }, q[1]));
  for (const own of [page.useDefined, TREE.useDefined]) own(() => ['bq', 'cq'], (n) => n === 'h' || n === 'min2', (n) => n === 'cq');
  for (const [t, want] of [['h(0.5)!', fact(1.5)], ['h(3)!', 24], ['2h(0.5)! + 1', 2 * fact(1.5) + 1], ['(h(0.5))!', fact(1.5)], ['min2(0.5, 3)!', fact(1.5)], ['bq!', fact(0.5)], ['2bq! + 1', 2 * fact(0.5) + 1], ['(bq + 1)!', fact(1.5)], ['cq!', 6], ['(cq/2)!', fact(1.5)], ['h(bq)!', fact(1.5)], ['bq(0.5)!', 0.5 * fact(0.5)]]) {
    asked++;
    const r = await E.ask({ cmd: 'calc', expr: forEngine(t), opts: OPTS, store: false, timeout: 4000, max_chars: 4000 }), v = valueOf(r);
    if (v === null || !close(v, [want, 0]) || notice(r)) bad.push(t + '  want ' + want + ', got ' + (v && v.join()) + ' of ' + forEngine(t));
  }
  page.useDefined(null); TREE.useDefined(null);
  for (const n of why.keys()) if (!all.includes(n)) bad.push(n + ': in no-number.cjs, no function of the core');
  for (const b of bad.sort()) console.log('NAME  ' + b);
  console.log(JSON.stringify({ names: all.length, asked, wrong: bad.length }));
  return bad.length === 0 && asked > 5000;
}

// the readings decided, by their values (decided.cjs): the calculation and each reader against a value worked out without them
const { SAID } = require('./decided.cjs');
async function decided(E) {
  const all = [];
  let bad = [];
  // (a row that waits, its fourth value: shown when it is still wrong, and to have its mark taken away when it is right)
  const wait = [], row = (w) => { if (w) wait.push(w); else all.push(...bad); };
  for (const [t, want, why, waits] of require('./decided.cjs').ROWS) await one([t, want, why], waits);
  async function one([t, want, why], waits) {
    bad = [];
    await read([t, want, why]);
    row(waits ? [t, waits, bad.length] : null);
  }
  for (const [t, w, n] of wait) console.log((n ? 'waits  ' : 'RIGHT NOW, take its mark away  ') + t + '  (' + w + ')');
  return all;
  async function read([t, want, why]) {
    if (want === SAID && refused(t)) return; // (said by the page itself, 6:2)
    if (want === null || refused(t)) { if (want !== null || !refused(t)) bad.push([t, why, want === null ? 'worked out: ' + forEngine(t) : 'refused: ' + page.formatProblem(t)]); return; }
    const at = !/∫|integral|where/.test(t) && /(^|[^a-z])x|(?:log|ln|round)x/i.test(t) ? 1.7 : null;
    const r = await E.ask({ cmd: 'calc', expr: forEngine(t) + (at === null ? '' : ' where x = ' + at), opts: OPTS, store: false, timeout: 4000, max_chars: 4000 });
    // (a text: the last form of the answer, for one that is no number; SAID: the engine must say that it cannot, never answer without a word)
    if (want === SAID) { if (!(r.messages || []).length) bad.push([t, why, 'no word, and ' + r.result]); return; }
    if (notice(r)) bad.push([t, why, notice(r)]);
    if (typeof want === 'string') { const s = String(r.result).split(/ [≈=] /).pop(); if (s !== want) bad.push([t, why, 'want ' + want + ', got ' + s]); return; }
    const got = valueOf(r);
    if (got === null || !close(got, [want, 0])) bad.push([t, why, 'want ' + want + ', got ' + (got && got[0]) + ' of ' + forEngine(t)]);
    else if (!/x.*where|∫|integral/.test(t)) for (const d of await look(E, t, null)) bad.push([t, why, d.reader + ' ' + d.got]);
  }
}

(async () => {
  if (!AT.there) { console.error('no engine to ask (' + AT.EXE + ', qemu-aarch64)'); process.exit(2); }
  const engines = await Promise.all(Array.from({ length: JOBS }, async () => { const E = new Engine(AT); const r = await E.send({ cmd: 'init' }); if (!r) throw new Error('the engine did not start'); return E; }));
  if (args.includes('--names')) { const ok = await names(engines); for (const E of engines) E.p.kill(); process.exit(ok ? 0 : 1); }
  const one = opt('expr', null), list = [];
  if (one !== null) list.push(one); else if (args.includes('--divided')) list.push(...divided()); else { const seen = new Set(); while (list.length < N) { plain = rnd(3) === 0; const t = expr(1 + rnd(3), rnd(2) === 1).trim(); if (t.length <= 60 && !seen.has(t)) { seen.add(t); list.push(t); } } }
  const wrong = one === null ? await decided(engines[0]) : [];
  // (those handed over: said when one is right now)
  let still = 0;
  if (one === null) for (const [t, want, id] of require('./decided.cjs').OPEN) {
    const r = refused(t) ? null : await engines[0].ask({ cmd: 'calc', expr: forEngine(t) + (/(^|[^a-z])x/i.test(t) && typeof want === 'number' ? ' where x = 1.7' : ''), opts: OPTS, store: false, timeout: 4000, max_chars: 4000 }), v = r && valueOf(r);
    if (r && (typeof want === 'number' ? v && close(v, [want, 0]) : String(r.result).split(/ [≈=] /).pop() === want)) wrong.push([t, id, 'is right now: take it from OPEN to ROWS in decided.cjs']); else still++;
  }
  for (const b of wrong) console.log('DECIDED  ' + b[0] + '  (' + b[1] + ')  ' + b[2]);
  const found = [], t0 = Date.now();
  let next = 0;
  await Promise.all(engines.map(async (E) => { while (next < list.length) { const t = list[next++]; count.made++; for (const d of await look(E, t, null, true)) found.push(Object.assign({ t }, d)); } }));
  const took = Date.now() - t0, forms = new Map();
  let k = 0;
  // (each difference made short; the same short form once)
  await Promise.all(engines.map(async (E) => { while (k < found.length) { const f = found[k++]; const s = args.includes('--raw') || f.reader === 'notice' ? f.t : await shorten(E, f.t, f.reader); const key = f.reader + ' ' + s, d = (await look(E, s, f.reader))[0] || f; if (!forms.has(key)) forms.set(key, Object.assign({}, d, { s, n: 0, from: f.t })); forms.get(key).n++; } }));
  for (const E of engines) E.p.kill();
  const rows = Array.from(forms.values()).sort((a, b) => b.n - a.n), fresh = rows.filter((r) => !known(r.reader, r.s));
  for (const r of rows) { const w = known(r.reader, r.s); if (w) w.seen += r.n; }
  for (const r of args.includes('--all') ? rows : fresh) console.log((known(r.reader, r.s) ? 'known ' : 'DIFF  ') + r.reader + '  ' + r.s + (r.x === null ? '' : '  (x = ' + r.x + ')') + '  engine ' + r.want + '  ' + r.reader + ' ' + r.got + (r.as ? '  read back ' + r.as : '') + '  ×' + r.n + (r.from !== r.s ? '  from ' + r.from : ''));
  console.log(JSON.stringify({ decided: one === null ? require('./decided.cjs').ROWS.length - wrong.length : 0, decidedWrong: wrong.length, open: still, seed: SEED, made: count.made, refusedTyped: count.refusedTyped, noValue: count.noValue, same: count.same, refused: count.refused, differ: count.differ, forms: rows.length, known: Object.fromEntries(KNOWN.map((w) => [w.id, w.seen])), fresh: fresh.length, seconds: Math.round(took / 1000), all: Math.round((Date.now() - t0) / 1000) }));
  // (a reader that refuses nearly all would pass without a word: a part of the expressions must have been compared)
  const enough = one !== null || args.includes('--divided') ? (count.same.drawn || 0) >= count.made * 0.9 || one !== null : Object.keys(READERS).every((n) => (count.same[n] || 0) >= count.made * ({ tool: 0.1, asked: 0.015, bars: 0.02 }[n] || 0.4));
  if (TREE.on) console.log(JSON.stringify({ tree: TREE.share() }));
  for (const t of notBack) console.log('NOT READ BACK  ' + t);
  if (!enough) console.log('too few expressions compared');
  process.exit(fresh.length || wrong.length || notBack.size || !enough ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
