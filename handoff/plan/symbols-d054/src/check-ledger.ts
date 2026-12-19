// The check of the ledger (design §1: the build stops when the ledger is wrong). Run: node handoff/plan/symbols-d054/src/check-ledger.ts
// Errors (exit code 1): an id twice or not ASCII kebab-case; a character used by two entries; an empty name, reading or summary in
// English or Japanese; a template whose {slot}s and slots differ; a related id that does not exist; a symbol QCalc computes with no
// example; an example without its answer or its mpmath reference.
// Reported, not errors yet (the build of 2.2.0 makes them errors): the 8 other languages; a split symbol with no example; a LaTeX
// command given by two entries.
import { ALL } from './ledger.ts';
import { FIELDS, LANGS, STAGES } from './types.ts';
import type { SymbolEntry, Text } from './types.ts';

const errors: string[] = [];
const notes: string[] = [];
const err = (e: SymbolEntry, m: string) => errors.push(e.id + ': ' + m);

const ids = new Map<string, number>();
const chars = new Map<string, string>();
const latex = new Map<string, string[]>();
for (const e of ALL) {
  ids.set(e.id, (ids.get(e.id) || 0) + 1);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)) err(e, 'the id is not lowercase ASCII words joined by "-"');
  if (!e.chars.length) err(e, 'no character');
  for (const c of e.chars) {
    const other = chars.get(c);
    if (other !== undefined) err(e, 'the character ' + JSON.stringify(c) + ' is also in ' + other);
    else chars.set(c, e.id);
  }
  for (const l of e.latex) latex.set(l, (latex.get(l) || []).concat([e.id]));
  for (const [k, t] of [['name', e.name], ['reading', e.reading], ['summary', e.summary]] as const) {
    if (!t.en.trim() || !t.ja.trim()) err(e, 'the ' + k + ' needs English and Japanese');
  }
  if (!(FIELDS as readonly string[]).includes(e.field)) err(e, 'unknown field ' + e.field);
  if (!(STAGES as readonly string[]).includes(e.stage)) err(e, 'unknown stage ' + e.stage);
  const m = e.meaning;
  if (m.kind !== 'notation' && m.engine.as === 'template') {
    const inTo = new Set(Array.from(m.engine.to.matchAll(/\{(\w+)\}/g), (x) => x[1]));
    const slots = new Set(m.engine.slots.map((s) => s.name));
    const missing = [...slots].filter((s) => !inTo.has(s)), extra = [...inTo].filter((s) => !slots.has(s));
    if (missing.length || extra.length) err(e, 'the template and its slots differ: ' + JSON.stringify({ missing, extra }));
  }
  if (m.kind === 'compute' && !e.examples.length) err(e, 'QCalc computes it, but it has no example');
  if (m.kind === 'split' && !e.examples.length && e.field !== 'greek') notes.push(e.id + ': a split meaning with no example yet');
  for (const x of e.examples) if (!x.expect.trim() || !x.ref.trim() || !x.input.trim()) err(e, 'an example without its input, answer or reference: ' + JSON.stringify(x));
  for (const r of e.related || []) if (!ALL.some((o) => o.id === r)) err(e, 'related id not found: ' + r);
}
for (const [id, n] of ids) if (n > 1) errors.push(id + ': the id is used ' + n + ' times');
for (const [l, who] of latex) if (who.length > 1) notes.push('the LaTeX ' + l + ' is given by ' + who.join(', '));

// the 8 languages to fill: how many texts each lacks
const texts = (e: SymbolEntry): Text[] => [e.name, e.reading, e.summary].concat(e.trap ? [e.trap] : [],
  e.meaning.kind === 'notation' ? [e.meaning.why] : e.meaning.kind === 'split' ? [e.meaning.rule, ...e.meaning.readings] : [],
  e.std.note ? [e.std.note] : []);
const all = ALL.flatMap(texts);
const missing = Object.fromEntries(LANGS.filter((l) => l !== 'en' && l !== 'ja').map((l) => [l, all.filter((t) => !t[l]).length]));

const count = (f: (e: SymbolEntry) => boolean) => ALL.filter(f).length;
const summary = {
  entries: ALL.length, characters: chars.size, examples: ALL.reduce((n, e) => n + e.examples.length, 0),
  kinds: { compute: count((e) => e.meaning.kind === 'compute'), split: count((e) => e.meaning.kind === 'split'), notation: count((e) => e.meaning.kind === 'notation') },
  stages: Object.fromEntries(STAGES.map((s) => [s, count((e) => e.stage === s)])),
  fields: Object.fromEntries(FIELDS.map((f) => [f, count((e) => e.field === f)]).filter(([, n]) => n)),
  textsToTranslate: { texts: all.length, missing },
  errors: errors.length, notes: notes.length,
};
for (const e of errors) console.log('ERROR ' + e);
for (const n of notes) console.log('note  ' + n);
console.log(JSON.stringify(summary));
process.exitCode = errors.length ? 1 : 0;
