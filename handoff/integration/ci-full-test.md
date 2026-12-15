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
