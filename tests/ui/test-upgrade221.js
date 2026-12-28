// The data of QCalc 2.2.0 in the version of now (2.2.1, the reviewer's request of 12-22 to QCalc実装3): the storage of a phone with 2.2.0
// (tests/compat/upgrade-2.2.0: made with the page and the engine of 2.2.0 itself, "." in Japanese and "," in German, with two lines of
// 200,000 digits) opened by this version, compared with what 2.2.0 shows of it when it starts again.
//   UP-01  the first start: the history, the memory, the settings, the definitions (their files read by the engine), the boxes and the
//          values of 26 tools, the notes, the graphs, the form ∫ and the boxes of the 26 tools of IT: as 2.2.0 shows them
//   UP-02  every tool typed in again as it is (the page keeps it in its own form) and the app started again: the same
//   UP-03  going on: line 4 edited (the lines that use it follow), #n, ans, the user's variable and function, the 200,000 digits used: the
//          answers of 2.2.0
//   UP-04  the file of "Export data…" of 2.2.0 read into an empty app: the same as UP-01 (but the tools of IT, which are not in the file)
//   UP-05  the history's CSV file of 2.2.0 read into an empty app: the same lines (expression, answer, pin, note)
//   UP-06  after the upgrade the number format is changed before any tool is opened: the graph, the notes, the converter and the form are
//          written in the new one, words and dates as they were, a word with a number as an
//          expression (UP-1, UP-2, PW-a of handoff/reviews/qcalc-impl3-221.md)
//   UP-00  no page errors, no key of the storage refused
// It starts its own test server (python3, the engine under qemu when the computer is not arm64), because the engine must find the definition
// files of 2.2.0 at its start. Run (about 15 minutes; ONLY=dot or comma, QUICK=1 without the tools of IT):
//   node tests/ui/test-upgrade221.js [port, default 8790]
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('its own server');
const fs = require('fs'), path = require('path');
const FROM = process.env.FROM || '2.2.0', L = require('../compat/upgrade-' + FROM + '/lib.cjs'); // (FROM=2.2.1: the sample of 2.2.1, D-172)
const DIR = path.join(__dirname, '..', 'compat', 'upgrade-' + FROM), PORT = Number(ARGS.opt('port', 8790));
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 3000))); };
const read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8'), whole = (t) => L.inflate({ t }).t;
const WORDS_36 = [
  ['1 人分を単位で切り上げた額と、集めすぎた額を出します（切り捨てたときに 1 人が多く払う額も）。',
    '1 人分を選んだ単位で切り上げた額と、集めすぎになる額を計算します（切り捨てたときに 1 人が多く払う額も表示します）。'],
  ['セルには単位や通貨も書けます（3 kg、120 JPY）。列の名前をタップすると式（「数量 × 単価」）、行の番号や列の名前で行・列を入れる・移す・消す。結果や合計をタップすると 3 つの操作。言葉（品目の名前など）は合計に入りません。',
    'セルには単位や通貨も書けます（3 kg、120 JPY）。列の名前をタップすると式（「数量 × 単価」）を入力でき、行の番号や列の名前から行・列の挿入・移動・削除ができます。結果や合計をタップすると、3 つの操作を選べます。文字（品目の名前など）は合計に含まれません。'],
  ['1 行に 1 つの計算。「名前 = 式」で下の行で使える名前（このメモの中だけ）、「ans」は上の行の値、「#3」は 3 行目の結果、「合計」で上の行を足します。行の番号をタップすると行を入れる・移す・消す、結果をタップすると 3 つの操作。',
    '1 行に 1 つの計算を書きます。「名前 = 式」と書くと、下の行でその名前を使えます（このメモの中だけ）。「ans」は上の行の値、「#3」は 3 行目の結果、「合計」は上の行の合計です。行の番号をタップすると行の挿入・移動・削除ができ、結果をタップすると 3 つの操作を選べます。'],
  // (2.3.2: a sentence after a colon begins with a capital in German)
  ['Gib in eines der Felder ein: das andere folgt.', 'Gib in eines der Felder ein: Das andere folgt.'], ['Zeile 3: die Positionen dürfen', 'Zeile 3: Die Positionen dürfen'],
  // (item 40, 2.3.2: the German sentence on the digits of an answer in natural words)
  ['gerundet auf so viele geltende Ziffern wie die eingegebenen Werte (die wenigsten).', 'gerundet auf so viele signifikante Stellen, wie der eingegebene Wert mit den wenigsten Stellen hat.']];
// (2.3.1: the examples of the split bill, the loan and the savings are amounts of the region's money: €100 for 3 and not 10000 in German; in Japanese the thousands have their comma. No value of
// the user is among them: they are the buttons under the boxes)
const EXAMPLES = { split: [['10000 円を 3 人', '10,000 円を 3 人'], ['7777 円を 4 人', '7,777 円を 4 人'], ['10000 für 3', '100 für 3'], ['7777 für 4', '77,77 für 4']],
  loan: [['3000 万円・年 1%・35 年', '3,000 万円・年 1%・35 年'], ['30.000.000 zu 1% für 35 Jahre', '300.000 zu 1% für 35 Jahre'], ['2.000.000 zu 3% für 5 Jahre', '20.000 zu 3% für 5 Jahre']],
  savings: [['30.000 im Monat, 3%, 20 Jahre', '300 im Monat, 3%, 20 Jahre'], ['1.000.000 zu 5% für 10 Jahre', '10.000 zu 5% für 10 Jahre']] };
// what differs, part by part: [part, taken away, added]. A line of the history: the fields 2.2.0 kept (uses, asked by 2.2.1, is new)
function differ(was, now, parts) {
  const out = [];
  for (const k of parts || Object.keys(was)) {
    let a = was[k], b = now[k];
    if (k === 'after') continue;
    // (2.3.0: the minus of the range under the 3D graph is −, and the example of the heart has its name in German)
    if (k === '3d') { const m = (l) => JSON.parse(JSON.stringify(l).replace(/([：:] ?)-(?=\d)/g, '$1−').replace(/,?"Herz in 3D"/g, '')); a = m(a); b = m(b); for (const x of [a, b]) if (x.lines) x.lines.sort(); } // (and 1:1 stands after the name of the drawing engine: the order is not compared)
    // (from 2.2.1, 2.3.0: a word of a table, "Brot", was read as units there; the m of a formula is written meter when the user has an m, NG-364)
    if (k === 'memo') [a, b] = [a, b].map((x) => JSON.parse(JSON.stringify(x).replace(/"[^"]*rWb·bits",?/g, '')));
    if (k === 'physics') b = JSON.parse(JSON.stringify(b).replace(/meter/g, 'm'));
    if (k === 'history') [a, b] = [a, b].map((l) => l.map((h) => { const o = Object.assign({}, h); delete o.uses; return o; }));
    // (PW-a, the owner's decision of 12-22: a date is words, so the total of the first column of the table is now that of "Version 2.2" alone,
    // read as units; 2.2.0 added 22.12.2026 to it as 22.122026 and said that the units are mixed)
    if (k === 'memo' && b && b.lines) b = Object.assign({}, b, { lines: b.lines.filter((x) => !/rWb·bits$/.test(x)) });
    // (2.2.1 says du in German: the two lines of help over the notes)
    if (k === 'memo') a = JSON.parse(JSON.stringify(a).replace(/Tippen Sie auf/g, 'Tippe auf'));
    // (feature/next-36, D-205: three Japanese texts with a digit in them were put in natural words, handoff/integration/feature-next-36.md)
    for (const [was0, is] of WORDS_36) a = JSON.parse(JSON.stringify(a).split(was0).join(is));
    // (2.3.0: 7.9224827 mi is rounded: ≈, not =; and the thou has its German name, Tausendstel Zoll (mil): no number in it, so it is not among the lines read)
    // (2.3.1: the units are chosen on a screen of their own: the texts of the phone's list, one of them with a digit, are not on the panel)
    // (2.3.2, D-227: the examples to tap, 10000 for 3, are in the size of the region's money, 100 für 3, and grouped: 10,000 円を 3 人. They are of the app, and nothing that 2.2.0 kept)
    if (/^(?:split|loan|savings)$/.test(k)) [a, b] = [a, b].map((x) => x === undefined ? x : JSON.parse(JSON.stringify(x).replace(/"[\d.,]+ (?:円を \d+ 人|für \d+|万円・年 ?[\d.]+ ?%・\d+ 年|zu [\d.,]+[ \u00a0]?% für \d+ Jahre|im Monat, [\d.,]+[ \u00a0]?%, \d+ Jahre)",?/g, '').replace(/,\]/g, ']')));
    if (k === 'convert') a = JSON.parse(JSON.stringify(a).replace(/"thou [^"]*1\/1000[^"]*",?/g, '').replace(/,\]/g, ']').replace(/= (7[.,]9224827 mi)/g, '≈ $1'));
    // (2.3.0: the area has a line of its own, and "A = ≈ 6.375" is A = 6.375)
    if (k === 'area2d' || k === 'revolution') { a = JSON.parse(JSON.stringify(a).replace(/A = ≈ (6[.,]375)/g, 'A = $1')); b = JSON.parse(JSON.stringify(b).replace(/"[^",=]* = 6[.,]375",?/g, '').replace(/,\]/g, ']')); }
    // (2.3.1, T-01 of fix-similar-5-231.md: a price below 1 has three digits at least: 198.5 ÷ 450 = 0.44111… is 0.441, not 0.44)
    if (k === 'unitprice') a = JSON.parse(JSON.stringify(a).replace('"0.44"', '"0.441"'));
    // (FROM=2.3.0: its own page has the line of the area too, taken out of b above; and the line of Pappus, written after the volume, was not yet there in one of the two screens when the
    // sample was made: 2.3.0 opened again shows it in both, with the same numbers (handoff/integration/fix-last-5-231.md))
    if (FROM === '2.3.0' && (k === 'area2d' || k === 'revolution')) [a, b] = [a, b].map((x) => Object.assign({}, x, { lines: (x.lines || []).filter((t) => !/^[^",=]* = 6[.,]375$/.test(t) && !/^(パップス|Guldin)/.test(t)) }));
    // (2.3.2, feature/next-40b: the percent sign as each language writes it, 14.985% in Japanese and 14,985 % in German: QC.percentSign, tests/refactor/percent-sign.cjs. 2.2.0 and 2.3.0 had a space in some tools)
    if (k !== 'history') [a, b] = [a, b].map((x) => x === undefined ? x : JSON.parse(JSON.stringify(x).replace(/(?<=\d)[ \u00a0\u202f]%/g, '%')));
    // (2.3.2, fix/words-232: the sentence after a colon begins with a capital in German: „Zeile 3: Die Positionen …“)
    if (k !== 'history') [a, b] = [a, b].map((x) => x === undefined ? x : JSON.parse(JSON.stringify(x).replace(/(?<=\p{L}|\d): \p{Ll}(?=\p{Ll})/gu, (m) => m.toUpperCase())));
    if (EXAMPLES[k] && a && a.lines) a = Object.assign({}, a, { lines: a.lines.map((t) => (EXAMPLES[k].find((e) => e[0] === t) || [t, t])[1]) });
    if (k === 'settings') { b = Object.fromEntries(Object.keys(a).map((x) => [x, b[x]])); }
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    const flat = (x) => (x && x.boxes ? x.boxes.map((v, i) => 'box ' + i + ' = ' + v).concat((x.on || []).map((v) => 'on ' + v), x.lines || []) : Array.isArray(x) ? x.map((v) => JSON.stringify(v)) : [JSON.stringify(x)]);
    const A = flat(a), B = flat(b);
    const gone = A.filter((x) => B.indexOf(x) < 0).slice(0, 6), come = B.filter((x) => A.indexOf(x) < 0).slice(0, 6);
    out.push(gone.length || come.length ? [k, gone, come] : [k, JSON.stringify(a).slice(0, 900), JSON.stringify(b).slice(0, 900)]); // (the same lines in another order or number: all of both)
  }
  return out;
}

(async () => {
  const S = await L.serve(path.join(__dirname, '..', '..'), PORT, DIR), browser = await L.chromium.launch();
  const T = Object.keys(L.FORMATS).filter((f) => !process.env.ONLY || process.env.ONLY === f), quick = !!process.env.QUICK;
  try {
    for (const fm of T) {
      const F = L.FORMATS[fm], raw = L.inflate(JSON.parse(read(fm + '.json'))), was = JSON.parse(read(fm + '-expected.json')), errors = [], warns = [];
      const parts = Object.keys(was).filter((k) => k !== 'after' && !(quick && L.IT.indexOf(k) >= 0)), end = async (H) => { errors.push(...H.errors); warns.push(...H.warns); await H.ctx.close(); };
      const H = await L.start(browser, S.base, Object.assign({ raw }, F));
      const one = differ(was, await L.look(H, true, quick), parts);
      check('UP-01', fm + ': the storage of 2.2.0 at the first start, as 2.2.0 shows it (' + parts.length + ' parts)', !one.length, one);
      await H.restart();
      // (area2d, revolution: typing them in again presses "draw", which takes the choices of the solid away in 2.2.0 too; compared in UP-01)
      const two = differ(was, await L.look(H, false, quick), parts.filter((k) => k !== 'area2d' && k !== 'revolution'));
      check('UP-02', fm + ': every tool typed in again and the app started again: the same', !two.length, two);
      const after = await L.goOn(H, fm);
      // (2.3.1, D-196: 2 ÷ 3 has its fraction, as 2 ÷ 6 had: 2/3 ≈ 0.666666667. The numbers and the lines that use it are as they were)
      const then = was.after.map((x) => (x[1] === '2/3' && x[2] === '0.666666667' ? [x[0], x[1], '2/3 ≈ ' + x[2]] : x));
      check('UP-03', fm + ': a line edited with the lines that use it, #n, ans, the definitions, 200,000 digits: the answers of 2.2.0', JSON.stringify(after) === JSON.stringify(then), { after, then });
      await end(H);

      const D = await L.start(browser, S.base, Object.assign({ raw: { 'qalc.lang': JSON.stringify(F.lang) } }, F));
      await D.readData(whole(read(fm + '-data.json')));
      // (area2d, revolution: the choices of the solid, qalc.rev, are not in the data file of 2.2.0; 2.2.0 reading its own file shows the same)
      const file = differ(was, await L.look(D, false, true), parts.filter((k) => L.IT.indexOf(k) < 0 && k !== 'area2d' && k !== 'revolution'));
      check('UP-04', fm + ': the data file of 2.2.0 read into an empty app: the same', !file.length, file);
      await end(D);

      const C = await L.start(browser, S.base, Object.assign({ raw: { 'qalc.lang': JSON.stringify(F.lang), 'qalc.settings': JSON.stringify(was.settings) } }, F));
      await C.readCsv(whole(read(fm + '.csv')));
      const key = (h) => [h.expr, h.result.length > 400 ? h.result.length + h.result.slice(0, 20) + h.result.slice(-20) : h.result, !!h.star, h.note || ''], csv = (await C.hist()).map(key), old = JSON.parse(raw['qalc.history'].replace(/^\u0001g\d+\u0001/, '')).map(key);
      // (FROM=2.3.0: its file has the text of a function as it is shown, x² + 0.5, not as the engine has it, "\\x^2+(1/2)": the line shows the same)
      if (FROM === '2.3.0') for (const x of old) if (/^fq\(x\) := /.test(x[0])) x[1] = 'x² + 0.5';
      check('UP-05', fm + ': the history file of 2.2.0 read into an empty app: the same lines', JSON.stringify(csv) === JSON.stringify(old), old.map((x, i) => [x, csv[i]]).filter(([a, b]) => JSON.stringify(a) !== JSON.stringify(b)));
      await end(C);

      // the number format changed before a tool is opened (the setting kept, as the page of settings keeps it, and the next start)
      const to = fm === 'comma' ? 'dot' : 'comma', N0 = await L.start(browser, S.base, Object.assign({ raw }, F));
      const kept = await N0.raw(); await end(N0);
      const mark = (/^\u0001g\d+\u0001/.exec(kept['qalc.settings']) || [''])[0], set = JSON.parse(kept['qalc.settings'].slice(mark.length));
      const N = await L.start(browser, S.base, Object.assign({ raw: Object.assign({}, kept, { 'qalc.settings': mark + JSON.stringify(Object.assign(set, { numfmt: to })) }) }, F));
      const got = { form: await N.form() };
      await N.tool('memo'); got.memo = (await N.snap()).boxes.slice(1, 10);
      await N.tool('convert'); got.convert = (await N.snap()).boxes[1];
      await N.tool('area2d'); await L.sleep(4000); got.graph = (await N.snap()).boxes.slice(0, 3);
      const d = (t) => L.typed(to, t), want = { form: [d('x^2 + 0.5'), d('0.5'), d('2.5')], memo: ['Brot, Käse', '3', d('1.5'), '22.12.2026', d('2.5'), d('1234.5'), d('Version 2.2'), '4', d('0.75')], convert: d('12.75'), graph: [d('x^2/4 + 1.5\nmax(x, 0.5)'), d('-2.5'), d('3.5')] };
      check('UP-06', fm + ' → ' + to + ' after the upgrade: the expressions and numbers in the new format, words and dates as they were', JSON.stringify(got) === JSON.stringify(want), { got, want });
      await end(N);
      check('UP-00', fm + ': no page errors, no key refused', !errors.length && !warns.length, { errors, warns });
    }
  } catch (e) {
    check('UP-ERR', 'the test ran', false, String((e && e.stack) || e));
  } finally { await browser.close(); S.stop(); }
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exitCode = failed || passed !== T.length * 7 ? 1 : 0;
})();
