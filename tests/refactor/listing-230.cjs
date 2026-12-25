// (2.3.0, NG-656) every "Loading…" and every spinner of a list is in QC.listing, which says what failed and has "Try again"
// Run: node tests/refactor/listing-230.cjs [tree]
const fs = require('fs'), path = require('path'), { treeOf } = require('../lib/tree.cjs'), { root } = treeOf();
const files = [...fs.readdirSync(path.join(root, 'page/app')).filter((f) => f.endsWith('.js')).map((f) => 'page/app/' + f), 'app/assets/tech.js', 'app/assets/it.js'];
let bad = 0, n = 0;
for (const f of files) fs.readFileSync(path.join(root, f), 'utf8').split('\n').forEach((l, i) => {
  if (!/'t\.loading[.-]|'t\.checking\.820d60'|class: 'spinner'/.test(l) || /res\.textContent = tr/.test(l)) return; // (the practice looks at one answer, not a list; it has its own try)
  n++;
  if (!l.includes('QC.listing(')) { bad++; console.log('FAIL', f + ':' + (i + 1), l.trim().slice(0, 140)); }
});
console.log(bad || n < 4 ? 'FAIL' : 'PASS', 'lists read in QC.listing:', n, 'words of waiting,', bad, 'outside it');
process.exit(bad || n < 4 ? 1 : 0);
