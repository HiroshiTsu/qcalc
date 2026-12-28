// QCalc 2.2.1 (fix/convert-answer-221; CV-3 and CV-2, QCalc実装3): "Convert…" under an answer opens the converter on its value AND its unit, and
// the converter keeps what was typed in its second box. With the app's engine.
//   CA01 the converter not opened yet: 5 g, 5 cm (50 mm until 2.3.2, US-1), 86 °F, 5 mi, 25 min, a currency: the first box has the value with its own unit, and the second
//        another unit. Until then the value came with the first unit of its kind (5 g was 5 kg = 11.02 lb, 50 mm was 50 km), without a word
//   CA02 the converter opened before in the same run: the same. Until then it stayed as it was (1 km), whatever the answer
//   CA03 what came is kept: the same after the app is opened again
//   CA04 (CV-2) a value typed in the second box: the same value in the same box after the app is opened again, also in another number format;
//        then an answer converted, or the first box typed in, starts from the first box. Until then the first box had its value of before
//   CA05 what 2.2.0 kept (the first box only): read as before
//   CA06 (UL-14) a value with a decimal sign too many: said and not converted ("Cannot be read as a value: “1.2.3”"); until 2.2.1 converted without a word.
//        ((12-23) the first repair of 2.2.1 said "⚠ Misplaced decimal separator ignored" and converted 1.23; since fix/random-walk-221, RW-10, what is no
//        number is the error of its box, as the rule of the boxes in AGENTS.md says: the expected value changed with it)
//   CA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-convertanswer221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CA');
const CASES = [['2 g + 3 g', '5', 'g'], ['4 cm + 1 cm', '5', 'cm'], ['30 °C', '86', '°F'], ['3 mi + 2 mi', '5', 'mi'], ['20 min + 5 min', '25', 'min'], ['5 EUR + 1 EUR', '6', 'EUR']];
(async () => {
  const browser = await chromium.launch();
  const conv = (H) => H.page.evaluate(() => { const p = document.querySelector('.panel.open .conv-row') ? Array.from(document.querySelectorAll('.panel.open .conv-row')) : []; return p.map((r) => { const s = r.querySelector('select'), o = s.selectedOptions[0]; return [r.querySelector('input').value, o ? o.textContent.split(/\s{2,}/)[0] : '']; }); });
  const again = async (H) => { await H.page.reload(); await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(600); };
  const answer = async (H, e) => {
    await H.back();
    const n0 = (await H.lines()).length;
    await H.page.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); }, e); // text-ok: the key "=" reads the same in every language
    for (let i = 0; i < 30 && (await H.lines()).length === n0; i++) await sleep(150);
    await H.page.waitForFunction(() => document.querySelector('.step-chip[data-step="convert"]'), null, { timeout: 8000 });
    await H.page.evaluate(() => Array.from(document.querySelectorAll('.step-chip[data-step="convert"]')).pop().click());
    for (let i = 0; i < 30; i++) { await sleep(150); const c = await conv(H); if (c.length === 2 && c[1][0]) break; }
    await sleep(500);
    return conv(H);
  };
  const right = (c, v, u) => c.length === 2 && c[0][0] === v && c[0][1] === u && c[1][1] !== u && c[1][0] !== '';
  const set = async (H, k, v) => { await H.page.evaluate(([k, v]) => { const x = document.querySelectorAll('.panel.open .conv-row input')[k]; x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, [k, v]); await sleep(1200); };
  try {
    const cold = [], warm = [];
    let kept = null;
    for (const [e, v, u] of CASES) {
      const H = await open(browser, BASE, C, {});
      const c = await answer(H, e); cold.push([e, c, right(c, v, u)]);
      if (u === 'cm') { await again(H); await H.tool('convert'); await sleep(1800); kept = await conv(H); }
      await H.ctx.close();
    }
    C.check('CA01', 'an answer converted, the converter not opened yet: its value with its unit', cold.every((x) => x[2]), cold);
    let H = await open(browser, BASE, C, {});
    await H.tool('convert'); await sleep(1800);
    for (const [e, v, u] of CASES) { const c = await answer(H, e); warm.push([e, c, right(c, v, u)]); }
    C.check('CA02', 'the converter opened before: the same', warm.every((x) => x[2]), warm);
    C.check('CA03', '5 cm still there after the app is opened again', right(kept, '5', 'cm'), kept);

    await H.back(); await H.tool('convert'); await sleep(1000); await answer(H, '3 mi + 2 mi');
    await set(H, 1, '2.5'); const typed = await conv(H);
    await again(H); await H.tool('convert'); await sleep(1800); const back = await conv(H);
    await H.numfmt('comma'); await sleep(400); await H.back(); await H.tool('convert'); await sleep(1500); const comma = await conv(H);
    await H.numfmt('dot'); await sleep(400);
    const then = await answer(H, '2 g + 3 g');
    await set(H, 0, '7'); await again(H); await H.tool('convert'); await sleep(1800); const first = await conv(H);
    C.check('CA04', 'a value typed in the second box is still there', back[1][0] === '2.5' && JSON.stringify(back) === JSON.stringify(typed) && comma[1][0] === '2,5' && right(then, '5', 'g') && right(first, '7', 'g'), { typed, back, comma, then, first });
    await H.ctx.close();

    H = await open(browser, BASE, C, { store: { conv: { kind: 'Mass', a: 'g', b: 'lb', va: '7' } } });
    await H.tool('convert'); for (let i = 0; i < 40; i++) { await sleep(200); const c = await conv(H); if (c[1] && c[1][0]) break; } const was = await conv(H);
    C.check('CA05', 'what 2.2.0 kept (no vb): read as before, 7 g in the first box', right(was, '7', 'g'), was);
    await H.ctx.close();

    H = await open(browser, BASE, C, {});
    await H.tool('convert'); await sleep(1800);
    const said = async (v) => { await set(H, 0, v); await sleep(900); const c = await conv(H); return [c[1][0], await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .geo-msg')).pop().textContent)]; };
    const odd = await said('1.2.3'), odd2 = await said('3..4'), good = await said('1.23');
    await H.page.evaluate(() => document.querySelector('.panel.open [data-kind="fuel"]').click()); await sleep(900); const fuel = await said('1.2.3');
    C.check('CA06', '1.2.3 and 3..4: said to be no value, nothing converted; 1.23: nothing said', odd[1] === 'Cannot be read as a value: “1.2.3”' && odd2[1] === 'Cannot be read as a value: “3..4”' && fuel[1] === odd[1] && odd[0] === '' && odd2[0] === '' && fuel[0] === '' && good[1] === '' && good[0] !== '', { odd, odd2, good, fuel });
    await H.ctx.close();
  } catch (e) { C.check('CA..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('CA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
