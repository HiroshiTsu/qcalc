// QCalc 2.2.1 (fix/reset-replace-221; RS-2, QCalc実装3): "Reset all settings" and "Replace <= >= != -> as you type", which is kept apart from the
// other settings (qalc.symreplace). Until then the box went off while the setting stayed on, and a setting that was off stayed off.
//   RR01 the setting on (as at the first start): after the reset the box is on, and <= typed becomes ≤
//   RR02 the setting off: after the reset the box is on and <= becomes ≤, also after a start again
//   RR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-resetreplace221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RR');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [id, store] of [['RR01', {}], ['RR02', { symreplace: false }]]) {
      const H = await open(browser, BASE, C, { store });
      const typed = async () => { await H.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = ''; }); await H.page.keyboard.type('1<=2'); return H.page.evaluate(() => document.getElementById('expr').value); };
      const before = await typed();
      await H.menu('settings'); await sleep(1200);
      const box = () => H.page.evaluate((t) => { const r = Array.from(document.querySelectorAll('.panel.open .setting')).find((x) => x.textContent.includes(t)); return r ? r.querySelector('input').checked : null; }, H.L('t.replace-with-as-you-type.73a4fa')); // text-ok: the text by its id, in the language of the page
      const box0 = await box();
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('button.btn')).pop().click(); });
      await sleep(900);
      await H.page.evaluate(() => { document.querySelectorAll('#sheet.open button')[0].click(); });
      await sleep(1000);
      const box1 = await box();
      await H.page.reload(); await sleep(4000);
      const after = await typed(), on = id === 'RR01';
      C.check(id, 'the setting ' + (on ? 'on' : 'off') + ', then "Reset all settings": the box on, and <= becomes ≤', before === (on ? '1≤2' : '1<=2') && box0 === on && box1 === true && after === '1≤2', { before, box0, box1, after });
      await H.ctx.close();
    }
  } catch (e) { C.check('RR..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('RR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
