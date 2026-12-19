// The type check of the page's script (2.2.0, D-056 【２】): app/assets/app.js checked by TypeScript (checkJs, tsconfig.page.json:
// the DOM, the core's types from core/src through page/types/globals.d.ts, no strict checks yet) and its errors counted. The count may
// go down and may not go up (core/tools/types-limits.json), as the ratchets of core/tools/ratchet.mjs: a new error in app.js stops CI.
// JSDoc on the functions of app.js gives TypeScript their types (/** @param {string} t … */) and makes the count go down.
// Usage: node core/tools/types.mjs            check against the limit; exit 1 when the count went up
//        node core/tools/types.mjs --update   write the count of now as the limit (only when it did not go up)
//        node core/tools/types.mjs --list     the errors, one a line (file:line:column TSnnnn message)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = process.env.QCALC_REPO || join(here, '..', '..');
const ts = createRequire(join(here, '..', '..', 'package.json'))('typescript');
const LIMITS = join(here, 'types-limits.json');
const args = process.argv.slice(2);

const cfgFile = join(repo, 'tsconfig.page.json');
const cfg = ts.readConfigFile(cfgFile, ts.sys.readFile);
if (cfg.error) { console.error(ts.flattenDiagnosticMessageText(cfg.error.messageText, '\n')); process.exit(1); }
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, repo);
const program = ts.createProgram(parsed.fileNames, parsed.options);
// (the core's sources are read for their types only: they are checked by npm run typecheck with the strict options of tsconfig.json; with
// the lenient options here, a narrowing they rely on (ok: true | false) is not made, so their diagnostics here are not counted)
const diags = ts.getPreEmitDiagnostics(program).filter((d) => d.category === ts.DiagnosticCategory.Error && !(d.file && /[\\/]core[\\/]src[\\/]/.test(d.file.fileName)));
const rows = diags.map((d) => {
  const f = d.file ? relative(repo, d.file.fileName) : '(config)';
  const pos = d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start) : { line: -1, character: -1 };
  return { file: f, line: pos.line + 1, col: pos.character + 1, code: 'TS' + d.code, text: ts.flattenDiagnosticMessageText(d.messageText, ' ') };
});
const byFile = {};
for (const r of rows) byFile[r.file] = (byFile[r.file] || 0) + 1;
const byCode = {};
for (const r of rows) byCode[r.code] = (byCode[r.code] || 0) + 1;
const total = rows.length, page = byFile['app/assets/app.js'] || 0, other = total - page;
if (args.includes('--list')) { for (const r of rows) console.log(r.file + ':' + r.line + ':' + r.col + ' ' + r.code + ' ' + r.text); process.exit(0); }
const limits = existsSync(LIMITS) ? JSON.parse(readFileSync(LIMITS, 'utf8')) : null;
const summary = { types: page, other, byCode };
// (an error outside app.js, in globals.d.ts or the core, always stops: the declarations must stay right)
if (other) { console.log('types: errors outside app.js (' + other + '):'); for (const r of rows.filter((x) => x.file !== 'app/assets/app.js').slice(0, 20)) console.log('  ' + r.file + ':' + r.line + ' ' + r.code + ' ' + r.text); process.exit(1); }
if (args.includes('--update')) {
  if (limits && page > limits.app) { console.log('types: went up (' + page + ' > ' + limits.app + '), not written'); process.exit(1); }
  writeFileSync(LIMITS, JSON.stringify({ about: 'The limit of core/tools/types.mjs: the TypeScript errors in app/assets/app.js; it may only go down (node core/tools/types.mjs --update).', app: page }, null, 1) + '\n');
  console.log(JSON.stringify(Object.assign({ written: relative(repo, LIMITS) }, summary)));
  process.exit(0);
}
if (!limits) { console.log('types: no limits file (run --update once)'); process.exit(1); }
if (page > limits.app) {
  console.log('types: went up in app.js: ' + page + ' > ' + limits.app + ' (give the new code JSDoc, or write it so that TypeScript can follow it; node core/tools/types.mjs --list)');
  process.exit(1);
}
console.log(JSON.stringify(Object.assign({ types: 'ok' }, summary)));
