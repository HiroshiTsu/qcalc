// Every sign between every two kinds of value (9 m ± 2 cm, 9% ^ 2, 2e3 mod π …), 6,840 of them, or the expressions of a list, asked in the version that is out
// and in this one, each with its own page and engine. What is printed is every pair whose answers differ where the old version said nothing: read by eye, no reason
// is given by the form of the expression (against-why.cjs had hidden 592 of ± under "the answer lost its digits" and others: NG-509 to NG-511; the reviewer, 12-23 17:55).
// accepted.cjs keeps the answers accepted then.
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a tests/lib | tar -x -C DIR; chmod +x DIR/app/jniLibs/arm64-v8a/*.so
//   node tests/reading/grid-old.cjs DIR [--deg] [--list FILE (one expression a line, instead of the grid)] [--all (also where the old one said something)]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const LEFT = ['9', '9.5', '(9)', '9 m', '9 kg', '9%', '9°', '9 €', 'x', '-9', '9!', '√9', 'π', '9²', '2e3', '5 ft', '20 °C', '9 h', '3+4i'];
const SIGNS = [' ± ', '±', '+', ' - ', '×', '*', '÷', '/', '^', ' mod ', ' rem ', '//', ' to ', ' ', '=', '<', ' and ', ' xor '];
const RIGHT = ['2', '2.5', '(2)', '2 cm', '2 g', '2%', '2‰', '2°', '2 $', 'x', '-2', '2!', '√2', 'π', '2²', '2e-3', '3 in', '10 °C', '2 min', '2i'];
module.exports = { LEFT, SIGNS, RIGHT };
if (require.main !== module) return;
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const argv = process.argv.slice(2), opt = (k) => { const i = argv.indexOf('--' + k); return i < 0 ? '' : argv[i + 1]; }, O = Object.assign({}, OPTS, argv.includes('--deg') ? { angle: 'deg' } : {});
const plain = (t) => t.replace(/[\s\u00a0\u202f]/g, '').replace(/·/g, '');
async function made(root, own) {
  const at = engineOf(root, own), page = require(path.join(root, 'tests/lib/page-vm.cjs')).pageVm(root + '/app/assets', 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, formatProblem };', {}), E = new Engine(at);
  if (!at.there || !await E.send({ cmd: 'init' })) { console.error('no engine to ask: ' + at.EXE); process.exit(2); }
  return async (t) => {
    let said = '', f;
    try { said = page.formatProblem(t) || ''; f = page.engineForm(page.normalizeExpr(t)); } catch (e) { return { no: 'throws ' + String(e).slice(0, 60) }; }
    if (said || f.error) return { no: said || f.error };
    const r = await E.ask({ cmd: 'calc', expr: f.expr === undefined ? f : f.expr, opts: O, timeout: 3000 });
    return { sent: f.expr, is: String((r && r.result) || ''), notes: ((r && r.messages) || []).map((m) => m.text).filter((m) => !/exchange rates|incomplete/.test(m)) };
  };
}
(async () => {
  const old = await made(path.resolve(argv[0]), true), now = await made(path.join(__dirname, '../..'), false);
  const list = opt('list') ? fs.readFileSync(opt('list'), 'utf8').split('\n').filter(Boolean) : LEFT.flatMap((a) => SIGNS.flatMap((o) => RIGHT.map((b) => a + o + b)));
  let same = 0, oldSaid = 0;
  for (const t of list) {
    const a = await old(t), b = await now(t);
    if (plain(a.is || '') === plain(b.is || '')) { same++; continue; }
    if (a.no || a.notes.length) { oldSaid++; if (!argv.includes('--all')) continue; }
    console.log((b.no ? 'REF ' : 'VAL ') + t + '  | then: ' + (a.no || a.is) + ' | now: ' + (b.no || b.is) + (b.notes && b.notes.length ? ' {' + b.notes[0].slice(0, 60) + '}' : '') + '  [' + (b.sent || '') + ']');
  }
  console.log(JSON.stringify({ asked: list.length, same, oldSaid }));
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
