// QCalc 2.0.0 (the review of 12-07 14:38, item 7): "in" between a value and a unit is worked out by the engine as the inch (2.5 km in m
// = 63.5 m³, 100 USD in JPY ≈ 0.49 in·€²): the answer stays, with a line under it and the conversion with "to" put in with one tap
//   IN01 while typing and after =: the line under the answer, the answer unchanged
//   IN02 one tap on the chip puts "2.5 km to m" into the field: = 2500 m; the history line keeps the note
//   IN03 10 in in cm → 10 in to cm (= 25.4 cm), 2 ft in in → 2 ft to in (= 24 in), 100 USD in JPY → 100 USD to JPY
//   IN04 no line for 5 in, 3 in + 2 in, 2.5 km to m, sin(30°)
//   IN05 the line in the 10 languages (the text of the language, the expression as it is); no page errors
// Usage: node test-inch200.js <url>
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  let H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'ja', settings: { natural: true } });
  let page = H.page;
  const typ = async (v) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(800); };
  const eq = async () => { await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1400); };
  const st = () => page.evaluate(() => ({ msg: document.getElementById('msg').textContent, chip: (document.querySelector('#msg .inch-fix') || {}).textContent || '', pre: ((document.getElementById('preview') || {}).textContent || '').replace(/[\s\u00a0\u2009\u202f]+/g, ' '), field: document.getElementById('expr').value }));
  await typ('2.5 km in m');
  const a = await st();
  await eq();
  const b = await st();
  check('IN01', 'the note while typing and after =, the answer kept', a.msg === 'in はインチとして計算しました。換算なら：2.5 km to m' && /63\.5 m³/.test(a.pre) && b.msg === a.msg && /63\.5 m³/.test(b.pre) && b.chip === '2.5 km to m', [a, b]);
  await page.evaluate(() => document.querySelector('#msg .inch-fix').click()); await sleep(1400);
  let c = await st(); for (let i = 0; i < 40 && !/ m$/.test(c.pre); i++) { await sleep(250); c = await st(); } // (the answer, up to 10 s on a busy computer)
  const hist = await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-msg .inch-note')).map((x) => x.textContent));
  check('IN02', 'one tap puts the conversion into the field; the history line keeps the note', c.field === '2.5 km to m' && /= 2500 m/.test(c.pre) && !c.msg && hist.length === 1, [c, hist]);
  const r3 = [];
  for (const [e, fix, ans] of [['10 in in cm', '10 in to cm', /= 25\.4 cm/], ['2 ft in in', '2 ft to in', /= 24 in/], ['100 USD in JPY', '100 USD to JPY', /JPY|¥/]]) {
    const till = async (ok) => { let v = await st(); for (let i = 0; i < 40 && !ok(v); i++) { await sleep(250); v = await st(); } return v; };
    await typ(e); const s = await till((v) => v.chip);
    await typ(fix); const t = await till((v) => ans.test(v.pre) && (!v.msg || /rates|レート/.test(v.msg)));
    r3.push([e, s.chip === fix && ans.test(t.pre) && (!t.msg || /rates|レート/.test(t.msg)), s.chip, t.pre]);
  }
  check('IN03', '10 in in cm, 2 ft in in, 100 USD in JPY: the conversions offered work', r3.every((x) => x[1]), r3);
  const r4 = [];
  for (const e of ['5 in', '3 in + 2 in', '2.5 km to m', 'sin(30°)']) { await typ(e); const s = await st(); r4.push([e, !/インチ/.test(s.msg)]); }
  check('IN04', 'no note where there is no conversion meant', r4.every((x) => x[1]), r4);
  await H.ctx.close();
  const WANT = { en: '“in” was worked out as the inch. To convert: ', ja: 'in はインチとして計算しました。換算なら：' };
  const r5 = [];
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang });
    page = H.page;
    await typ('2.5 km in m');
    const s = await st();
    const head = s.msg.slice(0, s.msg.length - s.chip.length);
    r5.push([lang, s.chip === '2,5 km to m' || s.chip === '2.5 km to m', head, WANT[lang] ? head === WANT[lang] : head !== WANT.en && head.length > 8]);
    await H.ctx.close();
  }
  check('IN05', 'the note in 10 languages; no page errors', r5.every((x) => x[1] && x[3]) && C.errors.length === 0, [r5, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
