// (SCREENS 01, 2.6.0) what is copied from "Build" gives the same result where it is pasted: "the whole text has this form" with ^ and $ around it
//   PC01 what is tried on the screen (the whole / in a text) = the copied text looked for by the matchers of the page
//   PC02 the same in the real JavaScript, and with --real in Python, Java, PCRE (php) and grep -P, for what the language reads as the page does;
//        the code for programs (fullmatch, matches(), ^(?: )$) too
//   PC03 ^ and $ not put twice, (?i) first, (?: ) around forms side by side: as written here
// (strings that end with a new line are left out of PC02: $ of Python, Java and PCRE lets one follow; that is said on the screen)
// node tests/regex/paste.cjs [--real]
const { conv: C, rxb: R, bt: BT } = require('./load.cjs')(), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rxpaste-')), J = JSON.stringify; let failed = 0;
const check = (id, n, ok, more) => { if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + n + (ok ? '' : ' ' + J(more).slice(0, 2500))); };
// whether a string matches, as the screen says it
const tester = (src) => { const t = C.rxParse(src); if (t.own || t.js) { const M = BT.compile(t); return (s, whole) => { try { return BT.matches(M, s, whole, 1, 200000).list.length > 0; } catch (e) { if (e.steps) return null; throw e; } }; } const M = C.pikeCompile(t); return (s, whole) => C.rxMatches(M, s, whole, 1).list.length > 0; };
const E = require('./common.cjs').concat(require('./owngen.cjs').X.map(([e, ch]) => [ch, e]), [['ab', '^ab$'], ['ab', '^ab'], ['ab', 'ab$'], ['a', '^a|b$'], ['a', 'a|b'], ['A', '(?i)a|b'], ['AB', '(?i)ab'], ['AB', '(?i)^ab$'], ['a\nb', '(?m)^b$'], ['a\nb', '(?m)a$\\n^b'], ['a\nb', '(?im)^B$'], ['b', '(?:a|b)'], ['ab', '(?:a|b)+'], ['ab', '(a|ab)(c|bcd)?'], ['aa', 'a+?'], ['a', '\\Aa\\z'], ['aa', '(a)\\1'], ['a1', '(a)\\g{1}?1'], ['1', '(?=.*\\d).{1,}'], ['ab', 'a(?#x)b'], ['', 'a*'], ['', '^$'], ['ab', '(?s)a.'], ['jpg', 'jpg|png|gif'], ['x.jpg', '\\.(?:jpg|png)'], ['¥12', '(?<=¥)\\d+'], ['a', '^|a'], ['ab', 'a\\bb?']]);
const list = [], skip = [];
for (const [s, e] of E) {
  let m; try { m = R.read(e); } catch (x) { skip.push(e); continue; }
  if (/\(\*(?:ACCEPT|COMMIT|PRUNE|SKIP|THEN)/.test(e)) { skip.push(e); continue; } // (a verb ends or stops the whole search: what follows it, $ too, is not read)
  const ss = new Set(s.split('\n').concat(s, '', 'a', 'ab', 'b')); for (const x of R.egs(m.segs, 3)) ss.add(x);
  for (const x of Array.from(ss)) { ss.add('x' + x); ss.add(x + 'x'); ss.add(' ' + x + ' '); ss.add(x + x); ss.add(x.slice(1)); ss.add(x.slice(0, -1)); ss.add(x.toUpperCase()); ss.add('1' + x); ss.add(x + '\n' + x); ss.add(x + '\n'); }
  list.push({ e, m, whole: R.copied(m, false), find: R.copied(m, true), ss: Array.from(ss) });
}
{ const bad = []; let n = 0, hit = 0;
  for (const x of list) { if (x.find !== x.e && x.find !== R.write(x.m)) bad.push(['find', x.e, x.find]); let f, g; try { f = tester(x.e); g = tester(x.whole); } catch (e) { bad.push([x.e, x.whole, String(e.en || e)]); continue; } for (const s of x.ss) { const a = f(s, true), b = g(s, false); if (a === null || b === null) continue; n++; if (a) hit++; if (a !== b) { bad.push([x.e, x.whole, s, a, b]); break; } } }
  check('PC01', list.length + ' expressions, ' + n + ' strings (' + hit + ' match): the copied text finds what "the whole" matches', !bad.length, bad); }
{ const want = { '03-\\d{4}': '^03-\\d{4}$', '^ab$': '^ab$', '^ab': '^ab$', 'ab$': '^ab$', 'jpg|png': '^(?:jpg|png)$', '(?i)ab': '(?i)^ab$', '(?i)a|b': '(?i)^(?:a|b)$', '(?m)^b$': '^(?m:^b$)$', '(?:a|b)+': '^(?:a|b)+$', '^a|b$': '^(?:^a|b$)$', '\\Aa\\z': '\\Aa\\z', '^$': '^$', '(?<=a)b': '^(?<=a)b$' };
  const bad = Object.keys(want).map((e) => [e, R.copied(R.read(e), false), want[e]]).filter((x) => x[1] !== x[2]);
  check('PC03', 'the copied text as written here (' + Object.keys(want).length + ')', !bad.length, bad); }
{ // the real languages
  const real = process.argv[2] === '--real', out = {}, ask = list.map((x) => ({ x, ss: x.ss.filter((s) => !/\n$/.test(s)) })), rows = [];
  ask.forEach((a) => { for (const src of [a.x.e, a.x.whole]) rows.push([src, a.ss]); for (const l of ['js', 'py', 'java', 'pcre']) { const L = C.rxLang(C.rxParse(a.x.e), l, true); a[l] = L.no ? null : L; } });
  out.JavaScript = rows.map(([src, ss]) => { try { const re = new RegExp(src, 'u'); return ss.map((s) => re.test(s)); } catch (e) { return null; } });
  const code = { JavaScript: ask.map((a) => a.js && a.ss.map((s) => new RegExp(a.js.src, 'u' + (a.js.o.flags || '')).test(s))) };
  if (real) {
    const io = (name, cmd, args, text) => { const f = path.join(dir, name); fs.writeFileSync(f, text); const r = spawnSync(cmd, args.concat(f), { encoding: 'utf8', maxBuffer: 1 << 30 }); if (r.status) throw new Error(name + ' ' + r.stderr.slice(0, 500)); return JSON.parse(r.stdout); };
    fs.writeFileSync(path.join(dir, 'p.py'), 'import re,json,sys\ndef f(e,ss):\n  try: p=re.compile(e)\n  except Exception: return None\n  return [p.search(s) is not None for s in ss]\nprint(json.dumps([f(e,s) for e,s in json.load(open(sys.argv[1]))]))');
    fs.writeFileSync(path.join(dir, 'p.php'), '<?php $o=[];foreach(json_decode(file_get_contents($argv[1]),true) as [$e,$ss]){$r=[];foreach($ss as $s){$k=@preg_match("\\x01".$e."\\x01u",$s);$r[]=$k===false?null:$k===1;}$o[]=$r;}echo json_encode($o);');
    fs.writeFileSync(path.join(dir, 'M.java'), 'import java.util.regex.*;import java.nio.file.*;public class M{static String u(String s){return s.replace((char)2,(char)10);}public static void main(String[] a)throws Exception{StringBuilder o=new StringBuilder("[");boolean f=true;for(String l:Files.readString(Path.of(a[0])).split("\\n",-1)){if(!f)o.append(",");f=false;int t=l.indexOf((char)3);Pattern P;try{P=Pattern.compile(u(l.substring(0,t)));}catch(Exception e){o.append("null");continue;}o.append("[");boolean g=true;for(String s:l.substring(t+1).split("\\u0001",-1)){if(!g)o.append(",");g=false;o.append(P.matcher(u(s)).find());}o.append("]");}System.out.print(o.append("]"));}}');
    const jt = (l) => l.map(([e, ss]) => e.replace(/\n/g, '\u0002') + '\u0003' + ss.map((s) => s.replace(/\n/g, '\u0002')).join('\u0001')).join('\n');
    const py = (l) => io('a.json', 'python3', [path.join(dir, 'p.py')], J(l)), ph = (l) => io('b.json', 'php', [path.join(dir, 'p.php')], J(l)), jv = (l) => io('c.txt', 'java', [path.join(dir, 'M.java')], jt(l));
    out.Python = py(rows); out['PHP (PCRE)'] = ph(rows); out.Java = jv(rows);
    const cs = (k) => ask.map((a) => [a[k] ? a[k].src : '(', a.ss]); code.Python = py(cs('py')); code['PHP (PCRE)'] = ph(cs('pcre')); code.Java = jv(cs('java'));
  }
  const bad = [], said = []; let n = 0;
  for (const l of Object.keys(out)) { let used = 0, coded = 0; ask.forEach((a, j) => {
    // (\s \w \b of Java, PCRE and Python are not those of JavaScript outside ASCII: the code is written for that, the pasted text cannot be)
    const odd = (s) => l !== 'JavaScript' && /\\[sSwWbB]/.test(a.x.e) && /[^\x00-\x7f]/.test(s), f = tester(a.x.e), w = a.ss.map((s) => (odd(s) ? null : f(s, true))), fi = a.ss.map((s) => (odd(s) ? null : f(s, false))), o = out[l][2 * j], p = out[l][2 * j + 1], c = code[l][j];
    if (c && !c.includes(null)) { coded++; a.ss.forEach((s, k) => { if (w[k] !== null && c[k] !== w[k] && bad.filter((y) => y[2] === a.x.e).length < 1) bad.push([l, 'code', a.x.e, s, w[k], c[k]]); }); }
    if (!o || o.includes(null) || o.some((v, k) => fi[k] !== null && v !== fi[k])) return; // (the language reads the expression itself otherwise, or not)
    used++; if (!p) { bad.push([l, 'not read', a.x.e, a.x.whole]); return; }
    a.ss.forEach((s, k) => { if (w[k] === null) return; n++; if (p[k] !== w[k] && bad.filter((y) => y[2] === a.x.e).length < 1) bad.push([l, 'pasted', a.x.e, a.x.whole, s, w[k], p[k]]); }); });
    said.push(l + ' ' + used + ' pasted, ' + coded + ' as code'); }
  if (real) { // grep -P on a line
    const g = ask.filter((a) => !/\n/.test(a.x.e)).slice(0, 120); let used = 0; for (const a of g) { const ss = a.ss.filter((s) => !/\n/.test(s) && s !== '' && !(/\\[sSwWbB]/.test(a.x.e) && /[^\x00-\x7f]/.test(s))), f = tester(a.x.e), run = (e) => { const r = spawnSync('grep', ['-nP', '--', e], { input: ss.join('\n') + '\n', encoding: 'utf8', env: Object.assign({}, process.env, { LC_ALL: 'C.UTF-8' }) }); if (r.status === 2) return null; const on = new Set(r.stdout.split('\n').filter(Boolean).map((x) => +x.split(':')[0] - 1)); return ss.map((s, k) => on.has(k)); }; const o = run(a.x.e), p = run(a.x.whole); if (!o || o.some((v, k) => v !== f(ss[k], false))) continue; used++; if (!p) { bad.push(['grep -P', 'not read', a.x.e, a.x.whole]); continue; } ss.forEach((s, k) => { n++; if (p[k] !== f(s, true) && bad.filter((y) => y[2] === a.x.e).length < 1) bad.push(['grep -P', 'pasted', a.x.e, a.x.whole, s, f(s, true), p[k]]); }); } said.push('grep -P ' + used); }
  check('PC02', said.join('; ') + '; ' + n + ' comparisons of what is pasted', !bad.length, [bad.length, bad.slice(0, 14)]); }
if (skip.length) console.log('left out: ' + skip.length + ' ' + J(skip).slice(0, 200));
fs.rmSync(dir, { recursive: true, force: true }); console.log(failed ? failed + ' failed' : 'all passed'); process.exit(failed ? 1 : 0);
