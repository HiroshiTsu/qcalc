// QCalc 2.3.1 (fix/defined-5-231, T-24): a name just made, changed, taken back or read from the store is known to the next = , however long the engine takes to list the names.
// The list of the names (user_defs) is held back 1.5 s here, as it is by an answer of 200,000 digits that is written out before it. Until 2.3.0 the next = did not wait:
// a := √2, then a^2 at once was 10,000 m⁴ (a: the are), without a word.
//   ND01 a := √2, a^2 at once: 2      ND02 f(x) := x/7, f(14): 2      ND03 Undo of b := 7, b × 2: not 14 any more
//   ND04 keys pressed while = waits come after it, in their order: a^2 = + 1 =: 3      ND05 the app started again, a^2 at once: 2
//   ND08 h := 7 deleted in the list of variables, h × 2 at once: not 14; ND09 named another way there (t := 6 is now g), g^2 at once: 36; ND10 its Undo, t^2 at once: 36
//   ND12 the wait is said      ND11 the preview of w := 8, w^2 typed at once: 64      ND06 the list refused once by the engine: asked for again      ND07 without a definition = is not held up      ND-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-namerace231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', settings: { natural: false } }), p = H.page;
  const slow = (ms) => p.evaluate((ms) => {
    const D = window.QalcDev; window.__late = ms; window.__asked = 0; window.__refuse = 0; if (D.__held) return; D.__held = true; const send = D.send.bind(D);
    D.send = (m) => { let o = {}; try { o = JSON.parse(m); } catch (e) { } if (o.cmd !== 'user_defs' || !window.__late) return send(m);
      window.__asked++; if (window.__refuse > 0) { window.__refuse--; setTimeout(() => window.QalcBridge.receiveText(JSON.stringify({ id: o.id, ok: false, error: 'refused by the test' })), 200); return undefined; }
      setTimeout(() => send(m), window.__late); return undefined; };
  }, ms);
  const lines = () => p.evaluate(() => JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^\u0001g\d+\u0001/, '')).map((h) => [h.expr, h.result]));
  const type = (t) => p.evaluate((t) => { const f = document.getElementById('expr'); f.value = t; f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
  const key = (k) => p.evaluate((k) => { const x = Array.from(document.querySelectorAll('#grid .key')).find((y) => y.textContent.trim() === k); for (const t of ['pointerdown', 'pointerup', 'click']) x.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true })); }, k); // text-ok: keys
  const until = async (n) => { for (let i = 0; i < 200; i++) { const l = await lines(); if (l.length >= n) return l; await sleep(50); } return lines(); };
  const eq = async (t) => { const n = (await lines()).length; await type(t); await key('='); return (await until(n + 1)).slice(n); };
  const is = (l, want) => l.length === 1 && String(l[0][1]).replace(/[\s,\u202f\u2009]/g, '') === want;
  await eq('1+1'); await slow(1500);
  await eq('a:=√2'); let r = await eq('a^2'); C.check('ND01', 'a := √2, a^2 at once', is(r, '2'), r);
  await sleep(3500); await eq('f(x):=x/7'); r = await eq('f(14)'); C.check('ND02', 'f(x) := x/7, f(14) at once', is(r, '2'), r);
  await sleep(3500); await eq('k:=5'); await eq('k+1'); await sleep(3500);
  await eq('b:=7'); await p.evaluate(() => { const x = document.querySelector('#toast button, .toast button'); if (x) x.click(); }); await sleep(150);
  r = await eq('b×2'); C.check('ND03', 'Undo of b := 7, b × 2 at once (b is the bit or the barn again, not 7)', r.length === 1 && !/^14$/.test(r[0][1]) && /b/.test(r[0][1]), r);
  await sleep(3500); { await eq('n:=4'); const n = (await lines()).length; await type('n^2'); await key('='); await sleep(700); const said = await p.evaluate(() => document.getElementById('preview').textContent), l = (await until(n + 1)).slice(n), then = await p.evaluate(() => document.getElementById('preview').textContent); C.check('ND12', '= waits for the names: said (Calculating…), and gone with the answer', /Calculating/.test(said) && is(l, '16') && !/Calculating/.test(then), [said, l, then]); }
  await sleep(3500); await eq('c:=3'); { const n = (await lines()).length; await type('c^2'); await key('='); await sleep(100); for (const k of ['+', '1', '=']) await key(k); const l = (await until(n + 2)).slice(n); C.check('ND04', 'c^2 = + 1 =, pressed while the first = waits', l.length === 2 && l[0][1] === '9' && l[1][1] === '10', l); }
  await sleep(3500); await p.evaluate(() => { window.__refuse = 1; }); await eq('d:=√3'); r = await eq('d^2'); C.check('ND06', 'the list refused once: asked for again', is(r, '3'), r);
  await sleep(3500); { const t = Date.now(); r = await eq('2+3'); C.check('ND07', '= without a definition before it is not held up', is(r, '5') && Date.now() - t < 1200, [r, Date.now() - t]); }
  // (in the list of variables: the menu of a row, then back to the field and = with no wait)
  const at = async (name, act) => { await p.evaluate(() => localStorage.setItem('qalc.lists.tab', JSON.stringify('defs'))); await p.evaluate(() => document.querySelector('#varsbtn').click());
    await p.waitForSelector('.dv-row[data-name="' + name + '"] .dv-more', { state: 'attached', timeout: 20000 }); await p.evaluate((n) => document.querySelector('.dv-row[data-name="' + n + '"] .dv-more').click(), name); await sleep(400);
    await p.evaluate((a) => document.querySelector('#sheet.open button[data-key="' + a + '"]').click(), act); };
  const back = () => p.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); });
  await eq('h:=7'); await sleep(3500); await at('h', 'del'); await back(); r = await eq('h×2');
  C.check('ND08', 'h := 7 deleted in the list, h × 2 at once (h is the hour again, not 7)', r.length === 1 && !/14/.test(r[0][1]) && /h|min|s/.test(r[0][1]), r);
  await sleep(3500); await eq('t:=6'); await sleep(3500); await at('t', 'ren'); await sleep(400);
  await p.evaluate(() => { const i = document.querySelector('#sheet.open input'); i.value = 'g'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#sheet.open button.accent').click(); });
  await sleep(2200); await back(); r = await eq('g^2'); C.check('ND09', 't := 6 is now called g, g^2 at once (not the gram)', is(r, '36'), r);
  await sleep(4500); { const undo = await p.evaluate(() => { const x = document.querySelector('#toast button, .toast button'); if (x) x.click(); return !!x; }); await sleep(100);
    r = await eq('t^2'); C.check('ND10', 'Undo of the new name, t^2 at once (not the tonne)', undo && is(r, '36'), [undo, r]); }
  await sleep(3500); await eq('w:=8'); await type('w^2'); { let t = ''; for (let i = 0; i < 100 && !/64/.test(t); i++) { await sleep(60); t = await p.evaluate(() => document.getElementById('preview') ? document.getElementById('preview').textContent : ''); } C.check('ND11', 'the preview of w^2 typed at once', /64/.test(t), t); }
  // the app started again: the list held back from the first request on
  await p.addInitScript(() => { const t = setInterval(() => { const D = window.QalcDev; if (!D || D.__held || !D.send) return; clearInterval(t); D.__held = true; const send = D.send.bind(D); D.send = (m) => (/"cmd":"user_defs"/.test(m) ? (setTimeout(() => send(m), 1500), undefined) : send(m)); }, 1); });
  await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  r = await eq('a^2'); C.check('ND05', 'the app started again, a^2 at once', is(r, '2'), r);
  C.check('ND--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
