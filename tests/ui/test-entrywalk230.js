// QCalc 2.3.0 (stage/2.3.0-d): test-entrywalk221 (NG-150) on the screens of 2.3.0. The walk also goes from Simple to Functions to Convert and back at any step, "Paste" is
// offered, and in Convert the texts go into its box and the kinds change. After each step (seeded, so that a walk can be done again):
//   WN01 the field (in Convert the box that the keys type into) is in sight: 18 px of it at least, inside its area and the screen
//   WN02 the area of the expression is cut only while the keys would else go off the screen
//   WN03 the keys are on the screen, or the area is already as low as it gets (Convert: the history is)
//   WN04 every screen was walked: Simple, Functions, Convert, "Paste" offered
//   WN-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-entrywalk230.js [url] [--seeds 1-6] [--steps 60]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const BASE = process.env.BASE || (argv[0] && !argv[0].startsWith('--') ? argv[0] : 'http://127.0.0.1:8877/');
const [FROM, TO] = opt('seeds', '1-6').split('-').map(Number), STEPS = Number(opt('steps', 60));
let s = 1;
const rnd = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s >> 8) % n; }, pick = (a) => a[rnd(a.length)];
const SIZES = [[411, 926], [411, 609], [411, 520], [411, 470], [411, 430], [360, 740], [360, 420], [320, 640], [320, 400], [926, 411], [740, 360], [640, 320], [800, 1100], [411, 926]];
const TEXTS = ['', '85', '(85)/(56)', 'x+1/sqrt(2)', '1/(1/(1/(1/(2+3))))', '[1, 2; 3, 4]*[5, 6; 7, 8]', '123456789+987654321*sqrt(2)-sin(45)+log(100)/ln(5)+integrate(x^2;0;5)+2^10^2', '5+', '1/0', 'E', 'si', '3 km to mi', '2^100000', 'integrate(sin(x)/x;0;1)', '#1+#2', '10!'];
const C = counter('WN'), bad = { sight: [], cut: [], keys: [] };
let steps = 0; const seen = { easy: 0, func: 0, conv: 0, paste: 0 };
async function walk(browser, SEED) {
  s = SEED * 7919 + 13;
  const st = [{ natural: true }, { natural: false }, { natural: true, textbook: true }][SEED % 3], big = [{}, { text_size: 'xlarge' }, { text_size: 'small' }][(SEED >> 1) % 3];
  const H = await open(browser, BASE, C, { w: 411, h: 926, lang: SEED % 2 ? 'ja' : 'de', pro: true, settings: Object.assign({ prog_keys: true, precision: SEED % 5 === 0 ? 200000 : 15, approx: SEED % 5 === 0 ? 'exact' : 'auto' }, st, big), store: { tbopen: SEED % 4 > 0, keymode: SEED % 2 ? 'easy' : 'func' } });
  const page = H.page; let trail = [];
  const look = () => page.evaluate(() => {
    const pane = document.getElementById('convpane'), conv = !!pane && !!pane.offsetParent;
    const e = conv ? pane : document.querySelector('.entry'), k = document.getElementById('keypad'), a = e.getBoundingClientRect(), kb = k.getBoundingClientRect();
    const ex = conv ? pane.querySelector('.cp-row .on input, .cp-row.on input') || pane.querySelector('.cp-row input') : document.getElementById('expr'), mv = document.getElementById('mathview'), ml = document.getElementById('mlfield');
    if (!e.offsetParent && getComputedStyle(e).display === 'none' || document.querySelector('.panel.open, #sheet.open')) return { off: true };
    const one = (x) => { if (!x || !x.offsetParent) return 0; const b = x.getBoundingClientRect(); if (b.height <= 2) return 0; return Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0); };
    const sight = Math.round(Math.max(one(ml), one(ex), one(mv)));
    const capped = e.classList.contains('capped'), max = e.style.maxHeight; let need = null;
    if (capped) { const t = e.scrollTop; e.style.maxHeight = ''; need = Math.round(k.getBoundingClientRect().bottom - innerHeight); e.style.maxHeight = max; e.scrollTop = t; }
    const under = kb.top >= a.bottom - 1;
    return { conv, paste: !!document.querySelector('#clipbtn:not([hidden])'), easy: document.getElementById('mode-btn').dataset.mode === 'easy', hist: Math.round(document.getElementById('history').getBoundingClientRect().height), sight, capped, max, need, entry: [Math.round(a.top), Math.round(a.height)], keys: [Math.round(kb.top), Math.round(kb.bottom)], under, win: [innerWidth, innerHeight], cls: e.className, body: document.body.className, v: ex.value, editing: !!document.querySelector('.h-item.editing, .h-cell') };
  });
  try {
    for (let i = 0; i < STEPS; i++) {
      const act = pick(['size', 'size', 'size', 'text', 'text', 'key', 'key', '=', '=', 'AC', 'fold', 'kbd', 'tb', 'tab', 'line', 'scroll', 'back', 'mode', 'mode', 'paste', 'kind']);
      let what = act;
      if (act === 'size') { const [w, h] = pick(SIZES); what += ' ' + w + 'x' + h; await page.setViewportSize({ width: w, height: h }); }
      else if (act === 'text') { const t = pick(TEXTS); what += ' ' + t; await page.evaluate((t) => { const p = document.getElementById('convpane'), x = p && p.offsetParent ? p.querySelector('.cp-row input') : document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); }
      else if (act === 'key' || act === '=' || act === 'AC') { const k = act === 'key' ? pick(['7', '8', '(', ')', '+', '÷', '×', '√', 'π', '⌫', '.', '%']) : act; what = 'key ' + k; await page.evaluate((k) => { const b = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k); if (b && b.offsetParent) b.click(); }, k); } // text-ok: a key
      else if (act === 'fold') await page.evaluate(() => { const f = document.getElementById('kb-fold'), b = document.querySelector('#kb-bar button'); const x = f && f.offsetParent ? f : b; if (x) { const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 }; x.dispatchEvent(new PointerEvent('pointerdown', o)); x.dispatchEvent(new PointerEvent('pointerup', o)); x.click(); } });
      else if (act === 'kbd') await page.evaluate(() => { const b = document.getElementById('k-kbd'); if (b && b.offsetParent) b.click(); });
      else if (act === 'tb') await page.evaluate(() => { const x = document.getElementById('tb-toggle'); if (x && x.offsetParent) { const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 }; x.dispatchEvent(new PointerEvent('pointerdown', o)); x.dispatchEvent(new PointerEvent('pointerup', o)); x.click(); } });
      else if (act === 'tab') { const t = pick(['num', 'fn', 'calc', 'mat', 'prog', 'num']); what += ' ' + t; await page.evaluate((t) => { const b = document.getElementById('tab-' + t); if (b && b.offsetParent) b.click(); }, t); }
      else if (act === 'line') await page.evaluate((n) => { const r = document.querySelectorAll('#history .h-expr'); if (r.length) r[n % r.length].click(); }, rnd(50));
      else if (act === 'scroll') await page.evaluate((f) => { const h = document.getElementById('history'); h.scrollTop = f * h.scrollHeight / 4; }, rnd(5));
      else if (act === 'back') await page.evaluate(() => { try { window.qalcBack(); } catch (e) { } });
      else if (act === 'mode') { const m = pick(['easy', 'func', 'conv']); what += ' ' + m; await page.evaluate(async (m) => { const b = document.getElementById('mode-btn'); if (!b || !b.offsetParent || b.disabled) return; b.click(); await new Promise((r) => setTimeout(r, 60)); const q = document.querySelector('#sheet.open [data-key="mode-' + m + '"]'); if (q) q.click(); }, m); }
      else if (act === 'paste') await page.evaluate((t) => { window.__clip = { stamp: Date.now(), text: t }; window.qalcClip(); }, pick(['12.5', '(3+4)×12.5', '1/(1/(1/(2+3)))+sqrt(2)+integrate(x^2;0;5)']));
      else if (act === 'kind') await page.evaluate((n) => { const c = document.querySelectorAll('#convpane .geo-chip'); if (c.length && c[0].offsetParent) c[n % c.length].click(); }, rnd(50));
      trail.push(what); trail = trail.slice(-6);
      await sleep(act === '=' || act === 'text' ? 700 : 450);
      const m = await look(); if (m.off) { await page.evaluate(() => { for (let i = 0; i < 4 && document.querySelector('.panel.open, #sheet.open'); i++) window.qalcBack(); }); await sleep(300); continue; }
      steps++; seen[m.conv ? 'conv' : m.easy ? 'easy' : 'func']++; if (m.paste) seen.paste++;
      const at = () => [SEED, i, m, trail.join(' > ')];
      if (m.sight < 18) bad.sight.push(at());
      if (m.capped && m.need <= 0) bad.cut.push(at());
      if (m.under && m.keys[1] > m.win[1] + 1 && (m.conv ? m.hist > 13 : m.entry[1] > 65)) bad.keys.push(at());
    }
  } catch (e) { C.check('WN..', 'seed ' + SEED + ': ' + String(e && e.stack || e).slice(0, 400), false); }
  await H.ctx.close();
}
(async () => {
  const browser = await chromium.launch();
  for (let i = FROM; i <= (TO || FROM); i++) await walk(browser, i);
  const said = (l) => l.slice(0, 3).concat([l.length]), many = steps >= STEPS * ((TO || FROM) - FROM + 1) / 2;
  C.check('WN01', 'the expression in sight after every step (' + steps + ' looked at)', many && !bad.sight.length, said(bad.sight));
  C.check('WN02', 'its area cut only while the keys would go off the screen', many && !bad.cut.length, said(bad.cut));
  C.check('WN03', 'the keys on the screen, or the area as low as it gets', many && !bad.keys.length, said(bad.keys));
  C.check('WN04', 'every screen walked', Object.values(seen).every((n) => n > 5), seen);
  C.check('WN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
