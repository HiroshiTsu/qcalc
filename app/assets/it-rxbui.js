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
  const { T, TC, TF, el, field, block, fold, answerBar, errText } = H;
  const KEEP = 60, SHOWN = 40; // (steps back; example lines shown)
  const seen = (t) => t.replace(/ /g, '␣').replace(/\u3000/g, '⎵').replace(/\n/g, '↵').replace(/\t/g, '⇥');

  // ------------------------------------------------------------ the words
  const andList = (l) => l.join(TC('list', 't.x.d3bc9a', ', ', '・'));
  const cnt = (q) => (q.min === q.max ? TF('t.x.0b0c6f (count)', '{0}', '{0} 個', q.min) : q.max === Infinity ? TF(q.min === 1 ? 't.or-more.0ee405 (one)' : q.min === 0 ? 't.or-more.0ee405 (none)' : 't.or-more.0ee405 (count)', '{0} or more', '{0} 個以上', q.min) : TF('t.to.2e6026 (count)', '{0} to {1}', '{0}〜{1} 個', q.min, q.max));
  const tms = (q) => (q.min === q.max ? TF('t.times.72f0ed', '{0} times', '{0} 回', q.min) : q.max === Infinity ? TF('t.or-more-times.ebbd5d', '{0} or more times', '{0} 回以上', q.min) : TF('t.to-times.d6344f', '{0} to {1} times', '{0}〜{1} 回', q.min, q.max));
  const maybe = (q) => q.min === 0 && q.max === 1;
  const single = (q) => maybe(q) || q.min === 1 && q.max === 1;
  const jaNames = (l) => andList(l.map((x) => (x === 'hira' ? T('t.hiragana.b5f4fa', 'hiragana', 'ひらがな') : x === 'kata' ? T('t.katakana.2a2106', 'katakana', 'カタカナ') : T('t.kanji.1577bb', 'kanji', '漢字'))));
  // (a sign is quoted, a range is not: “+”, “-”, a–f)
  const sign = (c) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(c));
  const charsOf = (f) => { const a = Array.from(f), out = []; for (let i = 0; i < a.length; i++) { if (a[i + 1] === '-' && i + 2 < a.length && R.fromField(a.slice(i, i + 3).join('')).length === 1 && /[\p{L}\p{N}]/u.test(a[i])) { out.push(a[i] + '–' + a[i + 2]); i += 2; } else out.push(sign(a[i])); } return out; }; // regex-ok: one character of a field
  // (letters and digits by their names: A–Z a–z 0–9 _ . is letters, digits, “_”, “.”)
  const charsL = (f) => { let g = f; const out = [], cut = (l, w) => { if (l.every((x) => g.indexOf(x) >= 0)) { for (const x of l) g = g.replace(x, ''); out.push(w); } }; cut(['A-Z', 'a-z'], T('t.letters.bef21e', 'letters', '英字')); cut(['0-9'], TC('kind', 't.digits.1cc8d4', 'digits', '数字')); cut(['０-９'], T('t.full-width-digits.eee4eb', 'full-width digits', '全角の数字')); return out.concat(g ? charsOf(g) : []); };
  const chars = (f) => andList(charsL(f));
  // (no space between Japanese and Japanese)
  const near = (t) => t.replace(/([^\x00-\x7f]) (?=のどれ|以外の|の文字)/g, '$1');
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
      case 'digit': return n ? TF('t.digits.bce715 (count)', '{0} digits', '数字 {0}', n) : TC('count', 't.a-digit.7d0468', 'a digit', '数字 1 個');
      case 'letter': return p.how === 'up' ? (n ? TF('t.capital-letters.4f2a3d', '{0} capital letters', '英字の大文字 {0}', n) : T('t.a-capital-letter.b486f1', 'a capital letter', '英字の大文字 1 個')) : p.how === 'low' ? (n ? TF('t.small-letters.5f8223', '{0} small letters', '英字の小文字 {0}', n) : T('t.a-small-letter.e0380a', 'a small letter', '英字の小文字 1 個')) : n ? TF('t.letters-a-z-a-z.7f10f9', '{0} letters (A–Z, a–z)', '英字 {0}', n) : T('t.a-letter-a-z-a-z.dbae35', 'a letter (A–Z, a–z)', '英字 1 個');
      case 'alnum': return p.how === 'up' ? (n ? TF('t.capital-letters-or-digits.5d3a3d', '{0} capital letters or digits', '英字の大文字か数字 {0}', n) : T('t.a-capital-letter-or-a-digit.39897b', 'a capital letter or a digit', '英字の大文字か数字 1 個')) : p.how === 'low' ? (n ? TF('t.small-letters-or-digits.a6b15c', '{0} small letters or digits', '英字の小文字か数字 {0}', n) : T('t.a-small-letter-or-a-digit.80a401', 'a small letter or a digit', '英字の小文字か数字 1 個')) : n ? TF('t.letters-or-digits.1e659a', '{0} letters or digits', '英数字 {0}', n) : T('t.a-letter-or-a-digit.130ccd', 'a letter or a digit', '英数字 1 個');
      case 'space': return n ? TF('t.spaces.456509', '{0} spaces', '空白 {0}', n) : T('t.a-space.352988', 'a space', '空白 1 個');
      case 'any': return (n ? TF('t.characters-of-any-kind.bdc9ac', '{0} characters of any kind', '何でもよい文字 {0}', n) : T('t.one-character-of-any-kind.eb4543', 'one character of any kind', '何でもよい文字 1 個')) + (p.nl ? T('t.a-new-line-too.2218ea', ' (a new line too)', '（改行も）') : '');
      case 'ja': return n ? TF('t.characters-of.56c695', '{0} characters of {1}', '{1} {0}', n, jaNames(p.kinds)) : TF('t.one-character-of.f1cfca', 'one character of {0}', '{0} 1 個', jaNames(p.kinds));
      case 'oneof': return near(n ? TF('t.characters-each-one-of.5c18f6', '{0} characters, each one of {1}', '{1} のどれかの文字 {0}', n, chars(p.chars)) : TF('t.one-of-the-characters.8bd4e3', 'one of the characters {0}', '{0} のどれか 1 文字', chars(p.chars)));
      case 'notof': return near(n ? TF('t.characters-other-than.b3f68a', '{0} characters other than {1}', '{1} 以外の文字 {0}', n, chars(p.chars)) : TF('t.one-character-other-than.a12a81', 'one character other than {0}', '{0} 以外の 1 文字', chars(p.chars)));
      case 'fixed': return TF('t.x.3aa694', '“{0}”', '「{0}」', seen(p.text));
      case 'words': return p.list.filter((w) => w !== '').map((w) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(w))).join(TC('words', 't.or.439ac6', ' or ', ' か '));
      case 'range': return rangeWords(p);
      case 'prop': return p.neg ? (n ? TF('t.characters-not-of.eab4a0', '{0} characters, not of: {1}', '{1}…ではない文字 {0}', n, propWords(p.name)) : TF('t.one-character-not-of.01f56f', 'one character, not of: {0}', '{0}…ではない 1 文字', propWords(p.name))) : n ? TF('t.characters-of.d22c19', '{0} characters of: {1}', '{1} {0}', n, propWords(p.name)) : TF('t.one-character-of.974a71', 'one character of: {0}', '{0} 1 文字', propWords(p.name));
      case 'gc': return n ? TF('t.characters-as-they-are-seen.407b83', '{0} characters as they are seen (an emoji is one)', '見た目の文字（絵文字も 1 つ） {0}', n) : T('t.one-character-as-it-is-seen.df103b', 'one character as it is seen (an emoji is one)', '見た目の 1 文字（絵文字も 1 つ）');
      case 'set': {
        // (one set cut by another: 英字の小文字のどれか、ただし「a」・「e」を除く)
        if (p.cut && p.cut.length) { const a = setWords(p), b = p.cut.map((x) => { const y = setWords(x), less = (x.op === '--') !== !!x.neg; return less ? TF('t.without.070093', 'without {0}', '{0}を除く', y) : TF('t.and-also-in.74cfed', 'and also in {0}', '{0}にも入る物だけ', y); }).join(TC('list', 't.x.d3bc9a', ', ', '・')), t = TF('t.x.2bebb6', '{0}, {1}', '{0}（{1}）', a, b); return near(p.neg ? (n ? TF('t.characters-other-than.b3f68a', '{0} characters other than {1}', '{1} 以外の文字 {0}', n, t) : TF('t.one-character-other-than.a12a81', 'one character other than {0}', '{0} 以外の 1 文字', t)) : n ? TF('t.characters-each-one-of.5c18f6', '{0} characters, each one of {1}', '{1} のどれかの文字 {0}', n, t) : TF('t.one-character-of.974a71', 'one character of: {0}', '{0} のどれか 1 文字', t)); }
        const c = p.cls || [], w = setWords(p), bare = !p.chars && !(p.codes || []).length;
        if (bare && !p.neg && /^\\([swdh])\\(?!\1)([SWDH])$/.test(c.join('')) && c[0].toUpperCase() === c[1]) return noun({ k: 'any', p: { nl: true } }, n); // regex-ok: [\s\S] of an expression
        if (bare && !p.neg && c.length === 1) return near(n ? TF('t.characters.c47483', '{0} characters: {1}', '{1} の文字 {0}', n, w) : TF('t.one-character.cb9e8a', 'one character: {0}', '{0} の文字 1 個', w));
        return near(p.neg ? (n ? TF('t.characters-other-than.b3f68a', '{0} characters other than {1}', '{1} 以外の文字 {0}', n, w) : TF('t.one-character-other-than.a12a81', 'one character other than {0}', '{0} 以外の 1 文字', w)) : n ? TF('t.characters-each-one-of.5c18f6', '{0} characters, each one of {1}', '{1} のどれかの文字 {0}', n, w) : TF('t.one-character-of.974a71', 'one character of: {0}', '{0} のどれか 1 文字', w));
      }
    }
    return '';
  }
  // the kinds of characters by their names (\p{…}): [name, words]
  const PROPS = () => [['L', T('t.letters-of-any-language.e0a06b', 'letters of any language', 'どの言語の文字でも')], ['Lu', T('t.capital-letters-of-any.a22683', 'capital letters of any language', 'どの言語の大文字でも')], ['Ll', T('t.small-letters-of-any.194939', 'small letters of any language', 'どの言語の小文字でも')], ['N', T('t.numbers-of-any-kind.975f36', 'numbers of any kind (½, Ⅳ, ３)', '数の文字（½・Ⅳ・３も）')], ['Nd', T('t.digits-of-any-language.cbf049', 'digits of any language', 'どの言語の数字でも')], ['P', T('t.punctuation.25fd3e', 'punctuation', '句読点・かっこなど')], ['S', T('t.symbols.46a22d', 'symbols', '記号')], ['Sc', T('t.signs-of-money.f729ae', 'signs of money (¥ $ €)', '通貨の記号（¥ $ €）')], ['Sm', T('t.signs-of-mathematics.e28bbe', 'signs of mathematics', '数学の記号')], ['Emoji_Presentation', T('t.emoji.4e50d3', 'emoji', '絵文字')], ['M', T('t.marks-on-letters-accents.e93be1', 'marks on letters (accents)', '文字に付く印（アクセントなど）')], ['Z', T('t.spaces-of-any-kind.746b08', 'spaces of any kind', 'どの種類の空白でも')],
    ['Script=Latin', T('t.latin-letters-too.fefee0', 'Latin letters (é, ß too)', 'ラテン文字（é・ß も）')], ['Script=Hiragana', T('t.hiragana.b5f4fa', 'hiragana', 'ひらがな')], ['Script=Katakana', T('t.katakana.2a2106', 'katakana', 'カタカナ')], ['Script=Han', T('t.chinese-characters.fcfd56', 'Chinese characters', '漢字')], ['Script=Hangul', T('t.korean-letters.f90c25', 'Korean letters', 'ハングル')], ['Script=Greek', T('t.greek-letters.363897', 'Greek letters', 'ギリシャ文字')], ['Script=Cyrillic', T('t.cyrillic-letters.a2a0a6', 'Cyrillic letters', 'キリル文字')], ['Script=Arabic', T('t.arabic-letters.072d7c', 'Arabic letters', 'アラビア文字')], ['Script=Hebrew', T('t.hebrew-letters.555819', 'Hebrew letters', 'ヘブライ文字')], ['Script=Thai', T('t.thai-letters.1ae4c5', 'Thai letters', 'タイ文字')], ['Script=Devanagari', T('t.devanagari-letters.0c4dbc', 'Devanagari letters', 'デーバナーガリー文字')]];
  const PSAME = { Letter: 'L', Uppercase_Letter: 'Lu', Lowercase_Letter: 'Ll', Number: 'N', Decimal_Number: 'Nd', Punctuation: 'P', Symbol: 'S', Currency_Symbol: 'Sc', Math_Symbol: 'Sm', Mark: 'M', Separator: 'Z' };
  const propName = (n) => { const k = String(n).replace(/^(?:General_Category|gc)=/, '').replace(/^(?:sc|scx|Script_Extensions)=/, 'Script='); return PSAME[k] || k; };
  const propWords = (n) => { const k = propName(n), x = PROPS().find((y) => y[0] === k); return x ? x[1] : TF('t.characters-of-the-kind.031684', 'characters of the kind {0}', '「{0}」の種類の文字', k.replace(/^Script=/, '').replace(/_/g, ' ')); };
  const CLASSES = () => [['\\d', TC('kind', 't.digits.1cc8d4', 'digits', '数字')], ['\\D', T('t.all-but-digits.2728a4', 'all but digits', '数字以外')], ['\\w', T('t.letters-digits-and.fb71be', 'letters, digits and _', '英字・数字・_')], ['\\W', T('t.all-but-letters-digits-and.183344', 'all but letters, digits and _', '英字・数字・_ 以外')], ['\\s', T('t.spaces-and-new-lines.671db7', 'spaces and new lines', '空白と改行')], ['\\S', T('t.all-but-spaces.4c083b', 'all but spaces', '空白以外')], ['\\h', T('t.spaces-in-a-line.ab0eba', 'spaces in a line', '行の中の空白')], ['\\H', T('t.all-but-spaces-in-a-line.6363b5', 'all but spaces in a line', '行の中の空白以外')]];
  const classWords = (c) => { const x = CLASSES().find((y) => y[0] === c); if (x) return x[1]; const m = /^\\([pP])(?:\{([^}]*)\}|(.))$/.exec(c); if (m) return m[1] === 'P' ? TF('t.all-but.00bf0c', 'all but {0}', '{0}以外', propWords(m[2] || m[3])) : propWords(m[2] || m[3]); const q = /^\[:(\^?)([a-z]+):\]$/.exec(c), N = { alpha: T('t.letters.bef21e', 'letters', '英字'), digit: TC('kind', 't.digits.1cc8d4', 'digits', '数字'), alnum: T('t.letters-and-digits.89b1a1', 'letters and digits', '英数字'), upper: T('t.capital-letters.cf0b27', 'capital letters', '大文字'), lower: T('t.small-letters.511efa', 'small letters', '小文字'), space: T('t.spaces-and-new-lines.671db7', 'spaces and new lines', '空白と改行'), blank: T('t.spaces-and-tabs.96a1fc', 'spaces and tabs', '空白とタブ'), punct: T('t.signs.4144ef', 'signs', '記号'), print: T('t.all-that-can-be-seen-and-the.dbc402', 'all that can be seen, and the space', '見える文字と空白'), graph: T('t.all-that-can-be-seen.03c441', 'all that can be seen', '見える文字'), cntrl: T('t.control-characters.c2d0a1', 'control characters', '制御文字'), xdigit: T('t.digits-of-base-16.065948', 'digits of base 16', '16 進の数字'), word: T('t.letters-digits-and.fb71be', 'letters, digits and _', '英字・数字・_'), ascii: T('t.the-characters-of-ascii.5bc859', 'the characters of ASCII', 'ASCII の文字') }; return q ? (q[1] ? TF('t.all-but.00bf0c', 'all but {0}', '{0}以外', N[q[2]]) : N[q[2]]) : c; };
  const codeName = (c) => (c === 10 ? T('t.a-new-line.5edf57', 'a new line', '改行') : c === 9 ? T('t.a-tab.88bc4c', 'a tab', 'タブ') : c === 13 ? T('t.a-return-cr.37573f', 'a return (CR)', '復帰（CR）') : TF('t.the-character-no.3fb1aa', 'the character no. {0}', '番号 {0} の文字', 'U+' + c.toString(16).toUpperCase().padStart(4, '0')));
  function setWords(p) {
    const l = (p.chars ? charsL(p.chars) : []).concat((p.codes || []).map(([a, b]) => (a === b ? (a > 32 && a < 127 ? sign(String.fromCodePoint(a)) : codeName(a)) : 'U+' + a.toString(16).toUpperCase() + '–' + b.toString(16).toUpperCase())), (p.cls || []).map(classWords));
    return l.join(TC('list', 't.x.d3bc9a', ', ', '・'));
  }
  const inWords = (l, nums) => l.map((x) => words(x, nums)).filter((x) => x !== '');
  // parts side by side; after a condition that takes nothing: "and", not "then"
  function sideBySide(l, nums) {
    const z = l.length; if (z > 2 && l[z - 2].k === 'verb' && l[z - 2].p.v === 'SKIP' && l[z - 1].k === 'never') return TF('t.which-is-passed-over.4f0086', '{0}, which is passed over', '{0}は読み飛ばす', sideBySide(l.slice(0, -2), nums));
    let out = ''; l.forEach((s, i) => { const w = words(s, nums); if (i) out += l[i - 1].k === 'look' ? T('t.and.2ef5e4', ', and ', '、しかも') : TC('words', 't.then.b4df91', ', then ', '、次に'); out += w; }); return out; }
  // the words of a part that is no plain character or bracket; '' for the others
  function otherWords(s, nums) {
    const p = s.p;
    switch (s.k) {
      case 'place': return { start: T('t.the-start-of-the-string.c4e91e', 'the start of the string', '文字列の最初'), end: T('t.the-end-of-the-string.9571d8', 'the end of the string', '文字列の最後'), zend: T('t.the-end-a-last-new-line-may.0e3935', 'the end (a last new line may follow)', '文字列の最後（終わりの改行の前でも）'), lstart: T('t.the-start-of-a-line.d4a67f', 'the start of a line', '行の最初'), lend: T('t.the-end-of-a-line.36b5d5', 'the end of a line', '行の最後'), wb: T('t.the-edge-of-a-word.ec6b2f', 'the edge of a word', '単語の切れ目'), nwb: T('t.not-the-edge-of-a-word.bf9711', 'not the edge of a word', '単語の切れ目でない所') }[p.w];
      case 'look': {
        const l = s.inner, far = l.length > 1 && (l[0].k === 'any' || l[0].k === 'set' && l[0].p.cls.join() === '\\s,\\S') && l[0].q.min === 0 && l[0].q.max === Infinity, all = l.length === 1 && l[0].k === 'date', y = far ? l.slice(1) : l, w = y.length > 1 ? TF('t.x.62c02d', '({0})', '（{0}）', sideBySide(y, nums)) : sideBySide(y, nums);
        if (all && !p.neg && !p.behind) return TF('t.only.7a4d78', 'only {0}', '{0}だけ', w);
        if (p.behind) return p.neg ? TF('t.only-where-is-not-just.ce6e2c', 'only where {0} is not just before', 'すぐ前に{0}がない所だけ', w) : TF('t.only-where-is-just-before.1ec9af', 'only where {0} is just before', 'すぐ前に{0}がある所だけ', w);
        if (far) return p.neg ? TF('t.nowhere.e47adc', 'nowhere {0}', 'この先のどこにも{0}がない', w) : TF('t.somewhere.0b2ab5', 'somewhere {0}', 'この先のどこかに{0}がある', w);
        return p.neg ? TF('t.only-where-does-not-come.10b26c', 'only where {0} does not come next', 'すぐ後ろに{0}がない所だけ', w) : TF('t.only-where-comes-next.668eac', 'only where {0} comes next', 'すぐ後ろに{0}がある所だけ', w);
      }
      case 'atom': return TF('t.not-given-back-once-read.b6344e', '{0} (not given back once read)', '{0}（いったん読んだら戻さない）', sideBySide(s.inner, nums));
      case 'bref': { const n = nums[p.key]; return p.name ? TF('t.the-same-text-as-again.99f420', 'the same text as “{0}” again', '「{0}」と同じ文字をもう一度', p.name) : TF('t.the-same-text-again-as-kept.192020', 'the same text again as kept no. {0}', '取り出した {0} 番目と同じ文字をもう一度', n || '?'); }
      // ((D-265) what only some languages have)
      case 'call': { const n = nums[p.key]; return p.whole ? T('t.the-same-form-as-the-whole.0b6aba', 'the same form as the whole again', '全体と同じ形をもう一度') : p.name ? TF('t.the-same-form-as-again.818c78', 'the same form as “{0}” again', '「{0}」と同じ形をもう一度', p.name) : TF('t.the-same-form-as-no-again.7e4b3a', 'the same form as no. {0} again', '{0} 番目と同じ形をもう一度', n || '?'); }
      case 'cond': {
        const l = s.alts, k = p.w === 'look' ? 1 : 0, say = (x) => (x.length ? sideBySide(x, nums) : T('t.nothing.0feca7', 'nothing', '何もない')), a = say(l[k]), b = say(l[k + 1]);
        if (p.w === 'look') { const h = l[0][0], w = h && h.inner ? sideBySide(h.inner, nums) : '', f = h && h.p.behind ? (h.p.neg ? TF('t.if-is-not-just-before.153919', 'if {0} is not just before', 'すぐ前に{0}がない時は', w) : TF('t.if-is-just-before.d0e50e', 'if {0} is just before', 'すぐ前に{0}がある時は', w)) : h && h.p.neg ? TF('t.if-does-not-come-next.b43f12', 'if {0} does not come next', 'すぐ後ろに{0}がない時は', w) : TF('t.if-comes-next.8ff074', 'if {0} comes next', 'すぐ後ろに{0}がある時は', w); return TF('t.if-not.4803cd', '{0}: {1}; if not: {2}', '{0}、{1}。そうでなければ、{2}', f, a, b); }
        return TF('t.if-not.4803cd', '{0}: {1}; if not: {2}', '{0}、{1}。そうでなければ、{2}', p.w === 'rec' || p.w === 'recg' ? T('t.if-this-is-a-form-used-again.edb446', 'if this is a form used again', '形を使い直している時は') : TF('t.if-no-was-there.a1ba04', 'if no. {0} was there', '{0} 番目があった時は', nums[p.key] || '?'), a, b);
      }
      case 'define': return TF('t.a-form-kept-for-other-places.b9eb56', 'a form kept for other places, not read here: {0}', 'ほかの所で使うための形（ここでは読まない）：{0}', sideBySide(s.inner, nums));
      case 'keep': return T('t.what-comes-before-this-is.ae6220', 'what comes before this is left out of the result', 'ここより前は結果に入れない');
      case 'gpos': return T('t.right-where-the-last-match.9d044d', 'right where the last match ended', '前に見つかった所のすぐ続き');
      case 'verb': return { SKIP: T('t.no-going-back-from-here-if.8f11cc', 'no going back from here: if it fails, look on from here', 'ここからは戻らない：だめなら、ここから先を探す'), PRUNE: T('t.no-going-back-from-here-if.f5d687', 'no going back from here: if it fails, look on from the next character', 'ここからは戻らない：だめなら、次の文字から探す'), COMMIT: T('t.no-going-back-from-here-if.a25eb3', 'no going back from here: if it fails, stop looking', 'ここからは戻らない：だめなら、探すのをやめる'), ACCEPT: T('t.it-matches-here-at-once.f9b92c', 'it matches here at once', 'ここで合った事にする') }[p.v];
      case 'note': return TF('t.a-note.202e5d', 'a note: {0}', '覚え書き：{0}', p.text);
      case 'none': return T('t.nothing.0feca7', 'nothing', '何もない');
      case 'never': return T('t.nothing-matches.90226a', 'nothing matches', '何にも合わない');
      case 'nl': return T('t.one-new-line-of-any-kind.000829', 'one new line of any kind', '改行 1 つ（どの種類でも）');
      case 'quote': return TF('t.x.3aa694', '“{0}”', '「{0}」', seen(p.text));
      case 'code': return codeName(p.cp);
      case 'date': return dateWords(p);
      case 'flags': {
        const l = [], on = p.on || '', off = p.off || '';
        if (/i/.test(on)) l.push(T('t.from-here-capital-and-small.3ded11', 'from here: capital and small letters are the same', 'ここから、大文字と小文字を区別しない'));
        if (/i/.test(off)) l.push(T('t.from-here-capital-and-small.ec31a1', 'from here: capital and small letters are different', 'ここから、大文字と小文字を区別する'));
        if (/s/.test(on)) l.push(T('t.from-here-any-character.5a61c7', 'from here: “any character” takes a new line too', 'ここから、「何でも」に改行も入れる'));
        if (/s/.test(off)) l.push(T('t.from-here-any-character.c48533', 'from here: “any character” takes no new line', 'ここから、「何でも」に改行を入れない'));
        if (/m/.test(on)) l.push(T('t.from-here-start-and-end-are.b99aa9', 'from here: start and end are those of each line', 'ここから、最初と最後は各行の最初と最後'));
        if (/m/.test(off)) l.push(T('t.from-here-start-and-end-are.00ae38', 'from here: start and end are those of the string', 'ここから、最初と最後は文字列全体の最初と最後'));
        return l.join(TC('list', 't.x.d3bc9a', ', ', '・')) || s.base;
      }
      case 'raw': return s.base;
    }
    return '';
  }
  const YMD = () => ({ y: T('t.year.4ff0b1', 'year', '年'), m: T('t.month.021710', 'month', '月'), d: T('t.day.a2620c', 'day', '日') });
  const dateWords = (p) => TF('t.a-date-that-exists.09caa2', 'a date that exists ({0})', '本当にある日付（{0}）', Array.from(p.order).map((c) => YMD()[c]).join(p.sep || '')) + (p.leap ? '' : T('t.february-29-in-any-year.ffdc85', ' (February 29 in any year)', '（2 月 29 日は毎年よい）'));
  const lettersIn = (s) => s.k === 'letter' || s.k === 'alnum' || /[\p{Ll}\p{Lu}]/u.test(s.p.text || s.p.chars || (s.p.list || []).join(''));
  function words(s, nums) {
    const other = otherWords(s, nums);
    const q = s.q, byTimes = other !== '' || s.k === 'fixed' || s.k === 'words' || s.k === 'range' || s.k === 'group' || s.k === 'or';
    let t;
    // (L51: "(nothing yet)" has its own brackets, not two pairs)
    if (other !== '') t = other; else if (s.k === 'or') { t = s.alts.map((l) => (l.length ? sideBySide(l, nums) : T('t.nothing.0feca7', 'nothing', '何もない'))).map((x) => TF('t.x.62c02d', '({0})', '（{0}）', x)).join(TC('words', 't.or.439ac6', ' or ', ' か ')); } else if (s.k === 'group') { t = s.inner.length ? TF('t.x.62c02d', '({0})', '（{0}）', sideBySide(s.inner, nums)) : T('t.nothing-yet.0103f8', '(nothing yet)', '（まだ空）'); } else t = noun(s, single(q) || byTimes ? null : cnt(q));
    if (byTimes && !single(q)) t = s.k === 'words' || s.k === 'or' ? TF('t.x.9aa5bb', '({0}) {1}', '（{0}）を {1}', t, tms(q)) : TF('t.x.b245f5', '{0} {1}', '{0}を {1}', t, tms(q));
    if (maybe(q)) t = TF('t.may-be-missing.767c71', '{0} (may be missing)', '{0}（なくてもよい）', t);
    if (q.poss) t += T('t.not-given-back-once-read.356d97', ' (not given back once read)', '（いったん読んだら戻さない）');
    if (q.lazy && q.src) t += TC('words', 't.as-few-as-can-be.65b38e', ' (as few as can be)', '（できるだけ少なく）');
    if (s.ci && lettersIn(s) || s.p.flags && /i/.test(s.open.split('-')[0])) { const w = T('t.ignoring-case.f92100', ' (ignoring case)', '（大文字・小文字を区別しない）'); t = t.split(w).join('') + w; }
    if (R.isCap(s.open)) { const n = nums[s.id], nm = R.nameOf(s.open); t = nm ? TF('t.kept-as.399064', '{0} (kept as “{1}”)', '{0}（「{1}」として取り出す）', t, nm) : TF('t.kept-no.c06ddf', '{0} (kept: no. {1})', '{0}（取り出す：{1} 番目）', t, n); }
    return t;
  }
  function sentence(m, find) {
    // ((D-261) conditions on the whole are no order: "somewhere a digit and a small letter, 8 or more characters in all")
    const c = R.condOf(R.write(m));
    if (c) {
      const l = [[c.d, TC('kind', 't.a-digit.7d0468', 'a digit', '数字')], [c.l, TC('kind', 't.a-small-letter.e0380a', 'a small letter', '小文字')], [c.u, TC('kind', 't.a-capital-letter.b486f1', 'a capital letter', '大文字')], [c.s, T('t.a-sign.7289b1', 'a sign', '記号')]].filter((x) => x[0]).map((x) => x[1]).join(TC('list', 't.x.d3bc9a', ', ', '、'));
      const n = c.max === Infinity ? TF('t.or-more-characters.8a8526', '{0} or more characters', '{0} 文字以上', c.min) : c.min === c.max ? TF('t.characters.b4592f', '{0} characters', '{0} 文字', c.min) : TF('t.to-characters.85a777', '{0} to {1} characters', '{0}〜{1} 文字', c.min, c.max), has = l;
      return (c.ascii ? TF('t.somewhere-there-must-be-in.6f54f9', 'Somewhere there must be: {0}. In all {1}, only letters, digits and signs.', 'どこかに{0}が 1 つ以上ずつあり、全体で {1}。英字・数字・記号だけ。', has, n) : TF('t.somewhere-there-must-be-in.d2d47f', 'Somewhere there must be: {0}. In all {1}.', 'どこかに{0}が 1 つ以上ずつあり、全体で {1}。', has, n));
    }
    // (^ and $ typed are the whole text, which the sentence says already: "The whole text is: the start of the string, then …, then the end of the string")
    const at = (s, w) => s && s.k === 'place' && s.p.w === w && !s.q.src, a = !find && at(m.segs[0], 'start') ? 1 : 0, z = !find && at(m.segs[m.segs.length - 1], 'end') ? 1 : 0, l = m.segs.slice(a, m.segs.length - z);
    const nums = R.numbers(m), t = sideBySide(l.length ? l : m.segs, nums);
    return find ? TF('t.anywhere-in-the-text.d43765', 'Anywhere in the text: {0}.', '文字列の中のどこかに：{0}。', t) : TF('t.the-whole-text-is.f5127e', 'The whole text is: {0}.', '文字列全体が：{0}。', t);
  }

  // ------------------------------------------------------------ the kinds, the counts, the samples
  const KINDS = () => [['fixed', T('t.fixed-text.ab18dc', 'Fixed text', '決まった文字')], ['digit', T('t.digits.2260ce', 'Digits', '数字')], ['letter', TC('kind', 't.letters.6a37a6', 'Letters', '英字')], ['alnum', T('t.letters-and-digits.8478fe', 'Letters and digits', '英数字')], ['oneof', T('t.one-of-these-characters.a0c7e7', 'One of these characters', 'どれか 1 文字')], ['notof', T('t.any-but-these.db6838', 'Any but these', 'これ以外の 1 文字')], ['words', T('t.one-of-these-words.bcb630', 'One of these words', 'どれかの言葉')], ['range', T('t.range-of-numbers.caef81', 'Range of numbers', '数の範囲')],
    ['space', T('t.spaces.9b584b', 'Spaces', '空白')], ['any', T('t.any-character.a1d2a7', 'Any character', '何でも 1 文字')], ['ja', T('t.japanese-characters.7f59c7', 'Japanese characters', '日本語')], ['group', T('t.group.171a06', 'Group', 'まとまり')], ['or', T('t.one-of-some-forms.b122a5', 'One of some forms', 'どれかの形')]];
  const BASIC = { digit: 1, letter: 1, alnum: 1, space: 1, fixed: 1, oneof: 1, notof: 1, words: 1, range: 1, any: 1, ja: 1, group: 1, or: 1 };
  const START = { fixed: { text: '-' }, letter: { how: 'both' }, alnum: { how: 'both' }, oneof: { chars: '-/' }, notof: { chars: ',' }, words: { list: ['jpg', 'png'] }, range: { lo: 1, hi: 12, zero: 'no' }, ja: { kinds: ['hira', 'kata', 'kanji'] }, group: {}, or: {} };
  const COUNTS = () => [['1', T('t.one.fe05bc', 'one', '1 個'), { min: 1, max: 1 }], ['?', T('t.one-or-none.579ff2', 'one or none', 'なくてもよい'), { min: 0, max: 1 }], ['+', T('t.one-or-more.62a968', 'one or more', '1 個以上'), { min: 1, max: Infinity }], ['*', T('t.none-or-more.448823', 'none or more', '0 個以上'), { min: 0, max: Infinity }], ['n', T('t.exactly-n.653972', 'exactly n', 'ちょうど n 個'), null], ['nm', T('t.from-n-to-m.0928d6', 'from n to m', 'n 個から m 個'), null]];
  const countOf = (q) => (q.min === 1 && q.max === 1 ? '1' : maybe(q) ? '?' : q.min === 1 && q.max === Infinity ? '+' : q.min === 0 && q.max === Infinity ? '*' : q.min === q.max ? 'n' : 'nm');
  // the samples, those of the place by the language of the page: [name, expression, good, bad, note]
  function samples() {
    const L = document.documentElement.lang || 'en', of = (k) => R.sample(k, L);
    return [[T('t.phone-number.8961d3', 'Phone number', '電話番号'), ...of('phone')], [T('t.postal-code.d7432c', 'Postal code', '郵便番号'), ...of('zip')], [T('t.date.eb9a4b', 'Date', '日付'), ...of('date'), T('t.the-numbers-of-the-month-and.ebac65', 'The numbers of the month and the day are checked, not whether the day exists (February 30).', '月と日の数の範囲だけを確かめます。2 月 30 日のような、ない日付にも合います。')],
      [TC('clock', 't.time.6c82e6', 'Time', '時刻'), ...of('time')], [T('t.ip-address.99a1ca', 'IP address', 'IP アドレス'), ...of('ip')], [T('t.amount-of-money.118b4c', 'Amount of money', '金額'), ...of('money')],
      [T('t.e-mail-address.394c80', 'E-mail address', 'メールアドレス'), ...of('mail'), T('t.this-checks-the-form-only.f7c538', 'This checks the form only: whether mail arrives there is not known.', '形だけの確かめです。届くかどうかは分かりません。')], [T('t.web-address.00cf69', 'Web address', 'ホームページのアドレス'), ...of('url')],
      [T('t.product-code.bdaed6', 'Product code', '商品コード'), ...of('code')], [T('t.password-rules.d116d8', 'Password rules', 'パスワードの条件'), '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}', 'Abcdefg1', 'abcdefg1\nAbc1', T('t.at-least-8-characters-with-a.6d9c7d', 'At least 8 characters, with a digit, a small letter and a capital letter.', '8 文字以上で、数字・英字の小文字・英字の大文字を 1 つ以上ずつ含む。')]];
  }

  // ------------------------------------------------------------ the screen
  // api: { text(), set(text), hold(message), find(), setFind(b), save(), lines(list) }: the tool below
  R.mount = function (api, st) {
    let m = null, open = null, undo = [], redo = [], note = '', dirty = false;
    const tap = (cls, text, f, o) => A.tapButton(Object.assign({ class: cls, type: 'button', text }, o || {}), f);
    const exprBox = el('div', { class: 'rxb-expr', role: 'group', 'aria-label': T('t.the-expression-part-by-part.a1be8f', 'The expression, part by part', '式（部品ごと）') });
    const sayBox = el('div', { class: 'rxb-say', 'aria-live': 'polite' });
    const msgBox = el('div', { class: 'geo-msg it-msg', role: 'alert' });
    const warnBox = el('div', { class: 'rxb-warns' });
    const partBox = el('div', { class: 'rxb-parts' });
    const undoBtn = tap('chip rxb-undo', '↶ ' + T('t.undo.39fc72', 'Undo', '元に戻す'), () => back());
    const redoBtn = tap('chip rxb-undo', '↷', () => again(), { 'aria-label': T('t.do-it-again.7315b5', 'Do it again', 'やり直す') });
    const noteBox = el('div', { class: 'it-note rxb-note' });
    const copyBtn = tap('btn rxb-copy', T('t.copy.af74f7', 'Copy', 'コピー'), () => { A.copyText(R.copied(m, api.find())); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); });
    // ((SCREENS 18) a text to try, just under the expression: nothing of the form is changed by it)
    const [rT, inT] = field(T('t.try-a-text-this-does-not.80209b', 'Try a text (this does not change the form)', '試す（ここで試しても、形は変わりません）'), st.tried || '', { multi: true, rows: 1 }), tryOut = el('div', { class: 'rxm-tried', role: 'status' });
    rT.classList.add('rxm-try'); inT.dataset.bk = 'words';
    const [rG, inG] = field(T('t.should-match-one-per-line.9e7194', 'Should match (one per line)', '合ってほしい（1 行に 1 つ）'), st.good || '', { multi: true, rows: 3 });
    const [rN, inN] = field(T('t.should-not-match-one-per.fa3a0c', 'Should not match (one per line)', '合ってはだめ（1 行に 1 つ）'), st.bad || '', { multi: true, rows: 2 });
    rG.classList.add('rxb-good'); rN.classList.add('rxb-bad'); inG.dataset.bk = inN.dataset.bk = 'words'; // (the keys of each box: qc-kinds.js)
    const sumBox = el('div', { class: 'rxb-sum', role: 'status' }), listBox = el('div', { class: 'rxb-lines' }), madeBox = el('div', { class: 'rxb-made', role: 'status' }), edgeBox = el('div', { class: 'rxb-edges' }), barBox = el('div'), lowBox = el('div');
    const linesOf = (inp) => Array.from(new Set(inp.value.split('\n').map((x) => x.replace(/\r$/, '')).filter((x) => x !== ''))).slice(0, 100);
    const outs = [sumBox, listBox, edgeBox, barBox, warnBox, lowBox];

    // ---- the expression and its edits
    const snap = () => ({ m: m ? R.clone(m) : { lead: '', trail: '', segs: [], refs: [] }, find: api.find() });
    function edit(f, keepNote) {
      const was = snap(), next = R.clone(m);
      const r = f(next);
      if (r === false) return false;
      const c = R.check(next);
      if (c.why === 'ref' || c.why === 'read') {
        msgBox.textContent = c.why === 'ref' ? TF('t.not-changed-would-mean.8f7720', 'Not changed: {0} would mean another group. Take that part out first.', '変えていません：{0} の指すまとまりが変わってしまいます。先にその部品を消してください。', c.s.base) : T('t.not-changed.bc8e47', 'Not changed: ', '変えていません：') + errText(c.err);
        return false;
      }
      undo.push(was); redo = []; if (undo.length > KEEP) undo.shift();
      if (!keepNote) note = '';
      put(next, c, keepNote);
      return true;
    }
    function put(next, c, how) {
      msgBox.textContent = '';
      // ((REVIEW-2) no part left: the expression is empty too; until then the one before stayed in "Type")
      if (c.why === 'none') { m = next; dirty = false; draw(how); api.set(''); return; }
      if (c.text !== undefined) { m = R.settle(next, c.text); dirty = false; } else { m = next; dirty = true; }
      draw(how);
      if (dirty) api.hold(); else api.set(R.write(m));
    }
    function back() {
      const w = undo.pop();
      if (!w) return;
      redo.push(snap());
      api.setFind(w.find); note = '';
      put(w.m, R.check(w.m));
    }
    function again() { const w = redo.pop(); if (!w) return; undo.push(snap()); api.setFind(w.find); put(w.m, R.check(w.m)); }
    // an expression from elsewhere (typed, a sample, a correction)
    function load(text, from, typed) {
      let n; try { n = R.read(text); } catch (e) { m = null; msgBox.textContent = errText(e); draw(); return false; }
      msgBox.textContent = '';
      if (from === 'edit' && m) { redo = []; undo.push(snap()); if (undo.length > KEEP) undo.shift(); }
      m = n; open = null; dirty = false;
      if (n.spaced) { delete n.spaced; note = T('t.what-means-nothing-here-was.ebd9a6', 'What means nothing here was taken out: (?a), (?J), and (?x) with its spaces and notes (#).', 'ここでは意味のない物を外しました：(?a)、(?J)、(?x) とその空白・# の後の説明。'); draw(typed ? 'typed' : undefined); api.set(R.write(n)); return true; }
      draw(typed ? 'typed' : undefined);
      return true;
    }

    // ---- the screen of boxes and questions (it-rxmake.js), on the same model
    const put1 = (inp, l) => { inp.value = l.filter((x) => x !== '').join('\n'); };
    const whole = (t) => { const x = String(t).normalize('NFKC').trim(); return /^\d{1,6}$/.test(x) ? parseInt(x, 10) : null; }; // num-ok: count
    const easy = R.easy({ tap, seen, words, KINDS, START, samples, whole, undoBtn, redoBtn, BASIC, sideBySide, setRepl: (t) => api.setRepl(t), repl: () => api.repl(), panel: api.panel, model: () => m, color: () => color(), find: () => api.find(), setFind: (v) => api.setFind(v), dirty: () => dirty, canBack: () => undo.length + redo.length > 0, noTry: () => { inT.value = ''; }, empty: (none) => layout(none), edit: (f, how) => edit(f, how), back,
      good: () => linesOf(inG), bad: () => linesOf(inN), setGood: (l) => put1(inG, l), setBad: (l) => put1(inN, l), rerun: () => api.rerun(),
      put: (e, typed) => { if (load(e, 'edit', typed)) api.set(e); }, replace: (segs) => edit((x) => { x.segs = segs; }) });

    // (no form yet: nothing but the way to make one)
    const layout = (none) => { for (const x of [exprSec, easy.picBox, easy.codeBox, detail]) x.hidden = none; api.empty(none); };

    // ---- drawing
    const color = () => R.colors(m);
    function draw(how) {
      easy.draw(how === 'typed');
      sayBox.textContent = ''; partBox.textContent = ''; noteBox.textContent = note;
      undoBtn.disabled = !undo.length; redoBtn.disabled = !redo.length;
      if (!m) return;
      const col = color(), cls = (s) => (col[s.id] === undefined ? '' : ' rr-p' + col[s.id] % 8);
      const nums = R.numbers(m);
      drawExpr();
      if (m.segs.length) sayBox.textContent = dirty ? T('t.a-part-is-not-filled-in-yet.3bb674', 'A part is not filled in yet.', 'まだ入れていない所がある部品があります。') : sentence(m, api.find());
      partBox.append(list(m.segs, cls, nums, 0), adder(null));
    }
    function drawExpr() {
      exprBox.textContent = ''; if (!m) return;
      const nums = R.numbers(m), col = color(), cls = (s) => (col[s.id] === undefined ? '' : ' rr-p' + col[s.id] % 8);
      const part = (s, src) => tap('rr-chip rxb-src' + cls(s) + (open === s.id ? ' on' : ''), seen(src), () => { if (!detail.open) { easy.pick(s.id); return; } open = s.id; draw(); show(s.id); }, { 'aria-label': words(s, nums) + ': ' + src });
      const all = dirty ? null : R.shown(m, api.find());
      // ((SCREENS 01) shown as it is copied: for the whole text with ^ and $, in grey, as they belong to no box. □: an empty box; … would read as cut (REVIEW-2))
      if (all) for (const x of all) exprBox.append(x.s ? part(x.s, x.t) : el('span', { class: 'rr-chip rxb-end', text: seen(x.t) }));
      else m.segs.forEach((s) => exprBox.append(part(s, s.bad || s.k === 'group' && !s.inner.length ? '□' : R.segSrc(s))));
      copyBtn.hidden = !all || !m.segs.length;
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
      if (!BASIC[s.k]) box.append(el('code', { class: 'rxb-raw', text: seen(R.segSrc(s)) }), tap('chip', T('t.change-it-by-questions.7ccdbc', 'Change it by questions', '質問で変える'), () => easy.pick(id)));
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
          box.append(el('div', { class: 'rxb-two' }, text(TC('range', 't.from.3f6605', 'From', '始め'), vals.lo, (v, inp) => setR('lo', v, inp), { mode: 'numeric' }), text(TC('range', 't.to.ae79ea', 'To', '終わり'), vals.hi, (v, inp) => setR('hi', v, inp), { mode: 'numeric' })),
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
      box.append(el('div', { class: 'it-ex rxb-move' }, tap('chip', '↑ ' + TC('place', 't.up.2038bd', 'Up', '上へ'), () => { if (chg(id, (x, r) => { r.list.splice(r.i, 1); r.list.splice(r.i - 1, 0, x); })) say(T('t.moved-up.f1ad20', 'Moved up', '上へ移しました')); }, { disabled: i === 0 }), tap('chip', '↓ ' + TC('place', 't.down.bf93e5', 'Down', '下へ'), () => { if (chg(id, (x, r) => { r.list.splice(r.i, 1); r.list.splice(r.i + 1, 0, x); })) say(T('t.moved-down.35f50d', 'Moved down', '下へ移しました')); }, { disabled: i === segs.length - 1 }), tap('chip rxb-del', T('t.take-out.adb14a', 'Take out', '消す'), () => { open = null; chg(id, (x, r) => { r.list.splice(r.i, 1); }); })));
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
      const what = (r) => (r === null ? T('t.the-end.444978', 'the end', '終わり') : r.k === 'x' ? TF('t.x.3aa694', '“{0}”', '「{0}」', seen(r.t)) : TF('t.x.de21b7', '“{0}” ({1})', '「{0}」（{1}）', r.t, r.k === 'd' ? TC('kind', 't.digits.1cc8d4', 'digits', '数字') : r.k === 'a' ? T('t.letters.bef21e', 'letters', '英字') : r.k === 'm' ? T('t.letters-and-digits.89b1a1', 'letters and digits', '英数字') : jaNames([{ h: 'hira', k: 'kata', j: 'kanji' }[r.k]])));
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
      // (the one place where what is made of the expression is taken away: cleared, a field not filled in, another way in)
      if (!m || !m.segs.length || dirty) { easy.blank(); tryNow(); return; }
      tryNow();
      sayBox.textContent = sentence(m, find); drawExpr();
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
    // what is tried: whether it matches and, if not, one reason; where it is found in a text
    // (by the matchers of the page, at once: the RegExp of the page does one job at a time, and this one would stop that of the examples)
    const TRY = 10000; // (characters of a text tried: matched at once, while it is typed)
    function tryIt() {
      const t0 = Array.from(inT.value), t = t0.slice(0, TRY).join(''); tryOut.textContent = ''; tryOut.className = 'rxm-tried';
      if (t === '' || dirty || !m || !m.segs.length) return;
      let tree; try { tree = C.rxParse(R.write(m)); } catch (e) { return; }
      const find = api.find(), BT = tree.js || tree.own ? window.QIT._.rxbt : null, M = BT ? BT.compile(tree) : C.pikeCompile(tree), run = (l, whole, lim) => l.map((x) => (BT ? BT.matches(M, x, whole, lim, 6000000) : C.rxMatches(M, x, whole, lim)));
      try {
        const r = run([t], !find, find ? 1000 : 1)[0];
        const cps = Array.from(t), cut = (a, b) => cps.slice(a, b).join(''), put = (ok, x) => { tryOut.className = 'rxm-tried ' + (ok ? 'ok' : 'ng'); tryOut.append(el('span', { class: 'it-rxmark', 'aria-hidden': 'true', text: ok ? '✓' : '✗' }), el('span', { text: x })); };
        if (r.list.length) {
          if (!find) { put(true, T('t.it-matches.18def6', 'It matches.', '合います。')); return; }
          const line = el('div', { class: 'rxm-hits' }); let at = 0; for (const h of r.list.slice(0, 200)) { if (h.e === h.s) continue; line.append(cut(at, h.s), el('mark', { text: cut(h.s, h.e) })); at = h.e; } line.append(cut(at));
          put(true, r.list.length >= 1000 ? TF('t.found-in-places-or-more.13b1a3', 'Found in {0} places or more.', '{0} か所以上で見つかりました。', 1000) : r.list.length === 1 ? T('t.found-in-1-place.a007af', 'Found in 1 place.', '1 か所で見つかりました。') : TF('t.found-in-places.d95208', 'Found in {0} places.', '{0} か所で見つかりました。', r.list.length)); tryOut.append(line); return;
        }
        put(false, (find ? T('t.not-found.171f98', 'Not found: ', '見つかりません：') : T('t.it-does-not-match.3f42b1', 'It does not match: ', '合いません：')) + whyNot(t, find, run));
      } catch (e) { tryOut.textContent = e.steps ? T('t.stopped-this-expression.625ec4', 'Stopped: this expression takes too long on these strings.', '時間がかかるので止めました。この式は、この文字列では手間がかかりすぎます。') : errText(e); }
    }
    // one reason, the plainest: something before or after it, full-width or capital letters, else where it stops
    function whyNot(t, find, run) {
      const q = (x) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(x)), c = Array.from(t);
      if (!find) {
        const h = run([t], false, 1)[0].list[0];
        if (h && h.e > h.s) { const a = c.slice(0, h.s).join(''), b = c.slice(h.e).join(''); return a && b ? TF('t.there-is-something-before.9fc4cc', 'there is something before and after it ({0} and {1}).', '前後に文字があります（前に{0}、後ろに{1}）。', q(a), q(b)) : a ? TF('t.there-is-something-before-it.42dd68', 'there is something before it ({0}).', '前に文字があります（{0}）。', q(a)) : TF('t.there-is-something-after-it.d1ba31', 'there is something after it ({0}).', '後ろに文字があります（{0}）。', q(b)); }
      }
      const n = t.normalize('NFKC'), l = [n, t.toLowerCase(), t.toUpperCase()], r = run(l, !find, 1);
      if (n !== t && r[0].list.length) return TF('t.with-it-would-match-half.57d98e', 'with {0} it would match (half-width characters).', '{0}なら合います（半角の文字）。', q(n));
      for (const j of [1, 2]) if (l[j] !== t && r[j].list.length) return TF('t.with-it-would-match-capital.cd9f3a', 'with {0} it would match (capital or small letters).', '{0}なら合います（大文字・小文字の違い）。', q(l[j]));
      return stopText(t, find);
    }
    const tryNow = () => { tryIt(); if (Array.from(inT.value).length > TRY) tryOut.append(el('div', { class: 'it-note', text: TF('t.only-the-first-characters.e05a8a', 'Only the first {0} characters are tried.', '始めの {0} 文字だけを試しています。', TRY) })); };
    inT.addEventListener('input', () => { tryNow(); api.save(); });
    const fromEx = tap('btn rxb-from', T('t.make-the-parts-from-these.4d1840', 'Make the parts from these examples', 'この例から部品を作る'), make);
    for (const i of [inG, inN]) i.addEventListener('input', () => { madeBox.textContent = ''; api.rerun(); });
    const detail = fold(T('t.work-on-the-parts-one-by-one.865d47', 'Work on the parts one by one', '細かく作る'), false, el('div', { class: 'rxb-detail' }, warnBox, el('h3', { class: 'it-h', text: T('t.parts-from-the-start.e4b01d', 'Parts, from the start', '部品（上から順）') }), partBox,
      block(T('t.check-with-examples.689d6b', 'Check with examples', '例で確かめる'), rG, rN, sumBox, listBox, fromEx, madeBox, barBox), block(T('t.examples-at-the-edges.9e42ad', 'Examples at the edges', '境目の例'), edgeBox), lowBox));
    detail.classList.add('rxb-more');
    const kindSlot = el('div');
    // ((SCREENS 01, 17, 18) the form, then the expression as it is copied, a text to try, Copy and Keep; the rest can be closed)
    const exprSec = block(T('t.the-expression-copy-it-and.ff392a', 'The expression (copy it and use it)', 'できた式（コピーして使えます）'), kindSlot, exprBox, sayBox, rT, tryOut, el('div', { class: 'rxm-cprow' }, copyBtn, easy.lib.keepBox), easy.useBox, noteBox);
    const node = el('div', { class: 'it-rxb' }, easy.node,
      exprSec, msgBox, easy.picBox, easy.codeBox, easy.lib.node, detail);
    return { node, kindSlot, outs, load, update, good: () => inG.value, bad: () => inN.value, tried: () => inT.value, lines: () => linesOf(inG).concat(linesOf(inN)), holding: () => dirty || !m || !m.segs.length, setLines: (g, b) => { inG.value = g; inN.value = b; }, clear: () => { m = { lead: '', trail: '', segs: [], refs: [] }; undo = []; open = null; dirty = false; inG.value = inN.value = ''; easy.reset(); draw(); } };
  };
  // the colour of each part of a model (^ $ and what matches nothing itself have none)
  R.colors = function (m) { const o = {}; let j = 0; for (const s of m.segs) if (!(s.k === 'flags' || s.k === 'note' || s.k === 'none' || s.k === 'place' && /^(?:start|end|zend)$/.test(s.p.w))) o[s.id] = j++; return o; };
  // the table "Part, Meaning" of an expression as it is typed: [text, colour, words]; null when its parts are not those of the diagram
  R.rowsOf = function (src, n) {
    let m; try { m = R.read(src); } catch (e) { return null; }
    const col = R.colors(m), nums = R.numbers(m);
    return Object.keys(col).length !== n ? null : m.segs.map((s) => [R.segSrc(s, m.segs.length === 1), col[s.id], words(s, nums)]);
  };
  // the words of some nodes of a tree (each group by the number it has in the whole)
  R.meanOf = function (tree, nodes) {
    const l = R.partsOf(tree, nodes), nums = {};
    R.each(l, (s) => { if (R.isCap(s.open)) { let x = s.node; while (x && x.t !== 'grp') x = x.a; if (x) nums[s.id] = x.cap; } if (R.refers(s)) { s.p.key = '#' + s.p.g; nums[s.p.key] = s.p.g; } });
    return l.length ? sideBySide(l, nums) : T('t.nothing.0feca7', 'nothing', '何もない');
  };
  R.words = words; R.sentence = sentence; R.propList = PROPS; R.classList = CLASSES; R.propName = propName; R.classWords = classWords;
})();
