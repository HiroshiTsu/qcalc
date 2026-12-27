// The trace of the pseudo-language (it-trace.js) and PERT (it.js) as they are in the app's files, in node, without the page: node pure.cjs TREE in.json out.json
// Used with trace-gen.py and trace-check.py, and with pert.py (gen SEED N in.json; chk in.json out.json)
const fs = require('fs'), vm = require('vm'), [, , tree, inp, outp] = process.argv;
const SetErr = (id, en, ja, ...p) => Object.assign(new Error(en), { user: true, id, en, ja, p });
const T = (id, en) => en, fill = (s, p) => s.replace(/\{(\d)\}/g, (m, k) => p[k]);
const H = { T, TF: (id, en, ja, ...p) => fill(en, p), el() { }, block() { }, table() { }, SetErr, clipT: (s, n) => (s.length > n ? s.slice(0, n) + '…' : s), TC: (w, id, en) => en, oneLine: (s) => s };
const window = { QIT: { h: H, _: {} } }, ctx = vm.createContext({ window, console });
vm.runInContext(fs.readFileSync(tree + '/app/assets/it-trace.js', 'utf8'), ctx);
const src = fs.readFileSync(tree + '/app/assets/it.js', 'utf8'), a = src.indexOf('  const PERT_MAX = '), b = src.indexOf('  const PERT_EX = '), need = ['grName', 'grWeight'].map((n) => { const m = new RegExp('^  (?:const ' + n + ' = .*;|function ' + n + '\\([^]*?\\n  \\}|function ' + n + '\\(.*\\}|const ' + n + ' = [^]*?\\n  \\};)$', 'm').exec(src); if (!m) throw Error(n); return m[0]; });
ctx.SetErr = SetErr; ctx.H = H; ctx.clipT = H.clipT; ctx.T = T; ctx.A = { decComma: () => false };
vm.runInContext('var P = (function () {' + 'const GR_NAME = 20, toEng = (s) => s;' + need.join('\n') + '\n' + src.slice(a, b) + '\nreturn { pertParse, pertCalc, workDays, pertDate };})()', ctx);
const X = window.QIT._.trace, out = JSON.parse(fs.readFileSync(inp, 'utf8')).map((q) => { try {
  if (q.src !== undefined) { const r = X.run(X.parse(q.src), q.call); return { v: r.proc ? null : X.fmt(r.value), proc: r.proc, steps: r.steps, stopped: r.stopped, printed: r.printed, dropped: r.dropped, err: r.error ? [r.error.ln, fill(r.error.en, r.error.p)] : null, args: r.args.map((z) => X.fmt(z)), rows: r.rows.map((x) => [x.ln, x.res, x.d, x.vars]) }; }
  const R = ctx.P.pertCalc(ctx.P.pertParse(q.pert)); const o = {}; for (const k of ['ES', 'EF', 'LS', 'LF', 'TF', 'FF', 'end', 'crit', 'paths', 'cut']) o[k] = R[k];
  if (q.start) { const wd = ctx.P.workDays(ctx.P.pertDate(q.start), new Set(q.days), new Set(q.hol)); o.wd = [0, Math.ceil(R.end) - 1].map((k) => { const d = wd(Math.max(0, k)); return d && d.toISOString().slice(0, 10); }); } return o;
} catch (e) { return { throw: e.user ? fill(e.en, e.p) : String(e.stack).slice(0, 300) }; } });
fs.writeFileSync(outp, JSON.stringify(out));
