'use strict';
// (2.2.1, T4 of appendix C of handoff/plan/refactor-prevention-221.md; R3 of handoff/reviews/qcalc-impl2-221.md) the tree of QCalc
// that a test of tests/refactor reads: the folder given as the first argument, else the working folder. The test's own helpers
// (tests/lib) come from the test's tree, by __dirname. "Fails before the fix" is shown with the test of now on the code of before:
//   node <tree now>/tests/refactor/x.cjs <tree before>
// (node --test x.cjs gives no argument: node --test takes every argument as a test file. A test with other arguments passes the tree:
// treeOf(process.argv[3]).) core/tools/ratchet.mjs counts the tests of tests/refactor that do not use it (testTree).
const fs = require('node:fs');
const path = require('node:path');

function treeOf(arg = process.argv[2]) {
  const root = path.resolve(arg || '.');
  if (!fs.existsSync(path.join(root, 'app', 'assets', 'app.js'))) throw new Error('tree: no QCalc tree at ' + root + ' (no app/assets/app.js): give the tree as the first argument, or run from its top');
  const at = (...p) => path.join(root, ...p);
  return {
    root,
    at,
    read: (...p) => fs.readFileSync(at(...p), 'utf8'),
    // (the names of the files of a folder that end with ext, sorted: page/app is joined in this order, as npm run build:app does)
    list: (dir, ext) => fs.readdirSync(at(dir)).filter((f) => f.endsWith(ext)).sort(),
  };
}

module.exports = { treeOf };
