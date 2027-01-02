// (2.3.0, NG-650, D-168) Simple, Scientific and Conversion chosen from the list at the top left (#mode-btn), with real touches: only the page changes.
// The click of a touch that has moved the screen fell on what had come under the finger (AC: the expression was gone; ans was typed), and a list that
// closes under the finger has the keys behind it.
//   MT01 every way between the three (also the one that is on), on four screens, natural, one line and textbook: the expression, the caret, the page
//        of keys stay, and no key is pressed
//   MT02 the list opened and closed without a choice (Cancel, beside it, back): the same, and what is typed next goes to the caret
//   MT03 while the form of ∫ is open, while a line of the history is edited, with the phone's keyboard: what was typed stays
//   MT04 what moves the screen when the finger is lifted: the keys folded away and back, the row above the keys, ⌨, the pages, a line of the history: nothing else
//        is pressed (the click of the touch falls on what was touched, or on nothing)
//   MT05 the list of the chip "RAD · 15 digits" (D-169) in Simple, Scientific and Conversion: every choice in it, and closed without one (Cancel, beside it,
//        back, Other… and Cancel): what is being typed and its caret stay, no key is pressed, and what is typed next goes to the caret
//   MT-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-modetap230.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const { keyMode } = require('./lib-review210.js');
const E = require('./lib-entry222.js');
const BASE = ARGS.base(8877);
const C = counter('MT'), SCREENS = [[411, 926], [360, 640], [320, 640], [926, 411]];
const middle = (p, sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; return [x, y, e.contains(document.elementFromPoint(x, y))]; }, sel);
const tap = async (p, sel, wait) => { const r = await middle(p, sel); if (!r || !r[2]) throw new Error('cannot be touched: ' + sel + ' ' + JSON.stringify(r)); await p.touchscreen.tap(r[0], r[1]); await sleep(wait || 700); };
const state = (p) => p.evaluate(() => { const e = document.getElementById('expr'), m = document.getElementById('mlfield'); return { v: e.value, a: m && !m.hidden ? m.position : e.selectionStart, tab: (document.querySelector('#pages .on') || {}).id || '', mode: document.getElementById('mode-btn').dataset.mode, sheet: document.getElementById('sheet').classList.contains('open'), over: document.querySelectorAll('.panel.open').length }; });
const text = '12+34', ALL = !!process.env.ALL; // (ALL=1: every input on every screen)
async function fresh(b, w, h, settings, mode) {
  const H = await open(b, BASE, C, { lang: 'ja', w, h, settings });
  if (settings.textbook) await H.page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
  await sleep(500); await H.calc('8*5'); await H.page.keyboard.type('+'); await sleep(200);
  await H.page.evaluate(() => { const k = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === 'AC'); k.click(); }); await sleep(300); // text-ok: a key
  if (mode !== 'func') { await keyMode(H.page, mode); await sleep(700); }
  return H;
}
const type = async (p, conv) => { if (conv) return; await p.keyboard.type(text, { delay: 15 }); await sleep(300); for (let i = 0; i < 2; i++) await p.keyboard.press('ArrowLeft'); await sleep(300); };
(async () => {
  const b = await chromium.launch();
  const bad = { 1: [], 2: [], 3: [], 4: [], 5: [] }; let chips = 0, n = 0, lists = 0, others = 0, presses = 0;
  try {
    for (const [w, h] of SCREENS) for (const settings of [{ natural: true }, { natural: false }, { natural: true, textbook: true }].slice(0, w === 411 || ALL ? 3 : 1)) {
      const H = await fresh(b, w, h, settings, 'func'), p = H.page, name = w + 'x' + h + ' ' + JSON.stringify(settings);
      await type(p); const was = await state(p);
      if (was.v !== text) bad[1].push([name, 'the text was not typed', was]);
      for (const to of ['easy', 'func', 'easy', 'conv', 'func', 'conv', 'easy', 'easy', 'func']) {
        await tap(p, '#mode-btn', 600); const list = await state(p); await tap(p, '#sheet.open [data-key="mode-' + to + '"]', 900); const now = await state(p); n++;
        if (!list.sheet || now.sheet || now.over || now.mode !== to || now.v !== text || (to !== 'conv' && now.a !== was.a) || (to === 'func' && now.tab !== was.tab)) bad[1].push([name, to, was, now]);
      }
      for (const from of ['func', 'easy']) {
        if (from !== 'func') { await keyMode(p, from); await sleep(600); }
        for (const how of ['cancel', 'beside', 'back']) {
          const was2 = await state(p); await tap(p, '#mode-btn', 600);
          if (how === 'cancel') await tap(p, '#sheet.open [data-key="cancel"]', 700); else if (how === 'beside') { await p.touchscreen.tap(w / 2, 90); await sleep(700); } else { await p.evaluate(() => window.qalcBack()); await sleep(700); }
          const now = await state(p); lists++;
          if (now.sheet || now.over || now.v !== was2.v || now.a !== was2.a || now.mode !== from) bad[2].push([name, from, how, was2, now]);
        }
      }
      await p.keyboard.type('5'); await sleep(400); const typed = await state(p); if (typed.v !== '12+534') bad[2].push([name, 'typed after the list', typed]);
      await H.ctx.close();
    }
    // the form of ∫, a line being edited, the phone's keyboard
    for (const [w, h] of SCREENS.slice(0, 3)) {
      let H = await fresh(b, w, h, { natural: true }, 'func'), p = H.page;
      await p.evaluate(() => document.getElementById('tab-calc').click()); await sleep(400);
      await p.evaluate(() => [...document.querySelectorAll('#grid .key')].find((x) => /^∫/.test(x.textContent.trim())).click()); await sleep(900); // text-ok: a key
      await p.keyboard.type('x^2'); await sleep(500);
      const form = () => p.evaluate(() => [!document.getElementById('cform').hidden, [...document.querySelectorAll('#cform input, #cform textarea')].map((x) => x.value), document.getElementById('mode-btn').dataset.mode]);
      const f0 = await form(), r = await middle(p, '#mode-btn'); if (r) { await p.touchscreen.tap(r[0], r[1]); await sleep(700); } // (on a low screen the top row makes room for the form)
      if ((await state(p)).sheet) { await tap(p, '#sheet.open [data-key="mode-easy"]', 900); }
      const f1 = await form(); others++; if (!f0[0] || !f0[1].includes('x^2') || JSON.stringify(f0) !== JSON.stringify(f1)) bad[3].push([w, 'the form of ∫', f0, f1]);
      await H.ctx.close();
      for (const to of ['easy', 'conv', 'func']) {
        H = await fresh(b, w, h, { natural: false }, 'func'); p = H.page;
        await tap(p, '#history .h-item .h-expr', 900); await p.keyboard.type('+1'); await sleep(500);
        const l0 = await p.evaluate(() => [!!document.querySelector('.h-cell'), document.getElementById('expr').value, document.activeElement.className]);
        await tap(p, '#mode-btn', 600); await tap(p, '#sheet.open [data-key="mode-' + to + '"]', 900);
        const l1 = await p.evaluate(() => [!!document.querySelector('.h-cell'), document.getElementById('expr').value]); others++;
        if (!l0[0] || !l1[0] || l0[1] !== l1[1] || !/\+1$/.test(l1[1])) bad[3].push([w, 'a line being edited, ' + to, l0, l1]);
        await p.keyboard.type('0'); await sleep(400); const l2 = await p.evaluate(() => document.getElementById('expr').value); if (l2 !== l1[1] + '0') bad[3].push([w, 'typed in the line after ' + to, l1[1], l2]);
        await H.ctx.close();
        H = await fresh(b, w, h, { natural: true }, 'func'); p = H.page; await type(p);
        const kbd = await p.evaluate(() => { document.getElementById('k-kbd').click(); return true; }); await sleep(200); await p.setViewportSize({ width: w, height: Math.round(h * 0.6) }); await sleep(700);
        const k0 = await state(p); await tap(p, '#mode-btn', 600); await tap(p, '#sheet.open [data-key="mode-' + to + '"]', 300); await p.setViewportSize({ width: w, height: h }); await sleep(900);
        const k1 = await state(p); others++; if (!kbd || k1.v !== text || k1.mode !== to || k1.sheet || (to !== 'conv' && k1.a !== k0.a)) bad[3].push([w, 'the phone\'s keyboard, ' + to, k0, k1]);
        if (to !== 'conv') { const z = await p.evaluate(E.look); if (z.sight < 18 || z.caret) bad[3].push([w, 'after the keyboard, ' + to, z]); }
        await H.ctx.close();
      }
    }
    for (const [w, h] of SCREENS) for (const natural of [true, false]) {
      const H = await fresh(b, w, h, { natural }, 'func'), p = H.page; await type(p);
      for (const sel of ['#kb-fold', '#kb-bar button, #kb-bar', '#tb-toggle', '#tb-toggle', '#tab-calc', '#tab-mat', '#tab-num', '#k-kbd', '#k-kbd']) {
        const r = await middle(p, sel); if (!r || !r[2]) continue;
        const was = await state(p);
        await p.evaluate((sel) => { const t = document.querySelector(sel); window.__fell = []; window.__see && document.removeEventListener('click', window.__see); window.__see = (e) => { if (e.detail && !t.contains(e.target) && e.target.closest('button, .h-item, input, select')) window.__fell.push(e.target.id || e.target.className); }; document.addEventListener('click', window.__see); }, sel);
        await p.touchscreen.tap(r[0], r[1]); await sleep(700);
        const now = await state(p), fell = await p.evaluate(() => window.__fell); presses++;
        if (now.v !== was.v || now.a !== was.a || now.sheet || now.over || fell.length) bad[4].push([w, natural, sel, was, now, fell]);
      }
      await H.ctx.close();
    }
    // the list of the chip at the top
    const typing = (p) => p.evaluate(() => { const q = [...document.querySelectorAll('#convpane input')].filter((x) => x.getClientRects().length), a = document.activeElement, e = q.length ? (q.includes(a) ? a : null) : document.getElementById('expr'); return { where: q.length ? 'conv' : 'expr', focus: q.length ? !!e : a === e || a.id === 'mlfield', v: e && e.value, a: e && e.selectionStart, expr: document.getElementById('expr').value, sheet: document.getElementById('sheet').classList.contains('open'), over: document.querySelectorAll('.panel.open').length, mode: document.getElementById('mode-btn').dataset.mode, tab: (document.querySelector('#pages .on') || {}).id || '' }; });
    for (const [w, h] of ALL ? SCREENS : [SCREENS[0], SCREENS[3]]) for (const mode of ['func', 'easy', 'conv']) {
      const H = await fresh(b, w, h, { natural: w !== 360 }, 'func'), p = H.page; await type(p);
      if (mode !== 'func') { await keyMode(p, mode); await sleep(900); }
      if (mode === 'conv') { await p.keyboard.type('250', { delay: 15 }); await p.keyboard.press('ArrowLeft'); await sleep(500); }
      const keys = ['approx:exact', 'approx:auto', 'base:16', 'base:10', 'precision:30', 'precision:15', '(cancel)', '(beside)', '(back)', '(other)'].concat(mode === 'func' ? ['angle:deg', 'angle:gra', 'angle:rad'] : []);
      for (const k of keys) {
        const was = await typing(p); await tap(p, '#chip-angle', 550); const list = await typing(p);
        if (k === '(cancel)') { const sel = '#sheet.open [data-key="cancel"]'; await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'nearest' }), sel); await tap(p, sel); } else if (k === '(beside)') { await p.touchscreen.tap(w / 2, 60); await sleep(700); } else if (k === '(back)') { await p.evaluate(() => window.qalcBack()); await sleep(700); } else if (k === '(other)') { const sel = '#sheet.open [data-key="precision:other"]'; await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'nearest' }), sel); await tap(p, sel, 700); for (let i = 0; i < 2 && (await typing(p)).sheet; i++) { await p.evaluate(() => window.qalcBack()); await sleep(700); } /* (2.6.0, D-274: its box has the keys of QCalc, and Back puts the keys away first, as in every box; KH05) */ } else { const sel = '#sheet.open [data-key="' + k + '"]'; await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'nearest' }), sel); await tap(p, sel, 900); }
        const now = await typing(p); chips++;
        const same = (x) => JSON.stringify(Object.assign({}, x)); if (!list.sheet || !was.focus || same(was) !== same(now)) bad[5].push([w + 'x' + h, mode, k, was, now, list.sheet]);
      }
      await p.keyboard.type('5'); await sleep(400); const typed = await typing(p); if (typed.v !== (mode === 'conv' ? '2550' : '12+534')) bad[5].push([w + 'x' + h, mode, 'typed after the lists', typed]);
      await H.ctx.close();
    }
  } catch (e) { C.check('MT..', 'the test ran', false, String(e && e.stack || e).slice(0, 700)); }
  C.check('MT01', n + ' ways between Simple, Scientific and Conversion: the expression, its caret and the keys stay', n === (ALL ? 108 : 54) && !bad[1].length, bad[1]);
  C.check('MT02', lists + ' lists closed without a choice', lists === (ALL ? 72 : 36) && !bad[2].length, bad[2]);
  C.check('MT03', others + ' with a form, a line being edited, the phone\'s keyboard', others === 21 && !bad[3].length, bad[3]);
  C.check('MT04', presses + ' touches that move the screen press nothing else', presses >= 40 && !bad[4].length, bad[4]);
  C.check('MT05', chips + ' uses of the list of the chip at the top: what is typed and its caret stay', chips === (ALL ? 132 : 66) && !bad[5].length, bad[5]);
  C.check('MT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
