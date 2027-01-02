// The four measures of the screens (2.2.1, appendix E of handoff/plan/refactor-prevention-221.md, D-106; QCalc実装5): what is counted on
// one screen of the page as it is drawn. Not a test by itself: tests/ui/test-uiaudit221.js walks the screens and compares the numbers with
// tests/ui/ui-audit-limits.json.
//   wide   something drawn or cut past the left or right edge of the screen, or a panel that scrolls sideways as a whole
//   cut    a text cut by the box around it (not a box that scrolls), or drawn outside its own button
//   dots   a text shortened with "…" (text-overflow), the rest nowhere to be read without a tap
//   over   two texts drawn over each other
//   tap    something to tap whose area (felt out with elementFromPoint, so with its ::before/::after and its label) is under 48 px high
//          or 44 px wide (the keys of eight in a row of 320 px are as wide as their cells: 32 px)
//   split  a word broken in its middle at the end of a line with no hyphen ("Temperatu" / "r"; not an expression, a value or a name of code)
//   color  a text under 4.5:1 against what is behind it (the colors and opacities as computed; a picture or gradient behind: not counted)
//   name   something to tap with no name, or a name without a letter or a digit
// audit() runs in the page (page.evaluate) and gives { kind: [ { at, text, … } ] }, each fault with where it is.
function audit(o) {
  o = o || {};
  const W = document.documentElement.clientWidth, H = window.innerHeight, out = { wide: [], cut: [], dots: [], over: [], split: [], tap: [], color: [], name: [] };
  const LETTER = /[\p{L}\p{N}]/u;
  // what is on top: a sheet, the menu, the last panel open, or the calculator
  const sheet = document.querySelector('#sheet.open'), drawer = document.querySelector('#drawer.open'), panel = Array.from(document.querySelectorAll('.panel.open')).pop();
  const root = sheet || drawer || panel || document.getElementById('app');
  const where = (e) => {
    const part = (x) => x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + Array.from(x.classList).slice(0, 3).map((c) => '.' + c).join('') + (x.dataset && (x.dataset.k || x.dataset.key || x.dataset.act) ? '[' + (x.dataset.k || x.dataset.key || x.dataset.act) + ']' : '');
    const p = []; for (let x = e; x && x !== root && p.length < 3; x = x.parentElement) p.unshift(part(x));
    return p.join(' > ');
  };
  const short = (t) => String(t || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const vis = (e) => { if (!e.isConnected || !e.getClientRects().length) return false; if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false; return !e.closest('.sr-only, .katex-mathml, [inert]'); };
  const cs = new Map(), style = (e) => { let s = cs.get(e); if (!s) cs.set(e, s = getComputedStyle(e)); return s; };
  const scrollsX = (e) => { const x = style(e).overflowX; return (x === 'auto' || x === 'scroll') && e.scrollWidth > e.clientWidth + 1; };
  // (a box made to be scrolled sideways: a table, a row of chips; not a whole panel, sheet or menu, which must fit)
  const whole = (e) => e === root || e.matches('.panel-body, #history, #sheet, #drawer, #app, body, html');
  const sideBox = (e) => { for (let x = e.tagName === 'PRE' ? e : e.parentElement; x && x !== root.parentElement; x = x.parentElement) if (!whole(x) && scrollsX(x)) return x; return null; }; // (code and a dump of bytes scroll in their own box)
  const add = (k, e, more) => out[k].push(Object.assign({ at: where(e), text: short(e.textContent || e.value || e.placeholder) }, more || {}));

  for (const e of [root].concat(Array.from(root.querySelectorAll('.panel-body, #history')))) if (vis(e) && /auto|scroll/.test(style(e).overflowX + style(e).overflowY) && e.scrollWidth > e.clientWidth + 1) add('wide', e, { text: '(the whole ' + (e.id || e.className) + ')', by: e.scrollWidth - e.clientWidth });

  // the texts: each element with a text of its own, and the box of that text
  const texts = [], wideSeen = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.data.trim()) continue;
    const e = n.parentElement;
    if (!e || seen.has(e) || e.closest('svg, option, script, style') || !vis(e)) continue;
    seen.add(e);
    const r = document.createRange(); r.selectNodeContents(n);
    const b = r.getBoundingClientRect();
    if (b.width < 1 || b.height < 1) continue;
    // (a space at the end of a line hangs past it: the edges of the text wrapped are those of its lines less that space)
    const wraps = r.getClientRects().length > 1, hang = wraps ? parseFloat(style(e).fontSize) * (/[）」』】]\s/.test(n.data) ? 1 : 0.35) : 0; // (a closing 「）」 at the end of a line is drawn half as wide as its box)
    texts.push({ e, n, b: hang ? { left: b.left + hang, right: b.right - hang, top: b.top, bottom: b.bottom, width: b.width, height: b.height } : b, math: !!e.closest('.katex') });
  }
  for (const t of texts) {
    const { e, b } = t;
    const side = sideBox(e);
    if (side) {
      t.side = true;
      // (an answer whose end is out of sight in its own box is read wrong: "× 10⁶" of "× 10⁶⁰"; the default wrapping puts it on two lines)
      if (!t.math && side.matches('.h-res, .h-res *, .preview, .geo-val') && document.documentElement.dataset.wrap === 'edge' && !wideSeen.has(side)) {
        const c = side.getBoundingClientRect();
        if (Math.max(b.right - c.right, c.left - b.left) > 1.5) { wideSeen.add(side); add('cut', side, { by: side.scrollWidth - side.clientWidth }); }
      }
      continue;
    }
    let clip = null;
    for (let x = e; x && x !== root.parentElement; x = x.parentElement) {
      const s = style(x);
      if (x !== e && s.position === 'fixed') break;
      if (/hidden|clip/.test(s.overflowX + s.overflowY) && s.display !== 'inline') { clip = x; break; }
      if (/auto|scroll/.test(s.overflowY) && x !== e) break;
    }
    if (clip) {
      const c = clip.getBoundingClientRect(), s = style(clip), r = clip.clientWidth;
      const xOut = Math.max(b.right - c.right, c.left - b.left), yOut = Math.max(b.bottom - c.bottom, c.top - b.top);
      if (s.textOverflow === 'ellipsis' && xOut > 1 && clip.scrollWidth > r + 1) { t.clipped = true; if (!wideSeen.has(clip)) { wideSeen.add(clip); add('dots', clip, { by: Math.round(clip.scrollWidth - r) }); } continue; }
      if (s.webkitLineClamp !== 'none' && clip.matches('.item .d')) { t.clipped = true; continue; } // (a tap on the card shows it whole: .item.expanded)
      if (s.webkitLineClamp !== 'none' && clip.scrollHeight > clip.clientHeight + 2) { t.clipped = true; if (!wideSeen.has(clip)) { wideSeen.add(clip); add('dots', clip, { by: clip.scrollHeight - clip.clientHeight }); } continue; }
      // (the box of a line of text is higher than its letters: a third of the size of the letters may be cut above or below)
      if (xOut > 1.5 || yOut > parseFloat(style(e).fontSize) * 0.34) { t.clipped = true; if (!wideSeen.has(clip)) { wideSeen.add(clip); add('cut', e, { by: Math.round(Math.max(xOut, yOut)), box: where(clip) }); } continue; }
    }
    if ((b.right > W + 1 || b.left < -1) && !wideSeen.has(e)) { wideSeen.add(e); add('wide', e, { by: Math.round(Math.max(b.right - W, -b.left)) }); }
    const btn = e.closest('button, .btn, select, summary, th, td');
    if (btn && !t.math) { const c = btn.getBoundingClientRect(); if (c.width && Math.max(b.right - c.right, c.left - b.left) > 1.5) add('cut', e, { by: Math.round(Math.max(b.right - c.right, c.left - b.left)), box: where(btn) }); }
  }
  for (const e of root.querySelectorAll('select')) if (vis(e)) {
    // (the chosen words of a select: measured, the browser cuts them)
    const s = style(e), c = audit.cv || (audit.cv = document.createElement('canvas').getContext('2d'));
    c.font = s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily;
    const t = (e.selectedOptions[0] || {}).textContent || '', w = c.measureText(t).width, room = e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - (s.appearance === 'none' ? 0 : 16);
    if (w > room + 1) out.dots.push({ at: where(e), text: short(t), by: Math.round(w - room) });
  }
  for (const e of root.querySelectorAll('input[placeholder], textarea[placeholder]')) if (vis(e) && !e.value && e.tagName === 'INPUT' && e.scrollWidth > e.clientWidth + 1) out.dots.push({ at: where(e), text: short(e.placeholder), by: e.scrollWidth - e.clientWidth });

  // (only two texts that scroll together: one that has scrolled under a bar is not over it)
  const scroller = (e) => { for (let x = e; x && x !== root; x = x.parentElement) if (/auto|scroll/.test(style(x).overflowY + style(x).overflowX)) return x; return root; };
  // two texts over each other (not math notation, not in a box that scrolls sideways, not what floats over the page on purpose)
  const floats = (e) => { for (let x = e; x && x !== root; x = x.parentElement) if (/fixed|sticky/.test(style(x).position)) return true; return false; };
  const flat = texts.filter((t) => !t.math && !t.side && !t.clipped && t.b.bottom > -1e5 && !floats(t.e)).sort((a, b) => a.b.top - b.b.top);
  for (let i = 0; i < flat.length; i++) for (let j = i + 1; j < flat.length && flat[j].b.top < flat[i].b.bottom; j++) {
    const a = flat[i], c = flat[j];
    const inlineTwo = a.e.contains(c.e) || c.e.contains(a.e);
    if (inlineTwo || scroller(a.e) !== scroller(c.e)) continue;
    const rects = (t) => { const r = document.createRange(); r.selectNodeContents(t.n); const f = parseFloat(style(t.e).fontSize) * 1.15; return Array.from(r.getClientRects(), (q) => { const d = Math.max(0, (q.height - f) / 2); return { left: q.left, right: q.right, top: q.top + d, bottom: q.bottom - d, height: q.height - 2 * d }; }); }; // (as high as its letters: the box of the font of Σ is 88 px high for letters of 44)
    const dx = (p, q) => Math.min(p.right, q.right) - Math.max(p.left, q.left), dy = (p, q) => Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    if (dx(a.b, c.b) <= 2 || dy(a.b, c.b) <= 5) continue;
    if (rects(a).some((p) => rects(c).some((q) => dx(p, q) > 2 && dy(p, q) > Math.min(p.height, q.height) * 0.4))) add('over', a.e, { with: where(c.e) + ' ' + short(c.e.textContent) });
  }

  // the words broken in their middle: each word of letters (not Chinese, Japanese, Korean, which break anywhere) that stands on two lines. One
  // broken by a hyphen (hyphens: auto) is right: it is still on two lines when no word may be broken anywhere (overflow-wrap: normal)
  const WORD = /[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{M}]{3,}/gu;
  for (const t of texts) {
    if (t.math || t.e.closest('.h-expr, .h-res, .h-live, .preview, .parsed, .mathview, .geo-val, .cf-expr, code, pre, .mono, .it-hex, .it-mono, [contenteditable], .file-name')) continue;
    const r = document.createRange(); r.selectNodeContents(t.n);
    if (r.getClientRects().length < 2) continue;
    const lines = (m) => { r.setStart(t.n, m.index); r.setEnd(t.n, m.index + m[0].length); const c = Array.from(r.getClientRects()).filter((q) => q.width > 0.5); return c.some((q) => q.top > c[0].top + 3); };
    // (a name of code, "alpha_particle_mass", "nounit(…)*…": one word without a space, broken where the line ends)
    const run = (m) => { const a = t.n.data.lastIndexOf(' ', m.index) + 1, b = t.n.data.indexOf(' ', m.index); return t.n.data.slice(a, b < 0 ? undefined : b); };
    const words = Array.from(t.n.data.matchAll(WORD)).filter((m) => lines(m) && !/[_*^/=\\]|\w\(/.test(run(m)));
    if (!words.length) continue;
    const keep = [t.e.style.overflowWrap, t.e.style.wordBreak];
    t.e.style.overflowWrap = t.e.style.wordBreak = 'normal';
    const bad = words.filter((m) => !lines(m));
    [t.e.style.overflowWrap, t.e.style.wordBreak] = keep;
    if (bad.length) add('split', t.e, { word: bad[0][0] });
  }

  // a message that is cut: it scrolls, but nothing says so
  for (const e of root.querySelectorAll('.msg, .geo-msg')) if (vis(e) && e.scrollHeight > e.clientHeight + 3) add('cut', e, { by: e.scrollHeight - e.clientHeight });

  // the colors
  const rgb = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) { const k = /color\(srgb ([^)]+)\)/.exec(s); if (!k) return null; const v = k[1].split(/[\s/]+/).map(Number); return [v[0] * 255, v[1] * 255, v[2] * 255, v[3] === undefined ? 1 : v[3]]; } const v = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] === undefined ? 1 : v[3]]; };
  const mix = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  // the colors behind e, from the page up: one, or of a gradient (the calculators of QCalc Pro) each of its stops; null: a picture
  const behind = (e) => {
    const list = []; for (let x = e; x; x = x.parentElement) list.unshift(x);
    let cs = [[255, 255, 255, 1]];
    for (const x of list) {
      const s = style(x), b = rgb(s.backgroundColor), im = s.backgroundImage;
      if (b && b[3]) cs = cs.map((c) => mix(b, c));
      if (im !== 'none' && x !== document.body) {
        if (/url\(/.test(im)) return null;
        // (the layers from the last, each with its stops)
        const layers = im.split(/,\s*(?=(?:repeating-)?(?:linear|radial|conic)-gradient)/).reverse();
        for (const g of layers) { const stops = (g.match(/rgba?\([^)]+\)/g) || []).map(rgb); if (stops.length) cs = cs.flatMap((c) => stops.map((k) => mix(k, c))); }
        cs = Array.from(new Map(cs.map((c) => [c.map(Math.round).join(), c])).values()).slice(0, 24);
      }
    }
    return cs;
  };
  const colorOf = (e, color, more) => {
    if (e.closest(':disabled, [aria-disabled="true"]')) return;
    // (the small letters over a key of a calculator of QCalc Pro stand on the case, not on their key)
    const bs = behind(e.matches('.khint') ? e.closest('.keypad') : e); if (!bs) return;
    let f = rgb(color); if (!f) return;
    let op = 1; for (let x = e; x; x = x.parentElement) op *= Number(style(x).opacity);
    // (the worst of them)
    const r = Math.min(...bs.map((b) => ratio(mix([f[0], f[1], f[2], f[3] * op], b), b)));
    if (r < 4.495) add('color', e, Object.assign({ ratio: Math.round(r * 100) / 100, size: style(e).fontSize }, more || {}));
  };
  for (const t of texts) if (LETTER.test(t.n.data) && !(t.math && t.e.closest('.katex') !== t.e.closest('.katex-html > .base > span'))) colorOf(t.e, style(t.e).color);
  for (const e of root.querySelectorAll('input[placeholder], textarea[placeholder]')) if (vis(e) && !e.value && LETTER.test(e.placeholder)) { const ph = getComputedStyle(e, '::placeholder'), c = rgb(ph.color); if (c) colorOf(e, 'rgba(' + c.slice(0, 3).join(',') + ',' + c[3] * Number(ph.opacity || 1) + ')', { text: short(e.placeholder), placeholder: true }); }

  // what is tapped
  const TAP = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=switch], [role=link], [role=slider]';
  // (o.hist false: the lines of the history, the same on every screen of the calculator, are counted once, on "calc"; there the last two
  // lines, and the next steps when the history has room to show them: how many older ones are drawn depends on the scroll and the time)
  const items = Array.from(root.querySelectorAll('#history .h-item')).slice(-2);
  const taps = Array.from(root.querySelectorAll(TAP)).filter((e) => !e.closest('#history') || (o.hist !== false && (e.closest('.h-item') ? items.includes(e.closest('.h-item')) : !e.closest('.h-steps') || e.closest('#history').clientHeight >= 80)))
    .filter((e) => vis(e) && !e.disabled && style(e).pointerEvents !== 'none');
  for (const e of taps) {
    const lb = (e.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean).map((i) => (document.getElementById(i) || {}).textContent || '').join(' ');
    const visible = Array.from(e.childNodes).map((n) => (n.nodeType === 3 ? n.data : n.nodeType === 1 && !n.closest('[aria-hidden="true"]') ? n.getAttribute('aria-label') || n.textContent : '')).join(' ');
    const lab = e.labels && e.labels.length ? Array.from(e.labels).map((l) => l.textContent).join(' ') : '';
    const name = [lb, e.getAttribute('aria-label'), lab, /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) ? '' : visible, e.title, e.placeholder].find((x) => x && x.trim()) || '';
    if (!name.trim()) add('name', e, { why: 'none' }); else if (!LETTER.test(name)) add('name', e, { why: 'a sign only: ' + short(name) });
  }
  if (o.tap !== false) {
    const keep = [root].concat(Array.from(root.querySelectorAll('*'))).filter((x) => x.scrollTop || x.scrollLeft).map((x) => [x, x.scrollTop, x.scrollLeft]);
    // (o.few: a long list, its rows alike: 60 of them, from its beginning, its middle and its end)
    const some = o.few && taps.length > 60 ? taps.slice(0, 30).concat(taps.slice(taps.length >> 1, (taps.length >> 1) + 15), taps.slice(-15)) : taps;
    for (const e of some) {
      if (e.closest('p, li') && e.tagName === 'A') continue; // (a link in a sentence)
      if (e.tagName === 'INPUT' && e.type === 'file') continue;
      let r = e.getBoundingClientRect();
      if (r.top < 60 || r.bottom > H - 60 || r.left < 0 || r.right > W) { e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); r = e.getBoundingClientRect(); }
      const labels = e.labels ? Array.from(e.labels) : [];
      const hit = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return null; const t = document.elementFromPoint(x, y); if (!t) return false; return t === e || e.contains(t) || labels.some((l) => l.contains(t) && !(t.closest('button, a, select, input') && t.closest('button, a, select, input') !== e)); };
      let cx = 0, cy = 0;
      const middle = () => { cx = Math.min(W - 1, Math.max(0, (Math.max(0, r.left) + Math.min(W, r.right)) / 2)); cy = Math.min(H - 1, Math.max(0, (Math.max(0, r.top) + Math.min(H, r.bottom)) / 2)); };
      middle();
      // (under a bar or out of its own box: brought into the middle of it first)
      if (!hit(cx, cy) || !hit(cx, cy - 23) || !hit(cx, cy + 23)) { e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); r = e.getBoundingClientRect(); middle(); }
      if (!hit(cx, cy)) { if (r.width < 2 || r.height < 2) continue; add('tap', e, { why: 'covered', by: where(document.elementFromPoint(cx, cy) || document.body), h: Math.round(r.height), w: Math.round(r.width) }); continue; }
      const reach = (dx, dy, max) => { let d = 0; while (d < max) { const v = hit(cx + dx * (d + 1), cy + dy * (d + 1)); if (v === null) return max; if (!v) break; d++; } return d; };
      const size = () => [r.height >= 48 && hit(cx, cy - 23.5) && hit(cx, cy + 23.5) ? 48 : 1 + reach(0, -1, 47) + reach(0, 1, 47), r.width >= 48 && hit(cx - 23.5, cy) && hit(cx + 23.5, cy) ? 48 : 1 + reach(-1, 0, 47) + reach(1, 0, 47)];
      let [h, w] = size();
      const key = e.closest('#grid, #toolbar, #pages, .cf-keys');
      // ((2.6.0) cut by the edge of a row that scrolls sideways, with "All … ▾" after it: not the edge of the screen, so it had not been brought in. Brought in whole, and measured again)
      if (w < (key ? 32 : 43)) { e.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); r = e.getBoundingClientRect(); middle(); if (hit(cx, cy)) [h, w] = size(); }
      if (h < 47 || w < (key ? 32 : 43)) add('tap', e, { h, w });
    }
    for (const [x, t, l] of keep) { x.scrollTop = t; x.scrollLeft = l; }
  }
  return out;
}
module.exports = { audit };
