'use strict';
/* QCalc 2.6.0 (D-260) — regular expressions put together from parts: what needs no screen. An expression read as a list of parts and written
 * back (a part that is not touched keeps its characters, whatever they are), ranges of numbers, parts made from examples, examples at the
 * edges, and writings that often go wrong. The screen is it-rxbui.js; the tree, the matcher and the words of one node are it.js's (QIT._.conv).
 *
 * A model: { lead, segs, trail } (lead, trail: the ends of lines that the tool leaves out). A part (seg):
 *   { id, k, base, p, q, ci, inner, open, node }
 *   k      digit letter alnum space fixed oneof notof words range any ja group or (alts: a list of parts a branch) — or raw: kept as it is written (what no kind says exactly)
 *   (D-264) every writing that the tool reads has a kind: place (^ $ \\A \\b …), look and atom (with an inner list, as a group), bref (the group
 *          meant: p.key), flags, note, prop, set (characters and classes together), code (one character by its number), none, never, nl, quote
 *   base   its characters without the count; q { min, max, lazy, src }: the count (src: as written)
 *   p      what the kind needs: { text } { chars } { list } { lo, hi, zero } { kinds, how }; open: how its bracket opens, "" for none
 *   inner  the parts of a group
 * A kind is given only when what it says is exactly what is written (the same set of characters, the same numbers): never "nearly". */
(function () {
  const C = window.QIT._.conv, { rxParse, csNorm, csNot, csEq, csFold, CS, MAXCP } = C;
  const R = window.QIT._.rxb = {};
  let ids = 0;

  // ------------------------------------------------------------ sets of characters and how a field writes them
  const one = (c) => c.codePointAt(0);
  const rg = (a, b) => [one(a), one(b)];
  const SETS = {
    digit: [rg('0', '9')], up: [rg('A', 'Z')], low: [rg('a', 'z')], both: [rg('A', 'Z'), rg('a', 'z')], space: CS.s,
    hira: [rg('ぁ', 'ゖ')], kata: [rg('ァ', 'ヺ'), rg('ー', 'ー')], kanji: [rg('々', '々'), rg('一', '鿿')]
  };
  const JA = ['hira', 'kata', 'kanji'], JA_SRC = { hira: 'ぁ-ゖ', kata: 'ァ-ヺー', kanji: '々一-鿿' }, JA_PROP = { Hiragana: 'hira', Katakana: 'kata', Han: 'kanji' };
  const has = (rs, c) => rs.some(([a, b]) => c >= a && c <= b);
  // the family of a character that may be one end of a range a–z in a field (- between two others is a character)
  const family = (c) => (c >= 48 && c <= 57 ? 1 : c >= 65 && c <= 90 ? 2 : c >= 97 && c <= 122 ? 3 : c >= 0xc0 ? 4 : 0);
  // (a character that a field of one line can show; the others stay as they are written)
  const shown = (c) => c >= 32 && c < 127 || c >= 0xa1 && !(c >= 0x2000 && c <= 0x200f) && !(c >= 0x2028 && c <= 0x202f) && c !== 0xfeff && c !== 0xad && !(c >= 0xd800 && c <= 0xdfff);
  const CTL = { 10: '↵', 9: '⇥' }, CTL_OF = { '↵': 10, '⇥': 9 };
  R.SETS = SETS;
  // the text of a field ("a-z_.-") as a set; ↵ a new line, ⇥ a tab
  R.fromField = function (t) {
    const a = Array.from(t).map((c) => (CTL_OF[c] !== undefined ? CTL_OF[c] : one(c))), rs = [];
    for (let i = 0; i < a.length; i++) {
      if (a[i + 1] === 45 && i + 2 < a.length && family(a[i]) && family(a[i]) === family(a[i + 2]) && a[i] < a[i + 2]) { rs.push([a[i], a[i + 2]]); i += 2; } else rs.push([a[i], a[i]]);
    }
    return csNorm(rs);
  };
  // a set as the text of a field, or null when no text gives it back
  R.toField = function (rs0) {
    const rs = csNorm(rs0);
    let out = '', dash = '', n = 0;
    const put = (c) => { if (c === 45) dash = '-'; else if (CTL[c]) out += CTL[c]; else if (shown(c) && !CTL_OF[String.fromCodePoint(c)]) out += String.fromCodePoint(c); else n = 1e9; };
    const span = (a, b) => { if (b - a > 2 && family(a) && family(a) === family(b) && shown(a) && shown(b)) out += String.fromCodePoint(a) + '-' + String.fromCodePoint(b); else if (b - a > 40) n = 1e9; else for (let c = a; c <= b; c++) put(c); };
    for (const [a, b] of rs) {
      if (b > 127) { span(a, b); continue; }
      // (a range over several families, as !–~: family by family)
      let c = a;
      while (c <= b) { let d = c; while (d < b && family(d + 1) === family(c)) d++; span(c, d); c = d + 1; }
    }
    if (n >= 1e9) return null;
    out += dash;
    return out !== '' && csEq(R.fromField(out), rs) ? out : null;
  };
  const clsEsc = (c) => (c === 10 ? '\\n' : c === 9 ? '\\t' : /[\\\][^-]/.test(String.fromCodePoint(c)) ? '\\' + String.fromCodePoint(c) : String.fromCodePoint(c));
  const hexOf = (c) => '\\x{' + c.toString(16) + '}';
  function clsSrc(field, neg) {
    const a = Array.from(field).map((c) => (CTL_OF[c] !== undefined ? CTL_OF[c] : one(c)));
    let out = '';
    for (let i = 0; i < a.length; i++) {
      if (a[i + 1] === 45 && i + 2 < a.length && family(a[i]) && family(a[i]) === family(a[i + 2]) && a[i] < a[i + 2]) { out += clsEsc(a[i]) + '-' + clsEsc(a[i + 2]); i += 2; } else out += clsEsc(a[i]);
    }
    return '[' + (neg ? '^' : '') + out + ']';
  }
  const escText = R.escText = (t) => Array.from(t).map((c) => (/[\\^$.*+?()[\]{}|ε∅]/.test(c) ? '\\' + c : c)).join('');

  // ------------------------------------------------------------ numbers from lo to hi
  // zero: 'no' (1, 12), 'opt' (1 or 01), 'pad' (01, 12: as many digits as hi)
  const LAST = 99999;
  function sameLen(a, b) { // the numbers of as many digits as a and b, as branches
    const n = a.length;
    if (!n) return [''];
    if (/^0*$/.test(a) && /^9*$/.test(b)) return ['\\d' + (n > 1 ? '{' + n + '}' : '')];
    const x = one(a[0]) - 48, y = one(b[0]) - 48, ra = a.slice(1), rb = b.slice(1);
    const join = (h, rest) => (rest.length === 1 ? h + rest[0] : h + '(?:' + rest.join('|') + ')');
    const cls = (p, q) => (p === q ? String(p) : p === 0 && q === 9 ? '\\d' : q === p + 1 ? '[' + p + q + ']' : '[' + p + '-' + q + ']');
    if (x === y) return [join(String(x), sameLen(ra, rb))];
    let p = x, q = y;
    const lo = [], hi = [];
    if (/[1-9]/.test(ra)) { lo.push(join(String(x), sameLen(ra, '9'.repeat(n - 1)))); p++; }
    if (/[0-8]/.test(rb)) { hi.push(join(String(y), sameLen('0'.repeat(n - 1), rb))); q--; }
    const mid = p <= q ? [cls(p, q) + (n > 1 ? '\\d' + (n > 2 ? '{' + (n - 1) + '}' : '') : '')] : [];
    return lo.concat(mid, hi);
  }
  R.rangeSrc = function (lo, hi, zero) {
    const L = String(hi).length, out = [];
    // (the longest first: a search takes 12 whole, not its 1)
    for (let n = L; n >= String(lo).length; n--) {
      const a = Math.max(lo, n === 1 ? 0 : Math.pow(10, n - 1)), b = Math.min(hi, Math.pow(10, n) - 1);
      if (a > b) continue;
      let br = sameLen(String(a), String(b));
      if (n < L && zero !== 'no') { const z = L - n, h = zero === 'pad' ? '0'.repeat(z) : z === 1 ? '0?' : '0{0,' + z + '}'; br = br.map((s) => h + s); }
      out.push(...br);
    }
    if (zero === 'opt') out.sort((a, b) => (b[0] !== '0') - (a[0] !== '0'));
    let s = out.join('|');
    // (told from words, as 10|9, and from a text, as 15, by one digit in [ ])
    if (s.indexOf('[') < 0) s = /\\d(?![^]*\\d)/.test(s) ? s.replace(/\\d(?![^]*\\d)/, '[0-9]') : s.replace(/(\d)(\)*)$/, '[$1]$2');
    return s;
  };
  const rangeOk = (p) => p.lo >= 0 && p.lo <= p.hi && p.hi <= LAST;
  const numText = (v, p) => { const w = String(p.hi).length, s = String(v); return p.zero === 'pad' ? s.padStart(w, '0') : s; };
  // the range that a node of digits alone is, by counting all it takes: { lo, hi, zero } or null
  const seenRange = new Map(); // cache-ok: a list of digits alone, which nothing else changes
  function lens(n) {
    if (n.t === 'set') return n.s.every(([a, b]) => a >= 48 && b <= 57) ? [1, 1] : null;
    if (n.t === 'grp') return n.kind ? null : lens(n.a);
    if (n.t === 'cat' || n.t === 'or') { const a = lens(n.a), b = lens(n.b); return a && b ? (n.t === 'cat' ? [a[0] + b[0], a[1] + b[1]] : [Math.min(a[0], b[0]), Math.max(a[1], b[1])]) : null; }
    if (n.t === 'rep' && n.max !== Infinity && !n.lazy) { const a = lens(n.a); return a ? [a[0] * n.min, a[1] * n.max] : null; }
    return null;
  }
  R.rangeOf = function (node, src) {
    if (seenRange.has(src)) return seenRange.get(src);
    let out = null;
    // (a bracket inside that is kept, $2: not a range, or it would be lost)
    const l = /^[0-9d\\[\]\-(?:)|{},]*$/.test(src) && !/\((?!\?:)/.test(src) ? lens(node) : null;
    if (l && l[0] >= 1 && l[1] <= String(LAST).length) {
      const re = new RegExp('^(?:' + src + ')$', 'u'), got = new Set();
      let lo = Infinity, hi = -1;
      for (let n = l[0]; n <= l[1]; n++) for (let v = 0, m = Math.pow(10, n); v < m; v++) { const s = String(v).padStart(n, '0'); if (re.test(s)) { got.add(s); if (v < lo) lo = v; if (v > hi) hi = v; } }
      if (hi > lo) {
        const w = String(hi).length;
        for (const zero of ['no', 'pad', 'opt']) {
          let n = 0, ok = true;
          for (let v = lo; ok && v <= hi; v++) {
            const s = String(v);
            for (let k = zero === 'pad' ? w : s.length; ok && k <= (zero === 'no' ? s.length : w); k++) { n++; ok = got.has(s.padStart(k, '0')); }
          }
          if (ok && n === got.size) { out = { lo, hi, zero }; break; }
        }
      }
    }
    if (seenRange.size > 300) seenRange.clear();
    seenRange.set(src, out);
    return out;
  };

  // ------------------------------------------------------------ dates that exist
  // p: { order: 'ymd' 'dmy' 'mdy' 'md' 'dm', sep, zero: 'pad' 'opt', leap }: the days of each month; leap: February 29 in leap years alone
  R.dateSrc = function (p) {
    const z = p.zero === 'opt' ? '0?' : '0', S = escText(p.sep || ''), ymd = p.order.indexOf('y') >= 0;
    const D = { 31: '(?:[12]\\d|3[01]|' + z + '[1-9])', 30: '(?:[12]\\d|30|' + z + '[1-9])', 28: '(?:1\\d|2[0-8]|' + z + '[1-9])', 29: '(?:1\\d|2\\d|' + z + '[1-9])', x: '29' };
    const M31 = '(?:1[02]|' + z + '[13578])', M30 = '(?:11|' + z + '[469])', F = z + '2', Y = '\\d{4}', LY = '(?:\\d{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)';
    const put = (y, m, d) => Array.from(p.order).map((c) => (c === 'y' ? y : c === 'm' ? m : d)).join(S);
    const l = [put(Y, M31, D[31]), put(Y, M30, D[30])].concat(p.leap && ymd ? [put(Y, F, D[28]), put(LY, F, D.x)] : [put(Y, F, D[29])]);
    return '(?:' + l.join('|') + ')';
  };
  let DATES = null;
  function dateOf(base) {
    if (!DATES) { DATES = new Map(); for (const order of ['ymd', 'dmy', 'mdy', 'md', 'dm']) for (const sep of ['-', '/', '.', '', ' ']) for (const zero of ['pad', 'opt']) for (const leap of [true, false]) { const p = { order, sep, zero, leap }; const k = R.dateSrc(p); if (!DATES.has(k)) DATES.set(k, p); } } // cache-ok: forms written once, which nothing changes
    const p = base.length > 90 ? DATES.get(base) : null;
    return p ? Object.assign({}, p) : null;
  }

  // ------------------------------------------------------------ an expression → its parts
  const flat = (n, op, out) => { out = out || []; if (n.t === op) { flat(n.a, op, out); flat(n.b, op, out); } else out.push(n); return out; };
  const NOQ = () => ({ min: 1, max: 1, lazy: false, src: '' });
  const isLit = (n) => n.t === 'set' && n.ch !== undefined && shown(litCp(n));
  // (the character written, also under (?i), where the set has both cases: the one written is what its source says)
  const litCp = (n) => (n.wr !== undefined ? n.wr : n.s[0][0]);
  const seg = (k, base, more) => Object.assign({ id: ++ids, k, base, p: {}, q: NOQ(), ci: false, open: '', node: null }, more);
  const OPEN = /^\((?:\?:|\?P?<[A-Za-z_]\w*>|\?'[A-Za-z_]\w*'|\?[ims]*(?:-[ims]*)?:)?/; // regex-ok: how a bracket of a regular expression opens

  // what is written in a [ ] that is no plain list of characters: { chars, cls, neg }, or null
  const TOK = /^(?:\\[dDwWsShH]|\\[pP](?:\{[^}]*\}|[A-Za-z])|\[:\^?[a-z]+:\])/;
  function mixedSet(n, src) {
    if (!(src[0] === '[')) return TOK.test(src) && TOK.exec(src)[0] === src ? { chars: '', cls: [src], neg: false } : null;
    let t = src.slice(1, -1), neg = false, rest = '';
    if (t[0] === '^') { neg = true; t = t.slice(1); }
    const cls = [];
    while (t) { const m = TOK.exec(t); if (m) { cls.push(m[0]); t = t.slice(m[0].length); continue; } const l = /^(?:\\(?:[xuo]\{[^}]*\}|x..|u....|c.|0[0-7]{0,2}|[^])|[^])/u.exec(t)[0]; rest += l; t = t.slice(l.length); }
    if (!cls.length) return null;
    let chars = '';
    if (rest) { try { chars = R.toField(rxParse('[' + rest + ']').s); } catch (e) { chars = null; } }
    return chars === null ? null : { chars, cls, neg };
  }
  function setKind(n, src) { return setKind1(n, src) || (n.ch !== undefined ? { k: 'code', p: { cp: n.wr } } : allSets(n, src)); }
  // [a-z&&[^aeiou]], [a-z--[aeiou]]: the first set, then what it is cut by: { chars, cls, neg, cut: [{ op, chars, cls, neg }] }
  function cutSet(n, src) {
    const a = Array.from(src), c = n.cut, off = n.p0, one0 = (t) => { const x = mixedSet({}, t); if (x) return x; let y; try { y = rxParse(t); } catch (e) { return null; } const neg = has(y.s, MAXCP), f = R.toField(neg ? csNot(y.s) : y.s); return f === null ? null : { chars: asWritten(t, f), cls: [], neg }; };
    const first = a.slice(0, c.at - off).join('').replace(/^\[\^/, '[') + ']', m = one0(first), out = []; // regex-ok: the beginning of a [ ]
    let i = c.at - off;
    while (m && i < a.length - 1) {
      const op = a[i] + a[i + 1]; let e = i + 3; if (a[e] === '^') e++;
      for (; e < a.length && a[e] !== ']'; e++) { if (a[e] === '\\') e++; else if (a[e] === '[' && a[e + 1] === ':') { while (!(a[e] === ':' && a[e + 1] === ']')) e++; e++; } }
      const x = one0(a.slice(i + 2, e + 1).join('')); if (!x) return null;
      out.push(Object.assign({ op }, x)); i = e + 1;
    }
    return m && out.length ? { chars: m.chars, cls: m.cls, neg: a[1] === '^', cut: out } : null;
  }
  function allSets(n, src) {
    if (n.cut) { const x = cutSet(n, src); if (x) return { k: 'set', p: x }; }
    if (n.prop && /^\\[pP]/.test(src)) return { k: 'prop', p: { name: n.prop.js, neg: n.prop.neg } };
    const x = n.cut ? null : mixedSet(n, src);
    if (x) return { k: 'set', p: x };
    // (what no field can show: by the numbers of its characters)
    const neg = has(n.s, MAXCP), rs = neg ? csNot(n.s) : n.s;
    return { k: 'set', p: { chars: '', cls: [], codes: rs.map((y) => y.slice()), neg } };
  }
  // the characters of a [ ] in the order they are written (月火水木金土日), when it has only characters and ranges; else f, by their numbers
  function asWritten(src, f) {
    const m = /^\[\^?([^]*)\]$/.exec(src), out = []; // regex-ok: a [ ] of an expression
    let dash = '', t = m ? m[1] : '';
    while (t) {
      const l = /^(?:\\[^\p{L}\p{N}]|[^\\[])/u.exec(t); // regex-ok: a character of a [ ]
      if (!l) return f;
      t = t.slice(l[0].length);
      const c = l[0].slice(-1 * (l[0][0] === '\\' ? l[0].length - 1 : l[0].length));
      if (c === '-') { if (t && out.length) return f; dash = '-'; continue; }
      const r = /^-([^\\\]-])/u.exec(t); // regex-ok: a range of a [ ]
      if (r) { out.push(c + '-' + r[1]); t = t.slice(r[0].length); } else out.push(c);
    }
    const g = out.join('') + dash;
    return new Set(out).size === out.length && Array.from(g).every((c) => shown(one(c)) && !CTL_OF[c]) && csEq(R.fromField(g), R.fromField(f)) && g.length <= f.length ? g : f;
  }
  function setKind1(n, src) {
    if (n.cut) return null;
    let s = n.s;
    if (n.ch !== undefined) {
      // (the case written)
      const w = n.ci && n.s.length > 1 ? one(rxParse(src).ch && rxParse(src).s ? String.fromCodePoint(rxParse(src).s[0][0]) : 'a') : n.s[0][0];
      n.wr = w;
      return shown(w) ? { k: 'fixed', p: { text: String.fromCodePoint(w) } } : null;
    }
    if (n.kind === '.') return { k: 'any', p: { nl: csEq(n.s, CS.all) } };
    if (n.prop && !n.prop.neg) { const m = /^(?:Script|sc|Script_Extensions|scx)=(\w+)$/.exec(n.prop.js); return m && JA_PROP[m[1]] ? { k: 'ja', p: { kinds: [JA_PROP[m[1]]], script: true } } : null; }
    if (n.kind === '\\p' || n.prop) return null;
    if (/^\[[^]*\\[pP]/.test(src)) return null; // regex-ok: a \p in a [ ]
    if (n.ci) { const t = rxParse(src); s = t.s; }
    if (csEq(s, SETS.digit)) return { k: 'digit', p: {} };
    for (const how of ['both', 'up', 'low']) { if (csEq(s, SETS[how])) return { k: 'letter', p: { how } }; if (csEq(s, SETS.digit.concat(SETS[how]))) return { k: 'alnum', p: { how } }; }
    if (csEq(s, SETS.space)) return { k: 'space', p: {} };
    for (let m = 1; m < 8; m++) { const kinds = JA.filter((x, j) => m >> j & 1); if (csEq(s, [].concat(...kinds.map((x) => SETS[x])))) return { k: 'ja', p: { kinds } }; }
    const neg = has(s, MAXCP), f = R.toField(neg ? csNot(s) : s);
    return f === null ? null : { k: neg ? 'notof' : 'oneof', p: { chars: asWritten(src, f) } };
  }
  // the characters between two parts: the flags, the comments and the ^ $ of the whole, each a part kept as written
  function gap(t, out) {
    while (t) {
      const m = /^(?:\(\?#[^)]*\)|\(\?[a-z-]*\)|\\[AzZ]|[^])/u.exec(t)[0];
      let x;
      if (m[1] === '?' && m[2] === '#') out.push(seg('note', m, { p: { text: m.slice(3, -1) } }));
      else if (m[1] === '?' && (x = /^\(\?([a-z]*)(?:-([a-z]*))?\)$/.exec(m))) out.push(seg('flags', m, { p: { on: x[1], off: x[2] || '' } }));
      else if (/^(?:\^|\$|\\[AzZ])$/.test(m)) out.push(seg('place', m, { p: { w: m === '^' || m === '\\A' ? 'start' : m === '\\Z' ? 'zend' : 'end' } }));
      else out.push(seg('raw', m, { why: 'as' }));
      t = t.slice(m.length);
    }
  }
  function readList(ch, n, a, b) {
    const at = (x, y) => ch.slice(x, y).join('');
    const out = [];
    if (n.t === 'or') { out.push(orSeg(ch, n, a, b, '')); return out; }
    let pos = a;
    for (const it of flat(n, 'cat')) {
      if (it.t === 'eps' && !(it.p1 - it.p0 === 1 && ch[it.p0] === 'ε' || it.p1 - it.p0 === 2 && ch.slice(it.p0, it.p1).join('') === '\\E')) continue;
      if (it.p0 > pos) gap(at(pos, it.p0), out);
      const s = readOne(ch, it), last = out[out.length - 1];
      // (characters side by side: one text)
      if (s.k === 'fixed' && s.q.src === '' && !s.open && last && last.k === 'fixed' && last.q.src === '' && !last.open && last.ci === s.ci) { last.p.text += s.p.text; last.base += s.base; last.nodes.push(it); } else out.push(s);
      pos = it.p1;
    }
    if (pos < b) gap(at(pos, b), out);
    return out;
  }
  // branches: words when each is a text alone, else kept
  // (apart: each branch a list of parts, also when all are words)
  function orSeg(ch, n, a, b, open, apart) {
    const src = ch.slice(a, b).join(''), br = flat(n, 'or');
    const list = br.map((x) => flat(x, 'cat')), plain = list.every((l) => l.every((x) => isLit2(ch, x)));
    const covered = br.reduce((t, x) => t + (x.p1 - x.p0), 0) + br.length - 1 === b - a;
    if (!apart && plain && covered && !br.some((x) => x.t === 'eps')) return seg('words', open ? open + src + ')' : src, { p: { list: list.map((l) => l.map((x) => String.fromCodePoint(litCp(x))).join('')) }, open, ci: list.some((l) => l.some((x) => x.ci && x.s.length > 1)), node: n });
    // (each branch a list of parts; one that does not write back its characters is kept as it is)
    const alts = [];
    let pos = a;
    if (!n.t || br.length < 2) return seg('raw', open ? open + src + ')' : src, { node: n, why: 'or' });
    for (const x of br) { const e = branchEnd(ch, pos, b); alts.push(e > pos ? readList(ch, x, pos, e) : []); pos = e + 1; }
    const o = seg('or', '', { alts, open: open || '', node: n });
    return pos === b + 1 && segSrc(o) === (open ? open + src + ')' : src) ? o : seg('raw', open ? open + src + ')' : src, { node: n, why: 'or' });
  }
  // where a branch ends: the next | that is not in brackets, in [ ] or after a \
  function branchEnd(ch, i, b) {
    for (let d = 0; i < b; i++) {
      const c = ch[i];
      if (c === '\\') i++;
      else if (c === '[') { i++; if (ch[i] === '^') i++; for (; i < b && ch[i] !== ']'; i++) { if (ch[i] === '\\') i++; else if (ch[i] === '[' && ch[i + 1] === ':') { while (i < b && !(ch[i] === ':' && ch[i + 1] === ']')) i++; i++; } } }
      else if (c === '(' && ch[i + 1] === '?' && ch[i + 2] === '#') { while (i < b && ch[i] !== ')') i++; }
      else if (c === '(') d++; else if (c === ')') d--; else if (c === '|' && !d) return i;
    }
    return b;
  }
  function isLit2(ch, x) { if (x.t !== 'set' || x.ch === undefined) return false; setKind(x, ch.slice(x.p0, x.p1).join('')); return isLit(x); }
  // (\d alone, or digits as [0-9]: digits, not numbers)
  function digitRange(n, src) { const sets = C.rxSetNodes(n); return sets.length && sets.some((s) => s.kind === 'class') && !sets.every((s) => csEq(s.s, SETS.digit)) ? R.rangeOf(n, src) : null; }
  function readOne(ch, n) {
    const at = (x, y) => ch.slice(x, y).join(''), all = at(n.p0, n.p1);
    const raw = (why) => seg('raw', all, { node: n, why: why || n.t });
    let a = n, q = NOQ();
    // (a++: a count never given back)
    const poss = a.t === 'atom' && a.poss; if (poss) a = a.a;
    if (a.t === 'star' || a.t === 'rep') {
      const c = a;
      a = c.a;
      q = { min: c.t === 'star' ? 0 : c.min, max: c.t === 'star' ? Infinity : c.max, lazy: !!c.lazy, src: at(a.p1, n.p1) };
      if (poss) q.poss = true;
      // (a count of a count, a{2}{3}: a group without brackets)
      if (a.t === 'star' || a.t === 'rep' || a.t === 'atom' && a.poss) return seg('group', '', { q, open: '', inner: [readOne(ch, a)], node: n, p: { bare: true } });
    }
    const base = at(a.p0, a.p1);
    if (a.t === 'set') { const k = setKind(a, base); return seg(k.k, base, { p: k.p, q, ci: !!a.ci, node: n, nodes: [a] }); }
    if (a.t === 'bol' || a.t === 'eol') return seg('place', base, { p: { w: a.m ? (a.t === 'bol' ? 'lstart' : 'lend') : base === '\\Z' ? 'zend' : a.t === 'bol' ? 'start' : 'end' }, q, node: n });
    if (a.t === 'wb' || a.t === 'nwb') return seg('place', base, { p: { w: a.t }, q, node: n });
    if (a.t === 'bref') return seg('bref', base, { p: { g: a.g, n: a.name === undefined ? a.n : null, name: a.name || '' }, q, ci: !!a.ci, node: n });
    if (a.t === 'eps') return seg('none', base, { q, node: n });
    if (a.t === 'empty') return seg('never', base, { q, node: n });
    if (a.t === 'grp' && a.kind === '\\R') return seg('nl', base, { q, node: n });
    // ((D-265) the form of a group again; a condition: its question, then the two cases; what is only for other places; \K \X \G, the verbs)
    if (a.t === 'call') return seg('call', base, { p: { g: a.g, whole: !a.g, name: a.name || '', rel: /^\(\?[+-]|^\\g[<'][+-]/.test(base) }, q, node: n }); // regex-ok: how a call is written
    if (a.t === 'keep' || a.t === 'gc' || a.t === 'gpos') return seg(a.t, base, { q, node: n });
    if (a.t === 'verb') return seg('verb', base, { p: { v: a.v }, q, node: n });
    if (a.t === 'define') return seg('define', '', { q, open: '(?(DEFINE)', inner: readList(ch, a.a, a.p0 + 10, a.p1 - 1), node: n });
    if (a.t === 'cond') {
      const c = a.c, from = c.look ? c.look.p1 : c.p1, end = a.p1 - 1, e = branchEnd(ch, from, end), no = e < end, l = (x, y, z) => (z > y ? readList(ch, x, y, z) : []);
      const t = c.look ? [[readOne(ch, c.look)]] : [];
      return seg('cond', '', { p: { w: c.look ? 'look' : c.rec ? (c.n === undefined && !c.name ? 'rec' : 'recg') : 'g', g: c.g, name: c.name || '', bar: no }, q, open: c.look ? '(?' : at(a.p0, from), alts: t.concat([l(a.a, from, e), no ? l(a.b, e + 1, end) : []]), node: n });
    }
    if (a.t === 'grp' && a.reset) { const w = orSeg(ch, a.a.t === 'or' ? a.a : { t: 'one', a: a.a }, a.p0 + 3, a.p1 - 1, '(?|', true); return w.k === 'raw' ? raw('or') : Object.assign(w, { q, node: n }); }
    if (a.t === 'look' || a.t === 'atom') {
      const o = a.t === 'look' ? '(?' + (a.behind ? '<' : '') + (a.neg ? '!' : '=') : '(?>', x = a.p0 + o.length, l = at(x, a.p1 - 1) ? readList(ch, a.a, x, a.p1 - 1) : [seg('none', '')];
      return seg(a.t, '', { p: a.t === 'look' ? { behind: !!a.behind, neg: !!a.neg } : {}, q, open: o, inner: l, node: n });
    }
    if (a.t !== 'grp' || a.kind) return raw();
    const open = OPEN.exec(base)[0], x = a.p0 + Array.from(open).length, y = a.p1 - 1, src = at(x, y), flags = /^\(\?[ims-]+:$/.test(open);
    const date = open === '(?:' ? dateOf(base) : null;
    if (date) return seg('date', base, { p: date, q, node: n });
    if (!src) return seg('group', '', { p: { flags }, q, open, inner: [seg('none', '')], node: n });
    if (!flags) {
      const early = a.a.t === 'or' ? digitRange(a.a, src) : null;
      if (early && !flat(a.a, 'or').every((x) => flat(x, 'cat').every((y) => isLit2(ch, y)))) return seg('range', base, { p: early, q, open, node: n });
      if (a.a.t === 'or') { const w = orSeg(ch, a.a, x, y, open); return Object.assign(w, { q, node: n }); }
      const its = flat(a.a, 'cat');
      if (open === '(?:' && a.a.t !== 'or' && its.every((i) => isLit2(ch, i)) && its[0].p0 === x && its[its.length - 1].p1 === y) return seg('fixed', base, { p: { text: its.map((i) => String.fromCodePoint(litCp(i))).join('') }, q, open, ci: its.some((i) => i.ci && i.s.length > 1), node: n, nodes: [] });
      const r = digitRange(a.a, src);
      if (r) return seg('range', base, { p: r, q, open, node: n });
    }
    if (a.a.t === 'or') { const w = orSeg(ch, a.a, x, y, open); return w.k === 'raw' ? raw('or') : Object.assign(w, { q, node: n, p: { flags } }); }
    return seg('group', '', { p: { flags }, q, open, inner: readList(ch, a.a, x, y), node: n });
  }
  // the boxes of some nodes of a tree that stand one after another (a part of the table of the screen "Type")
  R.partsOf = function (tree, nodes) {
    const out = [];
    for (const n of nodes) {
      if (n.t === 'eps' && n.p0 === n.p1) continue;
      for (const s of n.t === 'cat' || n.t === 'or' ? readList(tree.chars, n, n.p0, n.p1) : [readOne(tree.chars, n)]) { const last = out[out.length - 1]; if (s.k === 'fixed' && !s.q.src && !s.open && last && last.k === 'fixed' && !last.q.src && !last.open) { last.p.text += s.p.text; last.base += s.base; } else out.push(s); }
    }
    return out;
  };
  // \Q…\E at the top (a text as it is), the rest read around it; null when one is inside a bracket
  function quoted(src) {
    const out = [], marks = [];
    // (each quoted text as one character of its own, put back after the reading)
    let n = 0xf0000, ok = true;
    const t = src.replace(/\\Q([^]*?)(?:\\E|$)|\\[^]|\\$/g, (all, q) => { if (q === undefined) { if (all === '\\E') ok = false; return all; } marks.push([all, q]); return String.fromCodePoint(n++); });
    if (!ok) return null;
    let m; try { m = R.read(t); } catch (e) { return null; }
    const isM = (c) => c.codePointAt(0) >= 0xf0000 && c.codePointAt(0) < n;
    const walk = (l) => { const o = []; for (const s of l) { if (s.inner) s.inner = walk(s.inner); if (s.alts) s.alts = s.alts.map(walk);
      if (s.k === 'fixed' && Array.from(s.p.text).some(isM)) { if (s.open || Array.from(s.base).length !== Array.from(s.p.text).length && Array.from(s.base).filter(isM).length !== marks.length) { ok = false; } let b = '', x = ''; for (const c of Array.from(s.base)) { if (!isM(c)) { b += c; continue; } if (b) { const u = R.read(b).segs; o.push(...u); b = ''; } const y = marks[c.codePointAt(0) - 0xf0000]; o.push(seg('quote', y[0], { p: { text: y[1] } })); x = c; } if (b) o.push(...R.read(b).segs); void x; o[o.length - 1].q = s.q; continue; }
      if (s.base && Array.from(s.base).some(isM)) ok = false;
      o.push(s); } return o; };
    out.push(...walk(m.segs));
    return ok ? out : null;
  }
  // the model of an expression; throws what the reader of the tool throws
  R.read = function (text) {
    const t0 = String(text), t1 = C.rxUnspace(t0);
    if (t1 !== t0) { const m = R.read(t1); m.spaced = true; return m; } // ((?x): read and shown without its spaces and notes, which mean nothing)
    text = t0;
    const lead = /^[\r\n]*/.exec(text)[0], trail = lead.length === text.length ? '' : /[\r\n]*$/.exec(text)[0];
    const src = text.slice(lead.length, text.length - trail.length), tree = rxParse(src);
    // (\Q…\E is read from another text: the whole is kept)
    if (tree.src !== src) {
      const m = { lead, trail, tree, segs: quoted(src) || [seg('raw', src, { node: tree, why: 'quote' })] };
      if (R.write(m) !== text) m.segs = [seg('raw', src, { node: tree, why: 'quote' })];
      refsOf(m);
      return m;
    }
    const ch = Array.from(src);
    let segs;
    if (tree.t === 'or' || branchEnd(ch, 0, ch.length) < ch.length) segs = [orSeg(ch, tree, 0, ch.length, '')];
    else segs = readList(ch, tree, 0, ch.length);
    const m = { lead, trail, tree, segs };
    // (a part of a tree whose places do not follow each other is not taken apart: the characters come first)
    if (R.write(m) !== text) m.segs = [seg('raw', src, { node: tree, why: 'as' })];
    refsOf(m);
    return m;
  };

  // ------------------------------------------------------------ the parts → the expression
  // (alone: nothing beside it. Branches or words written without brackets get them when something stands beside them, or a count)
  R.joinSegs = (l) => joinSegs(l);
  const segSrc = R.segSrc = (s, alone) => {
    // (a count of a count, a{2}{3}, while there is one part with a count inside; else brackets)
    if (s.k === 'cond') { const l = s.alts, k = s.p.w === 'look' ? 1 : 0, no = joinSegs(l[k + 1], true); return s.open + (k ? joinSegs(l[0]) : '') + joinSegs(l[k], true) + (no || s.p.bar ? '|' + no : '') + ')' + s.q.src; }
    if (s.inner && s.open === '') return s.inner.length === 1 && s.inner[0].q.src && s.q.src ? joinSegs(s.inner) + s.q.src : '(?:' + joinSegs(s.inner) + ')' + s.q.src;
    if (s.inner) return s.open + joinSegs(s.inner) + ')' + s.q.src;
    if (s.k !== 'or' && s.k !== 'words') return s.base + s.q.src;
    const t = s.k === 'or' ? s.alts.map((l) => joinSegs(l, true)).join('|') : s.open ? s.base.slice(s.open.length, -1) : s.base;
    return (s.open || (alone === false || s.q.src ? '(?:' : '')) + t + (s.open || alone === false || s.q.src ? ')' : '') + s.q.src;
  };
  // (\1 and a digit after it would be \12: (?:) between them, neither changed)
  function joinSegs(list, branch) {
    let out = '';
    for (const s of list) { const t = segSrc(s, list.length > 1 || branch ? false : true); if (/^[0-9]/.test(t) && /(?:^|[^\\])(?:\\\\)*\\\d{1,3}$/.test(out)) out += '(?:)'; out += t; }
    return out;
  }
  R.write = (m) => m.lead + joinSegs(m.segs) + m.trail;
  // ((SCREENS 01) what is shown and copied, piece by piece: [{ t, s }] (s: the part it is, none for what is put around). find: as it is; else the
  // whole text has the form wherever it is pasted: ^ and $ around it, not twice, after a (?i) at the start (Python reads it only there), with
  // (?: ) around forms side by side. A (?m) at the start, where ^ and $ are those of a line, holds only inside: ^(?m: )$. (?R) becomes the
  // number of a group around it, or it would read ^ again)
  R.shown = function (m, find) {
    const l = m.segs;
    if (!l.length) return [];
    if (find) { const P = R.places(m), out = []; let at = 0; for (const x of P.l) { if (x.a > at) out.push({ t: P.text.slice(at, x.a) }); out.push({ t: P.text.slice(x.a, x.b), s: x.s }); at = x.b; } if (at < P.text.length) out.push({ t: P.text.slice(at) }); return out; }
    let self = false; R.each(l, (s) => { if (s.k === 'call' && s.p.whole || s.k === 'cond' && s.p.w === 'rec') self = true; });
    if (self) { const t = C.rxParse(R.write(m)), x = C.rxLang(t, 'pcre', true); if (x.src) return [{ t: x.src }]; }
    const i0 = l.findIndex((s) => s.k !== 'flags'), i = i0 < 0 ? l.length : i0, head = l.slice(0, i), rest = l.slice(i), lines = head.some((s) => s.p.on.includes('m')) && !head.some((s) => s.p.off.includes('m'));
    const P = R.places(Object.assign({}, m, { lead: '', trail: '', segs: rest })), body = P.l.map((x, j) => ({ t: P.text.slice(j ? P.l[j - 1].b : 0, x.b), s: x.s }));
    const is = (s, w) => !!s && !lines && s.k === 'place' && !s.q.src && w.includes(s.p.w), a = is(rest[0], ['start']) ? '' : '^', b = is(rest[rest.length - 1], ['end', 'zend']) && rest.length > (a ? 0 : 1) ? '' : '$';
    if (lines) { const on = Array.from(new Set(head.map((s) => s.p.on).join(''))).join(''), off = Array.from(new Set(head.map((s) => s.p.off).join(''))).join(''); return [{ t: '^' }, { t: '(?' + on + (off ? '-' + off : '') + ':', s: head[0] }].concat(body, { t: ')$' }); }
    const one = rest.length === 1 && /^(?:or|words)$/.test(rest[0].k) && !rest[0].open && !rest[0].q.src; // regex-ok: the kinds of parts
    if (one) { const f = /^\(\?[a-zA-Z^-]+\)/.exec(body[0].t), h = f && !/m/.test(f[0].split('-')[0]) ? f[0] : ''; return head.map((s) => ({ t: segSrc(s), s })).concat(h ? { t: h } : [], { t: '^(?:' }, { t: body[0].t.slice(h.length), s: rest[0] }, { t: ')$' }); } // regex-ok: (?i) at the start
    return head.map((s) => ({ t: segSrc(s), s })).concat(a ? { t: a } : [], body, b ? { t: b } : []);
  };
  R.copied = (m, find) => R.shown(m, find).map((x) => x.t).join('');
  // the place of each part in the text of R.write (UTF-16), for its colour: [{ s, a, b }], the top ones
  R.places = function (m) {
    let out = m.lead, l = [];
    for (let i = 0; i < m.segs.length; i++) { const next = i === m.segs.length - 1 ? m.lead + joinSegs(m.segs) : m.lead + joinSegs(m.segs.slice(0, i + 1), true), t = segSrc(m.segs[i], m.segs.length === 1); l.push({ s: m.segs[i], a: next.length - t.length, b: next.length }); out = next; }
    return { text: out + m.trail, l };
  };
  R.qSrc = function (q) {
    const s = q.min === 1 && q.max === 1 ? '' : q.min === 0 && q.max === 1 ? '?' : q.min === 1 && q.max === Infinity ? '+' : q.min === 0 && q.max === Infinity ? '*' : q.min === q.max ? '{' + q.min + '}' : '{' + q.min + ',' + (q.max === Infinity ? '' : q.max) + '}';
    return s && q.lazy ? s + '?' : s && q.poss ? s + '+' : s;
  };
  // the characters of a kind; null while something is missing (an empty text, a range the wrong way round)
  R.kindSrc = function (k, p, open, q) {
    const wrap = (t) => (open || '(?:') + t + ')';
    const case3 = (how) => (how === 'up' ? 'A-Z' : how === 'low' ? 'a-z' : 'A-Za-z');
    const inOpen = (t) => (open && open !== '(?:' ? open + t + ')' : t);
    switch (k) {
      case 'digit': return '\\d';
      case 'letter': return '[' + case3(p.how) + ']';
      case 'alnum': return '[0-9' + case3(p.how) + ']';
      case 'space': return '\\s';
      case 'any': return '.';
      case 'ja': return p.kinds && p.kinds.length ? '[' + JA.filter((x) => p.kinds.indexOf(x) >= 0).map((x) => JA_SRC[x]).join('') + ']' : null;
      case 'oneof': case 'notof': return p.chars ? clsSrc(p.chars, k === 'notof') : null;
      case 'fixed': { if (!p.text) return null; const t = escText(p.text); return q && !(q.min === 1 && q.max === 1) && Array.from(p.text).length > 1 ? '(?:' + t + ')' : t; }
      case 'words': {
        const l = (p.list || []).filter((w) => w !== '');
        if (!l.length) return null;
        // (a word that begins as another does goes before it: "cat" would be taken in "category")
        const o = l.slice();
        for (let i = 1; i < o.length; i++) for (let j = i; j > 0 && o[j] !== o[j - 1] && o.slice(0, j).some((w) => o[j].startsWith(w) && o[j] !== w); j--) { const t = o[j]; o[j] = o[j - 1]; o[j - 1] = t; }
        return wrap(o.map(escText).join('|'));
      }
      case 'place': return { start: p.inM ? '\\A' : '^', end: p.inM ? '\\z' : '$', zend: '\\Z', lstart: p.inM ? '^' : '(?m:^)', lend: p.inM ? '$' : '(?m:$)', wb: '\\b', nwb: '\\B' }[p.w];
      case 'flags': return p.on || p.off ? '(?' + p.on + (p.off ? '-' + p.off : '') + ')' : null;
      case 'note': return '(?#' + String(p.text).replace(/\)/g, '）') + ')';
      case 'prop': return p.name ? (p.neg ? '\\P{' : '\\p{') + p.name + '}' : null;
      case 'set': {
        if (p.cut && p.cut.length) { const in1 = (x) => { const y = R.kindSrc('set', { chars: x.chars, cls: x.cls, neg: false }); return y && y[0] !== '[' ? '[' + y + ']' : y; }, l = p.cut.map((x) => { const y = in1(x); return y && x.op + (x.neg ? '[^' + y.slice(1) : y); }), f = in1(p); return !f || l.some((x) => !x) ? null : '[' + (p.neg ? '^' : '') + f.slice(1, -1) + l.join('') + ']'; }
        const rest = p.chars ? clsSrc(p.chars, false).slice(1, -1) : (p.codes || []).map(([a, b]) => hexOf(a) + (a === b ? '' : '-' + hexOf(b))).join('');
        return !rest && !(p.cls || []).length ? null : !rest && p.cls.length === 1 && !p.neg && p.cls[0][0] === '\\' ? p.cls[0] : '[' + (p.neg ? '^' : '') + rest + p.cls.join('') + ']';
      }
      case 'code': return p.cp >= 0 && p.cp <= MAXCP && !(p.cp >= 0xd800 && p.cp <= 0xdfff) ? { 10: '\\n', 9: '\\t', 13: '\\r', 12: '\\f', 11: '\\v' }[p.cp] || hexOf(p.cp) : null;
      case 'none': return 'ε';
      case 'date': return R.dateSrc(p);
      case 'never': return '∅';
      case 'nl': return '\\R';
      case 'keep': return '\\K'; case 'gc': return '\\X'; case 'gpos': return '\\G';
      case 'verb': return '(*' + p.v + ')';
      case 'quote': return p.text && p.text.indexOf('\\E') < 0 ? '\\Q' + p.text + '\\E' : null;
      case 'range': return rangeOk(p) ? wrap(R.rangeSrc(p.lo, p.hi, p.zero)) : null;
    }
    return inOpen('');
  };
  R.make = function (k, p, q, open) {
    q = Object.assign(NOQ(), q); q.src = R.qSrc(q);
    if (k === 'group') return seg('group', '', { p: {}, q, open: open || '(?:', inner: p.inner || [] });
    if (k === 'look') return seg('look', '', { p, q, open: '(?' + (p.behind ? '<' : '') + (p.neg ? '!' : '='), inner: p.inner || [] });
    if (k === 'atom') return seg('atom', '', { p: {}, q, open: '(?>', inner: p.inner || [] });
    if (k === 'bref') return seg('bref', '\\1', { p, q });
    // (key: the group whose form it is; whole: the form of all; a condition: w g (that group was there), rec (inside a call), look (alts: the look, yes, no))
    if (k === 'call') return seg('call', p.whole ? '(?R)' : '', { p, q });
    if (k === 'define') return seg('define', '', { p: {}, q, open: '(?(DEFINE)', inner: p.inner || [] });
    if (k === 'cond') return seg('cond', '', { p: { w: p.w, key: p.key, name: '', g: 0 }, q, open: p.w === 'look' ? '(?' : p.w === 'rec' ? '(?(R)' : '(?(1)', alts: p.alts || [[], []] });
    if (k === 'or') return seg('or', '', { p: {}, q, open: p.reset ? '(?|' : open === undefined ? '(?:' : open, alts: p.alts || [[], []] });
    const base = R.kindSrc(k, p, open, q);
    return seg(k, base === null ? '' : base, { p, q, open: open || (k === 'words' || k === 'range' ? '(?:' : ''), bad: base === null });
  };
  // a set cut by sets as one plain set, which every language reads; null when no field can show it
  R.plainSet = function (s) {
    let t; try { t = rxParse(s.base); } catch (e) { return null; }
    const neg = has(t.s, MAXCP), f = R.toField(neg ? csNot(t.s) : t.s);
    return f === null ? null : R.make(neg ? 'notof' : 'oneof', { chars: f }, s.q);
  };
  // an edit of one part: { p, q, open } of it; what is not named stays as written
  R.change = function (s, c) {
    if (c.q) { s.q = Object.assign({}, s.q, c.q); s.q.src = R.qSrc(s.q); }
    if (c.open !== undefined) { const was = s.open; s.open = c.open; if (!s.inner && s.k !== 'or') s.base = c.open + (was ? s.base.slice(was.length) : s.base + ')'); }
    if (c.p && s.k === 'look') { s.p = Object.assign({}, s.p, c.p); s.open = '(?' + (s.p.behind ? '<' : '') + (s.p.neg ? '!' : '='); } else if (c.p && (s.inner || s.alts || s.k === 'bref' || s.k === 'call')) s.p = Object.assign({}, s.p, c.p);
    else if (c.p) { s.p = Object.assign({}, s.p, c.p); const b = R.kindSrc(s.k, s.p, s.open, s.q); s.bad = b === null; s.base = b === null ? '' : b; if (s.p.script) delete s.p.script; s.nodes = []; s.node = null; }
    // (a text of several characters with a count: in brackets, or the count is of its last character)
    else if (c.q && s.k === 'fixed' && s.q.src && !s.open && Array.from(s.p.text).length > 1) { s.base = '(?:' + s.base + ')'; s.open = '(?:'; }
    s.changed = true;
    return s;
  };
  R.clone = (m) => ({ lead: m.lead, trail: m.trail, refs: m.refs, segs: m.segs.map(copySeg) });
  function copySeg(s) { return Object.assign({}, s, { p: Object.assign({}, s.p, s.p.list ? { list: s.p.list.slice() } : null, s.p.kinds ? { kinds: s.p.kinds.slice() } : null, s.p.cls ? { cls: s.p.cls.slice() } : null, s.p.cut ? { cut: s.p.cut.map((x) => Object.assign({}, x, { cls: x.cls.slice() })) } : null), q: Object.assign({}, s.q), inner: s.inner ? s.inner.map(copySeg) : undefined, alts: s.alts ? s.alts.map((l) => l.map(copySeg)) : undefined }); }
  // new ids for a copy (what it refers to inside itself, too)
  R.renew = (l) => { const to = {}; R.each(l, (s) => { to[s.id] = ++ids; }); R.each(l, (s) => { s.id = to[s.id]; if (s.p.key !== undefined && to[s.p.key] !== undefined) s.p.key = String(to[s.p.key]); if (R.nameOf(s.open)) s.open = '('; }); };
  const lists = (s) => (s.inner ? [s.inner] : s.alts || []);
  R.each = function (segs, f) { for (const s of segs) { f(s); for (const l of lists(s)) R.each(l, f); } };
  R.find = function (segs, id) { for (let i = 0; i < segs.length; i++) { if (segs[i].id === id) return { list: segs, i, s: segs[i] }; for (const l of lists(segs[i])) { const r = R.find(l, id); if (r) return r; } } return null; };

  // ------------------------------------------------------------ the groups that are kept: whose number is whose
  const isCap = (open) => open === '(' || /^\(\?(?:P?<[A-Za-z_]|')/.test(open); // regex-ok: how a bracket of a regular expression opens
  R.isCap = isCap;
  R.nameOf = (open) => { const m = /^\(\?(?:P?<|')([A-Za-z_]\w*)[>']$/.exec(open); return m ? m[1] : ''; }; // regex-ok: how a bracket of a regular expression opens
  R.capIds = (s) => capKeys([s], []);
  R.capCount = (s) => capKeys([s], []).length;
  // (each group by its number: [number, key]; the branches of (?|…) are numbered from the same number)
  function capNums(segs, n, out) {
    for (const s of segs) {
      if (s.k === 'raw') { if (s.node) { const w = (x) => { if (!x) return; if (x.t === 'grp' && x.cap) { out.push([++n, s.id + ':' + n]); } w(x.a); w(x.b); }; w(s.node); } continue; }
      if (isCap(s.open)) out.push([++n, String(s.id)]);
      if (s.k === 'or' && s.open === '(?|') { let top = n; for (const l of s.alts) top = Math.max(top, capNums(l, n, out)); n = top; } else for (const l of lists(s)) n = capNums(l, n, out);
    }
    return n;
  }
  // the keys by their numbers (of two with one number, the first)
  function capKeys(segs, out) { const l = []; capNums(segs, 0, l); for (const [n, k] of l) if (out[n - 1] === undefined) out[n - 1] = k; return out; }
  // what stands for a group: \1, its form again, "if it was there"
  const refers = (s) => s.k === 'bref' || s.k === 'call' && !s.p.whole || s.k === 'cond' && (s.p.w === 'g' || s.p.w === 'recg');
  R.refers = refers;
  // (\1 is kept as "that group": its number follows when a group is put before it)
  function refsOf(m) { const keys = capKeys(m.segs, []); R.each(m.segs, (s) => { if (refers(s) && s.p.key === undefined) s.p.key = keys[s.p.g - 1]; }); }
  const brefs = (n, out) => { if (!n) return out; if (n.t === 'bref' || n.t === 'call' && n.g) out.push(n); if (n.c) { if (n.c.look) brefs(n.c.look, out); else if (n.c.g) out.push(n.c); } brefs(n.a, out); brefs(n.b, out); return out; };
  R.numbers = (m) => { const o = {}, l = []; capNums(m.segs, 0, l); for (const [n, k] of l) o[k] = n; return o; };
  // after an edit: { text, tree } or { err, why }: why 'part' (a part not filled in yet), 'ref' (\1 would mean another group), 'read' (err)
  R.check = function (m) {
    let empty = null;
    R.each(m.segs, (s) => { if (!empty && (s.bad || s.inner && !s.inner.length || s.k === 'or' && (s.alts.length < (s.open === '(?|' ? 1 : 2) || s.alts.filter((l) => !l.length).length > 1))) empty = s; });
    if (empty) return { why: 'part', s: empty };
    if (!m.segs.length) return { why: 'none' };
    const keys = capKeys(m.segs, []);
    let lost = null;
    const nums = R.numbers(m);
    R.each(m.segs, (s) => {
      if (!refers(s)) return;
      const n = nums[String(s.p.key)] || 0, t = n ? R.find(m.segs, +s.p.key) : null, name = t ? R.nameOf(t.s.open) : ''; // num-ok: index
      if (!n) { lost = lost || s; return; }
      const fresh = s.k === 'cond' ? s.p.g !== n : s.base === '';
      if (!(s.p.name && s.p.name !== name || !s.p.name && s.p.g !== n || fresh)) return;
      const by = s.p.name || fresh && s.k !== 'bref' ? name : '';
      if (s.k === 'bref') s.base = s.p.name && name ? '\\k<' + name + '>' : '\\' + n; else if (s.k === 'call') s.base = by ? '(?&' + by + ')' : '(?' + n + ')'; else s.open = '(?(' + (s.p.w === 'recg' ? 'R' + (by ? '&' + by : n) : by ? '<' + by + '>' : n) + ')';
      s.p.name = s.k === 'bref' ? (s.p.name ? name : '') : by; s.p.n = s.p.name ? null : n; s.p.g = n; s.p.rel = false;
    });
    if (lost) return { why: 'ref', s: lost };
    const text = R.write(m);
    let tree;
    try { tree = rxParse(text); } catch (e) { return { why: 'read', err: e }; }
    const now = brefs(tree, []);
    let k = 0, ref = null;
    R.each(m.segs, (s) => { if (refers(s)) { const b = now[k++]; if (!ref && (!b || b.g !== nums[String(s.p.key)])) ref = s; } });
    // ((?-1) counts from where it is: written by its number, when a group is now in between)
    if (ref && ref.p.rel) { ref.p.rel = false; ref.base = '(?' + nums[String(ref.p.key)] + ')'; return R.check(m); }
    return ref ? { why: 'ref', s: ref } : { text, tree };
  };
  // after an edit: the parts as they are now read (what is under a (?i), a ^ that is now the start), with their old ids; texts side by side
  // that the reader joins stay the parts they were
  R.settle = function (m, text) {
    const now = R.read(text);
    const fit = (old, nw) => {
      const out = [];
      let i = 0;
      for (const s of nw) {
        if (s.k === 'group' && segSrc(s) === '(?:)' && !(old[i] && segSrc(old[i]) === '(?:)')) continue;
        const o = old[i];
        if (!o) return null;
        if (s.k === 'fixed' && !s.q.src && !s.open && o.k === 'fixed') {
          let t = '';
          while (i < old.length && old[i].k === 'fixed' && !old[i].q.src && !old[i].open && t.length < s.base.length) { t += old[i].base; old[i].ci = s.ci; out.push(old[i++]); }
          if (t !== s.base) return null;
          continue;
        }
        if (segSrc(o, false) !== segSrc(s, false)) return null;
        i++;
        // (one word, or the numbers 0 to 9, are the part that was chosen while it is on the screen)
        if (s.k !== o.k) { if (JSON.stringify(R.canon([s])) !== JSON.stringify(R.canon([o])) && !(o.k === 'words' && s.k === 'fixed') && !(o.k === 'range' && s.k === 'group')) { s.id = o.id; out.push(s); } else { o.ci = s.ci; out.push(o); } continue; }
        s.id = o.id;
        if (s.inner) { const inn = fit(o.inner, s.inner); if (inn) s.inner = inn; }
        if (s.alts) s.alts = s.alts.map((l, j) => fit(o.alts[j], l) || l);
        out.push(s);
      }
      return i === old.length ? out : null;
    };
    const l = fit(m.segs, now.segs);
    if (l) now.segs = l;
    // (the ids are the old ones now: each \1 is told its group again)
    R.each(now.segs, (x) => { if (refers(x)) x.p.key = undefined; });
    refsOf(now);
    return now;
  };
  // two lists of parts that say the same: the texts side by side as one, (?:abc) as abc, 0–9 as a digit
  R.canon = function (segs) {
    const out = [];
    for (const s of segs) {
      let k = s.k, p = {};
      const q = [s.q.min, s.q.max === Infinity ? -1 : s.q.max, s.q.lazy && s.q.src !== ''].concat(s.q.poss ? ['poss'] : []);
      if (k === 'raw') p = s.base;
      else if (k === 'none') { if (s.base === '' || s.base === '(?:)') continue; }
      else if (k === 'look' || k === 'atom') p = [s.p.behind, s.p.neg, R.canon(s.inner)];
      else if (k === 'bref' || k === 'call') p = [k, !!s.p.whole, s.p.key === undefined ? 0 : 1];
      else if (k === 'cond') p = [s.p.w, s.alts.map(R.canon)];
      else if (k === 'define') p = R.canon(s.inner);
      else if (k === 'keep' || k === 'gc' || k === 'gpos') p = k;
      else if (k === 'verb') p = s.p.v;
      else if (k === 'or' && s.open === '(?|') p = ['reset', s.alts.map(R.canon)];
      else if (k === 'place') p = s.p.w;
      else if (k === 'flags') p = [s.p.on, s.p.off];
      else if (k === 'prop') p = [s.p.name, s.p.neg];
      else if (k === 'set') p = JSON.stringify(rxParse(R.kindSrc('set', s.p)).s);
      else if (k === 'code') p = s.p.cp;
      else if (k === 'date') p = [s.p.order, s.p.sep, s.p.zero, s.p.leap];
      else if (k === 'note' || k === 'quote') p = s.p.text;
      else if (k === 'group') { p = R.canon(s.inner); if (!p.length && !isCap(s.open) && !s.q.src) continue; if (!isCap(s.open) && p.length === 1 && p[0].k === 'fixed' && !p[0].cap && p[0].q[0] === 1 && p[0].q[1] === 1) { k = 'fixed'; p = p[0].p; } }
      else if (k === 'or') { p = s.alts.map(R.canon); if (p.every((l) => l.length === 1 && l[0].k === 'fixed' && !l[0].cap && l[0].q[0] === 1 && l[0].q[1] === 1)) { k = 'words'; p = R.kindSrc('words', { list: p.map((l) => l[0].p) }, s.open || '(?:'); } }
      else if (k === 'words') p = R.kindSrc('words', s.p, s.open || '(?:');
      else if (k === 'fixed') p = s.p.text;
      else if (k === 'range') p = [s.p.lo, s.p.hi, String(s.p.lo).length === String(s.p.hi).length ? 'no' : s.p.zero];
      else if (k === 'oneof' || k === 'notof') p = csNorm(R.fromField(s.p.chars));
      else if (k === 'ja') p = JA.filter((x) => s.p.kinds.indexOf(x) >= 0);
      else if (k === 'any') p = '.';
      else p = s.p.how || '';
      const last = out[out.length - 1], cap = isCap(s.open) ? s.open : '';
      if (k === 'fixed' && !cap && q[0] === 1 && q[1] === 1 && last && last.k === 'fixed' && !last.cap && last.q[0] === 1 && last.q[1] === 1) last.p += p; else out.push({ k, p, q, cap });
    }
    return out;
  };

  // ------------------------------------------------------------ parts made from examples
  const kindOf = (c) => { const x = one(c); return x >= 48 && x <= 57 ? 'd' : has(SETS.up, x) ? 'U' : has(SETS.low, x) ? 'L' : has(SETS.hira, x) ? 'h' : has(SETS.kata, x) ? 'k' : has(SETS.kanji, x) ? 'j' : null; };
  // the runs of a string: letters of both cases together; mix: letters and digits together too
  function runs(t, mix) {
    const out = [];
    for (const c of Array.from(t)) {
      const k0 = kindOf(c), k = k0 === 'U' || k0 === 'L' ? (mix ? 'm' : 'a') : k0 === 'd' && mix ? 'm' : k0;
      const last = out[out.length - 1];
      if (k && last && last.k === k) { last.t += c; continue; }
      out.push({ k: k || 'x', t: c, at: out.reduce((n, r) => n + Array.from(r.t).length, 0) });
    }
    return out;
  }
  const shape = (r) => r.map((x) => x.k).join('');
  // { segs } or { odd: [{ line, i, want, got }] } — the examples of another shape than most, and where (want, got: runs; null at the end)
  R.fromExamples = function (lines) {
    const ex = Array.from(new Set(lines.filter((x) => x !== '')));
    if (!ex.length) return { none: true };
    for (const mix of [false, true]) {
      const rs = ex.map((t) => runs(t, mix)), by = new Map();
      rs.forEach((r) => by.set(shape(r), (by.get(shape(r)) || 0) + 1));
      if (by.size === 1) return { segs: fromRuns(rs, ex.length), n: ex.length };
      if (!mix && new Set(ex.map((t) => shape(runs(t, true)))).size > 1) {
        // (most of them, the first when as many)
        let most = shape(rs[0]);
        for (const [s, n] of by) if (n > by.get(most)) most = s;
        const m = rs.find((r) => shape(r) === most);
        return { like: ex[rs.indexOf(m)], odd: rs.map((r, j) => ({ r, line: ex[j] })).filter((x) => shape(x.r) !== most).map((x) => { let i = 0; while (i < m.length && i < x.r.length && m[i].k === x.r[i].k) i++; return { line: x.line, i, want: m[i] || null, got: x.r[i] || null, at: x.r[i] ? x.r[i].at : Array.from(x.line).length }; }) };
      }
    }
    return { none: true };
  };
  function fromRuns(rs, n) {
    const out = [];
    let text = '';
    const flush = () => { if (text) { out.push(R.make('fixed', { text })); text = ''; } };
    rs[0].forEach((r0, i) => {
      const all = rs.map((r) => r[i].t), same = all.every((t) => t === all[0]), ls = all.map((t) => Array.from(t).length), q = { min: Math.min(...ls), max: Math.max(...ls) };
      const chars = Array.from(new Set(Array.from(all.join(''))));
      const how = chars.some((c) => kindOf(c) === 'U') ? (chars.some((c) => kindOf(c) === 'L') ? 'both' : 'up') : 'low';
      if (r0.k === 'x') { if (same) { text += all[0]; return; } flush(); const f = R.toField(chars.map((c) => [one(c), one(c)])); out.push(f === null ? R.make('any', {}, q) : R.make('oneof', { chars: f }, q)); return; }
      // (letters that every example has, of two or more: a text, as ID-)
      if (r0.k === 'a' && same && n > 1) { text += all[0]; return; }
      flush();
      out.push(r0.k === 'd' ? R.make('digit', {}, q) : r0.k === 'a' ? R.make('letter', { how }, q) : r0.k === 'm' ? R.make('alnum', { how }, q) : R.make('ja', { kinds: [{ h: 'hira', k: 'kata', j: 'kanji' }[r0.k]] }, q));
    });
    flush();
    return out;
  }

  // ------------------------------------------------------------ strings that a part takes, and examples at the edges
  // the shortest string of a node; null when it cannot be told (a back reference)
  function shortest(n) {
    switch (n.t) {
      case 'set': return String.fromCodePoint(pickChar(n.s));
      case 'cat': { const a = shortest(n.a), b = shortest(n.b); return a === null || b === null ? null : a + b; }
      case 'or': { const a = shortest(n.a), b = shortest(n.b); return a === null ? b : b === null ? a : Array.from(b).length < Array.from(a).length ? b : a; }
      case 'grp': case 'atom': return shortest(n.a);
      case 'star': return '';
      case 'rep': { if (!n.min) return ''; const a = shortest(n.a); return a === null ? null : a.repeat(n.min); }
      case 'bref': case 'empty': case 'call': case 'cond': return null;
      case 'gc': return 'a';
      case 'define': return '';
    }
    return ''; // (the places: they take nothing; whether they hold is for the matcher to say)
  }
  R.shortest = shortest;
  const PICK = Array.from('1a A-_.,あア漢').map(one);
  function pickChar(s) { for (const c of PICK) if (has(s, c)) return c; for (const [a, b] of s) for (let c = a; c <= Math.min(b, a + 200); c++) if (shown(c)) return c; return s[0][0]; }
  // the i-th unit of a part (one of its count). KEPT: what the groups that are kept took in this string, for "the same again"
  let KEPT = {}, CAPS = {}, CALLS = 0;
  // (segs: the boxes, for the forms that are used again)
  R.anew = (segs) => { KEPT = {}; CALLS = 0; if (segs) { CAPS = {}; R.each(segs, (s) => { if (isCap(s.open)) CAPS[s.id] = s; }); } };
  const TAKES_NOTHING = { place: 1, look: 1, flags: 1, note: 1, none: 1, define: 1, keep: 1, gpos: 1, verb: 1 };
  R.takesNothing = (s) => !!TAKES_NOTHING[s.k];
  function unit(s, i) {
    if (TAKES_NOTHING[s.k]) return '';
    const cyc = (t) => Array.from(t)[i % Array.from(t).length];
    switch (s.k) {
      case 'digit': return cyc('1234567890');
      case 'letter': return cyc(s.p.how === 'up' ? 'ABCDE' : 'abcde');
      case 'alnum': return cyc(s.p.how === 'up' ? 'A1B2C3' : 'a1b2c3');
      case 'space': return ' ';
      case 'any': return cyc('abc');
      case 'ja': return cyc(s.p.kinds[0] === 'hira' ? 'あいう' : s.p.kinds[0] === 'kata' ? 'アイウ' : '漢字山');
      case 'fixed': return s.p.text;
      case 'words': return s.p.list[0];
      case 'range': return numText(s.p.lo, s.p);
      case 'never': return null;
      case 'nl': return '\n';
      case 'gc': return cyc('abc');
      // (the form again: what the group itself would be, one level deep; a condition: its first case, else the second)
      case 'call': { const g = s.p.whole || CALLS > 2 ? null : CAPS[s.p.key]; if (!g) return ''; CALLS++; const was = Object.assign({}, KEPT), t = unit(g, 0); KEPT = was; CALLS--; return t; }
      case 'cond': { const yes = s.p.w === 'g' ? KEPT[s.p.key] !== undefined && KEPT[s.p.key] !== '' : CALLS > 0, l = s.alts[s.p.w === 'look' ? 1 + i % 2 : yes ? 0 : 1]; let t = ''; for (const x of l) { const u = some(x); if (u === null) return null; t += u; } return t; }
      case 'quote': return s.p.text;
      case 'code': return String.fromCodePoint(s.p.cp);
      case 'date': return Array.from(s.p.order).map((c) => (c === 'y' ? '2026' : c === 'm' ? '12' : ['31', '24', '15'][i % 3])).join(s.p.sep);
      case 'bref': return KEPT[s.p.key] === undefined ? '' : KEPT[s.p.key];
      case 'prop': case 'set': { const n = rxParse(R.kindSrc(s.k, s.p)); return String.fromCodePoint(pickChar(n.s)); }
      case 'oneof': case 'notof': { const f = R.fromField(s.p.chars); return String.fromCodePoint(pickChar(s.k === 'notof' ? csNot(f) : f)); }
      case 'or': { let t = null; for (const l of s.alts) { let u = ''; for (const x of l) { const v = some(x); u = u === null || v === null ? null : u + v; } if (u !== null && (t === null || u.length > t.length)) t = u; } return t; }
      case 'group': case 'atom': { let t = ''; for (const x of s.inner) { const u = some(x); if (u === null) return null; t += u; } return t; }
    }
    return s.node ? shortest(s.node) : '';
  }
  function times(s, n) { let t = ''; for (let i = 0; i < n; i++) { const u = unit(s, i); if (u === null) return null; t += u; } return t; }
  R.some = (s) => some(s); R.unit = (s, i) => unit(s, i); R.kindOf = (c) => kindOf(c);
  const some = (s) => { const t = s.k === 'raw' ? unit(s, 0) : times(s, s.q.min || (s.q.max > 0 ? 1 : 0)); if (isCap(s.open)) KEPT[s.id] = s.q.min > 1 ? unit(s, s.q.min - 1) : t; return t; };
  R.keep = (s, t) => { if (isCap(s.open)) KEPT[s.id] = t; return t; };
  const WIDE = (t) => t.replace(/[0-9]/g, (c) => String.fromCodePoint(one(c) + 0xfee0));
  const SWAP = (t) => t.replace(/[a-z]+|[A-Z]+/g, (w) => (/[a-z]/.test(w) ? w.toUpperCase() : w.toLowerCase()));
  // candidates of examples: [{ t, why, s }] (s: the part changed). Nothing is said of whether they match: the matcher tells
  R.edges = function (m, tree) {
    R.anew(m.segs);
    const segs = m.segs, out = [], pieces = segs.map(some);
    const put = (t, why, s, n) => { if (t !== null && t !== '' && t.length <= 200 && !out.some((x) => x.t === t)) out.push({ t, why, s, n }); };
    if (pieces.every((x) => x !== null)) {
      const base = pieces.join(''), at = (i, t) => (t === null ? null : pieces.slice(0, i).join('') + t + pieces.slice(i + 1).join(''));
      if (!tree.js) put(shortest(tree), 'short'); else put(base, 'short');
      segs.forEach((s, i) => {
        if (s.k !== 'range' || s.q.src || isCap(s.open) && tree.js) return;
        put(at(i, numText(s.p.hi, s.p)), 'last', s, s.p.hi); put(at(i, numText(s.p.hi + 1, s.p)), 'over', s, s.p.hi + 1);
        if (s.p.lo > 0) put(at(i, numText(s.p.lo - 1, s.p)), 'under', s, s.p.lo - 1);
      });
      const max = segs.map((s, i) => (s.k !== 'raw' && s.k !== 'bref' && !TAKES_NOTHING[s.k] && s.q.max !== Infinity && s.q.max <= 60 ? times(s, s.q.max) : s.k !== 'raw' && s.k !== 'bref' && s.q.max === Infinity ? times(s, Math.max(3, s.q.min + 2)) : pieces[i]));
      if (max.every((x) => x !== null)) put(max.join(''), 'most');
      segs.forEach((s, i) => {
        if (s.k === 'raw' || TAKES_NOTHING[s.k] || s.k === 'fixed' && !s.q.src || s.k === 'range' && !s.q.src || s.k === 'words' && !s.q.src) return;
        if (s.q.min >= 1) put(at(i, times(s, s.q.min - 1)), 'less', s, s.q.min - 1);
        if (s.q.max !== Infinity && s.q.max < 60) put(at(i, times(s, s.q.max + 1)), 'more', s, s.q.max + 1);
      });
      if (/[0-9]/.test(base)) put(WIDE(base), 'wide');
      if (/[A-Za-z]/.test(base)) put(SWAP(base), 'case');
      put(base + ' ', 'after'); put(' ' + base, 'before'); put(base + '\n', 'line');
      // (a string one character away from the shortest)
      const w = Array.from(shortest(tree) || base);
      if (w.length && w.length <= 40) { put(w.slice(0, -1).join(''), 'near'); put(w.slice(0, -1).concat(/[0-9]/.test(w[w.length - 1]) ? 'a' : '1').join(''), 'near'); }
    }
    return out;
  };
  // at most three that match and three that do not, those that tell most first; ok: what the matcher said of each; seen: the examples there are
  const ORDER = ['over', 'less', 'more', 'last', 'short', 'most', 'wide', 'under', 'near', 'case', 'after', 'before', 'line'];
  R.pickEdges = function (cands, ok, seen, n) {
    const l = cands.map((c, i) => Object.assign({ ok: ok[i] }, c)).filter((c) => seen.indexOf(c.t) < 0);
    // (one of each reason first; then the others)
    const rank = (c, i) => ORDER.indexOf(c.why) + 20 * l.slice(0, i).filter((x) => x.why === c.why && x.ok === c.ok).length;
    const r = l.map((c, i) => ({ c, r: rank(c, i) })).sort((a, b) => a.r - b.r).map((x) => x.c);
    return { yes: r.filter((c) => c.ok).slice(0, n || 3), no: r.filter((c) => !c.ok).slice(0, n || 3) };
  };

  // ------------------------------------------------------------ where a string stops
  // { i, upto, rest } the part i that did not go on, what was read before it and what is left; i = the number of parts: all matched, and
  // something is left. null when it cannot be told (what only the RegExp of the page matches)
  R.stopAt = function (m, line, find) {
    const cps = Array.from(line).slice(0, 300), segs = m.segs;
    const Ms = [];
    let src = '';
    for (let k = 0; k < segs.length; k++) {
      src = joinSegs(segs.slice(0, k + 1));
      let t; try { t = rxParse(src); } catch (e) { return null; }
      let f = null;
      if (t.js) { f = window.QIT._.rxbt && window.QIT._.rxbt.tester(t, { js: !t.own }); if (!f) return null; } else { const M = C.pikeCompile(t); f = (x) => C.rxMatches(M, x, true, 1).list.length > 0; }
      Ms.push(f);
    }
    let best = { i: 0, from: 0, to: 0 };
    for (let from = 0; from <= (find ? cps.length : 0); from++) {
      for (let k = segs.length - 1; k >= best.i; k--) {
        let to = -1;
        for (let e = cps.length; e >= from && to < 0; e--) if (Ms[k](cps.slice(from, e).join(''))) to = e;
        if (to >= 0) { if (k + 1 > best.i || to - from > best.to - best.from) best = { i: k + 1, from, to }; break; }
      }
    }
    // (looks are held against what follows them: a string that stops at one is said to stop there)
    return { i: best.i, upto: cps.slice(best.from, best.to).join(''), rest: cps.slice(best.to).join('') };
  };

  // ------------------------------------------------------------ writings that often go wrong
  // [{ id, sure, fix, a, b … }]: fix: the expression put right (null: none offered); match(tree, text, whole) → true or false
  const digity = (s) => s && (s.k === 'digit' || s.k === 'range' || s.k === 'fixed' && /^[0-9]+$/.test(s.p.text) || s.k === 'group' && s.inner.length > 0 && digity(s.inner[0]) && digity(s.inner[s.inner.length - 1]));
  const edge = (s, last) => (s && s.k === 'group' ? edge(s.inner[last ? s.inner.length - 1 : 0], last) : s);
  R.warnings = function (m, tree, find) {
    const out = [], text = R.write(m), segs = m.segs;
    const matches = (t, x, whole) => { try { const tr = typeof t === 'string' ? rxParse(t) : t; return tr.js ? null : C.rxMatches(C.pikeCompile(tr), x, whole, 5); } catch (e) { return null; } };
    const edited = (f) => { const c = R.clone(m); f(c); const r = R.check(c); return r.text === undefined ? null : r.text; };
    // 1. "." where a point is meant: between digits (1.5, 192.168…), or before the end of a name of the net after an @
    const dots = [];
    const dotsIn = (list) => list.forEach((s, i) => {
      for (const l of lists(s)) dotsIn(l);
      if (s.k !== 'any' || s.q.src) return;
      const a = edge(list[i - 1], true), b = edge(list[i + 1], false);
      if (digity(a) && digity(b) || /@/.test(text) && b && b.k === 'fixed' && /^[a-z]{2,4}$/.test(b.p.text)) dots.push(s.id);
      // (\d{1,3}. counted, before digits: the parts of an IP address)
    });
    dotsIn(segs);
    R.each(segs, (s) => { if (s.k === 'group' && s.q.max > 1 && s.inner.length > 1) { const z = s.inner[s.inner.length - 1]; if (z.k === 'any' && !z.q.src && digity(s.inner[0]) && digity(edge(s.inner[s.inner.length - 2], true)) && dots.indexOf(z.id) < 0) dots.push(z.id); } });
    if (dots.length) out.push({ id: 'dot', sure: false, fix: edited((c) => R.each(c.segs, (s) => { if (dots.indexOf(s.id) >= 0) { s.k = 'fixed'; s.p = { text: '.' }; s.base = '\\.'; s.node = null; } })) });
    // 2. found inside a longer number
    const f0 = segs[0], fz = segs[segs.length - 1];
    if (find && segs.length && !tree.js && digity(edge(f0)) && digity(edge(fz, true))) {
      const one0 = segs.map(some);
      if (one0.every((x) => x !== null)) {
        const w = one0.join(''), long = '9' + w + '9', r = matches(tree, long, false);
        const hit = r && r.list.find((x) => x.s > 0 || x.e < r.cps.length);
        if (hit && matches(tree, w, true) && matches(tree, w, true).list.length) {
          const fix = m.lead + '\\b' + joinSegs(segs) + '\\b' + m.trail, f = matches(fix, long, false);
          out.push({ id: 'inside', sure: true, a: Array.from(long).slice(hit.s, hit.e).join(''), b: long, fix: f && !f.list.length ? fix : null });
        }
      }
    }
    // 3. [A-z]
    const ch = tree.chars && tree.src === text.slice(m.lead.length, text.length - m.trail.length) ? tree.chars : null;
    const bad = [];
    if (ch) for (const n of C.rxSetNodes(tree)) if (n.kind === 'class') for (let i = n.p0 + 1; i + 2 < n.p1; i++) { if (ch[i] === '\\') { i++; continue; } if (ch[i] === 'A' && ch[i + 1] === '-' && ch[i + 2] === 'z') { bad.push(i); i += 2; } }
    if (bad.length) { const c = ch.slice(); for (const i of bad) c[i + 2] = 'Za-z'; out.push({ id: 'Az', sure: true, fix: m.lead + c.join('') + m.trail }); }
    // 4. ^a|b$
    if (ch && tree.mixedAnch && tree.t === 'or' || ch && tree.t === 'or' && tree.anchS !== tree.anchE) {
      const br = flat(tree, 'or'), src = ch.join('');
      const starts = /^\^/.test(src), ends = /\$$/.test(src) && !/(?:^|[^\\])(?:\\\\)*\\\$$/.test(src), inner = src.slice(1, -1);
      let t2 = null; try { t2 = rxParse(inner); } catch (e) { t2 = null; }
      if (starts && ends && t2 && t2.t === 'or' && !t2.mixedAnch && !t2.anchS && !t2.anchE) out.push({ id: 'or', sure: true, a: ch.slice(br[0].p0, br[0].p1).join('').replace(/^\^/, ''), b: ch.slice(br[br.length - 1].p0, br[br.length - 1].p1).join('').replace(/\$$/, ''), fix: m.lead + '^(?:' + inner + ')$' + m.trail });
    }
    // 5. the empty string matches
    const e0 = matches(tree, '', true);
    if (e0 && e0.list.length && !/^[\^$]*$/.test(text)) {
      const eat = segs.filter((s) => s.k !== 'raw');
      out.push({ id: 'empty', sure: true, fix: eat.length === 1 && eat[0].q.min === 0 && !(eat[0].k === 'group') ? edited((c) => R.change(R.find(c.segs, eat[0].id).s, { q: { min: 1, max: eat[0].q.max } })) : null });
    }
    // 6. (a+)+: a repeat of a repeat takes more and more time in a program that goes back (JavaScript, Python, Java)
    const nullable = (s) => s.q.min === 0;
    const slow = [];
    R.each(segs, (s) => {
      if (s.k !== 'group' || s.q.max !== Infinity || !s.inner.length) return;
      const need = s.inner.filter((x) => !(x.k !== 'raw' && nullable(x))), loop = s.inner.filter((x) => x.k !== 'raw' && x.q.max === Infinity);
      if (s.inner.length === 1 && loop.length === 1) slow.push([s, loop[0]]); else if (loop.length && need.length <= 1 && (!need.length || need[0] === loop[0])) slow.push([s, null]);
    });
    if (slow.length) {
      const [s, x] = slow[0];
      const fix = x && !x.q.lazy && !s.q.lazy && s.q.min <= 1 && x.q.min <= 1 ? edited((c) => { const g = R.find(c.segs, s.id).s, i = R.find(c.segs, x.id).s; if (!i.q.min) R.change(g, { q: { min: 0 } }); R.change(i, { q: { min: 1, max: 1, lazy: false } }); }) : null;
      out.push({ id: 'slow', sure: true, a: segSrc(s), kept: isCap(s.open), fix });
    }
    // 7. .* to the end of the line
    if (find) {
      const i = segs.findIndex((s, j) => s.k === 'any' && s.q.max === Infinity && !s.q.lazy && segs[j + 1] && segs[j + 1].k === 'fixed' && !segs[j + 1].q.src);
      if (i >= 0) out.push({ id: 'greedy', sure: false, a: segSrc(segs[i]), b: segs[i + 1].p.text, fix: edited((c) => R.change(c.segs[i], { q: { lazy: true } })) });
    }
    // 8. a space at an end, which is not seen
    const core = text.slice(m.lead.length, text.length - m.trail.length), t8 = /^[ \t\u3000\u00a0]*/.exec(core)[0], z8 = t8.length === core.length ? '' : /(?:[^\\]|^)([ \t\u3000\u00a0]+)$/.exec(core);
    if (t8 && t8.length < core.length || z8) { const fix = core.slice(t8.length, core.length - (z8 ? z8[1].length : 0)); let ok = true; try { rxParse(fix); } catch (e) { ok = false; } out.push({ id: 'space', sure: false, at: t8 && z8 ? 'both' : t8 ? 'start' : 'end', fix: ok ? m.lead + fix + m.trail : null }); }
    // 9. read in another way by another language: {,5}; \d of Python takes ５ too
    if (ch) {
      const c = ch.slice(); let n = 0;
      const w = (x) => { if (!x) return; if (x.t === 'rep') { const at = x.a.p1; if (ch[at] === '{' && ch[at + 1] === ',') { c[at] = '{0'; n++; } } w(x.a); w(x.b); };
      w(tree);
      if (n) out.push({ id: 'comma', sure: true, fix: m.lead + c.join('') + m.trail });
      if (C.rxSetNodes(tree).some((x) => x.kind === '\\d')) out.push({ id: 'wide', sure: true, low: true, fix: null });
    }
    return out.filter((x) => x.fix !== text);
  };
})();
