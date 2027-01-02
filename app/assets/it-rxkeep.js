'use strict';
/* QCalc 2.6.0 (D-264) — the expressions kept with a name in the screen "Build": opened again, copied, put into another expression as a part, and
 * compared with the one on the screen (strings that only one of the two takes). Kept as qalc.it.rxlib = { l: [{ n, a, f, g, b }] }: the name, the
 * expression as it is written, whether it is looked for in a text, the examples that should and should not match; in the data file and the reset
 * with what the other tools keep. Read after it-rxex.js. */
(function () {
  const Q = window.QIT, H = Q.h, C = Q._.conv, R = Q._.rxb;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, keep, kept } = H;
  const MAX = 100, NAME = 40;
  const text = (x) => typeof x === 'string';
  // (what is kept may come from a data file: only what has the right form)
  const list = () => { const v = kept('rxlib'), l = v && Array.isArray(v.l) ? v.l : []; return l.filter((x) => x && text(x.n) && x.n && text(x.a) && x.a).map((x) => ({ n: x.n.slice(0, NAME), a: x.a, f: !!x.f, g: text(x.g) ? x.g : '', b: text(x.b) ? x.b : '' })).slice(0, MAX); };
  const put = (l) => keep('rxlib', { l });

  // the boxes of a kept expression as one part of another: a group when there are several; ^ and $ at its ends left out, (?i) at its start
  // for these boxes only
  R.asPart = function (a) {
    const m = R.read(a);
    let l = R.clone(m).segs, cut = false, on = '';
    const end = (s) => s && s.k === 'place' && /^(?:start|end|lstart|lend)$/.test(s.p.w);
    for (let more = true; more;) { more = false; if (end(l[0])) { l = l.slice(1); more = cut = true; } else if (l[0] && l[0].k === 'flags' && !l[0].p.off) { on += l[0].p.on; l = l.slice(1); more = true; } }
    while (end(l[l.length - 1])) { l = l.slice(0, -1); cut = true; }
    if (!l.length) return null;
    R.renew(l);
    return { segs: on ? [R.make('group', { inner: l, flags: true }, {}, '(?' + Array.from(new Set(Array.from(on))).join('') + ':')] : l.length > 1 ? [R.make('group', { inner: l })] : l, cut };
  };

  R.keeper = function (ctx) {
    const { tap, seen } = ctx;
    let form = '', gone = null, said = '', kept1 = false, open = false, cmp = null;
    const name1 = (t) => TF('t.x.3aa694', '“{0}”', '「{0}」', t), quoted = (t) => name1(seen(t)), some = (l) => l.map(quoted).join(T('t.x.d3bc9a', ', ', '、'));
    const box = el('div', { class: 'rxm-lib' }), keepBox = el('div', { class: 'rxm-keepb' }); // (keepBox: the button and the name, beside Copy; box: what is kept, and comparing)
    const now = () => { const m = ctx.model(); return m && m.segs.length && !ctx.dirty() ? R.write(m) : ''; };
    const say = el('div', { class: 'it-note rxm-libsay', role: 'status' });
    const put1 = (name, l) => {
      const x = { n: name, a: now(), f: ctx.find(), g: ctx.good().join('\n'), b: ctx.bad().join('\n') }, j = l.findIndex((y) => y.n === name);
      if (j >= 0) l[j] = x; else l.unshift(x);
      put(l); gone = null; form = ''; open = true; said = TF('t.kept-as.31fe39', 'Kept as {0}.', '{0}の名前で残しました。', name1(name)); kept1 = true; draw(); kept1 = false;
    };
    // the two expressions: what only one of them takes
    function compare(name, a) {
      const b = now(), d = b ? R.diff(b, a, ctx.good().concat(ctx.bad())) : null, out = el('div', { class: 'rxm-cmp', role: 'status' });
      if (!d) out.append(el('div', { text: T('t.these-two-cannot-be-compared.318626', 'These two cannot be compared.', 'この 2 つは比べられません。') }));
      else if (d.same) out.append(el('div', { text: d.exact ? TF('t.exactly-the-same-strings.a9ba55', 'Exactly the same strings match this one and {0}.', '今の形と{0}には、まったく同じ文字列が合います。', name) : TF('t.the-same-for-the-strings.76a602', 'The same for the {0} strings tried ({1}).', '試した {0} 個の文字列では同じでした（{1}）。', d.n, name) }));
      else {
        out.append(el('div', { text: TF('t.this-one-and-differ.81f0e4', 'This one and {0} differ.', '今の形と{0}は違います。', name) }));
        if (d.lost.length) out.append(el('div', { text: TF('t.only-this-one-takes.3291c5', 'Only this one takes {0}', '今の形だけに合う：{0}', some(d.lost)) }));
        if (d.got.length) out.append(el('div', { text: TF('t.only-takes.3580fb', 'Only {0} takes {1}', '{0}だけに合う：{1}', name, some(d.got)) }));
      }
      return out;
    }
    function draw() {
      box.textContent = ''; keepBox.textContent = '';
      const l = list(), a = now(), b = el('div', { class: 'rxm-libh' });
      if (!l.length && !a) return;
      if (a) b.append(form ? '' : tap('btn rxm-keep', T('t.keep-this-with-a-name.8b00f5', 'Keep this with a name', '名前を付けて残す'), () => { form = ' '; said = ''; draw(); const i = keepBox.querySelector('.it-in'); if (i) i.focus({ preventScroll: true }); }));
      if (a && form) {
        const i = el('input', { class: 'it-in', 'data-bk': 'words', type: 'text', maxlength: String(NAME), autocomplete: 'off', 'aria-label': T('t.name.709a23', 'Name', '名前'), placeholder: T('t.e-g-member-number.8773b0', 'e.g. member number', '例：会員番号') }), why = el('div', { class: 'rxb-why', role: 'alert' });
        i.value = form.trim() ? form : '';
        i.addEventListener('input', () => { form = i.value || ' '; });
        const go = () => {
          const n = i.value.trim();
          if (!n) { why.textContent = T('t.type-a-name.641b96', 'Type a name', '名前を入れてください'); return; }
          if (l.some((x) => x.n === n)) { why.textContent = ''; why.append(el('span', { text: TF('t.there-is-one-called-already.3f6111', 'There is one called {0} already.', '{0}はもうあります。', name1(n)) + ' ' }), tap('chip rxm-over', T('t.put-this-in-its-place.3e77be', 'Put this in its place', 'これに置き換える'), () => put1(n, l))); return; }
          if (l.length >= MAX) { why.textContent = TF('t.up-to-can-be-kept-take-one.d4b80f', 'Up to {0} can be kept: take one out first', '残せるのは {0} 個までです。どれかを消してください', MAX); return; }
          put1(n, l);
        };
        i.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
        b.append(el('div', { class: 'rxm-lr' }, i, tap('btn rxm-keepgo', T('t.keep.466fc4', 'Keep', '残す'), go), tap('chip', T('t.cancel.77dfd2', 'Cancel', 'キャンセル'), () => { form = ''; draw(); })), why);
      }
      say.textContent = said;
      // (what was done is said where it was done: beside the button, or at the list)
      (a ? keepBox : box).append(b); (a && kept1 ? keepBox : box).append(say);
      if (gone) say.append(' ', tap('chip rxm-back', T('t.undo.39fc72', 'Undo', '元に戻す'), () => { const k = list(); k.splice(gone.j, 0, gone.x); put(k); gone = null; said = ''; draw(); }));
      if (!l.length && !a) return;
      const d = el('details', { class: 'it-fold rxm-kept' }, el('summary', { text: l.length ? a ? TF('t.kept-and-compare.1cdc62', 'Kept ({0}), and compare', '残した式（{0}）・比べる', l.length) : TF('t.kept-expressions.fab005', 'Kept expressions ({0})', '残した式（{0}）', l.length) : T('t.compare-with-another.5ba181', 'Compare with another expression', 'ほかの式と比べる') }));
      d.open = open; d.addEventListener('toggle', () => { open = d.open; });
      l.forEach((x, j) => {
        const g = x.g.split('\n')[0], r = el('div', { class: 'rxm-k', 'data-j': String(j) }, el('div', { class: 'rxm-kn' }, el('b', { text: x.n }), g ? el('span', { class: 'it-note', text: TF('t.e-g.fb5c7b', 'e.g. {0}', '例：{0}', seen(g)) }) : ''));
        const ask = (t, c, f, o) => tap('chip ' + c, t, f, Object.assign({ 'aria-label': t + ': ' + x.n }, o));
        r.append(el('div', { class: 'it-ex' }, ask(T('t.open.cf9b77', 'Open', '開く'), 'rxm-kopen', () => { cmp = null; said = ''; ctx.start(x.a, x.g.split('\n').filter(Boolean), x.b.split('\n').filter(Boolean), x.f); }),
          ...(a ? [ask(T('t.add-to-this-form.d5bd81', 'Add to this form', '今の形に足す'), 'rxm-kadd', () => { let p = null; try { p = R.asPart(x.a); } catch (e) { p = null; } if (!p) { said = T('t.this-cannot-be-done-with.3f2ccb', 'This cannot be done with these boxes.', 'この箱の並びではできません。'); draw(); return; } said = TF('t.was-added-at-the-end.c5c28c', '{0} was added at the end.', '{0}を終わりに足しました。', name1(x.n)) + (p.cut ? ' ' + T('t.its-marks-of-the-start-and.299be0', 'Its marks of the start and the end of the string were left out.', '「文字列の最初・最後」の印は外しました。') : ''); ctx.insert(p.segs); draw(); }),
            ask(T('t.compare.8d105c', 'Compare', '比べる'), 'rxm-kcmp', () => { cmp = cmp && cmp.j === j ? null : { j, a: x.a }; draw(); }, { 'aria-expanded': String(!!cmp && cmp.j === j) })] : []),
          ask(T('t.copy.af74f7', 'Copy', 'コピー'), 'rxm-kcopy', () => { let t = x.a; try { t = R.copied(R.read(x.a), x.f); } catch (e) { /* (as it was kept) */ } A.copyText(t); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }),
          ask(T('t.delete.f6fdbe', 'Delete', '消す'), 'rxm-kdel', () => { const k = list(); gone = { j, x: k[j] }; k.splice(j, 1); put(k); cmp = null; said = TF('t.was-deleted.d72ec7', '{0} was deleted.', '{0}を消しました。', name1(x.n)); draw(); })));
        if (a && cmp && cmp.j === j) r.append(compare(name1(x.n), x.a));
        d.append(r);
      });
      if (a) {
        // (an expression got from elsewhere: pasted here)
        const i = el('input', { class: 'it-in', 'data-bk': 'regex', type: 'text', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', 'aria-label': T('t.another-expression-paste-it.8fdab7', 'Another expression (paste it here)', 'ほかの式（ここに貼り付ける）') }), out = el('div');
        i.value = cmp && cmp.t !== undefined ? cmp.t : '';
        const go = () => { const t = i.value.trim(); if (!t) return; for (const x of box.querySelectorAll('.rxm-cmp')) x.remove(); out.textContent = ''; try { C.rxParse(t); } catch (e) { out.append(el('div', { class: 'rxb-why', role: 'alert', text: H.errText(e) })); return; } out.append(compare(T('t.the-other.4b8bbd', 'the other', 'ほかの式'), t)); };
        i.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
        i.addEventListener('input', () => { cmp = { t: i.value }; });
        d.append(el('div', { class: 'rxm-line rxm-paste' }, el('span', { class: 'rxm-lab', text: T('t.another-expression-paste-it.8fdab7', 'Another expression (paste it here)', 'ほかの式（ここに貼り付ける）') }), el('div', { class: 'rxm-lr' }, i, tap('btn', T('t.compare.8d105c', 'Compare', '比べる'), go))), out);
      }
      box.append(d);
    }
    return { keepBox, node: box, draw, reset: () => { form = ''; gone = null; said = ''; cmp = null; draw(); } };
  };
})();
