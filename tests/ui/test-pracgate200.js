// QCalc 2.0.0 (the owner's request of 12-07 15:00: what was put off; the proposal of the report 9-3) — the gate prac_many of the practical
// calculations of IT: more than 10 lines at once. Free in 2.0.0 (PRO_GATES.prac_many = 'free', the owner's choice to come); set to 'pro' on
// the test page (qalc.dev.gates) it refuses 11 lines for who has no Pro and keeps 10
//   PG01 as shipped (free): 12 addresses aggregated, 12 times converted
//   PG02 the gate set to 'pro', no Pro: 11 lines refused with the reason, 10 lines worked out; with Pro (?pro=all): 11 lines worked out
// Usage: node test-pracgate200.js <url>
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const C = counter(), check = C.check;
const nets = (n) => Array.from({ length: n }, (_, i) => '10.0.' + i + '.0/24').join('\n');
const times = (n) => Array.from({ length: n }, (_, i) => String(1700000000 + i * 3600)).join('\n');
(async () => {
  const browser = await chromium.launch();
  let H = await open(browser, BASE, C, { w: 412, h: 900, pro: false, lang: 'ja' });
  await H.openTool('prac'); await H.mode('v4a');
  let a = await H.set({ x: nets(12) });
  await H.mode('time');
  let b = await H.set({ x: times(12) });
  check('PG01', 'as shipped: 12 lines at once for everyone', !a.err && !!a.ans && !b.err && !!b.ans, [a.err, a.ans, b.err]);
  await H.page.evaluate(() => { localStorage.setItem('qalc.dev.gates', JSON.stringify({ prac_many: 'pro' })); });
  await H.page.reload(); await sleep(2500);
  await H.openTool('prac'); await H.mode('v4a');
  a = await H.set({ x: nets(11) });
  const a10 = await H.set({ x: nets(10) });
  await H.ctx.close();
  H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  await H.page.evaluate(() => { localStorage.setItem('qalc.dev.gates', JSON.stringify({ prac_many: 'pro' })); });
  await H.page.reload(); await sleep(2500);
  await H.openTool('prac'); await H.mode('v4a');
  const p11 = await H.set({ x: nets(11) });
  check('PG02', 'gate set to pro: 11 refused without Pro, 10 fine; with Pro 11 fine; no page errors', /11 行以上をまとめて計算するのは QCalc Pro の機能です/.test(a.err || '') && !a10.err && !!a10.ans && !p11.err && !!p11.ans && C.errors.length === 0, [a.err, a10.err, p11.err, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
