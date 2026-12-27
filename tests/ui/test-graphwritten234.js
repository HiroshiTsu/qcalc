// QCalc (feature/next-34b): the numbers written at a graph are written as everywhere in the calculator. Until then a zero was "-2.5811" beside "−0.4" (two different signs), and a
// point in the languages with a decimal comma "(1,5, 2,5)".
//   GN01 English: the zeros and extrema with the minus sign −, a point (x, y)
//   GN02 German: decimal commas, a point (x; y), the crossing points apart
//   GN03 a very small number: E, not e
//   GN-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-graphwritten234.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877), C = counter('GN');
(async () => {
  const browser = await chromium.launch(), out = {};
  for (const lang of ['en', 'de']) {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', numfmt: 'auto' }, h: 900, lang, locale: lang === 'de' ? 'de-DE' : 'en-US' }), p = H.page; await H.graph('2D');
    const press = (sel, i) => p.evaluate(([sel, i]) => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(Q.querySelectorAll(sel)).filter((x) => x.offsetParent)[i || 0]; if (b) b.click(); return !!b; }, [sel, i]);
    const text = (sel) => p.evaluate((sel) => Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s*\n\s*/g, ' | ')).join(' | '), sel);
    const still = async (sel) => { let t = ''; for (let k = 0; k < 40; k++) { await sleep(300); const u = await text(sel); if (u && u === t && !/…$/.test(u)) break; t = u; } return t; };
    const dec = (t) => (lang === 'de' ? t.replace(/\./g, ',') : t);
    await H.draw(dec('-x^3 - 2.4x^2 + 0.7x + 0.6'), ['-5', '5'], 1500); await press('.area-toggle', 0); await press('[data-act="zeros"]'); out[lang] = await still('.area-cross'); await press('.area-toggle', 0);
    await press('.area-toggle', 1); out[lang + ' area'] = await still('.area-cross'); await press('.area-toggle', 1);
    if (lang === 'en') { await H.draw('x - 1.23456789012E-7', ['-1', '1'], 1500); await press('.area-toggle', 0); await press('[data-act="zeros"]'); out.small = await still('.area-cross'); }
    await H.ctx.close();
  }
  C.check('GN01', 'English', /x = −2\.5811 \|/.test(out.en) && /\(−1\.7345, −2\.6163\)/.test(out.en) && !/-/.test(out.en + out['en area']), [out.en, out['en area']]);
  C.check('GN02', 'German', /x = −2,5811 \|/.test(out.de) && /\(−1,7345; −2,6163\)/.test(out.de) && !/-/.test(out.de + out['de area']) && /−2,5811; −0,4; 0,58114/.test(out['de area']), [out.de, out['de area']]);
  C.check('GN03', 'a very small zero', !/\de|-/.test(out.small), out.small);
  C.check('GN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
