// The screens for the pictures of the store (12-26): the app of 2.3.0 (730dbd4f) itself on the test server, in the language and the number format of each country.
// Three times the pixels of the page (the pictures of 12-25 were taken at one and enlarged: soft). The answers are kept in answers/<listing>.json.
// Usage: QCALC=<tree of 730dbd4f> node shoot.cjs <url of the test server> <raw dir> <listing,…> [scene,…] [phone|t7|t10]
const fs = require('node:fs'), path = require('node:path'), { chromium } = require('playwright');
const lib = require(path.join(process.env.QCALC || '/home/claude/r230', 'tests/ui/lib-review210.js')), { V } = require('./texts.cjs'), sleep = lib.sleep;
const [BASE, RAW, LIST, SC, DEV = 'phone'] = process.argv.slice(2), C = lib.counter('ST');
const [W, H0, DPR] = { phone: [393, 770, 3], t7: [600, 800, 2], t10: [800, 1080, 2] }[DEV];
const TALL = { work: 872, steps: 1300, school: 850, history: 650, g2: 620, g3: 620, units: 830, it: 640, cards: 1000 }; // (px of the page: what the screen has to show whole)
const blur = (H) => H.page.evaluate(() => { document.activeElement && document.activeElement.blur(); });
const lines = (H) => H.page.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x.offsetHeight).map((x) => x.innerText.replace(/\s+/g, ' ').trim()).concat(document.querySelector('.entry').innerText.replace(/\s+/g, ' ').trim()));
const calc = async (H, l) => { for (const e of l) { const r = await H.calc(e); if (!r.added) throw new Error('not worked out: ' + e + ' ' + r.msg); } await blur(H); await sleep(500); return lines(H); };
const top = (H, sel, off) => H.page.evaluate(([sel, off]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(P.querySelectorAll('.panel-body')).pop(), e = P.querySelector(sel); b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - off; }, [sel, off]);
const graph = async (H) => { await H.page.evaluate(() => document.querySelector('#drawer button[data-menu="plot"]').click()); await sleep(1500); };
const canvasBox = (H, i) => H.page.evaluate((i) => { const m = document.querySelectorAll('.panel.open .plot-mode')[i], cv = Array.from(m.querySelectorAll('canvas')).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0], b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop += cv.getBoundingClientRect().top - b.getBoundingClientRect().top - 10; const r = cv.parentElement.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }, i);
// each scene: what is done, and what it answers (kept); { box }: the part of the screen that is cut out, in px of the page
const SCENES = {
  all: async (H, v) => ({ said: await calc(H, ['1200 + ' + v.vat, '#1 × 12', v.unit, 'sin(30)']) }),
  work: async (H) => { await graph(H);
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), g = Array.from(P.querySelectorAll('.graph-cards')).filter((x) => x.offsetParent)[0]; g.querySelectorAll('.samples')[0].children[1].click(); }); await sleep(5000); await top(H, '.plot-mode textarea', 8); await sleep(800);
    return { said: await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .lesson-info, .panel.open .lesson-note')).filter((x) => x.offsetParent).map((x) => x.textContent.trim())) }; },
  school: async (H) => ({ said: await calc(H, ['√8 + √18', '1/3 + 1/4', 'sin(30)']), box: await H.page.evaluate(() => { const h = document.querySelectorAll('#history > .h-item'), t = h[0].getBoundingClientRect().top, b = h[1].getBoundingClientRect().bottom; return [0, t - 6, innerWidth, b - t + 8]; }) }),
  // the steps of a quadratic equation, all the lines shown (the words of the buttons are read by their places: Steps, then Show all)
  steps: async (H) => { const said = await calc(H, ['x^2 − 5x + 6 = 0']); await H.page.evaluate(() => { const c = Array.from(document.querySelectorAll('.step-chip')).filter((x) => x.offsetParent)[0]; c.click(); }); await sleep(2500);
    await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet button')); b[b.length - 4].click(); }); await sleep(2500);
    said.push(await H.page.evaluate(() => document.querySelector('#sheet').innerText.replace(/\s+/g, ' ').slice(0, 700))); // (from the top of the sheet to the line that says each line was checked with the engine)
    return { said, box: await H.page.evaluate(() => { const S = document.querySelector('#sheet'), T = S.getBoundingClientRect().top, d = Array.from(S.querySelectorAll('*')).find((x) => getComputedStyle(x).borderTopStyle === 'dashed'); return [0, T, innerWidth, d.getBoundingClientRect().top - T - 2]; }) }; },
  easy: async (H, v) => { await lib.keyMode(H.page, 'easy'); await sleep(900); return { said: await calc(H, v.easy) }; },
  history: async (H, v) => { const said = await calc(H, ['1500 × 3', '450 × 10', '1200 × 5', '#1 + #2 + #3', '#4 + ' + v.vat, '#5 / 3']); await H.page.evaluate(() => document.getElementById('kb-fold').click()); await sleep(1200); return { said }; },
  g2: async (H) => { await graph(H); const m = H.page.locator('.panel.open .plot-mode').nth(0);
    await m.locator('textarea').fill('√(x)'); await m.locator('.plot-form .plot-range input').nth(0).fill('-0.5'.replace('.', H.dec)); await m.locator('.plot-form .plot-range input').nth(1).fill('2.5'.replace('.', H.dec)); await m.locator('.plot-form .btn.primary').click(); await sleep(2500);
    await m.locator('.area-toggles .area-toggle:not(.rev-toggle)').click(); await sleep(600);
    const ab = m.locator('.area-box').nth(1); await ab.locator('input[placeholder="a"]').fill('0'); await ab.locator('input[placeholder="b"]').fill('2'); await ab.locator('input[placeholder="b"]').press('Enter'); await sleep(4000);
    return { box: await canvasBox(H, 0) }; },
  g3: async (H) => { await graph(H); // (its x and y are angles: radians)
    await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => /^3D/.test(b.textContent.trim())).click()); await sleep(1500);
    const m = H.page.locator('.panel.open .plot-mode').nth(1); await m.locator('textarea').fill('sin(x) × cos(y)'); const r = m.locator('.plot-range input'), n = await r.count(), vals = ['-π', 'π', '-π', 'π']; for (let i = 0; i < Math.min(n, 4); i++) await r.nth(i).fill(vals[i]);
    await m.locator('.btn.primary').first().click(); await sleep(6500); await canvasBox(H, 1); await sleep(1500);
    await H.page.evaluate(() => { const t = document.querySelector('.tech-badge'); if (t) t.hidden = true, t.style.display = 'none'; }); // (the name of the graphics of this computer, not a telephone's; the app leaves it out of the pictures it shares too)
    return { box: await canvasBox(H, 1) }; },
  units: async (H, v) => { const said = await calc(H, [`100 ${v.cur[0]} to ${v.cur[1]}`, '60 mph to km/h', v.area || '77 °F to °C']); await lib.keyMode(H.page, 'conv'); await sleep(1500);
    said.push(await H.page.evaluate(async (c) => { const w = (m) => new Promise((r) => setTimeout(r, m)), P = document.getElementById('convpane'), s = P.querySelectorAll('.cp-row select'), i = P.querySelectorAll('.cp-row input');
      for (const k of [0, 1]) { s[k].value = c[k + 1]; s[k].dispatchEvent(new Event('change', { bubbles: true })); await w(500); }
      i[0].value = c[0]; i[0].dispatchEvent(new InputEvent('input', { bubbles: true })); await w(2500); i[0].blur(); getSelection().removeAllRanges(); return Array.from(i, (x, k) => x.value + ' ' + s[k].selectedOptions[0].textContent.replace(/\s+/g, ' ')).join(' = ') + P.querySelector('.geo-msg').textContent; }, v.conv || ['27', 'in', 'cm_c'])); await sleep(600); return { said }; },
  it: async (H) => { await H.page.evaluate(() => window.QalcLearn.it('circuit')); await sleep(2000); await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), c = p.querySelector('.it-modes [data-k="circuit"]'); if (c) c.click(); }); await sleep(3000); await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), a = Array.from(p.querySelectorAll('svg')).filter((x) => x.getBoundingClientRect().width > 150)[0]; b.scrollTop += a.getBoundingClientRect().top - b.getBoundingClientRect().top + 2; }); await sleep(800);
    return { said: await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-ans')).filter((x) => x.offsetParent).map((x) => x.textContent.trim().slice(0, 200))) }; },
};
// the three calculations of the big picture, each cut out of the history: the expression and its answer, eight times the pixels
const cards = async (H, v) => { const out = []; for (const e of ['1200 + ' + v.vat, 'sin(30)', v.card || v.unit]) await H.calc(e); await H.calc('1'); await blur(H); await sleep(700);
  // (from the first letter seen to the last: the words for a screen reader and the room left of the answer are not in it)
  for (let i = 0; i < 3; i++) out.push(await H.page.evaluate((i) => { const h = document.querySelectorAll('#history > .h-item')[i], p = [];
    for (const x of h.querySelectorAll('.h-expr, .h-res')) { const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, e = n.parentElement, g = document.createRange(); g.selectNodeContents(n); const q = g.getBoundingClientRect(), s = getComputedStyle(e); if (n.data.trim() && q.width > 2 && q.height > 4 && !e.closest('.sr, .sr-only, .katex-mathml, [hidden]') && s.clipPath === 'none' && +s.opacity > 0 && q.height < 60) p.push(q); } for (const l of x.querySelectorAll('.frac-line')) p.push(l.getBoundingClientRect()); }
    const l = Math.min(...p.map((q) => q.left)) - 1, rr = Math.max(...p.map((q) => q.right)) + 1, t = Math.min(...p.map((q) => q.top)), b = Math.max(...p.map((q) => q.bottom)); return { box: [l, t, rr - l, b - t], said: h.innerText.replace(/\s+/g, ' ').trim() }; }, i));
  return { boxes: out.map((x) => x.box), said: out.map((x) => x.said) }; };
(async () => {
  const b = await chromium.launch(), nc = b.newContext.bind(b); let dpr = DPR, DAY = ''; b.newContext = async (o) => { const c = await nc(Object.assign({}, o, { deviceScaleFactor: dpr }));
    // (the rates that come with 2.3.0 are those of 2026-09-27, and here there is no network to bring newer ones: the clock of the page stands on the day after, so that the rate shown is that day's, as the app says it)
    if (DAY) await c.clock.setSystemTime(new Date(DAY)); return c; };
  for (const id of LIST.split(',')) {
    const v = V[id], dir = path.join(RAW, DEV, id), af = path.join(__dirname, 'answers', id + '.json'); fs.mkdirSync(dir, { recursive: true }); fs.mkdirSync(path.dirname(af), { recursive: true });
    const all = fs.existsSync(af) ? JSON.parse(fs.readFileSync(af, 'utf8')) : {}, bf = path.join(dir, 'boxes.json'), boxes = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, 'utf8')) : {};
    for (const k of (SC && SC !== '-' ? SC.split(',') : Object.keys(SCENES).concat(DEV === 'phone' ? ['cards'] : []))) {
      dpr = k === 'cards' ? 6 : DPR; DAY = k === 'units' ? '2026-09-28T03:00:00Z' : '';
      const H = await lib.open(b, BASE, C, { w: W, h: DEV === 'phone' && TALL[k] || H0, lang: v.lang, locale: v.locale, tz: v.tz, numfmt: 'auto', store: { settings: { angle: k === 'g3' ? 'rad' : 'deg', numfmt: 'auto', auto_rates: false } } });
      H.dec = (1.5).toLocaleString(v.locale).includes(',') ? ',' : '.';
      let r = {}; try { r = await (k === 'cards' ? cards : SCENES[k])(H, v) || {}; } catch (e) { console.log(id, k, 'ERROR', e.message.split('\n')[0]); }
      await sleep(400); await H.page.screenshot({ path: path.join(dir, k + '.png') }); if (r.box) boxes[k] = r.box; if (r.boxes) boxes[k] = r.boxes; if (r.said) all[DEV + ' ' + k] = r.said;
      console.log(id, k, JSON.stringify(r.said || r.box || '').slice(0, 600)); await H.ctx.close();
    }
    fs.writeFileSync(af, JSON.stringify(all, null, 1)); fs.writeFileSync(bf, JSON.stringify(boxes));
  }
  await b.close(); if (C.errors && C.errors.length) console.log('PAGE ERRORS', C.errors.slice(0, 3));
})().catch((e) => { console.error(e); process.exit(1); });
