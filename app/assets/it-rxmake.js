'use strict';
/* QCalc 2.6.0 (D-261, D-263, D-266) — the screen "Build" of the tool of regular expressions, for one who knows none of its signs: four ways in
 * (an example, one answer after another, words, a sample), all to the same coloured boxes; a box is changed by questions in plain words;
 * strings that match and may not be meant are asked about; the expression comes last, with its diagram and the table of its parts in the same
 * colours. The signs are seen only in the expression, in the column "Part" of the table and in the diagram when signs are chosen for it.
 * Read after it-rxbui.js, whose model, edits and words it uses (ctx). */
(function () {
  const Q = window.QIT, H = Q.h, C = Q._.conv, R = Q._.rxb;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, block, table, keep, kept } = H;
  const len = (t) => Array.from(t).length;

  R.easy = function (ctx) {
    const { tap, seen, words, KINDS, START, samples, whole } = ctx;
    let way = 'ex', sel = null, adding = null, told = '', okSeen = [], asked = 0, more = false, mended = null, saidText = '', gap = null;
    const quoted = (t) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(t));
    const some = (l) => l.map(quoted).join(TC('list', 't.x.d3bc9a', ', ', '、'));
    // the words of a part here: a text is "always" that text
    const CAP = (s) => R.isCap(s.open);
    const plain = (s0, nums) => { const c = R.core(s0), s = c.s; if (s.k === 'fixed' && s.q.max === 1 && !s.ci && !CAP(s)) return TF('t.always.1e4e9a', 'always {0}', 'いつも{0}', quoted(s.p.text)) + (c.may ? T('t.may-be-missing.789c5b', ' (may be missing)', '（なくてもよい）') : ''); return c.out !== s ? TF('t.may-be-missing.767c71', '{0} (may be missing)', '{0}（なくてもよい）', words(s, nums)) : words(s, nums); };

    const wayBox = el('div', { class: 'it-ex rxm-ways', role: 'group', 'aria-label': T('t.how-do-you-want-to-make-it.6b493e', 'How do you want to make it?', 'どうやって作りますか？') }), inBox = el('div', { class: 'rxm-in' });
    const boxBox = el('div', { class: 'rxm-boxes' }), sayBox = el('div', { class: 'rxm-told', role: 'status' }), qBox = el('div', { class: 'rxm-q' }), askBox = el('div', { class: 'rxm-ask' });
    const picBox = el('div', { class: 'rxm-pic' }), useBox = el('div', { class: 'rxm-use' }), codeBox = el('div', { class: 'rxm-code' });
    const line = (label, ph, btn, f, val) => { // a line to type, and its button (Enter too)
      const inp = el('input', { class: 'it-in', 'data-bk': 'words', type: 'text', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: ph, 'aria-label': label });
      inp.value = val || '';
      const go = () => { if (inp.value !== '') f(inp.value, inp); };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
      return el('div', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), el('div', { class: 'rxm-lr' }, inp, tap('btn', btn, go)));
    };
    // the list a new part goes into: the top one, or that of a group or of one of the forms ({ id, alt })
    const listAt = (x, at) => { if (!at || at === 'top' || at.top) return x.segs; const r = R.find(x.segs, at.id); if (!r) return null; const s = R.core(r.s).s; return s.alts ? s.alts[at.alt] : s.inner; };
    const parentOf = (segs, id, up) => { for (const s of segs) { if (s.id === id) return up || null; const ls = s.inner ? [s.inner] : s.alts || []; for (let j = 0; j < ls.length; j++) { const p = parentOf(ls[j], id, { id: s.id, alt: j }); if (p) return p; } } return undefined; };
    const m = () => ctx.model(), segsNow = () => (m() ? m().segs : []);
    const cond = () => { const x = m(); return x && x.segs.length ? R.condOf(R.write(x)) : null; };

    // ------------------------------------------------------------ the four ways in
    function drawWays() {
      wayBox.textContent = ''; inBox.textContent = ''; wayBox.dataset.way = way; inBox.classList.toggle('say', way === 'say');
      // ((SCREENS 17, 22) first only "an example" is large; the other ways are in one row. Words: only in the languages whose words it reads)
      const ja = /^(?:ja|en)/.test(document.documentElement.lang || 'en'), to = (k) => () => { way = k; adding = k === 'ask' && !segsNow().length ? 'top' : null; condOpen = null; drawWays(); drawBoxes(); };
      wayBox.append(el('span', { class: 'rxm-wl', text: T('t.other-ways.1a39a3', 'Other ways:', 'ほかの作り方：') }), ...[['ex', T('t.by-an-example.b584f0', 'By an example', '例を入れる')], ['ask', T('t.one-by-one.469cea', 'One by one', '順に答える')], ...(ja ? [['say', T('t.in-words.f2af31', 'In words', '言葉で書く')]] : []), ['smp', T('t.from-a-sample.e7970c', 'From a sample', '見本から選ぶ')]].filter(([k]) => k !== way).map(([k, t]) => tap('chip rxm-way', t, to(k), { 'data-k': k })));
      const n = segsNow().length;
      if (way === 'ex') {
        const good = ctx.good();
        inBox.append(line(good.length && n ? T('t.one-more-example-it-widens.f1d95e', 'One more example (it widens the boxes)', 'もう 1 つ例を入れる（箱が広がります）') : T('t.type-one-example.609155', 'Type one example', '例を 1 つ入れてください'), good.length && n ? '' : T('t.e-g-555-0123.1d2049', 'e.g. 555-0123', '例：03-1234-5678'), T('t.enter-this.aa039a', 'Enter this', '入れる'), addExample));
      } else if (way === 'say') {
        inBox.append(line(T('t.write-it-in-words.f6ac68', 'Write it in words', '言葉で書いてください'), T('t.3-digits-a-hyphen-4-digits.c6ca45', '3 digits, a hyphen, 4 digits', '数字 3 個、ハイフン、数字 4 個'), T('t.make-boxes.842baa', 'Make boxes', '箱にする'), (v) => { saidText = v; take(R.fromWords(v, document.documentElement.lang), []); }, saidText));
        if (gap) inBox.append(gapPanel());
        else if (!n) inBox.append(el('div', { class: 'it-note', text: T('t.for-example.059c3e', 'For example:', 'たとえば：') }), el('div', { class: 'it-ex rxm-egs' }, ...EGS().map((t) => tap('chip', t, () => { saidText = t; take(R.fromWords(t, document.documentElement.lang), []); }))));
      } else if (way === 'smp') inBox.append(el('div', { class: 'it-ex rxb-samples' }, ...samples().map(([label, e, good, bad, nt]) => tap('chip it-ex-b', label, () => start(e, good.split('\n'), bad.split('\n'), nt)))));
      else if (n) inBox.append(tap('btn rxm-next', '＋ ' + T('t.next-part.3c6e0c', 'Next part', '次の部品'), () => { adding = 'top'; sel = null; drawBoxes(); }));
    }
    const EGS = () => [T('t.5-to-10-hiragana-characters.e84db7', '5 to 10 hiragana characters', '5 文字以上 10 文字以内のひらがな'), T('t.a-number-that-does-not-start.b3e8a9', 'a number that does not start with 0', '0 から始まらない数字'), T('t.phone-number-or-email.0802a6', 'phone number or email address', '電話番号かメールアドレス'), T('t.the-digits-after-no.9a2c9c', 'the digits after “No.”', '「No.」の後にある数字')];
    // what the words gave: the boxes of what was understood; the rest is asked about (pre: the boxes there are before)
    function take(r, pre, find) {
      if (r.none) return;
      const segs = pre.concat(r.cond ? R.read(R.condSrc(r.cond)).segs : r.segs || []);
      gap = r.part === undefined ? null : Object.assign({}, r, { segs, find: find || r.find });
      if (segs.length) start(R.joinSegs(segs), [], [], '', find || r.find);
      drawWays(); drawBoxes();
    }
    const goOn = (segs) => { const g = gap; gap = null; if (g.rest) take(R.fromWords(g.rest, document.documentElement.lang), segs, g.find); else take({ segs: [] }, segs, g.find); };
    // (the words of the person as they were typed: a space is a space)
    const asTyped = (t) => TF('t.x.3aa694', '“{0}”', '「{0}」', t);
    function gapPanel() {
      const g = gap, box = el('div', { class: 'rxm-qb ask rxm-gap', role: 'alert' }), clean = (t) => t.replace(/^[「“"]|[」”"]$/g, ''), too = (k) => (g.part ? R.nearToo(k, clean(g.part)) : null);
      const NEAR = { range: () => T('t.a-range-of-numbers.7a937a', 'A range of numbers', '数の範囲'), even: () => T('t.the-last-digit-is-0-2-4-6-or.51038d', 'The last digit is 0, 2, 4, 6 or 8', '終わりの数字が 0・2・4・6・8'), digit: () => T('t.any-digits.5cfcb8', 'any digits', '数字なら何でも'), alnum: () => T('t.letters-or-digits.3b138b', 'letters or digits', '英字か数字なら何でも'), letter: () => T('t.any-letters.f6ed7b', 'any letters', '英字なら何でも'), ja: () => T('t.japanese-characters.7f59c7', 'Japanese characters', '日本語の文字'), any: () => T('t.anything.8867c8', 'anything', '何でもよい'), sign: () => T('t.signs.4144ef', 'signs', '記号'), date: () => T('t.a-date.0aa718', 'a date', '日付'), pass: () => T('t.8-or-more-characters-with-a.73e47b', '8 or more characters with a digit, a small letter and a capital letter', '8 文字以上で、数字・小文字・大文字を含む'), text: () => TF('t.the-text-itself.dfbf07', 'the text {0} itself', '{0}という文字そのもの', asTyped(clean(g.part))) };
      if (g.self) { box.append(el('div', { class: 'rxm-qt', text: T('t.choose-the-part-below-then.cc2024', 'Choose the part below. Then go on with the rest.', '下で部品を選んでください。終わったら、続きを読みます。') }), tap('chip rxm-goon', TF('t.go-on.f81e33', 'Go on: {0}', '続き：{0}', asTyped(g.rest)), () => goOn(clone()))); return box; }
      box.append(el('div', { class: 'rxm-qt', text: g.two ? TF('t.can-be-read-in-two-ways.59d77e', '{0} can be read in two ways. Which one?', '{0}は 2 通りに読めます。どちらですか？', asTyped(g.part)) : !g.part ? T('t.something-is-missing-at-the.1ff35d', 'Something is missing at the end', '終わりに何か足りません') : (R.askedNumber(g.part) ? TF('t.cannot-be-made-here.cf94d7', '{0} cannot be made here.', '{0}は、ここでは作れません。', asTyped(g.part)) : TF('t.is-not-understood.14abb0', '{0} is not understood.', '{0}が分かりません。', asTyped(g.part))) }), g.two || !g.part ? '' : el('div', { class: 'it-note', text: T('t.what-is-below-is-not-the.85f25c', 'What is below is not the same. Choose what is near, or write it in another way.', '下の物は、同じ意味ではありません。近い物を選ぶか、別の言い方で書いてください。') }));
      if (g.segs.length) box.append(el('div', { class: 'it-note', text: T('t.what-comes-before-it-is-in.b383c2', 'What comes before it is in the boxes below.', 'その前までは、下の箱にしました。') }));
      box.append(el('div', { class: 'it-ex' }, ...(g.part ? g.near || [] : []).map((k) => tap('chip rxm-near', k.words ? k.words.map(asTyped).join(T('t.or.439ac6', ' or ', ' か ')) : k.segs ? (k.mix ? T('t.mixed-in-any-order.8e63dd', 'mixed in any order', '混ざっていてよい') : T('t.one-after-another-in-this.effd41', 'one after another, in this order', 'この順に並ぶ')) : NEAR[k]() + (too(k) ? ' ' + TF('t.matches-too.5ed148', '({0} matches too)', '（{0}も合います）', asTyped(too(k))) : ''), () => { const t = too(k); goOn(g.segs.concat(R.nearSegs(k, clean(g.part)))); if (t) { told = TF('t.in-place-of-there-is-now-it.4241b2', 'In place of {0} there is now “{1}”. It is not the same: {2} matches too.', '{0}の代わりに「{1}」を入れました。同じ意味ではありません：{2}も合います。', asTyped(g.part), NEAR[k](), asTyped(t)); sayBox.textContent = told; } }, { 'data-k': typeof k === 'string' ? k : '' })),
        tap('chip rxm-self', T('t.choose-a-part-myself.3bf99d', 'Choose a part myself', '自分で部品を選ぶ'), () => { adding = 'top'; sel = null; gap = g.rest ? Object.assign({}, g, { self: true }) : null; drawWays(); drawBoxes(); })));
      return box;
    }
    // a new expression: all of it, with its examples
    function start(e, good, bad, nt, find) { calm = []; always = null; ctx.setGood(good); ctx.setBad(bad); okSeen = []; asked = 0; more = false; mended = null; told = nt || ''; sel = null; adding = null; was = null; condOpen = null; ctx.setFind(!!find); ctx.put(e); }
    function addExample(v) {
      const good = ctx.good(), n = segsNow();
      told = '';
      if (!n.length || cond()) {
        // (a form QCalc knows: asked, not taken by itself)
        const k = samples().filter(([, e]) => { const f = R.tester(e); return f && f(v); });
        start(R.joinSegs(R.fromOne(v)), [v], []);
        const mx = R.mixed(v);
        known = k.length ? { v, l: k.slice(0, 3) } : mx ? { v, l: [], mx } : null;
        drawAsk();
        return;
      }
      const all = good.concat(good.indexOf(v) < 0 ? [v] : []), f = R.tester(R.write(m()));
      if (f && f(v)) { const st = R.steady(n, all, calm); if (st) { calm.push(st.id); ctx.setGood(all); byEx = true; always = st; told = ''; ctx.replace(st.segs); return; } ctx.setGood(all); told = TF('t.matches-as-it-is.6ffb7b', '{0} matches as it is.', '{0}は、そのままで合います。', quoted(v)); drawWays(); drawBoxes(); ctx.rerun(); return; }
      const w = R.widen(n, v);
      if (w) {
        ctx.setGood(all); byEx = true;
        const where = w.changed;
        ctx.replace(w.segs);
        const nums = R.numbers(m()), l = [];
        R.formsOf(m().segs).forEach((x) => x.forEach((s, i) => { if (where.indexOf(s.id) >= 0) l.push(TF('t.box.981ece', 'box {0}: {1}', '{0} つ目の箱：{1}', i + 1, plain(s, nums))); }));
        told = TF('t.changed-so-that-matches.bb48b9', 'Changed so that {0} matches. {1}', '{0}も合うように変えました。{1}', quoted(v), l.join(TC('list', 't.x.d3bc9a', ', ', '、')));
        mark = where; drawBoxes(); drawWays();
        return;
      }
      ask = { v, all }; drawAsk();
    }
    let known = null, ask = null, mark = [], calm = [], always = null; // (always: the same letters in every example, asked about)

    // ------------------------------------------------------------ the boxes
    let texts = {};
    function drawBoxes() {
      boxBox.textContent = ''; sayBox.textContent = told;
      R.search = ctx.find();
      const segs = segsNow(), c = cond();
      drawCond();
      places();
      if (c) { boxBox.append(condPanel(c)); qBox.textContent = ''; return; }
      if (!segs.length) { if (way === 'ask' && !adding && condOpen !== 'between') adding = 'top'; drawQ(); places(); return; }
      const good = ctx.good(), nums = R.numbers(m()), forms = R.formsOf(segs);
      texts = {};
      const made = R.egs(segs, 3), names = formNames(forms);
      if (forms.length > 1) boxBox.append(el('div', { class: 'rxm-either', text: forms.length === 2 ? TF('t.matches-either.191e49', 'Matches either: {0}', 'どちらかに合う：{0}', names.join(T('t.or.e49a64', ', or ', ' または '))) : TF('t.matches-any-of.2b8251', 'Matches any of: {0}', 'どれかに合う：{0}', names.join(T('t.or.e49a64', ', or ', ' または '))) }));
      forms.forEach((l, j) => {
        const got = good.map((g) => R.pieces(l, g)).filter(Boolean), p = got[got.length - 1] || made.map((g) => R.pieces(l, g)).find(Boolean) || null;
        l.forEach((s, i) => { texts[s.id] = got.map((x) => x[i]).filter((x) => x); });
        if (forms.length > 1) boxBox.append(el('div', { class: 'rxm-form' + (j ? ' or' : '') }, j ? el('span', { class: 'rxm-or', text: T('t.or.175835', 'or', 'または') }) : '', el('b', { text: names[j] })));
        boxBox.append(row(l, p, got.length > 0, forms.length > 1 ? 0 : -1, nums));
      });
      // ((SCREENS 07) the examples of the person and those made here, each under its name)
      if (good.length) boxBox.append(el('div', { class: 'it-ex rxm-goods' }, el('span', { class: 'rxm-wl', text: T('t.your-examples.e569b5', 'Your examples:', '入れた例：') }), ...good.slice(0, 12).map((g) => tap('chip', seen(g) + ' ×', () => { ctx.setGood(good.filter((x) => x !== g)); drawWays(); drawBoxes(); ctx.rerun(); }, { 'aria-label': TF('t.take-away-the-example.001239', 'Take away the example {0}', '例「{0}」を外す', g) }))));
      const own = segs.every((s) => s.k === 'fixed' && s.q.max === 1) ? [] : made.filter((x) => good.indexOf(x) < 0);
      if (own.length) boxBox.append(el('div', { class: 'it-note rxm-made', text: TF('t.examples-made-by-qcalc-which.59ccf0', 'Examples made by QCalc, which match too: {0}', 'QCalc が作った例（これも合います）：{0}', some(own)) }));
      drawQ();
    }
    // ((SCREENS 21) a form by its name: a sample that it is, or an example of it)
    function formNames(forms) {
      const L = samples(), t = forms.map((l) => R.write({ lead: '', trail: '', segs: l })), eg = forms.map((l) => R.egs(l, 2));
      const nm = forms.map((l, j) => { const x = L.find(([, e]) => e === t[j]) || L.find(([, e, good]) => { const f = R.tester(e), g = R.tester(t[j]); return f && g && eg[j].length && eg[j].every((y) => f(y)) && g(good.split('\n')[0]); }); return x ? x[0] : null; });
      return nm.map((n, j) => (n && nm.indexOf(n) === nm.lastIndexOf(n) ? n : eg[j].length ? TF('t.like.694ebd', 'like {0}', '{0}のような形', quoted(eg[j][0])) : TF('t.form.3b1473', 'Form {0}', '形 {0}', j + 1)));
    }
    // ((REVIEW-2) two lines at most in a box: a long one is said by what it is; all of it is there when the box is opened)
    const wideOf = (t) => Array.from(t).reduce((w, c) => w + (c.codePointAt(0) > 0x2e80 ? 2 : 1), 0);
    const often = (s, t) => { const q = s.q; return !s.q.src ? t : q.min === 0 && q.max === 1 ? t + T('t.may-be-missing.789c5b', ' (may be missing)', '（なくてもよい）') : t + ' ' + (q.max === Infinity ? TF('t.or-more-times.ebbd5d', '{0} or more times', '{0} 回以上', q.min) : q.min === q.max ? TF('t.times.72f0ed', '{0} times', '{0} 回', q.min) : TF('t.to-times.d6344f', '{0} to {1} times', '{0}〜{1} 回', q.min, q.max)); };
    function short(s0, nums, t) {
      const c = R.core(s0), s = c.s;
      if (wideOf(t) <= (s.k === 'look' ? 76 : 40)) return t; // (a condition said whole, in three lines at most: of five the digit was named and the others were "only where this follows")
      const may = (x) => (c.may && c.out !== s ? x + T('t.may-be-missing.789c5b', ' (may be missing)', '（なくてもよい）') : x), n = (q) => (q.max === Infinity ? TF('t.or-more.0ee405 (count)', '{0} or more', '{0} 個以上', q.min) : q.min === q.max ? TF('t.x.0b0c6f (count)', '{0}', '{0} 個', q.min) : TF('t.to.2e6026 (count)', '{0} to {1}', '{0}〜{1} 個', q.min, q.max));
      // (a group that is kept under a name: the name, which says more than how many boxes are in it; one box alone: what it is)
      if (s.k === 'group' && CAP(s) && R.nameOf(s.open)) return may(often(s, TF('t.taken-out-as.00b1ae', 'kept as “{0}”', '「{0}」として取り出す', R.nameOf(s.open))));
      if (s.k === 'group' && s.inner.length === 1 && !CAP(s)) return may(often(s, short(s.inner[0], nums, plain(s.inner[0], nums))));
      if (s.k === 'group') return may(often(s, TF('t.a-group-of-boxes.f2a40e', 'a group of {0} boxes', 'まとまり（箱 {0} 個）', s.inner.length)));
      if (s.k === 'or') return may(often(s, TF('t.one-of-forms.4142bf', 'one of {0} forms', '{0} つの形のどれか', s.alts.length)));
      if (s.k === 'words') return may(often(s, TF('t.or-one-of-more.b6b09c', '{0} or one of {1} more', '{0}か、ほか {1} 個のどれか', quoted(s.p.list[0]), s.p.list.length - 1)));
      if (s.k === 'oneof' || s.k === 'set' && !s.p.neg) return may(TF('t.characters-of-this-kind.0fa65d', 'characters of this kind: {0}', 'この種類の文字：{0}', n(s.q)));
      if (s.k === 'notof' || s.k === 'set') return may(TF('t.all-but-some-characters.d6295f', 'all but some characters: {0}', '決めた文字以外：{0}', n(s.q)));
      if (s.k === 'look') return s.p.behind ? (s.p.neg ? T('t.only-where-this-is-not.affc54', 'only where this is not before', '前にこれがない所だけ') : T('t.only-where-this-is-before.a8cdac', 'only where this is before', '前にこれがある所だけ')) : s.p.neg ? T('t.only-where-this-does-not.d648e5', 'only where this does not follow', '後ろにこれがない所だけ') : T('t.only-where-this-follows.94a66c', 'only where this follows', '後ろにこれがある所だけ');
      if (s.k === 'cond') return T('t.if-this-if-not-that.427c8f', 'if …, this; if not, that', 'もし…なら、これ。そうでなければ、これ');
      return t;
    }
    function row(l, p, real, col, nums) {
      const box = el('div', { class: 'rxm-row' }), cl = ctx.color();
      l.forEach((s, i) => {
        const j = col >= 0 ? i : cl[s.id], t = p && p[i] ? p[i] : s.k === 'raw' ? '' : (R.anew(segsNow()), R.some(s)) || '', cap = s.bad ? T('t.not-filled-in-yet.37df4a', 'not filled in yet', 'まだ入れていません') : plain(s, nums), brief = s.bad ? cap : short(s, nums, cap);
        const b = tap('rxm-box' + (j === undefined ? '' : ' rr-chip rr-p' + j % 8) + (sel === s.id ? ' on' : '') + (mark.indexOf(s.id) >= 0 ? ' new' : ''), '', () => pick(s.id), { 'aria-label': (t ? quoted(t) + ', ' : '') + cap, 'aria-expanded': String(sel === s.id), 'data-id': String(s.id) });
        b.append(el('span', { class: 'rxm-t' + (real ? '' : ' made'), text: t ? seen(t) : R.takesNothing(s) ? '◇' : '□' }), el('span', { class: 'rxm-c', text: brief }));
        box.append(b);
      });
      return box;
    }
    function pick(id) { sel = sel === id ? null : id; adding = null; mark = []; drawBoxes(); if (sel !== null) try { qBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* (an old WebView) */ } }

    // ------------------------------------------------------------ the questions of a box
    const one = (f) => ctx.edit((x) => { const r = R.find(x.segs, sel); if (!r) return false; return f(r); });
    const chips = (label, items, on, f) => el('div', { class: 'rxm-qs' }, el('div', { class: 'rxm-qt', text: label }), el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': label }, ...items.map(([k, t]) => tap('chip' + (k === on ? ' on' : ''), t, () => f(k), { role: 'radio', 'aria-checked': String(k === on), 'data-k': k }))));
    const nField = (label, v, f) => { const i = el('input', { class: 'it-in rxm-n', 'data-bk': 'count', inputmode: 'numeric', 'aria-label': label }); i.value = v; i.addEventListener('input', () => f(i.value)); return el('label', { class: 'rxm-nl' }, el('span', { text: label }), i); };
    let nm = null, kindsAll = null; // (nm: n to m was chosen and is still n to n; kindsAll: the box whose every kind is shown)
    function drawQ() {
      qBox.textContent = ''; askBox.hidden = sel !== null && !!R.find(segsNow(), sel); // (one question at a time)
      if (adding) { qBox.append(kindsBox()); return; }
      const hit = sel === null ? null : R.find(segsNow(), sel);
      if (!hit) { sel = null; return; }
      const c = R.core(hit.s), s = c.s, seenT = (texts[hit.s.id] || []), last = seenT[seenT.length - 1] || '', box = el('div', { class: 'rxm-qb' });
      const why = el('div', { class: 'rxb-why', role: 'alert' });
      const put = (n, keepQ) => one((h) => { const c2 = R.core(h.s), q = c2.s.q; if (keepQ) R.change(n, { q: { min: q.min, max: q.max, lazy: q.lazy } }); if (c2.out === c2.s) { n.id = h.s.id; h.list[h.i] = n; } else c2.out.inner[0] = n; });
      // (a change from a field: the boxes and the answer are drawn anew, the questions stay with the caret in them)
      const typed = (f, bad) => { why.textContent = bad || ''; ctx.edit((x) => { const s2 = R.core(R.find(x.segs, sel).s).s; if (bad) s2.bad = true; else f(s2); }, 'typed'); };
      const units = { digit: 1, letter: 1, alnum: 1, ja: 1, any: 1, oneof: 1, notof: 1, space: 1, group: 1, prop: 1, set: 1, code: 1, nl: 1, date: 1, bref: 1, atom: 1, or: 1, words: 1, range: 1, gc: 1, call: 1 };
      const path = pathOf(segsNow(), sel);
      if (path && path.length) box.append(el('div', { class: 'it-ex rxm-path', role: 'navigation', 'aria-label': T('t.where-this-box-is.8747e4', 'Where this box is', 'この箱のある所') }, tap('chip', T('t.the-whole.a589c0', 'The whole', '全体'), () => { sel = null; drawBoxes(); }), ...path.map((x) => tap('chip', '› ' + x.t, () => { sel = x.id; drawBoxes(); }))));
      const nowIs = plain(hit.s, R.numbers(m()));
      if (s.k !== 'raw' && !R.takesNothing(s)) box.append(el('div', { class: 'rxm-sum', text: c.may ? nowIs : TF('t.always-there.eac366', '{0} · always there', '{0}・必ずある', nowIs) }));
      if (!ctx.BASIC[s.k] || s.k === 'group' || s.k === 'or') {
        if (s.k === 'raw' || R.takesNothing(s)) box.append(el('div', { class: 'rxm-qt', text: words(s, R.numbers(m())) }));
        more1(s, box, one, typed, chips);
        const ls = s.inner ? [s.inner] : s.alts || [], nums = R.numbers(m());
        ls.forEach((l, j) => {
          if (ls.length > 1) box.append(el('div', { class: 'rxm-form', text: s.k === 'cond' ? [...(s.p.w === 'look' ? [T('t.what-is-looked-at.f43cc2', 'What is looked at', '見る物')] : []), T('t.if-so.3fd008', 'If so', 'そうなら'), T('t.if-not.5c900f', 'If not', 'そうでなければ')][j] : TF('t.form.3b1473', 'Form {0}', '形 {0}', j + 1) }));
          if (l.length) box.append(row(l, null, true, 0, nums));
          if (s.k === 'cond' && s.p.w === 'look' && j === 0) return;
          box.append(el('div', { class: 'it-ex' }, tap('chip rxm-inadd', '＋ ' + T('t.add-inside.39ad76', 'Add inside', 'この中に足す'), () => { adding = { id: hit.s.id, alt: j }; sel = null; drawBoxes(); }),
            ...(s.k === 'or' && ls.length > 2 ? [tap('chip', T('t.take-this-form-out.73572a', 'Take this form out', 'この形を消す'), () => one((h) => { R.core(h.s).s.alts.splice(j, 1); }))] : []), ...(s.k === 'or' && ls.length > 1 && j > 0 ? [tap('chip', T('t.try-this-form-first.77d641', 'Try this form first', 'この形を先に試す'), () => one((h) => { const a = R.core(h.s).s.alts; a.splice(j - 1, 0, a.splice(j, 1)[0]); }))] : [])));
        });
        if (s.k === 'or') box.append(tap('chip', '＋ ' + T('t.add-a-form.981af2', 'Add a form', '形を足す'), () => { if (one((h) => { R.core(h.s).s.alts.push([]); })) { adding = { id: hit.s.id, alt: s.alts.length }; sel = null; drawBoxes(); } }));
      } else {
        const L = [], uniq = Array.from(new Set(seenT)), isD = /^[0-9]+$/.test(last || R.some(s) || ''), isA = /^[A-Za-z]+$/.test(last || R.some(s) || ''), isJ = Array.from(last).length > 0 && Array.from(last).every((x) => /[hkj]/.test(R.kindOf(x) || ''));
        const always = s.k === 'fixed' ? s.p.text : last;
        L.push(['fixed', always ? TF('t.always.1e4e9a', 'always {0}', 'いつも{0}', quoted(always)) : T('t.always-the-same-text.88be61', 'always the same text', 'いつも同じ文字')]);
        if (isD || /^(?:digit|range|alnum)$/.test(s.k)) L.push(['digit', T('t.any-digits.5cfcb8', 'any digits', '数字なら何でも')], ['range', T('t.a-range-of-numbers-1-to-12.a5fbe7', 'a range of numbers (1 to 12 …)', '数の範囲（1〜12 など）')]);
        if (isA || /^(?:letter|alnum)$/.test(s.k)) L.push(['letter', T('t.any-letters.f6ed7b', 'any letters', '英字なら何でも')]);
        if (isD || isA || s.k === 'alnum') L.push(['alnum', T('t.letters-or-digits.3b138b', 'letters or digits', '英字か数字なら何でも')]);
        if (isJ || s.k === 'ja') L.push(['ja', T('t.japanese-characters.7f59c7', 'Japanese characters', '日本語の文字')]);
        L.push(['words', T('t.one-of-some-words.cf6e9e', 'one of some words', '決まった言葉のどれか')], ['oneof', T('t.one-of-some-characters.5cec5f', 'one of some characters', '決まった文字のどれか')]);
        if (s.k === 'notof') L.push(['notof', T('t.any-but-these.f0b023', 'any but these', 'これ以外の文字')]);
        if (s.k === 'space') L.push(['space', T('t.spaces.9b584b', 'Spaces', '空白')]);
        L.push(['any', T('t.anything.8867c8', 'anything', '何でもよい')]);
        // (the nearest ones first; the rest when asked for)
        const near = L.filter(([k], j) => k === s.k || (j < 4 && !/^(?:words|oneof|notof|space|any)$/.test(k)) || L.length <= 4), rest = kindsAll === sel ? [] : L.filter((x) => near.indexOf(x) < 0); // regex-ok: the kinds of boxes
        box.append(chips(T('t.what-goes-in-here.4a9cc1', 'What goes in here?', 'ここに入るのは？'), (rest.length ? near.concat([['more', T('t.more-kinds.3570e7', 'More kinds', 'ほかの種類')]]) : L), s.k, (k) => {
          if (k === 'more') { kindsAll = sel; drawQ(); return; }
          if (k === s.k) return;
          const cnt = units[k] && units[s.k] && !/^(?:words|range)$/.test(k + s.k);
          const n0 = last ? len(last) : 1, n = k === 'fixed' ? R.make('fixed', { text: last || R.some(s) || '-' }) : k === 'words' ? R.make('words', { list: uniq.length ? uniq : ['jpg', 'png'] }) : k === 'oneof' ? R.make('oneof', { chars: R.toField(Array.from(last || '-').map((x) => [x.codePointAt(0), x.codePointAt(0)])) || '-' }) : k === 'range' ? rangeFor(uniq) : k === 'letter' || k === 'alnum' ? R.make(k, { how: /[a-z]/.test(uniq.join('')) ? (/[A-Z]/.test(uniq.join('')) ? 'both' : 'low') : /[A-Z]/.test(uniq.join('')) ? 'up' : 'both' }) : R.make(k, JSON.parse(JSON.stringify(START[k] || {})));
          if (!cnt && units[k] && !/^(?:words|range)$/.test(k) && n0 > 1) R.change(n, { q: { min: Math.min(...uniq.map(len), n0), max: Math.max(...uniq.map(len), n0) } });
          put(n, cnt);
        }));
        if (s.k === 'fixed') box.append(field1(T('t.text.c3328c', 'Text', '文字'), s.p.text, (v) => typed((x) => R.change(x, { p: { text: v } }), v ? '' : T('t.type-the-text.415539', 'Type the text', '文字を入れてください'))));
        if (s.k === 'letter' || s.k === 'alnum') box.append(chips(T('t.capital-or-small.3a5955', 'Capital or small?', '大文字？ 小文字？'), [['both', T('t.both.fc39b1', 'both', 'どちらでも')], ['up', T('t.capital-only.befb50', 'capital only', '大文字だけ')], ['low', T('t.small-only.783998', 'small only', '小文字だけ')]], s.p.how, (how) => one((h) => { R.change(R.core(h.s).s, { p: { how } }); })));
        if (s.k === 'ja') box.append(el('div', { class: 'it-ex', role: 'group' }, ...[['hira', T('t.hiragana.b5f4fa', 'hiragana', 'ひらがな')], ['kata', T('t.katakana.2a2106', 'katakana', 'カタカナ')], ['kanji', T('t.kanji.1577bb', 'kanji', '漢字')]].map(([k, t]) => { const on = s.p.kinds.indexOf(k) >= 0; return tap('chip' + (on ? ' on' : ''), t, () => one((h) => { const x = R.core(h.s).s, l = on ? x.p.kinds.filter((y) => y !== k) : x.p.kinds.concat(k); if (!l.length) return false; R.change(x, { p: { kinds: l } }); }), { 'aria-pressed': String(on) }); })));
        if (s.k === 'words') box.append(field1(T('t.words-one-per-line.21994b', 'Words (one per line)', '言葉（1 行に 1 つ）'), s.p.list.join('\n'), (v) => { const l = v.split('\n').filter((x) => x !== ''); typed((x) => R.change(x, { p: { list: l } }), l.length ? '' : T('t.type-the-words.1ca159', 'Type the words', '言葉を入れてください')); }, true));
        if (s.k === 'oneof' || s.k === 'notof') box.append(field1(T('t.characters.b6f59f', 'Characters', '文字'), s.p.chars, (v) => typed((x) => R.change(x, { p: { chars: v } }), v ? '' : T('t.type-the-characters.cd9f5a', 'Type the characters', '文字を入れてください'))), el('div', { class: 'it-note', text: T('t.side-by-side-a-z-is-all-from.ba68bb', 'Side by side; a-z is all from a to z.', '続けて書きます。a-z は a から z までの全部です。') }));
        if (s.k === 'range') {
          const v = { lo: String(s.p.lo), hi: String(s.p.hi) }, upd = () => { const a = whole(v.lo), b = whole(v.hi), bad = a === null || b === null || a > 99999 || b > 99999 ? T('t.type-whole-numbers-from-0-to.bb7f72', 'Type whole numbers from 0 to 99999', '0〜99999 の整数を入れてください') : a >= b ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : ''; typed((x) => R.change(x, { p: { lo: a, hi: b } }), bad); };
          box.append(el('div', { class: 'rxm-ns' }, nField(TC('range', 't.from.3f6605', 'From', '始め'), v.lo, (x) => { v.lo = x; upd(); }), nField(TC('range', 't.to.ae79ea', 'To', '終わり'), v.hi, (x) => { v.hi = x; upd(); })),
            chips(T('t.a-0-before-a-small-number.a6e351', 'A 0 before a small number?', '小さい数の前に 0 を付ける？'), [['no', T('t.no-1.f5c59c', 'no: 1', '付けない：1')], ['pad', T('t.always-01.a84de0', 'always: 01', 'いつも付ける：01')], ['opt', T('t.either.fa98d8', 'either', 'どちらでも')]], s.p.zero, (zero) => one((h) => { R.change(R.core(h.s).s, { p: { zero } }); })));
        }
      }
      {
        // (words, a range: how many only when it is asked for)
        if (units[s.k] && (!/^(?:words|range|or|date|bref)$/.test(s.k) || s.q.src && !c.may || nm === sel)) {
          const q = s.q, own = c.may && c.out === s, a = own ? 1 : q.min, on = q.max === Infinity ? 'inf' : nm === sel || a !== q.max ? 'nm' : 'n';
          const cs = seenT.map(len), lo = cs.length ? Math.min(...cs) : a, hi = cs.length ? Math.max(...cs) : a;
          const setQ = (min, max) => one((h) => { const x = R.core(h.s), may = x.may && x.out === x.s; if (may && !(min === 1 && max === 1)) { R.setMay(h.list, h.i, false); R.change(h.list[h.i], { q: { min, max } }); R.setMay(h.list, h.i, true); } else if (!may) R.change(x.s, { q: { min, max } }); });
          box.append(chips(T('t.how-many.a6a2fd', 'How many?', '何個？'), [['n', TF('t.only.7a4d78 (count)', 'only {0}', '{0} 個だけ', on === 'n' ? a : hi)], ['nm', a !== q.max && q.max !== Infinity ? TF('t.to.2e6026 (count)', '{0} to {1}', '{0}〜{1} 個', a, q.max) : T('t.from-to.ee674b', 'from … to …', '〜個から〜個')], ['inf', T('t.any-number-1-or-more.7a9570', 'any number, 1 or more', '何個でも（1 個以上）')]], on, (k) => {
            nm = k === 'nm' ? sel : null;
            if (k === 'n') setQ(on === 'n' ? a : hi, on === 'n' ? a : hi); else if (k === 'inf') setQ(1, Infinity); else if (q.max === Infinity) setQ(lo, Math.max(hi, lo + 1)); else drawQ();
          }));
          const v = { a: String(a), b: q.max === Infinity ? '' : String(q.max) }, upd = () => { const x = whole(v.a), y = on === 'n' ? x : whole(v.b), bad = x === null || y === null || x > 1000 || y > 1000 || y < 1 ? T('t.type-whole-numbers-from-1-to.fe7775', 'Type whole numbers from 1 to 1000', '1〜1000 の整数を入れてください') : x > y ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : ''; typed((z) => { z.bad = false; R.change(z, { q: { min: x, max: y } }); }, bad); };
          if (!own && on === 'n') box.append(el('div', { class: 'rxm-ns' }, nField(TC('count', 't.number.b7baa1', 'Number', '個数'), v.a, (x) => { v.a = x; upd(); })));
          if (!own && on === 'nm') box.append(el('div', { class: 'rxm-ns' }, nField(T('t.at-least.2233bf', 'At least', '少なくとも'), v.a, (x) => { v.a = x; upd(); }), nField(T('t.at-most.b7ff6c', 'At most', '多くても'), v.b, (x) => { v.b = x; upd(); })));
        }
      }
      if (s.k !== 'raw' && !R.takesNothing(s) && (c.may || c.out === s && (s.q.min === 1 && s.q.max === 1 || units[s.k]))) box.append(el('div', { class: 'it-ex' }, tap('chip' + (c.may ? ' on' : ''), T('t.may-be-missing.f33ce2', 'May be missing', 'なくてもよい'), () => one((h) => { R.setMay(h.list, h.i, !c.may); }), { 'aria-pressed': String(!!c.may), 'data-k': c.may ? 'no' : 'yes' })));
      box.append(deeper(hit, c, one));
      const oth = ctx.BASIC[s.k] && s.k !== 'group' && s.k !== 'or' ? R.others(hit.s, seenT) : [], up = parentOf(segsNow(), sel);
      if (oth.length && !hit.s.bad) box.append(el('div', { class: 'rxm-also', text: TF('t.here-would-match-too.7951bc', 'Here {0} would match too.', 'ここには{0}も合います。', some(oth)) }));
      box.append(why, el('div', { class: 'it-ex rxm-acts' }, ...(way === 'ask' ? [tap('chip', '＋ ' + T('t.next-part.3c6e0c', 'Next part', '次の部品'), () => { adding = up || 'top'; sel = null; drawBoxes(); })] : []), ...(up ? [tap('chip rxm-up', '← ' + T('t.back-to-the-group.bdd8e2', 'Back to the group', 'まとまりに戻る'), () => { sel = up.id; drawBoxes(); })] : []), tap('chip', way === 'ask' ? T('t.that-is-all.5f3b1f', 'That is all', 'これで終わり') : T('t.close.bbfa77', 'Close', '閉じる'), () => { sel = null; drawBoxes(); }), tap('chip', T('t.take-this-box-out.b4519f', 'Take this box out', 'この箱を消す'), () => { const id = sel; sel = null; ctx.edit((x) => { const r = R.find(x.segs, id); r.list.splice(r.i, 1); }); })), ...ops(hit, sel));
      qBox.append(box);
    }
    // the way in: the boxes around this one
    function pathOf(segs, id) { for (const s of segs) { if (s.id === id) return []; for (const l of s.inner ? [s.inner] : s.alts || []) { const p = pathOf(l, id); if (p) return [{ id: s.id, t: s.k === 'look' ? T('t.condition.2f4979', 'Condition', '条件') : s.k === 'or' ? T('t.forms.4bec95', 'Forms', '形') : T('t.group.171a06', 'Group', 'まとまり') }].concat(p); } } return null; }
    // move, copy, put in between, join with the next, take the group apart
    function ops(hit, id) {
      const L = hit.list, i = hit.i, s = hit.s, go = (f) => ctx.edit((x) => { const r = R.find(x.segs, id); return f(r.list, r.i, r.s); });
      const ins = (d) => { const p = parentOf(segsNow(), id) || 'top'; adding = Object.assign({}, p === 'top' ? { top: true } : p, { pos: i + d }); sel = null; drawBoxes(); };
      const flat = s.k === 'group' && !CAP(s) && !s.p.flags && s.q.min === 1 && s.q.max === 1;
      const l = [tap('chip', '←', () => go((a, k, x) => { a.splice(k, 1); a.splice(k - 1, 0, x); }), { 'aria-label': T('t.move-it-before.d40e96', 'Move it before', '前へ動かす'), disabled: i === 0 }), tap('chip', '→', () => go((a, k, x) => { a.splice(k, 1); a.splice(k + 1, 0, x); }), { 'aria-label': T('t.move-it-after.13a78c', 'Move it after', '後ろへ動かす'), disabled: i === L.length - 1 }),
        tap('chip', T('t.put-one-before.13d39c', 'Put one before', 'この前に足す'), () => ins(0)), tap('chip', T('t.put-one-after.cca7a0', 'Put one after', 'この後ろに足す'), () => ins(1)), tap('chip', T('t.copy-this-box.a1b022', 'Copy this box', '写す'), () => go((a, k, x) => { const y = R.clone({ lead: '', trail: '', segs: [x] }).segs; R.renew(y); a.splice(k + 1, 0, y[0]); }))];
      if (i < L.length - 1) l.push(tap('chip rxm-join', T('t.join-with-the-next.74b43e', 'Join with the next', '次の箱とまとめる'), () => go((a, k, x) => { const n = a.splice(k + 1, 1)[0]; if (x.k === 'group' && !CAP(x) && !x.p.flags && x.open && x.q.min === 1 && x.q.max === 1) x.inner.push(n); else { const g = R.make('group', { inner: [x, n] }); a[k] = g; sel = g.id; } })));
      if (flat) l.push(tap('chip rxm-apart', T('t.take-the-group-apart.0b4e63', 'Take the group apart', 'まとまりをばらす'), () => { sel = null; go((a, k, x) => { a.splice(k, 1, ...x.inner); }); }));
      else if (s.k !== 'group' && !R.takesNothing(s)) l.push(tap('chip rxm-wrap', T('t.make-it-a-group.f15ecd', 'Make it a group', 'まとまりにする'), () => go((a, k, x) => { const g = R.make('group', { inner: [x] }); a[k] = g; sel = g.id; })));
      return [el('details', { class: 'it-fold rxm-ops' }, el('summary', { text: T('t.move-add-join.d784a3', 'Move, add, join', '動かす・足す・まとめる') }), el('div', { class: 'it-ex' }, ...l))];
    }
    // what is asked for less often: taken out and named, as short as can be, capital and small letters here
    function deeper(hit, c, one) {
      const s = c.s, l = [];
      if (/^(?:group|words|range|or)$/.test(s.k) && s.open !== '' || s.k === 'words') {
        const cap = CAP(s), f = s.p.flags ? s.open.slice(2, -1).split('-') : null;
        if (!s.p.flags) {
          l.push(chips(T('t.take-this-out-to-put-it.51ef31', 'Take this out (to put it elsewhere, or to ask for it again)?', 'ここを取り出す？（並べ替えたり、同じ物をもう一度求めたりできます）'), [['no', T('t.no.fd1286', 'no', 'いいえ')], ['yes', T('t.yes.fb360f', 'yes', 'はい')]], cap ? 'yes' : 'no', (k) => one((h) => { R.change(R.core(h.s).s, { open: k === 'yes' ? '(' : '(?:' }); })));
          if (cap) { const e = el('div', { class: 'rxb-why', role: 'alert' }); l.push(field1(T('t.its-name-letters-not-needed.c51650', 'Its name (letters, not needed)', '名前（英字。なくてもよい）'), R.nameOf(s.open), (v) => { const x = v.trim(), ok = x === '' || /^[A-Za-z_]\w*$/.test(x); e.textContent = ok ? '' : T('t.a-name-is-letters-digits-and.c3eca3', 'A name is letters, digits and _, a letter first', '名前は英字・数字・_ で、英字から始めてください'); if (ok) ctx.edit((y) => { R.change(R.core(R.find(y.segs, sel).s).s, { open: x ? '(?<' + x + '>' : '(' }); }, 'typed'); }), e); } // regex-ok: the name of a group
        }
        if (s.k === 'group' && !cap) { const on = f ? f[0] : ''; l.push(chips(T('t.capital-and-small-letters-in.817812', 'Capital and small letters in here', 'この中の大文字と小文字'), [['no', T('t.as-written.ee13bb', 'as written', '書いたとおり')], ['i', TC('case', 't.the-same.f35b07', 'the same', '区別しない')]], /i/.test(on) ? 'i' : 'no', (k) => one((h) => { const x = R.core(h.s).s, o = on.replace('i', '') + (k === 'i' ? 'i' : ''); x.open = o || f && f[1] ? '(?' + o + (f && f[1] ? '-' + f[1] : '') + ':' : '(?:'; x.p.flags = x.open !== '(?:'; }))); }
      }
      if (s.q.src && s.q.min !== s.q.max) l.push(chips(T('t.when-more-than-one-length-is.515071', 'When more than one length is possible', 'いくつかの長さがあり得る時'), [['long', T('t.as-long-as-can-be.b52ddb', 'as long as can be', 'できるだけ長く')], ['lazy', T('t.as-short-as-can-be.7f8fba', 'as short as can be', 'できるだけ短く')], ['poss', T('t.long-and-never-given-back.d18c05', 'long, and never given back (faster)', '長く取って戻さない（速くするため）')]], s.q.poss ? 'poss' : s.q.lazy ? 'lazy' : 'long', (k) => one((h) => { R.change(R.core(h.s).s, { q: { lazy: k === 'lazy', poss: k === 'poss' } }); })));
      if (/^(?:words|range|or|date|bref)$/.test(s.k) && !s.q.src) l.push(tap('chip', T('t.ask-for-it-more-than-once.8ecd9f', 'Ask for it more than once', '何回もくり返す'), () => { nm = sel; one((h) => { R.change(R.core(h.s).s, { q: { min: 1, max: 2 } }); }); }));
      if (!l.length) return '';
      const d = el('details', { class: 'it-fold rxm-deep' }, el('summary', { text: T('t.more-settings.bd657c', 'More settings', 'もっと細かい設定') }), ...l);
      d.open = deepOpen; d.addEventListener('toggle', () => { deepOpen = d.open; });
      return d;
    }
    let deepOpen = false;
    // the questions of the kinds that are chosen under "More"
    function more1(s, box, one, typed, chips) {
      const p = s.p, set = (o) => one((h) => { R.change(R.core(h.s).s, { p: o }); });
      if (s.k === 'place') box.append(chips(T('t.which-place.2d284f', 'Which place?', 'どの場所？'), PLACES(), p.w, (w) => one((h) => { h.list[h.i] = Object.assign(R.make('place', { w }), { id: h.s.id }); })));
      if (s.k === 'look') box.append(chips(T('t.where.3764ad', 'Where?', 'どこを見る？'), [['b', T('t.just-before-here.929ff1', 'just before here', 'すぐ前')], ['a', T('t.from-here-on.82230c', 'from here on', 'ここから後ろ')]], p.behind ? 'b' : 'a', (k) => set({ behind: k === 'b' })), chips(T('t.it-must.38bd4f', 'It must …', '条件は？'), [['y', T('t.be-there.bf22bf', 'be there', 'ある所だけ')], ['n', T('t.not-be-there.30a457', 'not be there', 'ない所だけ')]], p.neg ? 'n' : 'y', (k) => set({ neg: k === 'n' })), el('div', { class: 'it-note', text: T('t.this-is-only-looked-at-it-is.4e2ed7', 'This is only looked at: it is not part of what is found.', 'ここは見て確かめるだけで、見つけた物には入りません。') }));
      if (s.k === 'atom') box.append(el('div', { class: 'it-note', text: T('t.what-is-read-here-is-not.51d303', 'What is read here is not read again in a shorter way when what follows does not match. It makes the search faster; some strings no longer match.', '後ろが合わなくても、ここを短く読み直しません。速くなりますが、合わなくなる文字列があります。') }), tap('chip', T('t.read-again-as-usual.103782', 'Read again as usual', 'ふつうに読み直す'), () => one((h) => { h.list[h.i] = Object.assign(R.make('group', { inner: h.s.inner }, h.s.q), { id: h.s.id }); })));
      if (s.k === 'bref') { const nums = R.numbers(m()), l = []; R.each(segsNow(), (x) => { if (CAP(x)) l.push([String(x.id), TF('t.no.cada8f', 'no. {0}: {1}', '{0} 番目：{1}', nums[x.id], words(x, nums))]); }); box.append(chips(T('t.the-same-as-which.738cfe', 'The same as which?', 'どれと同じ？'), l, String(p.key), (k) => one((h) => { const x = R.core(h.s).s; x.p = Object.assign({}, x.p, { key: k, name: '', g: 0 }); x.base = ''; }))); }
      const groups = () => { const nums = R.numbers(m()), l = []; R.each(segsNow(), (x) => { if (CAP(x)) l.push([String(x.id), TF('t.no.cada8f', 'no. {0}: {1}', '{0} 番目：{1}', nums[x.id], words(x, nums))]); }); return l; };
      if (s.k === 'call') box.append(chips(T('t.the-form-of-which.059fc7', 'The form of which?', 'どれと同じ形？'), groups().concat([['all', T('t.the-whole.513aef', 'the whole', '全体')]]), p.whole ? 'all' : String(p.key), (k) => one((h) => { const c = R.core(h.s), n = Object.assign(R.make('call', k === 'all' ? { whole: true } : { key: k, g: 0, name: '' }, c.s.q), { id: c.s.id }); if (c.out === c.s) h.list[h.i] = n; else c.out.inner[0] = n; })), el('div', { class: 'it-note', text: T('t.the-form-is-read-anew-here.b1d59c', 'The form is read anew here: the text may be another one. Inside itself it makes pairs in pairs.', 'ここで同じ形をもう一度読みます（文字は違ってもかまいません）。自分の中で使うと、かっこの中のかっこのような入れ子になります。') }));
      if (s.k === 'cond') box.append(chips(T('t.what-is-asked.850f9e', 'What is asked?', '何で分ける？'), groups().map(([k, t]) => [k, TF('t.was-there.1f9f9f', 'was there: {0}', 'これがあったか：{0}', t)]).concat([['look', T('t.what-comes-next-or-was-just.ce182e', 'what comes next or was just before', 'すぐ後ろ・すぐ前にある物')]]), p.w === 'look' ? 'look' : String(p.key), (k) => one((h) => { const c = R.core(h.s), a = c.s.alts.slice(c.s.p.w === 'look' ? 1 : 0), n = Object.assign(R.make('cond', k === 'look' ? { w: 'look', alts: [[R.make('look', { behind: false, neg: false, inner: [] })]].concat(a) } : { w: 'g', key: k, alts: a }, c.s.q), { id: c.s.id }); h.list[h.i] = n; })));
      if (s.k === 'verb') box.append(chips(T('t.what-happens-when-the-rest.03b68b', 'What happens when the rest does not match?', 'この先が合わなかった時は？'), [['SKIP', T('t.look-on-from-here.ea41ee', 'look on from here', 'ここから先を探す')], ['PRUNE', T('t.look-on-from-the-next.2498e2', 'look on from the next character', '次の文字から探す')], ['COMMIT', T('t.stop-looking.0b4e1d', 'stop looking', '探すのをやめる')], ['ACCEPT', T('t.it-matches-here-whatever.a25205', '(it matches here, whatever follows)', '（先を見ずに、ここで合った事にする）')]], p.v, (v) => one((h) => { h.list[h.i] = Object.assign(R.make('verb', { v }), { id: h.s.id }); })), ...(p.v === 'SKIP' ? [el('div', { class: 'it-note', text: T('t.with-nothing-matches-after.e79271', 'With “Nothing matches” after it, what was read up to here is passed over.', 'この後ろに「何にも合わない」を置くと、ここまで読んだ所を読み飛ばします。') })] : []));
      if (s.k === 'define') box.append(el('div', { class: 'it-note', text: T('t.put-a-taken-out-group-in.53c2f8', 'Put a taken-out group in here; then “The same form again” uses it elsewhere.', 'この中に「取り出す」まとまりを入れておくと、ほかの所の「同じ形をもう一度」で使えます。') }));
      if (s.k === 'flags') for (const [f, t] of [['i', T('t.capital-and-small-letters.6cf98c', 'Capital and small letters are the same', '大文字と小文字を区別しない')], ['s', T('t.any-character-takes-a-new.4517da', '“Any character” takes a new line too', '「何でも」に改行も入れる')], ['m', T('t.start-and-end-are-those-of.778eea', 'Start and end are those of each line', '最初と最後を、行ごとに見る')]]) { const on = p.on.indexOf(f) >= 0; box.append(check(t, on, (v) => one((h) => { const x = h.s.p, o = x.on.replace(f, '') + (v ? f : ''), off = x.off.replace(f, '') + (v || !on ? '' : ''); if (!o && !off) h.list.splice(h.i, 1); else R.change(h.s, { p: { on: o, off } }); }))); }
      if (s.k === 'note' || s.k === 'quote') box.append(field1(T('t.text.c3328c', 'Text', '文字'), p.text, (v) => typed((x) => R.change(x, { p: { text: v } }), v || s.k === 'note' ? '' : T('t.type-the-text.415539', 'Type the text', '文字を入れてください'))));
      if (s.k === 'date') box.append(chips(T('t.in-which-order.76a716', 'In which order?', 'どの順？'), [['ymd', dateText('ymd', p.sep)], ['dmy', dateText('dmy', p.sep)], ['mdy', dateText('mdy', p.sep)], ['md', dateText('md', p.sep)], ['dm', dateText('dm', p.sep)]], p.order, (order) => set({ order })), chips(T('t.between-them.e83b55', 'Between them', '間の文字'), [['-', '-'], ['/', '/'], ['.', '.'], [' ', TC('sign', 't.a-space.352988', 'a space', '空白')], ['', T('t.nothing.0feca7', 'nothing', '何もない')]], p.sep, (sep) => set({ sep })), chips(T('t.a-0-before-a-small-number.a6e351', 'A 0 before a small number?', '小さい数の前に 0 を付ける？'), [['pad', T('t.always-01.a84de0', 'always: 01', 'いつも付ける：01')], ['opt', T('t.either.fa98d8', 'either', 'どちらでも')]], p.zero, (zero) => set({ zero })), chips(T('t.february-29.7d5452', 'February 29', '2 月 29 日'), [['y', T('t.only-in-leap-years.6914fd', 'only in leap years', 'うるう年だけ')], ['n', T('t.in-any-year.af6c72', 'in any year', '毎年よい')]], p.leap ? 'y' : 'n', (k) => set({ leap: k === 'y' })));
      if (s.k === 'prop') { const cur = R.propName(p.name), l = R.propList().map((x) => x.slice()); if (!l.some((x) => x[0] === cur)) l.push([cur, cur]); box.append(pickOne(T('t.which-characters.30ed25', 'Which characters?', 'どの文字？'), l, cur, (name) => set({ name })), check(T('t.all-but-these.c54ddb', 'all but these', 'これ以外'), p.neg, (v) => set({ neg: v }))); }
      if (s.k === 'set' && p.cut && p.cut.length) {
        const w = p.cut[p.cut.length - 1], put1 = (o) => { const cut = p.cut.slice(0, -1).concat(Object.assign({}, w, o)); return { cut, codes: undefined }; };
        box.append(chips(T('t.and-of-these.f55c1c', 'And of these …', 'その中で'), [['not', T('t.leave-these-out.db0541', 'leave these out', 'これを除く')], ['and', T('t.only-those-also-in-here.8b025f', 'only those also in here', 'これにも入る物だけ')]], (w.op === '--') !== !!w.neg ? 'not' : 'and', (k) => one((h) => { R.change(R.core(h.s).s, { p: put1(w.op === '--' ? { neg: k === 'and' } : { neg: k === 'not' }) }); })),
          field1(T('t.these.6ea5dc', 'These', 'その文字'), w.chars, (v) => typed((x) => R.change(x, { p: put1({ chars: v }) }), v || w.cls.length ? '' : T('t.type-the-characters.cd9f5a', 'Type the characters', '文字を入れてください'))),
          ...(R.plainSet(s) ? [tap('chip rxm-plain', T('t.write-it-so-that-every.81c544', 'Write it so that every language reads it', 'どの言語でも使える書き方に直す'), () => one((h) => { const c = R.core(h.s), n = R.plainSet(c.s); n.id = c.s.id; if (c.out === c.s) h.list[h.i] = n; else c.out.inner[0] = n; }))] : []));
      }
      if (s.k === 'set') {
        box.append(field1(T('t.characters.b6f59f', 'Characters', '文字'), p.chars, (v) => typed((x) => R.change(x, { p: { chars: v, codes: undefined } }), v || (p.cls || []).length ? '' : T('t.type-the-characters.cd9f5a', 'Type the characters', '文字を入れてください'))));
        const on = p.cls || [], l = R.classList().concat(on.filter((c) => !R.classList().some((x) => x[0] === c)).map((c) => [c, R.classWords(c)]), R.propList().slice(0, 10).map((x) => ['\\p{' + x[0] + '}', x[1]]).filter((x) => on.indexOf(x[0]) < 0));
        box.append(el('div', { class: 'rxm-qt', text: T('t.and-these-kinds.0a6200', 'And these kinds', 'それと、この種類') }), el('div', { class: 'it-ex' }, ...l.map(([c, t]) => { const y = on.indexOf(c) >= 0; return tap('chip' + (y ? ' on' : ''), t, () => { const n = y ? on.filter((x) => x !== c) : on.concat(c); if (n.length || p.chars) set({ cls: n }); }, { 'aria-pressed': String(y) }); })), check(T('t.all-but-these.c54ddb', 'all but these', 'これ以外'), p.neg, (v) => set({ neg: v })));
      }
      if (s.k === 'code') box.append(chips(T('t.which-character.f576f1', 'Which character?', 'どの文字？'), [['10', T('t.a-new-line.5edf57', 'a new line', '改行')], ['9', T('t.a-tab.88bc4c', 'a tab', 'タブ')], ['13', T('t.a-return-cr.37573f', 'a return (CR)', '復帰（CR）')], ['160', T('t.a-space-that-does-not-break.ea62e6', 'a space that does not break', '改行しない空白')], ['12288', T('t.a-full-width-space.e9916d', 'a full-width space', '全角の空白')]], String(p.cp), (k) => set({ cp: whole(k) })), field1(T('t.or-its-number-base-16-as.87e917', 'Or its number (base 16, as 3042)', '番号で（16 進。例：3042）'), p.cp.toString(16).toUpperCase(), (v) => { const x = v.trim().replace(/^U\+/i, ''), ok = /^[0-9A-Fa-f]{1,6}$/.test(x) && parseInt(x, 16) <= 0x10ffff && !(parseInt(x, 16) >= 0xd800 && parseInt(x, 16) <= 0xdfff); typed((y) => R.change(y, { p: { cp: parseInt(x, 16) } }), ok ? '' : T('t.type-a-number-of-base-16-up.3d9327', 'Type a number of base 16 up to 10FFFF', '10FFFF までの 16 進の数を入れてください')); })); // num-ok: index
      if (s.k === 'nl') box.append(el('div', { class: 'it-note', text: T('t.the-new-line-of-any-system.70cb42', 'The new line of any system.', 'どのパソコンで作った改行にも合います。') }));
    }
    const dateText = (o, sep) => Array.from(o).map((c) => ({ y: '2026', m: '12', d: '31' }[c])).join(sep);
    const PLACES = () => [['start', T('t.the-start-of-the-string.c4e91e', 'the start of the string', '文字列の最初')], ['end', T('t.the-end-of-the-string.9571d8', 'the end of the string', '文字列の最後')], ['lstart', T('t.the-start-of-a-line.d4a67f', 'the start of a line', '行の最初')], ['lend', T('t.the-end-of-a-line.36b5d5', 'the end of a line', '行の最後')], ['wb', T('t.the-edge-of-a-word.ec6b2f', 'the edge of a word', '単語の切れ目')], ['nwb', T('t.not-the-edge-of-a-word.bf9711', 'not the edge of a word', '単語の切れ目でない所')], ['zend', T('t.the-end-a-last-new-line-may.0e3935', 'the end (a last new line may follow)', '文字列の最後（終わりの改行の前でも）')]];
    const check = (t, on, f) => { const i = el('input', { type: 'checkbox' }); i.checked = !!on; i.addEventListener('change', () => f(i.checked)); return el('label', { class: 'rxm-chk' }, i, el('span', { text: t })); };
    const pickOne = (label, l, v, f) => { const x = el('select', { class: 'it-in rxb-sel', 'aria-label': label }, ...l.map(([k, t]) => el('option', { value: k, text: t }))); x.value = v; x.addEventListener('change', () => f(x.value)); return el('label', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), x); };
    const field1 = (label, v, f, many) => { const i = el(many ? 'textarea' : 'input', { class: 'it-in' + (many ? ' it-multi' : ''), 'data-bk': 'words', 'aria-label': label, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', rows: many ? '3' : undefined }); i.value = v; i.addEventListener('input', () => f(i.value)); return el('label', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), i); };
    function rangeFor(l) {
      const v = l.filter((x) => /^\d{1,5}$/.test(x)).map(Number), hi = v.length ? Math.max(...v) : 12, w = l.length && l.every((x) => x.length === l[0].length) ? l[0].length : 0; // num-ok: count
      const to = [12, 31, 59, 255].find((x) => x >= hi && (!w || String(x).length >= w)) || Math.min(99999, Math.pow(10, String(hi).length) - 1);
      return R.make('range', { lo: v.some((x) => x === 0) ? 0 : 1, hi: to, zero: w > 1 && String(to).length === w ? 'pad' : 'no' });
    }
    function kindsBox() {
      if (adding !== 'top' && !adding.top && !R.find(segsNow(), adding.id)) adding = 'top';
      const here = adding, items = KINDS();
      return el('div', { class: 'rxm-qb' }, el('div', { class: 'rxm-qt', text: adding !== 'top' && !adding.top ? T('t.what-goes-in-here-next.0972fd', 'What goes in here next?', 'この中に、次に何が入りますか？') : segsNow().length ? T('t.what-comes-next.37e6af', 'What comes next?', '次に何が入りますか？') : T('t.what-comes-first.9c859f', 'What comes first?', '最初に何が入りますか？') }), el('div', { class: 'it-ex rxm-kinds' }, ...items.map(([k, t]) => tap('chip', t, () => {
        const n = k === 'group' ? R.make('group', { inner: [] }) : k === 'or' ? R.make('or', { alts: [[], []] }) : R.make(k, JSON.parse(JSON.stringify(START[k] || {})), {});
        const at = adding;
        adding = k === 'group' || k === 'or' ? { id: n.id, alt: 0 } : null; way = 'ask'; sel = adding ? null : n.id; told = '';
        if (!ctx.edit((x) => { const l = listAt(x, at); if (l.length === 1 && l[0].k === 'none' && l[0].base === '') l.pop(); l.splice(at.pos === undefined ? l.length : at.pos, 0, n); })) { sel = null; adding = null; }
        drawBoxes(); drawWays();
      }, { 'data-k': k })), moreKinds(here), ...(segsNow().length || here !== 'top' ? [] : [tap('chip', T('t.conditions-a-password.c25a13', 'Conditions (a password)', '条件（パスワードなど）'), () => start(R.condSrc({ min: 8, max: Infinity, d: true, l: true, u: true }), [], []), { 'data-k': 'cond' }), tap('chip', T('t.what-is-between-two-signs.972f44', 'What is between two signs', '区切りの間'), () => { adding = null; condOpen = 'between'; condGroup = 'around'; condShown = true; condErr = ''; drawBoxes(); }, { 'data-k': 'between' })])),
      here !== 'top' && !here.top ? tap('chip rxm-up', '← ' + T('t.back-to-the-group.bdd8e2', 'Back to the group', 'まとまりに戻る'), () => { sel = here.id; adding = null; drawBoxes(); }) : segsNow().length ? tap('chip', T('t.that-is-all.5f3b1f', 'That is all', 'これで終わり'), () => { adding = null; drawBoxes(); }) : '');
    }
    // the kinds asked for less often
    let kindsOpen = false, fewOpen = false;
    function moreKinds(at) {
      const caps = []; R.each(segsNow(), (x) => { if (CAP(x)) caps.push(x); });
      const add = (n) => { adding = n.inner && !n.inner.length || n.alts && !n.alts[0].length ? { id: n.id, alt: 0 } : n.k === 'cond' && n.p.w === 'look' ? { id: n.alts[0][0].id, alt: 0 } : null; way = 'ask'; sel = adding ? null : n.id; told = ''; if (!ctx.edit((x) => { const l = listAt(x, at); l.splice(at.pos === undefined ? l.length : at.pos, 0, n); })) { sel = null; adding = null; } drawBoxes(); drawWays(); };
      const l = [['look', T('t.something-just-before-or.826e14', 'Something just before or after', '前や後ろにある物を見る'), () => R.make('look', { behind: false, neg: false })], ['place', T('t.a-place-start-end-edge-of-a.cc8a86', 'A place (start, end, edge of a word)', '場所（最初・最後・単語の切れ目）'), () => R.make('place', { w: 'wb' })],
        ...(caps.length ? [['bref', T('t.the-same-again.1a80e3', 'The same again', '前と同じ物をもう一度'), () => R.make('bref', { key: String(caps[caps.length - 1].id), g: 0, name: '' })]] : []), ['date', T('t.a-date-that-exists.24eb69', 'A date that exists', '本当にある日付'), () => R.make('date', { order: 'ymd', sep: '-', zero: 'pad', leap: true })], ['prop', T('t.a-kind-of-characters-capital.7d7d00', 'A kind of characters (capital, Greek …)', '文字の種類（大文字・ギリシャ文字など）'), () => R.make('prop', { name: 'L', neg: false })],
        ['set', T('t.characters-and-kinds.bc5f57', 'Characters and kinds together', '文字と種類の組み合わせ'), () => R.make('set', { chars: '_', cls: ['\\d'], neg: false })], ['code', T('t.a-new-line-a-tab-a-character.8d51fb', 'A new line, a tab, a character by number', '改行・タブ・番号で決める文字'), () => R.make('code', { cp: 10 })], ['nl', T('t.a-new-line-of-any-kind.9ddedc', 'A new line of any kind', '改行 1 つ（どの種類でも）'), () => R.make('nl', {})], ['flags', T('t.capital-and-small-the-same.c1a988', 'Capital and small the same, line by line', '大文字小文字を区別しない・行ごと'), () => R.make('flags', { on: 'i', off: '' })],
        ['atom', T('t.read-once-and-not-given-back.2950ec', 'Read once and not given back', 'いったん読んだら戻さない'), () => R.make('atom', {})], ['none', T('t.nothing.448194', 'Nothing', '何もない'), () => R.make('none', {})], ['note', T('t.a-note.85f920', 'A note', '覚え書き'), () => R.make('note', { text: T('t.note.c51048', 'note', 'メモ') })]];
      const d = el('details', { class: 'it-fold rxm-mk' }, el('summary', { text: T('t.more-kinds.3570e7', 'More kinds', 'ほかの種類') }), el('div', { class: 'it-ex' }, ...l.map(([k, t, f]) => tap('chip', t, () => add(f()), { 'data-k': k }))));
      d.open = kindsOpen; d.addEventListener('toggle', () => { kindsOpen = d.open; });
      // (D-265: what few languages have; what many have is asked for first)
      const g = caps[caps.length - 1], few = [['call', T('t.the-same-form-again-brackets.cbc857', 'The same form again (brackets in brackets)', '同じ形をもう一度（かっこの中のかっこなど）'), () => R.make('call', g ? { key: String(g.id), g: 0, name: '' } : { whole: true })], ['if', T('t.if-this-if-not-that.9aeff6', 'If …, this; if not, that', 'もし…なら、これ。そうでなければ、これ'), () => R.make('cond', g ? { w: 'g', key: String(g.id) } : { w: 'look', alts: [[R.make('look', { behind: false, neg: false, inner: [] })], [], []] })],
        ['cut', T('t.some-of-these-characters.b4798e', 'Some of these characters left out', 'この文字の中から、いくつか除く'), () => R.make('set', { chars: 'a-z', cls: [], neg: false, cut: [{ op: '&&', chars: 'aeiou', cls: [], neg: true }] })], ['keep', T('t.leave-out-what-came-before.640783', 'Leave out what came before', 'ここより前を結果に入れない'), () => R.make('keep', {})], ['gc', T('t.one-character-as-it-is-seen.b6cec4', 'One character as it is seen (emoji)', '見た目の 1 文字（絵文字など）'), () => R.make('gc', {})], ['gpos', T('t.go-on-from-the-last-match.ef4404', 'Go on from the last match', '前に見つかった所の続きから'), () => R.make('gpos', {})],
        ['verb', T('t.no-going-back-from-here.269dd7', 'No going back from here', 'ここからは戻らない'), () => R.make('verb', { v: 'SKIP' })], ['never', T('t.nothing-matches.17e7ae', 'Nothing matches', '何にも合わない'), () => R.make('never', {})], ['reset', T('t.one-of-some-forms-taken-out.b50011', 'One of some forms, taken out by the same number', 'どれかの形（どれも同じ番号で取り出す）'), () => R.make('or', { reset: true, alts: [[], []] })], ['define', T('t.a-form-kept-for-other-places.72ae35', 'A form kept for other places', 'ほかの所で使う形を決めておく'), () => R.make('define', {})]];
      const e = el('details', { class: 'it-fold rxm-few' }, el('summary', { text: T('t.kinds-that-few-languages.7b1d50', 'Kinds that few languages have', '使える言語が少ない物') }), el('div', { class: 'it-note', text: T('t.most-of-these-work-in-grep-p.99f61b', 'Most of these work in grep -P, PHP and Perl only. See first whether the kinds above will do.', 'ほとんどは、grep -P・PHP・Perl だけで使えます。まず、上の物でできないか見てください。') }), el('div', { class: 'it-ex' }, ...few.map(([k, t, f]) => tap('chip', t, () => add(f()), { 'data-k': k }))));
      e.open = fewOpen; e.addEventListener('toggle', () => { fewOpen = e.open; });
      d.append(e);
      return d;
    }
    // the conditions of a whole text, to tick
    function condPanel(c) {
      const set = (o) => ctx.put(R.condSrc(Object.assign({}, c, o))), box = el('div', { class: 'rxm-qb' }), why = el('div', { class: 'rxb-why', role: 'alert' });
      box.append(el('div', { class: 'rxm-qt', text: T('t.the-whole-text-has.274b92', 'The whole text has:', '全体の条件：') }));
      const v = { a: String(c.min), b: c.max === Infinity ? '' : String(c.max) }, upd = () => { const x = whole(v.a), y = v.b.trim() === '' ? Infinity : whole(v.b), bad = x === null || y === null || x < 1 || x > 999 || y !== Infinity && (y > 999 || y < x); why.textContent = bad ? T('t.type-whole-numbers-the-first.90e697', 'Type whole numbers, the first not larger than the last', '整数を入れてください（始めは終わり以下）') : ''; if (!bad) ctx.put(R.condSrc(Object.assign({}, c, { min: x, max: y })), true); };
      box.append(el('div', { class: 'rxm-ns' }, nField(T('t.characters-at-least.362dd5', 'Characters, at least', '文字数（少なくとも）'), v.a, (x) => { v.a = x; upd(); }), nField(T('t.at-most-empty-no-limit.00be63', 'at most (empty: no limit)', '多くても（空なら上限なし）'), v.b, (x) => { v.b = x; upd(); })));
      for (const [k, t] of [['d', T('t.one-digit-or-more.8196f3', 'one digit or more', '数字を 1 つ以上入れる')], ['l', T('t.one-small-letter-or-more.7c827a', 'one small letter or more', '小文字を 1 つ以上入れる')], ['u', T('t.one-capital-letter-or-more.cc83b1', 'one capital letter or more', '大文字を 1 つ以上入れる')], ['s', T('t.one-sign-or-more.526172', 'one sign or more (! # % …)', '記号を 1 つ以上入れる（! # % など）')], ['ascii', T('t.only-letters-digits-and.5d6f8f', 'only letters, digits and signs', '英字・数字・記号だけ（空白や日本語は合わない）')]]) {
        const i = el('input', { type: 'checkbox', 'data-k': k }); i.checked = !!c[k];
        i.addEventListener('change', () => { const o = Object.assign({}, c, { [k]: i.checked }); if (!(o.d || o.l || o.u || o.s)) { i.checked = true; why.textContent = T('t.keep-at-least-one-of-them.f95f83', 'Keep at least one of them', '1 つは残してください'); return; } set({ [k]: i.checked }); });
        box.append(el('label', { class: 'rxm-chk' }, i, el('span', { text: t })));
      }
      box.append(why);
      return box;
    }

    // ------------------------------------------------------------ conditions, in words
    let condOpen = null, condErr = '';
    // ((REVIEW-2) in four, each with an example; one open at a time)
    const CONDS = () => { const f = ctx.find(); return [
      ['around', T('t.what-is-before-and-after.6a4d54', 'What is before and after', '前後にある物'), T('t.e-g-only-the-number-after.40615d', 'e.g. only the number after “$”', '例：「¥」の後ろの数だけ'), [['before', T('t.only-just-after.329e28', 'Only just after …', '前にこれがある所だけ')], ['after', T('t.only-just-before.085c3f', 'Only just before …', '後ろにこれがある所だけ')], ['notbefore', T('t.not-just-after.d50763', 'Not just after …', '前にこれがない所だけ')], ['notafter', T('t.not-just-before.3c6e97', 'Not just before …', '後ろにこれがない所だけ')],
        ['between', T('t.what-is-between-two-signs.972f44', 'What is between two signs', '区切りの間')], ['word', T('t.whole-words-only.79a1bf', 'Whole words only', '単語の切れ目で')], ['lines', T('t.line-by-line.31e9cf', 'Line by line', '行ごとに')]]],
      ...(f ? [] : [['in', T('t.has-it-or-not.a1d8b4', 'Has it or not', '含む・含まない'), T('t.e-g-without-test.80b274', 'e.g. without “test”', '例：「test」を含まない'), [['has', T('t.must-contain.a3ecf0', 'Must contain …', 'これを含む物だけ')], ['hasnot', T('t.must-not-contain.cde70f', 'Must not contain …', 'これを含まない物だけ')], ['starts', T('t.must-not-begin-with.5ec90e', 'Must not begin with …', 'これで始まる物は除く')], ['ends', T('t.must-not-end-with.1b3eee', 'Must not end with …', 'これで終わる物は除く')]]]]),
      ['more', T('t.more-than-once.dace38', 'More than once', 'くり返し'), T('t.e-g-the-same-word-twice.73bd47', 'e.g. the same word twice', '例：同じ言葉が 2 回'), [['again', T('t.the-same-again.1a80e3', 'The same again', '同じ物がもう一度')], ['repeat', T('t.repeated-in-a-row.18ecf3', 'Repeated in a row', 'くり返しの並び')]]],
      ['shape', T('t.the-form-itself.83e932', 'The form itself', '形'), T('t.e-g-only-dates-that-exist.aa77df', 'e.g. only dates that exist', '例：本当にある日付だけ'), [['form', T('t.another-form-too.0a92ee', 'Another form too', '別の形も合う')], ['date', T('t.only-dates-that-exist.7325a2', 'Only dates that exist', '本当にある日付だけ')], ['take', T('t.take-out-and-put-in-another.1c319f', 'Take out and put in another order', '取り出して並べ替える')], ['ci', T('t.capital-and-small-letters.6cf98c', 'Capital and small letters are the same', '大文字と小文字を区別しない')]]]]; };
    let condGroup = null;
    const condBox = el('div', { class: 'rxm-cond' });
    let condShown = false;
    function drawCond() {
      condBox.textContent = '';
      const segs = segsNow();
      if (cond()) return;
      const d = el('details', { class: 'it-fold rxm-cd' }, el('summary', { text: T('t.add-a-condition.b9a65e', 'Add a condition', '条件を足す') }));
      d.open = condShown; d.addEventListener('toggle', () => { condShown = d.open; });
      condBox.append(d);
      const chip1 = ([k, t]) => tap('chip' + (condOpen === k ? ' on' : ''), t, () => { condOpen = condOpen === k ? null : k; condErr = ''; if (/^(?:ci|lines|word)$/.test(k)) { condOpen = null; apply(R.cond[k](clone())); return; } drawCond(); }, { 'data-k': k, 'aria-expanded': String(condOpen === k) });
      d.append(el('div', { class: 'rxm-cg' }, ...CONDS().filter((g) => segs.length || g[0] === 'around').map(([g, t, eg, l]) => { const on = condGroup === g, b = tap('rxm-cgb' + (on ? ' on' : ''), '', () => { condGroup = on ? null : g; condOpen = null; condErr = ''; drawCond(); }, { 'data-g': g, 'aria-expanded': String(on) }); b.append(el('b', { text: t }), el('span', { class: 'it-note', text: eg })); return el('div', {}, b, ...(on ? [el('div', { class: 'it-ex rxm-cl' }, ...l.filter(([k]) => segs.length || k === 'between').map(chip1)), ...(condOpen ? [form(condOpen)] : [])] : [])); })));
    }
    const clone = () => R.clone(m()).segs;
    function apply(segs, find) {
      if (!segs) return false;
      const c = R.check({ lead: '', trail: '', segs: R.clone({ lead: '', trail: '', segs }).segs });
      if (c.text === undefined) { condErr = c.err ? H.errText(c.err) : T('t.this-cannot-be-done-with.3f2ccb', 'This cannot be done with these boxes.', 'この箱の並びではできません。'); drawCond(); return false; }
      condOpen = null; sel = null; adding = null;
      if (find !== undefined) ctx.setFind(find);
      ctx.replace(segs);
      return true;
    }
    function form(k) {
      const box = el('div', { class: 'rxm-qb' }), err = el('div', { class: 'rxb-why', role: 'alert', text: condErr }), v = { a: '', b: '', n: '3', x: '', id: null };
      const f1 = (label, key, ph) => { const i = el('input', { class: 'it-in', 'data-bk': 'words', 'aria-label': label, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: ph || '' }); i.value = v[key]; i.addEventListener('input', () => { v[key] = i.value; }); return el('label', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), i); };
      const go = (f) => tap('btn rxm-cgo', T('t.add-it.90c75b', 'Add it', '足す'), () => { err.textContent = ''; const r = f(); if (typeof r === 'string') err.textContent = r; });
      const need = T('t.type-the-text.415539', 'Type the text', '文字を入れてください'), segs = segsNow(), nums = R.numbers(m() || { segs: [] });
      const whichBox = (label, ok, f) => el('div', { class: 'rxm-qs' }, el('div', { class: 'rxm-qt', text: label }), el('div', { class: 'it-ex rxm-which' }, ...segs.filter(ok).map((s) => { const c = ctx.color()[s.id], b = tap('chip rr-chip' + (c === undefined ? '' : ' rr-p' + c % 8), plain(s, nums), () => { v.id = s.id; for (const y of b.parentNode.children) y.classList.toggle('sel', y === b); if (f) f(s); }, { 'data-id': String(s.id) }); return b; })));
      const taken = (s) => !R.takesNothing(s);
      const L = { before: [T('t.what-must-be-just-before.1015a0', 'What must be just before?', 'すぐ前にあるのは？'), T('t.x.3cdf29', '$', '¥')], after: [T('t.what-must-come-just-after.4e29ff', 'What must come just after?', 'すぐ後ろにあるのは？'), T('t.e-g-kg.8498ca', 'e.g. kg', '例：円')], notbefore: [T('t.what-must-not-be-just-before.bab945', 'What must not be just before?', 'すぐ前にあってはだめなのは？'), '-'], notafter: [T('t.what-must-not-come-just.5cbedc', 'What must not come just after?', 'すぐ後ろにあってはだめなのは？'), '%'], has: [T('t.what-must-it-contain.a63576', 'What must it contain?', '何を含む？'), '@'], hasnot: [T('t.what-must-it-not-contain.0d1a62', 'What must it not contain?', '何を含まない？'), 'test'], starts: [T('t.what-must-it-not-begin-with.c0bbb9', 'What must it not begin with?', '何で始まる物を除く？'), 'tmp'], ends: [T('t.what-must-it-not-end-with.5822e3', 'What must it not end with?', '何で終わる物を除く？'), '.bak'] }[k];
      if (L) box.append(f1(L[0], 'a', L[1]), go(() => { if (!v.a) return need; const s = clone(), t = v.a; apply(k === 'before' ? R.cond.before(s, t) : k === 'notbefore' ? R.cond.before(s, t, true) : k === 'after' ? R.cond.after(s, t) : k === 'notafter' ? R.cond.after(s, t, true) : k === 'has' ? R.cond.has(s, t) : k === 'hasnot' ? R.cond.has(s, t, true) : k === 'starts' ? R.cond.starts(s, t) : R.cond.ends(s, t), /before|after/.test(k) ? true : undefined); }), /before|after/.test(k) && !ctx.find() ? el('div', { class: 'it-note', text: T('t.this-is-for-looking-in-a.cfb46d', 'This is for looking in a text: “Look for it in a text” is chosen too.', 'これは文章の中から探す時の条件です。「文章の中から探す」に変えます。') }) : '');
      if (k === 'again') { v.w = 'n'; box.append(whichBox(T('t.which-box-comes-again.8b3743', 'Which box comes again?', 'どの箱と同じ物？'), taken), chips(T('t.where.3764ad', 'Where?', 'どこに？'), [['n', T('t.right-after-it.feb514', 'right after it', 'そのすぐ後ろ')], ['l', TC('place', 't.at-the-end.c13882', 'at the end', '終わり')]], 'n', (x) => { v.w = x; for (const y of box.querySelectorAll('[data-k="n"],[data-k="l"]')) y.classList.toggle('on', y.dataset.k === x); }), f1(T('t.between-them-empty-nothing.183e46', 'Between them (empty: nothing)', '間の文字（空なら何もなし）'), 'x', T('t.e-g-a-space.fe363f', 'e.g. a space', '例：空白')), go(() => { if (v.id === null) return T('t.choose-a-box.3896f0', 'Choose a box', '箱を選んでください'); apply(R.cond.again(clone(), v.id, v.x, v.w === 'l')); })); }
      if (k === 'between') { v.w = 'y'; box.append(el('div', { class: 'rxm-ns' }, f1(TC('sign', 't.from.3f6605', 'From', '始め'), 'a', T('t.x.54a985', '“', '「')), f1(T('t.to-the-next.9f0402', 'To the next', '次のこれまで'), 'b', T('t.x.095a6c', '”', '」'))), chips(T('t.the-signs-themselves.de90d4', 'The signs themselves', '区切りの文字も'), [['y', T('t.found-too.25ba4a', 'found too', '一緒に見つける')], ['i', T('t.left-out.8d682c', 'left out', '入れない')]], 'y', (x) => { v.w = x; for (const y of box.querySelectorAll('[data-k="y"],[data-k="i"]')) y.classList.toggle('on', y.dataset.k === x); }), chips(T('t.the-same-signs-inside-as-in.48865f', 'The same signs inside, as in (a(b)c)', '中にも同じ区切りがある時（例：(a(b)c)）'), [['f', T('t.end-at-the-first-one.63d1ab', 'end at the first one', '最初の区切りで終わる')], ['p', T('t.pair-them-only-in-grep-p-php.50b030', 'pair them (only in grep -P, PHP, Perl)', '対にする（grep -P・PHP・Perl だけ）')]], 'f', (x) => { v.in = x; for (const y of box.querySelectorAll('[data-k="f"],[data-k="p"]')) y.classList.toggle('on', y.dataset.k === x); }), go(() => { if (!v.a || !v.b) return need; if (v.in === 'p' && v.a === v.b) return T('t.two-different-signs-are.46c267', 'Two different signs are needed to pair them', '対にするには、始めと終わりに違う文字が要ります'); const n = v.in === 'p' ? R.cond.nested(v.a, v.b) : R.cond.between(v.a, v.b, v.w === 'i'); apply(segsNow().length ? clone().concat(n) : n, segsNow().length ? undefined : true); })); }
      if (k === 'repeat') { v.id = ''; box.append(whichBox(T('t.which-box-none-chosen-all-of.20c0e6', 'Which box? (none chosen: all of them)', 'どの箱？（選ばなければ全部）'), taken), el('div', { class: 'rxm-ns' }, f1(T('t.how-many-times.a3f585', 'How many times', '何回'), 'n'), f1(T('t.between-them-empty-nothing.183e46', 'Between them (empty: nothing)', '間の文字（空なら何もなし）'), 'x', ',')), check(T('t.or-more-times.23ff0b', 'or more times', 'それ以上でもよい'), false, (y) => { v.more = y; }), go(() => { const n = whole(v.n); if (n === null || n < 1 || n > 100) return T('t.type-a-whole-number-from-1.47f737', 'Type a whole number from 1 to 100', '1〜100 の整数を入れてください'); apply(R.cond.repeat(clone(), v.id === '' ? null : v.id, n, v.more ? Infinity : n, v.x)); })); }
      if (k === 'form') box.append(f1(T('t.an-example-of-the-other-form.c0701c', 'An example of the other form', '別の形の例'), 'a', '2026/12/31'), go(() => { if (!v.a) return need; const f = R.testWhole(R.write(m())); if (f && f(v.a)) return T('t.it-matches-already.63d58f', 'It matches already.', 'もう合っています。'); apply(R.addForm(clone(), v.a)); }));
      if (k === 'date') { const d = R.dateLike(segs) || { order: 'ymd', sep: '-' }; v.o = d.order; v.s = d.sep; v.l = true; const same = !!R.dateLike(segs); box.append(same ? el('div', { class: 'rxm-qt', text: TF('t.the-boxes-are-read-as.45b3bd', 'The boxes are read as {0}.', '箱を{0}と読みます。', Array.from(d.order).map((c) => ({ y: T('t.year.4ff0b1', 'year', '年'), m: T('t.month.021710', 'month', '月'), d: T('t.day.a2620c', 'day', '日') }[c])).join(d.sep)) }) : el('div', { class: 'it-note', text: T('t.the-boxes-are-no-date-they.51c0ab', 'The boxes are no date: they are replaced by one.', '今の箱は日付の形ではないので、日付の箱に置き換えます。') }), pickOne(T('t.in-which-order.76a716', 'In which order?', 'どの順？'), [['ymd', dateText('ymd', d.sep)], ['dmy', dateText('dmy', d.sep)], ['mdy', dateText('mdy', d.sep)]], d.order, (x) => { v.o = x; }), check(T('t.february-29-only-in-leap.adef2d', 'February 29 only in leap years', '2 月 29 日は、うるう年だけ'), true, (y) => { v.l = y; }), go(() => { apply(R.cond.date(clone(), v.o, v.s, v.l)); })); }
      if (k === 'take') {
        // the boxes taken out, put in an order with texts between; the result of the example at once
        v.x = '/';
        const out = [], res = el('div', { class: 'rxm-also' }), show = el('div', { class: 'it-ex' });
        const ids = segs.filter((s) => taken(s) && s.k !== 'fixed'), at = (id) => ids.findIndex((s) => s.id === id) + 1;
        const done = () => { let n = clone(); for (const id of new Set(out.filter((x) => typeof x === 'number'))) { const j = n.findIndex((s) => s.id === id), s = n[j]; if (CAP(s)) continue; if (s.k === 'group' && s.open === '(?:' && !s.q.src || /^(?:words|range)$/.test(s.k) && s.open === '(?:' && !s.q.src) R.change(s, { open: '(' }); else { const g = R.make('group', { inner: [s] }, {}, '('); g.id = s.id; s.id += 0.125; n[j] = g; } } const nn = R.numbers({ segs: n }); return [n, out.map((x) => (typeof x === 'number' ? '$' + nn[x] : x.replace(/\$/g, '$$$$'))).join('')]; };
        const upd = () => { show.textContent = ''; out.forEach((x, j) => show.append(tap('chip', (typeof x === 'number' ? TF('t.box.fd6745', 'box {0}', '箱 {0}', at(x)) : seen(x)) + ' ×', () => { out.splice(j, 1); upd(); }))); res.textContent = ''; if (!out.length) return; const [n, t] = done(), c = R.check({ lead: '', trail: '', segs: n }), ex = ctx.good()[0] || R.invent(segs, 1)[0]; if (!c.tree || !ex || c.tree.js) return; const r = C.rxReplace(C.pikeCompile(c.tree), ex, t, c.tree.names); res.textContent = TF('t.becomes.407d55', '{0} becomes {1}', '{0} は {1} になります', quoted(ex), quoted(r.text)); };
        const tx = f1(T('t.a-text-between.15193b', 'A text between', '間に入れる文字'), 'x', '/');
        box.append(el('div', { class: 'rxm-qt', text: T('t.tap-the-boxes-in-the-new.d11924', 'Tap the boxes in the new order', '新しい順に、箱をタップしてください') }), el('div', { class: 'it-ex rxm-which' }, ...ids.map((s, j) => { const c = ctx.color()[s.id]; return tap('chip rr-chip' + (c === undefined ? '' : ' rr-p' + c % 8), TF('t.box.981ece', 'box {0}: {1}', '箱 {0}：{1}', j + 1, plain(s, nums)), () => { if (out.length && v.x && typeof out[out.length - 1] === 'number') out.push(v.x); out.push(s.id); upd(); }); })), tx, show, res, go(() => { if (!out.length) return T('t.choose-a-box.3896f0', 'Choose a box', '箱を選んでください'); const [n, t] = done(); ctx.setRepl(t); if (apply(n)) { told = T('t.the-new-order-is-in-other.f9bdcc', 'The new order is in “Other tools”, under Replace, with its code.', '並べ替えは「ほかの道具」の「置換」に入れました。コードもそこにあります。'); sayBox.textContent = told; } }));
      }
      box.append(err);
      return box;
    }
    // what the last change changed (three strings at most)
    let was = null, byEx = false; // (byEx: changed by an example, not by hand: what no longer matches is not said, REVIEW-2)
    function difference() {
      const now = segsNow().length && !ctx.dirty() ? R.write(m()) : null, b = was;
      if (now !== null) was = now;
      if (byEx) { if (now !== null) byEx = false; return ''; }
      if (now === null || b === null || b === now) return '';
      const d = R.diff(b, now, ctx.good().concat(ctx.bad()));
      if (!d) return '';
      if (d.same) return d.exact ? T('t.the-result-is-the-same-as.a0cfee', 'The result is the same as before.', '結果は前と同じです。') : TF('t.the-same-as-before-for-the.fb6e6c', 'The same as before for the {0} strings tried.', '試した {0} 個の文字列では、前と同じでした。', d.n);
      return [d.lost.length ? TF('t.no-longer-matching.cfea83', 'No longer matching: {0}', '合わなくなった物：{0}', some(d.lost)) : '', d.got.length ? TF('t.matching-now.f8ba33', 'Matching now: {0}', '合うようになった物：{0}', some(d.got)) : ''].filter(Boolean).join(T('t.x.94c67d', '. ', '。'));
    }
    const diffBox = el('div', { class: 'it-note rxm-diff', role: 'status' });

    // ------------------------------------------------------------ what QCalc asks
    function drawAsk() {
      askBox.textContent = '';
      const q = (t, ...kids) => askBox.append(el('div', { class: 'rxm-qb ask' }, el('div', { class: 'rxm-qt', text: t }), el('div', { class: 'it-ex' }, ...kids)));
      if (known && known.mx) { const k = known; q(T('t.letters-and-digits-are-mixed.0fdd1b', 'Letters and digits are mixed. Is each place a letter or a digit?', '英字と数字が混ざっています。どの場所も、英字か数字ですか？'), tap('chip', T('t.yes-letters-or-digits.0ce19b', 'Yes: letters or digits', 'はい、英字か数字'), () => { known = null; ctx.replace(k.mx); }), tap('chip', T('t.no-as-in-the-example.463113', 'No, as in the example', 'いいえ、例のとおりの並び'), () => { known = null; drawAsk(); })); return; }
      if (known) { const k = known; q(k.l.length > 1 ? T('t.is-it-one-of-these.61dc17', 'Is it one of these?', 'この中のどれかですか？') : T('t.is-it-this.63b422', 'Is it this?', 'これですか？'), ...k.l.map(([label, e, g, b, nt]) => tap('chip', label, () => { known = null; start(e, [k.v], b.split('\n'), nt); })), tap('chip rxm-nokn', T('t.no-make-it-from-the-example.1b43a2', 'No, make it from the example', 'いいえ、例から作る'), () => { known = null; drawAsk(); })); return; }
      if (always) {
        const a = always, h = R.find(segsNow(), a.id);
        if (!h || h.s.k !== 'fixed' || h.s.p.text !== a.text) always = null;
        else { q(TF('t.every-example-has-there-so.1b437c', 'Every example has {0} there, so it is always {0}. Should {1} match too?', 'どの例も{0}なので、いつも{0}にしました。{1}も合うようにしますか？', quoted(a.text), quoted(a.other)), tap('chip rxm-steady', TF('t.no-always.b9198f', 'No, always {0}', 'いいえ、いつも{0}', quoted(a.text)), () => { always = null; drawAsk(); }), tap('chip rxm-vary', T('t.yes-any-letters.032da0', 'Yes, any letters', 'はい、英字なら何でも'), () => { always = null; ctx.edit((x) => { const r = R.find(x.segs, a.id); if (!r) return false; r.list[r.i] = a.was; }); })); return; }
      }
      if (ask) { const a = ask; q(TF('t.has-another-form-add-it-as.acc8c1', '{0} has another form. Add it as another form that matches?', '{0}は形が違います。別の形として足しますか？', quoted(a.v)), tap('chip', T('t.yes-add-it.f79ba3', 'Yes, add it', 'はい、足す'), () => { ask = null; ctx.setGood(a.all); byEx = true; ctx.replace(R.addForm(segsNow(), a.v)); told = T('t.another-form-was-added.a3447f', 'Another form was added.', '別の形を足しました。'); drawWays(); drawBoxes(); }), tap('chip', T('t.no.816c52', 'No', 'いいえ'), () => { ask = null; drawAsk(); })); return; }
      const segs = segsNow();
      if (!segs.length || ctx.dirty()) return;
      const text = R.write(m()), f = R.tester(text), good = ctx.good(), bad = ctx.bad();
      if (!f) return;
      const lost = good.filter((x) => !f(x));
      if (lost.length) { q(TF('t.no-longer-matches.e6b2a2', '{0} no longer matches.', '{0}が合わなくなりました。', quoted(lost[0])), tap('chip', T('t.that-is-right-take-the.f9c313', 'That is right: take the example away', 'それでよい（例から外す）'), () => { ctx.setGood(good.filter((x) => x !== lost[0])); drawWays(); ctx.rerun(); }), tap('chip', T('t.undo.39fc72', 'Undo', '元に戻す'), () => ctx.back())); return; }
      const inn = bad.filter(f);
      if (inn.length) {
        const id = mended && mended.t === inn[0] ? mended.id : null, use = good.length ? good : R.invent(segs, 4).filter((x) => bad.indexOf(x) < 0);
        let l = id === null ? [] : R.remedies(segs, id, use, inn);
        if (!l.length) l = R.remedies(segs, null, use, inn);
        const nums = R.numbers(m()), at = (i) => { let n = 0; R.formsOf(segs).forEach((x) => x.forEach((s, j) => { if (s.id === i) n = j + 1; })); return n; };
        q(l.length ? TF('t.should-not-match-what-is.06fc4d', '{0} should not match. What is right?', '{0}が合わないようにします。どう変えますか？', quoted(inn[0])) : TF('t.still-matches-no-box-tells.08bf6d', '{0} still matches: no box tells it from the examples. Tap a box and choose, or give more examples.', '{0}はまだ合います。例と見分けられる箱がありません。箱をタップして選び直すか、例を足してください。', quoted(inn[0])),
          ...l.map((o) => tap('chip rxm-fix', TF('t.box.981ece', 'box {0}: {1}', '{0} つ目の箱：{1}', at(o.id), o.how === 'first' ? TF('t.the-first-is-always.8f0b49', 'the first is always {0}', '1 文字目はいつも{0}', quoted(o.c)) : o.how === 'always' ? TF('t.always.1e4e9a', 'always {0}', 'いつも{0}', quoted(o.c)) : words(o.seg, nums)), () => { mended = null; ctx.replace(o.segs); })),
          tap('chip', T('t.leave-it.e7c7e7', 'Leave it', 'このままでよい'), () => { ctx.setBad(bad.filter((x) => x !== inn[0])); okSeen.push(inn[0]); ctx.rerun(); }));
        return;
      }
      const d = R.doubts(segs, good, good.concat(bad, okSeen)).filter((x) => x.t.length <= 60);
      if (d.length && (asked < 3 || more)) {
        q(TF('t.matches-too-is-that-right.d1a9b4', '{0} matches too. Is that right?', '{0}も合いますが、よいですか？', quoted(d[0].t)), tap('chip rxm-ok', T('t.yes.5397e0', 'Yes', 'よい'), () => { okSeen.push(d[0].t); asked++; drawAsk(); }), tap('chip rxm-ng', T('t.no-it-must-not.d6e1f1', 'No, it must not', 'だめ'), () => { asked++; mended = d[0]; ctx.setBad(bad.concat(d[0].t)); ctx.rerun(); }));
        return;
      }
      if (d.length) askBox.append(tap('chip rxm-more', T('t.check-more.5e8cdb', 'Check more', 'もっと確かめる'), () => { more = true; drawAsk(); }));
      askBox.append(line(T('t.something-that-must-not.ad5fba', 'Something that must not match?', '合ってはいけない物があれば'), '', T('t.enter-this.aa039a', 'Enter this', '入れる'), (v) => { told = ''; const g = R.tester(R.write(m())); if (g && !g(v)) told = TF('t.does-not-match-as-it-is.ac86a5', '{0} does not match, as it is.', '{0}は、そのままで合いません。', quoted(v)); ctx.setBad(bad.concat(bad.indexOf(v) < 0 ? [v] : [])); mended = null; drawBoxes(); ctx.rerun(); }));
    }

    // ------------------------------------------------------------ the diagram and the table, in the colours of the boxes
    // ((SCREENS 17) each can be closed, and stays so)
    const folded = (k, title, ...kids) => { const o = Object.assign({ d: 1, m: 1, c: 0 }, kept('rxfold')), d = H.fold(title, !!o[k], ...kids); d.classList.add('rxm-f' + k); d.addEventListener('toggle', () => { const n = Object.assign({ d: 1, m: 1, c: 0 }, kept('rxfold')); if (!!n[k] !== d.open) { n[k] = d.open ? 1 : 0; keep('rxfold', n); } }); return d; };
    function drawPic(tree) {
      picBox.textContent = ''; useBox.textContent = ''; codeBox.textContent = '';
      const segs = segsNow();
      if (!segs.length || ctx.dirty()) return;
      const nums = R.numbers(m()), col = ctx.color(), signs = kept('rxpic') === 's';
      const show = (id) => { sel = id; adding = null; drawBoxes(); try { boxBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* (an old WebView) */ } };
      const open = (j) => { const s = segs.find((x) => col[x.id] === j); if (s) { sel = s.id; adding = null; drawBoxes(); try { boxBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* (an old WebView) */ } } };
      // (of several forms: each box of a form in the colour it has above)
      const forms = R.formsOf(segs), many = forms.length > 1, names = many ? formNames(forms) : [], hue = (id) => { for (const l of forms) { const k = l.findIndex((x) => x.id === id); if (k >= 0) return k; } return undefined; };
      let dia;
      if (signs && many) { const m2 = R.read(R.write(m())), parts = []; R.formsOf(m2.segs).forEach((l) => l.forEach((s, k) => { parts[k] = (parts[k] || []).concat(s.nodes && s.nodes.length ? s.nodes : s.node ? [s.node] : []); })); dia = C.rrBox(m2.tree, parts, ctx.panel); } else if (signs) dia = C.rrBox(tree, C.rxParts(tree), ctx.panel);
      else {
        // (the parts called by their words; branches as branches)
        const cat = (l, f) => (l.length ? l.map(f).reduce((a, b) => ({ t: 'cat', a, b })) : { t: 'word', text: T('t.nothing.0feca7', 'nothing', '何もない') }), parts = [];
        // ((REVIEW-2) a group: each of its boxes one in the diagram, with what is said of the group around it; until then one long label cut with …)
        const tint = (s, n) => { const k = many ? hue(s.id) : undefined; if (k !== undefined) (parts[k] = parts[k] || []).push(n); return n; };
        const shape = (s) => {
          const parted = s.k === 'or' || s.k === 'group' && (s.inner.length > 1 || s.inner.length === 1 && /^(?:group|or)$/.test(s.inner[0].k)); // regex-ok: the kinds of boxes
          if (!parted) { const n = { t: 'word', text: plain(s, nums), id: s.id }; return tint(s, n); }
          let n = s.k === 'or' ? s.alts.map((l) => cat(l, shape)).reduce((a, b) => ({ t: 'or', a, b })) : cat(s.inner, shape);
          const say = [];
          if (CAP(s)) say.push(R.nameOf(s.open) ? TF('t.taken-out-as.00b1ae', 'kept as “{0}”', '「{0}」として取り出す', R.nameOf(s.open)) : TF('t.taken-out-no.1145f2', 'kept: no. {0}', '取り出す：{0} 番目', nums[s.id]));
          if (s.p.flags && /i/.test(s.open.split('-')[0])) say.push(T('t.ignoring-case.d01eae', 'ignoring case', '大文字・小文字を区別しない'));
          if (s.q.poss) say.push(T('t.not-given-back-once-read.6203ef', 'not given back once read', 'いったん読んだら戻さない'));
          if (say.length) n = { t: 'grp', tag: say.join(T('t.x.d3bc9a', ', ', '・')), a: n };
          if (s.q.src) n = s.q.min === 0 && s.q.max === Infinity ? { t: 'star', a: n } : { t: 'rep', a: n, min: s.q.min, max: s.q.max };
          return tint(s, n);
        };
        const node = (s) => { const n = shape(s), j = many ? undefined : col[s.id]; if (j !== undefined) (parts[j] = parts[j] || []).push(n); return n; };
        const t = cat(segs, node); for (let j = 0; j < parts.length; j++) parts[j] = parts[j] || [];
        dia = C.rrBox(t, parts, ctx.panel);
      }
      dia.addEventListener('click', (e) => {
        const r = e.target.closest && (e.target.closest('[data-p], [data-id]') || (e.target.previousElementSibling && e.target.previousElementSibling.closest('[data-p], [data-id]')));
        if (!r) return;
        const id = Number(r.getAttribute('data-id')); // num-ok: index
        if (r.hasAttribute('data-id') && R.find(segsNow(), id)) show(id); else if (r.hasAttribute('data-p')) open(+r.getAttribute('data-p')); // num-ok: index
      });
      const look = el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': T('t.diagram.df5415', 'Diagram', '図') }, ...[[false, T('t.in-words.93c5d2', 'in words', '言葉で')], [true, T('t.in-signs.0633e3', 'in signs', '記号で')]].map(([k, t]) => tap('chip' + (k === signs ? ' on' : ''), t, () => { keep('rxpic', k ? 's' : 'w'); drawPic(tree); }, { role: 'radio', 'aria-checked': String(k === signs) })));
      const rowOf = (s, j) => [el('span', { class: 'rr-chip rxm-src' + (j === undefined ? '' : ' rr-p' + j % 8) + (len(R.segSrc(s)) <= 7 ? ' rxm-nb' : ' rxm-wd'), text: seen(R.segSrc(s, segs.length === 1 && !many)) }), tap('linkish rxm-mean', plain(s, nums), () => show(s.id))];
      const rows = many ? [].concat(...forms.map((l, k) => [[el('b', { text: names[k] }), '']].concat(l.map((x, j) => rowOf(x, j))))) : segs.map((s) => rowOf(s, col[s.id]));
      picBox.append(folded('d', T('t.diagram.df5415', 'Diagram', '図'), look, dia), folded('m', T('t.parts-and-what-they-mean.b60c4a', 'Parts and what they mean', '部品と意味'), table([T('t.part.88be9d', 'Part', '部品'), T('t.meaning.19cd7d', 'Meaning', '意味')], rows, { cls: 'it-mean' })));
      // the languages that have no such writing, and what to do instead
      const noL = {}; for (const [l, t] of [['js', 'JavaScript'], ['py', 'Python'], ['java', 'Java'], ['pcre', 'grep -P']]) { const r = C.rxLang(tree, l); for (const k of r.lacks || []) (noL[k] = noL[k] || []).push(t); }
      for (const k of Object.keys(noL)) { const w = C.rxWhyNot(k); useBox.append(el('div', { class: 'it-note it-warn rxm-nolang', text: TF('t.not-in.80fd1b', 'Not in {0}: {1}. {2}', '{0} では使えません：{1}。{2}', noL[k].join(TC('list', 't.x.d3bc9a', ', ', '・')), w[0], w[1]) })); }
      let cut = false; R.each(segs, (s) => { if (s.k === 'set' && s.p.cut && s.p.cut.length) cut = true; });
      if (cut) useBox.append(el('div', { class: 'it-note it-warn rxm-nolang', text: T('t.a-set-cut-by-a-set-is.073673', 'A set cut by a set is written like this only in Java and in JavaScript of 2024 (v). The code below is written so that each language reads it.', '「文字の中から除く」を、この式のとおりに書けるのは、Java と 2024 年からの JavaScript（v）だけです。下のコードは、どの言語でも読める形にしてあります。') }));
      // where it is used: the code to copy
      const codes = C.rxCode(tree, ctx.find());
      const pickL = el('select', { class: 'it-in rxb-sel', 'aria-label': T('t.where-it-is-used.8e9de1', 'Where it is used', '使う所') }, ...codes.map((x, j) => el('option', { value: String(j), text: x[1] })));
      const at = codes.findIndex((x) => x[1] === kept('rxlang')); if (at >= 0) pickL.value = String(at);
      pickL.addEventListener('change', () => keep('rxlang', codes[+pickL.value][1])); // num-ok: index
      codeBox.append(folded('c', T('t.in-programs-the-code.9e6ffd', 'In programs (the code)', 'プログラムで使う（コード）'), el('div', { class: 'rxm-lr' }, pickL, tap('btn', T('t.copy-the-code.4413d7', 'Copy the code', 'コードをコピー'), () => { A.copyText(codes[+pickL.value][2]); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); })))); // num-ok: index
    }
    // ((SCREENS 17, 22) with no form yet: one example to type, large, and the other ways in one row; what it is made of, its conditions, the
    // expression, the fine work and the other tools when there is a form. Then the form first, and the line for one more example under it)
    let top = null;
    const anew = tap('chip rxm-new', T('t.start-anew.fd36e1', 'Start anew', '新しく作る'), () => { way = 'ex'; sel = null; adding = null; told = ''; gap = null; ask = known = always = null; ctx.setGood([]); ctx.setBad([]); ctx.noTry(); ctx.replace([]); drawWays(); drawBoxes(); });
    const h3 = el('h3', { class: 'it-h', text: T('t.the-form-tap-a-box-to-change.e6fa99', 'The form (tap a box to change it)', '形（箱をタップすると変えられます）') }), head = el('div', { class: 'rxb-ph' }, h3, el('span', { class: 'rxm-ur' }, ctx.undoBtn, ctx.redoBtn, anew));
    const ways = el('div', { class: 'rxm-wayb' }, inBox, wayBox), first = el('section', { class: 'it-block rxm-start' }), formBox = el('section', { class: 'it-block rxm-formb' }, head, boxBox, sayBox, qBox, diffBox, askBox, condBox);
    function places() {
      const none = !segsNow().length, was1 = ways.parentNode;
      if (none) { if (was1 !== first) first.append(ways); } else if (was1 !== formBox) formBox.insertBefore(ways, condBox);
      const last = none && (adding || condOpen === 'between'); if (top && (top.lastChild === first) !== !!last) { if (last) top.append(first); else top.prepend(first); } // (the questions first, the other ways after them)
      first.hidden = !none; condBox.hidden = none && condOpen !== 'between';
      formBox.hidden = none && !adding && condOpen !== 'between' && !told && !ctx.canBack(); head.hidden = none && !ctx.canBack(); h3.hidden = anew.hidden = none;
      ctx.empty(none);
    }
    top = el('div', { class: 'it-rxb rxm' }, first, formBox);
    // the expressions kept with a name
    const lib = R.keeper({ tap, seen, model: ctx.model, dirty: ctx.dirty, find: ctx.find, good: ctx.good, bad: ctx.bad,
      start: (e, good, bad, find) => { way = 'ex'; start(e, good, bad, '', find); drawWays(); },
      insert: (l) => { const segs = clone().concat(l); told = ''; if (apply(segs)) { mark = l.map((x) => x.id); } } });
    return {
      lib, node: top, picBox, useBox, codeBox, pick: (id) => { sel = null; pick(id); },
      // (typed: from a field of the questions, which stay)
      draw: (typed) => { mark = typed ? mark : []; if (typed) { const old = Array.from(qBox.childNodes); drawBoxes(); qBox.textContent = ''; qBox.append(...old); } else { drawBoxes(); drawWays(); } askBox.textContent = ''; },
      // (no expression: no diagram, no table, no code of the one before)
      blank: () => { picBox.textContent = ''; useBox.textContent = ''; codeBox.textContent = ''; diffBox.textContent = ''; askBox.textContent = ''; lib.draw(); },
      update: (tree) => { R.search = ctx.find(); diffBox.textContent = difference(); if (R.nothing(R.write(m())) === true) diffBox.textContent = T('t.nothing-can-match-this-two.2b6c01', 'Nothing can match this: two conditions are against each other.', 'これには何も合いません。条件どうしが合っていません。'); drawAsk(); drawCond(); drawPic(tree); lib.draw(); },
      reset: () => { way = 'ex'; sel = null; adding = null; told = ''; okSeen = []; asked = 0; more = false; mended = null; known = null; ask = null; always = null; calm = []; saidText = ''; gap = null; was = null; condOpen = null; diffBox.textContent = ''; lib.reset(); }
    };
  };
})();
