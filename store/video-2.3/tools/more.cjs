// The lines of the video that the store pictures do not have: steps (the working of an equation, line by line) and split (the first sum of Simple mode, then / 3).
const ES = { steps: 'Pasos: la ecuación resuelta línea por línea', split: 'La cuenta con 10% de propina, entre 3' };
// The second part of the long video (d1 … d8 of details.cjs): the title and the line under it.
const D419 = {
  d1: ['Fracciones y raíces exactas', '3/8 + 5/12 = 19/24, con su valor decimal'],
  d2: ['Ecuaciones paso a paso', 'Fórmula general, factorización o completar el cuadrado'],
  d3: ['Derivadas e integrales', 'Llena las casillas, como en tu cuaderno'],
  d4: ['Gráficas de funciones', 'Mueve la recta tangente y calcula el área bajo la curva'],
  d5: ['Gráficas 3D', 'Gira la superficie con el dedo'],
  d6: ['Conversor de unidades y monedas', 'Peso, longitud, volumen, divisas: escribe y listo'],
  d7: ['Descuentos, impuestos y cuentas', '1500 con 20% de descuento, más {vat} de impuesto, entre 4'],
  d8: ['Circuitos lógicos y tablas de verdad', 'Toca una entrada y mira cómo cambia la salida'],
};
// The lines of the subtitle file (srt.cjs): one or two for each scene; the second starts when the last answer is there.
const SAY419 = {
  open: ['QCalc: calculadora científica para el trabajo, el estudio y la casa.'],
  work: ['Punto de equilibrio: cambia el precio y mira cuántas ventas cubren los gastos.'],
  school: ['Resultados exactos: sin 30° = 1/2.'],
  steps: ['La ecuación, resuelta línea por línea.'],
  easy: ['Modo Simple, con teclas grandes: la cuenta con 10% de propina, entre 3.'],
  history: ['Cada resultado tiene un número: escribe #4 + 16% y úsalo otra vez.'],
  units: ['Pulgadas, millas, °F y dólares: escribe y listo.'],
  d1: ['Fracciones exactas: 3/8 + 5/12 = 19/24.', 'Raíces simplificadas: √12 + √27 = 5√3.'],
  d2: ['Ecuaciones paso a paso: 2x² − 3x − 2 = 0 con la fórmula general.', 'Las soluciones: x = −1/2 y x = 2.'],
  d3: ['Derivadas: la derivada de x · sin(x).', 'Integrales: la integral de sin(x), de 0 a π, es 2.'],
  d4: ['Gráficas de funciones: mueve el punto y la recta tangente se mueve con él.', 'El área entre 4 − x² y el eje x es 32/3.'],
  d5: ['Gráficas 3D con QCalc Pro: gira la superficie con el dedo.'],
  d6: ['Conversor de unidades: 150 libras son 68.04 kilogramos.', 'Conversor de monedas: de dólares a pesos mexicanos.'],
  d7: ['Descuentos e impuestos: 1500 con 20% de descuento, más 16% de impuesto, son 1,392.', 'Entre 4 personas, cada una paga 348.'],
  d8: ['Circuitos lógicos: toca una entrada y mira cómo cambia la salida.', 'Debajo está la tabla de verdad completa.'],
  end: ['QCalc: calculadora científica.'],
};
module.exports = {
  'es-419': Object.assign({ d: D419, say: SAY419 }, ES), 'es-ES': ES,
  'en-US': { steps: 'Steps: the equation solved line by line', split: 'The bill with a 10% tip, split 3 ways' },
  ja: { steps: '途中の式：方程式を 1 行ずつ', split: '税込みにして、3 人で割り勘' },
  'pt-BR': { steps: 'Passos: a equação resolvida linha por linha', split: 'A conta com 10% de serviço, dividida por 3' },
  de: { steps: 'Rechenweg: die Gleichung Zeile für Zeile gelöst', split: 'Rechnung mit 10 % Trinkgeld, durch 3 geteilt' },
  fr: { steps: 'Étapes : l’équation résolue ligne par ligne', split: 'L’addition avec 10 % de pourboire, partagée à 3' },
  it: { steps: 'Passaggi: l’equazione risolta riga per riga', split: 'Il conto con il 10% di mancia, diviso per 3' },
  id: { steps: 'Langkah: persamaan diselesaikan baris demi baris', split: 'Tagihan dengan pajak 10%, dibagi 3 orang' },
  ko: { steps: '풀이 과정: 방정식을 한 줄씩', split: '부가세 10%를 더해 3명이 나누기' },
  'zh-TW': { steps: '步驟：方程式一行一行解開', split: '加 10% 服務費，3 人平分' },
};
