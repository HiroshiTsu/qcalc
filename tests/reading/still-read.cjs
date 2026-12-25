// What 2.2.0 answered and the tree refuses (still-read.json, "refused": the texts by the reason they are refused for), and what is read and must stay read
// ("dot", "comma": one text of each shape from the tests, the manual, the problems and the dictionary; "comma" with a decimal comma) (2.2.1, NG-102, D-140).
// A way of refusing that is changed is seen here: a text of "dot" or "comma" that is refused now is a loss, mend the tree or, with a reason, move it to
// "refused"; a text of "refused" that is read now is moved to "dot". Node only, no engine.
//   node tests/reading/still-read.cjs [tree]
'use strict';
const fs = require('fs');
const path = require('path');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf(process.argv[2] || path.join(__dirname, '../..'));
const list = JSON.parse(fs.readFileSync(path.join(__dirname, 'still-read.json'), 'utf8'));
const HOOK = 'window.qa = { normalizeExpr, engineForm, formatProblem, normalizeJa };';
const page = (comma) => pageVm(T.at('app/assets'), comma ? 'de-DE' : 'en-US', comma ? 'comma' : 'dot', comma ? 'de' : 'en', [], HOOK);
const pages = { dot: page(false), comma: page(true) };
// why the page sends nothing to the engine; '' when it does
const refusal = (P, text) => {
  const t = P.normalizeJa(text).trim(), why = P.formatProblem(t);
  return why || P.engineForm(P.normalizeExpr(t)).error || '';
};
let bad = 0, read = 0, refused = 0;
for (const [mark, P] of Object.entries(pages)) for (const text of list[mark]) { read++; const why = refusal(P, text); if (why) { bad++; if (bad < 40) console.log('REFUSED  ' + text + '   (' + mark + ')  ' + why); } }
for (const [reason, { texts }] of Object.entries(list.refused)) for (const one of texts) {
  const comma = Array.isArray(one), text = comma ? one[0] : one;
  refused++;
  if (!refusal(comma ? pages.comma : pages.dot, text)) { bad++; if (bad < 40) console.log('READ NOW  ' + text + '   (' + reason + ')'); }
}
console.log(JSON.stringify({ read, refused, bad }));
process.exit(bad || read < 6500 || refused < 1500 ? 1 : 0);
