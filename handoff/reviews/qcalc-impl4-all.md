# ソース全体の見直し（付録 D）：QCalc実装4 の範囲（2026-12-22、途中）

基点：integration/2.2.1 ab9aecb1。

## 読んだ所・まだの所

- 見張りの広げ（最初の仕事）：済み。refactor/guards-scripts-221。app.js 以外で新しく数えた所は、世代番号 11、時計 41、エンジンへの頼み 7、覚え 86、直の保存 3、待ちの後の書き込み 2＋3、名前が cache の覚え 1、数の比べ 7、式の正規表現 66。
- 通して読んだ：cadp.js（DXF・STL・OBJ・PLY・断面・網目）、cad.js の読み込み・SVG・2D の表示と計測、tech.js、realview.js、math3d.js、mltex.js の前半。
- 値を確かめた：26 の道具の 150 の計算を、小数点の書き方 3 通りで比べた。prob・sysperf・mgmt・emb・coding・ml・algo の 77 の例の答えは見て確かめた。手で計算し直したのは約 30、SciPy で合わせたのは 5（t 検定、相関、χ²、検出力、NPV と IRR）。どれも合っていた。
- 乱数で答え合わせをした（自前の計算、Python、JavaScript と比べる）：it.js の集合・論理・最小化・正規表現・オートマトン・グラフ・PERT・順序機械、it-algo・it-code・it-num・it-nt・it-sys・it-emb・it-syn・it-circ・it-test・it-prac・it-prob の計算の関数、約 6 万件。道具が書くコードは動かして比べた。
- 一部だけ読んだ：it.js（保存、エンジンへの頼み、PCM、道具の土台、数の読み方）、it-la.js・it-ml.js・it-nt.js・it-gfx.js のエンジンへの頼み、ar.js の保存。
- mathview.js、mltex.js は通して読んだ。
- **まだ：it.js と it-*.js の画面の部分（欄の読み方、答えの文）、it-trace・it-gfx・it-mgmt の計算、PDA・チューリング機械、cad.js の 3D の計測と CSV、cadp.js の STEP（面と辺）。**
- page/app の 0180〜0370 は、QCalc実装2 に渡した（12-22 12:34）。

## 見つけたもの（再現した）

| 番号 | 重さ | 型 | 場所 | 起きる場面 | 状態 |
|---|---|---|---|---|---|
| M4-1 | 中 | S | 0160、0170 | 度の設定で、例とヒントが書いてある答えにならない | 直した（fix/degree-start-221） |
| M4-2 | 低 | S | 0040、0520 | 度で始まった端末で「設定を初期値に戻す」と RAD になる | 直した（同じ枝） |
| M4-4 | 高 | S（設定が値を変える） | it.js 3895・4897、it-la.js 226・307、it-ml.js 238、it-nt.js 109 | 度の設定で数値積分・勾配降下法・ニュートン法の答えが誤る。小数点以下の桁の設定で、計算の途中の値が丸まる | 直した（fix/tool-opts-221） |
| M4-5 | 中 | K4・K8 | it.js 86・121、ar.js 38、core/src/persist.ts | qalc.it.*（22 の道具と、入力欄で決めた集合 qalc.it.setvars）と qalc.ar が登録にない。下の 3 つが起きる | 直した（fix/tool-keep-221） |
| M4-6 | 高 | S | page/app の 23 か所 | 小数点以下の桁の設定で、次の計算に渡す値が丸まる | 直した（fix/value-opts-221） |
| M4-7 | 中 | T7 | 0480 | 履歴に残した道具の行が、数の書き方を変えると読めない | 直した（fix/tool-keep-221） |
| M4-8 | 中 | T6 | 0220、0260 | エンジンが答えないと「極」と見なし、√(4 − x²) の範囲を切らずに測った値を覚える | 直した（fix/no-answer-shapes-221 の 5d99e912。その枝の記録では GR-1。QCalc実装2 へ渡す） |
| M4-9 | 中 | K4 | persist.ts、it.js の numList | 0..100 の範囲と整数の並びが、数の書き方を変えると読めない | 直した（fix/tool-scripts-221） |
| VO-a・TO-a・PG-4 | 中・低・中 | S・S・T6 | 0130、it.js、0220・0240・0330 | QCalc実装2・3 が見つけた物 | 直した |
| CD-1・CD-3 | 中・低 | T3・T6 | cad.js | 続けて開いたファイルが入れ替わる。断面を聞き直さない | 直した（fix/cad-load-221） |
| CD-5 | 中 | S | cadp.js の section | 開いた形の断面を「切りません」と言う | 直した（fix/tool-scripts-221） |
| SV-1〜SV-5 | 中 | S | cad.js の readSvg | SVG の円弧、角の丸い四角、単位つきの寸法、viewBox のない大きさ、詰めて書いた数 | 直した（fix/tool-scripts-221） |
| FX-1 | 高 | K4 | it-la.js・it-ml.js の f(x) の読み | `x^2(x+1)` を x^(2(x+1))、`sin(x)cos(x)` を sin(x·cos(x)) と読み、台形・シンプソン、二分法・ニュートン、オイラー、勾配降下の答えが誤る | 直した（fix/tool-scripts-221） |
| MV-1〜MV-6 | 高 | S | mathview.js の toTeX、mltex.js の toExpr | `sum(k,1,3,k)^2` を Σ k²、`10^-3 m` を 10^(−3m)、`0xFF` を 0 · xFF と描く。教科書ふうの入力に開くと、式そのものが変わる（36 → 14） | 直した（fix/mathview-221） |
| FX-2・FX-3 | 高 | K6 | it.js の fxParse | 道具の f(x)：`1/2 x^2` を 1/(2x²)、`log2(9)` を log(2·9)、`sin 2 x` を sin(2x) と読む（F-1 で見つけた） | 直した（refactor/reading-cross-221） |
| RC-1〜RC-5 | 中 | K6 | mathview.js、mltex.js | 表示：`7 mod 4/2`、`7÷2π`、`ln 2x`、`sin²(x)`、`2 x/3 π`、sin(x) の −1 乗（F-1 で見つけた） | 直した（refactor/reading-cross-221） |
| CG-1・TM-1・PB-1 | 中 | S・K4 | it.js の autoCode、it-prac.js、it-code.js | オートマトンの Verilog が拒否する語を受理する。タイムゾーン `09:00` を −09:00 と読む。奇数パリティの自分のブロックを誤りと言う | 直した（fix/tool-code-221） |
| TM-2・DT-1・CG-2・HK-1 | 低 | S・K4 | it-prac.js、it-test.js、it.js、it-algo.js | 夏時間で飛ばされる時刻、決定表のまとめ、べき集合の Python、長いキーのハッシュ | 直した（fix/tool-code-221） |
| C1〜C5・C7・50%² | 高〜低 | K6 | core の forms.ts、engineForm | `ln²(x)` が ln(2x)、`sin^2 x` が sin(2)·x、`√5e-2` が √(5e) − 2、`2e3²`、`ln sin x`、`log2 8(5)`、`7÷2π`、`50%²` | 直した（fix/reading-calc-221。オーナーの決定） |
| C8 | 中 | K6 | symbols.ts | `log₂ 1 000`（3 桁ずつの空白）が log(1, 2) と 000 | 直した（fix/reading-calc-221） |
| C6・`3²!` | 低 | K6 | 計算（エンジン） | `3×2%−2%` と `x 2%−2%`、`3²!` = 3^(2!) | 直した（fix/reading-last-221 18397326） |
| C9 | 中 | K6 | 計算（エンジン） | `ln^-1(x)`・`ln⁻¹(x)` が ln(−x)（知らせは Misplaced operator だけ） | 直した（fix/reading-last-221 18397326） |
| TR-1〜TR-3 | 高・低・低 | S | it-trace.js | 実数型の割り算を切り捨てる、41 番目からの配列の違い、文字列の中の // | 直した（fix/tool-trace-221） |
| CD-6 | 高 | S | cadp.js の brepOf | 切り欠きのある STEP の円筒の面積と角度が「正確な値」で誤る | 直した（fix/cad-cylinder-221） |
| MV-8 | 中 | K6 | mathview.js（行列） | `[2 π]`・`[2 (3)]`・`[2 sin(x)]`・`[2 x; 3 y]` は計算では 2 列。表示は 1 列（2π）で描く | 直した（fix/reading-last-221 18397326） |
| MV-9 | 低 | K6 | mathview.js（mod） | `80 mod product(k,1,4,k) mod 6`、`2 mod (4)0x1E³` は、教科書ふうの入力に開くと mod の範囲が変わる | 直した（fix/reading-last-221 18397326） |
| C10 | 中 | K6 | 計算（読み取り） | `gamma²(5)` のように、関数の名前のすぐ後のべき | 直した（fix/function-powers-221 25f56580） |
| C11 | 中 | K6 | 計算（読み取り） | arcsinh など、別名の逆関数 | 同上 |
| KR-1（はじめ RC-1） | 高 | S | cad.js・ar.js（束 u・v だけ。2.2.0 にはない） | 測った値の行をタップすると題が「undefined」、履歴に残せない | 直した（fix/result-callers-221 caf48035） |
| GR-21 | 高 | K6 | 画面 0270（2.2.0 にもある） | 2 本目からのグラフの α x・∜x・log₂ x・Γ(x) が別の値 | 直した（fix/tool-rest-221 dd53a50f） |
| CD-8 | 高 | S | cad.js | 「場所」の座標が ×0・×1・×2 | 同上 |
| UI-1 | 高 | P | it.js・it-mgmt.js | 桁区切りのある値の並び（1 000、1,000）を別の値に読む | 同上（ABC 分析は fix/tool-low-221） |
| LP-1 | 高 | P | it-mgmt.js（線形計画） | `x*2`、`1 000`、`3x 2y` | 同上 |
| GX-1 | 高 | P | it-gfx.js | 対称 `F y = x`、直線 `2 3x` | 同上 |
| UI-3・CD-7・GX-2・GX-3・NV-1・TD-1 | 中 | — | it.js・cad.js・it-gfx.js・it-mgmt.js | 内容は handoff/integration/fix-tool-low-221.md | 直した（fix/tool-low-221 63a425ad） |
| LP-2・BE-1・CD-9 | 低 | — | it-mgmt.js・cad.js | 同上 | 同上 |
| SV-12 | 高 | P | cad.js の pathPts（2.2.0 にもある） | path の中の `1e-1` を命令と読み、その先の線が別の形になる | 直した（fix/svg-nested-221 5a66d3c1） |
| SV-6〜SV-9 | 中 | S | cad.js の readSvg | 入れ子の svg の x・y・viewBox、`<style>`、外側の縦横の比、% の大きさ | 同上 |
| SV-10・SV-11 | 低 | S | 同上 | visibility の引き継ぎ・色の名前・文字の大きさ、`<use>` の大きさ | 同上 |
| RD-a〜RD-f | 中〜低 | S | cad.js・cadp.js の読み手 | 読まなかったものを黙って捨てる | 直した（refactor/readers-say-221、番人つき） |
| KN-1・KY-1・NT-1 | 高 | P | it-algo.js・it-circ.js・it-nt.js | 桁区切りや空白のある数を、別の値に読む | 直した（fix/tool-fields-221 b5d24f73） |
| IN-1・ST-1・HF-1 | 中 | P | it-circ.js・it-algo.js・it-code.js | 余分な入力を黙って捨てる、空白のある文を断る | 同上 |
| KY-2 | 低 | P | it-circ.js | 小数点「,」の範囲 `{1; 2}` | 同上 |

M4-5 の確かめ：

1. 入力欄で `A = {1, 2, 3}` とし、「データを全部消す…」で全部を選んで消す。その後の `A ∪ {9}` が {1, 2, 3, 9} になる（A が残っている）。道具の値と AR の値も残る。
2. 「データを書き出す…」のファイルに qalc.it.* と qalc.ar が入らない。機種変更で、道具に打った値と集合が移らない。
3. 小数点「,」で PCM に 44,1 と打ち、「.」に変えて開くと「Not understood: 44,1」になる。

M4-5 の直しの案（判断がほしい）：
- 道具の値と AR は「設定（道具とグラフが覚えているもの）」に、集合 setvars は「変数と関数」に入れる。消す・書き出すの両方に効く。
- 数の書き方：道具の値（表）は、保存するときの書式（nf）を一緒に残し、違う書式で開いたら直して出す。道具によって「,」が要素の区切りにもなるので、数だけの欄に限る。
- core への追加は、登録の 3〜4 行（数百バイトの見込み。上限まで 1,894 バイト）。

## 読んだだけ（まだ再現していない）

- （直した：SV-6・SV-7）cad.js：入れ子の svg の x・y・viewBox と、CSS の <style> の見え方を読まない。
- （直した：RD-a）cadp.js：ない名前のブロックの INSERT は、「描いていないもの」に数えない。
