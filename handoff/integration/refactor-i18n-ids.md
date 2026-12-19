# refactor/i18n-ids：訳を文の ID に移す（D-060【１】、記録、QCalc実装、2026-12-20）

- 担当：QCalc実装。依頼：D-060【１】（動きを変えない移し替え）、レビュー担当 12-20 05:23【２】、12-20 05:45（M2 と同じことが ID の移し替えで起きないように）。
- 基点：integration/2.2.0 730d253（M2 の直しを含む）。QCalc実装2 は同じ時に D-054 の S2〜S4 を進めている（feature/symbols-d054）。
- 状態：**済み**（移すだけ。どの言語でも、どの呼び出しが出す文も変わらない）。統合は integration/2.2.0 へのマージで。担当解除。

## したこと（コミット）

| コミット | 中身 |
| --- | --- |
| a943465 | 移すだけ：0090 の mathWords の包み f → trW（54 か所）、0580 の起動の set → setTr（14 か所）。機械が見分けられる名前にしただけで、app.js は名前のほかは同じ |
| 1b36db5 | 機械と網：core/tools/i18n-ids.mjs、tests/refactor/i18n-ids.cjs、tests/lib/i18n-catalog.cjs（呼び出しはまだ変えていない） |
| （この記録のコミット） | 移し替え：機械の出力（呼び出し 10,053 か所に ID、8 言語 16 ファイルのキー 61,092 個を ID に）、訳の関数を ID で引くように手で直した所、試験の直し、CI の 3 段、manual/build.py、parts.md・function-map.md の作り直し |

### ID の決まり

- `t.` ＋ 英語の初めの語（英数字、28 字まで）＋ `.` ＋ 英語の SHA-1 の初めの 6 桁。例：`tr('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存')`。同じ英語はどのブランチでも同じ ID になる。
- 英語と日本語は呼び出しに残す（日本語は今までどおり呼び出しの中、英語は訳がない時の表示）。
- 文脈つきのキー `"Step (trace)"` は `"<Step の ID> (trace)"`。TC(ctx, id, en, ja) はそれを先に引く。
- `+` でつないだ英語（「このアプリについて」の段落、M2）は 1 つの文として ID を作る。
- 英語を直しても ID は変えない（訳が外れない）。同じ ID で違う英語が 2 つあると、機械が止める（1 つの訳を 2 つの文が使ってしまうため）。

### 手で直した所（訳の関数）

- ページ：`tr(id, en, ja)`、`trf(id, en, ja, …parts)`（0020）、trW・sorry・setTr。ID が null（実行の時に作る英語）の呼び出しは訳を引かない。
- 道具：it.js の T・TF と `SetErr(id, en, ja, …p)`（e.id を持ち、errText が `TF(e.id, e.en, e.ja, …)` で出す）、cad.js の T・TF・TC と名前の表（[id, en, ja]）、ar.js・tech.js の T・TF、it-gfx・it-trace の TC、it-trace の err。
- ID を手で付けた呼び出し：it.js の look（条件で選ぶ 4 つの文、ID も条件で選ぶ）、`SetErr(null, no.text, no.text)` 2 か所（もう訳した文）、tech.js の `T(null, 'Giac ' + 版, …)`。
- 実行の時に英語を作る呼び出し（機械は触らず、一覧に出す）：16 か所。全部が上の包みの定義か、ID を渡す呼び出し。

### 試験と道具の直し

- 英語で訳を引いていた試験を ID に：test-lang122（tests/lib/i18n-catalog.cjs で ID → 英語に戻して、画面に残った英語を探す）、test-dataguide210 の DG06、test-about220、test-i18nsplit200 の SP02（訳のいらない「?」などの ID も飛ばす）、it-review の harness（tr・trf が ID を先に取る）と graph.cjs・num.cjs、check6-strict の目印 2 つ、ratchet-guard の RG18。
- **manual/build.py**：説明書の `[[ラベル]]` は英語で書いてあり、各言語の画面の文を訳のファイルから引く。キーが ID になったので、呼び出しから ID → 英語の表を作って引き直すようにした。予告には「説明書は触らない」と書いたが、作る道具は訳のファイルを読んでいた（下の「途中で見つけたこと」）。直した後、説明書を作り直しても app/assets/manual と docs/manual は 1 バイトも変わらない。
- CI（.github/workflows/check.yml）に 3 段：`node core/tools/i18n-ids.mjs --check`（ID のない呼び出し・キー、2 つの英語の ID を止める）、`node tests/refactor/i18n-ids-guard.mjs .`（その確認が止めるべきものを止めるか、IG01〜IG06）、`python3 -I manual/build.py --check`（説明書が全部の言語で画面の文を引けるか）。
- page/app/README.md に、新しい文の書き方（`tr('English', '日本語')` と書いて機械を流す）を足した。

## 試験の結果（12-20、PC、試験のサーバー 8943）

| 試験 | 結果 |
| --- | --- |
| 網 tests/refactor/i18n-ids.cjs（移す前の木と後の木、80 ファイル、呼び出し 10,069 か所 × 10 言語） | **differ 0**（文字の決まった呼び出し 10,053、実行の時に作る 16）。最初は 6 か所違った（英語が '' で日本語だけの `tr('', 'の間')`：'' を「手で付けた ID」と読んでいた。手で付けた ID は null に変えて直した） |
| core/tools/i18n-ids.mjs --check | calls 0、keys 0、texts 7,664、keysNotUsed 0 |
| tests/refactor/i18n-ids-guard.mjs | 6/6 |
| ratchet | numbers 1015、shared 636、texts 100、orphans 0、trKeys 3932（移す前と同じ） |
| ratchet-guard | 18/18（RG18 は ID で段落の訳を外す） |
| parts --check、types、function-map --check、check:app | cross 2467・lets 133（同じ）、types 221（同じ）、59 部品、最長 1,471 行 |
| CI と同じ段（/tmp/ci-220.sh、30 段） | 29 ok、check6-strict だけ落ちた（目印に英語の tr があった）→ 目印を直して check6-strict exit 0（complete、missing なし、failed なし） |
| manual/build.py --check | exit 0、ERROR 0（直す前の build.py では ERROR 16,421） |
| UI：test-lang122（10 言語） | 30/30 |
| UI：test-about220、test-dataguide210、test-i18nsplit200 | 10/10、7/7、4/4 |
| UI：test-gfx200（ドイツ語、TC）、test-trace200、test-cad200、test-tech210、test-deflimit220 | 10/10、4/4、6/6、10/10、7/7 |
| it-review：graph.cjs（8 言語の訳）、num.cjs | 10/10、6/6 |

- 流していない試験：800 問、20 万桁、サニタイザー、全体試験（約 3,000 項目）。D-060【５】どおり、全部が入った後に 1 回だけ。数・エンジン・保存には触れていない（訳の呼び出しとキーだけ）。
- 画面：動きを変えない移し替えなので、前後の画面は撮っていない。どの呼び出しがどの言語で出す文も同じことを網で示した。

### 大きさ

| | 移す前 | 後 |
| --- | --- | --- |
| app.js | 2,808,559 B | 2,960,412 B |
| it.js | 506,198 B | 535,776 B |
| i18n-de.js ／ i18n-de-tools.js | 412,402 ／ 334,555 B | 372,070 ／ 281,776 B |
| 変わった script 全部 | 10,354,378 B | 9,902,945 B（−451 kB） |
| 同じ、gzip -9 | 3,432,242 B | 3,518,481 B（＋86 kB、ID の 6 桁の 16 進は縮まないため） |

## 途中で見つけたこと

1. **予告の誤り（直してから入れた、製品には出ていない）**：予告に「説明書（manual/）は触らない」と書いたが、manual/build.py は訳のファイルを英語のキーで読んで、各言語の説明書の `[[ラベル]]` を画面の文に替えている。キーが ID になると 16,421 個の誤りで説明書が作れなくなっていた。CI に説明書の確認がなかったので、CI だけでは気づけなかった。→ build.py を ID → 英語で引くように直し、CI に `manual/build.py --check` を足した。
2. **前からの不具合（2.2.0 の前から、別のブランチで直す）**：正規表現の道具（it.js）の look（先読み・後読み）の説明の 4 つの文（'where {0} is not just before (nothing taken)' など）は、条件で英語を選ぶ書き方のため、ratchet の「訳のない文」にも数えられず、8 言語のどのファイルにも訳がない（ドイツ語などでも英語で出る）。→ fix/regex-look-texts で、8 言語の訳を足し、ratchet と機械が条件で選ぶ文も読むようにする。

## QCalc実装2 へ：ブランチを合わせる手順（ID の移し替えが integration に先に入った）

捨てる作業用の checkout（730d253 から、S2 に似た変更：0520 に新しい文 1 つ、ID に変わる行の書き換え 1 つ、ドイツ語のキー 1 つ）で、次の手順を実際に試した。結果は、移し替えのコミット 5016f61 との差が、その 3 つの変更だけになった（--check も通る）。

1. **移し替えの 1 つ前のコミット 1b36db5 を先にマージする**（名前の変更 trW・setTr と機械。ぶつかる所はない）：`git merge 1b36db5`、`npm run build:app`。
2. **自分のブランチで機械を流してコミットする**：`node core/tools/i18n-ids.mjs`、`npm run build:app`、コミット。自分の新しい文とキーにも、integration と同じ ID が付く。訳の関数の定義は呼び出しではないので触らない（この時点では定義がまだ古く、画面は動かない。続けて 3 をする）。
3. **integration をマージする**：`git merge origin/integration/2.2.0`。ぶつかるのは、訳の関数の定義の行とその隣の行（integration で手で直した所）と、自分が本当に直した行だけ。
   - 自分が触っていないファイルは integration の方を取る：`git checkout --theirs <ファイル>`。試した時は it.js、it-trace.js、tech.js、0090、0580 がそうだった。
   - 自分が直したファイルは、ぶつかった所ごとに見る。自分の変更（新しい文、書き換え）は自分の方、訳の関数の定義（0020 の tr・trf、0090 の trW、0120 の sorry、0580 の setTr、it.js の SetErr・errText・look、it-gfx・it-trace の TC・err、cad.js の TC と名前の表、ar.js・tech.js の T・TF と T(null, …)）は integration の方を取る。自分の古い `tr(en, ja)` の定義を戻さない。
   - app/assets/app.js は `npm run build:app` で作り直す。
4. `node core/tools/i18n-ids.mjs` をもう一度流し（何も変わらなければよい）、`node core/tools/i18n-ids.mjs --check` と `python3 -I manual/build.py --check` が通ることを確かめる。
5. その後に新しく書く文は `tr('English', '日本語')` のままでよい。マージの前に機械を流せば ID が付く。訳を足す時のキーは英語のままでも、機械が ID に替える。CI の --check が、流し忘れを止める。
6. 説明書の `[[ラベル]]` は今までどおり英語で書く（build.py が ID から英語に戻して引く）。
