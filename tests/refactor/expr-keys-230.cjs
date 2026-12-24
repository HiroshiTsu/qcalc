// QCalc 2.3.0 (feature/expr-keys-230): a box for a formula without the calculator's keys stops here (the owner's words of 12-24 11:41: "make
// formulas easy to type here too"). Every input and textarea made in page/app says in its source that it asks for the keys (data-fk, qc-keys.js),
// or what it is instead: a search, a file, a number of digits, a date, a choice; or it is one of OTHER below, with the reason and its number.
// Run: node tests/refactor/expr-keys-230.cjs [the root of the tree]
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf();
// [what the line holds, why it has no keys, how many there are]
const OTHER = [
  ["class: 'cf-box'", 'the forms of calculus: the calculator\'s own keys are under them', 1],
  ["class: 'h-cell h-live-e'", 'a line edited in the history: the calculator\'s own keys are under it', 1],
  ['const vName = ', 'the name of a variable', 1], ['const fName = ', 'the name of a function', 1],
  ['const ownName = ', 'the name of a formula of physics', 1], ['const titleIn = ', 'the name of a memo', 1],
  ['f.area ?', 'the boxes of the everyday tools: one number each, the keyboard of digits (D-053, inputmode decimal)', 1],
  ['const vA = ', 'the converter: one number', 1], ['const vB = ', 'the converter: one number', 1]
];
const SELF = /type: '(search|checkbox|radio|range|file|date|time|color|number)'|inputmode: '(numeric|decimal)'/;
const no = [], count = OTHER.map(() => 0);
let boxes = 0, keys = 0;
for (const f of T.list('page/app', '.js')) {
  const lines = T.read('page', 'app', f).split('\n');
  lines.forEach((l, i) => {
    if (/^\s*\/\//.test(l) || !/el\((?:'input'|'textarea'|\w+ \? 'textarea' : 'input')/.test(l)) return;
    boxes++;
    // (the graphs give theirs in the lines after: dataset.fk)
    const name = (/const (\w+) = (?:\([^)]*\) => )?el\(/.exec(l) || [])[1], after = lines.slice(i, i + 80).join('\n');
    if (/'data-fk'/.test(l) || (name && new RegExp('\\b' + name + '\\b[^;\\n]*\\.dataset\\.fk\\b').test(after)) || (name === 'input' && /x\.dataset\.fk = ''/.test(after))) { keys++; return; }
    const k = OTHER.findIndex(([h]) => l.includes(h));
    if (k >= 0) { count[k]++; return; }
    if (!SELF.test(l)) no.push(f + ':' + (i + 1) + ' ' + l.trim().slice(0, 140));
  });
}
let bad = 0;
const check = (id, what, ok, d) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(d, null, 1))); };
check('FK01', 'each of the ' + boxes + ' boxes of the page has the keys (' + keys + ') or a reason', boxes > 50 && keys >= 30 && !no.length, no);
check('FK02', 'the boxes with a reason are as many as they were', OTHER.every((o, i) => count[i] === o[2]), OTHER.map((o, i) => [o[0], count[i], o[2]]).filter((x) => x[1] !== x[2]));
console.log(bad ? bad + ' failed' : 'all passed');
process.exit(bad ? 1 : 0);
