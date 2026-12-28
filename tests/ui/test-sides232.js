// (2.3.2, fix/more-3j-232, DF-2 and DF-3) What stands on each side of a sign, and what "where" gives a name, is read as it is alone, on the page.
//   SD11 half of x = 10 is x = 20, 20% off 100 = 80 is true; a line that is edited and opened again has it too       SD12 5 ft in cm = x, x where x = 5 ft in cm: centimetres, no volume; (5 ft in cm) × 2 is stopped
//   SD13 x where x = 1:30:00 to s, = diff(2t), = half an hour       SD14 twice 3 + 1 is 7, in the languages too       SD15 with a decimal comma, and in the ten languages: half of x = 10       SD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-sides232.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const C = counter('SD');
const norm = (t) => String(t).replace(/[\u202f\u2009\u00a0]/g, ' ').replace(/\s+/g, ' ').trim();
const HALF = { en: 'half of x = 10.5', ja: 'xの半分 = 10.5', de: 'die Hälfte von x = 10,5', es: 'la mitad de x = 10,5', fr: 'la moitié de x = 10,5', it: 'la metà di x = 10,5', 'pt-BR': 'metade de x = 10,5', id: 'setengah dari x = 10,5', ko: 'x의 반 = 10.5', 'zh-TW': 'x的一半 = 10.5' };
(async () => {
  const b = await chromium.launch();
  try {
    const q = await startLines(b, BASE, C), p = q.p, line = async (t) => norm(await q.line(t));
    const are = async (l) => { const off = []; for (const [t, want] of l) { const x = await line(t); if (x !== want) off.push([t, x, want]); } return off; };
    const first = await are([['half of x = 10', 'x = 20'], ['20% off 100 = 80', 'true'], ['x + 5 = twice 10', 'x = 15'], ['x > half of 10', 'x > 5'], ['x plus 3 equals 11', 'x = 8']]);
    await q.edit(1, 'half of x = 12'); const edited = (await q.lines())[0]; await q.again(); const opened = (await q.lines())[0];
    C.check('SD11', 'half of x = 10 is x = 20; edited, and opened again', !first.length && [edited, opened].every((x) => norm(x[2]) === 'x = 24'), [first, edited, opened]);
    let bad = await are([['5 ft in cm = x', 'x = 152.4 cm'], ['x in cm = 5 ft', 'x = 152.4 cm'], ['5 ft in cm = 152.4 cm', 'true'], ['x where x = 5 ft in cm', '152.4 cm'], ['√(9 m²) in cm', '300 cm']]);
    const put = async (g, t) => { await g.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); let r = ['', '']; for (let i = 0; i < 40 && (i < 5 || !r.join('')); i++) { await sleep(300); r = await g.evaluate(() => [document.getElementById('msg').textContent, document.getElementById('preview').textContent].map((x) => x.replace(/\s+/g, ' ').trim())); } return r; };
    const n = (await q.lines()).length; await line('(5 ft in cm) × 2'); const none = (await q.lines()).length === n, stopped = await p.evaluate(() => document.body.innerText.includes('mm³'));
    C.check('SD12', '"in" is a conversion on each side and in where; in brackets it is stopped, as "to" is', !bad.length && none && !stopped, [bad, none, stopped]);
    bad = await are([['x where x = 1:30:00 to s', '5400 s'], ['x where x = diff(2t)', '2'], ['2 x where x = half an hour', '1 h'], ['x + y where x = a dozen and y = twice 3', '18'], ['x where x = 50 Hz to rpm', '3000 rpm']]);
    C.check('SD13', 'what where gives is read as it is alone', !bad.length, bad);
    bad = await are([['twice 3 + 1', '7'], ['half of 10 - 3', '2'], ['5 + 20% off 100', '85'], ['twice (3 + 1)', '8'], ['w := twice 3 + 1', '7'], ['2 × (half of 8 + 1)', '10'], ['max(five, 3)', '5']]);
    const pair = await put(p, '5 EUR 5 + 1');
    C.check('SD14', 'twice 3 + 1 is 7, 2 × (half of 8 + 1) 10; 5 EUR 5 + 1 is asked about, as 5 EUR 5 is', !bad.length && pair[0].includes('5.05 EUR') && !/\d/.test(pair[1]), [bad, pair]);
    const off = [];
    for (const lang of Object.keys(HALF)) {
      const comma = HALF[lang].includes(','), L = await open(b, BASE, C, { lang, w: 411, h: 926, settings: { angle: 'rad', natural: false, numfmt: comma ? 'comma' : 'dot' } });
      const r = await put(L.page, HALF[lang]); if (!/^=? ?x = 21$/.test(norm(r[1]))) off.push([lang, HALF[lang], r]);
      await L.page.context().close();
    }
    C.check('SD15', 'half of x = 10.5 in the ten languages', !off.length, off);
  } catch (e) { C.check('SD..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('SD--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
