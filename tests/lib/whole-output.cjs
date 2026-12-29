// What a tool wrote is out before it ends (2.3.2, fix/reasons-65b). process.stdout into a pipe takes what the reader has room for (64 KB) and keeps the rest for later; process.exit() ends without that rest:
// changed.cjs ended with 1 on GitHub and the lines that said why were lost. Here a write into a pipe waits for its reader, as one into a file does, so nothing is left at process.exit().
//
//   require('../lib/whole-output.cjs');     at the head of a tool. The tests of the page have it by tests/lib/testrun.cjs, and all that tests/ci/counted.mjs starts has it, with what those start (NODE_OPTIONS)
//
// Its test: tests/refactor/whole-output.cjs
'use strict';
for (const s of [process.stdout, process.stderr]) { const h = s && s._handle; if (h && typeof h.setBlocking === 'function') h.setBlocking(true); }
