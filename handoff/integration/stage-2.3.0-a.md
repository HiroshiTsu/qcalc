# stage/2.3.0-a：2.3.0 の枝を 1 つにまとめた（QCalc実装8、2026-12-24）

**2.2.1 の枝（review/integ-221-*、integration/2.2.1）には入れない。** versionName・versionCode は変えていない（2.2.1／57 のまま）。

| 順 | 入れた枝 | ぶつかった所 |
|---|---|---|
| 土台 | feature/ui-230-on-221 99ea13e3（画面の案 1〜4） | feature-ui-230.md |
| 1 | review/integ-221-b14 810614b2 | 作り直す一覧だけ（function-map.md、parts.md） |
| 2 | fix/next-230 2d07e7ba（NG-234・323・544・545・712） | page/app/0050：b14 の NG-822（12 進法などの答えの「,」）と NG-545（「,」の設定の行列の要素の間）が同じ関数。両方を残した（displayed に answer を渡す） |
| 3 | fix/walk-222 7b7fbc1c（NG-618・619） | 作り直す一覧だけ。NG-619 と NG-545 が重なる所で不具合が 1 つ出た（下の NG-902） |
| 4 | 移すだけ：engineNum を page/app/0190 から qc-num.js（QC.text）へ | 足し合わせると、部品どうしの名前の数が 2447 で上限 2444 を超えた。上限は上げず、10 の部品が使う小さい関数を移して 2437 にした。動きは同じ |

- エンジンの .so は fix/next-230 の物（b14 は .so・bridge・patches を b12 から変えていないので、ソースと合う）。fix/next-230 の記録のとおり、**出す前にいつもの場所で作り直す。**

## 流した試験（PC の Chrome 159 と、qemu の実エンジン・Giac）

- npm test 403/0。check.yml の job「check」の 92 段は全部合格（npm ci と時間の余裕の段を除く）。
- 画面：test-ui230 22/22、test-ui230-modes 59/59、next230 7/7、walklast221 10、walkfix221 21、convertanswer221 7、conv200 13、memkeys221 7、histtable220 8、undo221 45、mathlive210 18 は合格。randomwalk221 は 120 歩で誤り 0。symkeys220 は 9/10（SK06、NG-901：qemu の遅さと決まった待ち時間。b10 だけでも落ちる）。最後のコミットの形で流し直したのは、check の 92 段、test-ui230、test-ui230-modes、next230。
- build-apk.sh で試す APK ができた（ARCore 1.58.0、Filament 1.82.0、JDK 27）。

## 流していない

全体試験、20 万桁の回帰（エンジンの bridge が変わっているので要る）、サニタイザー、画面の見張りの全部の形、Gradle の課金ありの版、実機。push した後の GitHub の CI の結果は、ここには書いていない。

### NG-902（中、原因の種類：主 P、副 L）`[1, s]` のある履歴が、小数点「,」の設定では CSV に書けない

1. 発生原因：小数点「,」で、履歴に `[1, s]`（1 と s の 2 つ）があると、「ファイルに書く」が断られる。NG-545 は「,」の代わりに EM SPACE を書く。CSV を読む histExprFromFile（page/app/0550）は EM SPACE を知らず、`[1  s]`（1 秒）として読み戻した。書く前の読み戻しの比べで違いが見つかり、止まった。
2. 根本原因：ファイルの式を読む所が、画面の式を読む toInternal と別にある。新しい印を足した時に、片方だけが知った。
3. 既存の試験で見つからなかった理由：fix/next-230 には CSV の試験がなく、fix/walk-222 の NG-619 の試験には、空白で読み方が変わる要素（単位の付いた数）がなかった。
4. 暫定対策：なし（下で直した）。
5. 恒久対策：(a) histExprFromFile が unApart（NG-545）を通す。(b) 書く前の読み戻しの比べ（前からある。誤った値のファイルは作られなかった）。(c) csv-hist-review7.cjs の NG-619 に `[1, s]`、`[5 m, 3 x]`、`[1.5, s]` を足した。
6. 横展開：EM SPACE は toInternal、mathSource、histExprFromFile の 3 か所で読む。答えの欄（histFromFile）は EM SPACE を読まない。答えに「,」のある行列は `[1  1 s]` のようにエンジンの空白の形なので、起きないと見ている（全部の形は未確認）。
7. 再発防止試験：上の (c)。直す前は「comma [1, s] is written」で落ち、直した後は通る。対照は `[1,2,3]` など 6 つ。
8. 効果確認：ページのコードを Node で動かした試験だけ。実画面・実機は流していない。
9. 残存リスク：「,」の代わりの印を読む所が、ほかにも増えると同じことが起きる。
