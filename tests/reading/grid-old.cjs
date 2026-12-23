// Every sign between every two kinds of value (9 m ± 2 cm, 9% ^ 2, 2e3 mod π …), 6,840 of them, or the expressions of a list, asked in the version that is out
// and in this one, each with its own page and engine. What is printed is every pair whose answers differ where the old version said nothing: read by eye, no reason
// is given by the form of the expression (against-why.cjs had hidden 592 of ± under "the answer lost its digits" and others: NG-509 to NG-511; the reviewer, 12-23 17:55).
// accepted.cjs keeps the answers accepted then.
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a tests/lib | tar -x -C DIR; chmod +x DIR/app/jniLibs/arm64-v8a/*.so
//   node tests/reading/grid-old.cjs DIR [--deg] [--list FILE (one expression a line, instead of the grid)] [--all (also where the old one said something)]
//     [--comma]   a German page: the decimal comma, "1.234,5" and "1 234,5", the arguments apart by ";"
//     [--tex]     the textbook input: LaTeX as MathLive gives it, each version with its own reader (2.2.0: mltex.js; now: core/src/texread.ts)
//     [--drawn]   the textbook input given a line that was typed: each version's own drawing (QMath.toTeX), read back by its own reader
//     [--self]    with --drawn: this version alone, a line typed against the same line drawn and read back (DIR is not used, but give it)
// #1, #2 and #3 are lines of the history: 1234.5, 1.13 (approximate) and 9 m.
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const argv = process.argv.slice(2), has = (k) => argv.includes('--' + k), opt = (k) => { const i = argv.indexOf('--' + k); return i < 0 ? '' : argv[i + 1]; };
const COMMA = has('comma'), TEX = has('tex'), DRAWN = has('drawn'), SELF = has('self'), HERE = path.join(__dirname, '../..');
const OPTS = { angle: has('deg') ? 'deg' : 'rad', approx: 'approximate', fraction: 'off', precision: 20, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false };
const SIGNS = [' ± ', '±', '+', ' - ', '×', '*', '÷', '/', '^', ' mod ', ' rem ', '//', ' to ', ' ', '=', '<', ' and ', ' xor '];
const A = ['9', '9.5', '(9)', '9 m', '9 kg', '9%', '9°', '9 €', 'x', '-9', '9!', '√9', 'π', '9²', '2e3', '5 ft', '20 °C', '9 h', '3+4i'], B = ['2', '2.5', '(2)', '2 cm', '2 g', '2%', '2‰', '2°', '2 $', 'x', '-2', '2!', '√2', 'π', '2²', '2e-3', '3 in', '10 °C', '2 min', '2i'];
module.exports = { LEFT: A, SIGNS, RIGHT: B }; // (accepted.cjs asks them too)
if (require.main !== module) return;
// (the same with a decimal comma; some whole numbers as 1.234,5, 1 234,5, a function of two values, a matrix)
const CA = ['9,5', '(9,5)', '1.234,5', '1 234,5', '9,5 m', '9,5 kg', '9,5%', '9,5°', '9,5 €', '0,5x', '-9,5', 'max(9,5; 2)', '√9,5', '[1,5; 2]', '9,5²', '2,5e3', '#1', '#3', '3,5+4i'], CB = ['2', '2,5', '(2,5)', '2,5 cm', '2,5 g', '2,5%', '2,5‰', '2,5°', '2,5 $', 'x', '-2,5', '1.234,5', '√2,5', 'min(2,5; 3)', '2,5²', '2,5e-3', '3,5 in', '10,5 °C', '#2', '2,5i'];
const T = String.raw, TA = [T`9`, T`9.5`, T`\left(9\right)`, T`9\,\mathrm{m}`, T`9\mathrm{kg}`, T`9\%`, T`9\degree`, T`\frac92`, T`x`, T`-9`, T`9!`, T`\sqrt9`, T`\pi`, T`9^2`, T`2\times10^3`, T`\left|-9\right|`, T`\sqrt[3]{9}`, T`\sin\left(9\right)`, T`3+4i`];
const TB = [T`2`, T`2.5`, T`\left(2\right)`, T`2\,\mathrm{cm}`, T`2\mathrm{g}`, T`2\%`, T`\frac12`, T`2\degree`, T`\frac{x}{2}`, T`x`, T`-2`, T`2!`, T`\sqrt2`, T`\pi`, T`2^2`, T`2\times10^{-3}`, T`\left|x\right|`, T`\ln2`, T`2^{-1}`, T`2i`];
const TS = [T`\pm`, T`+`, T`-`, T`\times`, T`\cdot`, T`\div`, T`/`, T`\bmod`, T`\to`, T`\,`, '', T`=`, T`<`, T`\le`, T`\land`, T`\lor`, '_FRAC', '_POW'];
const join = (a, o, b) => (o === '_FRAC' ? T`\frac{` + a + '}{' + b + '}' : o === '_POW' ? '{' + a + '}^{' + b + '}' : a + o + (/\\[a-z]+$/.test(a + o) && /^[a-z]/i.test(b) ? ' ' : '') + b);
const HOOK = `window.qa = { normalizeExpr, engineForm, formatProblem, toDisplay, expandHistRefs, NF, histStore, setInput, bridge: Bridge, math: window.QMath,
  tex: (l) => (Bridge.readTeX ? Bridge.readTeX(l) : window.QalcLatex.toExpr(l).expr) };`;
function mk(ROOT, drawn) {
  const { pageVm } = require(ROOT + '/tests/lib/page-vm.cjs'), assets = ROOT + '/app/assets';
  // (2.2.0 has its reader of LaTeX in a file of its own, that the page asks for with MathLive; the drawing is not in the vm's page: both read into its window here)
  const old = ['mathview.js', 'mltex.js'].filter((f) => fs.existsSync(assets + '/' + f)).map((f) => '(0, eval)(' + JSON.stringify(fs.readFileSync(assets + '/' + f, 'utf8')) + ');').join('');
  const page = pageVm(assets, COMMA ? 'de-DE' : 'en-US', COMMA ? 'comma' : 'dot', 'en', [], old + HOOK, {});
  const line = (n, expr, result, input, approx) => { const h = { n, expr, result, approx, base: 10, angle: 'rad', msgs: [], t: 0, prec: 15 }; page.setInput(h, input, input); return h; };
  page.histStore.set([line(3, '9 m', '9 m', '9 m', false), line(2, 'exp(ln(1.13))', '1.13', '1.13000000000000', true), line(1, '1234.5', '1234.5', '1234.5', false)]);
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'grid-')), p = spawn('qemu-aarch64-static', [ROOT + '/app/jniLibs/arm64-v8a/libqalcengine.so'], { env: Object.assign({}, process.env, { HOME: home, QALCULATE_USER_DIR: home + '/q', LANG: 'C.UTF-8', TZ: 'JST-9', QALC_CURRENCY: 'JPY' }), cwd: home, stdio: ['pipe', 'pipe', 'ignore'] });
  let buf = '', n = 0; const w = new Map(); p.stdout.setEncoding('utf8');
  p.stdout.on('data', (d) => { buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const l = buf.slice(0, k); buf = buf.slice(k + 1); let o; try { o = JSON.parse(l); } catch (e) { continue; } const f = !o.event && w.get(o.id); if (f) { w.delete(o.id); f(o); } } });
  const send = (q) => new Promise((ok) => { const id = ++n; w.set(id, ok); p.stdin.write(JSON.stringify(Object.assign({ id }, q)) + '\n'); });
  // (as mlFromField and mlChanged of the page: the notation of what was typed, MathLive's {,}, and what is read from it as it stands in the field)
  const typed = (e) => {
    let l = e;
    if (drawn) { const r = page.math.toTeX(page.normalizeExpr(e), { nf: page.NF, unk: true }); if (!r) return null; l = r.tex.replace(/\{\\char"2C\}/g, '{,}').replace(/\\square/g, '\\placeholder{}'); }
    return page.toDisplay(page.tex(l));
  };
  return { init: () => send({ cmd: 'init' }), stop: () => p.kill(), ask: async (e) => {
    let f, pr, t = e;
    try { if (TEX || drawn) { t = typed(e); if (t === null) return { no: 'not drawn' }; } pr = page.formatProblem(t) || ''; const x = page.expandHistRefs(page.normalizeExpr(t), 4); if (x.error) return { no: String(x.error), t }; f = page.engineForm(x.expr); } catch (x) { return { no: 'throws ' + String((x && x.message) || x).slice(0, 60), t }; }
    if (f && f.error) return { no: f.error, pr, t };
    const r = await send({ cmd: 'calc', expr: f.expr !== undefined ? f.expr : f, options: OPTS, opts: OPTS, timeout: 3000 });
    return { t, f: f.expr, r: String((r && r.result) || ''), m: ((r && r.messages) || []).map((x) => x.text).filter((x) => !/exchange rates|incomplete/.test(x)), pr };
  } };
}
(async () => {
  const O = SELF ? mk(HERE, false) : mk(path.resolve(argv[0]), DRAWN), W = mk(HERE, DRAWN); await O.init(); await W.init();
  const [a, s, b] = TEX ? [TA, TS, TB] : COMMA ? [CA, SIGNS, CB] : [A, SIGNS, B];
  const L = opt('list') ? fs.readFileSync(opt('list'), 'utf8').split('\n').filter(Boolean) : a.flatMap((x) => s.flatMap((o) => b.map((y) => (TEX ? join(x, o, y) : x + o + y))));
  let same = 0, oldbad = 0, none = 0; const why = {}; const norm = (t) => t.replace(/[\s\u00a0\u202f]/g, '').replace(/·/g, '');
  for (const e of L) {
    const o = await O.ask(e), w = await W.ask(e);
    if (norm(o.r || '') === norm(w.r || '')) { if (o.r) same++; else { none++; const k = String(o.no || o.pr || (o.m && o.m[0]) || 'nothing').replace(/“[^”]*”/, '…').slice(0, 40); why[k] = (why[k] || 0) + 1; } continue; }
    if (o.no || o.pr || (o.m && o.m.length)) { oldbad++; if (!has('all')) continue; }
    console.log((w.no || w.pr ? 'REF ' : 'VAL ') + e + (SELF ? '  | typed: ' : '  | 2.2.0: ') + (o.r || o.no || o.pr) + (o.t !== e ? ' ⟨' + o.t + '⟩' : '') + ' | now: ' + (w.no || w.pr || w.r) + (w.m && w.m.length ? ' {' + w.m[0].slice(0, 60) + '}' : '') + '  [' + w.f + ']');
  }
  console.log(JSON.stringify({ asked: L.length, same, oldbad, none, why })); O.stop(); W.stop(); process.exit(0);
})();
