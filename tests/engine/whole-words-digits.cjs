// (2.3.1, D-189) 200,000 digits with whole_words and without it: the same answers, to the last digit, the same text for the next calculation, and the time of each.
//   node tests/engine/whole-words-digits.cjs [engine] [--digits 200000]      Exit code 0: all the same
//   … --against <tree of another version>: instead, the engine of here and the one of that version (app/jniLibs of the tree), both without whole_words
'use strict';
const path = require('node:path'), { createHash } = require('node:crypto'), { Engine, engineOf } = require('../reading/engine.cjs');
const argv = process.argv.slice(2), at = argv.indexOf('--digits'), DIGITS = at < 0 ? 200000 : Number(argv[at + 1]);
const AGAINST = argv.includes('--against') ? argv[argv.indexOf('--against') + 1] : '';
if (argv[0] && !argv[0].startsWith('--')) process.env.READ_ENGINE = path.resolve(argv[0]);
const OPTS = { angle: 'rad', approx: 'auto', precision: DIGITS, base: 10 }, hash = (s) => createHash('sha256').update(String(s)).digest('hex').slice(0, 16);
const long = Array.from({ length: DIGITS }, (_, i) => (i * 7 + 3) % 10).join('');
const ASK = ['sqrt(2)', 'pi', 'ans*3', 'e^2', 'gamma(1/3)', 'ln(3)', 'sin(1)', '1/7', '2^100000', '3 km*sqrt(2) to m', 'x*sqrt(3) where x=5', '[sqrt(2) pi; 1 2]', long + '+1', '0.' + long + '*2', 'ans*3', 'w200 := sqrt(5)', 'w200*2', '3*' + long.slice(0, 1000) + ' kg to g'];
(async () => {
  const where = engineOf(path.join(__dirname, '../..')); if (!where.there) { console.error('no engine to ask'); process.exit(2); }
  const run = async (opts, of = where) => { const E = new Engine(of), out = []; let kept = ''; E.event = (o) => { if (o.event === 'ans') kept = o.input; }; await E.send({ cmd: 'init' });
    for (const expr of ASK) { const t = Date.now(), r = await E.send({ cmd: 'calc', expr, opts, store: true, preview: false, timeout: 300000, max_chars: 1000000 }), ms = Date.now() - t; await E.send({ cmd: 'rates_info' }); out.push({ ok: !!(r && r.ok && r.result && !r.timeout), chars: r && r.result ? r.result.length : 0, answer: hash(r && r.result), kept: hash(kept), messages: JSON.stringify(r && r.messages), ms }); }
    E.p.kill(); return out; };
  const old = AGAINST && engineOf(path.resolve(AGAINST), true); if (old && !old.there) { console.error('no engine in ' + AGAINST); process.exit(2); }
  const a = await run(OPTS), b = old ? await run(OPTS, old) : await run({ ...OPTS, whole_words: true }); let bad = 0;
  ASK.forEach((e, i) => { const x = a[i], y = b[i], same = x.ok && y.ok && x.answer === y.answer && x.kept === y.kept && x.messages === y.messages; if (!same) bad++; console.log((same ? 'PASS ' : 'FAIL ') + (e.length > 40 ? e.slice(0, 20) + '… (' + e.length + ' characters)' : e).padEnd(46) + ' ' + String(x.chars).padStart(7) + ' characters  ' + x.ms + ' ms, ' + y.ms + (old ? ' ms there' : ' ms with whole_words') + (same ? '' : '   ' + JSON.stringify([x, y]))); });
  console.log(JSON.stringify({ digits: DIGITS, asked: ASK.length, different: bad })); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
