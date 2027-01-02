// (2.6.0) expressions written over lines, (?x): the same matches as the real ones of PCRE (php) and Python; in "Build" without the spaces
// node tests/regex/spaced.cjs --real
const { conv: C, rxb: R, bt: BT } = require('./load.cjs')(), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rxsp-')), J = JSON.stringify; let failed = 0, seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); };
const check = (id, n, ok, more) => { if (!ok) failed++; console.log((ok ? 'ok   ' : 'FAIL ') + id + ' ' + n + (ok ? '' : ' ' + J(more).slice(0, 2000))); };
const WANT = [['(?x) a b # c', 'ab'], ['(?xi)a  b', '(?i)ab'], ['(?x:a b)c d', '(?:ab)c d'], ['(?x)\\d{3} - \\d{4}   # tel\n | [ ] x', '\\d{3}-\\d{4}|[ ]x'], ['(?x)(a) \\1 2', '(a)\\1(?:)2'], ['(?x) a\\ b \\# c', 'a b#c'], ['a b(?x) c (?-x) d', 'a bc d'], ['(?x) ( a (?-x: b ) c ) d', '(a(?: b )c)d'], ['a b # c', 'a b # c'], ['\\(?x y', '\\(?x y'], ['[(?x)] a', '[(?x)] a'], ['(?a)\\w+', '\\w+'], ['(?ai)a b', '(?i)a b'], ['(?J)(?<n>a)|(?<n>b)', '(?<n>a)|(?<n>b)'], ['(?x)a(?i) b', 'a(?i)b'], ['(?P<xa>a) b', '(?P<xa>a) b']];
{ const bad = WANT.map(([e, w]) => [e, R.write(R.read(e)), w]).filter((x) => x[1] !== x[2]); check('XS01', WANT.length + ' as written here', !bad.length, bad); }
{ const list = [], bad = []; const gap = () => ['', ' ', '  ', '\n  ', '\t', ' # a note (of [it]\n'][rnd(6)];
  for (const [s, e] of require('./common.cjs')) { let m; try { m = R.read(e); } catch (x) { continue; } if (/\(\?[a-zA-Z]*m|\(\*|\n/.test(e)) continue; const esc = (t) => { let o = '', c = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '\\') { o += t[i] + t[++i]; continue; } if (t[i] === '[') c++; else if (t[i] === ']' && c) c--; o += !c && /[\s#]/.test(t[i]) ? '\\' + t[i] : t[i]; } return o; };
    const spaced = '(?x)' + m.segs.map((x) => gap() + esc(R.segSrc(x, m.segs.length === 1))).join('') + gap(); list.push({ e, spaced, ss: [s, 'x' + s + 'x', s + ' ' + s, s.slice(1), s.toUpperCase(), ''] }); }
  const find = (e, s) => { const t = C.rxParse(e); if (t.js || t.own) { const r = BT.matches(BT.compile(t), s, false, 1, 300000).list[0]; return r ? [r.s, r.e] : null; } const r = C.rxMatches(C.pikeCompile(t), s, false, 1).list[0]; return r ? [r.s, r.e] : null; };
  for (const x of list) { let a, b; try { a = x.ss.map((s) => find(x.e, s)); b = x.ss.map((s) => find(x.spaced, s)); } catch (e) { bad.push([x.spaced, String(e.ja || e)]); continue; } if (J(a) !== J(b)) bad.push([x.e, x.spaced, a, b]); x.want = a; }
  check('XS02', list.length + ' common expressions with spaces and notes between their parts: the same matches', !bad.length, bad);
  if (process.argv[2] === '--real') {
    const f = path.join(dir, 'i.json'); fs.writeFileSync(f, J(list.map((x) => [x.spaced, x.ss, x.e])));
    fs.writeFileSync(path.join(dir, 'p.py'), 'import re,json,sys\ndef g(e,s):\n  m=re.search(e,s,re.ASCII); return [m.start(),m.end()] if m else None\ndef f(a,ss,b):\n  try: return [[g(a,s) for s in ss],[g(b,s) for s in ss]]\n  except Exception as x: return None\nprint(json.dumps([f(*x) for x in json.load(open(sys.argv[1]))]))');
    fs.writeFileSync(path.join(dir, 'p.php'), '<?php function g($e,$s){$k=@preg_match("\\x01".$e."\\x01u",$s,$m,PREG_OFFSET_CAPTURE);if($k===false)return false;if(!$k)return null;$a=mb_strlen(substr($s,0,$m[0][1]),"UTF-8");return [$a,$a+mb_strlen($m[0][0],"UTF-8")];}$o=[];foreach(json_decode(file_get_contents($argv[1]),true) as [$a,$ss,$b]){$o[]=[array_map(fn($s)=>g($a,$s),$ss),array_map(fn($s)=>g($b,$s),$ss)];}echo json_encode($o);');
    const run = (c, a) => { const r = spawnSync(c, [a, f], { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.status) throw new Error(r.stderr.slice(0, 400)); return JSON.parse(r.stdout); }, b2 = []; const n = {};
    // (the language itself: the spaced one as the one without spaces; that the page reads the latter as the language does is own.cjs and code.cjs)
    for (const [l, r] of [['Python', run('python3', path.join(dir, 'p.py'))], ['PCRE', run('php', path.join(dir, 'p.php'))]]) { n[l] = 0; r.forEach((x, j) => { if (!x || x[1].includes(false)) return; n[l]++; if (J(x[0]) !== J(x[1])) b2.push([l, list[j].spaced, x]); }); }
    check('XS03', 'the same in the real ones: ' + J(n), !b2.length, b2);
  } }
fs.rmSync(dir, { recursive: true, force: true }); console.log(failed ? failed + ' failed' : 'all passed'); process.exit(failed ? 1 : 0);
