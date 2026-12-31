// Is everything QCalc is made of and made with the newest stable version? (D-256; the rules are D-152 and D-153.) By hand, before an AAB is made: what others
// publish changes any day, so this is not in the check. It reads files and asks the network; it changes nothing.
//
//   node tests/release/newest.mjs             a table; exit 0 all newest, 1 something is old, 2 nothing old but something could not be asked
//   node tests/release/newest.mjs --only katex      the names with these letters
//   node tests/release/newest.mjs --offline   the versions in use only, nothing asked: exit 3 when one cannot be read from its file (tests/ci/not-run.tsv runs this in the check)
//
// "Old" is decided by a newer stable version (numbers and points only: no alpha, beta, rc, preview, SDK extension). A version kept back on purpose stands in newest-held.tsv with
// the version it was held at and why: a version newer than that one is "old" again. What is not looked at is said at the end of the table.
// Needs curl and git (both follow HTTPS_PROXY).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), ARG = process.argv.slice(2), OFFLINE = ARG.includes('--offline'), ONLY = ARG.includes('--only') ? (ARG[ARG.indexOf('--only') + 1] || '').toLowerCase() : '';
const read = (f) => readFileSync(join(ROOT, f), 'utf8');

// ---- versions
const STABLE = /^\d+(?:\.\d+)*$/;
const cmp = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
const top = (list) => list.filter((v) => STABLE.test(v)).sort(cmp).pop() || null;
const all = (re, text) => [...text.matchAll(re)].map((m) => m[1]);
if (cmp('1.10', '1.9') <= 0 || cmp('6.3', '6.3.0') !== 0 || top(['2.0.0-rc1', '1.9.0', '1.10.0', '3.0.0-alpha2']) !== '1.10.0' || top(['37.2-ext25', '38.0-beta1']) !== null) { console.error('newest: the comparison of versions is wrong'); process.exit(3); }

// ---- the network: null when nothing answered, '' when there is no such page (404). Each address once, few at a time (Maven Central refuses many at once)
let free = 4; const queue = [], memo = new Map();
const turn = () => new Promise((go) => { if (free > 0) { free--; go(); } else queue.push(go); }), done = () => { const n = queue.shift(); if (n) n(); else free++; };
const run = (cmd, args) => new Promise((go) => execFile(cmd, args, { maxBuffer: 1 << 28, timeout: 90000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }, (e, out) => go(e ? null : out)));
const once = (key, f) => { if (!memo.has(key)) memo.set(key, (async () => { await turn(); try { return await f(); } finally { done(); } })()); return memo.get(key); };
const page = (url) => once(url, async () => {
  for (let i = 0; i < 3; i++) {
    const out = await run('curl', ['-sSL', '-m', '60', '-w', '\n%{http_code}', url]), at = out === null ? -1 : out.lastIndexOf('\n'), code = out === null ? '' : out.slice(at + 1);
    if (code === '200') return out.slice(0, at); if (code === '404') return ''; if (code !== '429' && code[0] !== '5') return null;
    await new Promise((go) => setTimeout(go, 5000 * (i + 1)));
  } return null;
});
const tagLines = (repo) => once('git ' + repo, async () => { const out = await run('git', ['ls-remote', '--tags', 'https://github.com/' + repo]); return out === null ? null : out.split('\n').filter(Boolean).map((l) => l.split('\t')); });
const tags = async (repo, re, form = (v) => v) => { const l = await tagLines(repo); return l && top(l.map(([, r]) => (re.exec(r.replace(/^refs\/tags\//, '').replace(/\^\{\}$/, '')) || [])[1]).filter(Boolean).map(form)); };
const npm = async (name, major) => { const t = await page('https://registry.npmjs.org/' + name.replace('/', '%2f')); if (!t) return null; const j = JSON.parse(t); return major ? top(Object.keys(j.versions).filter((v) => v.split('.')[0] === major)) : STABLE.test(j['dist-tags'].latest) ? j['dist-tags'].latest : top(Object.keys(j.versions)); };
const pypi = async (name) => { const t = await page('https://pypi.org/pypi/' + name + '/json'); return t && top(Object.entries(JSON.parse(t).releases).filter(([, f]) => f.some((x) => !x.yanked)).map(([v]) => v)); };
const MAVEN = ['https://dl.google.com/dl/android/maven2', 'https://repo1.maven.org/maven2'];
const maven = async (g, a) => { const got = await Promise.all(MAVEN.map((m) => page(`${m}/${g.replace(/\./g, '/')}/${a}/maven-metadata.xml`))); if (got.some((t) => t === null) && !got.some(Boolean)) return null; return top(got.flatMap((t) => all(/<version>([^<]+)<\/version>/g, t || ''))); };
const listing = async (urls, re) => { for (const u of urls) { const t = await page(u); if (t) { const v = top(all(re, t)); if (v) return v; } } return null; };
// (the source archives of GMP and MPFR come from Ubuntu: when their own sites do not answer, a newer one there still says that ours is old)
const ubuntu = async (name) => { for (const s of ['devel', 'devel-updates']) { const t = await once('ubuntu ' + s, async () => { const out = await run('bash', ['-c', `set -o pipefail; curl -fsS -m 80 http://archive.ubuntu.com/ubuntu/dists/${s}/main/source/Sources.xz | xz -dc`]); return out; }); const m = t && new RegExp(`^Package: ${name}\\n(?:.*\\n)*?Version: (?:\\d+:)?(\\d[\\d.]*)`, 'm').exec(t); if (m) return m[1]; } return null; };

// ---- what is in use: name, the version, its file, and how the newest is asked. A question gives a version, null (nobody answered), or { newest, note, sure: false }
const items = [], item = (name, have, where, ask) => items.push({ name, have, where, ask }), one = (re, text) => (re.exec(text) || [])[1] || null;
const same = (list) => (new Set(list).size === 1 ? list[0] : list.length ? list.join(' / ') : null);

const gradle = read('app/build.gradle'), common = read('build-common.sh'), lic = read('app/assets/licenses.js'), fetchS = read('fetch-sources.sh'), flows = readdirSync(join(ROOT, '.github/workflows')).filter((f) => f.endsWith('.yml'));
const code = gradle.split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n'), comp = (n) => one(new RegExp(`"name": "${n}[^"]*",\\s*"version": "(?:[^"\\d]*)([\\d.]+)`), lic);
for (const m of [...new Set(all(/['"]([\w.-]+:[\w.-]+:[\w.-]+)['"]/g, code))].sort()) { const [g, a, v] = m.split(':'); item(`${g}:${a}`, v, 'app/build.gradle', () => maven(g, a)); }
item('Android Gradle Plugin', one(/com\.android\.application' version '([\d.]+)'/, read('build.gradle')), 'build.gradle', () => maven('com.android.application', 'com.android.application.gradle.plugin'));
item('Gradle', one(/gradle-([\d.]+)-(?:bin|all)\.zip/, read('gradle/wrapper/gradle-wrapper.properties')), 'gradle-wrapper.properties', async () => { const t = await page('https://services.gradle.org/versions/current'); return t && JSON.parse(t).version; });
item('R8 (D8)', one(/\/r8\/([\d.]+)\//, common), 'build-common.sh', () => maven('com.android.tools', 'r8'));
for (const [name, g, a] of [['ARCore (script)', 'com.google.ar', 'core'], ['Filament (script)', 'com.google.android.filament', 'filament-android'], ['gltfio (script)', 'com.google.android.filament', 'gltfio-android']]) item(name, one(new RegExp(`${a}-([\\d.]+)\\.aar`), common), 'build-common.sh', () => maven(g, a));
item('bundletool (BundleConfig)', one(/bundletool \{ version: "([\d.]+)"/, read('build-aab.sh')), 'build-aab.sh', () => maven('com.android.tools.build', 'bundletool'));
const sdk = async (re) => { const t = await page('https://dl.google.com/android/repository/repository2-3.xml'); return t && top(all(re, t)); };
const api = one(/^\s*compileSdk\s*=\s*(\d+)/m, gradle);
item('Android SDK Platform (compileSdk)', api && api + '.' + (one(/^\s*compileSdkMinor\s*=\s*(\d+)/m, gradle) || '0'), 'app/build.gradle', () => sdk(/path="platforms;android-([^"]+)"/g));
item('Android SDK Build-Tools', one(/^\s*buildToolsVersion\s*=\s*'([\d.]+)'/m, gradle), 'app/build.gradle', () => sdk(/path="build-tools;([^"]+)"/g));
item('JDK', one(/JavaVersion\.VERSION_(\d+)/, gradle), 'app/build.gradle', () => tags('openjdk/jdk', /^jdk-(\d+)-ga$/));
item('zig (ziglang)', same(all(/ziglang==([\d.]+)/g, read('build-engine.sh') + read('build-giac.sh') + read('make-licenses.py'))), 'build-engine.sh, build-giac.sh', () => pypi('ziglang'));

item('libqalculate', one(/libqalculate-([\d.]+)\.tar/, read('third_party/SHA256SUMS')), 'third_party, fetch-sources.sh', () => tags('Qalculate/libqalculate', /^v([\d.]+)$/));
item('FLINT (Arb)', one(/flint-([\d.]+)\.tar/, fetchS), 'third_party, fetch-sources.sh', () => tags('flintlib/flint', /^v([\d.]+)$/));
item('libxml2', one(/libxml2_([\d.]+\d)/, fetchS), 'third_party, fetch-sources.sh', () => tags('GNOME/libxml2', /^v([\d.]+)$/));
for (const [name, arch, src, urls, re] of [['GMP', /gmp_([\d.]+\d)/, 'gmp', ['https://gmplib.org/download/gmp/', 'https://ftp.gnu.org/gnu/gmp/'], /gmp-([\d.]+)\.tar/g], ['MPFR', /mpfr4_([\d.]+\d)/, 'mpfr4', ['https://ftp.gnu.org/gnu/mpfr/', 'https://www.mpfr.org/mpfr-current/'], /mpfr-([\d.]+)\.tar/g]]) {
  item(name, one(arch, fetchS), 'third_party, fetch-sources.sh', async () => { const v = await listing(urls, re); if (v) return v; const u = await ubuntu(src); return u && { newest: u, sure: false, note: 'its own site did not answer; the newest of Ubuntu' }; });
}
const giac = one(/^GIAC_COMMIT=([0-9a-f]{40})/m, read('build-giac.sh'));
item('Giac (GeoGebra, commit)', giac && giac.slice(0, 8), 'build-giac.sh', async () => { const out = await once('git HEAD giac', () => run('git', ['ls-remote', 'https://github.com/geogebra/giac', 'HEAD'])); return out && out.slice(0, 8); });
for (const [name, pkg] of [['KaTeX', 'katex'], ['MathLive', 'mathlive'], ['MathJax', 'mathjax'], ['MathJax New Computer Modern font', '@mathjax/mathjax-newcm-font'], ['occt-import-js', 'occt-import-js']]) item(name, comp(name), 'app/assets/licenses.js', () => npm(pkg));
item('Open CASCADE (in occt-import-js)', comp('Open CASCADE Technology'), 'app/assets/licenses.js', () => tags('Open-Cascade-SAS/OCCT', /^V(\d+(?:_\d+)+)$/, (v) => v.replace(/_/g, '.')));

const node = same([...new Set(flows.flatMap((f) => all(/node-version: '?([\d.]+)/g, read('.github/workflows/' + f))))]);
item('Node.js (CI)', node, '.github/workflows', async () => { // (the newest with long-term support; without nodejs.org only a newer one of the same major can be seen)
  const t = await page('https://nodejs.org/dist/index.json'); if (t) return top(JSON.parse(t).filter((x) => x.lts).map((x) => x.version.slice(1)));
  const major = String(node).split('.')[0], v = await tags('nodejs/node', new RegExp(`^v(${major}\\.[\\d.]+)$`)); return v && { newest: v, sure: false, note: `nodejs.org did not answer; the newest of ${major}` };
});
const LOWEST = one(/(\d+)/, JSON.parse(read('package.json')).engines.node);
for (const f of ['package.json', 'tests/ci/package.json']) { const j = JSON.parse(read(f)); for (const [name, spec] of Object.entries({ ...j.dependencies, ...j.devDependencies })) { const m = /^npm:(.+)@([^@]+)$/.exec(spec); item(name + (m ? ` (${m[1]})` : ''), m ? m[2] : spec, f, () => npm(m ? m[1] : name, name === '@types/node' ? LOWEST : '')); } } // (@types/node: of the major of the lowest Node the tools must run with, "engines" of package.json: the types of a newer one let through what that one has not)
for (const [name, v] of read('tests/ci/requirements.txt').matchAll(/^([\w-]+)==([\d.]+)/gm).map((m) => [m[1], m[2]])) item(name + ' (pip)', v, 'tests/ci/requirements.txt', () => pypi(name));
const uses = new Map(); for (const f of flows) for (const m of read('.github/workflows/' + f).matchAll(/uses: *([\w.-]+\/[\w.-]+)@([0-9a-f]{40}) *# *v([\d.]+)/g)) uses.set(m[1] + ' ' + m[2] + ' ' + m[3], [m[1], m[2], m[3]]);
for (const [repo, sha, v] of uses.values()) item(repo, v, '.github/workflows', async () => { const l = await tagLines(repo); if (!l) return null; const at = l.filter(([, r]) => r === 'refs/tags/v' + v || r === `refs/tags/v${v}^{}`).map((x) => x[0]); if (!at.includes(sha)) return { newest: '?', wrong: true, note: 'the commit is not that of the tag v' + v }; return tags(repo, /^v(\d+\.\d+\.\d+)$/); });

// ---- the table
const HELD = 'tests/release/newest-held.tsv', held = new Map(existsSync(join(ROOT, HELD)) ? read(HELD).split('\n').filter((l) => l && l[0] !== '#').map((l) => { const [n, v, why] = l.split('\t'); return [n, { v, why }]; }) : []);
for (const n of held.keys()) if (!items.some((x) => x.name === n)) { console.error(`newest: ${HELD} has "${n}", which is no name of the table`); process.exit(3); }
const list = items.filter((x) => !ONLY || x.name.toLowerCase().includes(ONLY)), unread = list.filter((x) => !x.have || (!STABLE.test(x.have) && !/^[0-9a-f]{8}$/.test(x.have)));
if (!list.length) { console.error('newest: no such name'); process.exit(3); }
if (unread.length) { console.error('newest: no version could be read for ' + unread.map((x) => `${x.name} (${x.where}): ${x.have}`).join('; ')); process.exit(3); }
const rows = await Promise.all(list.map(async (x) => {
  if (OFFLINE) return { ...x, state: '-', newest: '', note: '' };
  let r = null; try { r = await x.ask(); } catch (e) { r = null; }
  const a = r && typeof r === 'object' ? r : { newest: r, sure: true }, h = held.get(x.name), hash = /^[0-9a-f]{8}$/.test(x.have) && !STABLE.test(x.have);
  if (!a.newest) return { ...x, state: 'NOT ASKED', newest: '?', note: 'no answer' };
  const newer = a.wrong || (hash ? a.newest !== x.have : cmp(a.newest, x.have) > 0);
  const state = newer ? (!a.wrong && h && (hash ? h.v === a.newest : cmp(a.newest, h.v) <= 0) ? 'HELD' : 'OLD') : a.sure === false ? 'NOT ASKED' : 'newest';
  return { ...x, state, newest: a.newest, note: state === 'HELD' ? h.why : a.note || '' };
}));
const ORDER = ['OLD', 'NOT ASKED', 'HELD', 'newest', '-']; rows.sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state));
const W = [9, Math.max(...rows.map((r) => r.name.length)), Math.max(...rows.map((r) => r.have.length))];
for (const r of rows) console.log(`${r.state.padEnd(W[0])}  ${r.name.padEnd(W[1])}  ${r.have.padEnd(W[2])}${r.newest ? '  -> ' + r.newest.padEnd(12) : ''}  ${r.where}${r.note ? '  (' + r.note + ')' : ''}`);
const n = (s) => rows.filter((r) => r.state === s).length;
console.log('\nNot looked at: targetSdk and minSdk (decided, not the newest), the API 36 and 34 android.jar of the scripts (Ubuntu\'s aapt2 reads no newer), the Ubuntu of the runners and its packages (tests/ci/setup.sh).');
if (OFFLINE) { console.log(JSON.stringify({ newest: 'offline', items: rows.length })); process.exit(0); }
console.log(JSON.stringify({ newest: n('newest'), old: n('OLD'), held: n('HELD'), notAsked: n('NOT ASKED') }));
process.exit(n('OLD') ? 1 : n('NOT ASKED') ? 2 : 0);
