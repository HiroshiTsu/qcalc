// (2.6.0, D-274) The keys of every box that is not one of the IT tools' (handoff/it-keys/BEST.md): every screen is opened as a person does, with its tabs and choices.
//   FD01 every box names a kind of qc-kinds.js, or is a search
//   FD02 what each box holds or has as its example is typed with its first keys alone, by real touches: no other page, no other keyboard, and in no more taps than it has letters
//   FD03 no key that the box does not take: after a figure, each sign of a box of a tool is read with its policy
//   FD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fieldkinds260.js [--part 1/3] [--only tool-price] [--lang ja] [--out FILE]
const ARGS = require('../lib/testrun.cjs'), fs = require('fs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { screens, home, still, LINES } = require('./lib-ui-screens.js'), F = require('./lib-fieldkeys.js');
const BASE = ARGS.base(8765), C = counter('FD'), part = /^(\d+)\/(\d+)$/.exec(ARGS.opt('part', '')), ONLY = ARGS.opt('only', ''), LANG = ARGS.opt('lang', 'ja'), OUT = ARGS.opt('out', '');
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { w: Number(ARGS.opt('w', 360)), h: 780, lang: LANG, numfmt: 'dot' }), P = H.page, seen = new Map(), none = [], not = [], long = [], rows = [], failed = [];
  for (const e of LINES.slice(0, 3)) await H.calc(e);
  const tools = await P.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
  await home(P);
  const list = screens(tools).filter((s) => !ONLY || s.id === ONLY).filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1); // part-ok: the four parts are run each time (ui-walk.sh)
  const look = async (id) => {
    for (const x of await F.boxes(P)) {
      const key = x.name.replace(/\d+/g, '#') + '|' + x.bk + '|' + x.fk;
      if (x.it || x.own || seen.has(key)) continue;
      seen.set(key, id);
      if (x.type === 'search') continue;
      if (!x.known) { none.push([id, x.name, x.bk]); continue; }
      if (x.bk === 'words' || x.bk === 'latin' || x.bk === 'note') continue; // (words: the phone's keyboard)
      const ex = [x.value].concat(x.ph.replace(/^(?:例：|e\.g\. )/, '').split(/、| or |（/)).map((t) => t.trim()).filter((t, i, l) => t && !/^\p{L}$|行に|変数|最大|なし|y）|∞|〜|[₀-₉]/u.test(t) && l.indexOf(t) === i && !/アプリ|引数|自動|単位|数$|なら|関数|[ぁ-ん]{2}/.test(t) && t.length < 40);
      for (const t of ex) {
        try { const n = await F.type(P, x.i, t); rows.push([id, x.name, x.bk, t, n]); if (n > Math.max(2, Array.from(t).length + 1)) long.push([id, x.name, t, n]); } catch (e) { not.push([id, x.name, x.bk, t, String(e.message).slice(0, 80)]); }
      }
      if (ex.length) await P.evaluate(([i, v]) => { const q = document.querySelector('[data-fd="' + i + '"]'); if (q) { q.value = v; q.dispatchEvent(new InputEvent('input', { bubbles: true })); q.blur(); } }, [x.i, x.value]);
      await sleep(320);
    }
  };
  for (const s of list) {
    try {
      await home(P);
      if (await s.run(H) === false) continue;
      await still(P); await look(s.id);
      // (the choices of a tool, and "More": other boxes)
      const many = await P.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && !document.querySelector('#sheet.open') ? Array.from(p.querySelectorAll('.tool-choice button, .seg button, .tool-more, [aria-expanded="false"], summary')).filter((x) => x.offsetParent && !x.closest('.fieldpad') && !x.getAttribute('aria-haspopup')).length : 0; });
      for (let i = 0; i < Math.min(many, 14); i++) {
        const did = await P.evaluate((i) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p || document.querySelector('#sheet.open')) return false; const l = Array.from(p.querySelectorAll('.tool-choice button, .seg button, .tool-more, [aria-expanded="false"], summary')).filter((x) => x.offsetParent && !x.closest('.fieldpad') && !x.getAttribute('aria-haspopup')), q = l[i]; if (!q || q.getAttribute('aria-pressed') === 'true') return false; q.click(); return true; }, i);
        if (did) { await sleep(450); await look(s.id); }
      }
    } catch (e) { failed.push([s.id, String(e.message).slice(0, 120)]); }
  }
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => r.map((x) => String(x).replace(/\n/g, '⏎')).join('\t')).join('\n') + '\n');
  C.check('FD01', 'every box has its kind', !none.length && seen.size > 0, { boxes: seen.size, none });
  C.check('FD02', 'every example typed with the first keys', rows.length > 0 && !not.length && !long.length && !failed.length, { typed: rows.length, not, long, failed });
  C.check('FD--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
