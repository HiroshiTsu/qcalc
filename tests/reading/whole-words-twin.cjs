// Two engines side by side (2.3.1, D-189, the second gate of handoff/plan/no-silent-reading.md): every request that a test of tests/reading sends goes to a second engine too, with
// "whole_words" in its opts, and each pair of answers that is not the same is written to a file. The test itself sees the first engine alone, as before.
//   WHOLE_WORDS_OUT=FILE node -r ./tests/reading/whole-words-twin.cjs tests/reading/accepted.cjs      any test that asks through engine.cjs; one line of JSON for each difference in FILE.<pid>
// The second engine lives as long as the first: it is started with it, with a copy of its files (its definitions), and stopped with it.
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { Engine } = require('./engine.cjs');
const SAME = ['ok', 'error', 'unread', 'definition', 'result', 'parsed', 'approx', 'comparison', 'timeout', 'messages', 'units', 'series', 'x', 'y', 'names', 'ans', 'set', 'saved', 'input', 'variables', 'functions'];
// (another each time: the time of the day, chance; and the age of the rates of money, said once by each engine)
const CHANCE = /rand|now|today|yesterday|tomorrow|\btime\b|stamp|uptime/i;
const pick = (r) => { const o = {}; for (const k of SAME) if (r[k] !== undefined) o[k] = r[k]; if (o.messages) o.messages = o.messages.filter((m) => !/exchange rates/.test(m.text)); return o; };
function install(file) {
  const start = Engine.prototype.start, send = Engine.prototype.send, seen = new Set(), sum = { requests: 0, different: 0, timeouts: 0 }, OUT = file && file + '.' + process.pid;
  const write = (o) => { if (file) fs.appendFileSync(OUT, JSON.stringify(o) + '\n'); };
  Engine.prototype.start = function () {
    if (this.isTwin) return start.call(this);
    start.call(this);
    if (this.twin) { this.twin.killed = true; this.twin.p.kill('SIGKILL'); }
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'twin-'));
    if (fs.existsSync(path.join(this.home, 'q'))) fs.cpSync(path.join(this.home, 'q'), path.join(home, 'q'), { recursive: true });
    const T = this.twin = Object.create(Engine.prototype); Object.assign(T, { at: this.at, home, wait: new Map(), id: 0, isTwin: true }); start.call(T);
    this.p.once('exit', () => { T.killed = true; T.p.kill('SIGKILL'); fs.rmSync(home, { recursive: true, force: true }); });
  };
  Engine.prototype.send = async function (q) {
    if (this.isTwin) return send.call(this, q);
    const T = this.twin, b0 = send.call(T, q.cmd === 'init' ? q : Object.assign({}, q, { opts: Object.assign({}, q.opts, { whole_words: true }) })), a = await send.call(this, q), b = await b0;
    if (q.cmd === 'init') return a;
    sum.requests++;
    if (!a || !b || a.timeout || b.timeout || a.restart || b.restart) { sum.timeouts++; if (b && b.restart && !(a && a.restart)) { T.killed = true; T.p.kill('SIGKILL'); start.call(T); await send.call(T, { cmd: 'init' }); } if (!(a && b && (a.timeout || a.restart) && (b.timeout || b.restart)) && a !== b) write({ late: true, q, a: a && pick(a), b: b && pick(b) }); return a; }
    const x = pick(a), y = pick(b);
    if (JSON.stringify(x) !== JSON.stringify(y) && !CHANCE.test(JSON.stringify([q.expr, q.exprs]))) {
      sum.different++; if (this.pairs) this.pairs.push({ q, a: x, b: y }); // (pairs: a test that wants them itself, whole-words.cjs)
      const key = JSON.stringify([q.cmd, q.expr, q.exprs, q.value, y.error, y.result]);
      if (!seen.has(key)) { seen.add(key); write({ q, a: x, b: y }); }
    }
    return a;
  };
  process.on('exit', () => { write({ sum, of: process.argv.slice(1).map((s) => path.basename(s)).join(' ') }); });
  return sum;
}
module.exports = { install };
if (process.env.WHOLE_WORDS_OUT) install(process.env.WHOLE_WORDS_OUT);
