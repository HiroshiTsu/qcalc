// Real taps on the keys of the calculator, and what the field and its steps are (test-steps240.js, test-editline240.js; not a test by itself).
const { sleep } = require('./lib-invariants.js');
module.exports = (H) => {
  const p = H.page;
  const place = (t) => p.evaluate((t) => { const k = Array.from(document.querySelectorAll('.key')).find((x) => x.offsetParent && ((x.firstChild ? x.firstChild.textContent : '').trim() === t || (t === '⌫' && /^⌫/.test(x.textContent)))); if (!k) throw new Error('no key ' + t); const r = k.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, t); // text-ok: the signs on the keys, the same in every language
  const key = async (t, ms) => { const [x, y] = await place(t); await p.touchscreen.tap(x, y); await sleep(ms || 90); };
  const keys = async (l) => { for (const t of l) await key(t); };
  const tap = async (sel, ms) => { await p.locator(sel).first().scrollIntoViewIfNeeded(); const r = await p.locator(sel).first().boundingBox(); if (!r) throw new Error('not there: ' + sel); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await sleep(ms || 150); };
  const state = () => p.evaluate(() => { const e = document.getElementById('expr'), on = (q) => { const x = document.querySelector(q); return !!x && !!x.offsetParent && getComputedStyle(x).visibility !== 'hidden'; }; return { v: e.value, s: e.selectionStart, e: e.selectionEnd, undo: on('#undo'), redo: on('#redo') }; });
  // (the lines of the history as they are kept: number, expression, answer)
  const lines = async () => ((await H.kept(['history'])).history || []).map((x) => [x.n, x.expr, x.result]);
  const eq = async () => { await key('='); await p.waitForFunction(() => !document.querySelector('#hist-edit:not([hidden])') && !document.querySelector('.entry .preview.busy'), null, { timeout: 30000 }); await sleep(1300); };
  const edit = async (n) => { await p.waitForFunction((n) => Array.from(document.querySelectorAll('.h-item')).some((x) => x.offsetParent && x._h && x._h.n === n), n, { timeout: 30000 }); const i = await p.evaluate((n) => { const l = Array.from(document.querySelectorAll('.h-item')).filter((x) => x.offsetParent), i = l.findIndex((x) => x._h && x._h.n === n); l[i].scrollIntoView({ block: 'center' }); l[i].setAttribute('data-t', String(n)); return i; }, n); if (i < 0) throw new Error('no line ' + n); await tap(`.h-item[data-t="${n}"] > .h-expr`, 900); };
  return { key, keys, tap, state, lines, eq, edit, place };
};
