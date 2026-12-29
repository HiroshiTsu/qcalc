// QCalc 2.2.1 (fix/value-opts-221; M4-6, the type of M4-4 in the page): a value the page takes further does not depend on "Maximum decimal
// places". The page read such values from answers made with the settings of the calculator's line: with 2 places 1/300 was 0 in the
// statistics, a radius of 1/1000 "must be positive", the crossing point 1.0674 of two graphs 1.07 in the range of the area, the pieces of an
// area were rounded before they were added, and the rate 1 KRW = 0.0007… USD was 0.
// Each item worked out with no limit and with 2 places (an answer that is only shown keeps the 2 places the user set):
//   VO01 lines of the history (1/7, 1/300, 2.123456789) to the statistics: the same
//   VO02 (VO-a) the table of values of x/300, x from 0 by π/7: to the statistics the same x and f(x); shown with 2 places
//   VO03 a circle of radius 1/1000: worked out, π/1000000
//   VO04 two graphs: the same crossing point; the area the same but for the 2 places shown
//   VO06 the exchange rate of the won: the same rate and value
//   VO08 (a control) the line itself is shown with 2 places
//   VO-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-valueopts221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('VO');
const J = (t) => JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || 'null');
const flat = (t) => String(t).replace(/[\u202f\u2009\s]+/g, ' ').trim();

(async () => {
  const browser = await chromium.launch();
  const got = {};
  try {
    for (const md of [-1, 2]) {
      const G = got[md] = {};
      const H = await open(browser, BASE, C, { settings: { max_decimals: md } });
      const page = H.page;
      const panel = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? p.innerText : ''; });
      // the panel's text once it stays the same (no "Calculating…")
      const settled = async (ms) => { let t = '', same = 0; for (let i = 0; i < (ms || 40000) / 500 && same < 4; i++) { await sleep(500); const u = await panel(); same = u === t && !/…\s*$/m.test(u) ? same + 1 : 0; t = u; } return flat(t); };
      const stats = async () => { for (let i = 0; i < 40; i++) { await sleep(300); const s = J(await page.evaluate(() => localStorage.getItem('qalc.stats'))); if (s && s.rows && s.rows.length > 1) return s.rows.map((r) => String(r[0]).replace(',', '.')); } return null; };
      const fill = (sel, v) => page.evaluate(([sel, v]) => { const x = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel)).filter((q) => q.offsetParent)[0]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [sel, v]);
      // VO01, VO08
      G.lines = []; for (const e of ['1/7', '1/300', '2.123456789', 'besselj(1, 2.5)/7']) G.lines.push((await H.calc(e)).result);
      await page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(800);
      await H.sheetKey('h-select'); await sleep(800);
      for (const i of [0, 1, 2]) { await page.locator('#history .h-item').nth(i).tap({ position: { x: 60, y: 12 } }); await sleep(400); }
      await page.evaluate(() => document.querySelector('.hs-more').click()); await sleep(800);
      await H.sheetKey('stats'); G.stats = await stats();
      // VO02
      await H.back(); await H.calc('x/300');
      await page.evaluate(() => { const l = document.querySelectorAll('#history .h-item .h-more'), b = l[l.length - 1]; for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); });
      await sleep(700); await H.sheetKey('f-table'); await sleep(900);
      await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = Array.from(p.querySelectorAll('input, textarea')).filter((x) => x.offsetParent); ['x/300', '1', '1 + 2*pi/7', 'pi/7'].forEach((v, i) => { f[i].value = v; f[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }); });
      G.vtab = await settled();
      await page.evaluate(() => localStorage.removeItem('qalc.stats'));
      await page.evaluate((t) => Array.from(document.querySelectorAll('.panel.open .vt-btns button')).find((b) => b.textContent.trim() === t).click(), H.L('t.into-the-statistics.295988')); // text-ok: the page's own text by its id
      for (let i = 0; i < 40; i++) { await sleep(300); const s = J(await page.evaluate(() => localStorage.getItem('qalc.stats'))); if (s && s.rows && s.rows.length > 1) { G.vstats = s.rows.map((r) => r.join(' ')); break; } }
      // VO03
      await H.back(); await H.tool('flat'); await sleep(1000); await fill('input[type="text"], input:not([type])', '1/1000'); G.circle = (await settled()).slice(0, 700);
      // VO06
      await H.back(); await H.tool('fxstock'); await sleep(1500);
      G.fx = await page.evaluate(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('[data-k="cur"] input, [data-k="cur"] textarea'))[0]; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const set = (k, v) => { const r = p.querySelector('[data-k="' + k + '"]'), i = r && r.querySelector('input'); if (i) { i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); } return !!i; };
        const keys = Array.from(p.querySelectorAll('[data-k]')).map((x) => x.dataset.k); if (b) { b.value = 'KRW'; b.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(300); } set('price', '71000'); set('n', '10'); set('shares', '10'); await wait(5000); return keys.join() + ' ' + p.innerText; });
      G.fx = flat(G.fx).slice(0, 900);
      // VO04, VO05, VO07
      await H.graph('2D'); await H.draw('cos(x) - x/3\nx^2/9', ['-1', '3'], 5000);
      await H.act('area-length') || await H.tap(/^(Area and length|Fläche und Länge|面積と長さ)/); // text-ok: the button of the graph, in the languages of the variants
      G.area = (await settled()).replace(/^.*?(?=Area and length|面積|Fläche)/, '').slice(0, 900);
      await H.ctx.close();
    }
    const A = got[-1], B = got[2], same = (id, name, k) => C.check(id, name, !!A[k] && JSON.stringify(A[k]) === JSON.stringify(B[k]), { none: A[k], two: B[k] });
    same('VO01', 'lines to the statistics: the value of the line', 'stats');
    C.check('VO02', 'the table of values to the statistics: the same x and f(x), shown with the places set', !!A.vstats && JSON.stringify(A.vstats) === JSON.stringify(B.vstats) && /0[.,]00\d/.test(A.vstats[0]) && !/0[.,]00\d/.test(B.vtab), { none: A.vstats, two: B.vstats, shown: B.vtab.slice(-200) });
    C.check('VO03', 'a circle of radius 1/1000: worked out', [A, B].every((g) => /1,000,000 ?π/.test(g.circle)), { none: A.circle.slice(-460, -200), two: B.circle.slice(-460, -200) });
    const cross = (t) => (/: ([\d.]+) Area/.exec(t) || [])[1], area = (t) => (/≈ ([\d. ]+)/.exec(t) || [])[1];
    const a2 = area(A.area), b2 = area(B.area);
    C.check('VO04', 'the crossing point, and the area but for the places shown', !!cross(A.area) && cross(A.area) === cross(B.area) && !!a2 && Number(a2.replace(/ /g, '')).toFixed(2) === Number(b2.replace(/ /g, '')).toFixed(2), { none: [cross(A.area), a2], two: [cross(B.area), b2] });
    same('VO06', 'the exchange rate', 'fx');
    C.check('VO08', 'a control: the line itself is shown with 2 places', /0\.07$/.test(B.lines[3]) && /0\.0710/.test(A.lines[3]), { A: A.lines, B: B.lines });
  } catch (e) { C.check('VO..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('VO--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
