# fix/function-powers-221：ほかの関数の累乗と arcsinh（C10・C11、高、2.2.1）

- 担当：QCalc実装4。基点：refactor/function-names-221（034271d6）。関数名の一覧を 1 つにしたときに、エンジンの関数を全部並べて見つけた。原因の種類：主 K6。エンジンは変えていない。

| 番号 | 重さ | 打った式 | 前 | 後 |
|---|---|---|---|---|
| C10 | 高 | `gamma²(5)`、`max²(1, 3)`、`erf^2(1)`、`re²(3)` など | gamma(10) = 362880、max(2·1, 2·3) = 6（知らせは「^ を無視した」だけ） | gamma(5)² = 576、9 |
| C11 | 高 | `arcsinh(2)`、`arccosh(2)`、`arctanh(0.5)`。教科書ふうの入力の sinh⁻¹ も、この形で送る | arcsin(2 h)、arccos(2 h)、arctan(0.5 h) | arsinh(2) = 1.4436… |
| C10 | 中 | `gamma^-1(5)`、`max⁻¹(1, 2)` | gamma(−5) など | 計算せず、「1/gamma(x)」と知らせる（C9 と同じ） |

1. 発生原因：C1 の直しは、かっこなしで読む 46 個の関数だけを見ていた。エンジンにはほかに約 460 個の名前がある。arcsinh は、エンジンにない名前（arsinh と asinh はある）で、arcsin と h（時間）に分けて読まれる。
2. 根本原因：関数名の一覧が手書きで、エンジンのデータと比べていなかった。
3. 既存の試験で見つからなかった理由：突き合わせの式の関数は、16 個ほどだけだった。
4. 暫定対策：なし。
5. 恒久対策：(a) functions.ts の OTHER_NAMES（エンジンの全部の関数から、単位・定数と同じ名前を除く。`min²(3)` は 平方分のまま）。readForms が累乗を外に出し、arcsinh などを arsinh などに書く。(b) ⁻¹ は bridge で止める。(c) 下の 7。
6. 横展開：表示（mathview.js）も同じ一覧で読む。a・ar・arc の sech・csch・coth も一覧に足した。
7. 再発防止試験：function-names-221.cjs の FN04（**third_party のエンジンのデータと一覧が同じかを見る。エンジンを上げて関数が増えると落ちる**）と FN05、forms.test.ts の RF15、test-readcalc221.js、reading-cross の式（関数 9 個と、累乗のついた関数を足した）。
8. 効果確認：core 205/205、変異 functions.ts 4/4・forms.ts 141/141、typed-before（en、60,000 式）で決めていない違い 0、reading-cross 種 1・141・142 の 6,000 式で違い 1（下の MV-10）、tests/refactor（mutate-core の分割と ratchet-guard は流していない）、画面 readcalc221 5/5・mathlive210 17/17・mathdisplay210 13/13・latex122 10/10。
9. 残存リスク：利用者が作った関数 f²(x) は見ていない。利用者が一覧と同じ名前の変数を作り、`名前²(3)` と打つと、関数と読む。qalc-core.js は 4 KB 増えた。実機と全体試験は流していない。

2.2.2 の一覧へ（低）：MV-10 `xcos(x)÷x x` を教科書ふうの入力に開くと、割る数の範囲が変わる（計算の答えは正しい）。
