  // ------- a box that goes sideways says so
  // ((2.6.0, fix/screens-it-260, the review on pictures of 2027-01-02, no. 04) a truth table of 15 columns showed seven and its answer, and
  // nothing said that eight more were there; the adjacency matrix, the loan, the notes the same. Every table and picture that goes sideways in
  // a panel has the soft edge of the long answers (edgeFade) and a line over it: "← 3 columns", "→ 8 more columns", and for a picture of
  // things in a row (data-side="things step") "1–13 of 16". One place for all: what is put into a panel is looked at when it comes (give.sideways),
  // and measured when its size changes or it is moved. A column kept in sight at the right (.it-final: the answer of a truth table) is made so
  // wide that no column is half under it.
  const SIDE_SEL = '.tbl-wrap, .it-tw, .note-tbl-wrap, .m-tw, .it-tm-tape, .it-dia', SIDE_QUIET = '.it-code, .it-mono, .it-dump, .it-bits';
  const sideBoxes = new WeakMap(); // cache-ok: what is known of a box, gone with it
  const leftMore = () => trf('t.more-on-the-left.1d6f00', '← more on the left', '← 左に続き'), rightMore = () => trf('t.more-on-the-right.c0d4fb', '→ more on the right', '→ 右に続き');
  function sideDraw(box) {
    const m = sideBoxes.get(box);
    if (!m) return;
    m.wait = 0;
    const W = box.clientWidth;
    if (!W || !box.isConnected) return;
    if (m.w !== W) { m.w = W; m.tight = m.asked = false; box.classList.remove('side-tight', 'side-key'); for (const c of box.querySelectorAll('.side-nb')) c.classList.remove('side-nb'); } // (another width, the phone turned: asked again, as when it is opened there)
    // (a table that would all but fit has its cells a little closer: the column of the answers of a simplex table was 41 px too far)
    const tb = box.querySelector('table.tool-tbl'), cols = tb && tb.rows[0] ? tb.rows[0].cells.length : 0, over = box.scrollWidth - W;
    if (!m.tight && over > 2 && over <= cols * 7) { m.tight = true; box.classList.add('side-tight'); if (box.scrollWidth - W > 2) box.classList.remove('side-tight'); }
    const s = box.scrollLeft, more = box.scrollWidth - W > 2 && (!box.classList.contains('it-dia') || box.style.overflowX === 'auto'), say = { l: '', r: '' };
    if (more && !m.quiet) {
      const t = box.querySelector('table'), head = t && ((t.tHead && t.tHead.rows[t.tHead.rows.length - 1]) || t.rows[0]), all = head ? Array.from(head.cells) : [];
      const things = (box.dataset.side || (box.firstElementChild && box.firstElementChild.getAttribute('data-side')) || '').split(' ').map(Number); // num-ok: draw
      if (all.length > 1) {
        // (the first column, the name of the row, stays in sight when it is narrow: 7 under Ofuna said nothing of whose row it was)
        // (a table that goes on sideways anyway has no reason to break its short cells: of a column out of sight they made every row three lines high)
        if (!m.asked) { m.asked = true; if (t.rows.length <= 400) for (const c of t.querySelectorAll(':is(td, th):not(:first-child)')) { const q = c.textContent; if (q.length <= 24 && q.replace(/[\u2e80-\u9fff\uac00-\ud7af\uff00-\uffef]/g, 'xx').length <= 24) c.classList.add('side-nb'); } if (t.matches('.tool-tbl:not(.it-truth)') && all.length > 3 && all[0].offsetWidth <= W * 0.4 && !Array.from(t.rows).some((x) => x.cells.length && x.cells[0].colSpan > 1)) box.classList.add('side-key'); }
        const stuck = (c, side) => { const g = getComputedStyle(c); return g.position === 'sticky' && g[side] !== 'auto'; };
        const R = stuck(all[all.length - 1], 'right') ? all[all.length - 1] : null, L = stuck(all[0], 'left') ? all[0] : null;
        const x0 = box.getBoundingClientRect().left + box.clientLeft, from = (c) => c.getBoundingClientRect().left - x0, to = (c) => c.getBoundingClientRect().right - x0; // (as seen now)
        const mid = all.slice(L ? 1 : 0, R ? -1 : undefined), lw = L ? L.offsetWidth : 0;
        box.classList.toggle('side-at-r', !!R); box.classList.toggle('side-at-l', !!L);
        if (R && !m.moving) { // (its own width, and then as much more as takes the column that would be half under it)
          box.style.removeProperty('--side-fix');
          const own = R.offsetWidth, all2 = mid.map(to).filter((x) => x > 0), ends = all2.filter((x) => x <= W - own + 1);
          if (ends.length && ends.length < all2.length) box.style.setProperty('--side-fix', Math.floor(W - Math.max(...ends)) + 'px');
        }
        const room = W - (R ? R.offsetWidth : 0), r = mid.filter((c) => to(c) > room + 3).length, l = mid.filter((c) => from(c) < lw - 3).length;
        // (one column that is wider than the screen: its text goes on, and no column more is there)
        const long = (c) => c && c.offsetWidth > room * 0.6 && from(c) < room - 24 && to(c) > lw + 24;
        if (l) say.l = l === 1 && long(mid[0]) ? leftMore() : trf('t.columns.9927f4', '← {0} columns', '← {0} 列', l);
        if (r) say.r = r === 1 && long(mid[mid.length - 1]) ? rightMore() : trf('t.more-columns.990b06', '→ {0} more columns', '→ あと {0} 列', r);
      } else if (things[0] > 1 && things[1] > 0) {
        say.r = trf('t.of.f3818e', '{0}–{1} of {2}', '{0}〜{1} / {2}', Math.min(things[0], Math.floor(s / things[1] + 0.3) + 1), Math.min(things[0], Math.max(1, Math.floor((s + W) / things[1] + 0.05))), things[0]);
      } else {
        if (s > 2) say.l = leftMore();
        if (s + W < box.scrollWidth - 2) say.r = rightMore();
      }
    } else if (!more) box.style.removeProperty('--side-fix');
    QC.give.fade(box);
    const any = say.l || say.r;
    if (any && !m.line) { m.line = document.createElement('div'); m.line.className = 'side-line'; m.line.setAttribute('aria-hidden', 'true'); m.line.append(document.createElement('span'), document.createElement('span')); }
    if (m.line) {
      if (any && m.line.nextElementSibling !== box) box.before(m.line);
      m.line.hidden = !any;
      if (m.line.firstChild.textContent !== say.l) m.line.firstChild.textContent = say.l;
      if (m.line.lastChild.textContent !== say.r) m.line.lastChild.textContent = say.r;
    }
  }
  const sideSoon = (box) => { const m = sideBoxes.get(box); if (m && !m.wait) m.wait = requestAnimationFrame(() => sideDraw(box)); };
  const sideRO = typeof ResizeObserver === 'function' ? new ResizeObserver((l) => { for (const e of l) sideSoon(sideBoxes.has(e.target) ? e.target : e.target.parentNode); }) : null;
  // the boxes of a panel that are not known yet
  function sideFind(root) {
    for (const x of root.querySelectorAll('.side-line')) { const b = x.nextElementSibling, m = b && sideBoxes.get(b); if (!m || m.line !== x) x.remove(); } // (its box was taken away alone)
    for (const box of root.querySelectorAll(SIDE_SEL + ', ' + SIDE_QUIET)) {
      if (!sideBoxes.has(box)) {
        sideBoxes.set(box, { line: null, wait: 0, moving: 0, quiet: box.matches(SIDE_QUIET), asked: false, tight: false, w: 0 });
        box.addEventListener('scroll', () => {
          const m = sideBoxes.get(box);
          clearTimeout(m.moving); m.moving = setTimeout(() => { m.moving = 0; sideSoon(box); }, 160); // (the column at the right is fitted when the finger is off)
          sideSoon(box);
        }, { passive: true });
      }
      if (sideRO) { sideRO.observe(box); if (box.firstElementChild) sideRO.observe(box.firstElementChild); }
      sideSoon(box);
    }
  }
  QC.give.sideways = (body) => {
    if (typeof MutationObserver !== 'function') return;
    let wait = 0;
    new MutationObserver((l) => {
      if (wait || !l.some((x) => Array.from(x.addedNodes).some((n) => n.nodeType === 1 && !/** @type {Element} */ (n).classList.contains('side-line')))) return;
      wait = requestAnimationFrame(() => { wait = 0; sideFind(body); });
    }).observe(body, { childList: true, subtree: true });
  };
