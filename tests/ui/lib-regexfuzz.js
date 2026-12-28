// Random expressions for the regular expressions of the app (it.js, QIT._.conv) against JavaScript's RegExp: CV03 of tests/ui/test-conv200.js, and
// many more by hand (2.2.1, fix/seeded-tests-221):
//   node tests/ui/lib-regexfuzz.js http://127.0.0.1:8787/ [--from 1] [--n 200000] [--jobs 2]
// Every expression has a seed of its own (from, from + 1, …) and its strings come from it: one that differs is made again alone, --from <seed> --n 1.
// Two of five are with lazy quantifiers (a whole match only). fuzz() runs in the page, after seedPage (window.__rng).
const ARGS = require('../lib/testrun.cjs');
function fuzz({ from, n, most }) {
  const C = window.QIT._.conv, Au = window.QIT._.auto;
  const wide = ['a', 'b', '0', '1', '-', '\\d', '\\w', '\\s', '\\D', '.', '[ab]', '[^a]', '[0-1a]', '[a-c]', 'é', '\\.', ' '];
  const some = ['a', 'b', '0', '1', '-', ' ', 'é', '😀', '\n', '.', 'c'];
  const toCp = (s, i16) => Array.from(s.slice(0, i16)).length;
  const bad = []; let k2 = 0, done = 0, big = 0;
  for (let seed = from; seed < from + n && bad.length < (most || 1e9); seed++) {
    const rnd = window.__rng(seed), R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (a) => a[R(0, a.length - 1)], lazy = seed % 5 >= 3;
    // (every second one of a and b alone: strings that go deep into the repeats and the groups, which one of 11 characters seldom does)
    const close = seed % 2 === 0, deep = seed % 4 === 0, atoms = close ? ['a', 'b', 'a', '[ab]'] : wide, chars = close ? ['a', 'b'] : some;
    const q = lazy ? ['*', '+', '?', '*?', '+?', '??', '{1,2}?'] : ['*', '+', '?', '{2}', '{1,3}', '{0,2}', '{2,}'];
    const gen = (d) => {
      const r = rnd();
      if (d <= 0 || r < (deep ? 0.05 : 0.3)) return pick(atoms) + (deep && rnd() < 0.5 ? pick(q) : '');
      // (deep: repeats in repeats, most of what differed until 2.2.1: a round that takes no character)
      if (deep && r < 0.3) return '(' + gen(d - 1) + ')' + pick(q);
      if (r < 0.5) return gen(d - 1) + gen(d - 1);
      if (r < 0.62) return '(' + gen(d - 1) + '|' + gen(d - 1) + ')';
      if (r < 0.72) return '(?:' + gen(d - 1) + ')' + pick(q);
      if (r < 0.85) return '(' + gen(d - 1) + ')' + pick(q);
      return pick(atoms) + pick(q);
    };
    let e = gen(R(1, deep ? 5 : 4)); if (rnd() < 0.1) e = '^' + e; if (rnd() < 0.1) e = e + '$';
    done++;
    let s = '';
    const fault = (kind, want, got) => bad.push({ seed, kind, e, s, want, got });
    try {
      const tree = C.rxParse(e), M = C.pikeCompile(tree), src = C.rxSource(tree, 'js');
      const re1 = new RegExp('^(?:' + src + ')$', 'u'), reg = new RegExp((tree.anchS ? '^' : '') + src + (tree.anchE ? '$' : ''), 'gu');
      const N = C.rxToNFA(tree);
      // (more states than the tool makes, a limit it says: the rest is compared all the same)
      let dfa = null; try { dfa = C.subsetDFA(N).A; } catch (x) { if (!/more than/.test(String(x && x.message))) throw x; big++; }
      const autos = dfa ? [N, dfa, C.minimize(dfa).A] : [N];
      for (let k = 0; k < 30; k++) {
        s = Array.from({ length: R(0, 7) }, () => pick(chars)).join('');
        const want = re1.test(s), got = [C.rxMatches(M, s, true).list.length > 0].concat(autos.map((A) => Au.autoRun(A, s).ok));
        if (got.some((x) => x !== want)) { fault('whole', want, got); break; }
        if (lazy) continue;
        const js = [...s.matchAll(reg)].map((m) => [toCp(s, m.index), toCp(s, m.index + m[0].length)].concat(m.slice(1).map((g) => (g === undefined ? null : g))));
        const r = C.rxMatches(M, s, false);
        const mine = r.list.map((m) => [m.s, m.e].concat(Array.from({ length: M.G }, (x, g) => (m.caps[2 * g + 2] < 0 || m.caps[2 * g + 3] < 0 ? null : String.fromCodePoint(...r.cps.slice(m.caps[2 * g + 2], m.caps[2 * g + 3]))))));
        if (JSON.stringify(js) !== JSON.stringify(mine)) { fault('find', js, mine); break; }
        const a = s.replace(reg, '[$1|$&]'), b = C.rxReplace(M, s, '[$1|$&]', tree.names).text;
        if (a !== b) { fault('replace', a, b); break; }
        k2++;
      }
    } catch (x) { fault('error', '', String(x && x.message || x)); }
  }
  return { n: done, k2, bad, big };
}
module.exports = { fuzz };

if (require.main === module) (async () => {
  const { chromium } = require('playwright'), { seedPage } = require('../lib/seeded.js');
  const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : Number(args[i + 1]); };
  const BASE = args.find((a) => /^https?:/.test(a)) || ARGS.base(8787), from = opt('--from', 1), n = opt('--n', 200000), STEP = 500;
  const b = await chromium.launch(), left = []; for (let i = from; i < from + n; i += STEP) left.push(i);
  let done = 0, strings = 0, bad = 0, big = 0;
  await Promise.all(Array.from({ length: opt('--jobs', 2) }, async () => {
    const p = await (await b.newContext()).newPage();
    await p.goto(BASE); await p.waitForFunction(() => window.QalcLearn, null, { timeout: 120000 });
    await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForFunction(() => window.QIT && window.QIT._ && window.QIT._.conv && window.QIT._.auto, null, { timeout: 60000 });
    await seedPage(p, 1);
    while (left.length) { const f = left.shift(), r = await p.evaluate(fuzz, { from: f, n: Math.min(STEP, from + n - f) }); done += r.n; strings += r.k2; bad += r.bad.length; big += r.big; for (const x of r.bad) console.log('DIFFERS ' + JSON.stringify(x)); }
  }));
  await b.close();
  console.log(done + ' expressions, ' + strings + ' strings with every match, ' + bad + ' differ (' + big + ' with a DFA over the limit, not compared)');
  process.exitCode = bad ? 1 : 0;
})();
