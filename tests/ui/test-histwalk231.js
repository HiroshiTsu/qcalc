// (2.3.1, LB-3 to LB-5) Histories at random, of names defined again, a := a + 1, functions, #n and ans: one line edited, with the lines below it, gives what the same lines give when all of
// them are typed from the beginning. One in five has QCalc closed and opened before the edit. (Each history also ends with the names and the functions once more: what the engine has.)
// Run: node tests/ui/test-histwalk231.js http://127.0.0.1:PORT/ [--seeds 1-6]
const { chromium, counter } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/', arg = process.argv.indexOf('--seeds'), [from, to = from] = (arg > 0 ? process.argv[arg + 1] : '1-6').split('-').map(Number);
const C = counter('HW'), VARS = ['a', 'n', 'price', 'm', 'g'], FNS = ['f', 'k'];
function history(seed) {
  let s = seed * 7919 + 13;
  const R = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, pick = (l) => l[Math.floor(R() * l.length)], num = () => String(2 + Math.floor(R() * 30));
  const have = new Set(), fns = new Set(), L = [], isF = (l) => /^\w+\(x\) :=/.test(l || '');
  const val = (i) => { const o = [num]; if (have.size) for (let k = 0; k < 3; k++) o.push(() => pick([...have])); if (fns.size) o.push(() => pick([...fns]) + '(' + (have.size && R() < 0.5 ? pick([...have]) : num()) + ')'); if (i) o.push(() => '#' + (1 + Math.floor(R() * i)), () => 'ans'); return pick(o)(); };
  const ex = (i) => { let e = val(i); for (let k = R() < 0.5 ? 1 : 2; k; k--) e += pick([' + ', ' × ', ' − ']) + val(i); return e; };
  while (L.length < 9) {
    const i = L.length, r = R(); let l, v = null, f = null;
    if (r < 0.42 || !i) { v = pick(VARS); l = v + ' := ' + (R() < 0.5 ? num() : ex(i)); } else if (r < 0.55) { f = pick(FNS); l = f + '(x) := ' + (have.size ? pick([...have]) : '3') + ' × x + ' + num(); } else l = ex(i);
    // (a line that defines a function is no value for #n and ans)
    if ([...l.matchAll(/#(\d+)/g)].some((m) => isF(L[Number(m[1]) - 1])) || (/ans/.test(l) && isF(L[i - 1]))) continue;
    if (v) have.add(v); if (f) fns.add(f); L.push(l);
  }
  const at = Math.floor(R() * 7), old = L[at], app = seed % 5 === 0;
  const now = isF(old) ? old + ' + ' + num() : /:=/.test(old) ? old.split(':=')[0] + ':= ' + num() : num() + ' + ' + (at && !isF(L[0]) ? '#1' : '1');
  return { L, at, now, app, end: app ? [] : [...have].map((x) => x + ' + 0').concat([...fns].map((x) => x + '(1)')) };
}
(async () => {
  const b = await chromium.launch(), last = (r) => String(r).split(/ [=≈] /).pop();
  for (let seed = from; seed <= to; seed++) {
    try {
      const H = history(seed), got = [];
      for (const edited of [true, false]) {
        const q = await startLines(b, BASE, C);
        for (const [i, l] of H.L.entries()) await q.line(!edited && i === H.at ? H.now : l);
        if (edited) { if (H.app) await q.again(); await q.edit(H.at + 1, H.now); }
        for (const l of H.end) await q.line(l);
        got.push((await q.lines()).map((x) => x[1] + ' = ' + last(x[2]))); await q.H.ctx.close();
      }
      const bad = got[1].map((x, i) => (x === got[0][i] ? null : '#' + (i + 1) + ' typed ' + x + ', edited ' + got[0][i])).filter(Boolean);
      C.check('HW' + seed, 'line ' + (H.at + 1) + ' (' + H.L[H.at] + ') → ' + H.now + (H.app ? ', after a start' : ''), !bad.length && got[0].length === got[1].length, bad.length ? { bad, typed: got[1] } : got[1].slice(-2));
    } catch (e) { C.check('HW' + seed, 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  }
  C.check('HW--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
