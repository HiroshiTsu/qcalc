# 全体試験を GitHub Actions で（ci/full-test、D-050、QCalc実装2、2026-12-15）

- 担当：QCalc実装2（レビュー担当 12-15 14:20 の依頼、D-050）。
- 基点：integration/2.0.1-codex ee28752f（D-050 の記録まで）。
- 対象：.github/workflows/full-test.yml（新しい）、tests/ci/（新しい：README.md、plan.py、run-group.sh、merge.py、setup.sh、timings.tsv、package.json・package-lock.json、requirements.txt、.gitignore）、tests/server/run_all.py、tests/server/lossy_engine.py、この記録。
- 変えていないもの：アプリのファイル（app/、エンジン、Giac、ページ）、試験の中身、QCalc実装 の check.yml（パイロットのブランチにある。別のファイル）、GitHub の設定。
- 状態：手元で確かめて push した。Actions を有効にして最初に流すのはオーナーと。担当の解除：指示役のレビューで直しがなければ解除。

## 作ったもの

使い方と仕組みは [tests/ci/README.md](../../tests/ci/README.md)。要点：

- 手で始める（workflow_dispatch）だけ。入力は runner（既定 ubuntu-24.04-arm、または ubuntu-24.04）とグループの数（既定 8）。
- plan → test（matrix：phase ＋ ui-1〜ui-8、fail-fast なし、1 job 350 分まで）→ summary（1 つの表と終了コード）。
- エンジンと Giac はアプリの arm64 の実行ファイルそのまま。arm64 の runner（公開のリポジトリは無料、4 コア・16 GB）ではそのまま、x64 では qemu の上。ビルドはしない。
- 権限は contents: read だけ、actions は SHA 全桁で固定、鍵・シークレットなし、評価用の非公開 200 問は入れない。
- release/2.1.0 で直した run_all.py の引数の直し（8561f1b：言語を読む試験だけに言語、test-intervalanswer210 に --sim・--simg）が integration に入っていなかったので、このブランチに取り込んだ（cherry-pick、中身は同じ）。

## run_all.py と lossy_engine.py の直し（試験の道具だけ）

| 直し | 理由 |
|---|---|
| `--list FILE`：流す job の一覧を JSON に書いて終わる | 計画（どの runner がどの job を流すか）と、流れなかった job（未実施）を見分けるため |
| `--names FILE`：書いた名前の job だけを流す。知らない名前があれば止める | 1 つの runner で自分のグループだけを流すため |
| 終了コード：全部の job が流れて全部合格したときだけ 0（今までは何があっても 0） | AGENTS.md「自動の試験は終了コードで判定」 |
| lossy_engine.py：arm64 のコンピューターではエンジンをそのまま動かす | arm64 の runner に qemu がない |

## 手元で確かめたこと（PC、Linux x86_64、qemu-aarch64-static、Chromium 1.63.0）

| 確かめたこと | 結果 |
|---|---|
| setup.sh --check（道具がそろっているか） | /usr/bin/time がなかった（apt で入れた）。ほかはそろっている |
| plan.py（8 グループ） | 185 job（phase 15、画面 170）。画面のグループは 20〜25 job、2.1.0 の秒でどれも約 1,075 秒。185 の名前に重なり・抜けなし |
| run-group.sh phase | **15 job、73 項目、全部合格、終了コード 0**（P1-ui は一般のユーザー nixbld1 で、Chromium の砂場を保って）。2.1.0 の全体試験と同じ 73 項目 |
| run-group.sh（5 つの画面の試験だけ：test-algo200、test-giac210、test-intervalanswer210、test-splitunits210、test-statsreview6） | **5 job、49 項目、全部合格、終了コード 0**。試験用サーバー 3 つ（Giac つき、桁を失う模擬の Giac なし・あり）が起動し、終わると止まった |
| merge.py：全体の計画に phase だけ | 合格 15、未実施 170、終了コード 1（結果のないグループの job は「未実施」） |
| merge.py：流した 20 job だけの計画 | 合格 20、終了コード 0 |
| merge.py：1 つを不合格に、1 つを消した結果 | 不合格 1、未実施 1、終了コード 1 |
| workflow の YAML | Python の yaml で読めた。actions は 4 種類とも SHA 全桁（git ls-remote で確かめた） |

## 未実施

- GitHub の上で流すこと（Actions がまだ有効でない。オーナーと）。
- arm64 の runner の道（エンジン・Giac をそのまま、arm64 の Chromium）：手元に arm64 がない。最初の実行で確かめる。
- 画面の試験の全部（170 job）を手元で流すこと（依頼どおり、数本だけ）。
- actionlint（workflow の検査の道具）：入れようとしたが、作業環境の決まりで止められた。YAML の読み込みと目での確かめだけ。

## 残る課題・オーナーに決めてもらうこと

- **Run workflow のボタンは、main に full-test.yml があるときだけ出る**（GitHub の決まり）。main に入れるか（オーナーの承認）、それまでは流せない。流すブランチ（integration など）には ci/full-test の中身が要る。
- run_all.py に入っていない試験（check6-strict、quantile-check、it-review、math3d、mathlive ほか）と開発用 800 問を全体試験に足すか（tests/ci/README.md の表）。
- 実機の試験は公開の前にオーナーと（D-050、第 7 版 §7）。

## full-test #1 の結果と直したこと（12-15 15:08 の依頼、QCalc実装2）

full-test #1（run 49474557042、d2bdeef、ubuntu-24.04-arm、11 分 37 秒）：job 185（合格 174、不合格 11）、項目 1,370 合格・7 不合格。同じ d2bdeef の #2（run 49476353564）も同じ結果（揺れではなく環境の差）。
不合格は 3 つの原因で、どれも試験の準備（tests/ci）の側。製品のコード（app/）を直すべき不具合はなかった。時間帯（runner は UTC）で落ちたものはなかった。

調べ方：成果物（artifact）はこの作業環境から取れない（GitHub の保存先がこの環境の網の許可にない）。job のログを API で読み、
merge.py の数え方を同じ結果で作り直して確かめ、手元（x86_64、qemu）で runner の時間帯（TZ=UTC）、字体（Inter と規則なし）、
Java（javac --release 17 の偽物を先頭）をまねて、runner と同じ数で落ちることを再現してから直した。

| 基点 d2bdeef の上のコミット | 内容 |
|---|---|
| 13d6f5b | 字体：setup.sh が fonts-inter（Ubuntu の universe）と tests/ci/fontconfig/56-qcalc-ci-inter.conf を入れ、--check で system-ui・sans-serif が Inter かを確かめる。env.txt に字体 |
| e074d10 | Java：run-group.sh が Ubuntu の openjdk-21 を PATH と JAVA_HOME の先頭にする。ないときは Java を使う job のグループが最初に止まる（未実施）。setup.sh --check で Java 21 |
| ae8fa7d | 試験 tests/ci/test-merge.py（merge.py の 10 の場合）。直す前は 9/10 |
| 17acc13 | merge.py：「対象外」（項目 0、ログに SKIP、終わり方が正常）。合格に数えず、理由と一緒に別の表。test-merge 10/10 |
| 7104697 | workflow：plan の job で test-merge.py を流す |
| （この記録） | README の「runner で最初に確かめること」に #1 の結果、この節 |

### CI-FONT（中、原因の種類：主 S）runner の字体が期待値を作った環境と違い、幅の 6 項目が落ちる

1. 発生原因：C3D06（test-cad3d200）、CF07（cadfix200）、CM07（cadm200）、CS06（cadstep200）は、ドイツ語・360 px・文字 200 % で、ボタンが 14〜370 px（10 px はみ出す）。PG01（prog122）は英語 360 px でタブ「Functions」「Calculus」が「…」で切れる。TM05（tablemonths210）は英語とドイツ語の行が 3 px・4 px はみ出す。runner ではページの最初の字体 system-ui と sans-serif が DejaVu Sans だった。
2. 根本原因：期待値を作った作業環境には、fontconfig の規則（/etc/fonts/conf.d/56-prefer-inter.conf、パッケージのものではない）で system-ui と sans-serif を Inter にする設定がある。全体試験の準備（setup.sh）は、この環境の字体を書き出していなかった。
3. 見つからなかった理由：M4（1 つの環境だけ）。手元の確かめ（d2bdeef の記録）は、この作業環境の字体で流した。README の「runner で最初に確かめること」に字体の違いの心配は書いたが、CJK の字形だけを考え、ラテン文字の system-ui を確かめていなかった。
4. 暫定対策：なし（全体試験は公開の前に流すもので、まだ使っていない）。
5. 恒久対策：(a) runner の字体を期待値の環境と同じにする（13d6f5b）。(b) setup.sh --check で system-ui・sans-serif が Inter でなければ「missing」、run-group.sh が env.txt に字体を書く（結果の表から字体が分かる）。(c) 全体試験の幅の項目そのもの。
6. 横展開：monospace（ui-monospace、Roboto Mono、Noto Sans Mono）は手元にも runner にもなく、どちらも DejaVu Sans Mono で同じ。CJK（Noto Sans CJK JP・KR・TC）はページが名前で選ぶので、規則の前後で同じ（fc-match で確かめた）。Roboto（手元にだけある Google の字体）は system-ui の Inter が先に選ばれるので使われない。
7. 再発防止試験：全体試験の 6 本。手元で runner の字体にすると 42 合格・6 不合格（runner と同じ数：5/1、8/1、7/1、6/1、11/1、5/1）、Inter と規則を足すと 48/48（TZ=UTC）。
8. 効果確認：手元（x86_64、qemu、Chromium 1.63.0）で上のとおり。setup.sh の入れる部分（sudo install、fc-cache）は runner でだけ動く：**未確認**（次の Run workflow で、env.txt の fonts 行が Inter になること）。
9. 残存リスク：Inter は実機の Roboto より幅が広いので、試験は実機より厳しい側（幅で落ちれば実機でも危ないとは限らない）。fonts-inter の版が上がると幅が少し変わりうる（今は 4.0+ds-1、手元と同じ）。

**製品について（直していない、指示役に報告）**：DejaVu Sans のような幅の広い字体では、ドイツ語・360 px・文字 200 % で 3D の「Volumen und Oberfläche ▾」の行のボタンが 10 px はみ出し、英語のタブ「Functions」「Calculus」が切れる。Android の機種によっては端末の字体を替えられる（幅の広い字体）ので、実機の確かめの候補（要判断）。

### CI-JAVA（中、原因の種類：主 S）runner の Java が 17 で P3-state が止まる

1. 発生原因：P3-state（exit 1、1 秒）。tests/phase3/StateQA.java の 25 行目が ExecutorService を try-with-resources で閉じる（Java 19 から）ので、Java 17 の javac がコンパイルで止まる。
2. 根本原因：setup.sh は Ubuntu の openjdk-21 を入れたが、runner には元から Java 17 があり、PATH と JAVA_HOME の先頭はそちらだった。setup.sh --check は「java があるか」だけを見て、版を見ていなかった。
3. 見つからなかった理由：M4。手元には Java 21 しかない。
4. 暫定対策：なし。
5. 恒久対策：(a) run-group.sh が Java 21 を選んで先頭にする（e074d10）。(b) Java 21 がなければ、Java を使う job のグループを流さない（exit 3、その job は未実施。途中で落ちる不合格にしない）。setup.sh --check が Java 21 を確かめる。(c) P3-state と P1-ar など。
6. 横展開：Java を使う job は run_all.py の jav の 5 つ（P1-state、P1-ar、P3-state、P4-measure、SG-state-gen）。#1 では P3-state だけが Java 19 以降の書き方を使っていた。
7. 再発防止試験：手元で Java 17（偽物を先頭）にすると P3-state が 0/1・STOPPED?・1 秒（runner と同じ）、P1-ar は 7/7。直した後は Java 21 を選び P3-state 8/8、P1-ar 7/7。Java 21 がないときは phase が exit 3（exit.txt は 125 のまま → merge で未実施）、ページのグループ（algo200 10/10）は流れる。
8. 効果確認：手元で上のとおり。runner の上は**未確認**（次の Run workflow で、env.txt の java 行が 21 になること）。
9. 残存リスク：Java を使う job が run_all.py に増えたら、run-group.sh の JAVA_JOBS にも足す（足さなければ、Java 21 がないときにその job が不合格として出る）。

### CI-RETIRED（低、原因の種類：主 T）引退した試験の 4 job が不合格に数えられる

1. 発生原因：test-news122・test-news200（ja・en）は「SKIP …」と「0 passed, 0 failed」を出して終わる（2.0 と 2.1 の「新しいこと」のカードに替わった）。merge.py は項目のない job を合格にしないので「不合格」に数えた（不合格 11 のうち 4）。
2. 根本原因：merge.py の分け方（合格・不合格・未実施）に、引退した試験の場合がなかった。2.1.0 の全体試験（run_all.py の表）では OK・0 件として扱っていた。
3. 見つからなかった理由：手元の確かめ（d2bdeef）は、この 4 本を含まない組み合わせで流した。
4. 暫定対策：なし。
5. 恒久対策：(a) 「対象外」を足す。ログの SKIP の行を理由に出す（17acc13）。(b) 項目 0 で SKIP がなければ今までどおり不合格、SKIP があっても止まった・落ちた項目があれば不合格。(c) test-merge.py を plan の job で毎回（7104697）。
6. 横展開：run_all.py の 185 job のうち、#1 で項目 0 だったのはこの 4 job と P3-state（止まった）だけ。
7. 再発防止試験：test-merge.py（10 の場合）。直す前 9/10、直した後 10/10。
8. 効果確認：#1 の job のログから作り直した結果をまとめ直すと、合格 174、不合格 7、未実施 0、対象外 4、終了コード 1（7 は字体の 6 と P3-state）。
9. 残存リスク：引退した試験を消すか残すかは指示役が決める（今は歴史のために残してある）。

### 流した試験・流していない試験（この節）

- 流した（手元、x86_64、qemu、Chromium 1.63.0、TZ=UTC）：落ちた 6 本（runner の字体で 42/48、直した字体で 48/48）、P3-state と P1-ar（Java 17 で 7/8、Java 21 で 15/15）、Java 21 がないときの phase（exit 3）と画面のグループ（algo200 10/10）、test-merge.py 10/10、setup.sh --check（runner の字体で missing、直した字体で ok）。
- 流していない：全体試験の全部（185 job）を手元で（D-050：全部は runner で）。runner の上の新しい setup.sh と run-group.sh：**未実施**（本人が Run workflow で流す）。
