// T2 of appendix C of handoff/plan/refactor-prevention-221.md (the owner's decision of 12-22: with R2 in 2.2.1): the page reads a name, ans
// and #n with one lexer (core/src/lex.ts) and the engine reads the text the page sends it with its own rules (libqalculate). Rows made
// from a table of kinds of characters, each put right after and right before a name (zq), ans and a reference (#n), are typed in the
// field of the page with its engine (dev_server), and the preview read twice: with zq, ans and the line #n worth 7, then 11. The engine
// uses the name (ans, the line) when the two previews differ. The page's reading (QalcCore.lex: namesIn, ansIn, refsIn, which the lines
// worked out again after an edit follow) must say the same for each row.
//   LK-<target>-<before|after>-<kind>  e.g. LK-name-after-sup2: "zq²" (the engine: zq squared, uses zq)
// On d545fd6f the rows of the superscripts fail (R2: "zq²" read as a name of its own, "ans²" as no ans).
// ((2.2.1, T2b, the owner's decision of 12-22: case (a)) the page's reading is that of a kept line, as the lines worked out again after an
// edit read it: each row of a name or ans that the engine answered is kept (=), and read with QalcCore.lex.lineUses (the core's reading
// and the engine's answer kept with the line: the command "uses"). Before T2b (no lineUses) the core's reading alone: the 21 rows of a word
// the engine reads as the known names in it (zqπ, ansα, Ａzq …) fail.
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lexkinds221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('LK');

// the kinds of characters (appendix C, T2): one of each, by its name
const KINDS = [
  ['sup2', '²'], ['sup3', '³'], ['supneg1', '⁻¹'], ['sub2', '₂'], ['prime', '′'], ['dprime', '″'], ['combacute', '\u0301'],
  ['fwdigit', '２'], ['fwletter', 'Ａ'], ['greek', 'α'], ['degree', '°'], ['scripte', 'ℯ'], ['pi', 'π'], ['letter', 'x']
];
const ROWS = [];
for (const [k, c] of KINDS) {
  ROWS.push({ id: 'name-after-' + k, target: 'name', text: (n) => 'zq' + c });
  ROWS.push({ id: 'name-before-' + k, target: 'name', text: (n) => c + 'zq' });
  ROWS.push({ id: 'ans-after-' + k, target: 'ans', text: (n) => 'ans' + c });
  ROWS.push({ id: 'ans-before-' + k, target: 'ans', text: (n) => c + 'ans' });
  ROWS.push({ id: 'ref-after-' + k, target: 'ref', text: (n) => '#' + n + c });
  ROWS.push({ id: 'ref-before-' + k, target: 'ref', text: (n) => c + '#' + n });
}

(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, {});
    // the preview of a text as the engine answers it: settled (the same for 0.6 s after 0.9 s), or no answer (an error, or nothing for 4 s)
    const preview = async (t) => {
      await H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
      let last = null, same = 0;
      for (let i = 0; i < 27; i++) {
        await sleep(150);
        const p = await H.page.evaluate(() => (document.getElementById('preview').innerText || '').trim());
        same = p === last ? same + 1 : 0; last = p;
        if (i >= 6 && p && same >= 4) return p;
      }
      return '';
    };
    const pass = async (value) => {
      await H.calc('zq := ' + value);
      await H.calc(String(value));
      const n = (await H.lines()).slice(-1)[0].n; // the line #n of the value (ans too)
      const out = {};
      // (the text as the page keeps it, which the readers read: the field after the page's own input changes, ２ and Ａ made 2 and A)
      for (const r of ROWS) { const shown = await preview(r.text(n)); out[r.id] = { typed: r.text(n), text: await H.page.evaluate(() => document.getElementById('expr').value), shown }; }
      await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      return out;
    };
    const A = await pass(7), B = await pass(11);
    // ((T2b) the rows of a name or ans that the engine answered, kept: their place among the lines)
    const keptAt = {};
    for (const r of ROWS) {
      if (r.target === 'ref' || (!A[r.id].shown && !B[r.id].shown)) continue;
      const k = await H.calc(B[r.id].typed);
      if (k.added > 0) keptAt[r.id] = (await H.lines()).length - 1;
    }
    // (the engine asked what the kept lines use, 1 s after they were kept: up to 60 s for an engine under qemu)
    let lines = [];
    const at = Object.values(keptAt);
    for (let i = 0; i < 240; i++) { await sleep(250); lines = await H.lines(); if (at.every((k) => lines[k] && lines[k].uses !== undefined)) break; }
    const reads = await H.page.evaluate(([rows, lines]) => rows.map(([id, a, b, target, at]) => {
      const L = window.QalcCore.lex;
      const read = (t, kept) => (L.lineUses ? L.lineUses(t, kept) : { names: L.namesIn(t), ans: L.ansIn(t), refs: L.refsIn(t) });
      const one = (t, line) => { const u = line ? read(line.expr, line.uses) : read(t); return target === 'name' ? u.names.indexOf('zq') >= 0 : target === 'ans' ? u.ans.length > 0 : u.refs.length > 0; };
      const line = at === undefined ? null : lines[at];
      return [id, one(a, line), one(b, line)];
    }), [ROWS.map((r) => [r.id, A[r.id].text, B[r.id].text, r.target, keptAt[r.id]]), lines]);
    for (const [id, pa, pb] of reads) {
      const a = A[id], b = B[id], engineUses = a.shown !== b.shown && !!(a.shown || b.shown);
      // (no answer either time: the engine reads nothing there to keep, so a line of it is never in the history to work out again)
      if (!a.shown && !b.shown) { C.skip('LK-' + id, JSON.stringify(a.typed), 'no answer of the engine either time: nothing to compare'); continue; }
      C.check('LK-' + id, JSON.stringify(a.typed) + (a.typed !== a.text ? ' (kept ' + JSON.stringify(a.text) + ')' : '') + ': the page reads ' + (pa && pb ? 'it' : 'nothing') + ', the engine ' + (engineUses ? 'uses it' : 'does not'),
        pa === pb && pa === engineUses, { page: pa, engine: [a.shown, b.shown] });
    }
    await H.ctx.close();
  } catch (e) {
    C.check('LK-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
