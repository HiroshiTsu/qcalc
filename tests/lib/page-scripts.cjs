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
  // ((2.3.2, item 46) the app reads the page in two scripts, app-1.js and app-2.js; app.js is all of it in one, from the same parts: core/tools/build-app.mjs --check)
  if (out[out.length - 1] === 'app-1.js') out[out.length - 1] = 'app.js';
  // (and the readers of words after the first screen: qalc-voice.js and qalc-words.js, core/build-core.mjs)
  for (const f of ['qalc-offers.js', 'qalc-phrases.js', 'qalc-words.js', 'qalc-voice.js', 'qalc-tex.js']) if (!out.includes(f) && fs.existsSync(path.join(assets, f))) out.splice(out.indexOf('qalc-core.js') + 1, 0, f);
  if (!out.length || out[out.length - 1] !== 'app.js') throw new Error('index.html: app.js is not the last script: ' + JSON.stringify(out));
  return out;
}

// The scripts a vm harness runs: those of the page without the drawing of formulas (KaTeX and mathview need a real DOM)
function vmScripts(assets) {
  return pageScripts(assets).filter((s) => !/^katex\//.test(s) && s !== 'mathview.js');
}

// ((2.6.0) The same without the core's own files, for a test that gives the core and the page from their sources. Some thirty tests had this
// list by hand, and each new script of the page (qc-steps.js) broke them one after another.)
function sourceScripts(assets) {
  return vmScripts(assets).filter((s) => !/^qalc-(?:core|phrases|words|voice|tex)\.js$/.test(s));
}

module.exports = { pageScripts, vmScripts, sourceScripts };
