'use strict';
/* QCalc 2.6.0 (D-261) — a regular expression made from examples and answers in plain words: what needs no screen (after it-rxb.js). A first
 * example becomes boxes (a run of digits, of letters, the signs between); each further example widens the boxes it needs; strings that match
 * and may not be meant are asked about, and a "no" gives changes that are checked: every good example still matches and no bad one does. */
(function () {
  const C = window.QIT._.conv, R = window.QIT._.rxb;
  const len = (t) => Array.from(t).length;
  const howOf = (t) => (/[A-Z]/.test(t) ? (/[a-z]/.test(t) ? 'both' : 'up') : 'low');
  const KIND = { h: 'hira', k: 'kata', j: 'kanji' };

  // the boxes of one example: digits and letters by their number, all the rest as it is
  R.fromOne = function (line) {
    const out = [];
    let text = '', cur = null;
    const flush = () => { if (text) out.push(R.make('fixed', { text })); text = ''; if (cur) { const n = len(cur.t); out.push(cur.k === 'd' ? R.make('digit', {}, { min: n, max: n }) : R.make('letter', { how: howOf(cur.t) }, { min: n, max: n })); } cur = null; };
    for (const c of Array.from(line)) {
      const k0 = R.kindOf(c), k = k0 === 'd' ? 'd' : k0 === 'U' || k0 === 'L' ? 'a' : null;
      if (cur && cur.k === k) { cur.t += c; continue; }
      if (k) { flush(); cur = { k, t: c }; } else { if (cur) flush(); text += c; }
    }
    flush();
    return out;
  };

  // letters and digits mixed (A1B2C3): one box of both instead of many; null when they are not
  R.mixed = function (line) {
    let any = false;
    const out = [];
    for (const t of line.split(/([0-9A-Za-z]+)/)) {
      if (!t) continue;
      if (/^[0-9A-Za-z]+$/.test(t) && (t.match(/[0-9]+|[A-Za-z]+/g) || []).length > 2) { any = true; out.push(R.make('alnum', { how: howOf(t.replace(/[0-9]/g, '')) }, { min: len(t), max: len(t) })); } else out.push(...R.fromOne(t));
    }
    return any ? out : null;
  };

  // a box that may be missing as a whole: (?: … )? around it is not a box of its own
  R.core = (s) => (s.k === 'group' && s.open === '(?:' && s.q.min === 0 && s.q.max === 1 && s.inner.length === 1 && !(s.inner[0].q.min === 1 && s.inner[0].q.max === 1) ? { s: s.inner[0], may: true, out: s } : { s, may: s.q.min === 0 && s.q.max === 1, out: s });
  // whether a box may be missing, set: the count stays ("2 to 4, or none")
  R.setMay = function (list, i, may) {
    const c = R.core(list[i]), s = c.s;
    if (c.out !== s) { if (!may) { s.id = c.out.id; list[i] = s; } return; }
    if (c.may === may) return;
    if (!may) R.change(s, { q: { min: 1, max: 1 } });
    else if (s.q.min === 1 && s.q.max === 1) R.change(s, { q: { min: 0, max: 1 } });
    else { const g = R.make('group', { inner: [s] }, { min: 0, max: 1 }); g.id = s.id; s.id += 0.25; list[i] = g; }
  };

  const BT = window.QIT._.rxbt;
  // (what the automaton cannot hold: by the matcher that goes back, with its limit)
// R.search: looked for in a text (set by the screen), else the whole text has this form
  R.search = false;
  const testOf = (text) => {
    let M = null, find = R.search;
    try { const t = C.rxParse(text); if (t.js || t.own) { const B = BT.compile(t, { js: !t.own }); return (x) => { try { return BT.matches(B, x, !find, 1, 100000).list.length > 0; } catch (e) { if (e.steps) return false; throw e; } }; } M = C.pikeCompile(t); } catch (e) { return null; }
    return (x) => C.rxMatches(M, x, !find, 1).list.length > 0;
  };
  const whole = (text) => { const k = R.search; R.search = false; const f = testOf(text); R.search = k; return f; };
  R.tester = testOf; R.testWhole = whole;
  const plainRaw = (s) => R.takesNothing(s);
  // (where a group is used again by its number no bracket may be put in between: the parts of the tree, each a group after those written)
  function piecesAs(segs, line) {
    try {
      const m = R.read(R.joinSegs(segs)), t = m.tree, G = t.groups || 0, at = [];
      if (m.segs.length !== segs.length) return null;
      let a = null, k = G;
      for (const s of m.segs) { const n = s.nodes && s.nodes.length > 1 ? s.nodes.reduce((x, y) => ({ t: 'cat', a: x, b: y })) : s.node; if (!n) { at.push(0); continue; } const g = { t: 'grp', cap: ++k, a: n }; at.push(R.takesNothing(s) ? 0 : k); a = a ? { t: 'cat', a, b: g } : g; }
      const r = BT.matches(BT.compile(Object.assign({}, a, { anchS: t.anchS, anchE: t.anchE, groups: k })), line, true, 1, 100000);
      if (!r.list.length) return null;
      const c = r.list[0].caps;
      return at.map((n) => (n ? (c[2 * n] < 0 ? '' : String.fromCodePoint(...r.cps.slice(c[2 * n], c[2 * n + 1]))) : null));
    } catch (e) { return null; }
  }
  // what each box takes of a string: a list of texts (null for a part that takes nothing of its own), or null when the string does not match
  R.pieces = function (segs, line) {
    let again = false; R.each(segs, (s) => { if (/^(?:call|cond|define)$/.test(s.k) || s.open === '(?|') again = true; }); // regex-ok: the kinds of boxes
    if (again) return piecesAs(segs, line);
    let src = '', g = 1;
    const at = [], num = {};
    // (the numbers of the groups with a bracket put around each box)
    { let k = 1; for (const s of segs) { if (plainRaw(s)) { let j = 0; R.capIds(s).forEach((id) => { num[id] = k + j++; }); k += j; continue; } k++; if (s.k === 'bref') continue; R.capIds(s).forEach((id) => { num[id] = k++; }); } }
    for (const s of segs) { if (plainRaw(s)) { src += R.segSrc(s, false); at.push(0); g += R.capCount(s); } else if (s.k === 'bref') { src += '(' + (s.p.name ? s.base : '\\' + num[s.p.key]) + ')' + s.q.src; at.push(g); g++; } else { src += '(' + R.segSrc(s, true) + ')'; at.push(g); g += 1 + R.capCount(s); } }
    let t; try { t = C.rxParse(src); } catch (e) { return null; }
    let r;
    if (t.js) { try { r = BT.matches(BT.compile(t, { js: !t.own }), line, true, 1, 100000); } catch (e) { return null; } } else r = C.rxMatches(C.pikeCompile(t), line, true, 1);
    if (!r.list.length) return null;
    const c = r.list[0].caps;
    return at.map((n) => (n ? (c[2 * n] < 0 ? '' : String.fromCodePoint(...r.cps.slice(c[2 * n], c[2 * n + 1]))) : null));
  };

  // ------------------------------------------------------------ one more example
  // { segs, changed: [ids] } widened so that it matches, or null: its form is another
  R.widen = function (segs, line) {
    const top = segs.length === 1 && segs[0].k === 'or' && !segs[0].q.src;
    if (top) {
      let best = null;
      const o = segs[0];
      o.alts.forEach((l, j) => { const w = widenList(l, line); if (w && (!best || w.changed.length < best.w.changed.length)) best = { j, w }; });
      if (!best) return null;
      const c = Object.assign({}, o, { alts: o.alts.map((l, j) => (j === best.j ? best.w.segs : l)) });
      return { segs: [c], changed: best.w.changed };
    }
    return widenList(segs, line);
  };
  // letters that were the same in every one of two examples or more: always these, as a first guess; { segs, id, text, other (an example with
  // other letters there) } or null. not: the boxes already asked about
  R.steady = function (segs, lines, not) {
    if (lines.length < 2 || segs.length === 1 && segs[0].k === 'or' && !segs[0].q.src) return null;
    const got = lines.map((x) => R.pieces(segs, x));
    if (got.some((x) => !x)) return null;
    for (let i = 0; i < segs.length; i++) {
      const c = R.core(segs[i]), t = got[0][i];
      if (c.out !== c.s || c.s.k !== 'letter' || c.may || len(t) < 2 || not.indexOf(segs[i].id) >= 0 || !got.every((x) => x[i] === t)) continue;
      const l = segs.slice(), low = t === t.toLowerCase(), z = (/^[xyz]+$/i.test(t) ? 'abc' : 'xyz').repeat(len(t)).slice(0, len(t)), up = t === t.toUpperCase() ? z.toUpperCase() : low ? z : z[0].toUpperCase() + z.slice(1);
      l[i] = Object.assign(R.make('fixed', { text: t }), { id: segs[i].id });
      return { segs: l, id: segs[i].id, text: t, other: got[0].slice(0, i).join('') + up + got[0].slice(i + 1).join(''), was: segs[i] };
    }
    return null;
  };
  function widenList(segs0, line) {
    const segs = R.clone({ lead: '', trail: '', segs: segs0 }).segs, ch = Array.from(line), changed = [];
    let p = 0;
    const run = (ok) => { let e = p; while (e < ch.length && ok(R.kindOf(ch[e]), ch[e])) e++; return ch.slice(p, e).join(''); };
    const letter = (k) => k === 'U' || k === 'L';
    const mark = (s) => { if (changed.indexOf(s.id) < 0) changed.push(s.id); };
    const count = (s, c, t) => { const n = len(t); if (n < s.q.min || n > s.q.max) { R.change(s, { q: { min: Math.min(n, s.q.min), max: Math.max(n, s.q.max) } }); mark(c.out); } p += n; return true; };
    const swap = (i, c, n) => { n.id = c.s.id; if (c.out === c.s) segs[i] = n; else c.out.inner[0] = n; mark(c.out); };
    const step = (i) => {
      const c = R.core(segs[i]), s = c.s;
      switch (s.k) {
        case 'fixed': {
          const t = s.p.text;
          if (s.q.min === 1 && s.q.max === 1 || c.may) {
            // (INV and INVX: no INV with an X after it, when no letter may follow)
            const nx = segs[i + 1] && R.core(segs[i + 1]).s, longer = Array.from(t).every((y) => letter(R.kindOf(y))) && letter(R.kindOf(ch[p + len(t)] || '')) && !(nx && /^(?:letter|alnum|any|oneof|words|or|group|set|notof)$/.test(nx.k)); // regex-ok: the kinds of boxes
            if (!longer && ch.slice(p, p + len(t)).join('') === t) { p += len(t); return true; }
            const k = Array.from(t).map(R.kindOf), x = ch[p];
            if (x === undefined) return false;
            // (a sign: this or that sign; a text of letters, of digits, of kanji: the kind)
            if (k.length === 1 && !k[0] && !R.kindOf(x)) { swap(i, c, R.make('oneof', { chars: R.toField([[t.codePointAt(0), t.codePointAt(0)], [x.codePointAt(0), x.codePointAt(0)]]) || t + x }, c.may ? { min: 0, max: 1 } : {})); p++; return true; }
            const same = (f) => k.every(f);
            if (same(letter)) { const r = run(letter); if (r) { swap(i, c, R.make('letter', { how: howOf(t + r) }, { min: Math.min(len(t), len(r)), max: Math.max(len(t), len(r)) })); p += len(r); return true; } }
            if (same((y) => y === 'd')) { const r = run((y) => y === 'd'); if (r) { swap(i, c, R.make('digit', {}, { min: Math.min(len(t), len(r)), max: Math.max(len(t), len(r)) })); p += len(r); return true; } }
            if (same((y) => KIND[y])) { const r = run((y) => KIND[y]); if (r) { const ks = Array.from(t + r).map((y) => KIND[R.kindOf(y)]); swap(i, c, R.make('ja', { kinds: ['hira', 'kata', 'kanji'].filter((y) => ks.indexOf(y) >= 0) }, { min: Math.min(len(t), len(r)), max: Math.max(len(t), len(r)) })); p += len(r); return true; } }
          }
          return false;
        }
        case 'digit': { const t = run((k) => k === 'd'); return t ? count(s, c, t) : false; }
        case 'letter': { const t = run(letter); if (!t) return false; const h = howOf(t); if (s.p.how !== 'both' && h !== s.p.how) { R.change(s, { p: { how: 'both' } }); mark(c.out); } return count(s, c, t); }
        case 'alnum': { const t = run((k) => k === 'd' || letter(k)); if (!t) return false; const l = t.replace(/[0-9]/g, ''); if (l && s.p.how !== 'both' && howOf(l) !== s.p.how) { R.change(s, { p: { how: 'both' } }); mark(c.out); } return count(s, c, t); }
        case 'ja': { const t = run((k) => KIND[k]); if (!t) return false; const ks = Array.from(t).map((y) => KIND[R.kindOf(y)]).concat(s.p.kinds), kinds = ['hira', 'kata', 'kanji'].filter((y) => ks.indexOf(y) >= 0); if (kinds.length !== s.p.kinds.length) { R.change(s, { p: { kinds } }); mark(c.out); } return count(s, c, t); }
        case 'range': {
          const t = run((k) => k === 'd');
          if (!t || len(t) > 5 || s.q.src && !c.may) return false;
          const f = whole(R.segSrc(R.make('range', s.p)));
          if (!f(t)) {
            const v = +t, w = String(Math.max(s.p.hi, v)).length; // num-ok: count
            R.change(s, { p: { lo: Math.min(s.p.lo, v), hi: Math.max(s.p.hi, v), zero: s.p.zero === 'no' && t.length > String(v).length || s.p.zero === 'pad' && t.length < w ? 'opt' : s.p.zero } });
            if (!whole(R.segSrc(R.make('range', s.p)))(t)) return false;
            mark(c.out);
          }
          p += len(t); return true;
        }
        case 'words': {
          const l = s.p.list.slice().sort((a, b) => b.length - a.length), hit = l.find((w) => w && ch.slice(p, p + len(w)).join('') === w), k = R.kindOf(ch[p] || '-');
          const t = k ? run((y) => (k === 'd' ? y === 'd' : letter(k) ? letter(y) : KIND[y])) : '';
          if (hit && (!t || hit.length >= t.length || !(i === segs.length - 1))) { p += len(hit); return true; }
          if (!t || s.q.src && !c.may) return false;
          R.change(s, { p: { list: s.p.list.concat(t) } }); mark(c.out); p += len(t); return true;
        }
        case 'oneof': if (s.q.min === 1 && s.q.max === 1 || c.may) {
          const f = R.fromField(s.p.chars), x = (ch[p] || '').codePointAt(0);
          if (x === undefined) return false;
          if (f.some(([a, b]) => x >= a && x <= b)) { p++; return true; }
          const n = R.kindOf(ch[p]) ? null : R.toField(f.concat([[x, x]]));
          if (!n) return false;
          R.change(s, { p: { chars: n } }); mark(c.out); p++; return true;
        }
      }
      return null; // (the others: as they are)
    };
    for (let i = 0; i < segs.length; i++) {
      const at = p, c = R.core(segs[i]), n0 = changed.length;
      let r = step(i);
      if (r === null) {
        if (plainRaw(segs[i])) continue;
        const f = whole(R.segSrc(segs[i], true));
        if (!f) return null;
        let e = ch.length; while (e >= p && !f(ch.slice(p, e).join(''))) e--;
        if (e < p) return null;
        p = e; r = true;
      }
      // (missing here, where it may be; else a sign that this example does not have is not guessed)
      if (!r) { if (!c.may || changed.length > n0) return null; p = at; }
    }
    if (p !== ch.length) return null;
    const f = testOf(R.joinSegs(segs));
    return f && f(line) ? { segs, changed } : null;
  }
  // another form beside those there are
  R.addForm = function (segs, line) {
    const add = R.fromOne(line);
    if (segs.length === 1 && segs[0].k === 'or' && !segs[0].q.src && segs[0].open !== '(') { const o = segs[0]; return [Object.assign({}, o, { alts: o.alts.concat([add]) })]; }
    if (!segs.length) return add;
    return [R.make('or', { alts: [segs, add] }, {}, '(?:')];
  };

  // ------------------------------------------------------------ strings that match and may not be meant
  const boxes = (segs) => (segs.length === 1 && segs[0].k === 'or' && !segs[0].q.src ? segs[0].alts : [segs]);
  R.formsOf = boxes;
  // [{ t, id }] to ask about: they match, and are no example yet
  R.doubts = function (segs, good, seen) {
    const text = R.joinSegs(segs), ok = testOf(text), out = [];
    if (!ok) return out;
    const put = (t, id) => { if (t && seen.indexOf(t) < 0 && !out.some((x) => x.t === t) && ok(t)) out.push({ t, id }); };
    for (const l of boxes(segs)) {
      const ex = good.map((g) => R.pieces(l, g)).filter(Boolean), base = ex[ex.length - 1] || (l.every((s) => R.some(s) !== null) ? l.map((s) => R.some(s)) : null);
      if (!base) continue;
      const at = (i, t) => base.slice(0, i).concat(t, base.slice(i + 1)).join('');
      l.forEach((s0, i) => {
        const s = R.core(s0).s, all = ex.map((e) => e[i]).filter(Boolean), b = base[i] || '';
        if (s.k === 'digit' && b) {
          if (all.length && all.every((x) => x[0] === '0') && s.q.max > 1) put(at(i, '3' + b.slice(1)), s0.id);
          if (b.length <= 2 || b.length === 3 && s.q.min < 3) put(at(i, '9'.repeat(b.length)), s0.id);
          if (s.q.max !== Infinity && s.q.max <= 3 && s.q.max > b.length) put(at(i, '9'.repeat(s.q.max)), s0.id);
        }
        if (s.k === 'letter' && b && b.length <= 4 && all.every((x) => x === b)) put(at(i, (s.p.how === 'low' ? 'xyzw' : 'XYZW').slice(0, b.length)), s0.id);
        if (s.k === 'letter' && s.p.how === 'both' && b && all.every((x) => x === x.toUpperCase() || x === x.toLowerCase()) && b !== b.toUpperCase()) put(at(i, b.toUpperCase()), s0.id);
        if ((s.k === 'digit' || s.k === 'letter' || s.k === 'alnum') && s.q.min !== s.q.max && s.q.max !== Infinity) { let u = ''; for (let j = 0; j < s.q.max; j++) u += R.unit(s, j); if (s.q.max > b.length) put(at(i, all.length && all.every((x) => x[0] === '0') && s.k === 'digit' ? '0' + u.slice(1) : u), s0.id); }
      });
    }
    return out;
  };
  const RANGES = [[1, 12], [0, 23], [1, 31], [0, 59], [1, 100], [0, 255]];
  // the changes that keep out bad strings and keep every good one: [{ how, c, seg, id, segs }]: the box, what it becomes, the whole
  R.remedies = function (segs, id, good, bad) {
    const out = [];
    const tryIt = (f, info) => {
      const m = R.clone({ lead: '', trail: '', segs }), hit = R.find(m.segs, info.id);
      if (!hit) return;
      f(hit);
      const c = R.check(m), ok = c.text === undefined ? null : testOf(c.text);
      if (ok && good.every(ok) && !bad.some(ok) && !out.some((o) => o.text === c.text)) out.push(Object.assign({ text: c.text, segs: m.segs }, info));
    };
    for (const l of boxes(segs)) {
      const ex = good.map((g) => R.pieces(l, g)).filter(Boolean);
      l.forEach((s0, i) => {
        if (id !== null && s0.id !== id) return;
        const c = R.core(s0), s = c.s, all = ex.map((e) => e[i]).filter(Boolean), uniq = Array.from(new Set(all));
        if (!all.length) return;
        const put = (h, n) => { n.id = s.id; if (c.out === s) h.list[h.i] = n; else h.s.inner[0] = n; };
        const q = c.may && c.out === s ? { min: 0, max: 1 } : {};
        if (s.k === 'digit') {
          const first = all[0][0];
          const begin = () => { if (all.every((x) => x[0] === first) && s.q.max > 1 && !c.may) tryIt((h) => { const r = R.make('digit', {}, { min: Math.max(0, s.q.min - 1), max: s.q.max === Infinity ? Infinity : s.q.max - 1 }), f = R.make('fixed', { text: first }); f.id = s.id; h.list.splice(h.i, 1, f, r); }, { id: s0.id, how: 'first', c: first }); };
          // (a 0 at the start says most; another digit there, less than a range)
          if (first === '0') begin();
          const v = all.map(Number); // num-ok: count
          for (const [lo, hi] of RANGES) { const w = String(hi).length; if (v.every((x) => x >= lo && x <= hi)) for (const zero of all.every((x) => x.length === w) && (all.some((x) => x[0] === '0') || s.q.min === w) ? ['pad'] : all.some((x) => x.length > 1 && x[0] === '0') ? ['opt'] : ['no']) { const n = R.make('range', { lo, hi, zero }, q); tryIt((h) => put(h, R.make('range', { lo, hi, zero }, q)), { id: s0.id, how: 'to', seg: n }); } }
          if (first !== '0') begin();
        }
        if ((s.k === 'digit' || s.k === 'letter' || s.k === 'alnum' || s.k === 'ja') && s.q.min !== undefined) {
          const ls = all.map(len), a = Math.min(...ls), b = Math.max(...ls);
          if (a !== s.q.min || b !== s.q.max) { const n = R.make(s.k, s.p, { min: a, max: b }); tryIt((h) => put(h, R.make(s.k, Object.assign({}, s.p), { min: a, max: b })), { id: s0.id, how: 'to', seg: n }); }
        }
        if (s.k === 'letter' && s.p.how === 'both') for (const how of ['up', 'low']) tryIt((h) => put(h, R.make('letter', { how }, s.q)), { id: s0.id, how: 'to', seg: R.make('letter', { how }, s.q) });
        if (!/^(?:fixed|raw|bref|place|look|flags|note|date|or|group|atom)$/.test(s.k)) {
          if (uniq.length === 1) tryIt((h) => put(h, R.make('fixed', { text: uniq[0] }, q)), { id: s0.id, how: 'always', c: uniq[0] });
          else if (uniq.length <= 6 && s.k !== 'words') tryIt((h) => put(h, R.make('words', { list: uniq }, q)), { id: s0.id, how: 'to', seg: R.make('words', { list: uniq }) });
        }
      });
    }
    return out.slice(0, 4);
  };
  // a few other texts that a box takes, not those there are
  R.others = function (s0, seen) {
    const c = R.core(s0), s = c.s, out = [];
    const put = (t) => { if (t && seen.indexOf(t) < 0 && out.indexOf(t) < 0) out.push(t); };
    const f = whole(R.segSrc(s, true));
    if (!f) return out;
    if (s.k === 'range') { const w = String(s.p.hi).length, z = (v) => (s.p.zero === 'pad' ? String(v).padStart(w, '0') : String(v)); for (const v of [s.p.lo, s.p.hi, Math.floor((s.p.lo + s.p.hi) / 2), s.p.lo + 1]) put(z(v)); } else if (s.k === 'words' || s.k === 'fixed') (s.p.list || []).forEach(put);
    else {
      const most = s.q.max === Infinity ? Math.max(4, s.q.min + 3) : s.q.max;
      for (const [n, o] of [[s.q.min || 1, 5], [most, 8], [Math.floor((Math.max(1, s.q.min) + most) / 2), 3], [most, 2], [s.q.min || 1, 0], [most, 6]]) { let t = ''; if (n > 40) continue; for (let j = 0; j < n; j++) { const u = s.k === 'oneof' && R.fromField(s.p.chars).length <= 12 ? String.fromCodePoint(R.fromField(s.p.chars)[(j + o) % R.fromField(s.p.chars).length][0]) : R.unit(s, j + o); if (u === null) return out; t += u; } put(t); }
    }
    return out.filter(f).slice(0, 3);
  };

  // ------------------------------------------------------------ conditions on a whole text (a password)
  const HAS = [['d', '(?=.*\\d)'], ['l', '(?=.*[a-z])'], ['u', '(?=.*[A-Z])'], ['s', '(?=.*[!-/:-@\\[-`{-~])']];
  R.condSrc = (c) => HAS.filter(([k]) => c[k]).map((x) => x[1]).join('') + (c.ascii ? '[!-~]' : '.') + R.qSrc({ min: c.min, max: c.max });
  R.condOf = function (text) {
    const c = { ascii: /\[!-~\]/.test(text) }, m = /(?:\.|\[!-~\])\{(\d{1,3})(,?)(\d{0,3})\}$/.exec(text);
    if (!m) return null;
    c.min = +m[1]; c.max = m[2] ? (m[3] ? +m[3] : Infinity) : c.min; // num-ok: count
    for (const [k, s] of HAS) c[k] = text.indexOf(s) >= 0;
    return (c.d || c.l || c.u || c.s) && R.condSrc(c) === text ? c : null;
  };

  // ------------------------------------------------------------ conditions in words (D-262)
  // Each gives the parts anew, with the condition; t: a text as typed. far: anything, new lines too, as many as wanted
  const fx = (t) => R.make('fixed', { text: t });
  const far = () => R.make('set', { chars: '', cls: ['\\s', '\\S'], neg: false }, { min: 0, max: Infinity });
  const look = (behind, neg, inner) => R.make('look', { behind, neg, inner });
  const front = (segs) => { let i = 0; while (i < segs.length && (segs[i].k === 'flags' || segs[i].k === 'place' || segs[i].k === 'look')) i++; return i; };
  // (branches at the top get a bracket, or the condition would be of one of them alone)
  const one = (segs) => (segs.length === 1 && segs[0].k === 'or' && !segs[0].open ? [Object.assign({}, segs[0], { open: '(?:' })] : segs.slice());
  R.cond = {
    before: (segs, t, neg) => [look(true, !!neg, [fx(t)])].concat(one(segs)),
    after: (segs, t, neg) => one(segs).concat([look(false, !!neg, [fx(t)])]),
    has: (segs, t, neg) => { const l = one(segs); l.splice(front(l), 0, look(false, !!neg, [far(), fx(t)])); return l; },
    starts: (segs, t) => { const l = one(segs); l.splice(front(l), 0, look(false, true, [fx(t)])); return l; },
    ends: (segs, t) => one(segs).concat([look(true, true, [fx(t)])]),
    // the same again after the box id: (box)(sep)\1
    // (last: at the end of all, as the quotation marks around a text)
    again: (segs, id, sep, last) => {
      const l = one(segs), i = l.findIndex((s) => s.id === id);
      if (i < 0) return null;
      let g = l[i];
      if (!R.isCap(g.open)) { if (g.k === 'group' && g.open === '(?:' && !g.q.src) { g = Object.assign({}, g, { open: '(' }); } else { const b = R.make('group', { inner: [g] }, {}, '('); g = b; } l[i] = g; }
      l.splice(last ? l.length : i + 1, 0, ...(sep ? [fx(sep)] : []), R.make('bref', { key: String(g.id), g: 0, name: '' }));
      return l;
    },
    // from a to the next b, with neither inside: [^b]* for one sign, else each place is asked whether b begins there
    between: (a, b, inside) => {
      const n = len(b), mid = n === 1 && !/[↵⇥]/.test(b) ? R.make('notof', { chars: b }, { min: 0, max: Infinity }) : R.make('group', { inner: [look(false, true, [fx(b)]), R.make('set', { chars: '', cls: ['\\s', '\\S'], neg: false })] }, { min: 0, max: Infinity });
      return inside ? [look(true, false, [fx(a)]), mid, look(false, false, [fx(b)])] : [fx(a), mid, fx(b)];
    },
    // pairs inside pairs: a, then anything but the two signs or a pair again, then b
    nested: (a, b, out) => {
      const g = R.make('group', { inner: [] }, {}, '('), two = len(a) === 1 && len(b) === 1, other = two ? R.make('notof', { chars: a + b }, { min: 1, max: Infinity, poss: true }) : R.make('group', { inner: [look(false, true, [R.make('words', { list: [a, b] })]), R.make('set', { chars: '', cls: ['\\s', '\\S'], neg: false })] });
      g.inner = [fx(a), R.make('or', { alts: [[other], [R.make('call', { key: String(g.id), g: 0, name: '' })]] }, { min: 0, max: Infinity }), fx(b)];
      void out; return [g];
    },
    // the box (or all of it) n times (min to max) with sep between
    repeat: (segs, id, min, max, sep) => {
      const l = one(segs), i = id === null ? -1 : l.findIndex((s) => s.id === id), un = i < 0 ? l : [l[i]];
      const copy = (x) => { const y = R.clone({ lead: '', trail: '', segs: x }).segs; R.renew(y); return y; };
      const g = R.make('group', { inner: (sep ? [fx(sep)] : []).concat(copy(un)) }, { min: min - 1, max: max === Infinity ? Infinity : max - 1 });
      const r = un.concat(max === 1 ? [] : [g]);
      return i < 0 ? r : l.slice(0, i).concat(r, l.slice(i + 1));
    },
    // only dates that exist: the three number boxes stay (to be taken out), and the whole is asked to be a date; or a date alone
    date: (segs, order, sep, leap) => {
      const num = (s) => s.k === 'digit' || s.k === 'range' || s.k === 'group' && s.inner.length === 1 && num(s.inner[0]), l = one(segs), a = front(l), b = l.slice(a);
      const w = (c) => (c === 'y' ? 4 : 2), wide = (s, n) => (s.k === 'group' ? wide(s.inner[0], n) : s.k === 'digit' ? s.q.min === n && s.q.max === n : String(s.p.hi).length === n && (s.p.zero === 'pad' || String(s.p.lo).length === n));
      const same = b.length === 5 && [0, 2, 4].every((j) => num(b[j]) && wide(b[j], w(order[j / 2]))) && [1, 3].every((j) => b[j].k === 'fixed' && b[j].p.text === sep);
      const d = R.make('date', { order, sep, zero: 'pad', leap });
      return same ? l.slice(0, a).concat([look(false, false, [d])], b) : [d];
    },
    ci: (segs) => (segs[0] && segs[0].k === 'flags' && /i/.test(segs[0].p.on) ? segs.slice() : [R.make('flags', { on: 'i', off: '' })].concat(segs)),
    // each line by itself: the first and the last place are those of a line
    lines: (segs) => { const l = one(segs).filter((s) => !(s.k === 'place' && /^(?:start|end|lstart|lend)$/.test(s.p.w))); return [R.make('flags', { on: 'm', off: '' }), R.make('place', { w: 'lstart', inM: true })].concat(l, [R.make('place', { w: 'lend', inM: true })]); },
    word: (segs) => { const e = () => R.make('place', { w: 'wb' }); return [e()].concat(one(segs), [e()]); }
  };
  // the three number boxes as a date of which order: null when they are none
  R.dateLike = function (segs) {
    const l = segs.slice(front(segs));
    if (l.length === 1 && l[0].k === 'date') return { order: l[0].p.order, sep: l[0].p.sep };
    if (l.length !== 5 || l[1].k !== 'fixed' || l[3].k !== 'fixed' || l[1].p.text !== l[3].p.text || ['-', '/', '.', ' '].indexOf(l[1].p.text) < 0) return null;
    const four = (s) => { const x = s.k === 'group' && s.inner.length === 1 ? s.inner[0] : s; return x.k === 'digit' && x.q.min === 4 && x.q.max === 4; }, two = (s) => { const x = s.k === 'group' && s.inner.length === 1 ? s.inner[0] : s; return x.k === 'digit' && x.q.max === 2 ? 99 : x.k === 'range' && x.p.hi <= 31 ? x.p.hi : 0; };
    if (four(l[0]) && two(l[2]) && two(l[4])) return { order: 'ymd', sep: l[1].p.text };
    if (four(l[4]) && two(l[0]) && two(l[2])) return { order: two(l[0]) === 12 || two(l[2]) === 31 && two(l[0]) !== 31 ? 'mdy' : 'dmy', sep: l[1].p.text };
    return null;
  };

  // ------------------------------------------------------------ what a change changes
  // { same: true, exact } or { lost: […], got: […], exact }: strings that matched before and do not now, and the other way round. exact: told by
  // the automata of both; else of the n strings tried
  R.diff = function (a, b, more) {
    if (a === b) return { same: true, exact: true };
    let ta, tb; try { ta = C.rxParse(a); tb = C.rxParse(b); } catch (e) { return null; }
    const fa = testOf(a), fb = testOf(b);
    if (!fa || !fb) return null;
    const lost = [], got = [], tried = new Set(), put = (x) => { if (x === null || x === undefined || tried.has(x) || x.length > 80) return; tried.add(x); const p = fa(x), q = fb(x); if (p && !q && lost.length < 3) lost.push(x); if (q && !p && got.length < 3) got.push(x); };
    let exact = false, w = null;
    if (!ta.js && !tb.js && !ta.own && !tb.own) {
      try {
        const D = (t, P) => { const N = C.rxToNFA(t, P, R.search); return N.cond ? C.subsetDFA(N).A : N; }, ws = R.search ? [C.CS.all] : [], P = C.partition(C.rxSets(ta).concat(C.rxSets(tb), ws, [C.CS.w])), r = C.sameLang(D(ta, P), D(tb, P));
        if (r === null) return { same: true, exact: true };
        if (!r.unknown && r.w !== undefined) { w = r.w; exact = true; }
      } catch (e) { /* (too large for the automata: by strings) */ }
    }
    for (const x of more || []) put(x);
    for (const t of [a, b]) { try { const m = R.read(t); for (const x of R.invent(m.segs, 12)) { put(x); put(x.slice(0, -1)); put(x + x.slice(-1)); } for (const x of R.edges(m, t === a ? ta : tb)) put(x.t); } catch (e) { /* (none from this one) */ } }
    put(w);
    if (!lost.length && !got.length) return exact ? null : { same: true, exact: false, n: tried.size };
    return { lost, got, exact };
  };
  // whether nothing at all matches: true, false, or null when it cannot be told
  R.nothing = function (text) {
    let t; try { t = C.rxParse(text); } catch (e) { return null; }
    if (!t.js && !t.own) { try { const P = C.partition(C.rxSets(t).concat([C.CS.w])), N = C.rxToNFA(t, P, false), E = C.rxToNFA(C.rxParse('∅'), P, false); return C.sameLang(N.cond ? C.subsetDFA(N).A : N, E) === null; } catch (e) { return null; } }
    const f = testOf(text);
    if (!f) return null;
    const m = R.read(text);
    return R.invent(m.segs, 1).length || R.edges(m, t).some((x) => f(x.t)) ? false : null;
  };

  // ------------------------------------------------------------ strings of QCalc's own, when there is no example
  // (the same each time: a box asked about does not change its string at each drawing)
  // ((REVIEW-2) letters as words, letters and digits as abc12: a person sees what it is an example of; until then any of its characters, __A)
  const WORDS = ['a', 'ab', 'cat', 'book', 'apple', 'orange', 'example', 'software'], UP = ['A', 'AB', 'ABC', 'ABCD', 'HELLO', 'ORANGE', 'EXAMPLE', 'SOFTWARE'], WORDS2 = ['b', 'to', 'dog', 'tree', 'hello', 'summer', 'student', 'notebook'], UP2 = ['B', 'XY', 'XYZ', 'WXYZ', 'APPLE', 'SUMMER', 'STUDENT', 'NOTEBOOK'];
  const wordy = (s, m, rnd) => {
    const has = (c) => (s.k === 'letter' || s.k === 'alnum' ? s.p.how === 'both' || (s.p.how === 'up') === (c < 'a') : s.k === 'oneof' && R.fromField(s.p.chars).some(([a, b]) => a <= c.charCodeAt(0) && c.charCodeAt(0) <= b));
    const low = Array.from('abcxyz').every(has), up = Array.from('ABCXYZ').every(has), dig = s.k === 'alnum';
    if (!low && !up || m < 1 || s.k === 'oneof' && m < 2) return null;
    const L = low ? (rnd(2) ? WORDS : WORDS2) : rnd(2) ? UP : UP2, d = dig && m > 1 ? Math.max(1, Math.floor(m / 3)) : 0;
    let t = ''; while (t.length < m - d) t += L[Math.min(8, m - d - t.length) - 1];
    for (let j = 0; j < d; j++) t += rnd(10);
    return t;
  };
  R.invent = function (segs, n) {
    const f = testOf(R.joinSegs(segs)), out = [];
    let z = 7;
    const rnd = (k) => { z = (z * 1103515245 + 12345) % 2147483648; return Math.floor(z / 65536) % k; };
    const one = (s0) => {
      const t = one1(s0); return R.keep(s0, t);
    };
    const one1 = (s0) => {
      const c = R.core(s0), s = c.s;
      if (R.takesNothing(s) || s.k === 'bref') return R.some(s);
      if (s.k === 'raw') return R.some(s);
      if (s.k === 'range') { const v = s.p.lo + rnd(s.p.hi - s.p.lo + 1), w = String(s.p.hi).length; return s.q.src && !c.may ? R.some(s) : s.p.zero === 'pad' ? String(v).padStart(w, '0') : String(v); }
      if (s.k === 'words' && !(s.q.src && !c.may)) return s.p.list[rnd(s.p.list.length)];
      const lo = c.may && c.out === s ? 1 : s.q.min, hi = s.q.max === Infinity ? Math.max(lo, 1) + 3 : s.q.max, m = s.q.max === Infinity && /^(?:letter|alnum|oneof)$/.test(s.k) ? Math.max(lo, 3) + rnd(4) : Math.min(12, lo + rnd(hi - lo + 1)); // regex-ok: the kinds of boxes
      const w = wordy(s, m, rnd); if (w !== null) return w;
      let t = '';
      for (let j = 0; j < m; j++) { const u = s.k === 'group' || s.k === 'atom' ? s.inner.map(one).join('') : s.k === 'or' ? s.alts[rnd(s.alts.length)].map(one).join('') : s.k === 'oneof' ? String.fromCodePoint(R.fromField(s.p.chars)[rnd(R.fromField(s.p.chars).length)][0]) : s.k === 'any' ? 'aB3c-X7y k'[rnd(10)] : R.unit(s, s.k === 'fixed' ? 0 : rnd(9)); if (u === null) return ''; t += u; }
      return t;
    };
    for (let k = 0; k < 40 && out.length < n; k++) { const l = boxes(segs)[k % boxes(segs).length];
      let t = (R.anew(l), l.map(one).join(''));
      // (looked for in a text: what must stand before and after is put there)
      if (R.search) { const a = l[0], z = l[l.length - 1], side = (s, behind) => (s && s.k === 'look' && !s.p.neg && !!s.p.behind === behind ? s.inner.map(one).join('') : ''); t = side(a, true) + t + side(z, false); } if (t && out.indexOf(t) < 0 && (!f || f(t))) out.push(t); }
    return f ? out : [];
  };

  // ------------------------------------------------------------ written in words: "3 digits, a hyphen, 4 digits"
  // { segs } or { at, part }: what is not understood, where. Nothing is guessed. Japanese and English; the sentences the page writes are read too
  const SIGNS = [['-', 'ハイフン|マイナス|hyphens?|dash(?:es)?'], ['/', 'スラッシュ|slash(?:es)?'], ['.', 'ピリオド|ドット|点|dots?|periods?|points?'], [',', 'カンマ|コンマ|commas?'], [':', 'コロン|colons?'], ['@', 'アットマーク|アット|at signs?'], ['_', 'アンダーバー|アンダースコア|underscores?'], ['#', 'シャープ|番号記号|hash(?: sign)?'], ['%', 'パーセント|percent signs?'], ['+', 'プラス|plus(?: signs?)?'], ['¥', '円記号|yen signs?'], ['$', 'ドル記号|dollar signs?'], ['(', '開きかっこ|opening brackets?'], [')', '閉じかっこ|closing brackets?']];
  const CLASS = [['alnum', { how: 'up' }, '英字の大文字か数字|大文字か数字|大文字と数字|capital letters? or (?:a )?digits?'], ['alnum', { how: 'low' }, '英字の小文字か数字|小文字か数字|小文字と数字|small letters? or (?:a )?digits?'], ['alnum', { how: 'both' }, '英数字|英字か数字|英字と数字|letters? (?:or|and) (?:a )?digits?'], ['digit', {}, '数字|digits?|numerals?'], ['letter', { how: 'up' }, '英字の大文字|英大文字|大文字|capital letters?|capitals?|upper ?case letters?'], ['letter', { how: 'low' }, '英字の小文字|英小文字|小文字|small letters?|lower ?case letters?'],
    ['letter', { how: 'both' }, '英字|アルファベット|letters?(?: \\(A–Z, a–z\\))?'], ['space', {}, '空白|スペース|spaces?'], ['ja', { kinds: ['hira'] }, 'ひらがな|平仮名|(?:characters? of )?hiragana'], ['ja', { kinds: ['kata'] }, 'カタカナ|片仮名|(?:characters? of )?katakana'], ['ja', { kinds: ['kanji'] }, '漢字|(?:characters? of )?kanji'], ['any', {}, '何でもよい文字|何でも|(?:any )?characters?(?: of any kind)?|anything']];
  const JN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 }, EN = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const N = '(\\d{1,4}|[一二三四五六七八九十]|(?:one|two|three|four|five|six|seven|eight|nine|ten|an?)(?![a-z]))', UN = '(?:個|つ|こ|桁|けた|ケタ|文字|字|回|times)?';
  const val = (t) => (JN[t] !== undefined ? JN[t] : EN[t.toLowerCase()] !== undefined ? EN[t.toLowerCase()] : +t); // num-ok: count
  R.strictWords = function (text0) {
    const text = String(text0).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/　/g, ' ');
    let p = 0;
    const eat = (re) => { const m = new RegExp('(?:' + re + ')', 'iuy'); m.lastIndex = p; const r = m.exec(text); if (r) p = m.lastIndex; return r; };
    const sp = () => eat('\\s*');
    const quoted = () => { const m = eat('「([^」]+)」|『([^』]+)』|“([^”]+)”|"([^"]+)"|‘([^’]+)’|\'([^\']+)\''); return m ? m.slice(1).find((x) => x !== undefined).replace(/␣/g, ' ') : null; };
    // a count: { min, max }, or null. (before: "3 digits"; after: 「数字 3 個」)
    const count = () => {
      const at = p; sp(); eat('を|が|の'); sp();
      let m;
      if ((m = eat('(?:from )?' + N + '\\s*' + UN + '\\s*(?:〜|～|~|-|–|から|to|or)\\s*' + N + '\\s*' + UN))) return { min: val(m[1]), max: val(m[2]) };
      if ((m = eat('(?:at least )' + N))) return { min: val(m[1]), max: Infinity };
      if ((m = eat(N + '\\s*' + UN + '\\s*(?:以上|or more(?: times)?)'))) return { min: val(m[1]), max: Infinity };
      if ((m = eat('(?:up to )' + N + '|' + N + '\\s*' + UN + '\\s*(?:以下|まで)'))) return { min: 1, max: val(m[1] || m[2]) };
      if (eat('何個でも|いくつでも|any number of')) return { min: 1, max: Infinity };
      if ((m = eat(N + '\\s*' + UN))) return { min: val(m[1]), max: val(m[1]) };
      p = at; return null;
    };
    const FAIL = {};
    let bare = false;
    const phrase = () => {
      sp();
      const st = p;
      let s = null, may = false, m;
      const opt = () => { if (eat('\\s*(?:（なくてもよい）|\\(なくてもよい\\)|なくてもよい|なくてもいい|\\(may be missing\\)|\\(optional\\)|if any)')) may = true; };
      if (eat('(?:an? )?(?:optional|なくてもよい)\\s*(?:の\\s*)?')) may = true;
      // ( … ) a group
      if (eat('（|\\((?!A–Z)')) {
        const inner = list(true);
        if (!eat('\\s*(?:）|\\))')) { p = st; throw FAIL; }
        s = inner.length === 1 && inner[0].q.src === '' ? inner[0] : R.make('group', { inner });
        const c = count(); if (c) { if (s.k !== 'group') s = R.make('group', { inner }); R.change(s, { q: c }); }
      } else if ((m = eat('(?:a number |numbers? )?(?:from |between )?(\\d{1,5})\\s*(?:〜|～|~|-|–|から|to|and)\\s*(\\d{1,5})\\s*(?:まで)?\\s*(?:の数|の範囲)|(?:a number |numbers? )(?:from |between )?(\\d{1,5})\\s*(?:to|and|-|–)\\s*(\\d{1,5})'))) {
        const lo = val(m[1] || m[3]), hi = val(m[2] || m[4]); // num-ok: count
        let zero = 'no';
        if (eat('\\s*(?:（いつも \\d けた(?:：\\d+)?）|\\(always \\d digits(?:: \\d+)?\\)|（?\\d\\s*(?:けた|桁)）?|,? ?with \\d digits)')) zero = 'pad'; else if (eat('\\s*(?:（前に 0 を付けてもよい(?:：\\d+)?）|\\(a 0 may come first(?:: \\d+)?\\))')) zero = 'opt';
        if (lo >= hi || hi > 99999) { p = st; throw FAIL; }
        s = R.make('range', { lo, hi, zero });
      } else {
        const c0at = p; let c = /^[^、]{0,60}のどれか/.test(text.slice(p)) ? null : count(); sp(); if (c) eat('of\\s+');
        // (as the screen says it: 「+」・「-」・数字のどれかの文字 1 個以上)
        const LJ = '(?:英字|数字|「[^」]」|\\S–\\S)', LE = '(?:letters|digits|“[^”]”|\\S–\\S)', o = eat('(' + LJ + '(?:・' + LJ + ')*)\\s*のどれか(?:の文字| 1 文字)|(?:characters?, each one of|one of the characters|one of) (' + LE + '(?:, ' + LE + ')*)(?=,? then |\\)|\\.?$| \\()');
        const q = o ? null : quoted();
        if (o) {
          const l = (o[1] || o[2]).split(o[1] ? '・' : ', ').map((x) => (/^(?:英字|letters)$/.test(x) ? 'A-Za-z' : /^(?:数字|digits)$/.test(x) ? '0-9' : /^.–.$/u.test(x) ? x[0] + '-' + x[2] : x.slice(1, -1).replace(/␣/g, ' ')));
          l.sort((a, b) => (a === '-') - (b === '-')); s = R.make('oneof', { chars: l.join('') });
        } else if (q !== null) {
          const l = [q];
          for (;;) { const at = p; if (!eat('\\s*(?:か|または|or)\\s*')) break; const x = quoted(); if (x === null) { p = at; break; } l.push(x); }
          eat('\\s*(?:のどれか(?:の文字)?|のどちらか)');
          s = l.length > 1 ? R.make('words', { list: l }) : R.make('fixed', { text: q });
        } else {
          eat('いつも|always');
          for (const [ch, re] of SIGNS) if (!s && eat('(?:' + re + ')')) s = R.make('fixed', { text: ch });
          if (!s && (m = eat('characters?, each one of ([^、]+?)(?=, then |\\)|$)|(?:one of the characters |one of )([^、,]+)|((?:(?:英字|数字|\\S(?:–\\S)?) ?)+?)\\s*のどれか(?:の文字| 1 文字)?'))) {
            const f = (m[1] || m[2] || m[3]).trim().split(/\s+/).map((x) => (/^(?:英字|letters)$/.test(x) ? 'A-Za-z' : /^(?:数字|digits)$/.test(x) ? '0-9' : x.replace(/␣/g, ' ').replace(/^(.)–(.)$/u, '$1-$2'))); f.sort((a, b) => (a === '-') - (b === '-'));
            if (!/[ぁ-ん一-鿿]{2}/.test(f.join('')) && f.every((x) => Array.from(x).length === 1 || x === 'A-Za-z' || /^.-.$/u.test(x))) s = R.make('oneof', { chars: f.join('') });
          }
          for (const [k, pr, re] of CLASS) if (!s && eat('(?:' + re + ')(?![a-z])')) s = R.make(k, JSON.parse(JSON.stringify(pr)));
          if (!s) { p = c0at; throw FAIL; }
        }
        if (!c) { c = count(); }
        // (no count said: one for "a digit", one or more for "digits" and for 「数字」)
        if (!c && s.k !== 'fixed' && s.k !== 'words' && s.k !== 'oneof') { bare = true; if (/[^ -~]$|s$/.test(text.slice(c0at, p).trim())) c = { min: 1, max: Infinity }; }
        if (c) { if (c.max < c.min || c.max === 0) { p = st; throw FAIL; } R.change(s, { q: c }); }
      }
      opt();
      // 「0〜255 の数」を 4 回、間に「.」
      let r;
      if ((r = eat('\\s*(?:を|が)?\\s*(\\d{1,3})\\s*回\\s*[、,]?\\s*(?:その)?間に\\s*|,? (\\d{1,3}) times,? (?:with|separated by) '))) {
        const n = val(r[1] || r[2]); let t = quoted(); // num-ok: count
        if (t === null) for (const [ch, re] of SIGNS) if (t === null && eat('(?:an? )?(?:' + re + ')')) t = ch;
        if (t === null || n < 2) throw FAIL;
        eat('(?:を)?(?:はさむ|入れる)?(?: between)?');
        const a = R.clone({ lead: '', trail: '', segs: [s] }).segs[0]; a.id += 0.5;
        return [R.make('group', { inner: [s, R.make('fixed', { text: t })] }, { min: n - 1, max: n - 1 }), a];
      }
      if (may) { const l = [s]; R.setMay(l, 0, true); return l; }
      return [s];
    };
    function list(inside) {
      const out = [];
      for (;;) {
        out.push(...phrase());
        const at = p;
        if (inside && /^\s*[）)]/.test(text.slice(p))) return out;
        if (!eat('\\s*(?:[、,。.]\\s*(?:次に|その次に|その後に?|続けて|最後に|and then|then|and|followed by)?|\\s(?:次に|then|and|followed by)\\b|次に|と(?=\\s*[「数英大小空ひカ漢何0-9]))\\s*')) { if (/^\s*$/.test(text.slice(p))) return out; p = at; throw FAIL; }
        if (/^\s*$/.test(text.slice(p))) return out;
      }
    }
    // conditions on the whole: 「8 文字以上、数字を含む、大文字を含む」
    const cond = condWords(text);
    if (cond) return { cond };
    if (!text.trim()) return { none: true };
    eat('\\s*(?:The whole text is: |文字列全体が：)?');
    try { const segs = list(false); return { segs, bare }; } catch (e) { if (e !== FAIL) throw e; const at = p + /^\s*/.exec(text.slice(p))[0].length, part = /^.[^、,。]*/u.exec(text.slice(at)); return { at, part: part ? part[0].trim() : '' }; }
  };
  function condWords(t) {
    const l = t.split(/\s*[、,。]\s*|\s+and\s+/).map((x) => x.trim()).filter(Boolean), c = { min: null, max: Infinity };
    let any = false;
    for (const x of l) {
      let m;
      if ((m = /^(\d{1,3})\s*(?:文字|字)以上$|^(?:at least )(\d{1,3}) characters?$|^(\d{1,3}) or more characters?$/i.exec(x))) c.min = +(m[1] || m[2] || m[3]); // num-ok: count
      else if ((m = /^(\d{1,3})\s*(?:〜|～|から|to)\s*(\d{1,3})\s*(?:文字|字|characters?)$/i.exec(x))) { c.min = +m[1]; c.max = +m[2]; } // num-ok: count
      else if ((m = /^(数字|大文字|英大文字|小文字|英小文字|記号)を(?:\s*1\s*(?:つ|個|文字)以上)?(?:必ず)?\s*(?:含む|入れる)$|^(?:with |has |contains )?(?:at least )?(?:an?|one) (digit|capital letter|small letter|sign|symbol)$/i.exec(x))) { any = true; const w = (m[1] || m[2]).toLowerCase(); c[/数字|digit/.test(w) ? 'd' : /大文字|capital/.test(w) ? 'u' : /小文字|small/.test(w) ? 'l' : 's'] = true; } else return null;
    }
    return any && c.min ? c : null;
  }
})();
