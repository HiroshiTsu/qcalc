// QCalc 2.3.1 (WA-5, the page's side; handoff/integration/fix-wa-android-231.md): what "saved" is said of. The phone tells only that a file was
// saved; which one is the page's to know, also when the page was loaded again while the phone's picker was open. The phone is a stand-in here
// (QalcNative.saveFile; the engine is that of the test server), and its answer is sent as the phone sends it.
//   SW01 "Export data…" left in the picker, the app closed; then the history exported: "History exported", and no time of a data export is kept
//   SW02 "Export data…", the page loaded again meanwhile: the data exported, with its time
//   SW03 a table saved, the page loaded again meanwhile: "Saved", not "History exported"
//   SW04 the same page: the history, and after a cancel the history again
//   SW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-savedwhat231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('SW');
(async () => {
  const b = await chromium.launch();
  const H = await open(b, BASE, C, { lang: 'en' }), p = H.page;
  const phone = () => p.evaluate(() => { window.__saves = []; window.QalcNative = Object.assign(Object.create(window.QalcDev), { saveFile: (name, mime, text) => { window.__saves.push([name, mime, text.length]); } }); });
  // the app closed and opened again (the picker is not of this page)
  const again = async () => { await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || '')); await sleep(700); await phone(); };
  const tell = async (ev) => { await p.evaluate((ev) => window.QalcBridge.receiveEvent(JSON.stringify(Object.assign({ event: 'saved' }, ev))), ev); await sleep(350); };
  const toast = () => p.evaluate(() => { const t = document.getElementById('toast'); return t ? t.textContent.trim() : ''; });
  const last = () => p.evaluate(() => { const t = localStorage.getItem('qalc.backup.last'); return t && t.replace(/^\u0001.*\u0001/, ''); });
  const press = async (sel, text) => { await p.evaluate(([sel, text]) => { const x = Array.from(document.querySelectorAll(sel)).filter((y) => y.offsetParent && (!text || y.textContent.includes(text))).pop(); if (!x) throw new Error('no ' + sel + ' ' + (text || '')); x.click(); }, [sel, text]); await sleep(700); };
  const back = async () => { await p.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } }); };
  const saves = () => p.evaluate(() => window.__saves.map((x) => x[0].replace(/-\d{8}/, '')).join(' '));
  const history = async () => { await back(); if (!await p.evaluate(() => document.body.classList.contains('hwide'))) await press('#btn-hist'); await press('#hist-more'); // (🕘 closes the wide history when it is open)
    await press('#sheet button', 'Export the history'); };
  const data = async () => {
    await back(); await press('#btn-menu'); await p.evaluate(() => Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙').click());
    await p.waitForSelector('.panel.open details.adv-settings', { state: 'attached', timeout: 30000 }); await sleep(900);
    await p.evaluate(() => { document.querySelector('.panel.open details.adv-settings').open = true; }); await sleep(300); await press('.backup-out-row');
    for (let i = 0; i < 40 && !(await saves()); i++) await sleep(200);
  };
  const key = (l) => p.evaluate((l) => { Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === l).click(); }, l);
  const table = async () => { await H.tool('loan'); await H.fill({ amount: '10000', rate: '5', years: '2' }); await sleep(1500); await press('.panel.open button', 'Save as CSV'); };
  await phone();
await p.evaluate(() => { const x = document.getElementById('expr'); x.value = '2+3'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300); await key('='); await sleep(1200); await key('AC'); await sleep(300);

  await data(); const s1 = await saves();
  await again(); // (Android's picker was open; the app was swept away)
  await history(); const s2 = await saves(); await tell({ ok: true });
  const t1 = await toast(), l1 = await last();
  C.check('SW01', 'a data export left behind is not what a later file is taken for', /QCalc-backup\.json/.test(s1) && s2 === 'QCalc-history.csv' && t1 === 'History exported' && l1 === null, { s1, s2, t1, l1 });

  await data(); await again(); await tell({ ok: true });
  const t2 = await toast(), l2 = await last();
  C.check('SW02', 'a data export, the page loaded again meanwhile: said, and its time kept', t2 === 'Data exported' && Number(l2) > 1.7e12, { t2, l2 });

  await table(); const s3 = await saves(); await again(); await tell({ ok: true });
  const t3 = await toast();
  C.check('SW03', 'a table, the page loaded again meanwhile: "Saved"', /QCalc-.*\.csv/.test(s3) && t3 === 'Saved', { s3, t3 });

  await history(); await tell({ ok: false, cancelled: true }); await history(); await tell({ ok: true });
  const t4 = await toast();
  await table(); await tell({ ok: true }); const t5 = await toast();
  C.check('SW04', 'in one page: the history after a cancel, then a table', t4 === 'History exported' && t5 === 'Table saved', { t4, t5 });
  C.check('SW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(1); });
