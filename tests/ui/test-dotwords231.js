// QCalc 2.3.1 (fix/dots-231, DW-1): 1.500 with a word of the language where the decimal sign is a comma: 19% von 1.500 was 0.285, without a word (2.3.0: "type 1500").
//   DW01 in de, es, it, pt-BR, id, fr with their number format: no answer while it is typed, none after =, the words say 1500 and the text stays in the field
//   DW02 the same with 1500, and with 1.500.000 or 1.234,5 where the point is the sign of the groups: worked out
//   DW03 1 500 with a word (racine carrée de 1 500, 1 500の平方根) is one number: 38.73, it was 500 (DW-2); 1,500,000 with one, where the sign is the comma, is refused
//   DW04 2 1/4 with a word (raíz cuadrada de 2 1/4, ルート2 1/4) is refused with how to write it, 2 + 1/4 (it was √(2) × 1/4), and ルート1 500 is 38.73
//   DW-- no page errors
// Usage: node tests/ui/test-dotwords231.js <url>
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8787), C = counter('DW'), check = C.check, flat = (t) => String(t || '').replace(/[\s\u2009\u202f\u00a0]/g, '');
const L = {
  de: [['19% von N', '285'], ['N mal 2', '3000'], ['N Meter in km', '1.5km'], ['N geteilt durch 3', '500']], es: [['15% de N', '225'], ['N por 2', '3000'], ['N metros a km', '1.5km']],
  it: [['15% di N', '225'], ['N metri in km', '1.5km']], 'pt-BR': [['15% de N', '225'], ['N metros em km', '1.5km']], id: [['15% dari N', '225'], ['N meter ke km', '1.5km']], fr: [['15% de N', '225'], ['N mètres en km', '1.5km']] };
const G = { fr: ['racine carrée de 1 500', 'racine carrée de 1,500,000'], de: ['Quadratwurzel aus 1 500', 'Quadratwurzel aus 1,500,000'], es: ['raíz cuadrada de 1 500', 'raíz cuadrada de 1,500,000'], ja: ['1 500の平方根', '1.500.000の平方根'] };
(async () => {
  const browser = await chromium.launch();
  for (const [lang, list] of Object.entries(L)) {
    const H = await open(browser, BASE, C, { lang, numfmt: lang === 'fr' ? 'space' : 'comma', w: 411, h: 926 }), { page } = H, bad = [], good = [];
    const typed = async (t) => { await page.evaluate((t) => { const e = document.querySelector('#expr'); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(900); return page.evaluate(() => document.querySelector('#preview').textContent); };
    for (const [t, want] of list) {
      const x = t.replace('N', '1.500'), live = await typed(x), r = await H.calc(x), field = await page.evaluate(() => document.querySelector('#expr').value);
      if (/=|≈/.test(live) || r.result || !/1500/.test(String(r.msg || r.error)) || field !== x) bad.push([x, live, r.result, r.msg || r.error, field]);
      const g = await H.calc(t.replace('N', '1500')); if (flat(g.result).replace(/(?<=\d)[. ](?=\d{3}(?!\d))/g, '') !== want) good.push([t, g.result, want]);
    }
    if (lang === 'de') for (const [x, want] of [['19% von 1.500.000', '285000'], ['1.234,5 mal 2', '2469']]) { const g = await H.calc(x); if (flat(g.result) !== want) good.push([x, g.result, want]); }
    check('DW01', lang + ': 1.500 with a word is said, not worked out as 1.5', !bad.length, bad.slice(0, 3));
    check('DW02', lang + ': 1500' + (lang === 'de' ? ', 1.500.000 and 1.234,5 are' : ' is') + ' worked out', !good.length, good.slice(0, 3));
    await page.close();
  }
  for (const [lang, [one, two]] of Object.entries(G)) {
    const H = await open(browser, BASE, C, { lang, numfmt: lang === 'fr' ? 'space' : lang === 'ja' ? 'dot' : 'comma', w: 411, h: 926 }), a = await H.calc(one), b = await H.calc(two);
    check('DW03', lang + ': ' + one + ' is ≈ 38.7298, ' + two + ' is refused', /38[.,]7298/.test(flat(a.result)) && !b.result && !!(b.msg || b.error), [a.result, a.msg, b.result, b.msg || b.error]);
    await H.page.close();
  }
  for (const [lang, t] of [['es', 'raíz cuadrada de 2 1/4'], ['fr', 'racine carrée de 2 1/4'], ['ja', 'ルート2 1/4'], ['zh-TW', '根號2 1/4']]) {
    const H = await open(browser, BASE, C, { lang, w: 411, h: 926 }), a = await H.calc(t), b = lang === 'ja' ? await H.calc('ルート1 500') : null;
    check('DW04', lang + ': ' + t + ' is refused with 2 + 1/4' + (b ? ', ルート1 500 is ≈ 38.7298' : ''), !a.result && /2 \+ 1\/4/.test(a.msg || a.error || '') && (!b || /38[.,]7298/.test(flat(b.result))), [a.result, a.msg || a.error, b && b.result]);
    await H.page.close();
  }
  check('DW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await browser.close(); console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.message).slice(0, 300)); process.exit(1); });
