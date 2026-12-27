// QCalc 2.1.0 (feature/stats-range; ChatGPT's fourth review of 12-13, I-05, the part of 2.1.0) The regression of the statistics tool
// says what its answers are worth: a prediction outside the x of the data is said to be so, and an r that cannot be defined is not 0.
// The data put in the tool's saved state, what it shows read from the page.
//   SR01 (I-05) x 1 … 5: the prediction at 7 and at 0.5 says it is outside the observed range (x from 1 to 5); at 3 and at 5 (an end)
//        it says nothing; the same for the curve of degree 2, and with x as typed with decimals (2.5 … 4.75)
//   SR02 (I-05) the words in Japanese, German (the decimal comma: 2,5 bis 4,75) and the 7 other languages: not the English ones
//   SR03 (I-05, R4-05) every y the same: the horizontal line, r and R² "—" with "Undefined: every y is the same" (not 0); every x the
//        same: no line, the message names the x
//   SR04 (I-05) a negative R² is shown as it is (not made 0): an exponential curve far from the data
//   SR--  no page errors
// Usage: node tests/ui/test-statrange210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const LANGS = [['ja', 'ja-JP'], ['de', 'de-DE'], ['es', 'es-ES'], ['fr', 'fr-FR'], ['it', 'it-IT'], ['id', 'id-ID'], ['pt-BR', 'pt-BR'], ['ko', 'ko-KR'], ['zh-TW', 'zh-TW']];
(async () => {
  const browser = await chromium.launch();
  // the tool with this state (the page loaded again): its rows (name, small, value) and its message
  const stats = async (H, st) => {
    await H.page.evaluate((st) => localStorage.setItem('qalc.stats', JSON.stringify(st)), st);
    await H.page.reload();
    await H.page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await H.tool('stats');
    let got = null;
    for (let i = 0; i < 30; i++) {
      await sleep(300);
      got = await H.page.evaluate(() => {
        const P = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (x) => (x ? x.textContent : '');
        return { rows: Array.from(P.querySelectorAll('.tool-out .geo-row, .geo-row')).map((r) => ({ name: t((r.querySelector('.geo-name') || {}).firstChild), small: t(r.querySelector('.geo-name small')), value: t(r.querySelector('.geo-val')), warn: !!r.querySelector('.geo-name small.warn') })), msg: Array.from(P.querySelectorAll('.geo-msg')).map(t).join(' ').trim() };
      });
      if (got.rows.length || got.msg) break;
    }
    got.find = (re) => got.rows.find((r) => re.test(r.name)) || null;
    return got;
  };
  const xs = ['1', '2', '3', '4', '5'], ys = ['2.1', '3.9', '6.2', '7.8', '10.1'];
  const two = (px, model, x) => ({ mode: 'data', cols: 2, rows: (x || xs).map((v, i) => [v, ys[i]]), px, model: model || 'linear' });
  const H = await open(browser, BASE, C, { lang: 'en' });
  // SR01
  const P = /^Predicted y/, out = {};
  for (const [px, model, x] of [['7', 'linear'], ['0.5', 'linear'], ['3', 'linear'], ['5', 'linear'], ['1', 'linear'], ['7', 'quad'], ['3', 'quad'], ['5', 'linear', ['2.5', '3', '3.75', '4', '4.75']], ['3.5', 'linear', ['2.5', '3', '3.75', '4', '4.75']]]) {
    const r = await stats(H, two(px, model, x)), p = r.find(P);
    out[px + ' ' + model + (x ? ' (2.5 … 4.75)' : '')] = p ? [p.small, p.warn, p.value] : r.msg;
  }
  const says = (k, from, to) => { const v = out[k]; return Array.isArray(v) && v[1] && v[0].includes('outside the observed range') && v[0].includes(from) && v[0].includes(to) && /\d/.test(v[2]); };
  const quiet = (k) => { const v = out[k]; return Array.isArray(v) && v[0] === 'ŷ' && !v[1] && /\d/.test(v[2]); };
  check('SR01', '(I-05) x 1 … 5: at 7 and 0.5 "outside the observed range (x from 1 to 5)", at 3, 5 and 1 nothing; degree 2 the same; x 2.5 … 4.75 at 5: from 2.5 to 4.75',
    says('7 linear', '1', '5') && says('0.5 linear', '1', '5') && quiet('3 linear') && quiet('5 linear') && quiet('1 linear') && says('7 quad', '1', '5') && quiet('3 quad') && says('5 linear (2.5 … 4.75)', '2.5', '4.75') && quiet('3.5 linear (2.5 … 4.75)'), out);
  // SR02
  const words = {};
  for (const [lang, locale] of LANGS) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    const comma = ['de', 'es', 'fr', 'it', 'id', 'pt-BR'].includes(lang), d = (t) => (comma ? t.replace('.', ',') : t);
    const r = await stats(L, { mode: 'data', cols: 2, rows: ['2.5', '3', '3.75', '4', '4.75'].map((v, i) => [d(v), d(ys[i])]), px: d('7'), model: 'linear' });
    const p = r.rows.find((x) => x.small && x.small.startsWith('ŷ'));
    words[lang] = p ? [p.small, p.warn] : r.msg;
    await L.ctx.close();
  }
  check('SR02', '(I-05) the note in 9 other languages: not the English words, with the range in the number format (German 2,5 … 4,75)',
    Object.values(words).every((w) => Array.isArray(w) && w[1] && !/outside the observed range/.test(w[0]) && w[0].length > 6) && /2,5/.test(words.de[0]) && /4,75/.test(words.de[0]) && /2\.5/.test(words.ja[0]), words);
  // SR03
  const sameY = await stats(H, { mode: 'data', cols: 2, rows: xs.map((v) => [v, '0.1']), px: '3', model: 'linear' });
  const sameX = await stats(H, { mode: 'data', cols: 2, rows: ys.map((v) => ['0.1', v]), px: '3', model: 'linear' });
  const rr = sameY.find(/^Correlation coefficient/), r2 = sameY.find(/^Coefficient of determination/), line = sameY.find(/^Regression line/);
  check('SR03', '(I-05, R4-05) every y 0.1: y = 0.1, r and R² "—" with "Undefined: every y is the same"; every x 0.1: no line, the message names the x',
    !!rr && rr.value === '—' && /Undefined: every y is the same/.test(rr.small) && !!r2 && r2.value === '—' && !!line && /y = 0\.1$/.test(line.value.trim()) && !sameX.find(/^Regression line/) && /every x is the same/i.test(sameX.msg),
    { r: rr, r2, line: line && line.value, sameX: sameX.msg });
  // SR04: an exponential curve fitted on the logarithms of y, its R² on y itself below 0
  const ex = await stats(H, { mode: 'data', cols: 2, rows: [['1', '1'], ['2', '50'], ['3', '1'], ['4', '50'], ['5', '1'], ['6', '50']], px: '', model: 'exp' });
  const e2 = ex.find(/^Coefficient of determination/);
  check('SR04', '(I-05) a negative R² shown as it is, not 0', !!e2 && /^−0\.\d{4}$|^−\d/.test(e2.value.trim()), { r2: e2, msg: ex.msg });
  await H.ctx.close();
  check('SR--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
