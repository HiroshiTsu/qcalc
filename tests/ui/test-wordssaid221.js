// QCalc 2.2.1 (NG-104, D-145): a word that is no name (sixteen, cost) is still worked out, and after = it is said once how it was read.
//   WD01 2 sixteen, 3 light + 2 light, cost, length: the answer, and one notice with the reading (each word once)
//   WD02 kWh, sinx, 2 hours, xy, hundred, cost where cost = 3: no such notice
//        ((2.2.2, D-147) and a capital K for the prefix k: 2 Kg + 3 Kg, 3 Khz, 2 lb to Kg; not 5 K·g, 300 K, 100 KHR)
//   WD03 while typing nothing is said (the reading line shows it), and the notice goes with the next expression
//   WD04 the notice in every language, with the letters in it
//   WD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-wordssaid221.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('WD');
(async () => {
  const browser = await chromium.launch();
  try {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const page0 = async (settings, lang) => (await open(browser, BASE, C, { lang: lang || 'en', settings: Object.assign({ angle: 'rad', natural: false }, settings) })).page;
    const shown = (page) => page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), msg: document.getElementById('msg').textContent.replace(/\s+/g, ' ').trim() }));
    const type = async (page, v) => { await page.fill('#expr', ''); await page.fill('#expr', v); await wait(900); return shown(page); };
    const enter = async (page) => { await page.focus('#expr'); await page.keyboard.press('Enter'); await wait(1300); for (let i = 0; i < 100 && await page.evaluate(() => /\d s |\d 秒|\d 초/.test(document.getElementById('preview').textContent) && !document.getElementById('preview').textContent.includes('=') && !/[≈]/.test(document.getElementById('preview').textContent)); i++) await wait(100); return shown(page); }; // (the first answer of a page reads the lists of names: 2 s on a slow PC)
    const page = await page0({}), a = [], b = [], c = [];
    for (const [t, word, read] of [['2 sixteen', 'sixteen', 's × i × x × t × e × e × n'], ['3 light + 2 light', 'light', 'li × g × ht'], ['cost', 'cost', 'cos(t)'], ['2 length', 'length', 'len(gth)'],
      ['2 Kg + 3 Kg', 'Kg', 'kg'], ['3 Khz', 'Khz', 'kHz'], ['2 lb to Kg', 'Kg', 'kg'], ['4 KΩ', 'KΩ', 'kΩ'], ['100 kmh to m/s', 'kmh', 'km/h']]) {
      const p = await type(page, t), e = await enter(page), n = e.msg.split('"' + word + '" was read as ' + read).length - 1;
      if (!e.pv || n !== 1) a.push([t, e]);
      if (/was read as/.test(p.msg)) c.push([t, p]);
    }
    C.check('WD01', 'the answer, and once how the word was read', !a.length, a);
    for (const t of ['2 kWh', 'sinx', '2 hours', '3xy', '2 hundred', 'cost where cost = 3', '12 + 5', '5 K·g', '300 K', '100 KHR']) { await type(page, t); const e = await enter(page); if (/was read as/.test(e.msg)) b.push([t, e]); }
    C.check('WD02', 'nothing is said of units, functions, letters and given names', !b.length, b);
    C.check('WD03', 'nothing is said while typing', !c.length, c);
    const d = [];
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'ko', 'zh-TW', 'id']) {
      const q = await page0({}, lang); await type(q, '2 sixteen'); const e = await enter(q);
      if (!e.msg.includes('sixteen') || !e.msg.includes('s × i × x × t × e × e × n') || (lang !== 'en' && /was read as/.test(e.msg))) d.push([lang, e]);
      await type(q, '5 Kg'); const k = await enter(q); if (!/Kg.*kg/.test(k.msg)) d.push([lang, k]);
      await q.close();
    }
    C.check('WD04', 'in the ten languages', !d.length, d);
  } catch (e) { C.check('WD..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('WD--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
