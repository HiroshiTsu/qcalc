// Exercise the production web storage adapter without a WebView.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('app/assets/app.js', 'utf8');
const a = source.indexOf('  const nativeState =');
const b = source.indexOf('  // The language of the user interface', a);
assert(a >= 0 && b > a);
let native, local, full = false;
const store = vm.runInNewContext(source.slice(a,b) + '\nstore', {
  window: {QalcNative: {loadState: () => native, saveState: (_,v) => {native = v && v.length > 4194304 ? null : v;}}},
  localStorage: {getItem: () => local, setItem: (_,v) => {if (full) throw Error('quota'); local=v;}}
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
const max = 4 * 1024 * 1024;
const large = '界'.repeat(max - 1); // JSON adds two quotes.
store.set(key, 'previous');
full = true;
store.set(key, 'native-only');
assert.equal(store.get(key, null), 'native-only');
store.set(key, large);
assert.equal(store.get(key, null), 'native-only', 'quota must preserve the latest native copy');
full = false;
store.set(key, large);
assert.equal(native, null);
assert.equal(store.get(key, null), large);
store.set(key, large.slice(1));
assert.equal(native.length, max);
console.log('PASS quota, oversized fallback and exact boundary');
