// (D-269) A box typed with the keys of its kind (qc-keys.js, QC.boxKeys) by real touches: type(page, text) empties the marked box and types the text, with the signs of the
// set, "abc" for the other letters, ▶ out of a pair of brackets and ⌫ for a space that is not in the text: the way of a person who knows the keys. What cannot be typed is thrown.
// → the number of taps, with the one on the box
const { sleep } = require('./lib-invariants.js');
exports.mark = (page, sel, n) => page.evaluate(([sel, n]) => { for (const x of document.querySelectorAll('[data-kb]')) delete x.dataset.kb; const l = Array.from(document.querySelectorAll('.panel.open:not([inert]) ' + sel)).filter((x) => x.getClientRects().length), b = l[n || 0]; if (!b) return null; b.dataset.kb = '1'; b.scrollIntoView({ block: 'center' }); return { set: b.dataset.bk || '', many: b.tagName === 'TEXTAREA', value: b.value }; }, [sel, n]);
const state = exports.state = (page) => page.evaluate(() => { const b = document.querySelector('[data-kb]'); return { v: b.value, c: b.selectionStart, on: document.activeElement === b }; });
exports.tapBox = async (page) => { const q = await page.evaluate(() => { const r = document.querySelector('[data-kb]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + Math.min(r.height / 2, 20)]; }); await page.touchscreen.tap(q[0], q[1]); await sleep(650); };
// a key by its sign (data-t), its words or its page: tapped in its middle, where it must be the thing that is touched
exports.key = async (page, label) => {
  const q = await page.evaluate((label) => {
    const k = Array.from(document.querySelectorAll('.fieldpad:not([hidden]) :is(.grid .key, .bk-quick .key, .fp-more .key, .ptab, .tb-toggle, .kbar-sw)')).find((x) => x.offsetParent && (x.dataset.t === label || x.dataset.page === label || (label === '⌨' && x.matches('.tb-toggle, .kbar-sw'))));
    if (!k) return null;
    k.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const r = k.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t = document.elementFromPoint(x, y);
    return t && (t === k || k.contains(t)) ? [x, y] : null;
  }, label);
  if (!q) return false;
  await sleep(30);
  await page.touchscreen.tap(q[0], q[1]);
  return true;
};
exports.type = async (page, text) => {
  let taps = 1;
  await exports.tapBox(page);
  await page.evaluate(() => { const b = document.querySelector('[data-kb]'); b.value = ''; b.dispatchEvent(new Event('input', { bubbles: true })); });
  const set = await page.evaluate(() => { const b = document.querySelector('[data-kb]'), K = window.QC.boxKeys; return K.signs(b).map((t) => [t, K.types(t, b)]); });
  const at = await page.evaluate(() => { const b = document.querySelector('.fieldpad .ptab.on[data-page="abc"]'), c = document.querySelector('.fieldpad .bk-abc [aria-pressed]'); return [b && b.offsetParent ? 'abc' : 'set', !!c && c.getAttribute('aria-pressed') === 'true']; });
  let on = at[0], caps = at[1];
  const tap = async (k) => { if (!await exports.key(page, k)) throw new Error('no key ' + JSON.stringify(k)); taps++; await sleep(20); };
  const go = async (p) => { if (on !== p) { await tap(p); on = p; } };
  for (let i = 0; i < text.length * 4 + 40; i++) {
    const s = await state(page), left = s.v.slice(0, s.c), right = s.v.slice(s.c);
    if (!text.startsWith(left)) { if (/ $/.test(left) && text.startsWith(left.slice(0, -1))) { await tap('⌫'); continue; } throw new Error('typed ' + JSON.stringify(left) + ' for ' + JSON.stringify(text)); }
    const rest = text.slice(left.length), c = Array.from(rest)[0];
    if (!rest) { if (right) throw new Error('left over ' + JSON.stringify(right)); return taps; }
    if (right && right[0] === c && /[)\]}]/.test(c)) { await tap('▶'); continue; }
    // the longest sign of the set that goes on with the text; of a pair its first half
    const fits = set.map(([t, x]) => { const y = /[([{][)\]}]$/.test(x) ? x.slice(0, -1) : x, z = [y, y.replace(/^ /, ''), y.replace(/ $/, ''), y.trim()].find((q) => q && rest.startsWith(q)); return [t, z && t !== '␣' ? z.length : 0]; }).filter((q) => q[1] > 0).sort((a, b) => b[1] - a[1]);
    if (fits.length) { await go('set'); await tap(fits[0][0]); } else if (/\d/.test(c)) { await go('set'); await tap(c); } else if (c === '\n') await tap('⏎'); else if (c === ' ') await tap('␣');
    else if (/[A-Za-z]/.test(c)) { await go('abc'); if (/[A-Z]/.test(c) !== caps) { await tap('⇧'); caps = !caps; } await tap(c); } else throw new Error('no key for ' + JSON.stringify(c));
  }
  throw new Error('not typed: ' + text);
};
