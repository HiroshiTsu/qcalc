// The guard of core/build-core.mjs (fix/pilot-price-split-reading, ChatGPT's review of 12-15 【3】): the import and export of core/src
// are turned into a classic script by a transformer on tsc's syntax tree, and every form it does not know must stop the build.
// Each case copies the build, tsconfig.json and core/src into a new folder (node_modules linked), adds one small module, and runs the build:
// a form that is not allowed must exit 1 with its message and write nothing; the allowed forms must build and work in a vm.
// Usage: node tests/refactor/build-core-guard.mjs [checkout]      exit 0 only when every case gave what it should
import { mkdtempSync, mkdirSync, cpSync, writeFileSync, symlinkSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';

const repo = resolve(process.argv[2] || '.');
const CASES = [
  // [name, the module added (zz.ts), 'ok' or the words the message must hold]
  ['export default', 'export default function f(): string { return "a"; }\n', 'export default'],
  ['export { } of names', 'const a = "a";\nexport { a };\n', 'an export that is not allowed'],
  ['export * from', 'export * from "./numbers.ts";\n', 'an export that is not allowed'],
  ['export let', 'export let a = "a";\n', 'only export function and export const'],
  ['export class', 'export class C { x(): string { return "a"; } }\n', 'only export function and export const'],
  ['namespace import', 'import * as N from "./numbers.ts";\nexport function f(): string { return N.decText(N.dec(1n, 0)); }\n', 'only named imports'],
  ['side-effect import', 'import "./numbers.ts";\nexport function f(): string { return "a"; }\n', 'only named imports'],
  ['import from outside core/src', 'import { readFileSync } from "node:fs";\nexport function f(): string { return String(readFileSync); }\n', 'not another module of core/src'],
  ['import of itself', 'import { f as h } from "./zz.ts";\nexport function g(): string { return h(); }\nexport function f(): string { return "a"; }\n', 'not another module of core/src'],
  ['export const with a pattern', 'export const { a } = { a: "a" };\n', 'export const with a pattern'],
  ['a circle', 'import { g } from "./zy.ts";\nexport function f(): string { return g(); }\n', 'imports in a circle', 'import { f } from "./zz.ts";\nexport function g(): string { return "g" + typeof f; }\n'],
  ['allowed: named import with "as", export const and function, import used only as a type', 'import { decAdd as add, decOf, decText } from "./numbers.ts";\nimport type { Dec } from "./numbers.ts";\n/** a comment kept in core/src only */\nexport const ZZ = Object.freeze({ n: "1" });\nexport function f(): string { const a: Dec | null = decOf("1.5"), b: Dec | null = decOf("2.25"); return a && b ? decText(add(a, b)) : "x"; }\n', 'ok'],
];

const results = [];
for (const [name, body, want, other] of CASES) {
  const dir = mkdtempSync(join(tmpdir(), 'qcalc-build-guard-'));
  try {
    mkdirSync(join(dir, 'core'), { recursive: true });
    mkdirSync(join(dir, 'app', 'assets'), { recursive: true });
    for (const f of ['build-core.mjs', 'package.json']) cpSync(join(repo, 'core', f), join(dir, 'core', f));
    cpSync(join(repo, 'core', 'tools', 'ts.mjs'), join(dir, 'core', 'tools', 'ts.mjs'));
    cpSync(join(repo, 'core', 'src'), join(dir, 'core', 'src'), { recursive: true });
    for (const f of ['tsconfig.json', 'package.json']) cpSync(join(repo, f), join(dir, f));
    symlinkSync(join(repo, 'node_modules'), join(dir, 'node_modules'), 'dir');
    writeFileSync(join(dir, 'core', 'src', 'zz.ts'), body);
    if (other) writeFileSync(join(dir, 'core', 'src', 'zy.ts'), other);
    const r = spawnSync(process.execPath, [join(dir, 'core', 'build-core.mjs')], { encoding: 'utf8', timeout: 120000 });
    const out = join(dir, 'app', 'assets', 'qalc-core.js');
    let ok;
    if (want === 'ok') {
      ok = r.status === 0 && existsSync(out);
      if (ok) {
        const ctx = { window: {} };
        vm.createContext(ctx);
        vm.runInContext(readFileSync(out, 'utf8'), ctx);
        const zz = ctx.window.QalcCore.zz, text = readFileSync(out, 'utf8');
        ok = zz.f() === '3.75' && zz.ZZ.n === '1' && Object.isFrozen(zz.ZZ) && /var add=core\.numbers\.decAdd,decOf=core\.numbers\.decOf,decText=core\.numbers\.decText;/.test(text) && !text.includes('a comment kept');
      }
    } else {
      ok = r.status === 1 && r.stderr.includes(want) && !existsSync(out);
    }
    results.push({ name, ok, status: r.status, message: (r.stderr || r.stdout || '').trim().split('\n')[0].slice(0, 160) });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
for (const r of results) console.log((r.ok ? 'ok   ' : 'FAIL ') + r.name + ' → exit ' + r.status + ': ' + r.message);
const ok = results.length === CASES.length && results.every((r) => r.ok);
console.log(JSON.stringify({ cases: CASES.length, ran: results.length, passed: results.filter((r) => r.ok).length, ok }));
process.exitCode = ok ? 0 : 1;
