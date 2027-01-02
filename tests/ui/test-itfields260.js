// QCalc 2.6.0 (D-269, D-270, D-274): every box of every tool of the IT page, in each of its modes, has the keys of what goes into it (qc-kinds.js).
//   IF01 no box without a kind   IF02 every example of a tool typed again in every box with the keys that stand there (lib-boxkeys.js, fast): the same text, the same answer
//   IF03 no box of several lines with its last line cut   IF04 the letters from the page abc no more than a third of what is typed in a box with figures, or the kind is one of names
//   IF05 (--sizes) a box of each kind at 320×640, turned (740×360), with letters of 200 % and in the longest languages: every key 48 px and whole, the box and the answer in sight
//   IF--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-itfields260.js [--part 1/2] [--only <tool>] [--out FILE: a line for each box]
const ARGS = require('../lib/testrun.cjs'), fs = require('fs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), K = require('./lib-boxkeys.js');
const BASE = ARGS.base(8877), ONLY = ARGS.opt('only', ''), OUT = ARGS.opt('out', ''), part = /^(\d+)\/(\d+)$/.exec(ARGS.opt('part', '')), C = counter('IF');
// (the tool of regular expressions gets its kinds with its own new screen, feature/regex-build)
const WAITS = new Set(['regex']), TOOLS = ['ruler', 'prob', 'ml', 'linalg', 'sets', 'logic', 'simplify', 'automata', 'machines', 'pcm', 'graph', 'pert', 'pda', 'turing', 'numrep', 'circuit', 'coding', 'syntax', 'algo', 'sysperf', 'mgmt', 'ntheory', 'prac', 'testd', 'emb', 'gfx', 'regex'];
// (names and words of the person's own, a program, a pattern: letters are what goes into them)
const NAMES = new Set(['word', 'labels', 'graph', 'call', 'regex', 'states', 'mealy', 'pda', 'turing', 'code', 'vals', 'flags', 'bnf', 'rel', 'bytes', 'color', 'cond']);
const LANG = ARGS.opt('in', 'en'); // (--in de: with a decimal comma; the answers are the same, the text has commas)
const SIZES = ARGS.flag('sizes');
const last = () => Array.from(document.querySelectorAll('.panel.open')).pop();
(async () => {
  if (SIZES) {
    const b = await chromium.launch(), bad = []; let n = 0;
    for (const [w, h, lang, big] of [[320, 640, 'en'], [740, 360, 'ja'], [360, 780, 'de', true], [320, 640, 'fr'], [320, 640, 'ja', true]].filter((x, i) => !part || i % Number(part[2]) === Number(part[1]) - 1)) { // part-ok: every part is run
      const H = await open(b, BASE, C, { w, h, lang, big: !!big }), p = H.page, done = new Set();
      for (const id of TOOLS.filter((t) => !WAITS.has(t) && (!ONLY || t === ONLY))) {
        await p.evaluate(() => { for (let i = 0; i < 4 && document.querySelector('.panel.open'); i++) window.qalcBack(); }); await sleep(250); await p.evaluate((id) => window.QalcLearn.it(id), id); await sleep(700);
        const modes = await p.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), c = Array.from(q.querySelectorAll('.it-modes [data-k]')).map((x) => x.dataset.k), s = q.querySelector('.it-mode-pick'); return c.length ? c : s ? Array.from(s.options, (o) => o.value) : ['']; });
        for (const m of modes) {
          if (m) { await p.evaluate((k) => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), c = q.querySelector('.it-modes [data-k="' + k + '"]'), s = q.querySelector('.it-mode-pick'); if (c) c.click(); else { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, m); await sleep(350); }
          const l = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-in[data-bk]')).filter((x) => x.getClientRects().length).map((x) => [x.dataset.bk, x.tagName, x.dataset.bkMore || '', window.QC.kinds.own(x) && !window.QC.kinds.KINDS[x.dataset.bk].phone].join('|')));
          for (const [j, x] of l.entries()) {
            if (done.has(x) || x.endsWith('false')) continue;
            done.add(x); n++; await K.mark(p, '.it-in[data-bk]', j); await p.evaluate(() => document.querySelector('[data-kb]').focus()); await sleep(420);
            const s = (await p.evaluate(K.look)).filter((t) => t !== 'no answer' && !/^box away/.test(t)); if (s.length) bad.push([w + 'x' + h, lang, big ? '200 %' : '', id, m, x, s.slice(0, 4)]);
          }
        }
      }
      await H.ctx.close();
    }
    C.check('IF05', 'every kind at every size', !bad.length && n > 0, { n, count: bad.length, bad }); C.check('IF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
    await b.close(); C.done(); return;
  }
  const b = await chromium.launch(), none = [], not = [], cut = [], far = [], other = [], out = []; let boxes = 0, typed = 0;
  const list = TOOLS.filter((t, i) => (!ONLY || t === ONLY) && (!part || i % Number(part[2]) === Number(part[1]) - 1)); // part-ok: every part is run
  for (const id of list) {
    const H = await open(b, BASE, C, LANG === 'de' ? { w: 360, h: 780, lang: 'de', locale: 'de-DE', numfmt: 'comma' } : { w: 360, h: 780, lang: 'en' }), p = H.page; await p.evaluate((id) => window.QalcLearn.it(id), id); await p.waitForSelector('.panel.open .it-in', { timeout: 30000 }); await sleep(900);
    const modes = await p.evaluate((last) => { const q = Function('return (' + last + ')()')(), c = Array.from(q.querySelectorAll('.it-modes [data-k]')).map((x) => x.dataset.k), s = q.querySelector('.it-mode-pick'); return c.length ? c : s ? Array.from(s.options, (o) => o.value) : ['']; }, last.toString());
    for (const m of modes) {
      if (m) { await p.evaluate((k) => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), c = q.querySelector('.it-modes [data-k="' + k + '"]'), s = q.querySelector('.it-mode-pick'); if (c) c.click(); else { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, m); await sleep(500); }
      const see = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open :is(input.it-in, textarea.it-in)')).filter((x) => x.getClientRects().length).map((x) => ({ k: x.dataset.k || '', bk: x.dataset.bk || '', own: window.QC.kinds.own(x), any: (window.QC.kinds.KINDS[x.dataset.bk] || {}).im === 'text', v: x.value, ph: x.placeholder, name: x.getAttribute('aria-label').slice(0, 40), cut: x.tagName === 'TEXTAREA' && x.scrollHeight > x.clientHeight + 3 && x.offsetHeight < innerHeight * 0.4 - 24 })));
      const ex = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-ex .chip')).filter((x) => x.offsetParent).length);
      for (let e = 0; e < Math.max(1, ex); e++) {
        if (ex) { await p.evaluate((e) => { if (document.activeElement) document.activeElement.blur(); Array.from(document.querySelectorAll('.panel.open .it-ex .chip')).filter((x) => x.offsetParent).slice(e, e + 1).forEach((x) => x.click()); }, e); await sleep(260); }
        const ans = () => p.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-ans, .it-msg')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' / ')); let was = null, all = true;
        for (let i = 0; i < 20; i++) { const t = await ans(); if (t === was) break; was = t; await sleep(350); }
        await p.evaluate(() => { for (const d of document.querySelectorAll('.panel.open details')) if (d.querySelector('.it-in')) d.open = true; });
        const l = await see();
        for (const [j, x] of l.entries()) {
          if (e === 0) { boxes++; if (!x.bk && !WAITS.has(id)) none.push([id, m, x.k, x.name]); }
          if (x.cut) cut.push([id, m, x.k, e]);
          if (!x.own || !x.v.trim() || x.v.startsWith('__')) continue; // (__1000: the page's own sign for a long list)
          if (/^(?:states|mealy|turing|pda)$/.test(x.bk)) x.v = x.v.split('\n').filter((t) => !/^\s*#/.test(t)).join('\n'); // (what the person writes about it: words, with the phone's keyboard)
          if (x.any && /[^\x00-\x7f→−×≤≥ε]/.test(x.v)) continue; // (names in another language: ⌨)
          await K.mark(p, ':is(input.it-in, textarea.it-in)', j); const come = () => p.evaluate(() => { const f = document.querySelector('[data-kb]'); f.focus(); const g = document.querySelector('.fieldpad:not([hidden])'); return !!g && g.classList.contains('fp-bk') ? '' : [document.activeElement === f, f.dataset.bk, f.value.slice(0, 20), g ? g.className : 'none'].join(' '); }); const ko = await come(), ok = !ko; await sleep(30);
          const phone = await p.evaluate(() => !!document.querySelector('.fieldpad .kbar-sw') && !!document.querySelector('.fieldpad .kbar-sw').offsetParent);
          if (!ok) { not.push([id, m, x.k, x.bk, 'no keys: ' + ko]); continue; }
          if (phone) continue; // (names: the phone's keyboard first)
          const r = await K.fast(p, x.v); typed++;
          if (r.bad) not.push([id, m, x.k, x.bk, r.bad]); else if (LANG === 'en' && K.same(r.v) !== K.same(x.v)) not.push([id, m, x.k, x.bk, x.v, r.v]);
          else { if (!NAMES.has(x.bk) && r.abc * 3 > r.v.length && r.abc > 3) far.push([id, m, x.k, x.bk, x.v.slice(0, 40), r.abc]); if (OUT && e === 0) out.push([id, m, x.k, x.bk, x.v.replace(/\n/g, '⏎'), r.taps, x.v.length].join('\t')); }
          if (r.bad) { all = false; await p.evaluate((v) => { const f = document.querySelector('[data-kb]'); f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }, x.v); }
        }
        if (all && l.length) { let now = ''; for (let i = 0; i < 25; i++) { now = await ans(); if (now === was) break; await sleep(160); } if (now !== was) other.push([id, m, e, '', was.slice(0, 200), now.slice(0, 200)]); }
      }
    }
    await H.ctx.close();
  }
  if (OUT) { fs.writeFileSync(OUT, out.join('\n') + '\n'); fs.writeFileSync(OUT + '.json', JSON.stringify({ none, not, cut, far, other })); }
  C.check('IF01', 'no box without a kind', !none.length && boxes > 0, { boxes, none: none.slice(0, 20) });
  C.check('IF02', 'every example typed again with the keys that stand there', !not.length && !other.length && typed > 0, { typed, count: not.length, not, other });
  C.check('IF03', 'no last line cut', !cut.length, cut);
  C.check('IF04', 'the letters are on the keys of the kind', !far.length, far);
  C.check('IF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
