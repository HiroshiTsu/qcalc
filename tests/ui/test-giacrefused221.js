// (2.2.1, R18, D-154; until then a table of the functions refused, the owner's decision of 12-22 08:2x) The engine of Giac works out only the functions
// QCalc uses (giac-engine.cc GIAC_ALLOWED; its command functions gives them, "allowed_names", and every name Giac has) and refuses any other at
// once ({"code": "refused", "name"}): DROP that ends it, input that waits for a key, rm … The page asks Giac only for the functions of cas.js (FN), so
// it never sends another; when Giac does refuse one, the page says so in its language: "Could not calculate: the function DROP cannot be used in
// QCalc" (tr id t.could-not-calculate-the.a2db03, read by its id: the same test in every language of the invariants job). A server with Giac
// (GIAC_BASE; tests/ci/invariants.sh starts one), else 未実施 (SKIP).
//   GR01 every name of Giac's that is not allowed (at least 1,400): none is sent by the page (cas.js toGiac gives null, or a text without the name, for
//        laplace(t, t, s) + NAME(0), NAME(x) and integrate(NAME(x), x, 0, 1))
//   GR02 laplace(t, t, s) + DROP(0), DROP(0), input(x) typed: an answer at once (a message, no line), and Giac not asked for them
//   GR03 a reply of Giac "refused" (the page's request for laplace(t, t, s) answered so): the message with the function's name, no line
//   GR04 (a control) laplace(t, t, s) + 1: Giac's answer as before (1 / 's'² + 1)
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-giacrefused221.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the server with Giac, GIAC_BASE');
const { chromium, counter, open } = require('./lib-invariants.js');
const C = counter('GR');

(async () => {
  const browser = await chromium.launch();
  try {
    if (!process.env.GIAC_BASE) {
      for (const id of ['GR01', 'GR02', 'GR03', 'GR04']) C.skip(id, 'a function of Giac QCalc refuses', 'no server with Giac (GIAC_BASE): 未実施');
    } else {
      const base = process.env.GIAC_BASE.replace(/\/?$/, '/');
      const got = await (await fetch(base + '__dev/giac?sid=gr-table', { method: 'POST', body: JSON.stringify({ id: 'gr1', cmd: 'functions' }) })).json();
      const may = new Set((got && got.allowed_names) || []), table = ((got && got.functions) || []).filter((n) => !may.has(n) && /^[A-Za-z_]\w*$/.test(n));
      const H = await open(browser, base, C, {});
      // (each request the page sends to Giac; with __refuse, the one for laplace(t, t, s) answered "refused" (DROP))
      await H.page.evaluate(() => {
        window.__gsent = [];
        const d = window.QalcDev, send = d.giacSend.bind(d);
        d.giacSend = (line) => {
          const q = JSON.parse(line);
          window.__gsent.push(q);
          if (window.__refuse && q.cmd === 'eval' && q.expr === 'laplace(t,t,s)') {
            setTimeout(() => window.QalcBridge.receiveGiac(JSON.stringify({ id: q.id, ok: false, error: 'The function DROP cannot be used in QCalc', code: 'refused', name: 'DROP', ms: 0 })), 0);
            return;
          }
          send(line);
        };
      });
      const said = (name) => H.L('t.could-not-calculate-the.a2db03').replace('{0}', name);
      const timed = async (e) => { const t0 = Date.now(); const r = await H.calc(e); return Object.assign(r, { s: (Date.now() - t0) / 1000 }); };
      const c = await timed('laplace(t, t, s) + 1');  // (the control first: cas.js is loaded with the first calculation of Giac)
      const sent = await H.page.evaluate((names) => names.map((n) => [n, ['laplace(t, t, s) + ' + n + '(0)', n + '(x)', 'integrate(' + n + '(x), x, 0, 1)']
        .map((e) => window.QCAS.toGiac(e))]).filter(([n, g]) => g.some((x) => x !== null && new RegExp('(?<![A-Za-z0-9_])' + n + '\\(').test(x))), table);
      C.check('GR01', 'the functions of Giac that are not allowed (' + table.length + '): none is sent by the page', may.size >= 75 && table.length >= 1400 && sent.length === 0, [table.length, sent.slice(0, 5)]);
      await H.page.evaluate(() => { window.__gsent = []; });
      const typed = [];
      for (const e of ['laplace(t, t, s) + DROP(0)', 'DROP(0)', 'input(x)']) typed.push(Object.assign(await timed(e), { e }));
      const asked = await H.page.evaluate(() => window.__gsent.filter((q) => /DROP|input/.test(q.expr || '')));
      C.check('GR02', 'laplace(t, t, s) + DROP(0), DROP(0), input(x): a message at once, no line, Giac not asked for them',
        typed.every((r) => r.added === 0 && r.msg && r.s < 8) && asked.length === 0, [typed.map((r) => [r.e, r.msg, r.s]), asked]);
      await H.page.evaluate(() => { window.__refuse = true; });
      const g = await timed('laplace(t, t, s)');
      await H.page.evaluate(() => { window.__refuse = false; });
      C.check('GR03', 'Giac\'s reply "refused" (DROP): "' + said('DROP') + '", no line', g.added === 0 && String(g.msg).trim() === said('DROP') && g.s < 8, g);
      C.check('GR04', 'a control: laplace(t, t, s) + 1 worked out by Giac (1/s² + 1)', c.added === 1 && /^1 ?\/ ?'?s'?² ?\+ ?1$/.test(String(c.result)), c);
      await H.ctx.close();
    }
  } catch (e) {
    C.check('GR-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
