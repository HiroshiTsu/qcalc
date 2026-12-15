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
  // Synchronous failures must reject as before without retaining the timeout.
  const fail = () => { throw Error('native exception'); };
  window.QalcNative = {send: fail, updateRates: fail};
  await assert.rejects(bridge.send('calc'), /native exception/);
  await assert.rejects(bridge.updateRates(), /native exception/);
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
