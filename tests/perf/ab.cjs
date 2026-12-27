// (300 lines: the most a history keeps)
// Is one version slower than another? The two are measured by turns (old, new, new, old, …) on the same machine, with the same test server (tests/server/dev_server.py, DEV_ASSETS and
// DEV_ENGINE of each), every round with a fresh page, and the medians and the difference of the pairs are said. A measurement, not a test with a limit.
//   node tests/perf/ab.cjs OLD_URL NEW_URL [--rounds 8] [--rate 4: the processor of the page 4 times slower] [--only start,start300,type,edit,defs,search,graph,graph3d,tools,memory] [--lang en] [--json FILE]
// start: to the keys, to the engine · start300: the same with 300 lines, to the last line drawn · type: a text put in the field to its answer above the keys, and the time the page itself was busy
// edit: 300 lines, line 1 (used by none) edited · defs: 300 lines, 150 of them with a name that line 1 gives a value, line 1 edited, to the last answer · search: all 300 lines drawn, and one found
// graph, graph3d: Draw to the picture that stays · tools: a tool opened · memory: MB of the scripts after the start with 300 lines, and after everything
'use strict';
const { chromium } = require('playwright');
const [OLD, NEW] = process.argv.slice(2), opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const ROUNDS = Number(opt('rounds', 8)), RATE = Number(opt('rate', 1)), ONLY = opt('only', '').split(',').filter(Boolean), LANG = opt('lang', 'en'), JSONF = opt('json', '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), T0 = Date.UTC(2026, 11, 21, 7, 0, 0), on = (k) => !ONLY.length || ONLY.includes(k);
const row = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: T0 + n * 6e4, prec: 15 }, more);
const H500 = Array.from({ length: 300 }, (_, i) => row(i + 1, i % 3 === 0 ? (i + 1) + ' + 0.5' : i % 3 === 1 ? 'sqrt(' + (i + 1) + ') × 2.5 km' : '1/' + (i + 1) + ' + sin(' + i + ')', i % 3 === 0 ? String(i + 1.5) : i % 3 === 1 ? '3.5355339 km' : '0.5'));
const D500 = Array.from({ length: 300 }, (_, i) => (i === 0 ? row(1, 'rent := 5', '5') : i % 2 ? row(i + 1, 'rent × ' + (i + 1) + ' + 1', String(5 * (i + 1) + 1), { uses: { names: ['rent'], ans: [] } }) : row(i + 1, (i + 1) + ' + 0.5', String(i + 1.5))));
const TYPE = { short: '12+34×5', pct: '10 ÷ 10% of 200', unit: '2.5 km + 45 cm + 300 m × 7', long: '(sin(12.5)+3^4)×2.5−sqrt(7)/3+'.repeat(6) + '2', letters: 'integrate(x^2 sin(x), 0, 1) + 3', refused: '3 + foobar' + 'x'.repeat(1), words: { en: 'half of 10 plus 3', es: 'raíz de 16 más 5 al cuadrado', ja: '16の平方根たす5の2乗', de: 'wurzel aus 16 plus 5 hoch 2' }[LANG] };
const res = {}; // name → [[old, new] of each round]
const put = (name, side, round, v) => { ((res[name] = res[name] || [])[round] = res[name][round] || [])[side] = v; };

async function round(browser, url, side, r) {
  const mk = async (store) => {
    const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' }), p = await ctx.newPage();
    p.on('pageerror', (e) => console.log('PAGE ERROR', url, e.message));
    await p.addInitScript(([st, lang]) => {
      try { if (!sessionStorage.getItem('ab')) { sessionStorage.setItem('ab', '1'); localStorage.clear(); const L = Object.assign({ lang, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', tips: false, settings: { natural: false, auto_rates: false, numfmt: 'dot', angle: 'rad' } }, st); for (const k in L) localStorage.setItem('qalc.' + k, JSON.stringify(L[k])); } } catch (e) { }
      const seen = () => { const g = document.getElementById('grid'); if (g && g.querySelectorAll('.key').length >= 20) { window.__keys = performance.now(); return true; } return false; };
      const mo = new MutationObserver(() => { if (!window.__keys) seen(); const h = document.querySelectorAll('.h-item').length; if (h && !window.__rows) window.__rows = performance.now(); if (window.__keys && window.__rows) mo.disconnect(); });
      document.addEventListener('DOMContentLoaded', () => { seen(); mo.observe(document.body, { childList: true, subtree: true }); });
    }, [store || {}, LANG]);
    const c = await ctx.newCDPSession(p); await c.send('Performance.enable'); if (RATE > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: RATE });
    const busy = async () => (await c.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value * 1000;
    const heap = async () => { await c.send('HeapProfiler.collectGarbage'); return (await c.send('Performance.getMetrics')).metrics.find((m) => m.name === 'JSHeapUsedSize').value / 1e6; };
    const t = Date.now(); await p.goto(url + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000, polling: 20 });
    return { ctx, p, c, busy, heap, engine: Date.now() - t };
  };
  const type = (p, v) => p.evaluate((v) => new Promise((res) => {
    const x = document.getElementById('expr'), pr = document.getElementById('preview'), msg = document.getElementById('msg'), was = pr.textContent + '|' + msg.textContent; let t0, sync, at = 0, to;
    const mo = new MutationObserver(() => { const n = pr.textContent + '|' + msg.textContent; if (n !== was && n.length > 1) { at = performance.now() - t0; clearTimeout(to); to = setTimeout(done, 350); } }), done = () => { mo.disconnect(); res([sync, at || 9999]); };
    mo.observe(document.getElementById('app') || document.body, { childList: true, characterData: true, subtree: true }); to = setTimeout(done, 9000);
    x.focus(); t0 = performance.now(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: v.slice(-1) })); sync = performance.now() - t0;
  }), v);
  if (on('start')) { const o = await mk(); put('start: keys', side, r, await o.p.evaluate(() => window.__keys)); put('start: engine', side, r, o.engine); await sleep(800); put('start: busy', side, r, await o.busy()); await o.ctx.close(); }
  if (on('type')) {
    const o = await mk(); await sleep(800); await type(o.p, '1+1'); await sleep(300);
    for (const k in TYPE) { const S = [], A = [], B = []; for (let i = 0; i < 5; i++) { const b0 = await o.busy(), [s, a] = await type(o.p, TYPE[k].replace(/\d+$/, (n) => String(Number(n) + i + 1)).replace(/^10 ÷/, (11 + i) + ' ÷').replace(/^half of 10/, 'half of ' + (12 + 2 * i)).replace(/foobarx/, 'foobar' + 'xyzwv'[i]).replace(/ al cuadrado$/, ' por ' + (i + 2)).replace(/の2乗$/, 'の' + (i + 2) + '乗')); if (i) { S.push(s); A.push(a); B.push(await o.busy() - b0); } await sleep(60); } const med = (l) => l.sort((x, y) => x - y)[l.length >> 1]; put('type ' + k + ': field', side, r, med(S)); put('type ' + k + ': answer', side, r, med(A)); put('type ' + k + ': busy', side, r, med(B)); }
    await o.ctx.close();
  }
  // line 1 edited to text; until(p): what ends it
  const edit = async (o, text, last) => {
    const { p } = o;
    for (let i = 0; i < 80; i++) { const ok = await p.evaluate(() => { const e = document.getElementById('history'), it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1); if (!it) { e.scrollTop = 0; e.dispatchEvent(new Event('scroll')); return false; } it.scrollIntoView({ block: 'center' }); return true; }); if (ok) break; await sleep(100); }
    await sleep(400); await p.evaluate(() => Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1).querySelector('.h-expr').click()); await sleep(500);
    await p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, text); await sleep(1200);
    const b0 = await o.busy(), t = Date.now(), H = () => p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]', h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const at = (n) => (h.find((x) => x.n === n) || {}).result; return [at(1), at(300), h.length]; });
    await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    let clicked = false, h = null; for (; Date.now() - t < 90000;) { if (!clicked) clicked = await p.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /^(Also|También|También|下の|Auch)/.test(x.textContent.trim())); if (b) b.click(); return !!b; }); h = await H(); if (last(h)) break; await sleep(25); }
    const ms = Date.now() - t; await sleep(700); return [last(h) ? ms : 90000, await o.busy() - b0];
  };
  if (on('start300') || on('edit') || on('search') || on('memory')) {
    const o = await mk({ history: H500, histno: 300 }); put('start300: keys', side, r, await o.p.evaluate(() => window.__keys)); put('start300: lines', side, r, await o.p.evaluate(() => window.__rows)); put('start300: engine', side, r, o.engine); await sleep(1500); put('start300: busy', side, r, await o.busy()); put('memory: 300 lines (MB)', side, r, await o.heap());
    if (on('edit')) { const [a, b] = await edit(o, '1 + 7.5', (h) => /8\.5/.test(h[0])); put('edit line 1 of 300, used by none', side, r, a); put('edit line 1 of 300, used by none: busy', side, r, b); }
    if (on('search')) {
      const b0 = await o.busy(), t = Date.now(); await o.p.evaluate(() => window.qalcOpen('history-search') || (document.getElementById('btn-hsearch') || { click() { } }).click()).catch(() => { });
      const n = await o.p.evaluate(async () => { const e = document.getElementById('history'); for (let i = 0; i < 400; i++) { if (document.querySelectorAll('.h-item').length >= 300) break; e.scrollTop = 0; e.dispatchEvent(new Event('scroll')); await new Promise((q) => setTimeout(q, 10)); } return document.querySelectorAll('.h-item').length; });
      if (n >= 300) { put('all 300 lines drawn', side, r, Date.now() - t); put('all 300 lines drawn: busy', side, r, await o.busy() - b0); }
    }
    if (on('memory')) { put('memory: all lines drawn (MB)', side, r, await o.heap()); }
    await o.ctx.close();
  }
  if (on('defs')) { const o = await mk({ history: D500, histno: 300 }); await sleep(1500); const [a, b] = await edit(o, 'rent := 7', (h) => h[1] === '2101'); put('edit rent := 5, 150 lines with rent', side, r, a); put('edit rent := 5, 150 lines with rent: busy', side, r, b); await o.ctx.close(); }
  for (const [k, id, cases] of [['graph', 'plot', { '1 curve': 'sin(x)*e^(-x/5)+x^2/20', '6 curves': 'sin(x)\ncos(2x)+1\nx^3/50-x\ne^(-x^2)\ntan(x)/3\nsqrt(abs(x))-2', 'implicit': 'x^2+y^2=9' }], ['graph3d', 'plot3d', { surface: 'sin(x) cos(y)' }]]) if (on(k)) {
    const o = await mk(), { p } = o; await sleep(800);
    // the picture of the canvas, until it stays 500 ms: the time of the last change
    const drawn = (t0) => p.evaluate(async (t0) => { let was = '', at = t0; for (let i = 0; i < 900; i++) { const c = Array.from(document.querySelectorAll('.panel.open canvas')).filter((x) => x.offsetParent)[0]; let s = 'none'; if (c) { const d = c.toDataURL('image/jpeg', 0.3); let h = 0; for (let k = 0; k < d.length; k += 7) h = (h * 31 + d.charCodeAt(k)) | 0; s = d.length + ':' + h; } if (s !== was) { was = s; at = performance.now(); } else if (performance.now() - at > 1300 && s !== 'none') break; await new Promise((q) => setTimeout(q, 25)); } return at - t0; }, t0);
    let t0 = await p.evaluate(() => { const t = performance.now(); document.getElementById('btn-menu').click(); setTimeout(() => (document.querySelector('[data-menu="plot"]') || Array.from(document.querySelectorAll('#drawer button')).find((b) => /^\W*Graph/.test(b.textContent.trim()))).click(), 400); return t + 400; }); await drawn(t0);
    if (k === 'graph3d') { t0 = await p.evaluate(() => { const t = performance.now(), b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.offsetParent && /3D/.test(x.textContent.trim())); if (b) b.click(); return t; }); put('graph3d opened', side, r, await drawn(t0)); } else put('graph opened', side, r, await drawn(t0).catch(() => null));
    for (const n in cases) { const A = [], B = []; for (let i = 0; i < 3; i++) { const b0 = await o.busy(); const t = await p.evaluate(([g]) => { const f = Array.from(document.querySelectorAll('.panel.open .plot-mode')).find((x) => x.offsetParent) || Array.from(document.querySelectorAll('.panel.open')).pop(), ta = f.querySelector('textarea'); ta.value = g; ta.dispatchEvent(new InputEvent('input', { bubbles: true })); const t = performance.now(), b = Array.from(f.querySelectorAll('button')).filter((x) => x.offsetParent && /^(Draw|Dibujar|描く|Zeichnen)/.test(x.textContent.trim()))[0]; if (!b) throw new Error('no Draw'); b.click(); return t; }, [cases[n].replace(/^sin\(x\)/, 'sin(x+0.' + (i + 1 + r) + ')').replace('=9', '=' + (9 + i + r))]); A.push(await drawn(t)); B.push(await o.busy() - b0); } A.sort((x, y) => x - y); B.sort((x, y) => x - y); put(k + ' ' + n, side, r, A[1]); put(k + ' ' + n + ': busy', side, r, B[1]); }
    if (on('memory')) put('memory: after ' + k + ' (MB)', side, r, await o.heap());
    await o.ctx.close();
  }
  if (on('tools')) { const o = await mk(), { p } = o; await sleep(800); for (const id of ['convert', 'solids', 'stats', 'memo', 'prac', 'loan']) { await p.evaluate(async () => { for (let i = 0; i < 12; i++) if (!window.qalcBack()) break; await new Promise((q) => setTimeout(q, 200)); window.qalcOpen('tools'); }); await sleep(600); const b0 = await o.busy(); await p.evaluate((id) => document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]').click(), id); await sleep(1200); put('tool ' + id + ': busy', side, r, await o.busy() - b0); } if (on('memory')) put('memory: after 6 tools (MB)', side, r, await o.heap()); await o.ctx.close(); }
}
(async () => {
  for (let r = 0; r < ROUNDS; r++) for (const side of r % 2 ? [1, 0] : [0, 1]) { const b = await chromium.launch({ args: ['--js-flags=--expose-gc', '--enable-precise-memory-info'] }); try { await round(b, [OLD, NEW][side], side, r); } catch (e) { console.log('ROUND', r, side, String(e).slice(0, 300)); } await b.close(); }
  const med = (l) => { const s = l.slice().sort((a, b) => a - b), k = s.length; return k % 2 ? s[k >> 1] : (s[k / 2 - 1] + s[k / 2]) / 2; }, f = (x) => (x < 20 ? x.toFixed(1) : String(Math.round(x)));
  for (const k in res) { const P = res[k].filter((x) => x && Number.isFinite(x[0]) && Number.isFinite(x[1])); if (!P.length) { console.log(k + '  not measured'); continue; } const a = med(P.map((x) => x[0])), b = med(P.map((x) => x[1])), d = med(P.map((x) => x[1] - x[0])), slower = P.filter((x) => x[1] > x[0]).length; console.log(k.padEnd(48) + f(a).padStart(7) + f(b).padStart(7) + ('  ' + (d >= 0 ? '+' : '') + f(d)).padStart(9) + (' ' + (100 * d / a).toFixed(0) + '%').padStart(6) + '  slower in ' + slower + ' of ' + P.length + (Math.abs(d) > 0.1 * a && (slower === P.length || slower === 0) && Math.abs(d) > 5 ? (d > 0 ? '  <<< SLOWER' : '  faster') : '')); }
  if (JSONF) require('fs').writeFileSync(JSONF, JSON.stringify(res));
})();
