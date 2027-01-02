# 全体試験を GitHub Actions で流す（ci/full-test、D-050）

公開の前の全体試験（tests/server/run_all.py の全部の job、2.2.1 で 269）を、Claude のクレジットを使わず GitHub の計算機で流すための仕組み。
始めるのは手だけ（Actions → full-test → Run workflow）。Actions を有効にするのはオーナーと一緒に行う。

**手で始める workflow は、既定のブランチ（main）にファイルがないと「Run workflow」のボタンが出ない**（GitHub の決まり）。main に .github/workflows/full-test.yml があれば、ボタンで流すブランチ（integration/… や release/…）を選べ、そのブランチの full-test.yml と tests/ci/ が使われる。main に入れるのはオーナーの承認が要る（D-048 の形）。流すブランチには ci/full-test の中身（tests/ci/、tests/server/ の直し）も入っている必要がある。

## push ごとの試験（.github/workflows/check.yml、2.3.2 から）

| 枝 | 流れる組 |
|---|---|
| 作業の枝：feature/・fix/・refactor/・test/・docs/・plan/・spike/・store/・build/・perf/ | 速い組：check・guard・reading（fix/・feature/・refactor/ は merged も）。約 30 分の計算機の時間 |
| まとめる枝：feature/names-…、次の版の枠、stage/・review/・integration/・release/・main、そのほかの名前。プルリクエスト | 全部（mutate・invariants・walk・ui・shape も） |
| 作業の枝で、コミットの文に `[all checks]` がある push | 全部 |

- 速い組は、次の push が来ると止まる。遅い組（まとめる枝では reading も）は終わりまで流れ、いちばん新しい push が後ろで待つ。
- 枠を作る時は stage/<版> と名付ける。違う名前（feature/next-233 など）なら、check.yml の一覧（7 か所）に書く。どちらでも、merged の `INTEGRATION` を新しい枠にする。`node tests/ci/scope.cjs` が、書き忘れを言う。
- `node tests/ci/scope.cjs <枝の名前>` で、その枝で流れる組が分かる。
- なぜこの形か、減らしても見逃さないことの確かめ：handoff/integration/feature-next-38.md。

## 流れ（.github/workflows/full-test.yml）

| job | 何をするか | runner |
|---|---|---|
| plan | tests/ci/plan.py が run_all.py の job を数え、段階の試験を 1 つのグループ（phase）、エンジンの長い試験を engine、サニタイザーを sanitize（2.2.1）、画面の試験を N のグループ（ui-1〜ui-N）に分ける。分け方は前の全体試験の秒（timings.tsv）で、長いものから、合計のいちばん少ないグループへ。同じ木と N なら、いつも同じ分け方 | ubuntu-24.04 |
| test（matrix） | グループごとに 1 つの runner。setup.sh で道具を入れ、run-group.sh で試験用のサーバーを起動し、run_all.py --names でそのグループの job だけを流す。結果（summary.tsv、logs/、env.txt ほか）を artifact に残す。1 job の上限は 350 分（GitHub の上限 6 時間の内） | 既定は ubuntu-24.04-arm（arm64） |
| summary | 全部のグループの結果を merge.py で 1 つの表にし、実行の要約（Summary）に出す。計画の job が結果にないものは「未実施」。項目が 0 で、ログに SKIP の行がある引退した試験（test-news122、test-news200）は「対象外」（合格に数えず、理由と一緒に別の表）。終了コードは、全部の job が流れて全部合格（または対象外）したときだけ 0 | ubuntu-24.04 |

- 計算エンジンと Giac は、アプリに入っている arm64 のプログラム（app/jniLibs/arm64-v8a の libqalcengine.so と libgiacengine.so、どちらも静的にリンクした arm64 の実行ファイル）。**arm64 の runner ではそのまま動く**（公開のリポジトリでは無料）。x64 の runner（入力 runner: ubuntu-24.04）では qemu-aarch64-static の上で動き、遅いので QCALC_TIME_LIMIT=240 にする。ビルドはしない（アプリと同じ実行ファイルを試す）。
- 試験用のサーバーは tests/server/dev_server.py（Giac あり）。test-intervalanswer210 のグループだけ、桁を失う模擬のエンジン（tests/server/lossy_engine.py）のサーバーを 2 つ（Giac なし・あり）足す。
- 安全：権限は contents: read だけ。actions は全部コミットの SHA 全桁で固定（checkout v7.0.1、setup-node v7.2.0、upload-artifact v7.0.2、download-artifact v8.0.2。12-15 に git ls-remote で確かめた。タグはどれもコミットを直接指す）。鍵・シークレットは使わない。checkout の資格情報は残さない。setup-node の自動キャッシュは切った。npm は package-lock.json で版と integrity を固定し、install の台本を動かさない（--ignore-scripts）。mpmath はハッシュで確かめる（requirements.txt）。apt は Ubuntu の公式の置き場だけ。
- **評価用の非公開の 200 問は入れない**（リポジトリにない。読みもしない）。

## 手元で同じ手順を流す

```
bash tests/ci/setup.sh --check                    # 道具がそろっているか（入れない）
python3 tests/ci/plan.py --groups 8               # グループの分け方
bash tests/ci/run-group.sh phase /tmp/ci/phase 8  # 1 つのグループ（root なら QCALC_CI_USER=一般のユーザー：P1-ui の Chromium の砂場）
QCALC_CI_NAMES=names.txt bash tests/ci/run-group.sh ui-x /tmp/ci/ui-x 8   # 決めた job だけ
python3 tests/ci/plan.py --groups 8 --out /tmp/ci/plan.json
python3 tests/ci/merge.py --plan /tmp/ci/plan.json --results /tmp/ci --out /tmp/ci/merged   # 1 つの表と終了コード
```

PC で Playwright の Chromium が別の場所にあるときは PLAYWRIGHT_BROWSERS_PATH を付ける。

## runner で流せない・全体試験に入っていない試験

| 試験 | 理由 | 扱い |
|---|---|---|
| AU-audit（handoff/integration/audit.cjs） | 比べる 3 つの木（a4a20f2、442dc9a、直した木）を書き出したフォルダを --audit で渡す必要がある。2.1.0 の全体試験でも流していない | 計画に入らない（run_all.py は --audit がないと作らない）。必要なら木を用意する手順を足す |
| 開発用 800 問の採点（tests/eval800/grade.py） | SymPy が要る（D-014：手元の答え合わせだけ） | 800 問と 2.2.0 の 3 問を流すのは engine の EN-eval800（2.2.1）。採点済みの答え（tests/eval800/answers.tsv）と比べる。違う答えが出たら不合格にし、手元で採点して表を書き直す |
| Giac のサニタイザー（tests/sanitize/run-giac.sh） | 合格・不合格を機械で決められない。Giac 自身のヘッダー（gen.h）の「位置がそろっていない読み書き」が前から出るので、前の版の報告と人が比べる | 手元で流す。結果は handoff/integration/fix-full-test-ci-221.md。Giac の .so か bridge/giac-engine.cc が変わったら流し直す |
| 評価用の非公開の 200 問 | 非公開（GitHub に置かない） | 入れない |
| 実機の試験（tests/phase3/device.md、tests/phase4/device.md、SH-M26） | 電話が要る | 公開の前にオーナーが行う |
| run_all.py に入っていない Node・Python の試験：tests/review6/check6-strict.cjs、tests/stats/quantile-check.cjs、tests/it-review/graph.cjs・num.cjs、tests/refactor/math3d.cjs、tests/mathlive、tests/mathview、tests/cas-rules、tests/ans-precision | 全体試験の定義（run_all.py）に入っていない。runner では流せるはず（Node と Python だけ） | 全体試験に足すかは指示役が決める（足すなら run_all.py の phase の一覧に 1 行ずつ） |

## runner で最初に確かめること（full-test #1 の結果、12-15）

full-test #1（run 49474557042、d2bdeef、ubuntu-24.04-arm）は 11 分 37 秒。job 185、項目 1,370 合格・7 不合格。

| 点 | 心配 | #1 の結果と手当て |
|---|---|---|
| arm64 の runner でそのまま動くエンジン・Giac | 手元は x86_64（qemu の道だけ） | 動いた（P1-engine、RC-engine、P2-precision、Giac を使う画面の試験が合格） |
| arm64 の Chromium（Playwright の linux-arm64 版） | 手元にない | 動いた（画面の試験 170 job のうち 164 が合格。残りは字体） |
| P1-ui の Chromium の砂場（chromiumSandbox: true） | Ubuntu 24.04 の AppArmor | 動いた（P1-ui 10/10） |
| 字の幅を測る画面の試験 | runner の字体が手元と違う | **落ちた（6 項目）**。runner には Inter がなく、ページの system-ui と sans-serif が DejaVu Sans（幅が広い）になり、360 px・ドイツ語・文字 200 % などで 3〜10 px はみ出した。期待値を作った環境では Inter（fonts-inter と fontconfig の規則）。setup.sh が fonts-inter と tests/ci/fontconfig/56-qcalc-ci-inter.conf を入れ、--check と env.txt で確かめる。手元で runner と同じ字体にすると同じ 6 項目が落ち、Inter と規則を足すと通る。実機の system-ui は Roboto（Inter より狭い）で、製品の不具合ではない |
| Java の版 | — | **P3-state が止まった**。runner の PATH と JAVA_HOME の先頭は runner に元からある Java 17 で、tests/phase3/StateQA.java（Java 19 から）がコンパイルできない。run-group.sh が Ubuntu の openjdk-21 を先頭にする（ないときは Java を使う job のグループを止め、未実施にする） |
| 時間帯 | runner は UTC、手元はいつも TZ=Asia/Tokyo | 時間帯で落ちた試験はなかった（185 job を UTC で流した）。落ちた 6 本も手元で TZ=UTC にして通る |
| 引退した試験 | — | test-news122・test-news200（ja・en）は SKIP で 0 件（2.1.0 と同じ）。merge.py が「不合格」に数えていた → 「対象外」に分けた |
| x64 の runner（qemu）での時間 | 手元の qemu の道と同じだが遅い | まだ流していない。QCALC_TIME_LIMIT=240。グループ数を増やす（入力 groups） |
| 同時に動く runner の数 | 無料の計画は同時 20 job まで | 既定 9 job（phase ＋ ui 8）で問題なし |

成果物（artifact）は、この作業環境からは取れない（GitHub の保存先がこの環境の網の許可にない）。#1 の調べは、job のログ（API）と、手元で runner の字体・Java・時間帯をまねた再現で行った。

## 2.2.1 で足したグループ（fix/full-test-ci-221）

| グループ | job | 何を見るか |
|---|---|---|
| engine | EN-engine-defs | 定義と、答えの時間の上限（tests/phase1/engine-defs.py） |
| engine | EN-engine-fixes | libqalculate へのパッチの答え（tests/engine/engine-fixes.cjs と values.json、616 件） |
| engine | EN-complex-forms | 複素数の 5 つの形 × 角の単位 3 つ：書いた文を読み戻して値と比べる（tests/engine/complex-forms.py） |
| engine | EN-dose-unasked・EN-small-digits | 線量を打っていない答えに Gy・Sv を出さない、10⁻⁵⁰³⁰ でも次の計算へ全部の桁を渡す（tests/engine/dose-unasked.cjs、small-digits.py） |
| engine | EN-factorial-gcd | x!（整数でない数、where、微分、積分、極限）と、0 を含む gcd・lcm を mpmath と比べる（tests/engine/factorial-gcd.py） |
| engine | EN-limits | 極限：値の分かっている 68 と、でたらめに作った式を、遠くの値（mpmath）と比べる（tests/engine/limits.py） |
| engine | EN-cancel | 数にして初めて消える π²・e² の項を持つ式を mpmath と比べる（tests/engine/cancel.py） |
| engine | EN-against-old | 2.2.0 と今の両方に同じ式を打ち、値が違う物は計算した値か決めた番号があるか（tests/reading/against-old.cjs、against-right.json、worked.py。2.2.0 は GitHub から取る。理由のない物は一覧に出すだけで、不合格にしない。表の式は check が不合格にする） |
| engine | EN-against-defs | 名前を決めてから使う（変数・関数・計算メモ・グラフ・表・保存・消す・決め直す）約 7,700 通りを、2.2.0 と今の両方で。正しい値の分かる物は値で判定（tests/reading/against-defs.cjs、defs-texts.cjs） |
| check（reading） | same-everywhere | かっこのない式（sin 2x、1/2x、x\|x\|、cos πx など約 130）を、計算の欄・y =・r =・媒介変数・陰関数・3D・表・接線・面積・長さ・体積・スライダーなど 29 の所に入れ、どこでも JavaScript で計算した値になるか（tests/reading/same-everywhere.cjs、約 4 分） |
| check（reading） | sliders-drawn | スライダーの値と、描いた値が同じか。スライダーになり得る 42 字（単位・定数・接頭語の字を全部含む）× 35 の形 × 2D・3D。スライダーが出ない字は、知らせがあるか、描かないか（tests/reading/sliders-drawn.cjs、約 10 秒） |
| check（reading） | where-inside | かっこの中の where の値（`(∫₀ᵐ m x dx where m = 2) + 1`）が、関数の変数の所を除いて、文字のある所すべてに入るか。33 の式を 8 つの文字で、数を直接書いた式の答えと比べる（tests/reading/where-inside.cjs、約 5 秒） |
| check（reading） | names-put | 計算メモと、道具の自分の公式で、名前の値が式の木の示す場所に入るか（`xy`、`2sinθ`、`sin 2θ` など）。JavaScript で計算した値と比べる（tests/reading/names-put.cjs、約 5 秒） |
| check（reading） | own-units | 単位や定数と同じ名前の変数（m、s、c など 40）を作っても、ほかの単位と定数の値が変わらないか、答えの読み直し・一覧・消した後が正しいか（tests/reading/own-units.cjs、約 20 秒） |
| check（reading） | names-target | 単位の名前の変数（USD、min、ft など、単位の一覧の 6 分の 1）を作っても、to の後の単位が前と同じ値か、理由を言って止まるか |
| check（reading） | bare-tex | かっこなしで値を並べる関数（gcd 12, 18 など、値を取る全部）が、教科書の入力でも入力欄と同じ意味になるか |
| check（reading） | spelled-units | 単位の名前を 1 つずつ変数にして（m := 7）、同じ単位のほかの名前（meter、meters）と、つづった単位が、変数のないときと同じ答えか（tests/reading/spelled-units.cjs。CI は 6 分の 1） |
| engine | EN-doors-old | 2.2.0 と今の両方の画面で同じ操作をして、できた行を比べる：貼り付け（表・金額・改行）、メモへの共有、キーで打つ順、＝の後の続き、⌫、行の編集、音声と写真の文（tests/reading/doors-old.cjs、doors-old.tsv）。違う物は正しい答えが表に要る |
| engine | EN-unit-prefixes | 単位の名前の全部 × 接頭語の全部を、エンジンと画面に読ませる（tests/reading/unit-prefixes.cjs、約 1 万 7 千語） |
| engine | EN-integrals | 不定積分を微分して元の式に戻す。種で作った式（tests/engine/integrals.py） |
| engine | EN-powers | べきと根の整理を、0 の両側の点で元の式の値（mpmath）と比べる。種で作った式（tests/engine/powers.py） |
| engine | EN-giac-store | Giac の全部の関数を 6 つの形で。何も残さない、断る表、ファイルを触らない |
| engine | EN-giac-order | 同じ依頼を後ろから流し、前からの答えと比べる |
| engine | EN-eval800 | 開発用の 800 問と 3 問を画面で解き、採点済みの答えと比べる |
| screens | UI-test-uiaudit221 | 画面の決まり（はみ出し・48 px・色など）を、CI の ui と同じ条件（Giac なし、1 本だけ）で数える。Giac があると画面が 4 つ増える。その上限の数も決めてある（feature/release-prep2-221）ので、どちらでも流せる |
| sanitize | SA-qalc-engine | 計算エンジンを ASan・UBSan 付きで一から作って流す。**いつも x64 の runner**（作り方が x86-64 用）。約 1 時間 |

- 画面のグループに test-i3-lastwins を足した（わざと遅くしたエンジンのサーバーを、そのグループだけ起動する）。
- Giac のサーバーを GIAC_BASE でも渡す。前は渡しておらず、test-i1-noeffects の I1-E5、test-giacrefused221、test-giactext221 が、流れても中身を飛ばしていた。
- engine と sanitize だけを手元で流す：`bash tests/ci/run-group.sh engine /tmp/ci/engine`、`QCALC_ASAN_DIR=<前に作ったフォルダ> bash tests/ci/run-group.sh sanitize /tmp/ci/san`。

## ファイル

- .github/workflows/full-test.yml：手で始める workflow（check.yml とは別）。
- tests/ci/plan.py：job の一覧とグループ。tests/ci/timings.tsv：job ごとの秒（分け方にだけ使う。2.2.1 の版は PC のエンジンで 2 本ずつ流したもの）。
- tests/ci/setup.sh：runner の道具（--check で確かめるだけ）。tests/ci/package.json・package-lock.json：Playwright 1.66.1。tests/ci/requirements.txt：mpmath 1.4.1（ハッシュ）。
- tests/ci/run-group.sh：1 つのグループを流す（Java 21 を先頭にする。env.txt に Java と字体）。tests/ci/merge.py：1 つの表と終了コード。tests/ci/test-merge.py：merge.py の試験（10 の場合。plan の job で流す）。
- tests/ci/fontconfig/56-qcalc-ci-inter.conf：ページの system-ui と sans-serif を Inter にする規則（setup.sh が runner の /etc/fonts/conf.d に置く。番号の 56 に意味がある：ファイルの中の説明）。
- tests/server/run_all.py：--list（job の一覧だけ書く）、--names（決めた job だけ流す）、終了コード（全部合格のときだけ 0）を足した。tests/server/lossy_engine.py：arm64 ではそのまま動く。

## push の前に、ここで check を流す（2.6.0）

`node tests/ci/here.mjs`：GitHub の check の仕事「check」の段（110、エンジンも画面も使わない）を、この機械で 4 つずつ流す。約 6 分。`--only 言葉` で、その言葉のある段だけ。`--list` で一覧。まとめ役に枝を渡す前に、必ず 1 回流す（2027-01-02、push してから 1 時間後に見つかる、試験の側の書き忘れが 2 回続いたため）。
