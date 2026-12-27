// The examples of the texts, typed into the app of 2.3.1 (fd2531b7) as it is on a new phone of that country: answers.json. Run: node answers.cjs APP_TREE http://127.0.0.1:PORT/ [listing …]
const fs = require('fs'), path = require('path'), [tree, url, ...only] = process.argv.slice(2);
const { open } = require(path.join(tree, 'tests/ui/lib-review210.js')), { chromium } = require('playwright');
const all = JSON.parse(fs.readFileSync(path.join(__dirname, 'examples.json'))), out = path.join(__dirname, 'answers.json'), got = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out)) : {};
(async () => {
  const b = await chromium.launch();
  for (const [k, x] of Object.entries(all)) if (!only.length || only.includes(k)) {
    const C = { errors: [] }, H = await open(b, url, C, { fresh: true, locale: x.locale, tz: x.tz, w: 411, h: 891 }), p = H.page; got[k] = {};
    await p.waitForTimeout(1500); await p.keyboard.press('Escape');
    for (const t of x.typed) {
      await p.evaluate(() => { const c = [...document.querySelectorAll('#keypad .key')].find((e) => e.textContent.trim() === 'AC'); if (c) c.click(); }); await p.waitForTimeout(300);
      await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()); await p.keyboard.insertText(t); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(2000); await p.waitForFunction(() => !/s \((?:toca|tap|タップ)|計算中/.test(document.querySelector('.entry').innerText), null, { timeout: 60000 }); await p.waitForTimeout(600);
      got[k][t] = await p.evaluate(() => { const e = document.querySelector('.entry'), b = e.cloneNode(true); b.querySelectorAll('.katex-mathml, math, script, style').forEach((x) => x.remove()); const m = document.getElementById('msg'), pv = document.getElementById('preview'), all = [...document.querySelectorAll('button')].filter((x) => x.offsetParent && /^(?:pasos|steps|途中式|passo a passo|rechenweg|étapes|passaggi|langkah|풀이 과정|計算過程)/i.test(x.textContent.trim())); return { answer: ((document.querySelector('.entry .kept-res, #kept, .kept-answer') || pv || e).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160), entry: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 200), msg: m ? m.textContent.slice(0, 80) : '', steps: all.length > 0 }; });
      console.log(k, t, '=>', JSON.stringify(got[k][t]));
    }
    if (C.errors.length) console.log('page errors', C.errors); await H.ctx.close();
  }
  fs.writeFileSync(out, JSON.stringify(got, null, 1) + '\n'); await b.close();
})();
