// A tree of an expression → the ways a person writes it → the answer of the page, against the value of the tree worked out by mpmath (2.2.1, the reviewer
// 12-23). reading-cross.cjs compares the readers of the page with each other: an expression that all of them read wrong in the same way (NG-1, NG-9,
// NG-15) is not seen there. Here the right value never comes from a text: tree-write.cjs makes a tree and writes it, tree-oracle.py works out the tree.
//   node tests/reading/tree-oracle.cjs [tree of files] [--n 3000] [--seed 1] [--jobs 2] [--door calc] [--raw] [--refused] [--out file.json]
// --door: another way into the app for the same trees, tests/reading/tree-doors.cjs (calc: the field and =).
// A failure: an answer that is another number, and no word about it. Another number with a word (a message), a refusal, an answer that is no number:
// counted only (--refused: the shortest of them). Each failure is made as small as it can be, on the tree, so the right value of the small one is known.
// tests/reading/tree-known.json: those handed over and not yet mended, with who has them; take the line away with the fix.
// --old DIR[,DIR]: the trees of older versions (git worktree); an expression that this version has not right is asked of them too, and one that an
// older version has right is LOST: a failure, known or not (what the version of today spoilt).
// Exit code 0 only when nothing new fails and enough expressions were compared. mpmath is on the PC only (tests/ci/requirements.txt).
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs');
const { T, num, maker, barsClear, free, binds, Undecided, FNS } = require('./tree-write.cjs');
const { KINDS } = require('./tree-kinds.cjs');
const { DOORS, pages, says } = require('./tree-doors.cjs');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = argv[0] && !argv[0].startsWith('--') ? path.resolve(argv[0]) : path.join(__dirname, '../..');
const N = Number(opt('n', 3000)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length))), X = '1.7';
const KNOWN = JSON.parse(fs.readFileSync(path.join(__dirname, 'tree-known.json'), 'utf8')).map((k) => Object.assign(k, { re: new RegExp(k.form, 'u'), seen: 0 }));

const DOOR = opt('door', 'calc'), KIND = opt('kind', ''), K = KIND ? KINDS[KIND] : null, D = K ? Object.assign({}, DOORS[DOOR], { write: K.write, only: null }) : DOORS[DOOR];
if (KIND && (!K || !(DOOR === 'calc' || (/^(?:deg|gra)$/.test(KIND) && DOOR === 'refs') || (/^(?:deg|gra|complex)$/.test(KIND) && DOOR === 'settings')))) { console.error('--kind: one of ' + Object.keys(KINDS).join(', ') + ', with the door calc (deg, gra: refs and settings too)'); process.exit(2); }
if (!D) { console.error('--door: one of ' + Object.keys(DOORS).join(', ')); process.exit(2); }

// ---------------------------------------------------------------- the right value
const { Oracle } = require('./oracle.cjs');

// ---------------------------------------------------------------- one tree
// (a word about the reading: a sign left out, a name not known, an expression that can be read in two ways. "Did you mean digamma" for a name that was
// not typed, "No unknown variable", what is always said of a limit or a log are no word that the answer is another)
const WORD = /ignored|left out|not a valid|expression is ambiguous/i;
// (an expression that is a number alone is answered as a fraction, 5 + 4/5)
function numberOf(r) {
  // (2.8284271247461900±0.0000000000000050: with the uncertainty of the line it was made from, #n)
  if (r && r.ok && /^[^±]*\d±[\d.]+$/.test(String(r.result))) { const [a, b] = String(r.result).split(/ [≈=] /).pop().split('±'), v = valueOf(Object.assign({}, r, { result: a })); if (v && Number(b) < 1e-9 * Math.abs(v[0])) return v; }
  const v = valueOf(r), m = v === null && r && r.ok && /^([-−]?)(?:(\d+) [+] )?(\d+)\/(\d+)$/.exec(String(r.result).replace(/[\u202f\u2009]/g, '').trim());
  return m ? [(m[1] ? -1 : 1) * (Number(m[2] || 0) + m[3] / m[4]), 0] : v;
}
async function look(W, tree) {
  let typed;
  try { typed = D.write(tree); } catch (e) { if (e instanceof Undecided) return { typed: '', is: 'unclear' }; throw e; }
  const symbolic = tree.k === 'anti' || tree.k === 'derivx', x = !symbolic && free(tree, 'x');
  // (x of a sum and x of its own in one expression: x is given its value for the whole here, "where x = 1.7")
  if ((x || tree.a.some((c) => symbolic && binds(c, 'x'))) && binds(tree, 'x') && !(symbolic && !tree.a.some((c) => binds(c, 'x')))) return { typed, is: 'unclear' };
  if ((K ? !tree.a.length && tree.k !== 'form' : ['num', 'var', 'const', 'ref'].includes(tree.k)) || (D.needs && !D.needs(tree)) || (symbolic && DOOR !== 'calc')) return { typed, is: 'unclear' };
  if (KIND === 'forms' && /0x[0-9A-Fa-f\s]+\s[a-f](?![\p{L}\d])/u.test(typed)) return { typed, is: 'unclear' }; // (D-140 ③: a letter a to f after 0x and a space is a digit, not e: decided.cjs)
  if (KIND === 'forms' && /∠/.test(typed) && /floor|ceil|round|trunc|⌊|⌈|mod|rem|\/\//.test(typed)) return { typed, is: 'unclear' }; // (the engine has 7∠3 near 7 only: the whole number below may be 6)
  if (!D.oneWay && (!KIND || KIND === 'deg' || KIND === 'gra' || KIND === 'forms' || KIND === 'names' || KIND === 'letters') && !barsClear(typed)) return { typed, is: 'unclear' };
  const want = await W.O.value(tree);
  if (want === null) return { typed, is: 'novalue' };
  const s = await D.run(W, tree, typed, x && !(K && K.own), K && K.opts ? K.opts(tree) : null), eps = s.loose ? 1e-6 : D.eps || (symbolic ? 1e-7 : 1e-9);
  if (s.refused) return { typed, want, is: 'refused', word: s.refused };
  if (s.line) typed += '  (#1, ans: ' + s.line + ')';
  if ('check' in s) { // (--door settings: every form shown, and #n)
    if (!s.check) return { typed, want, sent: s.sent, is: 'noanswer', word: s.word };
    if (s.check.gone) return { typed, want: String(want), sent: s.sent, got: s.check.gone, is: 'wrong', word: '' };
    const c = s.check, W2 = Array.isArray(want) ? want : [want, 0], big = Math.hypot(...W2), bad = [];
    let read = 0;
    for (const f of c.forms) {
      const v = f.v || numberOf(f.reply);
      if (!v) continue;
      read++;
      if (f.point) bad.push(f.sign + ' ' + f.t + ' (a point, where the decimal sign is the comma)');
      const off = Math.hypot(v[0] - W2[0], v[1] - W2[1]);
      // (= says that it is the value; ≈ that it is right to its last digit, or to the digits of the setting: 12300 with 3 digits)
      const lead = big ? Math.pow(10, Math.floor(Math.log10(big)) + 1 - c.digits) : 0, may = f.sign === '=' ? 1e-11 * big : f.ulp > 0 ? Math.max(f.ulp, c.base === 10 ? 0 : lead) * (c.base === 10 ? 0.5 : 1) * 1.0001 + 1e-13 * big : Math.max(lead, c.places >= 0 ? Math.pow(10, -c.places) : 0) * 8 + 1e-9 * big;
      if (off > may && !(f.sign === '≈' && c.base === 10 && f.ulp > 0 && f.ulp < lead && off <= lead * 0.5001)) bad.push(f.sign + ' ' + f.t);
    }
    const n = c.ref && c.ref.ok ? numberOf(c.ref) : null, loose = /±/.test(String(c.refExpr)), half = Number((/±\s*([\d.]+(?:E[+-]?\d+)?)/i.exec(String(c.refExpr)) || [])[1]) || 0; // (its own ± is kept: 0.051845303751714±5E-16)
    if (n && Math.hypot(n[0] - W2[0], n[1] - W2[1]) > Math.max((loose ? 5 * Math.pow(10, -c.digits) : 1e-9) * big, half * 1.0001) + 1e-20) bad.push('#n = ' + c.refExpr + ' = ' + n[0]);
    if (!bad.length && !read) return { typed, want, sent: s.sent, is: 'noanswer', word: 'not read: ' + c.text.slice(0, 60) };
    return { typed, want: W2[1] ? W2.join(' ') : W2[0], sent: s.sent, got: bad.join('; ') || c.text, is: !bad.length ? 'right' : WORD.test(s.word) ? 'said' : 'wrong', word: s.word };
  }
  if ('got' in s) { // (a number, not an answer of the engine)
    if (s.got === null) return { typed, want, sent: s.sent, is: 'noanswer', word: s.word || 'no value' };
    const word = WORD.test(s.word) ? s.word : '';
    return { typed, want, sent: s.sent, got: s.got, is: close([s.got, 0], [want, 0], eps) ? 'right' : word ? 'said' : 'wrong', word: s.word };
  }
  const r = s.reply, all = says(r), word = WORD.test(all) ? all : '';
  if (!r || r.timeout) return { typed, want, sent: s.sent, is: 'noanswer', word: 'time' };
  if (K && K.read) { // (another kind of value: all of its numbers)
    const v = r.ok && !(r.messages || []).some((m) => m.type === 'error') ? K.read(r, tree, numberOf) : null, near = Math.max(...want.map(Math.abs)) * 1e-9;
    if (v === null && (word || !r.ok || !r.result || (r.messages || []).some((m) => m.type === 'error') || /\p{L}\s*\(/u.test(String(r.result)))) return { typed, want, sent: s.sent, is: 'noanswer', word: all || String(r.result || r.error || '').slice(0, 60) };
    return { typed, want: want.join(' '), sent: s.sent, got: v ? v.join(' ') : String(r.result).slice(0, 80), is: v && v.length === want.length && v.every((q, i) => Math.abs(q - want[i]) <= near) ? 'right' : word ? 'said' : 'wrong', word: all };
  }
  let got = numberOf(r);
  if (symbolic && got === null && r.ok && !/(?:diff|integrate|∫)\s*\(|\|.*\|.*\|/.test(String(r.result))) { // (left as diff(…), or with bars in bars, which would be read again: no answer. x² + C: its difference between two points; 2x: its value)
    const called = (tree.way && tree.way.names && tree.way.names[tree.v]) || tree.v, own = (t) => (called === 'x' ? t : t.replace(/(?<![\p{L}\p{N}_])x(?![\p{L}\p{N}_])/gu, '(' + X + ')').replace(new RegExp("['\"\\\\]?(?:(?<![A-Za-zα-ορ-ω])|(?<=(?<![A-Za-zα-ορ-ω])[eiπ]))" + called + "(?![\\p{L}(])['\"]?", 'gu'), '(x)')); // (2't', t² + C: its letter put as x; NG-120: an x beside it, ∫ x da = ax + C, is its number first)
    const f = '(' + own(String(r.result).split(/ [≈=] /)[0]).replace(/\bC\b/, '0') + ')';
    // (an antiderivative: its two values with 60 digits, and their difference by the engine too: that of ln(x + 9967) x⁴ has 9967⁵ in it, 20 digits before the point)
    const ask = (t, more) => W.E.ask({ cmd: 'calc', expr: t, opts: Object.assign({}, OPTS, more), store: false, timeout: 4000, max_chars: 4000 }), put = (at, more) => ask(f + ' where x = ' + at, more);
    let v;
    if (tree.k === 'anti') { const two = [await put(X, { precision: 60 }), await put('0.6', { precision: 60 })]; v = two.map(numberOf).includes(null) ? null : numberOf(await ask('(' + two.map((q) => String(q.result).split(/ [≈=] /).pop()).join(') − (') + ')', { precision: 60 })); } else v = numberOf(await put(X));
    got = /∞/.test(f) ? [Infinity, 0] : v;
  }
  if (got === null && r.ok && /^[−-]?\+?∞$/.test(String(r.result).trim())) got = [Infinity, 0];
  // (a text for an answer: 14 rem, the unit, for (3+4)rem 2. A function left as it is, factorial(1.7), is no answer)
  if (got === null && r.ok && !(r.messages || []).some((m) => m.type === 'error') && !/[\p{L}∫∑∏]\s*\(|\|/u.test(String(r.result))) got = [String(r.result).slice(0, 60), 0];
  if (got && typeof got[0] === 'string' && /Floating point (?:under|over)flow|Division by zero/.test(all)) got = null; // (sigmoid(5E9): the page says that the number is too large; 1 / 0)
  if (got === null) return { typed, want, sent: s.sent, is: 'noanswer', word: all || 'not a number: ' + String(r.result || r.error || '').slice(0, 60) };
  const small = tree.k === 'deriv' && want === 0 && Math.abs(got[0]) < 1e-6; // (a derivative by numbers: 1.6E-11 is 0)
  const same = typeof got[0] === 'number' && got[0] !== Infinity && (small || close(got, [want, 0], eps));
  return { typed, want, sent: s.sent, got: got[1] ? got[0] + (got[1] < 0 ? '' : '+') + got[1] + 'i' : got[0], is: same ? 'right' : word || /±/.test(String(got[0])) ? 'said' : 'wrong', word: all };
}

// ---------------------------------------------------------------- made small: a part put for the whole, a number for a part, the plainest way of writing
const TREE = require('./read-tree.cjs');
const copy = (n) => JSON.parse(JSON.stringify(n));
const LISTS = new Set(FNS.filter((x) => /l/i.test(x.args)).map((x) => x.f)); // (the functions of as many as are given)
const PARTS = ['lo', 'hi', 'at'];
function* smaller(tree) {
  const nodes = [];
  (function walk(n, path) { nodes.push(path); n.a.forEach((c, i) => walk(c, path.concat([['a', i]]))); for (const k of PARTS) if (n[k]) walk(n[k], path.concat([[k]])); })(tree, []);
  const get = (t, p) => p.reduce((n, [k, i]) => (i === undefined ? n[k] : n[k][i]), t);
  const put = (p, v) => { const t = copy(tree); if (!p.length) { const r = copy(v); r.way = tree.way; if (tree.kind) r.kind = tree.kind; if (tree.set) r.set = tree.set; return r; } const up = get(t, p.slice(0, -1)), [k, i] = p[p.length - 1]; if (i === undefined) up[k] = copy(v); else up[k][i] = copy(v); return t; };
  if (tree.way) for (const k of ['wide', 'comma', 'semi']) if (tree.way[k]) { const t = copy(tree); t.way[k] = false; yield t; }
  for (const p of nodes) { const n = get(tree, p); for (const c of n.a.concat(PARTS.filter((k) => n[k]).map((k) => n[k]))) yield put(p, c); }
  for (const p of nodes) { const n = get(tree, p); if (n.k === 'num' && n.v.length === 1) continue; if (K && K !== KINDS.deg && K !== KINDS.gra && K !== KINDS.forms && K !== KINDS.names && K !== KINDS.letters && n.k !== 'num') continue; for (const v of n.k === 'num' ? ['2', '3', '5'] : ['2', '3']) yield put(p, num(v)); if (!['num', 'var', 'const'].includes(n.k)) yield put(p, T('var', [], { v: tree.v || 'x' })); }
  for (const p of nodes) { const n = get(tree, p); if (n.k === 'fn' && n.a.length > 2 && LISTS.has(n.f)) for (let i = 0; i < n.a.length; i++) { const m = copy(n); m.a.splice(i, 1); yield put(p, m); } }
  for (const p of nodes) { const n = get(tree, p); for (let i = 0; i < n.s.length; i++) if (n.s[i]) { const m = copy(n); m.s[i] = 0; yield put(p, m); } }
}
const size = (t) => { let k = 0; (function walk(n) { k += (n.k === 'num' ? n.v.length : n.k === 'var' ? 1.1 : 2) + n.s.filter(Boolean).length * 0.01; n.a.forEach(walk); for (const p of PARTS) if (n[p]) walk(n[p]); })(t); return k + (t.way ? ['comma', 'semi', 'wide'].filter((w) => t.way[w]).length * 0.5 : 0); };
async function shorten(W, tree, first, kind) {
  let best = tree, at = first;
  for (let again = true; again;) {
    again = false;
    for (const t of smaller(best)) {
      if (size(t) >= size(best) - 1e-9) continue;
      let r = null; try { r = await look(W, t); } catch (e) { continue; }
      // (another failure than the first is one of its own, and has its own trees: a known one never takes the place of a new one)
      if (r.is === kind && !(known(r.typed, r) && !known(at.typed, at))) { best = t; at = r; again = true; break; }
    }
  }
  return at;
}
const half = (t) => t.replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
// (--old) does an older version have it right? the first that does, or null
async function older(W, tree) {
  for (const o of W.old) { let r = null; try { r = await look(o.W, tree); } catch (e) { continue; } if (r.is === 'right') return Object.assign(r, { by: o.name }); }
  return null;
}
async function shortenLost(W, tree) {
  let best = tree, at = null;
  for (let again = true; again;) {
    again = false;
    for (const t of smaller(best)) {
      if (size(t) >= size(best) - 1e-9) continue;
      let r = null, o = null; try { r = await look(W, t); if (['right', 'unclear', 'novalue'].includes(r.is)) continue; o = await older(W, t); } catch (e) { continue; }
      if (o) { best = t; at = Object.assign(r, { by: o.by, was: o.got }); again = true; break; }
    }
  }
  return at;
}
// (got: what is shown has this form)
const known = (typed, r) => KNOWN.find((k) => (!k.kind || k.kind.split(' ').includes(KIND)) && (!k.door || k.door.split(' ').includes(DOOR)) && k.re.test(half(typed)) && (!k.got || (r && new RegExp(k.got, 'u').test(String(r.got)))));

// the check that bars can be paired in one way only, by hand (1: one way)
const BARS = [['2||-3|-5|', 1], ['|2|-3|+1|', 0], ['|2|-3||', 1], ['||-3|-|-5||', 1], ['|-3||-5|', 1], ['√|x|', 1], ['2|-3|+1', 1], ['5|3', 0], ['|x|+|x|', 1], ['||x||', 1], ['2|-3|4|-5|', 0], ['max(|x|, |-3|)', 1], ['√|sin|-1||', 1], ['|x|x|x|', 0], ['ln|x|²', 1]];
(async () => {
  const at = engineOf(ROOT);
  for (const [t, w] of BARS) if (barsClear(t) !== !!w) { console.error('barsClear: ' + t); process.exit(1); }
  if (!at.there) { console.error('no engine to ask (' + at.EXE + ', qemu-aarch64)'); process.exit(2); }
  const oldDirs = String(opt('old', '') || '').split(',').filter(Boolean).map((d) => path.resolve(d));
  const make = async (root, O, own) => {
    const a = engineOf(root, own), E = new Engine(a), ps = pages(root), shared = {};
    if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start: ' + root);
    // (an answer of the engine with its own number, which its events have: shared.sent)
    for (const p of [ps.dot, ps.comma]) p.connect((q) => E.ask(q).then((r) => { if (shared.sent && q.store) shared.sent(r); return r; }));
    const made = { E, O, at: a, root, shared, pages: ps, old: [], page: (t) => (t.way && t.way.comma ? ps.comma : ps.dot) };
    if (K && K.setup) await K.setup(made);
    return made;
  };
  const engines = await Promise.all(Array.from({ length: JOBS }, async () => { const O = new Oracle();
    await O.ready;
    const W = await make(ROOT, O);
    for (const d of oldDirs) W.old.push({ name: (/VERSION_NAME=(\S+)/.exec(fs.readFileSync(path.join(d, 'version.properties'), 'utf8')) || ['', d])[1] + ' (' + path.basename(d) + ')', W: await make(d, O, true) });
    return W;
  }));
  const count = { right: 0, wrong: 0, said: 0, refused: 0, noanswer: 0 }, drop = { unclear: 0, novalue: 0, long: 0, again: 0 }, kinds = {}, names = new Set(), wrong = [], lost = [], other = { said: [], refused: [], noanswer: [] }, seen = new Set(), t0 = Date.now(), next = K ? K.maker(SEED) : maker(SEED, D.only);
  let done = 0, broke = 0;
  await Promise.all(engines.map(async (W) => {
    while (done < N) {
      let tree = next();
      if (D.change) { tree = D.change(tree, next.rnd); if (!tree) { drop.unclear++; continue; } }
      let typed;
      try { typed = D.write(tree); } catch (e) { if (e instanceof Undecided) { drop.unclear++; continue; } throw e; }
      // (min([min, 2]) where min = 3: one name for the variable and for the function has no one reading)
      if (tree.way && tree.way.names && Object.values(tree.way.names).some((n) => /^\p{L}{2,}$/u.test(n) && new RegExp('(?<!\\p{L})' + n + '\\s*\\(', 'iu').test(half(typed)))) { drop.unclear++; continue; }
      if (typed.length > (D.oneWay ? 120 : 60)) { drop.long++; continue; }
      if (seen.has(typed)) { drop.again++; continue; }
      seen.add(typed);
      let r;
      try { r = await look(W, tree); } catch (e) { broke++; console.log('BROKE  ' + typed + '  ' + String(e.stack).split('\n').slice(0, 2).join(' ')); continue; }
      if (drop[r.is] !== undefined) { drop[r.is]++; continue; }
      if (done >= N) break;
      done++; count[r.is]++;
      if (W.old.length && r.is !== 'right') { const o = await older(W, tree); if (o) lost.push({ tree, r: Object.assign({}, r, { by: o.by, was: o.got }) }); }
      (function walk(n) { kinds[n.k] = (kinds[n.k] || 0) + 1; if (n.k === 'fn') names.add(n.n); n.a.forEach(walk); })(tree);
      if (r.is === 'wrong' || r.is === 'said') wrong.push({ tree, r }); if (other[r.is]) other[r.is].push(r);
    }
  }));
  if (argv.includes('--refused')) console.error('compared in ' + Math.round((Date.now() - t0) / 1000) + ' s, ' + wrong.length + ' to make small');
  const took = Math.round((Date.now() - t0) / 1000), forms = new Map();
  let k = 0;
  await Promise.all(engines.map(async (W) => {
    while (k < wrong.length) {
      const w = wrong[k++], s = argv.includes('--raw') || (known(w.r.typed, w.r) && !argv.includes('--all')) ? w.r : await shorten(W, w.tree, w.r, w.r.is), key = w.r.is + s.typed.replace(/\d+/g, '2') + (/\[[^\]]*\]$/.exec(s.sent || '') || [''])[0];
      if (!forms.has(key)) forms.set(key, Object.assign({ n: 0, from: w.r.typed }, s));
      const f = forms.get(key); f.n++; if (s.typed.length < f.typed.length) Object.assign(f, s, { from: w.r.typed });
    }
  }));
  const gone = new Map();
  let g = 0;
  await Promise.all(engines.map(async (W) => { while (g < lost.length) { const l = lost[g++], s = (argv.includes('--raw') ? null : await shortenLost(W, l.tree)) || l.r, key = s.typed.replace(/\d+/g, '2'); if (!gone.has(key)) gone.set(key, Object.assign({ n: 0, from: l.r.typed }, s)); gone.get(key).n++; } }));
  for (const r of Array.from(gone.values()).sort((a, b) => b.n - a.n)) console.log('LOST   ' + r.typed + '  right ' + r.want + '  now ' + r.is + ' ' + (r.got === undefined ? '' : r.got) + '  right in ' + r.by + (r.word ? '  {' + String(r.word).slice(0, 90) + '}' : '') + '  sent ' + r.sent + '  ×' + r.n + (known(r.typed, r) ? '  ' + known(r.typed, r).id : '') + '  from ' + r.from);
  for (const W of engines) { for (const o of W.old) o.W.E.p.kill(); W.O.end(); W.E.p.kill(); if (W.G) W.G.p.kill(); }
  const rows = Array.from(forms.values()).sort((a, b) => b.n - a.n), fresh = [];
  for (const r of rows) { const w = known(r.typed, r); if (w) w.seen += r.n; else if (r.is === 'wrong') fresh.push(r); }
  for (const r of argv.includes('--all') ? rows : rows.filter((q) => !known(q.typed, q) && (q.is === 'wrong' || argv.includes('--refused')))) console.log((known(r.typed, r) ? 'known  ' : r.is === 'said' ? 'SAID   ' : 'WRONG  ') + r.typed + '  right ' + r.want + '  got ' + r.got + (r.word ? '  {' + r.word.slice(0, 90) + '}' : '') + '  sent ' + r.sent + '  ×' + r.n + (r.from === r.typed ? '' : '  from ' + r.from));
  // (a right expression refused is a failure too, where everything typed is taken: union([], [1 2]) was refused and only counted, NG-102. By decision some with bars
  // are refused as read in two ways)
  const refusedNew = /^(?:calc|textbook|refs|settings)$/.test(DOOR) ? other.refused.filter((r) => { const w = known(r.typed + ' ' + r.word, r), line = (/\(the line: (.*)\)$/.exec(String(r.word)) || [])[1]; if (w) w.seen++; return !w && !(line && !barsClear(line)) && !/two ways|too many|^the line cannot be written|^no answer of the line/.test(String(r.word)); }) : [];
  for (const r of refusedNew.sort((x, y) => x.typed.length - y.typed.length).slice(0, 12)) console.log('REFUSED  ' + r.typed + '  right ' + r.want + '  {' + String(r.word).slice(0, 110) + '}');
  if (argv.includes('--refused')) for (const [n, l] of Object.entries(other)) { const by = new Map(); for (const r of l) { const w = String(r.word).replace(/[“"][^”"]*[”"]|\d+/g, '…').slice(0, 90); if (!by.has(w)) by.set(w, []); by.get(w).push(r); } for (const [w, q] of Array.from(by).sort((a, b) => b[1].length - a[1].length)) console.log(n + '  ×' + q.length + '  ' + w + '\n      ' + q.sort((a, b) => a.typed.length - b.typed.length).slice(0, 6).map((r) => r.typed + (n === 'said' ? ' {' + r.want + ' / ' + r.got + '}' : '')).join('   ')); }
  if (opt('out', null)) fs.writeFileSync(opt('out'), JSON.stringify({ rows, other }, null, 1));
  console.log(JSON.stringify({ door: DOOR, kind: KIND || undefined, seed: SEED, compared: done, count, dropped: drop, broke, names: names.size, kinds, known: Object.fromEntries(KNOWN.map((w) => [w.id, w.seen])), lost: oldDirs.length ? gone.size : undefined, forms: rows.length, fresh: fresh.length + refusedNew.length, seconds: took, all: Math.round((Date.now() - t0) / 1000) }));
  if (TREE.on) console.log(JSON.stringify({ tree: TREE.share() }));
  // (a page that refused nearly all, or trees with no value, would pass without a word)
  // (those known to be wrong were compared too: with one of the settings every complex answer is refused, NG-42)
  const enough = done >= N && count.right + KNOWN.reduce((a, k) => a + k.seen, 0) >= N * ((K && K.enough) || D.enough || 0.8) && !broke;
  if (!enough) console.log('too few expressions compared');
  process.exit(fresh.length || refusedNew.length || gone.size || !enough ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
