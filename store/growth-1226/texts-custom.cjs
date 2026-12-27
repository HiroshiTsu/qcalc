// The words of the pictures of the custom store listings: it, for people who search for subnets, binary or truth tables; cad, for those who search for DXF, STEP or STL. en-US and ja.
// The rules are those of texts-design.cjs: no price, rank, "free" or another app's or maker's name; QCalc Pro where a function belongs to it.
// W: the subnets asked for (400, 200, 50 and 2 addresses), as an office of the country may call them
const host = (a, b, c, d) => ({ hosts: `${a} 400\n${b} 200\n${c} 50\n${d} 2` }), EN = host('Office', 'Sales', 'Lab', 'WAN link'), ES = host('Oficina', 'Ventas', 'Laboratorio', 'Enlace WAN');
const W = { 'en-US': EN, 'en-GB': EN, ja: host('本社', '営業所', '開発室', 'WAN'), 'es-419': ES, 'es-ES': ES, 'pt-BR': host('Escritório', 'Vendas', 'Laboratório', 'Link WAN'), de: host('Büro', 'Vertrieb', 'Labor', 'WAN'), fr: host('Bureau', 'Ventes', 'Labo', 'Liaison WAN'),
  it: host('Ufficio', 'Vendite', 'Laboratorio', 'Link WAN'), id: host('Kantor', 'Penjualan', 'Lab', 'Tautan WAN'), ko: host('본사', '영업소', '개발실', 'WAN'), 'zh-TW': host('總公司', '分公司', '研發室', 'WAN') };
// N: how many digits, as it is written in the language (the application says it short on its bar: 200000 dig)
const UNIT = { en: ' digits', ja: ' 桁', es: ' cifras', 'pt-BR': ' algarismos', de: ' Stellen', fr: ' chiffres', it: ' cifre', id: ' digit', ko: '자리', 'zh-TW': ' 位' }, { V } = require('./texts.cjs'), N = (id, n) => n.toLocaleString(V[id].locale).replace(/\u202f/g, '\u00a0') + UNIT[D[id].lang];
// K: the pictures of each listing in their order: the scene of shoot-custom.cjs, or main:<n>, the picture n of the telephone in the main listing. t: its words, where they are not those named as the scene. c: the colour (as in compose-design.cjs).
// pro: the badge. add: the two of D-202 (12-27) in the main listings, 7 and 8 of the telephone and of the tablets.
const DIGITS = { k: 'digits', c: 7, pro: 1 }, TOOLS = { k: 'subnet', t: 'tools', c: 8 };
const K = {
  it: { p: [Object.assign({}, TOOLS, { c: 1 }), DIGITS, { k: 'bases', c: 2 }, { k: 'circuit', c: 8 }, { k: 'karnaugh', c: 4 }, { k: 'regex', c: 5 }, { k: 'compl', c: 6 }, { main: 1 }], big: 'subnet' },
  cad: { p: [{ k: 'dxf', c: 1, pro: 1 }, { k: 'step', c: 7, pro: 1 }, { k: 'profile', c: 3, pro: 1 }, { k: 'solid', c: 2 }, { k: 'protractor', c: 4 }, { main: 6 }, DIGITS, { main: 1 }], big: 'step' },
  add: { p: [Object.assign({ n: 7 }, DIGITS), Object.assign({ n: 8 }, TOOLS)] } };
const D = {
  'en-US': { lang: 'en', big: { it: [['Subnet and', 'IT calculator'], 'Binary · truth tables · regex'], cad: [['Measure', 'CAD files'], 'DXF · STEP · STL with QCalc Pro'] }, p: {
    digits: [['Up to 200,000', 'digits'], 'π or √2 to as many digits as you choose'], tools: [['Tools for', 'IT engineers'], 'Subnets, binary, truth tables, regex'],
    subnet: [['Subnet', 'calculator'], 'IPv4, IPv6 and VLSM, with the steps'], bases: [['Binary, hex', 'and decimal'], 'Bases 2 to 36, step by step'], circuit: [['Logic circuits,', 'truth tables'], 'Type an expression and see its gates'],
    karnaugh: [['Karnaugh map', 'solver'], 'The shortest expression, step by step'], regex: [['Regex', 'tester'], 'See what a pattern means and matches'], compl: [['Two’s', 'complement'], 'Negative numbers in binary. IEEE 754 too'],
    dxf: [['Measure', 'DXF drawings'], 'Distances, angles, circles and areas'], step: [['STEP and STL', 'models in 3D'], 'Size, holes, volume and weight'], profile: [['Turned parts', 'and vessels'], 'Volume and weight from the profile'],
    solid: [['Volume', 'of solids'], 'Cylinder, cone, box, sphere, tanks'], protractor: [['Ruler and', 'protractor'], 'On your screen. Set it once with a coin'] } },
  ja: { lang: 'ja', big: { it: [['IT の計算'], 'サブネット・2 進数・真理値表'], cad: [['CAD の図面を', '測る'], 'DXF・STEP・STL（QCalc Pro）'] }, p: {
    digits: [['最大 20 万桁まで', '正確に'], '円周率も √2 も、好きな桁数で'], tools: [['IT エンジニアの', '計算に'], 'サブネット・2 進数・真理値表・正規表現'],
    subnet: [['サブネットの', '計算'], 'IPv4・IPv6・VLSM。途中式つき'], bases: [['2 進・16 進の', '基数変換'], '2〜36 進に対応。途中式つき'], circuit: [['論理回路と', '真理値表'], '式を入力すると、ゲートの図になります'],
    karnaugh: [['カルノー図で', '簡略化'], '最も短い論理式を、途中式つきで'], regex: [['正規表現の', 'テスト'], '正規表現の読み方と、一致した部分を表示'], compl: [['2 の補数の', '計算'], '負の数の 2 進表現。IEEE 754 にも対応'],
    dxf: [['DXF の図面を', '測る'], '距離・角度・円の直径・面積'], step: [['STEP・STL を', '3D で開く'], '寸法・穴の直径・体積・重さ'], profile: [['軸や容器の', '体積と重さ'], '輪郭の寸法を入れるだけ'],
    solid: [['立体の', '体積計算'], '円柱・円錐・直方体・球・タンク'], protractor: [['画面で使う', '定規と分度器'], '硬貨で一度合わせれば、すぐ測れます'] } },
  ...Object.fromEntries(Object.entries({
    'es-419': ['es', [['Hasta 200 mil', 'cifras'], 'π o √2, con las cifras que elijas'], [['Herramientas', 'para TI'], 'Subredes, binario, tablas de verdad, regex']],
    'es-ES': ['es', [['Hasta 200 mil', 'cifras'], 'π o √2, con las cifras que elijas'], [['Herramientas', 'para TI'], 'Subredes, binario, tablas de verdad, regex']],
    'en-GB': ['en', [['Up to 200,000', 'digits'], 'π or √2 to as many digits as you choose'], [['Tools for', 'IT engineers'], 'Subnets, binary, truth tables, regex']],
    'pt-BR': ['pt-BR', [['Até 200 mil', 'algarismos'], 'π ou √2, com quantos algarismos você quiser'], [['Ferramentas', 'para TI'], 'Sub-redes, binário, tabelas-verdade, regex']],
    de: ['de', [['Bis zu 200.000', 'Stellen'], 'π oder √2 mit frei wählbarer Stellenzahl'], [['Werkzeuge', 'für die IT'], 'Subnetze, Binärzahlen, Wahrheitstabellen, Regex']],
    fr: ['fr', [['Jusqu’à 200 000', 'chiffres'], 'π ou √2, avec autant de chiffres que vous voulez'], [['Outils pour', 'l’informatique'], 'Sous-réseaux, binaire, tables de vérité, regex']],
    it: ['it', [['Fino a 200.000', 'cifre'], 'π o √2, con quante cifre vuoi'], [['Strumenti per', 'l’informatica'], 'Sottoreti, binario, tabelle di verità, regex']],
    id: ['id', [['Hingga 200.000', 'digit'], 'π atau √2 dengan jumlah digit pilihan Anda'], [['Alat hitung', 'untuk TI'], 'Subnet, biner, tabel kebenaran, regex']],
    ko: ['ko', [['최대 20만 자리까지', '정확하게'], 'π도 √2도 원하는 자릿수로'], [['IT 엔지니어를', '위한 계산'], '서브넷 · 2진수 · 진리표 · 정규 표현식']],
    'zh-TW': ['zh-TW', [['最高 20 萬位', '精確計算'], '圓周率與 √2，位數可自選'], [['IT 工程師的', '計算工具'], '子網路、二進位、真值表、正規表示式']],
  }).map(([k, [lang, digits, tools]]) => [k, { lang, p: { digits, tools } }])),
};
module.exports = { W, K, D, N };
