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
 *   calc   true: for a box of the calculator's own keys (data-fk, qc-keys.js): the kind gives the row above them, what its first page has not; the letters of data-fk come first
 *   plain  true: "." is a point in every number format (a date: 19.11.2026)
 *   whole  true: a key is the whole value (a currency), no digits
 *   abc1   true: the letters are shown first (a name)
 *   apart  true: a word after the figure has a space before it (500 g)
 *   words  true: words in any language: the phone's keyboard only
 * The digits are always 7 8 9 / 4 5 6 / 1 2 3 / 0, with ⌫ at the right of 9, ◀ ▶ under it and "Next" in the corner: in the same place for every kind.
 * f: { ja: the page is in Japanese, lang, cur: the money of the country (JPY), dec and group: the signs of a number, many: a box of several lines }.
 * A key shows what it is and types what TYPES says, or itself; "." types the decimal sign of the number format. AFTER: what comes after a number: with the whole of the box
 * selected, as it is when the box is entered, it goes behind it and does not take its place. */
(function () {
  const QC = window.QC = window.QC || {};
  const KINDS = {
    // a sum of money: 1500, 1500円, 1億2000万 (QalcCore.numbers.POLICY.money reads the words in Japanese, 円 of yen only)
    money: { num: true, im: 'decimal', keys: (f) => (f.ja ? (f.cur === 'JPY' ? '円 ' : '') + '万 億 000' : '00 000') },
    // a fee: a sum or a part of the trade (0.1%)
    fee: { num: true, im: 'decimal', keys: (f) => (f.ja ? (f.cur === 'JPY' ? '円 ' : '') + '万 % 割' : '% 00') },
    // a number of shares; a whole number of people, of days, of digits; a number that is not below zero (years, a rate, a width); a rate in %
    shares: { num: true, im: 'decimal', low: '00 000', keys: (f) => (f.ja ? '100 万 株' : '100') },
    count: { num: true, im: 'numeric', low: '00 000', keys: '' },
    pos: { num: true, im: 'decimal', keys: '' },
    percent: { num: true, im: 'decimal', low: '. %', keys: '' },
    // an amount with its unit (the unit price); two numbers in a line (price and shares)
    amount: { num: true, apart: true, im: 'text', keys: (f) => 'g kg mg mL L ' + (/^(?:ja|zh)/.test(f.lang) ? '個' : f.lang === 'ko' ? '개' : f.lang === 'de' ? 'Stück' : 'pcs') },
    pairs: { num: true, im: 'decimal', low: '␣ ⏎', keys: (f) => (f.ja ? '. 万' : '. ,') },
    // a value to convert: a number, or what is worked out (1/3, 2+3)
    conv: { num: true, im: 'text', low: '. −', keys: '/ × + ( ) ^' },
    // a day; a time of the day or a length of time
    date: { num: true, plain: true, im: 'text', low: (f) => (/^(?:de|it|fr|es|pt|id)/.test(f.lang) ? '. -' : '- /'), keys: (f) => (TODAY[f.lang] || 'today') + (f.ja ? ' 令和 平成 昭和 年 月 日' : '') },
    time: { num: true, plain: true, im: 'text', low: ': 00', keys: (f) => (f.ja ? '午前 午後 時 分 半' : 'h m') },
    // the code of a currency; the name of a variable or a function; words
    currency: { whole: true, abc: true, im: 'email', keys: 'USD EUR JPY GBP CNY KRW TWD HKD SGD AUD CAD CHF INR IDR BRL MXN' },
    ident: { abc: true, abc1: true, im: 'email', keys: 'α β γ δ θ λ μ ρ σ φ ω Δ _' },
    words: { words: true, im: 'text', keys: '' },
    // with the calculator's keys: a function; a value (π/2, √2, 2.5); a value with its unit (the units in data-bk-more); an answer or an equation; a cell of a table; a line of a memo
    fx: { calc: true, im: 'text', keys: (f) => (f.many ? '⏎ ' : '') + 'sin cos tan e ln = ,' },
    value: { calc: true, im: 'text', keys: 'e sin cos tan ln' },
    valueu: { calc: true, im: 'text', keys: '' },
    eq: { calc: true, im: 'text', keys: (f) => (f.many ? '⏎ ' : '') + '= , < > ≦ ≧' },
    cell: { calc: true, im: 'text', keys: '↑ ↓ ← →' },
    note: { calc: true, im: 'text', keys: (f) => '= # ' + f.cur + ' to' },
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
  const TODAY = { ja: '今日', de: 'heute', es: 'hoy', fr: "aujourd'hui", it: 'oggi', id: 'hari␣ini', ko: '오늘', 'pt-BR': 'hoje', 'zh-TW': '今天' }; // (as parseDate of the dates reads them)
  const AFTER = /^(?:円|万|億|千|%|割|分|厘|株|個|개|人|年|月|日|時|半|00|000|[a-zA-Zµμ°²³/]{1,6})$/;
  const cut = (t) => String(t || '').split(/\s+/).filter(Boolean);
  QC.kinds = {
    KINDS,
    is: (name) => Object.prototype.hasOwnProperty.call(KINDS, name || ''),
    /** a column of a table of a memo holds words: the first one, or one with something that does not begin as a number does */
    said: (j, cells) => { const l = cells.filter((x) => String(x || '').trim()); return l.length ? l.some((x) => !/^\s*[-−+(.,#√π$€£¥\d\uFF10-\uFF19]/.test(x)) : j === 0; },
    /** a property of the kind of a box */
    has: (box, what) => !!(box && KINDS[box.dataset.bk] && KINDS[box.dataset.bk][what]),
    /** the keys of a box for the form f: { signs, low: two, num, abc } */
    of(box, f) {
      const k = KINDS[box.dataset.bk], d = box.dataset, many = box.tagName === 'TEXTAREA';
      const signs = (d.bkOnly !== undefined ? cut(d.bkOnly) : cut(typeof k.keys === 'function' ? k.keys(Object.assign({ many }, f)) : k.keys)).concat(cut(d.bkMore));
      if (k.calc || k.words) return { signs, low: [], num: false, abc: false };
      if (k.whole) return { signs, low: [], num: false, abc: !!k.abc, whole: true };
      let low = k.low ? cut(typeof k.low === 'function' ? k.low(Object.assign({ many }, f)) : k.low) : k.num ? ['.', many ? '⏎' : ','] : many ? ['␣', '⏎'] : ['␣'];
      if (/^\s$/.test(f.group)) low = low.filter((t) => t !== ',' || !k.num); // (thousands apart by a space: typed without it)
      const all = signs.filter((t) => !low.includes(t));
      while (low.length < 2 && all.length) low.push(all.pop());
      return { signs: all, low, num: !!k.num, abc: !!k.abc };
    },
    /** what the key t types into a box of this kind */
    types(t, box, f) {
      const num = !!box && !!(KINDS[box.dataset.bk] || {}).num;
      if (t === '.' && f && !(num && KINDS[box.dataset.bk].plain)) return f.dec;
      if (/.␣./.test(t)) return t.replace(/␣/g, ' ');
      if (t === ',' && num && f) return f.group;
      if (t === '−' && num) return '-';
      if (num && KINDS[box.dataset.bk].apart && /^[^\d\s.,−]/.test(t)) return ' ' + t;
      return TYPES[t] === undefined ? t : TYPES[t];
    },
    after: (t, box) => AFTER.test(t) && !(box && t === '00' && QC.kinds.has(box, 'plain'))
  };
})();
