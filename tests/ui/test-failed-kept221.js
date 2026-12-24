// QCalc 2.2.1 (fix/failed-not-kept-221, T6 of appendix D): what the engine did not answer is not kept as its answer
//   FK01 (PG-2) the steps of x² − 5x + 6 = 0: another way chosen while the lines of the first are checked, then the first again: its lines
//        (until then "The steps could not be checked with the engine" until the sheet was closed)
//   FK02 (PG-3) a table of the notes: the engine stopped while a cell was worked out: worked out again with the table (until then the error stayed
//        in the cell, and the total left it out)
//   FK03 (PG-3) a cell that takes too long is asked twice, not at every change of the table
//   FK04 (FK-a) the lines of the notes: the engine stopped while the first line was worked out; another line changed: the first, and the line that
//        uses it, have their answers (until then the error stayed). A line that takes too long is asked twice, then kept
//   FK-- no page errors
// Usage: node test-failed-kept221.js <url>
const { BARE_IN_PAGE } = require('../lib/sent.cjs');
const { chromium } = require('playwright');
const BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8787/'; // (BASE: as tests/ci/invariants.sh gives it to every test of its list)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('fk')) return; sessionStorage.setItem('fk', '1'); localStorage.clear();
      const put = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v));
      put('lang', 'en'); put('moved112', true); put('news', '9.99'); put('defaults115', true); put('settings', { angle: 'rad', natural: false, keep_eq: false, auto_rates: false });
      put('notes', { cur: 0, memos: [{ title: 'T', kind: 'table', lines: [''], table: { cols: [{ n: 'A' }, { n: 'B' }], rows: [['11.25', '1'], ['22.5', '2']] } }] });
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(600);
  // the engine as seen by the page: the answers to the expressions of __fail are taken away (mode 'stop': stopped; 'slow': too long)
  const hook = () => {
    const N = window.QalcNative || window.QalcDev, send = N.send.bind(N);
    window.__fail = null; window.__asked = [];
    N.send = (line) => {
      let o = null;
      try { o = JSON.parse(line); } catch (e) { /* (not one of ours) */ }
      const F = window.__fail;
      if (o && o.cmd === 'calc') window.__asked.push(o.expr);
      if (F && o && o.cmd === 'calc' && window.__bare(o.expr) === window.__bare(F.expr)) { setTimeout(() => window.QalcBridge.receiveText(JSON.stringify(F.mode === 'stop' ? { id: o.id, ok: false, code: 'cancelled', error: 'The calculation was stopped' } : { id: o.id, ok: true, timeout: true, result: '', messages: [] })), 5); return; }
      send(line);
    };
  };
  await page.evaluate(BARE_IN_PAGE); await page.evaluate(hook);

  // ---- FK01
  await page.evaluate(() => { const f = document.getElementById('expr'); f.value = 'x^2 − 5x + 6 = 0'; f.dispatchEvent(new Event('input', { bubbles: true })); });
  await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  await page.waitForFunction(() => !!document.querySelector('#history .h-steps .step-chip[data-step="steps"]'), null, { timeout: 30000 });
  await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip[data-step="steps"]')).pop().click());
  const done = () => page.waitForFunction(() => { const m = document.querySelector('#sheet .st-msg'); return m && !/…$/.test(m.textContent); }, null, { timeout: 60000 });
  await page.waitForFunction(() => document.querySelectorAll('#sheet .st-tabs button').length >= 2, null, { timeout: 60000 });
  await page.evaluate(() => document.querySelectorAll('#sheet .st-tabs button')[1].click());
  await done();
  await page.evaluate(() => document.querySelectorAll('#sheet .st-tabs button')[0].click());
  await sleep(300); await done();
  const st = await page.evaluate(() => ({ on: document.querySelectorAll('#sheet .st-tabs button')[0].getAttribute('aria-pressed'), lines: document.querySelectorAll('#sheet .st-line').length, msg: document.querySelector('#sheet .st-msg').textContent.slice(0, 90) }));
  check('FK01', 'steps: another way chosen while the first is checked, then the first again: its lines', st.on === 'true' && st.lines >= 1, st);
  await page.evaluate(() => document.querySelector('#sheet .st-close').click()); await sleep(400);
  // ---- FK02, FK03
  const look = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.innerText.replace(/\s+/g, ' '); });
  const type = async (was, now) => {
    await page.evaluate(([was, now]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), i = Array.from(p.querySelectorAll('input, textarea')).find((x) => x.value === was); i.value = now; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }, [was, now]);
    await sleep(2500);
  };
  await page.evaluate(() => { window.__fail = { expr: '(11.25) + (22.5)', mode: 'stop' }; });
  await page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="memo"]').click(); });
  await sleep(2500);
  const first = await look();
  await page.evaluate(() => { window.__fail = null; });
  await type('1', '3');
  const then = await look();
  check('FK02', 'the total of a column whose first asking was stopped, after another cell is changed', !/33\.75/.test(first) && /33\.75/.test(then), { first: first.slice(0, 400), then: then.slice(0, 400) });
  await page.evaluate(() => { window.__fail = { expr: '(3) + (2)', mode: 'slow' }; window.__asked = []; });
  await type('11.25', '12'); // (column B is worked out again too: 3 + 2 is kept, so its cell is changed)
  await page.evaluate(() => { window.__fail = { expr: '(4) + (2)', mode: 'slow' }; });
  await type('3', '4'); await type('12', '13'); await type('13', '14'); await type('14', '15');
  const n = await page.evaluate(() => window.__asked.filter((e) => window.__bare(e) === '4+2').length);
  check('FK03', 'a sum that takes too long: asked twice, then kept', n === 2, n);
  // ---- FK04: a new memo of lines, in the page's storage, the page loaded again
  await page.evaluate(() => { window.qalcPause(); localStorage.setItem('qalc.notes', JSON.stringify({ cur: 0, memos: [{ title: 'L', lines: ['11.25 + 1', '22.5 + 2', '#1 × 2'] }] })); });
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await page.evaluate(BARE_IN_PAGE); await page.evaluate(hook);
  await page.evaluate(() => { window.__fail = { expr: '11.25 + 1', mode: 'stop' }; });
  await page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="memo"]').click(); });
  await sleep(2500);
  const lines = () => page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.note-res')).map((x) => x.textContent));
  const l1 = await lines();
  await page.evaluate(() => { window.__fail = null; });
  await type('22.5 + 2', '22.5 + 3');
  const l2 = await lines();
  await page.evaluate(() => { window.__fail = { expr: '7.5 + 1', mode: 'slow' }; window.__asked = []; });
  await type('11.25 + 1', '7.5 + 1'); await type('22.5 + 3', '22.5 + 4'); await type('22.5 + 4', '22.5 + 5'); await type('22.5 + 5', '22.5 + 6');
  const slow = await page.evaluate(() => window.__asked.filter((e) => window.__bare(e) === '7.5+1').length);
  check('FK04', 'the lines: asked again after the engine stopped; too long: asked twice', /stopped/.test(l1[0]) && /12\.25/.test(l2[0]) && /24\.5/.test(l2[2]) && slow === 2, { l1, l2, slow });
  check('FK--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
