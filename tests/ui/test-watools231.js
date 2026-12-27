// QCalc 2.3.1 (fix/wa-tools-231): the independent review of 12-27, WA-1, WA-2, WA-3 and WA-7: a value typed or pasted never becomes another one in the tools, without a word.
// The box typed in, the value it stands for and the text shown are three things: a text shown (rounded) is never what the next sum is made of.
//   WA10 777 typed in the second box while the answer for the first is on its way: 777 stays, and the first box follows it (the tool, and the pane above the keys)
//   WA11 the first box emptied: the row of the answer before cannot be tapped any more, at once     WA12 the units swapped while an answer is on its way
//   WA30 fuel: 6000 km/L is 0.0167 L/100 km; swapped, still 6000, and swapped again     WA31 km/L to km/L keeps every digit     WA32 1 km in miles swapped is still 1 km; the kind changed takes the value typed
//   WA33 1/3 and 2 + 3 in the fuel, and a value of 20 digits
//   WA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ [ONLY=WA1] node tests/ui/test-watools231.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const { keyMode } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = counter('WA'), ONLY = process.env.ONLY || '';
const plain = (t) => String(t).replace(/[\s,\u00a0\u202f\u2009]/g, '').replace(/−/g, '-');
(async () => {
  const b = await chromium.launch();
  const start = (store) => open(b, BASE, C, { settings: { angle: 'rad' }, lang: 'en', store: store || {} });
  const part = async (id, f) => { if (!id.startsWith(ONLY)) return; try { await f(); } catch (e) { C.check(id, 'the part ran', false, String((e && e.stack) || e).slice(0, 500)); } };
  // ---- the converter: its boxes, in the tool and in the pane
  const conv = async (kept, pane) => {
    const H = await start({ conv: kept }), p = H.page, root = pane ? '#convpane' : '.panel.open';
    if (pane) await keyMode(p, 'conv'); else await p.evaluate(() => window.qalcOpen('convert'));
    H.is = () => p.evaluate((root) => { const P = Array.from(document.querySelectorAll(root)).pop(), v = P.querySelectorAll('.conv-row input, .cp-row input'), s = P.querySelectorAll('.conv-row select, .cp-row select'); return { a: v[0].value, b: v[1].value, ua: s[0].value, ub: s[1].value, row: ((P.querySelector('.tool-main') || {}).innerText || '').replace(/\n/g, ' ') }; }, root);
    H.put = (i, t) => p.evaluate(([root, i, t]) => { const P = Array.from(document.querySelectorAll(root)).pop(), f = P.querySelectorAll('.conv-row input, .cp-row input')[i]; f.focus(); f.value = t; f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [root, i, t]);
    H.press = (sel) => p.evaluate(([root, sel]) => { Array.from(document.querySelectorAll(root)).pop().querySelector(sel).click(); }, [root, sel]);
    H.settle = async () => { let was = ''; for (let i = 0; i < 60; i++) { await sleep(250); const s = JSON.stringify(await H.is()); if (s === was && i > 3) break; was = s; } return H.is(); };
    // (the answers of the engine for a sum that has the text t are held here, but for the first ones (pass), until go() gives them to the page)
    H.hold = (t, pass) => p.evaluate(([t, pass]) => {
      const D = window.QalcDev, s = D.send.bind(D), Q = window.QalcBridge, r = Q.receiveText.bind(Q), ids = new Set(); let n = 0; window.__held = []; window.__open = false;
      D.send = (m) => { let o = {}; try { o = JSON.parse(m); } catch (e) { } if (o.cmd === 'calc' && String(o.expr).includes(t) && n++ >= pass) ids.add(o.id); return s(m); };
      Q.receiveText = (l) => { let o = {}; try { o = JSON.parse(l); } catch (e) { } if (!window.__open && ids.has(o.id)) { window.__held.push(l); return undefined; } return r(l); };
      window.__go = () => { window.__open = true; for (const l of window.__held.splice(0)) r(l); };
    }, [t, pass]);
    H.held = async () => { for (let i = 0; i < 100; i++) { if (await p.evaluate(() => window.__held.length)) return true; await sleep(50); } return false; };
    for (let i = 0; i < 80 && !(await H.is().catch(() => ({}))).ua; i++) await sleep(150);
    await H.settle(); return H;
  };
  await part('WA10', async () => { for (const pane of [false, true]) {
    const H = await conv({ kind: 'Length', a: 'km', b: 'mi', va: '5' }, pane), was = await H.is();
    await H.hold('(1*km)', 0); await H.put(0, '1'); const held = await H.held(); // (the last answer for 1 km has come from the engine, and waits)
    await H.put(1, '777'); await H.page.evaluate(() => window.__go()); const seen = []; for (let i = 0; i < 10; i++) { seen.push((await H.is()).b); await sleep(15); }
    const s = await H.settle();
    C.check('WA10', '777 typed while the answer for 1 km is on its way (' + (pane ? 'pane' : 'tool') + ')', was.a === '5' && held && seen.every((x) => x === '777') && s.b === '777' && /^1250\.46/.test(plain(s.a)), { held, seen: Array.from(new Set(seen)), s });
    await H.ctx.close();
  } });
  await part('WA11', async () => {
    const H = await conv({ kind: 'Length', a: 'km', b: 'mi', va: '5' }), p = H.page, row = await p.evaluate(() => { const r = document.querySelector('.panel.open .tool-main').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await H.put(0, ''); await p.mouse.click(row[0], row[1]); await sleep(60);
    const sheet = await p.evaluate(() => !!document.querySelector('#sheet.open')); const s = await H.settle();
    C.check('WA11', 'the first box emptied: the row before is dead at once, then gone', !sheet && s.b === '' && s.row === '', { sheet, s }); await H.ctx.close();
  });
  await part('WA12', async () => {
    const H = await conv({ kind: 'Length', a: 'km', b: 'mi', va: '5' }); await H.hold('(2*km)', 0); await H.put(0, '2'); const held = await H.held(); await H.press('.conv-swap'); await H.page.evaluate(() => window.__go()); const at = await H.is(), s = await H.settle();
    C.check('WA12', '2 km typed, swapped before its answer came: 2 km still', held && s.ua === 'mi' && s.ub === 'km_c' && s.b === '2' && /^1\.2427/.test(s.a), { at, s }); await H.ctx.close();
  });
  await part('WA30', async () => { for (const pane of [false, true]) {
    const H = await conv({ kind: 'fuel', a: 'km/L', b: 'L/100km', va: '6000' }, pane), one = await H.is(); await H.press('.conv-swap'); const two = await H.settle(); await H.press('.conv-swap'); const three = await H.settle();
    C.check('WA30', '6000 km/L swapped, and swapped again (' + (pane ? 'pane' : 'tool') + ')', plain(one.b) === '0.0167' && two.ua === 'L/100km' && plain(two.a) === '0.0167' && plain(two.b) === '6000' && three.ua === 'km/L' && plain(three.a) === '6000' && plain(three.b) === '0.0167', { one, two, three }); await H.ctx.close();
  } });
  await part('WA31', async () => {
    const H = await conv({ kind: 'fuel', a: 'km/L', b: 'km/L', va: '10000000000000001' }), s = await H.is(); await H.press('.conv-swap'); const t = await H.settle();
    C.check('WA31', '10000000000000001 km/L in km/L: every digit, swapped too', plain(s.b) === '10000000000000001' && plain(s.row).split('=').length === 2 && plain(t.a) === '10000000000000001' && plain(t.b) === '10000000000000001', { s, t }); await H.ctx.close();
  });
  await part('WA32', async () => {
    const H = await conv({ kind: 'Length', a: 'km', b: 'mi', va: '1' }); const got = []; for (let i = 0; i < 5; i++) { await H.press('.conv-swap'); got.push(await H.settle()); }
    const ok = got.every((s, i) => plain(i % 2 ? s.a : s.b) === '1' && /^0\.62137119/.test(i % 2 ? s.b : s.a)), again = await H.kept(['conv']);
    await H.put(1, '3'); const typed = await H.settle(); await H.press('[data-kind="Mass"]'); const mass = await H.settle();
    C.check('WA32', '1 km swapped five times is 1 km; 3 typed in the second box is what the next kind converts', ok && plain(typed.a) !== '3' && plain(mass.a) === '3', { got, again, typed, mass }); await H.ctx.close();
  });
  await part('WA33', async () => {
    const H = await conv({ kind: 'fuel', a: 'km/L', b: 'mpgUS', va: '1' }), out = []; for (const t of ['1/3', '2 + 3', '12345678901234567890', '0', '-5', '1/0']) { await H.put(0, t); const s = await H.settle(); out.push([t, plain(s.b)]); }
    // (km/L × 3.785411784 / 1.609344, by hand: 1/3 → 0.784, three digits below 1; 5 → 11.76; the third with BigInt below)
    const want = (n, d) => { const q = (BigInt(n) * 3785411784n * 1000n * 1000n * 2n / (BigInt(d) * 1609344000n * 1000n * 10n) + 1n) / 2n, t = q.toString().padStart(3, '0'); return (t.slice(0, -2) + '.' + t.slice(-2)).replace(/\.?0+$/, ''); };
    C.check('WA33', 'expressions, 20 digits, and what is no fuel economy', out[0][1] === '0.784' && out[1][1] === want(5, 1) && out[2][1] === want('12345678901234567890', 1) && out.slice(3).every((x) => x[1] === ''), { out, want: [want(1, 3), want(5, 1), want('12345678901234567890', 1)] }); await H.ctx.close();
  });
  C.check('WA--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String((e && e.stack) || e).slice(0, 900)); process.exit(1); });
