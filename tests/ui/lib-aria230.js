// What a screen reader is given, counted in the page ((2.3.0, feature/aria-230) NG-630 …): everything here is read from the real tree of the
// page (what is hidden, inert or behind a panel is not counted). Used by test-aria230.js.
module.exports = () => {
  const seen = (e) => { for (let d = e.closest('details:not([open])'); d; d = d.parentElement.closest('details:not([open])')) { const m = d.querySelector(':scope > summary'); if (!m || !m.contains(e)) return false; } if (e.closest('[inert],[aria-hidden="true"]')) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
  const words = (e) => { // the words of e as a reader gets them (aria-hidden left out)
    let t = ''; for (const n of e.childNodes) { if (n.nodeType === 3) t += n.nodeValue; else if (n.nodeType === 1 && !/^(SELECT|TEXTAREA)$/.test(n.tagName) && n.getAttribute('aria-hidden') !== 'true' && getComputedStyle(n).display !== 'none') t += ' ' + (n.getAttribute('aria-label') || words(n)) + ' '; }
    return t.replace(/\s+/g, ' ').trim();
  };
  const by = (e, a) => (e.getAttribute(a) || '').split(/\s+/).filter(Boolean).map((i) => { const q = document.getElementById(i); return q ? words(q) : ''; }).join(' ').trim();
  const name = (e) => by(e, 'aria-labelledby') || e.getAttribute('aria-label') || (e.labels && e.labels.length ? [...e.labels].map(words).join(' ') : '') || (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) ? '' : words(e)) || e.getAttribute('title') || e.getAttribute('placeholder') || '';
  const ctl = [...document.querySelectorAll('button,[role=button],[role=tab],[role=radio],[role=switch],[role=slider],a[href],input,textarea,select,summary,[tabindex="0"]')].filter((e) => seen(e) && e.type !== 'hidden');
  const out = { noname: [], long: [], signs: [], noexp: [], dup: [], order: [], dialog: [], table: [], img: [], heads: 0, stale: [], group: [] };
  const at = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  const near = new Map();
  for (const e of ctl) {
    const n = name(e).trim();
    if (!n) { out.noname.push(at(e)); continue; }
    // (a name with a description in it: longer than any label, 110 letters, 60 where a letter is a syllable or a word)
    if (n.length > (/^(ja|ko|zh)/.test(document.documentElement.lang) ? 60 : 110) && !/^(BUTTON|TR)$/.test(e.tagName) && !/^https?:/.test(n)) out.long.push(at(e) + ' ' + n.length + ' ' + n.slice(0, 40));
    // a name that is only a sign, where the sign is not a letter or a figure that is read as it is
    if (!/[\p{L}\p{N}]/u.test(n)) out.signs.push(at(e) + ' ' + n);
    if (/[▾▴▼▲]\s*$/.test(e.textContent.trim()) && !e.hasAttribute('aria-expanded') && !e.hasAttribute('aria-haspopup') && e.tagName !== 'SUMMARY') out.noexp.push(at(e) + ' ' + n);
    const k = n + '|' + e.tagName; if (!near.has(k)) near.set(k, []); near.get(k).push(e);
  }
  for (const [k, l] of near) if (l.length > 1) out.dup.push(l.length + '× ' + k + ' ' + at(l[0]));
  // the order: the next control in the tree is wholly above this one, and no other column begins (it is not to its right)
  for (let i = 1; i < ctl.length; i++) {
    // (a bar that stays in its place while the rest scrolls, the numbers in a picture, a list that has opened over it: no order of the page)
    const stays = (e) => { for (let x = e; x && x !== document.body; x = x.parentElement) { const p = getComputedStyle(x).position; if ((p === 'sticky' || p === 'fixed' || (p === 'absolute' && x.getAttribute('role') === 'menu')) && !/\b(panel|sheet|drawer)\b/.test(x.className)) return true; } return !!e.closest('svg, .bar, .panel-bar, .pin-ans, .area-toggle'); }; // (.area-toggle: the buttons of the parts stand in one row, and each is read before its own part)
    if (stays(ctl[i - 1]) || stays(ctl[i])) continue;
    const a = ctl[i - 1].getBoundingClientRect(), b = ctl[i].getBoundingClientRect();
    if (b.bottom <= a.top + 1 && b.left < a.right) out.order.push(name(ctl[i - 1]).slice(0, 30) + ' → ' + name(ctl[i]).slice(0, 30));
    else if (b.right <= a.left + 1 && Math.abs((a.top + a.bottom) - (b.top + b.bottom)) < 8) out.order.push('row: ' + name(ctl[i - 1]).slice(0, 30) + ' → ' + name(ctl[i]).slice(0, 30));
  }
  // (a question is the name of its sheet, whole: 124 letters in German)
  for (const d of document.querySelectorAll('[role=dialog]')) if (seen(d)) { const n = name(d); if (!d.getAttribute('aria-label') && !d.getAttribute('aria-labelledby')) out.dialog.push('no name ' + at(d)); else if (n.length > (/^(ja|ko|zh)/.test(document.documentElement.lang) ? 80 : 130)) out.dialog.push('long ' + n.slice(0, 40)); }
  for (const g of document.querySelectorAll('[role=group],[role=tablist],[role=radiogroup]')) if (seen(g) && !g.getAttribute('aria-label') && !g.getAttribute('aria-labelledby')) out.group.push(at(g));
  for (const t of document.querySelectorAll('table,[role=table]')) if (seen(t) && !t.getAttribute('aria-label') && !t.getAttribute('aria-labelledby') && !t.querySelector('caption')) out.table.push(at(t));
  for (const s of document.querySelectorAll('svg,img,canvas,[role=img]')) if (seen(s) && !s.closest('button') && !s.getAttribute('aria-label') && !s.getAttribute('alt') && !s.querySelector('title')) out.img.push(at(s) + ' in ' + at(s.parentElement));
  out.heads = [...document.querySelectorAll('h1,h2,h3,h4,[role=heading]')].filter(seen).length;
  const t = document.getElementById('toast'); if (t && !t.classList.contains('show') && t.textContent.trim()) out.stale.push(t.textContent.slice(0, 40));
  return out;
};
