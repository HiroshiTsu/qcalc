// QCalc 2.2.1 (test/tool-examples-221): the part TE3 of test-toolexamples221.js, the examples of the manual typed into the tools in ten languages, in a job of its own (about 20 minutes).
// Run: node tests/ui/test-toolmanual221.js http://127.0.0.1:PORT/ [--langs id,ja] [--sec loan,notes]
'use strict';
process.argv.push('--only', 'TE3'); // (before testrun.cjs, which reads what was given once)
require('./test-toolexamples221.js');
