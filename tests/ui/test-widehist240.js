// (2.4.0, feature/wide-history-240, K-4, D-236) 🕘 opens the history over the whole screen, with the box to search in, Select, ⋯ and the way back.
//   WH1 a tap on 🕘: the keys and the field make room, no keyboard of the phone, more lines in sight       WH2 back by the button, 🕘, the phone's back and Esc: what was typed and its caret are there
//   WH3 a tap on an answer, #n and an expression does what it does in the calculator, and the calculator is back; also into a box of a form, and in Conversion
//   WH4 the days: today, yesterday, a date, a date of another year; none for a line without a time, nor for the pinned ones; the time zone of the phone; midnight; back in the app on another day
//   WH5 the search: the lines found and their days, no line found, ×, a line deleted while searching, Select (n), Done
//   WH6 ⋯ has all that the menu of 🕘 had, and "Clear" leaves the wide history open with nothing to select    WH7 a panel, the menu and a sheet over it are closed first by the phone's back
//   WH8 360 × 740, 320 × 640, lying, a tablet, text at 200 %, in the 10 languages: 48 px to touch, nothing cut or outside    WH9 300 lines: none is drawn again when it opens
//   WH11 a calculation still going on when it opens: its line comes there, and the calculator goes on from it    WH12 a keyboard: a digit typed is in the calculator, at the caret; not while lines are chosen or a menu is open
//   WH13 letters at 200 %: what is typed into the search is seen (four digits), and the buttons of the lines chosen are inside the screen
//   WH10 the keys folded by scrolling back are there again after it, and scrolling in it folds nothing        WH-- no page errors
// Run: node tests/ui/test-widehist240.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('WH'), DAY = 864e5, NOON = Date.UTC(2026, 11, 29, 3); // (12:00 in Tokyo)
const line = (n, expr, result, t, more) => Object.assign({ n, expr, result, input: result, base: 10, angle: 'rad', msgs: [] }, t ? { t } : {}, more || {});
const LINES = [line(1, '7*11', '77', NOON - 400 * DAY), line(2, '12*7', '84', NOON - 12 * DAY), line(3, '9*9', '81', NOON - 12 * DAY, { star: true }), line(4, '1980+10%', '2178', NOON - DAY, { note: 'rent' }),
  line(5, '6534/2', '3267', NOON - DAY + 11.9 * 36e5), line(6, '2*8', '16'), line(7, '25*4', '100', NOON - 11.5 * 36e5), line(8, '3980-25%', '2985', NOON - 36e5, { note: 'rent' })];
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => {
    const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740, tz: 'Asia/Tokyo' }, o, { store: Object.assign(o.lines === null ? {} : { history: o.lines || LINES, histno: (o.lines || LINES).length }, o.store) })), p = H.page;
    await p.clock.setFixedTime(o.now || NOON);
    const T = { H, p,
      clock: async () => { await p.locator('#btn-hist').tap(); await sleep(450); },
      type: async (t, a) => { await p.evaluate(([t, a]) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(a, a); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [t, a === undefined ? t.length : a]); await sleep(350); },
      look: () => p.evaluate(() => {
        const see = (s) => { const e = document.querySelector(s); return !!e && !!e.getClientRects().length; }, h = document.getElementById('history'), r = h.getBoundingClientRect(), e = document.getElementById('expr');
        return { wide: document.body.classList.contains('hwide'), box: see('.hs-input'), sel: see('.hs-sel'), more: see('#hist-more'), back: see('.wh-back') || see('.wh-low'), keys: see('#keypad'), field: see('#expr'), high: Math.round(r.height),
          whole: Array.from(h.querySelectorAll('.h-item')).filter((x) => { const q = x.getBoundingClientRect(); return q.height && q.top >= r.top - 1 && q.bottom <= r.bottom + 1; }).length, end: h.scrollHeight - h.scrollTop - h.clientHeight < 2,
          text: e.value, at: [e.selectionStart, e.selectionEnd], on: document.activeElement.id || document.activeElement.className, days: Array.from(h.querySelectorAll('.h-day')).map((x) => x.textContent) };
      }),
      // the headings and the numbers of the lines, in the order they stand
      rows: () => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-day, #history .h-item')).filter((x) => x.getClientRects().length).map((x) => (x.matches('.h-day') ? x.textContent : (x.closest('.h-pinned') ? '★' : '') + x.querySelector('.h-no').textContent))), // text-ok: the number of a line
      part: async (n, sel) => { await p.evaluate((n) => { for (const x of document.querySelectorAll('[data-pick]')) delete x.dataset.pick; const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent === '#' + n); it.dataset.pick = '1'; it.scrollIntoView({ block: 'center' }); }, n); await sleep(200); await p.locator('[data-pick] ' + sel).tap(); await sleep(500); }, // text-ok: the number of a line
      find: async (q) => { await p.locator('.hs-input').tap(); await p.locator('.hs-input').fill(q); await sleep(350); },
      sheet: () => p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button[data-key]')).map((x) => x.dataset.key)), key: async (k) => { await p.locator('#sheet.open button[data-key="' + k + '"]').tap(); await sleep(500); },
      phone: async () => { const r = await p.evaluate(() => window.qalcBack()); await sleep(400); return r; } };
    await sleep(300);
    return T;
  };
  try {
    let t = await start();
    await t.type('12 + 3', 2);
    const was = await t.look(); await t.clock(); const now = await t.look();
    C.check('WH1', 'the history over the whole screen, and no keyboard', !was.wide && now.wide && now.box && now.sel && now.more && now.back && !now.keys && !now.field && now.on === 'history' && now.high > was.high * 1.8 && now.whole >= was.whole + 3 && now.end, [was, now]);
    const same = []; // (each way back, with what was typed)
    for (const [k, go] of [['button', () => t.p.locator('.wh-back').tap()], ['clock', () => t.clock()], ['phone', () => t.phone()], ['Esc', () => t.p.keyboard.press('Escape')]]) {
      if (!(await t.look()).wide) await t.clock();
      await go(); await sleep(400); const l = await t.look();
      same.push([k, !l.wide && l.keys && l.field && l.text === '12 + 3' && l.at.join() === '2,2' && l.on === 'expr' && l.end && !l.days.length && l.high === was.high]);
    }
    await t.p.keyboard.type('5');
    C.check('WH2', 'back in each way, with what was typed and its caret', same.every((x) => x[1]) && (await t.look()).text === '125 + 3', [same, (await t.look()).text]);
    // ---- the lines
    await t.type('2 × ', 4); await t.clock(); await t.part(2, '.h-res'); const a = await t.look(), near = await t.p.evaluate(() => { const q = document.querySelector('[data-pick]').getBoundingClientRect(), r = document.getElementById('history').getBoundingClientRect(); return q.top >= r.top - 1 && q.bottom <= r.bottom + 1; });
    await t.type('2 × ', 4); await t.clock(); await t.part(4, '.h-no'); const n = await t.look();
    await t.clock(); await t.part(7, '.h-expr'); const e = await t.look(), band = await t.p.evaluate(() => !document.getElementById('hist-edit').hidden);
    await t.clock(); const mid = await t.look(); await t.part(5, '.h-res'); const e2 = await t.look(), band2 = await t.p.evaluate(() => !document.getElementById('hist-edit').hidden); await t.phone(); await t.type('');
    await t.p.evaluate(() => window.QalcCore && document.querySelector('#mode-btn').click()); await sleep(400); await t.key('mode-conv'); await t.clock(); const cw = await t.look(); await t.part(7, '.h-res');
    const conv = await t.p.evaluate(() => Array.from(document.querySelectorAll('.convpane input')).map((x) => x.value));
    await t.p.evaluate(() => document.querySelector('#mode-btn').click()); await sleep(400); await t.key('mode-func');
    C.check('WH3', 'an answer, a number, an expression: as in the calculator, which is back', !a.wide && a.text === '2 × 84' && near && !n.wide && n.text === '2 × #4' && !e.wide && band && e.text === '25*4' && mid.wide && !e2.wide && band2 && e2.text === '25*4×3267' && cw.wide && conv.includes('100'), [a, near, n, e, band, mid.wide, e2, conv]);
    await t.H.ctx.close();
    // ---- the days
    t = await start(); await t.clock(); const d = [await t.rows()];
    await t.p.clock.setFixedTime(NOON + 12 * 36e5 - 200); await t.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await t.p.clock.setFixedTime(NOON + 12 * 36e5 + 1000); await sleep(1800); d.push(await t.rows()); // (midnight while it is open)
    await t.p.clock.setFixedTime(NOON + 5 * DAY); await t.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(200); d.push(await t.rows()); await t.H.ctx.close();
    t = await start({ tz: 'America/Lima', lang: 'ja', locale: 'ja-JP' }); await t.clock(); d.push(await t.rows()); await t.H.ctx.close();
    const tail = (x) => x.slice(1).join(' '), Y = 'Mon, November 24, 2025 #1 Thu, December 17 #2 ';
    C.check('WH4', 'the days of the lines', d[0][0] === '★#3' && tail(d[0]) === Y + 'Yesterday #4 #5 #6 Today #7 #8' && tail(d[1]) === Y + 'Mon, December 28 #4 #5 #6 Yesterday #7 #8' && tail(d[2]) === 'Mon, November 24, 2025 #1 Thu, December 17, 2026 #2 Mon, December 28, 2026 #4 #5 #6 Tue, December 29, 2026 #7 #8' && tail(d[3]) === '2025年11月23日(日) #1 12月16日(水) #2 昨日 #4 今日 #5 #6 #7 #8', d);
    // ---- the search
    t = await start(); await t.clock(); await t.find('rent'); const s1 = [await t.rows(), await t.p.evaluate(() => document.querySelector('.hs-sel').textContent)]; // text-ok: the number on the button
    await t.find('zzz'); const s2 = [await t.rows(), await t.p.evaluate(() => [document.querySelector('.h-nohit').textContent, document.querySelector('.hs-sel').disabled])];
    await t.p.locator('.hs-clear').tap(); await sleep(300); const s3 = [(await t.rows()).length, (await t.look()).on, await t.p.evaluate(() => [document.querySelector('.hs-input').value, !!document.querySelector('.h-nohit'), document.querySelector('.hs-clear').hidden])];
    await t.find('rent'); await t.part(4, '.h-more'); await sleep(300); await t.key('del'); const s4 = await t.rows();
    await t.p.locator('#toast button').tap(); await sleep(500); const s5 = await t.rows();
    await t.p.locator('.hs-sel').tap(); await sleep(900); const s6 = await t.p.evaluate(() => [document.querySelectorAll('.h-item.sel').length, document.querySelector('.hs-info').textContent.replace(/\s+/g, ' '), !!document.querySelector('.hsearch').getClientRects().length]);
    await t.p.locator('.hs-btns .primary').tap(); await sleep(400); const s7 = await t.look();
    C.check('WH5', 'the search', s1[0].join(' ') === 'Yesterday #4 Today #8' && /\(2\)/.test(s1[1]) && !s2[0].length && /zzz/.test(s2[1][0]) && s2[1][1] && s3[0] === 12 && s3[1] === 'hs-input' && s3[2].join() === ',false,true' && s4.join(' ') === 'Today #8' && s5.join(' ') === 'Yesterday #4 Today #8' && s6[0] === 2 && /5163/.test(s6[1].replace(/\D/g, '')) && !s6[2] && s7.wide && s7.box && s7.on.includes('hs-sel'), [s1, s2, s3, s4, s5, s6, s7]);
    // ---- ⋯
    await t.p.locator('#hist-more').tap(); await sleep(400); const m1 = await t.sheet(); await t.key('h-search'); await sleep(200); const m2 = (await t.look()).on;
    await t.p.locator('#hist-more').tap(); await sleep(400); await t.key('clear'); await t.key('ok'); await sleep(400); const m3 = [await t.look(), await t.p.evaluate(() => [document.querySelector('.hs-input').disabled, document.querySelector('.hs-sel').disabled, !!document.querySelector('#history .empty')])];
    await t.p.locator('#toast button').tap(); await sleep(600); const m4 = [(await t.rows()).length, await t.p.evaluate(() => document.querySelector('.hs-sel').disabled)];
    C.check('WH6', '⋯ has the whole menu', m1.join() === 'h-search,h-select,export,import,clear,cancel' && m2 === 'hs-input' && m3[0].wide && !m3[0].days.length && m3[1].every(Boolean) && m4[0] === 12 && !m4[1], [m1, m2, m3, m4]);
    // ---- what is over it
    await t.part(7, '.h-more'); await sleep(300); const o0 = await t.sheet(); await t.phone(); const o1 = [(await t.sheet()).length, (await t.look()).wide];
    await t.part(7, '.h-more'); await sleep(300); await t.key('whole'); await sleep(700); const pn = () => t.p.evaluate(() => document.querySelectorAll('.panel.open').length), o2 = await pn(); await t.phone(); const o3 = [await pn(), (await t.look()).wide];
    await t.p.locator('#btn-menu').tap(); await sleep(400); await t.phone(); const o4 = (await t.look()).wide; await t.phone(); const o5 = (await t.look()).wide, o6 = await t.phone();
    C.check('WH7', 'what is over it is closed first', o0.includes('whole') && !o1[0] && o1[1] && o2 === 1 && !o3[0] && o3[1] && o4 && !o5 && !o6, [o0.length, o1, o2, o3, o4, o5, o6]);
    await t.H.ctx.close();
    // ---- the sizes
    const bad = [], sizes = [];
    const fit = () => t.p.evaluate(() => {
      const out = [], W = innerWidth, H = innerHeight;
      for (const x of document.querySelectorAll('.hs-box, .hs-clear, .hs-sel, .wh-more, .wh-low, .wh-back')) {
        const r = x.getBoundingClientRect(); if (!r.width) continue;
        const name = x.className, wide = x.matches('.hs-clear') ? r.width + 4 : r.width;
        if (wide < 48 || r.height < 47.9) out.push(name + ' ' + Math.round(wide) + 'x' + Math.round(r.height));
        if (r.left < 0 || r.right > W + 0.5 || r.bottom > H + 0.5) out.push(name + ' outside');
        if (x.matches('.btn') && x.scrollWidth > x.clientWidth + 1) out.push(name + ' cut');
      }
      const i = document.querySelector('.hs-input'), c = document.createElement('canvas').getContext('2d'), s = getComputedStyle(i); c.font = '15px ' + s.fontFamily;
      if (!i.value && c.measureText(i.placeholder).width > i.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 2) out.push('placeholder cut: ' + i.placeholder);
      for (const x of document.querySelectorAll('.h-day')) if (x.scrollWidth > x.clientWidth + 1) out.push('day cut');
      if (document.documentElement.scrollWidth > W) out.push('page wider');
      return [out, Math.round(document.getElementById('history').getBoundingClientRect().height), i.placeholder];
    });
    for (const [lang, w, h, big] of LANGS.map((l) => [l, 320, 640]).concat([['ja', 360, 740], ['de', 360, 740], ['ja', 740, 360], ['de', 740, 360], ['en', 1280, 800], ['ja', 800, 1280], ['de', 360, 740, true], ['ja', 320, 640, true]])) {
      t = await start({ lang, w, h, big, locale: lang === 'en' ? 'en-US' : lang }); await t.clock(); const one = await fit(); await t.find('1'); const typed = await fit(), l = await t.look();
      for (const x of one[0].concat(typed[0])) bad.push([lang, w, h, !!big, x]);
      if (!l.wide || !l.back || one[1] < (h > 500 ? h - (big ? 300 : 200) : h - 125)) bad.push([lang, w, h, l, one[1]]);
      const two = await t.p.evaluate(() => document.querySelector('.hsearch').classList.contains('hs-two')); if (two !== !!big) bad.push([lang, w, h, !!big, 'rows', two]); // (one row, two with large letters)
      sizes.push([lang, w, h, one[1], one[2]]); await t.H.ctx.close();
    }
    C.check('WH8', 'every size and language', !bad.length, bad.length ? bad : sizes);
    // ---- 300 lines
    const many = Array.from({ length: 300 }, (_, i) => line(i + 1, i + '*3', String(i * 3), NOON - (300 - i) * 36e5));
    t = await start({ lines: many }); await t.p.waitForFunction(() => document.querySelectorAll('#history .h-item').length === 300, null, { timeout: 30000 });
    const o = await t.p.evaluate(async () => { const all = Array.from(document.querySelectorAll('#history .h-item')); const t0 = performance.now(); document.getElementById('btn-hist').click(); document.getElementById('history').getBoundingClientRect(); const ms = performance.now() - t0; await new Promise((r) => setTimeout(r, 600)); const now = Array.from(document.querySelectorAll('#history .h-item')); return { ms: Math.round(ms), same: now.length === 300 && now.every((x, i) => x === all[i]), days: document.querySelectorAll('.h-day').length }; });
    C.check('WH9', '300 lines: the lines there, none drawn again', o.same && o.days === 13 && o.ms < 1500, o);
    // ---- the keys folded by scrolling back
    const fold = () => t.p.evaluate(() => document.getElementById('keypad').classList.contains('folded')), up = async () => { await t.p.mouse.move(150, 150); for (let i = 0; i < 8; i++) { await t.p.mouse.wheel(0, -400); await sleep(60); } await sleep(300); };
    await up(); const f1 = await fold(); await t.p.locator('.wh-back').tap(); await sleep(400); await up(); const f2 = await fold(); await t.clock(); await t.p.locator('.wh-back').tap(); await sleep(500); const f3 = [await fold(), (await t.look()).end];
    C.check('WH10', 'the keys are there after it', !f1 && f2 && !f3[0] && f3[1], [f1, f2, f3]);
    await t.H.ctx.close();
    // ---- a calculation that goes on
    t = await start(); await t.type('sum(1/x^2, 1, 60000)'); await t.p.keyboard.press('Enter'); await t.clock(); const g1 = await t.rows();
    await t.p.waitForFunction(() => Array.from(document.querySelectorAll('#history .h-item')).some((x) => x.querySelector('.h-no').textContent === '#9' && x.getClientRects().length), null, { timeout: 60000 }).catch(() => { }); await sleep(300); // text-ok: the number of a line
    const g2 = [await t.rows(), (await t.look()).end]; await t.p.locator('.wh-back').tap(); await sleep(400); const g3 = (await t.look()).text; await t.p.keyboard.type('*2'); await sleep(300); const g4 = (await t.look()).text;
    C.check('WH11', 'a calculation done while it is open is seen there', !g1.includes('#9') && g2[0].slice(-1)[0] === '#9' && g2[1] && g3 === '' && g4 === 'ans*2', [g1.slice(-2), g2[0].slice(-2), g2[1], g3, g4]);
    // ---- a keyboard
    await t.type('12 + 3', 2); await t.clock(); await t.p.keyboard.press('7'); await sleep(400); const k1 = await t.look();
    await t.clock(); await t.p.locator('#hist-more').tap(); await sleep(400); await t.p.keyboard.press('8'); await sleep(200); const k2 = [(await t.sheet()).length > 0, (await t.look()).wide]; await t.key('h-select'); await t.p.keyboard.press('8'); await sleep(200); const k3 = [(await t.look()).wide, await t.p.evaluate(() => document.body.classList.contains('hselect'))];
    await t.p.locator('.hs-btns .primary').tap(); await sleep(900); await t.p.keyboard.type('+1'); await sleep(400); const k4 = await t.look();
    C.check('WH12', 'a keyboard: the calculator is back with what is typed', !k1.wide && k1.text === '127 + 3' && k1.at[0] === 3 && k2.every(Boolean) && k3.every(Boolean) && !k4.wide && k4.text === '127+1 + 3', [k1, k2, k3, k4.text]);
    await t.H.ctx.close();
    // ---- large letters
    const large = [];
    for (const lang of LANGS) for (const [w, h] of [[320, 640], [360, 740]]) {
      t = await start({ lang, w, h, big: true, locale: lang === 'en' ? 'en-US' : lang }); await t.clock(); await t.find('2985');
      const room = await t.p.evaluate(() => { const i = document.querySelector('.hs-input'), s = getComputedStyle(i), x = document.createElement('span'); x.style.cssText = 'position:absolute;font-size:16px'; x.textContent = '2985'; document.body.append(x); const need = x.getBoundingClientRect().width; x.remove(); return i.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - need; });
      await t.p.locator('.hs-sel').tap(); await sleep(900);
      const out = await t.p.evaluate(() => Array.from(document.querySelectorAll('.hs-btns .btn')).filter((x) => { const r = x.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || r.width < 47.9 || r.height < 47.9 || x.scrollWidth > x.clientWidth + 1; }).map((x) => x.textContent));
      if (room < 0 || out.length) large.push([lang, w, Math.round(room), out]);
      await t.H.ctx.close();
    }
    C.check('WH13', 'letters at 200 %: the words of the search and the buttons are seen', !large.length, large);
  } catch (e) { C.check('WH..', 'the test ran', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('WH--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
