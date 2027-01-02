// QCalc (2.6.0, fix/eyes-home-260): the keys of a page are as wide as each other, and the names of the pages are whole, in the calculator and over the keys of a tool and of a graph.
//   Until then "Zeichnen" (Draw) on the last key made its column 83 px and those of the figures 59 (49 at 320 px), and the pages were "Funktio…", "Fun…", "Ana…" with large letters.
//   With the phone's letters at 200 % as the app has them: the WebView keeps 100 % (MainActivity, setTextZoom), and the page makes its own texts larger (qalc.dev.fontscale; not text-size-adjust)
//   KC01 the columns   KC02 the names of the pages (or their signs, f(x) ∫)   KC03 the word on the key at the bottom right is inside it   KC--  no page errors
// Run: node tests/ui/test-keycols260.js http://127.0.0.1:PORT/ [--lang de,fr]
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), S = require('./lib-ui-screens.js'), ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8878), LANGS = ARGS.opt('lang', 'en,ja,de,es,fr,it,pt-BR,id,ko,zh-TW').split(','), C = counter('KC');
(async () => {
  const b = await chromium.launch(), cols = [], tabs = [], words = []; let seen = 0;
  for (const lang of LANGS) for (const [w, h, scale] of [[360, 780, 2], [320, 568, 2], [360, 780, 1]]) {
    if (scale === 1 && !/^(?:de|ja)$/.test(lang)) continue;
    const H = await open(b, BASE, C, { lang, w, h, pro: 'all', store: { 'dev.fontscale': scale }, settings: { natural: false } }), p = H.page;
    const look = async (where) => {
      const r = await p.evaluate(() => {
        const out = { cols: [], tabs: [], words: [], keys: 0 }, wide = (e) => { const q = document.createRange(); q.selectNodeContents(e); return q.getBoundingClientRect().width; };
        for (const g of document.querySelectorAll('.grid')) {
          const r = g.getBoundingClientRect(), on = g.offsetParent && document.elementFromPoint(r.x + 20, r.y + 20); if (!on || !g.contains(on)) continue;
          const one = [...g.querySelectorAll(':scope > .key')].filter((k) => k.offsetParent && !/span/.test(getComputedStyle(k).gridColumnEnd + getComputedStyle(k).gridColumnStart)).map((k) => k.getBoundingClientRect()); out.keys += one.length;
          const l = one.map((x) => x.width), most = Math.max(...l), least = Math.min(...l), edge = Math.max(...one.map((x) => x.right)); if (most - least > 1.5 || edge > innerWidth + 0.5) out.cols.push([Math.round(least), Math.round(most), Math.round(edge)]);
          const d = g.querySelector('.fp-do'); if (d && wide(d) > d.clientWidth) out.words.push([d.textContent, Math.round(wide(d)), d.clientWidth]);
        }
        for (const t of document.querySelectorAll('.pages .ptab:not([hidden]) > span')) { const r = t.getBoundingClientRect(), on = r.width && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (on && t.parentNode.contains(on) && t.scrollWidth > t.clientWidth + 1) out.tabs.push([t.textContent, t.scrollWidth, t.clientWidth]); }
        return out;
      });
      seen += r.keys; for (const [l, m] of [[cols, r.cols], [tabs, r.tabs], [words, r.words]]) for (const x of m) l.push([lang, w, scale, where].concat(x));
    };
    for (const id of ['num', 'fn', 'calc', 'mat']) { await p.evaluate((id) => document.getElementById('tab-' + id).click(), id); await sleep(200); await look(id); }
    for (const id of ['graph-2d', 'value-table', 'tool-solids+']) { // (a formula with Draw, with Next, a number)
      await S.home(p); await S.screens(['solids']).find((s) => s.id === id).run(H); await S.still(p);
      await p.evaluate(() => { const r = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(r.querySelectorAll('input, textarea')).find((x) => x.offsetParent && !/^(?:checkbox|radio|range|date|color|file|search)$/.test(x.type)).focus(); }); await sleep(450); await look(id);
    }
    await H.ctx.close();
  }
  C.check('KC01', 'the keys of a page as wide as each other, none past the edge (' + seen + ' keys)', !cols.length && seen > 100 * LANGS.length, cols.slice(0, 12));
  C.check('KC02', 'the names of the pages whole', !tabs.length, tabs.slice(0, 12));
  C.check('KC03', 'the word of the last key is inside it', !words.length, words.slice(0, 12));
  C.check('KC--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})().catch((e) => { console.error(String(e.stack || e).slice(0, 1500)); process.exit(2); });
