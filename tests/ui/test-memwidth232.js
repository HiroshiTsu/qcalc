// 2.3.2, MK-2: an approximate value of the memory (an integral worked out by numbers, an amount by the hour or the kilogram by a rate), what is shown of it and what is worked out of it.
// MR puts it into the field with how far its digits are right, (1.63186960841805±5E-15): that ± is the page's, and the answer had it: 4.89560882525415±0.00000000000002
//   MW01  the memory is shown whole, with its unit: M ≈ 5.8… €/kg (it was "M ≈ (5.81285627135378")
//   MW02  MR × 3: no ±, ≈, the same as #n × 3 of the line; MR alone, and ans × 2 and #n × 2 after it, too
//   MW03  1 added with M+ to an approximate value: 2.6318…, no digits lost
//   MW04  a ± that was typed stays: 5±0.1 in the memory, 5.00±5E-3 in the field
//   MW05  German, decimal comma: the same
//   MW--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-memwidth232.js   (tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
(async () => {
  const browser = await chromium.launch(), C = counter('MW');
  for (const comma of [false, true]) {
    const H = await open(browser, ARGS.base(8787), C, { lang: comma ? 'de' : 'en', store: { settings: { natural: false, auto_rates: false, numfmt: comma ? 'comma' : 'dot', memkeys: true } } }), p = H.page, f = (t) => (comma ? t.replace(/,/g, ';').replace(/\./g, ',') : t);
    const set = (v) => p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v), field = () => p.evaluate(() => document.getElementById('expr').value), mem = () => p.evaluate(() => (document.getElementById('mem-val') || {}).textContent || '');
    const key = (s) => p.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s); if (!b) return false; for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, button: 0, isPrimary: true })); b.click(); return true; }, s);
    const recall = async (e) => { await key('MC'); await sleep(200); const was = await mem(); await set(f(e)); await sleep(300); await key('M+'); for (let i = 0; i < 60 && (await mem()) === was; i++) await sleep(200); await sleep(200); const m = await mem(); await set(''); await key('MR'); await sleep(400); return [m, await field()]; };
    const line = async (e) => { await H.calc(e); await sleep(300); return p.evaluate(() => { const l = Array.from(document.querySelectorAll('#history .h-item')).pop(); return [((l.querySelector('.h-res') || l).textContent).replace(/[\s\u202f]/g, ''), (l.querySelector('.h-no') || {}).textContent || '']; }); };
    const bad = [], shown = [];
    for (const [e, m, r3] of [['integrate(e^(sin(x)), 0, 1)', /^M ≈ 1[.,]63186960841\d*$/, /^≈4[.,]895608825\d*$/], ['3 $/lb to €/kg', /^M ≈ \d+[.,]\d{9,} €\/kg$/, /^≈[\d.,]+\D+$/], ['5 $/h to €/h', /^M ≈ \d+[.,]\d{9,} €\/h$/, /^≈[\d.,]+\D+$/]]) {
      const [text, put] = await recall(e); shown.push(text); if (!m.test(text)) bad.push([e, text]);
      const [x3] = await line(put + ' × 3'), [a2, no] = await line('ans × 2'), [n1] = await line(no + ' × 2'), [alone] = await line(put);
      if (!/±5E-\d+/.test(put) || !r3.test(x3) || [x3, a2, n1, alone].some((t) => /±/.test(t) || !/≈/.test(t))) bad.push([e, put, x3, a2, n1, alone]);
      if (/^integrate/.test(e)) { const [, no2] = await line(f(e)), [by] = await line(no2 + ' × 3'); if (by !== x3) bad.push(['#n × 3', by, x3]); }
    }
    C.check(comma ? 'MW05' : 'MW02', 'MR × 3, ans × 2, #n × 2 and MR alone have ≈ and no ±; the memory is shown whole' + (comma ? ' (German)' : ''), !bad.length, [bad, shown]);
    if (comma) continue;
    await recall('integrate(e^(sin(x)), 0, 1)'); const was = await mem(); await set('1'); await sleep(300); await key('M+'); for (let i = 0; i < 40 && (await mem()) === was; i++) await sleep(200);
    C.check('MW03', '1 added to an approximate value of the memory', /^M ≈ 2\.63186960841\d*$/.test(await mem()), await mem());
    const [m, put] = await recall('5±0.1'), [own] = await line(put + ' × 3'), [typed] = await line('(5.00±5E-3) × 3');
    C.check('MW04', 'a ± typed is the value’s own', /^M = 5\.0+±0\.10*$/.test(m) && /15(\.0+)?±0\.30*$/.test(own) && /15(\.0+)?±0\.0150*$/.test(typed), [m, put, own, typed]);
  }
  C.check('MW--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
