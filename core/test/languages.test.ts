// What people type whose language is not English (2.3.1, D-184; fix/similar-4-231, U-01 …): no word of theirs is taken apart into units, and a sign that means two things is asked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const got = (t: string): string => { const n = parse(t); if (n.k === 'refused') return n.why + ': ' + n.text + (n.first ? ' → ' + n.first + ' | ' + n.second : ''); const e = n.k === 'other' ? 'other: ' + n.why : forEngine(n); return typeof e === 'string' ? e : 'other: ' + e.other; };
const all = (rows: Readonly<Record<string, string>>): void => { for (const [t, want] of Object.entries(rows)) assert.equal(got(t), want, t); };

test('LA1 a word with a letter that is no sign is one word, known or not: it is named whole, after "to" and in a function too (U-01)', () => {
  all({ '5 año': 'word: año', '5 kilómetros': 'word: kilómetros', 'Größe × 2': 'word: Größe', '5 кг': 'word: кг', '5평': 'word: 평', '5 lenço': 'word: lenço', '5 recommandée': 'word: recommandée', '5 m to pés': 'word: pés', '5 m to mètre': 'word: mètre', 'sin día': 'word: día' });
  all({ '5坪 to m²': '(5*坪) to m²', '3升': '3*升', '100 Kč': '100*Kč', '5 zł': '5*zł', '5 pferdestärke': '5*pferdestärke', '2 kΩ': '2*kΩ', '5 Å': '5*Å', 'm_α': 'm_α', 'año where año = 3': '"año" where "año" = 3', 'Größe = 5': 'Größe = 5', '3αβ where α = 2, β = 1': '(3*\\α*\\β) where \\α = 2 and \\β = 1' });
});
