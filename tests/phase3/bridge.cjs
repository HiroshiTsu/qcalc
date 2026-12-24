// Run against a reviewed standalone bridge. No real clock, network or device.
const vm = require('node:vm');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const timers = new Map();
const window = {};
let seq = 0;
const context = vm.createContext({
  window,
  setTimeout(fn, ms) { timers.set(++seq, { fn, ms }); return seq; },
  clearTimeout(id) { timers.delete(id); }
});
vm.runInContext(fs.readFileSync(process.argv[2], 'utf8'), context);
const bridge = window.QalcEngineBridge(en => en);
const guard = setTimeout(() => { throw Error('unresolved promise'); }, 3000);
(async () => {
  // A synchronous failure is an answer of failure without retaining the timeout. ((2.2.1, EB-1 of handoff/integration/fix-giac-text-221.md) it
  // was a rejection until then; no caller of send caught one)
  const fail = () => { throw Error('native exception'); };
  window.QalcNative = {send: fail, updateRates: fail};
  for (const r of [await bridge.send('calc'), await bridge.updateRates()]) {
    assert.equal(r.ok, false);
    assert.equal(r.code, 'engine');
  }
  assert.equal(timers.size, 0);
  let sent;
  window.QalcNative = {send: s => { sent = JSON.parse(s); }};
  const first = bridge.send('calc', {timeout:3600000});
  const id = sent.id;
  const slow = timers.get(seq);
  assert.equal(slow.ms, 7260000);
  const second = bridge.send('plot');
  const other = sent.id;
  assert.equal(timers.size, 2);
  bridge.receiveText(JSON.stringify({id:other, ok:true}));
  assert((await second).ok);
  assert.equal(timers.size, 1);
  slow.fn();
  assert.equal((await first).code, 'timeout');
  bridge.receive({id, ok:true});
  assert.equal(timers.size, 0);
  delete window.QalcNative;
  window.QalcDev = {updateRates: id => bridge.receive({id, ok:true})};
  assert((await bridge.updateRates()).ok);
  assert.equal(timers.size, 0);
  console.log('PASS exceptions, overlapping requests, timeout, late reply, sync dev');
})().finally(() => clearTimeout(guard));
