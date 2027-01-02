// Regular expressions put together from parts (it-rxb.js, D-260), without a page: node tests/regex/parts.cjs [--n 10000]
//   RB01 random expressions: read as parts and written back, the same characters (and the model says the same after a second reading)
//   RB02 each part written anew from what its kind says: the same strings match, by the matcher of the tool and by JavaScript's RegExp
//   RB03 parts made at random → the expression → parts: the same parts
//   RB04 random edits (take out, move, a new part, another count): the characters of every other part unchanged, and read as they were
//   RB05 every range lo to hi of 0 to 300, the three ways of a 0 before: only the numbers of the range match (all counted), and it reads back
//   RB06 parts from examples; RB07 the examples at the edges; RB08 the writings that go wrong: what is said and what is not; RB09 where it stops
const { conv: C, rxb: R } = require('./load.cjs')();
const N = Number((process.argv.join(' ').match(/--n (\d+)/) || [])[1] || 10000);
let failed = 0, done = 0;
const check = (id, name, ok, more) => { done++; if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (ok ? '' : '  ' + JSON.stringify(more).slice(0, 900))); };
const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const RAW = {};
const js = (t) => { const src = C.rxSource(t, 'js', {}); return new RegExp('^(?:' + src + ')$', 'u'); };
const BTT = require('./load.cjs').bt;
const whole = (t, x) => t.js ? BTT.tester(t)(x) : C.rxMatches(C.pikeCompile(t), x, true, 1).list.length > 0;
const plain = (x) => JSON.stringify(R.canon(x));

// ---- random expressions, with every writing the reader of the tool knows
const ATOMS = ['a', 'b', '0', '1', '-', ' ', 'é', 'あ', '漢', '.', '\\d', '\\w', '\\s', '\\D', '\\W', '\\S', '[ab]', '[^a]', '[a-z]', '[A-Z]', '[A-Za-z]', '[0-9a-z]', '[0-9]', '[a\\-\\]]', '[^"\\n]', '[\\w.-]', '\\.', '\\-', '\\/', '\\n', '\\t', '\\x61', '\\u0062',
  '[ぁ-ん]', '[ァ-ヺー]', '\\p{L}', '\\p{Script=Hiragana}', '[[:alpha:]]', '(?:1[0-2]|[1-9])', '(0[1-9]|1[0-2])', '(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)', '(cat|dog)', '(?:ab)', '(?:a|b|)', 'ε', '\\b', '\\B', '^', '$', '\\A', '\\R', '(?#x)', '(?i)', '(?-i)', '(?=a)', '(?!b)', '(?<=a)', '(?>a+)', '[A-z]', '\\?', '\\{', '[+*]', '1\\d', '[!-~]'];
const Q = ['', '', '', '', '*', '+', '?', '{2}', '{1,3}', '{,2}', '{2,}', '*?', '+?', '{0,1}', '{1}', '++'];
function gen(r, d) {
  const pick = (a) => a[Math.floor(r() * a.length)], x = r();
  const q = (t) => t + (/^(?:\\[bBA]|\^|\$|\(\?[#=!<i-].*)$/.test(t) ? '' : pick(Q));
  if (d <= 0 || x < 0.35) return q(pick(ATOMS));
  if (x < 0.7) return gen(r, d - 1) + gen(r, d - 1);
  if (x < 0.78) return '(' + gen(r, d - 1) + '|' + gen(r, d - 1) + ')';
  if (x < 0.82) return gen(r, d - 1) + '|' + gen(r, d - 1);
  if (x < 0.9) return '(?:' + gen(r, d - 1) + ')' + pick(Q);
  if (x < 0.96) return '(' + gen(r, d - 1) + ')' + pick(Q) + (r() < 0.3 ? '\\1' : '');
  return '(?i:' + gen(r, d - 1) + ')' + pick(Q);
}
const CH = ['a', 'b', 'A', 'z', '0', '1', '2', '-', ' ', '.', 'é', 'あ', '漢', 'ア', '\n', 'cat', '12', '_'];
const str = (r, n) => { let s = ''; for (let k = Math.floor(r() * n); k > 0; k--) s += CH[Math.floor(r() * CH.length)]; return s; };
{
  const bad = [], bad2 = [], kinds = {}; let n = 0, tried = 0, cmp = 0, hits = 0, edits = 0; const bad4 = [];
  for (let seed = 1; n < N; seed++) {
    const r = rng(seed), e = gen(r, 1 + Math.floor(r() * 4)); tried++;
    let t; try { t = C.rxParse(e); } catch (x) { continue; }
    n++;
    let m; try { m = R.read(e); } catch (x) { bad.push([seed, e, String(x && x.stack).slice(0, 200)]); continue; }
    if (R.write(m) !== e || R.check(m).text !== e) { bad.push([seed, e, R.write(m)]); continue; }
    if (plain(R.read(e).segs) !== plain(m.segs)) bad.push([seed, e, 'second reading']);
    R.each(m.segs, (s) => { kinds[s.k] = (kinds[s.k] || 0) + 1; if (s.k === 'raw' && Object.keys(RAW).length < 12) RAW[s.base + ' / ' + s.why] = e; });
    // RB02
    const c = R.clone(m);
    R.each(c.segs, (s) => { if (!/^(?:raw|group|or|look|atom|bref|note)$/.test(s.k) && !(s.k === 'any' && s.p.nl) && !s.p.script) R.change(s, { p: {}, q: {} }); });
    const w = R.write(c);
    try {
      const t2 = C.rxParse(w);
      { const BT = require('./load.cjs').bt, whole = (tr, x) => (tr.js ? BT.tester(tr)(x) : C.rxMatches(C.pikeCompile(tr), x, true, 1).list.length > 0), J = (tr) => { try { return js(tr); } catch (x) { return null; } }, j1 = J(t), j2 = J(t2); if (j1 && j2) for (let k = 0; k < 12; k++) { const x = k ? str(r, 6) : R.shortest(t) || ''; const v = [whole(t, x), whole(t2, x), j1.test(x), j2.test(x)]; cmp++; if (v[0]) hits++; if (new Set(v).size > 1) { bad2.push([seed, e, w, x, v]); break; } } }
      if (plain(R.read(w).segs) !== plain(m.segs)) bad2.push([seed, e, w, 'other parts', plain(R.read(w).segs), plain(m.segs)]);
    } catch (x) { bad2.push([seed, e, w, String(x && (x.en || x.stack)).slice(0, 200)]); }
    // RB04
    if (seed % 2 === 0 && m.segs.length > 1 && bad4.length < 9) {
      const d = R.clone(m), L = d.segs, i = Math.floor(r() * L.length), how = Math.floor(r() * 4), was = new Map(L.map((s) => [s.id, R.segSrc(s, L.length === 1)])), touched = L[i].id;
      if (how === 0) L.splice(i, 1); else if (how === 1) { const s = L.splice(i, 1)[0]; L.splice(Math.floor(r() * (L.length + 1)), 0, s); } else if (how === 2) L.splice(i, 0, R.make('fixed', { text: '1' })); else if (L[i].k !== 'raw') R.change(L[i], { q: { min: 2, max: 3 } });
      const k = R.check(d);
      if (k.text !== undefined) {
        edits++;
        const pl = R.places(d);
        for (const x of pl.l) if (!/\\1/.test(e) && x.s.id !== touched && was.has(x.s.id) && k.text.slice(x.a, x.b) !== was.get(x.s.id)) bad4.push([seed, e, how, k.text]);
        // (as it was read, but under another (?i) or as a ^ of the whole: those are read by what is before them)
        if (!/\(\?[i-]|[\^$]|\\A|\||[ε]/.test(e)) { const got = plain(R.read(k.text).segs), want = plain(L); if (got !== want) bad4.push([seed, e, how, k.text, got, want]); }
      }
    }
  }
  check('RB01', n + ' random expressions (of ' + tried + '): parts and back, the same characters; ' + JSON.stringify(kinds), !bad.length, bad.slice(0, 4));
  check('RB01b', 'every part has a kind of its own (none kept only as written)', !kinds.raw, RAW);
  check('RB02', cmp + ' strings (' + hits + ' match) with each part written anew: the same, by the tool and by RegExp', !bad2.length && hits > cmp / 20, [bad2.length, bad2.slice(0, 4)]);
  check('RB04', edits + ' edits: the other parts keep their characters and their meaning', !bad4.length && edits > N / 20, [bad4.length, bad4.slice(0, 3)]);
}
{ // RB03
  const bad = [];
  for (let seed = 1; seed <= N; seed++) {
    const r = rng(seed * 7), pick = (a) => a[Math.floor(r() * a.length)];
    const q = () => pick([{}, {}, {}, { min: 0, max: 1 }, { min: 1, max: Infinity }, { min: 0, max: Infinity }, { min: 3, max: 3 }, { min: 1, max: 4 }, { min: 2, max: Infinity }, { min: 1, max: Infinity, lazy: true }]);
    const part = (d) => {
      const k = pick(['digit', 'letter', 'alnum', 'space', 'fixed', 'oneof', 'notof', 'words', 'range', 'any', 'ja'].concat(d > 0 ? ['group', 'or'] : []));
      const lo = Math.floor(r() * 400), p = { letter: { how: pick(['both', 'up', 'low']) }, alnum: { how: pick(['both', 'up', 'low']) }, fixed: { text: pick(['-', 'ID', '(a+b)*', '1', '^$', 'あ', '\\d', 'ε', 'a|b', '[x]', '{2}']) }, oneof: { chars: pick(['ab', '+-', 'a-z_', ']^\\', '-', '[:', 'α-ω', '0-5']) }, notof: { chars: pick(['"', '"↵', 'a-z', '^', ',']) },
        words: { list: pick([['cat', 'dog'], ['a', 'ab', 'abc'], ['1', '2'], ['x|y', 'z*'], ['.jpg', '.png']]) }, range: { lo, hi: lo + 1 + Math.floor(r() * (r() < 0.5 ? 20 : 3000)), zero: pick(['no', 'opt', 'pad']) }, ja: { kinds: pick([['hira'], ['kata'], ['kanji'], ['hira', 'kata', 'kanji']]) }, group: null }[k] || {};
      if (k === 'group') return R.make('group', { inner: Array.from({ length: 2 + Math.floor(r() * 2) }, () => part(d - 1)) }, q(), pick(['(?:', '(']));
      if (k === 'or') return R.make('or', { alts: Array.from({ length: 2 + Math.floor(r() * 2) }, () => [R.make('letter', { how: 'both' }, q()), part(d - 1)]) }, q(), pick(['(?:', '(']));
      return R.make(k, p, q(), k === 'words' || k === 'range' ? pick(['(?:', '(']) : undefined);
    };
    const L = Array.from({ length: 1 + Math.floor(r() * 4) }, () => part(2)), t = R.write({ lead: '', trail: '', segs: L });
    try {
      const ck = R.check({ lead: '', trail: '', segs: L }); if (ck.text !== t) { if (!(ck.err && /Up to|A count/.test(ck.err.en))) bad.push([seed, t, ck.why, ck.err && ck.err.en]); continue; }
      // (a list of words that is one text, and a group of digits alone, are told as what they are)
      const got = plain(R.read(t).segs), want = plain(L); if (got !== want) bad.push([seed, t, got, want]);
    } catch (x) { bad.push([seed, t, String(x && x.stack).slice(0, 300)]); }
  }
  check('RB03', N + ' lists of parts → the expression → the same parts', !bad.length, [bad.length, bad.slice(0, 4)]);
}
{ // RB05
  const bad = []; let n = 0;
  const all = []; for (let v = 0; v <= 420; v++) { const s = String(v); for (let w = s.length; w <= 4; w++) all.push([s.padStart(w, '0'), v]); } all.push(['', -1], ['1a', -1], ['1000', 1000], ['3000', 3000]);
  for (const zero of ['no', 'opt', 'pad']) for (let lo = 0; lo <= 300; lo++) for (let hi = lo; hi <= 300; hi++) {
    const src = R.rangeSrc(lo, hi, zero), re = new RegExp('^(?:' + src + ')$'), W = String(hi).length;
    n++;
    for (const [s, v] of all) { const L = String(v).length, ok = v >= lo && v <= hi && (zero === 'no' ? s.length === L : zero === 'pad' ? s.length === W : s.length <= W); if (re.test(s) !== ok) { bad.push([lo, hi, zero, src, s]); break; } }
    // (read back; one number alone is that text)
    if (hi > lo && n % 7 === 0) { const s = R.read('(?:' + src + ')').segs[0], z = String(lo).length === W ? 'no' : zero; if (!(s.k === 'range' && s.p.lo === lo && s.p.hi === hi && s.p.zero === z) && !(s.k === 'group' && s.inner.length === 1 && s.inner[0].k === 'digit')) bad.push([lo, hi, zero, src, s.k, s.p]); }
  }
  check('RB05', n + ' ranges on ' + all.length + ' strings each: only the numbers of the range', !bad.length, [bad.length, bad.slice(0, 5)]);
  // in a search the longest is taken: 12 whole, not its 1
  const m = C.rxMatches(C.pikeCompile(C.rxParse('(?:' + R.rangeSrc(1, 12, 'no') + ')')), 'x12y3', false, 9).list.map((x) => [x.s, x.e]);
  check('RB05b', 'a search takes 12 whole', JSON.stringify(m) === '[[1,3],[4,5]]', m);
}
{ // RB06
  const ex = (l) => { const f = R.fromExamples(l); return f.segs ? R.write({ lead: '', trail: '', segs: f.segs }) : f.odd ? f.odd.map((o) => [o.line, o.i, o.want && o.want.t, o.got && o.got.t]) : 'none'; };
  const T = [[['03-1234-5678', '090-1234-5678', '0120-12-3456'], '\\d{2,4}-\\d{2,4}-\\d{4}'], [['ID-0012', 'ID-0345'], 'ID-\\d{4}'], [['A1B2', 'Z9'], '[0-9A-Z]{2,4}'], [['2026-12-31', '2026/01/02'], '\\d{4}[/\\-]\\d{2}[/\\-]\\d{2}'], [['abc'], '[a-z]{3}'], [['1.5', '20.25'], '\\d{1,2}\\.\\d{1,2}'],
    [['東京都', '大阪府'], '[々一-鿿]{3}'], [['12-34', '56-78', '12-34-56'], [['12-34-56', 3, null, '-']]], [['12-34', '5678', '99-11'], [['5678', 1, '-', null]]], [[], 'none']];
  const bad = T.filter(([l, want]) => JSON.stringify(ex(l)) !== JSON.stringify(want)).map(([l, want]) => [l, ex(l), want]);
  // whatever is made takes every example it was made from
  let n = 0; for (let seed = 1; seed < 2000; seed++) { const r = rng(seed), l = Array.from({ length: 1 + Math.floor(r() * 3) }, () => str(r, 5).replace(/\n/g, '*')), f = R.fromExamples(l); if (!f.segs) continue; n++; const t = R.check({ lead: '', trail: '', segs: f.segs }); if (!t.tree || !l.filter(Boolean).every((x) => whole(t.tree, x))) bad.push([l, t.text]); }
  check('RB06', 'parts from examples: ' + T.length + ' written, ' + n + ' at random, each takes its examples; another shape is said', !bad.length, bad.slice(0, 5));
}
{ // RB07
  const E = (e) => { const m = R.read(e), t = C.rxParse(e), c = R.edges(m, t), ok = c.map((x) => whole(t, x.t)), p = R.pickEdges(c, ok, []); return { yes: p.yes.map((x) => x.t), no: p.no.map((x) => x.t), all: c.map((x, i) => [x.t, x.why, ok[i]]) }; };
  const a = E('\\d{3}-\\d{4}'), b = E('(?:1[0-2]|[1-9]):[0-5]\\d'), c = E('[a-z]{2,4}\\s?'), d = E('0\\d{1,4}');
  const bad = [];
  if (!(a.yes.includes('111-1111') && a.no.includes('12-1234'))) bad.push(a);
  if (!(b.no[0].startsWith('13:') && b.yes[0].startsWith('12:'))) bad.push(b);
  if (!(c.all.some((x) => x[1] === 'most' && x[0] === 'abcd ' && x[2]) && c.all.some((x) => x[1] === 'case' && !x[2]))) bad.push(c);
  if (!(d.all.some((x) => x[0] === '01234' && x[2]) && d.all.some((x) => x[0] === '012345' && !x[2]) && d.all.some((x) => x[1] === 'wide' && !x[2]))) bad.push(d);
  if (!E('(a+)\\1').yes.length) bad.push('a back reference');
  if ([a, b, c, d].some((x) => x.yes.length > 3 || x.no.length > 3)) bad.push('more than 3');
  check('RB07', 'examples at the edges: 13 for 1–12, one digit less and more, full-width digits, a space after', !bad.length, bad);
  // a range of the last number + 1 is never said to match
  let n = 0; const b2 = []; for (let seed = 1; seed < 1500; seed++) { const r = rng(seed * 3), e = gen(r, 3); let t; try { t = C.rxParse(e); } catch (x) { continue; } const m = R.read(e), cs = R.edges(m, t); n += cs.length; const s = cs.find((x) => x.why === 'short'); if (s && !/\(\?[<=!>]|[+*?}]\+/.test(e) && !/\\[bB]|\^|\$|\\A/.test(e) && !whole(t, s.t)) b2.push([e, s.t]); }
  check('RB07b', n + ' examples of random expressions: the shortest string matches', !b2.length, b2.slice(0, 4));
}
{ // RB08
  const W = (e, find) => { const m = R.read(e); const o = {}; for (const x of R.warnings(m, C.rxParse(e), !!find)) o[x.id] = x.fix; return o; };
  const YES = [['dot', '\\d{1,3}.\\d{1,3}', false, '\\d{1,3}\\.\\d{1,3}'], ['dot', '(?:\\d{1,3}.){3}\\d{1,3}', false, '(?:\\d{1,3}\\.){3}\\d{1,3}'], ['dot', '\\w+@\\w+.com', false, '\\w+@\\w+\\.com'], ['inside', '\\d{3}-\\d{4}', true, '\\b\\d{3}-\\d{4}\\b'], ['Az', '[A-z]+', false, '[A-Za-z]+'], ['Az', 'x[0-9A-z_]', false, 'x[0-9A-Za-z_]'],
    ['or', '^cat|dog$', false, '^(?:cat|dog)$'], ['or', '^a|b$', true, '^(?:a|b)$'], ['empty', '\\d*', false, '\\d+'], ['empty', 'a?b?', false, null], ['slow', '(a+)+', false, '(a)+'], ['slow', '(?:\\d*)*', false, '(?:\\d)*'], ['slow', '(?:\\w+\\s?)+', false, null], ['greedy', '".*"', true, '".*?"'], ['space', ' \\d+', false, '\\d+'], ['space', '\\d+ ', false, '\\d+'], ['comma', 'a{,5}', false, 'a{0,5}'], ['wide', '\\d', false, null]];
  const NO = [['dot', 'a.b'], ['dot', '\\d\\.\\d'], ['dot', '\\d.*\\d'], ['dot', '.+@\\w+\\.com'], ['inside', '\\d{3}-\\d{4}', false], ['inside', '\\b\\d{3}\\b', true], ['inside', '^\\d{3}$', true], ['inside', 'cat', true], ['inside', '\\d+', true], ['Az', '[A-Za-z]'], ['Az', 'A-z'], ['Az', '[\\A-z]'.replace('\\A', '\\-z')], ['or', '^(cat|dog)$'], ['or', '^cat$|^dog$'], ['or', 'cat|dog'], ['or', '^a|b\\$'],
    ['empty', '\\d+'], ['empty', '^$'], ['slow', '(a{2})+'], ['slow', '(a+b)+'], ['slow', 'a+'], ['slow', '(\\.\\w+)+'], ['greedy', '".*?"', true], ['greedy', '".*"', false], ['greedy', '.*', true], ['space', '\\d \\d'], ['space', '\\d\\ '], ['comma', 'a{0,5}'], ['comma', 'a\\{,5\\}'], ['wide', '[0-9]']];
  const bad = [];
  for (const [id, e, find, fix] of YES) { const w = W(e, find); if (!(id in w) || w[id] !== fix) bad.push(['not said', id, e, w]); }
  for (const [id, e, find] of NO) { let w; try { w = W(e, find); } catch (x) { bad.push([id, e, x.en || x.message]); continue; } if (id in w) bad.push(['said', id, e, w]); }
  check('RB08', YES.length + ' writings said (and put right), ' + NO.length + ' not said', !bad.length, bad.slice(0, 5));
  // a correction that says "the same strings": the same language ((a+)+ and a+, {,5} and {0,5}, by all the strings of a, b up to 6)
  const b2 = []; for (const e of ['(a+)+', '(a*)*', '(a+)*b', '(a*)+', '(?:[ab]+)+a', 'a{,2}b{,3}']) { const w = W(e), f = w.slow || w.comma; const S = ['']; for (let i = 0; i < S.length; i++) if (S[i].length < 6) S.push(S[i] + 'a', S[i] + 'b'); const t1 = C.rxParse(e), t2 = f && C.rxParse(f); if (!f || S.some((x) => whole(t1, x) !== whole(t2, x))) b2.push([e, f]); }
  check('RB08b', 'a repeat of a repeat put right takes the same strings', !b2.length, b2);
}
{ // RB09
  const S = (e, x, find) => { const r = R.stopAt(R.read(e), x, find); return r && [r.i, r.upto, r.rest]; };
  const T = [['\\d{3}-\\d{4}', '123-456', [2, '123-', '456']], ['\\d{3}-\\d{4}', '12-3456', [0, '', '12-3456']], ['\\d{3}-\\d{4}', '123-45678', [3, '123-4567', '8']], ['0\\d{1,4}-', '0123456-', [2, '01234', '56-']], ['(a+)\\1', 'aab', [2, 'aa', 'b']]];
  const bad = T.filter(([e, x, want]) => JSON.stringify(S(e, x)) !== JSON.stringify(want)).map(([e, x]) => [e, x, S(e, x)]);
  const f = S('\\d{3}-\\d{4}', 'No 123-45 or 12-3', true); if (JSON.stringify(f) !== '[2,"123-","45 or 12-3"]') bad.push(f);
  check('RB09', 'where a string stops: the part, what was read, what is left', !bad.length, bad);
}
{ // RB10: \1 keeps its group; an edit that would change it is not made
  const m = R.read('(["\'])(\\w+)\\1'), bad = [];
  let c = R.clone(m); c.segs.unshift(R.make('range', { lo: 1, hi: 12, zero: 'no' }, {}, '(')); if (R.check(c).text !== '((?:1[0-2]|[1-9]))(["\'])(\\w+)\\2'.replace('((?:1[0-2]|[1-9]))', '(1[0-2]|[1-9])')) bad.push(['a group before', R.check(c)]);
  c = R.clone(m); c.segs.splice(1, 1); if (!R.check(c).text) bad.push('the second taken out');
  c = R.clone(m); c.segs.splice(0, 1); if (!R.check(c).why) bad.push('its group taken out');
  c = R.clone(R.read('(a)\\1b')); c.segs[2] = R.make('digit', {}); if (R.check(c).text !== '(a)\\1\\d') bad.push('digit');
  c = R.clone(R.read('(a)\\1b')); c.segs[2] = R.make('fixed', { text: '2' }); if (R.check(c).text !== '(a)\\1(?:)2') bad.push(R.check(c));
  check('RB10', 'back references: the number follows its group; an edit that takes the group away is refused', !bad.length, bad);
}
{ // RB11: every part made anew as the screen makes it (R.make, the \1 by the group chosen), from nothing: the same meaning
  const bad = []; let n = 0, cmp = 0, hits = 0;
  for (let seed = 1; n < N; seed++) {
    const r = rng(seed), e = gen(r, 1 + Math.floor(r() * 4)); let t, m; try { t = C.rxParse(e); m = R.read(e); } catch (x) { continue; }
    n++;
    const to = {}, later = [];
    const mk = (s) => { const inner = s.inner && s.inner.map(mk), alts = s.alts && s.alts.map((l) => l.map(mk)); if (s.k === 'raw') { bad.push([seed, e, 'raw', s.base]); return s; } const o = R.make(s.k, Object.assign({}, s.p, inner ? { inner } : null, alts ? { alts } : null), { min: s.q.min, max: s.q.max, lazy: s.q.lazy, poss: s.q.poss }, s.open || undefined); to[s.id] = o; if (s.k === 'bref') later.push([o, s]); return o; };
    const segs = m.segs.map(mk); for (const [o, s] of later) { o.p = { key: String(to[s.p.key].id), g: 0, name: '' }; o.base = ''; }
    const c = R.check({ lead: '', trail: '', segs });
    if (!c.tree) { if (!(c.err && /Up to|browser/.test(c.err.en))) bad.push([seed, e, c.why, c.err && c.err.en, R.write({ lead: '', trail: '', segs })]); continue; }
    const f = (tr) => (tr.js ? BTT.tester(tr) : (() => { const M = C.pikeCompile(tr); return (x) => C.rxMatches(M, x, true, 1).list.length > 0; })()), a = f(t), b = f(c.tree);
    if (a && b) for (let k = 0; k < 10; k++) { const x = k ? str(r, 6) : R.shortest(t) || ''; const v = a(x); cmp++; if (v) hits++; if (v !== b(x)) { bad.push([seed, e, c.text, x, v]); break; } }
  }
  check('RB11', n + ' expressions made from nothing by the parts alone: ' + cmp + ' strings (' + hits + ' match), the same', !bad.length, [bad.length, bad.slice(0, 4)]);
}
{ // RB12: every node that the reader of the tool makes has a kind on the screen, with a question of its own
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'app', 'assets', 'it.js'), 'utf8'), a = src.indexOf('function rxParse('), b = src.indexOf('\n  }\n', a), body = src.slice(a, b);
  const nodes = new Set([...body.matchAll(/\bt: '(\w+)'/g)].map((x) => x[1])); for (const x of body.matchAll(/anchor\([^,]*'(\w+)' : '(\w+)'|anchor\('(\w+)'|'(wb)' : '(nwb)'/g)) x.slice(1).filter(Boolean).forEach((y) => nodes.add(y));
  const KIND = { set: ['digit', 'letter', 'alnum', 'space', 'fixed', 'oneof', 'notof', 'any', 'ja', 'prop', 'set', 'code'], eps: ['none'], empty: ['never'], bol: ['place'], eol: ['place'], wb: ['place'], nwb: ['place'], bref: ['bref'], look: ['look'], atom: ['atom'], grp: ['group', 'nl', 'words', 'range', 'date'], call: ['call'], cond: ['cond'], define: ['define'], keep: ['keep'], gc: ['gc'], gpos: ['gpos'], verb: ['verb'], cat: ['group'], or: ['or', 'words'], star: ['count'], rep: ['count'] };
  const ui = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'app', 'assets', 'it-rxmake.js'), 'utf8'), missing = [...nodes].filter((n) => !KIND[n]), noq = [].concat(...Object.values(KIND)).filter((k) => !/^(?:count|none|never|group)$/.test(k) && !new RegExp("s\\.k === '" + k + "'|\\['" + k + "',").test(ui));
  check('RB12', 'the ' + nodes.size + ' nodes of the reader (' + [...nodes].join(' ') + ') each have a kind and its questions', nodes.size >= 13 && !missing.length && !noq.length, { missing, noq });
}
{ // RB13 (D-265): what only PCRE has: read as boxes, none only as written, written back the same; made anew by the boxes alone: the same matches
  const { X, maker } = require('./owngen.cjs'), BT = BTT, make = maker(7), bad = []; let n = 0, cmp = 0, hits = 0, inv = 0;
  const list = X.map((x) => x[0]); while (list.length < 2500) list.push(make());
  const r = rng(5);
  for (const e of list) {
    let t, m; try { t = C.rxParse(e); m = R.read(e); } catch (x) { continue; }
    if (!t.own && !/\[.*(?:&&|--)/.test(e)) continue;
    n++; let raw = 0; R.each(m.segs, (s) => { if (s.k === 'raw') raw++; });
    if (raw || R.write(m) !== e || R.check(R.clone(m)).text !== e) { bad.push([e, raw, R.write(m), R.check(R.clone(m)).why]); continue; }
    const to = {}, later = [];
    const mk = (s) => { const inner = s.inner && s.inner.map(mk), alts = s.alts && s.alts.map((l) => l.map(mk)); const o = R.make(s.k, Object.assign({}, s.p, inner ? { inner } : null, alts ? { alts } : null, s.open === '(?|' ? { reset: true } : null), { min: s.q.min, max: s.q.max, lazy: s.q.lazy, poss: s.q.poss }, s.open || undefined); to[s.id] = o; if (R.refers(s)) later.push([o, s]); return o; };
    const segs = m.segs.map(mk); for (const [o, s] of later) { o.p = Object.assign({}, o.p, { key: String(to[s.p.key].id), g: 0, name: '' }); if (s.k !== 'cond') o.base = ''; }
    const c = R.check({ lead: '', trail: '', segs }); if (!c.tree) { bad.push([e, c.why, c.err && c.err.en, R.write({ lead: '', trail: '', segs })]); continue; }
    const f = BT.tester(t), g = BT.tester(c.tree); if (!f || !g) continue;
    for (let k = 0; k < 12; k++) { let x = ''; for (let j = Math.floor(r() * 6); j > 0; j--) x += 'abc'[Math.floor(r() * 3)]; const v = f(x); cmp++; if (v) hits++; if (v !== g(x)) { bad.push([e, c.text, x, v]); break; } }
    if (R.invent(m.segs, 1).length) inv++;
  }
  check('RB13', n + ' expressions of PCRE alone (D-265): as boxes, back the same, made anew: ' + cmp + ' strings (' + hits + ' match) the same; a string of its own for ' + inv, !bad.length, [bad.length, bad.slice(0, 5)]);
}
console.log((done - failed) + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
