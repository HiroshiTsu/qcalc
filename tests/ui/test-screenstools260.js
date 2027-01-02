// (2.6.0, handoff/next-260/SCREENS.md 03, 10, 14, 35) what ChatGPT's review of the pictures of 2027-01-02 found in the tools of money and the statistics.
//   SN03 an amount without a unit is said beside its box as the number of pieces it is taken for; with a unit nothing
//   SN10 the amount with tax says what it is rounded to, and the currency where no 円 stands at it
//   SN14 a pasted table with two readings: each choice shows its rows as a table; the one chosen goes in
//   SN15 three columns pasted into two: said with the rows pasted, and beside the button that pastes them
//   SN35 3割5分 is 35 %
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-screenstools260.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8765), C = counter('SN');
(async () => {
  const b = await chromium.launch();
  const go = async (id, o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, lang: 'ja', locale: 'ja-JP' }, o)); await H.tool(id); await sleep(700); return H; };
  const put = async (P, v) => { for (const k of Object.keys(v)) await P.evaluate(([k, t]) => { const x = document.querySelector('.panel.open [data-k="' + k + '"] input'); x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [k, v[k]]); await sleep(1800); };
  let H = await go('unitprice'), P = H.page;
  await put(P, { p1: '298', q1: '500', p2: '498', q2: '6個' });
  const read = () => P.evaluate(() => ['q1', 'q2'].map((k) => { const s = document.querySelector('.panel.open [data-k="' + k + '"] .tool-read'); return s ? s.textContent : ''; }));
  const a = await read(); await put(P, { q1: '500 g', q2: '1 kg' }); const c = await read();
  C.check('SN03', 'what an amount without a unit is taken for', /500 個/.test(a[0]) && !a[1] && !c[0] && !c[1], [a, c]);
  await H.ctx.close();
  const out = () => P.evaluate(() => { const o = document.querySelector('.panel.open .tool-out'); return [o.querySelector('small:not(.tool-cur)').textContent, (o.querySelector('.tool-cur') || { textContent: '' }).textContent, o.querySelector('.geo-val').textContent]; });
  H = await go('price'); P = H.page; await put(P, { price: '1980', off: '3割5分', tax: '10' }); const ja = await out(); await H.ctx.close();
  H = await go('price', { lang: 'de', locale: 'de-DE', numfmt: 'comma' }); P = H.page; await put(P, { price: '1980', off: '35', tax: '10' }); const de = await out(); await H.ctx.close();
  C.check('SN10', 'the rounding and the currency at the answer', /1円未満は切り捨て/.test(ja[0]) && !ja[1] && /0,01 EUR/.test(de[0]) && /EUR/.test(de[1]), [ja, de]);
  C.check('SN35', '3割5分 is 35 %', ja[2] === '1,415円' && /1\.415,70/.test(de[2]), [ja[2], de[2]]);
  H = await go('stats', { numfmt: 'dot' }); P = H.page;
  await P.evaluate(() => { const x = document.querySelector('.panel.open [data-cell="0,0"]'), d = new DataTransfer(); x.focus(); d.setData('text/plain', '1,5\n2,5\n3,5'); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await sleep(800);
  const ways = await P.evaluate(() => Array.from(document.querySelectorAll('#sheet.open [data-key^="w"]')).map((q) => Array.from(q.querySelectorAll('tr')).map((r) => Array.from(r.cells).map((x) => x.textContent))));
  await P.evaluate(() => document.querySelector('#sheet.open [data-key="w1"]').click()); await sleep(900);
  const cells = await P.evaluate(() => Array.from(document.querySelectorAll('.panel.open [data-cell]')).slice(0, 4).map((x) => x.value));
  // (three columns into two: said with what was pasted, and in the sheet that asks)
  const paste = async (t) => { await P.evaluate((t) => { const x = document.querySelector('.panel.open [data-cell="0,0"]'), d = new DataTransfer(); x.focus(); d.setData('text/plain', t); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, t); await sleep(900); };
  await paste('1\t5\t9\n2\t5\t9'); const told = await P.evaluate(() => Array.from(document.querySelectorAll('.toast, #toast')).map((x) => x.textContent).join()); await paste('a\tb\tc\n1\t5\t9'); const asked = await P.evaluate(() => { const s = document.querySelector('#sheet.open .stat-read-sum'); return s ? s.textContent : ''; });
  C.check('SN15', 'columns that are not used are said where it is decided', /2 行/.test(told) && /2 列だけ/.test(asked), { told, asked });
  C.check('SN14', 'the ways to read a table, as tables', ways.length === 2 && ways.some((w) => JSON.stringify(w) === '[["1","5"],["2","5"],["3","5"]]') && ways.some((w) => w.every((r) => r.length === 1)) && cells.some((x) => x === '5'), { ways, cells });
  await H.ctx.close();
  C.check('SN--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
