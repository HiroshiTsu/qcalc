// QCalc 2.2.0 (fix/tool-texts): texts of the tools that had no translation in any of the 8 languages, as no check saw them (the IDs of
// D-060【１】 made them seen: core/tools/ratchet.mjs, kind "tools"). Shown in German and Korean, as the files say.
//   TT01 the trace of the pseudo-language (it-trace.js, err): an index outside the array, a variable not declared, a division by 0 —
//        in German "Zeile 2: Der Index 5 liegt außerhalb von 1 bis 2" …; in Korean "2행: 첨자 5이(가) 1~2의 범위 밖입니다"
//   TT02 the reading of a regular expression (it.js, the look chosen by a condition): a(?=b), a(?!b), (?<=a)b, (?<!a)b in German
//        ("wo „b“ folgt (nichts gelesen)" …), the four different, none in English
//   TT03 CAD (cad.js, the table of names): a DXF with 3 hatchings and a leader: "Nicht gezeichnet: Schraffuren 3, Hinweislinien 1"
//   TT--  no page errors
// Usage: node test-tooltexts220.js <url>
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs'), path = require('path');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const ASSETS = process.env.DEV_ASSETS || path.join(__dirname, '../../app/assets');
const C = counter(), check = C.check;
// a language's text of an ID (the tools' file, then the page's), as the page reads it
function texts(lang) {
  const w = {};
  Function('window', fs.readFileSync(path.join(ASSETS, 'i18n-' + lang + '.js'), 'utf8'))(w);
  Function('window', fs.readFileSync(path.join(ASSETS, 'i18n-' + lang + '-tools.js'), 'utf8'))(w);
  return Object.assign({}, w.QCALC_I18N[lang]().texts, w.QCALC_I18N_TOOLS[lang]());
}
const dxf = (ents) => ['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES'].concat(...ents, ['0', 'ENDSEC', '0', 'EOF']).join('\n') + '\n';
(async () => {
  const browser = await chromium.launch();
  const DE = texts('de');
  // TT01
  const trace = {};
  for (const lang of ['de', 'ko']) {
    const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang });
    await H.openTool('algo');
    await H.mode('trace');
    const out = [];
    for (const [src, call] of [['○整数型: h(整数型の配列: a)\n  return a[5]', 'h({1, 2})'], ['○整数型: g()\n  return y + 1', 'g()'], ['○整数型: d(整数型: n)\n  return n ÷ 0', 'd(4)']]) {
      const r = await H.set({ src, call });
      out.push((r.ans || '') + ' ' + (r.err || ''));
    }
    trace[lang] = out;
    await H.ctx.close();
  }
  check('TT01', 'the trace in German and Korean: "' + trace.de[0].trim() + '" / "' + trace.ko[0].trim() + '"',
    /Zeile 2: Der Index 5 liegt außerhalb von 1 bis 2/.test(trace.de[0]) && /Zeile 2: y ist nicht deklariert/.test(trace.de[1]) && /Zeile 2: eine Division durch 0/.test(trace.de[2]) &&
    /2행: 첨자 5이\(가\) 1~2의 범위 밖입니다/.test(trace.ko[0]) && /2행: y이\(가\) 선언되지 않았습니다/.test(trace.ko[1]) && /2행: 0으로 나누고 있습니다/.test(trace.ko[2]) &&
    !/Line \d/.test(trace.de.join(' ') + trace.ko.join(' ')), trace);
  // TT02
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'de' });
  await H.page.evaluate(() => window.QalcLearn.it('regex'));
  await H.page.waitForSelector('.panel.open textarea');
  await sleep(700);
  const reads = await H.page.evaluate(() => { const R = window.QIT._.conv; return ['a(?=b)', 'a(?!b)', '(?<=a)b', '(?<!a)b'].map((e) => { const t = R.rxParse(e); return window.QIT._.rxb.meanOf(t, [t]); }); });
  const four = ['t.only-where-comes-next.668eac', 't.only-where-does-not-come.10b26c', 't.only-where-is-just-before.1ec9af', 't.only-where-is-not-just.ce6e2c'] // ((2.6.0) the words of the screen "Build", one place for both);
  check('TT02', 'the reading of a look-around in German: "' + reads[0] + '"', reads.every((r, i) => !!DE[four[i]] && r.indexOf(DE[four[i]].split('{0}')[0]) >= 0 && r.indexOf(DE[four[i]].split('{0}')[1]) >= 0) &&
    new Set(reads).size === 4 && !reads.some((r) => /only where|comes next|just before/.test(r)), reads);
  // TT03
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await sleep(300);
  await H.page.evaluate(() => window.QalcCad.open());
  await sleep(700);
  const text = dxf([['0', 'LINE', '10', '0', '20', '0', '11', '10', '21', '0'], ['0', 'HATCH'], ['0', 'HATCH'], ['0', 'HATCH'], ['0', 'LEADER']]);
  await H.page.evaluate((t) => { window.__ld = window.QalcCad.load('skip.dxf', new TextEncoder().encode(t)); }, text);
  await H.page.waitForFunction(() => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.name === 'skip.dxf'); }, null, { timeout: 30000 });
  await sleep(500);
  const notes = await H.page.evaluate(() => Array.from(document.querySelector('.panel.open').querySelectorAll('.cad-note')).map((n) => n.textContent));
  const want = DE['t.not-drawn.6be74f'].replace('{0}', (DE['t.hatching.c4cdcc'] || 'hatching') + ' 3' + (DE['t.x.d3bc9a'] || ', ') + (DE['t.leaders.54bdf5'] || 'leaders') + ' 1');
  check('TT03', 'CAD in German: "' + want + '"', want === 'Nicht gezeichnet: Schraffuren 3, Hinweislinien 1' && notes.includes(want), notes);
  await H.ctx.close();
  check('TT--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
