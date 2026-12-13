// QCalc 2.1.0 (fix/it-graph, fix/it-num): the pictures before and after of the answers changed, on the app's page with its engine (the
// test server, tests/server/dev_server.py): 360 px in Japanese, 320 px in German in the dark, 640 px in English. Also says whether the
// page is wider than the screen there, and (num) what the button "Work it out in the calculator" does on the real page.
//   graph: Graph theory, A → T 5, A → B 1, B → C −2, C → B 1 from A to T (R3-06), the small weights 0.0000009 / 0.0000001 (R3-05) and,
//          in German, the CSV A;B;-2,5 (R3-08)
//   num:   Errors of floating point, 1/0 and (−1)^0.5 (R4-13, I-06), 1 + 1 + 1/2 + 1/6 + 1/24 (R4-12)
// Usage: node tests/it-review/shots.cjs <base url> <graph|num> <out dir> <before|after>
const path = require('node:path');
const { chromium, sleep, counter, open } = require('../ui/lib-it3.js');
const [BASE, WHAT, OUT, WHEN] = process.argv.slice(2);
const SIZES = [{ w: 360, h: 780, lang: 'ja', tag: '360-ja' }, { w: 320, h: 640, lang: 'de', locale: 'de-DE', dark: true, tag: '320-de-dark' }, { w: 640, h: 900, lang: 'en', tag: '640-en' }];
const C = counter();
(async () => {
  const browser = await chromium.launch();
  const out = {};
  for (const sz of SIZES) {
    const H = await open(browser, BASE, C, { w: sz.w, h: sz.h, lang: sz.lang, locale: sz.locale, dark: !!sz.dark, pro: true });
    const page = H.page, shots = [];
    const shoot = async (name, sel) => {
      const el = await page.$(sel);
      if (!el) { shots.push(name + ': (none)'); return; }
      await el.scrollIntoViewIfNeeded();
      const f = path.join(OUT, 'it' + WHAT[0] + '-' + name + '-' + WHEN + '-' + sz.tag + '.png');
      await el.screenshot({ path: f });
      shots.push(path.basename(f));
    };
    if (WHAT === 'graph') {
      const graph = async (text, s, t, name) => {
        await page.evaluate(([text, s, t]) => window.QalcLearn.it('graph', { state: { text, s, t, k: '2', w: '' } }), [text, s, t]);
        await page.waitForSelector('.panel.open .it-out .it-block', { timeout: 20000 });
        await sleep(900);
        // the block of the shortest path: marked to be found by the picture
        const r = await page.evaluate(() => {
          const p = Array.from(document.querySelectorAll('.panel.open')).pop();
          const b = Array.from(p.querySelectorAll('section.it-block')).find((x) => /最短経路|Kürzester Weg|Shortest path/.test((x.querySelector('h3.it-h') || {}).textContent || ''));
          document.querySelectorAll('[data-shot]').forEach((x) => x.removeAttribute('data-shot'));
          if (b) b.setAttribute('data-shot', '1');
          return { ans: b ? b.querySelector('.it-ans-v').textContent : null, msg: (p.querySelector('.it-msg') || {}).textContent || '' };
        });
        out[sz.tag + ' ' + name] = r;
        await shoot(name, '[data-shot="1"]');
        await page.evaluate(() => { while (document.querySelector('.panel.open')) { const b = document.querySelector('.panel.open .panel-bar .icon-btn'); if (!b) break; b.click(); } });
        await sleep(400);
      };
      await graph('A -> T 5\nA -> B 1\nB -> C -2\nC -> B 1', 'A', 'T', 'cycle');
      await graph('A -> C 0.0000009\nA -> B 0.0000001\nB -> C 0.0000001', 'A', 'C', 'small');
      if (sz.lang === 'de') await graph('from;to;weight\nA;B;-2,5\nB;C;3', 'A', 'C', 'csv');
    } else {
      await H.openTool('numrep');
      await H.mode('err');
      for (const [x, name] of [['1/0', 'div0'], ['(-1)^0.5', 'domain'], ['1 + 1 + 1/2 + 1/6 + 1/24', 'trunc']]) {
        const st = await H.set({ x, k: '4' });
        out[sz.tag + ' ' + name] = st.notes;
        await page.evaluate(() => { document.querySelectorAll('[data-shot]').forEach((y) => y.removeAttribute('data-shot')); const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const o = p.querySelector('.it-form:not([hidden]) .it-out'); if (o) o.setAttribute('data-shot', '1'); });
        await shoot(name, '[data-shot="1"]');
      }
      await H.set({ x: '(-1)^0.5', k: '4' });
      const btn = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-out button.it-abtn')).find((x) => /calculator|計算画面|Rechner/.test(x.textContent)); if (b) b.click(); return !!b; });
      await sleep(1500);
      out[sz.tag + ' to the calculator'] = { button: btn, panels: await page.evaluate(() => document.querySelectorAll('.panel.open').length), expr: await page.evaluate(() => document.getElementById('expr').value), preview: await page.evaluate(() => document.getElementById('preview').textContent) };
      if (btn) { const f = path.join(OUT, 'itn-calc-' + WHEN + '-' + sz.tag + '.png'); await page.screenshot({ path: f }); shots.push(path.basename(f)); }
    }
    out[sz.tag + ' wide'] = await page.evaluate(() => ({ W: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth }));
    out[sz.tag + ' shots'] = shots;
    await H.ctx.close();
  }
  out.errors = C.errors;
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exitCode = 2; });
