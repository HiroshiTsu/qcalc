// (2.6.0, D-274) The boxes of the screens and what their keys type, by real touches (test-fieldkinds260.js; not a test by itself).
const { sleep } = require('./lib-invariants.js');
// the boxes in sight of what is open on top, each marked with its place: [{ i, name, bk, fk, type, value, ph, many, it }]
exports.boxes = (page) => page.evaluate(() => {
  const open = Array.from(document.querySelectorAll('.panel.open')), top = document.querySelector('#sheet.open') || open[open.length - 1];
  for (const x of document.querySelectorAll('[data-fd]')) delete x.dataset.fd;
  return Array.from((top || document.createElement('i')).querySelectorAll('input, textarea')).filter((x) => x.offsetParent && x.checkVisibility({ contentVisibilityAuto: true }) && !x.disabled && !x.readOnly && !/^(?:checkbox|radio|range|color|file|button|submit|date|time|month)$/.test(x.type)).map((x, i) => {
    x.dataset.fd = String(i);
    return { i, name: (x.getAttribute('aria-label') || x.placeholder || x.id || x.className).slice(0, 50), bk: x.dataset.bk || '', known: !!(window.QC.kinds && window.QC.kinds.is(x.dataset.bk)), fk: x.dataset.fk, type: x.type, value: x.value, ph: x.placeholder || '', many: x.tagName === 'TEXTAREA', it: x.matches('.it-in, .it-form *'), own: x.inputMode === 'none' && !x.dataset.bk && x.dataset.fk === undefined };
  });
});
const state = (page, i) => page.evaluate((i) => { const b = document.querySelector('[data-fd="' + i + '"]'); return b && { v: b.value, c: b.selectionStart, on: document.activeElement === b }; }, i);
exports.enter = async (page, i) => {
  await sleep(300); // (the keys of the box before go away)
  await page.evaluate((i) => { document.querySelector('[data-fd="' + i + '"]').scrollIntoView({ block: 'center' }); }, i);
  await sleep(150);
  const q = await page.evaluate((i) => { const r = document.querySelector('[data-fd="' + i + '"]').getBoundingClientRect(); return [r.x + Math.min(r.width / 2, 60), r.y + Math.min(r.height / 2, 20)]; }, i);
  await page.touchscreen.tap(q[0], q[1]); await sleep(600);
};
// the keys in sight, without another page or keyboard: their words
exports.keys = (page) => page.evaluate(() => Array.from(document.querySelectorAll('.fieldpad:not([hidden]) :is(.grid .key, .bk-quick .key, .fp-row .key)')).filter((x) => x.offsetParent).map((x) => (x.dataset.t || (x.firstChild ? x.firstChild.textContent : '')).trim()));
const tapKey = async (page, label) => {
  const q = await page.evaluate((label) => {
    const k = Array.from(document.querySelectorAll('.fieldpad:not([hidden]) :is(.grid .key, .bk-quick .key, .fp-row .key)')).find((x) => x.offsetParent && (x.dataset.t || (x.firstChild ? x.firstChild.textContent : '')).trim() === label); // text-ok: a key by its sign, the same in every language
    if (!k) return null;
    k.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const r = k.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t = document.elementFromPoint(x, y);
    return t && (t === k || k.contains(t)) ? [x, y] : [-1, (t && (t.className || t.tagName)) + ''];
  }, label);
  if (!q || q[0] === -1) throw new Error('key ' + label + (q ? ' is under ' + q[1] : ' not there'));
  await page.touchscreen.tap(q[0], q[1]); await sleep(45);
};
exports.tapKey = tapKey;
const same = (t) => t.replace(/\|([^|]*)\|/g, 'abs($1)').replace(/\blog\(/g, 'log10(').replace(/(\d)e(?=[-−+]?(?:\d|$))/g, '$1E').replace(/²/g, '^2').replace(/[×·]/g, '*').replace(/[÷]/g, '/').replace(/[−–]/g, '-').replace(/\bpi\b/g, 'π').replace(/≦/g, '≤').replace(/≧/g, '≥');
// types text into box i, which is emptied first; → the taps, with the one on the box
exports.type = async (page, i, text) => {
  await exports.enter(page, i);
  await page.evaluate((i) => { const b = document.querySelector('[data-fd="' + i + '"]'); b.value = ''; b.dispatchEvent(new InputEvent('input', { bubbles: true })); }, i);
  const fk = await page.evaluate((i) => document.querySelector('[data-fd="' + i + '"]').dataset.fk !== undefined, i), norm = (t) => (fk ? same(t).replace(/ /g, '') : same(t)); // (the calculator reads sin(x) cos(y) and sin(x)cos(y) as one)
  let taps = 1; const goal = norm(text);
  await sleep(200);
  for (let n = 0; n < text.length * 3 + 10; n++) {
    const s = await state(page, i);
    if (!s || !s.on) throw new Error('the box lost the focus');
    const left = norm(s.v.slice(0, s.c)), right = norm(s.v.slice(s.c)), rest = goal.slice(left.length);
    if (!goal.startsWith(left)) throw new Error('typed ' + JSON.stringify(left));
    if (!rest && !right) return taps;
    if (!rest) throw new Error('left over ' + JSON.stringify(right));
    if (right && right[0] === rest[0] && /[)\]}]/.test(rest[0])) { await tapKey(page, '▶'); taps++; continue; }
    const all = await exports.keys(page), fits = all.map((k) => {
      const t = { '␣': ' ', '⏎': '\n', 'xʸ': '^', '( )': '(', '()': '(', '|x|': 'abs(', log: 'log10', '×10ⁿ': 'E', e: /\d$/.test(left) && rest[0] === 'E' ? 'E' : 'e' }[k] || norm(k), z = [t].concat(/^\d+$|^\s$/.test(t) ? [] : [' ' + t, t + ' ', ' ' + t + ' ']).filter((q) => rest.startsWith(q) && t && !/^(?:AC|⌫|◀|▶|abc)$/.test(k)).sort((a, b) => b.length - a.length)[0];
      return [k, z ? z.length : 0];
    }).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
    if (!fits.length) throw new Error('no key for ' + JSON.stringify(rest.slice(0, 6)));
    await tapKey(page, fits[0][0]); taps++;
    for (let w = 0; w < 80; w++) { const q = await state(page, i); if (!q || q.v !== s.v || q.c !== s.c) break; await sleep(50); }
  }
  throw new Error('not typed');
};
