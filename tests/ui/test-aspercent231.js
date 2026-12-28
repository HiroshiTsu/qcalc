// A value asked for as a per cent, in the words of each language (fix/more-2b-231). Before: "1/8 to percent", which the page itself says to type, was refused
// ("percent is a unit of another quantity"), "1/8 in %" was 1/8 inch × 1 %, and the other languages did not know their word.
//   AP01 the phrases of each language give 12.5%, and the line says 1/8 to %   AP02 a unit is never one: 5 km in % is not worked out as a per cent
//   AP03 the answer is drawn 12.5%, without brackets around the decimal
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-aspercent231.js [languages]
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('AP'), only = ARGS.langs([]);
const SAY = { en: ['1/8 to percent', '1/8 in percent', '1/8 in %', '1/8 as a percentage'], ja: ['1/8をパーセントに', '1/8は何%'], de: ['1/8 in Prozent', '1/8 als Prozentsatz', '1/8 in %'], es: ['1/8 en porcentaje', '1/8 en %'],
  fr: ['1/8 en pourcentage', '1/8 en %'], it: ['1/8 in percentuale', '1/8 in %'], 'pt-BR': ['1/8 em porcentagem', '1/8 em %'], id: ['1/8 dalam persen', '1/8 ke %'], ko: ['1/8을 퍼센트로', '1/8은 백분율로'], 'zh-TW': ['1/8 換成百分比', '1/8換算成%'] };
(async () => {
  const b = await chromium.launch();
  for (const lang of Object.keys(SAY)) {
    if (only.length && !only.includes(lang)) continue;
    const H = await open(b, BASE, C, { lang, w: 411, h: 926, pro: true, store: { settings: { auto_rates: false } } }), p = H.page;
    const lines = () => p.evaluate(() => { const t = localStorage.getItem('qalc.history'), h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.expr, x.result]); });
    const ask = async (x) => {
      const n = (await lines()).length;
      await p.evaluate((t) => { const i = document.getElementById('expr'); i.focus(); i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); }, x);
      await sleep(200);
      await p.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === '='); for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true })); });
      for (let i = 0; i < 150 && (await lines()).length === n; i++) await sleep(100);
      return (await lines()).slice(n)[0] || null;
    };
    const got = [];
    for (const x of SAY[lang]) got.push([x, await ask(x)]);
    C.check('AP01 ' + lang, got.map((g) => g[0]).join(' · '), got.every(([, l]) => l && l[0] === '1/8 to %' && /^\(25\/2\)% = 12\.5%$/.test(l[1])), got);
    const drawn = await p.evaluate(() => document.body.innerText.replace(/\s/g, ''));
    C.check('AP03 ' + lang, 'drawn without brackets: 12.5%', !/\(12[.,]5\)%/.test(drawn), drawn.slice(0, 200));
    if (lang === 'en') { const l = await ask('5 km in %'); C.check('AP02', '5 km in % is no per cent', !l || !/^5 km to %$/.test(l[0]), l); }
    await p.close();
  }
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e).slice(0, 300)); process.exit(1); });
