# feature/engine-231：エンジンの直し B・C と、使わないまま入れる A（2.3.1、D-195）

- 担当：QCalc実装3。基点：feature/names-231 の f1c37c6c。判断の材料：handoff/poc/whole-words/README.md。
- `.so` は a7f00143（13,483,936 バイト、前の 28dbfcef から +26,624）。この枝の bridge とパッチから作り直した物と 1 バイトも違わない。libqalculate とパッチは変えていない。
- 触った所：bridge/qalc-engine.cc、app/jniLibs、Engine.java（set_ans の 1 行）、page/app の 0030・0070・0100（`kept`）、tests/java、tests/server/dev_server.py、試験、check.yml（「The gates of the engine」の段）。
- **画面は `whole_words` を送らない**（計算の読み方は今までと同じ）。送るのは Engine.java が ans を戻す時だけ。

| | 中身 | 使う所 |
|---|---|---|
| B | 答えに間違いの知らせがある計算は、ans・定義・隠した名前を変えない。返事に `"kept": false` | いつも |
| C | `uses` に `"read": true` を付けると、エンジンが読んだ単位・値・関数を名前と回数で返す | まだ画面は使わない（試験だけ） |
| A | `opts.whole_words`：言葉を切らずに読み、読めなければ断る | ans を戻す時だけ |

## B の 9 項目（中、原因の種類：主 S）

1. 発生原因：エンジンは式を計算しながら `save(…)` を実行し、答えに間違いの知らせがあっても、その後で ans を入れ替えていた。画面は「計算できません」と出すのに、エンジンの中は変わっていた（`q9 := speed*2 where speed=kk` で q9 = 2 "speed"、`f(n) := n*f(n−1)` で f = n × 0）。
2. 根本原因：「計算した」と「受け取ってよい」を分けていなかった。知らせを見るのは画面だけだった。
3. 見つからなかった理由：断られた式の後に、もう 1 つ式を打って、前の値が残っているかを見る試験がなかった。
4. 暫定対策：なし。
5. 恒久対策：計算の前に、ans と、式が触る定義を控える（AsItWas）。間違いの知らせがあれば控えを戻す。返事の `kept` を、画面が ans を入れ替える前に見る。`set_ans` は、読めない言葉のある文を受け取らない。
6. 横展開：`unstore`（先出しの後）、Giac の答えへの置き換え、起動し直したエンジンに ans を渡す所（Engine.java）。
7. 再発防止試験：tests/engine/error-keeps-nothing.cjs（169。前のエンジンでは半分が不合格）、ans-given-back.cjs。
8. 効果確認：下の表。
9. 残存リスク：知らせのない誤りは止められない。見ているのは「間違い」の知らせだけで、「注意」では受け取る。

## 流した試験（この枝の `.so` を qemu で。画面の試験は PC 用のエンジン）

| 試験 | 結果 |
|---|---|
| 20 万桁（whole-words-digits、18 式） | 違い 0 |
| whole-words 156、error-keeps-nothing 169、ans-in-itself 14、great-answers 6、listed-units-231、ans-given-back --every 8（304） | 合格 |
| engine-fixes 753、phase1/engine-defs 41、no-end 5 | 合格 |
| accepted（12,486 式） | 変わった答え 0 |
| powers（3,680）、integrals（143）、complex（6,082）、factgcd（521）、large（253）、solutions（927）、sici（120）、builtin（28,886）、cancel（202） | 誤り 0 |
| npm test 601、check:app、ratchet、tests/java/run.sh | 合格 |
| 画面の試験（ans・定義・Giac に関わる 46 本） | 45 本が合格。freshanswers231 は時間が足りず終わっていない（fix/leftover-3-231 で流す） |

流していない：全体試験、実機、AAB、サニタイザー（同じ bridge を spike/whole-words-231 で流し、報告 0）。
