// (2.3.0, NG-664) ⌫ in the textbook input at the end of an expression that came as a whole: Undo after AC, the history.
//   TK01 taken away key by key: () in one press, 5×() in three   TK02 what is typed after ⌫ goes on there: 2^34 ⌫ 56 + 1 is 2^356+1, 1/3 ⌫ 56 + 1 is 1/56+1
//   TK03 (2.5.0) deeper than MathLive takes (128): 300 brackets stay in the field, and the next keys go behind them (they took their place)   TK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-textbookback230.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
(async () => {
  const C = counter('TK'), b = await chromium.launch(), one = [], two = [];
  const H = await open(b, BASE, C, { lang: 'en', settings: { natural: true, textbook: true, auto_rates: false } }), p = H.page;
  await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }); await sleep(1500);
  const val = () => p.evaluate(() => document.getElementById('expr').value);
  const tap = async (t) => { const ok = await p.evaluate((t) => { const k = [...document.querySelectorAll('#grid .key')].find((x) => x.offsetParent && x.textContent.trim() === t); if (!k) return false; for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch' })); return true; }, t); if (!ok) throw new Error('no key ' + t); await sleep(70); }; // text-ok: the signs of the keys
  for (const [keys, n] of [['(', 1], ['5×(', 3], ['√', 1], ['12+(', 4], ['1÷3', 3]]) {
    await tap('AC'); for (const k of keys) await tap(k); await tap('AC');
    const undone = await p.evaluate(() => { const u = [...document.querySelectorAll('.undo')].find((x) => x.offsetParent); if (u) u.click(); return !!u; }); await sleep(300);
    const way = [await val()]; for (let i = 0; i < 7 && way[way.length - 1]; i++) { await tap('⌫'); way.push(await val()); }
    if (!undone || !way[0] || way.length - 1 !== n) one.push([keys, undone, way, n]);
  }
  for (const [t, want] of [['1/3', '1/56+1'], ['1/34', '1/356+1'], ['2^34', '2^356+1'], ['(1+2)×3', '(1+2)×56+1']]) {
    await tap('AC'); await p.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(250);
    for (const k of '⌫56+1') await tap(k);
    const v = await val(); if (v.replace(/\s/g, '') !== want) two.push([t, v, want]);
  }
  const sines = 'sin('.repeat(300) + '1' + ')'.repeat(300);
  await tap('AC'); await p.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, sines); await sleep(400);
  for (const k of '+7') await tap(k);
  const deep = await val(); await tap('AC'); for (const k of '2+3') await tap(k); const after = await val();
  C.check('TK01', 'Undo, then ⌫', !one.length, one);
  C.check('TK02', '⌫, then the next keys', !two.length, two);
  C.check('TK03', '300 levels deep, then the next keys', deep.replace(/\s/g, '') === sines + '+7' && after.replace(/\s/g, '') === '2+3', [deep.length, deep.slice(-12), after]);
  C.check('TK--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
