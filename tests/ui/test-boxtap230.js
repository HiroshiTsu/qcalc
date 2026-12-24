// (2.3.0, spike/entry-and-keys-230) The calculator's keys in the boxes of the panels (qc-keys.js) used with real touches, the kind of fault of NG-650 and
// NG-652: what acts when the finger is lifted moves the screen, and the click of the same touch falls on what has come under the finger.
//   BT01 in each box: a tap on it, the pages of its keys, ⌨ and back, ⌄ and the box again, "Symbols", back: its text and caret stay and nothing else is
//        pressed; a key then types at the caret
//   BT02 the key at the bottom right (Draw, Save, Next …) leaves the text of the box as it is, and presses nothing that has come under it
//   BT03 the expression being typed on the calculator, and its caret, are there after the panel is closed, and the next key goes there
//   BT04 used at random (seeded): keys, ⌫, ◀ ▶, pages, ⌨, ⌄, a turned screen, away and back: what is around the caret stays, and the box stays in sight
//   BT-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-boxtap230.js        ALL=1: every box on every screen; --seeds 1-4 --steps 40
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const { keyMode } = require('./lib-review210.js');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const BASE = process.env.BASE || (argv[0] && !argv[0].startsWith('--') ? argv[0] : 'http://127.0.0.1:8877/'), ALL = !!process.env.ALL, [FROM, TO] = opt('seeds', '1-3').split('-').map(Number), STEPS = Number(opt('steps', 40));
const C = counter('BT'), bad = { 1: [], 2: [], 3: [], 4: [] };
let touches = 0, opened = 0, moves = 0, seed = 1;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; }, pick = (a) => a[rnd(a.length)];
const back = async (p) => { for (let i = 0; i < 6 && await p.evaluate(() => !!document.querySelector('.panel.open, #sheet.open')); i++) { await p.evaluate(() => window.qalcBack()); await sleep(350); } };
// the boxes: how to come to each, and its place among the boxes with data-fk on the panel
const BOXES = {
  graph: [(H) => H.menu('plot'), 0], range: [(H) => H.menu('plot'), 1], defs: [async (H) => { await H.menu('defs').catch(async () => { await H.menu('lists'); await sleep(900); await H.page.evaluate(() => [...document.querySelectorAll('.panel.open [role=tab]')].pop().click()); }); }, 0],
  shape: [(H) => H.tool('solids'), 0], notes: [(H) => H.tool('memo'), 1], profile: [(H) => H.tool('profile'), 2]
};
const mark = (p, n) => p.evaluate((n) => { const l = [...document.querySelectorAll('.panel.open:not([inert]) [data-fk]')].filter((x) => x.getClientRects().length); const b = l[Math.min(n, l.length - 1)]; if (!b) return false; for (const x of document.querySelectorAll('[data-bt]')) x.removeAttribute('data-bt'); b.setAttribute('data-bt', ''); b.scrollIntoView({ block: 'center' }); return true; }, n);
const state = (p) => p.evaluate(() => { const b = document.querySelector('[data-bt]'), pad = document.querySelector('.fieldpad'); if (!b) return { gone: true }; const r = b.getBoundingClientRect(), q = (b.closest('.panel-body') || document.body).getBoundingClientRect(); return { v: b.value, a: b.selectionStart, b: b.selectionEnd, on: document.activeElement === b, pad: !!pad && !pad.hidden, keys: !!pad && !pad.hidden && !!pad.querySelector('.grid:not([hidden])'), sheet: document.getElementById('sheet').classList.contains('open'), panels: document.querySelectorAll('.panel.open').length, seen: Math.round(Math.min(r.bottom, q.bottom, innerHeight) - Math.max(r.top, q.top, 0)) }; });
// a real touch; what its click fell on, when that is a thing to press other than what was touched
const touch = async (p, sel, n, wait) => {
  const at = await p.evaluate(([sel, n]) => { const l = [...document.querySelectorAll(sel)].filter((x) => { const r = x.getBoundingClientRect(); if (!(r.width > 4 && r.height > 4)) return false; const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return t && (x.contains(t) || t.contains(x)); }), e = l[(n || 0) % Math.max(1, l.length)]; if (!e) return null; window.__fell = []; if (window.__see) document.removeEventListener('click', window.__see); window.__see = (ev) => { if (ev.detail && !e.contains(ev.target)) { const t = ev.target.closest('button, input, textarea, select, a, [role=button]'); if (t) window.__fell.push(t.id || t.className || t.tagName); } }; document.addEventListener('click', window.__see); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, e.textContent.trim().slice(0, 10)]; }, [sel, n || 0]);
  if (!at) return null;
  await p.touchscreen.tap(at[0], at[1]); await sleep(wait || 650); touches++;
  return { text: at[2], fell: await p.evaluate(() => window.__fell || []) };
};
const PAD = '.fieldpad:not([hidden]) ';
async function come(b, box, w, h, mode, natural) {
  const H = await open(b, BASE, C, { lang: 'en', w, h, settings: { natural } }), p = H.page;
  await p.keyboard.type('12+34', { delay: 15 }); await p.keyboard.press('ArrowLeft'); await sleep(300);
  if (mode !== 'func') { await keyMode(p, mode); await sleep(700); }
  await BOXES[box][0](H); await sleep(box === 'graph' || box === 'range' ? 3500 : 1800);
  if (!await mark(p, BOXES[box][1])) throw new Error('no box: ' + box);
  await sleep(300);
  await p.evaluate(() => { const e = document.querySelector('[data-bt]'); e.value = e.tagName === 'TEXTAREA' ? 'x+12' : e.closest('.plot-range') ? '0-12' : '12+3'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  return H;
}
async function walkThrough(b, box, w, h, mode) {
  const H = await come(b, box, w, h, mode, true), p = H.page, at = [box, w + 'x' + h, mode];
  const t0 = await touch(p, '[data-bt]', 0, 900), s0 = await state(p); opened++;
  if (!t0 || !s0.on || !s0.pad || t0.fell.length) { bad[1].push([...at, 'a tap on the box', t0, s0]); await H.ctx.close(); return; }
  if (!s0.keys) { await touch(p, PAD + '.fp-row .fp-key:not([hidden])', 0, 10); } // (words: the phone's keyboard first)
  await p.evaluate(() => { const e = document.querySelector('[data-bt]'); e.setSelectionRange(2, 2); }); await p.evaluate(() => { const e = document.querySelector('[data-bt]'); if (!/^(x\+12|12\+3|0-12)$/.test(e.value)) { e.value = e.tagName === 'TEXTAREA' ? 'x+12' : e.closest('.plot-range') ? '0-12' : '12+3'; e.setSelectionRange(2, 2); e.dispatchEvent(new InputEvent('input', { bubbles: true })); } }); await sleep(300);
  const text = (await state(p)).v;
  const KBD = PAD + '.tb-toggle', B123 = PAD + 'button[aria-label="The keys of QCalc"]';
  for (const [what, sel, n] of [['page 2', PAD + '.ptab', 1], ['page 3', PAD + '.ptab', 2], ['symbols', PAD + '.ptab', 3], ['page 1', PAD + '.ptab', 0], ['⌨', KBD], ['Symbols', PAD + '.fp-word[aria-expanded]'], ['Symbols again', PAD + '.fp-word[aria-expanded]'], ['123', B123], ['⌄', PAD + '.kb-fold'], ['the box', '[data-bt]'], ['page 1', PAD + '.ptab', 0]]) {
    if (what === 'the box') await p.evaluate(() => document.querySelector('[data-bt]').scrollIntoView({ block: 'nearest' }));
    const was = await state(p), t = await touch(p, sel, n, 750); if (!t) continue;
    const now = await state(p);
    if (now.v !== text || t.fell.length || now.sheet || now.panels !== was.panels || (what !== 'the box' && what !== '⌄' && (now.a !== was.a || !now.on)) || (what === 'the box' && !now.pad)) bad[1].push([...at, what, t, was, now]);
  }
  await p.evaluate(() => document.querySelector('[data-bt]').setSelectionRange(2, 2)); const k = await touch(p, PAD + '.grid .key.dig, ' + PAD + '.grid .key', 5), s1 = await state(p);
  if (k && !(s1.v.startsWith(text.slice(0, 2)) && s1.v.endsWith(text.slice(2)) && s1.v !== text)) bad[1].push([...at, 'a key at the caret', k, s1]);
  const s2 = await state(p), d = await touch(p, PAD + '.fp-do, ' + PAD + '.fp-draw', 0, 1500); if (d) { const s3 = await state(p); if (!s3.gone && (s3.v !== s2.v || d.fell.length)) bad[2].push([...at, d, s2, s3]); }
  await back(p); await sleep(500);
  if (mode !== 'conv') { await p.keyboard.type('5'); await sleep(400); const e = await p.evaluate(() => [document.getElementById('expr').value, document.activeElement.id]); if (e[0] !== '12+354') bad[3].push([...at, e]); }
  else { const e = await p.evaluate(() => document.getElementById('expr').value); if (e !== '12+34') bad[3].push([...at, e]); }
  await H.ctx.close();
}
async function walk(b, SEED) {
  seed = SEED * 7919 + 13;
  const box = pick(['graph', 'graph', 'defs', 'shape', 'notes']), mode = pick(['func', 'easy', 'conv']), H = await come(b, box, 411, 926, mode, !!(SEED % 2)), p = H.page; let trail = [];
  await touch(p, '[data-bt]', 0, 900);
  for (let i = 0; i < STEPS; i++) {
    const m = await state(p); if (m.gone || m.sheet) { bad[4].push([SEED, i, 'the box is gone or a sheet is over it', m, trail.slice(-4)]); break; }
    if (!m.on || !m.pad) { await p.evaluate(() => document.querySelector('[data-bt]').scrollIntoView({ block: 'nearest' })); await touch(p, '[data-bt]', 0, 800); continue; }
    const act = pick(['key', 'key', 'key', 'key', 'row', 'row', 'type', 'type', 'del', 'move', 'page', 'page', 'kbd', 'fold', 'turn', 'away', 'point']); let t = null, kind = 'same';
    if (act === 'key') { t = await touch(p, PAD + '.grid .key:not(.fp-do):not(.sym-blank):not(.sym-nav):not(.sym-field)', rnd(40), 300); kind = t && !/^(⌫|AC|◀|▶)/.test(t.text) ? 'put' : ''; }
    else if (act === 'row') { t = await touch(p, PAD + '.fp-letters .key, ' + PAD + '.fp-first .key', rnd(6), 300); kind = 'put'; }
    else if (act === 'type') { await p.keyboard.type(pick(['12', '+', 'x', '(', '3)'])); await sleep(250); kind = 'put'; }
    else if (act === 'del') { await p.keyboard.press('Backspace'); await sleep(200); kind = ''; }
    else if (act === 'move') { await p.keyboard.press(pick(['ArrowLeft', 'ArrowRight', 'Home', 'End'])); await sleep(200); }
    else if (act === 'page') t = await touch(p, PAD + '.ptab', rnd(4), 450);
    else if (act === 'kbd') t = await touch(p, PAD + '.tb-toggle, ' + PAD + 'button[aria-label="The keys of QCalc"]', 0, 700);
    else if (act === 'fold') t = await touch(p, PAD + '.kb-fold', 0, 800);
    else if (act === 'turn') { const [w, h] = pick([[926, 411], [411, 926], [360, 640]]); await p.setViewportSize({ width: w, height: h }); await sleep(1300); }
    else if (act === 'away') { await p.evaluate(async () => { const set = (v) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }; set('hidden'); await new Promise((r) => setTimeout(r, 200)); set('visible'); }); await sleep(300); }
    else if (act === 'point') t = await touch(p, '[data-bt]', 0, 400);
    const z = await state(p), what = act + (t ? ' ' + t.text : ''); trail.push(what); moves++;
    const sel = m.v.slice(0, m.a), rest = m.v.slice(m.b), sq = (x) => x.replace(/\s/g, '');
    if (z.gone || z.panels !== m.panels) { bad[4].push([SEED, i, what, 'the panel changed', trail.slice(-4)]); break; }
    if (kind === 'same' && z.v !== m.v) bad[4].push([SEED, i, what, 'was ' + m.v + ', is ' + z.v, trail.slice(-4)]);
    if (kind === 'put' && !(sq(z.v).startsWith(sq(sel).slice(0, -1)) && sq(z.v).endsWith(sq(rest)))) bad[4].push([SEED, i, what, 'around the caret: was ' + JSON.stringify([m.v, m.a]) + ', is ' + z.v, trail.slice(-4)]);
    if (t && t.fell.length) bad[4].push([SEED, i, what, 'the click fell on', t.fell, trail.slice(-4)]);
    if (z.on && z.pad && z.seen < 18) bad[4].push([SEED, i, what, 'the box is not in sight', z, trail.slice(-4)]);
  }
  await back(p); await sleep(400); const e = await p.evaluate(() => document.getElementById('expr').value); if (e !== '12+34') bad[3].push(['walk ' + SEED, e, trail.slice(-6)]);
  await H.ctx.close();
}
(async () => {
  const b = await chromium.launch(), one = async (what, f) => { try { await f(); } catch (e) { C.check('BT..', what + ' ran', false, String(e && e.stack || e).slice(0, 500)); } };
  const SCREENS = [[411, 926], [360, 640], [926, 411]], names = Object.keys(BOXES); let want = 0;
  for (const [i, box] of names.entries()) for (const [j, [w, h]] of SCREENS.entries()) for (const [k, mode] of ['func', 'easy', 'conv'].entries()) if (ALL || (j === 0 ? k === i % 3 : j === 1 && k === (i + 1) % 3)) { want++; await one([box, w, mode].join(' '), () => walkThrough(b, box, w, h, mode)); }
  for (let i = FROM; i <= (TO || FROM); i++) await one('walk ' + i, () => walk(b, i));
  C.check('BT01', opened + ' boxes, ' + touches + ' touches: the text, the caret, and nothing else pressed', opened === want && !bad[1].length, bad[1]);
  C.check('BT02', 'the key at the bottom right', opened === want && !bad[2].length, bad[2]);
  C.check('BT03', 'the expression on the calculator after the panel', opened === want && !bad[3].length, bad[3]);
  C.check('BT04', 'used at random (' + moves + ' steps)', moves > STEPS && !bad[4].length, bad[4]);
  C.check('BT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
