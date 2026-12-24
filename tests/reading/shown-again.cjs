// An expression as it is shown, typed again as it stands: the same for the engine (2.2.1, fix/walk-b2-221, NG-614: π.8 typed with the decimal point was shown "π,8" with the
// decimal comma, and that is two values). Every expression of accepted.cjs (6,840 pairs with a sign, and people.txt), typed with the point, as the history keeps it, shown with
// the point and with the comma, read again as typed there.
//   node tests/reading/shown-again.cjs [--show N]        no engine is asked; exit code 1: one is read otherwise, or too few were looked at
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), SHOW = Number(process.argv[process.argv.indexOf('--show') + 1]) || 30;
const src = fs.readFileSync(path.join(__dirname, 'accepted.cjs'), 'utf8'), lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l && !l.startsWith('//'));
const pairs = fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0]).filter((t) => t && !/^(?:COMMA|TEX)/.test(t)).map((t) => { try { return JSON.parse('"' + t.replace(/"/g, '\\"') + '"'); } catch (e) { return t; } });
// (points where a number has no 0 before them: written so by few, and what NG-614 was)
const POINTS = ['π', 'x', '(2)', '[1 2]', '2π', 'ans', 'sin', 'ln', '1/π', '2^x', '5!', '50%', '3)', '|x|', '√2', '5 km', 'x²', '0xB', '2e3', "x'", '"a"'].flatMap((a) => ['.5', '.5^2', '.5e3', '.5!', '.5x', '.5, 3', ' .5', '+.5', '..5'].map((b) => a + b));
const all = Array.from(new Set(pairs.concat(lines('people.txt'), POINTS)));
const P = pages(ROOT), bad = []; let looked = 0, refused = 0;
const form = (page, typed) => { const e = page.normalizeExpr(page.normalizeJa(typed)); const f = page.formatProblem(typed) ? { error: 'refused' } : page.engineForm(e); return { e, f: f.error ? 'refused' : page.core.lex.withZeros(String(f.expr)) }; };
for (const t of all) {
  let one; try { one = form(P.dot, t); } catch (e) { continue; }
  if (one.f === 'refused') { refused++; continue; }
  for (const [name, page] of [['.', P.dot], [',', P.comma]]) {
    const shown = page.toDisplay(one.e); let again; try { again = form(page, shown); } catch (e) { again = { f: 'exception ' + e.message }; }
    looked++; if (again.f !== one.f) bad.push([name, t, shown, one.f, again.f]);
  }
}
for (const [n, t, s, a, b] of bad.slice(0, SHOW)) console.log('OTHER ' + n + '  typed ' + t + '  shown ' + s + '  was ' + a.slice(0, 90) + '  is ' + b.slice(0, 90));
console.log(JSON.stringify({ expressions: all.length, looked, refused, other: bad.length }));
process.exitCode = bad.length || looked < 15000 ? 1 : 0;
