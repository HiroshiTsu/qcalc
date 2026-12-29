// 2.3.2: the trace of the pseudo-language (it-trace.js) reads the words that the questions of the FE exam published by IPA write (R4 sample, R5 to R8)
//   TI01  の商, の余り, が … と等しい / 等しくない / 以下 / 以上 / 未満 / より大きい / 未定義, {n個の …}, {m行n列の …}, の行数, の列数, の文字数, の i 文字目の文字, for (x に a の要素を順に代入する),
//         繰返し処理を終了する, with and without spaces between the words: the answers (until then each was refused: "the expression cannot be read")
//   TI02  … を出力する: what is printed is shown, in the answer and in a box of its own; the line kept in the history has it, and its call once
//   TI03  ÷ of two whole numbers that drops a fraction says so with its line; の商 and /* 実数として計算する */ do not
//   TI04  a variable may have the letters of such a word in its name (合計が, 値, 行, 以上)
//   TI05  the example of the divisors; in ten languages no text of it is cut or wider than a page of 320 px
//   TI--  no page errors
// The whole language against a second reading of it in Python: tests/it-review/shown/trace-gen.py. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-traceipa232.js   (tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
(async () => {
  const browser = await chromium.launch(), C = counter(), check = C.check, H = await open(browser, BASE, C, { lang: 'ja', pro: true }), page = H.page;
  await H.openTool('algo'); await H.mode('trace');
  const run = async (src, call) => { const r = await H.set({ src, call }); return (r.err || r.ans + ' ' + (r.sub || '')).replace(/\s+/g, ' ').trim(); };
  const notes = () => page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-note'), (x) => x.textContent).join(' | '));
  const bad = [];
  for (const [src, call, want] of [
    ['○整数型: mid(整数型: low, 整数型: high)\n  return (low ＋ high) ÷ 2 の商', 'mid(4, 9)', '= 6 '],
    ['○整数型: f(整数型: i, 整数型: j)\n  return i×2＋i÷jの余り×3', 'f(17, 5)', '= 40 '],
    ['○整数型: fib(整数型: n)\n  if (nが2以下)\n    return 1\n  endif\n  return fib(n － 1) ＋ fib(n － 2)', 'fib(10)', '= 55 '],
    ['○論理型: isPrime(整数型: n)\n  整数型: i\n  論理型: flag ← true\n  for (iを2からn－1まで1ずつ増やす)\n    if (n ÷ i の余り が 0 と等しい)\n      flag ← false\n      繰返し処理を終了する\n    endif\n  endfor\n  return flagが true と等しい', 'isPrime(91)', '= false '],
    ['○整数型の二次元配列: f(整数型: n)\n  整数型の二次元配列: m ← {n行(n＋1)列の 0}\n  m[1, 2] ← mの行数 × 10 ＋ mの列数\n  return m', 'f(2)', '= {{0, 23, 0}, {0, 0, 0}} '],
    ['○整数型の配列: f(整数型: n1, 整数型: n2)\n  整数型の配列: h ← {(n1 ＋ n2)個の 未定義の値}\n  h[1] ← −1\n  return h', 'f(1, 2)', '= {−1, 未定義, 未定義} '],
    ['○文字列型: rev(文字列型: s)\n  文字列型: r ← ""\n  整数型: i\n  for (i を sの文字数 から 1 まで 1 ずつ減らす)\n    r ← r ＋ sのi文字目の文字\n  endfor\n  return r', 'rev("あbc")', '= "cbあ" '],
    ['○整数型: f(整数型の配列: a)\n  整数型: s ← 0, x\n  for (xにaの要素を順に代入する)\n    if (x が 未定義でない and (xが10未満 and x が 0 より大きい or x が 100 以上))\n      s ← s ＋ x\n    endif\n  endfor\n  return s', 'f({3, 未定義の値, 10, 5, 0, 200})', '= 208 '],
    ['○f()\n  繰返し処理を終了する', 'f()', '2 行目：繰返しの外です']]) { const got = await run(src, call); if (!(got + ' ').includes(want)) bad.push([src.slice(0, 60), want, got]); }
  check('TI01', 'the words of the questions are read', !bad.length, bad);
  const out = await run('○show(整数型の配列: data)\n  整数型: y ← 1, z ← 2\n  dataの全要素の値を要素番号の順に空白区切りで出力する\n  yの値 と zの値 をこの順にコンマ区切りで出力する\n  "と" を出力する', 'show({2, 1, 3})');
  const box = await page.evaluate(() => (document.querySelector('.panel.open .it-form:not([hidden]) .it-trace-out') || {}).textContent);
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) button')).find((x) => /履歴に残す/.test(x.textContent)); if (b) b.click(); }); await sleep(900);
  const kept = await page.evaluate(() => (Array.from(document.querySelectorAll('#history .h-item')).pop() || {}).textContent || '');
  check('TI02', 'what is printed', /ステップで終了 \(.*出力: 2 1 3 1,2 と\)$/.test(out) && box === '2 1 3\n1,2\nと' && /出力: 2 1 3 1,2 と/.test(kept) && !/show\(\{2, 1, 3\}\): show/.test(kept), [out, box, kept.slice(0, 500)]);
  const d = []; for (const [body, want, said] of [['a ÷ b', '= 3 ', true], ['a ÷ b の商', '= 3 ', false], ['a ÷ b /* 実数として計算する */', '= 3.5 ', false], ['(a － 1) ÷ b', '= 3 ', false]]) { const g = await run('○実数型: f(整数型: a, 整数型: b)\n  return ' + body, 'f(7, 2)'), n = await notes(); if (!(g + ' ').includes(want) || /2 行目：整数どうしの ÷ で、小数を切り捨てました/.test(n) !== said) d.push([body, g, n]); }
  check('TI03', '÷ that drops a fraction says so', !d.length, d);
  const own = await run('○整数型: f(整数型: 合計が, 整数型: 値)\n  整数型: 行 ← 2, 以上 ← 3\n  整数型の二次元配列: a ← {{1, 2, 3}, {4, 5, 6}}\n  return 合計が × 100 + a[行, 以上] ＋ 値', 'f(7, 8)');
  check('TI04', 'names with the letters of the words', /= 714 /.test(own + ' '), own);
  const wide = [];
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id']) {
    const L = await open(browser, BASE, C, { lang, pro: true, w: 320, h: 640 }); await L.openTool('algo'); await L.mode('trace');
    const r = await L.page.evaluate(async () => { const F = document.querySelector('.panel.open .it-form:not([hidden])'), e = Array.from(F.querySelectorAll('.it-ex .chip, .it-ex button')).filter((b) => !b.classList.contains('it-ex-l')); F._last = 'X'; e[e.length - 1].click(); for (let i = 0; i < 100 && F._last === 'X'; i++) await new Promise((x) => setTimeout(x, 50)); await new Promise((x) => setTimeout(x, 200));
      const w = innerWidth, over = Array.from(F.querySelectorAll('.form-hint, .it-note, .it-ans, .it-ex .chip, .it-trace-out')).filter((x) => x.offsetParent && !x.closest('.it-ex') && x.getBoundingClientRect().right > w + 1).map((x) => x.className); return { name: e[e.length - 1].textContent, out: (F.querySelector('.it-trace-out') || {}).textContent, over, page: document.documentElement.scrollWidth - w }; });
    if (r.out !== '1\n2\n3\n4\n6\n12' || r.over.length || r.page > 0 || (lang !== 'en' && r.name === 'Divisors, printed')) wide.push([lang, r]);
    await L.ctx.close();
  }
  check('TI05', 'the example in ten languages at 320 px', !wide.length, wide);
  check('TI--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
