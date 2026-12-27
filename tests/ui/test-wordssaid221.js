// The words of an expression on the page (2.2.1, NG-104, D-145; since 2.3.1 D-183, D-184): what a word was read as is said once after =, and a word that is not known is named instead of worked out.
//   WD01 5 gm, 3 HP, 10 mps, 100 kmh, 2 Kg + 3 Kg, 2 lb to Kg, cost: the answer, and one notice with the reading
//   WD02 kWh, sinx, 2 hours, 5 lbs, xy, hundred, cost where cost = 3, 5 K·g, 300 K, 100 KHR: no such notice
//   WD03 while typing nothing is said, neither of the reading nor of a word that is not finished (5 gra, 5 app)
//   WD04 5 apples, 5 pick 2 (5 choose 2 until 2.3.1, when it became 5 nCr 2, D-195), T_room + 1, 1h75: no answer, the message names the word; nothing is put into the history; the expression stays in the field
//   WD05 5 Mb is asked, with both ways to write it
//   WD06 in the ten languages: the notice of 5 Kg, and the message of 2 sixteen and of 5 gn with the product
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
    for (const [t, word, read] of [['5 gm', 'gm', 'g'], ['3 HP + 1 HP', 'HP', 'hp'], ['10 mps', 'mps', 'm/s'], ['5 cbm', 'cbm', 'm³'], ['cost', 'cost', 'cos(t)'],
      ['2 Kg + 3 Kg', 'Kg', 'kg'], ['3 Khz', 'Khz', 'kHz'], ['2 lb to Kg', 'Kg', 'kg'], ['4 KΩ', 'KΩ', 'kΩ'], ['100 kmh to m/s', 'kmh', 'km/h']]) {
      const p = await type(page, t), e = await enter(page), n = e.msg.split('"' + word + '" was read as ' + read).length - 1;
      if (!e.pv || n !== 1) a.push([t, e]);
      if (/was read as/.test(p.msg)) c.push([t, p]);
    }
    C.check('WD01', 'the answer, and once how the word was read', !a.length, a);
    for (const t of ['2 kWh', 'sinx', '2 hours', '5 lbs', '3xy', '2 hundred', 'cost where cost = 3', '12 + 5', '5 K·g', '300 K', '100 KHR']) { await type(page, t); const e = await enter(page); if (/was read as|not a known/.test(e.msg)) b.push([t, e]); }
    C.check('WD02', 'nothing is said of units, functions, letters and given names', !b.length, b);
    for (const t of ['5 gra', '5 app', '5 choos', '3 + T_roo']) { const p = await type(page, t); if (p.msg) c.push([t, p]); }
    C.check('WD03', 'nothing is said while typing', !c.length, c);
    const lines = (p) => p.evaluate(() => document.querySelectorAll('#history .entry, #history .h-row, #history [data-id]').length), f = [], before = await lines(page);
    for (const [t, word] of [['5 apples', 'apples'], ['5 pick 2', 'pick'], ['T_room + 1', 'T_room'], ['1h75', 'h75'], ['speed of light', 'speed']]) {
      await type(page, t); const e = await enter(page), v = await page.inputValue('#expr'); if (!e.msg.includes('“' + word + '” is not a known unit or name') || /=|≈/.test(e.pv) || v !== t) f.push([t, e, v]);
    }
    if (await lines(page) !== before) f.push(['the history has ' + await lines(page) + ' lines, not ' + before]);
    C.check('WD04', 'a word that is not known is named, not worked out', !f.length, f);
    await type(page, '5 Mb'); const two = await enter(page); C.check('WD05', 'two units: both ways to write it', two.msg.includes('5 MB') && two.msg.includes('5 Mbit'), two);
    const d = [];
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'ko', 'zh-TW', 'id']) {
      const q = await page0({}, lang); await type(q, '2 sixteen'); const e = await enter(q);
      if (!e.msg.includes('sixteen') || (lang !== 'en' && /not a known/.test(e.msg))) d.push([lang, e]);
      await type(q, '5 gn'); const g = await enter(q); if (!g.msg.includes('g·n') || (lang !== 'en' && /not a known/.test(g.msg))) d.push([lang, g]);
      await type(q, '5 Kg'); const k = await enter(q); if (!/Kg.*kg/.test(k.msg)) d.push([lang, k]);
      await q.close();
    }
    C.check('WD06', 'in the ten languages', !d.length, d);
  } catch (e) { C.check('WD..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('WD--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
