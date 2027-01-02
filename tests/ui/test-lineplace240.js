// QCalc 2.4.0 (K-3, D-236): the field is one row high while nothing is typed; ⋯ and #n stand at one place in every line of the history.
//   LP01 lines of one row and two, a matrix, a definition, a note, pinned: ⋯ and #n at the same place, their middles on one height; the same while one is edited   LP02 no text under the number: five sizes of the text, the three ways to wrap, on its side
//   LP03 #n is 48 x 48 to touch, ⋯ 38 or more high, ⤢ is there for a matrix   LP04 choosing: the box, then the number, whole   LP05 a number of three and four digits whole, text at 80, 100 and 180 %
//   LP06 360 x 740: the empty field at most 64 px (103 until 2.3.1), its box 48, four lines of one row in sight   LP07 320 x 640: after = the line before is whole in sight   LP08 the first key: the last line stays in sight and does not jump
//   LP09 "Variables 1" beside the empty field, the hint whole, in ten languages at 320 and 360   LP10 the simple keys and the converter, the notation, the textbook input, RPN: no page error, the keys in place   LP-- no page errors
// Usage: node tests/ui/test-lineplace240.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
(async () => {
  const errs = [], browser = await chromium.launch();
  const open = async (o = {}) => {
    const c = await browser.newContext({ viewport: { width: o.w || 360, height: o.h || 740 }, hasTouch: true, isMobile: true, locale: 'en-US' }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(([lang, set]) => { if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ lang, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false, ...set } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, [o.lang || 'en', o.set || {}]);
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500);
    return p;
  };
  const calc = async (p, l) => { for (const x of l) { await p.locator('#expr').fill(x); await enter(p); } };
  const clear = async (p) => { await p.locator('#expr').fill(''); await sleep(400); };
  const KINDS = ['1980+10%', '5 km to mile', 'sqrt(2)*3', '2^300', '1/3+1/7+1/11+2/13+5/17+22/7', '[1,2;3,4]*2', 'rate := 7', '25*4', '3980-25%'];
  // each line: where the number and the ⋯ are from the corner of the line, and the text that is under the number (by the height of a capital letter)
  const places = (p) => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).filter((i) => i.getBoundingClientRect().height).map((i) => {
    const r = (q) => i.querySelector(q).getBoundingClientRect(), t = i.getBoundingClientRect(), no = r('.h-no'), mo = r('.h-more'), under = [];
    const w = document.createTreeWalker(i, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode.closest('.h-no, .h-more, .h-wv, .katex-mathml, .sr-only') || !n.nodeValue.trim() ? 2 : 1) });
    for (let n; (n = w.nextNode());) { const g = document.createRange(), fs = parseFloat(getComputedStyle(n.parentNode).fontSize) * 0.36; g.selectNodeContents(n); for (const b of g.getClientRects()) { const m = (b.top + b.bottom) / 2; if (b.left < no.right - 1 && b.right > no.left + 1 && m - fs < no.bottom - 0.5 && m + fs > no.top + 0.5) under.push(n.nodeValue.slice(0, 20)); } }
    return { n: i.querySelector('.h-no').textContent, x: Math.round(no.left - t.left), y: Math.round((no.top + no.bottom) / 2 - t.top), my: Math.round((mo.top + mo.bottom) / 2 - t.top), mx: Math.round(mo.left - t.left), under, wv: !!i.querySelector('.h-wv').getBoundingClientRect().height, cut: (() => { const g = document.createRange(); g.selectNodeContents(i.querySelector('.h-no')); return g.getBoundingClientRect().width > no.width - 4; })() };
  }));
  const one = (l) => new Set(l.map((x) => [x.x, x.y, x.mx, x.my].join())).size === 1 && l.every((x) => Math.abs(x.y - x.my) <= 1);
  const line = (p, n) => p.locator('#history .h-item').filter({ has: p.locator('.h-no', { hasText: new RegExp('^#' + n + '$') }) }).first();
  let p = await open({ h: 900 });
  await calc(p, KINDS); await clear(p);
  for (const [n, k] of [[2, 'star'], [3, 'note']]) {
    const m = line(p, n).locator('.h-more'); await m.scrollIntoViewIfNeeded(); await sleep(150); await m.tap(); await p.waitForSelector('#sheet.open'); await sleep(300);
    await p.locator('#sheet button[data-key="' + k + '"]').tap(); await sleep(500);
    if (k === 'note') { await p.locator('#sheet input').fill('rent of March'); await p.locator('#sheet input').press('Enter'); await sleep(500); }
  }
  const plain = await places(p);
  await line(p, 8).scrollIntoViewIfNeeded(); await line(p, 8).locator('.h-expr').tap(); await sleep(800);
  const edit = await places(p);
  check('LP01', 'one place in every line, edited too', plain.length === KINDS.length && one(plain) && one(edit) && edit[0].y === plain[0].y && !edit.some((x) => x.under.length), { plain, edit });
  const under = plain.filter((x) => x.under.length).map((x) => ['100', x]);
  for (const [name, o] of Object.entries({ s80: { set: { text_size_h: 'custom', text_custom_h: 0.8 } }, s130: { set: { text_size_h: 'custom', text_custom_h: 1.3 } }, s180: { set: { text_size_h: 'custom', text_custom_h: 1.8 } }, chars: { set: { wrap: 'chars' } }, none: { set: { wrap: 'none' } }, side: { w: 740, h: 360 }, narrow: { w: 320, h: 640 } })) {
    const q = await open(o); await calc(q, KINDS); await clear(q); const l = await places(q); for (const x of l) if (x.under.length) under.push([name, x]); if (!one(l)) under.push([name, 'places', l]); await q.context().close();
  }
  check('LP02', 'no text under the number', !under.length, under);
  await p.context().close(); p = await open({ h: 900 }); await calc(p, KINDS); await clear(p);
  const touch = await p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).filter((i) => i.getBoundingClientRect().height).map((i) => {
    const e = i.querySelector('.h-no'), b = e.getBoundingClientRect(), s = getComputedStyle(e, '::before'), top = b.top + parseFloat(s.top), h = b.height - parseFloat(s.top) - parseFloat(s.bottom), w = b.width - parseFloat(s.left) - parseFloat(s.right), m = i.querySelector('.h-more').getBoundingClientRect(), t = i.getBoundingClientRect();
    return [e.textContent, Math.round(w), Math.round(h), Math.round(top - t.top), Math.round(t.bottom - top - h), m.width, m.height];
  }));
  const wv = (await places(p)).find((x) => x.n === '#6');
  check('LP03', '48 x 48 to touch', touch.every((x) => x[1] >= 46 && x[2] >= 46 && x[3] >= -4 && x[4] >= -2 && x[5] >= 48 && x[6] >= 38) && wv.wv, { touch, wv });
  await p.locator('#btn-hist').tap(); await sleep(500); await p.locator('#hist-more').tap(); await sleep(500); await p.locator('[data-key="h-select"]').first().tap(); await sleep(800);
  const sel = await places(p), box = await p.evaluate(() => { const i = document.querySelector('#history .h-item'), s = getComputedStyle(i, '::before'), no = i.querySelector('.h-no').getBoundingClientRect(), t = i.getBoundingClientRect(); return { right: parseFloat(s.left) + parseFloat(s.width), mid: parseFloat(s.top) + parseFloat(s.height) / 2, no: no.left - t.left, noMid: (no.top + no.bottom) / 2 - t.top, edge: no.left }; });
  check('LP04', 'choosing: the box, then the number', one(sel.map((x) => ({ ...x, mx: 0 }))) && box.right <= box.no && Math.abs(box.mid - box.noMid) <= 1 && box.edge >= 0 && !sel.some((x) => x.under.length || x.cut), { sel, box });
  await p.context().close();
  const wide = [];
  for (const f of [0.8, 1, 1.8]) {
    const q = await open({ set: { text_size_h: 'custom', text_custom_h: f } }); await calc(q, KINDS); await clear(q);
    for (const no of ['#123', '#1234']) { await q.evaluate((t) => { for (const i of document.querySelectorAll('#history .h-item')) { i.querySelector('.h-no').textContent = t; i.style.setProperty('--nd', String(t.length - 1)); } }, no); await sleep(200); for (const x of await places(q)) if (x.cut || x.under.length) wide.push([f, no, x]); }
    await q.context().close();
  }
  check('LP05', 'numbers of three and four digits', !wide.length, wide);
  const room = (q) => q.evaluate(() => { const H = document.querySelector('#history').getBoundingClientRect(), b = (s) => document.querySelector(s).getBoundingClientRect(), l = Array.from(document.querySelectorAll('#history .h-item')).map((x) => x.getBoundingClientRect()).filter((x) => x.height); return { entry: Math.round(b('.entry').height), expr: Math.round(b('#expr').height), whole: l.filter((x) => x.top >= H.top - 1 && x.bottom <= H.bottom + 1).length, last: l.length ? Math.round(l[l.length - 1].top) : null, lastIn: !!l.length && l[l.length - 1].top >= H.top - 1 && l[l.length - 1].bottom <= H.bottom + 1, keys: Math.round(b('#keypad').bottom) <= innerHeight + 1 }; });
  const SHORT = ['1980+10%', '7*8', '25*4', '100/4', '12+3', '3980-25%'];
  // (2.6.0, D-276: with a number typed, the row of what can follow it stands over the box, in the place of the history; the box and the keys stay. So the last line goes up by that row, and by no more;
  //  with the row switched off it stays where it was, as until now)
  for (const offers of [true, false]) {
    p = await open({ set: { offers } }); await calc(p, SHORT); await clear(p); const empty = await room(p);
    if (offers) check('LP06', 'the empty field is one row, four lines in sight', empty.entry <= 64 && empty.expr >= 48 && empty.whole >= 4 && empty.keys, empty);
    await p.locator('.key').filter({ hasText: /^7$/ }).first().tap(); await sleep(900); const typed = await room(p), row = await p.evaluate(() => { const r = document.getElementById('offers'); return r ? r.offsetHeight : 0; });
    check('LP08', 'the first key: the last line stays' + (offers ? ', but for the row of what can follow' : ''), typed.lastIn && offers === row > 0 && row <= 52 && Math.abs(empty.last - row - typed.last) <= 12, { empty, typed, row }); await p.context().close();
  }
  p = await open({ w: 320, h: 640 }); await calc(p, SHORT); await sleep(1700); const after = await room(p);
  check('LP07', '320 x 640 after =: the line before in sight', after.lastIn && after.whole >= 1 && after.keys, after); await p.context().close();
  const hints = [];
  for (const w of [320, 360]) for (const lang of ['en', 'de', 'es', 'fr', 'it', 'id', 'pt-BR', 'ja', 'ko', 'zh-TW']) {
    const q = await open({ w, h: 640, lang }); await calc(q, ['rate := 7', '1+1']); await q.locator('.key').filter({ hasText: /^AC$/ }).first().tap(); await sleep(500); // (AC after =: emptied by typing, K-1 has "Undo" there too, and the two are in the row above)
    const x = await q.evaluate(() => { const e = document.querySelector('#expr'), c = document.createElement('canvas').getContext('2d'), s = getComputedStyle(e, '::placeholder'), v = document.querySelector('#varsbtn').getBoundingClientRect(), b = e.getBoundingClientRect(); c.font = s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily; return { text: Math.round(c.measureText(e.placeholder).width), room: e.clientWidth, h: Math.round(document.querySelector('.entry').getBoundingClientRect().height), beside: v.height > 0 && v.left >= b.right - 1 && v.top >= b.top && v.bottom <= b.bottom }; });
    if (x.text > x.room || x.h > 64 || !x.beside) hints.push([w, lang, x]); await q.context().close();
  }
  check('LP09', '"Variables 1" beside the hint', !hints.length, hints);
  const modes = [];
  for (const set of [{ natural: true }, { textbook: true }, { rpn: true }]) { const q = await open({ set }); await calc(q, SHORT.slice(0, 3)); await sleep(300); await q.locator('.key').filter({ hasText: /^AC$/ }).first().tap(); await sleep(700); const x = await room(q); if (!x.keys || !x.lastIn) modes.push([set, x]); await q.context().close(); }
  check('LP10', 'the notation, the textbook input, RPN', !modes.length, modes);
  check('LP--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
