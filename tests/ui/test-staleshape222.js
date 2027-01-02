// QCalc 2.2.2 (fix/stale-shape-222, NG-150, NG-151): no screen keeps the shape that it had on another screen size (the phone's keyboard opened and closed, the phone turned, a split
// screen). What is set from a measure (a height, a letter's size, a bar put on the screen) has to follow the screen it is on, not the way there.
// Every screen of lib-ui-screens.js (the tools from the list of Tools itself: a new one is looked at), each part of it by its size, its place in what holds it, and whether it is shown:
//   SS01  low, on its side, narrow, and back to the first size: every part as it was
//   SS02  the screen made low, and on its side, looks as when it is opened there
//   SS03  what the screens of the walk do not show, turned and back: the letters of the x key beside it, the chart of a distribution, a drawing of CAD moved by hand (its middle stays), a graph with a circle moved by hand (it stays there), the names to choose of a low screen with
//         large letters (NG-152: in sight)
//   SS00  the measure itself: a height that stays is found
//   SS--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-staleshape222.js [--only <regexp of the screens> | --only more (SS03 alone)] [--part 1/2] [--lang de] [--show 40] [--fs 2] [--natural]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const { screens, home, still, LINES, sleep } = require('./lib-ui-screens.js');
const opt = ARGS.opt;
const BASE = ARGS.base(8877), ONLY = opt('only', ''), LANG = opt('lang', 'ja'), SHOW = Number(opt('show', 12)), DEEP = Number(opt('deep', 3)), BIG = Number(opt('fs', 1)), NATURAL = ARGS.flag('natural');
const part = /^(\d+)\/(\d+)$/.exec(opt('part', process.env.UI_PART || ''));
const FULL = [411, 926], AWAY = [[411, 470], [926, 411], [320, 640]], THERE = [[411, 470], [926, 411]];
const C = lib.counter('SS');

// every part shown of what is on top (the sheet, the panel, else the calculator), with its size and its place in what holds it: { path: [x, y, w, h] }
function shape() {
  const roots = [document.querySelector('#sheet.open'), document.querySelector('#drawer.open'), Array.from(document.querySelectorAll('.panel.open')).pop(), document.getElementById('app')].filter(Boolean), out = {};
  const top = roots[0];
  const walk = (e, path, P) => {
    const cs = getComputedStyle(e), r = e.getBoundingClientRect();
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (e.tagName === 'OPTION') return;
    const fixed = cs.position === 'fixed', none = cs.display === 'contents', sticky = cs.position === 'sticky', // (a box that is none, area-wrap; one that follows the scrolling)
      sc = e.parentElement, sx = sc ? sc.scrollLeft : 0, sy = sc ? sc.scrollTop : 0; // (where it is scrolled to is no shape)
    if (!none) out[path] = [sticky ? 0 : Math.round(r.left - (fixed ? 0 : P.left) + (fixed ? 0 : sx)), sticky ? 0 : Math.round(r.top - (fixed ? 0 : P.top) + (fixed ? 0 : sy)), Math.round(r.width), Math.round(r.height)].concat(e.tagName === 'CANVAS' ? [e.width, e.height] : []);
    if (e.tagName === 'svg' || e.tagName === 'SVG' || e.tagName === 'CANVAS') return;
    const n = {};
    for (const c of e.children) { const k = c.tagName.toLowerCase() + (c.id ? '#' + c.id : '') + (typeof c.className === 'string' && c.className ? '.' + c.className.trim().split(/\s+/)[0] : ''); n[k] = (n[k] || 0) + 1; walk(c, path + '>' + k + (n[k] > 1 ? ':' + n[k] : ''), none ? P : r); }
  };
  walk(top, top.id || top.className.split(/\s+/).sort().join(' '), { left: 0, top: 0 });
  return out;
}
// the first parts that differ (1 px of rounding is none): the outermost ones
function differ(a, b) {
  const out = [];
  for (const k of new Set(Object.keys(a).concat(Object.keys(b)))) {
    const x = a[k], y = b[k];
    if (x && y && x.length === y.length && x.every((v, i) => Math.abs(v - y[i]) <= 1)) continue;
    if (!x || !y ? out.some((o) => k.startsWith(o[0] + '>')) : false) continue;
    out.push([k, x || 'not shown', y || 'not shown']);
  }
  return out;
}
async function more(browser) {
  const H = await lib.open(browser, BASE, C, { w: FULL[0], h: FULL[1], lang: LANG, numfmt: 'dot' }), P = H.page, LOW = [411, 470], SIDE = [926, 411], ev = (f, a) => P.evaluate(f, a);
  const size = async ([w, h]) => { await P.setViewportSize({ width: w, height: h }); await sleep(400); await still(P); };
  // is(): what has to be true of the part on any screen
  const each = async (name, is) => { const got = []; for (const z of [FULL, LOW, SIDE, FULL]) { await size(z); const r = await ev(is); if (r !== true) got.push([z.join('x'), r]); } C.check('SS03', name, !got.length, got); };
  for (const e of LINES) await H.calc(e);
  await home(P);
  const kx = await ev(() => { const r = document.querySelector('#toolbar .key').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await P.mouse.move(kx[0], kx[1]); await P.mouse.down(); await sleep(900); await P.mouse.up(); await sleep(300); // (touched and held)
  await each('the letters of the x key: above it, or closed (its row folded)', () => { const v = document.getElementById('varpop'), k = document.querySelector('#toolbar .key'); if (v.hidden) { if (!k.offsetParent) window.__away = true; return !!window.__away || innerHeight < 900 || 'closed'; } const a = v.getBoundingClientRect(), b = k.getBoundingClientRect(); return Math.abs(Math.max(6, b.top - a.height - 6) - a.top) < 2 && a.right <= innerWidth || [a.top, b.top, a.height, a.right]; });
  const canvas = () => { const l = Array.from(document.querySelectorAll('.panel.open canvas, #sheet.open canvas')).filter((c) => c.offsetParent), d = devicePixelRatio; return l.length > 0 && l.every((c) => Math.abs(c.width - c.clientWidth * d) <= 2 * d && Math.abs(c.height - c.clientHeight * d) <= 2 * d) || l.map((c) => [c.className, c.width, c.clientWidth * d, c.height, c.clientHeight * d]); };
  await H.tool('stats'); await ev(() => document.querySelectorAll('.panel.open .stat-mode button')[1].click()); await sleep(1500);
  await each('the chart of a distribution, as many points as its box', canvas);
  await H.tool('cad'); await ev(() => document.querySelector('.cad-sample[data-s="plate"]').click()); await sleep(2500);
  // (what is in the middle of the drawing: the colours of the row and the column through it, by the points of the drawing: moved 40 px by hand)
  const box = await P.evaluate(() => { const c = document.querySelector('.panel.open .cad-cv'); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  const middle = () => { const c = document.querySelector('.panel.open .cad-cv'), n = 120, g = c.getContext('2d').getImageData(Math.round(c.width / 2) - n, Math.round(c.height / 2) - n, 2 * n, 2 * n).data; let s = 0; const at = []; for (let y = 0; y < 2 * n; y += 8) for (let x = 0; x < 2 * n; x += 8) { s = 0; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) s += g[4 * ((y + j) * 2 * n + x + i)]; at.push(s); } return at; };
  await P.mouse.move(box[0], box[1]); await P.mouse.down(); await P.mouse.move(box[0] + 30, box[1] + 20, { steps: 4 }); await P.mouse.up(); await sleep(200);
  const m0 = await ev(middle), far = [];
  for (const z of [LOW, SIDE, FULL]) { await size(z); const m = await ev(middle), d = m.filter((v, i) => Math.abs(v - m0[i]) > 1200).length; if (d > m.length * 0.12) far.push([z.join('x'), d, m.length]); }
  C.check('SS03', 'a drawing of CAD moved by hand: what was in its middle is there on each screen', !far.length, far);
  await each('the drawing of CAD, as many points as its box', canvas);
  await H.tool('graph'); await sleep(1200);
  const place = () => Array.from(document.querySelectorAll('.panel.open svg.it-graph .it-g-v')).map((v) => { const c = v.querySelector('circle, rect, ellipse'), b = c.getBBox(); return [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)]; });
  const v0 = await ev(() => { const v = document.querySelector('.panel.open svg.it-graph .it-g-v'); v.scrollIntoView({ block: 'center' }); const r = v.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await P.mouse.move(v0[0], v0[1]); await P.mouse.down(); await P.mouse.move(v0[0] + 25, v0[1] + 15, { steps: 5 }); await P.mouse.up(); await sleep(200);
  const g0 = await ev(place), moved = [];
  for (const z of [SIDE, FULL]) { await size(z); const g = await ev(place); if (JSON.stringify(g) !== JSON.stringify(g0)) moved.push([z.join('x'), g0, g]); }
  C.check('SS03', 'a circle of a graph moved by hand stays where it was put', g0.length > 1 && !moved.length, moved);
  await H.ctx.close();
  // the textbook display (the walk is on one line): an expression typed that is wider than the narrow screen or with a fraction, and its answer kept, turned against opened there
  const nat = (z) => lib.open(browser, BASE, C, { w: z[0], h: z[1], lang: LANG, numfmt: 'dot', store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' } } });
  const N = await nat(FULL), T = [LOW, SIDE, [320, 640]], O = []; for (const z of T) O.push(await nat(z));
  const type = (h, t, eq) => h.page.evaluate(([t, eq]) => { const x = document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new Event('input', { bubbles: true })); if (eq) document.querySelector('.key.eq').click(); }, [t, eq]);
  // (the first answer waits for the engine to start: over the 1.3 s below on a busy computer, and the first screen was then compared without its answer)
  for (const h of [N, ...O]) { await type(h, '12+34', 0); await h.page.waitForFunction(() => document.querySelector('#preview .r-line'), null, { timeout: 30000 }); }
  const bad = [];
  for (const [t, eq] of [['12345678+23456789+34567890+45678901', 0], ['sqrt(2)/3+(x^2+1)/(x+123456789)+sin(x)', 0], ['1234567^9/7+1/3', 0], ['100!/3^9', 1], ['[1, 2; 3, 4]*[5, 6; 7, 8]', 1]]) {
    const at = async (h) => { await type(h, t, eq); await sleep(1300); await still(h.page); };
    await N.page.setViewportSize({ width: FULL[0], height: FULL[1] }); await at(N); const was = await N.page.evaluate(shape);
    for (const [i, z] of T.entries()) {
      await N.page.setViewportSize({ width: z[0], height: z[1] }); await sleep(500); await still(N.page); await at(O[i]);
      const d = differ(await O[i].page.evaluate(shape), await N.page.evaluate(shape)).filter((x) => !/history/.test(x[0])); if (d.length) bad.push([t, z.join('x'), d.length, d.slice(0, 3)]);
    }
    await N.page.setViewportSize({ width: FULL[0], height: FULL[1] }); await sleep(500); await still(N.page);
    const d = differ(was, await N.page.evaluate(shape)).filter((x) => !/history/.test(x[0])); if (d.length) bad.push([t, 'back', d.length, d.slice(0, 3)]);
  }
  C.check('SS03', 'the textbook display and its answer, as opened there', !bad.length, bad);
  for (const h of [N].concat(O)) await h.ctx.close();
  // (2.3.0) Simple and Convert, with something typed, turned against opened there
  const off = [];
  for (const mode of ['easy', 'conv']) for (const natural of [false, true]) {
    const mk = async (z) => {
      const h = await lib.open(browser, BASE, C, { w: z[0], h: z[1], lang: LANG, numfmt: 'dot', store: { keymode: mode, settings: { natural, auto_rates: false, numfmt: 'dot' } } });
      if (mode === 'conv') await h.page.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 });
      await sleep(600); await h.page.evaluate(() => { const p = document.getElementById('convpane'), x = p && p.offsetParent ? p.querySelector('.cp-row input') : document.getElementById('expr'); x.focus(); x.value = '123456789.123456'; x.setSelectionRange(x.value.length, x.value.length); x.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' })); });
      await sleep(1500); await still(h.page); return h;
    };
    const h = await mk(FULL), was = await h.page.evaluate(shape);
    for (const z of [LOW, SIDE, [320, 640]]) { const o = await mk(z); await h.page.setViewportSize({ width: z[0], height: z[1] }); await sleep(500); await still(h.page); const d = differ(await o.page.evaluate(shape), await h.page.evaluate(shape)); if (d.length) off.push([mode, natural, z.join('x'), d.length, d.slice(0, 3)]); await o.ctx.close(); }
    await h.page.setViewportSize({ width: FULL[0], height: FULL[1] }); await sleep(500); await still(h.page); const d = differ(was, await h.page.evaluate(shape)); if (d.length) off.push([mode, natural, 'back', d.length, d.slice(0, 3)]);
    await h.ctx.close();
  }
  C.check('SS03', 'Simple and Convert, as opened there', !off.length, off);
  // the names to choose, large letters, a low screen
  const B = await lib.open(browser, BASE, C, { w: 320, h: 700, lang: LANG, numfmt: 'dot', store: { 'dev.fontscale': 2, settings: { natural: true, auto_rates: false, numfmt: 'dot' } } }), out = [];
  await B.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '12345+67890+sin'; x.setSelectionRange(15, 15); x.dispatchEvent(new Event('input', { bubbles: true })); });
  await B.page.waitForFunction(() => !document.getElementById('suggest').hidden, null, { timeout: 15000 }).catch(() => {}); await sleep(300); // (the first time the names are read: 2 to 3 s here)
  for (const h of [560, 540, 700, 540]) {
    await B.page.setViewportSize({ width: 320, height: h }); await sleep(300);
    await B.page.evaluate(() => { const x = document.getElementById('expr'); x.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(600);
    const r = await B.page.evaluate(() => { const s = document.getElementById('suggest'), a = s.getBoundingClientRect(), k = document.getElementById('grid').getBoundingClientRect(); return !s.hidden && a.height > 20 && a.bottom <= k.top + 1 || [s.hidden, a.top, a.bottom, k.top]; // (on a low screen over the tabs: NG-848)
      });
    if (r !== true) out.push([h, r]);
  }
  C.check('SS03', 'NG-152: the names to choose in sight above the keys (320 px, letters 200 %)', !out.length, out);
  await B.ctx.close();
}
module.exports = { shape, differ };
if (require.main !== module) return;
(async () => {
  const browser = await chromium.launch(), bad = { back: [], there: [] };
  let n = 0;
  const start = async (size) => {
    const H = await lib.open(browser, BASE, C, { w: size[0], h: size[1], lang: LANG, numfmt: 'dot', store: Object.assign({ settings: { natural: NATURAL, auto_rates: false, numfmt: 'dot' } }, BIG > 1 ? { 'dev.fontscale': BIG } : {}) });
    for (const e of LINES) await H.calc(e);
    return H;
  };
  const size = async (H, [w, h]) => { await H.page.setViewportSize({ width: w, height: h }); await sleep(250); await still(H.page); };
  // (the values still being worked out ("…") waited for, at most 60 s (15 until 2.6.0: under qemu those under "More" of a solid take 20): a row that comes with its answer is no shape of the screen)
  // (a row of values is a button too: only a button that says nothing but "…" is none, 2.6.0)
  const worked = (H) => H.page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return !p || !Array.from(p.querySelectorAll('span, div, b, td')).some((x) => !x.children.length && x.textContent.trim() === '…' && !(x.closest('button') || { textContent: '' }).textContent.trim().startsWith('…')); }, null, { timeout: 60000 }).catch(() => {});
  const look = async (H) => { await still(H.page); await worked(H); await still(H.page); return H.page.evaluate(shape); };
  try {
    const H = await start(FULL), L = THERE.length ? await Promise.all(THERE.map(start)) : [];
    // SS00
    const a = await look(H); await H.page.evaluate(() => { document.querySelector('.bar').style.height = '80px'; }); const b = await look(H); await H.page.evaluate(() => { document.querySelector('.bar').style.height = ''; });
    C.check('SS00', 'a height that stays is found', differ(a, b).length > 0);
    const tools = await H.page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
    await home(H.page);
    const list = screens(tools).filter((s) => !ONLY || new RegExp(ONLY).test(s.id)).filter((s) => !/^sym-practice$/.test(s.id)) // (its sign is drawn by lot)
      .filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1); // num-ok: a part of the list; part-ok: every part is run each time
    for (const s of list) {
      const go = async (h) => { await home(h.page); if (await s.run(h) === false) return false; await h.page.evaluate(() => document.getElementById('toast').classList.remove('show'));
        // (each from the same place: the list at its end, the panel at its top. Where a low screen was scrolled to by the screens before, a box brought into sight by its focus, is no shape: the answer of
        // the statistics was in sight there, with no line of it at the bottom, and out of sight on the first one; and the mark of the list's grip stood higher)
        await h.page.evaluate(() => { const l = document.getElementById('history'), p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = p && p.querySelector('.panel-body'); if (l) l.scrollTop = l.scrollHeight; if (b) b.scrollTop = 0; });
        return true; };
      try {
        const on = await go(H) !== false;
        if (s.quiet) for (const l of L) await go(l); // (what only puts the page back for the next ones: on each of them)
        if (!on || s.quiet) continue;
        const was = await look(H), got = [];
        for (const z of AWAY) { await size(H, z); got.push(await look(H)); }
        await size(H, FULL); const now = await look(H); let back = differ(was, now);
        if (back.length) { await go(H); await sleep(9000); back = differ(await look(H), now); } // (a row that came with an answer after the first look: against the screen opened again and left to finish)
        n++;
        if (back.length) bad.back.push([s.id, back.length, back.slice(0, DEEP)]);
        for (const [i, z] of THERE.entries()) { await go(L[i]); let d = differ(await look(L[i]), got[i]); if (d.length) { await sleep(9000); d = differ(await look(L[i]), got[i]); } // (a row that came with an answer: once more, later)
          if (d.length) bad.there.push([s.id, z.join('x'), d.length, d.slice(0, DEEP)]); }
      } catch (e) { bad.back.push([s.id, 'ERR ' + String((e && e.message) || e).slice(0, 160)]); }
    }
    if (ONLY === 'more' || !ONLY && (!part || part[1] === '1')) await more(browser);
    for (const [k, l] of Object.entries(bad)) for (const x of l.slice(0, SHOW)) console.log('  ' + k + '  ' + JSON.stringify(x));
    C.check('SS01', 'low, on its side, narrow and back: every part as it was (' + n + ' screens)', n > 0 && !bad.back.length, [bad.back.length]);
    C.check('SS02', 'a size reached looks as when opened there', n > 0 && !bad.there.length, [bad.there.length]);
  } catch (e) { C.check('SS..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('SS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
