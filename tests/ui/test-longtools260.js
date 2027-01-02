// (2.6.0, D-275) Long values of daily life and money (twelve digits, a rate of three decimals, twenty buys) in the tools, with letters at 200 %: 360 px in Japanese, 320 px in German.
//   LO01 what is typed is in sight to its last figure in every box; no name of a box and no choice has a word broken inside
//   LO02 no answer has a number broken in two lines, and nothing goes out of the screen
//   LO03 the line at the bottom shows the whole main answer
//   LO04 12,345.678 kg (thousands and a unit) is an amount of the unit price
//   LO05 the line with the currency stands only where an amount was typed
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-longtools260.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8765), C = counter('LO');
const BUYS = Array.from({ length: 20 }, (_, i) => (12345.5 + i * 111) + ' ' + (1000 + i * 100)).join('\n'), AT = '123,456,789,012';
const TOOLS = [['price', { price: AT, off: '12.5', tax: '10' }], ['percent', { a: AT, b: '987,654,321,098' }], ['unitprice', { p1: '1,234,567.89', q1: '12,345.678 kg', p2: '98,765,432.1', q2: '0.123 kg' }], ['split', { total: AT, n: '37' }], ['loan', { amount: AT, rate: '1.475', years: '35' }],
  ['pnl', { buy: '12,345,678.9', sell: '23,456,789.1', n: '1,234,567', feeBuy: '0.495%', feeSell: '1,234,567' }], ['avgcost', { buys: BUYS }], ['margin', { cash: AT, coll: '98,765,432,109', entry: '12,345.5', n: '1,234,500', now: '9,876.5', cost: '1,234,567' }],
  ['yield', { price: '12,345,678.9', div: '123,456.78', eps: '1,234,567.89', bps: '9,876,543.21' }], ['carry', { amount: AT, rate: '2.875', days: '1,234' }], ['date', { d1: '1926-12-25', n: '999999' }], ['time', { t1: '22:45', t2: '7:15', brk: '1:30' }], ['fxstock', { price: '1,234,567.89', n: '1,234,500', rate: '156.789' }]];
const LOOK = () => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop(), body = p.querySelector('.panel-body'), cut = [], broken = [], lines = (n, a, b) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b); return new Set(Array.from(r.getClientRects(), (q) => Math.round(q.top))).size; };
  const words = (x, re, to) => { const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) for (const m of n.data.matchAll(re)) if (lines(n, m.index, m.index + m[0].length) > 1) to.push(m[0]); };
  for (const i of body.querySelectorAll('.tool-fields input')) if (i.offsetParent && i.value && i.scrollWidth > i.clientWidth + 1) cut.push(i.getAttribute('aria-label') + ' ' + i.value);
  for (const x of body.querySelectorAll('.tool-fields .geo-lbl, .tool-fields .seg button')) if (x.offsetParent) words(x, /[a-zA-ZäöüÄÖÜß]{2,}/g, cut);
  for (const v of body.querySelectorAll('.tool-out .geo-val')) words(v, /[+−]?\d[\d.,]*\d/g, broken);
  for (const x of body.querySelectorAll('.tool-fields *, .tool-out *')) if (x.offsetParent && x.getBoundingClientRect().right > innerWidth + 1) broken.push('out: ' + x.textContent.slice(0, 20));
  const pin = p.querySelector('.pin-ans:not([hidden]) .pin-val');
  return { cut, broken, pin: pin ? pin.scrollWidth <= pin.clientWidth + 1 : null, cur: !!body.querySelector('.tool-cur'), msg: (body.querySelector('.geo-msg') || {}).textContent, out: body.querySelectorAll('.tool-out .geo-val').length };
};
(async () => {
  const b = await chromium.launch(), cut = [], broken = [], pins = [], cur = {}; let unit = null, n = 0;
  for (const [lang, w, numfmt, locale] of [['ja', 360, 'dot', 'ja-JP'], ['de', 320, 'comma', 'de-DE']]) {
    const H = await open(b, BASE, C, { w, h: 780, lang, numfmt, locale, big: true }), P = H.page, own = (k, t) => (numfmt === 'comma' && !/^(?:d1|d2|t1|t2|brk)$/.test(k) ? t.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')) : t);
    for (const [id, v] of TOOLS) {
      await H.tool(id); await sleep(400);
      await P.evaluate((v) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const k of Object.keys(v)) { const x = p.querySelector('[data-k="' + k + '"] :is(input, textarea)'); x.value = v[k]; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } }, Object.fromEntries(Object.entries(v).map(([k, t]) => [k, own(k, t)])));
      await P.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), o = p.querySelector('.tool-out'); return !o.hidden && o.querySelector('.geo-val'); }, null, { timeout: 15000 }).catch(() => {});
      await sleep(900); const r = await P.evaluate(LOOK), at = lang + ' ' + id; n++;
      for (const x of r.cut) cut.push([at, x]); for (const x of r.broken) broken.push([at, x]); if (r.pin === false) pins.push(at); if (!r.out) broken.push([at, 'no answer: ' + r.msg]);
      cur[at] = r.cur; if (id === 'unitprice' && lang === 'ja') unit = [r.msg, r.out];
    }
    await H.ctx.close();
  }
  C.check('LO01', 'what is typed is in sight, the words whole', n === 2 * TOOLS.length && !cut.length, { n, cut });
  C.check('LO02', 'no number broken in two, nothing out of the screen', !broken.length, broken);
  C.check('LO03', 'the line at the bottom has the whole answer', !pins.length, pins);
  C.check('LO04', '12,345.678 kg is an amount', !!unit && !unit[0] && unit[1] === 3, unit);
  C.check('LO05', 'the currency where an amount was typed', cur['de price'] && cur['de loan'] && !cur['de time'] && !cur['de date'] && !cur['de percent'] && !cur['ja price'], cur);
  C.check('LO--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
