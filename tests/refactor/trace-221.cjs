// fix/tool-trace-221 (2.2.1, TR-1 to TR-3): the pseudo-language of the FE exam (app/assets/it-trace.js).
//   TR11  ÷ keeps the fraction where 実数型 is in it (a variable, an element, a function, a number with a point), and drops it for two of 整数型
//   TR12  arrays are compared element by element, not by their first 40
//   TR13  // inside quotes is not a note
//   TR14  (TR-a) a whole number beyond 2^53 is refused, not rounded without a word; a 実数型 is not
//   TR15  (TR-b) a while loop inside a do … while
//   TR16  (TR-c) a text in quotes stays as typed; '…' and “…” in a declaration; if (i<-1); a parameter without a type
//   TR17  (2.3.2, feature/next-trace-ipa) the words of the questions of IPA; a name with the letters of such a word stays a name; what is not read is refused
// node --test tests/refactor/trace-221.cjs, on another tree: node tests/refactor/trace-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-trace.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', toInternal: (x) => x });
const { trace } = W.QIT._;
const run = (src, call) => { const r = trace.run(trace.parse(src), call); if (r.error) throw r.error; return trace.fmt(r.value); };
test('TR11 ÷ by the types', () => {
  assert.equal(run('○実数型: mean(整数型の配列: a)\n実数型: s ← 0\n整数型: i\nfor (i を 1 から aの要素数 まで 1 ずつ増やす)\ns ← s + a[i]\nendfor\nreturn s ÷ aの要素数', 'mean({1, 2, 4})'), '2.333333333');
  assert.equal(run('○実数型: f(実数型: a, 実数型: b)\nreturn (a + b) ÷ 2', 'f(1, 2)'), '1.5');
  assert.equal(run('○実数型: f(整数型: n)\nreturn n ÷ 2.0', 'f(5)'), '2.5');
  assert.equal(run('大域: 実数型: g ← 5\n○実数型: h()\nreturn g\n○実数型: f(実数型の配列: a)\nreturn h() ÷ 2 + a[1] ÷ 2 + g ÷ 2', 'f({3})'), '6.5');
  assert.equal(run('○整数型: f(整数型: n)\nreturn n ÷ 2', 'f(7)'), '3');
  assert.equal(run('○整数型: f(整数型: n)\nreturn n ÷ 2', 'f(-7)'), '−3');
});
test('TR12 long arrays', () => {
  const a = (k) => '{' + Array.from({ length: 50 }, (_, i) => (i === 45 ? k : 1)).join(', ') + '}';
  assert.equal(run('○論理型: f(整数型の配列: a, 整数型の配列: b)\nreturn a = b', 'f(' + a(1) + ', ' + a(2) + ')'), 'false');
  assert.equal(run('○論理型: f(整数型の配列: a, 整数型の配列: b)\nreturn a = b', 'f(' + a(2) + ', ' + a(2) + ')'), 'true');
});
test('TR13 a note and a text', () => {
  assert.equal(run('○文字列型: f(整数型: n) // a note\nreturn "a//b" // and here', 'f(1)'), '"a//b"');
});
test('TR14 whole numbers too large', () => {
  const fact = (t) => '○' + t + ': f(整数型: n)\n' + t + ': r ← 1\n整数型: i\nfor (i を 1 から n まで 1 ずつ増やす)\nr ← r × i\nendfor\nreturn r';
  assert.equal(run(fact('整数型'), 'f(18)'), '6402373705728000');
  assert.throws(() => run(fact('整数型'), 'f(25)'), /too large/);
  assert.equal(run(fact('実数型'), 'f(25)'), '1.551121004e+25'); // (TR-d of fix/more-3d-231: 10 digits, as every number of 実数型; until then a whole one had the 17 of the double, and 2^60 ended in wrong ones)
  assert.throws(() => run('○整数型: f(整数型: n)\nreturn n × n', 'f(94906267)'), /too large/);
  assert.throws(() => run('○整数型: f(整数型: n)\nreturn n + 1', 'f(9007199254740991)'), /too large/);
  assert.throws(() => run('○整数型: f(整数型: n)\nreturn n', 'f(9007199254740993)'), /too large/);
});
test('TR15 while in do', () => {
  const p = (body) => '○整数型: f(整数型: n)\n整数型: s ← 0, i\ndo\n' + body + '\nn ← n - 1\nwhile (n > 0)\nreturn s';
  assert.equal(run(p('i ← 0\nwhile (i < n)\ns ← s + 1\ni ← i + 1\nendwhile'), 'f(3)'), '6');
  assert.equal(run(p('i ← 0\ndo\ns ← s + 1\ni ← i + 1\nwhile (i < n)'), 'f(3)'), '6');
  assert.equal(run(p('if (n > 1)\ni ← 0\nwhile (i < 2)\ndo\ns ← s + 1\ni ← i + 1\nwhile (i < 1)\nendwhile\nendif'), 'f(3)'), '4');
  assert.equal(run(p('s ← s + 1'), 'f(3)'), '3');
  assert.throws(() => run(p('endwhile'), 'f(3)'), /without its start/);
  const t0 = Date.now(); assert.throws(() => trace.parse('○f()\n' + 'do\nwhile (1 = 1)\n'.repeat(60) + 'do\n'.repeat(60))); assert.ok(Date.now() - t0 < 2000);
});
test('TR16 texts, <- and types', () => {
  const says = (t) => run('○文字列型: f()\nreturn ' + t, 'f()');
  for (const [t, want] of [['"Ａ、Ｂ：１！"', '"Ａ、Ｂ：１！"'], ['"a<-b"', '"a<-b"'], ['"a/*b*/c"', '"a/*b*/c"'], ['「x　y」 /* a note */ + "z" // another', '"x　yz"'], ['＂ａ＂', '"ａ"'], ["'//'", '"//"']]) assert.equal(says(t), want, t);
  assert.equal(run("○文字列型: f()\n文字型: c ← 'a,b', d ← “x、y”\n文字列型: e ← \"p<-q\"\nreturn c + d + e", 'f()'), '"a,bx、yp<-q"');
  assert.equal(run('○整数型: f(整数型: i)\nif (i<-1)\nreturn 1\nendif\nreturn 0', 'f(-2)'), '1');
  assert.equal(run('○整数型: f(整数型: i)\n整数型: k<-3\nk<-k＋i<-2\nreturn k', 'f(-9)'), 'true');
  assert.equal(run('大域: 実数型: x ← 1\n○整数型: f(x)\nreturn x ÷ 2', 'f(7)'), '3');
});
test('TR17 the words of the questions of IPA', () => {
  const f = (body, call, head) => run('○' + (head || '整数型: f(整数型: a, 整数型: b)') + '\n' + body, call || 'f(17, 5)');
  assert.equal(f('return (a ＋ b) ÷ 2 の商'), '11'); assert.equal(f('return a×2＋a÷bの余り×3'), '40');
  assert.equal(f('if (a が 17 と等しい and bが5以下 and not (b が 5 より小さい))\nreturn 1\nendif\nreturn 2'), '1');
  assert.equal(f('return {2個の {3個の 7}}', 'f(1, 2)', '整数型の二次元配列: f(整数型: a, 整数型: b)'), '{{7, 7, 7}, {7, 7, 7}}');
  assert.equal(f('整数型の二次元配列: m ← {a行b列の 0}\nreturn mの行数 × 10 ＋ m の列数', 'f(3, 4)'), '34');
  assert.equal(f('return sの(iの値＋1)文字目の文字', 'f("あいう", 1)', '文字型: f(文字列型: s, 整数型: i)'), '"い"');
  assert.equal(f('整数型: s ← 0, x\nfor (xにaの要素を順に代入する)\nif (x が 未定義)\n繰返し処理を終了する\nendif\ns ← s ＋ x\nendfor\nreturn s', 'f({1, 2, 未定義の値, 4})', '整数型: f(整数型の配列: a)'), '3');
  assert.equal(f('return a ÷ b /* 実数として計算する */', 'f(3, 4)', '実数型: f(整数型: a, 整数型: b)'), '0.75');
  assert.equal(f('整数型: 行 ← 2, 以上 ← 3\nreturn 合計が × 10 + 行 + 以上', 'f(4)', '整数型: f(整数型: 合計が)'), '45');
  for (const x of ['a × b の商', 'a の 3', '{3行の 0}']) assert.throws(() => f('return ' + x), /cannot be read/, x);
  assert.throws(() => f('if (a が 3)\nreturn 1\nendif\nreturn 2'), /cannot be read/); assert.throws(() => f('繰返し処理を終了する\nreturn 1'), /outside a loop/);
  const r = trace.run(trace.parse('○g()\n整数型: y ← 1, z ← 2\nyの値 と zの値 をこの順にコンマ区切りで出力する\n"と" を出力する\nz ← z ÷ y\ny ← y ÷ z'), 'g()');
  assert.equal(r.printed.join('|'), '1,2|と'); assert.equal(r.dropped, 6); // (1 ÷ 2 dropped its fraction, 2 ÷ 1 did not)
});
