// Every screen and sheet of the page is looked at by the measures of the screens (2.2.1, refactor/ui-all-screens-221, D-130; QCalc実装5).
// Read from the sources with TypeScript's parser: each panel (panel(id, …)) and each function that opens a sheet (sheet, confirmSheet,
// promptSheet, messageSheet, or #sheet opened by hand). Each must be opened by a screen of tests/ui/lib-ui-screens.js (opens:), or be in
// NOT_OPENED with the reason. Until then a new sheet was looked at only when somebody thought of it (the material of AR, the menu of a line).
//   SL01 every panel and sheet of the sources is opened by a screen, or has a reason
//   SL02 nothing is said to be opened that is not in the sources; no reason for one that a screen opens; the reasons do not grow (MOST_LEFT)
//   SL03 the check itself: a panel and a sheet added to a source are found
// Usage: node tests/refactor/ui-screens-listed.cjs [<repo>]
const fs = require('fs'), path = require('path');
const { treeOf } = require('../lib/tree.cjs');
const repo = treeOf(process.argv[2]).root;
const ts = require('../../core/tools/ts.mjs').default;
// (the list of the screens needs no browser here: playwright is not installed where this runs)
const Module = require('module'), load = Module._load;
Module._load = function (id, ...a) { return id === 'playwright' ? { chromium: {} } : load.call(this, id, ...a); };
const { screens, STARTS, GIAC } = require(path.join(repo, 'tests', 'ui', 'lib-ui-screens.js'));
// (kept short: what a phone or a broken file is needed for; the sheet itself (its title, its buttons) is that of messageSheet and sheet, looked at)
const FULL = 'said only when the storage of the phone is full', FILE = 'said only when a file cannot be read or would not be read back (messageSheet: backup-bad)';
const NOT_OPENED = {
  '(top)': 'after a change of the data that a crash stopped (messageSheet: backup-bad)', lostSheet: 'after lines were lost (messageSheet: backup-bad)', resetAll: 'only when the engine is not ready, or ' + FULL, undoAfterFailure: FULL, backupApply: 'only when the engine is not ready, or ' + FULL,
  backupExport: FILE, tableCsvChecked: FILE, 'importArrived.fail': FILE, readHistoryFile: FILE, 'openStatsTool.takeCsv': FILE, openStatsTool: FILE, 'openStatsTool.replaceTable': FULL,
  'openNotesTool.buildTable': 'promptSheet (line-note) with the name of a column; the message only when a table would not be read back', pasteToHistory: 'confirmSheet (hist-clear), only when the history has no room for what is pasted',
  valueSheet: 'for the rows without an expression: the sheet of resultSheet (tool-answer) with fewer buttons'
};
const MOST_LEFT = 15;
const SHEETS = /^(sheet|confirmSheet|promptSheet|messageSheet)$/;

function openers(file, text) {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS), out = [];
  const owner = (n) => {
    const a = [];
    for (let x = n.parent; x; x = x.parent) {
      if ((ts.isFunctionDeclaration(x) || ts.isMethodDeclaration(x)) && x.name) a.unshift(x.name.getText());
      else if ((ts.isArrowFunction(x) || ts.isFunctionExpression(x)) && x.parent && ts.isVariableDeclaration(x.parent)) a.unshift(x.parent.name.getText());
    }
    return a.filter((x) => x !== 'start').join('.') || '(top)';
  };
  const at = (n) => path.basename(file) + ':' + (sf.getLineAndCharacterOfPosition(n.getStart()).line + 1);
  (function walk(n) {
    if (ts.isCallExpression(n)) {
      const c = n.expression.getText().replace(/^(?:A|api|window)\./, ''), a = n.arguments[0];
      if (c === 'panel' && a) {
        const id = ts.isStringLiteral(a) ? a.text : ts.isBinaryExpression(a) && ts.isStringLiteral(a.left) ? a.left.text + '*' : '*';
        out.push({ name: 'panel ' + id, at: at(n) });
      } else if (SHEETS.test(c)) out.push({ name: owner(n), at: at(n) });
      else if (/(?:^sh|\('#sheet'\))\.classList\.add$/.test(c) && a && a.getText() === "'open'") out.push({ name: owner(n), at: at(n) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
const sources = fs.readdirSync(path.join(repo, 'page', 'app')).filter((f) => /\.js$/.test(f)).map((f) => path.join('page', 'app', f))
  .concat(fs.readdirSync(path.join(repo, 'app', 'assets')).filter((f) => /\.js$/.test(f) && f !== 'app.js' && !/^i18n-|^qalc-core|^licenses/.test(f)).map((f) => path.join('app', 'assets', f)));
const all = new Map();
for (const f of sources) for (const o of openers(f, fs.readFileSync(path.join(repo, f), 'utf8'))) { if (!all.has(o.name)) all.set(o.name, []); all.get(o.name).push(o.at); }
const said = new Set();
for (const s of screens(['price', 'quick', 'stats', 'memo', 'convert', 'solids', 'sections', 'profile', 'physics', 'practice', 'itmath', 'ar', 'sets']).concat(GIAC, STARTS.map(([id, m]) => Object.assign({ id }, m)))) for (const o of s.opens || []) said.add(o);

let bad = 0;
const check = (id, name, list) => { if (list.length) bad++; console.log((list.length ? 'FAIL ' : 'PASS ') + id + '  ' + name + (list.length ? '\n  ' + list.join('\n  ') : '')); };
const left = Array.from(all.keys()).filter((n) => !said.has(n));
check('SL01', all.size + ' panels and sheets, ' + (all.size - left.length) + ' opened by a screen, ' + left.length + ' with a reason',
  left.filter((n) => !NOT_OPENED[n]).map((n) => n + ' (' + all.get(n)[0] + '): open it in tests/ui/lib-ui-screens-more.js with opens: [\'' + n + '\'], or say in NOT_OPENED why not'));
check('SL02', 'nothing said that is not there; ' + Object.keys(NOT_OPENED).length + ' reasons, ' + MOST_LEFT + ' at most',
  Array.from(said).filter((n) => !all.has(n)).map((n) => n + ': said to be opened, not in the sources').concat(Object.keys(NOT_OPENED).filter((n) => !all.has(n) || said.has(n)).map((n) => n + ': a reason not needed'),
    Object.keys(NOT_OPENED).length > MOST_LEFT ? ['more reasons than ' + MOST_LEFT] : []));
const probe = openers('probe.js', "function start() { function openNew() { panel('new', 'New', (p) => { }); } const askNew = async () => { await A.sheet('?', []); }; function byHand() { const sh = $('#sheet'); sh.classList.add('open'); } }").map((o) => o.name).join();
check('SL03', 'a panel, a sheet and one opened by hand are found in a source', probe === 'panel new,askNew,byHand' ? [] : [probe]);
process.exit(bad ? 1 : 0);
