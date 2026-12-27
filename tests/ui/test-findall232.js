// QCalc 2.3.2 (fix/find-all-232, as CU-4): a name that is on the screen, typed in the search box above it, is found; without its accents (prestamo, etalonnage), in small letters and in hiragana too, as in the list of currencies.
//   FN01 the tools     FN02 the cards of Learn     FN03 the lists of functions, constants and units: found, and the name typed whole among the first (names that are the same stand together)
//   FN04 the manual in the app: a heading without its accents shows its section     (each: what is no name finds nothing)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-findall232.js [languages]      (ALL=1: every name, not one of a few)
const { chromium } = require('playwright'), lib = require('./lib-review210.js'), { sleep } = lib;
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = lib.counter('FN'), LANGS = 'en ja es pt-BR de fr it ko zh-TW id'.split(' '), only = process.argv.slice(2).filter((a) => LANGS.includes(a));
const MAX = process.env.ALL ? 1e9 : 45;
(async () => {
  const browser = await chromium.launch();
  try {
    for (const L of only.length ? only : LANGS) {
      const H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: L, numfmt: 'dot', locale: L === 'en' ? 'en-US' : L }), p = H.page;
      const look = async (what, row, name) => {
        await p.evaluate(async (what) => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 200)); } 
          const tab = ['functions', 'units', 'variables'].indexOf(what); document.querySelector('[data-menu="' + (tab < 0 ? what : 'lists') + '"]').click(); await new Promise((r) => setTimeout(r, 400));
          if (tab >= 0) { const b = document.querySelectorAll('.panel.open .list-tabs button')[tab]; if (!b.classList.contains('on')) b.click(); }
        }, what);
        await p.waitForSelector('.panel.open ' + row, { timeout: 40000 }); await sleep(500);
        return p.evaluate(async ([row, name, MAX, ja]) => {
          const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), S = P.querySelector('input.search');
          const names = () => Array.from(P.querySelectorAll(row)).filter((x) => x.offsetParent).map((x) => { const n = x.querySelector(name); return n && n.firstChild ? n.firstChild.textContent.trim() : ''; });
          const plain = (s) => s.normalize('NFKD').replace(/(?![\u3099\u309A])\p{M}/gu, '').normalize('NFC').toLowerCase(), hira = (s) => s.replace(/[\u30A1-\u30F6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
          // (every category, not only the one the list opens with)
          const all0 = P.querySelector('.cats button[data-cat=""]'); if (all0) { all0.click(); await w(300); }
          const all = Array.from(new Set(names())).filter((n) => n.length > 1), step = Math.max(1, Math.floor(all.length / MAX)), o = { n: 0, none: [], late: [], plain: [], hira: [], nothing: 0 };
          const type = async (q) => { S.value = q; S.dispatchEvent(new Event('input', { bubbles: true })); await w(200); return names(); };
          for (let k = 0; k < all.length; k += step) {
            const n = all[k]; o.n++;
            let r = await type(n); const i = r.indexOf(n);
            if (i < 0) o.none.push(n); else if (r.slice(0, i).some((x) => !plain(x).includes(plain(n)))) o.late.push(n + ' @' + (i + 1));
            if (plain(n) !== n.toLowerCase()) { r = await type(plain(n)); if (!r.includes(n)) o.plain.push(n); }
            if (ja && hira(n) !== n) { r = await type(hira(n)); if (!r.includes(n)) o.hira.push(n); }
          }
          o.nothing = (await type('qzxqzx')).length; await type('');
          return o;
        }, [row, name, MAX, L === 'ja']);
      };
      const sum = (o) => o.n + ' names: not found ' + o.none.length + ', behind others ' + o.late.length + ', without accents not found ' + o.plain.length + (L === 'ja' ? ', in hiragana not found ' + o.hira.length : '');
      const ok = (o) => o.n > 8 && !o.none.length && !o.late.length && !o.plain.length && !o.hira.length && !o.nothing, few = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.slice(0, 8) : v]));
      const t = await look('tools', '.tool-row', '.n'); C.check('FN01 ' + L, 'tools, ' + sum(t), ok(t), few(t));
      const c = await look('learn', '.learn-row', '.learn-t'); C.check('FN02 ' + L, 'cards, ' + sum(c), ok(c), few(c));
      for (const k of ['functions', 'variables', 'units']) { const o = await look(k, '.item', '.t'); C.check('FN03 ' + L, k + ', ' + sum(o), ok(o), few(o)); }
      const m = await p.evaluate(async (MAX) => {
        const w = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await w(200); } document.querySelector('[data-menu="about"]').click(); await w(600); document.querySelector('.panel.open .manual-link').click();
        let S = null; for (let i = 0; i < 100 && !(S = document.querySelector('.panel.open .manual-search')); i++) await w(100); if (!S) return { n: 0 };
        const plain = (s) => s.normalize('NFKD').replace(/(?![\u3099\u309A])\p{M}/gu, '').normalize('NFC').toLowerCase(), P = S.closest('.panel'), secs = Array.from(P.querySelectorAll('section[data-sec]')), step = Math.max(1, Math.floor(secs.length / MAX)), bad = [];
        let n = 0; for (let k = 0; k < secs.length; k += step) { const h = secs[k].querySelector('h2, h3'); if (!h) continue; n++; S.value = plain(h.textContent.trim()); S.dispatchEvent(new Event('input')); if (secs[k].hidden) bad.push(h.textContent.trim()); }
        S.value = 'qzxqzx'; S.dispatchEvent(new Event('input')); return { n, bad: bad.slice(0, 8), nbad: bad.length, nothing: secs.filter((s) => !s.hidden).length };
      }, MAX);
      C.check('FN04 ' + L, 'the manual, ' + m.n + ' headings without accents: not found ' + m.nbad, m.n > 20 && !m.nbad && !m.nothing, m);
      await H.ctx.close();
    }
    C.check('FN--', 'no page errors', !C.errors.length, C.errors);
  } finally { await browser.close(); }
  C.done();
})().catch((e) => { console.error(e); process.exit(1); });
