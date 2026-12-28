// QCalc 2.3.1 (fix/similar-5-231): the gate of the answers on the screen, for every tool (handoff/integration/fix-similar-5-231.md), with the app's
// engine. Every tool of the list is opened as a person does, in each of its modes; the text of every box is changed, one after the other, and at
// once (the same turn of JavaScript, before anything can be worked out) the answers of before are looked for: an answer or a button of the answers
// that can still be tapped is a fault. A tool that is added to the list is tested without being named here.
//   FA01 no answer of before can be tapped once a box has changed
//   FA02 the answers come alive again (none stays dimmed)
//   FA03 every tool of the list was opened, and most have boxes and answers (the test saw something)
//   FA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-freshanswers231.js [--only flat] [--jobs 2]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const arg = ARGS.opt, BASE = ARGS.base(8877);
const C = counter('FA');
(async () => {
  const b = await chromium.launch(), bad = [], stuck = [], seen = {};
  const make = () => open(b, BASE, C, { lang: 'en', w: 411, h: 926, pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } });
  const F = await make(); await F.page.evaluate(() => window.qalcOpen('tools')); await sleep(1500);
  let ids = await F.page.evaluate(() => Array.from(document.querySelectorAll('.tool-row'), (r) => r.dataset.tool)); await F.ctx.close();
  const all = ids.length; if (arg('--only', '')) ids = arg('--only', '').split(',');
  await Promise.all(Array.from({ length: Number(arg('--jobs', 2)) }, async () => {
    const H = await make(), p = H.page; await sleep(800);
    while (ids.length) {
      const id = ids.shift();
      await p.evaluate(async () => { for (let i = 0; i < 15 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 40)); window.qalcOpen('tools'); }); await sleep(400);
      await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, id, { timeout: 20000 });
      await sleep(900);
      const r = await p.evaluate(async () => {
        if (!document.querySelector('.panel.open')) return { boxes: 0, answers: 0, modes: 0, bad: [], stuck: [] }; // (the keys of the programmer: no panel)
        const wait = (ms) => new Promise((r) => setTimeout(r, ms)), root = () => Array.from(document.querySelectorAll('.panel.open')).pop(), out = { boxes: 0, answers: 0, modes: 0, bad: [], stuck: [] };
        const old = (o) => { const l = o.closest('[data-old]'); return !!o.closest('[inert]') || (!!l && Array.from(l.querySelectorAll('.note-line')).indexOf(o.closest('.note-line')) >= Number(l.dataset.old)); }; // (the notes: the results from that line on)
        const OUT = '.tool-out, .geo-out, .it-out, .it-live, .tool-table, .stat-out, .area-out, .note-res, .note-fx', live = () => Array.from(root().querySelectorAll(OUT)).filter((o) => o.offsetParent && !old(o) && !o.hidden && o.textContent.trim());
        const calm = async () => { let was = ''; for (let i = 0, same = 0; i < 80 && same < 4; i++) { await wait(70); const now = Array.from(root().querySelectorAll(OUT), (o) => (old(o) ? '~' + i : '') + o.textContent).join('|'); same = now === was && !/Calculating…/.test(now) ? same + 1 : 0; was = now; } };
        const sel = () => root().querySelector('.it-mode-pick'), chips = () => Array.from(root().querySelectorAll('.it-modes button')), modes = sel() ? Array.from(sel().options, (o) => o.value) : chips().length ? chips().map((_x, i) => i) : [''];
        // (empty at first: the buys, the lines of a note)
        for (const x of root().querySelectorAll('textarea')) if (!x.value && /^Buys/.test(x.getAttribute('aria-label') || '')) { x.value = '100 10\n200 30'; x.dispatchEvent(new Event('input', { bubbles: true })); }
        const L = Array.from(root().querySelectorAll('.note-line input')).slice(0, 3); L.forEach((x, i) => { x.value = ['120 * 3', '#1 + 5', 'total'][i]; x.dispatchEvent(new Event('input', { bubbles: true })); });
        for (const m of modes) {
          if (typeof m === 'number') { chips()[m].click(); await wait(60); } else if (m) { const s = sel(); s.value = m; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(60); }
          out.modes++; await calm();
          const boxes = () => Array.from(root().querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=search]), textarea')).filter((x) => x.offsetParent && !x.readOnly && !x.disabled && !x.closest(OUT) && !x.closest('.phys-own-acts, .shape-params') && !/^(?:Make a graph|Name of the memo|Graph: x)/.test(x.getAttribute('aria-label') || ''));
          // (a name, a shape and a graph to be made, the part of x that the graph shows: they change no answer, or none until their button is pressed)
          for (let i = 0; i < Math.min(boxes().length, 6); i++) {
            const x = boxes()[i], was = x.value; if (!live().length) { x.value = was || (x.placeholder.match(/\d[\d.]*/) || ['3'])[0]; x.dispatchEvent(new Event('input', { bubbles: true })); await calm(); }
            const line = x.closest('.note-line'), before = live().filter((o) => !(line && o.closest('.note-line') && (o.closest('.note-line').compareDocumentPosition(line) & 4))); out.boxes++; if (!before.length) continue;
            out.answers++;
            const nodes = before.map((o) => [o, o.innerHTML]);
            x.value = /\d/.test(was) ? was.replace(/\d/, (d) => String((Number(d) % 8) + 1)) : was + '1'; x.dispatchEvent(new Event('input', { bubbles: true }));
            // (the same turn: nothing was worked out yet; an answer already worked out anew, in the event itself, is not that of before)
            for (const [o, h] of nodes) if (o.isConnected && !old(o) && o.innerHTML === h) out.bad.push(m + ' box ' + i + ' ' + (x.getAttribute('aria-label') || x.dataset.k || '').slice(0, 30) + ': ' + o.className + ' ' + o.textContent.slice(0, 60));
            await calm();
            if (x.isConnected) { x.value = was; x.dispatchEvent(new Event('input', { bubbles: true })); await calm(); x.dispatchEvent(new Event('change', { bubbles: true })); await calm(); }
            // (the value of before is in the box again: what works out only on Draw shows its answer again, the others have worked out)
            if (Array.from(root().querySelectorAll(OUT)).some((o) => o.offsetParent && o.inert)) out.stuck.push(m + ' box ' + i);
          }
        }
        return out;
      }).catch((e) => ({ boxes: 0, answers: 0, modes: 0, bad: ['the test: ' + String(e).slice(0, 200)], stuck: [] }));
      seen[id] = [r.modes, r.boxes, r.answers]; for (const x of r.bad) bad.push(id + ' ' + x); for (const x of r.stuck) stuck.push(id + ' ' + x);
    }
    await H.ctx.close();
  }));
  const byTool = {}; for (const x of bad) { const k = x.split(' ')[0]; (byTool[k] = byTool[k] || []).push(x.slice(k.length + 1)); }
  C.check('FA01', 'an answer of before cannot be tapped once a box has changed', !bad.length, Object.entries(byTool).map(([k, v]) => k + ' (' + v.length + '): ' + v[0]));
  C.check('FA02', 'the answers come alive again', !stuck.length, stuck.slice(0, 12));
  const with0 = Object.keys(seen).filter((k) => !seen[k][2]);
  C.check('FA03', Object.keys(seen).length + ' tools, ' + Object.values(seen).reduce((a, x) => a + x[2], 0) + ' boxes changed beside an answer', arg('--only', '') !== '' || (Object.keys(seen).length === all && with0.length < all / 4), { none: with0.map((k) => k + ' ' + seen[k]) });
  C.check('FA--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
