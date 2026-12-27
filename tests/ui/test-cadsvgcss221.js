// QCalc 2.2.1 (fix/svg-nested-221; SV-6 to SV-11 of handoff/reviews/qcalc-impl4-all.md): an SVG drawing placed as a browser places it.
//   SN01 an <svg> inside: its x, y, width, height and viewBox (preserveAspectRatio too)
//   SN02 a <style>: display, visibility, stroke, sizes and transform by class, id, element; its order, weight and !important against style=""
//   SN03 @media print is not for the screen; visibility is handed down, and a child may be visible again
//   SN04 the outer width AND height against the viewBox (the smaller scale; none, slice)
//   SN05 sizes in %, of the viewport they are in
//   SN06 a colour by its name (red), and white, which is not drawn on white; a size of the text handed down from its group
//   SN07 <use> of a <symbol> with no width of its own, and of an <svg>
//   SN09 400 drawings made at random (nested <svg>, <g>, <use>, styles, %): each rectangle where the browser itself puts it (getScreenCTM)
//   SN10 100 mm over 100 units is exactly 1 (a radius of 20 mm is 20, not 19.999999999999996)
//   SN11 what is not drawn is said (refactor/readers-say-221): a <use> of nothing or of a file outside, sizes that cannot be read, elements not
//        known, a path with a mistake; and what a browser hides too says nothing
//   SN12 the words under the drawing, for an SVG, a DXF and an OBJ
//   SN13 600 paths made at random (all the commands, relative too, numbers run together, 1e-1): their length and box as the browser's own
//   SN14 the area and the length of a circle and an ellipse drawn as a path, of a Bézier curve, and of nine straight lines (NG-503)
//   SN08 a control: the same drawing with none of these, as before
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-cadsvgcss221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('SN');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: {} });
    await H.tool('cad'); await sleep(1500);
    const read = (inner, root) => H.page.evaluate(([inner, root]) => {
      const S = window.QCAD._, r = (v) => Math.round(v * 1e4) / 1e4 + 0;
      let d; try { d = S.readSvg('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ' + root + '>' + inner + '</svg>'); } catch (e) { return e.code || String(e); }
      return d.ents.map((e) => { const b = S.bbox([e]); return (e.t === 'text' ? 'text h' + r(e.h) + ' @' + r(e.p[0]) + ',' + r(-e.p[1]) : [r(b[0]), r(-b[3]), r(b[1] - b[0]), r(b[3] - b[2])].join(' ')) + (e.color ? ' ' + e.color : ''); }).join(' | ');
    }, [inner, root]);
    const MM = 'width="100mm" height="100mm" viewBox="0 0 100 100"', R = '<rect width="10" height="10"/>';
    const all = async (id, what, rows) => { const bad = []; for (const [inner, want, root] of rows) { const got = await read(inner, root || MM); if (got !== want) bad.push([inner, got, want]); } C.check(id, what, !bad.length, bad); };
    await all('SN01', 'an <svg> inside: x, y, width, height, viewBox', [
      ['<svg x="20" y="30">' + R + '</svg>', '20 30 10 10'],
      ['<svg x="20" y="30" width="40" height="40" viewBox="0 0 20 20">' + R + '</svg>', '20 30 20 20'],
      ['<svg x="20" y="30" width="40" height="40" viewBox="5 5 20 20">' + R + '</svg>', '10 20 20 20'],
      ['<svg width="40" height="20" viewBox="0 0 10 10">' + R + '</svg>', '10 0 20 20'],
      ['<svg width="40" height="20" viewBox="0 0 10 10" preserveAspectRatio="xMinYMin">' + R + '</svg>', '0 0 20 20'],
      ['<svg width="40" height="20" viewBox="0 0 10 10" preserveAspectRatio="none">' + R + '</svg>', '0 0 40 20'],
      ['<svg width="40" height="20" viewBox="0 0 10 10" preserveAspectRatio="xMidYMax slice">' + R + '</svg>', '0 -20 40 40'],
      ['<svg viewBox="0 0 50 50">' + R + '</svg>', '0 0 20 20'],
      ['<g transform="translate(5 5)"><svg x="1cm">' + R + '</svg></g>', '42.7953 5 10 10'],
      ['<svg width="0" height="10">' + R + '</svg>' + R, '0 0 10 10']]);
    await all('SN02', 'a <style> by class, id and element, its weight against style="" and the attribute', [
      ['<style>.a{display:none}</style><g class="a">' + R + '</g><circle cx="50" cy="50" r="5"/>', '45 45 10 10'],
      ['<style>.a{stroke:#ff0000}</style><rect class="a" width="10" height="10" stroke="#0000ff"/>', '0 0 10 10 #ff0000'],
      ['<style>.a{stroke:#ff0000}</style><rect class="a" width="10" height="10" style="stroke:#0000ff"/>', '0 0 10 10 #0000ff'],
      ['<style>.a{stroke:#ff0000 !important}</style><rect class="a" width="10" height="10" style="stroke:#0000ff"/>', '0 0 10 10 #ff0000'],
      ['<style>#i{stroke:#ff0000}.a{stroke:#00ff00}rect{stroke:#0000ff}</style><rect id="i" class="a" width="10" height="10"/>', '0 0 10 10 #ff0000'],
      ['<style>.a{stroke:#ff0000}.b{stroke:#00ff00}</style><rect class="b a" width="10" height="10"/>', '0 0 10 10 #00ff00'],
      ['<style><![CDATA[ g > .x, line { display: none } ]]></style><g><rect class="x" width="10" height="10"/></g><rect class="x" width="7" height="7"/>', '0 0 7 7'],
      ['<style>.a{transform:translate(20px,30px)}</style><rect class="a" width="10" height="10"/>', '20 30 10 10'],
      ['<style>.a{width:30px;height:20px}</style><rect class="a"/>', '0 0 30 20'],
      ['<defs><style>.t{font-size:20px}</style></defs><text class="t" x="1" y="2">A</text>', 'text h14.4 @1,2']]);
    await all('SN03', '@media print, visibility handed down', [
      ['<style>@media print{rect{display:none}}@media screen{circle{display:none}}</style>' + R + '<circle r="5"/>', '0 0 10 10'],
      ['<g visibility="hidden">' + R + '<rect width="5" height="5" visibility="visible"/></g>', '0 0 5 5'],
      ['<g style="visibility:hidden"><g>' + R + '</g></g><rect width="6" height="6"/>', '0 0 6 6'],
      ['<g display="none"><rect width="5" height="5" display="inline"/></g><rect width="6" height="6"/>', '0 0 6 6']]);
    await all('SN04', 'the outer width and height against the viewBox', [
      [R, '25 0 5 5', 'width="100mm" height="50mm" viewBox="0 0 100 100"'],
      [R, '0 0 10 5', 'width="100mm" height="50mm" viewBox="0 0 100 100" preserveAspectRatio="none"'],
      [R, '0 0 5 5', 'height="50mm" viewBox="0 0 100 100"'],
      [R, '0 0 5 5', 'width="50mm" viewBox="0 0 100 100"'],
      [R, '2.6458 2.6458 2.6458 2.6458', 'width="100%" height="100%" viewBox="-10 -10 100 100"']]);
    await all('SN05', 'sizes in %', [
      ['<rect width="100%" height="50%"/>', '0 0 200 50', 'width="200mm" height="100mm" viewBox="0 0 200 100"'],
      ['<svg x="50%" width="50%" height="100%"><rect x="50%" width="50%" height="50%"/></svg>', '150 0 50 50', 'width="200mm" height="100mm" viewBox="0 0 200 100"'],
      ['<circle cx="50%" cy="50%" r="10%"/>', '40 40 20 20'],
      ['<line x2="100%" y2="100%"/>', '0 0 50 20', 'width="50mm" height="20mm"']]);
    await all('SN06', 'colours by name, the size of a text from its group', [
      ['<rect width="10" height="10" stroke="red"/>', '0 0 10 10 #ff0000'],
      ['<g stroke="Blue"><rect width="10" height="10" stroke="none"/></g>', '0 0 10 10 #0000ff'],
      ['<rect width="10" height="10" stroke="rgb(255, 255, 255)"/>', '0 0 10 10 #ffffff'],
      ['<rect width="10" height="10" stroke="url(#g)"/><rect width="9" height="9" stroke="currentColor"/>', '0 0 10 10 | 0 0 9 9'],
      ['<g font-size="10"><text x="1" y="2">A</text></g>', 'text h7.2 @1,2']]);
    await all('SN07', '<use> of a <symbol> and of an <svg>', [
      ['<symbol id="s" viewBox="0 0 10 10">' + R + '</symbol><use href="#s"/>', '0 0 100 100'],
      ['<symbol id="s" viewBox="0 0 10 10">' + R + '</symbol><use xlink:href="#s" x="10" y="20" width="30" height="30"/>', '10 20 30 30'],
      ['<defs><svg id="s" viewBox="0 0 10 10" width="20" height="20">' + R + '</svg></defs><use href="#s" x="10"/><use href="#s" width="50" height="50"/>', '10 0 20 20 | 0 0 50 50']]);
    await all('SN08', 'a control: as before', [
      [R + '<g transform="translate(10 10) scale(2)"><circle cx="5" cy="5" r="5" stroke="#ff0000"/></g>', '0 0 10 10 | 10 10 20 20 #ff0000'],
      ['<style>/* nothing */</style><defs>' + R + '</defs><text x="3" y="4">B</text>', 'text h11.52 @3,4'],
      ['<rect width="96" height="96"/>', '0 0 25.4 25.4', 'width="100mm" height="100mm"']]);
    const x = await H.page.evaluate(() => {
      let seed = 20261222; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; }, pick = (a) => a[rnd(a.length)];
      const len = () => pick(['10', '25', '40', '60', '10mm', '30px', '50%', '20%']), pos = () => pick(['0', '5', '-7', '12', '5mm', '10%']);
      const par = () => pick(['', '', ' preserveAspectRatio="none"', ' preserveAspectRatio="xMinYMax"', ' preserveAspectRatio="xMaxYMin slice"', ' preserveAspectRatio="xMidYMid slice"']), box = () => pick(['', ' viewBox="0 0 20 20"', ' viewBox="5 -5 40 20"', ' viewBox="0,0,10,30"']);
      const look = () => pick(['', '', '', ' class="a"', ' class="b"', ' class="a b"', ' id="i' + rnd(3) + '"', ' display="none"', ' visibility="hidden"', ' visibility="visible"', ' style="display:inline"', ' style="visibility:visible"']);
      const tr = () => pick(['', '', ' transform="translate(5,-3)"', ' transform="scale(2 .5)"', ' transform="rotate(90)"', ' transform="matrix(1 0 0 -1 4 6)"']);
      const node = (d, link) => { const k = d > 3 ? 0 : rnd(6);
        if (k < 2) return '<rect x="' + pos() + '" y="' + pos() + '" width="' + len() + '" height="' + len() + '"' + look() + tr() + '/>';
        const a = k > 3 && !link, inner = node(d + 1, link || a) + (rnd(2) ? node(d + 1, link || a) : ''); // (no link in a link: a browser does not draw it)
        if (k === 2) return '<g' + look() + tr() + '>' + inner + '</g>';
        if (k === 3) return '<svg' + pick(['', ' x="' + pos() + '"']) + pick(['', ' y="' + pos() + '"']) + pick(['', ' width="' + len() + '"']) + pick(['', ' height="' + len() + '"']) + box() + par() + look() + '>' + inner + '</svg>';
        return a ? '<a' + look() + '>' + inner + '</a>' : '<g>' + inner + '</g>'; };
      const RULE = ['.a{display:none}', '.b{visibility:hidden}', 'rect.a{display:inline}', '#i1{display:none}', '#i2{visibility:visible !important}', 'g rect{width:15px}', '@media print{rect{display:none}}', 'svg>.b{transform:translate(3px,4px)}', '.a,.b{height:12px}', '.a.b{x:9px}', 'g>*:first-child{visibility:visible}'];
      const f = (v) => v.map((t) => (Math.round(t * 100) / 100 + 0).toFixed(1)).join(' '), bad = []; let shapes = 0, n = 0;
      const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:0;top:0;all:initial'; document.body.append(host); const sh = host.attachShadow({ mode: 'open' }); // (the styles of the page do not reach the drawing)
      for (let q = 0; q < 400; q++) {
        const text = '<svg xmlns="http://www.w3.org/2000/svg" width="' + pick(['200', '300', '50mm']) + '" height="' + pick(['200', '100', '40mm']) + '"' + box() + par() + '><style>' + RULE.filter(() => !rnd(3)).join('') + '</style>' + node(0) + node(0) + node(0) + '</svg>';
        sh.replaceChildren(document.importNode(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement, true));
        const root = sh.querySelector('svg'), o = root.getBoundingClientRect(), want = [];
        for (const e of Array.from(root.querySelectorAll('rect'))) {
          const cs = getComputedStyle(e), M = e.getScreenCTM();
          let shown = cs.visibility === 'visible', b = null;
          for (let p = e; p && p !== sh; p = p.parentNode) if (getComputedStyle(p).display === 'none') shown = false;
          if (!shown || !M) continue;
          b = e.getBBox(); if (!(b.width > 0 && b.height > 0)) continue;
          const P = [[b.x, b.y], [b.x + b.width, b.y], [b.x + b.width, b.y + b.height], [b.x, b.y + b.height]].map(([x, y]) => [M.a * x + M.c * y + M.e - o.left, M.b * x + M.d * y + M.f - o.top]);
          const X = P.map((p) => p[0]), Y = P.map((p) => p[1]); want.push([Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]);
        }
        let got = [];
        try { got = window.QCAD._.readSvg(text).ents.map((e) => { const b = window.QCAD._.bbox([e]), k = 96 / 25.4; return [b[0] * k, -b[3] * k, b[1] * k, -b[2] * k]; }); } catch (x) { if (x.code !== 'no-shapes') got = [[NaN]]; }
        shapes += want.length; n++;
        if (got.length !== want.length || got.some((g, i) => g.some((v, j) => !(Math.abs(v - want[i][j]) < 0.02 * Math.max(1, Math.abs(v) / 100))))) bad.push([text, got.map(f), want.map(f)]);
      }
      host.remove();
      return { n, shapes, bad: bad.length, first: bad.sort((a, b) => a[0].length - b[0].length).slice(0, 2) };
    });
    C.check('SN09', 'random drawings: each rectangle where the browser puts it (' + x.n + ' drawings, ' + x.shapes + ' rectangles)', x.n === 400 && x.shapes > 400 && !x.bad, x);
    const ex = await H.page.evaluate(() => ['100mm', '50mm', '1in', '210mm'].map((w) => window.QCAD._.readSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + w + '" viewBox="0 0 100 100"><circle cx="50" cy="50" r="20"/></svg>').ents[0].r));
    C.check('SN10', 'the size exact: 100 mm over 100 units is 1', ex.join() === '20,10,5.08,42', ex);
    const say = await H.page.evaluate(([R]) => ['<use href="#gone"/>', '<use href="parts.svg#a"/>', '<rect width="calc(5px + 5%)" height="5"/>', '<circle r="5vw"/>', '<line x2="5 6"/>', '<flowRoot/>', '<path d="M0 0L5 5 X 3 L9 9"/>', '<path d="M0 0L5 5L7"/>', '<polygon points="0,0 5,5 5"/>', '<svg width="calc(1px)">' + R + '</svg>',
      '<rect width="0" height="5"/><circle r="0"/><path d=""/><path d="none"/><path d="M5 5"/><polyline points=""/><text/>', '<animate/><set/><linearGradient/>', '<sodipodi:namedview xmlns:sodipodi="s"/>', '<text x="1 2 3" y="4">abc</text>', '<rect width="2em" height="1"/>', '<path d="m1,1 2,2a5 5 0 0110 0zM9 9h-1e-1"/>'].map((x) => {
      const N = window.QCAD._.readSvg('<svg xmlns="http://www.w3.org/2000/svg">' + R + x + '</svg>').notes; return [Object.keys(N.miss).join() && 'miss ' + Object.keys(N.miss).join(), N.bad && 'bad ' + N.bad, Object.keys(N.skip).join() && 'skip ' + Object.keys(N.skip).join()].filter(Boolean).join('; '); }), [R]);
    C.check('SN11', 'what is not drawn is said, what a browser hides too is not', say.join('|') === 'miss gone|miss parts.svg#a|bad 1|bad 1|bad 1|skip flowRoot|bad 1|bad 1|bad 1|bad 1||||||', say);
    const under = async (name, text) => { await H.page.evaluate(([n, t]) => window.QCAD.load(n, new TextEncoder().encode(t)), [name, text]); await sleep(1500); return H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cad-note')).map((x) => x.textContent).join(' / ')); };
    const w = [await under('a.svg', '<svg xmlns="http://www.w3.org/2000/svg">' + R + '<use href="#gone"/><circle r="5vw"/></svg>'),
      await under('a.dxf', '0 SECTION 2 ENTITIES 0 LINE 10 0 20 0 11 5 21 5 0 INSERT 2 Nut 10 0 20 0 0 INSERT 2 Nut 10 1 20 0'.split(' ').join('\n')),
      await under('a.obj', 'v 0 0 0\nv 1 0 0\nv 1 1 0\nf 1 2 3\nf 1 2\nl 1 2\nl 2 3\n')];
    C.check('SN12', 'the words under the drawing', w.join(' // ') === 'Not drawn: 1 reference to a part that is not in the file (gone) / Not drawn, in whole or in part: 1 shape with no size or with a value that cannot be read // Not drawn: 2 references to parts that are not in the file (Nut) / The file ends early: what came after is missing // Not drawn: lines 2 / Not drawn, in whole or in part: 1 shape with no size or with a value that cannot be read', w);
    const pa = await H.page.evaluate(() => {
      let seed = 1222; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
      const num = () => { const v = (rnd(400) - 200) / 10; return [String(v), String(v), v.toExponential(), (v * 1000) + 'e-3', '.5', '-.5', '1E1'][rnd(7)]; }, r = () => String(1 + rnd(20)), flag = () => rnd(2);
      const args = (k) => ({ M: () => num() + ',' + num(), L: () => num() + ' ' + num(), H: num, V: num, C: () => [num(), num(), num(), num(), num(), num()].join(' '), S: () => [num(), num(), num(), num()].join(','), Q: () => [num(), num(), num(), num()].join(' '), T: () => num() + ' ' + num(), A: () => r() + ' ' + r() + ' ' + rnd(360) + ' ' + (rnd(2) ? flag() + '' + flag() + num() : flag() + ',' + flag() + ' ' + num()) + ' ' + num(), Z: () => '' })[k]();
      const tight = (t) => (rnd(2) ? t.replace(/[ ,]+(?=-)/g, '') : t), bad = []; let n = 0;
      for (let q = 0; q < 600; q++) {
        let d = 'M' + num() + ' ' + num();
        for (let k = 1 + rnd(7); k > 0; k--) { const c = 'MLHVCSQTAZLC'[rnd(12)], a = c === 'Z' ? '' : tight(args(c) + (rnd(3) || c === 'M' ? '' : ' ' + args(c))); d += (rnd(2) ? c : c.toLowerCase()) + a; }
        const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d);
        const S = window.QCAD._.pathPts(d), L = e.getTotalLength(); let l = 0; n++;
        for (const s of S) { for (let i = 1; i < s.pts.length; i++) l += Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]); if (s.closed) { const a = s.pts[0], b = s.pts[s.pts.length - 1]; l += Math.hypot(a[0] - b[0], a[1] - b[1]); } }
        // (the curves are drawn as short lines: a little shorter, never longer)
        if (!(l <= L * 1.0005 + 0.01 && l >= L * 0.985 - 0.05)) bad.push([d, l, L]);
      }
      return { n, bad: bad.length, first: bad.sort((a, b) => a[0].length - b[0].length).slice(0, 3) };
    });
    C.check('SN13', 'random paths: as long as the browser says (' + pa.n + ')', pa.n === 600 && !pa.bad, pa);
    // (NG-503: a curve is measured as a curve, not as its short lines; the browser gives the length of its own)
    const cu = await H.page.evaluate(() => {
      const R = [], one = (body, d, area) => {
        const D = window.QCAD._.readSvg('<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="100mm" viewBox="0 0 100 100">' + body + '</svg>'), m = window.QCAD._.shapeMeasure(D.ents[0]), k = D.svgScale || 1;
        const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); R.push([body.slice(0, 40), m.area, area, m.per, e.getTotalLength(), k, m.sig]);
      };
      const ring = 'M45 50a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z'; one('<path d="' + ring + '"/>', ring, Math.PI * 25);
      const oval = 'M42 50a8 3 0 1 0 16 0a8 3 0 1 0 -16 0z'; one('<path d="' + oval + '"/>', oval, Math.PI * 24); one('<g transform="translate(50 50) scale(8 3)"><circle r="1"/></g>', oval, Math.PI * 24);
      const drop = 'M10 10C40 10 40 40 10 40Z'; one('<path d="' + drop + '"/>', drop, 540);
      const nine = 'M0 0L10 0L20 0L20 10L20 20L10 20L5 20L0 20L0 10Z'; one('<path d="' + nine + '"/>', nine, 400);
      return R;
    });
    C.check('SN14', 'the area and the length of curves', cu.every((r) => Math.abs(r[1] - r[2]) < 5e-6 * r[2] && Math.abs(r[3] - r[4]) < 1e-3 * r[4]) && cu[0][6][0] === 6, cu);
  } catch (e) { C.check('SN..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
