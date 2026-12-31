// How long a STEP file takes to open in the app itself (Chromium, the worker of the page, the reader loaded for the first time), with
// two builds in turn: node open-time.cjs <url of the server of the tests> <old folder> <new folder> <file …>
const fs = require('fs'), path = require('path');
const { chromium, counter, open } = require('../../../tests/ui/lib-it3.js');
const [url, old, neu, ...files] = process.argv.slice(2), N = 7;
const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
(async () => {
  const browser = await chromium.launch(), T = {};
  for (let i = 0; i < N; i++) for (const [k, dir] of [['old', old], ['new', neu]]) for (const f of files) {
    const H = await open(browser, url, counter(), { w: 412, h: 900, pro: true });
    await H.ctx.route('**/occt/occt-import-js.*', (r) => { const n = path.basename(new URL(r.request().url()).pathname); r.fulfill({ body: fs.readFileSync(path.join(dir, n)), contentType: n.endsWith('.wasm') ? 'application/wasm' : 'text/javascript' }); });
    const t = await H.page.evaluate(async ([n, b64]) => {
      window.QalcCad.open(); await new Promise((r) => setTimeout(r, 800));
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), out = [];
      for (let k = 0; k < 2; k++) {
        const name = k + n, t0 = performance.now();
        window.QalcCad.load(name, bytes.slice());
        while (!(window.QCAD && window.QCAD._.state && window.QCAD._.state.doc && window.QCAD._.state.doc.name === name && window.QCAD._.state.model)) { if (performance.now() - t0 > 60000) return null; await new Promise((r) => setTimeout(r, 4)); }
        out.push(performance.now() - t0); await new Promise((r) => setTimeout(r, 300));
      }
      return out;
    }, [path.basename(f), fs.readFileSync(f).toString('base64')]);
    const key = path.basename(f); T[key] = T[key] || { old: [], new: [] }; T[key][k].push(t); await H.ctx.close();
  }
  console.log('| file | opened first, ms | opened again, ms |\n|---|---|---|');
  for (const [f, r] of Object.entries(T)) console.log('| ' + f + ' | ' + [0, 1].map((j) => ['old', 'new'].map((k) => med(r[k].map((x) => x[j])).toFixed(0)).join(' → ')).join(' | ') + ' |');
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
