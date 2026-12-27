// QCalc 2.3.1 (fix/wa-tools-231): the independent review of 12-27, WA-1, WA-2, WA-3 and WA-7: a value typed or pasted never becomes another one in the tools, without a word.
// The box typed in, the value it stands for and the text shown are three things: a text shown (rounded) is never what the next sum is made of.
//   WA10 777 typed in the second box while the answer for the first is on its way: 777 stays, and the first box follows it (the tool, and the pane above the keys)
//   WA11 the first box emptied: the row of the answer before cannot be tapped any more, at once     WA12 the units swapped while an answer is on its way
//   WA20 heights: 2 × 2 values pasted into the first box are the whole table, 200 m³     WA21 sections: a value that is missing in the paste is said, not filled from the row before
//   WA22 a paste into the middle changes those boxes only     WA23 the same for one row, and for a column in the first box
//   WA24 a row of empty cells between others is a row: the values below it are not moved up beside other cells
//   WA30 fuel: 6000 km/L is 0.0167 L/100 km; swapped, still 6000, and swapped again     WA31 km/L to km/L keeps every digit     WA32 1 km in miles swapped is still 1 km; the kind changed takes the value typed
//   WA33 1/3 and 2 + 3 in the fuel, and a value of 20 digits
//   WA34 (RT-3) 5 JPY in USD, a small amount: = keeps the line, and #1 × 3 is 15 yen (not kept, as the engine's own line had 4 decimals; 100 JPY × 3 was 299.9892)     WA35 (RT-2) 1E100000 km/L: its power of ten, not 100,000 digits
//   WA25 the same in the solid from a profile, the statistics and a matrix
//   WA70 sections at 9007199254740992, …993, …994 m: 2 m³, by both rules     WA71 the same place twice, and one below, are still refused     WA72 steps that differ in the 20th digit are not quite equal: ≈
//   WA73 steps rounded by a spreadsheet are used, and said to be about     WA74 the solid from a profile far out
//   WA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ [ONLY=WA1] node tests/ui/test-watools231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const { keyMode } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('WA'), ONLY = process.env.ONLY || '';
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
  await part('WA34', async () => {
    const H = await conv({ kind: 'Currency', a: 'JPY', b: 'USD', va: '5' }, true), p = H.page; await p.evaluate(() => { const f = document.querySelectorAll('#convpane .cp-row input')[0]; f.focus(); f.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
    let l = []; for (let i = 0; i < 40 && !l.length; i++) { await sleep(250); l = (await H.kept(['history'])).history || []; }
    const h = l[l.length - 1] || {}; await keyMode(p, 'calc').catch(() => {}); await p.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '#1 × 3'; x.dispatchEvent(new Event('input', { bubbles: true })); });
    let t = ''; for (let i = 0; i < 40 && !t; i++) { await sleep(250); t = await p.evaluate(() => (document.getElementById('preview').textContent.match(/¥\S*/) || [''])[0]); }
    C.check('WA34', '5 JPY to USD is kept, and three times it is 15 yen', h.expr === '5 JPY to USD' && /^0\.0\d{4}? USD$|^0\.0\d+ USD$/.test(h.result) && t === '¥15', { h, t }); await H.ctx.close();
  });
  await part('WA35', async () => {
    const H = await conv({ kind: 'fuel', a: 'km/L', b: 'mpgUS', va: '1E100000' }), s = await H.is(); C.check('WA35', '1E100000 km/L', s.b === '2.3521458E100000' && s.row.length < 80, { b: s.b.slice(0, 60), row: s.row.slice(0, 200) }); await H.ctx.close();
  });
  // ---- the volume from measured values
  const sect = async (kept) => {
    const H = await start({ sections: kept }), p = H.page; await H.tool('sections'); await sleep(1200);
    H.is = () => p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return { cells: Array.from(P.querySelectorAll('.sec-table input')).map((i) => i.value), bad: Array.from(P.querySelectorAll('.sec-table input')).flatMap((i, n) => (i.getAttribute('aria-invalid') ? [n] : [])), msg: P.querySelector('.geo-msg').textContent, rows: Array.from(P.querySelectorAll('.geo-out .geo-val')).map((x) => x.textContent), how: P.querySelector('.sec-how').textContent }; });
    H.paste = async (n, t) => { await p.evaluate(([n, t]) => { const i = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.sec-table input')[n], d = new DataTransfer(); d.setData('text', t); d.setData('text/plain', t); i.focus(); i.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, [n, t]); return H.settle(); };
    H.settle = async () => { let was = ''; for (let i = 0; i < 60; i++) { await sleep(300); const x = await H.is(), s = JSON.stringify(x); if (s === was && i > 3 && !/…/.test(s) && (x.rows.length || x.msg)) break; was = s; } return H.is(); }; // (an answer or a message: the engine's first answer can take more than the 1.5 s)
    return H;
  };
  const ones = [['1', '1', '1'], ['1', '1', '1'], ['1', '1', '1']], ROWS = [['0', '0'], ['1', '1'], ['2', '4'], ['3', '9'], ['4', '16']];
  await part('WA20', async () => {
    const H = await sect({ mode: 'grid', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), s = await H.paste(0, '2\t2\n2\t2'), t = await H.paste(0, '1\t1\t1\n1\t\t1\n1\t1\t1\n1\t1\t1');
    // (10 × 10 × 2 = 200; the second: the cells beside the empty corner do not count, two are left: 200)
    C.check('WA20', '2 × 2 heights of 2 on 10 m × 10 m: 200 m³ and four boxes', s.cells.join() === '2,2,2,2' && /^= 200 m³/.test(s.rows[0] || ''), s);
    C.check('WA20', 'an empty height stays empty', t.cells.length === 12 && t.cells[4] === '' && /^= 200 m³/.test(t.rows[0] || ''), t); await H.ctx.close();
  });
  await part('WA21', async () => {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), s = await H.paste(0, '0\t2\n1\n2\t2');
    C.check('WA21', 'the area missing in the second row is asked for', s.cells.join() === '0,2,1,,2,2' && s.bad.join() === '3' && /Row 2: enter the area/.test(s.msg) && !s.rows.length, s); await H.ctx.close();
  });
  await part('WA22', async () => {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), s = await H.paste(3, '5\n6'), t = await H.paste(8, '10\t1\n11\t2\n12\t3');
    C.check('WA22', 'areas pasted from the second row on', s.cells.join() === '0,0,1,5,2,6,3,9,4,16', s); C.check('WA22', 'rows pasted at the end make the table longer', t.cells.join() === '0,0,1,5,2,6,3,9,10,1,11,2,12,3', t); await H.ctx.close();
  });
  await part('WA23', async () => {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), s = await H.paste(0, '0.5\t7'); await H.ctx.close();
    const G = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), t = await G.paste(0, '10\n20\n30');
    C.check('WA23', 'one row changes that row; a column of distances alone leaves the areas empty, and says so', s.cells.join() === '0.5,7,1,1,2,4,3,9,4,16' && t.cells.join() === '10,,20,,30,' && /Row 1: enter the area/.test(t.msg), { s, t }); await G.ctx.close();
  });
  await part('WA24', async () => {
    const H = await sect({ mode: 'grid', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), s = await H.paste(0, '1\t1\n1\t1\n\t\n1\t1\n1\t1\n'), G = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: ROWS }), t = await G.paste(1, '5\n\n7\n');
    // (two squares apart, 100 m³ each; until then the rows moved together: three squares, 300 m³)
    C.check('WA24', 'a row of empty cells in the paste stays a row', s.cells.join() === '1,1,1,1,,,1,1,1,1' && /^= 200 m³/.test(s.rows[0] || ''), s);
    C.check('WA24', 'an empty area in a column pasted beside the distances is asked for, and 7 is not moved up to it', t.cells.join() === '0,5,1,,2,7,3,9,4,16' && t.bad.join() === '3' && /Row 2: enter the area/.test(t.msg), t); await H.ctx.close(); await G.ctx.close();
  });
  await part('WA25', async () => {
    const H = await start({}), p = H.page, paste = async (sel, n, t) => { await p.evaluate(([sel, n, t]) => { const i = Array.from(document.querySelectorAll(sel)).filter((x) => x.offsetParent)[n], d = new DataTransfer(); d.setData('text/plain', t); i.focus(); i.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, [sel, n, t]); await sleep(1500); return p.evaluate((sel) => Array.from(document.querySelectorAll(sel)).filter((x) => x.offsetParent).map((x) => x.value), sel); };
    const text = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' '));
    await H.tool('profile'); await sleep(1200); const S = '.panel.open .sec-table input'; await paste(S, 0, '0\t2\n1\t3\n2\t4'); const f = await paste(S, 1, '5\n\n7');
    C.check('WA25', 'the solid from a profile: an empty size in the column pasted', f.slice(0, 6).join() === '0,5,1,,2,7' && /Row 2/.test(await text()), f.slice(0, 8));
    await H.back(); await H.tool('stats'); await sleep(1200); const T = '.panel.open input[data-cell]'; const w = await paste(T, 0, '1\t10\n\t\n2\t20\n3\t30'), y = await paste(T, 1, '5\n\n7'), said = await text();
    C.check('WA25', 'the statistics: an empty y in the column pasted beside the x; the whole table pasted has no empty row', w.join() === '1,10,2,20,3,30' && y.join() === '1,5,2,,3,7' && /Row 2: enter both x and y/.test(said), { w, y });
    await H.back(); await p.evaluate(() => { const x = document.getElementById('expr'), d = new DataTransfer(); d.setData('text/plain', '1\t2\n3\t4\n5\t6'); x.focus(); x.value = ''; x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await sleep(900);
    await p.evaluate(() => document.querySelector('#sheet.open button[data-key="mat"]').click()); await sleep(900); const B = '.cf-box[data-k^="c"]', m0 = await p.evaluate((B) => Array.from(document.querySelectorAll(B)).map((x) => x.value), B), m = await paste(B, 0, '7\n\n9');
    C.check('WA25', 'a matrix: an empty cell in the column pasted', m0.join() === '1,2,3,4,5,6' && m.join() === '7,2,,4,9,6', { m0, m });
    await H.ctx.close();
  });
  await part('WA70', async () => {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: [['9007199254740992', '1'], ['9007199254740993', '1'], ['9007199254740994', '1']] }), s = await H.settle();
    C.check('WA70', 'three sections 1 m apart, very far out: 2 m³ by both rules', s.msg === '' && s.rows.length === 2 && s.rows.every((x) => /^= 2 m³/.test(x)), s); await H.ctx.close();
    const G = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: [['10^20', '1'], ['10^20 + 1/2', '1'], ['10^20 + 1', '1']] }), t = await G.settle();
    C.check('WA70', 'the same as expressions', t.msg === '' && t.rows.length === 2 && t.rows.every((x) => /^= 1 m³/.test(x)), t); await G.ctx.close();
  });
  await part('WA71', async () => { for (const [rows, at] of [[[['9007199254740993', '1'], ['9007199254740993', '1']], '2'], [[['9007199254740993', '1'], ['9007199254740992', '1']], '2'], [[['√2', '1'], ['2^0.5', '1']], '2'], [[['0', '1'], ['1/3', '2'], ['0.3', '1']], '4']]) {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows }), s = await H.settle(); C.check('WA71', rows.map((r) => r[0]).join(', ') + ': refused', /must grow/.test(s.msg) && s.bad.join() === at && !s.rows.length, s); await H.ctx.close();
  } });
  await part('WA72', async () => {
    for (const [rows, ok, why] of [[[['0', '1'], ['1', '1'], ['2.00000000000000000001', '1']], '≈', 'the last step 10⁻²⁰ longer: about, not ='], [[['0', '0'], ['1/3', '1'], ['2/3', '4']], true, 'thirds are equal steps'], [[['√2', '1'], ['√2 + 1', '1'], ['√2 + 2', '1']], true, 'steps from √2'], [[['0', '1'], ['0.0000000001', '1'], ['0.0000000006', '1']], false, 'NG-747']]) {
      const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows }), s = await H.settle(); C.check('WA72', "Simpson's rule: " + why, s.msg === '' && (ok === '≈' ? /^≈ 2 m³/.test(s.rows[1] || '') : /not equal/.test(s.rows[1] || '') === !ok), s); await H.ctx.close();
    }
  });
  await part('WA73', async () => {
    const H = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: [['0', '1'], ['0.333333333333333', '1'], ['0.666666666666667', '1']] }), s = await H.settle();
    C.check('WA73', "thirds rounded by a spreadsheet: Simpson's rule still, about", /^≈ /.test(s.rows[1] || ''), s); await H.ctx.close();
    const G = await sect({ mode: 'sec', unit: 'm', a: '10', b: '10', grid: ones, rows: [['0', '0'], ['1', '1'], ['2', '4']] }), t = await G.settle(); C.check('WA73', 'equal steps: exactly, =', /^= 8\/3 m³/.test(t.rows[1] || ''), t); await G.ctx.close();
  });
  await part('WA74', async () => {
    const go = async (rows, inner) => { const H = await start({ profile: { unit: 'm', dia: false, smooth: false, rows, inner: inner || [], dens: '' } }); await H.tool('profile'); await sleep(3500); const r = await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return { msg: P.querySelector('.geo-msg').textContent, rows: Array.from(P.querySelectorAll('.geo-out .geo-val')).map((x) => x.textContent) }; }); await H.ctx.close(); return r; };
    const far = await go([['9007199254740992', '1'], ['9007199254740993', '1'], ['9007199254740994', '1']], [['9007199254740993', '0.5'], ['9007199254740994', '0.5']]), near = await go([['0', '1'], ['1', '1'], ['2', '1']], [['1', '0.5'], ['2', '0.5']]);
    C.check('WA74', 'the solid from a profile: the same solid far out has the same values', far.msg === '' && /^= 2π m³/.test(far.rows[0] || '') && JSON.stringify(far) === JSON.stringify(near), { far, near });
    const mixed = await go([['0', '1'], ['100000000000000000', '1'], ['100000000000000001', '1']]), down = await go([['9007199254740993', '1'], ['9007199254740992', '1']]);
    C.check('WA74', 'a short part after a long one is in the exact volume; a position below is refused', /100000000000000001\s*π/.test((mixed.rows[0] || '').replace(/[,\s](?=\d{3})/g, '')) && /must not go down/.test(down.msg), { mixed, down });
  });
  C.check('WA--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String((e && e.stack) || e).slice(0, 900)); process.exit(1); });
