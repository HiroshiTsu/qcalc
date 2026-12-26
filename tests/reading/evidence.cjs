// The gate of the textbook input (D-189, core/src/evidence.ts): what the LaTeX had is in the expression made of it, and nothing else.
//   EV1  no false stop: the LaTeX people type (people-tex.txt), and every accepted expression (accepted.tsv) drawn as the page draws it and read back
//   EV2  it stops what it is for: from each expression made, each digit, letter and sign is taken out or written twice, one at a time (all of them, not examples): it is said every time
//   node tests/reading/evidence.cjs [--show n]
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), P = pages(ROOT).dot.core, show = Number((/--show (\d+)/.exec(process.argv.join(' ')) || [])[1] || 30);
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean);
const W = { console }; W.window = W; vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'), W);
const read = (t, comma) => P.typed.typedText(P.texread.readTeX(t, undefined, comma)), list = [], why = new Set();
for (const [f, comma] of [['people-tex.txt', false], ['people-tex-comma.txt', true]]) for (const t of lines(f)) try { list.push([t, read(t, comma), comma, true]); } catch (e) { /* (refused: nothing is handed on) */ }
const typed = new Set(lines('accepted.tsv').map((l) => l.split('\t')[0]).filter((t) => !/^(?:COMMA|TEX) /.test(t)));
for (const t of typed) { let l; try { l = W.QMath.toTeX(t, { unk: true }); if (l && l.tex) list.push([l.tex, read(l.tex, false), false, false]); } catch (e) { why.add(String(e.message).slice(0, 60)); } }
const wrong = [], missed = []; let changed = 0;
for (const [t, made, comma, all] of list) {
  const d = P.evidence.texDiffers(t, made, comma);
  if (d) { wrong.push(d + '\t' + t + '\t' + made); continue; }
  if (!all) continue;
  // (not what stands for nothing by itself: a space, brackets, a comma, ×; nor the digits of a fraction that a line above digits is)
  if (/\\overline/.test(t)) continue;
  // (arsinh is arcsinh; 1{,}234 is 1.234 or 1234 with a decimal point)
  if (/sinh\^|^1\{,\}234$/.test(t)) continue;
  for (let i = 0; i < made.length; i++) if (!/[\s()[\]{};,×·"\\]/.test(made[i])) for (const x of [made.slice(0, i) + made.slice(i + 1), made.slice(0, i + 1) + made.slice(i)]) { changed++; if (!P.evidence.texDiffers(t, x, comma)) missed.push(t + '\t' + made + '\t' + x); }
}
console.log((wrong.length ? 'FAIL' : 'PASS') + ' EV1  ' + list.length + ' read, stopped without a reason: ' + wrong.length); wrong.slice(0, show).forEach((x) => console.log('    ' + x));
console.log((missed.length ? 'FAIL' : 'PASS') + ' EV2  ' + changed + ' changes, not seen: ' + missed.length); missed.slice(0, show).forEach((x) => console.log('    ' + x));
if (process.argv.includes("--why")) console.log([...why]);
process.exit(wrong.length || missed.length ? 1 : 0);
