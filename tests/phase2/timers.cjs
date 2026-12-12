// node --expose-gc timers.cjs path/to/engine-bridge.js [baseline]
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const active = new Set();
const ctx = vm.createContext({
  window: { QalcNative: { send() {}, updateRates() {} } },
  setTimeout(fn, ms) {
    const t = setTimeout(fn, ms).unref();
    active.add(t);
    return t;
  },
  clearTimeout(t) { active.delete(t); clearTimeout(t); }
});
vm.runInContext(fs.readFileSync(process.argv[2], 'utf8'), ctx);
const b = ctx.window.QalcEngineBridge(en => en);
const baseline = process.argv[3] === 'baseline';
async function run() {
  global.gc();
  const before = process.memoryUsage().heapUsed, cpu = process.cpuUsage();
  for (let id = 1; id <= 10000; id++) {
    const p = id % 100 === 0 ? b.updateRates() : b.send('calc', {expr:'1+1'});
    b.receive({id, ok:true});
    assert.equal((await p).ok, true);
  }
  const used = process.cpuUsage(cpu);
  global.gc();
  console.log({timers:active.size, cpuMs:(used.user+used.system)/1000,
    heapDelta:process.memoryUsage().heapUsed-before});
  assert.equal(active.size, baseline ? 10000 : 0);
  const a = b.send('calc'), c = b.send('calc');
  b.receiveText('bad JSON');
  assert.equal((await a).ok, false);
  assert.equal(active.size, baseline ? 10002 : 1);
  b.receive({id:10002, ok:true});
  assert.equal((await c).ok, true);
  assert.equal(active.size, baseline ? 10002 : 0);
}
const guard = setTimeout(() => { throw Error('stalled'); }, 5000);
run().finally(() => clearTimeout(guard));
