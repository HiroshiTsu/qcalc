// QCalc 2.1.0 (fix/time-ampm-twelve, B-10 C2) The pictures before and after for ui-review/: the tool Times, hours worked from 午前12時 to
// 1:00, in three sizes (as the other records: 360 × 740, 320 × 640 dark, 640 × 900), on the page of the test server. Not a test.
// Usage: node tests/ui/shots-ampm12210.js <url> <before|after> [folder, default ui-review]
const path = require('path');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const [BASE, TAG, DIR = 'ui-review'] = process.argv.slice(2);
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE' };
(async () => {
  const browser = await chromium.launch(), C = counter();
  for (const [w, h, lang, dark] of [[360, 740, 'ja', false], [320, 640, 'de', true], [640, 900, 'en', false]]) {
    const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', w, h, dark });
    await H.tool('time');
    await H.fill({ mode: 'work', t1: '午前12時', t2: '1:00', brk: '0:00', wage: '' });
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const m = P.querySelector('.geo-msg:not(:empty)') || P.querySelector('.tool-out'); if (m) m.scrollIntoView({ block: 'center' }); });
    await sleep(700);
    const file = path.join(DIR, `ap-${TAG}-${w}-${lang}${dark ? '-dark' : ''}.png`);
    await H.page.screenshot({ path: file });
    const wide = await H.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(file, wide > 0 ? 'WIDER THAN THE SCREEN by ' + wide + ' px' : '');
    await H.ctx.close();
  }
  if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(2); });
