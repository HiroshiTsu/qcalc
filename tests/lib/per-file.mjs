// A reporter of node --test for tests/ci/counted.mjs: one line for each test that ran, { file, ok, skip }. A file without a test is reported by node as a test of its own name that passed: not one here.
import path from 'node:path';
export default async function* (source) {
  for await (const e of source) {
    if (e.type !== 'test:pass' && e.type !== 'test:fail') continue;
    const d = e.data, file = d.file ? path.resolve(d.file) : ''; if (d.details && d.details.type === 'suite') continue;
    if (file && path.resolve(String(d.name)) === file) { yield JSON.stringify({ file, itself: true, ok: e.type === 'test:pass' }) + '\n'; continue; }
    yield JSON.stringify({ file, ok: e.type === 'test:pass', skip: d.skip !== undefined || d.todo !== undefined }) + '\n';
  }
}
