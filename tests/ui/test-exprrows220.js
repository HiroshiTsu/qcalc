// QCalc 2.2.0 (D-060【３】): the rows of the solid from a profile and of the statistics, with their expressions, for the net of the change
// from exprNum / exprIn (12 significant digits of a JavaScript number) to the decimals as typed. Not a test with checks of its own: it
// writes what the page shows (each row's name, value and expression) in the form of tests/refactor/money-tools.cjs --out, so that the
// rows before and after a change are compared (the same, or each change with its reason), and tests/refactor/expr-values.py works each
// expression out with the engine and compares it with its row.
// The page gives its rows only on the test server (window.QalcDev.rows, set here before the tool is opened).
//   profile: the three examples, straight and smooth (the cup with its inner profile; the shaft in iron; the vase with a shrinkage of
//            12.5 %), and a profile of long numbers (1234567890123.5 mm, 17 digits), straight and smooth
//   stats:   one column with 13- and 17-digit values; two columns with a line, a parabola, an exponential and a power, predicted at
//            x = 2.5 and at 1234567890123.5; the five distributions with parameters of many digits, a range and a quantile
// Usage: node tests/ui/test-exprrows220.js http://127.0.0.1:8787/ <out.json>     exit code 0 when every case gave its rows
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = ARGS.base(8787), OUT = ARGS.words()[0] || '';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];

async function rowsOf(browser, key, state, tool) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'ja-JP' });
  await ctx.addInitScript(([st, k]) => {
    try {
      if (sessionStorage.getItem('xr')) return; sessionStorage.setItem('xr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify('ja')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
      localStorage.setItem(k, JSON.stringify(st));
    } catch (e) { }
  }, [state, tool === 'profile' ? 'qalc.profile' : 'qalc.stats']);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(key + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  await page.evaluate(async (tool) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    window.QalcDev.rows = [];
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /道具/.test(b.textContent)).click(); await wait(900);
    const re = tool === 'profile' ? /輪郭/ : /統計/;
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => re.test(b.textContent)).click();
  }, tool);
  // (until the rows stop changing: the engine works the exact volume and the distributions out one after the other)
  let rows = [], same = 0;
  for (let i = 0; i < 80 && same < 4; i++) {
    await sleep(500);
    const now = await page.evaluate(() => JSON.stringify(window.QalcDev.rows || []));
    same = now === JSON.stringify(rows) && rows.length ? same + 1 : 0;
    rows = JSON.parse(now);
  }
  // (each run of the tool gives its rows again: the rows of the last run, after the last reset to fewer)
  await ctx.close();
  return rows;
}

(async () => {
  const browser = await chromium.launch();
  const out = {};
  try {
    const long = [['0', '1234567890123.5'], ['12345678901234567', '1234567890123.5'], ['12345678901234567', '0.5'], ['24691357802469134', '2']];
    const P = (rows, o) => Object.assign({ unit: 'mm', dia: true, smooth: false, shrink: '', rows, inner: [], dens: '', dv: '' }, o || {});
    const profiles = [
      ['shaft', P([['0', '20'], ['30', '20'], ['30', '12'], ['70', '12']], { dens: 'iron' })],
      ['cup', P([['0', '6'], ['10', '8']], { unit: 'cm', inner: [['0.5', '5.4'], ['10', '7.6']] })],
      ['vase', P([['0', '8'], ['6', '14'], ['14', '10'], ['20', '6'], ['24', '7']], { unit: 'cm', shrink: '12.5' })],
      ['cupdens', P([['0', '6'], ['10', '8']], { unit: 'cm', inner: [['0.5', '5.4'], ['10', '7.6']], dens: 'own', dv: '1.23456789012345' })],
      ['long', P(long, { unit: 'mm' })]];
    for (const [name, st] of profiles) for (const smooth of [false, true]) {
      const key = 'ja-dot/profile.' + name + '.' + (smooth ? 'smooth' : 'straight');
      out[key] = { rows: await rowsOf(browser, key, Object.assign({}, st, { smooth }), 'profile') };
      console.log(key, out[key].rows.length);
    }
    const one = (vals) => ({ mode: 'data', cols: 1, rows: vals.map((v) => [v]) });
    const two = (pts, px, model) => ({ mode: 'data', cols: 2, rows: pts.map((p) => p.map(String)), px: px || '', model: model || 'linear' });
    const D = (k, Pv, a, b, q) => ({ mode: 'dist', cols: 1, rows: [['1']], dist: { k, P: { [k]: Pv }, at: { [k]: { a: a || '', b: b || '', q: q || '' } } } });
    const stats = [
      ['one.long', one(['1000000000001', '-1000000000000', '12345678901234567', '3.5', '2'])],
      ['one.small', one(['0.1', '0.2', '0.30000000000000004', '7'])],
      ['two.linear', two([[1, 2.5], [2, 4.25], [3, 6.5], [4, 8.75], [5, 10.5]], '2.5', 'linear')],
      ['two.linear.far', two([[1, 2.5], [2, 4.25], [3, 6.5], [4, 8.75], [5, 10.5]], '1234567890123.5', 'linear')],
      ['two.quad', two([[1, 1], [2, 4.1], [3, 8.9], [4, 16.2], [5, 24.8]], '2.5', 'quad')],
      ['two.exp', two([[1, 2], [2, 4.1], [3, 7.9], [4, 16.3]], '2.5', 'exp')],
      ['two.power', two([[1, 1.5], [2, 6.1], [3, 13.4], [4, 24.2]], '2.5', 'power')],
      ['two.big', two([[1700000000, 1.25], [1700000001, 2.5], [1700000002, 3.75], [1700000003, 5.5]], '1700000001.5', 'linear')],
      ['dist.norm', D('norm', { mu: '0.1234567890123456789', sd: '1.5' }, '-1.25', '2.0000000000001', '0.9999999999999')],
      ['dist.binom', D('binom', { n: '20', p: '0.3333333333333' }, '2', '7', '0.5')],
      ['dist.pois', D('pois', { lam: '3.1415926535897932' }, '1', '5', '0.25')],
      ['dist.t', D('t', { df: '7' }, '-1.5', '1.5', '0.975')],
      ['dist.chisq', D('chisq', { df: '4' }, '0.5', '9.4877', '0.95')]];
    for (const [name, st] of stats) {
      const key = 'ja-dot/stats.' + name;
      out[key] = { rows: await rowsOf(browser, key, st, 'stats') };
      console.log(key, out[key].rows.length);
    }
  } catch (e) { errors.push('exception: ' + (e && e.stack || e)); }
  await browser.close();
  if (OUT) fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  for (const k of Object.keys(out)) console.log((out[k].rows.length ? 'PASS ' : 'FAIL ') + k + '  its rows');
  const empty = Object.keys(out).filter((k) => !out[k].rows.length);
  console.log(JSON.stringify({ cases: Object.keys(out).length, rows: Object.values(out).reduce((a, c) => a + c.rows.length, 0), empty, errors: errors.slice(0, 5) }));
  process.exitCode = errors.length || empty.length ? 1 : 0;
})();
