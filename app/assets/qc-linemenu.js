// (2.4.0, K-2, D-236) The menu of a line of the history (⋯), arranged: what is done most often as six buttons with a picture and a word at the top (edit, copy, #n into the expression,
// choose, pin, delete), the others under them, and the rarest ones behind "Others". The sheet itself (0150: sheet) and what each choice does (0120: historyMenu) stay as they were: this only
// moves the buttons that the sheet has made, by their keys, so that no choice can be lost: a key that is not named here stays in the list.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const TOP = ['open', 'edit', 'copy-res', 'ins-ref', 'select', 'star', 'del'], REST = ['copy-tex', 'digits', 'ins-ans', 'l-size'];
  const PIC = {
    open: 'M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4M14 4h6v6M20 4l-9 9',
    edit: 'M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.8 4 20zM14 6.5l3 3',
    'copy-res': 'M9 8.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 19v-9A1.5 1.5 0 0 1 9 8.5zM4.5 15.5V5A1.5 1.5 0 0 1 6 3.5H16',
    select: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 12.2l3 3 5.5-6.2',
    star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.8l-5.3 2.9 1.1-5.9L3.5 9.7l5.9-.8L12 3.5z',
    del: 'M4.5 6.5h15M9.5 6V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V6M6.5 6.5l.8 12.5a1.5 1.5 0 0 0 1.5 1.5h6.4a1.5 1.5 0 0 0 1.5-1.5l.8-12.5M10 10.5v6M14 10.5v6'
  };
  // sh: the sheet; words: the short word of each button at the top by its key, and more: the name of "Others"; no: the number of the line ("#12"); pinned: the star is filled
  QC.lineMenu = (sh, words, no, pinned) => {
    const by = (k) => sh.querySelector(':scope > button[data-key="' + k + '"]');
    const make = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
    const row = make('div', 'lm-top'), first = sh.querySelector(':scope > button');
    if (!first) return;
    sh.insertBefore(row, first);
    for (const k of TOP) {
      const b = by(k);
      if (!b || !words[k]) continue;
      const long = b.textContent.replace(/^[★☆]\s*/, ''), w = make('span', 'lm-w'), pic = make('span', 'lm-pic'), name = make('span', 'sr-only');
      w.dataset.w = words[k]; w.setAttribute('aria-hidden', 'true'); pic.setAttribute('aria-hidden', 'true'); // (drawn by style.css: the text of the button stays its whole name)
      if (k === 'ins-ref') { pic.classList.add('lm-no'); pic.dataset.w = no; }
      else pic.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="' + PIC[k] + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="' + (k === 'star' && pinned ? 'currentColor' : 'none') + '"/></svg>';
      // (the whole name for a screen reader, with the word that is seen in it: voice control finds a button by what it shows)
      name.textContent = long.toLowerCase().includes(words[k].toLowerCase()) ? long : words[k] + ': ' + long;
      b.textContent = ''; b.append(pic, w, name); b.classList.add('lm-b');
      row.append(b);
    }
    const rest = REST.map(by).filter(Boolean), cancel = by('cancel');
    if (rest.length > 1) {
      const box = make('div', 'lm-rest'), more = make('button', 'lm-more');
      box.hidden = true; more.type = 'button'; more.dataset.key = 'others';
      more.textContent = words.more; more.setAttribute('aria-expanded', 'false');
      more.addEventListener('click', () => {
        box.hidden = !box.hidden; more.setAttribute('aria-expanded', String(!box.hidden));
        if (!box.hidden) (cancel || box).scrollIntoView({ block: 'nearest' });
      });
      sh.insertBefore(more, cancel); sh.insertBefore(box, cancel);
      box.append(...rest);
    }
    // (the six words do not fit in one row, larger text or a long language: three in a row)
    row.classList.toggle('lm-three', row.scrollWidth > row.clientWidth + 1);
  };
})();
