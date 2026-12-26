// The net of the sentence IDs (2.2.0, D-060【１】): what every translation call shows in each of the 10 languages, worked out from the
// sources and the languages' files of a checkout, the same before and after core/tools/i18n-ids.mjs (a move only). Written apart from
// that tool (its own reading of the calls), so that a mistake of the tool is not repeated here.
//   a call without an ID is looked up by its English, one with an ID by the ID; TC(ctx, …) first as "<key> (<ctx>)"; ja: the Japanese,
//   en: the English; a call whose English is built at run time is "dynamic" (its place and form only)
// Usage: node tests/refactor/i18n-ids.cjs <checkout before> <checkout after>   exit 0 only when the calls, file by file and in order,
//        show the same in every language, and none is missing or more
//        node tests/refactor/i18n-ids.cjs <checkout> --out f                    write what a checkout shows
'use strict';
// (a tool for a move of the sentences: it needs two checkouts, or one and --out)
if (!process.argv[3]) { console.log('usage: node tests/refactor/i18n-ids.cjs <checkout before> <checkout after>  |  <checkout> --out f'); process.exit(2); }
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require(path.join(__dirname, '..', '..', 'node_modules', 'typescript'));

const ID = /^t\.[a-z0-9-]+\.[0-9a-f]{6}$/;
const LANGS = ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'];
const PAGE = { tr: 0, trf: 0, trW: 0, sorry: 0, setTr: 2 }, IT = { T: 0, TF: 0, SetErr: 0, TC: 1 };
function files(root) {
  const parts = path.join(root, 'page', 'app'), assets = path.join(root, 'app', 'assets');
  const out = fs.readdirSync(parts).filter((f) => f.endsWith('.js')).sort().map((f) => ['page/app/' + f, PAGE]);
  out.push(['app/assets/engine-bridge.js', { tr: 0 }]);
  for (const f of fs.readdirSync(assets).filter((x) => /^it(-[a-z]+)?\.js$/.test(x)).sort()) out.push(['app/assets/' + f, f === 'it-trace.js' ? Object.assign({ err: 1 }, IT) : IT]);
  out.push(['app/assets/cad.js', { T: 0, TF: 0, TC: 1 }], ['app/assets/ar.js', { T: 0, TF: 0, TC: 1 }], ['app/assets/tech.js', { T: 0, TF: 0 }]);
  return out;
}
const text = (n) => (!n ? null : ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) ? n.text : ts.isParenthesizedExpression(n) ? text(n.expression)
  : ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken ? ((a, b) => (a === null || b === null ? null : a + b))(text(n.left), text(n.right)) : null);
function translations(root) {
  const out = {};
  for (const l of LANGS) {
    const w = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, 'app', 'assets', 'i18n-' + l + '.js'), 'utf8'), { window: w });
    vm.runInNewContext(fs.readFileSync(path.join(root, 'app', 'assets', 'i18n-' + l + '-tools.js'), 'utf8'), { window: w });
    out[l] = Object.assign({}, w.QCALC_I18N[l]().texts || {}, w.QCALC_I18N_TOOLS[l]());
  }
  return out;
}
function shown(root) {
  const T = translations(root), out = {};
  for (const [name, forms] of files(root)) {
    const sf = ts.createSourceFile(name, fs.readFileSync(path.join(root, name), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), list = [];
    (function walk(n) {
      if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && Object.prototype.hasOwnProperty.call(forms, n.expression.text) && n.arguments.length > forms[n.expression.text]) {
        const k = forms[n.expression.text], a = n.arguments, whole = text(a[k]), at = whole === null ? null : /^(t\.[a-z0-9-]+\.[0-9a-f]{6}) \(([^()]+)\)$/.exec(whole), first = at ? at[1] : whole, hasId = first !== null && ID.test(first);
        const key = first === null ? null : first, en = hasId ? text(a[k + 1]) : first, ja = hasId ? text(a[k + 2]) : text(a[k + 1]);
        const ctx = at ? at[2] : n.expression.text === 'TC' ? text(a[0]) : null; // (at: tr('<ID> (<ctx>)', …), NG-620)
        if (key === null || en === null) list.push([n.expression.text, 'dynamic']);
        else {
          const look = (l) => { const t = T[l], h = (x) => Object.prototype.hasOwnProperty.call(t, x); return ctx !== null && h(key + ' (' + ctx + ')') ? t[key + ' (' + ctx + ')'] : h(key) ? t[key] : en; };
          list.push([n.expression.text, en, ja].concat(LANGS.map(look)));
        }
      }
      ts.forEachChild(n, walk);
    })(sf);
    out[name] = list;
  }
  return out;
}

const args = process.argv.slice(2), outAt = args.indexOf('--out');
if (outAt >= 0) { const s = shown(path.resolve(args[0])); fs.writeFileSync(args[outAt + 1], JSON.stringify(s, null, 1) + '\n'); console.log(JSON.stringify({ files: Object.keys(s).length, calls: Object.values(s).reduce((n, l) => n + l.length, 0) })); process.exit(0); }
const a = shown(path.resolve(args[0])), b = shown(path.resolve(args[1]));
let calls = 0, dynamic = 0, ids = 0;
const bad = [];
for (const f of new Set(Object.keys(a).concat(Object.keys(b)))) {
  const x = a[f] || [], y = b[f] || [];
  if (x.length !== y.length) bad.push(f + ': ' + x.length + ' calls before, ' + y.length + ' after');
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    calls++;
    if (y[i][1] === 'dynamic') dynamic++;
    if (JSON.stringify(x[i]) !== JSON.stringify(y[i])) bad.push(f + ' #' + i + ': ' + JSON.stringify(x[i]).slice(0, 160) + ' → ' + JSON.stringify(y[i]).slice(0, 160));
  }
}
// (and every call of the second checkout that can have one has its ID: read again by the ID)
for (const f of Object.keys(b)) ids += b[f].filter((c) => c[1] !== 'dynamic').length;
for (const x of bad.slice(0, 30)) console.log('DIFF ' + x);
console.log(JSON.stringify({ files: Object.keys(b).length, calls, dynamic, literal: ids, differ: bad.length, languages: LANGS.length + 2, ok: !bad.length }));
process.exit(bad.length ? 1 : 0);
