// (2.3.2, fix/more-3i-232) An amount of money by its sign and its code, and the other ways to write ±, on the page.
//   MD11 $100 USD, US $100, $5 CAD × 2 are the money of the code, in the field and in the textbook input; #n × 3 of it too          MD12 €100 USD is asked about, and the answer picked is put in
//   ER21 $100 ± $5 has the answer of 100 USD ± 5 USD, 100 ± $5 is asked about; 3 +/- 1 is a ± that was typed; the same in what a name is given (DF-1: w := 2h30')       ER22 5 +/- 0.1, 5 plus or minus 0.1 in the ten languages, each typed as people write it
//   ER23 45% ± 3%: which it is is said, in the 10 languages, with the numbers of the language       ER24 √(0 ± 0.1): no formula of the engine       MD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-oneworth232.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const C = counter('MD');
const norm = (t) => String(t).replace(/[\u202f\u2009\u00a0]/g, ' ').replace(/\s+/g, ' ').trim();
const SAID = { en: '3 plus or minus 1 kg', ja: '3kgプラスマイナス1kg', de: '3 plus minus 1 kg', es: '3 más o menos 1 kg', fr: '3 plus ou moins 1 kg', it: '3 più o meno 1 kg', 'pt-BR': '3 mais ou menos 1 kg', id: '3 kurang lebih 1 kg', ko: '3 플러스마이너스 1 kg', 'zh-TW': '3 正負 1 公斤' };
(async () => {
  const b = await chromium.launch();
  try {
    const q = await startLines(b, BASE, C), p = q.p, line = async (t) => norm(await q.line(t));
    const same = async (l) => { const off = []; for (const [t, as] of l) { const x = await line(t), y = await line(as); if (x !== y || !/\d/.test(x) || /¥²/.test(x)) off.push([t, x, as, y]); } return off; };
    let bad = await same([['$100 USD', '100 USD'], ['US $100', '100 USD'], ['$5 CAD × 2', '10 CAD'], ['€5 EUR', '5 EUR'], ['$5 million USD', '5000000 USD'], ['$100 USD ÷ $20 USD/h', '100 USD ÷ 20 USD/h']]);
    const n = (await q.lines()).length; await line('$100 USD'); const three = await line(`#${n + 1} × 3`), want = await line('300 USD');
    const T = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { natural: true, angle: 'rad' } }), book = [];
    for (const t of ['$100 USD', '$100 ± $5']) { const x = norm((await T.calc(t)).result), y = norm((await T.calc(t.replace(/\$(\d+)(?: USD)?/g, '$1 USD'))).result); if (x !== y || /²/.test(x)) book.push([t, x, y]); }
    C.check('MD11', 'a sign and a code are one money', !bad.length && three === want && !book.length, [bad, three, want, book]);
    const put = async (g, t) => { await g.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); let r = ['', '']; for (let i = 0; i < 40 && (i < 5 || !r.join('')); i++) { await sleep(300); r = await g.evaluate(() => [document.getElementById('msg').textContent, document.getElementById('preview').textContent].map((x) => x.replace(/\s+/g, ' ').trim())); } return r; };
    const asked = [await put(p, '€100 USD × 2'), await put(p, '100 ± $5 × 2')];
    C.check('MD12', '€100 USD and 100 ± $5 are asked about', asked[0][0].includes('€100') && asked[0][0].includes('100 USD') && asked[1][0].includes('$100 ± $5') && asked.every((x) => !/\d/.test(x[1])), asked);
    bad = await same([['$100 ± $5', '100 USD ± 5 USD'], ['$100 USD ± $5 USD', '100 USD ± 5 USD'], ['3 × $100 ± $5', '300 USD ± 15 USD'], ['$1.5×10^3 ± $20', '1500 USD ± 20 USD'], ['5 +/- 0.1 kg', '(5±0.1) kg'], ['3 +/- 1', '3±1 + 0'], ['3 plus or minus 1', '3±1 + 0'], ['w := 3 +/- 1', '3±1 + 0'], ['2 × w', '2 × (3 ± 1)'], ['w := 2h30\'', '2 h 30 min'], ['w := $5 USD', '5 USD'], ['w := 6" x 4"', '6 in × 4 in']]);
    C.check('ER21', '$100 ± $5 is $100 give or take $5', !bad.length, bad);
    const slope = await put(p, '√(0±0.1)');
    C.check('ER24', 'an error that has no value: said, and no formula', !/ℜ|ℑ|√\(0\)\)/.test(slope.join(' ')) && slope[0].length > 0, slope);
    const words = [], told = [];
    for (const lang of Object.keys(SAID)) {
      const comma = !/^(?:en|ja|ko|zh-TW)$/.test(lang), L = await open(b, BASE, C, { lang, w: 411, h: 926, settings: { angle: 'rad', natural: false, numfmt: comma ? 'comma' : 'dot' } }), g = L.page;
      const [, x] = await put(g, SAID[lang]); await put(g, ''); if (!/^≈ 3(?:[.,]0)?±1(?:[.,]0)? kg$/.test(norm(x))) words.push([lang, SAID[lang], x]);
      told.push([lang, (await put(g, comma ? '45,5% ± 3%' : '45.5% ± 3%'))[0], comma]);
      await g.context().close();
    }
    C.check('ER22', 'the words for ± in ten languages', !words.length, words);
    C.check('ER23', '45.5% ± 3%: 3 % of it, said in ten languages', told.length === 10 && told.every(([l, m, comma]) => m.includes(comma ? '(45,5±3)%' : '(45.5±3)%') && (l === 'en' || !/percentage points/.test(m))) && new Set(told.map((x) => x[1])).size === 10, told);
  } catch (e) { C.check('MD..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('MD--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
