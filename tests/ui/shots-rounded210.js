// QCalc 2.1.0 (feature/rounded-values, B-10 I-04) The pictures before and after for ui-review/: each scene in three sizes (as the other
// records: 360 × 740, 320 × 640 dark, 640 × 900), on the page of the test server. Not a test.
//   rv-tiny   (I-04 a)  the percentages: 1 of 10,000,000 (ja, de, en): "0 %" before, "0.00001 %" after
//   rv-sheet  (I-04 b)  the percentages: 1 of 3, the answer tapped: its sheet (ja, de, en): the value before rounding and the two copies
// Usage: node tests/ui/shots-rounded210.js <url> <before|after> <scene,…> [folder, default ui-review]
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
const SCENE = {
  'rv-tiny': { langs: ['ja', 'de', 'en'], run: async (H) => { await H.tool('percent'); await H.fill({ mode: 'of', a: '1', b: '10000000' }); await show(H, '.tool-out'); } },
  'rv-sheet': { langs: ['ja', 'de', 'en'], run: async (H) => {
    await H.tool('percent'); await H.fill({ mode: 'of', a: '1', b: '3' }); await show(H, '.tool-out');
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); P.querySelector('.tool-out .geo-row').click(); });
    await sleep(500);
  } }
};
(async () => {
  const browser = await chromium.launch(), C = counter();
  for (const name of SCENES.split(',')) {
    const sc = SCENE[name];
    if (!sc) throw new Error('no scene ' + name);
    for (const [w, h, lang, dark] of SIZES(sc.langs)) {
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', w, h, dark });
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
})().catch((e) => { console.error(e); process.exitCode = 2; });
