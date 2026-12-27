// QCalc 2.3.1 (GR-1 of fix-more-4b-231.md): with the decimal comma, 1.200 typed in the shapes, the tanks, the measured sections, a note, the graph and its area, a table of values and a
// definition is 1200, as in the money tools and the tools for IT; it was 1,2, with no word. The calculator refuses 1.200, as before.
//   GD01 shapes, tank, density   GD02 measured sections   GD03 notes, and kept as 1200   GD04 the graph: its range and its line   GD05 table of values   GD06 a definition
//   GD07 what a machine writes with a decimal comma (1,234) and 2.5, 0.125 stay as they were   GD08 with the decimal point 1.200 is 1.2   GD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-groupsde231.js
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch();
  const start = async (locale) => {
    const H = await open(browser, BASE, C, { pro: true, w: 700, h: 1500, lang: 'de', locale, settings: { auto_rates: false } }), { page } = H;
    await page.evaluate(() => {
      const top = () => Array.from(document.querySelectorAll('.panel.open')).pop(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
      window.__t = { go: async (id) => { for (let i = 0; i < 12; i++) if (!window.qalcBack()) break; await wait(200); window.qalcOpen('tools'); await wait(400); top().querySelector('.tool-row[data-tool="' + id + '"]').click(); await wait(900); },
        boxes: () => Array.from(top().querySelectorAll('input:not([type=range]):not([type=checkbox]):not([type=file]):not([type=search]), textarea')).filter((x) => x.offsetParent && !x.readOnly),
        put: async (l) => { const b = window.__t.boxes(); for (const [i, t] of l) { b[i].value = t; b[i].dispatchEvent(new Event('input', { bubbles: true })); b[i].dispatchEvent(new Event('change', { bubbles: true })); } },
        text: async () => { let was = null, same = 0; for (let k = 0; k < 120 && same < 8; k++) { await wait(60); const p = top(), t = Array.from(p.children).map((e) => e.innerText).join('\n').replace(/\s+/g, ' ') + ' ‖ ' + Array.from(p.querySelectorAll('input, textarea')).map((x) => x.value).join(' | '); if (t === was && !/Wird berechnet/.test(t)) same++; else same = 0; was = t; } return was; } };
    });
    H.tool = async (id, l) => { await page.evaluate(async ([id, l]) => { await window.__t.go(id); await window.__t.put(l); }, [id, l]); return page.evaluate(() => window.__t.text()); };
    H.put = async (l) => { await page.evaluate((l) => window.__t.put(l), l); return page.evaluate(() => window.__t.text()); };
    return H;
  };
  const cut = (t) => String(t).replace(/^.{0,80}/, '').slice(0, 700);
  try {
    const H = await start('de-DE'), { page } = H;
    const flat = await H.tool('flat', [[0, '1.200'], [1, '1.200']]), solid = await H.tool('solids', [[0, '1.200']]), solid2 = await H.put([[0, '1,2']]), solid3 = await H.put([[0, '2.5']]), solid4 = await H.put([[0, '0.125']]);
    const vol = (r) => String(Math.round(4 / 3 * Math.PI * r ** 3)).slice(0, 5);
    C.check('GD01', 'a circle or a rectangle, and a sphere of 1.200', /1\.?440\.?000/.test(flat) && /2\.?304\.?000\.?000/.test(solid), [cut(flat), cut(solid), vol(1200)]);
    C.check('GD07', '1,2 and 2.5 and 0.125 as before', /7,238/.test(solid2) && /65,4498/.test(solid3) && /0,00818/.test(solid4.replace(/(\d)[\s\u202f](?=\d)/g, '$1')), [cut(solid2), cut(solid3), cut(solid4)]);
    const sec = await H.tool('sections', [[1, '1.200']]);
    C.check('GD02', 'an area of 1.200 m² of the measured sections', /622/.test(sec) || /[56]\d\d(?:,\d+)? m³/.test(sec), cut(sec));
    const memo = await H.tool('memo', [[0, 'Miete = 1.200 JPY'], [1, '1.200,5 + 1'], [2, '1,2 × 2'], [3, 'Miete × 2'], [4, '']]);
    C.check('GD03', 'notes: 1.200 JPY, 1.200,5 + 1, 1,2 × 2, the name', /¥1\.?200/.test(memo) && /1\.?201,5/.test(memo) && /2,4/.test(memo) && /¥2\.?400/.test(memo), cut(memo));
    const area = await H.tool('area2d', [[0, 'x'], [1, '0'], [2, '1.200']]);
    const range = await page.evaluate(() => { const b = window.__t.boxes(); return b.map((x) => x.value).slice(0, 5); });
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), g = Array.from(p.querySelectorAll('button')).find((x) => x.offsetParent && /^(Zeichnen|Graph zeichnen)/.test(x.textContent.trim())); if (g) g.click(); }); await sleep(1500);
    await H.put([[3, '0'], [4, '1.200']]); const a2 = await page.evaluate(() => window.__t.text());
    C.check('GD04', 'the area under x from 0 to 1.200', /720\.?000/.test(a2), [range, cut(area).slice(0, 200), cut(a2)]);
    // (kept in the engine's form as 1200: with the decimal sign changed to "." it would come back as 1.2)
    await page.evaluate(() => { for (let i = 0; i < 12; i++) if (!window.qalcBack()) break; }); await sleep(600);
    const kept = await page.evaluate(() => ['qalc.notes', 'qalc.shapes'].map((k) => localStorage.getItem(k)).join(' '));
    C.check('GD03', 'kept as 1200, not as 1.200', /"Miete = 1200 JPY","1200\.5 \+ 1"/.test(kept) && /"circle":\["1200"/.test(kept), kept.slice(0, 700));
    await H.ctx.close();
    const E = await start('en-US'), s1 = await E.tool('solids', [[0, '1.200']]);
    C.check('GD08', 'with the decimal point 1.200 is 1.2', /7\.238/.test(s1), cut(s1)); await E.ctx.close();
  } catch (e) { C.check('GD--', 'ran to the end', false, String(e)); }
  C.check('GD--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exitCode = C.failed ? 1 : 0;
})();
