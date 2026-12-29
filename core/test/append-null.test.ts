// node.append(x ? el(…) : null) writes the word "null" on the page (LW-3: the graph tool, six places): no such call in the page's own files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
// @ts-ignore (a tool, plain JavaScript)
import { find, pages } from '../tools/append-null.mjs';

test('append(… : null): found, and what is no such call is not', () => {
  const n = (t: string): number => find('x.js', t).length;
  assert.equal(n('b.append(a, c ? d : null)'), 1);
  assert.equal(n('b.append(c ? (e ? d : undefined) : f)'), 1);
  assert.equal(n('b.append(c && d)'), 1);
  assert.equal(n('b.replaceChildren(null)'), 1);
  assert.equal(n("b.append(a, c ? d : ''); b.append(...[d, null].filter(Boolean)); el('p', {}, c ? d : null); addKids(b, c ? d : null)"), 0);
});
test('none in the page', () => {
  assert.ok(pages().length > 5);
  assert.deepEqual(pages().flatMap((f: string) => find(path.basename(f), fs.readFileSync(f, 'utf8'))), []);
});
