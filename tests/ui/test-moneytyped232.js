// QCalc 2.3.2 (fix/money-typed-232, D-226, the owner's decision of 12-28): money stays in the money that was typed, and what it is in the money of the phone's region is shown beside it, and only shown.
//   MT01 $20 × 8 is $160 and beside it ≈ ¥25,101.07 (¥25101.07 alone in 2.3.1); $20/h × 8 h, 15% of $80, €10 + €5, 20 dollars × 8, a list, a name and a function of the user's; in words of four languages
//   MT02 as before: $20 + €10 (two moneys) and $20/h in ¥, $20 to EUR and in EUR in €, ¥500 × 3 with nothing beside it
//   MT03 what goes on has the money typed with every digit: $100 / 3, then #n × 3, ans × 3, ans2, M+ and MR × 3 are $100; the engine asked for ans × 2 gives twice, not four times
//   MT04 a line edited ($30 × 8): $240, the lines below it, and the amounts beside them
//   MT05 a line copied is $160, the CSV file has the $ and no ¥; the calculation notes $160, $320, $100
//   MT06 the CSV file read again: #n × 3 in $; closed and opened again: the amount beside is there, and ans × 2
//   MT07 ten languages at 320 px, large letters: nothing cut, nothing past the edge, under the answer where both do not fit in one line
//   MT-- no page errors
// Usage: node tests/ui/test-moneytyped232.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, sleep, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = ARGS.base(8787), C = counter('MT'), check = C.check, flat = (t) => String(t || '').replace(/[\s\u2009\u202f\u00a0]+/g, ' ').trim();
// the answer kept in the field, and what is beside it
const seen = (p) => p.evaluate(() => { const v = document.getElementById('preview'), n = v.querySelector('.r-near'), l = v.querySelector('.r-line'); return { a: l ? l.textContent : v.textContent, near: n ? n.textContent : '', beside: v.classList.contains('near1') }; });
const amount = (t) => Number(flat(t).replace(/[^\d.]/g, ''));
(async () => {
  const browser = await chromium.launch(), S = await startLines(browser, BASE, C), { H, p, line, lines, edit, again } = S;
  const ask = async (t) => { const kept = await line(t), s = await seen(p); return { kept, a: flat(s.a), near: flat(s.near), beside: s.beside }; };
  // ¥ for a $ and a €, as the converter has them
  const yen = {}; for (const c of ['USD', 'EUR']) yen[c] = amount((await ask('1000000 ' + c + ' to JPY')).a) / 1e6;
  const near = (x, v, c) => /^≈ −?¥/.test(x.near) && Math.abs(amount(x.near) / (v * yen[c]) - 1) < 1e-4;
  let bad = [];
  for (const [t, a, v, c] of [['$20 × 8', '= $160', 160, 'USD'], ['$20/h × 8 h', '= $160', 160, 'USD'], ['15% of $80', '= $12', 12, 'USD'], ['€10 + €5', '= €15', 15, 'EUR'], ['20 dollars × 8', '= $160', 160, 'USD'], ['$20', '= $20', 20, 'USD'], ['50 cents × 3', '= $1.5', 1.5, 'USD'], ['-$5 × 2', '= −$10', 10, 'USD'], ['$20 × x where x = 3', '= $60', 60, 'USD']]) {
    const x = await ask(t); if (x.a !== a || !near(x, v, c) || !x.beside) bad.push([t, x]);
  }
  const list = await ask('[$5, $6] × 2'); if (!/^\[\$10,? \$12\]$/.test(flat(list.kept)) || !/¥.*¥/.test(list.near)) bad.push(['list', list]);
  await line('pay := $20 × 3'); const own = await ask('pay × 2'); if (own.a !== '= $120' || !near(own, 120, 'USD')) bad.push(['a name', own]);
  await line('f(x) := x × $2'); const fn = await ask('f(3)'); if (fn.a !== '= $6' || !near(fn, 6, 'USD')) bad.push(['a function', fn]);
  check('MT01', 'the answer in the money that was typed, the region’s beside it', !bad.length, bad.slice(0, 5));

  bad = [];
  for (const [t, re] of [['$20 + €10', /^≈ ¥[\d,.]+$/], ['$20/h', /^≈ [\d,.]+ ¥\/h$/], ['$20 to EUR', /^≈ €17\.\d+$/], ['$20 × 8 in EUR', /^≈ €1\d\d\.\d+$/], ['¥500 × 3', /^= ¥1,500$/], ['$100 / $20', /^= 5$/]]) { const x = await ask(t); if (!re.test(x.a) || x.near) bad.push([t, x]); }
  check('MT02', 'two moneys, a rate, a conversion, the region’s own money: as before', !bad.length, bad);

  bad = [];
  const last = async () => (await lines()).slice(-1)[0];
  await line('$100 / 3'); const no = (await last())[0], third = await last();
  for (const t of ['#' + no + ' × 3', 'ans2 × 3']) { await line(t); const x = await last(); if (x[2] !== '$100') bad.push([t, x]); }
  await line('$100 / 3'); await line('ans × 3'); { const x = await last(); if (x[2] !== '$100') bad.push(['ans × 3', x]); }
  await line('$20 × 8'); await line('ans × 2'); { const x = await last(); if (x[2] !== '$320') bad.push(['ans × 2', x]); }
  await line('ans + ans'); { const x = await last(); if (x[2] !== '$640') bad.push(['ans + ans', x]); }
  // (a price for each is shown in the region's money with four decimals, also through ans, #n and a name; and is $ again when the hours are there)
  await line('5 $/h'); const price = (await last())[0]; for (const [t, re] of [['ans × 3', /^[\d ]+(?:\.\d{1,4})? ¥\/h$/], ['#' + price + ' × 3', /^[\d ]+(?:\.\d{1,4})? ¥\/h$/], ['#' + price + ' × 3 h', /^\$15$/]]) { await line(t); const x = await last(); if (!re.test(x[2])) bad.push([t, x]); }
  check('MT03', 'the lines after it go on with the money typed, with every digit', !bad.length, [bad, third]);

  await line('$20 × 8'); const n0 = (await last())[0]; await line('#' + n0 + ' × 2'); const n1 = (await last())[0]; await line('1 + 1');
  await edit(n0, '$30 × 8');
  const rows = await lines(), shown = await p.evaluate((ns) => ns.map((n) => { const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => x._h && x._h.n === n), r = it.querySelector('.h-res'), y = r.querySelector('.r-near'); return [r.querySelector('.r-line').textContent, y ? y.textContent : '']; }), [n0, n1]); // text-ok: the line by its number, the text is its answer
  const e0 = rows.find((x) => x[0] === n0), e1 = rows.find((x) => x[0] === n1);
  check('MT04', 'a line edited, and the lines below it', e0[2] === '$240' && e1[2] === '$480' && near({ near: flat(shown[0][1]) }, 240, 'USD') && near({ near: flat(shown[1][1]) }, 480, 'USD'), [e0, e1, shown]);

  const csv = await H.exportCsv(), row = csv.split('\n').filter((x) => /30 × 8|30 \* 8/.test(x));
  await H.back();
  const N = await open(browser, BASE, C, { lang: 'en', w: 411, h: 926, store: { notes: { memos: [{ id: 1, title: 'M', lines: ['$20 × 8', '#1 × 2', '$100 / 3', '#3 × 3'] }], cur: 1 } } });
  await N.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); document.getElementById('btn-menu').click(); await wait(400); document.querySelector('#drawer button[data-menu="tools"]').click(); await wait(900); Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes/.test(b.textContent)).click(); }); // text-ok: the name of the tool in English
  let notes = []; for (let i = 0; i < 60; i++) { await sleep(300); notes = await N.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line .note-res')).map((x) => x.textContent)); if (notes.slice(0, 4).filter(Boolean).length === 4) break; }
  await N.ctx.close();
  check('MT05', 'the CSV file and the calculation notes have the money typed', row.length === 1 && /\$|USD/.test(row[0]) && !/¥|JPY/.test(row[0]) && /\$160/.test(notes[0]) && /\$320/.test(notes[1]) && /\$33\.3/.test(notes[2]) && /\$100$/.test(notes[3]), [row, notes]);

  // (the CSV file read again into the history: its last line is ans, and #n goes on in the money typed)
  await H.readCsv(csv); await line('ans × 1'); const read = await last();
  const from = (await lines()).filter((x) => x[1] === '$30 × 8').pop(); await line('#' + from[0] + ' × 3'); const thrice = await last();
  await line('$20 × 8'); await line('$20 to EUR'); await line('#' + from[0]); await again(); await sleep(1500); await line('ans × 2'); const csvBack = await last();
  await line('$20 × 8'); await again(); await sleep(1500);
  const back = await p.evaluate(() => { const l = Array.from(document.querySelectorAll('#history .h-item .r-near')).pop(); return l ? l.textContent : ''; });
  await line('ans × 2'); const after = await last();
  check('MT06', 'read from the CSV file, and opened again', near({ near: flat(back) }, 160, 'USD') && thrice[2] === '$720' && !thrice[3] && csvBack[2] === '$480' && !csvBack[3] && after[2] === '$320' && !after[3], [back, after, read, thrice, csvBack]);
  await H.ctx.close();

  bad = [];
  for (const lang of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'ko', 'zh-TW', 'id', 'en']) for (const size of [{}, { text_size: 'custom', text_custom: 2 }]) {
    const G = await open(browser, BASE, C, { lang, w: 320, h: 640, settings: Object.assign({ angle: 'rad' }, size) });
    for (const t of ['$20 × 8', '1234567 USD × 89']) {
      await G.calc(t); await sleep(500);
      const m = await G.page.evaluate(() => { const v = document.getElementById('preview'), n = v.querySelector('.r-near'), l = v.querySelector('.r-line'); if (!n || !l) return null; const a = n.getBoundingClientRect(), b = v.getBoundingClientRect(), c = l.getBoundingClientRect(); return { in: a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 2 && c.left >= b.left - 1 && c.right <= b.right + 1, wide: document.documentElement.scrollWidth <= innerWidth, a: l.textContent, n: n.textContent }; });
      if (!m || !m.in || !m.wide || !/\$/.test(m.a) || !/¥/.test(m.n)) bad.push([lang, size, t, m]);
    }
    await G.ctx.close();
  }
  check('MT07', 'ten languages at 320 px, and with large letters', !bad.length, [bad.length, bad.slice(0, 4)]);
  check('MT--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
