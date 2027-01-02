// What the RegExp of the page has not (D-265): a form inside itself, conditions, \K, sets cut by sets, branches with the same numbers, \X \N \G,
// (?(DEFINE)…), the verbs. The matcher of it-rxbt.js against the real PCRE2 (php: first match with its groups; every match), written as the tool writes it
// for grep -P; the writing for Python and Java, where there is one, against the real ones; and random expressions: node tests/regex/own.cjs --real
const { conv: C, rxb: R, bt: BT } = require('./load.cjs')(), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rxown-')); let failed = 0;
const check = (id, n, ok, more) => { if (!ok) failed++; console.log((ok ? 'ok   ' : 'FAIL ') + id + ' ' + n + (ok ? '' : ' ' + JSON.stringify(more).slice(0, 1800))); };
const all = (ch, n) => { const l = ['']; let a = 0; for (let k = 0; k < n; k++) { const e = l.length; for (; a < e; a++) for (const c of ch) l.push(l[a] + c); } return l; };
const { X, maker } = require('./owngen.cjs');
const php = `<?php $in = json_decode(file_get_contents($argv[1]), true); $out = []; foreach ($in as [$re, $ss]) { $row = []; foreach ($ss as $s) { $k = @preg_match('~' . str_replace('~', '\\\\~', $re) . '~u', $s, $m, PREG_OFFSET_CAPTURE | PREG_UNMATCHED_AS_NULL); if ($k === false) { $row[] = preg_last_error() === 0 ? 'bad' : 'err'; continue; } $r = null; if ($k) { $r = []; foreach ($m as $i => $x) if (is_int($i)) $r[] = $x[1] < 0 ? null : [mb_strlen(substr($s, 0, $x[1]), 'UTF-8'), mb_strlen($x[0], 'UTF-8')]; } $a = @preg_match_all('~' . str_replace('~', '\\\\~', $re) . '~u', $s, $mm, PREG_OFFSET_CAPTURE); $row[] = [$r, $a ? array_map(fn($x) => [mb_strlen(substr($s, 0, $x[1]), 'UTF-8'), mb_strlen($x[0], 'UTF-8')], $mm[0]) : []]; } $out[] = $row; } echo json_encode($out);`;
fs.writeFileSync(path.join(dir, 'p.php'), php);
const real = (list) => { const o = real1(list, 1), j = o.map((r, k) => (r.indexOf('err') >= 0 ? k : -1)).filter((k) => k >= 0); if (j.length) { const p = real1(j.map((k) => list[k]), 0); j.forEach((k, m) => { o[k] = o[k].map((x, y) => (x === 'err' ? p[m][y] : x)); }); } return o; };
// (with its compiler, and without it where that gives an error)
const real1 = (list, jit) => { fs.writeFileSync(path.join(dir, 'in.json'), JSON.stringify(list)); const r = spawnSync('php', ['-d', 'pcre.jit=' + jit, '-d', 'memory_limit=2G', path.join(dir, 'p.php'), path.join(dir, 'in.json')], { encoding: 'utf8', maxBuffer: 1 << 30 }); if (r.status) throw new Error(r.stderr + r.stdout.slice(0, 300)); return JSON.parse(r.stdout); };
// the first match and every match by the tool's own matcher, in the form of the above
const mine = (t, M, s) => { try { const g = (r) => Array.from({ length: (t.groups || 0) + 1 }, (x, k) => (r.caps[2 * k] < 0 || r.caps[2 * k + 1] < 0 || r.caps[2 * k] === undefined ? null : [r.caps[2 * k], r.caps[2 * k + 1] - r.caps[2 * k]])); const r = BT.matches(M, s, false, 1000, 300000); return [r.list.length ? g(r.list[0]) : null, r.list.map((m) => [m.s, m.e - m.s])]; } catch (e) { if (e.steps) return 'err'; throw e; } };
const J = JSON.stringify;
// (php leaves out the groups at the end that took no part; an empty match is followed otherwise by each: then the first match only)
const same = (a, b) => { if (a === 'err' || b === 'err') return true; const pad = (r) => { if (!r) return r; const x = r.slice(); while (x.length > 1 && x[x.length - 1] === null) x.pop(); return x; }; return J(pad(a[0])) === J(pad(b[0])) && (a[1].concat(b[1]).some((x) => x[1] === 0) || J(a[1]) === J(b[1])); };
{
  const bad = []; let n = 0, hits = 0, stop = 0; const who = {}; const list = X.map(([e, ch]) => { const t = C.rxParse(e), L = C.rxLang(t, 'pcre'); return { e, t, M: BT.compile(t), src: L.src, ss: all(Array.from(ch), ch.length > 4 ? 5 : ch.length > 3 ? 6 : ch.length > 2 ? 7 : 9) }; });
  const out = real(list.map((x) => [x.src, x.ss]));
  list.forEach((x, j) => x.ss.forEach((s, k) => { const a = mine(x.t, x.M, s), b = out[j][k]; n++; if (a === 'err' || b === 'err') { stop++; const w = x.e + (a === 'err' ? ' own' : '') + (b === 'err' ? ' php' : ''); who[w] = (who[w] || 0) + 1; } if (b !== 'bad' && b[0]) hits++; if (b === 'bad' || !same(a, b)) { if (bad.filter((y) => y[0] === x.e).length < 2) bad.push([x.e, x.src, s, a, b]); } }));
  if (process.env.SHOW) console.log(who);
  check('OW01', X.length + ' expressions, ' + n + ' strings (' + hits + ' with a match, ' + stop + ' stopped): the matches and the groups of PCRE2', !bad.length, bad);
}
{
  // random ones
  const make = maker(20270102);
  const list = []; let refused = 0; const ss = all(['a', 'b', 'c'], 5);
  while (list.length < 3000) { const e = make(); let t; try { t = C.rxParse(e); } catch (x) { refused++; continue; } if (!t.own || t.chars.length > 90) continue; const L = C.rxLang(t, 'pcre'); if (L.no) { refused++; continue; } let M; try { M = BT.compile(t); } catch (x) { refused++; continue; } list.push({ e, t, M, src: L.src, ss }); }
  const out = real(list.map((x) => [x.src, x.ss])), bad = []; let n = 0, hits = 0, stop = 0, no = 0;
  list.forEach((x, j) => { if (out[j][0] === 'bad') { no++; return; } x.ss.forEach((s, k) => { const b = out[j][k], a = mine(x.t, x.M, s); n++; if (a === 'err' || b === 'err') { stop++; return; } if (b[0]) hits++; if (!same(a, b) && bad.filter((y) => y[0] === x.e).length < 1) bad.push([x.e, x.src, s, a, b]); }); });
  bad.sort((p, q) => p[0].length - q[0].length);
  check('OW02', list.length + ' random expressions (' + no + ' not read by PCRE2), ' + n + ' strings (' + hits + ' with a match, ' + stop + ' stopped)', !bad.length, [bad.length, bad.slice(0, 8)]);
}
if (process.argv[2] === '--real') {
  // the writing for Python, Java and JavaScript, where there is one: the same places
  const E = X.concat([['(?<=a+)b', 'ab'], ['(?<=ab|c)d', 'abcd'], ['(?<!ab|c)d', 'abcd'], ['(?<=a?b)c', 'abc'], ['(?<=(?:a|bc)d{2,})e', 'abcde'], ['(?m)^a$', 'ab\n'], ['(?m)a$|^b', 'ab\n']]).map(([e, ch]) => { const t = C.rxParse(e); return { e, t, ss: all(Array.from(ch), ch.length > 4 ? 4 : 5).filter((s) => !/\u0301/.test(s)) }; }), cnt = {}, bad = [];
  const want = (x, s) => { if (x.t.own) return mine(x.t, x.M = x.M || BT.compile(x.t), s)[1]; const o = {}, re = new RegExp((x.t.anchS ? '^' : '') + C.rxSource(x.t, 'js', o) + (x.t.anchE ? '$' : ''), 'gu' + (o.flags || '')); return [...s.matchAll(re)].map((m) => [m.index, m[0].length]); };
  const by = {}; for (const l of ['js', 'py', 'java', 'pcre']) { by[l] = E.map((x) => C.rxLang(x.t, l)); cnt[l] = by[l].filter((y) => !y.no).length; }
  const out = {};
  out.js = E.map((x, j) => by.js[j].no ? null : x.ss.map((s) => [...s.matchAll(new RegExp(by.js[j].src, 'gu' + (by.js[j].o.flags || '')))].map((m) => [m.index, m[0].length])));
  fs.writeFileSync(path.join(dir, 'i.json'), J(E.map((x, j) => [by.py[j].no ? null : by.py[j].src, x.ss])));
  fs.writeFileSync(path.join(dir, 'p.py'), 'import re,json,sys\nprint(json.dumps([None if e is None else [[[m.start(),m.end()-m.start()] for m in re.finditer(e,s,flags=re.ASCII)] for s in ss] for e,ss in json.load(open(sys.argv[1]))]))');
  const py = spawnSync('python3', [path.join(dir, 'p.py'), path.join(dir, 'i.json')], { encoding: 'utf8', maxBuffer: 1 << 30 }); if (py.status) console.log(py.stderr.slice(-400)); out.py = JSON.parse(py.stdout || '[]');
  const q = (s) => J(s).replace(/[^\x20-\x7e]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); fs.writeFileSync(path.join(dir, 'E.txt'), E.map((x, j) => (by.java[j].no ? '-' : 'E') + '\t' + (by.java[j].src || '').replace(/\n/g, '\\n') + '\t' + x.ss.map((s) => s.replace(/\n/g, '\u0002')).join('\u0001')).join('\n')); void q;
  fs.writeFileSync(path.join(dir, 'M.java'), 'import java.util.regex.*;import java.nio.file.*;public class M{public static void main(String[] a)throws Exception{StringBuilder o=new StringBuilder("[");boolean f=true;for(String l:Files.readString(Path.of(a[0])).split("\\n",-1)){String[] p=l.split("\\t",-1);if(!f)o.append(",");f=false;if(p[0].equals("-")){o.append("null");continue;}Pattern P=Pattern.compile(p[1]);o.append("[");boolean g=true;for(String s:p[2].split("\\u0001",-1)){if(!g)o.append(",");g=false;o.append("[");Matcher m=P.matcher(s.replace((char)2,(char)10));boolean h=true;while(m.find()){if(!h)o.append(",");h=false;o.append("["+m.start()+","+(m.end()-m.start())+"]");}o.append("]");}o.append("]");}System.out.print(o.append("]"));}}');
  const jv = spawnSync('java', [path.join(dir, 'M.java'), path.join(dir, 'E.txt')], { encoding: 'utf8', maxBuffer: 1 << 30 }); if (jv.status) console.log(jv.stderr.slice(-600)); out.java = JSON.parse(jv.stdout || '[]');
  let n = 0; for (const l of ['js', 'py', 'java']) E.forEach((x, j) => { if (by[l][j].no) return; x.ss.forEach((s, k) => { const w = want(x, s), g = out[l][j] && out[l][j][k]; n++; if (J(w) !== J(g) && !(w.concat(g || []).some((y) => y[1] === 0)) && bad.filter((y) => y[0] === l && y[1] === x.e).length < 1) bad.push([l, x.e, by[l][j].src, s, w, g]); }); });
  check('OW03', E.length + ' expressions as written for JavaScript (' + cnt.js + ' can be), Python (' + cnt.py + '), Java (' + cnt.java + '), PCRE (' + cnt.pcre + '): ' + n + ' comparisons', !bad.length, bad);
}
{
  // two groups of the same name in two forms (JavaScript of 2025; PCRE with (?J)): read, built, and the same as PCRE2
  const E = ['(?<y>\\d\\d)-(?<m>\\d)|(?<m>\\d)/(?<y>\\d\\d)', '(?:(?<n>a)|(?<n>b))c', '(?<n>a)|x(?:(?<n>b)|(?<n>c))', '((?<k>1)|(?<k>2))+'], bad = [], ss = all(['1', '2', '-', '/', 'a', 'b'], 5).concat(['ac', 'bc', 'xc', 'xb']);
  const list = E.map((e) => { const t = C.rxParse(e); return { e, t, M: C.pikeCompile(t), src: C.rxLang(t, 'pcre').src }; }), out = real(list.map((x) => [x.src, ss])); let n = 0;
  list.forEach((x, j) => { if (R.write(R.read(x.e)) !== x.e) bad.push([x.e, 'built']); ss.forEach((s, k) => { const r = C.rxMatches(x.M, s, false, 1000).list, a = [r.length ? Array.from({ length: x.t.groups + 1 }, (y, g) => (r[0].caps[2 * g] < 0 ? null : [r[0].caps[2 * g], r[0].caps[2 * g + 1] - r[0].caps[2 * g]])) : null, r.map((m) => [m.s, m.e - m.s])]; n++; if (out[j][k] === 'bad' || J(a[1]) !== J(out[j][k][1])) if (bad.length < 4) bad.push([x.e, x.src, s, a, out[j][k]]); }); });
  for (const e of ['(?<n>a)(?<n>b)', '(?<n>a|(?<n>b))', '(?<n>a)|(?<n>b)\\k<n>', '((?<n>a)|x)(?<n>b)']) { let er = ''; try { C.rxParse(e); } catch (x) { er = x.id || String(x); } if (!/two-groups/.test(er)) bad.push([e, 'not refused', er]); }
  const L = C.rxParse(E[0]); if (C.rxReplace(C.pikeCompile(L), '12-3 4/56', '$<y>', L.names).text !== '12 56') bad.push(['replace', C.rxReplace(C.pikeCompile(L), '12-3 4/56', '$<y>', L.names).text]);
  check('OW04', E.length + ' expressions with one name twice, ' + n + ' strings: as PCRE2; refused where both can take part', !bad.length, bad);
}
void R; console.log(failed ? failed + ' failed' : 'all passed'); process.exit(failed ? 1 : 0);
