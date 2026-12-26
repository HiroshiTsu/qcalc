// QCalc 2.3.0 (fix/tool-values-230): the values of the shapes and of the measured volumes on the screen, with the app's engine.
//   TS01 (NG-742) an ellipse of 100 × 1: the perimeter 400.11, kept with all its digits (400.10983297…); 3 × 2 as before, by the sum; with units and in German
//   TS02 (NG-742) an ellipsoid of 39.96 × 418.7 × 380.6 m: 1031550 m² (1030000 before)
//   TS03 (NG-746) an exact value that the screen rounds has "≈" (1.901 × 2.189), one it does not round "=" (4 × 3; 0.5 × 0.5)
//   TS04 (NG-746) the same in the volume from measured values
//   TS05 (NG-748) fuel economy kept from the converter: #1 of it is that quantity (36.19 mpg (US) = 15.38 km/L; an area until then)
//   TS06 (NG-746, NG-749) the converter: "≈" for a rounded value and "=" for a whole one; −5 °C with its sign, °C and not oC
//   TS07 (NG-750) rates a week old or more: said after = too, and in the converter; when new rates come, the converter open shows their time and no word of the old
//   TS08 (NG-751, NG-752) a formula of one's own: 5 % is 0.05 (y = x + 1 is 1.05, 6 until then), 3割 0.3; a value with an x of its own is refused (0 until then)
//   TS09 (NG-753) a table of the notes: 1,234.5 typed in a cell is one value (+ 2 is 1236.5, [3 236.5] until then), 1.234,5 in German; −5 °C + 10 K, an empty cell, 5%
//   TS10 (NG-755) a temperature below absolute zero: said after = (−300 °C to K was −26.85 K with no word), refused by the converter and by pV = nRT; −273.15 °C, −40 °C as before
//   TS12 (NG-757) 3 km to m in the notes, used by a total, its name, ans and #1, and in a table: refused until then
//   TS11 (NG-756) a line of the notes says what its "," does, as the field does: 1,234.5 + 1 was [1 235.5] with no word
//   TS-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolvalues230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('TS');
(async () => {
  const browser = await chromium.launch();
  for (const [lang, locale, flat, solids] of [['en', 'en-US', ['Ellipse', 'Rectangle'], 'Ellipsoid'], ['de', 'de-DE', ['Ellipse', 'Rechteck'], 'Ellipsoid']]) {
    const secs = { mode: 'sec', unit: 'in', a: '10', b: '10', grid: [['1', '1'], ['1', '1']], rows: [['0', '50.5'], ['2.5', '3336'], ['3', '123.456']].map((r) => r.map((x) => (lang === 'de' ? x.replace('.', ',') : x))) };
    const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', store: { sections: secs } }), p = H.page;
    const F = (x) => (lang === 'de' ? String(x).replace('.', ',') : String(x)), same = (t) => (lang === 'de' ? t.replace(/,/g, '.') : t);
    const vals = async (sizes) => {
      await p.evaluate((z) => { const i = Array.from(document.querySelectorAll('.panel.open .geo-sizes input')).filter((x) => x.offsetParent); z.forEach((v, k) => { i[k].value = v; i[k].dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, sizes.map(F));
      let t = '', n = 0;
      for (let i = 0; i < 80 && n < 4; i++) { await sleep(300); const u = await p.evaluate(() => JSON.stringify(Array.from(document.querySelectorAll('.panel.open .geo-out .geo-row')).filter((x) => x.offsetParent).map((x) => x.dataset.value || ''))); n = u === t ? n + 1 : 0; t = u; }
      return JSON.parse(t).map(same);
    };
    const pick = async (name) => { await p.evaluate((name) => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), find = () => Array.from(q.querySelectorAll('.geo-chip')).find((x) => x.offsetParent && x.textContent.trim() === name); let c = find(); if (!c) { const m = q.querySelector('.geo-more'); if (m) m.click(); c = find(); } c.click(); }, name); await sleep(500); }; // text-ok: the name of the shape
    try {
      await H.tool('flat'); await sleep(1200); await pick(flat[0]);
      let v = await vals(['100', '1']); C.check('TS01', lang + ' 100 × 1', v[1] === '≈ 400.11', v);
      v = await vals(['100 cm', '1 cm']); C.check('TS01', lang + ' 100 cm × 1 cm', /^≈ (?:400\.11 cm|4\.0011 m)$/.test(v[1]), v);
      v = await vals(['3', '2']); C.check('TS01', lang + ' 3 × 2, by the sum', v[1] === '≈ 15.8654', v);
      await pick(flat[1]);
      v = await vals(['1.901', '2.189']); C.check('TS03', lang + ' 1.901 × 2.189', v[0] === '≈ 4.16129' && v[1] === '= 8.18', v);
      v = await vals(['0.5', '0.5']); C.check('TS03', lang + ' 0.5 × 0.5', /^= (?:0\.25|1\/4 = 0\.25)$/.test(v[0]) && v[1] === '= 2', v);
      await H.back(); await H.tool('solids'); await sleep(1200); await pick(solids);
      v = await vals(['39.96 m', '418.7 m', '380.6 m']); C.check('TS02', lang + ' a flat ellipsoid', /^≈ (?:1031550 m²|1\.03155 km²)$/.test(v[1]), v);
      await H.back(); await H.tool('sections'); await sleep(2500);
      const s = same((await p.evaluate(() => document.querySelector('.panel.open .geo-out .geo-val').innerText)).replace(/\s+/g, ' ')).replace(/,/g, '.');
      C.check('TS04', lang + ' measured: ≈ where it is rounded', /^≈ 5097\.99 in³ ≈ 0\.0835411 m³ ≈ 83\.5411 L$/.test(s), s);
      await H.back(); await H.tool('convert'); await sleep(1500);
      const conv = (k, a, b, v) => p.evaluate(async ([k, a, b, v]) => { // (the answer's row)
        const w = (m) => new Promise((x) => setTimeout(x, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), S = P.querySelectorAll('.conv-row select'), I = P.querySelectorAll('.conv-row input');
        P.querySelector('.conv-kinds [data-kind="' + k + '"]').click(); await w(100); S[0].value = a; S[1].value = b; S[0].dispatchEvent(new Event('change', { bubbles: true })); I[0].value = v; I[0].dispatchEvent(new InputEvent('input', { bubbles: true })); await w(1500);
        return { row: (P.querySelector('.tool-out .geo-row') || { textContent: '' }).textContent, msg: P.querySelector('.geo-msg').textContent, when: P.querySelector('.conv-rates').textContent };
      }, [k, a, b, F(v)]);
      const t = []; for (const a of [['Temperature', 'oC', 'oF', '-5'], ['Temperature', 'oF', 'oC', '-40'], ['Length', 'km_c', 'mi', '1'], ['Length', 'mi', 'km_c', '1'], ['fuel', 'L/100km', 'mpgUS', '6.5']]) t.push(same((await conv(...a)).row));
      C.check('TS06', lang + ' the sign, and °C', t.join(' | ') === '−5 °C= 23 °F | −40 °F= −40 °C | 1 km≈ 0.62137119 mi | 1 mi= 1.609344 km | 6.5 L/100 km≈ 36.19 mpg (US)', t);
      await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.tool-out .geo-row').click()); await sleep(600);
      await p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).find((x) => [x.dataset.key, x.dataset.k, x.dataset.act].includes('keep')).click()); await sleep(1500);
      const c1 = await conv('Currency', 'USD', 'EUR', '100');
      // (the app's own reply of the bridge: new rates have come)
      const c2 = await p.evaluate(async () => { const w = (m) => new Promise((x) => setTimeout(x, m)); window.QalcDev.updateRates = (id) => setTimeout(() => window.QalcBridge.receive({ id, ok: true, updated: 1, total: 1, failed: [], time: Math.floor(Date.now() / 1000) }), 0);
        const P = Array.from(document.querySelectorAll('.panel.open')).pop(); P.querySelector('.conv-rates a').click(); await w(500); Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.btn.primary').click(); await w(2000); return { msg: P.querySelector('.geo-msg').textContent, when: P.querySelector('.conv-rates').textContent }; });
      await H.back(); await H.back(); await sleep(500);
      const k = same((await H.calc('#1 to km/L')).shown).replace(/(\d)[\s\u202f\u2009\u00a0](?=\d)/g, '$1'); C.check('TS05', lang + ' fuel economy kept', /15\.3846153846\d* km\/L/.test(k), k);
      const late = /^⚠ .*\d+/.test(c1.msg); C.check('TS07', lang + ' the converter, old rates and new ones', late && !c2.msg && c1.when !== c2.when, { c1, c2 });
    } catch (e) { C.check('TS..', lang + ' ' + String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  { const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US' }), one = [];
    for (const e of ['100 USD to EUR', '100 USD to EUR', '5 JPY + 3 JPY', '2 + 3']) one.push(/It has been \d+ days|rates/.test((await H.calc(e)).msg));
    C.check('TS07', 'the calculator, each time: with two currencies, not with one or none', one.join() === 'true,true,false,false', one); await H.ctx.close(); }
  { const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US' }), p = H.page; await H.tool('physics'); await sleep(1000);
    const own = (v) => p.evaluate(async (v) => { const w = (m) => new Promise((x) => setTimeout(x, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), put = (i, t) => { i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); };
      const s = P.querySelector('.phys-sel'); s.value = 'own:new'; s.dispatchEvent(new Event('change', { bubbles: true })); await w(200); put(P.querySelector('.phys-own input'), 'y = x + 1'); await w(400); Array.from(P.querySelectorAll('.phys-find button')).find((b) => b.textContent.trim() === 'y').click(); await w(200); // text-ok: the quantity's own letter, y
      put(P.querySelector('input[aria-label="x"]'), v); await w(2000); const m = P.querySelector('.geo-out-main'); return m && m.offsetParent ? m.dataset.value : '! ' + P.querySelector('.geo-msg').textContent; }, v);
    await own('1'); const g = []; for (const v of ['5 %', '3割', '−5', '１．５', 'x']) g.push(await own(v));
    C.check('TS08', 'values of a formula of one’s own', /= 1\.05$/.test(g[0]) && /= 1\.3$/.test(g[1]) && g[2] === '−4' && /= 2\.5$|^2\.5$/.test(g[3]) && /^! .*x/.test(g[4]), g); await H.ctx.close(); }
  for (const [lang, locale, big] of [['en', 'en-US', '1,234.5'], ['de', 'de-DE', '1.234,5']]) {
    const rows = [[big, '2', ''], ['-5 °C', '10 K', ''], ['', '7', ''], ['5%', '1', ''], ['(3)', '1 000', '']], memo = { id: 1, title: 'M', lines: ['1'], kind: 'table', table: { cols: [{ n: 'A', f: '' }, { n: 'B', f: '' }, { n: 'S', f: 'A + B' }], rows } };
    const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', store: { notes: { memos: [memo], cur: 1 } } }), p = H.page; await H.tool('memo');
    let t = '', n = 0; for (let i = 0; i < 60 && n < 4; i++) { await sleep(400); const u = await p.evaluate(() => JSON.stringify(Array.from(document.querySelectorAll('.panel.open .note-tbl tbody .note-fx'), (x) => x.innerText.replace(/[\s\u202f\u2009\u00a0]/g, '')))); n = u === t ? n + 1 : 0; t = u; }
    const v = JSON.parse(t).map((x) => (lang === 'de' ? x.replace(/,/g, '.') : x)); C.check('TS09', lang + ' the cells of a table', v[0] === '1236.5' && v[1] === '278.15K' && v[2] === '' && /1\.05$/.test(v[3]) && v[4] === '1003', v); await H.ctx.close();
  }
  // TS10: below absolute zero
  { const cold = /absolute zero|absoluten Nullpunkt/, out = [];
    for (const [lang, locale] of [['en', 'en-US'], ['de', 'de-DE']]) {
      const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' }), p = H.page;
      const said = async (e) => cold.test((await H.calc(e)).msg); out.push([lang, await said('-300 °C to K'), await said('-20 °C to K')]);
      await H.tool('convert'); await sleep(1500);
      const conv = (t, unit) => p.evaluate(async ([t, unit]) => { const w = (m) => new Promise((x) => setTimeout(x, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), q = P.querySelector('[data-kind="Temperature"]'); if (!q.classList.contains('on')) { q.click(); await w(800); }
        const s = P.querySelectorAll('.conv-row select')[0], o = Array.from(s.options).find((x) => x.textContent.startsWith(unit)); // text-ok: the sign of a unit, °C, the same in every language
        s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); const i = P.querySelectorAll('.conv-row input'); i[0].value = t; i[0].dispatchEvent(new InputEvent('input', { bubbles: true })); await w(1500); return [i[1].value, P.querySelector('.geo-msg').textContent]; }, [t, unit]);
      const dot = lang === 'de' ? ',' : '.'; for (const [t, u] of [['-300', '°C'], ['-273' + dot + '15', '°C'], ['-500', '°F'], ['20-400', '°C'], ['-40', '°C'], ['-5', 'K']]) { const r = await conv(t, u); out.push([lang, t + ' ' + u, r[0], cold.test(r[1])]); }
      await H.ctx.close(); }
    const bad = out.filter((r) => (r.length === 3 ? !(r[1] === true && r[2] === false) : /^(?:-300|-500|20-400|-5) /.test(r[1]) ? r[2] !== '' || !r[3] : r[2] === '' || r[3]));
    C.check('TS10', 'below absolute zero: said after =, refused by the converter; −273.15 °C and above as before', out.length === 14 && !bad.length, bad.length ? bad : out.length); }
  { const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US' }), p = H.page; await H.tool('physics'); await sleep(1000);
    const gas = (T) => p.evaluate(async (T) => { const w = (m) => new Promise((x) => setTimeout(x, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('.phys-sel'); if (s.value !== 'gas') { s.value = 'gas'; s.dispatchEvent(new Event('change', { bubbles: true })); await w(500); Array.from(P.querySelectorAll('.phys-find button')).find((b) => b.textContent.trim() === 'p').click(); await w(300); } // text-ok: the quantity's own letter, p
      const put = (k, t) => { const i = P.querySelector('input[aria-label^="' + k + '"]'); i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); }; put('V', '1'); put('n', '1'); put('T', T); await w(2000); const m = P.querySelector('.geo-out-main'); return m && m.offsetParent ? m.dataset.value : '! ' + P.querySelector('.geo-msg').textContent; }, T);
    const g = []; for (const t of ['-300 °C', '-5', '-5 °C', '300']) g.push(await gas(t));
    C.check('TS10', 'the gas of a temperature below absolute zero', /^! .*absolute zero/.test(g[0]) && /^! .*absolute zero/.test(g[1]) && g[2] === '2.2 × 10³ Pa' && g[3] === '2.5 × 10³ Pa', g); await H.ctx.close(); }
  // TS11: a line of the notes with a "," that separates values
  for (const [lang, locale] of [['en', 'en-US'], ['de', 'de-DE']]) {
    const lines = lang === 'de' ? ['1.234,5 + 1', '2,5 + 1', 'max(1; 2)', '-300 °C to K'] : ['1,234.5 + 1', '1234.5 + 1', 'max(1, 2)', '-300 °C to K'], H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', store: { notes: { memos: [{ id: 1, title: 'M', lines, kind: 'lines' }], cur: 1 } } }), p = H.page; await H.tool('memo'); await sleep(4000);
    const v = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line'), (r) => { const w = r.querySelector('.note-warn'); return [r.querySelector('.note-res').firstChild ? r.querySelector('.note-res').firstChild.textContent : '', w ? w.textContent : '']; }));
    C.check('TS11', lang + ' a line of the notes says it', (lang === 'de' ? /^= 1\D?235,5$/.test(v[0][0]) && !v[0][1] : /1234$/.test(v[0][1])) && !v[1][1] && !v[2][1] && /absolut/.test(v[3][1]), v); await H.ctx.close(); }
  // TS12: a line converted, used by others
  { const L = ['3 km to m', '2 m', 'total', 'd = 5 km to m', 'd + 1 m', 'ans', '#1 + 1 m', '#1', 'ans', '100', '10%', 'total'], tb = { cols: [{ n: 'A', f: '' }, { n: 'S', f: 'A + 1 m' }], rows: [['3 km to m', ''], ['2 m', '']] };
    const memos = [{ id: 1, title: 'M', lines: L, kind: 'lines' }, { id: 2, title: 'T', lines: ['1'], kind: 'table', table: tb }], got = [];
    for (const cur of [1, 2]) { const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US', numfmt: 'auto', store: { notes: { memos, cur } } }); await H.tool('memo'); await sleep(5000);
      got.push(await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-res, .panel.open .note-fx'), (r) => r.innerText.replace(/[\s\u202f\u2009\u00a0]/g, '')))); await H.ctx.close(); }
    const [a, t] = got; C.check('TS12', 'a line converted, in a total, by its name, as ans and #1; alone as it is', a.length === 12 && a[0] === '=3000m' && /^Total=(?:3002m|3\.002km)$/.test(a[2]) && a[3] === '=5000m' && /^=(?:5001m|5\.001km)$/.test(a[4]) && a[5] === a[4] && /^=(?:3001m|3\.001km)$/.test(a[6]) && a[7] === '=3000m' && a[8] === '=3000m' && !/to/.test(a[11].replace(/^Total/, '')), a);
    C.check('TS12', 'a cell converted, in a formula, a total and an average', t.length >= 4 && !t.some((x) => /to|read/.test(x)) && t.some((x) => /^(?:3002m|3\.002km)$/.test(x)) && t.some((x) => /^(?:1501m|1\.501km)$/.test(x)), t); }
  C.check('TS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
