// The words of the pictures of the custom store listings: it, for people who search for subnets, binary or truth tables; cad, for those who search for DXF, STEP or STL. en-US and ja.
// The rules are those of texts-design.cjs: no price, rank, "free" or another app's or maker's name; QCalc Pro where a function belongs to it.
// W: what is typed. hosts: the subnets asked for; upto: the answer on the card ends before this
const W = { 'en-US': { hosts: 'Office 400\nSales 200\nLab 50\nWAN link 2', upto: ',' }, ja: { hosts: '本社 400\n営業所 200\n開発室 50\nWAN 2', upto: '、' }, 'es-419': { hosts: 'Oficina 400\nVentas 200\nLaboratorio 50\nEnlace WAN 2', upto: ',' } };
// K: the pictures of each listing in their order: the scene of shoot-custom.cjs, or main:<n>, the picture n of the telephone in the main listing. t: its words, where they are not those named as the scene. c: the colour (as in compose-design.cjs).
// pro: the badge. add: the two of D-202 (12-27 14:03) for the main listing, 7 and 8 of the telephone and of the tablets; 8b is another card for the 8, to choose from.
const DIGITS = { k: 'digits', c: 7, pro: 1 }, TOOLS = { k: 'subnet', t: 'tools', c: 8 };
const K = {
  it: { p: [Object.assign({}, TOOLS, { c: 1 }), DIGITS, { k: 'bases', c: 2 }, { k: 'circuit', c: 8 }, { k: 'karnaugh', c: 4 }, { k: 'regex', c: 5 }, { k: 'compl', c: 6 }, { main: 1 }], big: 'subnet' },
  cad: { p: [{ k: 'dxf', c: 1, pro: 1 }, { k: 'step', c: 7, pro: 1 }, { k: 'profile', c: 3, pro: 1 }, { k: 'solid', c: 2 }, { k: 'protractor', c: 4 }, { main: 6 }, { main: 7 }, { main: 1 }], big: 'step' },
  add: { p: [Object.assign({ n: 7 }, DIGITS), Object.assign({ n: 8 }, TOOLS), { n: '8b', k: 'circuit', t: 'tools', c: 8 }] } };
const D = {
  'en-US': { lang: 'en', big: { it: [['Subnet and', 'IT calculator'], 'Binary · truth tables · regex'], cad: [['Measure', 'CAD files'], 'DXF · STEP · STL with QCalc Pro'] }, p: {
    digits: [['Up to 200,000', 'digits'], 'More than 1000 with QCalc Pro'], tools: [['Tools for', 'IT engineers'], 'Subnets, binary, truth tables, regex'],
    subnet: [['Subnet', 'calculator'], 'IPv4, IPv6 and VLSM, with the steps'], bases: [['Binary, hex', 'and decimal'], 'Bases 2 to 36, with the steps'], circuit: [['Logic circuits,', 'truth tables'], 'Type the expression, see the gates'],
    karnaugh: [['Karnaugh map', 'solver'], 'The shortest expression, with the steps'], regex: [['Regex', 'tester'], 'See how it reads and what it matches'], compl: [['Two’s', 'complement'], 'Negative numbers in bits, and IEEE 754'],
    dxf: [['Measure', 'DXF drawings'], 'Distances, angles, circles and areas'], step: [['STEP and STL', 'in 3D'], 'Size, holes, volume and weight'], profile: [['Turned parts', 'and vessels'], 'Volume and weight from the profile'],
    solid: [['Volume', 'of solids'], 'Cylinder, cone, box, sphere, tanks'], protractor: [['Ruler and', 'protractor'], 'On the screen, set once with a coin'] } },
  ja: { lang: 'ja', big: { it: [['IT の計算'], 'サブネット・2 進数・真理値表'], cad: [['CAD の図面を', '測る'], 'DXF・STEP・STL（QCalc Pro）'] }, p: {
    digits: [['最大 20 万桁まで', '正確に'], '1000 桁を超えて 20 万桁までは QCalc Pro'], tools: [['IT エンジニアの', '道具'], 'サブネット・2 進数・真理値表・正規表現'],
    subnet: [['サブネットの', '計算'], 'IPv4・IPv6・VLSM。途中式つき'], bases: [['2 進・16 進の', '基数変換'], '2〜36 進。途中式つき'], circuit: [['論理回路と', '真理値表'], '式を打つと、ゲートの図になります'],
    karnaugh: [['カルノー図で', '簡略化'], '一番短い式を、途中式つきで'], regex: [['正規表現の', 'テスト'], '読み方と、一致した文字が見えます'], compl: [['2 の補数の', '計算'], '負の数のビット、IEEE 754 も'],
    dxf: [['DXF の図面を', '測る'], '距離・角度・円の直径・面積'], step: [['STEP・STL を', '3D で開く'], '寸法・穴の直径・体積・重さ'], profile: [['軸や容器の', '体積と重さ'], '輪郭の寸法を入れるだけ'],
    solid: [['立体の', '体積計算'], '円柱・円錐・直方体・球・タンク'], protractor: [['画面の', '定規と分度器'], '硬貨で一度合わせて、すぐ測れます'] } },
  'es-419': { lang: 'es', p: { digits: [['200 mil cifras', 'de precisión'], 'Tú eliges cuántas. Más de 1000: QCalc Pro'], tools: [['Herramientas', 'para TI'], 'Subredes, binario, tablas de verdad, regex'] } },
};
module.exports = { W, K, D };
