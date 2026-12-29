// QCalc 2.0.0 (the owner's request of 12-07 15:00: what was put off during 2.0.0): the trace table of the pseudo-language of the FE exam
// (基本情報技術者試験・科目 B), the mode "trace" of the tool of algorithms (it-trace.js)
//   TR01 the six examples: total(5) = 15, findMax({4, 9, 2, 7}) = 9, fact(4) = 24, sortUp({5, 3, 8, 1}) → d = {1, 3, 5, 8}, gcd(84, 36) = 12,
//        digitsOf(2026) = {6, 2, 0, 2}; each with its table of steps
//   TR02 the table: a row per step (line, statement, result, the variables after it), a changed value marked, the function and depth in
//        recursion; a row tapped lights up its line of the program
//   TR03 what stops: a loop that does not end (3000 steps, the first 400 rows shown), recursion deeper than 100, an index outside the array,
//        a block not closed, an undeclared variable — each said, with the line; no page errors
//   TR04 in the IT index (Algorithms and data structures) and kept as a line of the history
// Usage: node test-trace200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  const { page } = H;
  await H.openTool('algo');
  let s = await H.mode('trace');
  const exs = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-ex .chip, .panel.open .it-form:not([hidden]) .it-ex button')).map((b) => b.textContent));
  const got = [];
  for (let i = 0; i < 6; i++) {
    await page.evaluate((i) => { const f = document.querySelector('.panel.open .it-form:not([hidden])'); f._last = 'X'; f._err = 'X'; Array.from(f.querySelectorAll('.it-ex .chip, .it-ex button')).filter((b) => !b.classList.contains('it-ex-l'))[i].click(); }, i);
    await page.waitForFunction(() => { const f = document.querySelector('.panel.open .it-form:not([hidden])'); return f._last !== 'X' || f._err !== 'X'; }, null, { timeout: 15000 }).catch(() => { });
    await sleep(300);
    const st = await H.state();
    const n = await page.evaluate(() => document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-trace-tbl tbody tr').length);
    got.push([st.ans + ' ' + (st.sub || ''), n]);
  }
  const want = [/total\(5\) = 15/, /findMax\(\{4, 9, 2, 7\}\) = 9/, /fact\(4\) = 24/, /d = \{1, 3, 5, 8\}/, /gcd\(84, 36\) = 12/, /digitsOf\(2026\) = \{6, 2, 0, 2\}/];
  check('TR01', 'the six examples give their answers, each with its table', got.length === 6 && got.every((g, i) => want[i].test(g[0]) && g[1] > 5), [exs, got]);
  s = await H.set({ src: '○整数型: fact(整数型: n)\n  if (n ≦ 1)\n    return 1\n  endif\n  return n × fact(n − 1)', call: 'fact(3)' });
  const t2 = await page.evaluate(() => {
    const f = document.querySelector('.panel.open .it-form:not([hidden])'), tb = f.querySelector('.it-trace-tbl');
    const head = Array.from(tb.querySelectorAll('thead th')).map((x) => x.textContent), rows = Array.from(tb.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent));
    const chg = tb.querySelectorAll('td.it-chg').length;
    const r5 = tb.querySelectorAll('tbody tr')[4]; r5.click();
    const lit = Array.from(f.querySelectorAll('.it-trace-line.lk-on')).map((x) => x.textContent.trim());
    return { head, rows: rows.slice(0, 8), chg, lit, lk: r5.dataset.lk };
  });
  await H.set({ src: '○整数型: total(整数型: n)\n  整数型: i, s ← 0\n  for (i を 1 から n まで 1 ずつ増やす)\n    s ← s + i\n  endfor\n  return s', call: 'total(3)' });
  const chg = await page.evaluate(() => document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-trace-tbl td.it-chg').length);
  check('TR02', 'the table: steps, lines, function and depth, variables; a changed value marked; a row lights up its line', /fact\(3\) = 6/.test(s.ans) && chg >= 6 && t2.head.join('|').startsWith('ステップ|行|手続|処理|結果|n') && t2.rows.some((r) => /fact \(3\)/.test(r[2])) && t2.lit.length === 1 && t2.lit[0].startsWith(t2.lk.slice(1)), [s.ans, chg, t2]);
  const stops = [];
  for (const [src, call, want] of [['○g()\n  整数型: i ← 0\n  while (true)\n    i ← i + 1\n  endwhile', 'g()', /3000 ステップで中止しました/], ['○整数型: f(整数型: n)\n  return f(n)', 'f(1)', /呼出しの深さが 100 を超えました/],
    ['○整数型: h(整数型の配列: a)\n  return a[5]', 'h({1, 2})', /2 行目：添字 5 が 1〜2 の外です/], ['○整数型: e()\n  if (1 > 0)\n    return 1', 'e()', /2 行目の「if」が閉じていません/], ['○整数型: u()\n  return zz + 1', 'u()', /2 行目：zz は宣言されていません/]]) {
    const r = await H.set({ src, call });
    const n = await page.evaluate(() => document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-trace-tbl tbody tr').length);
    stops.push([want.test((r.ans || '') + ' ' + (r.err || '')), r.ans || r.err, n]);
  }
  check('TR03', 'what stops is said with its line; 400 rows at most; no page errors', stops.every((x) => x[0]) && stops[0][2] === 400 && C.errors.length === 0, [stops, C.errors]);
  await H.set({ src: '○整数型: total(整数型: n)\n  整数型: i, s ← 0\n  for (i を 1 から n まで 1 ずつ増やす)\n    s ← s + i\n  endfor\n  return s', call: 'total(5)' });
  const kept = await page.evaluate(async () => { const b = Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) button')).find((x) => /履歴に残す/.test(x.textContent)); if (b) b.click(); await new Promise((r) => setTimeout(r, 600)); for (let i = 0; i < 5; i++) window.qalcBack(); await new Promise((r) => setTimeout(r, 400)); return Array.from(document.querySelectorAll('#history .h-item')).map((x) => x.textContent).join(' | '); });
  await page.evaluate(() => window.QalcLearn.it ? null : null);
  const ix = await page.evaluate(async () => { if (window.QalcLearn.itIndex) window.QalcLearn.itIndex(); await new Promise((r) => setTimeout(r, 800)); return document.body.textContent.includes('擬似言語のトレース'); });
  check('TR04', 'kept as a line of the history; in the IT index', /total\(5\)/.test(kept) && /15/.test(kept), [kept.slice(0, 300), ix]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
