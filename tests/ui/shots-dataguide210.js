// QCalc 2.1.0 (feature/data-guide, B-10 J6-04: ChatGPT's sixth review of 12-14) The pictures before and after for ui-review/: each scene
// in three sizes (as the other records: 360 × 740, 320 × 640 dark, 640 × 900), on the page of the test server. Not a test.
//   dg-data  the section Data of Settings (More settings): after, what the JSON file and the CSV file are for
//   dg-hist  the menu of the history (🕘): after, what a CSV file is for
//   dg-tools a history file with 2 lines of tools read into a history of 1 line: after, the sheet says their tools open empty
// Usage: node tests/ui/shots-dataguide210.js <url> <before|after> <scene,…> [folder, default ui-review]
const path = require('path');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const [BASE, TAG, SCENES, DIR = 'ui-review'] = process.argv.slice(2);
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE' };
const SIZES = (langs) => [[360, 740, langs[0], false], [320, 640, langs[1], true], [640, 900, langs[2], false]];
const T0 = new Date(2026, 11, 13, 9, 15, 0).getTime();
const LINE = { n: 1, expr: '3 + 4', result: '7', base: 10, angle: 'rad', msgs: [], t: T0 };
const TOOLS = '﻿"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"\r\n'
  + ['"2026-12-14 09:12","⒉ 10 → base 2","1010","","","",1,"numrep","",""', '"2026-12-14 09:13","⒉ 255 → base 16","FF","","","",2,"numrep","",""'].join('\r\n') + '\r\n';
const SCENE = {
  'dg-data': { langs: ['ja', 'de', 'en'], run: async (H) => {
    await H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      document.getElementById('btn-menu').click(); await wait(400);
      Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙').click(); await wait(900);
      const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; await wait(300);
      document.querySelector('.panel.open .backup-in-row').scrollIntoView({ block: 'center' });
    });
  } },
  'dg-hist': { langs: ['ja', 'de', 'en'], store: () => ({ history: [LINE], histno: 1 }), run: async (H) => { await H.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(600); } },
  'dg-tools': { langs: ['ja', 'de', 'en'], store: () => ({ history: [LINE], histno: 1 }), run: async (H) => {
    const [fc] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 20000 }), H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).filter((x) => /CSV/.test(x.textContent))[1].click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(TOOLS, 'utf8') });
    await sleep(1200);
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
