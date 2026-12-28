// QCalc 2.0.0 (the review of 12-07 14:38, items 1, 3, 4 and 6): DXF and SVG files built here
//   CR01 the extrusion (0, 0, −1) (a mirror of x): CIRCLE (−30, 40) → (30, 40); ARC (−60, 10) 0–90° → centre (60, 10), 90–180°;
//        INSERT (−80, 60) of the block [(0, 0), (10, 0), (10, 5)] → x from 70 to 80; a TEXT seen from behind is drawn readable
//   CR02 what is not drawn is said: "描いていないもの：ハッチング 3、引き出し線 1"; a circle on a tilted plane drawn projected and said
//   CR03 an array of 150 × 1 (was cut at 100) gives 150 shapes; blocks 40 deep give 32 and say so
//   CR04 the codes of texts decoded: \U+8A66 → 試, \M+1838E → ヮ, \S1^2; → 1/2, %%c → ⌀, %%d → °, %%065 → A (%%127 dropped)
//   CR05 an empty DXF (0 bytes, or no entities) says "この図面には図形がありません"; one with hatching only says what it has
//   CR06 SVG: <use> (of a <g> and of a <symbol>), <a>, <switch> drawn; an <image> said; a <use> of itself said, not hung
//   CR07 a block inserted into itself twice: stops at 600,000 shapes and says so, in a few seconds; English lines
// Usage: node test-cadrev200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const dxf = (ents, blocks) => {
  const o = ['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC'];
  if (blocks) { o.push('0', 'SECTION', '2', 'BLOCKS'); for (const b of blocks) o.push(...b); o.push('0', 'ENDSEC'); }
  o.push('0', 'SECTION', '2', 'ENTITIES'); for (const e of ents) o.push(...e); o.push('0', 'ENDSEC', '0', 'EOF');
  return o.join('\n') + '\n';
};
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const B1 = ['0', 'BLOCK', '2', 'B1', '10', '0', '20', '0', '0', 'LWPOLYLINE', '90', '3', '70', '0', '10', '0', '20', '0', '10', '10', '20', '0', '10', '10', '20', '5', '0', 'ENDBLK'];
(async () => {
  const browser = await chromium.launch();
  for (const lang of ['ja', 'en']) {
    const H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang });
    const { page } = H;
    const ev = (f, a) => page.evaluate(f, a);
    const load = async (name, text, wait) => {
      await ev(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
      await sleep(300);
      await ev(() => window.QalcCad.open());
      await sleep(700);
      const t0 = Date.now();
      await ev(([n, t]) => { window.__ld = window.QalcCad.load(n, typeof t === 'string' ? new TextEncoder().encode(t) : new Uint8Array(0)); }, [name, text]);
      await page.waitForFunction((n) => { const S = window.QCAD && window.QCAD._.state, m = document.querySelector('.panel.open .cad-msg'); return !!(S && S.doc && S.doc.name === n) || !!(m && m.textContent); }, name, { timeout: wait || 30000 }).catch(() => { });
      const ms = Date.now() - t0;
      await sleep(400);
      return ev((ms) => { const S = window.QCAD._.state, D = S.doc, p = document.querySelector('.panel.open'); return { ms, msg: (p.querySelector('.cad-msg') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.cad-note')).map((x) => x.textContent), n: D ? D.ents.length : 0, name: D ? D.name : '', ents: D ? D.ents.slice(0, 5) : [] }; }, ms);
    };
    if (lang === 'ja') {
      let r = await load('mirror.dxf', dxf([['0', 'CIRCLE', '10', '-30', '20', '40', '40', '5', '210', '0', '220', '0', '230', '-1'],
        ['0', 'ARC', '10', '-60', '20', '10', '40', '5', '50', '0', '51', '90', '230', '-1'],
        ['0', 'INSERT', '2', 'B1', '10', '-80', '20', '60', '230', '-1'],
        ['0', 'TEXT', '10', '-10', '20', '5', '40', '2', '1', 'AB', '230', '-1']], [B1]));
      const [c, a, p, t] = r.ents;
      check('CR01', 'extrusion −Z: circle (30, 40), arc (60, 10) 90–180°, insert x 70–80, text readable', r.name === 'mirror.dxf' && c.t === 'circle' && r6(c.c[0]) === 30 && r6(c.c[1]) === 40
        && r6(a.c[0]) === 60 && r6(a.c[1]) === 10 && r6(a.a0 * 180 / Math.PI) === 90 && r6(a.a1 * 180 / Math.PI) === 180
        && JSON.stringify(p.pts.map((q) => q.map(r6))) === '[[80,60],[70,60],[70,65]]' && r6(t.p[0]) === 10 && t.hal === 2 && r6(Math.cos(t.rot)) === 1 && r.notes.length === 0, r);
      r = await load('skip.dxf', dxf([['0', 'LINE', '10', '0', '20', '0', '11', '10', '21', '0'], ['0', 'HATCH'], ['0', 'HATCH'], ['0', 'HATCH'], ['0', 'LEADER'],
        ['0', 'CIRCLE', '10', '0', '20', '0', '40', '3', '210', '0', '220', '0.6', '230', '0.8']]));
      check('CR02', 'not drawn said: hatching 3, leaders 1; the tilted circle said', r.n === 2 && r.notes.includes('描いていないもの：ハッチング 3、引き出し線 1') && r.notes.includes('XY 平面にない図形 1 個は、XY 平面に投影して描いています'), r);
      r = await load('array.dxf', dxf([['0', 'INSERT', '2', 'B1', '10', '0', '20', '0', '70', '150', '44', '20']], [B1]));
      const bs = []; for (let k = 0; k < 40; k++) bs.push(['0', 'BLOCK', '2', 'D' + k, '10', '0', '20', '0', '0', 'LINE', '11', '1', ...(k < 39 ? ['0', 'INSERT', '2', 'D' + (k + 1)] : []), '0', 'ENDBLK']);
      const r2 = await load('deep.dxf', dxf([['0', 'INSERT', '2', 'D0']], bs));
      check('CR03', 'an array of 150 gives 150; 40 deep gives 32 and says so', r.n === 150 && r.notes.length === 0 && r2.n === 32 && r2.notes.includes('描いていないもの：入れ子が深すぎるか自分を含むブロック・参照 1'), [r.n, r.notes, r2.n, r2.notes]);
      r = await load('codes.dxf', dxf([['0', 'MTEXT', '10', '0', '20', '0', '40', '2', '1', '{\\fArial|b0;\\S1^2;} %%c x\\Pz \\U+8A66 \\M+1838E'], ['0', 'TEXT', '10', '0', '20', '9', '40', '2', '1', '45%%d \\U+00B1%%065%%127']]));
      check('CR04', 'codes decoded: \\U+, \\M+, \\S, %%c, %%d, %%nnn', r.ents[0].s === '1/2 ⌀ x\nz 試 ヮ' && r.ents[1].s === '45° ±A', r.ents.map((e) => e.s));
      const e0 = await load('empty.dxf', null);
      const e1 = await load('noents.dxf', dxf([]));
      const e2 = await load('hatch.dxf', dxf([['0', 'HATCH'], ['0', 'HATCH']]));
      check('CR05', 'empty DXF: 図形がありません; hatching only: what it has', e0.msg === 'この図面には図形がありません' && e1.msg === 'この図面には図形がありません' && e2.msg === 'この図面には描ける図形がありません（描いていないもの：ハッチング 2）', [e0.msg, e1.msg, e2.msg]);
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100mm" height="100mm" viewBox="0 0 100 100">'
        + '<defs><g id="sq"><rect x="0" y="0" width="10" height="10"/></g><symbol id="sym" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10"/></symbol></defs>'
        + '<use href="#sq" x="20" y="20"/><use xlink:href="#sym" x="50" y="50" width="10" height="10"/>'
        + '<a href="https://example.com/"><line x1="0" y1="0" x2="5" y2="5"/></a>'
        + '<switch><desc>d</desc><rect x="70" y="0" width="5" height="5"/><text>x</text></switch>'
        + '<image href="data:," x="0" y="0" width="5" height="5"/><g id="loop"><use href="#loop"/></g></svg>';
      r = await load('use.svg', svg);
      const sq = r.ents.find((e) => e.t === 'poly' && e.closed && e.pts.length === 4), ci = r.ents.find((e) => e.t === 'circle');
      check('CR06', 'SVG use/symbol/a/switch drawn, image and the loop said', r.n === 4 && sq && r6(sq.pts[0][0]) === 20 && ci && r6(ci.r) === 5 && r6(ci.c[0]) === 55
        && r.notes.includes('描いていないもの：画像 1') && r.notes.includes('描いていないもの：入れ子が深すぎるか自分を含むブロック・参照 1'), [r.n, r.notes, r.ents.map((e) => e.t)]);
    } else {
      const self = ['0', 'BLOCK', '2', 'S', '10', '0', '20', '0', '0', 'LINE', '10', '0', '20', '0', '11', '1', '21', '0', '0', 'INSERT', '2', 'S', '10', '1', '20', '0', '0', 'INSERT', '2', 'S', '10', '0', '20', '1', '0', 'ENDBLK'];
      const r = await load('self.dxf', dxf([['0', 'HATCH'], ['0', 'MLEADER'], ['0', 'INSERT', '2', 'S']], [self]), 60000);
      check('CR07', 'a block in itself: 600,000 shapes, said (English), in seconds', r.n === 600000 && r.ms < 20000 && r.notes.includes('Too many shapes: only the first 600,000 are drawn')
        && r.notes.includes('Not drawn: hatching 1, leaders 1') && r.notes.includes('Not drawn: 1 block or reference nested too deep or inside itself'), [r.n, r.ms, r.notes]);
    }
    await H.ctx.close();
  }
  check('CR00', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
