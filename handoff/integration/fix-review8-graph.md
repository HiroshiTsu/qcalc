# fix/review8-graph：グラフが定義を実行しない（WW-3）、定義を変えたら覚えた答えを全部捨てる（WW-4）、設定を変えたらグラフを描き直す（WW-5）、計算メモの表の列が定義を実行しない（CN-1）

- 担当：QCalc実装2。
- 頼み：レビュー担当の 12-21 14:06（WW-3 のページの側、WW-4、WW-5。オーナーの判断で 2.2.1 に入れる）と 14:30（CN-1 も一緒に）。
- 見つけた所：
  - WW-3・WW-4・WW-5：QCalc実装2 のアプリ全体の見直し（review/qcalc-impl2-whole の handoff/reviews/qcalc-impl2-20261221-whole/review.md）。
  - CN-1：レビュー担当のリファクタリング案（plan/refactor-prevention-221 の handoff/plan/refactor-prevention-221.md）。
- 基点：integration/2.2.1 の 780b83fe。
- 残したもの：WW-1（零点・極値の世代）と WW-2（グラフの欄の保存の書式）は、報告のとおり次の版。触っていない。
- 対象：
  - core/src/engine.ts：changesSomething、defCache、clearDefCaches。
  - core/src/settings.ts：sampleKey。
  - page/app：
    - 0030：Bridge.send の plot・plot3d の確かめと、Bridge.refusedNote
    - 0180・0190・0290：グラフの欄と知らせ、P.fresh・Q3.fresh
    - 0200・0220・0230・0240・0260：道具の前の描き直し
    - 0210・0220・0240・0260・0330：覚えた答えの登録
    - 0380：invalidateCatalogs
    - 0400：valueNumber、answerNumber、tableAnswer
    - 0520：settingsChanged
  - 新しい文：1 つ（10 言語）。
- コミット：試験、WW-3、CN-1、WW-4、WW-5 の順に分けた。それぞれのコミットで app.js と qalc-core.js を作り直した。
- 試験：
  - core/test/r3.test.ts（WW-3、WW-4）と r1.test.ts（WW-5）に足した。どちらも mutate の対象。
  - tests/refactor/graph-review8.cjs：新。10 件。CI の段に足した。ページの VM で動かし、エンジンは、頼まれたことを記録するだけの代わり。
  - tests/ui/test-review8graph.js：新。GR01〜GR10。アプリのエンジンで動かす。`ONLY=WW-3` などで、その項目だけを流せる。

## WW-3（高）グラフを描くと、関数の欄の定義が実行された

1. 発生原因：
   - 2D のグラフの欄に `zv := x^2` を入れて描くと、zv が 99.55…（描いた点の 1 つでの x² の値）に定義された。
   - `x + save(7, "zq")` を描くと、zq = 7 になった。範囲の欄の `save(2, "zr")` でも zr = 2 になった。
   - 3D の欄の `zw := x + y` では、zw = 10 になった。
   - どれも知らせはなかった。
2. 根本原因：
   - エンジンの plot と plot3d は、渡された式と範囲をそのまま計算する。calc の先出しには定義の確かめ（deferred）があるが、plot と plot3d にはない。
   - ページも止めていなかった。2D の欄の行を読む lineItems は、`:=` の行を「y = f(x)」として送っていた。
   - plot と plot3d を送る所は 14 か所あり、どれにも確かめがなかった。
3. 既存の試験で見つからなかった理由：
   - グラフの試験は、描けることと値を見ていた。描いた後にエンジンの状態（変数）が変わっていないかは、見ていなかった。
   - 定義を止める試験は、計算の欄の先出しと #n の計算し直し（CW-4）だけで、plot と plot3d にはなかった。
4. 暫定対策：なし。
5. 恒久対策：
   - **確かめは 1 か所**：page/app/0030 の Bridge.send が、plot と plot3d の式と範囲（min、max、xmin、xmax、ymin、ymax）を確かめる。定義や、何かを変える式があれば送らない。答えは `{ ok: false, refused: true, error: 知らせ }` になる。14 か所の呼び出しは変えていない。2D、3D、陰関数、媒介変数・極座標、面積、回転体、体積、STL、次の手の案（0130）、道具（0490）も、みなここを通る。
   - **判定は core**：QalcCore.engine.changesSomething。次のどれかなら「変える」とする。
     - definitionLength ≥ 0
     - 引用符の外の `:=`
     - エンジンが「何かを変える」と見る関数の呼び出し：save、export、command、register、stack、plot。bridge/qalc-engine.cc の changes_something と同じ並び。
     - 数字の直後でも数える。`2save(1, "a")` は 2 × save(…) で、a を定義する。アプリのエンジンで確かめた。
   - **欄の行**：2D の欄（setItems）と 3D の欄（keptLines）で、変える行を描かずに知らせる。知らせは Bridge.refusedNote で、「描きません：zv := x^2。グラフでは名前を定義したり、何かを変えたりできません。定義は計算の欄でして、ここには関数だけを書いてください」（10 言語）。
     - ほかの行は描く。全部の行が変える行なら、前のグラフを消して知らせだけを出す。
     - 判定は送る形の式で行う。`y = x^2` は x^2、方程式は両辺の差になるので止まらない。`x = 2`（縦の線）も今までどおり描く。
   - エンジンの側（cmd_plot・cmd_plot3d）は、オーナーの判断で次の版（QCalc実装 が作る）。
6. 横展開：
   - 送る所の全部を調べ、14 か所の全部が Bridge.send を通ることを確かめた。範囲の欄も同じ確かめに入れた。
   - 3D の欄の `z = x^2 + y^2` は、前は値なしで何も描かれず、知らせもなかった。今は「描きません」と知らせる。
   - 計算メモの表は CN-1 に分けた。
7. 再発防止試験：
   - r3.test.ts の changesSomething（変える 22 形、変えない 22 形）。
   - graph-review8 の WW-3 の 3 件：Bridge.send が送らないこと（native に何も届かない）、2D の欄、3D の欄。
   - test-review8graph の GR01〜GR05。
8. 効果確認：
   - 780b83fe では、GR01〜GR04 が落ち、GR05（y = x^2 と x = 2）は通った（対照）。zq = 7、zr = 2、zw = 10 だった。
   - このブランチでは、GR01〜GR05 が全部通る。知らせが出て、zv・zq・zr・zw は定義されない。
9. 残存リスク：
   - ユーザー定義の関数の中に save や := があるとき（f(x) := x + save(1, "a") を前に定義し、グラフに f(x)）。エンジンの changes_something は関数の中身も見るが、ページの確かめは文字だけを見る。エンジンの側の確かめで止まる（次の版）。
   - definitionLength は、数字の直後の `save(` を定義と見ない（`2save(1, "a")`）。changesSomething では数えるようにした。definitionLength を使う別の所（#n の計算し直しなど）は preview で頼むので、エンジンが止める。

## CN-1（中）計算メモの表の列を「統計で見る」「グラフに描く」にすると、セルの定義が実行された

1. 発生原因：
   - 計算メモの表で、値の列のセルに `qn7 := 5` と `2 + save(9, "qn8")` を打つ。その列を「統計で見る」にすると、qn7 = 5、qn8 = 9 になった。知らせはなかった。
   - 780b83fe のアプリのエンジンで、画面から確かめた（GR10）。
2. 根本原因：
   - 0460 の列のメニューは、セルの式（TB.ex）を 0400 の valueNumber に渡す。valueNumber は preview: false で計算していた。
   - 数字を含むセルは「語」と見なされない（noteWord）ので、止まらなかった。
3. 既存の試験で見つからなかった理由：表の列から統計・グラフへの試験は、数のセルだけで試していた。
4. 暫定対策：なし。
5. 恒久対策：
   - valueNumber は、WW-3 と同じ確かめ（changesSomething）を通る。当たるセルは数ではない扱いにして、計算しない。統計では「数でない答え n 個は入れていません」に数えられる。
   - valueNumber は preview: true で頼む。
   - answerNumber と tableAnswer は、履歴の行の分数を小数にするときに計算する。ここも preview: true にし、同じ確かめを通した。
     - 頼む式は行の値（insertText）で、ふつうは定義を含まない。ただ、ファイルから読んだ行の値は何でもありうる。
     - preview は、エンジンでは定義の確かめを足すだけで、ほかの計算は同じ（bridge/qalc-engine.cc の cmd_calc を読んで確かめた）。
6. 横展開：
   - 0400 で preview: false の所は、この 3 つだけだった。
   - ほかの preview: false（0100 の Giac の確かめ 11、0150 の 2、0380 の定義 1）は、段 1（K2）で 1 つずつ見る。案の §2 の表のとおり。
7. 再発防止試験：graph-review8 の CN-1 の 2 件と、test-review8graph の GR10。
8. 効果確認：
   - 780b83fe では GR10 が落ちた（qn7 = 5、qn8 = 9）。このブランチでは通る（どちらも定義されない）。
   - graph-review8 の CN-1 の 2 件は、0400 を直す前は 2 件とも落ちた。
9. 残存リスク：
   - 定義のセルは、知らせの中では「数でない答え」としか言わない。どのセルかは示さない。

## WW-4（中）関数を定義し直しても、回転体の表面積が前の関数のまま出た

1. 発生原因：
   - `ff(x) := x` の後で `ff(x) := 2x` にしても、回転体（0〜1、x 軸のまわり）の表面積は 2√2 π ≈ 8.886 のまま、「=」の正確な値で出た。
   - 正しくは 2√5 π ≈ 14.05。体積は正しく変わった。
2. 根本原因：
   - 定義が変わったとき、invalidateCatalogs は覚えた答えを名前で 1 つずつ空にしていた。そこに 3 つが入っていなかった。
     - revArcCache（√(1 + f′²) の形）
     - revSolveCache（f = 0 の根）
     - encCache（2 つの曲面で囲まれた部分）
3. 既存の試験で見つからなかった理由：回転体の試験は、1 つの関数で 1 回だけ計算していた。定義し直した後の答えは見ていなかった。
4. 暫定対策：なし。
5. 恒久対策：
   - 覚えた答えは、全部 QalcCore.engine.defCache(new Map()) で作る。登録した 7 つ：exactCache、realPartsCache、realRegionCache、revArcCache、revSolveCache、encCache、headCache。
   - invalidateCatalogs は QalcCore.engine.clearDefCaches() を呼んで、登録した全部を空にする。名前で並べるのはやめた。
   - headCache は、欄の文字と単位がキーで、変数に左右されない（見直しで確かめた）。それでも、エンジンの答えなので登録した。
   - 登録は core に置いた。ページの部品の名前を増やさないためで、parts の cross は 2,467 から 2,466 に下がった。
   - 段 3（K4）の derivedCache は、これを土台に deps（定義の版・設定の鍵）を足す。
6. 横展開：
   - page/app の `…Cache = new Map()` は、全部登録した（試験で数える）。
   - callKind（0380）は、もとから invalidateCatalogs で空にしている。
   - TB.calc（計算メモのセル）は表ごとに作り直すので、そのままにした。段 3 の見張り（caches）で数える。
7. 再発防止試験：
   - r3.test.ts の defCache・clearDefCaches。
   - graph-review8 の WW-4 の 2 件：invalidateCatalogs の後に 7 つが空、`…Cache = new Map()` が 0。
   - test-review8graph の GR06。
8. 効果確認：
   - 780b83fe では GR06 が落ちた（表面積 8.8857659）。このブランチでは 14.049629 で通る。
   - graph-review8 の WW-4 の 2 件は、直す前は 2 件とも落ちた。
9. 残存リスク：
   - 新しいキャッシュを登録せずに作ると、また漏れる。今は試験が `…Cache = new Map()` の形だけを数える。段 3 の caches の見張りで、名前によらず数える。

## WW-5（中）角度の単位を変えても、グラフは描き直されず、零点・極値は新しい単位で計算された

1. 発生原因：
   - ラジアンで sin(x)（−10〜10）を描き、角度の帯で DEG にして、グラフを開き直す。曲線はラジアンのままだった。
   - 「零点・極値」を押すと、「zero x = 0」が 7 回出た。min (−5π/2, −0.13665) なども出て、点は曲線の外にあった。
   - 回転体も、ラジアンの標本と答えのままだった。
2. 根本原因：
   - グラフの標本は、どの設定で作ったかを持っていなかった。
   - 設定を変えたとき、グラフを描き直すのは数の書式を変えたときだけだった。
   - 零点・極値・接線・面積・回転体は、その時の設定（度）で計算していた。
   - 回転体の revArcCache と revSolveCache は、式の文字だけがキーだった。度の sin(x) の微分と根も、ラジアンのものが使われた。
3. 既存の試験で見つからなかった理由：グラフの試験は、設定を変えずに流していた。設定を変える試験は、計算の欄と道具の欄だけだった。
4. 暫定対策：なし。
5. 恒久対策：
   - QalcCore.settings.sampleKey(engineOpts())：標本の値を変える設定（角度の単位、複素数、単位）だけで鍵を作る。桁、表記、分数、表示の基数は入れない。
   - 2D の標本は P.sampleKey、3D の標本は Q3.sampleKey として、作ったときの鍵を持つ。
   - **P.fresh()・Q3.fresh()**：鍵が今と違えば、グラフを描き直す（P.drawAgain・Q3.drawAgain）。描き直しは一度に 1 つで、途中ならそれを返す。
     - 2D の描き直しでは、描いた行、見る範囲、面積の範囲（0〜1 など）を保つ。「描く」と同じにすると、面積の範囲が −10〜10 に戻った（最初の試しで GR09 が落ちて分かった）。
     - 前の設定で出した印（零点・極値）と測った結果は消す。見る範囲は、手で動かしていなければ新しい値に合わせる。
     - 面積と回転体は、新しい標本から計算し直す。交点の欄（交点：…、範囲のチップ）も作り直す。範囲（a、b）は保つ。
       - 最初の版では交点の欄を作り直していなかった。段 0 の試験 test-i4-fresh の I4-03 で見つけた（度に変えた後も、ラジアンの −9.4248 … 9.4248 が残った）。2 つめのコミットで直し、GR09 で確かめる。
   - 描き直す時：
     - 設定を変えたとき（settingsChanged）
     - グラフを開き直したとき（openPlot）
     - 零点・極値・接線の前（needFresh）
     - 面積・長さ・回転体・断面の前（computeArea、computeLength、computeRevolution、computeSections）。描き直した後で、計算し直す。
     - 3D の体積・表面積・囲まれた部分の前（volumeAndSurface、computeEnclosed）。描き直しを待ってから計算する。
   - 回転体の revArcCache と revSolveCache は、鍵に sampleKey を足した。ほかのキャッシュ（exactCache、realPartsCache、realRegionCache、encCache）は、もとから鍵に iOpts（角度を含む）がある。
6. 横展開：
   - 角度を変える道は、全部 settingsChanged を通る（設定の画面、帯の cycle、元に戻す）。grep で確かめた。
   - 測る道具は、描き直しで結果を消すので、古い曲線の上の点は残らない。
   - 3D の点のタップの値は、描き直しの後の標本を使う。
7. 再発防止試験：
   - r1.test.ts の sampleKey。
   - graph-review8 の WW-5 の 3 件：回転体の鍵、P.fresh、Q3.fresh。
   - test-review8graph の GR07（2D と零点）、GR08（3D）、GR09（回転体の体積が度の値になる）。
8. 効果確認：
   - 780b83fe では GR07〜GR09 が落ちた。描き直しの頼みが 0 回、零点が 7 回、体積はラジアンのまま 0.8566358 だった。
   - このブランチでは全部通る。
     - plot と plot3d が angle "deg" で送られる。
     - 零点は x = 0 の 1 つ。
     - 体積は 0.000 318 975 18。mpmath の π∫₀¹ sin²(πx/180) dx = 0.000318975182… と合う。
9. 残存リスク：
   - 描き直しの途中で道具を押したとき、その道具は描き直しの後に計算し直される。描き直しより前に出ていた道具の答えは、一度消える。
   - 道具（三角形など）を開いたまま角度を変えたときは、このブランチでは見ていない（グラフだけ）。
   - 標本の鍵に入れたのは、角度・複素数・単位の 3 つだけ。ユーザーの変数の値でも標本は変わるが、それは段 3 の defsVersion で扱う。

## 流した試験

| 試験 | 780b83fe | このブランチ |
|---|---|---|
| core の試験（npm test） | 新しい 3 件が落ちる（changesSomething、defCache、sampleKey がない） | 全部通る |
| tests/refactor/graph-review8.cjs | 10/10 落ち | 10/10 |
| tests/ui/test-review8graph.js（アプリのエンジン、qemu） | GR01〜GR04、GR06〜GR10 が落ちる。GR05（対照）は通る | 10/10 |
| CI の check の全段（手元、/tmp/runci.py） | — | 47 段すべて exit 0（新しい段 graph-review8 を含む） |
| 20 万桁の回帰（tests/phase4/precision.sh、qemu） | — | PASS 200000 digits（エンジンは変えていない） |
| 見張りの数 | cross 2,467、types 221 | cross 2,466、types 220（上限を下げた）。ratchet の数は変わらない（engine 93、latest 39、numbers 999） |

- 途中のコミット（WW-3、CN-1、WW-4）でも、core の試験・graph-review8・見張りを流した。
  - 落ちたのは、まだ直していない項目の試験だけ。WW-3 の後は 7 件、CN-1 の後は 5 件、WW-4 の後は 3 件。
  - 見張りは、どのコミットでも上限を超えていない。
- 画面：ui-review/review8-graph（WW-3 の 2D・3D の知らせ、WW-5 の描き直し。ja・de の前後）。タップの数は変わらない。
- 全体試験（約 3,000 項目）は流していない。QCalc実装 が、直しを入れた後に流し直す。
