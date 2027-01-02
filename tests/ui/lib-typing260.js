// The way of a new user at 360 × 780, in real touches, counted (2.6.0, D-276; not a test by itself). A way is words apart by spaces: a number (a tap a digit), the sign of a key, @fn (the tab of a page), !x (x held),
// #.css (that element; _ a space), "text (the button with that text or name), ~abc (the phone's keyboard, a tap a letter), ⏎ (its Enter), □3 (the third box of a form), ›text (a button of the row of offers, or of its page of units).
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
exports.sleep = sleep; exports.chromium = chromium;
exports.open = async (b, base, o = {}) => {
  const ctx = await b.newContext({ viewport: { width: o.w || 360, height: o.h || 780 }, hasTouch: true, isMobile: true, deviceScaleFactor: o.dpr || 1, locale: o.locale || 'ja-JP', timezoneId: 'Asia/Tokyo', colorScheme: o.dark ? 'dark' : 'light' });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(String(e)));
  const store = Object.assign({}, o.store); if (o.settings) Object.assign(store, { lang: 'ja', langinit: 1, settings: o.settings });
  await p.addInitScript((s) => { for (const k in s) if (localStorage.getItem('qalc.' + k) === null) localStorage.setItem('qalc.' + k, JSON.stringify(s[k])); }, store);
  await p.goto(base + '?pro=all', { waitUntil: 'load' }); await p.waitForFunction(() => window.QalcCore && document.querySelectorAll('.key').length > 15, null, { timeout: 90000 }); await sleep(o.wait || 2500);
  return { ctx, p, D: drive(p) };
};
function drive(p) {
  const D = { n: 0, log: [] };
  const find = (kind, t) => p.evaluate(([kind, t]) => {
    const vis = (x) => { const r = x.getBoundingClientRect(); return x.offsetParent && r.width > 0 && getComputedStyle(x).visibility !== 'hidden' && r.top < innerHeight && r.bottom > 0 && !x.closest('[inert]'); };
    const own = (x) => (x.textContent || '').trim(), name = (x) => x.getAttribute('aria-label') || '';
    let l = [];
    if (kind === 'key') { const all = [...document.querySelectorAll('.key')].filter(vis), main = (x) => ((x.firstChild ? x.firstChild.textContent : '') || '').trim(); l = all.filter((x) => main(x) === t || own(x) === t); if (!l.length) l = all.filter((x) => name(x) === t); }
    else if (kind === 'css') l = [...document.querySelectorAll(t)].filter(vis);
    else if (kind === 'offer') l = [...document.querySelectorAll('#offers button:not([disabled]), .unitpad button')].filter((x) => x.offsetParent && ((x.firstElementChild ? x.firstElementChild.textContent : own(x)).trim() === t || own(x) === t));
    else { const q = [...document.querySelectorAll('.cur-name,.cur-row,button,[role=button],[role=radio],[role=tab],[role=option],label,summary,a,.h-item .h-res,.tool-item,.row')].filter((x) => x.getBoundingClientRect().width && x.offsetParent && !x.closest('[inert]')); l = q.filter((x) => own(x) === t || name(x) === t); if (!l.length) l = q.filter((x) => own(x).includes(t) || name(x).includes(t)); l.sort((a, b) => own(a).length - own(b).length); }
    const x = l[0]; if (!x) return null; if (!vis(x)) x.scrollIntoView({ block: 'center' }); else if (kind === 'txt') { const r = x.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 60) x.scrollIntoView({ block: 'center' }); }
    let r = x.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) { x.scrollIntoView({ inline: 'center', block: 'nearest' }); window.__swipe = (window.__swipe || 0) + 1; r = x.getBoundingClientRect(); }
    return [r.x + r.width / 2, r.y + r.height / 2];
  }, [kind, t]);
  const at = async (kind, t) => { for (let i = 0; i < 45; i++) { const r = await find(kind, t); if (r) { if (kind === 'txt') { await sleep(120); return (await find(kind, t)) || r; } return r; } await sleep(200); } throw new Error('not on the screen: ' + kind + ' ' + t); };
  const tap = async (k, t, ms) => { const [x, y] = await at(k, t); await p.touchscreen.tap(x, y); D.n++; await sleep(ms || 130); };
  const long = async (t) => { const [x, y] = await at('key', t), c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(t === '=' ? 850 : 650); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); D.n++; await sleep(300); };
  D.tap = tap; D.find = find;
  D.step = async (t) => {
    D.log.push(t);
    if (t === '@num' && await p.evaluate(() => document.querySelector('#tab-num').classList.contains('on'))) return undefined; // (the page came back to 123 by itself: no tap)
    if (t[0] === '@') return tap('css', '#tab-' + t.slice(1), 250);
    if (t[0] === '!' && t.length > 1) return long(t.slice(1));
    if (t[0] === '#' && t.length > 1) return tap('css', t.replace(/^#\./, '.').replace(/_/g, ' '), 450);
    if (t[0] === '"') return tap('txt', t.slice(1).replace(/_/g, ' '), t === '"換算' ? 2500 : 700);
    if (t[0] === '›') return tap('offer', t.slice(1).replace(/_/g, ' '), 250);
    if (t[0] === '~') { for (const c of t.slice(1).replace(/_/g, ' ')) { await p.keyboard.type(c); D.n++; await sleep(40); } return sleep(350); }
    if (t === '⏎') { await p.keyboard.press('Enter'); D.n++; return sleep(900); }
    if (t[0] === '□') { const r = await p.evaluate((n) => { const r = [...document.querySelectorAll('.cf-box')].filter((x) => x.offsetParent)[n].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, +t.slice(1) - 1); await p.touchscreen.tap(r[0], r[1]); D.n++; return sleep(200); }
    if (/^記号の分野/.test(t)) return tap('css', '.sym-field', 400);
    if (/^[\d.]+$/.test(t)) { for (const c of t) await tap('key', c); return undefined; }
    if (t === '=') { await tap('key', '='); return sleep(700); }
    return t === '⌫' ? tap('css', '.key.ctl') : tap('key', t.replace(/_/g, ' '));
  };
  D.run = async (s) => { for (const t of s.trim().split(/\s+/)) await D.step(t); };
  D.count = async () => D.n + await p.evaluate(() => window.__swipe || 0);
  D.state = () => p.evaluate(() => { const e = document.getElementById('expr'), r = [...document.querySelectorAll('.h-item')].pop(), v = document.querySelector('.entry .preview'); return { expr: e.value, s: e.selectionStart, e: e.selectionEnd, live: v ? v.textContent : '', last: r ? r.textContent.replace(/\s+/g, ' ') : '', panel: [...document.querySelectorAll('.panel.open')].map((x) => x.dataset.panel).join() }; });
  // the answer, when it has come: until it holds re
  D.until = async (re, ms = 15000) => { let s = {}; for (let t = 0; t < ms; t += 250) { s = await D.state(); const body = await p.evaluate(() => { const q = document.querySelector('.panel.open') || document.body; return q.innerText + [...document.querySelectorAll('input')].filter((x) => x.offsetParent).map((x) => x.value).join(' '); }); if (re.test(s.last + ' ' + s.live) || re.test(body)) return Object.assign(s, { ok: true }); await sleep(250); } return Object.assign(s, { ok: false }); };
  return D;
}
