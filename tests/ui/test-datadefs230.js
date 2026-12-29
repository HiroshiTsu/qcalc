// QCalc 2.3.0 (NG-366, NG-373, D-172): the user's names in the file of "Export data…": saved ones with the names of units and of the engine's own (m, x) and temporary ones (L, h(t), rate), read into an empty
// app: the same values; the saved ones after QCalc is opened again.   DD01 read   DD02 opened again
// It starts its own test server. Usage: node tests/ui/test-datadefs230.js [port, default 8797]
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('its own server');
const path = require('path'), ROOT = path.join(__dirname, '../..'), L = require('../compat/upgrade-2.2.1/lib.cjs');
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
(async () => {
  const S = await L.serve(ROOT, Number(ARGS.opt('port', 8797))), browser = await L.chromium.launch(), F = { locale: 'en-US' };
  const H = await L.start(browser, S.base, Object.assign({ raw: { 'qalc.lang': '"en"', 'qalc.settings': JSON.stringify({ numfmt: 'dot', natural: false, auto_rates: false }) } }, F));
  for (const e of ['m := 3 kg', '5 m', 'L := 2', '5 L', 'x := 4', 'h(t) := m t', 'rate := 0.05']) await H.calc(e, 60000);
  for (const n of ['m', 'x']) {
    await H.page.evaluate(() => document.querySelector('#varsbtn').click()); await L.sleep(2500);
    await H.page.evaluate((v) => document.querySelector('.panel.open .dv-row[data-name="' + v + '"] .dv-more').click(), n); await L.sleep(700);
    await H.page.evaluate(() => document.querySelector('#sheet button[data-key="keep"]').click()); await L.sleep(1500); await H.back();
  }
  const file = await H.saveData(), D = await L.start(browser, S.base, Object.assign({ raw: { 'qalc.lang': '"en"' } }, F));
  await D.readData(file); await L.sleep(1500);
  const ask = async (l) => { const o = {}; for (const e of l) o[e] = String((await D.calc(e, 30000)).result); return o; }, bad = (o, w) => Object.keys(w).filter((k) => o[k] !== w[k]).map((k) => [k, w[k], o[k]]);
  const all = { '2 m': '6 kg', '5 cm': '50 mm', 'h(2)': '6 kg', x: '4', '#4 × 2': '20', '#2 × 2': '30 kg', '5 L': '10' }, one = bad(await ask(Object.keys(all)), all);
  check('DD01', 'the names of the file', !one.length, one);
  await D.restart();
  const kept = { '2 m': '6 kg', x: '4', '5 cm': '50 mm' }, two = bad(await ask(Object.keys(kept)), kept);
  check('DD02', 'the saved ones after a new start', !two.length, two);
  console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
