// QCalc 2.1.0 (fix/money-tables; ChatGPT's fifth review of 12-13, R5-05, R5-06, J5-06) The tables of the money tools: the loan's last
// balance 0 at any rate and term, the CSV with "All the digits" (the setting of a new phone) has all the digits of the loan, savings
// and growth tables, and under the loan's table the payments as shown are added up against the total worked out.
//   MT01 (R5-05) equal payments, 1,000,000 at 10 … 90 % for 10 … 100 years (90 loans): the last row's balance 0, the balances never go
//        up, payment = principal + interest in each row within 1 unit of the last digit shown, the principal shown at most 1 unit per
//        row from the balance shown going down (34 of 90 ended above 0; 50 % for 100 years with 1,000,000 left)
//   MT02 (R5-05) equal principal, 3 loans: the last balance 0; and 30,000,000 at 1 % for 35 years: 84,686 a month and 0 at the end, as
//        before (in Japanese: yen, whole units, as the review's figures)
//   MT03 (R5-06) "Save as CSV" with all the digits: 1,000 at 0 % for a year 83.3333333333333 a month, the column within 10⁻⁸ of 1,000
//        (it was 83 and 996); the savings and the growth tables with their decimals (it was as shown)
//   MT04 (J5-06) under the loan's table: 1,000 yen at 0 % for a year "996 … 1,000 … 4 apart"; 1,200 (100 a month) "1,200, the total
//        worked out"; in German with euros (2 decimals): 999,96 against 1.000,00, 0,04 apart
//   MT--  no page errors
// Usage: node tests/ui/test-moneytables210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const num = (t) => Number(String(t || '').replace(/[^\d.−-]/g, '').replace('−', '-'));
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' }); // (yen: whole units, as the review)
  // the whole table (its "All n rows" opened) and the line under it
  const table = async () => H.page.evaluate(async () => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), d = P.querySelector('.tool-table details');
    if (d && !d.open) { d.open = true; await new Promise((r) => setTimeout(r, 300)); }
    return { rows: Array.from(P.querySelectorAll('.tool-table tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)), note: (P.querySelector('.tool-tbl-note') || {}).textContent || '' };
  });
  await H.tool('loan');
  const loan = async (amount, rate, years, method) => { const r = await H.fill({ method: method || 'equal', amount, rate, years }); await sleep(300); return Object.assign(await table(), { out: r.rows, msg: r.msg }); };
  // MT01
  const bad1 = [];
  for (const rate of [10, 20, 30, 40, 50, 60, 70, 80, 90]) for (const years of [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) {
    const t = await loan('1000000', String(rate), String(years)), R = t.rows;
    const last = R[R.length - 1] || [];
    let why = R.length !== years * 12 ? 'rows ' + R.length : num(last[4]) !== 0 ? 'last ' + last[4] : '';
    for (let k = 0; k < R.length && !why; k++) {
      const [, pay, pr, it, left] = R[k].map(num);
      if (Math.abs(pay - pr - it) > 1.5) why = 'row ' + (k + 1) + ': ' + R[k].join(' ');
      else if (k && left > num(R[k - 1][4])) why = 'up at ' + (k + 1);
      else if (k && Math.abs(num(R[k - 1][4]) - left - pr) > 1.5) why = 'principal ' + (k + 1) + ': ' + R[k - 1][4] + ' → ' + R[k].join(' ');
    }
    if (why) bad1.push([rate, years, why]);
    if (bad1.length > 8) break;
  }
  check('MT01', '(R5-05) equal payments, 90 loans of 1,000,000 (10 … 90 %, 10 … 100 years): last balance 0, never up, rows that add up', !bad1.length, { bad: bad1.slice(0, 6), nbad: bad1.length });
  // MT02
  const p2 = [];
  for (const [a, r, y] of [['1000000', '50', '100'], ['2000000', '3', '5'], ['123456', '7.5', '33']]) { const t = await loan(a, r, y, 'principal'); p2.push([a, r, y, (t.rows[t.rows.length - 1] || [])[4], t.rows.length]); }
  const ex = await loan('30000000', '1', '35');
  check('MT02', '(R5-05) equal principal: last balance 0 (3 loans); 30,000,000 at 1 % for 35 years: 84,686 a month, 0 at the end',
    p2.every((q) => num(q[3]) === 0 && q[4] === Number(q[2]) * 12) && /^84,686/.test((ex.out[0] || {}).value || '') && num(ex.rows[ex.rows.length - 1][4]) === 0, { p2, ex: [(ex.out[0] || {}).value, ex.rows[ex.rows.length - 1]] });
  // MT03: the CSV files (QCalc Pro: ?pro=all)
  const csv = async () => {
    const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 15000 }), H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('button')).find((b) => /^(Save as CSV|CSV で保存)/.test(b.textContent)).click(); })]);
    const s = await dl.createReadStream(), parts = [];
    for await (const ch of s) parts.push(ch);
    return Buffer.concat(parts).toString('utf8').replace(/^﻿/, '').trim().split(/\r?\n/).map((l) => l.split(',').map((c) => c.replace(/^"|"$/g, '')));
  };
  await loan('1000', '0', '1');
  const c1 = await csv(), pays = c1.slice(1).map((r) => Number(r[1])), sum = pays.reduce((a, b) => a + b, 0);
  await H.tool('savings');
  await H.fill({ monthly: '1000', rate: '3', years: '2', start: '' });
  const c2 = await csv();
  await H.tool('yield');
  await H.fill({ mode: 'grow', start: '1000000', monthly: '30000', rate: '5', years: '2', comp: 'year' });
  const c3 = await csv();
  const decimals = (rows) => rows.slice(1).some((r) => r.slice(1).some((c) => /\.\d{3,}/.test(c)));
  check('MT03', '(R5-06) CSV with all the digits: the loan 83.3333333333333 a month and 1,000 within 10⁻⁸; the savings and growth tables with their decimals',
    c1[1][1] === '83.3333333333333' && Math.abs(sum - 1000) < 1e-8 && decimals(c2) && decimals(c3), { loan: c1.slice(0, 3), sum, savings: c2.slice(0, 3), growth: c3.slice(0, 3) });
  // MT04
  await H.tool('loan');
  const n1 = await loan('1000', '0', '1'), n2 = await loan('1200', '0', '1');
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'auto' });
  await G.tool('loan');
  await G.fill({ method: 'equal', amount: '1000', rate: '0', years: '1' });
  await sleep(300);
  const gn = await G.page.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.tool-tbl-note') || {}).textContent || '');
  await G.ctx.close();
  check('MT04', '(J5-06) under the loan\'s table (yen): 996 against 1,000, 4 apart; 1,200: the same as worked out; German (euros): 999,96 against 1.000,00, 0,04',
    /足すと 996円/.test(n1.note) && /1,000円/.test(n1.note) && /差 4円/.test(n1.note) && /足すと 1,200円（計算上の合計と同じ）/.test(n2.note) && /999,96/.test(gn) && /1\.000,00/.test(gn) && /0,04/.test(gn) && !/add up/.test(gn),
    { n1: n1.note, n2: n2.note, de: gn });
  await H.ctx.close();
  check('MT--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
