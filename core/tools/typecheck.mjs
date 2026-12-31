// The type check of core/src and core/test with TypeScript 7 (the compiler in Go: 1 s, 11 s with 6.0.3); 2.2.1, D-153. The tools that walk through a source use the same version, by core/tools/ts.mjs
// (2.5.2, D-256; until then 6.0.3 was kept beside it for them).
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
process.exit(spawnSync(process.execPath, [join(repo, 'node_modules', 'typescript', 'lib', 'tsc.js'), '-p', join(repo, 'tsconfig.json')], { stdio: 'inherit' }).status ?? 1);
