// (2.1.0, fix/notes-csv-table, B-10 R3-09 and R3-03: ChatGPT's third review of 12-13) A CSV file read into the calculation notes "As a
// table". A table saved by QCalc ("#" over the numbers of the rows, the total and the average at the end) is known by all of that, not by
// "#" over the first column alone; it is counted by its rows of data, not cut.
//   NC01 R3-09 "#,数量 / AA,3 / BB,4 / 12,5" (a CSV of one's own): 3 rows and 2 columns, AA 3, BB 4, 12 5 (it was 数量 alone, 5)
//   NC02 R3-03 tables saved by QCalc with 297, 298, 299 and 300 rows read back: every cell the same, without the "#" column, the total and
//        the average (298 to 300 were refused: "a memo holds up to 300 lines"); 301 rows: refused, with why
//   NC03 a table saved by QCalc in German (Summe, Mittelwert): known as one
//   NC04 "#" over numbers 1, 2, 3 but no total and average: every column kept
//   NC05 R3-01 a memo saved by QCalc (7, #1 × 2) added at the end of a memo 100 (and an empty line): 100, 7, #2 × 2 = 14 (it was #1 × 2 =
//        200); 7 changed to 8: 16; 100 changed to 200: 16 still (the real engine); a memo saved in Italian (Riga, Calcolo) known as one
//   NC06 R3-11 a line put in above line 1 of "# receipt #123", "// order #12", 5, #3 + 1: the notes as they were, #4 + 1 (they were #124, #13)
//   NC--  no page errors
// Usage: node tests/ui/test-notecsv210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
// ((2.2.1, stage 3: the owner 12-21 18:30) the notes are kept with their number format, { kept: 1, nf, t }: read inside it
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
const own = (n, tot, avg) => ['#', '品名', '数量'].map(q).join(',') + '\r\n' + Array.from({ length: n }, (_, i) => [i + 1, 'item' + (i + 1), i + 1].map(q).join(',')).join('\r\n') +
  '\r\n' + [tot || '合計', '', n * (n + 1) / 2].map(q).join(',') + '\r\n' + [avg || '平均', '', (n + 1) / 2].map(q).join(',');

// the CSV read into an empty memo "As a table": { table (the memo's columns and rows), msg (a message sheet or toast) }
async function read(browser, csv, o) {
  o = Object.assign({ lines: [''], choose: /^As a table/, after: null }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('nc')) return; sessionStorage.setItem('nc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines: o.lines }], cur: 1 }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((x) => /^\s*\S*\s*Tools\s*$/.test(x.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click(); await wait(1500);
  });
  if (!csv) { const extra = o.after ? await o.after(page) : null; await ctx.close(); return { extra }; }
  const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(() => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    Array.from(P.querySelectorAll('button')).find((x) => /^Open a file$/.test(x.textContent.trim())).click();
  })]);
  await fc.setFiles({ name: 'data.csv', mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
  await sleep(1500);
  const opts = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).map((x) => x.textContent.trim()));
  let msg = await page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent.replace(/\s+/g, ' ') : ''; });
  await page.evaluate((src) => { const re = new RegExp(src); const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => re.test(x.textContent.trim())); if (b) b.click(); }, o.choose.source);
  await sleep(1500);
  const after = await page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent.replace(/\s+/g, ' ') : ((document.getElementById('toast') || {}).textContent || ''); });
  const table = await page.evaluate(() => { const t = localStorage.getItem('qalc.notes') || '{}', o0 = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t), o = o0 && o0.kept ? o0.t : o0; const m = o.memos.find((x) => x.id === o.cur) || o.memos[0]; return m.kind === 'table' ? { cols: m.table.cols.map((c) => c.n), rows: m.table.rows } : null; });
  const extra = o.after ? await o.after(page) : null;
  await ctx.close();
  return { table, opts, msg, after, extra };
}

(async () => {
  const browser = await chromium.launch();
  const a = await read(browser, '#,数量\nAA,3\nBB,4\n12,5\n');
  check('NC01', 'own CSV with "#": ' + JSON.stringify(a.table), !!a.table && JSON.stringify(a.table.cols) === '["#","数量"]' && JSON.stringify(a.table.rows) === '[["AA","3"],["BB","4"],["12","5"]]', a);
  const res = [];
  for (const n of [297, 298, 299, 300]) {
    const r = await read(browser, own(n));
    const ok = !!r.table && JSON.stringify(r.table.cols) === '["品名","数量"]' && r.table.rows.length === n && r.table.rows.every((row, i) => row[0] === 'item' + (i + 1) && row[1] === String(i + 1));
    res.push([n, ok, r.table ? r.table.rows.length : (r.after || r.msg).slice(0, 80)]);
  }
  const over = await read(browser, own(301));
  check('NC02', 'saved by QCalc, read back: ' + res.map((x) => x[0] + ' ' + (x[1] ? 'same' : x[2])).join(', ') + '; 301: ' + (over.table ? over.table.rows.length + ' rows' : (over.after || over.msg).slice(0, 90)),
    res.every((x) => x[1]) && !over.table && /holds up to 300 lines/.test(over.after + over.msg), { res, over });
  const de = await read(browser, own(3, 'Summe', 'Mittelwert'));
  check('NC03', 'German total and average: ' + JSON.stringify(de.table), !!de.table && JSON.stringify(de.table.cols) === '["品名","数量"]' && de.table.rows.length === 3, de);
  const nf = await read(browser, '#,x\n1,10\n2,20\n3,30\n');
  check('NC04', '"#" without the total and the average: ' + JSON.stringify(nf.table), !!nf.table && JSON.stringify(nf.table.cols) === '["#","x"]' && nf.table.rows.length === 3 && nf.table.rows[0][0] === '1', nf);
  // NC05
  const notes = (page) => page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ t: l.querySelector('input').value, r: ((l.querySelector('.note-res') || {}).textContent || '').replace(/\s+/g, ' ').trim() })));
  const setLine = (page, i, v) => page.evaluate(([i, v]) => { const x = Array.from(document.querySelectorAll('.panel.open .note-line input'))[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [i, v]);
  const memoCsv = (a, b) => [[a, b, 'x'].map(q).join(','), ['1', '7', '7'].map(q).join(','), ['2', '#1*2', '14'].map(q).join(',')].join('\r\n');
  const after5 = async (page) => {
    const wait = () => sleep(2500), seen = [];
    await wait(); seen.push(await notes(page));
    await setLine(page, 1, '8'); await wait(); seen.push(await notes(page));
    await setLine(page, 0, '200'); await wait(); seen.push(await notes(page));
    return seen;
  };
  const e5 = await read(browser, memoCsv('Line', 'Calculation'), { lines: ['100', ''], choose: /^At the end of this memo/, after: after5 });
  const it5 = await read(browser, memoCsv('Riga', 'Calcolo'), { lines: ['100', ''], choose: /^At the end of this memo/, after: async (page) => { await sleep(2500); return notes(page); } });
  const [s0, s1, s2] = e5.extra || [[], [], []];
  check('NC05', 'added at the end: ' + s0.map((x) => x.t + ' ' + x.r).join(' | ') + '; 7 → 8: ' + (s1[2] || {}).r + '; 100 → 200: ' + (s2[2] || {}).r + '; Italian: ' + it5.extra.map((x) => x.t).join(' | '),
    s0.length >= 3 && s0[1].t === '7' && s0[2].t === '#2*2' && s0[2].r === '= 14' && (s1[2] || {}).r === '= 16' && (s2[2] || {}).r === '= 16' && it5.extra[1].t === '7' && it5.extra[2].t === '#2*2', { s0, s1, s2, it: it5.extra });
  // NC06
  const ins = await read(browser, null, { lines: ['# receipt #123', '// order #12', '5', '#3 + 1'], after: async (page) => {
    await page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      document.getElementById('btn-menu').click(); await wait(400);
      Array.from(document.querySelectorAll('#drawer button')).find((x) => /^\s*\S*\s*Tools\s*$/.test(x.textContent)).click(); await wait(900);
      Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click(); await wait(1500);
      document.querySelector('.panel.open .note-line .note-no').click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Insert a line above/.test(x.textContent)).click(); await wait(800);
    });
    await sleep(1500);
    return page.evaluate(() => { const t = localStorage.getItem('qalc.notes') || '{}', o0 = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t), o = o0 && o0.kept ? o0.t : o0; return o.memos[0].lines; });
  } });
  check('NC06', 'a line put in above line 1: ' + JSON.stringify(ins.extra), JSON.stringify(ins.extra) === JSON.stringify(['', '# receipt #123', '// order #12', '5', '#4 + 1']), ins.extra);
  check('NC--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
