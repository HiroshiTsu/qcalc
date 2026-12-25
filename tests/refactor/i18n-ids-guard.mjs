// The check of the sentences' IDs refuses what it should (2.2.0, D-060【１】): a copy of the parts of the page, the tools' scripts and the
// languages' files in a temporary folder, changed one way at a time, checked by core/tools/i18n-ids.mjs --check (QCALC_REPO: the copy).
// Exit 0 only when every case gives the exit code it should.
//   IG01 nothing changed → 0
//   IG02 a new tr('English', '日本語') in a part of the page, with no ID → 1
//   IG03 the same in a tool (T in it.js) → 1
//   IG04 a German key written as the English of a call, not its ID → 1
//   IG05 two calls with the same ID and two different English texts (one translation for both) → 1
//   IG07 a key that the file has already, written again (the later one takes the place of the other) → 1
//   IG06 IG02 and IG04 again, then node core/tools/i18n-ids.mjs (write): the check passes, the call has the ID of its English and the
//        German key is that ID
// Usage: node tests/refactor/i18n-ids-guard.mjs [checkout]
import { mkdtempSync, mkdirSync, readdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] || '.');
const tool = join(root, 'core', 'tools', 'i18n-ids.mjs');
const ASSETS = /^(it(-[a-z]+)?|cad|ar|tech|engine-bridge|qc-keys|i18n-[A-Za-z-]+)\.js$/;
const NEW_PART = "\n;(function (tr) { return tr('A text of the guard 20261220', '見張りの文'); })(function (a) { return a; });\n";
const NEW_TOOL = "\n;(function (T) { return T('A tool text of the guard 20261220', '道具の見張りの文'); })(function (a) { return a; });\n";
const ENGLISH_KEY = ['"A text of the guard 20261220": "Ein Text des Wächters",', '"t.'];
const cases = [
  ['IG01', 'nothing changed', [], 0],
  ['IG02', "a new tr('English', '日本語') in a part of the page, with no ID", [['page/app/0580-boot.js', NEW_PART]], 1],
  ['IG03', "a new T('English', '日本語') in it.js, with no ID", [['app/assets/it.js', NEW_TOOL]], 1],
  ['IG04', 'a German key written as the English of a call, not its ID', [['page/app/0580-boot.js', NEW_PART.replace("tr('A text", "tr('t.a-text-of-the-guard.000000', 'A text")], ['app/assets/i18n-de.js', ENGLISH_KEY]], 1],
  ['IG05', 'two calls with the same ID and two different English texts', [['page/app/0580-boot.js', "\n;(function (tr) { return tr('t.save.000000', 'Save', '保存') + tr('t.save.000000', 'Keep', '残す'); })(function (a) { return a; });\n"]], 1],
  ['IG07', 'a German key that is there already, written again', [['app/assets/i18n-de.js', ['"t.save.efc007": "Behalten",\n    "t.save.efc007": "Sichern",', '"t.']]], 1],
];
const dir = mkdtempSync(join(tmpdir(), 'i18n-ids-guard-'));
const fails = [];
// a copy of the files the tool reads
function copy(to) {
  mkdirSync(join(to, 'page', 'app'), { recursive: true });
  mkdirSync(join(to, 'app', 'assets'), { recursive: true });
  for (const f of readdirSync(join(root, 'page', 'app')).filter((x) => x.endsWith('.js'))) copyFileSync(join(root, 'page', 'app', f), join(to, 'page', 'app', f));
  for (const f of readdirSync(join(root, 'app', 'assets')).filter((x) => ASSETS.test(x))) copyFileSync(join(root, 'app', 'assets', f), join(to, 'app', 'assets', f));
}
// a change: text added at the end of the file, or [what, before] put before the first place of `before` (a key in the object of texts)
function change(to, [file, what]) {
  const p = join(to, file), s = readFileSync(p, 'utf8');
  if (typeof what === 'string') { writeFileSync(p, s + what); return; }
  const at = s.indexOf(what[1]);
  if (at < 0) throw new Error(file + ': no ' + what[1]);
  writeFileSync(p, s.slice(0, at) + what[0] + '\n    ' + s.slice(at));
}
const run = (to, args) => spawnSync(process.execPath, [tool].concat(args), { env: Object.assign({}, process.env, { QCALC_REPO: to }), encoding: 'utf8' });
try {
  for (const [id, what, changes, want] of cases) {
    const to = join(dir, id);
    copy(to);
    for (const c of changes) change(to, c);
    const r = run(to, ['--check']);
    const ok = r.status === want;
    if (!ok) fails.push(id);
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + ' → exit ' + r.status + ' (want ' + want + ')' + (ok ? '' : '  | ' + (r.stdout + r.stderr).slice(0, 400)));
    rmSync(to, { recursive: true, force: true });
  }
  {
    const to = join(dir, 'IG06');
    copy(to);
    change(to, ['page/app/0580-boot.js', NEW_PART]);
    change(to, ['app/assets/i18n-de.js', ENGLISH_KEY]);
    const w = run(to, []), r = run(to, ['--check']);
    const id = run(to, ['--id', 'A text of the guard 20261220']).stdout.trim();
    const part = readFileSync(join(to, 'page', 'app', '0580-boot.js'), 'utf8'), de = readFileSync(join(to, 'app', 'assets', 'i18n-de.js'), 'utf8');
    const ok = w.status === 0 && r.status === 0 && /^t\.a-text-of-the-guard[a-z0-9-]*\.[0-9a-f]{6}$/.test(id) && part.includes("tr('" + id + "', 'A text of the guard 20261220', '見張りの文')") &&
      de.includes(JSON.stringify(id) + ': "Ein Text des Wächters"') && !de.includes('"A text of the guard 20261220"');
    if (!ok) fails.push('IG06');
    console.log((ok ? 'PASS ' : 'FAIL ') + 'IG06  a call and a key with no ID, then the tool written: the check passes, both have the ID ' + id + (ok ? '' : '  | ' + JSON.stringify([w.status, r.status, (w.stdout + w.stderr).slice(0, 300)])));
    rmSync(to, { recursive: true, force: true });
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log((cases.length + 1 - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
