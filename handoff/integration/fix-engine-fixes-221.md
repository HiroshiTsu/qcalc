# fix/engine-fixes-221：エンジン（libqalculate 5.13.2）の誤り 7 つを、ソースで直す（2.2.1）

- 担当：QCalc実装3。基点：integration/2.2.1 c0486962。決定：D-135（6 つ）、D-137（calculus-angle）。案と比べ：枝 spike/engine-fixes-221 の handoff/poc/engine-fixes/（README.md、angle-ways.md）。
- 変えたもの：patches/（7 つと、変えたファイルの注記 notices）、app/jniLibs/arm64-v8a/libqalcengine.so、試験 tests/engine/engine-fixes.cjs。**bridge/qalc-engine.cc と画面のコードは変えていない。**

| 番号（重さ） | パッチ | 直す前 → 今 |
|---|---|---|
| NG-60（高） | calculus-angle | 度の integrate(1/(1+x²), 0, 1)：45 → π/4。diff(atan(x), x) に 180/π。atan(2±0.1)：63.435±0.020 → 63.4±1.2 |
| NG-27・28（高） | compare-angle | 度の max(2, atan(2))：2 → 63.43…。\|2 − atan(2)\| の厳密な形の符号 |
| NG-24（高） | frac-sign | グラフの \|rem(x, 1)\| が 0 より下 → 0 以上 |
| NG-18（高） | factorial-diff | diff(x!, x, 1, 3)：30.147 → 7.5367 |
| NG-19（高） | percent-args | rect_perimeter(2, 3%)：4.12 → 4.06 |
| （番号なし、高） | subtract | diff(subtract(x^2, x), x, 1, 3)：6 → 5 |
| NG-30（中） | betainc-interval | betainc(0.6, log(4, 3), 2)：0.79 → 0.789806328960… |

9 項目（7 つまとめて。原因の種類：主 E エンジン）：

1. 発生原因：
   - NG-60：積分の答えに出る arctan はラジアンの値なのに、度のまま数にしていた。asin・acos・atan の微分に単位の倍数がなかった。
   - NG-27・28：大小の比較（MathStructure::compare）に計算の設定が渡らず、いつもラジアンで計算していた。
   - NG-24：整数を含む区間の小数部分を、負の側でも 0〜1 と答えていた（Number::frac）。
   - NG-18：ψ のための +1 を、階乗の引数そのものに足していた。
   - NG-19：公式に引数を入れてから読むので、公式の「− x」の x が 2% だと「2% 引き」になっていた。
   - subtract：公式の sum に、数え上げの文字が抜けていた。
   - NG-30：a・b が無理数（区間）だと級数を使わず、数値積分だけになっていた。
2. 根本原因：libqalculate の中の誤り。本家の main（4146526、2026-12-18）でも直っていない。画面の側では、エンジンの答えを正しい値と比べていなかった。
3. 既存の試験で見つからなかった理由：角度の試験がラジアン中心で、度の積分・大小・微分がなかった。本家の試験にもない。式の木の試験（QCalc実装4）と関数の総当たり（QCalc実装）で見つかった。
4. 暫定対策：NG-18・19・subtract は、画面の書きかえ（core/src/forms.ts）で避けていた。今も残っている。
5. 恒久対策：(a) 誤りの行をパッチで直した。(b) 該当なし（答えを作る所そのものの直し）。(c) tests/engine/engine-fixes.cjs、94 件。CI（check.yml の invariants）と全体試験（EN-engine-fixes）で流れる。
6. 横展開：度・グラードの、答えの分かっている 1,288 式で、違う値 147 → 0。関数の全部といろいろな引数・でたらめな式 15,600 × 数組を前後で比べ、違いは上の誤りが直ったものと、時刻の関数だけ。Number::frac を使う mod・三角関数・日付も確かめた（mod は合わせて直した）。
7. 再発防止試験：上の 5 (c)。パッチを 1 つ外すと、その分だけ落ちる（案のときに 1 つずつ確かめた）。直す前から正しい対照（100 − 10%、ラジアンの値、mod）も入れた。
8. 効果確認：下の表。
9. 残存リスク：
   - **実機（AQUOS sense8、デバイス保護 ON）は未確認。**
   - 自分の関数 f(x) := 100 − x の f(10%) は、エンジンだけだと 90 → 99.9（f(0.1) と同じ）。画面は前から 99.9。
   - 案の README の「まだ直していないもの」（π mod π が 1.6±1.6 など）は、そのまま。
   - libqalculate を上げるときは、直っているパッチを外す（patches/README.md）。

## .so の作り直し

- build-engine.sh（zig 0.17.1）で、GMP・MPFR・FLINT・libxml2・libqalculate の全部を元から作った。
- パッチを足す前の元（c0486962）から作ると、**入っていた .so と 1 バイトも違わない**（de3c6c24…）。新しい .so の違いは、パッチの分だけ。
- 新しい .so：sha256 4339cfb9b7d0851e048cfe5426382477db606104e1b4f676f8c7fa8e807f3898、13,351,464 バイト（前より 3,776 大きい）。

## GPL のソース

patches/ の全部、patches/README.md（英日）、README・README.ja・third_party/README の説明を合わせた。変えたファイル 10 個の先頭に、変えたことと日付を書いた（notices）。fetch-sources.sh と build-engine.sh はそのままで、新しいパッチも当たる（まっさらな元で確かめた）。

## 流したもの（arm64 の .so を qemu で）

| 試験 | 結果 |
|---|---|
| tests/engine/engine-fixes.cjs | 94/94（前の .so は 51/94） |
| tests/phase4/precision.sh（√2、20 万桁、a4a20f2 と比べる） | 合格。文字は同じ |
| 20 万桁の 21 式を、前の .so と比べる | 20 は全部の文字が同じ。残る 1 つは、直した誤り（度の max(2, atan(2))、2 → 63.43…） |
| 本家の試験 tests/*.batch 17 本 | 前の .so と出力が同じ。units.batch だけ前から不合格（馬力の値を units のパッチで直したため） |
| tests/phase1/engine-defs.py | 41/41 |
| npm test | 264/264 |
| 画面の試験のうち、角度・積分・微分・極限・rem などに触れる 65 本 | 62 本が合格。ansonce210 は、前のエンジンでも同じ 4 項目が不合格（この環境で前から）。calculus-sweep221 と toolopts221 は、qemu では時間内に終わらなかったので、PC 用に作った同じ 7 つ入りのエンジンで流し、合格（13/13、4/4） |
| tests/reading/reading-cross.cjs（3,000 式、--divided） | 違い 0。--names は Li（多重対数）だけ、時間切れで答えなし。前の .so でも Li で起きる |

画面の試験の補足：qemu で遅いので、時間切れのものは上限を延ばして流し直した（4 本、前と後のエンジンで合格）。prec200 は qemu では時間の判定で落ちたので、PC 用に作ったエンジン（パッチなし・7 つ入り）で流し、どちらも 7/7。

流していないもの：実機、全体試験、サニタイザー（tests/sanitize）、APK・AAB。

