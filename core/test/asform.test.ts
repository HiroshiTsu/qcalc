import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formAsked } from '../src/asform.ts';

// (AF-1: 255 in hex was 255 inches; each line: the form, and how it is asked for)
const ASKED: Record<string, string[]> = {
  hex: ['255 in hex', '255 as hex', '255 as a hexadecimal number', 'convert 255 to hexadecimal', '255 in hex?', '255 in Hex', '255 als Hexadezimalzahl', '255 en hexadecimal', '255 en hexadécimal', '255 in esadecimale', '255 em hexadecimal', '255 ke heksadesimal', '255を16進数に', '255を16進数に変換', '255は16進数で', '255を十六進数で', '255를 16진수로', '255를 16진수로 변환', '255換成十六進位', '255 轉 16 進位', '255的十六進位'],
  bin: ['255 in binary', '255 in bin', '255 in binär', '255 als Binärzahl', '255 en binario', '255 a binario', 'convertir 255 a binario', '255 en binaire', '255 in binario', '255 em binário', '255 ke biner', '255を2進数に', '255の二進数', '255 to 2進数', '255를 2진수로', '255를 이진수로', '255轉二進位', '255 換成二進制'],
  oct: ['255 in octal', '255 in oktal', '255 en octal', '255 in ottale', '255 ke oktal', '255を8進数に', '255를 8진수로', '255換成八進位'],
  'base 2': ['255 in base 2', '255 to base 2', '255 zur Basis 2', '255 en base 2', '255 a base 2', '255 em base 2', '255 na base 2', '255 dalam basis 2']
};
const HALF: Record<string, string[]> = {
  fraction: ['3/4 as a fraction', '3/4 in fractions', '3/4 als Bruch', '3/4 como fracción', '3/4 a fracción', '3/4 en fraction', '3/4 in frazione', '3/4 como fração', '3/4 em fração', '3/4 ke pecahan', '3/4を分数に', '3/4を分数で', '3/4를 분수로', '3/4換成分數'],
  decimal: ['3/4 as a decimal', '3/4 in decimals', '3/4 als Dezimalzahl', '3/4 en decimales', '3/4 en décimal', '3/4 in decimale', '3/4 em decimal', '3/4 ke desimal', '3/4を小数に', '3/4를 소수로', '3/4換成小數'],
  roman: ['3/4 in roman numerals', '3/4 in römischen Zahlen', '3/4 en números romanos', '3/4 en chiffres romains', '3/4 in numeri romani', '3/4 em números romanos', '3/4 ke angka romawi', '3/4をローマ数字に', '3/4를 로마 숫자로', '3/4換成羅馬數字']
};
test('the form asked for, in the words of the ten languages', () => {
  for (const [to, all] of Object.entries(ASKED)) for (const t of all) assert.deepEqual(formAsked(t), ['255', to], t);
  for (const [to, all] of Object.entries(HALF)) for (const t of all) assert.deepEqual(formAsked(t), ['3/4', to], t);
});
test('an angle in radians: its word for degrees is °, and what is no angle is left', () => {
  for (const t of ['45° in radians', '45 degrees to radians', '45° ins Bogenmaß', '45 grados a radianes', '45 degrés en radians', '45 gradi in radianti', '45 graus em radianos', '45 derajat ke radian', '45度をラジアンに', '45도를 라디안으로', '45度換成弧度']) assert.deepEqual(formAsked(t), ['45°', 'rad'], t);
  for (const t of ['sin(30) in radians', '30 in radians', '5 m to radians', '45 Grad in Radiant']) assert.equal(formAsked(t), null, t); // (Grad is asked about: degrees or gradians)
});
test('what is before it is a value: digits, a bracket, 0x1F, ans, a name of the user’s', () => {
  assert.deepEqual(formAsked('0x1F in decimal'), ['0x1F', 'decimal']); assert.deepEqual(formAsked('(3 + 4)/9 as a fraction'), ['(3 + 4)/9', 'fraction']); assert.deepEqual(formAsked('ans in hex'), ['ans', 'hex']);
  assert.deepEqual(formAsked('#12 in binary'), ['#12', 'bin']); assert.deepEqual(formAsked('half a million in hex'), ['half a million', 'hex']); assert.deepEqual(formAsked('price in hex', ['price']), ['price', 'hex']);
  for (const t of ['5 km in hex', '5 in', '5 in decimal places', 'hex', 'in hex', '255 to', '10 in base 1', '10 in base 40', 'log 8 in base 2', 'log2 8 en base 2', '5 m to cm in hex', 'x = 5 in hex', '5 in hex + 3', '10 inches in decimal', '3 bin', 'a decimal', '分数', '小数に', '5個の分数']) assert.equal(formAsked(t), null, t);
  assert.equal(formAsked('255 in hex', ['hex']), null);
});
