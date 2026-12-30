// QCalc 2.2.0 (fix/tool-unit-buttons, D-053, the owner's choice of 12-15): the keyboard of a tool's box is for numbers, so 割, 円, 万
// and 億 could not be typed (only pasted). Buttons beside a box add them at the end of its value, only those its policy reads; and
// montecarlo, the one function libqalculate hides, is in the list of functions.
//   UB01 Japanese, the price tool: 値段 has 円 万 億, 割引 and 税率 have % 割; the split: 合計 円 万 億, 人数 none (2.5.0, D-244 no. 9: a number of people or years has no 万; until then it had)
//   UB02 割引 "3" and 割: "3割", the price 1000 with 0 % tax is 700 (3割 off); then % takes the place of 割 ("3%")
//   UB03 値段 1, 億, 2000, 万: "1億2000万" (read as 120,000,000: with no discount and 0 % tax the price is 120,000,000); 円 then 万
//        twice: "1億2000万円", no second 万; an empty box takes nothing
//   UB04 English: the price has no buttons, the discount and the tax have % only; the split's boxes none
//   UB05 the list of functions: "monte" finds montecarlo (1 item), with its Japanese name; montecarlo(x^2, 0, 1, 1000) gives a value
//        with its spread, as the engine gives it (0.33…±0.01: a random sample; 2.1.1: "could not calculate exactly", the page asked
//        for more digits, which never made the spread smaller)
//   UB-- no page errors
// Usage: node tests/ui/test-unitbuttons220.js http://127.0.0.1:8787/      exit code 0 only when every item passed
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
    const units = () => H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      return Object.fromEntries(Array.from(P.querySelectorAll('[data-k]')).map((r) => [r.dataset.k, Array.from(r.querySelectorAll('.tool-unit')).map((b) => b.textContent).join(' ')])); });
    const tap = (k, u) => H.page.evaluate(async ([k, u]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      Array.from(P.querySelectorAll('[data-k="' + k + '"] .tool-unit')).find((b) => b.textContent === u).click(); await new Promise((r) => setTimeout(r, 300)); }, [k, u]);
    const type = (k, more) => H.page.evaluate(async ([k, more]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = P.querySelector('[data-k="' + k + '"] input');
      i.value += more; i.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 300)); }, [k, more]);
    const value = (rows) => ((rows.find((q) => /税込|値段|Price/.test(q.name)) || rows[rows.length - 1] || {}).value || '');
    // UB01
    await H.tool('price'); const pu = await units();
    await H.tool('split'); const su = await units();
    check('UB01', 'ja: 値段 [' + pu.price + '], 割引 [' + pu.off + '], 税率 [' + pu.tax + ']; split 合計 [' + su.total + '], 人数 [' + su.n + ']',
      pu.price === '円 万 億' && pu.off === '% 割' && pu.tax === '% 割' && su.total === '円 万 億' && su.n === '', { pu, su });
    // UB02
    await H.tool('price'); await H.fill({ dir: 'add', price: '1000', off: '3', tax: '0' }); await tap('off', '割');
    const r2 = await H.read(); await tap('off', '%'); const r2b = await H.read();
    check('UB02', '割引 3 + 割: "' + r2.boxes.off + '", ' + JSON.stringify(r2.rows.map((q) => q.value)) + '; then %: "' + r2b.boxes.off + '"',
      r2.boxes.off === '3割' && r2.rows.some((q) => /^700(\s*円)?$/.test(String(q.value).trim())) && r2b.boxes.off === '3%' && !r2.msg, { r2, r2b: r2b.boxes });
    // UB03
    await H.fill({ price: '1', off: '', tax: '0' }); await tap('price', '億'); await type('price', '2000'); await tap('price', '万');
    const r3 = await H.read(); await tap('price', '円'); await tap('price', '万'); const r3b = await H.read();
    await H.fill({ price: '' }); await tap('price', '万'); const r3c = await H.read();
    check('UB03', '1 億 2000 万: "' + r3.boxes.price + '" → ' + JSON.stringify(r3.rows.map((q) => q.value)) + '; 円 and 万 again: "' + r3b.boxes.price + '"; empty: "' + r3c.boxes.price + '"',
      r3.boxes.price === '1億2000万' && r3.rows.some((q) => /^120,000,000(\s*円)?$/.test(String(q.value).trim())) && r3b.boxes.price === '1億2000万円' && r3c.boxes.price === '' && !r3.msg, { r3, b: r3b.boxes.price });
    await H.ctx.close();
    // UB04
    const E = await open(browser, BASE, C, { lang: 'en', locale: 'en-US' });
    const eu = async () => E.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      return Object.fromEntries(Array.from(P.querySelectorAll('[data-k]')).map((r) => [r.dataset.k, Array.from(r.querySelectorAll('.tool-unit')).map((b) => b.textContent).join(' ')])); });
    await E.tool('price'); const ep = await eu(); await E.tool('split'); const es = await eu();
    check('UB04', 'en: price [' + ep.price + '], discount [' + ep.off + '], tax [' + ep.tax + ']; split [' + es.total + '|' + es.n + ']',
      ep.price === '' && ep.off === '%' && ep.tax === '%' && es.total === '' && es.n === '', { ep, es });
    await E.ctx.close();
    // UB05
    const F = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP' });
    const found = await F.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      document.getElementById('btn-menu').click(); await wait(500);
      const b = Array.from(document.querySelectorAll('#drawer button, #drawer a, #drawer [role="button"]')).find((x) => /一覧（関数/.test(x.textContent));
      if (!b) return { err: 'no drawer item' };
      b.click(); await wait(1500);
      const P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('input.search');
      s.value = 'monte'; s.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(1200);
      return { count: P.querySelector('.count').textContent, text: P.textContent.slice(0, 4000) };
    });
    const mc = await F.calc('montecarlo(x^2, 0, 1, 1000)');
    check('UB05', 'functions, "monte": ' + found.count + (/montecarlo/.test(found.text || '') ? ' (montecarlo, ' + (/モンテカルロ/.test(found.text) ? 'モンテカルロ法' : 'no Japanese name') + ')' : '') + '; montecarlo(x^2, 0, 1, 1000) = ' + (mc && mc.result),
      /^1\s*件$/.test(String(found.count).trim()) && /montecarlo/.test(found.text) && /モンテカルロ/.test(found.text) && /^0\.[23]\d*\s*±/.test(String(mc && mc.result)), { found: found.err || found.count, mc });
    await F.ctx.close();
  } catch (e) { check('UB??', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  check('UB--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done && C.done();
  process.exitCode = C.failed === 0 && C.passed === 6 ? 0 : 1;
  console.log(JSON.stringify({ passed: C.passed, failed: C.failed }));
})();
