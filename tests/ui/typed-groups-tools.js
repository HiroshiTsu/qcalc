// QCalc 2.3.1 (fix/more-4b-231): the fields of every row of Tools that is not of IT (typed-groups.js has those), with a number typed with the sign between thousands (1,200; German 1.200), with a
// space there (1 200) and without (1200). What the panel shows is the same, or the field says a word. A list for the eye, not a test.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/typed-groups-tools.js [en|de]        TOOLS=loan,split: only these;  NUM=12000: another number (two digits first)
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', LANG = process.argv.slice(2).find((x) => /^[a-z]{2}$/.test(x)) || 'en', G = LANG === 'de' ? '.' : ',', NUM = process.env.NUM || '1200';
(async () => {
  const browser = await chromium.launch(), C = counter(); let asked = 0, same = 0, refused = 0, diff = 0;
  const { page } = await open(browser, BASE, C, { pro: true, w: 700, h: 1800, lang: LANG, locale: LANG === 'de' ? 'de-DE' : 'en-US', settings: { auto_rates: false } });
  await page.evaluate(() => {
    const top = () => Array.from(document.querySelectorAll('.panel.open')).pop(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const W = window.__g = {
      top, wait, back: async () => { for (let i = 0; i < 12; i++) if (!window.qalcBack()) break; await wait(150); },
      ids: async () => { await W.back(); window.qalcOpen('tools'); await wait(500); return [...new Set(Array.from(top().querySelectorAll('.tool-row[data-tool]'), (r) => r.dataset.tool))]; },
      go: async (id) => { await W.back(); window.qalcOpen('tools'); await wait(400); top().querySelector('.tool-row[data-tool="' + id + '"]').click(); await wait(900); const p = top(); if (!p || p.querySelector('.tool-row[data-tool]')) return null;
        const b = Array.from(p.querySelectorAll('button')).find((x) => x.offsetParent && /example|Beispiel/i.test(x.textContent)); if (b && !b.closest('.it-ex')) { b.click(); await wait(500); }
        W.f = Array.from(p.querySelectorAll('input:not([type=range]):not([type=checkbox]):not([type=file]):not([type=radio]):not([type=color]):not([type=date]):not([type=time]):not([type=search]):not([type=number]), textarea')).filter((x) => x.offsetParent && !x.readOnly);
        return W.f.map((x) => [x.getAttribute('aria-label') || (x.closest('label, .geo-field, .form-row') || { textContent: x.placeholder || '' }).textContent.trim().slice(0, 40), x.value]); },
      put: (i, t) => { const e = W.f[i]; e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); },
      read: async () => { let was = null, same = 0; for (let k = 0; k < 80 && same < 5; k++) { await wait(60); const p = top(), t = p ? Array.from(p.children).map((e) => e.innerText).join('\n').replace(/\s+/g, ' ') : ''; if (t === was && !/Calculating|Berechne/.test(t)) same++; else same = 0; was = t; } return was; },
      msg: () => Array.from(top().querySelectorAll('.geo-msg, .form-msg, .err, .msg, [role=alert]')).filter((x) => x.offsetParent).map((x) => x.textContent.trim()).filter(Boolean).join(' ')
    };
  });
  const ids = process.env.TOOLS ? process.env.TOOLS.split(',') : await page.evaluate(() => window.__g.ids());
  const plain = (t) => t.replace(/(\d)[,.\u202f\u00a0 ](?=\d{3}(?!\d))/g, '$1'), part = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return [a, b].map((t) => t.slice(Math.max(0, i - 30), i + 60)).join('\n        '); };
  for (const id of ids) {
    try {
      const F = await page.evaluate((id) => window.__g.go(id), id); if (!F || /^it-/.test(id) || (await page.evaluate(() => !!window.__g.top().querySelector('.it-form')))) continue;
      const put = async (i, t) => { await page.evaluate(([i, t]) => window.__g.put(i, t), [i, t]); return [await page.evaluate(() => window.__g.read()), await page.evaluate(() => window.__g.msg())]; };
      const base = F.map(([, v], i) => v || String(3 + 2 * i)), empty = F.map(([, v]) => !v); let n0 = asked;
      for (let i = 0; i < F.length; i++) if (empty[i]) await put(i, base[i]);
      for (let i = 0; i < F.length; i++) {
        const x = /(?<![\d.,\p{L}_])\d+(?:[.,]\d+)?(?![\d.,\p{L}_])/u.exec(base[i]); if (!x) continue;
        const w = (t) => base[i].slice(0, x.index) + t + base[i].slice(x.index + x[0].length), k = NUM.length - 3;
        const [a, ma] = await put(i, w(NUM));
        for (const g of [G, ' ']) {
          const t = w(NUM.slice(0, k) + g + NUM.slice(k)), [b, mb] = await put(i, t); asked++;
          if (plain(a) === plain(b)) same++; else if (mb && mb !== ma) refused++;
          else { diff++; console.log('DIFF ' + id + ' [' + F[i][0] + '] ' + JSON.stringify(t).slice(0, 80) + '\n        ' + part(plain(a), plain(b)) + (mb ? '\n        msg ' + mb.slice(0, 120) : '')); }
        }
        await put(i, base[i]);
      }
      console.log(id + ' fields ' + F.length + ' asked ' + (asked - n0));
    } catch (e) { console.log('STOPPED ' + id + ' ' + String(e).slice(0, 160)); }
  }
  console.log(JSON.stringify({ lang: LANG, num: NUM, asked, same, refused, diff, errors: C.errors.slice(0, 3) })); await browser.close();
})();
