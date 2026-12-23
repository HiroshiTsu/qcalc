# fix/joined-221（2.2.1、QCalc実装4）

基点：束 b15（review/integ-221-b15、cdfb7a87）。「名前を決める」直し（NG-826〜833）と「where・引数の文字」の直し（NG-546〜551）が tree.ts の同じ所で重なった物を、新しい種（9200 から）で確かめた。

| 番号 | 重さ | 入力 | 直す前 | 2.2.0 | 今 |
|---|---|---|---|---|---|
| NG-552 | 高、知らせなし、2.2.0 より悪い | `R = 5` のあと `foo(g) := 3Rg`、`F(P) := Pd`（d は決めた名前）、`dg where d = 5`（g は決めた名前） | Rg・Pd・dg が単位 | 積 | 積 |
| NG-553 | 高（2.2.0 も違う） | `t1 = 5` のあと `at1 where a = 3`、`T0 = 300` のあと `nRT0 where n = 1 and R = 8`、`ab = 3` のあと `mab where m = 2`、`sum(nt1, n, 1, 3)` | 1E−18 t、0.0000003 R、0.02 μm⁴（一部は知らせが出る） | 同じくらい違う | 15、2400、6、30 |

## 決まり
1 つの語が「ここで決めた文字（where・引数・変数）」と「自分で決めた名前」だけでできていて、ここで決めた文字が 1 つ以上あれば、積。長い名前を先に取る（`mab` は m · ab）。語の全体が自分で決めた名前なら、その名前（`ab where a = 4` は ab の値。a が使われなかったことは知らせる）。

## 原因と再発防止
- NG-548 の決まりが、自分で決めた 1 文字の名前を「決めた文字」に数えていなかった。NG-553 は、長い名前との続け書きをどちらの直しも見ていなかった。
- 直しは core/src/tree.ts の `factorsOf` の 1 か所（前の `allGiven` を置き換えた）。
- 試験：given-letters-221 の GL08。**作る試験 tests/reading/joined-names.cjs**（決めた名前・引数・where を 1 つの式に混ぜ、値を JavaScript で出す）を against-old に足した：`--texts joined --n N --seed S`。自分で書いた手順は `--texts defs --steps FILE`。

## 番号だけ（直していない、2.2.0 と同じ）
- NG-554（低）：自分で決めた 1 文字だけの続け書きが単位と同じつづりの時は、単位のまま（d = 4 のあと `dd`、c = 9 のあと `cc`、p・t のあと `pt`）。
- NG-835 の仲間（中、知らせなし）：`m = 3` のあと `ma where m = 2 kg and a = 3 m/s²` は、値の中の m がメートルにならない（エンジンが、同じ名前の単位を止めるため）。`g = 9.8` のあとの `5 kg` と同じ原因で、2.3.0。

## 流した試験（この機械）
- 直した後：core の試験 406/406、given-letters-221 8/8、check.yml の node の試験 68 本、check:core・check:app・ratchet・check:map 合格。joined 種 9202・9203 の 600 件で違い 0。given-letters 種 9204 の 300 式、read-twice 種 9204、tree-oracle calc 種 9204 で誤り 0。
- 直す前の束 b15：given-letters 種 9200 の 800 式、shown-again、read-twice 種 9200（21,118 式）、tree-oracle 種 9200（calc・textbook・refs、1,500 式ずつ）で誤り 0。answer-text（8,328 の答え）と explore（種 9200、6,000 式）も誤り 0（この 2 つは直しと重なって流れた）。
- 画面のページで、決めた名前と where・引数の 12 通りの手順を見た。
