// The history's CSV as a form of the core (R2, NET-RT of refactor-design.md version 7 §8.3), on the page in a Node vm (page-vm.cjs):
//   HC01–HC04  files written by 1.12.0, 1.17.1 and 2.0.0 (tests/compat/history-csv, in their forms: the columns, ";" with the decimal
//              comma, the ' before =) are read back as the lines they hold
//   HC05       write → read of 300 random lines (calculations of 1 to 200,000 digits, ≈, comparisons, cut answers with their end, units,
//              Giac, kept values of tools, lines of tools, ★, memos with quotes, commas, new lines and a leading =) in five languages and
//              number formats: saveChecked gives the text, every line comes back the same (its keys)
//   HC06       a form that loses a line, or changes an answer, is refused by saveChecked (count, differs) and nothing is given to save
//   HC07       restoreSafely: a text that is not a history file, or a decode that throws, gives nothing
// Exit 0 only when every case ran and passed.
'use strict';
const path = require('node:path');
const fs = require('node:fs');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const dir = path.resolve(process.argv[2] || '.', 'tests/compat/history-csv');
const hook = 'window.qa = {'
  + ' restore: (t) => QalcCore.codec.restoreSafely(HIST_CSV, t),'
  + ' saveChecked: (rows) => { history = rows; return QalcCore.codec.saveChecked(HIST_CSV, rows); },'
  + ' tryForm: (o, rows) => { const f = { kind: "x", version: 1, encode: HIST_CSV.encode, keys: HIST_CSV.keys, decode: (t) => { const d = HIST_CSV.decode(t); if (d.ok && o.dropAt !== undefined) d.value.splice(o.dropAt, 1); if (d.ok && o.changeAt !== undefined) d.value[o.changeAt].result = "5"; return d; } }; return QalcCore.codec.saveChecked(f, rows); },'
  + ' restoreThrowing: (t) => QalcCore.codec.restoreSafely({ kind: "y", version: 1, encode: String, keys: () => [], decode: () => { throw new Error("boom"); } }, t)'
  + ' };';
const results = [];
const check = (id, what, ok, info) => { results.push({ id, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 600))); };

// HC01–HC04: the files of earlier versions
const want = JSON.parse(fs.readFileSync(path.join(dir, 'expected.json'), 'utf8'));
const env = { '1.12.0-en.csv': ['en-US', 'dot', 'en'], '1.12.0-de.csv': ['de-DE', 'comma', 'de'], '1.17.1-ja.csv': ['ja-JP', 'dot', 'ja'], '2.0.0-fr.csv': ['fr-FR', 'space', 'fr'] };
let n = 0;
for (const [file, lines] of Object.entries(want)) {
  if (file === 'about') continue;
  n++;
  const [locale, numfmt, lang] = env[file];
  const qa = pageVm(root, locale, numfmt, lang, [], hook);
  const got = qa.restore(fs.readFileSync(path.join(dir, file), 'utf8'));
  const seen = got.ok ? got.value.map((h) => { const o = { expr: h.expr, result: h.result, approx: !!h.approx }; if (h.star) o.star = true; if (h.note) o.note = h.note; if (h.old) o.old = h.old; return o; }) : got;
  check('HC0' + n, file + ': read back as the ' + lines.length + ' lines it holds', got.ok && JSON.stringify(seen) === JSON.stringify(lines), { seen, lines });
}

// HC05: random lines written and read back in five languages and number formats
let seed = 20261219;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const digits = (k) => { let s = String(1 + Math.floor(rnd() * 9)); for (let i = 1; i < k; i++) s += Math.floor(rnd() * 10); return s; };
const res = () => pick([() => digits(1 + Math.floor(rnd() * 20)), () => '-' + digits(5), () => digits(3) + '.' + digits(4), () => digits(2000), () => '1.5E-90', () => '3/4', () => '2 m', () => digits(30) + '.' + digits(30)])();
const exprs = ['1+1', '2*3', '#1+1', 'sqrt(2)', '10/3', '5 m to cm', '1.5+1', '"q"'];
const notes = ['', 'a,b', 'say "hi"', '=SUM(A1)', 'line\nbreak', '★', '+1', '@x', ' sp '];
const rows = () => {
  const out = [];
  for (let i = 0; i < 60; i++) {
    if (rnd() < 0.1) { out.push({ tool: pick(['sets', 'bits', 'cad']), icon: '◆', tin: 'A = {1, 2}', expr: '', result: '{1, 2}', n: i + 1, t: 1765000000000 + i * 60000, star: rnd() < 0.3 || undefined, note: pick(notes) || undefined }); continue; }
    const h = { expr: pick(exprs), result: res(), approx: rnd() < 0.3, base: 10, angle: 'rad', msgs: [], t: 1765000000000 + i * 60000, n: i + 1 };
    const kind = rnd();
    if (kind < 0.08) { h.expr = 'x^2=4'; h.cmp = true; h.result = 'x = 2'; }
    else if (kind < 0.13) { h.result = digits(400) + '…'; h.cut = true; h.tail = digits(50); }
    else if (kind < 0.16) h.result = digits(200000);
    else if (kind < 0.2) { h.result = '2 m'; h.units = { base: '2 m', dim: 'length', approx: false }; }
    else if (kind < 0.23) { h.cas = { by: 'giac' }; h.result = '3/4'; }
    if (rnd() < 0.3) h.star = true;
    const nt = pick(notes); if (nt) h.note = nt;
    if (!h.cmp && !h.cut && rnd() < 0.2) { h.noans = true; h.input = digits(7) + '.' + digits(20); const sc = BigInt(h.input.replace('.', '')); const r3 = ((sc + 5n * 10n ** 16n) / 10n ** 17n).toString(); h.result = r3.slice(0, -3) + '.' + r3.slice(-3); h.approx = true; }
    out.push(h);
  }
  return out;
};
let bad = [], lines = 0;
for (const [locale, numfmt, lang] of [['en-US', 'dot', 'en'], ['ja-JP', 'dot', 'ja'], ['de-DE', 'comma', 'de'], ['fr-FR', 'space', 'fr'], ['en-US', 'comma', 'en']]) {
  const qa = pageVm(root, locale, numfmt, lang, [], hook);
  const list = rows();
  lines += list.length;
  const r = qa.saveChecked(list);
  if (!r.ok) bad.push({ lang, numfmt, why: r.why, at: r.at, line: list[r.at] && JSON.stringify(list[r.at]).slice(0, 200) });
}
check('HC05', '300 random lines in 5 languages and number formats: saveChecked gives the text, every line comes back the same', bad.length === 0 && lines === 300, bad);

// HC06: a form that loses a line or changes an answer is refused
{
  const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook);
  const list = [{ expr: '1+1', result: '2', base: 10, msgs: [], t: 1765000000000, n: 1 }, { expr: '2+2', result: '4', base: 10, msgs: [], t: 1765000060000, n: 2 }, { expr: '3+3', result: '6', base: 10, msgs: [], t: 1765000120000, n: 3 }];
  const lose = qa.tryForm({ dropAt: 2 }, list), change = qa.tryForm({ changeAt: 1 }, list), fine = qa.tryForm({}, list);
  check('HC06', 'a form that loses line 3 (count) or changes the answer of line 2 (differs at 1) is refused; the form as it is gives the text', !lose.ok && lose.why === 'count' && !change.ok && change.why === 'differs' && change.at === 1 && fine.ok && typeof fine.text === 'string' && !('text' in lose) && !('text' in change), { lose, change, fine: fine.ok });
}
// HC07: restoreSafely
{
  const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook);
  const a = qa.restore('not a history file'), b = qa.restore(''), c = qa.restoreThrowing('"Date","Expression","Result"\r\n"x","1","1"\r\n');
  check('HC07', 'restoreSafely: a text that is not a history file (histformat), an empty one (empty), a decode that throws: nothing read', !a.ok && a.why === 'histformat' && !b.ok && !c.ok && /^threw/.test(c.why), { a, b, c });
}
const failed = results.filter((r) => !r.ok).length;
console.log(results.length - failed + ' passed, ' + failed + ' failed');
process.exit(failed || results.length !== 7 ? 1 : 0);
