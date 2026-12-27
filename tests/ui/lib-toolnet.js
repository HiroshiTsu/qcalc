// The examples of the tools of modes (it-*.js) as the page gives them: each example of each mode tapped, what it puts in the boxes and the answer (2.2.1, test/tool-examples-221). The walk
// is that of tool-net.js; used by test-toolexamples221.js.
'use strict';
const TOOLS = ['numrep', 'coding', 'syntax', 'algo', 'prob', 'linalg', 'sysperf', 'mgmt', 'ntheory', 'ml', 'prac', 'testd', 'emb', 'gfx', 'circuit'];
// H: a page with H.openTool (lib-it3.js); { 'mgmt bep 0': { in: { by: 'total', s: '5000' … }, ans: 'Break-even sales = 3750 …', say: the message, all: every text of the answer } }
const walk = async (H, id) => {
  await H.openTool(id);
  return H.page.evaluate(async (id) => {
    const w = (m) => new Promise((r) => setTimeout(r, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), res = {};
    const pk = P.querySelector('.it-mode-pick'), chips = Array.from(P.querySelectorAll('.it-modes [data-k]')), ks = pk ? Array.from(pk.options, (o) => o.value) : chips.map((c) => c.dataset.k);
    const form = (k) => P.querySelector('.it-form[data-mode="' + k + '"]:not([hidden])'), text = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : ''),
      // (what is seen of the answer: C̄ has a second text for the screen reader, "NOT C", hidden; the numbers of the answer were there twice)
      seen = (e) => { if (!e) return ''; const c = e.cloneNode(true); for (const x of c.querySelectorAll('.sr-only')) x.remove(); return text(c); };
    for (const k of ks) {
      if (pk) { pk.value = k; pk.dispatchEvent(new Event('change', { bubbles: true })); } else chips.find((c) => c.dataset.k === k).click();
      for (let q = 0; q < 100 && !form(k); q++) await w(20);
      const F = form(k);
      if (!F) { res[id + ' ' + k] = { ans: '', say: 'no form' }; continue; }
      await w(120);
      const ex = Array.from((F.querySelector('.it-ex, .chips, .it-exs') || F).querySelectorAll('.chip')).filter((c) => !c.closest('.it-pickrow, .it-out, .it-field, .it-signs'));
      for (let i = 0; i < ex.length; i++) {
        F._last = 'X'; F._err = 'X'; ex[i].click();
        for (let q = 0; q < 400 && F._last === 'X' && F._err === 'X'; q++) await w(20);
        await w(20);
        const at = {};
        for (const e of F.querySelectorAll('.it-in[data-k]')) if (!e.closest('[hidden]')) at[e.dataset.k] = e.value;
        for (const c of F.querySelectorAll('.it-pickrow .chip[aria-pressed="true"], .it-pickrow .chip.on')) { const r = c.closest('[data-k]'); at[r ? r.dataset.k : 'pick'] = c.dataset.v; }
        res[id + ' ' + k + ' ' + i] = { in: at, ans: seen(F.querySelector('.it-ans')), say: text(F.querySelector('.it-msg')), all: text(F.querySelector('.it-out')) };
      }
    }
    return res;
  }, id);
};
module.exports = { TOOLS, walk };
