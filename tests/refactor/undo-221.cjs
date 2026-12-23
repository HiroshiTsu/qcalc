// (2.2.1, R14) every "Undo" of a message is the one form of core/src/undo.ts (toast.undo): put back once, in its time, only when what it is about was not changed since. An
// Undo written by hand, toast(…, [tr('t.undo…'), …]), is stopped here. The places with the real engine: tests/ui/test-undo221.js.
//   node --test tests/refactor/undo-221.cjs
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { treeOf } = require('../lib/tree.cjs');
const dir = treeOf().at('page/app');
const parts = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8').replace(/^\s*\/\/ .*$/gm, '')]);
test('UD1 no Undo of a message is written by hand', () => {
  const hand = parts.flatMap(([f, t]) => Array.from(t.matchAll(/\[tr\('t\.undo\.[^\]]{0,90}?\), ?[^\]\s]{0,30}/g), (m) => f + ': ' + m[0]));
  assert.deepEqual(hand, []);
  assert.equal(parts.reduce((n, [, t]) => n + (t.match(/toast\.undo\(/g) || []).length, 0), 17);
});
