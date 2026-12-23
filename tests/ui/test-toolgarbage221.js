// QCalc 2.2.1, fix/walk-last-221 (NG-607, NG-608): what is typed into a field of the tools of computer science and mathematics, half written or of another kind, is
// refused in words, never by an exception of JavaScript. Every field of every mode of every tool (opened as a person does), with each of the texts of BAD, the other
// fields as they are. Found by the random walk (4689: 100 as the expression of a circuit; 4733, 4735: "(" as an operation of the transforms).
//   TG01 no exception is written to the console (it.js writes one that is not an error in words)    TG02 none is shown (undefined, NaN, [object Object])
//   TG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolgarbage221.js [--only <tool>] [--jobs 2]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = counter('TG'), arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d);
const BAD = ['(', ')', ',', ';', '-', '=', '[', '{', '"', '100', '0', '-1', '1/0', '1e999', 'x', '1 2 3', 'a b', '→', '#1', '1\n(', '\n,\n'];
(async () => {
  const browser = await chromium.launch(), found = new Map(), shown = new Map(); let asked = 0;
  const make = async () => {
    const H = await open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } }, pro: true }), p = H.page;
    await p.evaluate(() => { const was = window.setTimeout; window.setTimeout = (f, t, ...a) => was(f, t === 250 ? 0 : t, ...a); window.__bad = []; const e = console.error; console.error = (...a) => { window.__bad.push(String((a[0] && a[0].stack) || a[0]).slice(0, 400)); return e.apply(console, a); }; });
    return H;
  };
  const first = await make();
  await first.page.evaluate(() => window.qalcOpen('tools')); await sleep(1500);
  let ids = await first.page.evaluate(() => Array.from(document.querySelectorAll('.tool-row'), (r) => r.dataset.tool)); await first.ctx.close();
  if (arg('--only', '')) ids = [arg('--only', '')];
  await Promise.all(Array.from({ length: Number(arg('--jobs', 2)) }, async () => {
    const H = await make(), p = H.page;
    while (ids.length) {
      const id = ids.shift();
      await p.evaluate(async () => { for (let i = 0; i < 15 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 40)); window.qalcOpen('tools'); }); await sleep(400);
      await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, id, { timeout: 20000 });
      await sleep(900);
      const r = await p.evaluate(async (BAD) => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms)), out = [], bad = window.__bad, root = () => Array.from(document.querySelectorAll('.panel.open')).pop();
        if (!root()) return { n: 0, out };
        const sel = () => root().querySelector('.it-mode-pick'), chips = () => Array.from(root().querySelectorAll('.it-modes button')), modes = sel() ? Array.from(sel().options, (o) => o.value) : chips().length ? chips().map((_x, i) => i) : [''];
        let n = 0;
        for (const m of modes) {
          if (typeof m === 'number') { chips()[m].click(); await wait(60); } else if (sel()) { const s = sel(); s.value = m; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(60); }
          const form = root().querySelector('.it-form') || root();
          for (const inp of Array.from(form.querySelectorAll('input.it-in, textarea.it-in'))) {
            const was = inp.value;
            for (const b of BAD) {
              inp.value = b; bad.length = 0; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); n++;
              await wait(12);
              const t = Array.from(form.querySelectorAll('.it-out, .it-msg, .msg'), (e) => e.textContent).join(' ');
              for (const e of bad) out.push([m, inp.dataset.k || inp.getAttribute('aria-label') || '', b, e, '']);
              if (/\bundefined\b|\[object |\bNaN\b/.test(t)) out.push([m, inp.dataset.k || inp.getAttribute('aria-label') || '', b, '', (/.{0,40}(?:undefined|\[object |NaN).{0,30}/.exec(t) || [''])[0]]);
            }
            inp.value = was; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(12);
          }
        }
        return { n, out };
      }, BAD);
      asked += r.n;
      for (const [m, k, b, e, t] of r.out) { const at = id + '/' + m + '[' + k + ']'; if (e) { const key = e.split('\n').slice(0, 2).join(' '); (found.get(key) || found.set(key, []).get(key)).push(at + ' ' + JSON.stringify(b)); } if (t) (shown.get(at) || shown.set(at, []).get(at)).push(JSON.stringify(b) + ' ' + t); }
    }
    await H.ctx.close();
  }));
  C.check('TG01', asked + ' texts: no exception', asked > 0 && !found.size, Array.from(found, ([e, l]) => [e, l.length, l.slice(0, 3)]));
  C.check('TG02', 'nothing of JavaScript shown', !shown.size, Array.from(shown, ([a, l]) => [a, l.length, l[0]]).slice(0, 60));
  C.errors = C.errors.filter((e) => !/TypeError|RangeError|SyntaxError/.test(String(e))); // (told by TG01)
  C.check('TG--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
