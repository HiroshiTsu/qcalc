// The values of trees of expressions, worked out by mpmath (tree-oracle.py): one python3 for one worker (tree-oracle.cjs, tree-shadow.cjs; moved out of the first).
'use strict';
const path = require('node:path');
const { spawn } = require('node:child_process');
const X = '1.7';
class Oracle {
  constructor() {
    this.wait = new Map(); this.id = 0; this.done = false;
    const py = process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3', stop = (why) => { if (!this.done) { console.error('the right values cannot be worked out: ' + why); process.exit(2); } };
    this.p = spawn(py, [path.join(__dirname, 'tree-oracle.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
    // (2.2.1, the reviewer 12-23: without mpmath python3 ended before it was asked anything, and the test waited for ever: whenever it ends, the test ends)
    this.p.on('error', (e) => stop(py + ': ' + e.message));
    this.p.stdin.on('error', () => { });
    this.p.on('close', (code) => stop('tree-oracle.py ended (exit code ' + code + ')'));
    this.ready = new Promise((yes) => this.wait.set(0, yes));
    let buf = '';
    this.p.stdout.setEncoding('utf8');
    this.p.stdout.on('data', (d) => { buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const o = JSON.parse(buf.slice(0, k)); buf = buf.slice(k + 1); this.wait.get(o.id)(o); this.wait.delete(o.id); } });
  }
  end() { this.done = true; this.p.kill(); }
  // (shown: the digits of an answer, to be counted: tree-digits.cjs)
  ask(t, shown) { return new Promise((yes) => { const id = ++this.id; this.wait.set(id, yes); this.p.stdin.write(JSON.stringify(Object.assign({ id, t, x: X }, shown === undefined ? {} : { shown })) + '\n'); }); }
  value(t) { return new Promise((yes) => { const id = ++this.id; this.wait.set(id, (o) => yes(o.v === null ? null : Array.isArray(o.v) ? o.v.map(Number) : Number(o.v))); this.p.stdin.write(JSON.stringify({ id, t, x: X }) + '\n'); }); }
}
module.exports = { Oracle, X };
