// (2.3.1, the gate of what is pasted and of CSV) Every place where a table comes in: numbers that can be read in two ways are asked about, those that no one decimal sign reads are refused with why, and
// "," taken for the decimal sign is said. The places: the field, a box of a matrix, the statistics (pasted, CSV), a line and a table of the notes, a CSV for the notes, the volume from sections, the solid.
//   node tests/ui/test-pastegate231.js http://127.0.0.1:PORT/
const lib = require('./lib-review210.js'), { chromium, counter } = lib;
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter(), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  for (const [lang, fmt] of [['en', 'dot'], ['de', 'comma']]) {
    const H = await lib.open(browser, BASE, C, { lang, numfmt: fmt, store: { settings: { natural: false, auto_rates: false, numfmt: fmt } } }), page = H.page, dot = fmt === 'dot';
    const paste = async (sel, text, at) => { await page.evaluate(([sel, text, at]) => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop() || document, inp = P.querySelectorAll(sel)[at || 0];
      if (!inp) throw new Error('no box ' + sel);
      inp.focus(); inp.select();
      const dt = new DataTransfer(); dt.setData('text/plain', text);
      inp.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    }, [sel, text, at]); await sleep(500); };
    const sheet = () => page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? { t: s.textContent, keys: Array.from(s.querySelectorAll('button')).map((b) => b.dataset.key || '') } : { t: '', keys: [] }; });
    const tap = async (key) => { await page.evaluate((key) => { const b = document.querySelector('#sheet.open button[data-key="' + key + '"]') || document.querySelector('#sheet.open button'); if (b) b.click(); }, key); await sleep(600); };
    const boxes = (sel) => page.evaluate((sel) => Array.from((Array.from(document.querySelectorAll('.panel.open')).pop() || document).querySelectorAll(sel)).map((i) => i.value), sel);
    const toast = () => page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
    // both: a text that has two ways here (a value or two columns; with the decimal comma there is no such text any more but 1 234 in the statistics, tests/refactor/paste-gate-231.cjs); groups: the own form of the page, its groups with it: not asked about since 2026-12-26 (the owner's rule); other: one in the other form; mixed: no way
    const both = '1,5\n2,6', groups = dot ? '1,234\n2,345' : '1.234\n2.345', other = dot ? '1,5;2,25\n3,125;4,75' : '1.5;2.25\n3.125;4.75', mixed = '1,5\n2.25', own = (t) => (dot ? t : t.replace(/\./g, ','));
    const place = async (name, sel, first, two = true) => {
      await paste(sel, mixed); let s = await sheet();
      C.check('PU01', lang + ' ' + name + ': 1,5 beside 2.25 refused, with both', /1,5/.test(s.t) && /2\.25/.test(s.t) && !s.keys.includes('w0'), s); await tap('cancel');
      const before = JSON.stringify(await boxes(sel));
      if (dot && two) { // (the notes: a line or one column only, 1,5 is 1.5)
      await paste(sel, both); s = await sheet();
      C.check('PU02', lang + ' ' + name + ': two ways asked about', s.keys.includes('w0') && s.keys.includes('w1'), s); await tap('cancel');
      C.check('PU03', lang + ' ' + name + ': Cancel: nothing went in', JSON.stringify(await boxes(sel)) === before, await boxes(sel));
      await paste(sel, both); await tap('w0');
      C.check('PU04', lang + ' ' + name + ': the way tapped: 1.5', (await first()).includes('1.5') && (await first()).includes('2.6'), await first());
      }
      await paste(sel, groups.replace('234', '236')); s = await sheet();
      C.check('PU06', lang + ' ' + name + ': the own form of the page with its groups: not asked, 1236', !s.keys.includes('w0') && (await first()).includes('1236'), [s, await first()]); if (s.keys.includes('w0')) await tap('cancel');
      if (!two) return;
      await paste(sel, other); const said = await toast(), got = await first();
      C.check('PU05', lang + ' ' + name + ': the other decimal sign, 3 decimals among them, read and said', ['1.5', '2.25', '3.125', '4.75'].every((x) => got.includes(own(x))) && said.includes(dot ? ',' : '.'), [got, said]);
    };
    await H.tool('stats'); await place('statistics', '.stat-table input', () => boxes('.stat-table input'));
    for (const [id, name] of [['sections', 'volume from sections'], ['profile', 'solid from a profile']]) { await H.tool(id); await place(name, '.sec-table input', () => boxes('.sec-table input')); }
    // the notes: its lines, then a table
    await H.tool('memo'); await sleep(500); await place('a line of the notes', '.note-line input', () => boxes('.note-line input'), false);
    await page.evaluate(() => { document.querySelector('.panel.open [data-mode="table"]').click(); }); await sleep(600);
    await place('a table of the notes', '.note-tbl tbody input', () => boxes('.note-tbl tbody input'), false);
    await paste('.note-tbl tbody input', dot ? '1.200,50\t3,125' : '1,200.50\t3.125'); C.check('PU05', lang + ' a table of the notes: money and three decimals', (await boxes('.note-tbl tbody input')).slice(0, 2).join(' ') === own('1200.50 3.125'), (await boxes('.note-tbl tbody input')).slice(0, 4));
    // a CSV opened in the notes
    const csv = async (t) => { const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate((re) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(P.querySelectorAll('button')).find((x) => new RegExp(re).test(x.textContent)).click(); }, dot ? '^Open a file$' : '^Datei öffnen$')]); await fc.setFiles({ name: 'data.csv', mimeType: 'text/csv', buffer: Buffer.from(t, 'utf8') }); await sleep(1000); };
    await csv(dot ? 'a;b\n1,5;2,25\n3,125;4\n' : 'a,b\n1.5,2.25\n3.125,4\n'); let v = await sheet(); C.check('PU07', lang + ' a CSV for the notes: as a table', v.keys.includes('table') && !v.keys.includes('w0'), v); await tap('table');
    C.check('PU07', lang + ' a CSV for the notes: its cells', (await boxes('.note-tbl tbody input')).join(' ') === own('1.5 2.25 3.125 4'), await boxes('.note-tbl tbody input'));
    await csv(mixed); v = await sheet(); C.check('PU07', lang + ' a CSV for the notes: 1,5 beside 2.25 refused', /1,5/.test(v.t) && !v.keys.includes('table'), v); await tap('cancel');
    // the field (a sheet of the values follows), and a box of a matrix
    await page.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } });
    const field = async (t) => { await page.evaluate((t) => { const x = document.getElementById('expr'); x.focus(); x.value = ''; const dt = new DataTransfer(); dt.setData('text/plain', t); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); }, t); await sleep(500); };
    const text = () => page.evaluate(() => document.getElementById('expr').value);
    await field(mixed); let s = await sheet(); C.check('PU01', lang + ' the field: 1,5 beside 2.25 refused', /1,5/.test(s.t) && !s.keys.includes('sum'), s); await tap('cancel');
    if (dot) {
    await field(both); s = await sheet(); C.check('PU02', lang + ' the field: two ways asked about', s.keys.includes('w1'), s); await tap('w0'); s = await sheet();
    C.check('PU04', lang + ' the field: then what to do with them', s.keys.includes('sum') && s.t.includes('1.5'), s); await tap('sum');
    C.check('PU04', lang + ' the field: the sum of the way tapped', (await text()).replace(/\s/g, '') === '1.5+2.6', await text());
    }
    await field(dot ? '1.5\n3.125' : '1,5\n3,125'); s = await sheet(); C.check('PU06', lang + ' the field: the own form of the page is not asked about', s.keys.includes('sum') && !s.keys.includes('w0'), s); await tap('cancel');
    // a box of a matrix
    await field('1\t2\n3\t4'); await tap('mat'); await sleep(700);
    const cell = '.cf-box[data-k="c0_0"]', cells = () => page.evaluate(() => Array.from(document.querySelectorAll('.cf-box[data-k^="c"]')).map((i) => i.value));
    C.check('PU08', lang + ' the matrix made of a paste', (await cells()).join(' ') === '1 2 3 4', await cells());
    await paste(cell, mixed); s = await sheet(); C.check('PU01', lang + ' a matrix: 1,5 beside 2.25 refused', /1,5/.test(s.t) && !s.keys.includes('w0'), s); await tap('cancel');
    await paste(cell, other); C.check('PU05', lang + ' a matrix: the other decimal sign', (await cells()).join(' ') === own('1.5 2.25 3.125 4.75'), await cells());
    await paste(cell, dot ? '1,234\t2' : '1.234\t2'); s = await sheet(); C.check('PU06', lang + ' a matrix: the groups of the page: not asked, 1234', !s.keys.includes('w1') && (await cells())[0] === '1234', [s, await cells()]);
    C.check('PU--', lang + ': no page errors', C.errors.length === 0, C.errors.slice(0, 5));
    await H.ctx.close();
  }
  await browser.close(); C.done();
})();
