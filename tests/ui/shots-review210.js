// QCalc 2.1.0 (fix/date-tool, fix/lang-input, fix/loan-tiny, fix/stats-tolerance) The pictures before and after for ui-review/: each
// scene in three sizes (as the other records: 360 × 740, 320 × 640 dark, 640 × 900), on the page of the test server. Not a test.
//   uh-keep   (R5-12)  the unit price of 100 for 3 kept in the history, then #1 × 3 (ja, de, en)
//   ud-diff   (J5-02)  the unit price: 2,000 and 2,001 for 1 piece each (ja, de, en)
//   pf-fee    (R5-08)  the profit and loss: 100 → 120, 1 share, a fee when selling of 110 % (ja, de, en)
//   se-exact  (J5-01)  the split: 10,000 for 3 in steps of 100, the exact shares (ja, de, en)
//   if-count  (J5-05)  the split: 3,000 for "3割" people, a % in a box of a count (ja, de, en)
//   dt-range  (A09)    the date tool: 100,000,000 days after 2026-12-13 (ja, de, en)
//   dt-today  (R4-10)  the date tool: the chip "today" in the date box (fr, it, pt-BR: the languages where it was refused)
//   li-ref    (A04)    the calculator: 7 =, then max(#1;2) = (de, fr with the comma, es)
//   lo-tiny   (A08)    the loan: 1,200,000 for a year at 10⁻¹² % (ja, de, en)
//   st-hist   (R4-14)  the statistics: 0, 0.9999999999, 1, 2 as a histogram of width 1 (ja, de, en)
//   st-box    (R4-14)  the statistics: six 0 and 10⁻¹³ as a box plot (ja, de, en)
//   sr-range  (I-05)   the statistics: x 1 … 5, the prediction at x = 7 (outside the observed range) (ja, de, en)
//   st-line   (N2-01)  the statistics: a line on times (x 1.7 × 10⁹ + …, y with 10 decimals), the prediction (ja, de, en)
//   mg-line   (R5-01)  the margin tool: the cash 29, bought 1 at 100, now 100, the line 29 % (ja, de, en)
//   lo-note   (J5-06)  the loan: 1,000 at 0 % for a year, its table and the line under it (ja, de, en)
//   tm-last   (J5-04)  savings: 10,000 a month at 3 % for 1.5 years, the table year by year (ja, de, en)
//   at-price  (R5-02)  the average cost tool: 1 at 100, 3 more, the target 90: the price to buy at (ja, de, en)
// Usage: node tests/ui/shots-review210.js <url> <before|after> <scene,…> [folder, default ui-review]
const path = require('path');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const [BASE, TAG, SCENES, DIR = 'ui-review'] = process.argv.slice(2);
const COMMA = ['de', 'es', 'fr', 'it', 'id', 'pt-BR'];
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', id: 'id-ID', 'pt-BR': 'pt-BR', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const SIZES = (langs) => [[360, 740, langs[0], false], [320, 640, langs[1], true], [640, 900, langs[2], false]];
// (the values of the table as typed in the language: 1700000002,5 in German, where the point groups the digits)
const stats = async (H, st, d) => {
  st = Object.assign({}, st, { rows: st.rows.map((r) => r.map(d)) }, st.px ? { px: d(st.px) } : {}, st.bw ? { bw: d(st.bw) } : {});
  await H.page.evaluate((st) => localStorage.setItem('qalc.stats', JSON.stringify(st)), st);
  await H.page.reload();
  await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await H.tool('stats');
  await sleep(1800);
};
// the element to show: scrolled to the middle of the screen
const show = (H, sel, re) => H.page.evaluate(([sel, re]) => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop() || document;
  const e = Array.from(P.querySelectorAll(sel)).find((x) => !re || new RegExp(re).test(x.textContent));
  if (e) e.scrollIntoView({ block: 'center' });
  return !!e;
}, [sel, re]);
const SCENE = {
  'uh-keep': { langs: ['ja', 'de', 'en'], run: async (H) => {
    await H.tool('unitprice'); await H.fill({ p1: '100', q1: '3', p2: '200', q2: '7' });
    await H.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      P.querySelectorAll('.tool-out .geo-row')[1].click(); await wait(500); document.querySelectorAll('#sheet button')[1].click(); });
    await sleep(600); await H.calc('#1×3'); } },
  'ud-diff': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('unitprice'); await H.fill({ p1: '2000', q1: '1', p2: '2001', q2: '1' }); await sleep(800); await show(H, '.tool-out'); } },
  'pf-fee': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('pnl'); await H.fill({ buy: '100', sell: '120', n: '1', feeBuy: '', feeSell: '110%', account: 'taxed', tax: '0' }); await show(H, '.geo-msg, .tool-out'); } },
  'se-exact': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('split'); await H.fill({ total: '10000', n: '3' }); await show(H, '.tool-out'); } },
  'if-count': { langs: ['ja', 'de', 'en'], run: async (H, d, lang) => { await H.tool('split'); await H.fill({ total: '3000', n: lang === 'ja' ? '3割' : '30%' }); await show(H, '.geo-msg, .tool-out'); } },
  'dt-range': { langs: ['ja', 'de', 'en'], run: async (H, d) => { await H.tool('date'); await H.fill({ mode: 'after', d1: '2026-12-13', n: '100000000' }); await show(H, '.geo-msg, .tool-out'); } },
  'dt-today': { langs: ['fr', 'it', 'pt-BR'], run: async (H) => { await H.tool('date'); await H.fill({ mode: 'after', n: '0' }); await H.chip('d1', 0); await show(H, '.geo-msg, .tool-out'); } },
  'li-ref': { langs: ['de', 'fr', 'es'], run: async (H) => { await H.calc('7'); await H.calc('max(#1;2)'); await sleep(500); } },
  'lo-tiny': { langs: ['ja', 'de', 'en'], run: async (H, d) => { await H.tool('loan'); await H.fill({ method: 'equal', amount: '1200000', rate: d('0.000000000001'), years: '1' }); await show(H, '.tool-out'); } },
  'mg-line': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('margin'); await H.fill({ cash: '29', coll: '', side: 'long', entry: '100', n: '1', now: '100', cost: '', th: '29' }); await show(H, '.tool-out'); } },
  'lo-note': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('loan'); await H.fill({ method: 'equal', amount: '1000', rate: '0', years: '1' }); await sleep(400); await show(H, '.tool-tbl-btns, .tool-table'); } },
  'tm-last': { langs: ['ja', 'de', 'en'], run: async (H, d) => { await H.tool('savings'); await H.fill({ monthly: '10000', rate: '3', years: d('1.5'), start: '' }); await sleep(400); await show(H, '.tool-table'); } },
  'at-price': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('avgcost'); await H.fill({ mode: 'target', n0: '1', a0: '100', goal: '90', find: 'p', x: '3' }); await show(H, '.tool-out'); } },
  'st-hist': { langs: ['ja', 'de', 'en'], run: async (H, d) => { await stats(H, { mode: 'data', cols: 1, rows: [['0'], ['0.9999999999'], ['1'], ['2']], chart: 'hist', bw: '1' }, d); await show(H, 'canvas.st-chart'); } },
  'st-box': { langs: ['ja', 'de', 'en'], run: async (H, d) => { await stats(H, { mode: 'data', cols: 1, rows: [['0'], ['0'], ['0'], ['0'], ['0'], ['0'], ['1e-13']], chart: 'box' }, d); await show(H, 'canvas.st-chart'); } },
  'sr-range': { langs: ['ja', 'de', 'en'], run: async (H, d) => {
    await stats(H, { mode: 'data', cols: 2, rows: [['1', '2.1'], ['2', '3.9'], ['3', '6.2'], ['4', '7.8'], ['5', '10.1']], px: '7', model: 'linear' }, d);
    await show(H, '.geo-row', 'Predicted|予測|Vorhergesagt|vorhergesagt');
  } },
  'st-line': { langs: ['ja', 'de', 'en'], run: async (H, d) => {
    const ys = ['-0.6479779994', '-0.0162709999', '0.8191140009', '-0.4714099998', '-0.4650859994', '-0.5774569999'], xs = ['1700000001', '1700000002', '1700000002.5', '1700000004', '1700000004.5', '1700000005.5'];
    await stats(H, { mode: 'data', cols: 2, rows: xs.map((x, i) => [x, ys[i]]), px: '1700000006.5', model: 'linear' }, d);
    await show(H, '.geo-row', 'Predicted|予測|Vorhergesagt|vorhergesagt');
  } },
};
(async () => {
  const browser = await chromium.launch(), C = counter();
  for (const name of SCENES.split(',')) {
    const sc = SCENE[name];
    if (!sc) throw new Error('no scene ' + name);
    for (const [w, h, lang, dark] of SIZES(sc.langs)) {
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', w, h, dark });
      const d = (t) => (COMMA.includes(lang) ? t.replace('.', ',') : t);
      await sc.run(H, d, lang);
      await sleep(700);
      const file = path.join(DIR, `${name}-${TAG}-${w}-${lang}${dark ? '-dark' : ''}.png`);
      await H.page.screenshot({ path: file });
      const wide = await H.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      console.log(file, wide > 0 ? 'WIDER THAN THE SCREEN by ' + wide + ' px' : '');
      await H.ctx.close();
    }
  }
  if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
  await browser.close();
})().catch((e) => { console.error(e); process.exitCode = 2; });
