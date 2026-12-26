// QCalc 2.3.1 (fix/similar-5-231): the gate of the boxes (handoff/integration/fix-similar-5-231.md), with the app's engine. Every box of a number of every
// tool of the list, in every mode, gets each of 19 texts whose meaning is known: grouped, full-width, 1e2, 1/2, a sum, half written, a word … The answer is
// that of the number the text means (typed plainly in the same box), or the tool says that it cannot read it. Anything else is a fault: another
// number, or the answer of an empty box with no word. A tool added to the list is tested without being named here.
//   FG01 the answer of the number meant, or a word       FG02 the boxes seen (the test saw something)       FG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fieldgate231.js [--only convert] [--fmt comma] [--jobs 2]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d), BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/');
const C = counter('FG');
// the boxes where a text is not one number: [tool, mode or '', the key or label, why]
const NOT_ONE = [['prob', 'oc', '', 'a list of rates'], ['ml', 'scale', '', 'a list'], ['ml', 'act', '', 'a list'], ['turing', '', '', 'the symbols of a tape'],
  ...'sort:a search:a hash:k bst:k heap:k btree:k greedy:c'.split(' ').map((x) => ['algo', ...x.split(':'), 'a list of keys']), ['emb', 'filt', 'x', 'a list'], ['emb', 'timer', 'pre', 'a list'], ['gfx', 'pl', 'p', 'a point'], ['gfx', 'pl', 'a', 'a point'], ['gfx', 'pl', 'b', 'a point'], ['gfx', 'lerp', 't', 'a list'],
  ['mgmt', 'abc', 'cut', 'a list'], ['mgmt', 'evm', 'pv', 'a list'], ['sysperf', 'mtbf', 'mtbf', 'a list'], ['ntheory', 'rsa', 'm', 'a text'], ['graph', '', '', 'Make a graph: read when its button is pressed'],
  ['linalg', 'root', 'b', 'the end of the interval: Newton does not use it'], ['regex', '', '', 'an expression of characters']];
const texts = (dec, grp) => [['1' + grp + '234' + dec + '5', ['1234.5']], ['1 234' + dec + '5', ['1234.5']], ['１２', ['12']], ['1e2', ['100']], ['1/2', ['0.5']], ['2+3', ['5']], ['12abc', []], ['3' + dec + '5' + dec + '2', []], ['$100', ['100']], ['5%', ['5', '0.05']],
  ['1_000', ['1000']], ['1' + dec + '234' + grp + '5', ['1.2345', '1234.5']], ['(4', ['4']], ['--5', ['5']], ['-5', ['-5']], ['∞', []], ['1' + grp + '23', ['123', '1.23']], ['twelve', []], ['1e999', ['1e999']]];
(async () => {
  const b = await chromium.launch(), bad = []; let n = 0, boxes = 0;
  for (const fmt of arg('--fmt', '') ? [arg('--fmt', '')] : ['dot', 'comma']) {
    const dec = fmt === 'comma' ? ',' : '.', grp = fmt === 'comma' ? '.' : ',', T = texts(dec, grp);
    const make = async () => {
      const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: fmt } } });
      await H.page.evaluate(() => { const was = window.setTimeout; window.setTimeout = (f, t, ...a) => was(f, t >= 100 && t <= 500 ? 0 : t, ...a); }); return H;
    };
    const F = await make(); await F.page.evaluate(() => window.qalcOpen('tools')); await sleep(1500);
    let ids = await F.page.evaluate(() => Array.from(document.querySelectorAll('.tool-row'), (r) => r.dataset.tool)); await F.ctx.close(); if (arg('--only', '')) ids = arg('--only', '').split(',');
    await Promise.all(Array.from({ length: Number(arg('--jobs', 2)) }, async () => {
      const H = await make(), p = H.page;
      while (ids.length) {
        const id = ids.shift(); if (NOT_ONE.some((x) => x[0] === id && !x[1])) continue;
        await p.evaluate(async () => { for (let i = 0; i < 15 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 40)); window.qalcOpen('tools'); }); await sleep(400);
        await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, id, { timeout: 20000 }); await sleep(900);
        const r = await p.evaluate(async ([T, dec, id, skip]) => {
          const wait = (ms) => new Promise((r) => setTimeout(r, ms)), root = () => Array.from(document.querySelectorAll('.panel.open')).pop(), out = []; let n = 0, boxes = 0; if (!root()) return { n, boxes, out };
          const OUT = '.tool-out, .geo-out, .it-out, .tool-table', seen = (x) => x.offsetParent && !x.hidden;
          const nums = () => Array.from(root().querySelectorAll('.conv-row input')).filter(seen);
          // the answer: the values of the rows after ≈ (the exact form of 1/2 and that of 0.5 are written otherwise), the other box of the converter, else the text
          const answer = () => { const R = root(), c = nums(), rows = Array.from(R.querySelectorAll('.geo-row[data-value]')).filter(seen).map((x) => x.dataset.value).filter(Boolean); if (c.length) return c.map((x) => x.value).slice(1).join(''); return rows.length ? rows.map((t) => t.split(/[≈=]/).pop().trim()).join('|') : Array.from(R.querySelectorAll(OUT)).filter(seen).map((x) => x.textContent).join('|').trim(); };
          const said = () => Array.from(root().querySelectorAll('.geo-msg, .it-msg')).filter(seen).map((x) => x.textContent).join(' ').trim() + (root().querySelector('[aria-invalid="true"]') ? '!' : '');
          const calm = async () => { let was = ''; for (let i = 0, s = 0; i < 60 && s < 3; i++) { await wait(45); const now = answer() + said() + Array.from(root().querySelectorAll(OUT)).some((x) => x.inert); s = now === was ? s + 1 : 0; was = now; } return [answer(), said()]; };
          const chip = root().querySelector('.rev-ex button, .phys-ex, .area-chip'); if (chip) { chip.click(); await wait(200); }
          const sel = () => root().querySelector('.it-mode-pick'), modes = sel() ? Array.from(sel().options, (o) => o.value) : [''];
          for (const m of modes) {
            if (skip.some((x) => x[1] === m && !x[2])) continue;
            if (m) { const s = sel(); s.value = m; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(80); } await calm();
            const all = () => (nums().length ? nums().slice(0, 1) : Array.from(root().querySelectorAll('.geo-size input, input.it-in'))).filter((x) => seen(x) && !x.readOnly && !/checkbox|radio|range|search/.test(x.type) && !x.closest(OUT));
            for (let i = 0; i < Math.min(all().length, 7); i++) {
              const x0 = all()[i], was = x0.value, key = x0.dataset.k || (x0.closest('[data-k]') ? x0.closest('[data-k]').dataset.k : '') || String(i);
              if (!/^[\d.,\s]+$/.test(was || (x0.placeholder.match(/\d+/) || [''])[0]) || skip.some((x) => x[1] === m && x[2] === key)) continue;
              const put = async (t) => { const x = all()[i]; if (!x) return ['', '']; x.value = t; x.dispatchEvent(new Event('input', { bubbles: true })); if (x.classList.contains('stat-bw')) x.dispatchEvent(new Event('change', { bubbles: true })); return calm(); };
              const base = new Map(), at = async (v) => { if (!base.has(v)) base.set(v, await put(v.replace('.', dec))); return base.get(v); };
              const same = (a, b) => { if (a === b) return true; const f = (s) => (s.match(/\d+(?:[.,\u202f]\d+)*/g) || []).map((q) => Number(q.replace(/\u202f/g, '').replace(/[.,](?=\d{3}[.,])/g, '').replace(dec, '.'))), x = f(a), y = f(b); return x.length > 0 && x.length === y.length && x.every((v, k) => Math.abs(v - y[k]) <= 1e-5 * Math.abs(v)); };
              boxes++; const empty = (await put(''))[0];
              for (const [t, means] of T) {
                n++; const [a, msg] = await put(t); if (!a || msg) continue;
                const plain = t.replace(/[^\d.,]/g, ''), strip = (s, w) => s.split(w).join('').split(plain).join(''), ok = []; for (const v of means) ok.push([(await at(v))[0], v.replace('.', dec)]);
                if (ok.some(([o, v]) => same(o, a) || strip(o, v) === strip(a, t))) continue;
                out.push(m + ' [' + key + '] ' + t + ' → ' + a.slice(0, 90) + (a === empty ? ' (as empty)' : '') + ', wanted ' + (ok.map((o) => o[0].slice(0, 60)).join(' / ') || 'a word'));
              }
              await put(was);
            }
          }
          return { n, boxes, out };
        }, [T, dec, id, NOT_ONE.filter((x) => x[0] === id)]).catch((e) => ({ n: 0, boxes: 0, out: ['the test: ' + String(e).slice(0, 200)] }));
        n += r.n; boxes += r.boxes; for (const x of r.out) if (!(id === 'pnl' && /^ \[fee(?:Buy|Sell)\] 5%/.test(x))) bad.push(fmt + ' ' + id + ' ' + x); // (a fee may be a % of the sum)
      }
      await H.ctx.close();
    }));
  }
  C.check('FG01', n + ' texts: the answer of the number meant, or a word', !bad.length, bad.slice(0, 12).concat(bad.length));
  if (process.argv.includes('--all')) for (const x of bad) console.log('  ' + x);
  C.check('FG02', boxes + ' boxes', boxes > (arg('--only', '') ? 0 : 200), boxes);
  C.check('FG--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
