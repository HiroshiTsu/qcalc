# refactor/k2-engine-plot-221：段 1E、グラフはエンジンでも何も定義しない（WW-3 のエンジンの側、QCalc実装、2026-12-21）

- 担当：QCalc実装。依頼：レビュー担当 12-21 14:36（D-087。段 1E）。
- 計画：plan/refactor-prevention-221 の handoff/plan/refactor-prevention-221.md、K2 の (a) のエンジンの側。
- 見直し：review/qcalc-impl2-whole の handoff/reviews/qcalc-impl2-20261221-whole/review.md の WW-3。
- 基点：integration/2.2.1 の 780b83fe。エンジンを変えるのはオーナーの判断（AGENTS.md）で、この段はオーナーが決めた。
- 触ったもの：
  - bridge/qalc-engine.cc（cmd_plot、cmd_plot3d、新しい plot_changes_something）
  - app/jniLibs/arm64-v8a/libqalcengine.so
  - tests/phase1/engine-defs.py、tests/sanitize/requests.py
- ページは変えていない（ページの側の WW-3 は、QCalc実装2 の fix/review8-graph）。

## 9 項目（WW-3 のエンジンの側。高、原因の種類：主 E）〔継続〕

1. 発生原因：plot と plot3d は、送られた式と範囲を、そのまま計算していた（expressionToPlotVector、calculate）。
   - plot ["zv := x^2"] の後、zv は最後の点の値になっていた。
   - plot ["x + save(7, \"zq\")"] の後は zq = 7、plot3d の save も同じ。範囲の欄（min に save(1, "zr")）でも定義された。
   - 知らせはなかった。
2. 根本原因：「状態を変える式は計算しない」確かめは calc の先出しにだけあり、利用者の式を計算するほかの命令（plot、plot3d）になかった（K2）。
3. 既存の試験で見つからなかった理由：M5（横展開しない）。
   - engine-defs（QRF-41）とサニタイザーの依頼は、calc の定義だけを試していた。
   - plot・plot3d に定義を送る試験はなかった。
4. 暫定対策：
   - 試験：9f28e2ab。
   - エンジン：521bf6bb。
5. 恒久対策：
   (a) plot_changes_something（新しい関数）。式と範囲の欄（plot の min・max、plot3d の xmin・xmax・ymin・ymax）を、点を 1 つも計算する前に見る。
       - ":=" を含み、libqalculate の expression_contains_save_function が定義と見るもの（zv := x^2、f(x) := x）は止める。
       - parse した形に save・export・command・register・stack・plot などの関数（changes_something。中に save を含む自分の関数も）があるものも止める。
       - 当たれば、エラー "A graph cannot define or save anything: define it in the calculation field" を返す。
       - "=" の方程式（y = x^2、x^2 = 2）は止めない。plot は点ごとに比べて計算し、何も定義しないため（zz2 = x を送っても zz2 は定義されないことを確かめた）。ページの "x = 2"・"y = …" も描ける。
   (b) ページの確かめ（fix/review8-graph）から漏れた形も、エンジンで止まる。
   (c) engine-defs の SD19〜SD22 と、サニタイザーの依頼 8 つ（式・範囲・引用符の中・閉じていない・長い）。
6. 横展開：利用者の式を計算するエンジンの命令を見た。
   - calc：先出しで止める。＝で確定したときは定義してよい（今までどおり）。
   - set_ans：値だけ。
   - define_var・define_func：定義の命令そのもの。
   - plot と plot3d だけが抜けていて、今回止めた。
7. 再発防止試験：
   - engine-defs SD19〜SD22。前のエンジン（dc1889e3、PC 版 b78c2546）では SD19・SD20・SD21 が落ち、後は 27/27（電話のエンジンを qemu で、PC 版も）。
   - SD22 は対照例：sin x と x^2 = 2 の plot、sin x cos y の plot3d は前と同じ値。
8. 効果確認（前後の比べ）：

   | | 前（780b83fe、dc1889e3） | 後（521bf6bb、001d2375） |
   |---|---|---|
   | 同じ手順でエンジンを作り直す | dc1889e3 と同じになる（PC 版は b78c2546 と同じ） | 001d2375（13,325,560 バイト）、PC 版 58398189 |
   | engine-defs（qemu） | 24/27（SD19〜SD21 が落ちる） | 27/27 |
   | 20 万桁：前と後を直接比べた（qemu、sqrt(2)、3 回） | 1.67〜1.75 s、31.6 MB | 1.67〜1.75 s、31.6 MB。出力は 3 回とも前と同じ（cmp） |
   | 20 万桁：tests/phase4/precision.sh（a4a20f2 と比べる） | PASS（12-21 の全体試験） | PASS（1.65〜1.68 s、31.5 MB） |
   | サニタイザー：同じ 82 の依頼（前は 780b83fe の bridge から同じ手順で作った） | メモリ 0・未定義 0・リーク 0 | メモリ 0・未定義 0・リーク 0 |
   | 82 の依頼の答え | 新しい plot の 8 つは ok: true（定義された） | その 8 つだけ ok: false。ほかの 74 は ok も止まったかも同じ（違うのはかかった ms だけ） |
   | refcheck | 690/693 | 690/693 |
   | エンジンの段（run_all --only phase） | 73/0（12-21 の全体試験） | 73/0 |
   | 時間（PC 版、3 回） | sin x の plot 500 点 × 20：0.16〜0.18 s。x+x+…（1 万項）の plot：0.27 s | 0.12〜0.13 s（差は揺れの中）。1 万項：0.46〜0.47 s（parse が 1 回増えた分） |

   - グラフを描く画面の試験（後のエンジンで）：test-exprrows220、test-review5tools210 9/9、test-review6-top210 4/4、test-render3d 9/9、test-review201 10/10。
   - 例（PC 版、-10〜10 を 20 刻み）：
     - plot ["zv := x^2"] の後の calc zv：前は 85 + 535/729（最後の点の値で定義された）、後は plot が ok: false で、zv は変数にならない。
     - plot ["x"] の min が save(1, "zr")：前は zr = 1、後は ok: false で zr は定義されない。
     - plot ["zz2 = x"]：前も後も ok: true で、zz2 は定義されない（calc zz2 は前も後も 2z²）。
9. 残存リスク：
   - エンジンの文は英語のまま。ページの localMessage の表（MESSAGES）に、まだ訳がない。ページの確かめから漏れたときだけ出る。
     - QCalc実装2 のページの文に合わせて訳を足すか、同じ文にする（板で相談中）。
   - 確かめは parse を 1 回足すので、とても長い式ではその分の時間がかかる。
     - 1 万項の x+x+… の plot は 0.27 s から 0.47 s になった（上の表）。ふつうの式では揺れの中。
     - := を含む 1 万項の式（サニタイザーの依頼「plot := long」）は、parse の前に止まる（0 ms）。
     - 入れ子が深すぎる式は、今までどおり too_deeply_nested で止まる。

## N-1：set_ans も何も定義しない（段 0 で見つかったもの、オーナーの決定 12-21）〔継続〕

- 依頼：レビュー担当 12-21 16:45【３】。段 1E と同じ形で直す。20 万桁とサニタイザーは段 1E とまとめて前後を比べる。
- コミット：
  - 試験（a1fbd80f）：engine-defs SD23〜SD25、サニタイザーの依頼 4 つ。
  - 移すだけ（ee68a7a4）：plot_changes_something を cmd_set_ans の上に移し、text_changes_something にした。
    - その源から作った PC 版は、移す前と同じファイル（58398189…）。
  - 直し（587d45a1）：set_ans の確かめと、電話のエンジン c4f158e0（13,326,576 バイト）。

1. 発生原因：set_ans は、渡された値をそのまま計算していた。
   - set_ans "save(7, \"i1q\")" で i1q = 7、"sc := 3" で sc が定義された（段 0 の I1-E4）。
2. 根本原因：「状態を変える式は計算しない」確かめが calc の先出しと（段 1E で）plot・plot3d にだけあり、ans を戻す命令になかった（K2）。
3. 既存の試験で見つからなかった理由：set_ans の試験は、正しい値（1/3、20 万桁、近似の値）だけだった。
4. 暫定対策：なし（ページは行の値しか渡さないので、画面からは起きないと考える。段 0 の見立て、未確認）。
5. 恒久対策：
   - set_ans も、計算する前に text_changes_something で確かめる。当たれば "A value given back as ans cannot define or save anything" を返し、ans は変えない。
   - 確かめでは、30 桁より長い数字の続きを 1 桁として読む。
     - 数字は何も定義しない。20 万桁の値の parse に、この確かめだけで PC で 1.4 s かかったため。
     - 直した後は、20 万桁の値の set_ans は前と同じ 0.06 s。20 万桁の後ろに save を付けた値は断る。
6. 横展開：利用者の式を計算するエンジンの命令を、もう一度見た。
   - calc：先出しで止める。＝は定義してよい。
   - plot・plot3d：段 1E。
   - set_ans：今回。
   - define_var・define_func：定義の命令そのもの。
   - ほかの命令（catalog、user_defs、delete_def、unstore ほか）は式を計算しない。
7. 再発防止試験：engine-defs SD23〜SD25。
   - SD23・SD24：save(…)、:=、f(x) := を断り、何も定義されない。
   - SD25（対照）：1/3（ans × 3 = 1）、2,000 桁の小数は前と同じに入る。
8. 効果確認（段 1E とまとめた前後。前は 780b83fe のエンジン）：

   | | 前（780b83fe、dc1889e3） | 段 1E（be56705c、001d2375） | 後（587d45a1、c4f158e0） |
   |---|---|---|---|
   | engine-defs（電話のエンジン、qemu、30 件） | 25/30（SD19〜SD21・SD23・SD24 が落ちる） | 28/30（SD23・SD24） | 30/30 |
   | 20 万桁：前と直接比べる（qemu、3 回） | — | 出力は前と同じ | 出力は前と同じ（1.7〜2.8 s、31.6 MB。画面の試験と同時に流したので時間は揺れが大きい） |
   | 20 万桁：precision.sh | PASS | PASS | PASS |
   | サニタイザー（同じ 86 の依頼） | メモリ 0・未定義 0・リーク 0 | — | メモリ 0・未定義 0・リーク 0 |
   | 86 の依頼の答え | — | — | 違うのは新しい 12（plot 8、set_ans 4）の ok だけ（true → false） |
   | refcheck | 690/693 | 690/693 | 690/693 |
   | エンジンの段（15 job） | 73/0 | 73/0 | 73/0 |

9. 残存リスク：
   - ページが set_ans に渡すのは行の値だけなので、断られる値は送らない（I1-E4 は、ページを通さずエンジンへ直接送る試験）。
   - invariants-known.json の I1-E4 は、このエンジンが入る枝（段 2 の refactor/k3-async-latest-221 にこの枝をマージする）で外す。I1-E2・I1-E3（段 1E）も同じ。

## CI

- check.yml の全 46 段を手元で流した（521bf6bb）：全部 0。mutate-core は 982 中 911 を見つけ、92.8%（ok）。
- N-1 の後（587d45a1）にも全 46 段を流した：全部 0。mutate-core 92.7%（ok）。
- エンジンを変えたので、エンジンの段（run_all --only phase）と engine-defs も流した（上の表）。

## 未実施

- 画面の試験の全部（202 job）と 800 問は、この段では流していない。全部の段が入った後の全体試験で流す（レビュー担当 12-21 14:36）。
- グラフを描く画面の試験は 5 本だけ流した（上の 8.）。
- 実機の確かめはしていない（オーナーと行う）。

## 担当の解除

- 段 1E はこれで終わり。統合はレビュー担当が行う。
