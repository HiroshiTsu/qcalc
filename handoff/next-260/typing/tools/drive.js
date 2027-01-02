const h = require('./h.js'), sleep = h.sleep;
exports.drive = (p) => {
  const D = { n: 0, log: [] };
  const find = (kind, t) => p.evaluate(([kind, t]) => {
    const vis = (x) => { const r = x.getBoundingClientRect(); return x.offsetParent && r.width > 0 && getComputedStyle(x).visibility !== 'hidden' && r.top < innerHeight && r.bottom > 0 && !x.closest('[inert]'); };
    const own = (x) => (x.textContent || '').trim(), name = (x) => x.getAttribute('aria-label') || '';
    let l = [];
    if (kind === 'key') { const all = [...document.querySelectorAll('.key')].filter(vis), main = (x) => ((x.firstChild ? x.firstChild.textContent : '') || '').trim();
      l = all.filter((x) => main(x) === t || own(x) === t); if (!l.length) l = all.filter((x) => name(x) === t); }
    else if (kind === 'css') l = [...document.querySelectorAll(t)].filter(vis);
    else { const q = [...document.querySelectorAll('.cur-name,.cur-row,button,[role=button],[role=radio],[role=tab],[role=option],label,summary,a,.h-item .h-res,.tool-item,.row')].filter((x) => x.getBoundingClientRect().width && x.offsetParent && !x.closest('[inert]'));
      l = q.filter((x) => own(x) === t || name(x) === t); if (!l.length) l = q.filter((x) => own(x).includes(t) || name(x).includes(t)); l.sort((a, b) => own(a).length - own(b).length); }
    const x = l[0]; if (!x) return null; if (!vis(x)) x.scrollIntoView({ block: 'center' }); else if (kind === 'txt') { const r = x.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 60) x.scrollIntoView({ block: 'center' }); }
    let r = x.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) { x.scrollIntoView({ inline: 'center', block: 'nearest' }); window.__swipe = (window.__swipe || 0) + 1; r = x.getBoundingClientRect(); } return [r.x + r.width / 2, r.y + r.height / 2];
  }, [kind, t]);
  const at = async (kind, t) => { for (let i = 0; i < 45; i++) { const r = await find(kind, t); if (r) { if (kind === 'txt') { await sleep(120); return (await find(kind, t)) || r; } return r; } await sleep(200); } throw new Error('not on the screen: ' + kind + ' ' + t); };
  const tap = async (k, t, ms) => { const [x, y] = await at(k, t); await p.touchscreen.tap(x, y); D.n++; await sleep(ms || 130); };
  const long = async (t) => { const [x, y] = await at('key', t); const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(t === '=' ? 850 : 650); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); D.n++; await sleep(300); };
  D.step = async (t) => {
    D.log.push(t);
    if (t === '@num' && await p.evaluate(() => document.querySelector('#tab-num').classList.contains('on'))) return; // (the page came back to 123 by itself: no tap)
    if (t[0] === '@') return tap('css', '#tab-' + t.slice(1), 250);
    if (t[0] === '!' && t.length > 1) return long(t.slice(1));
    if (t[0] === '#' && t.length > 1) return tap('css', t.replace(/^#\./, '.').replace(/_/g, ' '), 450);
    if (t[0] === '"') return tap('txt', t.slice(1).replace(/_/g, ' '), t === '"換算' ? 2500 : 700);
    if (t[0] === '~') { for (const c of t.slice(1).replace(/_/g, ' ')) { await p.keyboard.type(c); D.n++; await sleep(40); } return sleep(350); }
    if (/^[\d.]+$/.test(t)) { for (const c of t) await tap('key', c); return; }
    if (t === '⌫') return tap('css', '#keys .key.ctl, .key.ctl');
    if (t === '⏎') { await p.keyboard.press('Enter'); D.n++; return sleep(900); }
    if (t[0] === '□') { const r = await p.evaluate((n) => { const x = [...document.querySelectorAll('.cf-box')].filter((x) => x.offsetParent)[n]; const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, +t.slice(1) - 1); await p.touchscreen.tap(r[0], r[1]); D.n++; return sleep(200); }
    if (/^記号の分野/.test(t)) return tap('css', '.sym-field', 400);
    return tap('key', t.replace(/_/g, ' '));
  };
  D.run = async (s) => { for (const t of s.trim().split(/\s+/)) await D.step(t); };
  D.state = () => p.evaluate(() => { const e = document.getElementById('expr'), r = [...document.querySelectorAll('.h-item')].pop(), v = document.querySelector('.entry .preview'); return { expr: e.value, live: v ? v.textContent.slice(0, 90) : '', last: r ? r.textContent.replace(/\s+/g, ' ').slice(0, 130) : '', toast: (document.querySelector('#toast') || {}).textContent || '', panel: [...document.querySelectorAll('.panel.open')].map((x) => x.dataset.panel).join(), sheet: document.querySelector('#sheet').classList.contains('open') }; });
  return D;
};
