// node --expose-gc timers.cjs path/to/engine-bridge.js [baseline]
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const active = new Set();
// (the number of the request last sent: a page's numbers begin at a place of its own, NG-226)
let sent = 0;
const ctx = vm.createContext({
  window: { QalcNative: { send(t) { sent = JSON.parse(t).id; }, updateRates(id) { sent = id; } } },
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
  for (let k = 1; k <= 10000; k++) {
    const p = k % 100 === 0 ? b.updateRates() : b.send('calc', {expr:'1+1'});
    b.receive({id: sent, ok:true});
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
  b.receive({id: sent, ok:true});
  assert.equal((await c).ok, true);
  assert.equal(active.size, baseline ? 10002 : 0);
}
const guard = setTimeout(() => { throw Error('stalled'); }, 5000);
run().then(() => console.log('PASS the timers of 10,000 requests are taken away')).finally(() => clearTimeout(guard));
