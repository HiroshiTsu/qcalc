# fix/r1-engine-names（12-20、QCalc実装2）

- 担当：QCalc実装2（レビュー担当の 2 回目の見直し R-1、オーナーの決定 12-20 09:4x）。基点：integration/2.2.0 5d5bde6（QRF-36 の後）。
- 対象：core/src/symbols.ts の greekLetters（ENGINE_GREEK と engineNameAt を足した）、core/test/symbols.test.ts（R-1）、tests/ui/test-names220.js（NM03）、app/assets/qalc-core.js。

## まず確かめたこと（アプリのエンジン、開発用サーバー 8811 の /engine、12-20 09:3x）
| 式 | 答え | エンジンの読み方 |
| --- | --- | --- |
| ε0 | 8.85418782 nF/km | ElectricConstant |
| \ε0 | 0 | 'ε' × 0 |
| μ0 × 2 A/(2π × 1 m) | 400 nT | MagneticConstant × … |
| \μ0 × 2 A/(2π × 1 m) | 0 A/m | ('μ' × 0) × … |
| 1/√(ε0 μ0) | 299.792458 km/ms | 1 / sqrt(ElectricConstant × MagneticConstant) |
| λC・σt・mμ・σ0・sin2θW | 2.4263102 pm・66.524587 fm²・188.3532 rg・[1 0; 0 1]・0.223 | ComptonWavelength・ThomsonCrossSection・MuonMass・Pauli0・WeakMixingAngle |
| 2ε0・ε0μ0・ε0x | 2 × ElectricConstant・ElectricConstant × MagneticConstant・ElectricConstant × x | （名前を長いものから読む） |
レビュー担当が Ubuntu の qalc 4.9.0 で見たのと同じ（アプリのエンジン 5.13.2 とパッチでも同じ）。

## R-1（HIGH、原因の種類：主 E、副 T）下線なしで打ったエンジンの名前（ε0・μ0 など）が、文字 × 数（0）になった〔2.2.0 で入った〕

1. 発生原因：S1（D-058）で小さいギリシャ文字を文字（\ε）にした時、名前のかたまりを残すのは「_」がある時（見直しの H1）と利用者の変数の時だけにした。ε0・μ0・mμ・λC・λCμ・σt・sin2θW・σ0〜σ3 など 18 通りが \ε0（ε × 0 = 0）で送られ、`μ0 × 2 A/(2π × 1 m)` が 0 A/m、`1/(4π ε0)` が 1/0 になった。2.1.1 はそのまま送っていた。
2. 根本原因：エンジンが下付きの名前（データで s の印がある ε_0）を下線なしの ε0 でも読むことを、台帳を作る時に確かめなかった。名前の台帳をエンジンのデータと照らす試験がなかった。
3. 既存の試験で見つからなかった理由：H1 の試験（NM01）は「_」のある形だけ。レビュー担当の tests/engine-names.cjs（エンジンのデータの 58 通り）で見つかった。
4. 暫定対策：なし。
5. 恒久対策：(a) ENGINE_GREEK（libqalculate 5.13.2 のデータから：s の印のある名前の下線のない形と、2 文字以上の名前）の場所にある文字は、かたまりのどこにあっても文字にしない（2ε0、ε0μ0、ε0x もエンジンが名前として読む）。ε だけ・2ε・ε x・エンジンにない名前（ε1、σ4）は今までどおり文字。読み方の 1 行（「ε は文字」）も同じ関数なので、ε0 には出ない。(b) なし。(c) symbols.test.ts の R-1、test-names220 の NM03、tests/engine-names.cjs（0 件。CI に入れるのは QCalc実装 に頼まれている）。
6. 横展開：同じ greekLetters を使うのは readSymbols（送る式）と readings（読み方の 1 行）。大文字（Φ0・abΩ など）と μ の単位の接頭辞（5 μm）は前から OTHER_GREEK と greekAt で残っていた（変わらない）。
7. 再発防止試験：R-1（23 の名前がそのまま、式 3 つ、2ε0・ε0μ0・ε0x・λCx はそのまま、ε・2ε・ε x・ε1・σ4・ε0ε の ε は文字、ε0 + 1 に読み方の 1 行なし）。NM03（12 の式が 2.1.1 と同じ答え・読み方・知らせ、μ0 × … は 400 nT、ε + 1 は未知数と言う）。直す前は NM03 が落ちた（ε0 = 0 など）、R-1 は '\ε0' で落ちた。
8. 効果確認：core の試験 112/112、engine-names.cjs `{"names":58,"changed":0}`（直す前 18）、test-names220 4/4（8818、2.1.1 は 8812）。変異の試験（symbols.ts、手元）：261 のうち 254 が落ち、残った 7 は同値の一覧のもの（fieldName の i < 0 を含む）。実機は未実施。
9. 残存リスク：エンジンを上げて新しいギリシャ文字の名前が増えたら、ENGINE_GREEK を足す（engine-names.cjs が落ちて知らせる）。利用者がエンジンの名前と同じ並びを含む名前の一部として打った文字（xε0）も、名前として残る（2.1.1 と同じ）。

## 試験（流したもの）
| 試験 | 結果 |
| --- | --- |
| core の試験全部 | 112/112 |
| レビュー担当の tests/engine-names.cjs | 0 件（直す前 18 件） |
| tests/ui/test-names220.js（NM03 を足した） | 4/4（8818）。直す前（8811）NM03 が落ちる |
| 変異の試験（symbols.ts、手元） | 261 のうち 254 が落ちた。残った 7 は同値（本当に残ったもの 0。engineNameAt の変異はどれも落ちた） |
| check の全部の段（手元） | 終了コード 0 |
未実施：実機、GitHub の check・mutate（push の後）。

担当解除：integration に入れた時。
