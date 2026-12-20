// The money tools against ChatGPT's review of 2.2.0 (12-20, ea55cf53): the tests it proposed (試験案), each written before its fix. The
// tools run in a Node vm of the page (tests/lib/page-vm.cjs), with simpleTool giving back the tool's spec (as check6-strict does).
//   Q34 the maintenance ratio: the room 199, 200 and 201 against the line 200 (cash 10000000000000200 − costs …): "below", "on the line",
//       above, with the ratio shown 19.90 / 20.00 / 20.10 % and the margin-call price's row of the same side; cash 19.999999999999999
//       against the line 20 (entry and now 100, 1 share): below
//   Q35 the shares to buy for a target average: an average just above 1,200 (1200.00000000000001), 1,200 and just below, held 100, target
//       1,000, price 900, unit 100: the shares shown reach the target and a unit less does not (cross products of whole numbers); the price
//       to buy at for 100 shares: 799.99 (the exact bound is below 800)
//   Q42 the percentages: the same number of 309 digits and of 200,000 digits as A and B: 100 %; A = B = 0.(324 zeros)1: 100 %; B = 0: the
//       error of 0; a number of 200,001 significant digits still refused
//   Q43 the position size: capital 2^53 − 1, 2^53, 2^53 + 1, risk 100 %, entry 1, stop 0, unit 1 and 100: the shares shown × the loss of a
//       share = the loss shown, and the value of the position = the shares × the entry
//   Q44 the profit and loss: a profit, 0 and a loss with the tax 20.315 % (bought 10000000000000000, sold 10000000000000001, 100 shares:
//       tax 20, its line not "0 as a loss"); the rates 20.314999999999999, 20.315 and 20.315000000000001 (bought 1, sold 20, 1 share):
//       2 for 20.315 only (15.315 % and 5 % each rounded down), 3 for the others (19 × the rate rounded down)
//   Q45 the unit prices: 1000000000001 and 1000000000000 for 1 piece: B is cheaper (and A, B exchanged: A); 100/3 and 200/6: the same
// Usage: node tests/refactor/money-review220.cjs [checkout] [Q34 Q35 …]     exit 0 only when every case asked for gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const args = process.argv.slice(2), root = path.resolve(args[0] && !/^Q\d+$/.test(args[0]) ? args[0] : '.', 'app/assets');
const only = args.filter((a) => /^Q\d+$/.test(a));
const HOOK = "simpleTool = (id, title, spec) => spec; toast = () => {}; window.qa = { margin: openMarginTool(), avg: openAvgCostTool(), pct: openPercentTool(), pos: openPosSizeTool(), pnl: openPnlTool(), unit: openUnitPriceTool() };";
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 1200))); };
const want = (id) => !only.length || only.includes(id);
const defaults = (spec) => Object.fromEntries(spec.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def == null ? '' : f.def]));
const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK), qJ = pageVm(root, 'ja-JP', 'dot', 'en', [], HOOK); // (qJ: the money of Japan, yen, in English)
const runIn = async (page, tool, v) => { try { return await page[tool].run(Object.assign(defaults(page[tool]), v)); } catch (e) { return { threw: String(e && e.message || e).slice(0, 160) }; } };
const run = (tool, v) => runIn(q, tool, v);
const digits = (s) => String(s || '').replace(/[^\d.]/g, '');
const row = (r, name) => ((r && r.rows) || []).find((x) => x.name === name) || null;
const plain = (s) => String(s || '').replace(/[,\s\u202f]/g, '').replace(/−/g, '-');

(async () => {
  if (want('Q34')) {
    const out = [];
    for (const [room, side, pct] of [[199n, 'below', '19.90'], [200n, 'on', '20.00'], [201n, 'above', '20.10']]) {
      const cost = String(10000000000000200n - room);
      const r = await run('margin', { cash: '10000000000000200', cost, entry: '1000', now: '1000', n: '1', side: 'long', th: '20', gains: 'no' });
      const m = row(r, 'Maintenance ratio'), call = row(r, 'Margin-call price');
      const small = m ? m.small : '';
      const got = /below the line/.test(small) ? 'below' : /on the line/.test(small) ? 'on' : 'above';
      const callSide = call ? (/below the line whatever/.test(call.small) ? 'below' : 'price') : 'none';
      if (got !== side || !m || plain(m.value) !== pct + '%' || (side === 'below') !== (callSide === 'below')) out.push({ room: String(room), got, value: m && m.value, small, call: call && [call.small, call.value], threw: r.threw });
    }
    const r2 = await run('margin', { cash: '19.999999999999999', entry: '100', now: '100', n: '1', side: 'long', th: '20', gains: 'no' });
    const m2 = row(r2, 'Maintenance ratio');
    if (!m2 || !/below the line/.test(m2.small)) out.push({ cash: '19.999999999999999', small: m2 && m2.small, value: m2 && m2.value, threw: r2.threw });
    check('Q34', 'the maintenance ratio against the line from the decimals typed (199 / 200 / 201; 19.999999999999999 against 20)', out.length === 0, out);
  }
  if (want('Q35')) {
    const out = [];
    for (const a0 of ['1200.00000000000001', '1200', '1199.99999999999999']) {
      const r = await run('avg', { mode: 'target', n0: '100', a0, goal: '1000', find: 'n', p: '900', lot: '100' });
      const x = row(r, 'Shares to buy'), xs = x ? BigInt(plain(x.value).replace(/[^\d]/g, '')) : -1n;
      // (reaches the target: (100 × a0 + xs × 900) / (100 + xs) ≤ 1000, in tenths of 10^-14: a0 × 10^14 whole)
      const A = BigInt(a0.replace('.', '').padEnd(a0.indexOf('.') < 0 ? a0.length : a0.indexOf('.') + 14, '0')) * (a0.indexOf('.') < 0 ? 10n ** 14n : 1n);
      const reach = (k) => 100n * A + k * 900n * 10n ** 14n <= 1000n * 10n ** 14n * (100n + k);
      if (xs < 0n || !reach(xs) || reach(xs - 100n)) out.push({ a0, shown: x && x.value, threw: r.threw });
    }
    const r2 = await run('avg', { mode: 'target', n0: '100', a0: '1200.00000000000001', goal: '1000', find: 'p', x: '100' });
    const b = r2 && r2.rows && r2.rows[0];
    if (!b || plain(b.value) !== '799.99') out.push({ price: b && b.value, threw: r2.threw });
    check('Q35', 'the shares to buy reach the target and a unit less does not; the price for 100 shares 799.99', out.length === 0, out);
  }
  if (want('Q42')) {
    const out = [];
    for (const t of ['9'.repeat(309), '9'.repeat(200000), '0.' + '0'.repeat(324) + '1']) {
      const r = await run('pct', { mode: 'of', a: t, b: t });
      const v = r && r.rows && r.rows[0] ? plain(r.rows[0].value) : (r && r.msg) || r.threw;
      if (v !== '100%') out.push({ digits: t.length, got: v });
    }
    const z = await run('pct', { mode: 'of', a: '5', b: '0' });
    if (!z || z.bad !== 'b') out.push({ b0: z });
    const big = await run('pct', { mode: 'of', a: '9'.repeat(200001), b: '1' });
    if (!big || big.bad !== 'a') out.push({ over: big && (big.msg || big.rows) });
    check('Q42', 'the same number of 309 and 200,000 digits, and a tiny one, give 100 %; B = 0 and 200,001 digits refused', out.length === 0, out);
  }
  if (want('Q43')) {
    const out = [];
    for (const cap of ['9007199254740991', '9007199254740992', '9007199254740993']) for (const lot of ['', '100']) {
      const r = await run('pos', { capital: cap, risk: '100', entry: '1', stop: '0', lot, tp: '' });
      const s = row(r, 'Shares'), l = row(r, 'Loss at the stop'), p = row(r, 'Value of the position');
      const S = s && plain(s.value).replace(/[^\d]/g, ''), L = l && plain(l.value).replace(/[^\d.]/g, ''), P = p && plain(p.value).replace(/[^\d.]/g, '');
      if (!S || !L || !P || BigInt(S) !== BigInt(L.split('.')[0]) || BigInt(S) !== BigInt(P.split('.')[0])) out.push({ cap, lot, shares: s && s.value, loss: l && l.value, value: p && p.value, threw: r.threw });
    }
    check('Q43', 'the shares shown × the loss of a share (1) = the loss shown = the value of the position, at 2^53 − 1, 2^53, 2^53 + 1', out.length === 0, out);
  }
  if (want('Q44')) {
    const out = [];
    // (in yen: the money of Japan, no decimals)
    const r = await runIn(qJ, 'pnl', { buy: '10000000000000000', sell: '10000000000000001', n: '100', feeBuy: '', feeSell: '', account: 'taxed', tax: '20.315' });
    const t = row(r, 'Tax');
    if (!t || digits(t.value) !== '20' || /loss/i.test(t.small) || !t.expr) out.push({ tax: t && [t.value, t.small, t.expr], threw: r.threw });
    for (const [rate, tax] of [['20.314999999999999', '3'], ['20.315', '2'], ['20.315000000000001', '3']]) {
      const r2 = await runIn(qJ, 'pnl', { buy: '1', sell: '20', n: '1', feeBuy: '', feeSell: '', account: 'taxed', tax: rate });
      const t2 = row(r2, 'Tax');
      if (!t2 || digits(t2.value) !== tax) out.push({ rate, tax: t2 && [t2.value, t2.small, t2.expr], threw: r2.threw });
    }
    for (const sell of ['10000000000000000', '9999999999999999']) {
      const r3 = await runIn(qJ, 'pnl', { buy: '10000000000000000', sell, n: '100', feeBuy: '', feeSell: '', account: 'taxed', tax: '20.315' });
      const t3 = row(r3, 'Tax');
      if (!t3 || digits(t3.value) !== '0' || t3.expr) out.push({ sell, tax: t3 && [t3.value, t3.small, t3.expr] });
    }
    check('Q44', 'the tax from the exact profit (20 for +100, its line said so); 20.315 % split only for exactly 20.315', out.length === 0, out);
  }
  if (want('Q45')) {
    const out = [];
    const best = async (p1, p2, q1, q2) => { const r = await run('unit', { p1, q1, p2, q2 }); return r && r.rows && r.rows[0] ? r.rows[0].name : (r && (r.msg || r.threw)); };
    const a = await best('1000000000001', '1000000000000', '1', '1'), b = await best('1000000000000', '1000000000001', '1', '1'), c = await best('100', '200', '3', '6');
    if (a !== 'B is cheaper') out.push({ a }); if (b !== 'A is cheaper') out.push({ b }); if (c !== 'The same') out.push({ c });
    check('Q45', 'the unit prices compared exactly: 1000000000001 against 1000000000000 (and exchanged); 100/3 and 200/6 the same', out.length === 0, out);
  }
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || !passed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
