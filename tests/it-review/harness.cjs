// QCalc 2.1.0 (fix/it-graph, fix/it-num; the reviews of ChatGPT of 12-13, R3-05 … I-06): the tools of IT in Chromium without the app.
// A blank page gets the product's files as they are (it.js, it-num.js and the texts of a language: i18n-xx.js, i18n-xx-tools.js) and
// opens a tool by the public way, window.QIT.open(id, arg, api), with a stand-in for the helpers that app.js gives (itApi): real DOM
// elements, the texts of the language (each text not found in its files is counted), the number format with the decimal point or the
// decimal comma, and no engine (each request answers "not worked out": the exact value of a tool is then "—"). Nothing of the product is
// replaced or cut out: what is read is what the tool shows (its elements and their texts), so the same tests run on a checkout from
// before the fixes (QCALC_ASSETS) and show the failures.
// Used by graph.cjs and num.cjs.
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');

const ASSETS = path.resolve(process.env.QCALC_ASSETS || path.join(__dirname, '..', '..', 'app', 'assets'));
const read = (f) => fs.readFileSync(path.join(ASSETS, f), 'utf8');

// the stand-in for app.js itApi, made in the page (lang: en, ja, de …; comma: the decimal comma)
function pageSetup(lang, comma) {
  const JA = lang === 'ja';
  let TEXTS = {};
  if (!JA && lang !== 'en') {
    const f = window.QCALC_I18N && window.QCALC_I18N[lang], g = window.QCALC_I18N_TOOLS && window.QCALC_I18N_TOOLS[lang];
    TEXTS = Object.assign({}, (f && f().texts) || {}, (g && g()) || {});
  }
  const missing = new Set();
  // ((2.2.0, D-060【１】) as tr and trf of app.js: the ID of the sentence first, then its English and Japanese; an ID null (an English made
  // at run time) has no translation to look up)
  const tr = (id, en, ja) => {
    if (JA) return ja;
    const has = id !== null && id !== undefined && Object.prototype.hasOwnProperty.call(TEXTS, id);
    if (lang !== 'en' && id !== null && id !== undefined && !has) missing.add(en);
    return has ? TEXTS[id] : en;
  };
  const trf = (id, en, ja, ...parts) => tr(id, en, ja).replace(/\{(\d)\}/g, (all, i) => (Number(i) < parts.length ? String(parts[i]) : all));
  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    if (attrs) for (const k of Object.keys(attrs)) {
      const v = attrs[k];
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children) if (c !== null && c !== undefined) e.append(c);
    return e;
  }
  const tapButton = (attrs, run) => { const b = el('button', attrs); b.addEventListener('click', () => run()); return b; };
  const store = new Map(), panels = {}, calls = [];
  const panel = (id, title, build) => {
    let p = panels[id];
    if (!p) { const body = el('div', { class: 'panel-body' }); p = { node: el('section', { class: 'panel open', 'data-id': id }, body), body, bar: el('div') }; document.body.append(p.node); panels[id] = p; build(p); }
    return p;
  };
  // the number format of the page (simplified from app.js: the decimal comma between digits, ";" between arguments)
  const toInternal = (t) => (comma && t ? String(t).replace(/(\d),(?=\d)/g, '$1.').replace(/(^|[^\d]),(?=\d)/g, '$1.').replace(/;/g, ',') : t);
  const toDisplay = (t) => (comma && t ? String(t).replace(/,/g, ';').replace(/(\d)\.(?=\d)/g, '$1,') : t);
  const api = {
    el, $: (s) => document.querySelector(s), tr, trf, JA, LANG: lang, S: {}, store: { onFormat: () => { }, get: (k, d) => (store.has(k) ? store.get(k) : d), set: (k, v) => store.set(k, v), kept: (k, d) => (store.has(k) ? store.get(k) : d), persist: (k, v) => store.set(k, v) },
    toast: () => { }, copyText: (t) => calls.push(['copy', t]), tapButton, panel, closePanel: () => calls.push(['close']), sheet: async () => null,
    Bridge: { send: async () => ({ ok: false }) }, debounce: (fn) => (...a) => fn(...a), answersOf: (nodes, work) => () => { work(); }, vibrate: () => { }, clip: (t) => t,
    NF: () => ({ dec: comma ? ',' : '.', group: comma ? '.' : ',' }), commaMode: () => comma,
    decSign: (t) => (comma ? String(t).replace(/(\d)\.(?=\d)/g, '$1,') : String(t)), toInternal, toDisplay, normalizeExpr: toInternal, groupText: (t) => t,
    displayText: (t) => t, resultText: (t) => t, setExpr: (t) => calls.push(['setExpr', t]), focusExpr: () => calls.push(['focus']), commit: () => { },
    openProgKeys: () => { }, proGate: () => true, hasPro: () => true, openManual: () => { }, settingsChanged: () => { }, engineOpts: () => ({}),
    keepLine: (x) => calls.push(['keep', x]), saveTableCsv: (x) => calls.push(['csv', x]), proMark: () => '', toMemo: () => { }, toMemoTable: () => { },
    measured: () => { }, sym: () => 'math', toShapes: () => { }
  };
  window.T_ = { api, missing, calls, panels, lang, comma };
}

// a browser with one page for each language and number format asked: run(lang, comma, fn, ...args) runs fn(T_, ...args) in that page
async function start() {
  const browser = await chromium.launch();
  const pages = new Map();
  const files = ['qalc-core.js', 'qc-num.js', 'qc-one.js', 'it.js', 'it-num.js']; // (the reader of the expressions: S4)
  async function get(lang, comma) {
    const key = lang + (comma ? ',' : '.');
    if (pages.has(key)) return pages.get(key);
    const page = await browser.newPage({ viewport: { width: 412, height: 892 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.setContent('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body></body></html>');
    if (lang !== 'en' && lang !== 'ja') { await page.addScriptTag({ content: read('i18n-' + lang + '.js') }); await page.addScriptTag({ content: read('i18n-' + lang + '-tools.js') }); }
    for (const f of files) await page.addScriptTag({ content: read(f) });
    await page.evaluate(`(${pageSetup.toString()})(${JSON.stringify(lang)}, ${!!comma})`);
    const o = { page, errors };
    pages.set(key, o);
    return o;
  }
  // (helpers: functions of the test given to every run by their names, use(f, …))
  const helpers = [];
  return {
    browser,
    use(...fns) { for (const f of fns) helpers.push('const ' + f.name + ' = (' + f.toString() + ');'); },
    async run(lang, comma, fn, ...args) { const o = await get(lang, comma); return o.page.evaluate(`(() => { ${helpers.join('\n')}\n return (${fn.toString()})(window.T_, ...${JSON.stringify(args)}); })()`); },
    async errors() { const all = []; for (const [k, o] of pages) for (const e of o.errors) all.push(k + ': ' + e); return all; },
    async missing() { const out = {}; for (const [k, o] of pages) out[k] = await o.page.evaluate(() => Array.from(window.T_.missing)); return out; },
    close: () => browser.close()
  };
}
// results: PASS / FAIL lines, as the other tests (tests/ui)
function counter() {
  let passed = 0, failed = 0;
  const check = (id, name, ok, detail) => {
    if (ok) passed++; else failed++;
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, ok ? 300 : 1500) : ''));
  };
  return { check, done: () => { console.log('\n' + passed + ' passed, ' + failed + ' failed'); process.exitCode = failed ? 1 : 0; return failed; } };
}
module.exports = { start, counter, ASSETS };
