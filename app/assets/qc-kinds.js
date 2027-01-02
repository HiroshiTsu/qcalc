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
 *   phone  true: that keyboard first, with the signs in a row above it: names in any language with something between them
 *   words  true: that keyboard only, no keys of its own (a name, a search)
 *   names  true: names of the person's own are typed in it again and again (a state, a task, a place): those already in the boxes of the tool stand in a row above the keys
 *   digits the figures it takes, when not all (the others are not shown); hex: those of the base in data-bk-base, A to F with them in 16
 *   unit   true: its signs are units: after a figure with another unit one takes its place (500 g, then kg: 500 kg), a space before a name
 *   calc   true: for a box of the calculator's own keys (data-fk, qc-keys.js): the kind gives the row above them, what its first page has not; the letters of data-fk come first
 *   eqs    true: (calc) ^ and = stand first in that row and do not scroll away (the owner's request of 12-24)
 *   plain  true: a sign is typed as it is, without spaces
 *   whole  true: a key is the whole value (a currency), no digits
 *   abc1   true: the letters are shown first (a name)
 * The digits are always 7 8 9 / 4 5 6 / 1 2 3 / 0, with ⌫ at the right of 9, ◀ ▶ under it and "Next" in the corner: in the same place for every kind.
 * (handoff/it-keys/BEST.md has the kinds and the boxes of each.)
 * f: { ja: the page is in Japanese, lang, cur: the money of the country (JPY), dec and group: the signs of a number, many: a box of several lines }.
 * A key shows what it is and types what TYPES says, or itself; "." types the decimal sign of the number format. AFTER: what comes after a number: with the whole of the box
 * selected, as it is when the box is entered, it goes behind it and does not take its place. */
(function () {
  const QC = window.QC = window.QC || {};
  const KINDS = {
    // a sum of money: 1500, 1500円, 1億2000万 (QalcCore.numbers.POLICY.money reads the words in Japanese, 円 of yen only)
    money: { num: true, group: true, im: 'decimal', keys: (f) => (f.ja ? (f.cur === 'JPY' ? '円 ' : '') + '万 億 000' : '00 000') },
    // a number of things, without a decimal point; any number; a share of a hundred; a whole number with what it is worked out from (2^61 − 1)
    count: { num: true, im: 'numeric', low: '00 000', keys: '' },
    dec: { num: true, im: 'decimal', low: '. −', keys: '' },
    percent: { num: true, im: 'decimal', low: '. %', keys: '' },
    int: { num: true, im: 'email', low: '^ −', keys: '+ × ()' },
    // a number with a unit: the units of the box in data-bk-more, those used most in front
    amount: { num: true, unit: true, im: 'email', low: '.', keys: '' },
    span: { num: true, abc: true, im: 'text', low: '. ␣', keys: (f) => (f.ja ? '% h min s / 年 月' : '% h min s / year month') },
    // one value, which may be worked out: −2π, √(2)/2, 1e-10
    value: { num: true, im: 'email', low: '. −', keys: '/ ^ () √() π e × +' },
    // a number that may be very large or very small: 1e-10, 10^8, 5 × 10^8
    sci: { num: true, im: 'email', low: '. −', keys: 'e × ^' },
    // numbers one after the other, or a matrix, a row in a line; from … to
    list: { num: true, im: 'decimal', keys: (f) => '− / , ' + (f.many ? '␣ |' : ';'), low: (f) => (f.many ? '. ⏎' : '. ␣') },
    ratio: { plain: true, num: true, im: 'decimal', low: ': %', keys: '. /' },
    grid: { plain: true, num: true, im: 'email', low: '×', keys: ',' },
    fpoints: { num: true, im: 'text', low: '␣ ⏎', keys: 'EI EO EQ ILF EIF' },
    vector: { num: true, im: 'decimal', low: '. ␣', keys: '− # A B C D E F' },
    range: { plain: true, num: true, im: 'decimal', low: '. −', keys: '..' },
    // a date and several of them
    date: { plain: true, num: true, im: 'decimal', low: '- /', keys: 'today , ␣' },
    // a formula of x; one with inequalities; of letters, to be taken apart; a polynomial over the bits; x ≡ 1 (mod 4)
    fx: { abc: true, im: 'email', keys: 'x ² ^ + − × / √() () sin() cos() exp() ln() e π . | tan() log()' },
    fxy: { abc: true, im: 'email', keys: 'x y ² ^ + − × / √() () sin() cos() exp() ln() e π . |' },
    eq: { abc: true, im: 'email', keys: 'x y z = + − × / ^ . ≤ ≥ < > ()' },
    lp: { abc: true, im: 'email', keys: 'x y z + − ≤ ≥ = max min .' },
    arith: { abc: true, im: 'email', keys: 'a b c x + − × / ^ () A B C D' },
    poly: { abc: false, im: 'email', keys: 'x ^ +' },
    cong: { abc: true, im: 'email', keys: 'x ≡ (mod ) − ,' },
    // the bases, the bits, bytes, a format of bits, colours, permissions
    base: { plain: true, num: true, hex: true, im: 'email', low: '. −', keys: '' },
    ieee: { num: true, hex: true, im: 'email', low: '. −', keys: '0x / e inf nan' },
    mask: { plain: true, num: true, hex: true, im: 'email', low: '_ −', keys: '0x 0b ␣' },
    bits: { num: true, digits: '01', im: 'numeric', low: (f) => (f.many ? '␣ ⏎' : '␣'), keys: '' },
    hex: { plain: true, num: true, im: 'email', low: (f) => (f.many ? '␣ ⏎' : '␣ #'), keys: 'A B C D E F' },
    color: { plain: true, num: true, abc: true, im: 'email', low: '# ,', keys: 'a b c d e f rgb() hsl() % ␣' },
    bytes: { plain: true, num: true, abc: true, im: 'email', low: '␣ ⏎', keys: 'A B C D E F % +' },
    qformat: { plain: true, num: true, im: 'email', low: '.', keys: 'Q UQ Q15 Q3.12' },
    perm: { plain: true, num: true, im: 'email', low: ', -', keys: 'r w x s t u g o a = +' },
    // the addresses of a network
    ip: { plain: true, num: true, im: 'decimal', low: (f) => (f.many ? '. ⏎' : '. /'), keys: (f) => (f.many ? '/ ' : '') + '␣ /24 /16 /26 /30' },
    ip6: { plain: true, num: true, abc: true, im: 'email', low: ': /', keys: 'a b c d e f :: /64 . %' },
    // times: one with its date and its zone; the zone
    stamp: { plain: true, num: true, im: 'email', low: '- ⏎', keys: ': T Z + / . ␣' },
    // names: letters before figures (A 0.5, K1); values of names; the words of an input; one name of a state
    labels: { abc: true, names: true, im: 'text', keys: 'A B C D E F S T v , . / _ -' },
    flags: { plain: true, abc: true, im: 'email', keys: 'A E I N R W X = 0x 0b _ ,' },
    vals: { plain: true, abc: true, im: 'email', keys: 'A B C D E T F = . / _' },
    word: { abc: true, names: true, im: 'email', keys: 'a b c x y z A B S ( ) + -' },
    rel: { num: true, abc: true, im: 'text', low: '. ␣', keys: 'A B C | () / %' },
    // the machines and the graphs, one rule or one edge in a line
    states: { abc: true, names: true, im: 'email', keys: 'q a b c s t start accept → , ε : / - # _' },
    mealy: { abc: true, names: true, im: 'email', keys: 'S A B C q start / , → : - # _' },
    graph: { abc: true, names: true, im: 'text', keys: 'A B C D S T v - → : , . _' },
    pda: { abc: true, names: true, im: 'email', keys: 'q a b A Z start: accept: ε , → ( )' },
    turing: { abc: true, names: true, im: 'email', keys: 'q a b start: accept: reject: L R S , → _ * # - +' },
    // what a program or a structure of data does
    ops: { abc: true, im: 'email', keys: 'push pop enqueue dequeue append insert delete peek A B C' },
    call: { abc: true, im: 'email', keys: '() , { } " a b n − .' },
    code: { plain: true, phone: true, abc: true, im: 'text', keys: '← ○ ： : ( ) { } , + − × ÷ ≠ ≦ ≧ < > = [ ] /* //' },
    bnf: { abc: true, im: 'email', keys: '<> ::= → | S A a b ε " ( ) + - * / \'' },
    regex: { plain: true, abc: true, im: 'email', keys: '\\ [] () | * + ? . ^ $ {} - , \\d \\w \\s a b' },
    // an expression for all x, and where x runs; conditions with words; shapes moved
    pred: { abc: true, im: 'email', keys: 'x y ∀ ∃ () + − × ^ = ≠ < > ≤ ≥ ∧ ∨ ¬ →' },
    within: { plain: true, num: true, im: 'email', low: ', −', keys: '{} .. ∈' },
    cond: { abc: true, im: 'email', keys: 'A B C x y and or not () && || ! > < ≥ ≤ == _' },
    move: { plain: true, num: true, im: 'email', low: '. ⏎', keys: 'T R S H F ␣ − / Rx Ry Rz x y z =' },
    // names in any language with figures or signs: the phone's keyboard first. Words alone
    named: { phone: true, names: true, abc: true, im: 'text', keys: ', : . .. / = → - ≥ ≤ < >' },
    words: { words: true, im: 'text', keys: '' },
    latin: { words: true, im: 'url', keys: '' },
    // a fee: a sum or a part of the trade (0.1%)
    fee: { num: true, group: true, im: 'decimal', keys: (f) => (f.ja ? (f.cur === 'JPY' ? '円 ' : '') + '万 % 割' : '% 00') },
    // a number of shares; a number that is not below zero (years, a rate, a width); two numbers in a line (price and shares)
    shares: { num: true, group: true, im: 'decimal', low: '00 ,', keys: (f) => (f.ja ? '100 000 万 株' : '100 000') },
    pos: { num: true, group: true, im: 'decimal', keys: '' },
    pairs: { num: true, group: true, im: 'decimal', low: '␣ ⏎', keys: (f) => (f.ja ? '. 万' : '. ,') },
    // a value to convert: a number, or what is worked out (1/3, 2+3)
    conv: { num: true, plain: true, im: 'text', low: '. −', keys: '/ ␣ + × e ()' },
    // a day of the calendar, also in words; a time of the day or a length of time
    day: { num: true, plain: true, im: 'text', low: (f) => (/^(?:de|it|fr|es|pt|id)/.test(f.lang) ? '. -' : '- /'), keys: (f) => (TODAY[f.lang] || 'today') + (f.ja ? ' 令和 平成 昭和 年 月 日' : '') },
    time: { num: true, plain: true, im: 'text', low: ': 00', keys: (f) => (f.ja ? '午前 午後 時 分 半' : 'h m') },
    // the code of a currency; the name of a variable or a function
    currency: { whole: true, abc: true, im: 'email', keys: 'USD EUR JPY GBP CNY KRW TWD HKD SGD AUD CAD CHF INR IDR BRL MXN' },
    ident: { abc: true, abc1: true, im: 'email', keys: 'α β γ δ θ λ μ ρ σ φ ω Δ _' },
    // with the calculator's keys: a function; a value (π/2, √2, 2.5); a value with its unit (the units in data-bk-more); an answer or an equation; a cell of a table; a line of a memo
    cfx: { calc: true, eqs: true, im: 'text', keys: (f) => (f.many ? '⏎ ' : '') + 'sin cos tan e ln log |x| ,' },
    cval: { calc: true, im: 'text', keys: 'e sin cos tan ln' },
    cunit: { calc: true, im: 'text', keys: '' },
    ceq: { calc: true, eqs: true, im: 'text', keys: (f) => (f.many ? '⏎ ' : '') + ', < > ≦ ≧' },
    cell: { calc: true, im: 'text', keys: '↑ ↓ ← → ,' },
    note: { calc: true, im: 'text', keys: (f) => '= # ' + f.cur + ' to' },
    // the sets, one in a line; an expression of sets
    sets: { abc: true, im: 'email', keys: 'A B C D U = {} , .. a b c x y () . − … ∅' },
    setx: { abc: true, im: 'email', keys: 'A B C U x ∪ ∩ − Aᶜ () Δ × {} , | ∈ ∉ ⊆ ⊂ P() = > < ≤ ≥ mod' },
    // a formula of logic; premises ⊢ conclusion; a Karnaugh map; the names of its variables
    logic: { abc: true, im: 'email', keys: 'p q r s A B C ∧ ∨ ¬ → ↔ ⊕ () + \' ・ =' },
    infer: { abc: true, im: 'email', keys: 'p q r s A B C ∧ ∨ ¬ → ↔ ⊕ () ⊢ ,' },
    kmap: { abc: true, im: 'email', keys: 'A B C D \' Ā + Σm() d() ¬ ∧ ∨ ⊕ () ΠM() ・ ,' },
    vars: { abc: true, im: 'email', keys: 'x y z A B C D P Q R S p q ,' }
  };
  const TYPES = { '==': ' == ', mod: ' mod ', '+': ' + ', '≤': ' ≤ ', '≥': ' ≥ ', '<': ' < ', '>': ' > ', '≠': ' ≠ ', '≡': ' ≡ ', '::=': ' ::= ', '(mod': ' (mod ', '&&': ' && ', '||': ' || ', and: ' and ', or: ' or ', not: 'not ', max: 'max ', min: 'min ', start: 'start ', accept: 'accept ', 'start:': 'start: ', 'accept:': 'accept: ', push: 'push ', enqueue: 'enqueue ', append: 'append ', insert: 'insert ', delete: 'delete ', '<<': ' << ', '>>': ' >> ', 'Ā': '\u0304', '=': ' = ', ',': ', ', '␣': ' ', '⏎': '\n', 'Aᶜ': 'ᶜ', '→': ' → ', '↔': ' ↔ ', '∧': ' ∧ ', '∨': ' ∨ ', '⊕': ' ⊕ ', '⊢': ' ⊢ ', '∪': ' ∪ ', '∩': ' ∩ ', '−': ' − ', 'Δ': ' Δ ', '×': ' × ', '∈': ' ∈ ', '∉': ' ∉ ', '⊆': ' ⊆ ', '⊂': ' ⊂ ' };
  const TODAY = { ja: '今日', de: 'heute', es: 'hoy', fr: "aujourd'hui", it: 'oggi', id: 'hari␣ini', ko: '오늘', 'pt-BR': 'hoje', 'zh-TW': '今天' }; // (as parseDate of the dates reads them)
  const AFTER = /^(?:円|万|億|千|%|割|分|厘|株|個|개|人|年|月|日|時|時間|半|00|000|[a-zA-Zµμ°²³/·]{1,7})$/;
  const cut = (t) => String(t || '').split(/\s+/).filter(Boolean);
  const FIGURES = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const kind = (box) => (box && Object.prototype.hasOwnProperty.call(KINDS, box.dataset.bk || '') ? KINDS[box.dataset.bk] : null);
  // the units typed for a quantity of the formulas of physics, those used most in front (D-278: kΩ and µF, not Ω and F alone)
  const UNITS = { 'm/s': 'm/s km/h', m: 'm cm mm km nm', s: 's ms min h', kg: 'kg g t mg', N: 'N kN mN', J: 'J kJ eV kWh', W: 'W kW mW MW', Pa: 'Pa kPa hPa MPa', 'm^3': 'm³ L cm³', K: 'K °C', Hz: 'Hz kHz MHz GHz', cm: 'cm mm m', V: 'V mV kV', 'Ω': 'Ω kΩ MΩ', A: 'A mA µA', 'm^2': 'm² cm² mm²', C: 'C µC nC mC', F: 'F µF nF pF', T: 'T mT µT', mol: 'mol mmol', 'm/s^2': 'm/s²' };
  QC.kinds = {
    KINDS,
    units: (u) => UNITS[u] || '',
    is: (name) => Object.prototype.hasOwnProperty.call(KINDS, name || ''),
    /** a column of a table of a memo holds words: the first one, or one with something that does not begin as a number does */
    said: (j, cells) => { const l = cells.filter((x) => String(x || '').trim()); return l.length ? l.some((x) => !/^\s*[-−+(.,#√π$€£¥\d\uFF10-\uFF19]/.test(x)) : j === 0; },
    /** a property of the kind of a box */
    has: (box, what) => !!(box && KINDS[box.dataset.bk] && KINDS[box.dataset.bk][what]),
    /** has the box keys of its own (the words have the phone's keyboard only) */
    own: (box) => { const k = kind(box); return !!k && !k.words; },
    /** the keys of a box for the form f: { signs, low: two, digits, num, abc } */
    of(box, f) {
      const k = kind(box), d = box.dataset, many = box.tagName === 'TEXTAREA', g = Object.assign({ many }, f);
      let signs = (d.bkOnly !== undefined ? cut(d.bkOnly) : cut(typeof k.keys === 'function' ? k.keys(g) : k.keys)).concat(cut(d.bkMore)), digits = k.digits || '0123456789', abc = !!k.abc;
      if (k.calc || k.words || k.whole) return { signs, low: [], digits: '', num: false, abc: !!k.whole, whole: !!k.whole };
      if (k.hex) { const n = Number(d.bkBase) || 16; digits = FIGURES.slice(0, Math.min(n, 10)); if (n <= 16) signs = Array.from(FIGURES.slice(10, Math.max(10, n))).concat(signs); else abc = true; } // num-ok: count (the base)
      if (k.unit) signs = cut(d.bkMore);
      let low = k.low !== undefined ? cut(typeof k.low === 'function' ? k.low(g) : k.low) : k.num ? ['.', many ? '⏎' : ','] : many ? ['␣', '⏎'] : ['␣'];
      if (k.group && /^\s$/.test(f.group)) low = low.filter((t) => t !== ','); // (thousands apart by a space: typed without it)
      const all = signs.filter((t, i) => !low.includes(t) && signs.indexOf(t) === i);
      while (low.length < 2 && all.length && !k.digits) low.push(all.pop());
      return { signs: all, low, digits, num: !!k.num, abc };
    },
    /** what the key t types into a box of this kind */
    types(t, box, f) {
      const k = kind(box) || {};
      if (t === '␣' || t === '⏎') return TYPES[t];
      if (t === 'today') return f ? f.today() : t;
      if (/.␣./.test(t)) return t.replace(/␣/g, ' ');
      if (t === '.' && f && !/^(?:ip|regex|code|labels|named|day|time)$/.test(box ? box.dataset.bk : '')) return f.dec;
      if (t === ',' && f && k.group) return f.group;
      if (t === ',' && f && (k.num || k.plain)) return f.dec === ',' && !k.plain ? ';' : ',';
      if (/^[−+]$/.test(t) && k.num && box.dataset.bk !== 'int') return t === '+' ? t : '-';
      if (k.unit && /^[a-zA-Zµ個개]/.test(t)) return ' ' + t;
      return k.plain || TYPES[t] === undefined ? t : TYPES[t];
    },
    after: (t, box) => AFTER.test(t) && !(box && t === '00' && QC.kinds.has(box, 'plain')),
    /** the names already in the texts of a tool, for a box of such a kind, the one typed last in front: [what stands before the caret of the name begun, the names that go on with it] */
    names(box, texts) {
      const k = kind(box), v = box.value, at = box.selectionStart === null ? v.length : box.selectionStart, begun = (/[\p{L}\p{N}_]*$/u.exec(v.slice(0, at)) || [''])[0]; // regex-ok: a name in the box of a tool, no expression of the engine
      if (!k || !k.names || /^[\p{L}\p{N}_]/u.test(v.slice(at))) return [begun, []]; // regex-ok: a name in the box of a tool, no expression of the engine
      const own = new Set((v.slice(at - begun.length, at) ? [begun] : [])), out = new Map();
      for (const t of texts) for (const line of String(t).split('\n')) if (!/^\s*#/.test(line)) for (const w of line.match(/\p{L}[\p{L}\p{N}_]+/gu) || []) if (!/^(?:start|accept|reject|final)$/.test(w) && !own.has(w)) { const n = out.get(w) || 0; out.delete(w); out.set(w, n + 1); } // regex-ok: a name in the box of a tool, no expression of the engine
      return [begun, Array.from(out.keys()).reverse().filter((w) => w.startsWith(begun)).slice(0, 12)];
    },
    /** the text before the caret without the unit at its end, for a box of units: another one takes its place */
    bare(box, text) {
      const k = kind(box), u = k && k.unit ? cut(box.dataset.bkMore).filter((t) => /[a-zA-Z%個개]/.test(t)).sort((a, b) => b.length - a.length).find((t) => text.endsWith(t) && /[\d\s]$/.test(text.slice(0, -t.length))) : '';
      return u ? text.slice(0, -u.length).replace(/\s+$/, '') : text;
    }
  };
})();
