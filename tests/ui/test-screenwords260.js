// QCalc 2.6.0 (fix/screens-words-260; handoff/next-260/SCREENS.md, the part of QCalc実装7): what the photographs of the screens showed.
//   SC01 (15) a notice is over no key, not over the input field, the answer under it or the last line of the history: 360 x 780, 320 x 640, two phones on their side, a tablet, text 200 %
//   SC02 (15) it leaves with the screen it was said on: another screen opened, the editing of a line ended   SC03 (15) one with a button (Undo) stays, and its button works there
//   SC04 (11) a tank with "Diameter": full is drawn full, with units too, and the picture says d/2; with "Radius" r   SC05 (11) "Solid from a profile": the hint says what the boxes ask for
//   SC06 (28) what is wrong in "More" has the way to its box: "More" opens and the box has the focus (a row of the inner profile, the shrinkage, an inner profile larger than the outer)
//   SC07 (32) the lists in Japanese: the names, what the functions do and the categories all in Japanese, the whole of a long text at a tap, and the English still finds them
//   SC08 (32) the categories in the nine other languages: none of the parts is left in English (as it is in the engine)
//   SC09 (09) CAD: another unit chosen is said to be another reading of the numbers, for a drawing with and without units and for a mesh   SC10 (30) the ruler: "the blue line", ten languages
// Usage: node tests/ui/test-screenwords260.js http://127.0.0.1:8787/ [SC07 …]
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), ONLY = ARGS.words(/^SC\d+$/), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
(async () => {
  const errs = [], browser = await chromium.launch();
  const open = async (o = {}) => {
    const c = await browser.newContext({ viewport: { width: o.w || 360, height: o.h || 780 }, hasTouch: true, isMobile: true, locale: 'en-US' }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(([lang, fs]) => {
      if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ lang, 'dev.fontscale': fs, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v));
    }, [o.lang || 'en', o.fs || 1]);
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500);
    return p;
  };
  const part = async (ids, f) => { if (ONLY.length && !ids.some((x) => ONLY.includes(x))) return; try { await f(); } catch (e) { check(ids[0], 'done to the end', false, String(e && e.stack || e)); } };
  const calc = async (p, l) => { for (const x of l) { await p.locator('#expr').fill(x); await enter(p); } };
  const line = async (p, n, key) => {
    const m = p.locator('#history .h-item').filter({ has: p.locator('.h-no', { hasText: new RegExp('^#' + n + '$') }) }).first().locator('.h-more');
    await m.scrollIntoViewIfNeeded(); await sleep(150); await m.evaluate((b) => b.click()); await p.waitForSelector('#sheet.open'); await sleep(350); await p.locator('#sheet.open button[data-key="' + key + '"]').evaluate((b) => b.click()); await sleep(450);
  };
  const toast = (p) => p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show') ? t.textContent : ''; });
  const tool = async (p, id) => { await p.evaluate(async (id) => {
    for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); }
    window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]').click();
  }, id); await sleep(1500); };
  const shown = (p, s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => x.textContent.trim()), s);
  const put = (p, s, i, v) => p.evaluate(([s, i, v]) => { const x = Array.from(document.querySelectorAll('.panel.open ' + s))[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [s, i, v]);

  await part(['SC01'], async () => {
    const bad = [];
    for (const o of [{ lang: 'ja' }, { lang: 'ja', fs: 2 }, { lang: 'de', w: 320, h: 640 }, { lang: 'de', w: 320, h: 640, fs: 2 }, { lang: 'ja', w: 780, h: 360 }, { lang: 'de', w: 640, h: 360, fs: 2 }, { lang: 'ja', w: 900, h: 1000 }]) {
      const p = await open(o); await calc(p, ['1+1', '2+2', '3+3', '4+4', '5+5']); await line(p, 4, 'edit');
      const r = await p.evaluate(() => {
        const t = document.getElementById('toast'), a = t.getBoundingClientRect();
        const hit = (s) => Array.from(document.querySelectorAll(s)).filter((e) => e.offsetParent).some((e) => { const r = e.getBoundingClientRect(); return r.height && r.top < a.bottom - 0.5 && r.bottom > a.top + 0.5 && r.left < a.right - 0.5 && r.right > a.left + 0.5; });
        const last = Array.from(document.querySelectorAll('#history .h-item')).pop(); last.id = 'the-last';
        return { text: t.textContent, show: t.classList.contains('show'), at: [a.left, a.top, a.right, a.bottom].map(Math.round), key: hit('.key'), field: hit('#expr'), last: hit('#the-last'), wide: a.left < 0 || a.right > innerWidth, cut: t.scrollHeight > t.clientHeight + 1 };
      });
      if (!r.show || r.key || r.field || r.last || r.wide || r.cut) bad.push([o, r]);
      await p.context().close();
    }
    check('SC01', 'a notice is over no key, field or answer, on seven screens', !bad.length, bad);
  });
  await part(['SC02', 'SC03'], async () => {
    const p = await open({ lang: 'ja' }); await calc(p, ['1+1', '2+2', '3+3']);
    await line(p, 2, 'edit'); const a = await toast(p); await sleep(300); await tool(p, 'profile'); const b = await toast(p);
    check('SC02', 'said at the editing of a line, gone on another screen', /置き換える/.test(a) && !b, [a, b]);
    await p.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } });
    await sleep(400);
    await p.evaluate(() => localStorage.removeItem('qalc.hedittip')); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500);
    await line(p, 2, 'edit'); const c = await toast(p); await sleep(300); await p.locator('#expr').press('Enter'); await sleep(700); const d = await toast(p);
    check('SC02', 'and with the editing ended', /置き換える/.test(c) && !/置き換える/.test(d), [c, d]);
    await line(p, 1, 'del'); const e = await toast(p); await tool(p, 'profile'); const f = await toast(p), n = await p.evaluate(() => document.querySelectorAll('#history .h-item').length);
    await p.locator('#toast button').evaluate((x) => x.click()); await sleep(600); const m = await p.evaluate(() => document.querySelectorAll('#history .h-item').length);
    check('SC03', 'Undo is still there on another screen, and works', /元に戻す/.test(e) && /元に戻す/.test(f) && m === n + 1, [e, f, n, m]);
    await p.context().close();
  });
  await part(['SC04'], async () => {
    const p = await open({ lang: 'ja' }); await tool(p, 'tanks');
    const level = () => p.evaluate(() => { const v = Array.from(document.querySelectorAll('.panel.open .geo-pic svg')).find((x) => x.getBoundingClientRect().height), g = v.querySelector('.g').getBBox(), l = v.querySelector('rect.liq, path.liq').getBBox(); return { f: l.height / g.height, t: Array.from(v.querySelectorAll('text')).map((x) => x.textContent) }; });
    const pick = async (i) => { await p.evaluate((i) => Array.from(document.querySelectorAll('.panel.open .geo-chip')).filter((x) => x.offsetParent)[i].click(), i); await sleep(600); };
    const seg = async (t) => { await p.evaluate((t) => Array.from(document.querySelectorAll('.panel.open .seg button')).find((x) => x.offsetParent && x.textContent.trim() === t).click(), t); await sleep(600); };
    const sizes = async (l) => { for (const [i, v] of l.entries()) await put(p, '.geo-sizes input', i, v); await sleep(3000); };
    await pick(0); await seg('直径'); await sizes(['120', '200', '120']); const a = [await level(), (await shown(p, '.geo-out .geo-val'))[1]];
    await sizes(['120', '200', '30']); const b = [await level(), (await shown(p, '.geo-out .geo-val'))[1]];
    await sizes(['1.2 m', '200 cm', '120 cm']); const c = [await level(), (await shown(p, '.geo-out .geo-val'))[1]];
    await seg('半径'); await sizes(['60', '200', '60']); const d = [await level(), (await shown(p, '.geo-out .geo-val'))[1]];
    check('SC04', 'full is drawn full (a diameter; with units), a quarter a quarter', a[0].f > 0.98 && /100/.test(a[1]) && Math.abs(b[0].f - 0.25) < 0.02 && c[0].f > 0.98 && /100/.test(c[1]) && Math.abs(d[0].f - 0.5) < 0.02, [a, b, c, d]);
    check('SC04', 'the picture says d/2 with "Diameter", r with "Radius"', a[0].t.includes('d/2') && !a[0].t.includes('r') && d[0].t.includes('r'), [a[0].t, d[0].t]);
    await p.context().close();
  });
  await part(['SC05', 'SC06'], async () => {
    const p = await open({ lang: 'ja' }); await tool(p, 'profile');
    const hint = async () => (await shown(p, '.form-hint')).find((x) => /軸に沿った位置/.test(x)) || '';
    const press = async (t) => { await p.evaluate((t) => Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.offsetParent && x.textContent.trim() === t).click(), t); await sleep(700); };
    await press('直径'); const a = await hint(); await press('半径'); const b = await hint();
    check('SC05', 'the hint says the diameter, or the radius', /その位置の直径/.test(a) && /その位置の半径/.test(b) && !/直径/.test(b), [a, b]);
    await press('直径');
    const shut = () => p.evaluate(() => { const m = document.querySelector('.panel.open .pf-more'); m.open = false; if (document.activeElement) document.activeElement.blur(); });
    const look = () => p.evaluate(() => { const e = document.activeElement, m = document.querySelector('.panel.open .pf-more'), r = e.getBoundingClientRect(); return { open: m.open, in: m.contains(e) && e.tagName === 'INPUT', table: !!e.closest('.pf-table'), seen: r.top >= 0 && r.bottom <= innerHeight, name: e.getAttribute('aria-label') }; });
    const set = (rows) => p.evaluate((rows) => { const t = document.querySelectorAll('.panel.open .pf-table'); rows.forEach((v, i) => { const x = t[1].querySelectorAll('input')[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, rows);
    const go = async () => { const m = (await shown(p, '.geo-msg')).join(' '); await shut(); await press('その欄を開く'); return [m, await look()]; };
    await set(['1', '']); await sleep(900); const c = await go();
    await set(['0', '900', '1', '900']); await sleep(1500); const d = await go();
    await set(['', '', '', '']); await p.evaluate(() => { const x = document.querySelector('.panel.open .pf-more label input'); x.value = '120'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1500); const e = await go();
    check('SC06', 'the row of the inner profile', /内側の輪郭/.test(c[0]) && c[1].open && c[1].in && c[1].table && c[1].seen, c);
    check('SC06', 'an inner profile larger than the outer one', /外側より大きい/.test(d[0]) && d[1].open && d[1].in && d[1].table, d);
    check('SC06', 'the shrinkage', /収縮率/.test(e[0]) && e[1].open && e[1].in && !e[1].table && e[1].seen, e);
    await p.context().close();
  });
  const list = async (p) => { await p.evaluate(() => { document.querySelector('#btn-menu').click(); document.querySelector('#drawer [data-menu="lists"]').click(); }); await p.waitForSelector('.panel.open .list-tabs'); await sleep(2000); };
  const all = async (p, i) => {
    await p.evaluate((i) => document.querySelectorAll('.panel.open .list-tabs button')[i].click(), i); await sleep(1500);
    for (let k = 0, n = -1; k < 40; k++) { const m = await p.evaluate(() => { const b = document.querySelector('.panel.open .panel-body'); b.scrollTop = b.scrollHeight; return document.querySelectorAll('.panel.open .item').length; }); if (m === n && k > 4) break; n = m; await sleep(150); }
    return p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .item')).map((x) => ({ t: x.querySelector('.t').textContent, n: x.querySelector('.n').textContent.split(/[( ]/)[0], c: x.querySelector('.c').textContent.split(' / '), d: (x.querySelector('.d') || {}).textContent || '' })));
  };
  await part(['SC07'], async () => {
    const p = await open({ lang: 'ja' }); await list(p); const J = /[\u3040-\u30ff\u4e00-\u9fff]/;
    const F = await all(p, 0), V = await all(p, 2), noName = F.concat(V).filter((x) => !J.test(x.t) || /[a-z]{4,} [a-z]/i.test(x.t)).map((x) => x.n + ': ' + x.t), noText = F.filter((x) => x.d && !J.test(x.d)).map((x) => x.n), noCat = [...new Set(F.concat(V).flatMap((x) => x.c))].filter((x) => x && !J.test(x));
    check('SC07', 'the names in Japanese alone', F.length > 300 && V.length > 150 && !noName.length, [F.length, V.length, noName.slice(0, 20)]);
    check('SC07', 'what each function does, in Japanese', F.filter((x) => x.d).length >= 200 && !noText.length, [F.filter((x) => x.d).length, noText]);
    check('SC07', 'the categories in Japanese', !noCat.length, noCat);
    await p.evaluate(() => document.querySelectorAll('.panel.open .list-tabs button')[0].click()); await sleep(900);
    const q = async (t) => { await p.locator('.panel.open .search').fill(t); await sleep(700); return p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .item .n')).map((x) => x.textContent.split('(')[0])); };
    const a = await q('annuity'), b = await q('進数を指定'), cut = () => p.evaluate(() => { const d = document.querySelector('.panel.open .item .d'); return d.scrollHeight - d.clientHeight; });
    const c0 = await cut(); await p.locator('.panel.open .item .d').first().tap(); await sleep(300); const c1 = await cut();
    check('SC07', 'found by the English too; a long text whole at a tap', a.includes('ipmt') && a.includes('ppmt') && b.includes('base') && c0 > 10 && c1 < 2, [a, b, c0, c1]);
    await p.context().close();
  });
  await part(['SC08'], async () => {
    const bad = [], EN = ['Number Bases', 'Rounding', 'Integers', 'Means', 'Sphere', 'Prime Numbers', 'Statistical Tests', 'Universal Constants', 'Compton Wavelength', 'Particle Mass in kg'];
    const en = await open({}); await list(en); const was = new Set((await all(en, 0)).concat(await all(en, 2)).flatMap((x) => x.c)); await en.context().close();
    for (const lang of ['es', 'pt-BR', 'fr', 'de', 'it', 'id', 'ko', 'zh-TW']) {
      const p = await open({ lang }); await list(p); const now = [...new Set((await all(p, 0)).concat(await all(p, 2)).flatMap((x) => x.c))], left = now.filter((x) => EN.includes(x));
      if (left.length || now.length < was.size - 3) bad.push([lang, now.length, was.size, left]);
      await p.context().close();
    }
    check('SC08', 'the parts of the categories in eight languages', EN.every((x) => was.has(x)) && !bad.length, [EN.filter((x) => !was.has(x)), bad]);
  });
  await part(['SC09'], async () => {
    const dxf = (u) => ['0', 'SECTION', '2', 'HEADER', ...(u ? ['9', '$INSUNITS', '70', u] : []), '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES', '0', 'LINE', '8', '0', '10', '0', '20', '0', '11', '76', '21', '20', '0', 'ENDSEC', '0', 'EOF'].join('\n');
    const stl = 'solid a\n' + [[[0, 0, 0], [0, 1, 0], [1, 0, 0]], [[0, 0, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 0], [0, 0, 1], [0, 1, 0]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]]].map((t) => 'facet normal 0 0 0\nouter loop\n' + t.map((v) => 'vertex ' + v.join(' ')).join('\n') + '\nendloop\nendfacet').join('\n') + '\nendsolid a\n';
    const p = await open({ lang: 'ja' }), out = {};
    for (const [n, name, text] of [['mm', 'a.dxf', dxf('4')], ['none', 'b.dxf', dxf('')], ['stl', 'c.stl', stl]]) {
      await p.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } });
      await p.evaluate(() => window.QalcCad.open()); await sleep(1200);
      await p.evaluate(([n, t]) => window.QalcCad.load(n, new TextEncoder().encode(t)), [name, text]); await sleep(4000);
      const info = () => p.evaluate(() => document.querySelector('.cad-info').innerText), unit = (u) => p.evaluate((u) => document.querySelector('.cad-unit[data-u="' + u + '"]').click(), u);
      const a = await info(); await unit('ft'); await sleep(300); const b = await info(); await unit('mm'); await sleep(300); out[n] = [a, b, await info()];
    }
    const R = /ファイルの数字を ft として読みます（換算はしません）/;
    check('SC09', 'said for another unit, and no more with the first', Object.values(out).every(([a, b, c]) => !/として読みます/.test(a) && R.test(b) && a === c) && /ファイルの単位：mm · /.test(out.mm[1]) && /mm とします/.test(out.none[0]) && !/mm とします/.test(out.none[1]), out);
    await p.context().close();
  });
  await part(['SC10'], async () => {
    const W = { en: 'blue line', ja: '青い線', de: 'blauen Linie', es: 'línea azul', fr: 'ligne bleue', it: 'linea blu', 'pt-BR': 'linha azul', id: 'garis biru', ko: '파란 선', 'zh-TW': '藍線' }, bad = [];
    for (const [lang, w] of Object.entries(W)) {
      const p = await open({ lang }); await tool(p, 'ruler'); await sleep(800);
      const r = await p.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), s = q.querySelector('.it-ruler-line'); return [getComputedStyle(s).stroke, q.innerText, q.scrollWidth - q.clientWidth]; });
      const c = (r[0].match(/\d+/g) || []).map(Number); if (!r[1].includes(w) || !(c[2] > c[0] + 60) || r[2] > 1) bad.push([lang, r[0], r[2], r[1].slice(0, 300)]);
      await p.context().close();
    }
    check('SC10', 'the line is named by its colour, and has it', !bad.length, bad);
  });
  if (!ONLY.length) check('SC--', 'no page errors', !errs.length, errs);
  console.log(passed + ' passed, ' + failed + ' failed');
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
