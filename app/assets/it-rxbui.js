'use strict';
/* QCalc 2.6.0 (D-260) — the screen "Build" of the tool of regular expressions: the expression in the colours of its parts, one sentence that
 * reads it, the parts to choose and change, examples that should and should not match, parts made from examples, examples at the edges, and
 * writings that often go wrong. What needs no screen is it-rxb.js; the tool (it.js, tools.regex) opens this and shows the rest below.
 *
 * One truth: the expression. Every edit writes it, and the parts, the sentence and the matches shown are those of what was written; while a
 * part is not filled in there is no expression, and nothing is matched. */
(function () {
  const Q = window.QIT, H = Q.h, C = Q._.conv, R = Q._.rxb;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, field, block, fold, answerBar, errText } = H;
  const KEEP = 60, SHOWN = 40; // (steps back; example lines shown)
  const seen = (t) => t.replace(/ /g, '␣').replace(/\u3000/g, '⎵').replace(/\n/g, '↵').replace(/\t/g, '⇥');

  // ------------------------------------------------------------ the words
  const andList = (l) => l.join(T('t.x.d3bc9a', ', ', '・'));
  const cnt = (q) => (q.min === q.max ? TF('t.x.0b0c6f', '{0}', '{0} 個', q.min) : q.max === Infinity ? TF('t.or-more.0ee405', '{0} or more', '{0} 個以上', q.min) : TF('t.to.2e6026', '{0} to {1}', '{0}〜{1} 個', q.min, q.max));
  const tms = (q) => (q.min === q.max ? TF('t.times.72f0ed', '{0} times', '{0} 回', q.min) : q.max === Infinity ? TF('t.or-more-times.ebbd5d', '{0} or more times', '{0} 回以上', q.min) : TF('t.to-times.d6344f', '{0} to {1} times', '{0}〜{1} 回', q.min, q.max));
  const maybe = (q) => q.min === 0 && q.max === 1;
  const single = (q) => maybe(q) || q.min === 1 && q.max === 1;
  const jaNames = (l) => andList(l.map((x) => (x === 'hira' ? T('t.hiragana.b5f4fa', 'hiragana', 'ひらがな') : x === 'kata' ? T('t.katakana.2a2106', 'katakana', 'カタカナ') : T('t.kanji.1577bb', 'kanji', '漢字'))));
  const charsOf = (f) => { const a = Array.from(f), out = []; for (let i = 0; i < a.length; i++) { if (a[i + 1] === '-' && i + 2 < a.length && R.fromField(a.slice(i, i + 3).join('')).length === 1 && /[\p{L}\p{N}]/u.test(a[i])) { out.push(a[i] + '–' + a[i + 2]); i += 2; } else out.push(seen(a[i])); } return out.join(' '); }; // regex-ok: one character of a field
  // (letters and digits by their names: A–Z a–z 0–9 _ . is "letters digits _ .")
  const chars = (f) => { let g = f; const out = [], cut = (l, w) => { if (l.every((x) => g.indexOf(x) >= 0)) { for (const x of l) g = g.replace(x, ''); out.push(w); } }; cut(['A-Z', 'a-z'], T('t.letters.bef21e', 'letters', '英字')); cut(['0-9'], T('t.digits.1cc8d4', 'digits', '数字')); return out.concat(g ? [charsOf(g)] : []).join(' '); };
  function rangeWords(p) {
    const t = TF('t.a-number-from-to.520e3b', 'a number from {0} to {1}', '{0}〜{1} の数', p.lo, p.hi), w = String(p.hi).length;
    if (p.zero === 'no' || String(p.lo).length === w) return t;
    const ex = String(p.lo).padStart(w, '0');
    return p.zero === 'pad' ? TF('t.always-digits.0fc6d0', '{0} (always {1} digits: {2})', '{0}（いつも {1} けた：{2}）', t, w, ex) : TF('t.a-0-may-come-first.53edca', '{0} (a 0 may come first: {1})', '{0}（前に 0 を付けてもよい：{1}）', t, ex);
  }
  // a part without its count (one of it), and with a count n of characters
  function noun(s, n) {
    const p = s.p;
    switch (s.k) {
      case 'digit': return n ? TF('t.digits.bce715', '{0} digits', '数字 {0}', n) : T('t.a-digit.7d0468', 'a digit', '数字 1 個');
      case 'letter': return p.how === 'up' ? (n ? TF('t.capital-letters.4f2a3d', '{0} capital letters', '英字の大文字 {0}', n) : T('t.a-capital-letter.b486f1', 'a capital letter', '英字の大文字 1 個')) : p.how === 'low' ? (n ? TF('t.small-letters.5f8223', '{0} small letters', '英字の小文字 {0}', n) : T('t.a-small-letter.e0380a', 'a small letter', '英字の小文字 1 個')) : n ? TF('t.letters-a-z-a-z.7f10f9', '{0} letters (A–Z, a–z)', '英字 {0}', n) : T('t.a-letter-a-z-a-z.dbae35', 'a letter (A–Z, a–z)', '英字 1 個');
      case 'alnum': return p.how === 'up' ? (n ? TF('t.capital-letters-or-digits.5d3a3d', '{0} capital letters or digits', '英字の大文字か数字 {0}', n) : T('t.a-capital-letter-or-a-digit.39897b', 'a capital letter or a digit', '英字の大文字か数字 1 個')) : p.how === 'low' ? (n ? TF('t.small-letters-or-digits.a6b15c', '{0} small letters or digits', '英字の小文字か数字 {0}', n) : T('t.a-small-letter-or-a-digit.80a401', 'a small letter or a digit', '英字の小文字か数字 1 個')) : n ? TF('t.letters-or-digits.1e659a', '{0} letters or digits', '英数字 {0}', n) : T('t.a-letter-or-a-digit.130ccd', 'a letter or a digit', '英数字 1 個');
      case 'space': return n ? TF('t.spaces.456509', '{0} spaces', '空白 {0}', n) : T('t.a-space.352988', 'a space', '空白 1 個');
      case 'any': return (n ? TF('t.characters-of-any-kind.bdc9ac', '{0} characters of any kind', '何でもよい文字 {0}', n) : T('t.one-character-of-any-kind.eb4543', 'one character of any kind', '何でもよい文字 1 個')) + (p.nl ? T('t.a-new-line-too.2218ea', ' (a new line too)', '（改行も）') : '');
      case 'ja': return n ? TF('t.characters-of.56c695', '{0} characters of {1}', '{1} {0}', n, jaNames(p.kinds)) : TF('t.one-character-of.f1cfca', 'one character of {0}', '{0} 1 個', jaNames(p.kinds));
      case 'oneof': return n ? TF('t.characters-each-one-of.5c18f6', '{0} characters, each one of {1}', '{1} のどれかの文字 {0}', n, chars(p.chars)) : TF('t.one-of-the-characters.8bd4e3', 'one of the characters {0}', '{0} のどれか 1 文字', chars(p.chars));
      case 'notof': return n ? TF('t.characters-other-than.b3f68a', '{0} characters other than {1}', '{1} 以外の文字 {0}', n, chars(p.chars)) : TF('t.one-character-other-than.a12a81', 'one character other than {0}', '{0} 以外の 1 文字', chars(p.chars));
      case 'fixed': return TF('t.x.3aa694', '“{0}”', '「{0}」', seen(p.text));
      case 'words': return p.list.filter((w) => w !== '').map((w) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(w))).join(T('t.or.439ac6', ' or ', ' か '));
      case 'range': return rangeWords(p);
    }
    return '';
  }
  // the words of a part kept as written
  function rawWords(s) {
    const has = { '(?=.*\\d)': () => T('t.somewhere-a-digit.5b0315', 'somewhere a digit', 'どこかに数字が 1 つ以上'), '(?=.*[a-z])': () => T('t.somewhere-a-small-letter.0c8f18', 'somewhere a small letter', 'どこかに小文字が 1 つ以上'), '(?=.*[A-Z])': () => T('t.somewhere-a-capital-letter.eaff36', 'somewhere a capital letter', 'どこかに大文字が 1 つ以上'), '(?=.*[!-/:-@\\[-`{-~])': () => T('t.somewhere-a-sign.3a341a', 'somewhere a sign', 'どこかに記号が 1 つ以上') };
    if (has[s.base]) return has[s.base]();
    if (s.why === 'start') return T('t.the-start-of-the-string.c4e91e', 'the start of the string', '文字列の最初');
    if (s.why === 'end') return T('t.the-end-of-the-string.9571d8', 'the end of the string', '文字列の最後');
    if (s.why === 'note') return T('t.a-comment-it-matches-nothing.866ff7', 'a comment (it matches nothing)', '注釈（何にも合わせない）');
    if (s.why === 'glue') return T('t.nothing-the-empty-string.766043', 'nothing (the empty string)', '何もない（空文字列）');
    if (s.why === 'flags') {
      const m = /^\(\?([a-z]*)(?:-([a-z]*))?\)$/.exec(s.base) || ['', '', ''], on = m[1] || '', off = m[2] || '', l = [];
      if (/i/.test(on)) l.push(T('t.from-here-capital-and-small.3ded11', 'from here: capital and small letters are the same', 'ここから、大文字と小文字を区別しない'));
      if (/i/.test(off)) l.push(T('t.from-here-capital-and-small.ec31a1', 'from here: capital and small letters are different', 'ここから、大文字と小文字を区別する'));
      if (/s/.test(on)) l.push(T('t.from-here-takes-a-new-line.906e46', 'from here: “.” takes a new line too', 'ここから、. は改行にも合う'));
      if (/s/.test(off)) l.push(T('t.from-here-takes-no-new-line.2184de', 'from here: “.” takes no new line', 'ここから、. は改行に合わない'));
      if (/m/.test(on)) l.push(T('t.from-here-and-are-the-start.31b2d5', 'from here: ^ and $ are the start and end of each line', 'ここから、^ と $ は各行の最初と最後'));
      if (/m/.test(off)) l.push(T('t.from-here-and-are-the-start.4a83fb', 'from here: ^ and $ are the start and end of the string', 'ここから、^ と $ は文字列の最初と最後'));
      return l.join(T('t.x.d3bc9a', ', ', '・')) || s.base;
    }
    if (!s.node) return s.base;
    const t = s.node, w = C.rxMean(t);
    return (t.anchS ? T('t.the-start-of-the-string.c4e91e', 'the start of the string', '文字列の最初') + T('t.then.b4df91', ', then ', '、次に') : '') + (t.anchE || t.anchS || t.t === 'look' ? TF('t.x.62c02d', '({0})', '（{0}）', w) : w) + (t.anchE ? T('t.then.b4df91', ', then ', '、次に') + T('t.the-end-of-the-string.9571d8', 'the end of the string', '文字列の最後') : '');
  }
  const lettersIn = (s) => s.k === 'letter' || s.k === 'alnum' || /[\p{Ll}\p{Lu}]/u.test(s.p.text || s.p.chars || (s.p.list || []).join(''));
  function words(s, nums) {
    if (s.k === 'raw') return rawWords(s);
    const q = s.q, byTimes = s.k === 'fixed' || s.k === 'words' || s.k === 'range' || s.k === 'group' || s.k === 'or';
    let t;
    if (s.k === 'or') { t = s.alts.map((l) => (l.length ? l.map((x) => words(x, nums)).join(T('t.then.b4df91', ', then ', '、次に')) : T('t.nothing.0feca7', 'nothing', '何もない'))).map((x) => TF('t.x.62c02d', '({0})', '（{0}）', x)).join(T('t.or.439ac6', ' or ', ' か ')); } else if (s.k === 'group') { t = s.inner.length ? s.inner.map((x) => words(x, nums)).join(T('t.then.b4df91', ', then ', '、次に')) : T('t.nothing-yet.0103f8', '(nothing yet)', '（まだ空）'); t = TF('t.x.62c02d', '({0})', '（{0}）', t); } else t = noun(s, single(q) || byTimes ? null : cnt(q));
    if (byTimes && !single(q)) t = s.k === 'words' || s.k === 'or' ? TF('t.x.9aa5bb', '({0}) {1}', '（{0}）を {1}', t, tms(q)) : TF('t.x.b245f5', '{0} {1}', '{0}を {1}', t, tms(q));
    if (maybe(q)) t = TF('t.may-be-missing.767c71', '{0} (may be missing)', '{0}（なくてもよい）', t);
    if (q.lazy && q.src) t += T('t.as-few-as-can-be.65b38e', ' (as few as can be)', '（できるだけ少なく）');
    if (s.ci && lettersIn(s) || s.p.flags && /i/.test(s.open.split('-')[0])) t += T('t.ignoring-case.f92100', ' (ignoring case)', '（大文字・小文字を区別しない）');
    if (R.isCap(s.open)) { const n = nums[s.id], nm = R.nameOf(s.open); t = TF('t.kept-as.b1c87b', '{0} (kept as {1})', '{0}（{1} として取り出せる）', t, nm ? nm : '$' + n); }
    return t;
  }
  function sentence(m, find) {
    // ((D-261) conditions on the whole are no order: "somewhere a digit and a small letter, 8 or more characters in all")
    const c = R.condOf(R.write(m));
    if (c) {
      const l = [[c.d, T('t.a-digit.7d0468', 'a digit', '数字')], [c.l, T('t.a-small-letter.e0380a', 'a small letter', '小文字')], [c.u, T('t.a-capital-letter.b486f1', 'a capital letter', '大文字')], [c.s, T('t.a-sign.7289b1', 'a sign', '記号')]].filter((x) => x[0]).map((x) => x[1]).join(T('t.x.d3bc9a', ', ', '、'));
      const n = c.max === Infinity ? TF('t.or-more-characters.8a8526', '{0} or more characters', '{0} 文字以上', c.min) : c.min === c.max ? TF('t.characters.b4592f', '{0} characters', '{0} 文字', c.min) : TF('t.to-characters.85a777', '{0} to {1} characters', '{0}〜{1} 文字', c.min, c.max), has = l;
      return (c.ascii ? TF('t.somewhere-there-must-be-in.6f54f9', 'Somewhere there must be: {0}. In all {1}, only letters, digits and signs.', 'どこかに{0}が 1 つ以上ずつあり、全体で {1}。英字・数字・記号だけ。', has, n) : TF('t.somewhere-there-must-be-in.d2d47f', 'Somewhere there must be: {0}. In all {1}.', 'どこかに{0}が 1 つ以上ずつあり、全体で {1}。', has, n));
    }
    const nums = R.numbers(m), t = m.segs.map((s) => words(s, nums)).join(T('t.then.b4df91', ', then ', '、次に'));
    return find ? TF('t.anywhere-in-the-text.d43765', 'Anywhere in the text: {0}.', '文字列の中のどこかに：{0}。', t) : TF('t.the-whole-text-is.f5127e', 'The whole text is: {0}.', '文字列全体が：{0}。', t);
  }

  // ------------------------------------------------------------ the kinds, the counts, the samples
  const KINDS = () => [['fixed', T('t.fixed-text.ab18dc', 'Fixed text', '決まった文字')], ['digit', T('t.digits.2260ce', 'Digits', '数字')], ['letter', T('t.letters.6a37a6', 'Letters', '英字')], ['alnum', T('t.letters-and-digits.8478fe', 'Letters and digits', '英数字')], ['oneof', T('t.one-of-these-characters.a0c7e7', 'One of these characters', 'どれか 1 文字')], ['notof', T('t.any-but-these.db6838', 'Any but these', 'これ以外の 1 文字')], ['words', T('t.one-of-these-words.bcb630', 'One of these words', 'どれかの言葉')], ['range', T('t.range-of-numbers.caef81', 'Range of numbers', '数の範囲')],
    ['space', T('t.spaces.9b584b', 'Spaces', '空白')], ['any', T('t.any-character.a1d2a7', 'Any character', '何でも 1 文字')], ['ja', T('t.japanese-characters.7f59c7', 'Japanese characters', '日本語')], ['group', T('t.group.171a06', 'Group', 'まとまり')], ['or', T('t.one-of-some-forms.b122a5', 'One of some forms', 'どれかの形')]];
  const START = { fixed: { text: '-' }, letter: { how: 'both' }, alnum: { how: 'both' }, oneof: { chars: '-/' }, notof: { chars: ',' }, words: { list: ['jpg', 'png'] }, range: { lo: 1, hi: 12, zero: 'no' }, ja: { kinds: ['hira', 'kata', 'kanji'] }, group: {}, or: {} };
  const COUNTS = () => [['1', T('t.one.fe05bc', 'one', '1 個'), { min: 1, max: 1 }], ['?', T('t.one-or-none.579ff2', 'one or none', 'なくてもよい'), { min: 0, max: 1 }], ['+', T('t.one-or-more.62a968', 'one or more', '1 個以上'), { min: 1, max: Infinity }], ['*', T('t.none-or-more.448823', 'none or more', '0 個以上'), { min: 0, max: Infinity }], ['n', T('t.exactly-n.653972', 'exactly n', 'ちょうど n 個'), null], ['nm', T('t.from-n-to-m.0928d6', 'from n to m', 'n 個から m 個'), null]];
  const countOf = (q) => (q.min === 1 && q.max === 1 ? '1' : maybe(q) ? '?' : q.min === 1 && q.max === Infinity ? '+' : q.min === 0 && q.max === Infinity ? '*' : q.min === q.max ? 'n' : 'nm');
  // the samples, those of the place by the language of the page: [name, expression, good, bad, note]
  function samples() {
    const L = document.documentElement.lang || 'en', by = (o) => o[L] || o[L.split('-')[0]] || o.en;
    const date = by({ en: ['(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\\d|3[01])/\\d{4}', '12/31/2026', '13/01/2026'], ja: ['\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', '2026-12-31', '2026-13-01'], ko: ['\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', '2026-12-31', '2026-13-01'], zh: ['\\d{4}/(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\\d|3[01])', '2026/12/31', '2026/13/01'],
      de: ['(?:0[1-9]|[12]\\d|3[01])\\.(?:0[1-9]|1[0-2])\\.\\d{4}', '31.12.2026', '31.13.2026'], es: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], fr: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], it: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], pt: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], id: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'] });
    const phone = by({ en: ['\\d{3}-\\d{3}-\\d{4}', '212-555-0123', '555-0123'], ja: ['0\\d{1,4}-\\d{1,4}-\\d{4}', '03-1234-5678\n090-1234-5678\n0120-12-3456', '3-1234-5678\n03-1234-567'], ko: ['01\\d-\\d{3,4}-\\d{4}', '010-1234-5678', '010-12-5678'], zh: ['09\\d{2}-\\d{3}-\\d{3}', '0912-345-678', '912-345-678'], de: ['0\\d{2,4} \\d{4,8}', '030 1234567', '30 1234567'], es: ['[679]\\d{8}', '612345678', '512345678'], fr: ['0\\d(?: \\d{2}){4}', '01 23 45 67 89', '01 23 45 67'], it: ['3\\d{2} \\d{6,7}', '312 3456789', '212 3456789'], pt: ['\\(\\d{2}\\) 9\\d{4}-\\d{4}', '(11) 91234-5678', '11 91234-5678'], id: ['08\\d{2}-\\d{4}-\\d{3,5}', '0812-3456-7890', '812-3456-7890'] });
    const zip = by({ en: ['\\d{5}(?:-\\d{4})?', '10001\n10001-1234', '1000'], ja: ['\\d{3}-\\d{4}', '440-0001', '4400001'], zh: ['\\d{3}(?:\\d{2,3})?', '100\n100001', '1000'], pt: ['\\d{5}-\\d{3}', '01310-100', '01310100'], de: ['\\d{5}', '10115', '1011'] , ko: ['\\d{5}', '03187', '3187'], es: ['\\d{5}', '28013', '2801'], fr: ['\\d{5}', '75001', '7500'], it: ['\\d{5}', '00184', '0184'], id: ['\\d{5}', '10110', '1011'] });
    const money = by({ en: ['\\d{1,3}(?:,\\d{3})*\\.\\d{2}', '1,234.50\n0.99', '1234,50\n1,23.00'], ja: ['\\d{1,3}(?:,\\d{3})*円', '1,980円\n500円', '19,80円\n1980'], ko: ['\\d{1,3}(?:,\\d{3})*원', '12,000원\n500원', '12,00원'], zh: ['NT\\$\\d{1,3}(?:,\\d{3})*', 'NT$1,200\nNT$50', 'NT$12,00'], fr: ['\\d{1,3}(?: \\d{3})*,\\d{2}', '1 234,50\n0,99', '1.234,50'], de: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], es: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], it: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], pt: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], id: ['Rp\\d{1,3}(?:\\.\\d{3})*', 'Rp15.000\nRp500', 'Rp15.00'] });
    const b = '(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)';
    return [[T('t.phone-number.8961d3', 'Phone number', '電話番号'), ...phone], [T('t.postal-code.d7432c', 'Postal code', '郵便番号'), ...zip], [T('t.date.eb9a4b', 'Date', '日付'), ...date, T('t.the-numbers-of-the-month-and.ebac65', 'The numbers of the month and the day are checked, not whether the day exists (February 30).', '月と日の数の範囲だけを確かめます。2 月 30 日のような、ない日付にも合います。')],
      [T('t.time.6c82e6', 'Time', '時刻'), '(?:[01]\\d|2[0-3]):[0-5]\\d', '09:30\n23:59', '24:00\n9:30'], [T('t.ip-address.99a1ca', 'IP address', 'IP アドレス'), '(?:' + b + '\\.){3}' + b, '192.168.0.1\n8.8.8.8', '256.1.1.1\n1.2.3'], [T('t.amount-of-money.118b4c', 'Amount of money', '金額'), ...money],
      [T('t.e-mail-address.394c80', 'E-mail address', 'メールアドレス'), '[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+', 'taro.yamada@example.com\nname+tag@mail.example.org', 'name@localhost\n@example.com', T('t.this-checks-the-form-only.f7c538', 'This checks the form only: whether mail arrives there is not known.', '形だけの確かめです。届くかどうかは分かりません。')],
      [T('t.product-code.bdaed6', 'Product code', '商品コード'), '[A-Z]{2}-\\d{4}', 'AB-0123', 'ab-0123\nAB-123'], [T('t.password-rules.d116d8', 'Password rules', 'パスワードの条件'), '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}', 'Abcdefg1', 'abcdefg1\nAbc1', T('t.at-least-8-characters-with-a.6d9c7d', 'At least 8 characters, with a digit, a small letter and a capital letter.', '8 文字以上で、数字・英字の小文字・英字の大文字を 1 つ以上ずつ含む。')]];
  }

  // ------------------------------------------------------------ the screen
  // api: { text(), set(text), hold(message), find(), setFind(b), save(), lines(list) }: the tool below
  R.mount = function (api, st) {
    let m = null, open = null, undo = [], note = '', dirty = false;
    const tap = (cls, text, f, o) => A.tapButton(Object.assign({ class: cls, type: 'button', text }, o || {}), f);
    const exprBox = el('div', { class: 'rxb-expr', role: 'group', 'aria-label': T('t.the-expression-part-by-part.a1be8f', 'The expression, part by part', '式（部品ごと）') });
    const sayBox = el('div', { class: 'rxb-say', 'aria-live': 'polite' });
    const msgBox = el('div', { class: 'geo-msg it-msg', role: 'alert' });
    const warnBox = el('div', { class: 'rxb-warns' });
    const partBox = el('div', { class: 'rxb-parts' });
    const undoBtn = tap('chip rxb-undo', '↶ ' + T('t.undo.39fc72', 'Undo', '元に戻す'), () => back());
    const noteBox = el('div', { class: 'it-note rxb-note' });
    const [rG, inG] = field(T('t.should-match-one-per-line.9e7194', 'Should match (one per line)', '合ってほしい（1 行に 1 つ）'), st.good || '', { multi: true, rows: 3 });
    const [rN, inN] = field(T('t.should-not-match-one-per.fa3a0c', 'Should not match (one per line)', '合ってはだめ（1 行に 1 つ）'), st.bad || '', { multi: true, rows: 2 });
    rG.classList.add('rxb-good'); rN.classList.add('rxb-bad');
    const sumBox = el('div', { class: 'rxb-sum', role: 'status' }), listBox = el('div', { class: 'rxb-lines' }), madeBox = el('div', { class: 'rxb-made', role: 'status' }), edgeBox = el('div', { class: 'rxb-edges' }), barBox = el('div'), lowBox = el('div');
    const linesOf = (inp) => Array.from(new Set(inp.value.split('\n').map((x) => x.replace(/\r$/, '')).filter((x) => x !== ''))).slice(0, 100);
    const outs = [sumBox, listBox, edgeBox, barBox, warnBox, lowBox];

    // ---- the expression and its edits
    const snap = () => ({ m: m && R.clone(m), find: api.find() });
    function edit(f, keepNote) {
      const was = snap(), next = R.clone(m);
      const r = f(next);
      if (r === false) return false;
      const c = R.check(next);
      if (c.why === 'ref' || c.why === 'read') {
        msgBox.textContent = c.why === 'ref' ? TF('t.not-changed-would-mean.8f7720', 'Not changed: {0} would mean another group. Take that part out first.', '変えていません：{0} の指すまとまりが変わってしまいます。先にその部品を消してください。', c.s.base) : T('t.not-changed.bc8e47', 'Not changed: ', '変えていません：') + errText(c.err);
        return false;
      }
      undo.push(was); if (undo.length > KEEP) undo.shift();
      if (!keepNote) note = '';
      put(next, c, keepNote);
      return true;
    }
    function put(next, c, how) {
      msgBox.textContent = '';
      if (c.text !== undefined) { m = R.settle(next, c.text); dirty = false; } else { m = next; dirty = true; }
      draw(how);
      if (dirty) api.hold(); else api.set(R.write(m));
    }
    function back() {
      const w = undo.pop();
      if (!w) return;
      api.setFind(w.find); note = '';
      put(w.m, R.check(w.m));
    }
    // an expression from elsewhere (typed, a sample, a correction)
    function load(text, from, typed) {
      let n; try { n = R.read(text); } catch (e) { m = null; msgBox.textContent = errText(e); draw(); return false; }
      msgBox.textContent = '';
      if (from === 'edit' && m) { undo.push(snap()); if (undo.length > KEEP) undo.shift(); }
      m = n; open = null; dirty = false;
      draw(typed ? 'typed' : undefined);
      return true;
    }

    // ---- the screen of boxes and questions (it-rxmake.js), on the same model
    const put1 = (inp, l) => { inp.value = l.filter((x) => x !== '').join('\n'); };
    const whole = (t) => { const x = String(t).normalize('NFKC').trim(); return /^\d{1,6}$/.test(x) ? parseInt(x, 10) : null; }; // num-ok: count
    const easy = R.easy({ tap, seen, words, KINDS, START, samples, whole, undoBtn, panel: api.panel, model: () => m, color: () => color(), find: () => api.find(), setFind: (v) => api.setFind(v), dirty: () => dirty, edit: (f, how) => edit(f, how), back,
      good: () => linesOf(inG), bad: () => linesOf(inN), setGood: (l) => put1(inG, l), setBad: (l) => put1(inN, l), rerun: () => api.rerun(),
      put: (e, typed) => { if (load(e, 'edit', typed)) api.set(e); }, replace: (segs) => edit((x) => { x.segs = segs; }) });

    // ---- drawing
    const color = () => { const o = {}; let j = 0; for (const s of m.segs) if (!(s.k === 'raw' && /^(?:start|end|flags|note|glue)$/.test(s.why))) o[s.id] = j++; return o; };
    function draw(how) {
      easy.draw(how === 'typed');
      exprBox.textContent = ''; sayBox.textContent = ''; partBox.textContent = ''; noteBox.textContent = note;
      undoBtn.disabled = !undo.length;
      if (!m) return;
      const col = color(), cls = (s) => (col[s.id] === undefined ? '' : ' rr-p' + col[s.id] % 8);
      if (!m.segs.length) { sayBox.textContent = T('t.the-expression-will-be-shown.b7ee57', 'The expression will be shown here.', 'ここに式が出ます。'); }
      const nums = R.numbers(m);
      m.segs.forEach((s) => {
        const src = s.bad || s.k === 'group' && !s.inner.length ? '…' : R.segSrc(s);
        exprBox.append(tap('rr-chip rxb-src' + cls(s) + (open === s.id ? ' on' : ''), seen(src), () => { open = s.id; draw(); show(s.id); }, { 'aria-label': words(s, nums) + ': ' + src }));
      });
      if (m.segs.length && !dirty) exprBox.append(tap('chip rxb-copy', T('t.copy.af74f7', 'Copy', 'コピー'), () => { A.copyText(R.write(m)); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }));
      if (m.segs.length) sayBox.textContent = dirty ? T('t.a-part-is-not-filled-in-yet.3bb674', 'A part is not filled in yet.', 'まだ入れていない所がある部品があります。') : sentence(m, api.find());
      partBox.append(list(m.segs, cls, nums, 0), adder(null));
    }
    const show = (id) => { const e = partBox.querySelector('[data-id="' + id + '"]'); if (e) try { e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { /* (an old WebView) */ } };
    function list(segs, cls, nums, depth) {
      const ol = el('ol', { class: 'rxb-list' + (depth ? ' in' : '') });
      segs.forEach((s, i) => {
        const inside = s.inner && R.find(s.inner, open), on = open === s.id || !!inside;
        const head = tap('rxb-head', '', () => { open = on && !inside ? null : s.id; draw(); }, { 'aria-expanded': String(on) });
        head.append(el('span', { class: 'rxb-n' + (depth ? '' : ' rr-chip' + cls(s)), text: String(i + 1) }), el('span', { class: 'rxb-w', text: words(s, nums) }), el('span', { class: 'rxb-tri', 'aria-hidden': 'true', text: on ? '▴' : '▾' }));
        const li = el('li', { class: 'rxb-part' + (on ? ' on' : ''), 'data-id': String(s.id) }, head);
        if (on) li.append(editor(s, i, segs, cls, nums, depth));
        ol.append(li);
      });
      return ol;
    }
    const pick = (label, items, value, f) => { const s = el('select', { class: 'it-in rxb-sel', 'aria-label': label }, ...items.map(([k, t]) => el('option', { value: k, text: t }))); s.value = value; s.addEventListener('change', () => f(s.value)); return el('label', { class: 'it-field' }, el('span', { class: 'it-lbl', text: label }), s); };
    const chg = (id, f) => edit((x) => { const r = R.find(x.segs, id); return f(r.s, r); });
    // a field of a part: written at each key without drawing the parts anew (the caret stays)
    function text(label, value, f, o) {
      const [row, inp] = field(label, value, o);
      inp.addEventListener('input', () => { f(inp.value, inp); });
      return row;
    }
    // (an edit from a field: the parts are not drawn anew, only what is said of them)
    function quiet(id, f, inp) {
      const keep = inp, box = partBox.firstChild ? Array.from(partBox.childNodes) : [];
      const ok = edit((x) => f(R.find(x.segs, id).s), true);
      if (!ok) return;
      partBox.textContent = ''; partBox.append(...box);
      const nums = R.numbers(m);
      for (const li of partBox.querySelectorAll('.rxb-part')) { const r = R.find(m.segs, +li.dataset.id); if (r) li.querySelector(':scope > .rxb-head .rxb-w').textContent = words(r.s, nums); } // num-ok: index
      if (keep && document.activeElement !== keep) keep.focus({ preventScroll: true });
    }
    function editor(s, i, segs, cls, nums, depth) {
      const box = el('div', { class: 'rxb-ed' }), id = s.id, p = s.p;
      if (s.k === 'raw') box.append(el('code', { class: 'rxb-raw', text: seen(s.base) }), el('div', { class: 'it-note', text: T('t.this-part-is-kept-as-it-is.9d0ede', 'This part is kept as it is written. To change it, choose “Type”.', 'この部品は、書いてある文字のまま残します。変えるときは「文字で打つ」を選んでください。') }));
      else {
        box.append(pick(T('t.kind.e00ac2', 'Kind', '種類'), KINDS(), s.k, (k) => chg(id, (x, r) => { const n = R.make(k, k === 'or' ? { alts: [[Object.assign(x, { q: { min: 1, max: 1, lazy: false, src: '' }, id: x.id + 0.5 })], [R.make('fixed', { text: '-' })]] } : k === 'group' ? { inner: [Object.assign(x, { q: { min: 1, max: 1, lazy: false, src: '' }, id: x.id + 0.5 })] } : JSON.parse(JSON.stringify(START[k] || {})), { min: s.q.min, max: s.q.max }, k === 'group' || k === 'or' ? '(?:' : R.isCap(s.open) && (k === 'words' || k === 'range') ? s.open : undefined); n.id = id; r.list[r.i] = n; })));
        const how = [['both', T('t.capital-and-small.130b91', 'capital and small', '大文字と小文字')], ['up', T('t.capital-only.befb50', 'capital only', '大文字だけ')], ['low', T('t.small-only.783998', 'small only', '小文字だけ')]];
        const why = el('div', { class: 'rxb-why', role: 'alert' });
        const lack = (t) => { why.textContent = t; };
        if (s.k === 'letter' || s.k === 'alnum') box.append(pick(T('t.case.9254c4', 'Case', '大文字・小文字'), how, p.how, (v) => chg(id, (x) => R.change(x, { p: { how: v } }))));
        if (s.k === 'fixed') box.append(text(T('t.text.c3328c', 'Text', '文字'), p.text, (v, inp) => { quiet(id, (x) => R.change(x, { p: { text: v } }), inp); lack(v ? '' : T('t.type-the-text.415539', 'Type the text', '文字を入れてください')); }));
        if (s.k === 'oneof' || s.k === 'notof') box.append(text(T('t.characters.b6f59f', 'Characters', '文字'), p.chars, (v, inp) => { quiet(id, (x) => R.change(x, { p: { chars: v } }), inp); lack(v ? '' : T('t.type-the-characters.cd9f5a', 'Type the characters', '文字を入れてください')); }, { ph: 'a-z0-9_' }), el('div', { class: 'it-note', text: T('t.write-them-side-by-side-a-z.3636f2', 'Write them side by side; a-z is every letter from a to z. ↵ is a new line.', '続けて書きます。a-z は a から z までの全部、↵ は改行です。') }));
        if (s.k === 'words') box.append(text(T('t.words-one-per-line.21994b', 'Words (one per line)', '言葉（1 行に 1 つ）'), p.list.join('\n'), (v, inp) => { const l = v.split('\n').map((x) => x.replace(/\r$/, '')).filter((x) => x !== ''); quiet(id, (x) => R.change(x, { p: { list: l } }), inp); lack(l.length ? '' : T('t.type-the-words.1ca159', 'Type the words', '言葉を入れてください')); }, { multi: true, rows: Math.min(6, p.list.length + 1) }));
        if (s.k === 'space') box.append(el('div', { class: 'it-note', text: T('t.a-space-a-full-width-space-a.c29889', 'A space, a full-width space, a tab or a new line.', '半角と全角の空白、タブ、改行に合います。') }));
        if (s.k === 'any') box.append(el('div', { class: 'it-note', text: p.nl ? T('t.any-character-a-new-line-too.e559e6', 'Any character, a new line too.', '改行も含めて、どの文字にも合います。') : T('t.any-character-but-a-new-line.fc5ba9', 'Any character but a new line.', '改行以外の、どの文字にも合います。') }));
        if (s.k === 'ja') box.append(el('div', { class: 'it-ex', role: 'group', 'aria-label': T('t.characters.b6f59f', 'Characters', '文字') }, ...['hira', 'kata', 'kanji'].map((k) => { const on = p.kinds.indexOf(k) >= 0; return tap('chip' + (on ? ' on' : ''), jaNames([k]), () => chg(id, (x) => R.change(x, { p: { kinds: on ? x.p.kinds.filter((y) => y !== k) : x.p.kinds.concat(k) } })), { 'aria-pressed': String(on) }); })));
        if (s.k === 'range') {
          const vals = { lo: String(p.lo), hi: String(p.hi) };
          const setR = (k, v, inp) => {
            vals[k] = v;
            const a = whole(vals.lo), b = whole(vals.hi), bad = a === null || b === null ? T('t.type-whole-numbers-from-0-to.bb7f72', 'Type whole numbers from 0 to 99999', '0〜99999 の整数を入れてください') : a > 99999 || b > 99999 ? T('t.type-whole-numbers-from-0-to.bb7f72', 'Type whole numbers from 0 to 99999', '0〜99999 の整数を入れてください') : a > b ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : '';
            quiet(id, (x) => R.change(x, { p: bad ? { lo: 1, hi: 0 } : { lo: a, hi: b } }), inp); lack(bad);
          };
          box.append(el('div', { class: 'rxb-two' }, text(T('t.from.3f6605', 'From', '始め'), vals.lo, (v, inp) => setR('lo', v, inp), { mode: 'numeric' }), text(T('t.to.ae79ea', 'To', '終わり'), vals.hi, (v, inp) => setR('hi', v, inp), { mode: 'numeric' })),
            pick(T('t.0-before-a-number.873ef4', '0 before a number', '前の 0'), [['no', T('t.none-1-12.d689e9', 'none: 1, 12', '付けない：1、12')], ['opt', T('t.may-be-there-1-or-01.247266', 'may be there: 1 or 01', 'あってもよい：1 か 01')], ['pad', T('t.always-01-12.aa861e', 'always: 01, 12', '必ず付ける：01、12')]], p.zero, (v) => chg(id, (x) => R.change(x, { p: { zero: v } }))));
        }
        const c = countOf(s.q), what = COUNTS();
        box.append(pick(T('t.how-many.503ce8', 'How many', '個数'), what.map(([k, t]) => [k, t]), c, (k) => chg(id, (x) => { const w = what.find((y) => y[0] === k)[2]; R.change(x, { q: w || (k === 'n' ? { min: Math.max(2, x.q.min), max: Math.max(2, x.q.min) } : { min: Math.max(1, x.q.min), max: Math.max(x.q.max === Infinity ? 0 : x.q.max, Math.max(1, x.q.min) + 1) }) }); })));
        if (c === 'n' || c === 'nm') {
          const vals = { n: String(s.q.min), m: s.q.max === Infinity ? '' : String(s.q.max) };
          const setN = (k, v, inp) => {
            vals[k] = v;
            const a = whole(vals.n), b = c === 'n' ? a : vals.m.trim() === '' ? Infinity : whole(vals.m);
            const bad = a === null || b === null || a > 1000 || b !== Infinity && b > 1000 ? T('t.type-whole-numbers-from-0-to.2f2e90', 'Type whole numbers from 0 to 1000', '0〜1000 の整数を入れてください') : a > b ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : b === 0 ? T('t.0-times-is-nothing-take-the.87584c', '0 times is nothing: take the part out', '0 個なら、この部品を消してください') : '';
            quiet(id, (x) => { if (bad) { x.bad = true; x.changed = true; } else { R.change(x, { q: { min: a, max: b } }); if (x.k !== 'group') x.bad = R.kindSrc(x.k, x.p, x.open, x.q) === null; else x.bad = false; } }, inp); lack(bad);
          };
          box.append(c === 'n' ? text(T('t.n.d1854c', 'n', 'n（個数）'), vals.n, (v, inp) => setN('n', v, inp), { mode: 'numeric' }) : el('div', { class: 'rxb-two' }, text(T('t.n-at-least.4016e2', 'n (at least)', 'n（少なくとも）'), vals.n, (v, inp) => setN('n', v, inp), { mode: 'numeric' }), text(T('t.m-at-most.7f28a8', 'm (at most)', 'm（多くても）'), vals.m, (v, inp) => setN('m', v, inp), { mode: 'numeric', ph: T('t.no-limit.f8e792', 'no limit', '上限なし') })));
        }
        if (s.k === 'group' && !p.flags) {
          const cap = R.isCap(s.open);
          box.append(pick(T('t.take-it-out.56748a', 'Take it out', '取り出す'), [['no', T('t.no.fd1286', 'no', '取り出さない')], ['yes', T('t.yes-to-use-in-replacing.330a0d', 'yes, to use in replacing', '取り出して、置き換えなどで使う')]], cap ? 'yes' : 'no', (v) => chg(id, (x) => R.change(x, { open: v === 'yes' ? '(' : '(?:' }))));
          if (cap) box.append(text(T('t.name-optional.9c9f03', 'Name (optional)', '名前（なくてもよい）'), R.nameOf(s.open), (v, inp) => { const x = v.trim(), ok = x === '' || /^[A-Za-z_]\w*$/.test(x); lack(ok ? '' : T('t.a-name-is-letters-digits-and.c3eca3', 'A name is letters, digits and _, a letter first', '名前は英字・数字・_ で、英字から始めてください')); if (ok) quiet(id, (y) => R.change(y, { open: x ? '(?<' + x + '>' : '(' }), inp); }, { ph: 'year' })); // regex-ok: the name of a group
        }
        if (s.k === 'group') box.append(list(s.inner, () => '', nums, depth + 1), adder(id));
        if (s.k === 'or') { s.alts.forEach((l, j) => box.append(el('div', { class: 'rxb-eh', text: TF('t.form.3b1473', 'Form {0}', '形 {0}', j + 1) }), list(l, () => '', nums, depth + 1), adder(id, j), s.alts.length > 2 ? tap('chip', T('t.take-this-form-out.73572a', 'Take this form out', 'この形を消す'), () => chg(id, (x) => { x.alts.splice(j, 1); })) : '')); box.append(tap('btn rxb-addb', '＋ ' + T('t.add-a-form.981af2', 'Add a form', '形を足す'), () => chg(id, (x) => { x.alts.push([R.make('fixed', { text: '-' })]); }))); }
        box.append(why);
      }
      const say = (t) => { const e = partBox.querySelector('[data-id="' + id + '"] > .rxb-head'); if (e) e.focus({ preventScroll: true }); A.toast(t, 900); };
      box.append(el('div', { class: 'it-ex rxb-move' }, tap('chip', '↑ ' + T('t.up.2038bd', 'Up', '上へ'), () => { if (chg(id, (x, r) => { r.list.splice(r.i, 1); r.list.splice(r.i - 1, 0, x); })) say(T('t.moved-up.f1ad20', 'Moved up', '上へ移しました')); }, { disabled: i === 0 }), tap('chip', '↓ ' + T('t.down.bf93e5', 'Down', '下へ'), () => { if (chg(id, (x, r) => { r.list.splice(r.i, 1); r.list.splice(r.i + 1, 0, x); })) say(T('t.moved-down.35f50d', 'Moved down', '下へ移しました')); }, { disabled: i === segs.length - 1 }), tap('chip rxb-del', T('t.take-out.adb14a', 'Take out', '消す'), () => { open = null; chg(id, (x, r) => { r.list.splice(r.i, 1); }); })));
      return box;
    }
    let adding = null;
    function adder(into, alt) {
      const box = el('div', { class: 'rxb-add' }), key = into === null ? 'top' : into + (alt === undefined ? '' : ':' + alt);
      const btn = tap('btn rxb-addb', '＋ ' + (into === null ? T('t.add-a-part.e63824', 'Add a part', '部品を足す') : T('t.add-a-part-to-this-group.1df7a6', 'Add a part to this group', 'このまとまりに部品を足す')), () => { adding = adding === key ? null : key; draw(); }, { 'aria-expanded': String(adding === key) });
      box.append(btn);
      if (adding === key) box.append(el('div', { class: 'it-ex rxb-kinds', role: 'group', 'aria-label': T('t.kind.e00ac2', 'Kind', '種類') }, ...KINDS().map(([k, t]) => tap('chip', t, () => {
        const n = R.make(k, k === 'group' ? { inner: [] } : k === 'or' ? { alts: [[R.make('fixed', { text: 'a' })], [R.make('fixed', { text: 'b' })]] } : JSON.parse(JSON.stringify(START[k] || {})), {});
        adding = null; open = n.id;
        if (edit((x) => { (into === null ? x.segs : alt === undefined ? R.find(x.segs, into).s.inner : R.find(x.segs, into).s.alts[alt]).push(n); })) show(n.id);
      }))));
      return box;
    }

    // ---- the samples, the examples
    const make = () => {
      madeBox.textContent = '';
      const f = R.fromExamples(linesOf(inG));
      if (f.none) { madeBox.textContent = T('t.write-one-or-more-lines.9c716e', 'Write one or more lines under “Should match” first.', '先に「合ってほしい」に 1 行以上入れてください。'); return; }
      const what = (r) => (r === null ? T('t.the-end.444978', 'the end', '終わり') : r.k === 'x' ? TF('t.x.3aa694', '“{0}”', '「{0}」', seen(r.t)) : TF('t.x.de21b7', '“{0}” ({1})', '「{0}」（{1}）', r.t, r.k === 'd' ? T('t.digits.1cc8d4', 'digits', '数字') : r.k === 'a' ? T('t.letters.bef21e', 'letters', '英字') : r.k === 'm' ? T('t.letters-and-digits.89b1a1', 'letters and digits', '英数字') : jaNames([{ h: 'hira', k: 'kata', j: 'kanji' }[r.k]])));
      if (f.odd) {
        madeBox.append(el('div', { text: TF('t.the-examples-have-different.70e415', 'The examples have different forms, so no parts were made. Most are like “{0}”.', '例の形がそろっていないので、部品を作っていません。多いのは「{0}」の形です。', seen(f.like)) }), el('ul', {}, ...f.odd.slice(0, 5).map((o) => el('li', { text: TF('t.at-character-there-is-where.7401cb', '“{0}”: at character {1} there is {2}, where {3} was expected', '「{0}」：{1} 文字目が {2} です（{3} のはずの所）', seen(o.line), o.at + 1, what(o.got), what(o.want)) }))));
        return;
      }
      const c = R.check({ lead: '', trail: '', segs: f.segs });
      if (c.text === undefined) { madeBox.textContent = c.err ? errText(c.err) : ''; return; }
      if (load(c.text, 'edit')) { note = ''; draw(); api.setFind(false); api.set(c.text); }
      const bad = linesOf(inN), current = () => !dirty && m && R.write(m) === c.text;
      Promise.resolve(matchAll(c.tree, bad, false)).then((ok) => { if (!current()) return; const n = bad.filter((x, j) => ok[j]); madeBox.textContent = n.length ? TF('t.parts-were-made-but-they.420172', 'Parts were made, but they also match “{0}”, which should not match. Make a part narrower.', '部品を作りましたが、合ってはだめな「{0}」にも合います。どれかの部品をもっと狭くしてください。', seen(n[0])) : TF('t.parts-were-made-from.0b04ac', 'Parts were made from {0} examples.', '{0} 個の例から部品を作りました。', f.n); }, () => { if (current()) madeBox.textContent = ''; });
    };
    // whether each line matches; at once, or later by the RegExp of the page (look-around, back references)
    function matchAll(tree, lines, find) {
      if (!lines.length) return [];
      if (tree.js) return C.rxMatchJobs(tree, [{ texts: lines, whole: !find, lim: 1 }]).then((r) => r[0].map((x) => x.list.length > 0));
      const M = C.pikeCompile(tree);
      return lines.map((x) => C.rxMatches(M, x, !find, 1).list.length > 0);
    }
    function stopText(line, find) {
      const r = R.stopAt(m, line, find);
      if (!r) return T('t.it-does-not-match.6d576c', 'It does not match.', '合いません。');
      if (r.i >= m.segs.length) return TF('t.every-part-matched-up-to-but.a6dd78', 'Every part matched up to “{0}”, but “{1}” is left.', '「{0}」までで全部の部品に合いましたが、「{1}」が余りました。', seen(r.upto), seen(r.rest));
      const w = words(m.segs[r.i], R.numbers(m)), rest = r.rest === '' ? T('t.nothing-is-left.6c5131', 'nothing is left', '残りがありません') : TF('t.what-is-left-is.c708f8', 'what is left is “{0}”', '残りは「{0}」', seen(r.rest));
      return r.upto === '' ? TF('t.it-stops-at-part.183e57', 'It stops at part {0}, {1}: {2}.', '{0} 番の部品（{1}）で止まりました。{2}。', r.i + 1, w, rest) : TF('t.it-matches-up-to-and-stops.d29921', 'It matches up to “{0}” and stops at part {1}, {2}: {3}.', '「{0}」までは合い、{1} 番の部品（{2}）で止まりました。{3}。', seen(r.upto), r.i + 1, w, rest);
    }
    const mark = (ok) => el('span', { class: 'it-rxmark', 'aria-hidden': 'true', text: ok ? '✓' : '✗' });
    // what the expression gives: the examples, the edges, what often goes wrong
    // (live: whether nothing was asked since)
    async function update(tree, live) {
      const find = api.find();
      for (const o of outs) o.textContent = '';
      if (!m || !m.segs.length || dirty) return;
      sayBox.textContent = sentence(m, find);
      easy.update(tree);
      const good = linesOf(inG), bad = linesOf(inN), all = good.concat(bad), cands = R.edges(m, tree);
      let ok, okE;
      try { const r = matchAll(tree, all.concat(cands.map((c) => c.t)), find), v = Array.isArray(r) ? r : await r; ok = v.slice(0, all.length); okE = v.slice(all.length); } catch (e) { if (live() && !(e && e.stale)) sumBox.textContent = errText(e); return; }
      if (!live()) return;
      const want = all.map((x, j) => j < good.length), wrong = all.filter((x, j) => ok[j] !== want[j]).length;
      sumBox.className = 'rxb-sum' + (all.length ? (wrong ? ' ng' : ' ok') : '');
      sumBox.textContent = !all.length ? T('t.write-examples-above-each-is.5270e0', 'Write examples above: each is checked at once.', '上に例を書くと、すぐに確かめます。') : wrong ? (wrong === 1 ? T('t.1-example-is-not-as-you-want.fe8bd6', '1 example is not as you want.', '1 個が思ったとおりではありません。') : TF('t.examples-are-not-as-you-want.48058f', '{0} examples are not as you want.', '{0} 個が思ったとおりではありません。', wrong)) : all.length === 1 ? T('t.the-example-is-as-you-want.16bdcf', 'The example is as you want.', '1 個、思ったとおりです。') : TF('t.all-examples-are-as-you-want.b5f0a1', 'All {0} examples are as you want.', '{0} 個とも、思ったとおりです。', all.length);
      // (the wrong ones first)
      const order = all.map((x, j) => j).sort((a, b) => (ok[a] === want[a]) - (ok[b] === want[b]));
      for (const j of order.slice(0, SHOWN)) {
        const right = ok[j] === want[j];
        listBox.append(el('div', { class: 'rxb-line' + (right ? ' ok' : ' ng') }, mark(right), el('div', {}, el('span', { class: 'rxb-t', text: seen(all[j]) }), el('div', { class: 'it-note', text: right ? (want[j] ? T('t.matches-as-wanted.665f19', 'matches, as wanted', '合います（思ったとおり）') : T('t.does-not-match-as-wanted.76df2d', 'does not match, as wanted', '合いません（思ったとおり）')) : want[j] ? T('t.should-match-but-does-not.039d64', 'Should match, but does not. ', '合ってほしいのに、合いません。') + stopText(all[j], find) : T('t.should-not-match-but-it-does.1dc7a7', 'Should not match, but it does.', '合ってはだめなのに、合います。') }))));
      }
      if (order.length > SHOWN) listBox.append(el('div', { class: 'it-note', text: TF('t.more-examples-are-as-you.f442ab', '{0} more examples are as you want or not shown', 'ほか {0} 個は表示していません', order.length - SHOWN) }));
      const text = R.write(m);
      if (all.length) barBox.append(answerBar({ tool: 'regex', input: () => text + (find ? ' (' + T('t.find.ded8da', 'find', '探す') + ')' : ''), text: () => [text].concat(all.map((x, j) => (ok[j] ? '✓ ' : '✗ ') + x)).join('\n'), answer: () => sumBox.textContent, state: () => ({ a: text, t: all.join('\n'), find, build: true, good: inG.value, bad: inN.value }), title: T('t.regular-expression.cdfc76', 'Regular expression', '正規表現'), memo: () => ['# ' + text].concat(all.map((x, j) => '# ' + (ok[j] ? '✓ ' : '✗ ') + x)) }));
      drawEdges(R.pickEdges(cands, okE, all, 3), tree);
      drawWarns(tree, find);
    }
    const WHY = { short: () => T('t.the-shortest.bbcc0a', 'the shortest', 'いちばん短い'), most: () => T('t.the-most-of-each-part.c0e75d', 'the most of each part', 'どの部品も多め'), last: (c) => TF('t.the-last-number.c9b76e', 'the last number, {0}', '終わりの数 {0}', c.n), over: (c) => TF('t.one-past-the-range.eb6e09', '{0}, one past the range', '範囲より 1 大きい {0}', c.n), under: (c) => TF('t.one-before-the-range.cfe247', '{0}, one before the range', '範囲より 1 小さい {0}', c.n), less: (c) => TF('t.part-one-fewer.df6556', 'part {0}: one fewer', '{0} 番の部品が 1 個少ない', c.at), more: (c) => TF('t.part-one-more.bde274', 'part {0}: one more', '{0} 番の部品が 1 個多い', c.at),
      wide: () => T('t.full-width-digits.eee4eb', 'full-width digits', '全角の数字'), case: () => T('t.capital-and-small-letters.ecaf7c', 'capital and small letters swapped', '大文字と小文字が逆'), after: () => T('t.a-space-after.b34df3', 'a space after', '後ろに空白'), before: () => T('t.a-space-before.823c26', 'a space before', '前に空白'), line: () => T('t.a-new-line-after.27d616', 'a new line after', '後ろに改行'), near: () => T('t.one-character-different.4d93c2', 'one character different', '1 文字だけ違う') };
    function drawEdges(e, tree) {
      const l = e.yes.concat(e.no);
      if (!l.length) { edgeBox.append(el('div', { class: 'it-note', text: T('t.no-examples-are-made-for.a895fd', 'No examples are made for this expression.', 'この式からは例を作れません。') })); return; }
      const group = (title, list) => {
        if (!list.length) return;
        edgeBox.append(el('div', { class: 'rxb-eh', text: title }));
        for (const c of list) {
          if (c.s) c.at = m.segs.findIndex((s) => s.id === c.s.id) + 1;
          const row = el('div', { class: 'rxb-edge' }, mark(c.ok), el('div', { class: 'rxb-et' }, el('span', { class: 'rxb-t', text: seen(c.t) }), el('span', { class: 'it-note', text: WHY[c.why](c) })));
          const into = (yes) => { const inp = yes ? inG : inN; inp.value = inp.value.replace(/\n*$/, inp.value.trim() ? '\n' : '') + c.t; api.rerun(); };
          if (c.t.indexOf('\n') < 0) row.append(el('div', { class: 'it-ex' }, tap('chip', T('t.that-is-right.948d6d', 'That is right', 'これでよい'), () => into(c.ok), { 'aria-label': seen(c.t) + ': ' + T('t.that-is-right.948d6d', 'That is right', 'これでよい') }), tap('chip', c.ok ? T('t.should-not-match.a055f6', 'Should not match', '合ってはだめ') : T('t.should-match.efe571', 'Should match', '合ってほしい'), () => into(!c.ok), { 'aria-label': seen(c.t) + ': ' + (c.ok ? T('t.should-not-match.a055f6', 'Should not match', '合ってはだめ') : T('t.should-match.efe571', 'Should match', '合ってほしい')) })));
          edgeBox.append(row);
        }
      };
      group(T('t.these-match-now.354452', 'These match now', '今、合うもの'), e.yes);
      group(T('t.these-do-not-match-now.613a87', 'These do not match now', '今、合わないもの'), e.no);
    }
    const WARN = {
      dot: () => T('t.is-any-character-if-you-mean.8777f7', '“.” is any character. If you mean a point, write \\. (so that 1x5 does not match 1.5).', '. は「何でも 1 文字」です。点の文字のつもりなら \\. と書きます（今は 1.5 の . が x でも合うかもしれません）。'),
      inside: (w) => TF('t.it-is-also-found-inside-a.d41977', 'It is also found inside a longer number: “{0}” in “{1}”.', 'もっと長い数の一部にも合います：「{1}」の中の「{0}」。', w.a, w.b),
      Az: () => T('t.a-z-also-has-and-which-come.3226d6', '[A-z] also has [ \\ ] ^ _ and `, which come between Z and a.', '[A-z] には、Z と a の間にある [ \\ ] ^ _ ` も入ります。'),
      or: (w) => TF('t.is-only-for-and-only-for.f82d8b', '^ is only for “{0}” and $ only for “{1}”: | divides the whole expression.', '^ は「{0}」だけ、$ は「{1}」だけに付いています。| は式全体を 2 つに分けるためです。', w.a, w.b),
      empty: () => T('t.the-empty-string-matches-too.808ec7', 'The empty string matches too.', '空の文字列（何も入れないとき）にも合います。'),
      slow: (w) => TF('t.repeats-a-repeat-other.59c071', '{0} repeats a repeat. Other programs can take a very long time on a text that does not match.', '{0} は、くり返しをさらにくり返しています。合わない文字列で、ほかのプログラムではとても長い時間がかかることがあります。', w.a) + (w.kept && w.fix ? ' ' + T('t.what-is-taken-out-changes.1103a4', 'What is taken out changes.', '直すと、取り出される文字は変わります。') : ''),
      greedy: (w) => TF('t.takes-as-much-as-it-can-up.ef9263', '{0} takes as much as it can: up to the last “{1}” of the line, not the first. This may be more than you want.', '{0} は、できるだけ長く取ります。最初の「{1}」ではなく、行の最後の「{1}」まで取るので、長すぎるかもしれません。', w.a, w.b),
      space: (w) => (w.at === 'start' ? T('t.the-expression-begins-with-a.5b2149', 'The expression begins with a space, which must then be in the text. Is it meant?', '式の先頭に空白があります。文字列にも空白が要ります。必要な空白か確かめてください。') : w.at === 'end' ? T('t.the-expression-ends-with-a.267013', 'The expression ends with a space, which must then be in the text. Is it meant?', '式の終わりに空白があります。文字列にも空白が要ります。必要な空白か確かめてください。') : T('t.the-expression-begins-and.8cfb14', 'The expression begins and ends with a space, which must then be in the text. Are they meant?', '式の先頭と終わりに空白があります。文字列にも空白が要ります。必要な空白か確かめてください。')),
      comma: () => T('t.5-is-0-to-5-here-and-in.196c35', '{,5} is “0 to 5” here and in Python; JavaScript reads it as characters, and Java does not accept it. {0,5} is the same everywhere.', '{,5} は、ここと Python では「0〜5 回」ですが、JavaScript では文字として読まれ、Java では使えません。{0,5} ならどれでも同じです。'),
      wide: () => T('t.in-python-d-also-takes-full.9c1b3c', 'In Python, \\d also takes full-width digits (１２３) unless re.ASCII is set; here and in JavaScript and Java it does not.', 'Python の \\d は、re.ASCII を付けないと全角の数字（１２３）にも合います。ここと JavaScript・Java では合いません。')
    };
    function drawWarns(tree, find) {
      const l = R.warnings(m, tree, find), low = l.filter((w) => w.low);
      for (const w of l) {
        if (w.low) continue;
        const b = el('div', { class: 'rxb-warn' + (w.sure ? '' : ' soft'), role: 'note' }, el('div', { text: (w.sure ? '⚠ ' : 'ⓘ ') + WARN[w.id](w) }));
        if (w.fix) b.append(el('div', { class: 'rxb-fix' }, el('span', { class: 'it-note', text: T('t.corrected.a7d4a3', 'Corrected:', '直した後：') }), el('code', { text: seen(w.fix) }), tap('chip', T('t.correct-it.f9f6a8', 'Correct it', '直す'), () => { if (load(w.fix, 'edit')) api.set(w.fix); })));
        warnBox.append(b);
      }
      if (low.length) lowBox.append(fold(T('t.in-other-languages.9deb9e', 'In other languages', 'ほかの言語では'), false, ...low.map((w) => el('div', { class: 'it-note', text: WARN[w.id](w) }))));
    }
    const fromEx = tap('btn rxb-from', T('t.make-the-parts-from-these.4d1840', 'Make the parts from these examples', 'この例から部品を作る'), make);
    for (const i of [inG, inN]) i.addEventListener('input', () => { madeBox.textContent = ''; api.rerun(); });
    const detail = fold(T('t.work-on-the-parts-one-by-one.865d47', 'Work on the parts one by one', '細かく作る'), false, el('div', { class: 'rxb-detail' }, warnBox, el('h3', { class: 'it-h', text: T('t.parts-from-the-start.e4b01d', 'Parts, from the start', '部品（上から順）') }), partBox,
      block(T('t.check-with-examples.689d6b', 'Check with examples', '例で確かめる'), rG, rN, sumBox, listBox, fromEx, madeBox, barBox), block(T('t.examples-at-the-edges.9e42ad', 'Examples at the edges', '境目の例'), edgeBox), lowBox));
    detail.classList.add('rxb-more');
    const kindSlot = el('div');
    const node = el('div', { class: 'it-rxb' }, easy.node,
      block(T('t.the-expression-copy-it-and.ff392a', 'The expression (copy it and use it)', 'できた式（コピーして使えます）'), exprBox, sayBox, kindSlot, easy.useBox, noteBox, msgBox), easy.picBox, detail);
    return { node, kindSlot, outs, load, update, good: () => inG.value, bad: () => inN.value, lines: () => linesOf(inG).concat(linesOf(inN)), holding: () => dirty || !m || !m.segs.length, setLines: (g, b) => { inG.value = g; inN.value = b; }, clear: () => { m = { lead: '', trail: '', segs: [], refs: [] }; undo = []; open = null; dirty = false; inG.value = inN.value = ''; easy.reset(); draw(); } };
  };
  R.words = words; R.sentence = sentence;
})();
