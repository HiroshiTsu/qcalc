// QCalc 2.0.0 (the review of 12-06, 4): sets and logic in the input field
//   IN01 {1,2,3} ∪ {3,4}: the answer {1, 2, 3, 4} before "=", no word of vectors or cross(); the band of the signs of sets above the field
//   IN02 "=": a line with ∪, what was typed and the answer, a small Venn diagram; the field is empty again; a tap on the line opens Sets with
//        the sets named A and B and the same answer
//   IN03 A = {1, 2, 3} keeps the set ("A set (for a vector, [ ])"); A ∩ {2, 3, 4} is {2, 3}; still kept after the app starts again
//   IN04 (在庫あり ∧ 支払済) ∨ 予約: "True in 5 of 8 rows"; the line has ∧ and a strip of 8 rows, 5 of them filled
//   IN05 p → q is logic (3 of 4 rows), x ∨ ¬x always true, 1 ∧ 0 is 0 (false); 5 m → ft, ¬5 and 2 + 3 are worked out by the engine as before
//   IN06 the band: ∩ is put in where the cursor is; { } puts the cursor between; "Logic and truth tables ›" opens Logic with the expression
//   IN07 {1..1000} ∩ {3, 6, …, 3000}: the multiples of 3 up to 999 (333 of them, checked one by one); |…| = 333; a set of 7 elements
//        without names gets a Venn diagram of 2 sets at most 3
//   IN08 a mistake ({1, 2} ∪) is said in the line of messages, "=" keeps the expression and makes no line
//   IN09 German (the decimal comma), 360 px, large text, dark: {1,5} ∪ {2} says (in German) that “,” separates the elements; the band is
//        one row that scrolls in its own box, nothing wider than the screen; the band and its chips have names for a screen reader
//   IN--  no page errors
// Usage: node test-input200.js <url>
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
      if (sessionStorage.getItem('in')) return; sessionStorage.setItem('in', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, it_sym: 'math' }, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.type = async (v) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
    await sleep(900);
    return H.state();
  };
  H.state = () => page.evaluate(() => {
    const b = document.querySelector('.it-band');
    return { pv: document.getElementById('preview').textContent, msg: document.getElementById('msg').textContent, err: document.getElementById('msg').classList.contains('error'),
      band: b && !b.hidden ? Array.from(b.querySelectorAll('button')).map((x) => x.textContent) : [], bandLabel: b ? b.getAttribute('aria-label') : '', expr: document.getElementById('expr').value };
  });
  H.eq = async () => { await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1400); };
  H.lines = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => ({ tool: x.classList.contains('h-tool'), ico: (x.querySelector('.h-tool-ico') || {}).textContent || '',
    expr: (x.querySelector('.h-expr') || {}).textContent || '', res: (x.querySelector('.h-res') || {}).textContent || '', venn: !!x.querySelector('.h-mini svg'),
    cells: x.querySelectorAll('.h-mini .it-mini-c').length, on: x.querySelectorAll('.h-mini .it-mini-c.on').length })));
  H.tapLast = async () => { await page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); const r = it.querySelector('.h-res'); const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); }); await sleep(1500); };
  H.tool = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return null; return { title: p.querySelector('.ptitle').textContent, v: Array.from(p.querySelectorAll('.it-in')).map((x) => x.value), out: (p.querySelector('.it-out') || {}).textContent || '', svg: !!p.querySelector('.it-out svg') }; });
  H.closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(400); };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // IN01
  const s1 = await H.type('{1,2,3} ∪ {3,4}');
  check('IN01', '{1,2,3} ∪ {3,4} is worked out as sets before "="; the band of the signs of sets', s1.pv.replace(/\s+/g, ' ').trim() === '= {1, 2, 3, 4}' && !/cross|vector|ベクトル/i.test(s1.msg) &&
    ['∪', '∩', '−', 'Δ', 'ᶜ', '∈', '⊆', '{ }'].every((x) => s1.band.indexOf(x) >= 0) && s1.band.some((x) => /Sets and Venn diagrams ›/.test(x)) && s1.bandLabel === 'Signs of sets', s1);
  // IN02
  await H.eq();
  const l2 = (await H.lines()).pop() || {};
  const s2 = await H.state();
  await H.tapLast();
  const t2 = await H.tool();
  check('IN02', '"=" keeps a line with ∪, the input, the answer and a small Venn diagram; a tap opens Sets with A and B named', l2.tool && l2.ico === '∪' && /\{1,2,3\} ∪ \{3,4\}/.test(l2.expr) && /\{1, 2, 3, 4\}/.test(l2.res) && l2.venn &&
    s2.expr === '' && t2 && /Sets/.test(t2.title) && /A = \{1,2,3\}/.test(t2.v[0]) && /B = \{3,4\}/.test(t2.v[0]) && t2.v[1] === 'A ∪ B' && /\{1, 2, 3, 4\}/.test(t2.out) && t2.svg, { l2, s2, t2 });
  await H.closeAll();
  // IN03
  const s3a = await H.type('A = {1, 2, 3}');
  await H.eq();
  const s3b = await H.type('A ∩ {2, 3, 4}');
  await H.eq();
  const l3 = (await H.lines()).slice(-2);
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(600);
  const s3c = await H.type('A ∪ {9}');
  check('IN03', 'A = {1, 2, 3} keeps a set; A ∩ {2, 3, 4} = {2, 3}; A is still there after the app starts again', s3a.pv.indexOf('A = {1, 2, 3}') >= 0 && /A set \(for a vector, \[ \]\)/.test(s3a.msg) && !s3a.err &&
    s3b.pv.replace(/\s+/g, ' ').trim() === '= {2, 3}' && l3[0].res.indexOf('A = {1, 2, 3}') >= 0 && /\{2, 3\}/.test(l3[1].res) && s3c.pv.replace(/\s+/g, ' ').trim() === '= {1, 2, 3, 9}', { s3a, s3b, l3, s3c });
  // IN04
  const s4 = await H.type('(在庫あり ∧ 支払済) ∨ 予約');
  await H.eq();
  const l4 = (await H.lines()).pop() || {};
  check('IN04', '(在庫あり ∧ 支払済) ∨ 予約: true in 5 of 8 rows, a line with ∧ and a strip of 8 rows (5 filled)', /True in 5 of 8 rows/.test(s4.pv) && s4.bandLabel === 'Signs of logic' && s4.band.indexOf('∧') >= 0 &&
    l4.ico === '∧' && /True in 5 of 8 rows/.test(l4.res) && l4.cells === 8 && l4.on === 5, { s4, l4 });
  // IN05
  const s5 = {};
  for (const e of ['p → q', 'x ∨ ¬x', '1 ∧ 0', '5 m → ft', '¬5', '2 + 3']) s5[e] = (await H.type(e));
  check('IN05', 'p → q and x ∨ ¬x are logic, 1 ∧ 0 = 0; 5 m → ft, ¬5 and 2 + 3 stay with the engine', /True in 3 of 4 rows/.test(s5['p → q'].pv) && /Always true/.test(s5['x ∨ ¬x'].pv) && /0 \(false\)/.test(s5['1 ∧ 0'].pv) &&
    /16\.404/.test(s5['5 m → ft'].pv) && s5['5 m → ft'].band.length === 0 && /−6/.test(s5['¬5'].pv) && /5/.test(s5['2 + 3'].pv) && s5['2 + 3'].band.length === 0, s5);
  // IN06
  await H.type('{1, 2} ∪ {2, 5}');
  await page.evaluate(() => { const x = document.getElementById('expr'); x.setSelectionRange(6, 6); });
  await page.evaluate(() => Array.from(document.querySelectorAll('.it-band button')).find((b) => b.textContent === '∩').click());
  await sleep(500);
  const a6 = await H.state();
  await H.type('');
  await H.type('A ∪ ');
  await page.evaluate(() => Array.from(document.querySelectorAll('.it-band button')).find((b) => b.textContent === '{ }').click());
  await sleep(300);
  const c6 = await page.evaluate(() => { const x = document.getElementById('expr'); return { v: x.value, at: x.selectionStart }; });
  await H.type('a ∧ (b ∨ c)');
  await page.evaluate(() => Array.from(document.querySelectorAll('.it-band button')).find((b) => /Logic and truth tables/.test(b.textContent)).click());
  await sleep(1500);
  const t6 = await H.tool();
  check('IN06', 'the band puts ∩ at the cursor and { } with the cursor inside; its button opens Logic with the expression', /^\{1, 2\}\s?∩/.test(a6.expr) && c6.v.replace(/\s/g, '') === 'A∪{}' && c6.v[c6.at - 1] === '{' &&
    t6 && /Logic/.test(t6.title) && t6.v[0] === 'a ∧ (b ∨ c)', { a6, c6, t6 });
  await H.closeAll();
  // IN07
  const s7 = await H.type('{1..1000} ∩ {3, 6, …, 3000}');
  const els = (s7.pv.match(/\{(.*)\}/) || ['', ''])[1].split(',').map((x) => x.trim()).filter(Boolean);
  const want = []; for (let k = 3; k <= 999; k += 3) want.push(String(k));
  const s7b = await H.type('|{1..1000} ∩ {3, 6, …, 3000}|');
  const s7c = await H.type('{1, 2, 3, 4} ∩ {3, 4, 5}');
  await H.eq();
  const l7 = (await H.lines()).pop() || {};
  check('IN07', '{1..1000} ∩ {3, 6, …, 3000} is the 333 multiples of 3 up to 999; |…| = 333; two sets written get a Venn diagram', els.length === 333 && els.every((x, i) => x === want[i]) && /333/.test(s7b.pv) &&
    /\{3, 4\}/.test(s7c.pv) && l7.venn, { n: els.length, first: els.slice(0, 4), last: els.slice(-2), card: s7b.pv, l7 });
  // IN08
  const n8 = (await H.lines()).length;
  const s8 = await H.type('{1, 2} ∪');
  await H.eq();
  const s8b = await H.state();
  check('IN08', 'a mistake is said, "=" keeps the expression and makes no line', s8.err && s8.msg.length > 3 && s8b.expr === '{1, 2} ∪' && (await H.lines()).length === n8, { s8, s8b });
  await H.ctx.close();
  // IN09
  const G = await open(browser, { lang: 'de', locale: 'de-DE', w: 360, dark: true });
  await G.page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const g1 = await G.type('{1,5} ∪ {2}');
  const g2 = await G.type('(a ∧ b) ∨ c');
  const lay = await G.page.evaluate(() => {
    const b = document.querySelector('.it-band'); const W = document.documentElement.clientWidth;
    // one row that scrolls sideways inside its own box (as the rows of keys): the box itself is not wider than the screen
    const wide = b.getBoundingClientRect().right > W + 1 || b.getBoundingClientRect().left < -1 ? 1 : 0;
    return { W, sw: document.documentElement.scrollWidth, wide, scrolls: getComputedStyle(b).overflowX, h: Math.min(...Array.from(b.querySelectorAll('button')).map((x) => x.getBoundingClientRect().height)), rows: new Set(Array.from(b.querySelectorAll('button')).map((x) => Math.round(x.getBoundingClientRect().top))).size, label: b.getAttribute('aria-label'), names: Array.from(b.querySelectorAll('button')).every((x) => (x.getAttribute('aria-label') || x.textContent).trim().length > 0) };
  });
  check('IN09', 'German, 360 px, large text, dark: {1,5} says “,” separates the elements; the band scrolls in its own box and has names', /\{1, 2, 5\}/.test(g1.pv) && g1.msg.length > 5 && g1.msg !== 'In { }, “,” separates the elements' &&
    /2 von|8|Zeilen/.test(g2.pv) && lay.sw <= lay.W && lay.wide === 0 && lay.scrolls === 'auto' && lay.h >= 32 && lay.label && lay.label !== 'Signs of logic' && lay.names, { g1, g2, lay });
  await G.ctx.close();
  check('IN--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
