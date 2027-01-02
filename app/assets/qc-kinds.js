/* QCalc: QC.kinds, what is typed into a box of a panel, in one table (2.6.0, D-269, D-274: handoff/it-keys/BEST.md). A box has the name of its kind and nothing else:
 *   data-bk="money"           the kind. The keys for it come up with the box (qc-keys.js); a kind that is not in the table stops tests/refactor/box-kinds.cjs
 *   data-bk-more="− ¥"        signs of this box beside those of the kind: a sum that may be below zero, the units of this tool, the letters of this formula. A space between two
 *   data-bk-only="g kg"       the signs of this box in place of those of the kind (the units of an amount)
 * No screen makes keys of its own. What a kind has:
 *   keys   its signs, a space between two, those typed most in front: a string, or a function of f (below). {} () P() are pairs, the caret goes between
 *   low    the two places between 0 and the key at the bottom right; without it ␣ (and ⏎ in a box of several lines), or . and the sign between thousands for a number
 *   num    true: for numbers: large digits in four columns, the signs in one line above them. Without it the signs are at the left of the digits
 *   abc    true: a page of the letters a to z
 *   im     the keyboard of the phone when it is chosen with ⌨: 'decimal', or 'email': the letters a to z in front, no kana. 'text' only for words in any language
 *   phone  true: that keyboard first
 * The digits are always 7 8 9 / 4 5 6 / 1 2 3 / 0, with ⌫ at the right of 9, ◀ ▶ under it and "Next" in the corner: in the same place for every kind.
 * f: { ja: the page is in Japanese, lang, cur: the money of the country (JPY), dec and group: the signs of a number, many: a box of several lines }.
 * A key shows what it is and types what TYPES says, or itself; "." types the decimal sign of the number format. AFTER: what comes after a number: with the whole of the box
 * selected, as it is when the box is entered, it goes behind it and does not take its place. */
(function () {
  const QC = window.QC = window.QC || {};
  const KINDS = {
    // a sum of money: 1500, 1500円, 1億2000万 (QalcCore.numbers.POLICY.money reads the words in Japanese, 円 of yen only)
    money: { num: true, im: 'decimal', keys: (f) => (f.ja ? (f.cur === 'JPY' ? '円 ' : '') + '万 億 000' : '00 000') },
    // the sets, one in a line; an expression of sets
    sets: { abc: true, im: 'email', keys: 'A B C D U = {} , .. ∅ ∪ ∩ − × | ∈' },
    setx: { abc: true, im: 'email', keys: 'A B C D U ∪ ∩ − Δ Aᶜ () × ∈ ∉ ⊆ ⊂ | P() {} ,' },
    // a formula of logic; premises ⊢ conclusion; a Karnaugh map; the names of its variables
    logic: { abc: true, im: 'email', keys: 'p q r s A B C ∧ ∨ ¬ → ↔ ⊕ () =' },
    infer: { abc: true, im: 'email', keys: 'p q r s A B C ∧ ∨ ¬ → ↔ ⊕ () ⊢ ,' },
    kmap: { abc: true, im: 'email', keys: 'A B C D Ā ¬ ∧ ∨ ⊕ () Σm() d() ΠM() + ,' },
    vars: { abc: true, im: 'email', keys: 'A B C D E F p q r s ,' }
  };
  const TYPES = { 'Ā': '\u0304', '=': ' = ', ',': ', ', '␣': ' ', '⏎': '\n', 'Aᶜ': 'ᶜ', '→': ' → ', '↔': ' ↔ ', '∧': ' ∧ ', '∨': ' ∨ ', '⊕': ' ⊕ ', '⊢': ' ⊢ ', '∪': ' ∪ ', '∩': ' ∩ ', '−': ' − ', 'Δ': ' Δ ', '×': ' × ', '∈': ' ∈ ', '∉': ' ∉ ', '⊆': ' ⊆ ', '⊂': ' ⊂ ' };
  const AFTER = /^(?:円|万|億|千|%|割|分|厘|株|個|人|年|00|000|[a-zA-Zµμ°²³/]{1,6})$/;
  const cut = (t) => String(t || '').split(/\s+/).filter(Boolean);
  QC.kinds = {
    KINDS,
    is: (name) => Object.prototype.hasOwnProperty.call(KINDS, name || ''),
    /** the keys of a box for the form f: { signs, low: two, num, abc } */
    of(box, f) {
      const k = KINDS[box.dataset.bk], d = box.dataset, many = box.tagName === 'TEXTAREA';
      const signs = (d.bkOnly !== undefined ? cut(d.bkOnly) : cut(typeof k.keys === 'function' ? k.keys(Object.assign({ many }, f)) : k.keys)).concat(cut(d.bkMore));
      let low = k.low ? cut(typeof k.low === 'function' ? k.low(Object.assign({ many }, f)) : k.low) : k.num ? ['.', many ? '⏎' : ','] : many ? ['␣', '⏎'] : ['␣'];
      if (/^\s$/.test(f.group)) low = low.filter((t) => t !== ',' || !k.num); // (thousands apart by a space: typed without it)
      const all = signs.filter((t) => !low.includes(t));
      while (low.length < 2 && all.length) low.push(all.pop());
      return { signs: all, low, num: !!k.num, abc: !!k.abc };
    },
    /** what the key t types into a box of this kind */
    types(t, box, f) {
      const num = !!box && !!(KINDS[box.dataset.bk] || {}).num;
      if (t === '.' && f) return f.dec;
      if (t === ',' && num && f) return f.group;
      if (t === '−' && num) return '-';
      return TYPES[t] === undefined ? t : TYPES[t];
    },
    after: (t) => AFTER.test(t)
  };
})();
