// QCalc 2.3.0 (feature/expr-keys-230; the owner's requests of 2026-12-24 11:41, 11:46 and 11:47): the keys for the formulas typed on a panel.
//   EK01 a tap on the box of the 2D and the 3D graph: the calculator's keys, not the phone's keyboard; ^ and = first, in sight with the row scrolled to its end
//   EK02 x^2+y^2=1 typed with the keys alone, the box keeps the focus; one key = only; the key at the bottom right is "Draw" and sends exactly that
//   EK03 a function with its brackets and the caret inside; the selection in brackets; ⏎, ◀ ▶, ⌫ and AC (the line of the caret only)
//   EK04 the letters of the kind of line: x y, t, θ r; x y z in 3D; none in a box of a range
//   EK11 the boxes of the ranges: −π and √2 typed with the same keys; from box to box the keys stay open
//   EK05 the notation under the box is that of the line of the caret; nothing in it while it cannot be read; the box holds what was typed
//   EK06 ⌨: the phone's keyboard with the row above it, kept for the next time; "Symbols": ∫ Σ ∞ ≦ ≧ ≠ θ; 123: back
//   EK12 what is kept about the keys and is not known: the calculator's keys, the page 123
//   EK13 the same while the calculator is in Simple or in Convert; a key touched and held opens its card of Learn, and back closes that card
//   EK07 at every size (320 × 640, 360 × 500, wide and low, extra large letters): each key 48 px or more and inside the screen, the box and the
//        notation under it whole and in sight, "Draw" in sight (its own button or a key)
//   EK08 back and ⌄ close the keys and not the panel; "Draw" tapped with the keys open draws; the calculator's own keys after it as before
//   EK09 a decimal comma: "." types ",", and "," types ";"
//   EK10 the names of the keys in 10 languages: no key without a name in words, no word cut off
//   EK14 the name of the key at the bottom right (10 languages, 320 and 360 wide, letters at 200 %): no word broken in two, inside the key, 10 px or more
//   EK15 a card of "Work and daily life" tapped, its formula mended with the keys and drawn
//   EK16 an answer that comes late above the box: the box in sight again; not when scrolled by hand
//   EK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-exprkeys230.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('EK');
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'];
(async () => {
  const browser = await chromium.launch();
  const graph = async (mode, o) => {
    const H = await open(browser, BASE, C, Object.assign({ w: 411, h: 891, lang: 'ja', settings: { natural: true, angle: 'rad' } }, o || {})), p = H.page;
    await H.graph(mode); await sleep(1500);
    H.box = p.locator('.panel.open .plot-form textarea:visible');
    H.put = async (t) => { await H.box.click(); await p.waitForSelector('.fieldpad:visible', { timeout: 3000 }).catch(() => 0); await H.box.fill(t); await sleep(250); };
    // a key by what it shows, tapped where it is (as a finger does)
    H.key = async (...ks) => { for (const k of ks) { const h = await p.evaluateHandle((k) => Array.from(document.querySelectorAll('.fieldpad button')).find((b) => b.offsetParent && b.textContent.trim() === k), k); const e = h.asElement(); if (!e) throw new Error('no key ' + k); await e.click(); await sleep(60); } }; // text-ok: the label of a key
    H.tab = async (id) => { await p.locator('.fieldpad .ptab[data-page=' + id + ']').click(); await sleep(120); };
    H.is = () => p.evaluate(() => {
      const seen = (e) => !!e && !!e.offsetParent, t = Array.from(document.querySelectorAll('.panel.open .plot-form textarea')).find(seen), v = document.querySelector('.fp-view');
      return { v: t.value, s: t.selectionStart, e: t.selectionEnd, focus: document.activeElement === t, mode: t.inputMode, pad: seen(document.querySelector('.fieldpad')), grid: seen(document.querySelector('.fieldpad .grid')),
        view: seen(v) && v.querySelector('.katex') ? v.querySelector('.katex-html').textContent.replace(/\s|\u200b/g, '') : '', letters: Array.from(document.querySelectorAll('.fp-letters .key')).map((x) => x.textContent), keys: Array.from(document.querySelectorAll('.fp-row .key')).filter(seen).map((x) => x.textContent) };
    });
    return H;
  };
  const run = async (id, f) => { if (process.env.ONLY && process.env.ONLY !== id) return; try { await f(); } catch (e) { C.check(id, String(e && e.stack || e).slice(0, 500), false); } };

  await run('EK01', async () => {
    const out = [];
    for (const mode of ['2D', '3D']) {
      const H = await graph(mode); const before = await H.is(); await H.box.click(); await sleep(300); const a = await H.is();
      const pinned = await H.page.evaluate(() => { const s = document.querySelector('.fp-scroll'); s.scrollLeft = 9999; const r = Array.from(document.querySelectorAll('.fp-first .key')).map((k) => k.getBoundingClientRect()); return { n: r.length, ok: r.every((b) => { const m = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return m && m.closest('.fp-first'); }), moved: s.scrollLeft }; });
      out.push(!before.pad && a.pad && a.grid && a.focus && a.mode === 'none' && a.keys[0] === '^' && a.keys[1] === '=' && pinned.n === 2 && pinned.ok, [mode, before.pad, a, pinned]);
      await H.ctx.close();
    }
    C.check('EK01', 'the keys of the calculator', out[0] && out[2], out);
  });

  await run('EK02', async () => {
    const H = await graph('2D'); await H.put('');
    await H.page.evaluate(() => { window.__plots = []; const D = window.QalcDev, s = D.send; D.send = function (l) { try { const q = JSON.parse(l); if (q.cmd === 'plot' || q.cmd === 'implicit' || q.exprs) window.__plots.push(l); } catch (e) { /* not a request */ } return s.call(D, l); }; });
    await H.key('x', '^', '2', '+', 'y', '^', '2', '='); await H.key('1'); const a = await H.is();
    const eq = await H.page.evaluate(() => Array.from(document.querySelectorAll('.fieldpad button')).filter((x) => x.offsetParent && x.textContent.trim() === '=').length); // text-ok: the label of a key
    await H.page.locator('.fp-do').click(); await sleep(5000);
    const b = await H.is(), sent = await H.page.evaluate(() => window.__plots.join('\n'));
    const kept = await H.kept(['plot.exprs']);
    C.check('EK02', 'typed with the keys and drawn', a.v === 'x^2+y^2=1' && a.focus && eq === 1 && b.v === 'x^2+y^2=1' && !b.pad && /y\^2/.test(sent) && JSON.stringify(kept).includes('x^2+y^2=1'), { eq, a, b, sent: sent.slice(0, 300), kept });
    await H.ctx.close();
  });

  await run('EK03', async () => {
    const H = await graph('2D'), sel = (a, b) => H.box.evaluate((t, [a, b]) => t.setSelectionRange(a, b), [a, b]), got = {};
    await H.put(''); await H.tab('fn'); await H.key('sin'); got.sin = await H.is(); await H.key(got.sin.letters[0]); got.sinx = await H.is();
    await H.put('x+1'); await sel(0, 3); await H.key('cos'); got.wrap = await H.is();
    await H.put('x+1'); await sel(2, 3); await H.tab('num'); await H.key('√'); got.part = await H.is();
    await H.put('x^2'); await H.page.locator('.fp-more .key').filter({ hasText: '⏎' }).first().click(); await H.key('3'); got.line = await H.is();
    await H.key('AC'); got.ac = await H.is();
    await H.put('x^2\n2x+1'); await sel(1, 1); await H.key('▶', '▶', '◀', '⌫'); got.del = await H.is();
    const ok = got.sin.v === 'sin()' && got.sin.s === 4 && got.sinx.v === 'sin(x)' && got.wrap.v === 'cos(x+1)' && got.part.v === 'x+√(1)' && got.line.v === 'x^2\n3' && got.ac.v === 'x^2\n' && got.ac.s === 4 && got.del.v === 'x2\n2x+1' && Object.values(got).every((x) => x.focus);
    C.check('EK03', 'functions, the selection, lines', ok, Object.fromEntries(Object.entries(got).map(([k, x]) => [k, [x.v, x.s, x.e, x.focus]])));
    await H.ctx.close();
  });

  await run('EK04', async () => {
    const H = await graph('2D'), got = {};
    for (const [k, t] of [['fx', 'x^2'], ['param', '(cos(t), sin(t))'], ['polar', 'r = 1 + cos(θ)'], ['imp', 'x^2 + y^2 = 4'], ['two', 'r = 2\nx^2']]) { await H.put(t); got[k] = (await H.is()).letters.join(' '); }
    await H.page.locator('.panel.open .plot-range input:visible').first().click(); await sleep(400); const r = await H.is(); got.range = [r.pad, r.letters.join(' ')]; await H.ctx.close();
    const T = await graph('3D'); await T.put('x y'); got.three = (await T.is()).letters.join(' '); await T.ctx.close();
    C.check('EK04', 'the letters', got.fx === 'x y' && got.param === 't x y' && got.polar === 'θ r' && got.imp === 'x y' && got.two === 'x y' && got.range[0] && got.range[1] === '' && got.three === 'x y z', got);
  });

  await run('EK11', async () => {
    const H = await graph('2D'), p = H.page, got = {}, seen = []; const R = p.locator('.panel.open .plot-range input:visible');
    await H.put('x'); await p.evaluate(() => { window.__shut = 0; new MutationObserver(() => { if (document.querySelector('.fieldpad').hidden) window.__shut++; }).observe(document.querySelector('.fieldpad'), { attributes: true }); });
    await R.nth(0).click(); await sleep(500); await H.key('AC', '−', 'π'); got.min = await R.nth(0).inputValue(); seen.push((await H.is()).pad);
    await R.nth(1).click(); await sleep(500); await H.key('AC', '√', '2'); got.max = await R.nth(1).inputValue(); seen.push((await H.is()).pad);
    got.view = await p.evaluate(() => { const v = document.querySelector('.fp-view'); return !!v.offsetParent && !!v.querySelector('.sqrt') && v.previousElementSibling.classList.contains('plot-range'); });
    await H.box.click(); await sleep(500); got.shut = await p.evaluate(() => window.__shut); await H.page.locator('.fp-do').click(); await sleep(3000);
    got.kept = await H.kept(['plot.min', 'plot.max']);
    C.check('EK11', 'the boxes of the range', got.min === '−π' && got.max === '√(2)' && got.view && !got.shut && seen.every(Boolean) && /π/.test(JSON.stringify(got.kept['plot.min'])) && /√/.test(JSON.stringify(got.kept['plot.max'])), got);
    await H.ctx.close();
  });

  await run('EK05', async () => {
    const H = await graph('2D'), got = {}, sel = (a) => H.box.evaluate((t, a) => t.setSelectionRange(a, a), a);
    await H.put('sqrt(x^2+1)/2'); got.a = await H.is(); await H.put('x+'); got.b = await H.is(); await H.put('x/2\nx^3'); got.c = await H.is();
    await sel(1); await H.page.keyboard.press('ArrowRight'); await sleep(200); got.d = await H.is(); await H.put(''); got.e = await H.is();
    C.check('EK05', 'the line in the notation', /x2\+1/.test(got.a.view) && got.a.v === 'sqrt(x^2+1)/2' && got.c.view === 'x3' && /^[x2]+$/.test(got.d.view) && got.d.view !== 'x3' && got.e.view === '', Object.fromEntries(Object.entries(got).map(([k, x]) => [k, [x.v, x.view]])));
    await H.ctx.close();
  });

  await run('EK06', async () => {
    const H = await graph('3D'), got = {}; await H.put('x');
    await H.page.locator('.fieldpad .tb-toggle').click(); await sleep(500); got.phone = await H.is();
    await H.page.locator('.fp-word:visible').first().click(); await sleep(200);
    got.signs = await H.page.evaluate(() => Array.from(document.querySelectorAll('.fp-signs .key')).filter((x) => x.offsetParent).map((x) => x.textContent));
    await H.key('≦'); got.typed = await H.is();
    got.kept = (await H.kept(['fieldkeys'])).fieldkeys;
    await H.page.locator('.fieldpad .kbar-sw').tap(); await sleep(500); got.back = await H.is();
    C.check('EK06', 'the phone\'s keyboard and its row', got.phone.mode === 'text' && got.phone.pad && !got.phone.grid && got.phone.focus && got.phone.keys[0] === '^' && got.phone.keys[1] === '=' && ['∫', 'Σ', '∞', '≦', '≧', '≠', 'θ'].every((x) => got.signs.includes(x))
      && ['√', 'π', '÷', '×', '−', '(', ')', 'sin', 'cos', 'tan', 'ln', 'log', 'e'].every((x) => got.phone.keys.includes(x)) && got.typed.v === 'x≦' && got.typed.focus && got.kept === 'phone' && got.back.mode === 'none' && got.back.grid && got.back.focus && got.back.v === 'x≦', got);
    await H.ctx.close();
  });

  await run('EK12', async () => {
    // what is kept is not what this version writes (a later version's, a file changed by hand): the calculator's keys, the page 123
    const H = await graph('2D', { store: { fieldkeys: 'x<y', fieldpage: 'mat', fieldwords: 7 } }); await H.put('x'); const a = await H.is(), on = await H.page.evaluate(() => document.querySelector('.fieldpad .ptab.on').dataset.page);
    C.check('EK12', 'kept values that are not known', a.grid && a.mode === 'none' && on === 'num', [a, on]); await H.ctx.close();
  });

  await run('EK13', async () => {
    const got = {};
    for (const mode of ['easy', 'conv']) {
      const H = await graph('2D', { store: { keymode: mode } }), p = H.page; await H.put(''); await H.tab('fn'); await H.key('sin'); await H.key('x'); await sleep(200); const a = await H.is();
      const k = await p.locator('.fieldpad .grid .key', { hasText: /^sin$/ }).boundingBox(); await p.mouse.move(k.x + 20, k.y + 20); await p.mouse.down(); await sleep(700); await p.mouse.up(); await sleep(900);
      const panels = () => p.evaluate(() => [Array.from(document.querySelectorAll('.panel.open')).length, document.querySelector('.fieldpad').hidden]);
      const card = await panels(); await p.evaluate(() => window.qalcBack()); await sleep(500); const back = await panels();
      got[mode] = [a.v, a.pad, a.grid, card, back]; await H.ctx.close();
    }
    C.check('EK13', 'the same in Simple and Convert; a key held opens its card, back closes it', ['easy', 'conv'].every((m) => { const [v, pad, grid, card, back] = got[m]; return v === 'sin(x)' && pad && grid && card[0] === 2 && card[1] && back[0] === 1; }), got);
  });

  await run('EK07', async () => {
    const bad = []; let n = 0;
    for (const keys of ['keys', 'phone']) for (const mode of ['2D', '3D']) for (const text of [{}, { text_size: 'xlarge' }]) {
      const H = await graph(mode, { store: { fieldkeys: keys }, settings: Object.assign({ natural: true }, text) });
      for (const [w, h] of keys === 'keys' ? [[411, 891], [411, 609], [320, 640], [360, 500], [891, 411], [740, 360], [640, 336]] : [[411, 609], [411, 430], [360, 350], [320, 350], [891, 220]]) {
        await H.page.setViewportSize({ width: w, height: h }); await sleep(250);
        for (const tab of keys === 'keys' ? ['num', 'fn', 'calc', 'sym'] : ['']) {
          await H.put('sqrt(x^2+1)/2'); if (tab) await H.tab(tab); await sleep(150); n++;
          const r = await H.page.evaluate(([w, h]) => {
            const R = (e) => e.getBoundingClientRect(), seen = (e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden', out = [], body = R(document.querySelector('.panel.fp-open .panel-body'));
            for (const k of document.querySelectorAll('.fieldpad .key')) { if (!seen(k)) continue; const b = R(k); if (b.width < 47.5 || b.height < 47.5) out.push(['small', k.textContent, Math.round(b.width), Math.round(b.height)]); if (b.bottom > h + 1 || (!k.closest('.fp-scroll, .fp-signs') && b.right > w + 1)) out.push(['out', k.textContent, Math.round(b.right), Math.round(b.bottom)]); }
            const t = R(Array.from(document.querySelectorAll('.panel.open .plot-form textarea')).find(seen)), go = Array.from(document.querySelectorAll('.panel.fp-open .plot-range .btn')).find(seen), dr = Array.from(document.querySelectorAll('.fp-draw, .fp-do')).find(seen);
            const v = document.querySelector('.fp-view'), vr = R(v);
            if (t.top < body.top - 1 || t.bottom > body.bottom + 1) out.push(['box', t.top, t.bottom, body.top, body.bottom]);
            if (!seen(v) || !v.querySelector('.katex') || vr.top < body.top - 1 || vr.bottom > body.bottom + 1) out.push(['notation', vr.top, vr.bottom, body.top, body.bottom]);
            const g = go && R(go); if (!(dr && R(dr).bottom <= h + 1) && !(g && g.bottom <= body.bottom + 1 && g.top >= body.top - 1)) out.push(['draw', g && g.top, g && g.bottom, body.top, body.bottom]);
            return out;
          }, [w, h]);
          if (r.length) bad.push([keys, mode, text.text_size || '', w, h, tab, r.slice(0, 3)]);
        }
      }
      await H.ctx.close();
    }
    C.check('EK07', 'sizes (' + n + ' states)', n === 4 * 28 + 4 * 5 && !bad.length, bad.slice(0, 12).concat([bad.length]));
  });

  await run('EK08', async () => {
    const H = await graph('2D'), p = H.page, got = {};
    await H.put('x'); await p.evaluate(() => window.qalcBack()); await sleep(500); got.back = [(await H.is()).pad, await p.evaluate(() => !!document.querySelector('.panel.open'))];
    await H.put('x'); await p.locator('.fieldpad .kb-fold').click(); await sleep(500); for (let i = 0; i < 10 && (await H.is()).pad; i++) await sleep(300); got.fold = [(await H.is()).pad, await p.evaluate(() => !!document.querySelector('.panel.open'))];
    await p.setViewportSize({ width: 411, height: 560 }); await H.put('x^3'); await p.locator('.fp-do').click(); await sleep(3000); got.kept = await H.kept(['plot.exprs']);
    await p.setViewportSize({ width: 411, height: 891 }); await H.back(); await sleep(500);
    const press = (k) => p.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k).click(), k); // text-ok: a key
    for (const k of ['7', '×', '6', '=']) await press(k); await sleep(2500);
    got.calc = (await H.lines()).slice(-1).map((x) => [x.expr, x.result]);
    C.check('EK08', 'closed, drawn, and the calculator as before', !got.back[0] && got.back[1] && !got.fold[0] && got.fold[1] && JSON.stringify(got.kept).includes('x^3') && /42/.test(JSON.stringify(got.calc) + await p.evaluate(() => document.body.innerText)), got);
    await H.ctx.close();
  });

  await run('EK09', async () => {
    const H = await graph('2D', { lang: 'de', locale: 'de-DE', numfmt: 'comma' }); await H.put('');
    await H.key('1', ',', '5'); const a = await H.is(); await H.key(';'); const b = await H.is();
    C.check('EK09', 'a decimal comma', a.v === '1,5' && b.v === '1,5; ', [a.v, b.v]);
    await H.ctx.close();
  });

  await run('EK14', async () => {
    // each name the key can have (the graphs, the definitions, the sheets, practice, a table), in 10 languages, 320 and 360 wide, the phone's letters at 200 %
    const ids = ['t.draw.bfa50c', 't.save.efc007', 't.ok.9ce3bd', 't.check.4b5e84', 't.done.e9b450', 't.next.bc9819'], bad = [], small = []; let n = 0;
    for (const lang of LANGS) for (const w of [320, 360]) for (const fs of [1, 2]) {
      const H = await graph('2D', { lang, w, h: 640, store: { 'dev.fontscale': fs } });
      const names = await H.page.evaluate(() => document.querySelector('.panel.open .plot-range .btn[data-fk-do]').textContent.trim());
      for (const name of [names].concat(ids.map((id) => H.L(id)))) {
        await H.page.evaluate((name) => { document.activeElement.blur(); document.querySelector('.panel.open .plot-range .btn[data-fk-do]').dataset.fkDo = name; }, name); await H.box.click(); await sleep(80);
        const r = await H.page.evaluate(() => {
          const b = document.querySelector('.fp-do'), B = b.getBoundingClientRect(), t = b.firstChild, out = [], g = document.createRange();
          for (const m of t.data.matchAll(/\S+/g)) { g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); const q = Array.from(g.getClientRects()); if (new Set(q.map((x) => Math.round(x.top))).size !== 1) out.push('broken: ' + m[0]); for (const x of q) if (x.left < B.left || x.right > B.right || x.top < B.top || x.bottom > B.bottom) out.push('outside: ' + m[0]); }
          return { text: t.data, px: parseFloat(getComputedStyle(b).fontSize), out };
        });
        n++; if (r.text !== name || r.out.length) bad.push([lang, w, fs, name, r]); if (r.px < 10) small.push([lang, w, fs, name, r.px]);
      }
      await H.ctx.close();
    }
    C.check('EK14', 'the name on the key in one piece (' + n + ')', n === 10 * 2 * 2 * 7 && !bad.length && !small.length, { bad: bad.slice(0, 8), small: small.slice(0, 12) });
  });

  await run('EK15', async () => {
    // a card of "Work and daily life" tapped, then its formula mended with the keys (the letters of its sliders are keys too) and drawn
    const got = {};
    for (const mode of ['2D', '3D']) {
      const H = await graph(mode), p = H.page;
      await p.evaluate(() => { const g = Array.from(document.querySelectorAll('.panel.open .graph-cards')).find((x) => x.offsetParent); g.querySelectorAll('.samples')[0].children[0].click(); }); await sleep(4500);
      const card = await H.box.inputValue(); await H.box.click(); await sleep(500); const a = await H.is();
      await H.box.evaluate((t) => t.setSelectionRange(t.value.length, t.value.length)); await H.key('+', '5'); if (mode === '2D') { await H.key('⏎', 'a', '×', 'x'); } await sleep(300); const b = await H.is();
      await p.locator('.fp-do').click(); await sleep(4500);
      const s = await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return { on: Array.from(P.querySelectorAll('.graph-cards .sample.on')).filter((x) => x.offsetParent).length, pad: !document.querySelector('.fieldpad').hidden }; });
      got[mode] = { card, letters: a.letters.join(' '), view: a.view.length > 3, v: b.v, view2: b.view, kept: JSON.stringify(await H.kept(mode === '2D' ? ['plot.exprs'] : ['plot3d.exprs'])), on: s.on, pad: s.pad };
      await H.ctx.close();
    }
    const d = got['2D'], t = got['3D'];
    C.check('EK15', 'a card, then its formula mended', d.letters === 'x y a r' && d.view && d.v === d.card + '+5\na×x' && /a/.test(d.view2) && d.kept.includes('+5\\na×x') && !d.on && !d.pad && t.letters === 'x y z' && t.v === t.card + '+5' && t.kept.includes('+5') && !t.on && !t.pad, got);
  });

  await run('EK16', async () => {
    // something above the box grows late (an answer): the box is in sight again; scrolled by hand, it stays where it was put
    const H = await graph('2D', { w: 740, h: 360 }), p = H.page; await H.put('x^2/3'); await sleep(1500);
    const seen = () => p.evaluate(() => { const b = document.querySelector('.panel.fp-open .panel-body').getBoundingClientRect(), t = Array.from(document.querySelectorAll('.panel.open .plot-form textarea')).find((x) => x.offsetParent).getBoundingClientRect(); return [t.top >= b.top - 1 && t.bottom <= b.bottom + 1, Math.round(t.top), Math.round(b.top), Math.round(b.bottom)]; });
    const a = await seen();
    await p.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open .plot-form textarea')).find((x) => x.offsetParent), d = document.createElement('div'); d.style.height = '160px'; t.before(d); }); await sleep(400); const b = await seen();
    await p.evaluate(() => { document.querySelector('.panel.fp-open .panel-body').scrollTop += 300; }); await sleep(400); const c = await seen();
    C.check('EK16', 'in sight when the panel grows above it', a[0] && b[0] && !c[0], [a, b, c]); await H.ctx.close();
  });

  await run('EK10', async () => {
    const bad = [];
    for (const lang of LANGS) for (const keys of ['keys', 'phone']) {
      const H = await graph('2D', { lang, store: { fieldkeys: keys }, w: 360, h: 640 }); await H.put('x');
      const r = await H.page.evaluate((lang) => {
        const out = [], seen = (e) => e.offsetParent;
        for (const b of document.querySelectorAll('.fieldpad button')) { if (!seen(b)) continue; const name = b.getAttribute('aria-label') || b.textContent; if (!/[\p{L}\p{N}]/u.test(name)) out.push(['name', b.textContent, name]); if (b.classList.contains('fp-word') && b.scrollWidth > b.clientWidth + 1) out.push(['cut', b.textContent]); }
        for (const e of document.querySelectorAll('.fieldpad .kb-fold, .fieldpad .tb-toggle, .fieldpad')) if (seen(e) && lang !== 'en' && /^(Hide the keys|The keyboard of the phone|Keys for the formula)$/.test(e.getAttribute('aria-label') || '')) out.push(['english', e.getAttribute('aria-label')]);
        return out;
      }, lang);
      if (r.length) bad.push([lang, keys, r]);
      await H.ctx.close();
    }
    C.check('EK10', 'names in 10 languages', !bad.length, bad);
  });
  C.check('EK--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
