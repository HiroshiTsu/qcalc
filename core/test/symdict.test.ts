// D-054 S3 (QCalc実装2, 12-20): the dictionary of symbols, manual/symbols/dict.json, and the scripts made from it for the page
// (app/assets/symdict/<lang>.js, by manual/symdict.py): every symbol of the ledger with its summary in English and Japanese, related ids
// that exist, an overview of every field, the scripts the same as the source, each under 60,000 bytes (loaded when the dictionary opens).
// The examples are worked out by the engine in tests/symbols/dict-examples.mjs (122/122 on 12-20).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { SYMBOLS, FIELDS, LANGS, symbolById } from '../src/symbols.ts';

type Text = { readonly [lang: string]: string };
type Entry = { readonly summary: Text; readonly trap?: Text; readonly related: readonly string[]; readonly examples: readonly { readonly input: string; readonly expect: string; readonly angle?: string }[] };
const root = new URL('../../', import.meta.url);
const d = JSON.parse(readFileSync(new URL('manual/symbols/dict.json', root), 'utf8')) as { fields: { [f: string]: Text }; symbols: { [id: string]: Entry } };

test('every symbol of the ledger has its summary (en, ja); no entry of an unknown symbol; related symbols exist; every field an overview', () => {
  for (const s of SYMBOLS) { const e = d.symbols[s.id]; assert.ok(e && e.summary.en && e.summary.ja, s.id); }
  for (const [id, e] of Object.entries(d.symbols)) {
    assert.ok(symbolById(id), id);
    for (const r of e.related) assert.ok(symbolById(r), id + ' → ' + r);
    if (e.trap) assert.ok(e.trap.en && e.trap.ja, id + ' trap');
    for (const x of e.examples) assert.ok(x.input.trim() && x.expect.trim(), id);
  }
  for (const f of FIELDS) assert.ok(d.fields[f] && d.fields[f].en && d.fields[f].ja, f);
});

// S4 (12-20): the 8 other languages written (from /home/claude/gen-backup/s4/<lang>.tsv): every summary, trap and overview in all 10, and
// the name and reading of every symbol of the ledger in all 10 (the titles of the keys, the screen readers and the search by name)
test('S4: every symbol, trap and field overview in all 10 languages; every name and reading of the ledger in all 10', () => {
  const miss: string[] = [];
  for (const l of LANGS) {
    for (const [id, e] of Object.entries(d.symbols)) {
      if (!e.summary[l]) miss.push(l + ' summary ' + id);
      if (e.trap && !e.trap[l]) miss.push(l + ' trap ' + id);
    }
    for (const f of FIELDS) if (!(d.fields[f] && d.fields[f][l])) miss.push(l + ' field ' + f);
    for (const s of SYMBOLS) {
      const n = s.name as Text, r = s.reading as Text;
      if (!n[l]) miss.push(l + ' name ' + s.id);
      if (!r[l]) miss.push(l + ' reading ' + s.id);
      // (R-3 of the reviewer's second review: the why of a sign for writing too; the six of probability had English and Japanese only)
      if (s.why && !(s.why as Text)[l]) miss.push(l + ' why ' + s.id);
    }
  }
  assert.deepEqual(miss.slice(0, 8), [], miss.length + ' missing');
});

test('the scripts of the page are what the source gives (python3 -I manual/symdict.py writes them), each under 60,000 bytes', () => {
  const dir = new URL('app/assets/symdict/', root);
  const files = readdirSync(dir).filter((f) => f.endsWith('.js'));
  assert.deepEqual(files.map((f) => f.slice(0, -3)).sort(), [...LANGS].sort(), files.join()); // (S4: one script a language)
  for (const f of files) {
    const lang = f.slice(0, -3), text = readFileSync(new URL(f, dir), 'utf8');
    assert.ok(statSync(new URL(f, dir)).size < 60000, f);
    const m = /window\.QCSymDict\[("[^"]+")\] = (.*);\n$/s.exec(text);
    assert.ok(m && JSON.parse(m[1]) === lang, f);
    const got = JSON.parse((m as RegExpExecArray)[2]) as { f: { [k: string]: string }; s: { [k: string]: [string, string, string[], string[][]] } };
    const t = (x: Text | undefined): string => (x && (x[lang] || x.en)) || '';
    for (const [k, v] of Object.entries(d.fields)) assert.equal(got.f[k], t(v), f + ' field ' + k);
    for (const [id, e] of Object.entries(d.symbols)) {
      assert.deepEqual(got.s[id], [t(e.summary), t(e.trap), e.related, e.examples.map((x) => [x.input, x.expect].concat(x.angle ? [x.angle] : []))], f + ' ' + id);
    }
  }
});

// K-4 and K-5 (the reviewer's second review): the card of log says why log(100) is 4.605… (no base: the natural logarithm, D-058 ①), in
// the 10 languages; the rare Greek letters are not said "often rarely used" (「よく使う意味：あまり使わない」)
test('K-4, K-5: the trap of log names lg in the 10 languages; no "often rarely used"', () => {
  for (const l of LANGS) assert.ok((d.symbols.log.trap || {})[l] && /lg/.test((d.symbols.log.trap as Text)[l]) && /ln/.test((d.symbols.log.trap as Text)[l]), 'log ' + l);
  const odd = Object.entries(d.symbols).filter(([, e]) => /often rarely|よく使う意味：あまり使わない/.test(e.summary.en + e.summary.ja)).map(([id]) => id);
  assert.deepEqual(odd, []);
});

