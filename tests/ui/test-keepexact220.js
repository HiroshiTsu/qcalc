// QCalc 2.2.0 (ChatGPT's review of 12-20, QRF-33): a value of a tool kept in the history keeps its value before it was rounded for showing,
// whatever the digits chosen: the percentages and the profit and loss (rows without an exact value of their own: rowExact, from the
// decimals fmtDigitsDec worked out). On the page with the engine (the history and #n are the engine's).
//   KE01 A = 1, B = 3 in Percentages, kept with 0 decimals and with 3: #n × 300 = 100 both times (it was (33 %) × 300 = 99 and 99.999)
//   KE02 bought 100, sold 100.25, 1 share, no fee, a tax-free account: "+0円" kept; #n × 4 = 1 (it was 0)
//   KE03 the page started again (reload): the same lines give the same answers
//   KE--  no page errors
// The CSV file of such lines: tests/refactor/keep-exact.cjs. Usage: node tests/ui/test-keepexact220.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  // (KE_BEFORE=<folder>: its app.js and qalc-core.js served in place of the server's, to show the test failing before the fix)
  if (process.env.KE_BEFORE) {
    const fs = require('fs'), path = require('path');
    for (const f of ['app.js', 'qalc-core.js']) await H.ctx.route('**/' + f + '*', (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(process.env.KE_BEFORE, f), 'utf8') }));
    await H.page.reload(); await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(600);
  }
  const hist = () => H.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
  // the button under the first row: the line kept
  const keep = async () => {
    const n0 = (await hist()).length;
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('.tool-acts button')).find((b) => b.textContent === '履歴に残す').click(); });
    // (until the line is there: it is worked out again before it is kept, 2.3.1)
    let h = await hist(); for (let i = 0; i < 40 && h.length <= n0; i++) { await sleep(100); h = await hist(); }
    return h.length > n0 ? h[h.length - 1] : null;
  };
  const setDigits = (key, d) => H.page.evaluate(([key, d]) => { localStorage.setItem('qalc.digits.' + key, JSON.stringify(d)); }, [key, d]);
  const got = {};
  // KE01
  for (const n of [0, 3]) {
    await setDigits('percent', { m: 'dec', n, zeros: true });
    await H.tool('percent');
    const r = await H.fill({ mode: 'of', a: '1', b: '3' });
    const k = await keep();
    const c = k ? await H.calc('#' + k.n + '×300') : {};
    got['pct' + n] = { shown: r.rows[0] && r.rows[0].value, n: k && k.n, input: k && k.input, result: k && k.result, approx: k && k.approx, calc: c.result };
  }
  check('KE01', 'A = 1, B = 3 kept with 0 and with 3 decimals: #n × 300 = 100 both times', got.pct0.calc === '100' && got.pct3.calc === '100', got);
  // KE02
  await H.tool('pnl');
  await H.fill({ account: 'nisa', buy: '100', sell: '100.25', n: '1', feeBuy: '', feeSell: '' });
  const k2 = await keep();
  const c2 = k2 ? await H.calc('#' + k2.n + '×4') : {};
  got.pnl = { n: k2 && k2.n, input: k2 && k2.input, result: k2 && k2.result, calc: c2.result };
  check('KE02', 'a profit of 0.25 shown "+0円" kept: #n × 4 = 1', c2.result === '1', got.pnl);
  // KE03
  await H.page.reload();
  await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(800);
  const again = [];
  for (const [n, e, want] of [[got.pct0.n, '×300', '100'], [got.pct3.n, '×300', '100'], [got.pnl.n, '×4', '1']]) { const c = await H.calc('#' + n + e); again.push([n, c.result]); if (c.result !== want) again.push('!'); }
  check('KE03', 'started again: the same lines give 100, 100 and 1', !again.includes('!'), again);
  check('KE--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
