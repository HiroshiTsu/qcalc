// QCalc 2.0.0 (the review of 12-06, 3): the answers of the tools of IT used again
//   RU01 Sets: "Keep in the history" makes a line with ∪, what was put in and the answer; a tap on it opens Sets with that input again (after
//        it was changed); its ⋯ menu offers to open the tool, to copy the answer or the input
//   RU02 Logic: "Copy" copies the answer ("…: True in 5 of 8 rows"), "Copy as a table" the truth table (tabs, the head first)
//   RU03 "To the notes": the lines (# what was put in, # = the answer) in the calculation notes
//   RU04 Logic: "Into the notes as a table": a table of the notes with the columns of the truth table
//   RU05 #n of a tool's line in an expression: "the answer of #n cannot be used" (it is text); ans is not changed by it
//   RU06 Regular expressions and Finite automata: kept, then opened again from the history with the same expression, lines, mode and word
//   RU07 the lines of the tools are still there after the app starts again, and still open their tools
//   RU08 German, 360 px, large text: the buttons wrap, nothing wider than the screen
//   RU--  no page errors
// Usage: node test-reuse200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      window.__copied = [];
      const cb = navigator.clipboard;
      if (cb) cb.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); };
      if (sessionStorage.getItem('ru')) return; sessionStorage.setItem('ru', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, it_sym: 'math' }, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (o.free ? '?pro=play' : '?pro=all'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.tool = async (id) => { await page.evaluate((id) => window.QalcLearn.it(id), id); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(900); };
  H.closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(400); };
  H.bar = async (label, nth) => { await page.evaluate(([label, nth]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const bs = Array.from(p.querySelectorAll('.it-abar .it-abtn')).filter((b) => b.textContent.replace(/\s+⭐ Pro$/, '') === label); bs[nth || 0].click(); }, [label, nth]); await sleep(700); };
  H.copied = () => page.evaluate(() => window.__copied.slice());
  H.lines = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => ({ tool: x.classList.contains('h-tool'), ico: (x.querySelector('.h-tool-ico') || {}).textContent || '', expr: (x.querySelector('.h-expr') || {}).textContent || '', res: (x.querySelector('.h-res') || {}).textContent || '', n: (x.querySelector('.h-no') || {}).textContent || '' })));
  H.tapLast = async () => { await page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); const r = it.querySelector('.h-res'); const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); }); await sleep(1200); };
  H.set = async (vals) => { await page.evaluate((vals) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = Array.from(p.querySelectorAll('.it-in')).filter((x) => !x.closest('.it-autoview') && !x.closest('.it-machview')); vals.forEach((v, i) => { if (v !== null) ins[i].value = v; }); ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, vals); await sleep(800); };
  H.inputs = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, v: Array.from(p.querySelectorAll('.it-in')).map((x) => x.value) }; });
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // RU01
  await H.tool('sets');
  await H.set([null, '(A ∪ B) ∩ C']);
  await H.bar('Keep in the history');
  await H.set([null, 'A Δ B']);
  await H.closeAll();
  const l1 = await H.lines();
  const last1 = l1[l1.length - 1] || {};
  await H.tapLast();
  const back1 = await H.inputs();
  await H.closeAll();
  await page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); const r = it.querySelector('.h-more'); const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 3, clientY: b.top + 3, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); }); await sleep(700);
  const menu = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet .sheet-act, #sheet button')).map((b) => b.textContent.trim()).filter(Boolean));
  await H.closeAll();
  check('RU01', 'Sets: a line ∪ (A ∪ B) ∩ C … = {3, 6}; a tap opens Sets with (A ∪ B) ∩ C again; the menu: open, copy the answer, copy the input',
    last1.tool && last1.ico === '∪' && /\(A ∪ B\) ∩ C/.test(last1.expr) && last1.res === '{3, 6}' && /Sets and Venn diagrams/.test(back1.title) && back1.v[1] === '(A ∪ B) ∩ C' && menu.some((m) => /Open in the tool/.test(m)) && menu.some((m) => /Copy the answer/.test(m)) && menu.some((m) => /Copy what was put in/.test(m)), { last1, back1, menu });
  // RU02
  await H.tool('logic');
  await H.set(['(p ∧ q) ∨ r']);
  await H.bar('Copy'); await H.bar('Copy as a table');
  const cp = await H.copied();
  check('RU02', 'Logic: Copy → "(p ∧ q) ∨ r: True in 5 of 8 rows"; Copy as a table → p q r … (p ∧ q) ∨ r, 8 rows with tabs', cp[cp.length - 2] === '(p ∧ q) ∨ r: True in 5 of 8 rows' && /^p\tq\tr\t.*\(p ∧ q\) ∨ r\n0\t0\t0\t/.test(cp[cp.length - 1]) && cp[cp.length - 1].split('\n').length === 9, cp.slice(-2));
  // RU03 ((2.2.1, the full test of d545fd6f) the notes as kept since stage 3: { kept: 1, nf, t: the notes }, read inside)
  await H.bar('To the notes');
  const sh = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).map((b) => b.textContent.trim()));
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => /At the end of this memo/.test(x.textContent)); if (b) b.click(); }); await sleep(900);
  const memo = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, lines: Array.from(p.querySelectorAll('textarea, input.nt-line, .nt-in')).map((x) => x.value).filter(Boolean).slice(0, 6) }; });
  const store3 = await page.evaluate(() => ((o) => (o && o.kept === 1 ? o.t : o))(JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.notes')) || '{}')));
  const m3 = (store3.memos || []).map((m) => m.lines || []).find((ls) => ls.some((l) => /^# = True in 5 of 8 rows/.test(l))) || [];
  await H.closeAll();
  const k3 = m3.indexOf('# (p ∧ q) ∨ r');
  check('RU03', 'To the notes: "# (p ∧ q) ∨ r" and "# = True in 5 of 8 rows" at the end of the memo', k3 >= 0 && m3[k3 + 1] === '# = True in 5 of 8 rows', { sh, memo, m3 });
  // RU04
  await H.tool('logic');
  await H.bar('Into the notes as a table');
  await sleep(600);
  const store4 = await page.evaluate(() => ((o) => (o && o.kept === 1 ? o.t : o))(JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.notes')) || '{}')));
  const t4 = (store4.memos || []).find((m) => m.kind === 'table' && m.table && m.table.cols.some((c) => c.n === '(p ∧ q) ∨ r'));
  await H.closeAll();
  check('RU04', 'Into the notes as a table: a table memo with the columns p, q, r, …, (p ∧ q) ∨ r and 8 rows', !!t4 && t4.table.cols[0].n === 'p' && t4.table.rows.length === 8, t4 ? { cols: t4.table.cols.map((c) => c.n), rows: t4.table.rows.length } : store4);
  // RU05
  const nTool = (last1.n || '').replace('#', '');
  await page.evaluate(() => { const x = document.getElementById('expr'); x.value = '2+3'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300);
  await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1200);
  await page.evaluate((n) => { const x = document.getElementById('expr'); x.value = '#' + n + ' + 1'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, nTool); await sleep(300);
  await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  const r5 = await page.evaluate(() => ({ msg: Array.from(document.querySelectorAll('.err, .msg, #preview, .geo-msg, .toast')).map((x) => x.textContent).join(' | '), last: (Array.from(document.querySelectorAll('#history .h-item')).pop() || {}).textContent || '' }));
  check('RU05', '#n of the line of Sets in an expression: it cannot be used (text), said', /cannot be used in a calculation/.test(r5.msg + r5.last), r5);
  await page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  // RU06
  await H.tool('regex');
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[1].click(); }); await sleep(900);
  await H.bar('Keep in the history');
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[0].click(); }); await sleep(800);
  await H.closeAll();
  await H.tapLast();
  const back6 = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { a: p.querySelectorAll('.it-in')[0].value, find: (p.querySelector('.it-kindc.on') || {}).textContent, lines: p.querySelectorAll('.it-rxline').length }; });
  await H.closeAll();
  await H.tool('automata');
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[4].click(); }); await sleep(900);
  await H.bar('Keep in the history');
  const a6 = (await H.lines()).pop();
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[0].click(); }); await sleep(800);
  await H.closeAll();
  await H.tapLast();
  const back6b = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { text: p.querySelector('textarea.it-in').value.split('\n')[1], word: p.querySelector('.it-autoview .it-in').value, res: (p.querySelector('.it-autoview .it-ans') || {}).textContent }; });
  await H.closeAll();
  check('RU06', 'Regular expressions (postal code, find) and Finite automata (login, the word) kept and opened again so', back6.a === '\\d{3}-\\d{4}' && /Find in the string/.test(back6.find || '') && back6.lines === 3 && /login fail login ok logout: Rejected/.test(a6.res) && back6b.text === 'start idle' && back6b.word === 'login fail login ok logout', { back6, a6, back6b });
  // RU07
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(800);
  const l7 = await H.lines();
  await H.tapLast();
  const t7 = await H.inputs();
  await H.ctx.close();
  check('RU07', 'after the app starts again: the 3 lines of the tools are there, and the last opens Finite automata', l7.filter((x) => x.tool).length === 3 && /Finite automata/.test(t7.title), { l7: l7.map((x) => [x.ico, x.res]), t: t7.title });
  // RU08
  const D = await open(browser, { lang: 'de', locale: 'de-DE', w: 360, settings: { text_size: 'xlarge' }, free: true });
  await D.tool('logic');
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = p.querySelector('.it-abar'); b.querySelector('.it-amoreb').click(); const B = Array.from(b.querySelectorAll('.it-abtn')); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth, bar: Math.round(Math.max(...B.map((x) => x.getBoundingClientRect().right))), n: B.filter((x) => x.getClientRects().length).length, pro: B.filter((x) => /⭐ Pro/.test(x.textContent)).length }; });
  await D.ctx.close();
  check('RU08', 'German, 360 px, large text, without Pro: 6 buttons wrapping inside the screen, the table into the notes and the CSV file marked ⭐ Pro', lay.sw <= 360 && lay.bw <= lay.cw + 1 && lay.bar <= 360 && lay.n === 6 && lay.pro === 2, lay);
  check('RU--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
