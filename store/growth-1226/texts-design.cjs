// The words on the pictures of the design chosen on 12-27. The headline: words one types into the search of Google Play (the same as in store/texts-1226).
// No price, rank, "free", other app's or maker's name. {vat}: the rate of the country in texts.cjs. big: the big picture; p: the telephone 1–8.
const es = (tax) => ({ lang: 'es', big: [['Calculadora', 'científica'], 'Paso a paso · gráficas · sin conexión'], p: {
  1: [['Calculadora', 'científica'], 'Fracciones exactas, sin conexión'],
  2: [['Resuelve', 'paso a paso'], 'Ecuaciones, derivadas e integrales'],
  3: [['¿Cuánto hay que', 'vender para ganar?'], 'Cambia el precio y míralo en la gráfica'],
  4: [['Cuentas del', 'día a día'], 'Divide la cuenta y calcula descuentos e ' + tax],
  5: [['Gráficas', 'en 2D y 3D'], 'Ceros, tangentes y áreas. 3D con QCalc Pro'],
  6: [['Conversor', 'de unidades'], 'Longitud, temperatura, monedas y más'],
  7: [['Historial como', 'hoja de cálculo'], 'Escribe #4 + {vat} y sigue la cuenta'],
  8: [['Ingeniería', 'e informática'], 'Circuitos, tablas de verdad, subredes'] } });
const en = (tax) => ({ lang: 'en', big: [['Scientific', 'calculator'], 'Step by step · graphs · offline'], p: {
  1: [['Scientific', 'calculator'], 'Exact fractions. Works offline'],
  2: [['Step-by-step', 'solutions'], 'Equations, derivatives and integrals'],
  3: [['How many sales', 'to break even?'], 'Change the price and see it on the graph'],
  4: [['Everyday', 'calculations'], 'Bill splitting, discounts and ' + tax],
  5: [['Graphs', 'in 2D and 3D'], 'Zeros, tangents and areas. 3D with QCalc Pro'],
  6: [['Unit', 'converter'], 'Length, temperature, currencies and more'],
  7: [['History works like', 'a spreadsheet'], 'Type #4 + {vat} to keep calculating'],
  8: [['Engineering', 'and IT tools'], 'Circuits, truth tables, subnets'] } });
const D = {
  'es-419': es('impuestos'), 'es-ES': es('IVA'), 'en-US': en('sales tax'), 'en-GB': en('VAT'),
  ja: { lang: 'ja', big: [['関数電卓'], '途中式もグラフも。ネットなしで使えます'], p: {
    1: [['関数電卓'], '分数のまま計算。ネットなしで使えます'], 2: [['途中式が', '見える'], '方程式・微分・積分'], 3: [['いくつ売れば', '利益が出る？'], '価格を変えて、グラフで確かめる'], 4: [['毎日の', '計算に'], '割り勘・割引・消費税'],
    5: [['2D と 3D の', 'グラフ'], '零点・接線・面積。3D は QCalc Pro'], 6: [['単位換算', '通貨換算'], '長さ・温度・重さ・通貨など'], 7: [['履歴を', '表計算のように'], '#4 + {vat} と打って、続きを計算'], 8: [['工学と IT の', '計算に'], '論理回路・真理値表・サブネット'] } },
  'pt-BR': { lang: 'pt-BR', big: [['Calculadora', 'científica'], 'Passo a passo · gráficos · sem internet'], p: {
    1: [['Calculadora', 'científica'], 'Frações exatas, sem internet'], 2: [['Resolve', 'passo a passo'], 'Equações, derivadas e integrais'], 3: [['Quanto vender', 'para lucrar?'], 'Mude o preço e veja no gráfico'], 4: [['Contas do', 'dia a dia'], 'Divida a conta, calcule descontos e impostos'],
    5: [['Gráficos', 'em 2D e 3D'], 'Zeros, tangentes e áreas. 3D com QCalc Pro'], 6: [['Conversor', 'de unidades'], 'Comprimento, temperatura, moedas e mais'], 7: [['Histórico como', 'uma planilha'], 'Digite #4 + {vat} e continue a conta'], 8: [['Engenharia', 'e informática'], 'Circuitos, tabelas-verdade, sub-redes'] } },
  de: { lang: 'de', big: [['Wissenschaftlicher', 'Taschenrechner'], 'Rechenweg · Graphen · offline'], p: {
    1: [['Wissenschaftlicher', 'Taschenrechner'], 'Rechnet exakt mit Brüchen, auch offline'], 2: [['Rechenweg', 'Schritt für Schritt'], 'Gleichungen, Ableitungen, Integrale'], 3: [['Ab wann', 'mache ich Gewinn?'], 'Preis ändern, am Graphen ablesen'], 4: [['Rechnen', 'im Alltag'], 'Rechnung teilen, Rabatte, Mehrwertsteuer'],
    5: [['Graphen', 'in 2D und 3D'], 'Nullstellen, Tangenten, Flächen. 3D mit QCalc Pro'], 6: [['Einheiten', 'umrechnen'], 'Länge, Temperatur, Währungen und mehr'], 7: [['Verlauf wie eine', 'Tabellenkalkulation'], '#4 + {vat} eintippen und weiterrechnen'], 8: [['Für Technik', 'und Informatik'], 'Schaltungen, Wahrheitstabellen, Subnetze'] } },
  fr: { lang: 'fr', big: [['Calculatrice', 'scientifique'], 'Étape par étape · graphiques · hors ligne'], p: {
    1: [['Calculatrice', 'scientifique'], 'Fractions exactes, même hors ligne'], 2: [['Résolution', 'étape par étape'], 'Équations, dérivées et intégrales'], 3: [['Combien vendre', 'pour être rentable ?'], 'Changez le prix et regardez le graphique'], 4: [['Calculs', 'du quotidien'], 'Partage de l’addition, remises, TVA'],
    5: [['Graphiques', 'en 2D et 3D'], 'Zéros, tangentes et aires. 3D avec QCalc Pro'], 6: [['Convertisseur', 'd’unités'], 'Longueur, température, devises et plus'], 7: [['Historique', 'façon tableur'], 'Tapez #4 + {vat} et continuez le calcul'], 8: [['Ingénierie', 'et informatique'], 'Circuits, tables de vérité, sous-réseaux'] } },
  it: { lang: 'it', big: [['Calcolatrice', 'scientifica'], 'Passo dopo passo · grafici · offline'], p: {
    1: [['Calcolatrice', 'scientifica'], 'Frazioni esatte, anche offline'], 2: [['Risolve', 'passo dopo passo'], 'Equazioni, derivate e integrali'], 3: [['Quanto vendere', 'per guadagnare?'], 'Cambia il prezzo e leggi il grafico'], 4: [['I conti di', 'ogni giorno'], 'Conto diviso, sconti e IVA'],
    5: [['Grafici', 'in 2D e 3D'], 'Zeri, tangenti e aree. 3D con QCalc Pro'], 6: [['Convertitore', 'di unità'], 'Lunghezza, temperatura, valute e altro'], 7: [['Cronologia come un', 'foglio di calcolo'], 'Scrivi #4 + {vat} e continua il calcolo'], 8: [['Ingegneria', 'e informatica'], 'Circuiti, tabelle di verità, sottoreti'] } },
  id: { lang: 'id', big: [['Kalkulator', 'ilmiah'], 'Langkah demi langkah · grafik · offline'], p: {
    1: [['Kalkulator', 'ilmiah'], 'Pecahan eksak, bisa tanpa internet'], 2: [['Langkah', 'demi langkah'], 'Persamaan, turunan, dan integral'], 3: [['Jual berapa', 'supaya untung?'], 'Ubah harga, lihat di grafik'], 4: [['Hitungan', 'sehari-hari'], 'Bagi tagihan, diskon, pajak'],
    5: [['Grafik', '2D dan 3D'], 'Akar, garis singgung, luas. 3D dengan QCalc Pro'], 6: [['Konversi', 'satuan'], 'Panjang, suhu, mata uang, dan lainnya'], 7: [['Riwayat seperti', 'spreadsheet'], 'Ketik #4 + {vat} lalu lanjutkan hitungan'], 8: [['Teknik dan', 'informatika'], 'Rangkaian, tabel kebenaran, subnet'] } },
  ko: { lang: 'ko', big: [['공학용', '계산기'], '풀이 과정 · 그래프 · 오프라인'], p: {
    1: [['공학용', '계산기'], '분수 그대로 정확하게, 오프라인에서도 사용'], 2: [['풀이 과정을', '한 단계씩'], '방정식 · 미분 · 적분'], 3: [['몇 개 팔아야', '이익이 날까?'], '가격을 바꿔 그래프로 확인'], 4: [['매일 쓰는', '계산'], '더치페이 · 할인 · 세금'],
    5: [['2D·3D', '그래프'], '근 · 접선 · 넓이. 3D는 QCalc Pro'], 6: [['단위 변환', '환율 계산'], '길이 · 온도 · 무게 · 통화'], 7: [['스프레드시트처럼', '쓰는 기록'], '#4 + {vat}를 입력해 이어서 계산'], 8: [['공학과 IT', '계산'], '논리 회로 · 진리표 · 서브넷'] } },
  'zh-TW': { lang: 'zh-TW', big: [['工程計算機'], '逐步解題・圖形・離線可用'], p: {
    1: [['工程', '計算機'], '分數保持精確，離線可用'], 2: [['逐步', '解題過程'], '方程式、微分、積分'], 3: [['賣出多少', '才有利潤？'], '調整價格，在圖形上查看'], 4: [['日常', '計算'], '分攤帳單、折扣、稅金'],
    5: [['2D 與 3D', '函數圖形'], '零點、切線、面積。3D 需要 QCalc Pro'], 6: [['單位換算', '匯率換算'], '長度、溫度、重量、貨幣'], 7: [['像試算表一樣的', '歷史紀錄'], '輸入 #4 + {vat} 就能接著算'], 8: [['工程與', '資訊計算'], '邏輯電路、真值表、子網路'] } },
};
module.exports = { D };
