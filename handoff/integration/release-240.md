# 2.4.0（66）を出す日の手順（1 枚）

- 作った人：QCalc実装6、2026-12-29。もと：2.3.1 の日の記録（release-231.md、12-29 14:18 に公開、main 21b2c67d5）。
- **「押す」と書いた所は、全部オーナーの「はい」の後。** 1 つずつ聞く。前の段の □ が全部埋まるまで、次へ進まない。
- 途中で × が出たら、そこで止める。製品版に出す前なら、使う人には何も届いていない。

## 決まったら書く所

| 物 | 値 |
|---|---|
| 最後の版のコミット（REL） | |
| check と全体試験の番号と結果 | |
| AAB の SHA-256（署名の前、64 文字）と大きさ | |
| 内部テストに出た時刻／製品版の審査へ送った時刻／公開された時刻 | |
| release/2.4.0 ／ main のコミット | |

## 0. 入る物と、入らなかった時の外し方

どれも、ほかの物に頼らない書き方にした。1 つ外す時は、その行の 4 か所を消す。

| 物 | 枝 | カード（page/app/0420 の NEWS_24） | リリースノート（17 言語） | 説明書（10 言語） |
|---|---|---|---|---|
| K-1 行の編集 | feature/edit-line-240 | ✎ の 1 行 | 2 行目 | コミット e6d856653 と new-2-4 の 1 つ目 |
| K-1 の ↶・↷ | 同じ | ↶ の 1 行 | 1 行目 | 同じコミットの #undo と new-2-4 の 2 つ目 |
| K-2 行のメニュー | feature/line-menu-240 | ⋯ の 1 行 | 4 行目 | コミット 9c0996d2e と new-2-4 の「行のメニュー」 |
| K-3 入力欄と番号 | 同じ | なし | なし | new-2-4 の「入力欄と行の番号」、#hist-refs の「⋯ の右の」（9c0996d2e） |
| K-4 広い履歴 | feature/wide-history-240 | 🕘 の 1 行 | 3 行目 | その枝にある。new-2-4 の「広い履歴」 |
| 直した答え | fix/input-240 など | ✓ の 1 行 | 5 行目 | new-2-4 の「直した答え」 |

カードの行を消したら：`node core/tools/i18n-ids.mjs` は要らない。8 言語の i18n-*.js から同じ ID の 1 行ずつを消し、`npm run build:app`、`npm run map`、`node core/tools/parts.mjs`、tests/ui/test-news221.js の並び（`NEW` の 1 行）。説明書を変えたら `python3 manual/build.py`。

### まとめる時の注意（12-29 に手元で試した。push していない）

stage/release-240 ＋ feature/wide-history-240 1bf3848a3 ＋ feature/edit-line-240 530188936 ＋ feature/line-menu-240 98a2220d4 ＋ fix/input-240 97efd0afa。

- 説明書の原稿（manual/src）と NEWS は、ぶつからない。作り直す物（docs/manual、app/assets/manual、app.js、app-1.js、function-map.md、parts.md）はぶつかるので、どちらかを取って作り直す。
- ほかの枝どうしで、手で合わせる所が 3 つ：style.css と globals.d.ts は両方を残す。page/app/0580-boot.js は、カーソルの場所（`setSelectionRange(n, n)`、fix/input-240）と `QC.steps.begin()`（feature/edit-line-240）の両方が要る。
- その形で流した物（全部合格）：tests/ui/test-news221.js 8（10 言語、360 px、100 % と 200 %、「試す」の全部）、manual-answers（違い 0）、app-says（違い 0）、release-notes、`manual/build.py`。カードの ↶ の「試す」の後、↶ は `120 × 35` → `120 ×` → `120` と 1 つずつ戻る。
- stage/release-240 だけでは、test-news221 の ✓ の行は落ちる（`mean([1E9 2])` を直した枝がないため）。
- 流していない物：check、全体試験、20 万桁の回帰試験、AAB、実機。説明書の写真と PDF は撮り直していない（写真は 2.3.1 の画面のまま）。母語の人の確かめもしていない。

**説明書の名前**：まだ next-240 に無いボタンの名前は `[[!…]]`（点検しない印）で書いた。「新しい行に」「編集」「固定」「式に入れる」「電卓に戻る」の 5 つで、上の形では 10 言語とも画面の文と同じだった。名前を変えたら説明書も直す。

## 1. 最後の版（レビュー担当）

- [ ] feature/next-240 の先端を REL に決める。`version.properties` が 2.4.0 と 66。
- [ ] ぶつかりやすい物（function-map.md、parts.md、app.js、app-1.js、docs/manual、app/assets/manual）は、まとめた後に作り直す。
- [ ] 説明書の `[[!…]]` の新しい名前（上の「説明書の名前」）が、まとめた画面の文と同じ。
- [ ] その REL で check の全部と全体試験が合格。落ちた物は、1 つずつ理由がある。**この後にアプリのファイルを変えたら、AAB も全体試験もやり直し。**
- [ ] 20 万桁の回帰試験は、全体試験の中で合格。
- [ ] ライブラリー（D-153）：12-29 18:31 に `libs-newest.sh` を流した。製品の物で新しい版があるのは **MathLive 0.111.4 → 0.112.1 だけ**。上げるか、次の版にするかを決める（教科書入力の試験のやり直しが要る）。GMP 6.3.0・MPFR 4.2.2・libxml2 2.15.4 はサイトを見る。
- [ ] 為替レート：作る日の朝の物にするなら、REL を決める前に `python3 make-rates.py`（点検は 14 日まで。今の物は 12-28）。

## 2. AAB（QCalc実装、レビュー担当の合図の後）

```
bash tests/release/jdk27.sh /dev/shm/jd
OLD_AAB=<2.3.1 の QCalc-2.3.1-65-billing-unsigned.aab> WORK=/dev/shm/aab \
  bash tests/release/aab-make.sh <REL> <出す所>
```

- [ ] 2 回作って 1 バイトも違わない。`aab-check.py` と `apk.py` が不合格 0。
- [ ] 版 2.4.0（66）、権限と外から呼べる部品が 2.3.1 と同じ、課金あり。
- [ ] `python3 tests/java/after-r8.py` が合格。
- [ ] 名前を `QCalc-2.4.0-66-billing-unsigned.aab` にして渡す。SHA-256 を上の表・板・返事の 3 か所に書き、同じかを見る。

## 3. 署名（オーナーの PC。5 分）

- [ ] `store/2.4.0/sign-2.4.0.sh` を ~/QCalc に置く。先に：`bash ~/QCalc/sign-2.4.0.sh check`
- [ ] AAB をダウンロードし、`bash ~/QCalc/sign-2.4.0.sh <64 文字の番号>`。「✓ 署名しました」が出る。
- [ ] ✗ が出たら止めて、画面をチャットに送る。鍵とパスワードは PC の外に出さない。

## 4. Play の内部テスト（オーナーと一緒）

- [ ] 押す：内部テストに新しいリリースを作り、`QCalc-2.4.0-66-billing.aab`（unsigned が**付かない**方）を上げる。
- [ ] Play の表示が 66（2.4.0）。誤りがない。警告があれば読んで書き留める。
- [ ] リリースノート：`store/2.4.0/release-notes.txt` を全部貼る（17 言語）。
- [ ] 押す：内部テストに公開する。

## 5. 実機の確かめ（オーナー、20 分ほど）

AQUOS sense8、Android 16、デバイス保護 ON のまま。**2.3.1 の上に更新する。アンインストールしない、データを消さない。** × が 1 つでもあれば、製品版へ進めない。

| No. | 押す所 | 正しい結果 | 結果 |
|---|---|---|---|
| 1 | 更新の前：☰ → 設定 → 詳しい設定 → データを書き出す… → 保存。電卓の画面と履歴の下の写真を撮る | ファイルができる | |
| 2 | 2.4.0 に更新して開く。☰ → このアプリについて | エラーなく開き、2.4.0。履歴・設定・QCalc Pro は前と同じ | |
| 3 | 「この版の新しい機能」のカード | 5 行と「2.4 の新しい機能（説明書）›」。1 回だけ出る | |
| 4 | `12+34×5` と打ち、↶ を 3 回、↷ を 1 回 | 1 回に 1 つずつ戻り、1 つ進む。`12+34` | |
| 5 | 履歴の式をタップ → 数を 1 つ変える →「置き換える」 | その場で式と答えが変わる。「元に戻す」で前の形に戻る | |
| 6 | 同じ行をタップ →「やめる」。もう 1 度タップ →「新しい行に」→ ＝ | 「やめる」では何も変わらない。「新しい行に」では下に行が増え、元の行はそのまま | |
| 7 | `100+` まで打ち、右上の時計のボタン → 言葉で探す →「電卓に戻る」 | 今日・昨日・日付で分かれる。戻ると `100+` が残っている | |
| 8 | 時計のボタン → 端末の戻るボタン | 電卓に戻る（アプリは閉じない） | |
| 9 | 行の ⋯ → コピー。もう 1 度 ⋯ → 削除 →「元に戻す」 | 6 つのボタンが、送らずに見える。答えがコピーされる。消した行が戻る | |
| 10 | AC で空にする。横向きにして戻す | 入力欄が低くなり、履歴が広く見える。打つと元の高さ。崩れない | |
| 11 | `mean([1E9 2])` ＝、`2 x 3` ＝、`sin(30°)` ＝ | 500 000 001、6、1/2 = 0.5 | |
| 12 | 機内モードで開き直し、☰ → QCalc Pro | Pro の文が前と同じ | |
| 13 | 端末の文字の大きさを最大にして、No. 5 の帯と No. 9 のメニューを見る。元に戻す | 文字が切れない、重ならない | |

入らなかった物の行はとばす。

## 6. 製品版（オーナーと一緒）

- [ ] 押す：内部テストのリリースを製品版へ進める（同じ AAB）。リリースノートの 17 言語が付いているか、もう一度見る。
- [ ] 公開の割合をオーナーが決める（2.3.1 は 100 %）。
- [ ] 変わった物の一覧が、このリリースだけかを見る。**2.3.1 の時の、ストアの文・絵・動画の下書き（「AI アセットの申告」待ち、D-201）が一緒に送られないか**を確かめる。
- [ ] 押す：審査へ送る。公開されたら、Play のページと実機で 2.4.0 を見る。

出した後に重い不具合が見つかったら：前の版には戻せない。直した版は 67 で出す。

## 7. release/2.4.0（公開の後、レビュー担当）

- [ ] 押す：`git push origin <REL>:refs/heads/release/2.4.0`。中身は REL のまま。

## 8. main（公開の後、レビュー担当）

2.3.1 と同じで、REL の中身から下の物を外した 1 つのコミットを main の上に作る。

- 外す物：`ui-review/`、`WORK-IN-PROGRESS.md`、`exprrows.json`、`docs/device-231.md`。
- main から残す物：2.1.0 の記録 3 つ。**README.md、README.ja.md、docs/index.html、docs/icon-512.png、store/icon-512.png**（docs/site-65 の物。feature/next-240 には古い物があるので、そのままでは main の新しい物が古く戻る）、handoff/integration の count-231.md と release-231.md。
- 説明書の PDF（10 言語）は、2.4.0 の説明書から作り直す：`python3 manual/pdf.py`（docs/site-65 の PDF は 2.3.1 の物）。

```
REL=<最後の版>; git fetch origin main; MAIN=$(git rev-parse FETCH_HEAD)
KEEP="README.md README.ja.md docs/index.html docs/icon-512.png store/icon-512.png handoff/integration/count-231.md handoff/integration/release-231.md \
 handoff/integration/release-2.1.0.md handoff/integration/release-2.1.0-runs.tsv store/release-notes-2.1.0.txt"
export GIT_INDEX_FILE=$(mktemp -u)
git read-tree $REL
git rm -r -q --cached ui-review WORK-IN-PROGRESS.md exprrows.json docs/device-231.md
git ls-tree -r $MAIN -- $KEEP | git update-index --index-info
TREE=$(git write-tree); unset GIT_INDEX_FILE
git diff --name-status $REL $TREE | grep -v ui-review/      # D が 3 行、A が 3 行、M が 7 行だけ（PDF を入れた時は 10 行多い）
git diff --name-status --diff-filter=D $MAIN $TREE          # 何も出ない（main から消える物はない）
NEW=$(git -c user.name=HiroshiTsu -c user.email=HiroshiTsu@users.noreply.github.com -c commit.gpgsign=false \
  commit-tree $TREE -p $MAIN -F message.txt)
git log -1 --format='%an <%ae> %G?%n%B' $NEW                # HiroshiTsu、N（署名なし）
```

- [ ] 押す：`git push origin $NEW:refs/heads/main`（強制しない。断られたら止める）。

message.txt：

```
Site for 2.4.0: the app, the manual and the privacy policy as published

The tree of release/2.4.0 at <REL> (the app of AAB 66, 2.4.0: unsigned <SHA-256 の始めの 8 文字>..., signed by the owner with the upload key 70:CD:...:74:44, published on <日と時刻>), without WORK-IN-PROGRESS.md, ui-review/, exprrows.json and docs/device-231.md. The README, the page and the icon are those of docs/site-65; the printed manuals are made from this version. The records of 2.1.0 that only main had are kept.
```

## 9. GitHub のタグとリリース（main の後。2.3.1 と同じ）

- [ ] 押す：タグ `v2.4.0` を release/2.4.0 のコミットに付ける。
- [ ] 押す：リリース「QCalc 2.4.0」を、下の文で作る。AAB と APK は付けない。入らなかった物の行は消す。

### 英語

> **QCalc 2.4.0**
>
> - ↶ takes back what you typed one key at a time, and ↷ puts it back.
> - Tap an expression in the history, change it and press Replace: the answer is updated in its place.
> - The clock button opens the history on the whole screen, day by day, with a search for expressions, answers and notes.
> - The ⋯ menu of a line starts with what you use most: edit, copy, select, pin, delete.
> - Corrected answers: `mean([1E9 2])` is 500000001, and `diff(2 x 3, x)` is 6.
>
> Get it on [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc). Manual in ten languages: https://hiroshitsu.github.io/qcalc/manual/
>
> The source of this version is this tag. How to build it is in README.md.

### 日本語

> **QCalc 2.4.0**
>
> - 打ち間違えても、↶ でキー 1 つ分ずつ元に戻せます。↷ でやり直せます。
> - 履歴の式をタップして直し、「置き換える」を押すと、その場で答えが新しくなります。
> - 時計のボタンを押すと、履歴が画面いっぱいに、日付ごとに開きます。式・答え・メモの言葉で探せます。
> - 行の ⋯ のメニューは、編集・コピー・選ぶ・固定・削除など、よく使うものがいちばん上に並びます。
> - 直した答え：`mean([1E9 2])` は 500000001、`diff(2 x 3, x)` は 6 です。
>
> [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc) から入れられます。説明書（10 言語）：https://hiroshitsu.github.io/qcalc/manual/
>
> この版のソースは、このタグです。作り方は README.ja.md にあります。

## 10. 公開ページ（main を押した後、数分で変わる）

- [ ] https://hiroshitsu.github.io/qcalc/ と /manual/ が開く。日本語・英語・スペイン語の説明書に「2.4 の新しい機能」がある。PDF も 1 つ開く。
- [ ] privacy.html が開く（2.3.1 から変えていない）。

## 終わったら

- [ ] 上の表を埋め、BOARD.md に 1 行（版・時刻・コミット・SHA-256）。
- [ ] 14 日の間、Play Console の「Android の主な指標」とレビューを見る。
