// A text in quotes drawn as a formula and read back is the same text (NG-416): its spaces and signs were lost, "50%" was "50" and "a b" was "ab".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readTeX } from '../src/texread.ts';
import { typedText } from '../src/typed.ts';

test('NG-416 the spaces and the signs of a text in the textbook input', () => {
  for (const [tex, want] of [['\\text{“50\\%”}', '"50%"'], ['\\text{“a b”}', '"a b"'], ['\\text{“x²”}', '"x²"'], ['\\text{“a\\hat{}2 \\{b\\} \\backslash{}c \\sim{} \\$ \\# \\_ \\&”}', '"a^2 {b} \\c ~ $ # _ &"'],
    ['\\operatorname{len}\\left(\\text{“a b\\%”}\\right)+1', 'len("a b%")+1'], ['2\\,\\operatorname{len}\\left(\\text{“ab”}\\right)', '2 len("ab")']] as const) assert.equal(typedText(readTeX(tex)), want);
});
