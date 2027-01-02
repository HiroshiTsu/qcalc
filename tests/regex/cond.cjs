// The conditions in words (it-rxex.js, R.cond) against the same condition written as a plain test of a string: all strings of a few characters
// up to a length; the speed on 100,000 characters; the same answers of JavaScript, Python, Java and grep -P: node tests/regex/cond.cjs [--real]
const { conv: C, rxb: R, bt: BT } = require('./load.cjs')(), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
void BT; let failed = 0; const check = (id, n, ok, more) => { if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + n + (ok ? '' : ' ' + JSON.stringify(more).slice(0, 900))); };
const all = (ch, n) => { const l = ['']; let a = 0; for (let k = 0; k < n; k++) { const e = l.length; for (; a < e; a++) for (const c of ch) l.push(l[a] + c); } return l; };
const P = (t) => R.fromWords(t).segs, W = (s) => { const c = R.check({ lead: '', trail: '', segs: s }); if (c.text === undefined) throw new Error(c.why + ' ' + (c.err && c.err.en)); return c.text; };
const js = (e, f) => { const t = C.rxParse(e), o = {}, s = C.rxSource(t, 'js', o); return new RegExp(f === 'g' ? (t.anchS ? '^' : '') + s + (t.anchE ? '$' : '') : '^(?:' + s + ')$', 'u' + (o.flags || '') + (f || '')); };
const AB = () => [R.make('oneof', { chars: 'ab' }, { min: 0, max: Infinity })], any = () => [R.make('set', { chars: '', cls: ['\\s', '\\S'], neg: false }, { min: 0, max: Infinity })];
const S = all(['a', 'b', '-', '\n'], 6), found = (e, s) => [...s.matchAll(js(e, 'g'))].map((m) => [m.index, m[0]]);
const CASES = [];
{ // whole strings
  const T = [['has', (t) => R.cond.has(any(), t), (s, t) => s.includes(t)], ['has not', (t) => R.cond.has(any(), t, true), (s, t) => !s.includes(t)], ['starts not', (t) => R.cond.starts(any(), t), (s, t) => !s.startsWith(t)], ['ends not', (t) => R.cond.ends(any(), t), (s, t) => !s.endsWith(t)]];
  const bad = []; let n = 0;
  for (const [k, f, want] of T) for (const t of ['a', 'ab', '-a', 'aba', 'aa']) { const e = W(f(t)), re = js(e), own = R.testWhole(e); CASES.push([e, false]); for (const s of S) { n++; if (re.test(s) !== want(s, t)) { bad.push([k, t, e, s]); break; } } for (let j = 0; j < S.length; j += 7) if (own(S[j]) !== want(S[j], t)) { bad.push([k, t, e, S[j], 'own']); break; } }
  // two together, and beside branches
  for (const [a, b] of [['a', 'b'], ['ab', 'ba']]) { const e = W(R.cond.has(R.cond.has(any(), a), b, true)), re = js(e); CASES.push([e, false]); for (const s of S) { n++; if (re.test(s) !== (s.includes(a) && !s.includes(b))) { bad.push([a, b, e, s]); break; } } }
  { const e = W(R.cond.has(R.read('a+|b+').segs, 'aa', true)), re = js(e); for (const s of S) { n++; if (re.test(s) !== (/^(?:a+|b+)$/.test(s) && !s.includes('aa'))) { bad.push(['branches', e, s]); break; } } }
  check('CO01', 'contains, does not, does not start or end with: ' + n + ' strings', !bad.length, bad);
}
{ // found in a text: every place where it is
  const bad = []; let n = 0; const runs = (s, ok) => { const l = []; let i = 0; while (i < s.length) { if (s[i] === 'a' || s[i] === 'b') { let j = i; while (j < s.length && (s[j] === 'a' || s[j] === 'b')) j++; l.push([i, j]); i = j; } else i++; } return l.filter(ok); };
  const X = () => R.read('[ab]+').segs, eq = (e, f) => { CASES.push([e, true]); for (const s of S) { n++; const g = found(e, s).map((x) => x[1]), w = f(s); if (JSON.stringify(g) !== JSON.stringify(w)) { bad.push([e, s, g, w]); break; } } };
  eq(W(R.cond.before(X(), '-')), (s) => runs(s, ([i]) => s[i - 1] === '-').map(([i, j]) => s.slice(i, j)));
  // (what follows: the run is given back until - follows, which is only at its end)
  eq(W(R.cond.after(X(), '-')), (s) => runs(s, ([, j]) => s[j] === '-').map(([i, j]) => s.slice(i, j)));
  // not after "-": the first character not after - begins it
  eq(W(R.cond.before(X(), '-', true)), (s) => { const o = []; for (const [i, j] of runs(s, () => true)) { const k = s[i - 1] === '-' ? i + 1 : i; if (k < j) o.push(s.slice(k, j)); } return o; });
  eq(W(R.cond.after(X(), '-', true)), (s) => { const o = []; for (const [i, j] of runs(s, () => true)) { const k = s[j] === '-' ? j - 1 : j; if (k > i) o.push(s.slice(i, k)); } return o; });
  eq(W(R.cond.word(R.read('ab').segs)), (s) => runs(s, () => true).map(([i, j]) => s.slice(i, j)).filter((x) => x === 'ab'));
  const lineOf = (s) => s.split('\n').filter((x) => /^[ab]+$/.test(x)); eq(W(R.cond.lines(X())), lineOf);
  // between: from each - to the next -; from ab to the next ba
  const btw = (a, b, inside) => (s) => { const o = []; let i = 0; for (;;) { const p = s.indexOf(a, i); if (p < 0) return o; const q = s.indexOf(b, p + a.length); if (q < 0) { return o; } o.push(inside ? s.slice(p + a.length, q) : s.slice(p, q + b.length)); i = q + b.length; } };
  eq(W(R.cond.between('-', '-')), btw('-', '-')); eq(W(R.cond.between('a', 'b')), btw('a', 'b')); eq(W(R.cond.between('ab', 'ba')), btw('ab', 'ba')); eq(W(R.cond.between('a', '--')), btw('a', '--'));
  check('CO02', 'just before, just after, words, lines, between: ' + n + ' texts, every place', !bad.length, bad);
}
{ // the same again; repeated; no case
  const bad = []; let n = 0;
  const w = R.read('[ab]+').segs, e1 = W(R.cond.again(w, w[0].id, '-')); CASES.push([e1, false]); for (const s of S) { n++; const k = s.split('-'); if (js(e1).test(s) !== (k.length === 2 && k[0] === k[1] && /^[ab]+$/.test(k[0]))) { bad.push([e1, s]); break; } }
  const q = R.read('[\'-]a*b?').segs, e2 = W(R.cond.again(q, q[0].id, '', true)); CASES.push([e2, false]); for (const s of all(['a', 'b', '-', "'"], 5)) { n++; if (js(e2).test(s) !== (s.length > 1 && (s[0] === '-' || s[0] === "'") && s[s.length - 1] === s[0] && /^a*b?$/.test(s.slice(1, -1)))) { bad.push([e2, s]); break; } }
  for (const [lo, hi] of [[3, 3], [1, 3], [2, Infinity]]) { const x = R.read('[ab]').segs, e = W(R.cond.repeat(x, null, lo, hi, '-')); CASES.push([e, false]); for (const s of S) { n++; const k = s.split('-'), ok = k.length >= lo && k.length <= hi && k.every((y) => y === 'a' || y === 'b'); if (js(e).test(s) !== ok) { bad.push([e, s]); break; } } }
  const c = W(R.cond.ci(R.read('aB-').segs)); CASES.push([c, false]); for (const s of all(['a', 'A', 'b', 'B', '-'], 5)) { n++; if (js(c).test(s) !== (s.toLowerCase() === 'ab-')) { bad.push([c, s]); break; } }
  check('CO03', 'the same again, a number of times with a sign between, capital or small: ' + n + ' strings', !bad.length, bad);
}
{ // the numbers at the ends, dates with boxes, the sixteen-base colours, the amounts
  const bad = [];
  for (const [lo, hi] of [[0, 255], [1, 12], [100, 9999], [7, 65535]]) for (const zero of ['no', 'pad', 'opt']) { const re = js('(?:' + R.rangeSrc(lo, hi, zero) + ')'), w = String(hi).length, f = (v) => (zero === 'pad' ? String(v).padStart(w, '0') : String(v)); for (const v of [lo, lo + 1, hi - 1, hi, lo - 1, hi + 1, hi * 10]) if (v >= 0 && re.test(f(v)) !== (v >= lo && v <= hi)) bad.push([lo, hi, zero, v]); }
  const d = W(R.cond.date(R.fromOne('2026-12-31'), 'ymd', '-', true)); CASES.push([d, false]);
  if (R.read(d).segs.length !== 6) bad.push(['the boxes of the date stay', d]); const re = js(d); for (let y = 1900; y <= 2100; y++) for (let m = 0; m <= 13; m++) for (let k = 0; k <= 32; k++) { const s = y + '-' + String(m).padStart(2, '0') + '-' + String(k).padStart(2, '0'); if (re.test(s) !== (m >= 1 && m <= 12 && k >= 1 && k <= new Date(Date.UTC(y, m, 0)).getUTCDate())) { bad.push(s); break; } }
  check('CO04', 'the ends of the ranges; every day of 1900 to 2100 with the boxes kept', !bad.length, bad.slice(0, 5));
}
{ // what a change changes
  const D = (a, b) => R.diff(a, b), bad = [];
  let r = D('\\d{3}', '\\d{2,3}'); if (!r || r.lost.length || !r.got.length || !r.exact || !r.got.every((x) => /^\d{2}$/.test(x))) bad.push(r);
  r = D('0\\d', '\\d\\d'); if (!r || !r.got.length || r.got.some((x) => x[0] === '0')) bad.push(r);
  r = D('(?:a|b)', '[ab]'); if (!r || !r.same || !r.exact) bad.push(r); r = D('a+', 'aa*'); if (!r || !r.same || !r.exact) bad.push(r);
  r = D('[ab]+', '(?!a)[ab]+'); if (!r || !r.lost.length || r.exact || !r.lost.every((x) => x[0] === 'a')) bad.push(r);
  // at random: what is said to be lost or got is, and "the same" is
  const rnd = (() => { let z = 5; return (k) => { z = (z * 1103515245 + 12345) % 2147483648; return Math.floor(z / 65536) % k; }; })(), A = ['a', 'b', '[ab]', 'a?', 'b*', '(?:ab|b)', 'a{1,2}', 'b+']; let n = 0, same = 0; const SS = all(['a', 'b'], 7);
  for (let k = 0; k < 1500; k++) { const x = Array.from({ length: 1 + rnd(3) }, () => A[rnd(8)]).join(''), y = Array.from({ length: 1 + rnd(3) }, () => A[rnd(8)]).join(''), q = D(x, y), X = new RegExp('^(?:' + x + ')$'), Y = new RegExp('^(?:' + y + ')$'); n++; if (!q) { bad.push([x, y, 'none']); continue; } if (q.same) same++; if (q.same ? SS.some((s) => X.test(s) !== Y.test(s)) : q.lost.some((s) => !X.test(s) || Y.test(s)) || q.got.some((s) => X.test(s) || !Y.test(s))) bad.push([x, y, q]); }
  if (R.nothing('[ab]{4}(?=x)') === false || R.nothing('a∅') !== true || R.nothing('a+') !== false || R.nothing('(?=.{8,}).{4}') === false) bad.push('nothing');
  check('CO05', 'what a change changes: ' + n + ' pairs (' + same + ' the same), told right; nothing matches', !bad.length, bad.slice(0, 4));
}
{ // 100,000 characters, made not to match too
  const bad = [], big = 100000, T = CASES.concat(['amount', 'date', 'ip'].map((k) => [{ amount: '(?<=¥)\\d{1,3}(?:,\\d{3})*', date: R.dateSrc({ order: 'ymd', sep: '-', zero: 'pad', leap: true }), ip: '(?:(?:' + R.rangeSrc(0, 255, 'no') + ')\\.){3}(?:' + R.rangeSrc(0, 255, 'no') + ')' }[k], true])); let worst = 0, slow = 0;
  // (looked for in a text, with a sign that must come at the end and never does: each place is tried to the end of the run, so the time goes
  // with the square of the run in every program; held to 10,000 characters here and said in the record)
  // (over its time: measured twice more and the shortest taken. Other programs at the same time made 155 ms into 674; what is slow by itself is slow three times)
  const SQUARE = /^\[ab\]\+\(\?[=!]-\)$|^(?:a|-|ab|a)(?:\[\^[^\]]*\]\*|\(\?:)/;
  for (const [e, f] of T) for (const s0 of ['a'.repeat(big), 'ab'.repeat(big / 2), 'a-'.repeat(big / 2), '-'.repeat(big), '1'.repeat(big), 'a'.repeat(big) + '!', '1.'.repeat(big / 2), '2026-02-3'.repeat(big / 9)]) { const sq = f && SQUARE.test(e), s = sq ? s0.slice(0, big / 10) : s0, re = js(e, f ? 'g' : ''), once = () => { const t = process.hrtime.bigint(); if (f) { re.lastIndex = 0; let k = 0; while (re.exec(s) && k++ < 1e6) if (re.lastIndex === 0) break; else if (k > 200000) break; } else re.test(s); return Number(process.hrtime.bigint() - t) / 1e6; }; let ms = once(); for (let n = 0; n < 2 && ms > (sq ? 400 : 100); n++) ms = Math.min(ms, once()); if (sq) { if (ms > slow) slow = ms; if (ms > 400) bad.push([e, 'square', ms]); continue; } if (ms > worst) worst = ms; if (ms > 100) bad.push([e, s.slice(0, 6), Math.round(ms)]); }
  check('CO06', T.length + ' expressions on 100,000 characters: ' + Math.round(worst) + ' ms at most; those of the square on 10,000: ' + Math.round(slow) + ' ms', !bad.length, bad.slice(0, 6));
}
if (process.argv.includes('--real')) { // JavaScript, Python, Java and grep -P themselves
  const L = CASES.filter(([, f]) => !f).map((x) => x[0]), T = all(['a', 'b', '-', 'A'], 5), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rx')), src = L.map((e) => { const t = C.rxParse(e); return { js: js(e).source, fl: js(e).flags, py: C.rxSource(t, 'py'), java: C.rxSource(t, 'java'), pcre: C.rxLang(t, 'pcre').body }; });
  fs.writeFileSync(path.join(dir, 'in.json'), JSON.stringify({ src, T })); fs.writeFileSync(path.join(dir, 't.txt'), T.join('\n') + '\n');
  const want = src.map((x) => T.map((s) => (new RegExp(x.js, x.fl).test(s) ? 1 : 0)).join('')), bad = [];
  fs.writeFileSync(path.join(dir, 'a.py'), "import re,json,sys\nd=json.load(open(sys.argv[1]))\nfor x in d['src']:\n r=re.compile(x['py'],re.ASCII)\n print(''.join('1' if r.fullmatch(s) else '0' for s in d['T']))\n");
  const py = spawnSync('python3', ['-I', path.join(dir, 'a.py'), path.join(dir, 'in.json')], { encoding: 'utf8', maxBuffer: 1e9 }); py.stdout.trim().split('\n').forEach((l, j) => { if (l !== want[j]) bad.push(['python', L[j], src[j].py]); }); if (py.status) bad.push(py.stderr.slice(-300));
  fs.writeFileSync(path.join(dir, 'A.java'), 'import java.nio.file.*;import java.util.*;import java.util.regex.*;public class A{public static void main(String[] a)throws Exception{List<String> t=Files.readAllLines(Path.of(a[0])),p=Files.readAllLines(Path.of(a[1]));for(String x:p){Pattern q=Pattern.compile(x);StringBuilder b=new StringBuilder();for(String s:t)b.append(q.matcher(s).matches()?"1":"0");System.out.println(b);}}}');
  fs.writeFileSync(path.join(dir, 'p.txt'), src.map((x) => x.java).join('\n') + '\n'); const jv = spawnSync('java', [path.join(dir, 'A.java'), path.join(dir, 't.txt'), path.join(dir, 'p.txt')], { encoding: 'utf8', maxBuffer: 1e9 }); jv.stdout.trim().split('\n').forEach((l, j) => { if (l !== want[j]) bad.push(['java', L[j], src[j].java]); }); if (jv.status) bad.push(jv.stderr.slice(-300));
  src.forEach((x, j) => { const g = spawnSync('grep', ['-nP', '^(?:' + x.java + ')$', path.join(dir, 't.txt')], { encoding: 'utf8', maxBuffer: 1e9 }), hit = new Set(g.stdout.split('\n').filter(Boolean).map((l) => parseInt(l, 10))), got = T.map((s, k) => (hit.has(k + 1) ? 1 : 0)).join(''); if (got !== want[j]) bad.push(['grep -P', L[j], x.java, g.stderr]); });
  check('CO07', L.length + ' expressions on ' + T.length + ' strings by JavaScript, Python, Java and grep -P themselves: the same', !bad.length, bad.slice(0, 5));
}
console.log(failed ? failed + ' failed' : 'all passed'); process.exit(failed ? 1 : 0);
