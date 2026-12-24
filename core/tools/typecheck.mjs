// The type check of core/src and core/test with TypeScript 7 (the compiler in Go: 1 s, 11 s with 6.0.3); 2.2.1, D-153.
// Two versions are kept: 7 has no interface for scripts that is stable, so what walks through a tree of the source (build-core.mjs and core/tools) stays with
// 6.0.3, the last version that has it. Without typescript-7 (npm ci not run since) the check is made with 6.0.3, and it is said.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const at = (p) => join(repo, 'node_modules', p, 'lib', 'tsc.js');
const seven = existsSync(at('typescript-7'));
if (!seven) console.error('typecheck: typescript-7 is not installed (npm ci): checked with 6.0.3');
process.exit(spawnSync(process.execPath, [at(seven ? 'typescript-7' : 'typescript'), '-p', join(repo, 'tsconfig.json')], { stdio: 'inherit' }).status ?? 1);
