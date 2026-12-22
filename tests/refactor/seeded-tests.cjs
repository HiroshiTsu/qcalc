// No random number without a seed in the tests (2.2.1, fix/seeded-tests-221; QCalc実装5). CV03 of tests/ui/test-conv200.js failed once in the full
// test, on an expression nobody could make again: a real fault of the app, found again after some 400,000 more expressions.
//   ST01 in tests/, core/ and manual/: no Math.random, crypto random, $RANDOM; in Java no new Random() or Math.random(); in Python (also written
//        inside a .js) no function of random before random.seed(…), no random.Random() without one. The seeds: tests/lib/seeded.js.
//        A line that must differ each time and that no test reads: "// random-ok: <why>" on it or on the line above
//   ST02 the same seed gives the same numbers, another one others; in the page (seedPage) as in node
//   ST03 the check finds each of them put into a file
// Usage: node tests/refactor/seeded-tests.cjs [<repo>]
const fs = require('fs'), path = require('path'), vm = require('vm');
const { treeOf } = require('../lib/tree.cjs');
const repo = treeOf(process.argv[2]).root;
const { rng, seedPage } = require('../lib/seeded.js');
let failed = 0;
const check = (id, name, bad) => { if (bad.length) failed++; console.log((bad.length ? 'FAIL ' : 'PASS ') + id + '  ' + name + (bad.length ? '\n  ' + bad.slice(0, 20).join('\n  ') : '')); };
const OK = /random-ok: \S/;

function found(file, text) {
  const out = [], L = text.split('\n'), ext = path.extname(file);
  const js = /^\.(js|cjs|mjs|ts|html)$/.test(ext), py = ext === '.py' || js;
  let seeded = -1; // (the line of the last random.seed)
  L.forEach((l, i) => {
    if (OK.test(l) || (i && OK.test(L[i - 1]) && /^\s*(\/\/|#)/.test(L[i - 1]))) return;
    const code = js || ext === '.java' ? l.replace(/^\s*(\/\/|\*).*$/, '').replace(/\s\/\/ .*$/, '') : l.replace(/^\s*#(?!!).*$/, '');
    const say = (what) => out.push(file + ':' + (i + 1) + '  ' + what);
    if (js && /\bMath\s*(\.\s*random\b|\[\s*['"]random)/.test(code)) say('Math.random: RND() after seedPage(page, SEED), or rng(SEED) of tests/lib/seeded.js');
    if (js && /\b(getRandomValues|randomUUID|randomBytes|randomInt)\b/.test(code)) say('a random number of crypto');
    if (ext === '.java' && /\bnew\s+(java\.util\.)?Random\(\s*\)|\bMath\.random\(|\bSecureRandom\b|\bThreadLocalRandom\b/.test(code)) say('new Random() without a seed');
    if (ext === '.sh' && /\$\{?RANDOM\b|\/dev\/u?random/.test(code)) say('$RANDOM');
    if (py) {
      if (/\brandom\.seed\(\s*[^)\s]/.test(code)) seeded = i;
      if (/\brandom\.Random\(\s*\)|\brandom\.seed\(\s*\)|\bos\.urandom\(|\bsecrets\.\w+\(|\bSystemRandom\b/.test(code)) say('Python: random numbers without a seed');
      if (seeded < 0 && /(?<![\w.$])random\.(random|randint|randrange|choice|choices|shuffle|sample|uniform|gauss|getrandbits)\(/.test(code)) say('Python: random.' + ' before random.seed(…)');
    }
  });
  return out;
}

const ME = path.join('tests', 'refactor', 'seeded-tests.cjs'), all = [];
let files = 0;
const walk = (d) => {
  for (const e of fs.readdirSync(path.join(repo, d), { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) { if (!/^(node_modules|\.git|build)$/.test(e.name)) walk(f); continue; }
    if (f === ME || !/\.(js|cjs|mjs|ts|html|py|java|sh)$/.test(e.name)) continue;
    files++; all.push(...found(f, fs.readFileSync(path.join(repo, f), 'utf8')));
  }
};
for (const d of ['tests', 'core', 'manual']) if (fs.existsSync(path.join(repo, d))) walk(d);
check('ST01', files + ' files: every random number from a seed', files > 300 ? all : ['only ' + files + ' files looked at']);

(async () => {
  const ten = (f) => Array.from({ length: 10 }, f).join(), w = {}; w.window = w;
  const page = { evaluate: async (t) => vm.runInNewContext(t, w) };
  await seedPage(page, 7); const a = ten(w.RND); await seedPage(page, 7); const b = ten(w.RND), c = ten(rng(7)), d = ten(rng(8)), many = Array.from({ length: 20000 }, rng(3)), mean = many.reduce((x, y) => x + y, 0) / many.length;
  check('ST02', 'a seed again, the same numbers', [a === b || 'the page: not the same twice', a === c || 'the page and node differ', c !== d || 'two seeds alike', (many.every((x) => x >= 0 && x < 1) && Math.abs(mean - 0.5) < 0.01) || 'not between 0 and 1: ' + mean].filter((x) => x !== true));
  const bad = [['a.js', 'const x = Math.random();'], ['a.cjs', 'f(() => Math["random"]())'], ['a.mjs', 'crypto.getRandomValues(b)'], ['A.java', 'Random r = new Random();'], ['a.sh', 'echo $RANDOM'], ['a.py', 'x = random.randint(1, 2)'],
    ['b.py', 'r = random.Random()'], ['b.js', 'const PY = `\nimport random\nn=random.choice([1])`;']];
  const good = [['a.js', 'const x = Math.random(); // random-ok: the name of a tab'], ['a.js', '// (Math.random was used)\nconst x = RND();'], ['A.java', 'Random r = new Random(33);'], ['a.py', 'random.seed(4)\nx = random.randint(1, 2)'], ['b.py', 'rnd = random.Random(7)\nx = rnd.randint(1, 2)']];
  check('ST03', 'the check finds them', bad.filter(([f, t]) => found(f, t).length !== 1).map((x) => 'not found: ' + x[1]).concat(good.filter(([f, t]) => found(f, t).length).map((x) => 'found, but right: ' + x[1])));
  process.exitCode = failed ? 1 : 0;
})();
