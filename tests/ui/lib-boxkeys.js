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
// the same without touches, for all the boxes of the app: the keys that stand there are looked up (data-t) and do what they do when touched (QC.boxKeys).
// → { taps, abc: letters from the page abc, v: what stands in the box } or { bad: why }. loose: − or -, × or *, ≤ or <= and the spaces around signs are the same to it
exports.same = (t) => String(t).replace(/[−–]/g, '-').replace(/[×✕]/g, '*').replace(/÷/g, '/').replace(/[≤≦]/g, '<=').replace(/[≥≧]/g, '>=').replace(/＋/g, '+').replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/[ \t]*(<=|>=|->|[-+*/=<>^,;:|→()[\]{}≡])[ \t]*/g, '$1').replace(/[ \t]+/g, ' ').trim();
exports.fast = (page, text) => page.evaluate((text) => {
  const box = document.querySelector('[data-kb]'), K = window.QC.boxKeys, pad = document.querySelector('.fieldpad:not([hidden])');
  const same = (t) => t.replace(/[−–]/g, '-').replace(/[×✕]/g, '*').replace(/÷/g, '/').replace(/[≤≦]/g, '<=').replace(/[≥≧]/g, '>=').replace(/＋/g, '+').replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/²/g, '^2');
  const here = new Set(Array.from(pad.querySelectorAll(':is(.grid, .bk-quick) .key[data-t]')).filter((k) => k.offsetParent).map((k) => k.dataset.t)), letters = !pad.querySelector('.ptab[data-page="abc"]').closest('[hidden]');
  box.value = ''; box.setSelectionRange(0, 0);
  // (with a decimal comma: the figures of the examples, 0.5, as they are typed then, and ; between the numbers of a list)
  if (K.types(',', box) === ';') text = text.replace(/(?:(?<!\d),|,(?!\d)) ?/g, ';');
  if (K.types('.', box) === ',') text = text.replace(/(\d)\.(?=\d)/g, '$1,');
  const want = same(text), signs = Array.from(here).filter((t) => !/^(?:[⌫◀▶]|\d|次へ|Next|Done)$/.test(t)).map((t) => [t, same(K.types(t, box))]);
  let taps = 0, abc = 0;
  const put = (t) => K.put(box, box.selectionStart, box.selectionEnd, t, 0);
  for (let i = 0; i < want.length * 3 + 30; i++) {
    const c = box.selectionStart, left = same(box.value.slice(0, c)), right = box.value.slice(c);
    // (the spaces that a sign brings with it do not count)
    let n = 0, m = 0;
    while (m < left.length || n < want.length) { if (left[m] === want[n] && m < left.length) { m++; n++; } else if (left[m] === ' ') m++; else if (want[n] === ' ' && m < left.length) n++; else break; }
    if (m < left.length) return { bad: 'typed ' + JSON.stringify(left) + ' for ' + JSON.stringify(text.slice(0, 60)) };
    let rest = want.slice(n);
    if (!rest.trim()) return right.trim() ? { bad: 'left over ' + right } : { taps, abc, v: box.value };
    if (/ $/.test(left) || !left) rest = rest.replace(/^ +/, '');
    if (right && rest.replace(/^ +/, '')[0] === right[0] && /[)\]}>]/.test(right[0])) { K.go(box, 1); taps++; continue; }
    if (rest[0] === ' ' && !here.has('␣') && (/^ +[-+*/=]/.test(rest) || (/^ +\d/.test(rest) && /[a-zA-Z%]$/.test(left)) || /[-+*/=,;]$/.test(left))) rest = rest.replace(/^ +/, ''); // (no space on these keys, and none is needed there)
    const fits = signs.map(([t, x]) => { const y = /(?:[([{][)\]}]|<>)$/.test(x) ? x.slice(0, -1) : x, z = [y, y.replace(/^ +| +$/g, ''), t === '␣' ? ' ' : ''].find((q) => q && (rest.startsWith(q) || (x[0] === ' ' && rest.replace(/^ +/, '').startsWith(q) && q !== ' '))); return [t, z ? z.replace(/^ +| +$/g, '').length || 0.5 : 0]; }).filter((q) => q[1] > 0).sort((a, b) => b[1] - a[1]);
    const d = rest[0];
    if (fits.length && !(fits[0][1] < 1 && d !== ' ')) { K.type(box, fits[0][0]); taps++; continue; }
    if (/\d/.test(d) && here.has(d)) { K.type(box, d); taps++; continue; }
    if (d === '\n' && here.has('⏎')) { put('\n'); taps++; continue; }
    if (/[A-Za-z]/.test(d) && letters) { put(d); taps++; abc++; continue; }
    return { bad: 'no key for ' + JSON.stringify(d) + ' in ' + JSON.stringify(text.slice(0, 60)) + (letters ? '' : ', no letters') };
  }
  return { bad: 'not typed: ' + text.slice(0, 60) };
}, text);
// what is wrong with the keys on the screen now: no answer in sight, the box under the keys, a key less than 48 px to touch, out of the screen or cut (run in the page)
exports.look = () => { const pad = document.querySelector('.fieldpad:not([hidden])'), box = document.activeElement.getBoundingClientRect(), top = pad.getBoundingClientRect().top, out = [], a = Array.from(document.querySelectorAll('.panel.open .it-ans, .fp-ans')).find((x) => { if (!x.offsetParent) return false; const r = x.getBoundingClientRect(); return x.closest('.fieldpad') ? true : r.top >= 0 && r.top + 20 <= top; });
    if (!a) out.push('no answer'); if (box.bottom > top + 1 && box.height < top) out.push('box under the keys ' + Math.round(box.bottom - top)); if (box.bottom < 20) out.push('box away');
    for (const k of pad.querySelectorAll(':is(.grid, .bk-quick) .key, .pages-row .tb-toggle, .pages-row .kb-fold')) { const r = k.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, hit = (dx, dy) => { const t = document.elementFromPoint(x + dx, y + dy); return t === k || k.contains(t); }; const grow = (dx, dy) => { let i = 0; while (i < 60 && hit(dx * (i + 1), dy * (i + 1))) i++; return i; };
      const w = grow(1, 0) + grow(-1, 0) + 1, h = grow(0, 1) + grow(0, -1) + 1; if (w < 47 || h < 47) out.push(k.textContent + ' ' + w + 'x' + h); if (r.right > innerWidth || r.bottom > innerHeight + 0.5) out.push(k.textContent + ' out'); const g = document.createRange(); g.selectNodeContents(k); if (g.getBoundingClientRect().width > r.width) out.push(k.textContent + ' cut'); }
    for (const t of pad.querySelectorAll('.ptab-t')) if (t.offsetParent && t.scrollWidth > t.clientWidth + 1) out.push('tab ' + t.textContent);
    return out; };
