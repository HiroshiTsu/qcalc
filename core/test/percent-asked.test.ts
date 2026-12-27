import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { percentAsked, useWords } from '../src/localwords.ts';
import type { LocalWords } from '../src/localwords.ts';

const words = (l: string): LocalWords | null => {
  if (l === 'en') return null;
  const w: { QCALC_WORDS?: Record<string, LocalWords> } = {};
  new Function('window', readFileSync(new URL(`../../app/assets/words-${l}.js`, import.meta.url), 'utf8'))(w);
  return w.QCALC_WORDS![l]!;
};
const ASKED: Record<string, string[]> = {
  en: ['1/8 to percent', '1/8 in percent', '1/8 in %', '1/8 as a percentage', '1/8 as percent', '1/8 as %', '1/8 to per cent', '1/8 into a percentage?'],
  de: ['1/8 in Prozent', '1/8 in %', '1/8 als Prozentsatz', '1/8 to percent'], es: ['1/8 en %', '1/8 en por ciento', '1/8 como porcentaje', '1/8 a porcentaje'],
  fr: ['1/8 en %', '1/8 en pourcentage', '1/8 en pour cent'], it: ['1/8 in %', '1/8 in percentuale', '1/8 come percentuale', '1/8 in per cento'],
  'pt-BR': ['1/8 em %', '1/8 em porcentagem', '1/8 como percentual', '1/8 em por cento'], id: ['1/8 ke %', '1/8 dalam persen', '1/8 sebagai persentase'],
  ko: ['1/8을 퍼센트로', '1/8을 %로', '1/8은 백분율로'], 'zh-TW': ['1/8 換成百分比', '1/8換算成%', '1/8 化成百分數'], ja: ['1/8をパーセントに', '1/8を%に', '1/8は何%', '1/8 は何パーセント？', '1/8を百分率で'],
};
test('asked for as a per cent, in the words of each language', () => {
  for (const [l, all] of Object.entries(ASKED)) { useWords(words(l)); for (const t of all) assert.equal(percentAsked(t), '1/8', l + ': ' + t); }
  useWords(null);
});
test('what is before it is any value, and never a unit', () => {
  useWords(null);
  assert.equal(percentAsked('(3 + 4)/9 as a percentage'), '(3 + 4)/9'); assert.equal(percentAsked('ans in %'), 'ans'); assert.equal(percentAsked('#3 in percent'), '#3'); assert.equal(percentAsked('25% × 3 in %'), '25% × 3');
  assert.equal(percentAsked('rate in %', ['rate']), 'rate'); assert.equal(percentAsked('1/8 in percent', ['percent']), ''); assert.equal(percentAsked('5km in %'), '');
  for (const t of ['5 km in %', '5 m in percent', '1/8 to %', '10 in', '3 in + 5%', '15% of 200', 'percent', 'in %', '5 in % 3', '20 percent', 'x in %']) assert.equal(percentAsked(t), '', t);
});
