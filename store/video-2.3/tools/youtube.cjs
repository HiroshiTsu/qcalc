// The title and the description for YouTube of each listing, with the times of the parts of this very video, the version of the app and the day of its rates.
// Usage: node youtube.cjs <…-long-times.json> <listing> <version, e.g. 2.3.1> <time of the rates, e.g. 2026-09-27T15:00:00Z: the day in the listing's own country is written> <out youtube.md>
const fs = require('node:fs'), [TF, ID, VER, DAY, OUT] = process.argv.slice(2), { V } = require('./texts.cjs'), T = JSON.parse(fs.readFileSync(TF, 'utf8'));
const LINK = 'https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc';
// t: title (100 letters at most). i: the first lines. h: the word over the contents. c: 0:00 and d1 … d8. n: the numbered history. s: where the screens come from ({v} version, {d} day).
const ESN = 'También verás el historial numerado: escribe #4 + {vat} y vuelve a usar cualquier resultado, como en una hoja de cálculo.', ESS = 'Las pantallas y los resultados son de la aplicación, versión {v}. El cambio de moneda es el del {d}.';
const ESI = 'QCalc es una calculadora científica para Android que sirve para trabajar, estudiar y hacer las cuentas de todos los días. Resuelve ecuaciones paso a paso, calcula derivadas e integrales, dibuja gráficas de funciones y muestra fracciones y raíces exactas, junto con su valor decimal.';
const Y = {
  'es-419': { t: 'Calculadora científica QCalc: ecuaciones paso a paso, gráficas, hasta 200 mil cifras y cálculos TI', i: 'Precisión de hasta 200 mil cifras (QCalc Pro). ' + ESI + ' También incluye herramientas para profesionales de TI: subredes, binario y punto flotante, algoritmos, expresiones regulares y sistemas embebidos.', h: 'Contenido:', n: ESN, s: ESS,
    c: ['QCalc en 30 segundos: trabajo, estudio y casa', 'Fracciones y raíces exactas', 'Precisión de hasta 200 mil cifras (QCalc Pro)', 'Ecuaciones paso a paso con la fórmula general', 'Derivadas e integrales', 'Gráficas de funciones: recta tangente y área bajo la curva', 'Gráficas 3D (con QCalc Pro)', 'Conversor de unidades y monedas', 'Descuentos, impuestos y dividir la cuenta', 'Cálculos de TI: subredes (VLSM) y SLA', 'Binario y punto flotante (IEEE 754)', 'Algoritmos de ordenamiento paso a paso', 'Expresiones regulares en diagrama', 'Sistemas embebidos: error de baudios', 'Circuitos lógicos y tablas de verdad'] },
  'es-ES': { t: 'Calculadora científica QCalc: ecuaciones paso a paso, derivadas, integrales y gráficas', i: ESI, h: 'Contenido:', n: ESN, s: ESS,
    c: ['QCalc en 30 segundos: trabajo, estudio y casa', 'Fracciones y raíces exactas', 'Ecuaciones paso a paso con la fórmula general', 'Derivadas e integrales', 'Gráficas de funciones: recta tangente y área bajo la curva', 'Gráficas 3D (con QCalc Pro)', 'Conversor de unidades y monedas', 'Descuentos, IVA y dividir la cuenta', 'Circuitos lógicos y tablas de verdad'] },
  'en-US': { t: 'QCalc scientific calculator: equations step by step, derivatives, integrals and graphs', h: 'In this video:',
    i: 'QCalc is a scientific calculator for Android, made for work, for school and for everyday math. It solves equations step by step, finds derivatives and integrals, draws graphs of functions, and gives exact fractions and roots next to their decimal value.',
    c: ['QCalc in 30 seconds: work, school and everyday use', 'Exact fractions and roots', 'Equations step by step with the quadratic formula', 'Derivatives and integrals', 'Graphs of functions: tangent line and area under the curve', '3D graphs (with QCalc Pro)', 'Unit and currency converter', 'Discounts, tax and splitting the bill', 'Logic circuits and truth tables'],
    n: 'You will also see the numbered history: type #4 + {vat} and use any earlier answer again, as in a spreadsheet.', s: 'The screens and the answers are from the app itself, version {v}. The exchange rate is from {d}.' },
  ja: { t: '関数電卓 QCalc：方程式の途中式、微分・積分、グラフ、最大 20 万桁の計算、IT エンジニアの道具', h: '目次：',
    i: '最大 20 万桁まで正確に計算（QCalc Pro）。QCalc は、仕事にも、学校にも、毎日の計算にも使える Android の関数電卓です。方程式を途中式つきで解き、微分・積分を計算し、関数のグラフを描きます。分数やルートは正確な形のまま、小数の値と一緒に表示します。サブネット分割、2 進数と浮動小数点数、ソート、正規表現、組込みなど、IT エンジニア向けの道具もそろっています。',
    c: ['30 秒で分かる QCalc：仕事・学校・毎日の計算', '分数とルートの正確な計算', '最大 20 万桁まで正確に計算（QCalc Pro）', '方程式の途中式（解の公式）', '微分と積分', '関数のグラフ：接線と、曲線の下の面積', '3D グラフ（QCalc Pro）', '単位と通貨の換算', '割引・税込み・割り勘', 'IT エンジニアの計算：サブネット分割（VLSM）と SLA', '2 進数と浮動小数点数（IEEE 754）', 'ソートの動き', '正規表現の図と一致の確認', '組込み：ボーレート誤差', '論理回路と真理値表'],
    n: '履歴には番号が付きます。#4 + {vat} と打てば、前の答えを表計算のように使えます。', s: '画面と答えは、アプリ（{v}）が実際に出したものです。通貨は {d}のレートです。' },
  'pt-BR': { t: 'Calculadora científica QCalc: equações passo a passo, derivadas, integrais e gráficos', h: 'Conteúdo:',
    i: 'QCalc é uma calculadora científica para Android que serve para o trabalho, para a escola e para as contas do dia a dia. Resolve equações passo a passo, calcula derivadas e integrais, desenha gráficos de funções e mostra frações e raízes exatas, junto com o valor decimal.',
    c: ['QCalc em 30 segundos: trabalho, escola e casa', 'Frações e raízes exatas', 'Equações passo a passo com a fórmula de Bhaskara', 'Derivadas e integrais', 'Gráficos de funções: reta tangente e área sob a curva', 'Gráficos 3D (com o QCalc Pro)', 'Conversor de unidades e moedas', 'Descontos, impostos e divisão da conta', 'Circuitos lógicos e tabelas-verdade'],
    n: 'Você também vai ver o histórico numerado: digite #4 + {vat} e reutilize qualquer resultado, como em uma planilha.', s: 'As telas e os resultados são do próprio aplicativo, versão {v}. O câmbio é o de {d}.' },
  de: { t: 'Wissenschaftlicher Taschenrechner QCalc: Gleichungen mit Rechenweg, Ableitungen, Integrale, Graphen', h: 'Inhalt:',
    i: 'QCalc ist ein wissenschaftlicher Taschenrechner für Android: für Beruf, Schule und das tägliche Rechnen. Er löst Gleichungen mit Rechenweg, berechnet Ableitungen und Integrale, zeichnet Funktionsgraphen und zeigt Brüche und Wurzeln exakt, zusammen mit dem Dezimalwert.',
    c: ['QCalc in 30 Sekunden: Beruf, Schule und Alltag', 'Brüche und Wurzeln exakt', 'Quadratische Gleichungen mit Rechenweg', 'Ableitungen und Integrale', 'Funktionsgraphen: Tangente und Fläche unter der Kurve', '3D-Graphen (mit QCalc Pro)', 'Einheiten und Währungen umrechnen', 'Rabatt, Steuer und geteilte Rechnung', 'Logikschaltungen und Wahrheitstabellen'],
    n: 'Dazu der nummerierte Verlauf: #4 + {vat} eintippen und jedes Ergebnis weiterverwenden, wie in einer Tabellenkalkulation.', s: 'Bildschirmansichten und Ergebnisse stammen aus der App selbst, Version {v}. Der Wechselkurs ist der vom {d}.' },
  fr: { t: 'Calculatrice scientifique QCalc : équations étape par étape, dérivées, intégrales, courbes', h: 'Au sommaire :',
    i: 'QCalc est une calculatrice scientifique pour Android, pour le travail, les études et les calculs de tous les jours. Elle résout les équations étape par étape, calcule les dérivées et les intégrales, trace les courbes de fonctions et donne les fractions et les racines exactes, avec leur valeur décimale.',
    c: ['QCalc en 30 secondes : travail, études et maison', 'Fractions et racines exactes', 'Équations étape par étape avec le discriminant', 'Dérivées et intégrales', 'Courbes de fonctions : tangente et aire sous la courbe', 'Graphiques 3D (avec QCalc Pro)', 'Convertisseur d’unités et de devises', 'Remises, TVA et addition à partager', 'Circuits logiques et tables de vérité'],
    n: 'Vous verrez aussi l’historique numéroté : tapez #4 + {vat} et réutilisez chaque résultat, comme dans un tableur.', s: 'Les captures d’écran et les résultats viennent de l’application, version {v}. Le taux de change est celui du {d}.' },
  it: { t: 'Calcolatrice scientifica QCalc: equazioni passo passo, derivate, integrali e grafici', h: 'Contenuto:',
    i: 'QCalc è una calcolatrice scientifica per Android, per il lavoro, lo studio e i conti di ogni giorno. Risolve equazioni passo passo, calcola derivate e integrali, disegna grafici di funzioni e mostra frazioni e radici esatte, insieme al valore decimale.',
    c: ['QCalc in 30 secondi: lavoro, studio e casa', 'Frazioni e radici esatte', 'Equazioni passo passo con la formula risolutiva', 'Derivate e integrali', 'Grafici di funzioni: retta tangente e area sotto la curva', 'Grafici 3D (con QCalc Pro)', 'Convertitore di unità e valute', 'Sconti, IVA e conto da dividere', 'Circuiti logici e tabelle di verità'],
    n: 'Vedrai anche la cronologia numerata: scrivi #4 + {vat} e riusa ogni risultato, come in un foglio di calcolo.', s: 'Le schermate e i risultati sono dell’app stessa, versione {v}. Il cambio è quello del {d}.' },
  id: { t: 'Kalkulator ilmiah QCalc: persamaan langkah demi langkah, turunan, integral, dan grafik', h: 'Isi video:',
    i: 'QCalc adalah kalkulator ilmiah untuk Android, untuk kerja, sekolah, dan hitungan sehari-hari. QCalc menyelesaikan persamaan langkah demi langkah, menghitung turunan dan integral, menggambar grafik fungsi, serta menampilkan pecahan dan akar yang eksak bersama nilai desimalnya.',
    c: ['QCalc dalam 30 detik: kerja, sekolah, dan sehari-hari', 'Pecahan dan akar eksak', 'Persamaan langkah demi langkah dengan rumus kuadrat', 'Turunan dan integral', 'Grafik fungsi: garis singgung dan luas di bawah kurva', 'Grafik 3D (dengan QCalc Pro)', 'Konversi satuan dan mata uang', 'Diskon, pajak, dan bagi tagihan', 'Rangkaian logika dan tabel kebenaran'],
    n: 'Ada juga riwayat bernomor: ketik #4 + {vat} dan pakai lagi setiap hasil, seperti di spreadsheet.', s: 'Layar dan hasilnya berasal dari aplikasi versi {v}. Kurs yang dipakai adalah kurs {d}.' },
  ko: { t: '공학용 계산기 QCalc: 방정식 풀이 과정, 미분·적분, 함수 그래프, 분수 계산, 단위 변환', h: '목차:',
    i: 'QCalc은 업무, 학교, 일상 계산에 두루 쓸 수 있는 Android용 공학용 계산기입니다. 방정식을 풀이 과정과 함께 풀고, 미분과 적분을 계산하고, 함수 그래프를 그립니다. 분수와 루트는 정확한 형태 그대로 소수 값과 함께 보여 줍니다.',
    c: ['30초로 보는 QCalc: 업무, 학교, 일상', '분수와 루트의 정확한 계산', '방정식 풀이 과정(근의 공식)', '미분과 적분', '함수 그래프: 접선과 곡선 아래 넓이', '3D 그래프(QCalc Pro)', '단위와 통화 변환', '할인, 부가세, 나눠 내기', '논리 회로와 진리표'],
    n: '기록에는 번호가 붙습니다. #4 + {vat}처럼 입력하면 앞의 답을 스프레드시트처럼 다시 쓸 수 있습니다.', s: '화면과 답은 앱({v})에 실제로 표시된 것입니다. 환율은 {d} 기준입니다.' },
  'zh-TW': { t: '工程計算機 QCalc：方程式解題步驟、微分、積分、函數圖形、分數計算、單位換算', h: '影片內容：',
    i: 'QCalc 是 Android 上的工程計算機，工作、學校和日常計算都適用。它能附步驟解方程式、計算微分與積分、畫出函數圖形，分數和根號都保持精確，同時附上小數值。',
    c: ['30 秒認識 QCalc：工作、學校、日常', '分數與根號的精確計算', '方程式的解題步驟（公式解）', '微分與積分', '函數圖形：切線與曲線下的面積', '3D 圖形（QCalc Pro）', '單位與貨幣換算', '折扣、稅金、分帳', '邏輯電路與真值表'],
    n: '歷史紀錄有編號：輸入 #4 + {vat}，前面的答案都能像試算表一樣再用。', s: '畫面與答案都來自 {v} 版的應用程式本身。匯率為 {d}的匯率。' },
};
const M_ = require('./more.cjs')[ID]; if (M_.i) { const q = Y[ID]; q.t = M_.t; const sp = /ja|zh/.test(ID) ? '' : ' '; q.i = M_.i[0] + sp + q.i + sp + M_.i[1]; q.c = [q.c[0], q.c[1], M_.c[0], ...q.c.slice(2, 8), ...M_.c.slice(1), q.c[8]]; } // (d9 is shown after d1, d10 … d14 before d8)
const y = Y[ID], day = new Intl.DateTimeFormat(V[ID].locale, { dateStyle: 'long', timeZone: V[ID].tz }).format(new Date(DAY)), fill = (s) => s.replace('{vat}', V[ID].vat).replace('{v}', VER).replace('{d}', day);
if (Array.from(y.t).length > 100 || y.c.length !== Object.keys(T).filter((k) => k === 'open' || /^d\d+$/.test(k)).length) throw new Error('title or contents of ' + ID);
const PARTS = Object.keys(T).filter((k) => k === 'open' || /^d\d+$/.test(k));
const at = PARTS.map((k) => T[k][0] / 30), time = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s) % 60).padStart(2, '0');
at.forEach((s, i) => { if (i && s - at[i - 1] < 10) throw new Error('a part of less than 10 seconds: YouTube makes no chapters'); });
fs.writeFileSync(OUT, `# YouTube — QCalc ${VER}, the long video (${ID})

Registered in YouTube and Google Play by the reviewer, after the owner's yes. The video is \`video-long.mp4\`, the subtitle file \`subtitles.srt\`. The cover is \`store/growth-1226/${ID}/video-cover-1280x720.jpg\` (branch store/growth-1226).

## Title

${y.t}

## Description

\`\`\`
${y.i}

${y.h}
${y.c.map((c, i) => time(at[i]) + ' ' + c).join('\n')}

${fill(y.n)}

${fill(y.s)}

Google Play: ${LINK}
\`\`\`
`); console.log(ID, 'title', Array.from(y.t).length);
