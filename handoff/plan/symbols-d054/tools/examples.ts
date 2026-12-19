// Prints every example of the ledger as JSON, for tools/ref.py and tools/measure.mjs: [{ id, kind, input, tex, expect, ref, angle }]
import { ALL } from '../src/ledger.ts';
const out = ALL.flatMap((e) => e.examples.map((x) => ({ id: e.id, kind: e.meaning.kind, input: x.input, tex: x.tex ?? null, expect: x.expect, ref: x.ref, angle: x.angle ?? null })));
process.stdout.write(JSON.stringify(out, null, 1) + '\n');
