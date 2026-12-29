// QC.fn of app/assets/qc-num.js (the small helpers the parts of the page share: quotNum, own …), for a test that runs a piece of the page by itself with a core of its own.
'use strict';
const fs = require('node:fs'), path = require('node:path');
exports.qcFn = (core) => { const w = { addEventListener() {} }; new Function('window', 'QalcCore', 'document', fs.readFileSync(path.join(__dirname, '../../app/assets/qc-num.js'), 'utf8'))(w, core, { addEventListener() {}, documentElement: {} }); return w.QC.fn; };
