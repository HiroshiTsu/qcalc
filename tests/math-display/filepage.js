// (2.1.0 PoC-2, spike/math-display) MathJax 4 on a page loaded from a file:// address, as the app's page is
// (file:///android_asset/index.html; Chromium on the PC loads file:///…/app/assets/index.html the same way: a page of no origin, which
// cannot start a worker from a file).
// Three ways to load MathJax:
//   full: tex-chtml.js (it starts the worker of its speech, the Speech Rule Engine)
//   parts: startup.js loading only input/tex and output/chtml
//   parts+mml: the same and a11y/assistive-mml (a hidden MathML copy for screen readers, as KaTeX's htmlAndMathml; no worker)
// For each: does it draw a long formula in a box 200 px wide, break it into lines, and what does a screen reader get (Chromium's
// accessibility tree, as speech.js reads it).
// Usage: node tests/math-display/filepage.js <the folder app/assets>
const { chromium } = require('playwright');
const path = require('node:path');
const ASSETS = path.resolve(process.argv[2] || 'app/assets');
const TEX = '\\frac{1}{2} + \\sqrt{2} + \\frac{x^{3}}{4} + \\frac{x^{4}}{5} + \\frac{x^{5}}{6} + \\frac{x^{6}}{7} + \\frac{x^{7}}{8}';
const within = (p, ms, what) => Promise.race([p, new Promise((res) => setTimeout(() => res(what), ms))]);

async function spoken(page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Accessibility.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#mjt' });
  const { node } = await cdp.send('DOM.describeNode', { nodeId });
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const top = nodes.find((n) => n.backendDOMNodeId === node.backendNodeId);
  const words = [];
  const walk = (n) => {
    if (!n) return;
    const role = n.role && n.role.value, name = n.name && n.name.value;
    const from = n.name && n.name.sources ? (n.name.sources.find((s) => s.value) || {}).type : '';
    if (!n.ignored && name && (from === 'attribute' || from === 'relatedElement') && role !== 'generic') { words.push(name); return; }
    if (!n.ignored && (role === 'StaticText' || role === 'text') && name) { words.push(name); return; }
    for (const c of n.childIds || []) walk(byId.get(c));
  };
  if (top) for (const c of top.childIds || []) walk(byId.get(c));
  return words.join(' ').replace(/\s+/g, ' ').trim();
}

(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const way of ['full', 'parts', 'parts+mml']) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
    page.on('requestfailed', (r) => errors.push('not loaded: ' + r.url().split('/assets/').pop() + ' (' + ((r.failure() || {}).errorText || '') + ')'));
    await page.goto('file://' + ASSETS + '/index.html');
    await page.waitForTimeout(1000);
    await page.evaluate((way) => {
      const paths = { mathjax: 'mathjax', 'mathjax-newcm': 'mathjax/newcm' };
      window.MathJax = {
        loader: way === 'full' ? { paths } : { load: way === 'parts' ? ['input/tex', 'output/chtml'] : ['input/tex', 'output/chtml', 'a11y/assistive-mml'], paths },
        output: { font: 'mathjax-newcm', displayOverflow: 'linebreak', linebreaks: { inline: true, width: '100%' } },
        options: way === 'full' ? { enableMenu: false } : {},
        startup: { typeset: false }
      };
    }, way);
    await page.addScriptTag({ url: way === 'full' ? 'mathjax/tex-chtml.js' : 'mathjax/startup.js' });
    const started = await within(page.waitForFunction(() => window.MathJax && window.MathJax.startup && window.MathJax.startup.promise, null, { timeout: 15000 })
      .then(() => page.evaluate(() => window.MathJax.startup.promise.then(() => true))), 20000, false);
    const drawn = started ? await page.evaluate(async (tex) => {
      const d = document.createElement('div');
      d.id = 'mjt';
      d.style.width = '200px';
      d.textContent = '\\[' + tex + '\\]';
      document.body.appendChild(d);
      const r = await Promise.race([window.MathJax.typesetPromise([d]).then(() => 'drawn'), new Promise((res) => setTimeout(() => res('not finished in 15 s'), 15000))]).catch((e) => 'error: ' + e.message);
      return { r, wide: d.scrollWidth > d.clientWidth + 1, height: Math.round(d.getBoundingClientRect().height) };
    }, TEX) : { r: 'did not start' };
    await page.waitForTimeout(500);
    const words = drawn.r === 'drawn' ? await spoken(page) : '';
    const ok = way === 'full' ? true : drawn.r === 'drawn' && !drawn.wide;
    if (!ok) bad++;
    console.log(way.padEnd(10) + drawn.r + (drawn.r === 'drawn' ? ', ' + (drawn.wide ? 'wider than the box' : 'fits the box') + ' (' + drawn.height + ' px high)' : '') +
      ' | screen reader: ' + JSON.stringify(words.slice(0, 100)) + (errors.length ? ' | ' + errors.slice(0, 2).join(' / ') : ''));
    await page.close();
  }
  await browser.close();
  console.log(bad ? bad + ' failed' : 'the parts draw on a file:// page');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
