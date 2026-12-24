// (2.3.0, fix/entry-222) The textbook input keeps what is typed and reads it as the field does.
//   TB01 an expression it has no notation for (#1, a definition) in the field, then keys: they are added to it (NG-640: 2+#1, + 7 was ans+7 = 47)
//   TB02 a box still empty is kept as □, also when the app is closed and opened (NG-641)
//   TB03 an expression typed on a hardware keyboard, and pasted, has the answer of the same text in the one-line field (NG-642: 2^10 was 0)
//   TB04 a composition cut short by a key does not stop what is typed after it
//   TB05 the natural display: all selected is seen; a caret after a space at the end is seen (NG-645, NG-648)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-textbook222.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const E = require('./lib-entry222.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('TB');
const TEXTS = ['7+8', '2^10', '2^3^2', '1e3', '1/3', 'sqrt(2)+1', 'sin(30)', '3 km + 5 m', '5 m to cm', '2pi', 'abs(-3)', '10 mod 3', 'log(100)', '1 hour + 30 min', '[1, 2; 3, 4]*2', 'max(1, 2)', 'integrate(x^2, 0, 1)', '１２＋３', '√(2)×3', '5×6÷2', '60 km/h to m/s', 'cos(60°)', '12:30'];
(async () => {
  const b = await chromium.launch();
  const page = async (settings) => { const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings }); await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']); if (settings.textbook) await H.page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }); await sleep(900); return H; };
  const key = async (p, k) => { await p.evaluate((k) => [...document.querySelectorAll('#grid .key, #toolbar .key')].find((x) => x.textContent.trim() === k && x.offsetParent).click(), k); await sleep(350); }; // text-ok: a key
  const see = (p) => p.evaluate(E.look), pre = (p) => p.evaluate(() => document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim());
  try {
    let H = await page({ natural: true, textbook: true }), p = H.page;
    for (const k of ['8', '×', '5', '=']) await key(p, k); await sleep(1500);
    await key(p, 'AC'); await key(p, '2'); await key(p, '+');
    const at = await p.evaluate(() => { const r = document.querySelector('#history .h-no').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await p.touchscreen.tap(at[0], at[1]); await sleep(600);
    await key(p, '+'); await key(p, '7'); const one = await see(p); await key(p, '='); await sleep(1500);
    const h = ((await H.kept(['history'])).history || []).slice(-1)[0] || {}, first = ((await H.kept(['history'])).history || []).find((x) => x.expr === '2+#1+7') || h;
    C.check('TB01', '2 + #1 + 7 is 49', one.v === '2+#1+7' && String(first.result) === '49', { one: one.v, line: [first.expr, first.result] });
    await key(p, 'AC'); for (const k of ['1', '2', '+', '√']) await key(p, k); const box = await see(p); await sleep(900); await p.reload(); await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 60000 }); await sleep(1500); const after = await see(p);
    C.check('TB02', '12 + √□ is there after the app is opened again', box.v === '12+√(□)' && after.v === box.v && /placeholder/.test(after.tex || ''), [box.v, after.v, after.tex]);
    const cdp = await H.ctx.newCDPSession(p); await key(p, 'AC');
    for (const t of ['１', '１２']) await cdp.send('Input.imeSetComposition', { text: t, selectionStart: t.length, selectionEnd: t.length }); await sleep(200);
    await key(p, '+'); await p.keyboard.type('30', { delay: 20 }); await sleep(500); const ime = await see(p);
    C.check('TB04', 'typed after a composition cut short: ' + ime.v, E.squash(ime.v) === '12+30', ime.v);
    // the answers of the one-line field first, each asked twice (the engine may be starting)
    const L = await page({ natural: false }), want = {}, bad = [];
    const ask = async (P, put) => { let r = ''; for (let i = 0; i < 12; i++) { await sleep(300); const t = await pre(P); if (t && t === r) break; r = t; } return r; };
    const put = (P, t) => P.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
    for (const t of TEXTS) { await put(L.page, ''); await sleep(300); await put(L.page, t); want[t] = await ask(L.page); }
    for (const t of TEXTS) for (const how of ['typed', 'pasted']) {
      await key(p, 'AC');
      if (how === 'typed') await p.keyboard.type(t, { delay: 15 }); else { await p.evaluate((t) => navigator.clipboard.writeText(t), t); await p.keyboard.press('Control+v'); }
      const r = await ask(p); if (r !== want[t] || !r) bad.push([how, t, want[t], r, (await see(p)).v]);
    }
    C.check('TB03', TEXTS.length + ' expressions typed and pasted: the answers of the one-line field', !bad.length, bad);
    await L.ctx.close(); await H.ctx.close();
    H = await page({ natural: true }); p = H.page;
    await p.keyboard.type('12+3', { delay: 20 }); await sleep(400); await p.keyboard.press('Control+a'); await sleep(400); const all = await see(p), shown = await p.evaluate(() => !document.querySelector('.entry').classList.contains('nat-same'));
    await key(p, 'AC'); await p.keyboard.type('ln ', { delay: 20 }); await sleep(400); const sp = await see(p);
    C.check('TB05', 'all selected is seen, and the caret after a space', shown && all.b - all.a === 4 && sp.v === 'ln ' && !sp.caret, { shown, all: [all.a, all.b], sp: [sp.v, sp.caret] });
    await H.ctx.close();
  } catch (e) { C.check('TB..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('TB--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
