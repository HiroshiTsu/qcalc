// (2.1.0 PoC-2, spike/math-display) What a screen reader is given for a formula, drawn with KaTeX (as now) and with MathJax 4 (with
// its speech: the semantic enrichment and the Speech Rule Engine). It reads Chromium's own accessibility tree (the tree that Android's
// WebView gives TalkBack), through the DevTools protocol, and writes the words in the order a screen reader would read them: a node
// named by the page (aria-label) is read by its name and its children are not; otherwise its text, then its children.
// Usage: node tests/math-display/speech.js <url of the test server> [locale of the speech, en] [out.json]
const { chromium } = require('playwright');
const fs = require('node:fs');
const BASE = process.argv[2];
const LOCALE = process.argv[3] || 'en';
const FORMULAS = [
  ['fraction', '\\frac{1}{2}'],
  ['square', 'x^{2}'],
  ['root', '\\sqrt{2}'],
  ['cube root', '\\sqrt[3]{8}'],
  ['sine', '\\sin\\left(\\frac{\\pi}{6}\\right)'],
  ['inverse sine', '\\sin^{-1}\\left(x\\right)'],
  ['integral', '\\int_{0}^{1} x^{2} \\, dx'],
  ['sum', '\\sum_{k=1}^{n} k^{2}'],
  ['limit', '\\lim_{x \\to 0} \\frac{\\sin x}{x}'],
  ['matrix', '\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}'],
  ['negative power', '2 \\times 10^{-3}'],
  ['nested fraction', '\\frac{1}{1 + \\frac{1}{x}}']
];

async function read(page, cdp, sel) {
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
  const { node } = await cdp.send('DOM.describeNode', { nodeId });
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const top = nodes.find((n) => n.backendDOMNodeId === node.backendNodeId);
  if (!top) return { words: '', roles: [] };
  const words = [];
  const roles = new Set();
  const walk = (n) => {
    if (!n) return;
    const role = n.role && n.role.value;
    const name = n.name && n.name.value;
    const from = n.name && n.name.sources ? (n.name.sources.find((s) => s.value) || {}).type : '';
    if (!n.ignored) roles.add(role);
    if (!n.ignored && name && (from === 'attribute' || from === 'relatedElement') && role !== 'generic') { words.push(name); return; }
    if (!n.ignored && (role === 'StaticText' || role === 'text') && name) { words.push(name); return; }
    for (const c of n.childIds || []) walk(byId.get(c));
  };
  for (const c of top.childIds || []) walk(byId.get(c));
  return { words: words.join(' ').replace(/\s+/g, ' ').trim(), roles: Array.from(roles).filter(Boolean) };
}

(async () => {
  const browser = await chromium.launch();
  const out = { locale: LOCALE, ways: {} };
  for (const way of ['katex', 'mathjax-speech']) {
    const page = await browser.newPage({ viewport: { width: 393, height: 873 } });
    await page.goto(BASE + '?pro=all');
    await page.waitForFunction(() => window.katex, null, { timeout: 60000 });
    if (way === 'mathjax-speech') {
      await page.evaluate((loc) => {
        window.MathJax = {
          loader: { paths: { mathjax: 'mathjax', 'mathjax-newcm': 'mathjax/newcm' } },
          output: { font: 'mathjax-newcm' },
          options: { enableMenu: false, sre: { locale: loc } },
          startup: { typeset: false }
        };
      }, LOCALE);
      await page.addScriptTag({ url: 'mathjax/tex-chtml.js' });
      await page.waitForFunction(() => window.MathJax && window.MathJax.startup && window.MathJax.startup.promise, null, { timeout: 60000 });
      await page.evaluate(() => window.MathJax.startup.promise);
    }
    await page.evaluate(async ({ way, list }) => {
      document.body.innerHTML = '';
      for (let i = 0; i < list.length; i++) {
        const d = document.createElement('div');
        d.id = 'f' + i;
        d.style.cssText = 'width:360px;margin:8px';
        document.body.appendChild(d);
        if (way === 'katex') window.katex.render('\\displaystyle ' + list[i][1], d, { throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
        else d.textContent = '\\[' + list[i][1] + '\\]';
      }
      if (way !== 'katex') await window.MathJax.typesetPromise([document.body]);
    }, { way, list: FORMULAS });
    if (way !== 'katex') await page.waitForTimeout(4000); // the speech is made in a worker, after the drawing
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Accessibility.enable');
    const rows = [];
    for (let i = 0; i < FORMULAS.length; i++) {
      const r = await read(page, cdp, '#f' + i);
      rows.push({ name: FORMULAS[i][0], tex: FORMULAS[i][1], words: r.words, roles: r.roles });
    }
    out.ways[way] = rows;
    await page.close();
  }
  await browser.close();
  for (let i = 0; i < FORMULAS.length; i++) {
    console.log(FORMULAS[i][0] + '  ' + FORMULAS[i][1]);
    for (const way of Object.keys(out.ways)) console.log('  ' + way.padEnd(15) + JSON.stringify(out.ways[way][i].words));
  }
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
