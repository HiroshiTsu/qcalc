// QCalc 2.1.0 (fix/it-num): "Errors of floating point" of "Number representation and errors" (it-num.js), the review of ChatGPT of
// 12-13 (review 4, R4-11, R4-12, R4-13 and the idea I-06), on the tool as shown (harness.cjs: the product's it.js and it-num.js opened
// by window.QIT.open in Chromium, the mode chosen and the fields set as the page does; the answer, the notes, the table and the buttons
// read from the page). No engine here: the exact value of the tool is "—" (tests/ui/test-num200.js checks it with the engine).
//   NE01 (R4-11) (−2)^3 = −8 and ln(1) = 0 in the rows "k digits, rounded" and "k digits, truncated" for every k from 1 to 30 (were "—" or
//        ≈ −1.11 × 10^−16 for some k, which ones depending on the JavaScript engine); other values exact with any number of digits:
//        2^3, (−2)^2, (−1)^5, 2^(−1), 10^2, 4^0.5, exp(0), √4
//   NE02 (R4-11) the same in Node's JavaScript (another V8) through the parts of the tool (exRead, exDec, dText)
//   NE03 (R4-12) the note of the truncation only for the first terms of the series of e (the whole expression: 1 + 1 + 1/2 + 1/6 + 1/24
//        is 5 terms with ≈ 0.00995 left, 6 terms ≈ 0.00162 (e − 2.716666… = 0.0016151…), 1 + 1/1 + 1/2 + 1/6 is 4); not for 1 + 1 + 1/2, 1 + 1 + 1/20,
//        2 + 1/2 + 1/6 + 1/24, 1 + 1 + 1/2 + 1/6 + 1/25, √(1 + 1 + 1/2 + 1/6 + 1/24)
//   NE04 (R4-13) the cause said: 0/0 not defined, 1/0 a division by zero, (−1)^0.5 not a real number, 1e308 × 10 an overflow (the only
//        one called an overflow); 0^(−1) a division by zero, ln(0) the logarithm of 0, √(−4) not real, exp(1000) an overflow, ∞ − ∞ not
//        defined
//   NE05 (I-06) each note says what happened, in which operation (the part of the expression) and how to check it (cancellation, loss
//        of information, rounding, overflow, underflow, the three of NE04, truncation); not real: a button puts the expression in the
//        calculator's input field (complex numbers there)
//   NE06 the new texts in the 8 languages with files (none missing), German with the decimal comma (0,1 + 0,2; the operation 1e308 × 10);
//        no page errors
// Usage: node tests/it-review/num.cjs   (QCALC_ASSETS=<another app/assets>: the same tests on another checkout)
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
const { start, counter, ASSETS } = require('./harness.cjs');

// in the page: "Errors of floating point" with x and k; what the tool shows
async function err(T_, x, k) {
  const p = window.QIT.open('numrep', { state: { m: 'err', v: { x, k: String(k || 4) } } }, T_.api);
  for (let i = 0; i < 3; i++) await new Promise((r) => setTimeout(r, 0));
  const txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const f = Array.from(p.body.querySelectorAll('.it-form')).find((y) => !y.hidden && y.dataset.mode === 'err');
  const rows = Array.from(f.querySelectorAll('.it-out table tbody tr')).map((tr) => Array.from(tr.children).map(txt));
  const notes = Array.from(f.querySelectorAll('.it-out .it-note')).map(txt);
  const buttons = Array.from(f.querySelectorAll('.it-out button')).map(txt);
  return { msg: txt(f.querySelector('.it-msg')), ans: txt(f.querySelector('.it-ans-v')), rows, notes, buttons, note: notes.join(' ') };
}
// in the page: a button of the output pressed; what the page was asked to do (the input field, closing)
function press(T_, label) {
  const p = T_.panels['it-numrep'];
  const b = Array.from(p.body.querySelectorAll('.it-form:not([hidden]) .it-out button')).find((x) => x.textContent.replace(/\s+/g, ' ').trim().startsWith(label));
  T_.calls.length = 0;
  if (!b) return null;
  b.click();
  return T_.calls.slice();
}
// rows of the table: the value of "k digits, rounded" and "k digits, truncated" (the last two rows of the four ways, before the truncation row)
const decRows = (r, k, J) => { const a = r.rows.find((x) => x[0] === (J ? k + ' 桁・四捨五入' : k + ' digits, rounded')), b = r.rows.find((x) => x[0] === (J ? k + ' 桁・切り捨て' : k + ' digits, truncated')); return [a ? a[1] : null, b ? b[1] : null]; };

(async () => {
  const S = await start(), C = counter(), check = C.check;
  S.use(err);
  const ja = (x, k) => S.run('ja', false, err, x, k);
  try {
    // NE01
    const want = { '(-2)^3': '−8', 'ln(1)': '0', '2^3': '8', '(-2)^2': '4', '(-1)^5': '−1', '2^(-1)': '0.5', '10^2': '100', '4^0.5': '2', 'exp(0)': '1', 'sqrt(4)': '2' };
    const wrong = {};
    for (const x of Object.keys(want)) for (let k = 1; k <= 30; k++) {
      const v = decRows(await ja(x, k), k, true);
      if (v[0] !== want[x] || v[1] !== want[x]) (wrong[x] = wrong[x] || []).push([k, v]);
    }
    check('NE01', '(R4-11) (−2)^3 = −8, ln(1) = 0 and 8 other exact values in both decimal rows for every k from 1 to 30', !Object.keys(wrong).length, { wrong });
    // NE02: Node's V8, the parts of the tool
    const node = (() => {
      const ctx = { window: {}, console };
      ctx.window.window = ctx.window;
      vm.createContext(ctx);
      for (const f of ['qalc-core.js', 'it.js', 'it-num.js']) vm.runInContext(fs.readFileSync(path.join(ASSETS, f), 'utf8'), ctx, { filename: f });
      const Q = ctx.window.QIT;
      // (the helpers of the page: errText takes them as open does; exRead needs toInternal only)
      Q.errText(null, { tr: (id, en) => en, trf: (id, en) => en, toInternal: (t) => t, toDisplay: (t) => t, commaMode: () => false });
      const N = Q._.num, bad = {};
      for (const x of Object.keys(want)) for (let k = 1; k <= 30; k++) for (const cut of [false, true]) {
        const d = N.exDec(N.exRead(x).t, k, cut), t = d ? N.dText(d) : null;
        if (t !== want[x].replace('−', '-')) (bad[x] = bad[x] || []).push([k, cut, t]);
      }
      return bad;
    })();
    check('NE02', '(R4-11) the same values in Node ' + process.version + ' (exDec for every k from 1 to 30, rounded and cut)', !Object.keys(node).length, { wrong: node });
    // NE03
    const tr = async (x) => { const r = await ja(x); return r.notes.filter((n) => /打切り誤差/.test(n)).join(' '); };
    const t5 = await tr('1 + 1 + 1/2 + 1/6 + 1/24'), t5b = await tr('1+1+1/2+1/6+1/24'), t6 = await tr('1 + 1 + 1/2 + 1/6 + 1/24 + 1/120'), t4 = await tr('1 + 1/1 + 1/2 + 1/6');
    const not = {};
    for (const x of ['1+1+1/2', '1+1+1/20', '2 + 1/2 + 1/6 + 1/24', '1 + 1 + 1/2 + 1/6 + 1/25', 'sqrt(1 + 1 + 1/2 + 1/6 + 1/24)', '1 + 1 + 1/2 + 1/6 + 1/24 + 1']) not[x] = await tr(x);
    check('NE03', '(R4-12) the truncation note for the first 5, 6 and 4 terms of the series of e only (the whole expression), with what is left',
      /5 項/.test(t5) && /0\.00995/.test(t5) && t5b === t5 && /6 項/.test(t6) && /0\.00162/.test(t6) && /4 項/.test(t4) && /0\.0516/.test(t4) && Object.values(not).every((x) => !x),
      { t5, t5b, t6, t4, not });
    // NE04
    const cause = {};
    for (const x of ['0/0', '1/0', '(-1)^0.5', '1e308 * 10', '0^(-1)', 'ln(0)', 'sqrt(-4)', 'exp(1000)', '1e308 * 10 - 1e308 * 10']) cause[x] = (await ja(x)).note;
    const has = (x, re) => re.test(cause[x]), over = /オーバーフロー/;
    check('NE04', '(R4-13) 0/0 not defined, 1/0 a division by zero, (−1)^0.5 not real, 1e308 × 10 an overflow; 0^(−1), ln(0), √(−4), exp(1000), ∞ − ∞',
      has('0/0', /不定形/) && !has('0/0', over) && has('1/0', /ゼロ除算/) && !has('1/0', over) && has('(-1)^0.5', /実数の範囲外/) && !has('(-1)^0.5', over) &&
      has('1e308 * 10', over) && !has('1e308 * 10', /ゼロ除算|不定形|実数の範囲外/) && has('0^(-1)', /ゼロ除算/) && !has('0^(-1)', over) && has('ln(0)', /0 の対数/) &&
      has('sqrt(-4)', /実数の範囲外/) && has('exp(1000)', over) && has('1e308 * 10 - 1e308 * 10', /不定形/), cause);
    // NE05: what happened, where, how to check
    const ex = { 'sqrt(1000001) - sqrt(1000000)': ['桁落ち', '√1000001 − √1000000'], '1e16 + 1 - 1e16': ['情報落ち', '1e16 + 1'], '0.1 + 0.2': ['丸め誤差', '0.1'],
      '1e308 * 10': ['オーバーフロー', '1e308 × 10'], '1e-200 * 1e-200': ['アンダーフロー', '1e-200 × 1e-200'], '1/0': ['ゼロ除算', '1/0'], '0/0': ['不定形', '0/0'],
      '(-1)^0.5': ['実数の範囲外', '(−1)^0.5'], '1 + 1 + 1/2 + 1/6 + 1/24': ['打切り誤差', '1 + 1 + 1/2 + 1/6 + 1/24'] };
    const three = {};
    for (const [x, [what, where]] of Object.entries(ex)) {
      const r = await ja(x), n = r.notes.find((y) => y.includes(what)) || '';
      three[x] = { ok: n.includes('演算：' + where) && /確かめ方：/.test(n), note: n };
    }
    await ja('(-1)^0.5');
    const sent = await S.run('ja', false, press, '通常の計算画面で計算する');
    const noBtn = (await ja('1/0')).buttons.some((b) => b.startsWith('通常の計算画面'));
    // (no exact value, as here without the engine: its row has no error of 0 either)
    const exRow = (await ja('1/0')).rows.find((x) => x[0] === '正確（エンジン）');
    check('NE05', '(I-06) each note: what happened, the operation (演算：…) and how to check it (確かめ方：…); (−1)^0.5: the button puts it in the input field; no exact value: no error 0',
      Object.values(three).every((x) => x.ok) && Array.isArray(sent) && sent.some((c) => c[0] === 'close') && sent.some((c) => c[0] === 'setExpr' && c[1] === '(-1)^0.5') && !noBtn &&
      !!exRow && exRow.slice(1).join() === '—,—,—', { three, sent, noBtn, exRow });
    // NE06
    const de = await S.run('de', true, err, '0,1 + 0,2', 4), de2 = await S.run('de', true, err, '1e308 * 10', 4);
    for (const lang of ['de', 'es', 'fr', 'it', 'id', 'ko', 'pt-BR', 'zh-TW']) for (const x of Object.keys(ex).concat(['ln(0)', 'exp(1000)', '1 + 1/1 + 1/2 + 1/6'])) await S.run(lang, lang !== 'ko' && lang !== 'zh-TW', err, x, 4);
    const miss = await S.missing(), errs = await S.errors();
    const missed = Object.entries(miss).filter(([k, v]) => k !== 'ja.' && k !== 'en.' && v.length);
    check('NE06', 'the new texts in the 8 languages with files (none missing); German: 0,1 + 0,2 read, the operation 1e308 × 10; no page errors',
      !missed.length && !errs.length && /0,1/.test(de.note) && /1e308 × 10/.test(de2.note), { missed, errs, de: de.note, de2: de2.note });
  } finally { await S.close(); }
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
