// Compare the embedded and extracted bridges without a WebView.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

// ((2.2.1, the full test of d545fd6f) the page's store and Bridge use the core since stage 3 (QalcCore.persist, QalcCore.fresh): the core
// script is run first, as the page loads qalc-core.js before app.js
const coreOf = () => { const w = {}; vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: w }); return w.QalcCore; };
async function test(ref) {
  const read = file => ref
    ? execFileSync('git', ['show', ref + ':app/assets/' + file], { encoding: 'utf8', maxBuffer: 8000000 })
    : fs.readFileSync('app/assets/' + file, 'utf8');
  const js = read('app.js');
  const start = js.indexOf('const Bridge = ');
  const end = js.indexOf('window.QalcBridge =', start);
  assert(start >= 0 && end > start);
  const timers = new Map(), sent = [];
  let seq = 0;
  const ctx = vm.createContext({
    QalcCore: coreOf(), QC: {}, // (qc-num.js: what the piece puts there, QC.equationNote)
    window: { QalcNative: { send: msg => sent.push(JSON.parse(msg)), autoRatesAllowed: () => false } },
    tr: en => en,
    setTimeout(fn, ms) { timers.set(++seq, { fn, ms }); return seq; },
    clearTimeout(id) { timers.delete(id); }
  });
  const body = js.slice(start, end);
  if (body.includes('window.QalcEngineBridge')) {
    assert.match(read('index.html'), /src="engine-bridge\.js"[\s\S]*src="app(?:-1)?\.js"/);
    vm.runInContext(read('engine-bridge.js'), ctx);
  }
  // ((2.3.0, NG-750) Bridge.ratesTold is put there by page/app/0390, which is not in this piece: it only adds the notice of old rates)
  const b = vm.runInContext(body + '\nif (!Bridge.ratesTold) Bridge.ratesTold = (r) => r;\nBridge', ctx);
  assert.equal(b.autoRatesAllowed(), false);
  const first = b.send('calc', { expr: '1+1' });
  const second = b.send('plot', { exprs: ['x','x*x'], timeout: 60000 });
  assert.deepEqual(sent.map(r => r.cmd), ['calc', 'plot']);
  assert.notEqual(sent[0].id, sent[1].id);
  assert.equal(timers.get(2).ms, 300000);
  b.receiveText(JSON.stringify({ id: sent[1].id, ok: true }));
  b.receive({ id: sent[1].id, ok: false });
  b.receiveText('bad JSON');
  assert.equal((await first).ok, false);
  assert.equal((await second).ok, true);
  let event;
  b.setEventHandler(e => { event = e.event; });
  b.receiveEvent('{"event":"ans"}');
  assert.equal(event, 'ans');
  const slow = b.send('calc', { timeout: 3600000 });
  const timer = timers.get(seq);
  assert.equal(timer.ms, 7260000);
  timer.fn();
  assert.equal((await slow).code, 'timeout');
  console.log('PASS', ref || 'worktree');
}
const watchdog = setTimeout(() => { throw Error('unresolved bridge promise'); }, 5000);
(async () => {
  await test();
  for (const ref of process.argv.slice(2)) await test(ref);
})().finally(() => clearTimeout(watchdog));
