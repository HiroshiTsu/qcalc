// The engine asked by the tests of the readings (reading-cross.cjs, tree-oracle.cjs), and the value of its answer. Moved out of reading-cross.cjs (2.2.1).
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');

// the engine of a tree (READ_ENGINE: another), under qemu-aarch64 where the computer is not arm64
// own: the engine that the tree of files has itself, READ_ENGINE or not (an older version asked beside this one)
function engineOf(root, own) {
  const other = own ? '' : process.env.READ_ENGINE;
  const EXE = other || path.join(path.resolve(root), 'app/jniLibs/arm64-v8a/libqalcengine.so');
  try { fs.accessSync(EXE, fs.constants.X_OK); } catch (e) { if (fs.existsSync(EXE)) { console.error('the engine may not be run (chmod +x): ' + EXE); process.exit(2); } }
  const QEMU = process.arch === 'arm64' || other ? null : ['qemu-aarch64-static', 'qemu-aarch64'].find((q) => spawnSync(q, ['--version']).status === 0);
  return { EXE, QEMU, there: fs.existsSync(EXE) && (process.arch === 'arm64' || !!other || !!QEMU) };
}
const OPTS = { angle: 'rad', approx: 'approximate', fraction: 'off', precision: 20, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false };
class Engine {
  constructor(at, home) { this.at = at; this.home = home || fs.mkdtempSync(path.join(os.tmpdir(), 'read-')); this.wait = new Map(); this.id = 0; this.start(); }
  start() {
    const env = Object.assign({}, process.env, { HOME: this.home, QALCULATE_USER_DIR: path.join(this.home, 'q'), LANG: 'C.UTF-8', TZ: 'JST-9', QALC_CURRENCY: 'JPY' });
    this.p = spawn(this.at.QEMU || this.at.EXE, this.at.QEMU ? [this.at.EXE] : [], { env, cwd: this.home, stdio: ['pipe', 'pipe', 'ignore'] });
    let buf = '';
    this.p.stdout.setEncoding('utf8');
    this.p.stdout.on('data', (d) => {
      buf += d;
      for (let k; (k = buf.indexOf('\n')) >= 0;) {
        const l = buf.slice(0, k); buf = buf.slice(k + 1);
        let o; try { o = JSON.parse(l); } catch (e) { continue; }
        if (o.event && this.event) this.event(o); // (what comes after an answer: its exact form, for the history)
        const f = !o.event && this.wait.get(o.id);
        if (f) { this.wait.delete(o.id); f(o); }
      }
    });
    this.p.stdin.on('error', () => {}); // (written to one that has just ended itself, after a calculation that did not stop: its exit answers null)
    this.p.on('exit', (code, signal) => { if (signal && !this.killed) this.crashed = signal; this.killed = false; for (const f of this.wait.values()) f(null); this.wait.clear(); });
  }
  async ask(q) {
    if (this.p.exitCode !== null || this.p.signalCode !== null) { this.start(); await this.send({ cmd: 'init' }); }
    const r = await this.send(q);
    if (r && r.restart) { const p = this.p; this.killed = true; await new Promise((ok) => { p.once('exit', ok); p.kill(); }); } // (waited for: the next text was sent to the one that was ending, and had "ERROR engine" in its place)
    return r;
  }
  send(q) { return new Promise((ok) => { const id = ++this.id; this.wait.set(id, ok); this.p.stdin.write(JSON.stringify(Object.assign({}, q, { id })) + '\n'); }); }
}

// the value of an answer: [real, imaginary], or null (an error, a unit, an answer that is not a number)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function valueOf(r) {
  if (!r || !r.ok || r.timeout || (r.messages || []).some((m) => m.type === 'error')) return null;
  let t = String(r.result).split(/[≈=]/).pop().replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-')
    .replace(/[×·*]?10\^?\(?([-⁻]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+|\d+)\)?/g, (m, s, d, at, all) => (at > 0 || /\^|[⁰-⁹¹²³⁻]/.test(m) ? (/^[×·*]/.test(m) ? '' : at ? m : '1') + (/^[×·*]/.test(m) || !at ? 'E' + (s ? '-' : '') + Array.from(d).map((c) => (SUP.indexOf(c) >= 0 ? SUP.indexOf(c) : c)).join('') : '') : m));
  const num = '\\d+(?:\\.\\d+)?(?:E-?\\d+)?';
  let m = new RegExp('^([-+]?' + num + ')$').exec(t);
  if (m) return [Number(m[1]), 0];
  if ((m = new RegExp('^([-+]?)(' + num + ')?i$').exec(t))) return [0, Number(m[1] + (m[2] || 1))];
  if ((m = new RegExp('^([-+]?' + num + ')([-+])(' + num + ')?i$').exec(t))) return [Number(m[1]), Number(m[2] + (m[3] || 1))];
  return null;
}
const EPS = 1e-9;
const close = (a, b, eps = EPS) => { if (a[0] === b[0] && a[1] === b[1]) return true; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), s = Math.max(Math.hypot(...a), Math.hypot(...b)); return d <= eps * s || d <= 1e-12; };

module.exports = { engineOf, Engine, OPTS, valueOf, close };
