// The gate of the exit (2.3.1, D-189, handoff/plan/no-silent-reading.md §4): nothing that the tree refuses goes to the engine, whoever asks, by whatever request; and what passed before a
// definition is looked at again after it. The page's own Bridge.send, with an engine that only writes down what it is given.
//   GE1 the requests of the bridge (its own table, COMMANDS) that take an expression are all in the list here: a new one has to be added, and is tried with the rest
//   GE2 every such request and every field of it, with every kind of text that is refused: nothing is sent, and the reply says why
//   GE3 a word that nobody knows, at every place of an expression, with and without one of its letters as a variable: it is never sent in pieces
//   GE4 a text that passed is read again once a name in it was given a value
// Run: node tests/reading/gate-exit.cjs [--every N]   (GE3: every Nth word)
'use strict';
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '..', '..'), at = process.argv.indexOf('--every'), EVERY = at > 0 ? Number(process.argv[at + 1]) : 1;
const P = pages(ROOT).dot, sent = [], bad = [];
P.connect((q) => { sent.push(q); return Promise.resolve({ ok: true, result: '1', messages: [], names: [], series: [], functions: [], variables: [] }); });
const check = (id, what, wrong, of) => { console.log((wrong.length ? 'FAIL ' : 'PASS ') + id + ' ' + what + ' (' + of + ')'); wrong.slice(0, 20).forEach((w) => console.log('   ' + w)); if (wrong.length) bad.push(id); };
// request → its fields with an expression, and the rest of a good request
const TAKES = {
  calc: { good: { expr: '1' }, of: ['expr'] }, set_ans: { good: { expr: '1' }, of: ['expr'] }, uses: { good: { expr: 'x' }, of: ['expr'] },
  plot: { good: { exprs: ['x'], min: '0', max: '1', steps: 10, var: 'x' }, of: ['exprs', 'min', 'max'] },
  plot3d: { good: { exprs: ['x y'], xmin: '0', xmax: '1', ymin: '0', ymax: '1', steps: 5 }, of: ['exprs', 'xmin', 'xmax', 'ymin', 'ymax'] },
  define_var: { good: { name: 'rate', value: '3' }, of: ['value'] }, define_func: { good: { name: 'foo', expr: 'x + 1', args: ['x'] }, of: ['expr'] }
};
const NONE = ['unstore', 'set_tz', 'catalog', 'rates_info', 'rates_reload', 'delete_def', 'user_defs', 'init', 'commands', 'state'];
const REFUSED = ['5 pick 2', '2 sixteen', '5 mbox', '5 m to apples', '5 ft 6', '5 min 30', '30 Grad', '5C2', 'Asinωt', 'abx', 'loge 2', '7 ×× 3', 'max(5,)', '8 + % 2', '10%%', '0xG', '6:2', '|[3, 4]|', 'cosd 60', '(2 + □)', 'sind(30)', 'nint(2.6)', 'foo(3)', '1 = ABC', 'x1 + x2', '2x3'];
const OPEN = ['x+', 'x^', 'x/', 'sin(x)+']; // (not typed to its end: = says so beside its answer, nothing else works it out)
const PLACES = ['W', '5 W', '5W', 'W 5', '2 + W × 3', 'W²', '1/W', 'sqrt(W)', 'W(2)', 'x W', 'Wx', '2^W', '[W, 2]', 'W to cm', '5 km to W', 'W where x = 2', 'max(1, W)', 'integrate(W x, x, 0, 1)', 'f(x) := W x', '5 W/s', '5 kg W', 'π W', '3!W', '-W', '1 = W', 'W and 1'];
(async () => {
  const table = /static const CmdRow COMMANDS\[\] = \{([^]*?)\n\};/.exec(fs.readFileSync(path.join(ROOT, 'bridge/qalc-engine.cc'), 'utf8'))[1], all = [...table.matchAll(/^\t\{"(\w+)"/gm)].map((m) => m[1]);
  check('GE1', 'every request of the bridge is known here', all.filter((c) => !TAKES[c] && !NONE.includes(c)).concat(Object.keys(TAKES).filter((c) => !all.includes(c)).map((c) => c + ' is no request any more')), all.length + ' requests');
  const wrong = [];
  let n = 0;
  for (const [cmd, { good, of }] of Object.entries(TAKES)) {
    sent.length = 0; await P.send(cmd, Object.assign({}, good));
    if (!sent.some((q) => q.cmd === cmd)) wrong.push(cmd + ': a good one was not sent');
    for (const f of of) for (const t of REFUSED.concat(/^(?:calc|uses)$/.test(cmd) ? [] : OPEN)) {
      sent.length = 0; n++;
      const r = await P.send(cmd, Object.assign({}, good, { [f]: Array.isArray(good[f]) ? ['x', t] : t }));
      if (sent.length) wrong.push(cmd + '.' + f + ' = ' + t + ': sent, ' + JSON.stringify(sent[0][f])); else if (!r || r.ok || !r.error) wrong.push(cmd + '.' + f + ' = ' + t + ': not sent, and nothing said');
    }
  }
  check('GE2', 'what is refused is sent by no request', wrong, n + ' requests');
  const words = fs.readFileSync(path.join(__dirname, 'names-elsewhere.txt'), 'utf8').split(/\s+/).concat(...['en', 'de', 'es', 'fr', 'it'].map((l) => fs.readFileSync(path.join(ROOT, 'manual/src', l + '.txt'), 'utf8').split(/[^A-Za-z]+/)))
    .filter((w) => /^[A-Za-z]{2,12}$/.test(w)), seen = [...new Set(words)].sort().filter((w) => eachOf(w, EVERY)), cut = [];
  const K = P.core.tree, // (nowhere known: degF is a unit after a number, EST a zone after to, Taylor a function before a bracket, Plus a sign)
    unknown = seen.filter((w) => [w, '5 ' + w, w + '(2)', '5 km to ' + w, w + ' 5'].every((t) => { const n = K.parse(t); return n.k === 'refused' && /^(?:word|function)$/.test(n.why); }));
  let m = 0;
  for (const own of [null, 0, 1]) for (const w of unknown) {
    const c = own === null ? '' : w[own === 0 ? 0 : w.length - 1];
    P.core.symbols.useDefined(() => (c ? [c] : []), () => false, () => null);
    for (const place of PLACES) {
      const t = place.replace('W', w), y = K.parse(t); m++;
      if (y.k === 'refused' || y.k === 'other') continue;
      const e = String(P.core.write.forEngine(y));
      // (whole, or the letters of a formula: each x, y, z, e, i, a variable, or one letter more; the word itself says so)
      if (new RegExp('(?<![A-Za-z_])' + w + '(?![A-Za-z])').test(e)) continue;
      if (e === t || P.core.words.wordsOf(y, t).length) continue; // (told beside the answer: cost as cos(t), sind with a d of the user's never)
      // (Basen with a B: B × asen, the arcsine of Spanish since 2.3.1, without its value, as Bsin is: the page says that asen was left out)
      if (own === 0 && P.core.meaning.meaningOf(w.slice(1), '(').is === 'function' && !/^\(/.test(t.slice(t.indexOf(w) + w.length))) continue;
      const l = Array.from(w), odd = l.filter((k) => !'xyzei'.includes(k) && k !== c);
      if (new Set(odd).size <= 1 && l.length < 6) continue;
      cut.push((c ? c + ' := …, ' : '') + t + ' → ' + e.slice(0, 70));
    }
  }
  P.core.symbols.useDefined(null);
  check('GE3', 'an unknown word is sent whole or not at all', cut, unknown.length + ' words, ' + m + ' texts');
  if (process.argv.includes('--list')) fs.writeFileSync('/tmp/gate/ge3.txt', cut.join('\n'));
  // GE4: the defined names of the page itself
  const old = [];
  P.engineForm('ax');
  P.core.symbols.useDefined(() => ['a'], () => false, () => null);
  P.fresh.defsChanged(); // (as the page does after a definition: invalidateCatalogs)
  sent.length = 0; await P.send('plot', { exprs: ['a*x'], min: '0', max: '1', steps: 10, var: 'x' });
  const got = sent[0] && sent[0].exprs[0]; if (!/__v/.test(String(got))) old.push('a*x after a := …: ' + got);
  check('GE4', 'a text that passed before a definition is read again after it', old, '1 text');
  process.exit(bad.length ? 1 : 0);
})();
