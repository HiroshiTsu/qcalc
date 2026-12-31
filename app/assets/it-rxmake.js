'use strict';
/* QCalc 2.6.0 (D-261, D-263, D-266) — the screen "Build" of the tool of regular expressions, for one who knows none of its signs: four ways in
 * (an example, one answer after another, words, a sample), all to the same coloured boxes; a box is changed by questions in plain words;
 * strings that match and may not be meant are asked about; the expression comes last, with its diagram and the table of its parts in the same
 * colours. The signs are seen only in the expression, in the column "Part" of the table and in the diagram when signs are chosen for it.
 * Read after it-rxbui.js, whose model, edits and words it uses (ctx). */
(function () {
  const Q = window.QIT, H = Q.h, C = Q._.conv, R = Q._.rxb;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, block, table, keep, kept } = H;
  const len = (t) => Array.from(t).length;

  R.easy = function (ctx) {
    const { tap, seen, words, KINDS, START, samples, whole } = ctx;
    let way = 'ex', sel = null, adding = null, told = '', okSeen = [], asked = 0, more = false, mended = null, sayErr = '';
    const quoted = (t) => TF('t.x.3aa694', '“{0}”', '「{0}」', seen(t));
    const some = (l) => l.map(quoted).join(T('t.x.d3bc9a', ', ', '、'));
    // the words of a part here: a text is "always" that text
    const plain = (s0, nums) => { const c = R.core(s0), s = c.s; if (s.k === 'fixed' && s.q.max === 1) return TF('t.always.1e4e9a', 'always {0}', 'いつも{0}', quoted(s.p.text)) + (c.may ? T('t.may-be-missing.789c5b', ' (may be missing)', '（なくてもよい）') : ''); return c.out !== s ? TF('t.may-be-missing.767c71', '{0} (may be missing)', '{0}（なくてもよい）', words(s, nums)) : words(s, nums); };

    const wayBox = el('div', { class: 'it-ex rxm-ways', role: 'radiogroup', 'aria-label': T('t.how-do-you-want-to-make-it.6b493e', 'How do you want to make it?', 'どうやって作りますか？') }), inBox = el('div', { class: 'rxm-in' });
    const boxBox = el('div', { class: 'rxm-boxes' }), sayBox = el('div', { class: 'rxm-told', role: 'status' }), qBox = el('div', { class: 'rxm-q' }), askBox = el('div', { class: 'rxm-ask' });
    const picBox = el('div', { class: 'rxm-pic' }), useBox = el('div', { class: 'rxm-use' });
    const line = (label, ph, btn, f, val) => { // a line to type, and its button (Enter too)
      const inp = el('input', { class: 'it-in', type: 'text', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: ph, 'aria-label': label });
      inp.value = val || '';
      const go = () => { if (inp.value !== '') f(inp.value, inp); };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
      return el('div', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), el('div', { class: 'rxm-lr' }, inp, tap('btn', btn, go)));
    };
    // the list a new part goes into: the top one, or that of a group or of one of the forms ({ id, alt })
    const listAt = (x, at) => { if (!at || at === 'top') return x.segs; const r = R.find(x.segs, at.id); if (!r) return null; const s = R.core(r.s).s; return s.alts ? s.alts[at.alt] : s.inner; };
    const parentOf = (segs, id, up) => { for (const s of segs) { if (s.id === id) return up || null; const ls = s.inner ? [s.inner] : s.alts || []; for (let j = 0; j < ls.length; j++) { const p = parentOf(ls[j], id, { id: s.id, alt: j }); if (p) return p; } } return undefined; };
    const m = () => ctx.model(), segsNow = () => (m() ? m().segs : []);
    const cond = () => { const x = m(); return x && x.segs.length ? R.condOf(R.write(x)) : null; };

    // ------------------------------------------------------------ the four ways in
    function drawWays() {
      wayBox.textContent = ''; inBox.textContent = '';
      for (const [k, t] of [['ex', T('t.give-an-example.8d72b4', 'Give an example', '例を入れる')], ['ask', T('t.answer-one-by-one.e914f9', 'Answer one by one', '順に答える')], ['say', T('t.write-in-words.593a2e', 'Write in words', '言葉で書く')], ['smp', T('t.choose-a-sample.baf778', 'Choose a sample', '見本から選ぶ')]])
        wayBox.append(tap('chip rxm-way' + (way === k ? ' on' : ''), t, () => { way = k; adding = k === 'ask' && !segsNow().length ? 'top' : null; drawWays(); drawBoxes(); }, { role: 'radio', 'aria-checked': String(way === k), 'data-k': k }));
      const n = segsNow().length;
      if (way === 'ex') {
        const good = ctx.good();
        inBox.append(line(good.length && n ? T('t.one-more-example-it-widens.f1d95e', 'One more example (it widens the boxes)', 'もう 1 つ例を入れる（箱が広がります）') : T('t.type-what-you-want-to-find.e45e7f', 'Type what you want to find, just as it is', '見つけたい文字を、そのまま入れてください'), good.length && n ? '' : T('t.e-g-555-0123.1d2049', 'e.g. 555-0123', '例：03-1234-5678'), T('t.enter-this.aa039a', 'Enter this', '入れる'), addExample));
        if (good.length) inBox.append(el('div', { class: 'it-ex rxm-goods' }, ...good.slice(0, 12).map((g) => tap('chip', seen(g) + ' ×', () => { ctx.setGood(good.filter((x) => x !== g)); drawWays(); ctx.rerun(); }, { 'aria-label': TF('t.take-away-the-example.001239', 'Take away the example {0}', '例「{0}」を外す', g) }))));
      } else if (way === 'say') {
        const box = el('div', { class: 'geo-msg rxm-err', role: 'alert', text: sayErr });
        inBox.append(line(T('t.write-it-in-words.f6ac68', 'Write it in words', '言葉で書いてください'), T('t.3-digits-a-hyphen-4-digits.c6ca45', '3 digits, a hyphen, 4 digits', '数字 3 個、ハイフン、数字 4 個'), T('t.make-boxes.842baa', 'Make boxes', '箱にする'), (v) => {
          const r = R.fromWords(v);
          sayErr = r.part !== undefined ? (r.part ? TF('t.this-is-not-understood.58019d', 'This is not understood: {0}', 'ここが分かりません：{0}', quoted(r.part)) : T('t.something-is-missing-at-the.1ff35d', 'Something is missing at the end', '終わりに何か足りません')) : '';
          box.textContent = sayErr;
          if (sayErr || r.none) return;
          start(r.cond ? R.condSrc(r.cond) : R.joinSegs(r.segs), [], []);
        }), box, el('div', { class: 'it-note', text: T('t.also-1-or-more-letters-2-to.fbf16f', 'Also: 1 or more letters, 2 to 4 digits, a number from 1 to 12, “jpg” or “png”, an optional hyphen.', 'ほかに：英字 1 個以上、数字 2〜4 個、1〜12 の数、「jpg」か「png」、ハイフン（なくてもよい）。') }));
      } else if (way === 'smp') inBox.append(el('div', { class: 'it-ex rxb-samples' }, ...samples().map(([label, e, good, bad, nt]) => tap('chip it-ex-b', label, () => start(e, good.split('\n'), bad.split('\n'), nt)))));
      else if (n) inBox.append(tap('btn rxm-next', '＋ ' + T('t.next-part.3c6e0c', 'Next part', '次の部品'), () => { adding = 'top'; sel = null; drawBoxes(); }));
    }
    // a new expression: all of it, with its examples
    function start(e, good, bad, nt) { ctx.setGood(good); ctx.setBad(bad); okSeen = []; asked = 0; more = false; mended = null; told = nt || ''; sel = null; adding = null; ctx.setFind(false); ctx.put(e); }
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
      if (f && f(v)) { ctx.setGood(all); told = TF('t.matches-as-it-is.6ffb7b', '{0} matches as it is.', '{0}は、そのままで合います。', quoted(v)); drawWays(); drawBoxes(); ctx.rerun(); return; }
      const w = R.widen(n, v);
      if (w) {
        ctx.setGood(all);
        const where = w.changed;
        ctx.replace(w.segs);
        const nums = R.numbers(m()), l = [];
        R.formsOf(m().segs).forEach((x) => x.forEach((s, i) => { if (where.indexOf(s.id) >= 0) l.push(TF('t.box.981ece', 'box {0}: {1}', '{0} つ目の箱：{1}', i + 1, plain(s, nums))); }));
        told = TF('t.changed-so-that-matches.bb48b9', 'Changed so that {0} matches. {1}', '{0}も合うように変えました。{1}', quoted(v), l.join(T('t.x.d3bc9a', ', ', '、')));
        mark = where; drawBoxes(); drawWays();
        return;
      }
      ask = { v, all }; drawAsk();
    }
    let known = null, ask = null, mark = [];

    // ------------------------------------------------------------ the boxes
    let texts = {};
    function drawBoxes() {
      boxBox.textContent = ''; sayBox.textContent = told;
      const segs = segsNow(), c = cond();
      if (c) { boxBox.append(condPanel(c)); qBox.textContent = ''; return; }
      if (!segs.length) { if (way !== 'ask' && !adding) boxBox.append(tap('btn rxm-first', '＋ ' + T('t.first-part.46ee7b', 'First part', '最初の部品'), () => { way = 'ask'; adding = 'top'; drawWays(); drawBoxes(); })); drawQ(); return; }
      const good = ctx.good(), nums = R.numbers(m()), forms = R.formsOf(segs);
      texts = {};
      const made = R.invent(segs, 3);
      forms.forEach((l, j) => {
        const got = good.map((g) => R.pieces(l, g)).filter(Boolean), p = got[got.length - 1] || made.map((g) => R.pieces(l, g)).find(Boolean) || null;
        l.forEach((s, i) => { texts[s.id] = got.map((x) => x[i]).filter((x) => x); });
        if (forms.length > 1) boxBox.append(el('div', { class: 'rxm-form', text: TF('t.form.3b1473', 'Form {0}', '形 {0}', j + 1) }));
        boxBox.append(row(l, p, got.length > 0, forms.length > 1 ? 0 : -1, nums));
      });
      if (!good.length && made.length) boxBox.append(el('div', { class: 'it-note rxm-made', text: TF('t.these-match-for-example.ff675f', 'These match, for example: {0}', 'この形に合うのは、たとえば：{0}', some(made)) }));
      drawQ();
    }
    function row(l, p, real, col, nums) {
      const box = el('div', { class: 'rxm-row' }), cl = ctx.color();
      l.forEach((s, i) => {
        const j = col >= 0 ? i : cl[s.id], t = p && p[i] ? p[i] : s.k === 'raw' ? '' : R.some(s) || '', cap = s.bad ? T('t.not-filled-in-yet.37df4a', 'not filled in yet', 'まだ入れていません') : plain(s, nums);
        const b = tap('rxm-box' + (j === undefined ? '' : ' rr-chip rr-p' + j % 8) + (sel === s.id ? ' on' : '') + (mark.indexOf(s.id) >= 0 ? ' new' : ''), '', () => pick(s.id), { 'aria-label': (t ? quoted(t) + ', ' : '') + cap, 'aria-expanded': String(sel === s.id), 'data-id': String(s.id) });
        b.append(el('span', { class: 'rxm-t' + (real ? '' : ' made'), text: t ? seen(t) : '…' }), el('span', { class: 'rxm-c', text: cap }));
        box.append(b);
      });
      return box;
    }
    function pick(id) { sel = sel === id ? null : id; adding = null; mark = []; drawBoxes(); if (sel !== null) try { qBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* (an old WebView) */ } }

    // ------------------------------------------------------------ the questions of a box
    const one = (f) => ctx.edit((x) => { const r = R.find(x.segs, sel); if (!r) return false; return f(r); });
    const chips = (label, items, on, f) => el('div', { class: 'rxm-qs' }, el('div', { class: 'rxm-qt', text: label }), el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': label }, ...items.map(([k, t]) => tap('chip' + (k === on ? ' on' : ''), t, () => f(k), { role: 'radio', 'aria-checked': String(k === on), 'data-k': k }))));
    const nField = (label, v, f) => { const i = el('input', { class: 'it-in rxm-n', inputmode: 'numeric', 'aria-label': label }); i.value = v; i.addEventListener('input', () => f(i.value)); return el('label', { class: 'rxm-nl' }, el('span', { text: label }), i); };
    let nm = null; // (n to m was chosen and is still n to n)
    function drawQ() {
      qBox.textContent = '';
      if (adding) { qBox.append(kindsBox()); return; }
      const hit = sel === null ? null : R.find(segsNow(), sel);
      if (!hit) { sel = null; return; }
      const c = R.core(hit.s), s = c.s, seenT = (texts[hit.s.id] || []), last = seenT[seenT.length - 1] || '', box = el('div', { class: 'rxm-qb' });
      const why = el('div', { class: 'rxb-why', role: 'alert' });
      const put = (n, keepQ) => one((h) => { const c2 = R.core(h.s), q = c2.s.q; if (keepQ) R.change(n, { q: { min: q.min, max: q.max, lazy: q.lazy } }); if (c2.out === c2.s) { n.id = h.s.id; h.list[h.i] = n; } else c2.out.inner[0] = n; });
      // (a change from a field: the boxes and the answer are drawn anew, the questions stay with the caret in them)
      const typed = (f, bad) => { why.textContent = bad || ''; ctx.edit((x) => { const s2 = R.core(R.find(x.segs, sel).s).s; if (bad) s2.bad = true; else f(s2); }, 'typed'); };
      const units = { digit: 1, letter: 1, alnum: 1, ja: 1, any: 1, oneof: 1, notof: 1, space: 1, group: 1 };
      if (s.k === 'raw' || s.k === 'group' || s.k === 'or') {
        box.append(el('div', { class: 'rxm-qt', text: words(s, R.numbers(m())) }));
        if (s.k === 'raw') box.append(el('div', { class: 'it-note', text: T('t.this-box-is-kept-as-it-was.fe1274', 'This box is kept as it was written.', 'この箱は、書いてあったまま残します。') }));
        const ls = s.k === 'group' ? [s.inner] : s.alts || [], nums = R.numbers(m());
        ls.forEach((l, j) => { if (ls.length > 1) box.append(el('div', { class: 'rxm-form', text: TF('t.form.3b1473', 'Form {0}', '形 {0}', j + 1) })); if (l.length) box.append(row(l, null, true, 0, nums)); if (s.k !== 'raw') box.append(el('div', { class: 'it-ex' }, tap('chip rxm-inadd', '＋ ' + T('t.add-inside.39ad76', 'Add inside', 'この中に足す'), () => { adding = { id: hit.s.id, alt: j }; sel = null; drawBoxes(); }))); });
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
        box.append(chips(T('t.what-goes-in-here.4a9cc1', 'What goes in here?', 'ここに入るのは？'), L, s.k, (k) => {
          if (k === s.k) return;
          const cnt = units[k] && units[s.k];
          const n0 = last ? len(last) : 1, n = k === 'fixed' ? R.make('fixed', { text: last || R.some(s) || '-' }) : k === 'words' ? R.make('words', { list: uniq.length ? uniq : ['jpg', 'png'] }) : k === 'oneof' ? R.make('oneof', { chars: R.toField(Array.from(last || '-').map((x) => [x.codePointAt(0), x.codePointAt(0)])) || '-' }) : k === 'range' ? rangeFor(uniq) : k === 'letter' || k === 'alnum' ? R.make(k, { how: /[a-z]/.test(uniq.join('')) ? (/[A-Z]/.test(uniq.join('')) ? 'both' : 'low') : /[A-Z]/.test(uniq.join('')) ? 'up' : 'both' }) : R.make(k, JSON.parse(JSON.stringify(START[k] || {})));
          if (!cnt && units[k] && n0 > 1) R.change(n, { q: { min: Math.min(...uniq.map(len), n0), max: Math.max(...uniq.map(len), n0) } });
          put(n, cnt);
        }));
        if (s.k === 'fixed') box.append(field1(T('t.text.c3328c', 'Text', '文字'), s.p.text, (v) => typed((x) => R.change(x, { p: { text: v } }), v ? '' : T('t.type-the-text.415539', 'Type the text', '文字を入れてください'))));
        if (s.k === 'letter' || s.k === 'alnum') box.append(chips(T('t.capital-or-small.3a5955', 'Capital or small?', '大文字？ 小文字？'), [['both', T('t.both.fc39b1', 'both', 'どちらでも')], ['up', T('t.capital-only.befb50', 'capital only', '大文字だけ')], ['low', T('t.small-only.783998', 'small only', '小文字だけ')]], s.p.how, (how) => one((h) => { R.change(R.core(h.s).s, { p: { how } }); })));
        if (s.k === 'ja') box.append(el('div', { class: 'it-ex', role: 'group' }, ...[['hira', T('t.hiragana.b5f4fa', 'hiragana', 'ひらがな')], ['kata', T('t.katakana.2a2106', 'katakana', 'カタカナ')], ['kanji', T('t.kanji.1577bb', 'kanji', '漢字')]].map(([k, t]) => { const on = s.p.kinds.indexOf(k) >= 0; return tap('chip' + (on ? ' on' : ''), t, () => one((h) => { const x = R.core(h.s).s, l = on ? x.p.kinds.filter((y) => y !== k) : x.p.kinds.concat(k); if (!l.length) return false; R.change(x, { p: { kinds: l } }); }), { 'aria-pressed': String(on) }); })));
        if (s.k === 'words') box.append(field1(T('t.words-one-per-line.21994b', 'Words (one per line)', '言葉（1 行に 1 つ）'), s.p.list.join('\n'), (v) => { const l = v.split('\n').filter((x) => x !== ''); typed((x) => R.change(x, { p: { list: l } }), l.length ? '' : T('t.type-the-words.1ca159', 'Type the words', '言葉を入れてください')); }, true));
        if (s.k === 'oneof' || s.k === 'notof') box.append(field1(T('t.characters.b6f59f', 'Characters', '文字'), s.p.chars, (v) => typed((x) => R.change(x, { p: { chars: v } }), v ? '' : T('t.type-the-characters.cd9f5a', 'Type the characters', '文字を入れてください'))), el('div', { class: 'it-note', text: T('t.side-by-side-a-z-is-all-from.ba68bb', 'Side by side; a-z is all from a to z.', '続けて書きます。a-z は a から z までの全部です。') }));
        if (s.k === 'range') {
          const v = { lo: String(s.p.lo), hi: String(s.p.hi) }, upd = () => { const a = whole(v.lo), b = whole(v.hi), bad = a === null || b === null || a > 99999 || b > 99999 ? T('t.type-whole-numbers-from-0-to.bb7f72', 'Type whole numbers from 0 to 99999', '0〜99999 の整数を入れてください') : a >= b ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : ''; typed((x) => R.change(x, { p: { lo: a, hi: b } }), bad); };
          box.append(el('div', { class: 'rxm-ns' }, nField(T('t.from.3f6605', 'From', '始め'), v.lo, (x) => { v.lo = x; upd(); }), nField(T('t.to.ae79ea', 'To', '終わり'), v.hi, (x) => { v.hi = x; upd(); })),
            chips(T('t.a-0-before-a-small-number.a6e351', 'A 0 before a small number?', '小さい数の前に 0 を付ける？'), [['no', T('t.no-1.f5c59c', 'no: 1', '付けない：1')], ['pad', T('t.always-01.a84de0', 'always: 01', 'いつも付ける：01')], ['opt', T('t.either.fa98d8', 'either', 'どちらでも')]], s.p.zero, (zero) => one((h) => { R.change(R.core(h.s).s, { p: { zero } }); })));
        }
      }
      {
        if (units[s.k]) {
          const q = s.q, own = c.may && c.out === s, a = own ? 1 : q.min, on = q.max === Infinity ? 'inf' : nm === sel || a !== q.max ? 'nm' : 'n';
          const cs = seenT.map(len), lo = cs.length ? Math.min(...cs) : a, hi = cs.length ? Math.max(...cs) : a;
          const setQ = (min, max) => one((h) => { const x = R.core(h.s), may = x.may && x.out === x.s; if (may && !(min === 1 && max === 1)) { R.setMay(h.list, h.i, false); R.change(h.list[h.i], { q: { min, max } }); R.setMay(h.list, h.i, true); } else if (!may) R.change(x.s, { q: { min, max } }); });
          box.append(chips(T('t.how-many.a6a2fd', 'How many?', '何個？'), [['n', TF('t.only.7a4d78', 'only {0}', '{0} 個だけ', on === 'n' ? a : hi)], ['nm', a !== q.max && q.max !== Infinity ? TF('t.to.2e6026', '{0} to {1}', '{0}〜{1} 個', a, q.max) : T('t.from-to.ee674b', 'from … to …', '〜個から〜個')], ['inf', T('t.any-number-1-or-more.7a9570', 'any number, 1 or more', '何個でも（1 個以上）')]], on, (k) => {
            nm = k === 'nm' ? sel : null;
            if (k === 'n') setQ(on === 'n' ? a : hi, on === 'n' ? a : hi); else if (k === 'inf') setQ(1, Infinity); else if (q.max === Infinity) setQ(lo, Math.max(hi, lo + 1)); else drawQ();
          }));
          const v = { a: String(a), b: q.max === Infinity ? '' : String(q.max) }, upd = () => { const x = whole(v.a), y = on === 'n' ? x : whole(v.b), bad = x === null || y === null || x > 1000 || y > 1000 || y < 1 ? T('t.type-whole-numbers-from-1-to.fe7775', 'Type whole numbers from 1 to 1000', '1〜1000 の整数を入れてください') : x > y ? T('t.the-first-number-is-larger.5fd87d', 'The first number is larger than the last', '始めの数が終わりの数より大きくなっています') : ''; typed((z) => { z.bad = false; R.change(z, { q: { min: x, max: y } }); }, bad); };
          if (!own && on === 'n') box.append(el('div', { class: 'rxm-ns' }, nField(T('t.number.b7baa1', 'Number', '個数'), v.a, (x) => { v.a = x; upd(); })));
          if (!own && on === 'nm') box.append(el('div', { class: 'rxm-ns' }, nField(T('t.at-least.2233bf', 'At least', '少なくとも'), v.a, (x) => { v.a = x; upd(); }), nField(T('t.at-most.b7ff6c', 'At most', '多くても'), v.b, (x) => { v.b = x; upd(); })));
        }
      }
      if (s.k !== 'raw' && (c.may || c.out === s && (s.q.min === 1 && s.q.max === 1 || units[s.k]))) box.append(chips(T('t.may-it-be-missing.c712e7', 'May it be missing?', 'なくてもよい？'), [['no', T('t.no-always-there.ba7788', 'no, always there', 'いいえ、いつもある')], ['yes', T('t.yes.fb360f', 'yes', 'はい')]], c.may ? 'yes' : 'no', (k) => one((h) => { R.setMay(h.list, h.i, k === 'yes'); })));
      const oth = R.others(hit.s, seenT), up = parentOf(segsNow(), sel);
      if (oth.length && !hit.s.bad) box.append(el('div', { class: 'rxm-also', text: TF('t.here-would-match-too.7951bc', 'Here {0} would match too.', 'ここには{0}も合います。', some(oth)) }));
      box.append(why, el('div', { class: 'it-ex rxm-acts' }, ...(way === 'ask' ? [tap('chip', '＋ ' + T('t.next-part.3c6e0c', 'Next part', '次の部品'), () => { adding = up || 'top'; sel = null; drawBoxes(); })] : []), ...(up ? [tap('chip rxm-up', '← ' + T('t.back-to-the-group.bdd8e2', 'Back to the group', 'まとまりに戻る'), () => { sel = up.id; drawBoxes(); })] : []), tap('chip', way === 'ask' ? T('t.that-is-all.5f3b1f', 'That is all', 'これで終わり') : T('t.close.bbfa77', 'Close', '閉じる'), () => { sel = null; drawBoxes(); }), tap('chip', T('t.take-this-box-out.b4519f', 'Take this box out', 'この箱を消す'), () => { const id = sel; sel = null; ctx.edit((x) => { const r = R.find(x.segs, id); r.list.splice(r.i, 1); }); })));
      qBox.append(box);
    }
    const field1 = (label, v, f, many) => { const i = el(many ? 'textarea' : 'input', { class: 'it-in' + (many ? ' it-multi' : ''), 'aria-label': label, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', rows: many ? '3' : undefined }); i.value = v; i.addEventListener('input', () => f(i.value)); return el('label', { class: 'rxm-line' }, el('span', { class: 'rxm-lab', text: label }), i); };
    function rangeFor(l) {
      const v = l.filter((x) => /^\d{1,5}$/.test(x)).map(Number), hi = v.length ? Math.max(...v) : 12, w = l.length && l.every((x) => x.length === l[0].length) ? l[0].length : 0; // num-ok: count
      const to = [12, 31, 59, 255].find((x) => x >= hi && (!w || String(x).length >= w)) || Math.min(99999, Math.pow(10, String(hi).length) - 1);
      return R.make('range', { lo: v.some((x) => x === 0) ? 0 : 1, hi: to, zero: w > 1 && String(to).length === w ? 'pad' : 'no' });
    }
    function kindsBox() {
      if (adding !== 'top' && !R.find(segsNow(), adding.id)) adding = 'top';
      const here = adding, items = KINDS();
      return el('div', { class: 'rxm-qb' }, el('div', { class: 'rxm-qt', text: adding !== 'top' ? T('t.what-goes-in-here-next.0972fd', 'What goes in here next?', 'この中に、次に何が入りますか？') : segsNow().length ? T('t.what-comes-next.37e6af', 'What comes next?', '次に何が入りますか？') : T('t.what-comes-first.9c859f', 'What comes first?', '最初に何が入りますか？') }), el('div', { class: 'it-ex rxm-kinds' }, ...items.map(([k, t]) => tap('chip', t, () => {
        const n = k === 'group' ? R.make('group', { inner: [] }) : k === 'or' ? R.make('or', { alts: [[], []] }) : R.make(k, JSON.parse(JSON.stringify(START[k] || {})), {});
        const at = adding;
        adding = k === 'group' || k === 'or' ? { id: n.id, alt: 0 } : null; way = 'ask'; sel = adding ? null : n.id; told = '';
        if (!ctx.edit((x) => { listAt(x, at).push(n); })) { sel = null; adding = null; }
        drawBoxes(); drawWays();
      }, { 'data-k': k })), ...(segsNow().length || here !== 'top' ? [] : [tap('chip', T('t.conditions-a-password.c25a13', 'Conditions (a password)', '条件（パスワードなど）'), () => start(R.condSrc({ min: 8, max: Infinity, d: true, l: true, u: true }), [], []), { 'data-k': 'cond' })])),
      here !== 'top' ? tap('chip rxm-up', '← ' + T('t.back-to-the-group.bdd8e2', 'Back to the group', 'まとまりに戻る'), () => { sel = here.id; adding = null; drawBoxes(); }) : segsNow().length ? tap('chip', T('t.that-is-all.5f3b1f', 'That is all', 'これで終わり'), () => { adding = null; drawBoxes(); }) : '');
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

    // ------------------------------------------------------------ what QCalc asks
    function drawAsk() {
      askBox.textContent = '';
      const q = (t, ...kids) => askBox.append(el('div', { class: 'rxm-qb ask' }, el('div', { class: 'rxm-qt', text: t }), el('div', { class: 'it-ex' }, ...kids)));
      if (known && known.mx) { const k = known; q(T('t.letters-and-digits-are-mixed.0fdd1b', 'Letters and digits are mixed. Is each place a letter or a digit?', '英字と数字が混ざっています。どの場所も、英字か数字ですか？'), tap('chip', T('t.yes-letters-or-digits.0ce19b', 'Yes: letters or digits', 'はい、英字か数字'), () => { known = null; ctx.replace(k.mx); }), tap('chip', T('t.no-as-in-the-example.463113', 'No, as in the example', 'いいえ、例のとおりの並び'), () => { known = null; drawAsk(); })); return; }
      if (known) { const k = known; q(k.l.length > 1 ? T('t.is-it-one-of-these.61dc17', 'Is it one of these?', 'この中のどれかですか？') : T('t.is-it-this.63b422', 'Is it this?', 'これですか？'), ...k.l.map(([label, e, g, b, nt]) => tap('chip', label, () => { known = null; start(e, [k.v], b.split('\n'), nt); })), tap('chip rxm-nokn', T('t.no-make-it-from-the-example.1b43a2', 'No, make it from the example', 'いいえ、例から作る'), () => { known = null; drawAsk(); })); return; }
      if (ask) { const a = ask; q(TF('t.has-another-form-add-it-as.acc8c1', '{0} has another form. Add it as another form that matches?', '{0}は形が違います。別の形として足しますか？', quoted(a.v)), tap('chip', T('t.yes-add-it.f79ba3', 'Yes, add it', 'はい、足す'), () => { ask = null; ctx.setGood(a.all); ctx.replace(R.addForm(segsNow(), a.v)); told = T('t.another-form-was-added.a3447f', 'Another form was added.', '別の形を足しました。'); drawWays(); drawBoxes(); }), tap('chip', T('t.no.816c52', 'No', 'いいえ'), () => { ask = null; drawAsk(); })); return; }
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
    function drawPic(tree) {
      picBox.textContent = ''; useBox.textContent = '';
      const segs = segsNow();
      if (!segs.length || ctx.dirty()) return;
      const nums = R.numbers(m()), col = ctx.color(), signs = kept('rxpic') === 's';
      const open = (j) => { const s = segs.find((x) => col[x.id] === j); if (s) { sel = s.id; adding = null; drawBoxes(); try { boxBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* (an old WebView) */ } } };
      let dia;
      if (signs) dia = C.rrBox(tree, C.rxParts(tree), ctx.panel);
      else {
        // (the parts called by their words; branches as branches)
        const cat = (l, f) => (l.length ? l.map(f).reduce((a, b) => ({ t: 'cat', a, b })) : { t: 'word', text: T('t.nothing.0feca7', 'nothing', '何もない') }), parts = [];
        const node = (s) => { let n; if (s.k === 'or' && !s.q.src) n = s.alts.map((l) => cat(l, (x) => ({ t: 'word', text: plain(x, nums) }))).reduce((a, b) => ({ t: 'or', a, b })); else n = { t: 'word', text: plain(s, nums) }; const j = col[s.id]; if (j !== undefined) (parts[j] = parts[j] || []).push(n); return n; };
        const t = cat(segs, node); for (let j = 0; j < parts.length; j++) parts[j] = parts[j] || [];
        dia = C.rrBox(t, parts, ctx.panel);
      }
      dia.addEventListener('click', (e) => { const r = e.target.closest && (e.target.closest('[data-p]') || (e.target.previousElementSibling && e.target.previousElementSibling.closest('[data-p]'))); if (r) open(+r.getAttribute('data-p')); }); // num-ok: index
      const look = el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': T('t.diagram.df5415', 'Diagram', '図') }, ...[[false, T('t.in-words.93c5d2', 'in words', '言葉で')], [true, T('t.in-signs.0633e3', 'in signs', '記号で')]].map(([k, t]) => tap('chip' + (k === signs ? ' on' : ''), t, () => { keep('rxpic', k ? 's' : 'w'); drawPic(tree); }, { role: 'radio', 'aria-checked': String(k === signs) })));
      const rows = segs.map((s) => { const j = col[s.id]; return [el('span', { class: 'rr-chip rxm-src' + (j === undefined ? '' : ' rr-p' + j % 8), text: seen(R.segSrc(s, segs.length === 1)) }), tap('linkish rxm-mean', plain(s, nums), () => (j === undefined ? null : open(j)))]; });
      picBox.append(block(T('t.diagram.df5415', 'Diagram', '図'), look, dia), block(T('t.parts-and-what-they-mean.b60c4a', 'Parts and what they mean', '部品と意味'), table([T('t.part.88be9d', 'Part', '部品'), T('t.meaning.19cd7d', 'Meaning', '意味')], rows, { cls: 'it-mean' })));
      // where it is used: the code to copy
      const codes = C.rxCode(tree, ctx.find());
      const pickL = el('select', { class: 'it-in rxb-sel', 'aria-label': T('t.where-it-is-used.8e9de1', 'Where it is used', '使う所') }, ...codes.map((x, j) => el('option', { value: String(j), text: x[1] })));
      const at = codes.findIndex((x) => x[1] === kept('rxlang')); if (at >= 0) pickL.value = String(at);
      pickL.addEventListener('change', () => keep('rxlang', codes[+pickL.value][1])); // num-ok: index
      useBox.append(el('div', { class: 'rxm-lr' }, pickL, tap('btn', T('t.copy-the-code.4413d7', 'Copy the code', 'コードをコピー'), () => { A.copyText(codes[+pickL.value][2]); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }))); // num-ok: index
    }
    const top = el('div', { class: 'it-rxb rxm' }, block(T('t.how-do-you-want-to-make-it.6b493e', 'How do you want to make it?', 'どうやって作りますか？'), wayBox, inBox),
      el('section', { class: 'it-block' }, el('div', { class: 'rxb-ph' }, el('h3', { class: 'it-h', text: T('t.the-form-tap-a-box-to-change.e6fa99', 'The form (tap a box to change it)', '形（箱をタップすると変えられます）') }), ctx.undoBtn), boxBox, sayBox, qBox, askBox));
    return {
      node: top, picBox, useBox,
      // (typed: from a field of the questions, which stay)
      draw: (typed) => { mark = typed ? mark : []; if (typed) { const old = Array.from(qBox.childNodes); drawBoxes(); qBox.textContent = ''; qBox.append(...old); } else { drawBoxes(); drawWays(); } askBox.textContent = ''; },
      update: (tree) => { drawAsk(); drawPic(tree); },
      reset: () => { way = 'ex'; sel = null; adding = null; told = ''; okSeen = []; asked = 0; more = false; mended = null; known = null; ask = null; sayErr = ''; }
    };
  };
})();
