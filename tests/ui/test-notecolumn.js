// QCalc, the next version (feature/next-14).
//   NC01.. the total and the average of a column of the notes' table: its cells are values beside each other (100, 5%, 20: 120.05; it was 125, and 41.67 on the average, LT-1)
//   NC11.. the lines of a note go on as before (1200, 10%, total: 1320)
//   NC21.. "12 and 10" on the screen: 1, and how it was read is said; "12 & 10" is 8 without a word (LT-6)
//   NC-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-notecolumn.js
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = { errors: [] };
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const check = (id, ok, more) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' | ' + JSON.stringify(more))); };
  const memo = async (m, want) => {
    const H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', tz: 'UTC', store: { notes: { memos: [Object.assign({ id: 1, name: 'n', lines: [''] }, m)], cur: 1 } } }); await H.tool('memo');
    let t = ''; for (let i = 0; i < 60; i++) { await H.page.waitForTimeout(250); t = await H.page.evaluate(() => { const p = [...document.querySelectorAll('.panel.open')].pop(); return (p.querySelector('.note-table') && p.querySelector('.note-table').offsetParent ? [...p.querySelectorAll('.note-table tr')].slice(-2).map((r) => r.innerText) : [...p.querySelectorAll('.note-res')].map((r) => r.innerText)).join(' / ').replace(/\s+/g, ' '); }); if (want.every((w) => w.test(t))) break; }
    await H.ctx.close(); return t;
  };
  const col = (...v) => ({ kind: 'table', table: { cols: [{ n: 'a', f: '' }, { n: 'b', f: 'a × 2' }], rows: v.map((x) => [x, '']) } });
  for (const [id, name, m, want] of [
    ['NC01', 'numbers and a percentage', col('100', '5%', '20'), [/120\.05/, /40\.016 ?667/]],
    ['NC02', 'percentages alone', col('5%', '10%', '15%'), [/= 0\.3\b/, /= 0\.1\b/]],
    ['NC03', 'money and a percentage of nothing', col('3', '1/3', '1,234', '5%'), [/1,?237\.383/]],
    ['NC04', 'numbers', col('100', '20'), [/\b120\b/, /\b60\b/]],
    ['NC11', 'lines', { kind: 'lines', lines: ['1200', '10%', 'total'] }, [/1,?320/]]]) { const t = await memo(m, want); check(id + ' ' + name, want.every((w) => w.test(t)), t); }
  const H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', tz: 'UTC' }), p = H.page; let told = 0; // (the note stays with its line)
  for (const [id, t, ans, said] of [['NC21', '12 and 10', /= 1\b/, true], ['NC22', '12 & 10', /= 8\b/, false], ['NC23', '3 > 2 and 5 > 4', /true|= 1\b/i, false]]) {
    await p.evaluate(() => { const c = [...document.querySelectorAll('#keypad .key')].find((e) => e.textContent.trim() === 'AC'); if (c) c.click(); }); await p.waitForTimeout(300);
    await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()); await p.keyboard.insertText(t); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const got = await p.evaluate(() => ({ entry: document.querySelector('.entry').innerText.replace(/\s+/g, ' ').slice(0, 200), said: [...document.querySelectorAll('body *')].filter((e) => e.id !== 'status' && !e.children.length && e.offsetParent && e.textContent.includes('asks what is true here: 1 or 0. For the bits, type')).length })); // (not #status, which is read aloud and not seen)
    check(id + ' ' + t, ans.test(got.entry) && got.said === (told += said ? 1 : 0), got);
  }
  check('NC-- no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
