// 2.3.2 (AL-1 to AL-4, GC-1): the tools of algorithms and of numbers with decimals, a graph in two parts, an amount that cannot be made, a key typed twice, a negative number
//   AG01  Bellman–Ford: a cycle of 1.7, −0.3, 0.2 and −1.6 is 0, no negative one ("A negative cycle: no shortest paths" until then); one of −0.1 is
//   AG02  the least tree: 0.1 + 0.2 is 0.3 (it was 0.30000000000000004); Prim's, in two parts, has all of them, as Kruskal's (it had the first part only)
//   AG03  a knapsack of 0.1, 0.2 and 0.3: 0.6 (0.6000000000000001)
//   AG04  4 with coins of 3 and 5 cannot be made, said (it was "Greedy is not the best here"); 6: greedy cannot, 3 + 3 does
//   AG05  a B-tree of 1 2 2 3 has 3 keys
//   AG06  gcd(−2647, 1173): s, t and the inverse are of −2647
//   AG--  no page errors
// All the modes with random values against Python: tests/it-review/shown/it-algo.py, it-code.py, it-numbers.py and it-prac.py. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-algo232.js   (tests/server/dev_server.py)
const { chromium, counter, open } = require('./lib-it3.js');
(async () => {
  const browser = await chromium.launch(), C = counter(), check = C.check, H = await open(browser, process.env.BASE || 'http://127.0.0.1:8787/', C, { lang: 'en', pro: true });
  const ask = async (mode, v, h = H) => { await h.mode(mode); const r = await h.set(v), n = await h.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) .it-note'), (x) => x.textContent).join(' | ')); return (r.err || r.ans + ' ' + (r.sub || '')).replace(/\s+/g, ' ').trim() + ' ¦ ' + n; };
  await H.openTool('algo');
  const cyc = (w) => 'D → A ' + w + '\nC → D 0.2\nA → B 1.7\nB → C -0.3', b0 = await ask('bf', { g: cyc('-1.6'), s: 'A' }), b1 = await ask('bf', { g: cyc('-1.7'), s: 'A' });
  check('AG01', 'a cycle of 0 is no negative one', /^D 1\.6, A 0, C 1\.4, B 1\.7 /.test(b0) && /^A negative cycle/.test(b1), [b0, b1]);
  const g = 'A - B 0.1\nB - C 0.2\nA - C 0.4\nD - E 3', m = []; for (const w of ['kruskal', 'prim']) m.push(await ask('mst', { g, w }));
  check('AG02', 'the least tree with decimals, in two parts, by both ways', m.every((t) => /^Total weight 3\.3 \(3 edges\) ¦ The graph is not connected: a spanning forest · The other method gives the same total \(3\.3\)/.test(t)), m);
  const k = await ask('knap', { it: '3 0.1\n4 0.2\n2 0.3', c: '9' }); check('AG03', 'a knapsack with decimals', /^Best value 0\.6 \(items #1 #2 #3, weight 9\)/.test(k), k);
  const c4 = await ask('greedy', { c: '3 5', x: '4' }), c6 = await ask('greedy', { c: '3 5', x: '6' });
  check('AG04', 'an amount that cannot be made', /^Greedy: cannot pay ¦ Best \(DP\): cannot pay/.test(c4) && /^Greedy: cannot pay \(best 2\) ¦ Greedy is not the best here/.test(c6), [c4, c6]);
  const t = await ask('btree', { k: '1 2 2 3', m: '3' }); check('AG05', 'a key typed twice is one', /^Height 2 \(3 keys, order 3\)/.test(t), t);
  const N = await open(browser, process.env.BASE || 'http://127.0.0.1:8787/', C, { lang: 'en', pro: true }); await N.openTool('ntheory'); const e = await ask('gcd', { a: '-2647', b: '1173' }, N);
  check('AG06', 'the greatest common divisor of a negative number', /^gcd = 1 \(s = −265, t = −598\) ¦ .*\(−2647\)⁻¹ mod 1173 = 908/.test(e), e);
  check('AG--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
