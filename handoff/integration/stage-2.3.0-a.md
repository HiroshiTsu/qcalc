# stage/2.3.0-a：2.3.0 の枝を 1 つにまとめた（QCalc実装8、2026-12-24）

**2.2.1 の枝（review/integ-221-*、integration/2.2.1）には入れない。** versionName・versionCode は変えていない（2.2.1／57 のまま）。

| 順 | 入れた枝 | ぶつかった所 |
|---|---|---|
| 土台 | feature/ui-230-on-221 99ea13e3（画面の案 1〜4） | feature-ui-230.md |
| 1 | review/integ-221-b14 810614b2 | 作り直す一覧だけ（function-map.md、parts.md） |
| 2 | fix/next-230 2d07e7ba（NG-234・323・544・545・712） | page/app/0050：b14 の NG-822（12 進法などの答えの「,」）と NG-545（「,」の設定の行列の要素の間）が同じ関数。両方を残した（displayed に answer を渡す） |
| 3 | fix/walk-222 ee7d2d10（NG-618 ほか） | 作り直す一覧だけ |
| 4 | 移すだけ：engineNum を page/app/0190 から qc-num.js（QC.text）へ | 足し合わせると、部品どうしの名前の数が 2447 で上限 2444 を超えた。上限は上げず、10 の部品が使う小さい関数を移して 2437 にした。動きは同じ |

- エンジンの .so は fix/next-230 の物（b14 は .so・bridge・patches を b12 から変えていないので、ソースと合う）。fix/next-230 の記録のとおり、**出す前にいつもの場所で作り直す。**

## 流した試験（PC の Chrome 159 と、qemu の実エンジン・Giac）

- npm test 403/0。check.yml の job「check」の 92 段は全部合格（npm ci と時間の余裕の段を除く）。
- 画面：UIRESULTS
- build-apk.sh で試す APK ができた（ARCore 1.58.0、Filament 1.82.0、JDK 27）。

## 流していない

全体試験、20 万桁の回帰（エンジンの bridge が変わっているので要る）、サニタイザー、画面の見張りの全部の形、Gradle の課金ありの版、実機。push した後の GitHub の CI の結果は、ここには書いていない。
