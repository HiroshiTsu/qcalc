# 2.5.0（67）を出す日の手順（1 枚）

- 作った人：QCalc実装6、2026-12-30。もと：release-240.md（2.4.0 は 12-30 09:20 に公開、main 33a58a26d）。目標：12-31 の午前（D-245）。
- **「押す」と書いた所は、全部オーナーの「はい」の後。** 1 つずつ聞く。前の段の □ が全部埋まるまで、次へ進まない。× が出たら、そこで止める。

| 決まったら書く所 | 値 |
|---|---|
| 最後の版のコミット（REL） | |
| check と全体試験の番号と結果 | |
| AAB の SHA-256（署名の前、64 文字）と大きさ | |
| 内部テストに出た時刻／審査へ送った時刻／公開された時刻 | |
| release/2.5.0 ／ main のコミット | |

## 0. 入らなかった時の外し方

カード（page/app/0420 の NEWS_25）、リリースノート（17 言語）、説明書の new-2-5 は、1 つの物が 1 行。外す時は、その行と、説明書の節の 1 行を消す。

| 物 | カード | ノート | 説明書（new-2-5 のほか） |
|---|---|---|---|
| K-8 キーを隠す | ⌨ | 1 行目 | #key-pages |
| 入力 1 ÷ の長押し | ÷ | 2 行目 | #natural |
| 入力 2 f(x) = … | f | 3 行目 | #variables（候補の先頭は #suggestions） |
| K-5 小数だけの答え | % | 4 行目 | #results |
| 入力 4 最後の数 | 12 | 5 行目 | #undo |
| K-6・H4、T-1〜T-5、K-9 | なし | なし | #select-sum、#find-tools、#graph-2d、#it-start、#themes |

カードの行を消したら、8 言語の i18n-*.js の同じ ID と、tests/ui/test-news221.js の `NOW` も直し、`npm run build:app`、`npm run map`、`node core/tools/parts.mjs`。説明書を変えたら `python3 manual/build.py`。

## 1. 最後の版（レビュー担当）

- [ ] feature/next-250 の先端を REL に決める。`version.properties` が 2.5.0 と 67。作り直す物（app.js、app-1.js、function-map.md、parts.md、docs/manual、app/assets/manual）は、まとめた後に作り直す。
- [ ] その REL で check の全部と全体試験（20 万桁の回帰を含む）が合格。落ちた物は、1 つずつ理由がある。**この後にアプリのファイルを変えたら、AAB も全体試験もやり直し。**
- [ ] ライブラリー（D-153）：`libs-newest.sh` の UPDATE と LOOK を見る（結果は下の「ライブラリー」）。
- [ ] 為替レート：作る日の朝の物にするなら、REL を決める前に `python3 make-rates.py`。

### ライブラリー（12-30 15:21 に `libs-newest.sh` を流した。基点 6c0220c65）

製品の物で新しい版があったのは 2 つ：**KaTeX 0.19.4 → 0.19.5** と **MathLive 0.111.4 → 0.112.1**。12-30 に feature/libs-250 で両方上げた（[feature-libs-250.md](feature-libs-250.md)。AAB はおよそ +3 KB の見込み）。道具だけの物（typescript、@types/node）は AAB に入らない。GMP 6.3.0、MPFR 4.2.2、libxml2 2.15.4 はサイトを見る（私は見ていない）。

## 2. AAB（QCalc実装、レビュー担当の合図の後）

- [ ] **AAB を作る前に、全部が最新かを確かめる**（D-256、次の版から）：`node tests/release/newest.mjs`。終了コード 0 なら進む。1（OLD）は上げるか、理由を tests/release/newest-held.tsv に書く。2（NOT ASKED）は、その物の公式のサイトを見る。

```
bash tests/release/jdk27.sh /dev/shm/jd
OLD_AAB=<2.4.0 の QCalc-2.4.0-66-billing-unsigned.aab> WORK=/dev/shm/aab \
  bash tests/release/aab-make.sh <REL> <出す所>
```

- [ ] 2 回作って 1 バイトも違わない。`aab-check.py`、`apk.py`、`python3 tests/java/after-r8.py` が不合格 0。版 2.5.0（67）、権限と外から呼べる部品が 2.4.0 と同じ、課金あり。
- [ ] 名前を `QCalc-2.5.0-67-billing-unsigned.aab` にして渡す。SHA-256 を上の表・板・返事の 3 か所に書き、同じかを見る。

## 3. 署名（オーナーの PC。5 分）

- [ ] `store/2.5.0/sign-2.5.0.sh` を ~/QCalc に置く。先に：`bash ~/QCalc/sign-2.5.0.sh check`
- [ ] AAB をダウンロードし、`bash ~/QCalc/sign-2.5.0.sh <64 文字の番号>`。「✓ 署名しました」が出る。✗ なら止めて、画面をチャットに送る。鍵とパスワードは PC の外に出さない。

## 4. Play の内部テスト（オーナーと一緒）

- [ ] 押す：内部テストに新しいリリースを作り、`QCalc-2.5.0-67-billing.aab`（unsigned が**付かない**方）を上げる。表示が 67（2.5.0）で、誤りがない。
- [ ] リリースノート：`store/2.5.0/release-notes.txt` を全部貼る（17 言語）。
- [ ] 押す：内部テストに公開する。

## 5. 実機の確かめ（オーナー、20 分ほど）

AQUOS sense8、Android 16、デバイス保護 ON のまま。**2.4.0 の上に更新する。アンインストールしない、データを消さない。** × が 1 つでもあれば、製品版へ進めない。

| No. | 押す所 | 正しい結果 | 結果 |
|---|---|---|---|
| 1 | 更新の前：☰ → 設定 → 詳しい設定 → データを書き出す… → 保存。履歴の下の写真を撮る | ファイルができる | |
| 2 | 2.5.0 に更新して開く。☰ → このアプリについて | 2.5.0。履歴・設定・QCalc Pro は前と同じ | |
| 3 | 「この版の新しい機能」のカード | 5 行と「2.5 の新しい機能（説明書）›」。1 回だけ出る | |
| 4 | 関数電卓で `100+` と打ち、キーのすぐ上の右端の ⌄ →「キーを出す」 | キーが隠れて履歴が広くなる。戻しても `100+` が残り、行が跳ばない | |
| 5 | 道具の「ローン」で欄をタップ →「電卓のキー」で数を打つ →「隠す」→ 端末の戻る | 大きいキーで打てる。% は打っている欄の下だけ。戻るで画面が 1 つ戻る（アプリは閉じない） | |
| 6 | `12` → ÷ を長押し → `4` → ＝。次に `12` → ÷ を長押し → ↶ | 12 が分子に入り、答えは 3。↶ 1 回で `12` に戻る | |
| 7 | `f(x)=x^2+1` ＝、`f(3)` ＝、`f(x)=5` ＝ | 「定義しました」と「取り消す」が出る。10。x = 2 と x = −2 | |
| 8 | `1980+8%` ＝、`1/3+1/4` ＝ | 2138.4 だけ。7/12 と ≈ 0.583… | |
| 9 | `250+12345` →「最後の数を選ぶ」→ `99` → ＝ | 12345 だけが入れ替わり、349 | |
| 10 | グラフで `x^` と打って描画 → `x^2` に直して描画 | 図の上に知らせが出て、前の図が薄くなる。直すと新しい図 | |
| 11 | 道具で「電気代」と探して例をタップ。道具「PCM（音のデータ量）」の答えを履歴に残し、その行の番号で `#n×2` | 式が入力欄に入る。2 倍の答えが単位付きで出る | |
| 12 | 端末の文字の大きさを最大にして No. 4。機内モードで開き直し、☰ → QCalc Pro。どちらも元に戻す | 文字が切れない、重ならない。Pro の文が前と同じ | |

## 6. 製品版（オーナーと一緒）

- [ ] 押す：内部テストのリリースを製品版へ進める（同じ AAB）。リリースノートの 17 言語が付いているか、もう一度見る。公開の割合はオーナーが決める（2.4.0 は 100 %）。
- [ ] 変わった物の一覧が、このリリースだけか（ストアの文・絵・動画の下書き（D-201）が一緒に送られないか）を見る。
- [ ] 押す：審査へ送る。公開されたら、Play のページと実機で 2.5.0 を見る。出した後に重い不具合が見つかったら、直した版を 68 で出す。

## 7. release/2.5.0（公開の後、レビュー担当）

- [ ] 押す：`git push origin <REL>:refs/heads/release/2.5.0`。中身は REL のまま。

## 8. main（公開の後、レビュー担当）

REL の中身から下の物を外した 1 つのコミットを、main の上に作る。

- 外す物：`ui-review/`、`WORK-IN-PROGRESS.md`、`exprrows.json`、`docs/device-231.md`。
- **main から残す物**（next-250 の物は古い）：README.md、README.ja.md、docs/index.html、docs/icon-512.png、store/icon-512.png、count-231.md、release-231.md。main にだけある 2.1.0 の記録 3 つ。
- **説明書の PDF（10 言語）**：`python3 manual/pdf.py` で作り直す。**表紙のアイコンは docs/icon-512.png から取るので、main のアイコンに替えた後の中身で作る**（REL のまま作ると、古いアイコンの表紙になる）。1 つ開いて、アイコンと「2.5.0」を見る。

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
Site for 2.5.0: the app, the manual and the privacy policy as published

The tree of release/2.5.0 at <REL> (the app of AAB 67, 2.5.0: unsigned <SHA-256 の始めの 8 文字>..., signed by the owner with the upload key 70:CD:...:74:44, published on <日と時刻>), without WORK-IN-PROGRESS.md, ui-review/, exprrows.json and docs/device-231.md. The README, the page and the icon are those of main; the printed manuals are made from this version. The records of 2.1.0 that only main had are kept.
```

## 9. GitHub のタグとリリース（main の後）

- [ ] 押す：タグ `v2.5.0` を release/2.5.0 のコミットに付け、リリース「QCalc 2.5.0」を下の文で作る。AAB と APK は付けない。

### 英語

> **QCalc 2.5.0**
>
> - More room on every screen: ⌄ at the right, just above the keys, puts them away, and “Show the keys” brings them back.
> - Type 12, then touch and hold ÷: 12 becomes the top of a fraction.
> - Type `f(x) = x^2 + 1` to define the function f. Then `f(3)` is 10.
> - An expression typed with decimals or % is answered with a decimal alone: `1980 + 8%` = 2138.4.
> - “Last number” selects a long number at the end of the expression with one tap.
> - A mistake in an expression of a graph is shown over the picture, and number answers of the IT tools can be used as `#12` in an expression.
>
> Get it on [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc). Manual in ten languages: https://hiroshitsu.github.io/qcalc/manual/
>
> The source of this version is this tag. How to build it is in README.md.

### 日本語

> **QCalc 2.5.0**
>
> - どの画面でも、キーのすぐ上の右端の ⌄ でキーを隠して、画面を広く使えます。「キーを出す」で戻ります。
> - 12 と打って ÷ を長押しすると、12 が分子に入った分数になります。
> - `f(x) = x^2 + 1` と打つと、関数 f を決められます。続けて `f(3)` と打つと 10 です。
> - 小数や % で打った式は、答えも小数だけで出ます：`1980 + 8%` = 2138.4。
> - 「最後の数を選ぶ」で、式の終わりの長い数を 1 回で選べます。
> - グラフの式の誤りは、図の上に知らせます。IT の道具の数の答えは、`#12` の形で式に使えます。
>
> [Google Play](https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc) から入れられます。説明書（10 言語）：https://hiroshitsu.github.io/qcalc/manual/
>
> この版のソースは、このタグです。作り方は README.ja.md にあります。

## 10. 公開ページと、終わったら

- [ ] https://hiroshitsu.github.io/qcalc/ と /manual/ が開く。日本語・英語・スペイン語の説明書に「2.5 の新しい機能」がある。PDF を 1 つ開く。privacy.html が開く。
- [ ] 上の表を埋め、BOARD.md に 1 行（版・時刻・コミット・SHA-256）。14 日の間、Play Console の「Android の主な指標」とレビューを見る。

