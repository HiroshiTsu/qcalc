// What a name is given is read as it is alone (2.3.2, DF-1): w := 2h30' was 2 h × 30 min × ft and w := $5B kilobits times money, without a word, for what stands after := had a reading of its own.
// Every text of the tests and of what people type (people.txt, against-right.json), read by the page alone, after "w1 := " and after "vol = ", with no engine: the same is sent, or both are refused.
// What := cannot be given, an equation (x = 3), a where, "ans", is left out.   --sides: before and after a sign, half of x = 10, 10 > half of x, in what where gives a name (DF-2) and in brackets, 2 × (half of 8) (DF-4).   node tests/reading/define-same.cjs [--sides] [--show 40]   Exit code 1: one is read another way; 2: nothing was compared
'use strict';
const fs = require('node:fs'), path = require('node:path'), { corpus } = require('./against-old.cjs'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), P = pages(ROOT).dot, i = process.argv.indexOf('--show'), SHOW = i < 0 ? 40 : Number(process.argv[i + 1]), SIDES = process.argv.includes('--sides');
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l.trim() && !/^# |^,\t/.test(l));
const T = new Set(corpus().map((q) => q.t).concat(Object.keys(require('./against-right.json')).filter((k) => k[0] === '.').map((k) => k.slice(1)), lines('people.txt'), lines('people-doors.txt')).map((t) => String(t).trim()));
const sent = (t) => { try { const j = P.normalizeJa(t).trim(), no = P.formatProblem(j); if (no) return 'no: ' + no; const f = P.engineForm(P.normalizeExpr(j)); return f.error ? 'no: ' + f.error : f.expr; } catch (e) { return 'THROWS ' + String(e.message).slice(0, 60); } };
const LEFT_OUT = /[=＝<>≤≥≠≈≦≧∈∉"\\;]|(?<![\p{L}])(?:where|ans|and|or|w1|vol|expand|factors?|factorize|by|in %|equals?|igual a|égal à|uguale a|gleich|sama dengan)(?![\p{L}])|イコール|等於|#|^\s*[)\]]|nCr$|^nCr|^solve (?!\()/u; // (solve x^2-9 > 7: solve is of the whole of it)
// (what is not typed to its end, 5 +, gives no value to a name; a °C below the line stays one there, for °C may be multiplied by it later, NG-379)
const degrees = (t) => t.replace(/\bkelvin\b/g, '°C').replace(/\brankine\b/g, '°F');
// (vol = (5*m) to cm and (5*m) to cm: without the brackets that are around all of the value)
const whole = (t) => { let d = 0; for (let k = 0; k < t.length; k++) { if (t[k] === '(') d++; else if (t[k] === ')' && !--d) return k === t.length - 1; } return false; }, bare = (t) => { const k = t.search(/ to (?!.*\))/), to = k < 0 ? '' : t.slice(k); let x = k < 0 ? t : t.slice(0, k); while (x[0] === '(' && whole(x)) x = x.slice(1, -1); return x + to; };
// (a list, 1, 5: what a name is given ends at its comma)
const listed = (t) => { let d = 0; t = bare(t); for (const c of t) { if (/[([]/.test(c)) d++; else if (/[)\]]/.test(c)) d--; else if (c === ',' && !d) return true; } return false; };
// (vol = 5 | 3 is (vol = 5) | 3, as x = 2 or x = 3 is: logic is of the whole of it)
const LOGIC = /[|&∧∨⊕⊻⊼⊽‖]|\^\^|(?<!\p{L})(?:xor|nand|nor|not|and|or)(?!\p{L})/iu;
// (5 mod, 10.0., 5 km to: the end of what is typed is left out of it, which it is not before a sign; 5+3)×2: a bracket that is put in at the beginning)
const UNFINISHED = /(?:[.?。？→]|(?<!\p{L})(?:to|mod|equals)|(?:sin|cos|tan|tg|ln|log|sqrt)|[√∛∜])\s*$/u, closes = (t) => { let d = 0; for (const c of t) { d += /[([{（［]/.test(c) ? 1 : /[)\]}）］]/.test(c) ? -1 : 0; if (d < 0) return false; } return d === 0; };
// (a name of a file; a letter and digits that are one name in where; mnt, minutes or money, is asked about; a function begun)
const KNOWN = new Set(['a.sh', '2A1x + 1', '$5 to mnt', '100 mnt to €', 'xlog10', 'times(5)(2)', 'cube -3', 'in hex']);
const n = { texts: 0, same: 0, refused: 0, open: 0, apart: 0 }, out = [];
for (const t of T) {
  if (!t || t.length > 200 || /\n/.test(t) || LEFT_OUT.test(t)) continue;
  const a = sent(t); n.texts++;
  if (SIDES) {
    // (half of x = 10, 10 > half of x, 2 x where x = half an hour: DF-2)
if (KNOWN.has(t) || LOGIC.test(t) || listed(a) || UNFINISHED.test(t) || /[,;，；]|□/.test(t) || !closes(t) || /\w\(\)|^no: (?:A value is missing|“.{1,8}” (?:cannot|is not a value)|d\/dt)/.test(a)) continue; // (a list: a relation or where ends at its comma)
    for (const [q, own] of [[t + ' > 7', (b) => b.replace(/ > 7$/, '')], ['7 < ' + t, (b) => b.replace(/^7 < /, '')], ['w1 where w1 = ' + t, (b) => b.replace(/^"w1" where "w1" = /, '')], ['2 × (' + t + ')', (b) => b.replace(/^2\*/, '')]]) {
      if (/ to /.test(a) && !/^w1/.test(q)) continue; // (a conversion of a side is one of the answer; in brackets it is stopped)
      if (q[0] === '2' && /[\d５] ?(?:個|人|개|buah)/.test(t)) continue; // (2 × (3個): counted things, the counter is left out beside a sign, PA-1)
      if (/^\s*A\s/.test(t) && !q.startsWith(t)) continue; // (A min alone may begin a sentence, after a sign it has amperes)
      const b = sent(q);
      if (q[0] === '2' && /^no: “(?:\)” cannot|minus” is not|is” is not)/.test(b)) continue; // (2 × (a matrix): a function that has no value yet, which is left out at the end; (5 + 3 is))
      if (/^no: /.test(b)) n[/^no: /.test(a) ? 'refused' : /^no: A value is missing/.test(b) ? 'open' : 'apart']++; else if (degrees(bare(own(b))) === degrees(bare(a))) n.same++; else n.apart++;
      if (n.apart > out.length) out.push([q, a, b]);
    }
    continue;
  }
  for (const head of ['w1 := ', 'vol = ']) {
    if (head === 'vol = ' && (LOGIC.test(t) || listed(a))) continue;
    const b = sent(head + t), own = b.replace(/^(?:w1 :|vol )= /, '');
    if (/^no: /.test(b)) n[/^no: /.test(a) ? 'refused' : /^no: A value is missing/.test(b) ? 'open' : 'apart']++; else if (degrees(bare(own)) === degrees(bare(a))) n.same++; else n.apart++;
    if (n.apart > out.length) out.push([head + t, a, b]);
  }
}
for (const [t, a, b] of out.slice(0, SHOW)) console.log('APART ' + t + '\n    alone: ' + a.slice(0, 160) + '\n    given: ' + b.slice(0, 160));
console.log(JSON.stringify(n));
process.exit(out.length ? 1 : n.same ? 0 : 2);
