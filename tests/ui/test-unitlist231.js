// QCalc, after 2.3.1 (UL-1, UL-2 of handoff/integration/fix-more-1b-231.md): the units that the lists offer can be used.
//   UL01 "Convert" of the list of units, after 100 m: to chain (the name of the list, ch, is the PS too); after 1 N: the atomic unit of force
//   UL02 the converter: 2 grains and 2 chains, put into the field from there, are worked out (2 gr is refused: gram or grain)
//   UL03 the converter: 5 min/km is 12 km/h, and 12 km/h 5 min/km (one over it: it said "This cannot be converted")
//   UL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-unitlist231.js
const { chromium, counter, open } = require('./lib-review210.js');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = process.env.BASE || process.argv.find((a) => /^http/.test(a)) || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { lang: 'en', store: { 'lists.tab': 'units' } }), P = H.page;
  const top = "Array.from(document.querySelectorAll('.panel.open')).pop()", field = () => P.evaluate(() => document.getElementById('expr').value);
  const until = (f, a) => P.waitForFunction(f, a, { timeout: 20000 });
  // "Convert" of a unit of the list, by its English name, after what is typed; then what the field says and gives
  const listed = async (typed, title) => {
    await H.calc('0'); await P.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, typed);
    await P.evaluate(() => { document.getElementById('btn-menu').click(); }); await until(() => document.querySelector('#drawer.open'));
    await P.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Lists: functions, units/.test(b.textContent)).click()); // text-ok: the page is in English
    await until(() => document.querySelector('.panel.open .item'));
    await P.evaluate(([title, top]) => { const x = eval(top).querySelector('input'); x.value = title; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [title, top]);
    const at = `Array.from(document.querySelectorAll('.panel.open .item')).find((r) => r.querySelector('.row1').textContent.trim().startsWith(${JSON.stringify(title)}))`;
    await until((at) => { const r = eval(at); return !!r && Array.from(r.querySelectorAll('button')).some((b) => b.textContent === 'Convert'); }, at); // text-ok: the page is in English
    await P.evaluate((at) => Array.from(eval(at).querySelectorAll('button')).find((b) => b.textContent === 'Convert').click(), at); // text-ok: the page is in English
    await sleep(400); return field();
  };
  const said = {}; let ok = true;
  for (const [v, title, want] of [['100 m', 'Chain', /^4\.97/], ['1 N', 'Atomic Unit of Force', /^12137802/], ['1 g', 'Grain', /^15\.43/]]) { const f = await listed(v, title), r = await H.calc(f); said[title] = [f, r.result, r.msg]; ok = ok && want.test(r.result || ''); }
  C.check('UL01', '"Convert" of the list of units', ok, said);
  const conv = async (kind, a, b, v) => { // (the units by their inner names; the value; the row put into the field)
    await H.tool('convert');
    return P.evaluate(async ([kind, a, b, v]) => {
      const until = async (f) => { for (let i = 0; i < 400; i++) { const x = f(); if (x) return x; await new Promise((r) => setTimeout(r, 40)); } return null; }, top = () => Array.from(document.querySelectorAll('.panel.open')).pop();
      const chip = await until(() => top().querySelector('.conv-kinds button[data-kind="' + kind + '"]')); chip.click(); await new Promise((r) => setTimeout(r, 300));
      const [uA, uB] = top().querySelectorAll('.conv-row select'), [vA, vB] = top().querySelectorAll('.conv-row input'), pick = (s, n) => { s.value = n; s.dispatchEvent(new Event('change', { bubbles: true })); return s.value === n; };
      if (!pick(uA, a) || !pick(uB, b)) return { err: 'no unit ' + a + ' ' + b };
      vA.value = ''; vA.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 250));
      vA.value = v; vA.dispatchEvent(new InputEvent('input', { bubbles: true }));
      const row = await until(() => top().querySelector('.tool-out .geo-row') || ((top().querySelector('.geo-msg') || {}).textContent && 'msg'));
      if (row === 'msg') return { b: vB.value, msg: top().querySelector('.geo-msg').textContent };
      row.click(); const use = await until(() => Array.from(document.querySelectorAll('#sheet button')).find((x) => /^Put the expression into/.test(x.textContent))); // text-ok: the page is in English
      use.click(); await until(() => !document.querySelector('.panel.open') && document.getElementById('expr').value); return { b: vB.value, used: document.getElementById('expr').value };
    }, [kind, a, b, v]);
  };
  const g = await conv('Mass', 'gr', 'lb', '2'), c = await conv('Length', 'ch', 'm', '2');
  const g2 = await H.calc(String(g.used)), c2 = await H.calc(String(c.used));
  C.check('UL02', '2 grains and 2 chains of the converter, put into the field', /^0\.000285714/.test(g2.result || '') && /^40\.2336/.test(c2.result || ''), [g, g2, c, c2]);
  const p1 = await conv('Speed', 'min_p_km', 'km_p_h', '5'), p2 = await conv('Speed', 'km_p_h', 'min_p_km', '12');
  C.check('UL03', '5 min/km is 12 km/h, and the other way', p1.b === '12' && p2.b === '5', [p1, p2]);
  C.check('UL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
