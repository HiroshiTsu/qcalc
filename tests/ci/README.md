# 全体試験を GitHub Actions で流す（ci/full-test、D-050）

公開の前の全体試験（tests/server/run_all.py の全部の job、今は 185）を、Claude のクレジットを使わず GitHub の計算機で流すための仕組み。
始めるのは手だけ（Actions → full-test → Run workflow）。Actions を有効にするのはオーナーと一緒に行う。

**手で始める workflow は、既定のブランチ（main）にファイルがないと「Run workflow」のボタンが出ない**（GitHub の決まり）。main に .github/workflows/full-test.yml があれば、ボタンで流すブランチ（integration/… や release/…）を選べ、そのブランチの full-test.yml と tests/ci/ が使われる。main に入れるのはオーナーの承認が要る（D-048 の形）。流すブランチには ci/full-test の中身（tests/ci/、tests/server/ の直し）も入っている必要がある。

## 流れ（.github/workflows/full-test.yml）

| job | 何をするか | runner |
|---|---|---|
| plan | tests/ci/plan.py が run_all.py の job を数え、段階の試験を 1 つのグループ（phase）、画面の試験を N のグループ（ui-1〜ui-N）に分ける。分け方は前の全体試験の秒（timings.tsv）で、長いものから、合計のいちばん少ないグループへ。同じ木と N なら、いつも同じ分け方 | ubuntu-24.04 |
| test（matrix） | グループごとに 1 つの runner。setup.sh で道具を入れ、run-group.sh で試験用のサーバーを起動し、run_all.py --names でそのグループの job だけを流す。結果（summary.tsv、logs/、env.txt ほか）を artifact に残す。1 job の上限は 350 分（GitHub の上限 6 時間の内） | 既定は ubuntu-24.04-arm（arm64） |
| summary | 全部のグループの結果を merge.py で 1 つの表にし、実行の要約（Summary）に出す。計画の job が結果にないものは「未実施」。終了コードは、全部の job が流れて全部合格したときだけ 0 | ubuntu-24.04 |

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
| 開発用 800 問（spike/cas-eval） | run_all.py の外。問題と道具は spike/cas-eval にあり、採点は PC の SymPy・mpmath（D-014：試験の答え合わせだけ） | 全体試験の外。別の workflow にするかは指示役・オーナーが決める |
| 評価用の非公開の 200 問 | 非公開（GitHub に置かない） | 入れない |
| 実機の試験（tests/phase3/device.md、tests/phase4/device.md、SH-M26） | 電話が要る | 公開の前にオーナーが行う |
| run_all.py に入っていない Node・Python の試験：tests/review6/check6-strict.cjs、tests/stats/quantile-check.cjs、tests/it-review/graph.cjs・num.cjs、tests/refactor/math3d.cjs、tests/mathlive、tests/mathview、tests/cas-rules、tests/ans-precision | 全体試験の定義（run_all.py）に入っていない。runner では流せるはず（Node と Python だけ） | 全体試験に足すかは指示役が決める（足すなら run_all.py の phase の一覧に 1 行ずつ） |

## runner で最初に確かめること（手元では確かめられなかった）

| 点 | 心配 | 手当て |
|---|---|---|
| arm64 の runner でそのまま動くエンジン・Giac | 手元は x86_64（qemu の道だけ確かめた） | 静的な arm64 の実行ファイルなので動くはず。最初の実行の env.txt と P1-engine で確かめる |
| arm64 の Chromium（Playwright の linux-arm64 版） | 手元にない | 最初の実行で確かめる。だめなら入力 runner: ubuntu-24.04（x64・qemu）で流す |
| P1-ui の Chromium の砂場（chromiumSandbox: true） | Ubuntu 24.04 は AppArmor で一般のユーザーの名前空間を制限する | setup.sh で kernel.apparmor_restrict_unprivileged_userns=0（その runner だけ） |
| 字の幅を測る画面の試験 | runner の CJK の字形（fonts-noto-cjk）の版が手元と違う | 落ちたら、字の差か不具合かをログと写真で見分ける |
| x64 の runner（qemu）での時間 | 手元の qemu の道と同じだが遅い | QCALC_TIME_LIMIT=240。グループ数を増やす（入力 groups） |
| 同時に動く runner の数 | 無料の計画は同時 20 job まで | 既定 9 job（phase ＋ ui 8） |

## ファイル

- .github/workflows/full-test.yml：手で始める workflow（check.yml とは別）。
- tests/ci/plan.py：job の一覧とグループ。tests/ci/timings.tsv：2.1.0 の全体試験の秒（分け方にだけ使う）。
- tests/ci/setup.sh：runner の道具（--check で確かめるだけ）。tests/ci/package.json・package-lock.json：Playwright 1.63.0。tests/ci/requirements.txt：mpmath 1.3.0（ハッシュ）。
- tests/ci/run-group.sh：1 つのグループを流す。tests/ci/merge.py：1 つの表と終了コード。
- tests/server/run_all.py：--list（job の一覧だけ書く）、--names（決めた job だけ流す）、終了コード（全部合格のときだけ 0）を足した。tests/server/lossy_engine.py：arm64 ではそのまま動く。
