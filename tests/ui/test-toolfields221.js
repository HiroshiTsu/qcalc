// QCalc 2.2.1 (fix/tool-fields-221): on the page, the fields that dropped a part of what was typed now say so, and what they read stays read.
//   FL01 what was read as another value: an answer that fits, or the message; never another answer (KN-1, KY-1, NT-1, ST-1, IN-1)
//   FL03 HF-1 Huffman: a message with a space (an example of the tool was refused: “ ” has no code)
//   FL02 the same with the decimal comma: "2 1,5" is a weight of 2 and a value of 1.5
// Run: node tests/ui/test-toolfields221.js http://127.0.0.1:PORT/
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('FL');
(async () => {
  const browser = await chromium.launch();
  try {
    const run = async (H, id, mode, vals) => {
      await H.tool(id); await sleep(700);
      return H.page.evaluate(async ([mode, vals]) => {
        const w = (m) => new Promise((r) => setTimeout(r, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), pk = P.querySelector('.it-mode-pick'), b = P.querySelector('.it-modes .it-mode[data-k="' + mode + '"]');
        if (pk) { pk.value = mode; pk.dispatchEvent(new Event('change', { bubbles: true })); } else if (b) b.click();
        await w(100);
        const F = Array.from(P.querySelectorAll('.it-form')).find((f) => f.dataset.mode === mode && !f.hidden);
        if (!F) return 'no form ' + mode;
        const E = Array.from(F.querySelectorAll('input,textarea,select')); // (in the order of the fields)
        if (vals.pick) { F.querySelector('.it-mode[data-v="' + vals.pick + '"]').click(); delete vals.pick; }
        for (const [i, v] of Object.entries(vals)) { E[i].value = v; E[i].dispatchEvent(new Event('input', { bubbles: true })); E[i].dispatchEvent(new Event('change', { bubbles: true })); }
        let t = '';
        for (let q = 0; q < 40; q++) { await w(150); const m = (F.querySelector('.it-msg') || {}).textContent || '', a = (F.querySelector('.it-ans') || {}).textContent || ''; t = m ? '! ' + m : a; if (q > 5 && t) break; }
        return t;
      }, [mode, vals]);
    };
    const all = async (nf, id, what, rows) => { const H = await open(browser, BASE, C, { settings: nf }), out = []; for (const [t, m, v, want] of rows) { const got = await run(H, t, m, v); if (!want.test(got)) out.push([t, m, v, got]); } C.check(id, what, !out.length, out); };
    await all({}, 'FL01', 'said, or read whole', [
      ['algo', 'knap', { 0: '3 1,000\n4 50', 1: '7' }, /^! A list has no thousands/], ['algo', 'knap', { 0: '3 40\n4 50\n2 15\n5 65', 1: '7' }, /Best value 90/],
      ['algo', 'bst', { 0: '1,000 2,000' }, /^! A list has no thousands/], ['ntheory', 'rsa', { 3: '1,000 2,000' }, /^! A list has no thousands/],
      ['algo', 'ds', { 0: 'push 3 5\npop' }, /^! One operation on each line, with its value: push 3 5/], ['algo', 'ds', { 0: 'push 3\npush 5\npop' }, /^3/],
      ['circuit', 'circuit', { 0: 'A AND B', 1: 'A=2 B=1' }, /^! Not understood: A=2/], ['circuit', 'adder', { pick: '10', 0: '1 2', 1: '3' }, /^! A: not a number/]]);
    await all({ numfmt: 'comma' }, 'FL02', 'the decimal comma', [['algo', 'knap', { 0: '2 1,5\n3 2,5', 1: '5' }, /Best value 4/]]);
    await all({}, 'FL03', 'a message with a space', [['coding', 'huff', { pick: 'text', 0: 'TOMATO POTATO', 1: 'TOMATO POTATO' }, /^[^!]/], ['coding', 'huff', { pick: 'text', 0: 'TOMATO POTATO', 1: 'TOMATO X' }, /^! “.*” has no code/]]);
  } catch (e) { C.check('FL..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('FL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
