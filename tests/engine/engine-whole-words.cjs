#!/usr/bin/env node
// (2.3.1, D-189) The engine with whole_words put into the opts of every request, for the tests that are given an engine: what they find then is what would be another if the page asked so.
//   READ_ENGINE=tests/engine/engine-whole-words.cjs node tests/reading/unit-names.cjs      ENGINE=… the engine itself (none: the app's, under qemu where the computer is not arm64)
'use strict';
const path = require('node:path'), { spawn } = require('node:child_process'), { createInterface } = require('node:readline');
const EXE = process.env.ENGINE || path.join(__dirname, '../../app/jniLibs/arm64-v8a/libqalcengine.so'), qemu = !process.env.ENGINE && process.arch !== 'arm64';
const p = spawn(qemu ? 'qemu-aarch64-static' : EXE, qemu ? [EXE] : [], { stdio: ['pipe', 'inherit', 'inherit'] });
p.on('exit', (code, signal) => process.exit(signal ? 1 : code));
p.stdin.on('error', () => {});
const L = createInterface({ input: process.stdin, crlfDelay: Infinity });
L.on('line', (l) => { let q; try { q = JSON.parse(l); } catch { p.stdin.write(l + '\n'); return; } p.stdin.write(JSON.stringify(q && q.cmd && q.cmd !== 'init' ? { ...q, opts: { ...q.opts, whole_words: true } } : q) + '\n'); });
L.on('close', () => p.stdin.end());
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => p.kill(s));
