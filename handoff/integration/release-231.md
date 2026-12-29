# 2.3.1（64）を出す日の手順（1 枚）

- **12-28 13:40、最後の版は 64（D-223）。** 61（内部テストだけ、12:06）・62・63 は出さない。下の「60」「61」と書いた所は 64 と読む。64 は 61 に DW-1〜DW-4（言葉と数の読み方）の直しを足した物で、変わったのは qalc-core.js・app.js と版の番号。製品版にある 61 の下書き（審査に送っていない）は、64 の下書きに替える。

- **12-29、最後の版は 65（D-225）。** 64 も出さない。下の「60」「61」「64」と書いた所は 65 と読む。すぐ下の表の 65 の欄は空けてある（レビュー担当が入れる）。件数は 65 の数に直した。
- 作った人：QCalc実装、2026-12-27。もと：2.3.0 の日の記録（BOARD.md 12-25、main 9e393acc）と、f8f59f4b での試し。
- **「押す」と書いた所は、全部オーナーの「はい」の後。** 1 つずつ聞く。前の段の □ が全部埋まるまで、次へ進まない。
- 途中で × が出たら、そこで止める。製品版に出す前なら、使う人には何も届いていない。

## 決まったら書く所

| 物 | 65（出す版） | 64（出さない。参考） |
|---|---|---|
| 最後の版のコミット（REL） | 08108d766（AAB を作ったのは 7e16c93c3。その後は試験と記録だけで、アプリは同じ） | 80ee5ed2f（fix/last62-231。D-224） |
| 全体試験の番号と結果 | 20 組とも合格：52438623531（18 組）、52446566101（engine-old。試験の側の理由を足した fddb4c31b で）、52447568785（sanitize。初めの回は GitHub の道具の用意の段で止まった）。check 52446705883 は 32 個とも合格 | 52260399715（80ee5ed2f。結果は出たら書く） |
| AAB の SHA-256（署名の前、64 文字） | f0aa85fb3ac321d213b0912076b0b0db766622b5da6bc5f3a374fc477d4c0cb6 | bd2260d836c4e366199bc092480b2dae944312a1f2d3435fc9d9d2e2d00b9f4e |
| AAB の大きさ | 29,273,450 バイト | 29,103,539 バイト |
| 内部テストに出た時刻／製品版の審査へ送った時刻／公開された時刻 | 12-29 13:45／14:03（100 %、すべての対象国、ノート 15 言語）／14:18 |  |
| release/2.3.1 ／ main のコミット | 08108d766 ／ この記録が入ったコミット |  |

## 1. 最後の版（レビュー担当）

- [ ] feature/names-231 の先端を REL に決める。`version.properties` が 2.3.1 と 60。
- [ ] その REL で全体試験が全部合格。落ちた物は、1 つずつ理由がある。**この後にアプリのファイルを変えたら、AAB も全体試験もやり直し。**

## 2. AAB（QCalc実装、レビュー担当の合図の後。約 10 分）

```
bash tests/release/jdk27.sh /dev/shm/jd
OLD_AAB=/home/claude/out230-prod/QCalc-2.3.0-59-billing-unsigned.aab WORK=/dev/shm/aab \
  bash tests/release/aab-make.sh <REL> /home/claude/out231-prod
```

- [ ] 2 回作って 1 バイトも違わない。`aab-check.py` と `apk.py` が不合格 0。
- [ ] 版 2.3.1（60）、権限 6 個と外から呼べる部品 4 個が 2.3.0 と同じ、課金あり、KaTeX 0.19.3。
- [ ] `python3 tests/java/after-r8.py`（R8 の後の保存と課金）が合格。
- [ ] 名前を `QCalc-2.3.1-60-billing-unsigned.aab` にして渡す。SHA-256 を上の表・板・返事の 3 か所に書き、同じかを見る。mapping と試験用 APK も残す（リポジトリには入れない）。

## 3. 署名（オーナーの PC。5 分）

- [ ] 先に：`bash ~/QCalc/sign-2.3.1.sh check`
- [ ] AAB をダウンロードし、`bash ~/QCalc/sign-2.3.1.sh <64 文字の番号>`。「✓ 署名しました」が出る。
- [ ] ✗ が出たら止めて、画面をチャットに送る。鍵とパスワードは PC の外に出さない。

## 4. Play の内部テスト（オーナーと一緒）

- [ ] 押す：内部テストに新しいリリースを作り、`QCalc-2.3.1-60-billing.aab`（unsigned が**付かない**方）を上げる。
- [ ] Play の表示が 60（2.3.1）。誤りがない。警告があれば読んで書き留める。
- [ ] リリースノート：`store/2.3.1/release-notes.txt` を全部貼る（17 言語。en-IN・hi-IN も貼ってよい）。
- [ ] 押す：内部テストに公開する。

## 5. 実機の確かめ（オーナー、39 分）

- [ ] 表は **`handoff/integration/device-231.md`**（21 項目）。`docs/device-231.md` は書きかけの古い表（例：`5 choose 2` が「答えは出ない」になっている。今は 10）なので使わない。
- [ ] 2.3.0 の上に更新する。**アンインストールしない、データを消さない。**
- [ ] 時間がない時も、No. 9 までと No. 21 はする。× が 1 つでもあれば、製品版へ進めない。

## 6. 製品版（オーナーと一緒）

- [ ] 押す：内部テストのリリースを製品版へ進める（同じ AAB。作り直さない）。
- [ ] リリースノートの 17 言語が付いているかを、もう一度見る。
- [ ] 公開の割合をオーナーが決める（一度に 100 %か、少しずつか）。少しずつなら、問題の時に途中で止められる。
- [ ] 変わった物の一覧が、このリリースだけかを見る（ストアの絵と文は別の日。下の 10）。
- [ ] 押す：審査へ送る。2.3.0 の時は、送ってから 1 時間ほどで公開された（12-25）。今度も同じとは限らない。
- [ ] 公開されたら、Play のページと実機で 2.3.1 を見る。

**出した後に重い不具合が見つかったら**：前の版には戻せない。少しずつ出している時は止める。直した版は 65 で出す。

## 7. release/2.3.1（公開の後、レビュー担当）

- [ ] 押す：`git push origin <REL>:refs/heads/release/2.3.1`。中身は REL のまま（何も外さない）。2.3.0 と同じ。

## 8. main（公開の後、レビュー担当）

2.3.0 と同じで、マージではなく、REL の中身から下の物を外した 1 つのコミットを main の上に作る。

| 外す物 | 理由 |
|---|---|
| `ui-review/`（f8f59f4b で 927 個） | 画面の見本。2.3.0 でも外した |
| `WORK-IN-PROGRESS.md` | 作業のメモ。2.3.0 でも外した |
| `exprrows.json` | **今度だけの物。** 試験の出力が、いちばん上のフォルダーに入った（ed3db583）。読むコードはない |
| `docs/device-231.md` | **今度だけの物。** 書きかけの古い表（75637ff5）。docs/ は公開ページに出る |

残す物：main にだけある 2.1.0 の記録 3 つ（`handoff/integration/release-2.1.0.md`、`release-2.1.0-runs.tsv`、`store/release-notes-2.1.0.txt`）。

```
REL=<最後の版>; git fetch origin main; MAIN=$(git rev-parse FETCH_HEAD)
export GIT_INDEX_FILE=$(mktemp -u)
git read-tree $REL
git rm -r -q --cached ui-review WORK-IN-PROGRESS.md exprrows.json docs/device-231.md
# 公開ページ・README・アイコン・説明書の PDF は docs/site-65 の物（7e16c93c3 の説明書から印刷した）
git fetch origin docs/site-65; git ls-tree -r FETCH_HEAD -- README.md README.ja.md docs store/icon-512.png | grep -v docs/device-231.md | git update-index --index-info
git ls-tree -r $MAIN -- handoff/integration/release-2.1.0.md handoff/integration/release-2.1.0-runs.tsv store/release-notes-2.1.0.txt | git update-index --index-info
TREE=$(git write-tree); unset GIT_INDEX_FILE
git diff --name-status $REL $TREE | grep -v ui-review/      # D が 3 行、A が 3 行、M が 15 行（README 2、docs/index.html、docs/icon-512.png、説明書の PDF 10、store/icon-512.png）だけ
git diff --name-status --diff-filter=D $MAIN $TREE          # 何も出ない（main から消える物はない）
NEW=$(git -c user.name=HiroshiTsu -c user.email=HiroshiTsu@users.noreply.github.com -c commit.gpgsign=false \
  commit-tree $TREE -p $MAIN -F message.txt)
git log -1 --format='%an <%ae> %G?%n%B' $NEW                # HiroshiTsu、N（署名なし）
```

- [ ] 押す：`git push origin $NEW:refs/heads/main`（強制しない。断られたら止める）。

f8f59f4b で `TREE` までを試した：D 3 行、A 3 行、ui-review 927 個、main から消える物 0。コミットとプッシュはしていない。

message.txt：

```
Site for 2.3.1: the app, the manual and the privacy policy as published

The tree of release/2.3.1 at <REL> (the app of AAB 64, 2.3.1: unsigned <SHA-256 の始めの 8 文字>..., signed by the owner with the upload key 70:CD:...:74:44, published on <日と時刻>), without WORK-IN-PROGRESS.md, ui-review/, exprrows.json and docs/device-231.md. The records of 2.1.0 that only main had are kept.
```

## 9. GitHub のタグとリリース（main の後）

このリポジトリには、まだタグもリリースも 1 つもない。**作るかどうかを、先にオーナーが決める。**

- [ ] 押す：タグ `v2.3.1` を release/2.3.1 のコミットに付ける。
- [ ] 押す：リリース「QCalc 2.3.1」を、下の文で作る。AAB と APK は付けない。

### 英語

> **QCalc 2.3.1**
>
> This version corrects 340 faults that were in 2.3.0. In 233 of them, QCalc gave, kept or showed a wrong value without telling you. If an earlier result matters, please work it out again.
>
> **Corrected**
> - `300 km / 100 kmh` is 3 h, `5 ft in cm` is 152.4 cm, and `¥1200/3 kg` is 400 ¥/kg.
> - `limit(ln(x^2 + 1)/ln(x^3 + 1), ∞)` is 2/3 (it was 0).
> - Converter: the value you type stays as you typed it, even after ⇅.
> - Volume from measured values: a pasted table replaces the one before.
> - History: when you edit a line, the lines below that use its names and functions follow it, also after Undo.
> - Graphs: the zeros of some cubic functions, and areas that depend on them, are corrected.
> - Statistics: quadratic, cubic and quartic regression is right even when one x is far from the others.
>
> **It asks or says so instead of guessing**
> - Unknown words and conversions to another kind of quantity (`aple + 3`, `70 kg to N`) stop with the reason.
> - Where there are two readings (`6:2`, `5 m 80`), QCalc asks which you mean.
>
> **New**
> - 148 currencies, 117 of them new. Find currencies and units by country, name or symbol.
> - `1 ÷ 3` shows 1/3 ≈ 0.333…
> - After a key such as sin, the keys go back to 123. This can be turned off in the settings.
>
> Get it on [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc). Manual in ten languages: https://hiroshitsu.github.io/qcalc/manual/
>
> The source of this version is this tag. How to build it is in README.md.

### 日本語

> **QCalc 2.3.1**
>
> 2.3.0 にあった不具合を 340 件直しました。そのうち 233 件は、違う値になっているのに、それを知らせていませんでした。前の版で出した大事な答えは、もう一度計算してお確かめください。
>
> **直した答え**
> - `300 km / 100 kmh` は 3 h、`5 ft in cm` は 152.4 cm、`¥1200/3 kg` は 400 ¥/kg。
> - `limit(ln(x^2 + 1)/ln(x^3 + 1), ∞)` は 2/3（前は 0）。
> - 換算：入力した値が、後から変わらないようにしました（⇅ で入れ替えた後も）。
> - 測った値から体積：貼り付けた表に、前の値が混ざらないようにしました。
> - 履歴：行を直すと、その名前や関数を使っている下の行も、正しく計算し直します（元に戻した時も）。
> - グラフ：一部の 3 次関数の零点と、それを使う面積を直しました。
> - 統計：離れた x が 1 つあっても、2 次・3 次・4 次の回帰を正しく計算します。
>
> **推測で計算せずに、聞くか、知らせます**
> - 知らない言葉や、別の種類の量への換算（`aple + 3`、`70 kg to N`）は、理由を言って止まります。
> - 読み方が 2 つある式（`6:2`、`5 m 80`）は、どちらの意味かを聞きます。
>
> **新しい機能**
> - 148 の通貨に対応（117 を追加）。通貨も単位も、国・名前・記号で探せます。
> - `1 ÷ 3` の答えを、分数でも表示します：1/3 ≈ 0.333…
> - sin などのキーを押すと、キーが 123 に戻ります（設定でオフにできます）。
>
> [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc) から入れられます。説明書（10 言語）：https://hiroshitsu.github.io/qcalc/manual/
>
> この版のソースは、このタグです。作り方は README.ja.md にあります。

数（340・233）は、64 までの 166・131 に、65 で足した 171・99 と、13 回目までの 3・3 を足した物（count-231.md）。

64 までの数（166・131）は、締めまで数えた `count-231.md` の 160・125 に、61 で直した 2.3.0 の不具合 3 件（IN-1・VO-6・VO-8）と、64 で直した 1 件（言葉の横の分数：`3/4の2倍` = 0.375、`2 to the power of 1/2` = 1。DW-3 のうち 2.3.0 にもあった物）を足した物。さらに 64 の終わりに 2 件：SD-1（`sin 30 degrees` = 0.5°、正しくは 0.5）と、DW-10 の英語の分（`2π squared` = 19.7、`2 to the power of 10^-3` = 9.3×10⁻¹⁰）。DW-1・2・4〜9 は 2.3.0 には無く、出していない 60〜63 だけの物なので数えない。例は、リリースノートと説明書にある物だけを使った。

## 10. 公開ページ（main を押した後、数分で変わる）

- [ ] https://hiroshitsu.github.io/qcalc/ と /manual/ が開く。日本語・英語・スペイン語の説明書に「2.3.1 の新しい機能」がある。PDF も 1 つ開く。
- [ ] https://hiroshitsu.github.io/qcalc/privacy.html が開く（2.3.0 から変えていない）。
- [ ] `docs/device-231.md` が公開されていない。
- ストアの絵・文・動画と、サイトの新しい形は、**2.3.1 が公開された後**に別に行う：store/growth-1226 の `store/growth-1226/play-day.md`。AI の申告は、オーナーが「付けない」と決めた（D-201）。その欄はオーナーが自分で選ぶ。

## 終わったら

- [ ] 上の表を埋め、BOARD.md に 1 行（版・時刻・コミット・SHA-256）。
- [ ] 14 日の間、Play Console の「Android の主な指標」とレビューを見る。
