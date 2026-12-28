// The value before rounding of each row of a tool (2.2.0, fix/result-rounding: QRF-27 of ChatGPT's final review of 12-15), on the page.
//   RS01  the split tool with 1 significant digit: 10,000 yen for 3 in steps of 100, the shares rounded up (3,400) and down (3,300) both
//         shown "3,000円"; each row tapped says its own value before rounding (3,400円, 3,300円). 2.1.1 looked the value up by the text shown,
//         found two, and said none
//   RS02  the price tool with 2 significant digits (1,499 yen and 10 % tax: 1,648 shown 1,600円): its value before rounding as before
//   RS--  no page errors
// Usage: node tests/ui/test-result220.js [url]   (exit 0 only when every case ran and passed)
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const tapRow = (H, re) => H.page.evaluate(async (src) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), row = Array.from(P.querySelectorAll('.tool-out .geo-row')).find((r) => new RegExp(src).test(r.querySelector('.geo-name').textContent));
  if (!row) return null;
  row.click(); await wait(500);
  const s = document.querySelector('#sheet.open');
  const t = s ? s.textContent : null;
  if (s) { window.qalcBack(); await wait(300); }
  return t;
}, re.source);
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto', store: { 'digits.split': { m: 'sig', n: 1 } } });
    await H.tool('split');
    const r = await H.fill({ total: '10000', n: '3', unit: '100' });
    const up = await tapRow(H, /切り上げ|1 人分/), down = await tapRow(H, /切り捨て/);
    check('RS01', '1 significant digit: the shares 3,400 and 3,300 both shown 3,000円; tapped, each says its value before rounding', r.rows[0].value === '3,000円' && r.rows[2].value === '3,000円' && /丸める前：3,400円/.test(up || '') && /丸める前：3,300円/.test(down || ''), { rows: r.rows.map((x) => [x.name, x.value]), up, down });
    await H.ctx.close();
    const P = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto', store: { 'digits.price': { m: 'sig', n: 2 } } });
    await P.tool('price');
    const p = await P.fill({ price: '1499', tax: '10' });
    const t = await tapRow(P, /税込/);
    check('RS02', 'the price with 2 significant digits: 1,600円 with its value before rounding 1,648円, as before', /丸める前：1,648円/.test(t || ''), { rows: p.rows.map((x) => [x.name, x.value]), t });
    await P.ctx.close();
  } finally { await browser.close(); }
  check('RS--', 'no page errors', C.errors.length === 0, C.errors);
  C.done();
  if (C.passed + C.failed !== 3) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
