// Exercise the production web storage adapter without a WebView.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('app/assets/app.js', 'utf8');
const a = source.indexOf('  const nativeState =');
const b = source.indexOf('  // The language of the user interface', a);
assert(a >= 0 && b > a);
let native, local;
const store = vm.runInNewContext(source.slice(a,b) + '\nstore', {
  window: {QalcNative: {loadState: () => native, saveState: (_,v) => {native=v;}}},
  localStorage: {getItem: () => local, setItem: (_,v) => {local=v;}}
});
const key = 'qalc.history';
const text = 'π🧮こんにちは'+'1'.repeat(200000);
store.set(key, text);
assert.equal(store.get(key, null), text);
native = null;
assert.equal(store.get(key, null), text);
console.log('PASS native and fallback');
native = '["truncated';
if (store.get(key, null) !== text) {
  throw Error('Malformed native JSON hides a valid localStorage copy');
}
console.log('PASS JSON recovery');
native = 'false';
assert.equal(store.get(key, null), false);
native = 'null';
assert.equal(store.get(key, 42), null);
local = native = 'broken';
assert.equal(store.get(key, 42), 42);
