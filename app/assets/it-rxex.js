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

  const testOf = (text) => { let M = null; try { const t = C.rxParse(text); if (!t.js) M = C.pikeCompile(t); } catch (e) { M = null; } return M ? (x) => C.rxMatches(M, x, true, 1).list.length > 0 : null; };
  R.tester = testOf;
  const plainRaw = (s) => s.k === 'raw' && /^(?:start|end|flags|note|glue)$/.test(s.why);
  // what each box takes of a string: a list of texts (null for a part that takes nothing of its own), or null when the string does not match
  R.pieces = function (segs, line) {
    let src = '', g = 1;
    const at = [];
    for (const s of segs) { if (plainRaw(s)) { src += s.base; at.push(0); } else { src += '(' + R.segSrc(s, true) + ')'; at.push(g); g += 1 + R.capCount(s); } }
    let t; try { t = C.rxParse(src); } catch (e) { return null; }
    if (t.js) return null;
    const r = C.rxMatches(C.pikeCompile(t), line, true, 1);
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
            if (ch.slice(p, p + len(t)).join('') === t) { p += len(t); return true; }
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
          const f = testOf(R.segSrc(R.make('range', s.p)));
          if (!f(t)) {
            const v = +t, w = String(Math.max(s.p.hi, v)).length; // num-ok: count
            R.change(s, { p: { lo: Math.min(s.p.lo, v), hi: Math.max(s.p.hi, v), zero: s.p.zero === 'no' && t.length > String(v).length || s.p.zero === 'pad' && t.length < w ? 'opt' : s.p.zero } });
            if (!testOf(R.segSrc(R.make('range', s.p)))(t)) return false;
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
        const f = testOf(R.segSrc(segs[i], true));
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
          if (all.every((x) => x[0] === first) && s.q.max > 1 && !c.may) tryIt((h) => { const r = R.make('digit', {}, { min: Math.max(0, s.q.min - 1), max: s.q.max === Infinity ? Infinity : s.q.max - 1 }), f = R.make('fixed', { text: first }); f.id = s.id; h.list.splice(h.i, 1, f, r); }, { id: s0.id, how: 'first', c: first });
          const v = all.map(Number); // num-ok: count
          for (const [lo, hi] of RANGES) { const w = String(hi).length; if (v.every((x) => x >= lo && x <= hi)) for (const zero of all.every((x) => x.length === w) && (all.some((x) => x[0] === '0') || s.q.min === w) ? ['pad'] : all.some((x) => x.length > 1 && x[0] === '0') ? ['opt'] : ['no']) { const n = R.make('range', { lo, hi, zero }, q); tryIt((h) => put(h, R.make('range', { lo, hi, zero }, q)), { id: s0.id, how: 'to', seg: n }); } }
        }
        if ((s.k === 'digit' || s.k === 'letter' || s.k === 'alnum' || s.k === 'ja') && s.q.min !== undefined) {
          const ls = all.map(len), a = Math.min(...ls), b = Math.max(...ls);
          if (a !== s.q.min || b !== s.q.max) { const n = R.make(s.k, s.p, { min: a, max: b }); tryIt((h) => put(h, R.make(s.k, Object.assign({}, s.p), { min: a, max: b })), { id: s0.id, how: 'to', seg: n }); }
        }
        if (s.k === 'letter' && s.p.how === 'both') for (const how of ['up', 'low']) tryIt((h) => put(h, R.make('letter', { how }, s.q)), { id: s0.id, how: 'to', seg: R.make('letter', { how }, s.q) });
        if (s.k !== 'fixed' && s.k !== 'raw') {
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
    const f = testOf(R.segSrc(s, true));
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
})();
