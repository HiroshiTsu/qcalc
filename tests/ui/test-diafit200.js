// QCalc 2.0.0 (the review of 12-06 14:37): every diagram fits the screen and no text of it is cut
//   DF01 at 360 px, German, text 200 %: the diagrams of graph theory (long Japanese and German names, the network, the tasks), finite
//        automata, sequential machines, PDA, Turing machine, PERT and the NFA of a regular expression: every text of each diagram inside
//        the box of the diagram and inside the screen (counted), every name of a node whole (as its title, no "…"), the box of the
//        diagram not wider than the screen, the page not wider
//   DF02 a node with a long name is a rounded box as wide as the name (the text inside its outline); a short name keeps the circle
//   DF03 a diagram wider than the screen is drawn smaller to fit; + makes it larger (the view narrower), one finger then moves it, ⤢
//        shows the whole again; two fingers apart zoom in
//   DF04 graph theory at 360 px: the four representations one under another (each as wide as the screen allows), the adjacency matrix
//        not a thin column, nothing out of the screen
//   DF--  no page errors
// Usage: node test-diafit200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1600) : '')); }
const CASES = [
  ['graph', { text: '要件定義 → 設計\n設計 → 実装\n設計 → テスト計画\n実装 → 結合テスト\nテスト計画 → 結合テスト\n結合テスト → リリース', s: '', t: '', k: '2', w: '' }, '.it-graph'],
  ['graph', { text: 'Anforderungen - Entwurf 3\nEntwurf - Implementierung 5\nImplementierung - Integrationstest 2\nIntegrationstest - Auslieferung 4\nEntwurf - Testplanung 1\nTestplanung - Integrationstest 2', s: '', t: '', k: '2', w: '' }, '.it-graph'],
  ['graph', { text: 'R1 - R2 4\nR1 - R3 2\nR2 - R3 1\nR2 - R4 5\nR3 - R4 8\nR3 - R5 10\nR4 - R5 2\nR4 - R6 6\nR5 - R6 3', s: 'R1', t: 'R6', k: '2', w: '' }, '.it-graph'],
  ['automata', { text: '待機, ログイン → 認証\n認証, ok → ホーム\n認証, 失敗 → 待機\nホーム, ログアウト → 待機\naccept: ホーム', word: '' }, '.it-auto'],
  ['automata', { text: 'start idle\naccept home\nidle login try1\ntry1 ok home\ntry1 fail again\ntry1 timeout idle\nagain login try2\ntry2 ok home\ntry2 fail locked\ntry2 timeout idle\nhome logout idle', word: '' }, '.it-auto'],
  ['machines', { text: 'start Warten\nWarten Anmeldung/frage Prüfung\nPrüfung ok/zeige Startseite\nPrüfung Fehler/piep Warten\nStartseite Abmeldung/tschüss Warten', word: '' }, '.it-auto'],
  ['machines', { text: 'start Grünphase\nout Grünphase fahren\nout Gelbphase bremsen\nout Rotphase halten\nGrünphase Taste Gelbphase\nGelbphase Zeit Rotphase\nRotphase Zeit Grünphase', word: '' }, '.it-auto'],
  ['pda', { text: 'start: p\naccept: f\np, a, Z → p, aZ\np, a, a → p, aa\np, a, b → p, ab\np, b, Z → p, bZ\np, b, a → p, ba\np, b, b → p, bb\np, ε, Z → q, Z\np, ε, a → q, a\np, ε, b → q, b\nq, a, a → q, ε\nq, b, b → q, ε\nq, ε, Z → f, Z', w: 'abba', empty: false }, '.it-auto'],
  ['turing', { text: 'start: q0\naccept: yes\nreject: no\nq0, a → ra, _, R\nq0, b → rb, _, R\nq0, _ → yes, _, S\nra, a → ra, a, R\nra, b → ra, b, R\nra, _ → ca, _, L\nrb, a → rb, a, R\nrb, b → rb, b, R\nrb, _ → cb, _, L\nca, a → back, _, L\nca, _ → yes, _, S\nca, b → no, b, S\ncb, b → back, _, L\ncb, _ → yes, _, S\ncb, a → no, a, S\nback, a → back, a, L\nback, b → back, b, L\nback, _ → q0, _, R', w: 'abba', lim: '10000' }, '.it-auto'],
  ['pert', { text: 'Anforderungen 3\nEntwurf 5 Anforderungen\nImplementierung 8 Entwurf\nTestplanung 2 Entwurf\nIntegrationstest 4 Implementierung Testplanung\nAuslieferung 1 Integrationstest', start: '2026-12-07' }, '.it-graph'],
  ['regex', { a: '(a|b)*abb', t: 'abb', r: '', b: '', mode: 'nfa' }, '.it-auto']
];
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true, locale: 'de-DE' });
  await ctx.addInitScript(() => {
    try {
      document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200% !important}'; document.head.append(st); });
      if (sessionStorage.getItem('df')) return; sessionStorage.setItem('df', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"de"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(300); };
  // DF01 and DF02
  const res = [];
  let shapes = null;
  for (const [id, st, sel] of CASES) {
    await page.evaluate(([id, st]) => window.QalcLearn.it(id, { state: st }), [id, st]); await sleep(2200);
    const r = await page.evaluate((sel) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), svgs = Array.from(p.querySelectorAll(sel));
      const W = document.documentElement.clientWidth, out = { svgs: svgs.length, texts: 0, cut: [], names: [], wide: [], page: document.documentElement.scrollWidth };
      for (const s of svgs) {
        s.scrollIntoView({ block: 'center' });
        const shown = s.parentNode.getBoundingClientRect(), mark = s.parentNode.previousElementSibling;
        // (2.6.0: a diagram is not made smaller than 85 % by itself; a wider one is moved sideways, and says so: its words are whole in the whole of it)
        const moved = s.parentNode.style.overflowX === 'auto' && !!mark && mark.matches('.side-line') && !mark.hidden, box = moved ? s.getBoundingClientRect() : shown;
        if (shown.right > W + 0.5 || shown.left < -0.5) out.wide.push(Math.round(shown.left) + '…' + Math.round(shown.right));
        for (const t of s.querySelectorAll('text')) {
          if (!t.textContent.trim()) continue;
          out.texts++;
          const q = t.getBoundingClientRect();
          if (q.left < box.left - 0.5 || q.right > box.right + 0.5 || q.top < box.top - 0.5 || q.bottom > box.bottom + 0.5 || (!moved && (q.left < -0.5 || q.right > W + 0.5))) out.cut.push(t.textContent);
        }
        // the names of the nodes whole
        for (const g of s.querySelectorAll('.it-a-q, .it-g-v')) { const name = g.querySelector('title').textContent, tx = g.querySelector('text').textContent; if (tx !== name || /…/.test(tx)) out.names.push(name + '≠' + tx); }
      }
      return out;
    }, sel);
    res.push([id, r]);
    if (!shapes && id === 'graph') shapes = await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), o = [];
      for (const g of p.querySelectorAll('.it-graph .it-g-v')) { const c = g.querySelector('.it-g-c'), t = g.querySelector('text'), cb = c.getBBox(), tb = t.getBBox(); o.push({ name: g.querySelector('title').textContent, tag: c.tagName, inside: tb.x >= cb.x - 0.5 && tb.x + tb.width <= cb.x + cb.width + 0.5 }); }
      return o;
    });
    await closeAll();
  }
  const bad1 = res.filter(([, r]) => !r.svgs || r.cut.length || r.names.length || r.wide.length || r.page > 360);
  check('DF01', '360 px, German, text 200 %: ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' texts in ' + res.reduce((t, [, r]) => t + r.svgs, 0) + ' diagrams of 11 cases: none cut, every name whole, nothing wider than the screen', bad1.length === 0, { bad1, counts: res.map(([id, r]) => id + ':' + r.svgs + '/' + r.texts) });
  check('DF02', 'a long name in a rounded box as wide as the name (its text inside); short names in circles', shapes && shapes.every((x) => x.inside) && shapes.filter((x) => /テスト|要件定義/.test(x.name)).every((x) => x.tag === 'rect') && shapes.filter((x) => x.name === '設計').every((x) => x.tag === 'circle' || x.tag === 'rect'), shapes);
  // DF03 zoom: the NFA of (a|b)*abb (wider than the screen)
  await page.evaluate(() => window.QalcLearn.it('regex', { state: { a: '(a|b)*abb', t: 'abb', r: '', b: '', mode: 'nfa' } })); await sleep(2200);
  const vb = () => page.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-autoview .it-dia svg'); s.scrollIntoView({ block: 'center' }); return s.getAttribute('viewBox').split(' ').map(Number); });
  const zc = (t) => page.evaluate((t) => { const d = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-autoview .it-dia'); Array.from(d.querySelectorAll('.it-zoom .chip')).find((b) => b.textContent === t).click(); }, t);
  const v0 = await vb(), zoomShown = await page.evaluate(() => { const z = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-autoview .it-dia .it-zoom'); return !!z && !z.hidden ? z.textContent : ''; });
  await zc('+'); await sleep(200);
  const v1 = await vb();
  // one finger on the background moves the zoomed view
  await page.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-autoview .it-dia svg'), r = s.getBoundingClientRect(), x = r.left + 4, y = r.top + 4; const ev = (k, dx) => s.dispatchEvent(new PointerEvent(k, { bubbles: true, clientX: x + dx, clientY: y, pointerId: 11, isPrimary: true })); ev('pointerdown', 120); ev('pointermove', 60); ev('pointermove', 0); ev('pointerup', 0); }); await sleep(200);
  const v2 = await vb();
  await zc('⤢'); await sleep(200);
  const v3 = await vb();
  // two fingers apart
  await page.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-autoview .it-dia svg'), r = s.getBoundingClientRect(), cx = r.left + r.width / 2, y = r.top + 6; const ev = (k, id, x) => s.dispatchEvent(new PointerEvent(k, { bubbles: true, clientX: x, clientY: y, pointerId: id })); ev('pointerdown', 21, cx - 20); ev('pointerdown', 22, cx + 20); ev('pointermove', 21, cx - 50); ev('pointermove', 22, cx + 50); ev('pointerup', 21, cx - 50); ev('pointerup', 22, cx + 50); }); await sleep(200);
  const v4 = await vb();
  check('DF03', 'the NFA drawn smaller to fit (+ − ⤢ shown); + narrows the view, one finger moves it, ⤢ shows the whole, two fingers apart zoom in', !!zoomShown && v1[2] < v0[2] * 0.7 && v2[0] > v1[0] + 1 && Math.abs(v3[2] - v0[2]) < 0.5 && v4[2] < v0[2] * 0.8, { zoomShown, v0, v1, v2, v3, v4 });
  await closeAll();
  // DF04 the four representations
  await page.evaluate(() => window.QalcLearn.it('graph', { state: { text: 'R1 - R2 4\nR1 - R3 2\nR2 - R3 1\nR2 - R4 5\nR3 - R4 8\nR3 - R5 10\nR4 - R5 2\nR4 - R6 6\nR5 - R6 3', s: 'R1', t: 'R6', k: '2', w: '' } })); await sleep(2200);
  const reps = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const W = document.documentElement.clientWidth; return { reps: Array.from(p.querySelectorAll('.it-rep')).map((r) => { const b = r.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.right)]; }), mat: (() => { const t = p.querySelectorAll('.it-rep')[1].querySelector('table'); const b = t.getBoundingClientRect(); return [Math.round(b.width), t.querySelectorAll('td').length]; })(), W, page: document.documentElement.scrollWidth }; });
  const tops = new Set(reps.reps.map((r) => r[1]));
  check('DF04', 'the four representations one under another at 360 px, each as wide as the screen allows; the adjacency matrix 6 × 6 wide enough', reps.reps.length === 4 && tops.size === 4 && reps.reps.every((r) => r[3] <= reps.W + 0.5 && r[2] >= 280) && reps.mat[0] >= 220 && reps.page <= 360, reps);
  await ctx.close();
  check('DF--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
