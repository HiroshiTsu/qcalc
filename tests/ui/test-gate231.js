// QCalc 2.3.1 (D-189): what is not read, or read in two ways, is said on the screen and nowhere worked out: the field, its preview, =, a graph.
//   GS01 while typing nothing is scolded that may still become something; = says what is wrong, and no line comes into the history
//   GS02 a unit stays a unit after every value, whatever letter is a variable
//   GS03 a graph of what is not typed to its end is not drawn, and says so
//   GS04 the same when = is pressed at once, before the preview of what was typed has come (EX-1: the preview, 160 ms later, took the reason away)
//   GS-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-gate231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877), C = counter('GS');
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { settings: { angle: 'rad' }, h: 900 }), p = H.page;
  const type = async (t) => { await p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(700); };
  const equals = async () => { await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1100); }; // text-ok: the label = is the same in every language
  const seen = () => p.evaluate(() => ({ msg: (document.getElementById('msg') || {}).innerText || '', rows: document.querySelectorAll('#history .h-item').length, all: document.body.innerText.replace(/\s+/g, ' ') }));
  const bad1 = [];
  for (const [t, want] of [['x2 + 1', /two ways.*x\^2.*x × 2/], ['2x3', /two ways.*2 × 3/], ['5 km to', /missing at “to”/], ['foo(3)', /"foo" is not a function/], ['5 mbox', /“mbox” is not a known/], ['1 = zqw', /“zqw” is not a known/], ['1 MB to Mb', /two ways/], ['integrate(x dx)', /“dx” is not a known/], ['70 kg to N', /./]]) {
    const n = (await seen()).rows; await type(t); await equals(); const s = await seen();
    if (!want.test(s.msg.replace(/\s+/g, ' ')) || s.rows !== n) bad1.push(t + ' → ' + s.msg + ' (' + n + ' → ' + s.rows + ' lines)');
  }
  await type('1 + 1'); { const n = (await seen()).rows; await equals(); if ((await seen()).rows !== n + 1) bad1.push('1 + 1 is no line either: the lines are not counted'); }
  C.check('GS01', 'what cannot be read is said, and is no line', bad1.length === 0, bad1.join(' | '));
  const bad4 = [];
  for (const [t, want] of [['6:2', /two ways.*6:02/], ['x2', /two ways/], ['5 km to', /missing at “to”/], ['2x3', /two ways/]]) for (const wait of [0, 120]) {
    await type('');
    await p.evaluate(async ([v, wait]) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); if (wait) await new Promise((y) => setTimeout(y, wait)); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.dataset.act === 'eq' || k.textContent.trim() === '=').click(); }, [t, wait]); // text-ok: as equals
    await sleep(900); const s = await seen(); if (!want.test(s.msg.replace(/\s+/g, ' '))) bad4.push(t + ' (' + wait + ' ms) → ' + s.msg);
  }
  C.check('GS04', 'the reason stays when = is pressed at once', bad4.length === 0, bad4.join(' | '));
  const bad2 = [];
  await type('t := 3'); await equals();
  for (const t of ['5 Ft to in', '(5) Ft to in', '(2 + 3) Ft to in', 'sqrt(25) Ft to in']) { await type(t); await equals(); const s = await seen(); if (!/60 in/.test(s.all)) bad2.push(t + ' → ' + s.msg); await p.evaluate(() => 0); }
  C.check('GS02', 'five feet are five feet beside a variable t', bad2.length === 0, bad2.join(' | '));
  await H.graph('2D'); const bad3 = [];
  for (const t of ['x+', 'x^', 'sind(x)', 'x2']) { await H.draw(t, ['-4', '4'], 1500); const m = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' ')); if (!/missing at|not a function|not a known|two ways/.test(m)) bad3.push(t + ' → ' + m.slice(0, 160)); }
  C.check('GS03', 'a graph says what it cannot read', bad3.length === 0, bad3.join(' | '));
  C.check('GS--', 'no page errors', (H.errors || []).length === 0, (H.errors || []).join(' | '));
  await b.close(); C.done ? C.done() : process.exit(C.bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
