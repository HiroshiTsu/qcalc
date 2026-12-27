// QCalc 2.3.1 (D-195): the words of the language of the page for the calculations of every day, on the screen: typed, the answer while typing, =, the line in the history.
//   WL01 each language: its texts give the answer of the same in signs; the line has the expression as it was read
//   WL02 a word that is not known is named as it was typed, and nothing comes into the history
//   WL03 in English, and in another language, the same words are not read
//   WL04 each language: 5 + 2, then ans × 2 is 14 and the sign + goes on with the answer (R-04: ans was a year in French)
//   WL05 2 billion where it is 10¹² in the language: asked, not worked out
//   WL06 a word of every day that is another thing after a number is told in one line, 5 ans in French; not after the keys 5 and ans; the answer is as it was
//   WL07 5 cents where the money of the device has cents of its own (Canada, Switzerland, Ireland), and 2 EUR + 5 cent: how the cent was read is told; 5 Euro 50 Cent is 5.50 €, and nothing is told
//   WL08 5 dollars where the money of the device is another dollar (Canada, Australia): read as USD, and told; not in the USA, nor in Japan, nor 5 dollars to CAD
//   WL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-wordslang231.js [lang]
const { chromium, open, counter } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = counter(), ONLY = process.argv.slice(2).find((x) => /^[a-z]{2}(?:-[A-Z]{2})?$/.test(x));
// [typed, the end of the answer, the number format]
const TEXTS = {
  es: { ok: [['15% de 200', '30'], ['5 pulgadas a cm', '12.7 cm'], ['10 entre 4', '2.5'], ['raíz cuadrada de 16 más 9', '13'], ['60 km por hora a m/s', '16.66666666666667 m/s'], ['2,5 más 3', '5,5', 'comma'], ['25 grados centígrados a grados Fahrenheit', '77 °F']], no: ['5 manzanas más 3', 'manzanas'] },
  'pt-BR': { ok: [['15% de 200', '30'], ['5 polegadas em cm', '12.7 cm'], ['10 dividido por 4', '2.5'], ['raiz quadrada de 16 mais 9', '13'], ['2 bilhões mais 1', '2000000001'], ['6 pés 2 polegadas em cm', '187.96 cm'], ['2,5 mais 3', '5,5', 'comma']], no: ['5 bananas mais 3', 'bananas'] },
  fr: { ok: [['15% de 200', '30'], ['5 pouces en cm', '12.7 cm'], ['10 divisé par 4', '2.5'], ['racine carrée de 16 plus 9', '13'], ['2 milliards plus 1', '2000000001'], ['60 km par heure en m/s', '16.66666666666667 m/s'], ['2,5 fois 3', '7,5', 'comma']], no: ['5 pommes plus 3', 'pommes'] },
  de: { ok: [['15% von 200', '30'], ['5 Zoll in cm', '12.7 cm'], ['10 geteilt durch 4', '2.5'], ['Wurzel aus 16 plus 9', '13'], ['2 Milliarden plus 1', '2000000001'], ['3 Billionen durch 3', '1000000000000'], ['2,5 mal 3', '7,5', 'comma']], no: ['5 Birnen plus 3', 'Birnen'] },
  it: { ok: [['15% di 200', '30'], ['5 pollici in cm', '12.7 cm'], ['10 diviso 4', '2.5'], ['radice quadrata di 16 più 9', '13'], ['2 miliardi più 1', '2000000001'], ['1 ora e 30 minuti in minuti', '90 min'], ['2,5 per 3', '7,5', 'comma']], no: ['5 mele più 3', 'mele'] },
  id: { ok: [['15% dari 200', '30'], ['5 inci ke cm', '12.7 cm'], ['10 dibagi 4', '2.5'], ['akar kuadrat dari 16 tambah 9', '13'], ['2 miliar tambah 1', '2000000001'], ['60 km per jam ke m/s', '16.66666666666667 m/s'], ['2,5 kali 3', '7,5', 'comma']], no: ['5 apel tambah 3', 'apel'] },
  ko: { ok: [['200의 15%', '30'], ['5인치를 cm로', '12.7 cm'], ['10 나누기 4', '2.5'], ['16의 제곱근', '4'], ['3만 5천 더하기 1', '35001'], ['2시간을 분으로', '120 min']], no: ['사과 3 더하기 4', '사과'] },
  'zh-TW': { ok: [['200的15%', '30'], ['5英寸換成公分', '12.7 cm'], ['10除以4', '2.5'], ['根號16加9', '13'], ['3萬5千加1', '35001'], ['2小時換成分鐘', '120 min']], no: ['蘋果3加4', '蘋果'] },
  ja: { ok: [['200の15%', '30'], ['5インチをcmに', '12.7 cm'], ['10マイルをキロメートルに', '16.09344 km'], ['5インチ足す3cm', '157 mm'], ['5足す3', '8']], no: ['りんご3足す4', 'りんご'] }
};
(async () => {
  const b = await chromium.launch(), digits = (t) => t.replace(/[\s\u2009\u202f\u00a0]/g, ''), bad = [], left = [];
  for (const [lang, T] of Object.entries(TEXTS)) {
    if (ONLY && ONLY !== lang) continue;
    for (const nf of ['dot', 'comma']) {
      const L = T.ok.filter((x) => (x[2] || 'dot') === nf); if (!L.length) continue;
      const H = await open(b, BASE, C, { lang, numfmt: nf });
      for (const [t, want] of L) { const r = await H.calc(t), got = digits(String(r.shown || '')).replace(nf === 'dot' ? /,(?=\d{3})/g : /\.(?=\d{3})/g, ''); if (r.added !== 1 || !got.replace(/(\.\d{12})\d+/, '$1').endsWith(digits(want).replace(/(\.\d{12})\d+/, '$1')) || r.expr === t) bad.push([lang, t, r.expr, r.shown, r.msg]); }
      if (nf === 'dot') { const r = await H.calc(T.no[0]); if (r.added || !r.msg.includes(T.no[1])) left.push([lang, T.no[0], r]); }
      await H.ctx.close();
    }
  }
  const after = [];
  for (const lang of Object.keys(TEXTS)) {
    if (ONLY && ONLY !== lang) continue;
    const H = await open(b, BASE, C, { lang, numfmt: 'dot' }); await H.calc('5+2');
    for (const [t, want] of [['ans × 2', '14'], ['ans+1', '15'], ['#1 × 3', '21']]) { const r = await H.calc(t); if (!digits(String(r.shown || '')).endsWith('=' + want) && !digits(String(r.shown || '')).endsWith(want)) after.push([lang, t, r.shown]); }
    await H.ctx.close();
  }
  C.check('WL04', 'ans is the answer before', !after.length, after);
  const told = [];
  for (const [lang, t, end, say] of [['fr', '5 ans', '35', 'Pour les années, tapez an ou années'], ['fr', '5 cents', '', '0.01 USD'], ['de', '5 Mo', 'MB', 'Für Monate'], ['de', '5 Fr', 'nC', 'CHF'], ['es', '5 pares', 'pa', '5 × 2'], ['pt-BR', '5 pares', 'pa', '5 × 2'], ['id', '5 bln', '5,000,000,000', 'ketik bulan'], ['zh-TW', '5里', '', '3.927 km'],
    ['fr', '5 années', '', ''], ['en', '5 ans', '35', '']]) {
    if (ONLY && ONLY !== lang) continue;
    const H = await open(b, BASE, C, { lang, numfmt: 'dot' }); await H.calc('5+2');
    const r = await H.calc(t), m = (await H.page.evaluate(() => document.getElementById('msg').textContent)).trim();
    if (r.added !== 1 || !String(r.shown || '').trim().endsWith(end) || (say ? m.split(say).length !== 2 : /«|„/.test(m))) told.push([lang, t, r.shown, m]);
    if (t === '5 ans' && lang === 'fr') {
      await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); const k = (s) => Array.from(document.querySelectorAll('button.key')).find((q) => q.textContent.trim().toLowerCase() === s); for (const s of ['5', 'ans', '=']) k(s).click(); });
      await H.page.waitForTimeout(3000); const n = await H.page.evaluate(() => document.getElementById('msg').textContent + '|' + document.querySelectorAll('.h-item').length); if (/années/.test(n) || !n.endsWith('|3')) told.push(['keys', n]);
    }
    await H.ctx.close();
  }
  C.check('WL06', 'a word that is another thing after a number is told', !told.length, told);
  C.check('WL01', 'the words of the language are read', !bad.length, bad);
  C.check('WL02', 'a word that is not known is named', !left.length, left);
  const E = await open(b, BASE, C, { lang: 'en' }), en = []; for (const [lang, T] of Object.entries(TEXTS)) { if (lang === 'ja') continue; /* (足す and の are read in every language, spoken.ts) */ const r = await E.calc(T.ok[0][0]); if (r.added) en.push([T.ok[0][0], r]); }
  C.check('WL03', 'in English these words are not read', !en.length, en); await E.ctx.close();
  { const asked = []; for (const [lang, own, want] of [['de', '2 Billionen', '2000000000000'], ['fr', '2 milliards', '2000000000'], ['es', '2 billones', '2000000000000'], ['it', '2 bilioni', '2000000000000']]) {
    const H = await open(b, BASE, C, { lang }), r = await H.calc('2 billion'), w = await H.calc(own); if (r.added || !(r.msg.includes('2 × 10^9') && r.msg.includes('2 × 10^12')) || !digits(String(w.shown || '')).replace(/,/g, '').endsWith(want)) asked.push([lang, r.shown, r.msg, w.shown]); await H.ctx.close(); }
  C.check('WL05', '2 billion where a Billion is 10¹²: both values are said, nothing worked out; Billionen, milliards, billones, bilioni are read', !asked.length, asked); }
  { const l = []; for (const [locale, lang, t, end, say] of [['en-CA', 'en', '5 cents to USD', '0.05', 'was read as 0.01 USD'], ['en-US', 'en', '5 cents to USD', '0.05', ''], ['fr-CA', 'fr', '5 cents to USD', '0.05', '0.01 USD'], ['fr-FR', 'fr', '5 cents to USD', '0.05', 'centimes d’euro'], ['de-CH', 'de', '5 Cent to USD', '0.05', '0.01 USD'], ['de-DE', 'de', '5 Cent to USD', '0.05', 'Euro-Cent'],
    ['en-US', 'en', '2 EUR + 5 cent', '', 'was read as 0.01 USD'], ['de-DE', 'de', '5 Euro 50 Cent to EUR', '5.5', ''], ['fr-FR', 'fr', '2 € 50 cents to EUR', '2.5', ''], ['en-CA', 'en', '1 CAD 25 cents to CAD', '1.25', ''], ['en-US', 'en', '5 dollars 50 cents to USD', '5.5', '']]) {
    if (ONLY && ONLY !== lang) continue;
    const H = await open(b, BASE, C, { lang, locale, numfmt: 'dot' }), r = await H.calc(t), m = (await H.page.evaluate(() => document.getElementById('msg').textContent)).trim(), all = m + (r.shown || '');
    if (r.added !== 1 || !String(r.shown || '').replace(/0+$/, '').trim().endsWith(end.replace(/0+$/, '')) || (say ? !m.includes(say) : /[Cc]ents?[ "”“»]/.test(m)) || (/-C[AH]$/.test(locale) && /[Ee]uro/.test(all))) l.push([locale, t, r.shown, m]);
    await H.ctx.close(); }
  C.check('WL07', 'a cent that may be one of another currency', !l.length, l); }
  { const l = []; for (const [locale, lang, t, word] of [['en-CA', 'en', '5 dollars', '"dollars"'], ['fr-CA', 'fr', '5 dollars', '« dollars »'], ['en-AU', 'en', '$5', '"$"'], ['zh-TW', 'zh-TW', '5 dollars', 'dollars'], ['es-CA', 'es', '5 dólares', 'dólares'], ['en-CA', 'en', '5 dollars to CAD', ''], ['en-US', 'en', '5 dollars', ''], ['ja-JP', 'ja', '5ドル', '']]) {
    if (ONLY && ONLY !== lang) continue;
    const H = await open(b, BASE, C, { lang, locale, numfmt: 'dot' }), r = await H.calc(t), m = (await H.page.evaluate(() => document.getElementById('msg').textContent)).trim();
    if (r.added !== 1 || (word ? !m.includes(word) || !m.includes('USD') : /USD/.test(m))) l.push([locale, t, r.shown, m]);
    await H.ctx.close(); }
  C.check('WL08', 'a dollar that may be one of another country', !l.length, l); }
  C.check('WL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
