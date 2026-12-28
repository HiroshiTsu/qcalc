// QCalc 2.0.0 (the owner's request of 12-07 15:00: what was put off; the proposal of the report 9-3) — the gate prac_many of the practical
// calculations of IT: more than 10 lines at once. QCalc Pro (PRO_GATES.prac_many = 'pro', the owner's choice of 12-07 23:58): it refuses
// 11 lines for who has no Pro and keeps 10; with Pro 12 lines are worked out; set to 'free' on the test page (qalc.dev.gates) all go
//   PG01 as shipped (Pro), no Pro: 11 addresses refused with the reason, 10 worked out; 11 times refused, 10 converted; with Pro
//        (?pro=all): 12 addresses aggregated, 12 times converted
//   PG02 the gate set to 'free' on the test page, no Pro: 12 lines worked out; no page errors
// Usage: node test-pracgate200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const nets = (n) => Array.from({ length: n }, (_, i) => '10.0.' + i + '.0/24').join('\n');
const times = (n) => Array.from({ length: n }, (_, i) => String(1700000000 + i * 3600)).join('\n');
(async () => {
  const browser = await chromium.launch();
  const REF = /11 行以上をまとめて計算するのは QCalc Pro の機能です/;
  let H = await open(browser, BASE, C, { w: 412, h: 900, pro: false, lang: 'ja' });
  await H.openTool('prac'); await H.mode('v4a');
  const a11 = await H.set({ x: nets(11) });
  const a10 = await H.set({ x: nets(10) });
  await H.mode('time');
  const b11 = await H.set({ x: times(11) });
  const b10 = await H.set({ x: times(10) });
  await H.ctx.close();
  H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  await H.openTool('prac'); await H.mode('v4a');
  const p12 = await H.set({ x: nets(12) });
  await H.mode('time');
  const q12 = await H.set({ x: times(12) });
  await H.ctx.close();
  check('PG01', 'as shipped (Pro): no Pro, 11 refused and 10 worked out (addresses and times); with Pro 12 lines worked out',
    REF.test(a11.err || '') && !a10.err && !!a10.ans && REF.test(b11.err || '') && !b10.err && !!b10.ans && !p12.err && !!p12.ans && !q12.err && !!q12.ans,
    [a11.err, a10.err, b11.err, b10.err, p12.err, q12.err]);
  H = await open(browser, BASE, C, { w: 412, h: 900, pro: false, lang: 'ja' });
  await H.page.evaluate(() => { localStorage.setItem('qalc.dev.gates', JSON.stringify({ prac_many: 'free' })); });
  await H.page.reload(); await sleep(2500);
  await H.openTool('prac'); await H.mode('v4a');
  const f12 = await H.set({ x: nets(12) });
  check('PG02', 'gate set to free on the test page: 12 lines worked out without Pro; no page errors', !f12.err && !!f12.ans && C.errors.length === 0, [f12.err, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
