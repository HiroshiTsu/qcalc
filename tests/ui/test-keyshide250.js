// QCalc 2.5.0 (K-8, D-240): the keys hidden and shown on any screen, by the same button at the right end of the band above them and the same bar in their place.
//   KH01 the calculator, its three screens: five times hidden and shown; what is typed, the caret, the answer and the history's place are the same; the bar at the bottom right, 48 px to touch
//   KH02 hidden is remembered for each screen while QCalc is open, and not when it is opened again; a touch on the field shows the keys
//   KH03 every panel and sheet with a box: the button above the keyboard, the bar at the bottom over nothing, the text and the caret kept, five times; the same place on every screen
//   KH04 a box for a number with the large keys: digits, sign, point, one deleted, all deleted, on to the next box; kept   KH05 back: the keys first, then the panel; the phone's keyboard as before
//   KH06 typed with a keyboard of its own while hidden   KH07 sizes, languages, text 200 %, dark: seen whole, 48 px to touch, no name of a tab cut   KH08 the phone closes its keyboard: the bar
//   KH09 a panel closed with its keys hidden: they are there when it is opened again   KH--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-keyshide250.js [--do 1,2,3,…] [--only <regexp>] [--part 1/3] (the walk of KH03; the others with the first part)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const { screens, home, still } = require('./lib-ui-screens.js');
const BASE = ARGS.base(8877), DO = ARGS.opt('do', '1,2,3,4,5,6,7,8').split(','), ONLY = ARGS.opt('only', ''), part250 = /^(\d+)\/(\d+)$/.exec(ARGS.opt('part', '')), C = counter('HK');
const rows = [['1980+10%', '2178'], ['25 × 4', '100'], ['5+5', '10'], ['√(2)', '1.414213562'], ['120 × 1.1', '132'], ['7 × 8', '56'], ['300/12', '25'], ['15²', '225'], ['3 × 9', '27'], ['64/2', '32'], ['9 × 9', '81'], ['1+1', '2']].map(([expr, result], i) => ({ n: i + 1, t: 1.7e12, expr, result, approx: false, base: 10, angle: 'rad', msgs: [], input: result }));
// the band's button and the bar as they are touched: the height that answers at the middle of each
const seen = (p) => p.evaluate(() => {
  const one = (q) => { const l = Array.from(document.querySelectorAll(q)).filter((x) => x.getBoundingClientRect().height > 0 && getComputedStyle(x).visibility !== 'hidden'), e = l.find((x) => x.closest('.panel, .fieldpad') || x.matches('.fp-bar')) || (document.querySelector('.panel.open') ? null : l[0]); if (!e) return null;
    const r = e.getBoundingClientRect(), w = e.querySelector('.kb-show') || e, q2 = w.getBoundingClientRect(), x = q2.left + q2.width / 2, y = r.top + r.height / 2, on = (yy) => { const t = document.elementFromPoint(x, yy); return !!t && e.contains(t); };
    let up = 0, down = 0; while (up < 60 && on(y - up)) up++; while (down < 60 && on(y + down)) down++;
    return { touch: up + down - 1, right: Math.round(innerWidth - q2.right), bottom: Math.round(innerHeight - r.bottom), in: q2.left >= 0 && q2.right <= innerWidth && r.bottom <= innerHeight + 1, cut: Array.from(w.children).some((c) => { const k = c.getBoundingClientRect(); return k.width > 0 && (k.left < q2.left + 1 || k.right > q2.right - 1); }) || q2.width > innerWidth - 16, w: Math.round(q2.width), top: r.top, name: e.getAttribute('aria-label'), text: w.textContent }; };
  return { hide: one('.kb-fold'), show: one('.kb-bar') };
});
const place = (p) => p.evaluate(() => { const H = document.getElementById('history'), top = H.getBoundingClientRect().top, l = Array.from(H.querySelectorAll('.h-item')).find((x) => x.getBoundingClientRect().bottom > top + 1); return [l && l._h ? l._h.n : 0, l ? Math.round(l.getBoundingClientRect().top - top) : 0]; });
(async () => {
  const b = await chromium.launch();
  const calc = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740 }, o, { settings: Object.assign({ angle: 'rad' }, o.settings), store: Object.assign({ history: rows, histno: rows.length }, o.store) })); await sleep(900); return H; };
  const part = async (n, id, name, run) => { if (!DO.includes(n) || (part250 && n !== '3' && part250[1] !== '1')) return; try { const [ok, d] = await run(); C.check(id, name, ok, d); } catch (e) { C.check(id, name, false, String(e.stack).slice(0, 900)); } };
  await part('1', 'KH01', 'the calculator, five times', async () => {
    const bad = [], at = {};
    for (const mode of ['func', 'easy', 'conv']) for (const from of ['end', 'middle']) {
      const H = await calc({ store: { keymode: mode } }), p = H.page, T = taps(H);
      if (mode !== 'conv') { await T.keys(['7', '×', '8', '5']); await p.evaluate(() => { const e = document.getElementById('expr'); e.focus(); e.setSelectionRange(1, 3); }); await sleep(900); }
      else { await T.keys(['7', '5']); await sleep(900); }
      if (from === 'middle') { await p.evaluate(() => { document.getElementById('history').scrollTop = 130; }); await sleep(500); if (await p.evaluate(() => QC.fold.on)) await T.tap('#kb-bar', 600); await p.evaluate(() => { document.getElementById('history').scrollTop = 130; }); await sleep(400); }
      const all = async () => JSON.stringify([await place(p), await p.evaluate(() => { const e = document.getElementById('expr'); return [e.value, e.selectionStart, e.selectionEnd, (document.querySelector('.entry .preview') || {}).textContent, Array.from(document.querySelectorAll('#convpane input, #convpane .cv-out')).map((x) => x.value || x.textContent)]; })]);
      const was = await all(); let s = null;
      for (let i = 0; i < 5; i++) {
        const h = (await seen(p)).hide; if (!h || h.touch < 47 || !h.in) bad.push([mode, 'the button', h]);
        await T.tap('#kb-fold', 500); s = (await seen(p)); if (s.hide || !s.show || s.show.touch < 47 || !s.show.in) bad.push([mode, 'the bar', s]);
        await T.tap('#kb-bar', 500);
      }
      const now = await all(); if (now !== was) bad.push([mode, from, was, now]);
      at[mode] = s.show && [s.show.right, s.show.bottom, s.show.w]; await H.ctx.close();
    }
    return [!bad.length && new Set(Object.values(at).map(String)).size === 1, { bad, at }];
  });
  await part('2', 'KH02', 'remembered for each screen while it is open', async () => {
    const H = await calc({ store: { keymode: 'func' } }), p = H.page, T = taps(H), on = () => p.evaluate(() => QC.fold.on), to = async (m) => { await T.tap('#mode-btn', 600); await T.tap('#sheet.open [data-key="mode-' + m + '"]', 900); }, got = [];
    await T.tap('#kb-fold', 500); got.push(await on()); await to('easy'); got.push(await on()); await to('func'); got.push(await on());
    await T.tap('#expr', 500); got.push(await on()); await T.tap('#kb-fold', 500); got.push(await on());
    await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700); got.push(await on());
    await H.ctx.close(); return [JSON.stringify(got) === '[true,false,true,false,true,false]', got];
  });
  await part('3', 'KH03', 'every panel and sheet with a box', async () => {
    const H = await calc({}), p = H.page, bad = [], bars = new Map(), count = { screens: 0, boxes: 0, kinds: {} };
    const tools = await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
    for (const s of screens(tools).filter((x) => !ONLY || new RegExp(ONLY).test(x.id)).filter((x, i) => !part250 || i % Number(part250[2]) === Number(part250[1]) - 1)) { // part-ok: every part is run each time
      try {
        await home(p); if (await s.run(H) === false) continue; await still(p); count.screens++;
        const find = (n) => p.evaluate((n) => { // (the first box of each way of typing)
          const root = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop(); if (!root) return null;
          const l = Array.from(root.querySelectorAll('input, textarea')).filter((x) => x.offsetParent && !x.disabled && !x.readOnly && !/^(checkbox|radio|range|file|color|date|time|datetime-local)$/.test(x.type)), way = (x) => x.dataset.fk !== undefined ? 'fk' : /decimal|numeric/.test(x._im || x.inputMode) && x.type !== 'number' ? 'num' : 'other', w = [];
          for (const x of l) if (!w.some((y) => way(y) === way(x))) w.push(x);
          const e = w[n]; if (!e) return null; window.__box = e; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { way: way(e), x: r.left + Math.min(r.width / 2, 60), y: r.top + Math.min(r.height / 2, 24), hit: e.contains(document.elementFromPoint(r.left + Math.min(r.width / 2, 60), r.top + Math.min(r.height / 2, 24))) };
        }, n);
        for (let n = 0; n < 3; n++) {
          const e = await find(n); if (!e) break; if (!e.hit) continue;
          await p.touchscreen.tap(e.x, e.y); await sleep(650);
          const is = () => p.evaluate(() => { const x = window.__box; let c = null; try { c = [x.selectionStart, x.selectionEnd]; } catch (y) { /* */ } return JSON.stringify([x.isConnected, x.value, c, document.activeElement === x]); });
          if (!await p.evaluate(() => { const x = window.__box; if (!x.isConnected || document.activeElement !== x) return false; try { if (x.value.length > 1) x.setSelectionRange(1, 1); } catch (y) { /* */ } return true; })) continue;
          count.boxes++; count.kinds[e.way] = (count.kinds[e.way] || 0) + 1; const was = await is();
          for (let i = 0; i < 5; i++) {
            const h = (await seen(p)).hide; if (!h || h.touch < 47 || !h.in) { bad.push([s.id, e.way, 'the button', h]); break; }
            const r = await p.evaluate(() => { const x = Array.from(document.querySelectorAll('.fieldpad .kb-fold')).find((y) => y.offsetParent), q = x && x.getBoundingClientRect(); return q ? [q.left + q.width / 2, q.top + q.height / 2] : null; }); if (!r) { bad.push([s.id, e.way, 'no button']); break; }
            await p.touchscreen.tap(r[0], r[1]); await sleep(420);
            const v = (await seen(p)).show; if (!v || v.touch < 47 || !v.in || await p.evaluate(() => { const f = document.querySelector('.fieldpad'); return !!f && !!f.offsetParent; })) { bad.push([s.id, e.way, 'the bar', i, v]); break; }
            if (!i) { bars.set([v.right, v.bottom, v.w].join(' '), s.id); const over = await p.evaluate(() => { const y = document.querySelector('.kb-bar.fp-bar').getBoundingClientRect().top, body = window.__box.closest('.panel-body, .sheet'); return body ? Math.round(body.getBoundingClientRect().bottom - y) : 0; }); if (over > 1) bad.push([s.id, e.way, 'over the panel', over]); if (await is() !== was) bad.push([s.id, e.way, 'hidden', was, await is()]); }
            const q = await p.evaluate(() => { const y = document.querySelector('.kb-bar.fp-bar .kb-show').getBoundingClientRect(); return [y.left + y.width / 2, y.top + y.height / 2]; });
            await p.touchscreen.tap(q[0], q[1]); await sleep(620); // (the keys that have just come up take no second tap of the same finger for half a second)
          }
          const now = await is(); if (now !== was) bad.push([s.id, e.way, was, now]);
          await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); }); await sleep(350);
        }
      } catch (e) { bad.push([s.id, String(e.message).slice(0, 160)]); }
    }
    await H.ctx.close(); if (bad.length) console.log(bad.map((x) => JSON.stringify(x).slice(0, 400)).join('\n'));
    return [!bad.length && bars.size <= 1 && (count.boxes > (part250 ? 10 : 40) || !!ONLY), { bad: bad.length, first: bad.slice(0, 6), bars: Array.from(bars), count }];
  });
  const box = (p, i) => p.evaluate((i) => { const l = Array.from(document.querySelectorAll('.panel.open .geo-size input')).filter((x) => x.offsetParent), x = l[i], r = x.getBoundingClientRect(); return { x: r.left + 30, y: r.top + 20 }; }, i);
  const nums = (p) => p.evaluate(() => { const l = Array.from(document.querySelectorAll('.panel.open .geo-size input')).filter((x) => x.offsetParent), f = document.querySelector('.fieldpad'); return { v: l.map((x) => x.value), on: l.indexOf(document.activeElement), mode: document.activeElement.inputMode, grid: !!f && !!f.offsetParent && !f.querySelector('.grid').hidden, pad: !!f && !!f.offsetParent, panel: !!Array.from(document.querySelectorAll('.panel.open')).slice(-1).some((x) => x.querySelector('.geo-size')) }; });
  // ((2.6.0, D-274) a price has the keys for a sum of money first, kept in qalc.boxkeys; here the phone's keyboard is the one chosen, as it was first until 2.5.1)
  const price = async (o) => { const H = await calc({ store: Object.assign({ boxkeys: { money: 'phone' } }, (o || {}).store) }); await H.tool('price'); await sleep(700); const q = await box(H.page, 0); await H.page.touchscreen.tap(q.x, q.y); await sleep(500); return H; };
  await part('4', 'KH04', 'a number with the large keys', async () => {
    const H = await price(), p = H.page, T = taps(H), k = async (l) => { for (const t of l) { const r = await p.evaluate((t) => { const x = Array.from(document.querySelectorAll('.fieldpad .key')).find((y) => y.offsetParent && y.textContent.trim() === t); if (!x) return null; const q = x.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, Math.min(q.width, q.height)]; }, t); if (!r) throw new Error('no key ' + t); await p.touchscreen.tap(r[0], r[1]); await sleep(120); } }, got = []; // text-ok: the figure on the key is what is pressed
    await T.tap('.fieldpad .kbar-sw', 500); got.push(await nums(p));
    await k(['1', '9', '8', '0', '.', '5']); got.push((await nums(p)).v[0]); const del = await p.evaluate(() => { const x = document.querySelector('.fieldpad .grid .ctl').getBoundingClientRect(); return [x.left + 20, x.top + 20]; }); await p.touchscreen.tap(del[0], del[1]); await sleep(150); got.push((await nums(p)).v[0]);
    await k(['000', ',', '7']); got.push((await nums(p)).v[0]); await k(['Next']); await sleep(500); got.push(await nums(p));
    got.push(((await H.kept(['boxkeys'])).boxkeys || {}).money); await H.ctx.close();
    return [got[0].grid && got[0].mode === 'none' && got[1] === '1980.5' && got[2] === '1980.' && got[3] === '1980.000,7' && got[4].v[0] === '1980.000,7' && got[4].on === 1 && got[5] === 'keys', got];
  });
  await part('5', 'KH05', 'back: the keys, then the panel', async () => {
    const out = {}; for (const keep of ['keys', 'phone']) { const H = await price({ store: { boxkeys: { money: keep } } }), p = H.page, l = [await nums(p)]; for (let i = 0; i < 2; i++) { await p.evaluate(() => window.qalcBack()); await sleep(600); l.push(await nums(p)); } out[keep] = l.map((x) => [x.pad, x.panel]); await H.ctx.close(); }
    return [JSON.stringify(out.keys) === '[[true,true],[false,true],[false,false]]' && JSON.stringify(out.phone.slice(0, 2)) === '[[true,true],[false,false]]', out];
  });
  await part('5', 'KH09', 'a panel closed with its keys hidden has them when it is opened again', async () => {
    const H = await price(), p = H.page, T = taps(H), l = []; await T.tap('.fieldpad .kb-fold', 600); l.push((await nums(p)).pad); await H.tool('price'); await sleep(700);
    l.push(await p.evaluate(() => { const y = document.querySelector('.fp-bar'); return !!y && !!y.offsetParent; })); await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.geo-size input').focus()); await sleep(500); l.push((await nums(p)).pad); await H.ctx.close();
    return [JSON.stringify(l) === '[false,false,true]', l];
  });
  await part('6', 'KH06', 'typed with a keyboard of its own while hidden', async () => {
    const H = await price(), p = H.page, T = taps(H), got = []; await p.keyboard.type('12'); await T.tap('.fieldpad .kb-fold', 500); await p.keyboard.type('34'); got.push(await nums(p)); await T.tap('.kb-bar.fp-bar', 500); await p.keyboard.type('5'); got.push(await nums(p)); await H.ctx.close();
    const G = await calc({ store: { keymode: 'easy' } }), T2 = taps(G); await G.page.evaluate(() => document.getElementById('expr').focus()); await T2.tap('#kb-fold', 500); await G.page.keyboard.type('6*7'); await sleep(600); got.push(await G.page.evaluate(() => [document.getElementById('expr').value, QC.fold.on])); await G.ctx.close();
    return [got[0].v[0] === '1234' && !got[0].pad && got[0].mode === 'none' && got[1].v[0] === '12345' && got[1].pad && got[1].mode === 'decimal' && /^6[*×]7$/.test(got[2][0]) && got[2][1], got];
  });
  await part('7', 'KH07', 'sizes, languages, large text, dark', async () => {
    const bad = []; let n = 0;
    const cases = [['ja', 320, 640], ['ja', 360, 740], ['ja', 411, 891], ['ja', 740, 360], ['ja', 600, 960], ['ja', 840, 1180], ['ja', 360, 740, 'big'], ['ja', 360, 740, 'dark'], ...['en', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'].map((l) => [l, 320, 640]), ['de', 360, 740, 'big'], ['fr', 740, 360]];
    for (const [lang, w, h, x] of cases) for (const mode of ['func', 'easy', 'conv']) {
      const H = await calc({ lang, w, h, big: x === 'big', dark: x === 'dark', store: { keymode: mode, boxkeys: { money: 'phone' } } }), p = H.page, T = taps(H), id = [lang, w, h, x || '', mode].join(' '); n++;
      const ok = (e, k) => { if (!e || e.touch < 44 || !e.in || e.cut) bad.push([id, k, e]); else if (e.touch < 47 && h >= 640) bad.push([id, k + ' touch', e.touch]); };
      const tab = await p.evaluate(() => Array.from(document.querySelectorAll('#keypad .pages-row [role=tab], #keypad .pages .tab')).filter((y) => y.offsetParent).filter((y) => { const g = document.createRange(); g.selectNodeContents(y); const a = g.getBoundingClientRect(), z = y.getBoundingClientRect(); return a.width > z.width + 1; }).map((y) => y.textContent)); if (tab.length) bad.push([id, 'tabs', tab]);
      ok((await seen(p)).hide, 'the button'); await T.tap('#kb-fold', 450); const s = await seen(p); ok(s.show, 'the bar'); if (s.hide) bad.push([id, 'both']);
      if (mode === 'func') { await T.tap('#kb-bar', 450); await H.tool('price'); await sleep(500); const q = await box(p, 0); await p.touchscreen.tap(q.x, q.y); await sleep(500); for (const m of ['phone', 'keys']) { ok((await seen(p)).hide, 'a tool, ' + m); const band = await p.evaluate(() => { const l = ['.kbar-sw', '.kb-grip', '.kb-fold'].map((q) => document.querySelector('.fieldpad .kbar > ' + q)).filter((y) => y && getComputedStyle(y).display !== 'none').map((y) => y.getBoundingClientRect()); return l.some((r, i) => i && r.left < l[i - 1].right - 1) || l[0].height > 64; }); if (band) bad.push([id, 'the band', m]); if (m === 'phone') await T.tap(await p.evaluate(() => !!document.querySelector('.fieldpad .kbar-sw').offsetParent) ? '.fieldpad .kbar-sw' : '.fieldpad .tb-toggle', 500); } await T.tap('.fieldpad .kb-fold', 500); ok((await seen(p)).show, 'a tool, the bar'); }
      await H.ctx.close();
    }
    return [!bad.length, { bad, n }];
  });
  await part('8', 'KH08', 'the phone closes its keyboard', async () => {
    const H = await price(), p = H.page, l = [await nums(p)]; await p.setViewportSize({ width: 360, height: 440 }); await sleep(500); l.push(await nums(p)); await p.setViewportSize({ width: 360, height: 740 }); await sleep(600); l.push(await nums(p)); const s = await seen(p); await H.ctx.close();
    return [l[0].pad && l[1].pad && !l[2].pad && l[2].panel && !!s.show, [l, s.show]];
  });
  C.check('KH--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
