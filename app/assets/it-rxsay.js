'use strict';
/* QCalc 2.6.0 (D-261, D-266) — what is wanted said in words, in Japanese or in English, as one who knows no sign would say it, read as boxes:
 * 「5 文字以上 10 文字以内のひらがな」, "a number that does not start with 0". First the exact form (R.strictWords of it-rxex.js: the form in which
 * the screen itself says an expression), then this. Nothing is guessed: what is not understood is given back, with what was understood before it.
 *   R.fromWords(text, lang)  → { segs, find } | { cond } | { none: true } | { part, segs, rest, near }
 * part: the words not understood; segs: the boxes of what comes before; rest: the words after; near: kinds to choose from ([key, …]).
 * A phrase is a head (a class of characters with a count, a name such as "date", a text) and what is said of it (mods): starts, ends, has, has
 * not, after, before, between, where. Read after it-rxex.js. */
(function () {
  const Q = window.QIT, C = Q._.conv, CS = C.CS, R = Q._.rxb, SETS = R.SETS;
  const INF = Infinity, len = (t) => Array.from(t).length, MAXCP = 0x10ffff;

  // the forms with a name, those of the place by the language: [expression, strings that match, strings that do not]
  const SAMPLE = {
    date: { en: ['(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\\d|3[01])/\\d{4}', '12/31/2026', '13/01/2026'], ja: ['\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', '2026-12-31', '2026-13-01'], ko: ['\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', '2026-12-31', '2026-13-01'], zh: ['\\d{4}/(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\\d|3[01])', '2026/12/31', '2026/13/01'],
      de: ['(?:0[1-9]|[12]\\d|3[01])\\.(?:0[1-9]|1[0-2])\\.\\d{4}', '31.12.2026', '31.13.2026'], es: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], fr: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], it: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], pt: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'], id: ['(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}', '31/12/2026', '31/13/2026'] },
    phone: { en: ['\\d{3}-\\d{3}-\\d{4}', '212-555-0123', '555-0123'], ja: ['0\\d{1,4}-\\d{1,4}-\\d{4}', '03-1234-5678\n090-1234-5678\n0120-12-3456', '3-1234-5678\n03-1234-567'], ko: ['01\\d-\\d{3,4}-\\d{4}', '010-1234-5678', '010-12-5678'], zh: ['09\\d{2}-\\d{3}-\\d{3}', '0912-345-678', '912-345-678'], de: ['0\\d{2,4} \\d{4,8}', '030 1234567', '30 1234567'], es: ['[679]\\d{8}', '612345678', '512345678'], fr: ['0\\d(?: \\d{2}){4}', '01 23 45 67 89', '01 23 45 67'], it: ['3\\d{2} \\d{6,7}', '312 3456789', '212 3456789'], pt: ['\\(\\d{2}\\) 9\\d{4}-\\d{4}', '(11) 91234-5678', '11 91234-5678'], id: ['08\\d{2}-\\d{4}-\\d{3,5}', '0812-3456-7890', '812-3456-7890'] },
    zip: { en: ['\\d{5}(?:-\\d{4})?', '10001\n10001-1234', '1000'], ja: ['\\d{3}-\\d{4}', '440-0001', '4400001'], zh: ['\\d{3}(?:\\d{2,3})?', '100\n100001', '1000'], pt: ['\\d{5}-\\d{3}', '01310-100', '01310100'], de: ['\\d{5}', '10115', '1011'], ko: ['\\d{5}', '03187', '3187'], es: ['\\d{5}', '28013', '2801'], fr: ['\\d{5}', '75001', '7500'], it: ['\\d{5}', '00184', '0184'], id: ['\\d{5}', '10110', '1011'] },
    money: { en: ['\\d{1,3}(?:,\\d{3})*\\.\\d{2}', '1,234.50\n0.99', '1234,50\n1,23.00'], ja: ['\\d{1,3}(?:,\\d{3})*円', '1,980円\n500円', '19,80円\n1980'], ko: ['\\d{1,3}(?:,\\d{3})*원', '12,000원\n500원', '12,00원'], zh: ['NT\\$\\d{1,3}(?:,\\d{3})*', 'NT$1,200\nNT$50', 'NT$12,00'], fr: ['\\d{1,3}(?: \\d{3})*,\\d{2}', '1 234,50\n0,99', '1.234,50'], de: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], es: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], it: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], pt: ['\\d{1,3}(?:\\.\\d{3})*,\\d{2}', '1.234,50\n0,99', '1,234.50'], id: ['Rp\\d{1,3}(?:\\.\\d{3})*', 'Rp15.000\nRp500', 'Rp15.00'] },
    time: { en: ['(?:[01]\\d|2[0-3]):[0-5]\\d', '09:30\n23:59', '24:00\n9:30'] },
    ip: { en: ['(?:(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)', '192.168.0.1\n8.8.8.8', '256.1.1.1\n1.2.3'] },
    mail: { en: ['[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+', 'name@example.com\ntaro.yamada@mail.example.org', 'name@localhost\n@example.com'] },
    url: { en: ['https?://[\\w.-]+(?::\\d+)?(?:/\\S*)?', 'https://example.com:8080/docs\nhttps://www.example.com/\nhttp://example.com/a?b=1', 'www.example.com\nhttps:/example.com'] },
    code: { en: ['[A-Z]{2}-\\d{4}', 'AB-0123', 'ab-0123\nAB-123'] }
  };
  R.sample = (k, lang) => { const o = SAMPLE[k]; return o[lang] || o[String(lang || 'en').split('-')[0]] || o.en; };

  // strings that match, to show what it is an example of: those of a form with a name first; of each of several forms by turns
  R.egs = function (segs, n) {
    const f = R.tester(R.joinSegs(segs)), or = segs.length === 1 && segs[0].k === 'or' && !segs[0].q.src, out = [];
    const known = (l) => { const t = R.joinSegs(l); for (const k of Object.keys(SAMPLE)) for (const x of Object.values(SAMPLE[k])) if (x[0] === t) return x[1].split('\n'); return null; };
    const lists = (or ? segs[0].alts : [segs]).map((l) => known(l) || R.invent(l, n));
    for (let i = 0; i < n; i++) for (const l of lists) if (out.length < n && l[i] !== undefined && out.indexOf(l[i]) < 0 && (!f || f(l[i]))) out.push(l[i]);
    return out.length ? out : R.invent(segs, n);
  };

  // ------------------------------------------------------------ what a phrase is made of
  const fx = (t) => R.make('fixed', { text: t }), look = (behind, neg, inner) => R.make('look', { behind, neg, inner });
  const any = (min, max) => R.make('any', {}, { min, max }), far = () => R.make('set', { chars: '', cls: ['\\s', '\\S'], neg: false }, { min: 0, max: INF });
  const group = (l, q) => R.make('group', { inner: l }, q || {});
  const copy = (l) => { const x = R.clone({ lead: '', trail: '', segs: l }).segs; R.renew(x); return x; };
  // a class of characters: { rs, cls } (cls: what a field of characters cannot show, by its name), or all of them (any)
  const klass = (rs, cls, o) => Object.assign({ c: true, rs, cls: cls || [] }, o);
  const K = {
    digit: klass(SETS.digit), letter: klass(SETS.both), up: klass(SETS.up), low: klass(SETS.low), alnum: klass(SETS.digit.concat(SETS.both)), hira: klass(SETS.hira), kata: klass(SETS.kata), kanji: klass(SETS.kanji), ja: klass(SETS.hira.concat(SETS.kata, SETS.kanji)),
    half: klass([[0xff66, 0xff9f]]), wide: klass([[0xff10, 0xff19]]), space: klass([], ['\\s']), sign: klass([], ['[:punct:]']), word: klass([], ['\\S']), any: klass(CS.dot, [], { any: true }), ascii: klass([[33, 126]])
  };
  const SET_OF = { '\\s': CS.s, '\\S': C.csNot(CS.s), '[:punct:]': [[33, 47], [58, 64], [91, 96], [123, 126]] };
  const setOf = (k) => C.csNorm(k.rs.concat(...k.cls.map((x) => SET_OF[x])));
  const join = (l) => (l.some((k) => k.any) ? K.any : klass(C.csNorm([].concat(...l.map((k) => k.rs))), Array.from(new Set([].concat(...l.map((k) => k.cls))))));
  const minus = (a, b) => { const rs = C.csNot(C.csNorm(C.csNot(setOf(a)).concat(setOf(b)))); return rs.length ? klass(rs, [], { odd: R.toField(rs) === null }) : null; };
  const inside = (t, k) => Array.from(t).every((ch) => setOf(k).some(([x, y]) => ch.codePointAt(0) >= x && ch.codePointAt(0) <= y));
  const within = (a, b) => b.any && !a.any || !C.csNot(C.csNorm(C.csNot(setOf(a)).concat(setOf(b)))).length;
  // the box of a class, with a count; not: any but these
  function box(k, min, max, not) {
    const q = { min, max };
    if (k.any) return any(min, max);
    const f = k.rs.length ? R.toField(k.rs) : '';
    if (f === null) return null;
    if (not) return k.cls.length ? R.make('set', { chars: f, cls: k.cls, neg: true }, q) : R.make('notof', { chars: f }, q);
    if (k.cls.length) return k.cls.length === 1 && k.cls[0] === '\\s' && !f ? R.make('space', {}, q) : R.make('set', { chars: f, cls: k.cls, neg: false }, q);
    // (the box by its name: digits, hiragana …)
    const s = R.read(R.segSrc(R.make('oneof', { chars: f }), true)).segs[0];
    return R.make(s.k, s.p, q);
  }

  // the phrase put together: head { k, min, max } (a class; min null: no count was said), { segs } or null (any text); mods [{ m, x }]
  function build(head, mods) {
    const of = (m) => mods.filter((x) => x.m === m);
    let h = head || { k: K.any, min: null }, pre = [], post = [], find = false;
    // (what is not in it is taken away from a class; from a form with a name, when it is one of its signs)
    for (const m of of('hasnot')) {
      const x = m.x, one = x.k && x.min === null ? x.k : x.lit !== undefined && len(x.lit) === 1 ? klass([[x.lit.codePointAt(0), x.lit.codePointAt(0)]]) : null;
      if (one && h.k && h.k.any && (!h.not || h.not)) { h = Object.assign({}, h, { not: h.not ? join([h.not, one]) : one }); continue; }
      if (one && h.k && !h.not) { const k = minus(h.k, one); if (!k) return null; if (!k.odd) { h = Object.assign({}, h, { k: within(h.k, k) ? h.k : k }); continue; } }
      if (h.segs && x.lit !== undefined && h.segs.some((s) => s.k === 'fixed' && s.p.text === x.lit)) { h = { segs: h.segs.filter((s) => !(s.k === 'fixed' && s.p.text === x.lit)) }; if (h.segs.length) continue; return null; }
      pre.push(look(false, true, [far()].concat(copy(segsOf(x, 1)))));
    }
    for (const m of of('has')) { const k = m.x.k && m.x.min === null ? m.x.k : m.x.lit !== undefined && len(m.x.lit) === 1 ? klass([[m.x.lit.codePointAt(0), m.x.lit.codePointAt(0)]]) : null; if (k && h.k && !h.k.any && !h.k.not && !k.any && !k.not && minus(k, h.k) && within(minus(k, h.k), k) && within(k, minus(k, h.k))) h = Object.assign({}, h, { k: join([h.k, k]) }); }
    const has = of('has'), only = mods.every((m) => m.m === 'has') && has.length === 1 && h.k && h.k.any && h.min === null;
    if (only) return { segs: [any(0, INF)].concat(times(has[0]), [any(0, INF)]) };
    for (const m of has) pre.push(look(false, false, [far()].concat(m.n > 1 ? [group([far()].concat(copy(segsOf(m.x, 1))), { min: m.n, max: m.n })] : copy(segsOf(m.x, 1)))));
    // starts, ends
    const S = of('starts'), E = of('ends'), free = h.k && h.min === null;
    if (S.length > 1 || E.length > 1) return null;
    let min = h.k ? (h.min === null ? 1 : h.min) : 0, max = h.k ? (h.min === null ? INF : h.max) : 0, a = [], z = [];
    const fixed = (x) => (x.lit !== undefined ? len(x.lit) : x.k && (x.min === null || x.min === x.max) ? (x.min === null ? 1 : x.min) : null);
    const part = (x) => (x.lit !== undefined ? !h.not && inside(x.lit, h.k) || h.k.any : !!x.k && within(x.k, h.k));
    for (const [l, out, behind] of [[S, a, false], [E, z, true]]) for (const { x } of l) {
      const n = fixed(x);
      if (!h.k || n === null && !(free && !part(x)) && !free) { (behind ? post : pre).push(look(behind, false, copy(segsOf(x, 1)))); continue; }
      out.push(...segsOf(x, 1));
      if (part(x) || h.k.any) { if (free) { min = 0; } else { min = Math.max(0, min - n); max = max === INF ? INF : max - n; if (max < 0) return null; } }
    }
    for (const m of of('startsnot')) pre.push(look(false, true, copy(segsOf(m.x, 1))));
    for (const m of of('endsnot')) post.push(look(true, true, copy(segsOf(m.x, 1))));
    // where it is
    let flags = [];
    for (const m of mods) {
      if (m.m === 'after' || m.m === 'notafter') { find = true; pre.unshift(look(true, m.m === 'notafter', copy(segsOf(m.x, 1)))); }
      if (m.m === 'before' || m.m === 'notbefore') {
        find = true; post.push(look(false, m.m === 'notbefore', copy(segsOf(m.x, 1))));
        // (any text up to a sign: up to the first one)
        if (h.k && h.k.any && !h.not && m.x.lit !== undefined && len(m.x.lit) === 1 && m.m === 'before') h = Object.assign({}, h, { not: klass([[m.x.lit.codePointAt(0), m.x.lit.codePointAt(0)]]) });
      }
      if (m.m === 'between') { if (h.segs || !h.k.any || h.min !== null || mods.length > 1) { if (h.segs || mods.length > 1) return null; if (!h.k.any || h.min !== null) { const b = klass(len(m.b) === 1 ? [[m.b.codePointAt(0), m.b.codePointAt(0)]] : []), mid = h.k === K.word ? box(join([b, K.space]), min, max, true) : h.k.any && len(m.b) === 1 ? box(b, min, max, true) : box(h.k, min, max); return m.a === m.b ? { segs: [fx(m.a), R.make('group', { inner: [mid] }, {}, '('), fx(m.b)], find: true } : { segs: [look(true, false, [fx(m.a)]), mid, look(false, false, [fx(m.b)])], find: true }; } } // (the same sign on both sides: what is between two of them cannot be told from what is outside, so the signs are found too)
        if (m.a === m.b) { const l = R.cond.between(m.a, m.b, false); return { segs: [l[0], R.make('group', { inner: [l[1]] }, {}, '('), l[2]], find: true }; }
        return { segs: R.cond.between(m.a, m.b, true), find: true }; }
      if (m.m === 'lstart') { find = true; flags = [R.make('flags', { on: 'm', off: '' })]; a.unshift(R.make('place', { w: 'lstart', inM: true })); }
      if (m.m === 'lend') { find = true; flags = [R.make('flags', { on: 'm', off: '' })]; z.push(R.make('place', { w: 'lend', inM: true })); }
      if (m.m === 'start') { find = true; a.unshift(R.make('place', { w: 'start' })); }
      if (m.m === 'end') { find = true; z.push(R.make('place', { w: 'end' })); }
    }
    let mid;
    if (h.segs) mid = h.segs; else if (max === 0) mid = []; else { const b = h.k.any && h.not ? box(h.not, min, max, true) : h.k.not ? box(h.k.not, min, max, true) : box(h.k, min, max); if (!b) return null; mid = [b]; }
    // (a date that begins with 2026, where dates end with the year: nothing matches; refused)
    for (const [l, end] of [[S, false], [E, true]]) for (const { x } of l) if (h.segs && x.lit !== undefined) { const f = R.testWhole(R.joinSegs(h.segs)), n = len(x.lit); if (f && !R.invent(h.segs, 40).some((t) => f(end ? t.slice(0, Math.max(0, t.length - n)) + x.lit : x.lit + t.slice(n)) || f(end ? t + x.lit : x.lit + t))) return null; }
    const segs = flags.concat(a.filter((s) => s.k === 'place'), pre, a.filter((s) => s.k !== 'place'), mid, z.filter((s) => s.k !== 'place'), post, z.filter((s) => s.k === 'place'));
    return segs.length ? { segs, find } : null;
  }
  // the boxes of a head by itself; n: how many of a class when no count was said
  function segsOf(x, n) { if (x.segs) return x.segs; if (x.lit !== undefined) return [fx(x.lit)]; if (x.words) return [R.make('words', { list: x.words })]; return [x.k.not ? box(x.k.not, x.min === null ? 1 : x.min, x.min === null ? n || INF : x.max, true) : box(x.k, x.min === null ? 1 : x.min, x.min === null ? n || INF : x.max)]; }
  const times = (m) => (m.n > 1 ? [group([...segsOf(m.x, 1), any(0, INF)], { min: m.n, max: m.n })] : segsOf(m.x, 1));
  // one of several forms; of classes with no count: one class of them all
  function either(l) {
    if (l.every((x) => x.k && !x.k.not && x.min === null)) return { k: join(l.map((x) => x.k)), min: null };
    if (l.every((x) => x.k && !x.k.not && x.min !== null && x.k === l[0].k)) { const s = l.slice().sort((a, b) => a.min - b.min); if (s.every((x, j) => !j || x.min <= s[j - 1].max + 1)) return { k: s[0].k, min: s[0].min, max: Math.max(...s.map((x) => x.max)) }; }
    if (l.every((x) => x.lit !== undefined)) return l.length === 1 ? l[0] : { words: l.map((x) => x.lit) };
    return { segs: [R.make('or', { alts: l.map((x) => copy(segsOf(x))) })] };
  }
  // numbers of a kind by their names
  const NUM = {
    even: () => [box(K.digit, 0, INF), R.make('oneof', { chars: '02468' })], odd: () => [box(K.digit, 0, INF), R.make('oneof', { chars: '13579' })], int: () => [R.make('fixed', { text: '-' }, { min: 0, max: 1 }), box(K.digit, 1, INF)], pos: () => [R.make('oneof', { chars: '1-9' }), box(K.digit, 0, INF)],
    neg: () => [fx('-'), box(K.digit, 1, INF)], dec: () => [box(K.digit, 1, INF), fx('.'), box(K.digit, 1, INF)], hex: () => [R.make('oneof', { chars: '0-9a-fA-F' }, { min: 1, max: INF })], bin: () => [R.make('oneof', { chars: '01' }, { min: 1, max: INF })]
  };
  const range = (a, b) => (a < b && b <= 99999 ? { segs: [R.make('range', { lo: a, hi: b, zero: 'no' })] } : null);
  const file = (l) => ({ segs: [R.make('notof', { chars: '\\/:*?"<>|' }, { min: 1, max: INF }), fx('.'), l.length > 1 ? R.make('words', { list: l }) : fx(l[0])] });
  const named = (k, lang) => ({ segs: R.read(R.sample(k, lang)[0]).segs, named: true });
  const same = (k, n, more) => { const g = R.make('group', { inner: [box(k, 1, 1)] }, {}, '('); return { segs: [g, R.make('bref', { key: String(g.id), g: 0, name: '' }, { min: n - 1, max: more ? INF : n - 1 })], find: true }; };
  // the signs: [sign, its names in Japanese, in English]
  const SIGN = [['-', 'ハイフン|マイナス(?:記号)?', 'hyphens?|dash(?:es)?|minus signs?'], ['/', 'スラッシュ', '(?:forward )?slash(?:es)?'], ['.', 'ピリオド|ドット|点|小数点', 'dots?|periods?|full stops?|(?:decimal )?points?'], [',', 'カンマ|コンマ', 'commas?'], [':', 'コロン', 'colons?'], [';', 'セミコロン', 'semicolons?'], ['@', 'アットマーク|アット', 'at[ -]?signs?|at marks?'], ['_', 'アンダーバー|アンダースコア|下線', 'underscores?|underlines?'], ['#', 'シャープ|番号記号|ハッシュ|いげた', 'hash(?: signs?)?|hashes|pound signs?|number signs?'], ['%', 'パーセント(?:記号)?', 'percent signs?'], ['+', 'プラス(?:記号)?', 'plus(?:es| signs?)?'], ['¥', '円記号|円マーク', 'yen signs?'], ['$', 'ドル(?:記号|マーク)', 'dollar signs?'], ['&', 'アンド(?:記号)?|アンパサンド', 'ampersands?'], ['*', 'アスタリスク|アステリスク', 'asterisks?|stars?'], ['=', 'イコール|等号', 'equals? signs?'], ['!', 'びっくりマーク|感嘆符|ビックリマーク', 'exclamation (?:marks?|points?)'], ['?', 'はてなマーク|疑問符|クエスチョンマーク|ハテナ', 'question marks?'], ['、', '読点', ''], ['。', '句点', ''], ['・', '中黒|なかぐろ', ''], ['〜', '波線|波ダッシュ', 'tildes?'], ['\\', 'バックスラッシュ', 'backslash(?:es)?'], ['"', 'ダブルクォート|ダブルクォーテーション|二重引用符', 'double quotes?'], ["'", 'シングルクォート|シングルクォーテーション|アポストロフィ', "apostrophes?|single quotes?"], ['(', '開きかっこ|始めかっこ', 'opening (?:brackets?|parenthes[ie]s)|left parenthes[ie]s'], [')', '閉じかっこ|終わりかっこ', 'closing (?:brackets?|parenthes[ie]s)|right parenthes[ie]s']];
  const PAIR = [['(', ')', '(?:丸|まる)?(?:かっこ|カッコ|括弧)|丸括弧|\\(\\)|（）', '(?:round )?(?:parenthes[ie]s|brackets)'], ['[', ']', '(?:角|大)(?:かっこ|カッコ|括弧)|\\[\\]', 'square brackets'], ['{', '}', '(?:波|中)(?:かっこ|カッコ|括弧)|\\{\\}', 'curly brackets|(?:curly )?braces'], ['「', '」', '(?:かぎ|カギ|鍵)(?:かっこ|カッコ|括弧)', ''], ['<', '>', '山(?:かっこ|カッコ|括弧)|<>|(?:HTMLの)?タグ', 'angle brackets|tags?'], ['"', '"', 'ダブルクォート|ダブルクォーテーション|二重引用符|引用符', '(?:double )?(?:quotes|quotation marks)'], ["'", "'", 'シングルクォート|シングルクォーテーション', 'single quotes']];
  const signOf = (t, j) => { for (const s of SIGN) if (s[j] && new RegExp('^(?:' + s[j] + ')$', 'iu').test(t)) return { lit: s[0], k: klass([[s[0].codePointAt(0), s[0].codePointAt(0)]]), min: null, sign: true }; return null; };
  const pairOf = (t, j) => { for (const s of PAIR) if (s[j] && new RegExp('^(?:' + s[j] + ')$', 'iu').test(t)) return s; return null; };
  // (a sign is a text, and a class of one: for 「英数字とアンダーバー」)
  const litOf = (x) => (x && x.sign ? { lit: x.lit } : x);

  // the texts in quotes are put aside: \ue000 … one character each
  const QB = 0xe000;
  const holding = (text, re) => { const q = []; return { t: text.replace(re, (...m) => { const v = m.slice(1, -2).find((x) => x !== undefined); q.push(v.replace(/␣/g, ' ')); return String.fromCharCode(QB + q.length - 1); }), q }; };
  const back = (t, q, open, close) => t.replace(/[\ue000-\ue0ff]/g, (c) => open + q[c.charCodeAt(0) - QB] + close);

  // ------------------------------------------------------------ Japanese
  const JN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const kan = (t) => { const m = /^([二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(t); return m ? (m[1] ? JN[m[1]] : 1) * 10 + (m[2] ? JN[m[2]] : 0) : JN[t]; };
  const U = '(?:個|つ|こ|コ|文字|字|桁|けた|ケタ|回|度|本)', JCLASS = [['alnum', '(?:半角)?英数字?|(?:半角)?英数(?:文字)?|アルファベットと数字'], ['digit', '(?:半角(?:の)?)?(?:数字|番号|数)'], ['wide', '全角(?:の)?(?:数字|数)'], ['up', '(?:半角)?(?:英字の|英語の|アルファベットの)?(?:英)?大文字(?:の(?:英字|アルファベット|英文字))?|大文字英字'], ['low', '(?:半角)?(?:英字の|英語の|アルファベットの)?(?:英)?小文字(?:の(?:英字|アルファベット|英文字))?|小文字英字'], ['letter', '(?:半角)?(?:英字|英文字|アルファベット|ローマ字|英語の文字)'], ['half', '半角(?:の)?(?:カタカナ|カナ|ｶﾅ)'], ['kata', '(?:全角(?:の)?)?(?:カタカナ|片仮名|カナ)'], ['hira', 'ひらがな|平仮名'], ['kanji', '漢字'], ['ja', '日本語(?:の文字)?'], ['space', '空白(?:文字)?|スペース|空き'], ['sign', '(?:半角)?記号'], ['any', '(?:何でもよい|なんでもよい|任意の|好きな|どんな)?文字(?:なら何でも)?|何でも|なんでも']];
  const GENERIC = '文字列|文字の並び|文字|字|もの|物|やつ|言葉|ことば|ワード|テキスト|文章|文|所|ところ|部分|箇所|入力|値|データ|形|パターン|行|全部|全て|すべて|全体|パスワード|コード|名前|ID|ＩＤ|ユーザー名|ユーザーID|単語';
  const NAMEDJ = [['zip', '郵便番号|〒(?:番号)?'], ['phone', '(?:電話|携帯|携帯電話|スマホ|固定電話|FAX|ファックス)(?:の)?番号|電話'], ['mail', '(?:電子)?メール(?:の)?(?:アドレス)?|メアド|Eメール(?:アドレス)?|E-mail(?:アドレス)?|eメールアドレス'], ['date', '(?:年月日|日付|日にち)(?:の形)?'], ['time', '時刻|時間の表示|何時何分'], ['url', 'URL|(?:ホームページ|サイト|ウェブサイト|ウェブ|Web)(?:の)?(?:アドレス|URL)|リンク'], ['ip', 'IP ?アドレス'], ['money', '金額|値段|価格|料金'], ['code', '(?:商品|製品)(?:コード|番号)|品番']];
  const NUMJ = [['even', '偶数'], ['odd', '奇数'], ['int', '整数'], ['pos', '自然数|正の整数'], ['neg', '負の(?:整数|数)|マイナスの(?:整数|数)'], ['dec', '小数'], ['hex', '(?:16|十六)進数'], ['bin', '(?:2|二)進数']];
  const full = (re, t) => new RegExp('^(?:' + re + ')$', 'iu').exec(t);
  // (words that are kinds of things, not words to find as they are)
  const KINDJ = /(?:番号|数|数字|文字|名|名前|日|曜日|住所|アドレス|記号|単語|言葉|コード|式|もの|物|人|色|年齢|倍数|桁|形|以外|以上|以下|まで|だけ|ない|ある|する|いる|なる)$/u;
  const bareJ = (t) => len(t) <= 20 && /^[\p{L}\p{N}ー々_#@%¥$&*+=!?:;~〜.\-/]+$/u.test(t) && !KINDJ.test(t) && !(/[ぁ-ん]/.test(t) && /[^ぁ-ん]/u.test(t) && /[のをがはにへとで]/.test(t)) && !JCLASS.some(([, re]) => full(re, t)) ? { lit: t, bare: true } : null; // regex-ok: everyday words, no expression

  function japanese(text0, lang) {
    let { t, q } = holding(String(text0), /「([^」]+)」|『([^』]+)』|“([^”]+)”|"([^"]+)"|‘([^’]+)’|'([^']+)'/g);
    t = t.replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/　/g, ' ').replace(/[～~]/g, '〜').replace(/，/g, '、').replace(/．/g, '。');
    t = t.replace(/([一二三四五六七八九十]{1,3})(?=個|つ|こ|文字|字|桁|けた|回|年|月|日|から|以上)/g, (a, n) => (kan(n) !== undefined ? String(kan(n)) : a));
    // ("か" with a space on both sides, または: a choice for certain)
    t = t.replace(/\s*、?\s*(?:または|又は|もしくは|若しくは|あるいは|或いは|それとも)\s*、?\s*/g, '\uf8ff').replace(/(\S)\s+か\s+(?=\S)/g, '$1\uf8ff');
    t = t.trim().replace(/([^A-Za-z0-9])\s+|\s+(?=[^A-Za-z0-9\s])/g, '$1').replace(/。+$/, '');
    for (let more = true; more;) { const u = t.replace(/(?:を|が)?(?:探したい|探す|見つけたい|見つける|取り出したい|取り出す|抜き出したい|抜き出す|チェックしたい|チェックする|確かめたい|確かめる|調べたい|調べる|検索したい|検索する|入力させたい|ほしい|欲しい|に合う|に合わせたい|です|である)$/, ''); more = u !== t && u !== ''; if (more) t = u; }
    const show = (x) => back(x.replace(/\uf8ff/g, 'か'), q, '「', '」');
    const held = (x) => (x.length === 1 && x.charCodeAt(0) >= QB && x.charCodeAt(0) < QB + q.length ? { lit: q[x.charCodeAt(0) - QB] } : null);
    let lost = '', ways = null; // (the smallest part that was not understood; 「からすかかもめ」: the ways to read it)
    const miss = (x) => { if (x && (!lost || len(x) < len(lost)) && !full(GENERIC, x)) lost = x; return null; };

    // a count: [{ min, max, unit }, its length], or null
    const COUNT = [[new RegExp('^(?:少なくとも|最低|最少|最短)?(?:で)?(\\d{1,4})(' + U + ')?以上(?:の)?(\\d{1,4})' + U + '?(?:以下|以内|まで)', 'u'), (m) => [+m[1], +m[3], m[2]]], [new RegExp('^(\\d{1,4})' + U + '?(?:〜|から|-)(\\d{1,4})(' + U + ')(?:まで|以内|以下|の間)?', 'u'), (m) => [+m[1], +m[2], m[3]]], // num-ok: count
      [new RegExp('^(?:少なくとも|最低|最少|最短)?(?:でも)?(\\d{1,4})(' + U + ')以上', 'u'), (m) => [+m[1], INF, m[2]]], [new RegExp('^(?:少なくとも|最低|最少|最短)(?:でも)?(\\d{1,4})(' + U + ')', 'u'), (m) => [+m[1], INF, m[2]]], [new RegExp('^(\\d{1,4})(' + U + ')(?:以下|以内|まで)', 'u'), (m) => [1, +m[1], m[2]]], [new RegExp('^(?:最大|最高|最長|多くても)(?:で)?(\\d{1,4})(' + U + ')(?:まで)?', 'u'), (m) => [1, +m[1], m[2]]], // num-ok: count
      [new RegExp('^(\\d{1,4})(' + U + ')未満', 'u'), (m) => [1, +m[1] - 1, m[2]]], [new RegExp('^(?:ちょうど|ぴったり)?(\\d{1,4})(' + U + ')(?:ちょうど|ぴったり)?(?!目|以|未)', 'u'), (m) => [+m[1], +m[1], m[2]]], [/^(?:いくつでも|何個でも|何文字でも|1つ以上|いくつか)/u, () => [1, INF, '個']]]; // num-ok: count
    const count = (x) => { for (const [re, f] of COUNT) { const m = re.exec(x); if (m) { const [min, max, unit] = f(m); return max >= min && max > 0 ? [{ min, max, digits: /桁|けた|ケタ/.test(unit || ''), each: /個|つ|こ|コ|本/.test(unit || ''), turns: /回|度|本/.test(unit || '') }, m[0].length] : null; } } return null; };
    const KI = '(?:だけ|のみ)';
    // a class by its name, several joined by と・や (「英数字とアンダーバー」)
    const classOf = (x) => { const sg = signOf(x, 1); if (sg) return sg; const one = held(x); if (one && len(one.lit) === 1) return { lit: one.lit, k: klass([[one.lit.codePointAt(0), one.lit.codePointAt(0)]]), min: null, sign: true }; if (/^[^\p{L}\p{N}\s\ue000-\uf8ff]$/u.test(x)) return { lit: x, k: klass([[x.codePointAt(0), x.codePointAt(0)]]), min: null, sign: true }; for (const [k, re] of JCLASS) if (full(re, x)) return { k: K[k], min: null }; return null; }; // regex-ok: everyday words, no expression
    const classes = (x) => {
      const m = full('(.+?)(?:以外(?:の(?:文字|もの|物))?)', x);
      if (m) { const c = classes(m[1]); return c && !c.k.any && !c.k.not ? { k: klass([], [], { not: c.k, any: false }), min: null } : null; }
      const c0 = classOf(x); if (c0) return c0;
      const l = x.split(/と|や|・|\uf8ff|か(?!な|ナ|っ)/u).map((y) => classOf(y));
      return l.length > 1 && l.every((c) => c && !c.k.any) ? { k: join(l.map((c) => c.k)), min: null } : null;
    };
    // a class with its count, on either side; a number of a range; a name; a text
    function item(x0) {
      let x = x0;
      const h = held(x); if (h) return h;
      let m = full('(.+?)' + KI + '(?:の(?:' + GENERIC + '))?', x); if (m) { const c = classes(m[1]); if (c) return c.sign ? { k: c.k, min: null } : c; }
      const c0 = classes(x); if (c0) return c0;
      for (const [k, re] of NAMEDJ) if (full('(?:' + re + ')(?:の形)?', x)) return named(k, lang);
      for (const [k, re] of NUMJ) if (full('(?:' + re + ')', x)) return { segs: NUM[k]() };
      // a range of numbers
      if ((m = full('(\\d{1,5})(年|月|日|歳|点|番)?(?:から|〜|-|以上)(\\d{1,5})(年|月|日|歳|点|番)?(?:まで|以下)?(?:の間)?(?:の(?:数字|数|整数|年|月|日|番号|値|範囲|どれか))', x)) || (m = full('(\\d{1,5})(年|月|日)(?:から|〜|-)(\\d{1,5})(年|月|日)(?:まで)?', x))) return range(+m[1], +m[3]) || miss(x); // num-ok: count
      if ((m = full('(\\d{1,5})以下の(?:数字|数|整数)', x))) return range(0, +m[1]) || miss(x); // num-ok: count
      // file names
      if ((m = full('拡張子が(.+?)(?:の|である)?(?:ファイル(?:名|の名前)?)?', x)) || (m = full('(.+?)(?:の)?ファイル(?:名|の名前)?', x))) { const l = split(m[1]).map((y) => held(y) || (/^\.?[A-Za-z0-9]{1,8}$/.test(y) ? { lit: y } : null)); return l.every(Boolean) ? file(l.map((y) => y.lit.replace(/^\./, ''))) : miss(m[1]); }
      // the same again and again
      if ((m = new RegExp('^(?:同じ|おなじ)(.+?)が(.+?)(?:続く|つづく|続いた|並ぶ|並んだ|連続する|連続した|連続|続けて(?:出る|出てくる|ある))(?:' + GENERIC + ')?$', 'u').exec(x))) { const c = classOf(m[1]), n = count(m[2]); return c && !c.sign && n && n[1] === m[2].length && n[0].min >= 2 && (n[0].max === n[0].min || n[0].max === INF) ? same(c.k, n[0].min, n[0].max === INF) : miss(x); }
      if ((m = new RegExp('^(.+?)(?:が|を)(.+?)(?:続く|つづく|続いた|並ぶ|並んだ|連続する|連続した|連続|くり返す|繰り返す|くり返した|繰り返した)(?:' + GENERIC + ')?$', 'u').exec(x))) { const y = item(m[1]), n = count(m[2]); if (!y || !n || n[1] !== m[2].length) return miss(x); const c = n[0]; if (y.k && y.min === null && !y.sign) return { k: y.k, min: c.min, max: c.max, find: true }; const s = segsOf(litOf(y)); return { segs: [s.length === 1 && s[0].k === 'fixed' ? R.make('fixed', s[0].p, { min: c.min, max: c.max }) : group(s, { min: c.min, max: c.max })], find: true }; }
      // the count after: 「数字 3 個」, 「大文字と数字で 6 文字」; before: 「5 文字以上のひらがな」
      for (let i = 1; i < x.length; i++) {
        const n = count(x.slice(i)); if (!n || i + n[1] !== x.length) continue;
        const a = x.slice(0, i).replace(/(?:だけ|のみ)?(?:を|が|で|の)?$/u, ''), c = classes(a) || held(a); if (!c) continue;
        if (c.lit !== undefined && !c.sign || c.sign) return { segs: [R.make('fixed', { text: c.lit }, { min: n[0].min, max: n[0].max })] };
        return { k: c.k, min: n[0].min, max: n[0].max, each: n[0].each };
      }
      const n = count(x);
      if (n) {
        const r = x.slice(n[1]).replace(/^(?:の|で|、)/u, '');
        if (n[0].turns && !r) return miss(x);
        // (「10 桁の会員番号」, 「8 文字の商品コード」: the count says it all)
        if (!r || full(GENERIC, r) || /^[一-鿿ァ-ヶーA-Za-z]{1,10}(?:番号|コード|ID|名|パスワード)$/u.test(r) && !NAMEDJ.some(([, re]) => full(re, r))) return n[0].digits ? { k: K.digit, min: n[0].min, max: n[0].max } : { k: r === '単語' ? K.word : K.any, min: n[0].min, max: n[0].max, bareCount: !r };
        const c = item(r); if (c && c.k && c.min === null) return c.sign ? { segs: [R.make('fixed', { text: c.lit }, { min: n[0].min, max: n[0].max })] } : { k: c.k, min: n[0].min, max: n[0].max };
        if (c && c.segs && n[0].min === n[0].max && n[0].digits && (full('偶数', r) || full('奇数', r))) return { segs: (n[0].min > 1 ? [box(K.digit, n[0].min - 1, n[0].min - 1)] : []).concat([c.segs[1]]) };
        return miss(r);
      }
      // (a class before a word for anything: 「英数字のコード」)
      if ((m = full('(.+?)(?:だけ|のみ)?の(?:' + GENERIC + ')', x))) { const c = item(m[1]); if (c && !c.find) return c; }
      if (/^なくてもよい.|.(?:（なくてもよい）|\(なくてもよい\))$/u.test(x)) { const y = item(x.replace(/^なくてもよい|[（(]なくてもよい[）)]$/gu, '')); if (!y) return null; const l = [].concat(segsOf(litOf(y))); if (l.length > 1) return { segs: [group(l, { min: 0, max: 1 })] }; R.setMay(l, 0, true); return { segs: l }; }
      return miss(x);
    }
    // the parts of 「A か B か C」: a か that can be one between two words; null when two ways are as likely
    function split(x0) {
      const x = x0.replace(/か$/, '');
      if (/(?:^|か)(?:何|なに|なん|いつ|どこ|だれ|誰|どれ|いくつ|いくら|どう|どちら|どっち)か|かどうか|かも(?:しれ|知れ)|(?:静|確|僅|豊|温|暖|細|柔|遥|愚|鮮や|穏や|にぎや|しず|たし|わず|ゆた|なめら)か/u.test(x0)) return [x0];
      if (x.indexOf('\uf8ff') >= 0) return x.split('\uf8ff').filter((y) => y !== '');
      const at = [], hi = (c) => c !== undefined && /[ぁ-んー]/.test(c);
      for (let i = 1; i < x.length - 1; i++) if (x[i] === 'か' && !/[んっゃゅょぁぃぅぇぉー]/.test(x[i + 1]) && !/^(?:から|かっこ)/.test(x.slice(i))) at.push(i);
      if (!at.length) return [x];
      // (beside a letter that is not hiragana on both sides it is surely one)
      const sure = at.filter((i) => !hi(x[i - 1]) || !hi(x[i + 1])), may = at.filter((i) => sure.indexOf(i) < 0), ok = [];
      if (may.length > 10) return [x];
      for (let b = 0; b < 1 << may.length; b++) {
        const cut = sure.concat(may.filter((y, j) => b >> j & 1)).sort((a, c) => a - c), l = []; let p = 0;
        for (const i of cut) { l.push(x.slice(p, i)); p = i + 1; } l.push(x.slice(p));
        if (l.every((y) => y !== '' && !(y.length === 1 && hi(y)) && !hi(y.length === 1 ? y : '')) && cut.length) ok.push([cut, l]);
      }
      const best = ok.filter(([c]) => !ok.some(([d]) => d.length > c.length && c.every((i) => d.indexOf(i) >= 0)));
      if (best.length > 1) ways = best.slice(0, 3).map((b) => b[1]);
      return best.length === 1 ? best[0][1] : best.length ? null : [x];
    }
    const choice = (x, one) => {
      const l = split(x);
      if (!l || l.length < 2) return null;
      let r = l.map((y) => one(y));
      // (「3 個か 4 個の数字」, 「数字 3 個か 4 個」: the class said once)
      const k = r.find((y) => y && y.k && !y.bareCount && y.min !== null);
      r = r.map((y, j) => (y && y.bareCount && k ? { k: k.k, min: y.min, max: y.max } : y || (k && /^\d{1,3}$/.test(l[j]) ? { k: k.k, min: +l[j], max: +l[j] } : null))); // num-ok: count
      // (words as they are: only when all of them are)
      if (r.some((y) => !y)) { const w = l.map((y) => held(y) || litOf(signOf(y, 1)) || bareJ(y)); if (w.every(Boolean)) { lost = ''; return either(w); } return null; }
      if (r.some((y) => y.find)) return null;
      return either(r.every((y) => y.k && y.min === null) ? r : r.map(litOf));
    };
    // what a 「…で始まる」 is about: a text, a class, a name, one of several
    const thing = (x) => {
      const h = held(x); if (h) return h;
      const c = classes(x); if (c) return c.sign ? { lit: c.lit } : c;
      const keep = lost, y = /^\d+$/.test(x) ? { lit: x } : item(x); if (y && !y.find && !y.bareCount) return y;
      const z = choice(x, (w) => held(w) || litOf(item(w))); if (z) { lost = keep; return z; }
      const b = bareJ(x); if (b) { lost = keep; return b; }
      return miss(x);
    };
    const LINE = '(?:各)?行|1行', WHOLE = '文字列|文章|テキスト|文|全体', FIRST = '先頭|最初|はじめ|始め|初め|頭', LAST = '末尾|最後|終わり|おわり|おしり', THERE = '(?:に|の|で)?(?:すぐ)?(?:ある|来る|くる|ついている|付いている|付く|つく|続く|つづく|出てくる|書いてある|書かれた)?(?:の)?';
    // [name, what follows the thing]: a phrase about the head, before it
    const MODS = [['startsnot', /^(?:で|から)(?:は)?(?:始まら|はじまら)(?:ない|ず(?:に)?|なくて)(?:、|で)?/u], ['starts', /^(?:で|から)(?:始ま|はじま)(?:り|って(?:いる|いて)?|る)(?:、|かつ)?/u], ['endsnot', /^で(?:は)?(?:終わら|おわら)(?:ない|ず(?:に)?|なくて)(?:、|で)?/u], ['ends', /^で(?:終わ|おわ)(?:り|って(?:いる|いて)?|る)(?:、|かつ)?/u],
      ['hasnot', /^(?:(?:を|が|も|は)(?:1つも|一切|全く|まったく)?(?:含まない|含まず(?:に)?|含んでいない|含まなくて|ふくまない|入らない|入っていない|入れない|使わない|使っていない|ない|無い)|(?:の|が)(?:ない|無い|入っていない)|(?:なし|抜き)(?:の|で)?)(?:、|で)?/u], ['has', /^(?:を|が|も)?(?:(\d{1,2})(?:個|つ|文字|字)以上)?(?:両方(?:とも)?|どちらも|どれも|全部|すべて|全て)?(?:を)?(?:必ず|かならず)?(?:含み|含んで(?:いる|いて)?|含んだ|含む|ふくむ|含まれる|含まれている|入った|入っている|入る|入り|を使った)(?:、|かつ)?/u],
      ['after', new RegExp('^(?:の(?:すぐ|直)?(?:後ろ|後|あと|うしろ|次|右)' + THERE + '|(?:の)?直後' + THERE + '|に続く)', 'u')], ['before', new RegExp('^(?:の(?:すぐ)?(?:前|まえ|手前|左)' + THERE + '|(?:の)?直前' + THERE + ')', 'u')]];
    // a phrase: what is said of it, one after another, then the head
    function clause(x0) {
      const mods = [], start = lost;
      let x = x0.replace(/^(?:全体で|全部で|合計で?|合わせて)/u, ''), head = null, cnt = null, m;
      for (let turn = 0; turn < 8; turn++) {
        if (!x || full(GENERIC, x)) break;
        // where
        if ((m = new RegExp('^(?:(?:' + LINE + ')の?(?:' + FIRST + ')|行頭)' + THERE, 'u').exec(x)) && x.length > m[0].length) { mods.push({ m: 'lstart' }); x = x.slice(m[0].length); continue; }
        if ((m = new RegExp('^(?:(?:' + LINE + ')の?(?:' + LAST + ')|行末)' + THERE, 'u').exec(x)) && x.length > m[0].length) { mods.push({ m: 'lend' }); x = x.slice(m[0].length); continue; }
        if ((m = new RegExp('^(?:(?:' + WHOLE + ')の?)?(?:' + FIRST + ')(?:に|の)(?:ある|来る|くる)?(?:の)?', 'u').exec(x)) && x.length > m[0].length) { mods.push({ m: 'start' }); x = x.slice(m[0].length); continue; }
        if ((m = new RegExp('^(?:(?:' + WHOLE + ')の?)?(?:' + LAST + ')(?:に|の)(?:ある|来る|くる)?(?:の)?', 'u').exec(x)) && x.length > m[0].length) { mods.push({ m: 'end' }); x = x.slice(m[0].length); continue; }
        // 「最初が大文字で、残りが小文字」
        if (mods.length && (m = /^(?:残り|あと|それ以降|その後|ほか|他)(?:の文字)?(?:が|は)(?:全部|すべて|全て)?(.+?)$/u.exec(x))) { x = m[1]; continue; }
        // 「先頭が大文字の英字」, 「末尾が「.txt」」
        if ((m = new RegExp('^(' + FIRST + '|' + LAST + '|1文字目)(?:の文字|の1文字)?(?:が|は)(.+?)(?:の|で(?:ある)?、?|$)(?!' + U + ')', 'u').exec(x))) { const y = thing(m[2]); if (!y) return null; mods.push({ m: full(LAST, m[1]) ? 'ends' : 'starts', x: y }); x = x.slice(m[0].length); continue; }
        // 「前に「-」がない数字」
        if ((m = /^(?:すぐ|直)?(前|後ろ|後|うしろ|あと)に(.+?)が(ある|ない|無い|付く|つく|付いている|ついている|付いていない|ついていない|続く|続かない|来る|来ない)/u.exec(x))) { const y = thing(m[2]); if (!y) return null; mods.push({ m: (/ない|無い/.test(m[3]) ? 'not' : '') + (m[1] === '前' ? 'after' : 'before'), x: y }); x = x.slice(m[0].length); continue; }
        // between two
        if ((m = /^(.+?)と(.+?)(?:の間|で囲まれた|に囲まれた|で挟まれた|に挟まれた|で囲んだ)(?:に|の)?(?:ある|挟まれた|はさまれた)?(?:の)?/u.exec(x))) { const a = thing(m[1]), b = thing(m[2]); if (!a || !b || a.lit === undefined || b.lit === undefined) return miss(m[0]); mods.push({ m: 'between', a: a.lit, b: b.lit }); x = x.slice(m[0].length); continue; }
        if ((m = /^(.+?)(?:の中身|の中|の内側|で囲まれた|に囲まれた|で囲んだ)(?:に|の)?(?:ある|入っている|書かれた)?(?:の)?/u.exec(x)) && pairOf(m[1], 2)) { const a = pairOf(m[1], 2); mods.push({ m: 'between', a: a[0], b: a[1] }); x = x.slice(m[0].length); continue; }
        // starts, ends, has, after, before: the nearest word of these, when what is before it is a thing
        let hit = null;
        for (let i = 1; i < x.length && !hit; i++) for (const [k, re] of MODS) { const r = re.exec(x.slice(i)); if (r) { hit = [k, i, r]; break; } }
        if (hit) {
          const [k, i, r] = hit, w = x.slice(0, i), all = k === 'has' || k === 'hasnot' ? w.split(/と|や|、/u) : [w], n = k === 'has' && r[1] ? +r[1] : 1; // num-ok: count
          // (「英字 2 文字の後に数字 4 桁」: one after another)
          if ((k === 'after' || k === 'before') && /に$/.test(r[0]) && x.length > i + r[0].length) { const a = clause(w), b = a && clause(x.slice(i + r[0].length)); if (!a || !b || a.find || b.find) return null; return { segs: k === 'after' ? a.segs.concat(b.segs) : b.segs.concat(a.segs) }; }
          const l = all.map((y) => thing(y)); if (l.some((y) => !y)) return null;
          // (「数字を 2 個含む」: two in all, or two together? 「英数字 8 文字以上、記号を含む」: the first is no part of what it has)
          if (/^has/.test(k) && l.some((y) => y.each || l.length > 1 && y.min !== null && y.min !== undefined)) return miss(w);
          for (const y of l) mods.push({ m: k, x: y, n });
          x = x.slice(i + r[0].length); continue;
        }
        // a count, then more: 「8 文字以上で」
        const n = count(x);
        if (n && /^(?:の|で|、|かつ)/.test(x.slice(n[1])) && !cnt) { const r = x.slice(n[1]).replace(/^(?:の|で|、|かつ)+/u, ''); if (r && !full(GENERIC, r)) { const y = item(x); if (y) break; cnt = n[0]; x = r; continue; } }
        // 「英数字だけで」
        if ((m = new RegExp('^(.+?)' + KI + '(?:の|で|、|を使った|からなる|でできた)', 'u').exec(x))) { const c = classes(m[1]); if (c && !head) { head = { k: c.k, min: null }; x = x.slice(m[0].length); continue; } }
        break;
      }
      lost = start;
      if (x && !full(GENERIC, x)) {
        const y = item(x) || choice(x, (w) => { const c = clause(w); return c && !c.find ? (c.raw || { segs: c.segs }) : null; });
        if (!y) return null;
        if (head && !(y.k && y.k.any)) return miss(x);
        head = head ? { k: head.k, min: y.min, max: y.max } : litOf(y);
      } else if (x && full('単語', x) && !head) head = { k: K.word, min: null };
      if (!head && !mods.length && !cnt) return miss(x0);
      if (cnt) { if (head && (!head.k || head.min !== null)) return miss(x0); head = { k: head ? head.k : cnt.digits ? K.digit : K.any, min: cnt.min, max: cnt.max }; }
      lost = start;
      return done(head, mods, x0);
    }
    const done = (head, mods, x0) => {
      if (!mods.length) { const segs = head.segs || segsOf(head); return segs.some((s) => !s) ? miss(x0) : { segs, find: !!head.find, raw: head, head }; }
      const h = head && head.lit !== undefined ? { segs: [fx(head.lit)] } : head && head.words ? { segs: segsOf(head) } : head, r = build(h, mods);
      return r ? Object.assign(r, { mods, head }) : miss(x0);
    };
    return phrases(t, /、|。|(?:、)?(?:次に|その次に|その後に?|そのあとに?|続けて|最後に)(?:、)?/u, clause, done, (x) => choice(x.replace(/、?\uf8ff、?/g, '\uf8ff'), (w) => { const c = clause(w); return c && !c.find ? (c.raw || { segs: c.segs }) : null; }), () => lost, () => { lost = ''; }, show, () => ways);
  }

  // one phrase after another; or conditions on one whole, said one after another (「8 文字以上、数字を含む」)
  function phrases(t, cut, clause, done, choice, lostOf, clear, show, waysOf) {
    if (!t.trim()) return { none: true };
    const all = clause(t);
    if (all) return fin(all);
    clear();
    const ch = choice(t); if (ch) return fin({ segs: segsOf(ch) });
    clear();
    const l = [], re = new RegExp(cut.source, 'giu'); let p = 0, m;
    while ((m = re.exec(t))) { if (m[0] === '') { re.lastIndex++; continue; } l.push([t.slice(p, m.index), m.index + m[0].length]); p = m.index + m[0].length; }
    l.push([t.slice(p), t.length]);
    const list = l.filter((x) => x[0].trim() !== ''), out = [];
    const got = list.map(([x]) => { clear(); const r = clause(x.trim()); return r ? r : { lost: lostOf() || x.trim(), x: x.trim() }; });
    // (all of them said of one whole: conditions, and one head or count at most)
    const ok = got.every((g) => !g.lost), loose = (g) => g.mods && (!g.head || g.head.k && g.head.k.any), heads = got.filter((g) => !loose(g));
    if (ok && got.length > 1 && got.some(loose) && (heads.length === 0 || heads.length === 1 && heads[0].head)) {
      const sized = got.filter((g) => loose(g) && g.head && g.head.min !== null && g.head.min !== undefined), h = heads.length ? heads[0].head : sized.length ? sized[0].head : null;
      if (sized.length + (heads.length && h.min !== null && h.min !== undefined ? 1 : 0) <= 1) { const r = done(heads.length && sized.length && h.k ? { k: h.k, min: sized[0].head.min, max: sized[0].head.max } : h, [].concat(...got.map((g) => g.mods || [])), t); if (r) return fin(r); }
      return { part: show(t), segs: [], rest: '', near: nearOf(t) };
    }
    // (「英数字、8 文字以上」: how many of them; 「ひらがな、カタカナ」: mixed, or in this order?)
    const plain = (g) => !g.lost && !g.mods && g.head && g.head.k && !g.head.k.any && !g.head.k.not && g.head.min === null, front = got.length > 1 && got.slice(1).every(plain), size = got[front ? 0 : got.length - 1], sized1 = !size.lost && !size.mods && size.head && size.head.k && size.head.k.any && size.head.min !== null;
    if (got.length > 1 && (got.every(plain) || sized1 && (front || got.slice(0, -1).every(plain)))) { // ("3 to 16 characters, letters, digits and underscores": the count in front of them too)
      const l = sized1 ? front ? got.slice(1) : got.slice(0, -1) : got, k = join(l.map((g) => g.head.k));
      if (sized1) return { segs: [box(k, size.head.min, size.head.max)], find: false };
      return { part: show(t), segs: [], rest: '', two: true, near: [{ mix: true, segs: [box(k, 1, INF)] }, { mix: false, segs: [].concat(...l.map((g) => g.segs)) }] };
    }
    for (let j = 0; j < got.length; j++) {
      const g = got[j];
      // (a word beside another part: with a space between, or not?)
      if (got.length > 1 && !g.lost && g.head && g.head.k === K.word) g.lost = list[j][0].trim();
      if (g.lost || g.find && got.length > 1 || loose(g) && got.length > 1) { const w = g.lost || list[j][0].trim(); return { part: show(w), segs: out, rest: show(t.slice(list[j][1])), near: (waysOf && waysOf() || []).map((l) => ({ words: l })).concat(nearOf(w)) }; }
      out.push(...g.segs);
    }
    return { segs: out };
  }
  // the words of a password's conditions as the panel of them (a count, and digits, letters, signs that must be in it)
  function fin(r) {
    const M = r.mods || [], h = r.head;
    if (M.length && h && h.k && h.k.any && !h.not && h.min && M.every((m) => m.m === 'has' && m.n === 1 && m.x.k && m.x.min === null && [K.digit, K.up, K.low, K.sign].indexOf(m.x.k) >= 0)) { const c = { min: h.min, max: h.max }; for (const m of M) c[m.x.k === K.digit ? 'd' : m.x.k === K.up ? 'u' : m.x.k === K.low ? 'l' : 's'] = true; return { cond: c }; }
    return { segs: r.segs, find: !!r.find };
  }
  // kinds near to what was not understood
  function nearOf(w) {
    const l = [];
    if (/パスワード|password/i.test(w)) l.push('pass', 'alnum'); else if (/偶|奇|倍数|even|odd|multiple/i.test(w)) l.push('range', 'even', 'digit');
    else if (/日$|日付|曜|誕生|月|週|date|day|month|birth/i.test(w)) l.push('date', 'digit');
    else if (/番号|コード|number|code|\bID\b/i.test(w)) l.push('digit', 'alnum');
    else if (/数|歳|円|点|以上|以下|number|amount|age/i.test(w)) l.push('range', 'digit');
    else if (/名|人|住所|会社|地|国|語|言葉|name|word|city|country|address/i.test(w)) l.push(/[ぁ-ん一-鿿]/.test(w) ? 'ja' : 'letter', 'any');
    else if (/記号|マーク|sign|symbol|mark/i.test(w)) l.push('sign', 'any'); else l.push('any');
    if (len(w) <= 20) l.push('text');
    return l;
  }
  // the boxes of a kind chosen in place of what was not understood
  R.nearSegs = (k, w) => (k.segs ? copy(k.segs) : k === 'pass' ? R.read(R.condSrc({ d: true, l: true, u: true, min: 8, max: INF })).segs : k.words ? [R.make('words', { list: k.words })] : k === 'range' ? [R.make('range', { lo: 1, hi: 100, zero: 'no' })] : k === 'even' ? NUM.even() : k === 'date' ? R.read(R.sample('date', R.lang || 'en')[0]).segs : k === 'text' ? [fx(w.replace(/^[「“"]|[」”"]$/g, ''))] : [box(K[k], 1, INF)]);
  // ((SCREENS 06) what was asked for and cannot be made here: a multiple of n, a prime number, …; has(x): whether the number x is one)
  const ASKED = [[/(\d{1,4})\s*(?:で|に)\s*割り?切れる|(\d{1,4})\s*の\s*倍数|(?:multiples? of|divisible by)\s*(\d{1,4})/i, (m) => { const n = +(m[1] || m[2] || m[3]); return (x) => n > 0 && x % n === 0; }], // num-ok: count
    [/素数|prime/i, () => (x) => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }]];
  R.askedNumber = (w) => { const t = String(w).normalize('NFKC'); for (const [re, f] of ASKED) { const m = re.exec(t); if (m) return f(m); } return null; };
  // a string that what is offered instead takes and what was asked for does not (null: it means the same, or it cannot be said)
  R.nearToo = function (k, w) {
    if (typeof k !== 'string' || k === 'text') return null;
    const f = R.tester(R.write({ lead: '', trail: '', segs: R.nearSegs(k, w) })), has = R.askedNumber(w);
    if (!f) return null;
    if (has) { for (let x = 4; x < 200; x++) if (!has(x) && f(String(x))) return String(x); return f('a') ? 'a' : f('あ') ? 'あ' : null; }
    return /^(?:date|pass|even)$/.test(k) ? null : R.egs(R.nearSegs(k, w), 1)[0] || null; // regex-ok: the names of what is offered
  };


  // ------------------------------------------------------------ English
  const EN = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, sixteen: 16, twenty: 20, a: 1, an: 1, single: 1 };
  const NE = '(\\d{1,4}|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|sixteen|twenty)', nE = (t) => (EN[t.toLowerCase()] !== undefined ? EN[t.toLowerCase()] : +t); // num-ok: count
  const CH = '(?:characters?|chars?|letters?)', CLASSE = [['alnum', 'alphanumerics?(?: characters?)?|alpha-?numeric characters?'], ['up', '(?:capitals?|uppercase|upper-case|upper case|big)(?: ' + CH + ')?'], ['low', '(?:lowercase|lower-case|lower case|small)(?: ' + CH + ')?'], ['digit', '(?:numeric )?digits?|numerals?|numbers?|numeric characters?'], ['letter', '(?:english |latin |alphabetic(?:al)? )?letters?|alphabetic(?:al)? characters?'], ['half', 'half-?width katakana(?: characters?)?'], ['hira', 'hiragana(?: ' + CH + ')?'], ['kata', '(?:full-?width )?katakana(?: ' + CH + ')?'], ['kanji', 'kanji(?: characters?)?|chinese characters?'], ['ja', 'japanese(?: characters?| letters?)?'], ['space', '(?:white ?)?spaces?|blanks?(?: spaces?)?|whitespace(?: characters?)?'], ['sign', 'symbols?|signs?|punctuation(?: marks?| characters?)?|special characters?'], ['any', 'characters?|chars?|anything|any characters?']];
  const GENE = '(?:some |any |all |the |a |an )?(?:text|strings?|words?|anything|something|everything|characters?|one|ones|lines?|password|passwords|code|codes|name|names|user ?names?|ids?|part|parts|things?|values?|it|places?|data|input)';
  const NAMEE = [['zip', '(?:zip|postal|post)[ -]?codes?'], ['phone', '(?:(?:tele|cell|mobile )?phone|telephone|fax)(?: ?numbers?)?'], ['mail', 'e-?mails?(?: address(?:es)?)?|mail address(?:es)?'], ['date', '(?:calendar )?dates?'], ['time', 'times?(?: of (?:the )?day)?|clock times?'], ['url', 'urls?|(?:web|internet|site|website|web ?page) (?:address(?:es)?|links?)|(?:web ?)?links?'], ['ip', 'ip(?: |-)?(?:v4 )?(?:address(?:es)?|numbers?)'], ['money', 'prices?|amounts?(?: of money)?|money|dollar amounts?|costs?'], ['code', 'product (?:codes?|numbers?)']];
  const NUME = [['even', 'even (?:numbers?|integers?)'], ['odd', 'odd (?:numbers?|integers?)'], ['int', '(?:whole numbers?|integers?)'], ['pos', '(?:positive (?:whole )?(?:numbers?|integers?)|natural numbers?)'], ['neg', 'negative (?:whole )?(?:numbers?|integers?)'], ['dec', 'decimals?(?: numbers?)?|decimal fractions?|numbers? with a decimal point'], ['hex', '(?:hex|hexadecimal)(?: (?:numbers?|digits?|strings?))?'], ['bin', 'binary(?: (?:numbers?|digits?|strings?))?']];
  const KINDE = /\b(?:numbers?|digits?|letters?|characters?|words?|names?|address(?:es)?|dates?|days?|times?|codes?|signs?|symbols?|spaces?|texts?|strings?|lines?|kinds?|things?|multiples?|ids?|colou?rs?|the|of|in|on|at|with|without|like|that|which|is|are|be|to|from|for|my|your|by|not|no|only|optional|between|before|after)\b/i;
  const bareE = (t) => len(t) <= 30 && /^[\p{L}\p{N}_.#@%$&+\-/]+(?: [\p{L}\p{N}_.#@%$&+\-/]+){0,2}$/u.test(t) && (!KINDE.test(t) || /^(?:no|not)$/i.test(t)) ? { lit: t, bare: true } : null; // regex-ok: everyday words, no expression

  function english(text0, lang) {
    let { t, q } = holding(String(text0), /“([^”]+)”|"([^"]+)"|‘([^’]+)’|(?<![A-Za-z])'([^']+)'(?![A-Za-z])|「([^」]+)」/g); // regex-ok: what is in quotes
    t = t.replace(/’/g, "'").replace(/[–—~〜]/g, '-').replace(/\s+/g, ' ').trim().replace(/[.!?]$/, '').trim();
    t = t.replace(/^(?:(?:please |i want(?: to)? |i need |i'd like |find |match |matches |search(?: for)? |look(?:ing)? for |get |extract |check(?: for)? |it |must be |should be |must |should )+)/i, '').replace(/^(?:be|is|are) /i, '');
    const show = (x) => back(x, q, '“', '”'), held = (x) => (x.length === 1 && x.charCodeAt(0) >= QB && x.charCodeAt(0) < QB + q.length ? { lit: q[x.charCodeAt(0) - QB] } : null);
    let lost = '';
    const miss = (x) => { if (x && (!lost || len(x) < len(lost)) && !full(GENE, x)) lost = x; return null; };
    const art = (x) => x.replace(/^(?:an?|the|some|any|all|each|every|only|just) (?=\S)/i, '').trim(), ONE = /^(?:an?|one|a single|single) /i;
    // a count before: [{ min, max }, the rest], or null
    const COUNT = [[new RegExp('^(?:from |between )?' + NE + ' ?(?:to|and|-|or) ?' + NE + '[- ]', 'i'), (m) => [nE(m[1]), nE(m[2])]], [new RegExp('^(?:at least|a minimum of|minimum(?: of)?|no fewer than|no less than) ' + NE + ' ', 'i'), (m) => [nE(m[1]), INF]], [new RegExp('^' + NE + '(?:\\+| or more| and more| or over) ', 'i'), (m) => [nE(m[1]), INF]], [new RegExp('^(?:more than|over) ' + NE + ' ', 'i'), (m) => [nE(m[1]) + 1, INF]],
      [new RegExp('^(?:up to|at most|a maximum of|maximum(?: of)?|no more than|not more than) ' + NE + ' ', 'i'), (m) => [1, nE(m[1])]], [new RegExp('^(?:fewer than|less than|under) ' + NE + ' ', 'i'), (m) => [1, nE(m[1]) - 1]], [new RegExp('^(?:exactly |just |only |any |a |an )?' + NE + '[- ]', 'i'), (m) => [nE(m[1]), nE(m[1])]], [/^(?:any number of|one or more|several|multiple|many|a few) /i, () => [1, INF]], [/^(?:any|some) (?=\S+s\b)/i, () => [1, INF]], [/^(?:an?|a single|single) /i, () => [1, 1, true]]];
    const count = (x) => { for (const [re, f] of COUNT) { const m = re.exec(x); if (m) { const [min, max, a] = f(m); return max >= min && max > 0 ? [{ min, max, a }, x.slice(m[0].length).replace(/^of (?:the )?/i, '')] : null; } } return null; };
    const classOf = (x0) => { const x = art(x0), h = held(x); if (h && len(h.lit) === 1) return { lit: h.lit, k: klass([[h.lit.codePointAt(0), h.lit.codePointAt(0)]]), min: null, sign: true }; const sg = signOf(x, 2); if (sg) return sg; if (/^[^\p{L}\p{N}\s\ue000-\uf8ff]$/u.test(x)) return { lit: x, k: klass([[x.codePointAt(0), x.codePointAt(0)]]), min: null, sign: true }; for (const [k, re] of CLASSE) if (full(re, x)) return { k: K[k], min: null, plural: /s$|kana$|kanji$|space$|punctuation$|japanese$|anything$/i.test(x), name: x }; return null; }; // regex-ok: everyday words, no expression
    const LIST = /\s*,\s*(?:and|or)\s+|\s*,\s*|\s+(?:and\/or|and|or|plus)\s+/i;
    const classes = (x0) => {
      const x = x0.trim(), m = /^(?:anything|any characters?|characters?|everything|all characters?) (?:but|except(?: for)?|other than|that (?:is|are) not|not) (.+)$/i.exec(x);
      if (m) { const c = classes(m[1]); return c && !c.k.any && !c.k.not ? { k: klass([], [], { not: c.k }), min: null, plural: true } : null; }
      const n = /^non-?(digit|letter|space)s?$/i.exec(x); if (n) return { k: klass([], [], { not: K[n[1].toLowerCase()] }), min: null, plural: true };
      const c0 = classOf(x); if (c0) return c0;
      if (/(?:^|,|\s)(?:and|plus)\s/i.test(x) && /^(?:an?|one|single) |(?:and|plus|,) (?:an?|one|a single) /i.test(x)) return null;
      const l = x.split(LIST).map((y) => classOf(y));
      return l.length > 1 && l.every((c) => c && !c.k.any) ? { k: join(l.map((c) => c.k)), min: null, plural: l.some((c) => c.plural) } : null;
    };
    const WITHIN = /^(.+?) (?:with|having|whose|that has|that have) (?:the |an? )?(?:file )?extensions? (?:is |of )?(.+)$/i;
    function item(x0) {
      const x = x0.trim(), y0 = art(x), h = held(x); if (h) return h;
      let m;
      if ((m = /^(?:zero or more) (.+)$/i.exec(x))) { const c = classes(m[1]); if (c && !c.sign) return { k: c.k, min: 0, max: INF }; }
      if ((m = /^(?:words?|codes?|numbers?|strings?|names?|texts?|passwords?) of (.+ (?:letters?|digits?|characters?)(?: or more)?)$/i.exec(y0))) return item(m[1]);
      // ((a) class: "a digit" one, "digits" one or more)
      const c0 = classes(x); if (c0) return c0.sign ? c0 : ONE.test(x) || !c0.plural && !/^(?:any|only|all|just) /i.test(x) && c0.name ? { k: c0.k, min: 1, max: 1, soft: true } : { k: c0.k, min: null };
      for (const [k, re] of NAMEE) if (full(re, y0)) return named(k, lang);
      for (const [k, re] of NUME) if (full(re, y0)) return { segs: NUM[k]() };
      if ((m = /^(?:numbers?|whole numbers?|integers?|years?|months?|days?|ages?|values?) (?:from |between |in the range )?(\d{1,5}) ?(?:to|and|through|-) ?(\d{1,5})$/i.exec(y0))) return range(+m[1], +m[2]) || miss(x); // num-ok: count
      if ((m = /^(\d{1,5}) ?(?:to|through|-) ?(\d{1,5})$/i.exec(y0))) return range(+m[1], +m[2]) || miss(x); // num-ok: count
      if ((m = /^(?:the )?same (.+?) (?:repeated )?(.+?) times(?: (?:in a row|in succession|or more|running))*$/i.exec(x)) || (m = /^(?:the )?same (.+?) (twice)(?: in a row)?$/i.exec(x))) { const c = classOf(m[1]), more = /or more/i.test(x), n = /^twice$/i.test(m[2]) ? 2 : new RegExp('^' + NE + '(?: or more)?$', 'i').test(m[2]) ? nE(m[2].split(' ')[0]) : null; return c && !c.sign && n >= 2 ? same(c.k, n, more) : miss(x); }
      if ((m = new RegExp('^' + NE + '(?: or more)? of the same (.+?)(?: in a row)?$', 'i').exec(x))) { const c = classOf(m[2]), n = nE(m[1]); return c && !c.sign && n >= 2 ? same(c.k, n, /or more/i.test(x)) : miss(x); }
      if ((m = /^(.+?),? (?:repeated )?(?:(\S+)(?: to (\S+))? times|(twice))(?: in a row)?$/i.exec(x)) && (m[4] || new RegExp('^' + NE + '$', 'i').test(m[2]))) { const a = item(m[1]), lo = m[4] ? 2 : nE(m[2]), hi = m[3] ? nE(m[3]) : lo; if (!a || !(hi >= lo) || lo < 1) return miss(x); const s = segsOf(litOf(a), 1); return { segs: [s.length === 1 && s[0].k === 'fixed' ? R.make('fixed', s[0].p, { min: lo, max: hi }) : group(s, { min: lo, max: hi })] }; }
      // files
      if ((m = /^files?(?: ?names?)? (?:ending (?:in|with)|that ends? (?:in|with)) (.+)$/i.exec(y0)) || (m = /^files?(?: ?names?)? (?:with|having|whose) (?:the |an? )?(?:file )?extensions? (?:is |of )?(.+)$/i.exec(y0)) || (m = /^(.+?) files?(?: ?names?)?$/i.exec(y0))) { const l = m[1].split(LIST).map((z) => held(art(z)) || (/^\.?[A-Za-z0-9]{1,8}$/.test(art(z)) ? { lit: art(z) } : null)); return l.every(Boolean) ? file(l.map((z) => z.lit.replace(/^\./, ''))) : miss(m[1]); }
      // a count: "3 to 16 letters or digits", "a 4-digit number", "8 characters or more"
      if (/ only$/i.test(x)) return item(x.replace(/ only$/i, ''));
      if ((m = /^(?:from |between )(\d{1,5}) (?:to|and) (\d{1,5})$/i.exec(x))) return range(+m[1], +m[2]) || miss(x); // num-ok: count
      const more = / or (?:more|longer)$/i.test(x), n = count(more ? x.replace(/ or (?:more|longer)$/i, '') + ' ' : x);
      if (n && !(more && n[0].max === INF)) {
        const o = n[0], r = n[1].trim().replace(/ long$/i, ''); if (more) o.max = INF;
        const g = /^(digit|letter|character)s?[- ](?:long )?(?:[a-z]+ ){0,2}(?:numbers?|codes?|words?|strings?|passwords?|names?|ids?|pins?|text)$/i.exec(r);
        if (g) return { k: { digit: K.digit, letter: K.letter, character: K.any }[g[1].toLowerCase()], min: o.min, max: o.max };
        const c = classes(r);
        if (c) return c.sign ? { segs: [R.make('fixed', { text: c.lit }, { min: o.min, max: o.max })] } : { k: c.k, min: o.min, max: o.max };
        if (held(r)) return { segs: [R.make('fixed', { text: held(r).lit }, { min: o.min, max: o.max })] };
        if (o.a) { const y = item(r); if (y) return y; }
        return miss(r);
      }
      if ((m = /^(?:optional(?:ly)?,?) (.+)$/i.exec(y0)) || (m = /^(.+?) \((?:optional|may be missing)\)$/i.exec(x)) || (m = /^(.+?),? if any$/i.exec(x))) { const y = item(m[1]); if (!y) return null; const l = [].concat(segsOf(litOf(y), 1)); if (l.length > 1) return { segs: [group(l, { min: 0, max: 1 })] }; R.setMay(l, 0, true); return { segs: l }; }
      if (/^words?$/i.test(y0)) return { k: K.word, min: null };
      return miss(y0);
    }
    // "A, B or C"
    const choice = (x0, one) => {
      const x = x0.replace(/^either /i, '');
      if (!/(?:^| |,)or /i.test(x)) return null;
      // ("letters or digits, at least 6 characters": what is after the last comma is no choice)
      if (x.lastIndexOf(',') >= 0 && !/(?:^|\s)or\s/i.test(x.slice(x.lastIndexOf(',') + 1))) return null;
      const l = x.split(/\s*,\s*or\s+|\s*,\s*|\s+or\s+/i).filter(Boolean);
      if (l.length < 2) return null;
      let r = l.map((y) => one(y));
      const k = r.find((y) => y && y.k && y.min !== null);
      r = r.map((y, j) => y || (k && new RegExp('^' + NE + '$', 'i').test(l[j]) ? { k: k.k, min: nE(l[j]), max: nE(l[j]) } : null));
      if (r.some((y) => !y)) { const w = l.map((y) => held(art(y)) || litOf(signOf(art(y), 2)) || bareE(y)); if (w.every(Boolean)) { lost = ''; return either(w); } return null; }
      if (r.some((y) => y.find)) return null;
      return either(r.every((y) => y.k && y.min === null) ? r : r.map(litOf));
    };
    const thing = (x0) => {
      const x = x0.trim().replace(/^(?:at least )(?=an? |one )/i, '').replace(/^(?:with )/i, ''), h = held(art(x)); if (h) return h;
      // ("after the word total", "the letter x": the word itself)
      const own = /^(?:the )?(?:word|text|string|letter|character) ([^\s\ue000-\uf8ff]+)$/i.exec(x); if (own && !KINDE.test(own[1])) return { lit: own[1] };
      const c = classes(x); if (c) return c.sign ? { lit: c.lit } : { k: c.k, min: null };
      if (/^\d+$/.test(x)) return { lit: x };
      const keep = lost, y = item(x); if (y && !y.find) return y.soft ? { k: y.k, min: null } : y;
      const z = choice(x, (w) => held(art(w)) || litOf(item(w))); if (z) { lost = keep; return z; }
      if (/^(?:an?|the|any|some|each|every) /i.test(x)) return miss(x); // ("starts with a vowel": a kind that is not known here, not the text "a vowel")
      const b = bareE(x) || (/^[^\s]+$/.test(x) && !KINDE.test(x) ? { lit: x } : null); if (b) { lost = keep; return b; }
      return miss(x);
    };
    const AND = '(?:,? ?(?:and |but |that |which |who |it |also |must |should |can |may )*)', NOT = "(?:do not|does not|don't|doesn't|did not|cannot|can't|not|never|are not|is not)";
    const MODS = [['startsnot', NOT + ' (?:start|begin|starting|beginning|started) (?:with|by|from)'], ['endsnot', NOT + ' (?:end|ending|ended) (?:with|in|by)'], ['starts', '(?:start|begin|starts|begins|starting|beginning) (?:with|by|from)'], ['ends', '(?:end|ends|ending) (?:with|in|by)'],
      ['hasnot', "(?:(?:" + NOT + " (?:contain|contains|containing|include|includes|including|have|has|having|use|using)|without|with no|has no|have no|having no|contains no|contain no|containing no|excluding|no(?! (?:more|less|fewer|longer|shorter)))(?: any)?|not(?= [\ue000-\ue0ff]))"], ['has', '(?:contains?|containing|includes?|including|with|has|have|having)'],
      ['notafter', '(?:' + NOT + ' (?:right |just |directly |immediately )?(?:after|preceded by))'], ['notbefore', '(?:' + NOT + ' (?:right |just |directly |immediately )?(?:before|followed by))'], ['after', '(?:(?:coming |comes? |right |just |directly |immediately |found )*after|preceded by|following)'], ['before', '(?:(?:coming |comes? |right |just |directly |immediately |found )*before)'],
      ['in', '(?:inside|within|enclosed (?:in|by)|surrounded by|in(?= (?:\\(|round|square|curly|angle|paren|bracket|brace|quot|double|single|\\[|\\{|<)))'], ['between', 'between(?! (?:\\d|one|two|three|four|five|six|seven|eight|nine|ten)\\b)'], ['at', '(?:at|on|in) the(?= (?:very )?(?:start|beginning|end|front|head)\\b)']];
    const SPLIT = new RegExp('(^|[\\s,])' + AND + '(?:' + MODS.map(([, re]) => '(' + re + ')').join('|') + ')(?= )', 'gi');
    function clause(x0) {
      const x = x0.trim(), hits = []; let m;
      if ((m = /^(.+),\s*([^,]+?)(?: long| in length| in all| in total)?$/i.exec(x))) { const c = classes(m[1]), n = c && !c.k.any && !c.k.not && item(m[2]); if (n && n.k && n.k.any && n.min !== null && n.max !== n.min - 1 && !n.soft) { lost = ''; return done({ k: c.k, min: n.min, max: n.max }, [], x0); } lost = ''; }
      SPLIT.lastIndex = 0;
      while ((m = SPLIT.exec(x))) { const j = m.slice(2).findIndex((y) => y !== undefined); hits.push([MODS[j][0], m.index, m.index + m[0].length]); }
      // (the file names first: "a file name ending in .jpg"; "a number with a decimal point")
      if (hits.length) { const y = hits.length === 1 && /\bfiles?\b|decimal point/i.test(x) ? item(x) : null; lost = ''; if (y) return done(y, [], x0); }
      if (!hits.length && / and (?=(?:an?|one|two|three|four|five|six|seven|eight|nine|ten|\d+) )/i.test(x) && !/^(?:from|between) /i.test(x)) { const l = x.split(/ and (?=(?:an?|one|two|three|four|five|six|seven|eight|nine|ten|\d+) )/i).map((w) => item(w)); lost = ''; if (l.every((y) => y && !y.find && y.k !== K.word)) return { segs: [].concat(...l.map((y) => segsOf(y.soft && /\bnumbers?$/i.test(x) && y === l[l.length - 1] ? { k: y.k, min: null } : litOf(y)))), find: false }; }
      if (!hits.length) { const y = item(x) || choice(x, (w) => { const c = clause(w); return c && !c.find ? c.raw || { segs: c.segs } : null; }); return y ? done(litOf(y), [], x0) : null; }
      // (the first words that say more: what is before them is the head; the rest, each up to the next)
      const mods = [], h0 = x.slice(0, hits[0][1]).trim().replace(/,$/, ''); let head = null, size = null;
      for (let j = 0; j < hits.length; j++) {
        const [k, , e] = hits[j], a = x.slice(e, j + 1 < hits.length ? hits[j + 1][1] : x.length).trim().replace(/^,|,$/g, '').replace(/ (?:and|but|that|which)$/i, '');
        if (!a) return miss(x0);
        if (k === 'at') { const y = /^(?:very )?(start|beginning|front|head|end)(?: of (?:a |an |the |each |every |any )?(lines?|rows?|text|strings?|file|document|whole))?$/i.exec(a); if (!y) return miss(a); mods.push({ m: (/^lines?$|^rows?$/i.test(y[2] || '') ? 'l' : '') + (/^end$/i.test(y[1]) ? 'end' : 'start') }); continue; }
        if (k === 'in') { const y = pairOf(art(a).replace(/^a pair of /i, ''), 3); if (!y) return miss(a); mods.push({ m: 'between', a: y[0], b: y[1] }); continue; }
        if (k === 'between') { const y = pairOf(art(a), 3); if (y) { mods.push({ m: 'between', a: y[0], b: y[1] }); continue; } const z = a.split(/ and /i).map((w) => thing(w)); if (z.length !== 2 || z.some((w) => !w || w.lit === undefined)) return miss(a); mods.push({ m: 'between', a: z[0].lit, b: z[1].lit }); continue; }
        if (k === 'has' || k === 'hasnot') {
          // (each of several: "a digit and a capital letter", "at least 2 digits")
          if (k === 'has') { const y = item(a); if (y && y.k && y.k.any && y.min !== null && !y.soft && !size) { size = y; continue; } lost = ''; }
          const whole = k === 'hasnot' ? classes(a) : null;
          if (/\boptional|\bmaybe|\bpossibly/i.test(a)) return miss(a);
          const l = whole ? [a] : a.split(k === 'hasnot' ? /\s*,\s*(?:and |or )?|\s+(?:and|or|nor)\s+/i : /\s*,\s*(?:and )?|\s+and\s+/i);
          for (const w of l) { const n = /^(?:at least )(\S+) (.+)$/i.exec(w), c = n && new RegExp('^' + NE + '$', 'i').test(n[1]) ? nE(n[1]) : 1, y = thing(n && c > 1 ? n[2] : w); if (!y) return null; if (k === 'has' && /^(?:exactly |only )?(?:\d+|two|three|four|five|six|seven|eight|nine|ten) /i.test(w)) return miss(w); mods.push({ m: k, x: whole ? (whole.sign ? { lit: whole.lit } : { k: whole.k, min: null }) : y, n: c }); }
          continue;
        }
        const y = thing(a); if (!y) return null; mods.push({ m: k, x: y });
      }
      if (h0 && !full(GENE, h0)) {
        const y = item(h0) || choice(h0, (w) => litOf(item(w))); if (!y || y.find) return y ? miss(h0) : null;
        head = y.soft && !ONE.test(h0) ? { k: y.k, min: null } : litOf(y);
        // ("a number that …", "a letter after …": a number of any length)
        if (y.soft && /\bnumbers?$/i.test(h0)) head = { k: y.k, min: null };
      } else if (/(?<!pass)words?$/i.test(h0)) head = { k: K.word, min: null };
      if (size) { if (head && (!head.k || head.min !== null)) return miss(x0); head = { k: head ? head.k : K.any, min: size.min, max: size.max }; }
      return done(head, mods, x0);
    }
    const done = (head, mods, x0) => {
      if (!mods.length) { const h = head.soft && /\bnumbers?$/i.test(x0) ? { k: head.k, min: null } : head, segs = h.segs || segsOf(h); return segs.some((s) => !s) ? miss(x0) : { segs, find: !!h.find, raw: h, head: h }; }
      const h = head && head.lit !== undefined ? { segs: [fx(head.lit)] } : head && head.words ? { segs: segsOf(head) } : head, r = build(h, mods);
      return r ? Object.assign(r, { mods, head }) : miss(x0);
    };
    void WITHIN;
    return phrases(t, /\s*,?\s*(?:\band )?(?:followed by|and then|then|and after that|next)\s+|\s*,\s*(?:and\s+)?|\s*;\s*/i, clause, done, (x) => choice(x, (w) => { const c = clause(w); return c && !c.find ? c.raw || { segs: c.segs } : null; }), () => lost, () => { lost = ''; }, show);
  }

  // lang: that of the screen (the forms with a name are those of the place)
  R.fromWords = function (text, lang) {
    const r = R.strictWords(text), ok = r.part === undefined;
    if (r.cond || r.none || ok && !r.bare) return r;
    const ja = /[ぁ-んァ-ヶ一-鿿]/.test(String(text).replace(/“[^”]*”|"[^"]*"|「[^」]*」/g, '')) || lang === 'ja' && /[ぁ-んァ-ヶ一-鿿]/.test(text), L = lang || (ja ? 'ja' : 'en'), n = ja ? japanese(text, L) : english(text, L);
    return n.part === undefined || n.two || !ok ? n : r;
  };
})();
