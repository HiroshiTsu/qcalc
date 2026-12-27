// (2.2.1, NG-226 to NG-232) The rules of the app's Java that keep a kind of fault from coming back: each piece of work of the kind goes through one place.
// node tests/java/java-rules.cjs [the tree]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const files = {};
for (const d of ['src', 'src-ar', 'src-billing', 'src-filament', 'src-gltfio']) {
  const at = path.join(root, 'app', d, 'io', 'github', 'hiroshitsu', 'qcalc');
  for (const f of fs.readdirSync(at)) if (f.endsWith('.java')) files[f] = fs.readFileSync(path.join(at, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
}
const manifest = fs.readFileSync(path.join(root, 'app', 'AndroidManifest.xml'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
// [id, what, the pattern, the files that may have it, and how many times]
const ONLY = [
  ['JR01', 'a thread is started by Background (an error nobody catches closes the app); the engines read their processes', /new Thread\(/g, { 'Background.java': 2, 'Engine.java': 2, 'GiacEngine.java': 2 }],
  ['JR02', 'another screen is opened for its result in one place, one at a time (openForResult)', /startActivityForResult\(/g, { 'MainActivity.java': 1 }],
  ['JR03', 'a file of another app is read by PickedFile (its size, its time, little memory)', /openInputStream\(|openFileDescriptor\(/g, { 'PickedFile.java': 1 }],
  ['JR04', 'whether an activity is gone is asked by Review.gone (closed, or made again)', /isFinishing\(\)/g, { 'Review.java': 1 }],
  ['JR05', 'a file is replaced whole by SafeFile', /\.renameTo\(/g, { 'SafeFile.java': 1 }],
  ['JR08', 'a file of the cache is made by the class that names it (KeptSaves, ShareFiles, Real): a number or a whole replacement, never one name written over', /new File\([^;]*getCacheDir\(\)/g, { 'Real.java': 1, 'ShareProvider.java': 1, 'RealViewActivity.java': 1 }]
];
function broken(all, xml) {
  const out = [];
  for (const [id, what, re, may] of ONLY) for (const f of new Set([...Object.keys(all), ...Object.keys(may)])) {
    const n = ((all[f] || '').match(re) || []).length;
    if (n !== (may[f] || 0)) out.push(id + ' ' + f + ': ' + n + ' for ' + (may[f] || 0) + ' (' + what + ')');
  }
  for (const [f, t] of Object.entries(all)) {
    const views = (t.match(/new WebView\(/g) || []).length, held = (t.match(/boolean onRenderProcessGone\(/g) || []).length;
    if (views !== held) out.push('JR06 ' + f + ': ' + views + ' WebViews, ' + held + ' onRenderProcessGone (without it Android closes the app)');
  }
  const kinds = [...xml.matchAll(/<activity\b[\s\S]*?android:configChanges="([^"]*)"/g)].map((m) => m[1]), n = (xml.match(/<activity\b/g) || []).length;
  if (kinds.length !== n || new Set(kinds).size !== 1 || !/\bcolorMode\b/.test(kinds[0]) || !/\bfontWeightAdjustment\b/.test(kinds[0])) out.push('JR07 the activities are not kept through the same changes: ' + kinds.join(' / '));
  return out;
}
const bad = broken(files, manifest);
// the test finds what it is for
const more = (f, t) => Object.assign({}, files, { [f]: files[f] + t });
const finds = [more('Quick.java', 'new Thread(r).start();'), more('Real.java', 'a.startActivityForResult(i, 1);'), more('Quick.java', 'r.openInputStream(u);'), more('Quick.java', 'if (a.isFinishing()) return;'), more('Quick.java', 'x.renameTo(y);'), more('Quick.java', 'new File(c.getCacheDir(), "x");'), more('Quick.java', 'new WebView(c);')].map((x) => broken(x, manifest).length === bad.length + 1);
finds.push(broken(files, manifest.replace('|colorMode', '')).length === bad.length + 1);
if (finds.includes(false)) bad.push('JR00 a rule does not find what it is for: ' + finds.indexOf(false));
bad.forEach((b) => console.log('FAIL ' + b));
console.log((9 - new Set(bad.map((b) => b.slice(0, 4))).size) + ' passed, ' + bad.length + ' failed');
process.exit(bad.length ? 1 : 0);
