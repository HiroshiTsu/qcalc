// Compare the pure functions with the pre-extraction implementation.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
function read(file) {
  const js = fs.readFileSync(file, 'utf8');
  const names = ['rotAzEl','rotMul','rotAxis'];
  const code = names.map(name => {
    const a = js.indexOf('  function '+name+'(');
    assert(a >= 0);
    return js.slice(a, js.indexOf('\n  }', a) + 4);
  }).join('\n');
  return vm.runInNewContext(code + '\n({'+names.join(',')+'})');
}
const old = read(process.argv[2]), next = read(process.argv[3]);
const identity = [1,0,0,0,1,0,0,0,1];
for (let i=-180; i<=180; i++) {
  const a = i * Math.PI/180;
  const r = next.rotAzEl(a, a/2);
  const turn = next.rotAxis(0,0,1,a);
  assert.deepEqual([...r], [...old.rotAzEl(a,a/2)]);
  assert.deepEqual([...turn], [...old.rotAxis(0,0,1,a)]);
  assert.deepEqual([...next.rotMul(turn,r)], [...old.rotMul(turn,r)]);
  const product = next.rotMul(turn, next.rotAxis(0,0,1,-a));
  assert(identity.every((v,j) => Math.abs(product[j]-v) < 1e-14));
}
console.log('PASS 361 angles');
