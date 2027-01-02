// A page of QCalc in a Node vm (refactor/pilot-price-split, 12-15): the scripts of index.html (page-scripts.cjs) run with a fake DOM, a fake
// native side (no engine: a request to it throws) and a fixed clock, app.js with its boot() replaced by a hook that the test gives
// (the functions it wants on window.qa). Moved from tests/refactor/price-split.cjs, so that its tests and price-split-sizes.cjs share it.
'use strict';
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { vmScripts } = require('./page-scripts.cjs');
const FIXED = Date.UTC(2026, 11, 15, 3, 0, 0);
// ((12-15, CI run 49472409877) a fixed time zone too: the history and its CSV write the local time, and the answers were recorded in
// Japan's time (12:00 for FIXED); on a runner in UTC the same page wrote 03:00. The zone of this process is set here, so that the test
// gives the same answers on every computer, whatever its TZ (Node applies a change of process.env.TZ at once, to Date and Intl in every
// context), and checked: when it cannot be fixed the test stops, instead of comparing the times of another zone.
const ZONE = 'Asia/Tokyo';
function fixZone() {
  process.env.TZ = ZONE;
  const off = new Date(FIXED).getTimezoneOffset(), z = new Intl.DateTimeFormat().resolvedOptions().timeZone;
  assert(off === -540 && z === ZONE, 'page-vm: the time zone could not be fixed to ' + ZONE + ' (offset ' + off + ', Intl ' + z + ')');
}
fixZone();

// ((2.2.0, QRF-38/39) more: other keys of the storage at the start ({ 'qalc.touched': {} }), written as the page writes them (JSON)
function pageVm(root, locale, numfmt, lang, history, hook, more) {
  fixZone(); // (again: something run in between may have changed TZ)
  const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
  const values = new Map(Object.entries({ lang, news: '9.99', moved112: true, defaults115: true, settings: { natural: false, auto_rates: false, angle: 'rad', numfmt }, history: history || [] }).map(([k, v]) => ['qalc.' + k, JSON.stringify(v)]));
  for (const [k, v] of Object.entries(more || {})) values.set(k, JSON.stringify(v));
  const none = () => {};
  const nodes = new Map();
  const fake = () => ({ parentNode: { append: none, insertBefore: none }, style: { setProperty: none, removeProperty: none }, classList: { add: none, remove: none, toggle: none, contains: () => false }, dataset: {}, value: '', textContent: '', children: [], listeners: {}, addEventListener(k, f) { (this.listeners[k] = this.listeners[k] || []).push(f); }, removeEventListener: none, insertBefore: none, prepend: none, replaceChildren: none, after: none, before: none, append: none, remove: none, appendChild: none, insertRow: () => fake(), insertCell: () => fake(), setAttribute: none, removeAttribute: none, getAttribute: () => null, querySelector: () => null, querySelectorAll: () => [], getBoundingClientRect: () => ({ width: 400, height: 40 }), setSelectionRange: none, focus: none, blur: none, closest: (s) => (s === '.entry' ? find('.entry') : null) }); // (the section of the field: its keys are heard there, fix/entry-low-230)
  const find = (k) => { if (!nodes.has(k)) nodes.set(k, fake()); return nodes.get(k); };
  const s = { MutationObserver: class { observe() {} }, console: Object.assign({}, console, { log: none, info: none, debug: none }), URL, URLSearchParams, Intl, TextEncoder, TextDecoder, Blob, performance,
    location: { search: '', reload: none }, navigator: { language: lang, languages: [lang] }, setTimeout: none, clearTimeout: none, setInterval: none, clearInterval: none, requestAnimationFrame: none, cancelAnimationFrame: none,
    matchMedia: () => ({ matches: false, addEventListener: none, addListener: none }), addEventListener: none, removeEventListener: none, getComputedStyle: () => ({ getPropertyValue: () => '' }),
    innerWidth: 412, innerHeight: 892, devicePixelRatio: 1,
    localStorage: { get length() { return values.size; }, key: (i) => [...values.keys()][i], getItem: (k) => (values.has(k) ? values.get(k) : null), removeItem: (k) => values.delete(k), setItem: (k, v) => values.set(k, v) },
    Event: class { constructor(type) { this.type = type; } }, // (an event the page sends to itself: qc-width, 2.2.1 UI-02)
    document: { body: fake(), head: fake(), documentElement: fake(), createElement: fake, createTextNode: fake, createDocumentFragment: fake, addEventListener: none, dispatchEvent: () => true, querySelector: find, querySelectorAll: () => [], getElementById: (k) => find('#' + k) } };
  s.window = s;
  s.QalcNative = { deviceLocale: () => locale, appInfo: () => JSON.stringify({ version: '2.1.0', fontScale: 1 }), startLang: () => lang, autoRatesAllowed: () => false, giacPresent: () => true,
    send(t) { throw Error('Unexpected native request: ' + String(t).slice(0, 120)); } };
  const ctx = vm.createContext(s);
  // a fixed clock: the times written in the history and its CSV are the same at every run
  vm.runInContext('(function () { var R = Date; var F = ' + FIXED + '; function D() { var a = Array.prototype.slice.call(arguments); if (!(this instanceof D)) return R(); return a.length ? new (Function.prototype.bind.apply(R, [null].concat(a)))() : new R(F); } D.prototype = R.prototype; D.now = function () { return F; }; D.UTC = R.UTC; D.parse = R.parse; globalThis.Date = D; })();', ctx);
  const run = (f, code) => vm.runInContext(code === undefined ? read(f) : code, ctx, { filename: f });
  if (!['ja', 'en'].includes(lang)) run('i18n-' + lang + '.js');
  if (fs.existsSync(path.join(root, 'words-' + lang + '.js'))) run('words-' + lang + '.js'); // (2.3.1, D-195: there already, or the page waits for it, and nothing here loads a script)
  if (fs.existsSync(path.join(root, 'catalog-' + lang + '.js'))) run('catalog-' + lang + '.js'); // ((2.6.0) the same: loadCatalog waited for it for ever, and the notes of an expression with it)
  const scripts = vmScripts(root);
  for (const f of scripts.slice(0, -1)) run(f);
  if (fs.existsSync(path.join(root, 'cas.js')) && !scripts.includes('cas.js')) run('cas.js');
  const js = read('app.js');
  assert(js.includes('\n  boot();'), 'app.js: boot() not found');
  run('app.js', js.replace('\n  boot();', () => '\n  {\n  ' + hook + '\n  }')); // (in a block: the line may stand under an else (2.3.2, item 46), where a hook that begins with let is no statement)
  if (s.qa) for (const [k, f] of Object.entries(s.qa)) if (typeof f === 'function' && /^(?:normalize|format|engineForm)/.test(k)) s.qa[k] = watched(k, f);
  return s.qa;
}

// (LV-1, 2.3.1) The readers of the page refuse a text; they never fall over. "factorial of 5" was a TypeError in formatProblem, and the tests that catch what they ask counted it as refused:
// a fault of the program in a reader is said, and the run does not end with 0 whatever the test makes of it
const FAULT = /^(?:Type|Reference|Syntax|Range)Error$/; let faults = 0;
function watched(name, f) {
  return Object.assign(function (...a) {
    try { return f.apply(this, a); } catch (e) {
      if (e && FAULT.test(e.name)) { if (!faults++) process.on('exit', () => { console.error('PROGRAM FAULTS  ' + faults); process.exitCode = process.exitCode || 1; }); if (faults <= 20) console.error('PROGRAM FAULT  ' + name + '(' + JSON.stringify(String(a[0]).slice(0, 80)) + ')  ' + String(e.stack).split('\n').slice(0, 2).join(' ')); }
      throw e;
    }
  }, f);
}

module.exports = { pageVm, FIXED, ZONE };
