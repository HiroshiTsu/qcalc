// (2.6.0, D-274) The keys of every box that is not one of the IT tools' (handoff/it-keys/BEST.md): every screen is opened as a person does, with its tabs and choices.
//   FD01 every box names a kind of qc-kinds.js, or is a search
//   FD02 what each box holds or has as its example is typed with its first keys alone, by real touches: no other page, no other keyboard, and in no more taps than it has letters
//   FD03 no key that the box does not take: after a figure, each sign of a box of a tool is read with its policy
//   FD04 (D-278) what people of the field type (field-typed.json, who 5): with the first keys alone too, in no more taps than letters, and the box reads it. In the first part only, or with --fields
//   FD-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fieldkinds260.js [--part 1/3] [--only tool-price] [--lang ja] [--out FILE] [--fields, or --field WORD]
const ARGS = require('../lib/testrun.cjs'), fs = require('fs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { screens, home, still, LINES } = require('./lib-ui-screens.js'), F = require('./lib-fieldkeys.js');
const BASE = ARGS.base(8765), C = counter('FD'), part = /^(\d+)\/(\d+)$/.exec(ARGS.opt('part', '')), ONLY = ARGS.opt('only', ''), LANG = ARGS.opt('lang', 'ja'), OUT = ARGS.opt('out', '');
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { w: Number(ARGS.opt('w', 360)), h: 780, lang: LANG, numfmt: 'dot' }), P = H.page, seen = new Map(), none = [], not = [], long = [], rows = [], failed = [];
  for (const e of LINES.slice(0, 3)) await H.calc(e);
  const tools = await P.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
  await home(P);
  const WORD = ARGS.opt('field', ''), FIELDS = ARGS.flag('fields') || !!WORD; // (--field shapes: the rows with this word)
  const list = FIELDS ? [] : screens(tools).filter((s) => !ONLY || s.id === ONLY).filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1); // part-ok: the four parts are run each time (ui-walk.sh)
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
  if (!FIELDS) {
    C.check('FD01', 'every box has its kind', !none.length && seen.size > 0, { boxes: seen.size, none });
    C.check('FD02', 'every example typed with the first keys', rows.length > 0 && !not.length && !long.length && !failed.length, { typed: rows.length, not, long, failed });
  }
  if (FIELDS || !ONLY) {
    const R = JSON.parse(fs.readFileSync(require('path').join(__dirname, 'field-typed.json'), 'utf8')).rows.filter((r) => r.who === 5 && (!WORD || JSON.stringify(r).includes(WORD))).filter((r, i) => !part || i % Number(part[2]) === Number(part[1]) - 1), // part-ok: every part is run each time
      no = [], slow = [], odd = []; let n = 0;
    for (const r of R) {
      const G = await open(b, BASE, C, { w: 360, h: 780, lang: 'ja', locale: 'ja-JP', numfmt: 'dot', store: r.kept || {} }), Q = G.page;
      try {
        if (r.open) await G.tool(r.open); else await screens([]).find((s) => s.id === r.screen).run(G);
        await still(Q);
        if (r.select) { await Q.evaluate(([q, v]) => { const x = document.querySelector('.panel.open ' + q); x.value = v; x.dispatchEvent(new Event('change', { bubbles: true })); }, r.select); await sleep(700); }
        for (const [q, k] of r.click || []) { await Q.evaluate(([q, k]) => { Array.from(document.querySelectorAll('.panel.open ' + q)).filter((x) => x.offsetParent)[k].click(); }, [q, k]); await sleep(700); }
        for (const t of r.type) {
          await F.boxes(Q);
          const i = await Q.evaluate(([q, k]) => { const x = Array.from(document.querySelectorAll('.panel.open ' + q.split(', ').join(', .panel.open '))).filter((y) => y.dataset.fd !== undefined)[k]; return x ? Number(x.dataset.fd) : -1; }, [r.box, r.n || 0]);
          if (i < 0) { no.push([r.field, r.open || r.screen, r.box, 'no such box']); break; }
          n++;
          try { const taps = await F.type(Q, i, t); if (taps > Array.from(t).length + 2) slow.push([r.field, r.open || r.screen, t, taps]); } catch (e) { no.push([r.field, r.open || r.screen, t, String(e.message).slice(0, 60)]); continue; }
          await sleep(700); const bad = await Q.evaluate((i) => { const x = document.querySelector('[data-fd="' + i + '"]'); return x && x.getAttribute('aria-invalid') === 'true'; }, i); if (bad) odd.push([r.field, r.open || r.screen, t]);
          await Q.evaluate((i) => { const x = document.querySelector('[data-fd="' + i + '"]'); if (x) x.blur(); }, i); await sleep(300);
        }
      } catch (e) { no.push([r.field, r.open || r.screen, String(e.message).slice(0, 160)]); }
      await G.ctx.close();
      if (OUT) fs.writeFileSync(OUT + '.fields', JSON.stringify({ n, no, slow, odd }, null, 1));
    }
    C.check('FD04', 'what people of the field type, with the first keys', n > 0 && !no.length && !slow.length && !odd.length, { typed: n, no, slow, notRead: odd });
  }
  C.check('FD--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
