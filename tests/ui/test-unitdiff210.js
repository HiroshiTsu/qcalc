// QCalc 2.1.0 (feature/unit-diff; ChatGPT's fifth review of 12-13, J5-02 adopted by D-038) The unit price tool: how much cheaper, as an
// amount per unit and a percentage that can be read ("0 % cheaper" was shown for 2,000 against 2,001); on the page (JavaScript).
//   UD01 (J5-02) 2,000 and 2,001 yen for 1 piece each: "A が安い", "1 個あたり 1円安い（約 0.05 %）" (it was "単価で 0 % 安い")
//   UD02 (J5-02) the two swapped: "B が安い" and the same line (only the direction changes)
//   UD03 (J5-02) 298 yen for 500 g and 498 yen for 1 kg (in the same unit first): "B が安い", "100 g あたり 9.8円安い（約 16.4 %）"
//   UD04 (J5-02) 1,000,000 and 1,000,001: "1 個あたり 1円安い（0.01 % 未満）"; 100 and 200 for 1: "1 個あたり 100円安い（50 %）" (exact:
//        no 約); 0.1 and 0.104 yen for 1 piece: "1 個あたり 0.004円安い（約 3.85 %）"
//   UD05 (J5-02) the same unit price (100 for 1, 200 for 2; 0 for 1 and 0 for 2): "同じ" and no line under it
//   UD06 (J5-02) English "1 less per 1 piece (about 0.05 %)", German "1 weniger pro 1 Stück (etwa 0,05 %)"
//   UD--  no page errors
// Usage: node tests/ui/test-unitdiff210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await H.tool('unitprice');
  // (amounts with a unit are converted by the engine: its answer waited for, up to 10 s, until the rows are of that unit)
  const top = async (p1, q1, p2, q2) => {
    let r = await H.fill({ p1, q1, p2, q2 });
    for (let i = 0; i < 40 && /[a-zA-Z]/.test(q1) && !(r.rows[1] && /g|mL/.test(r.rows[1].name)); i++) { await sleep(250); r = await H.read(); }
    return r.rows[0] ? { name: r.rows[0].name, small: r.rows[0].small } : { msg: r.msg };
  };
  const u1 = await top('2000', '1', '2001', '1'), u2 = await top('2001', '1', '2000', '1');
  check('UD01', '(J5-02) 2,000 and 2,001: A が安い, 1 個あたり 1円安い（約 0.05 %）', u1.name === 'A が安い' && u1.small === '1 個あたり 1円安い（約 0.05 %）', u1);
  check('UD02', '(J5-02) swapped: B が安い and the same line', u2.name === 'B が安い' && u2.small === u1.small, u2);
  const u3 = await top('298', '500 g', '498', '1 kg');
  check('UD03', '(J5-02) 298 for 500 g and 498 for 1 kg: B が安い, 100 g あたり 9.8円安い（約 16.4 %）', u3.name === 'B が安い' && u3.small === '100 g あたり 9.8円安い（約 16.4 %）', u3);
  const u4 = { big: await top('1000000', '1', '1000001', '1'), half: await top('100', '1', '200', '1'), tiny: await top('0.1', '1', '0.104', '1') };
  check('UD04', '(J5-02) under 0.01 %, exactly 50 % (no 約), 0.004 yen', u4.big.small === '1 個あたり 1円安い（0.01 % 未満）' && u4.half.small === '1 個あたり 100円安い（50 %）' && u4.tiny.small === '1 個あたり 0.004円安い（約 3.85 %）', u4);
  const u5 = { same: await top('100', '1', '200', '2'), zero: await top('0', '1', '0', '2') };
  check('UD05', '(J5-02) the same unit price, and 0 against 0: 同じ, no line under it', u5.same.name === '同じ' && !u5.same.small && u5.zero.name === '同じ' && !u5.zero.small, u5);
  await H.ctx.close();
  const words = {};
  for (const [lang, locale] of [['en', 'en-US'], ['de', 'de-DE']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await L.tool('unitprice');
    const r = await L.fill({ p1: '2000', q1: '1', p2: '2001', q2: '1' });
    words[lang] = r.rows[0] && r.rows[0].small;
    await L.ctx.close();
  }
  check('UD06', '(J5-02) English "1 less per 1 piece (about 0.05 %)", German "1 weniger pro 1 Stück (etwa 0,05 %)"',
    words.en === '1 less per 1 piece (about 0.05 %)' && words.de === '1 weniger pro 1 Stück (etwa 0,05 %)', words);
  check('UD--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
