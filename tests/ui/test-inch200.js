// "in" between a value and a unit. 2.0.0 (the review of 12-07 14:38, item 7): worked out by the engine as the inch, with a line under the answer. 2.3.1 (D-181, the owner of 12-25): between two amounts
// that measure the same it is "to", and that is said; the line with the conversion to tap stays for units that are not in the table of measures (core/src/measures.ts)
//   IN01 while typing and after =: 2.5 km in m = 2500 m, and how it was read     IN02 the history line
//   IN03 10 in in cm = 25.4 cm, 2 ft in in = 24 in, 100 USD in JPY
//   IN04 nothing said of 5 in, 3 in + 2 in, 2.5 km to m, sin(30°), nor a conversion offered that cannot be (5 kg in cm)
//   IN05 5 rd in m: the inch, with 5 rd to m to tap, in the 10 languages; no page errors (5 furlong in fathom until IN-1, 5 acre in rood until EN-2, 12-28: the names in words are conversions now, IN03)
// Usage: node test-inch200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  let H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'ja', settings: { natural: true } });
  let page = H.page;
  const typ = async (v) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(800); };
  const eq = async () => { await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1400); };
  const st = () => page.evaluate(() => ({ msg: document.getElementById('msg').textContent, chip: (document.querySelector('#msg .inch-fix') || {}).textContent || '', pre: ((document.getElementById('preview') || {}).textContent || '').replace(/[\s\u00a0\u2009\u202f]+/g, ' '), field: document.getElementById('expr').value }));
  const till = async (ok) => { let v = await st(); for (let i = 0; i < 40 && !ok(v); i++) { await sleep(250); v = await st(); } return v; };
  await typ('2.5 km in m');
  const a = await st();
  await eq();
  const b = await st(), hist = await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => x.innerText.replace(/\s+/g, ' ')).join(' | '));
  const said = /2\.5 km in m は 2\.5 km to m として計算しました/;
  check('IN01', 'converted while typing and after =, and said', said.test(a.msg) && /= 2500 m/.test(a.pre) && said.test(b.msg) && /2500 m/.test(b.pre) && !a.chip, [a, b]);
  check('IN02', 'the history line: as typed, 2500 m', /2\.5 km in m/.test(hist) && /2,?500 m/.test(hist), hist);
  const r3 = [];
  for (const [e, fix, ans] of [['10 in in cm', '10 in to cm', /= 25\.4 cm/], ['2 ft in in', '2 ft to in', /= 24 in/], ['100 USD in JPY', '100 USD to JPY', /JPY|¥/], ['100 usd in jpy', '100 usd to jpy', /JPY|¥/], ['20 °C in F', '20 °C to F', /= 68 °F/], ['5 furlong in ' + 'fathom', '5 furlong to fathom', /= 550 fathom/]]) {
    await typ(e); const s = await till((v) => ans.test(v.pre));
    r3.push([e, ans.test(s.pre) && s.msg.includes(e + ' は ' + fix + ' として計算しました'), s.msg, s.pre]);
  }
  check('IN03', '10 in in cm, 2 ft in in, 100 USD in JPY: converted, and said', r3.every((x) => x[1]), r3);
  const r4 = [];
  for (const e of ['5 in', '3 in + 2 in', '2.5 km to m', 'sin(30°)', '5 kg in cm']) { await typ(e); const s = await st(); r4.push([e, !/インチ|として計算/.test(s.msg) && !s.chip]); }
  check('IN04', 'no note where there is no conversion meant', r4.every((x) => x[1]), r4);
  await H.ctx.close();
  const WANT = { en: '“in” was worked out as the inch. To convert: ', ja: 'in はインチとして計算しました。換算なら：' };
  const r5 = [];
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang });
    page = H.page;
    await typ('5 rd in m');
    const s = await till((v) => v.chip);
    const head = s.msg.slice(0, s.msg.length - s.chip.length);
    r5.push([lang, s.chip === '5 rd to m', head, WANT[lang] ? head === WANT[lang] : head !== WANT.en && head.length > 8]);
    await H.ctx.close();
  }
  check('IN05', 'the note in 10 languages; no page errors', r5.every((x) => x[1] && x[3]) && C.errors.length === 0, [r5, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
