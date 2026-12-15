// The scripts of the page in the order index.html loads them (refactor/pilot-price-split, 12-15, design-review-impl #5): a harness that
// runs app.js in a Node vm loads what the page loads, so a script added before app.js (the core) is not forgotten by the tests.
// Usage: const { pageScripts } = require('../lib/page-scripts.cjs'); pageScripts(assetsDir) → ['katex/katex.min.js', …, 'app.js']
'use strict';
const fs = require('node:fs');
const path = require('node:path');

function pageScripts(assets) {
  const html = fs.readFileSync(path.join(assets, 'index.html'), 'utf8');
  const out = [];
  const re = /<script\b([^>]*)>\s*<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    const src = /\bsrc\s*=\s*"([^"]+)"/i.exec(m[1]);
    if (src) out.push(src[1]);
  }
  if (!out.length || out[out.length - 1] !== 'app.js') throw new Error('index.html: app.js is not the last script: ' + JSON.stringify(out));
  return out;
}

// The scripts a vm harness runs: those of the page without the drawing of formulas (KaTeX and mathview need a real DOM)
function vmScripts(assets) {
  return pageScripts(assets).filter((s) => !/^katex\//.test(s) && s !== 'mathview.js');
}

module.exports = { pageScripts, vmScripts };
