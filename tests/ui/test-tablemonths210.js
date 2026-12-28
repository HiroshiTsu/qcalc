// QCalc 2.1.0 (feature/table-months; ChatGPT's fifth review of 12-13, J5-04, adopted by D-038: the screen only) The tables year by year
// (savings, and the compound growth of the yield tool): a last row that is not a whole year says the time it ends at, not the next
// year, and its amounts are those of the answer; the CSV keeps the number of the year.
//   TM01 (J5-04) savings 10,000 a month at 3 % for 0.5, 1, 1.5 and 2 years: the last row "6か月", "1", "1年6か月（18か月）", "2"; the rows 1,
//        1, 2, 2; the last row's amount the answer's "最後の額"
//   TM02 (J5-04) the compound growth of the yield tool for 1.5 years: the same label, the same amounts
//   TM03 (J5-04) the CSV (all the digits) of the savings for 1.5 years: its last row still the year 2 (the columns as before)
//   TM04 (J5-04) English "1 y 6 m (18 months)", German "1 J. 6 M. (18 Monate)" (320 px, dark: the page not wider than the screen)
//   TM05 (J5-04) 360 px in Japanese, English and German: the table is not wider than its box (the amounts stay on the screen); in English
//        and German the long label breaks before its "(…)" (two lines); the text of the cell unchanged. (Japanese fits in one line once
//        the "(…)" is smaller: the wrap is only the means, so one line is fine there)
//   TM--  no page errors
// Usage: node tests/ui/test-tablemonths210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const table = (H) => H.page.evaluate(async () => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), d = P.querySelector('.tool-table details');
    if (d && !d.open) { d.open = true; await new Promise((r) => setTimeout(r, 300)); }
    return Array.from(P.querySelectorAll('.tool-table tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent));
  });
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await H.tool('savings');
  const sv = {};
  for (const y of ['0.5', '1', '1.5', '2']) {
    const r = await H.fill({ monthly: '10000', rate: '3', years: y, start: '' });
    const t = await table(H), last = t[t.length - 1] || [], end = (r.rows.find((q) => /最後の額/.test(q.name)) || {}).value || '';
    sv[y] = { label: last[0], n: t.length, amount: last[3], end };
  }
  const same = (o) => o.amount && o.end.replace(/円$/, '') === o.amount;
  check('TM01', '(J5-04) savings for 0.5, 1, 1.5, 2 years: the last row 6か月, 1, 1年6か月（18か月）, 2; rows 1, 1, 2, 2; its amount the answer',
    sv['0.5'].label === '6か月' && sv['1'].label === '1' && sv['1.5'].label === '1年6か月（18か月）' && sv['2'].label === '2' && [sv['0.5'].n, sv['1'].n, sv['1.5'].n, sv['2'].n].join() === '1,1,2,2' && Object.values(sv).every(same), sv);
  // TM03: the CSV of 1.5 years (QCalc Pro: ?pro=all)
  await H.fill({ monthly: '10000', rate: '3', years: '1.5', start: '' });
  const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 15000 }), H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('button')).find((b) => /^(Save as CSV|CSV で保存)/.test(b.textContent)).click(); })]);
  const parts = [];
  for await (const ch of await dl.createReadStream()) parts.push(ch);
  const csv = Buffer.concat(parts).toString('utf8').replace(/^﻿/, '').trim().split(/\r?\n/).map((l) => l.split(',').map((c) => c.replace(/^"|"$/g, '')));
  await H.tool('yield');
  const g = await H.fill({ mode: 'grow', start: '1000000', monthly: '30000', rate: '5', years: '1.5', comp: 'year' });
  const gt = await table(H), gl = gt[gt.length - 1] || [], gend = (g.rows.find((q) => /最後の額/.test(q.name)) || {}).value || '';
  check('TM02', '(J5-04) the compound growth for 1.5 years: the last row 1年6か月（18か月）, its amount the answer', gl[0] === '1年6か月（18か月）' && gt.length === 2 && gend.replace(/円$/, '') === gl[3], { last: gl, end: gend });
  check('TM03', '(J5-04) the CSV of the savings for 1.5 years: the last row still the year 2', csv.length === 3 && csv[2][0] === '2', csv);
  await H.ctx.close();
  // TM04
  const words = {};
  for (const [lang, locale, w, dark] of [['en', 'en-US', 360, false], ['de', 'de-DE', 320, true]]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', w, h: 640, dark });
    await L.tool('savings');
    await L.fill({ monthly: '10000', rate: '3', years: lang === 'de' ? '1,5' : '1.5', start: '' });
    const t = await table(L);
    words[lang] = { label: (t[t.length - 1] || [])[0], wider: await L.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) };
    await L.ctx.close();
  }
  check('TM04', '(J5-04) English "1 y 6 m (18 months)", German "1 J. 6 M. (18 Monate)"; the page not wider than the screen', words.en.label === '1 y 6 m (18 months)' && words.de.label === '1 J. 6 M. (18 Monate)' && words.en.wider <= 0 && words.de.wider <= 0, words);
  // TM05
  const fit = {};
  for (const [lang, locale, y] of [['ja', 'ja-JP', '1.5'], ['en', 'en-US', '1.5'], ['de', 'de-DE', '1,5']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', w: 360, h: 740 });
    await L.tool('savings');
    await L.fill({ monthly: '10000', rate: '3', years: y, start: '' });
    fit[lang] = await L.page.evaluate(() => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop(), wr = P.querySelector('.tool-table .tbl-wrap'), tr = Array.from(wr.querySelectorAll('tbody tr')), c = tr[tr.length - 1].cells[0];
      return { over: wr.scrollWidth - wr.clientWidth, lines: Math.round(c.getBoundingClientRect().height / tr[0].getBoundingClientRect().height * 10) / 10, text: c.textContent };
    });
    await L.ctx.close();
  }
  check('TM05', '(J5-04) 360 px ja, en, de: the table not wider than its box, en and de in two lines, the text unchanged',
    Object.values(fit).every((f) => f.over <= 0) && fit.en.lines >= 1.4 && fit.de.lines >= 1.4 && fit.ja.text === '1年6か月（18か月）' && fit.en.text === '1 y 6 m (18 months)' && fit.de.text === '1 J. 6 M. (18 Monate)', fit);
  check('TM--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
