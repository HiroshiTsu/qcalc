// QCalc 2.1.0 (fix/stats-table-format, fix/csv-kept-values, fix/price-shown-value; ChatGPT's sixth review of 12-14) The pictures before
// and after for ui-review/: each scene in three sizes (as the other records: 360 × 740, 320 × 640 dark, 640 × 900), on the page of the
// test server. Not a test.
//   sf-ask   (R6-01)        an old table of the statistics (kept without its number format), "1,234" and 1 (1.234 and 1 with a decimal
//                           comma): after, the question how "1,234" is read, once
//   cv-old   (R6-03)        a history file written before 2.1 read into an empty history: after, the sheet saying what it cannot give
//                           back, before it is read
//   ps-menu  (R6-06, J6-02) 1,499 yen with tax 10 %, rounded down, the price shown with 2 significant digits, kept: the menu of its line
//                           (after: what is shown, what the next calculations use, how it was rounded)
// Usage: node tests/ui/shots-review6-210.js <url> <before|after> <scene,…> [folder, default ui-review]
const path = require('path');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const [BASE, TAG, SCENES, DIR = 'ui-review'] = process.argv.slice(2);
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE' };
const SIZES = (langs) => [[360, 740, langs[0], false], [320, 640, langs[1], true], [640, 900, langs[2], false]];
const show = (H, sel) => H.page.evaluate((sel) => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop() || document;
  const e = P.querySelector(sel);
  if (e) e.scrollIntoView({ block: 'center' });
  return !!e;
}, sel);
const OLD_CSV = '﻿"Date","Expression","Result","Number","★","Memo","#","Tool"\r\n'
  + ['"2026-12-13 09:15","7","7",7,"","",1,""', '"2026-12-13 09:16","100 / 3","33.3",33.3,"","",2,""', '"2026-12-13 09:17","#2 × 3","99.9",99.9,"","",3,""'].join('\r\n') + '\r\n';
const SCENE = {
  'sf-ask': { langs: ['ja', 'de', 'en'], store: (lang) => ({ stats: { mode: 'data', cols: 1, rows: [[lang === 'de' ? '1.234' : '1,234', ''], ['1', '']] } }),
    run: async (H) => { await H.tool('stats'); await sleep(600); if (!(await show(H, '.stat-ask:not([hidden])'))) await show(H, '.stat-grid, table'); } },
  'cv-old': { langs: ['ja', 'de', 'en'], run: async (H) => {
    const [fc] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 20000 }), H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      const l = Array.from(document.querySelectorAll('#sheet.open button'));
      l.filter((x) => /CSV/.test(x.textContent))[1].click(); // (Export, then Read: the two rows of a CSV file)
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(OLD_CSV, 'utf8') });
    await sleep(1200);
  } },
  'ps-menu': { langs: ['ja', 'de', 'en'], store: () => ({ 'digits.price': { m: 'sig', n: 2, zeros: false } }), run: async (H) => {
    await H.tool('price'); await H.fill({ dir: 'add', price: '1499', tax: '10', round: 'down' });
    await H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      P.querySelector('.tool-acts button').click(); await wait(500);
      for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
      const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1];
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click();
    });
    await sleep(600);
  } }
};
(async () => {
  const browser = await chromium.launch(), C = counter();
  for (const name of SCENES.split(',')) {
    const sc = SCENE[name];
    if (!sc) throw new Error('no scene ' + name);
    for (const [w, h, lang, dark] of SIZES(sc.langs)) {
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', w, h, dark, store: sc.store ? sc.store(lang) : {} });
      await sc.run(H);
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
})().catch((e) => { console.error(e); process.exit(2); });
