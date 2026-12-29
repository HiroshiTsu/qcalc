# refactor/field-policy と fix/field-policy-rules（2.2.0、D-056【１】）

- ブランチ：移すだけの 2 コミット（試験の網、boxAmount）は refactor/field-policy、動きを変えるコミット（方針で読む、FP1〜FP3）は fix/field-policy-rules（refactor/field-policy の上）。AGENTS.md の「リファクタリングと動きの変更を 1 つのブランチに混ぜない」。

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0（8c2d8d1）。状態：済み、integration/2.2.0 にマージ。担当解除。
- 理由：指示役の 12-19 21:55【１】「FieldPolicy を残りの道具（お金の道具 13、統計）へ」。AGENTS.md「数の欄は共通の読み方の関数で読み、空欄・数・数でないを分ける」。architecture.md §5 で「次の版以降」にしていたもの。
- 対象：page/app/0440-everyday-calculations.js（13 の道具、feeOf、buyLine、boxReading、「詳しく」の値の表示）、0460-statistics-1.js（statVal・statPlain）、0470-statistics-2.js（換算 2 か所）、0330（タンクの刻み）、0480（物理の値）、core/src/numbers.ts（POLICY に shares・fee・data）、core/tools/ratchet.mjs、試験。

## 何をしたか

13 のお金の道具（割合、単価の比較、ローン、積立と複利、株の損益と税、平均取得単価、信用取引の維持率、損切りから株数、利回り・PER・PBR、金利・貸株料、外国株、日付、時間）は、それまで boxNum（core/src/legacy.ts）で欄を読んでいた。boxNum はどの欄でも同じものを読む：「2 3」を 23、値段の「10%」を 10、株数の「1500円」を 1500 と読んでいた。

1. 試験だけのコミット（6f1d38e）：金の網 tests/refactor/money-tools.cjs を作り、動きを変える前の答えを money-tools.golden.json に記録した（10,613 件）。
   - 13 の道具の数の欄すべてに、いやな入力 21 と普通の入力 7 を、5 つの数の書き方（ja の . , 空白、en の . ,）で入れる。
   - 10 言語の例。
   - 書き方を変えたときの欄の書き直し（toolSaved）を 4 通り。
   - 統計の読み方（statVal・statPlain）。
2. 移すだけのコミット（a74078d）：道具が欄を読む所を boxAmount(text, policy) の 1 か所にし、欄ごとの方針（POLICY）をそこに書いた。boxAmount はまだ boxNum と同じに読む。金の網 10,613/10,613 が同じ。core の POLICY に shares・fee・data を足した（core の試験つき）。
3. 動きを変えるコミット：
   - boxAmount が QalcCore.numbers.readAmount を方針つきで使う。readAmount は空欄・数・数でないを分け、数は全部の桁を残す。数でない欄は、その欄の名前を出して印を付ける。道具の計算はこれまでどおり JavaScript の数。
   - 13 の道具の数の欄 60 に read:（方針）を付けた。数の書き方を変えたときの書き直しも、道具と同じ方針で読む。
   - 手数料（feeOf）、買いの行（buyLine）、「詳しく」の値の表示、方針のない欄の書き直し（boxReading）、統計の statPlain・statVal、換算（燃費）、タンクの刻み、物理の値も readAmount で読む。
   - statVal は statPlain の数にした（統計の読み方を 1 つに）。statPlain は、打った形の 10 進（1.500 の 3 桁、−0）を残す。
   - ratchet の numbers に boxAmount を足した（読む所ごとに数える。1185 → 1182）。
   - tests/review6/check6-strict.cjs の取り出す名前の boxNum を boxAmount にした（使っていない名前。ページに boxNum がなくなったので、読み込みで止まった）。
   - 金の網を CI（check.yml）に入れた。

### 欄の方針

| 方針 | 読むもの | 欄 |
|---|---|---|
| money | 数、1500円、1億2000万 | 値段・額・株価・資金・評価損益・レート・時給など 39 |
| rate | 数、10%、3割 | 年利・税率・追証のライン・許す損失 7 |
| count | 数、1.5万 | 年数・日数 5 |
| shares（新） | 数、100株、100 shares、1万株 | 株数・単元 10 |
| fee（新） | 額（500、500円）か割合（0.1%、1割） | 買う・売るときの手数料 2 |
| data（新） | 数、3万、1500円、100株（% は不可）。指数の 1.5e3 も前と同じに受け付ける | 統計の表・x の予測など |

金の網の中で、道具が欄を読むときの方針と欄の read: が同じかを確かめる（60 欄、すべての例とその選択肢を 1 つずつ変えたもの。違えば失敗）。

## 意図した変更（money-tools.approved.json、745 件）

| ID | 変わったこと | 件数 |
|---|---|---|
| FP1 | 数の間の空白は 3 桁の区切りのときだけ。「2 3」は数でない（前は 23）。統計の表も同じ | 229 |
| FP2 | 額・数・株数の欄の % と「割」は数でない（前は値段の 10% が 10、株数の 3割 が 30）。率と手数料の欄は前と同じ | 310 |
| FP3 | ほかの種類の言葉は数でない：額の欄の「株」、株数・率・数の欄の「円」（前は 100株 の値段が 100） | 206 |
| NX1 | 数が 1 の時は単数（「1 buys」→「1 buy」。feature/next-8、qc-one.js）。値は同じ | 10 |
| W40 | 文の言葉だけ（item 40、feature/next-40）。数・式・値は同じことを機械で確かめた（値段と割り勘の 30 件も同じ理由） | 526 |
| W40b | 文の言葉だけ（40 番の読み合わせ、feature/next-40b）：買う株数の小さい説明が「100 株に切り上げ」と読めた（答えは 200）。「100 株の倍数に」へ。式と値は同じ | 6 |
| W41 | 「%」の前の空白を言語ごとの書き方に（feature/next-40b）：元の答えは書きかえず、tests/lib/percent-rule.cjs で読み替えて比べる（値段と割り勘の 192 件も同じ） | 3,686（読み替え） |

- どれも、前は黙って別の数として計算していたか、あとの別の誤り（「1 単元でも損切りで … を超えます」など）を出していた。今はその欄の名前と印（bad）を出す。数でないのに欄の名前がない答えは 0 件。
- 例（10 言語の 13 道具）と、書き方を変えたときの書き直し（toolSaved）は 1 件も変わっていない。
- 株数の欄の % と「割」は、前からの「% や「割」は使えません」の案内のまま（countRatio が先に見る）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/refactor/money-tools.cjs（金の網、方針の一致） | 10,613 件が同じ（原本 9,868、承認した変更 745）、方針の一致 60/60、例外 0、終了コード 0 |
| price-split.cjs、price-split-sizes.cjs（値段と割り勘） | 1,345 件同じ、109 件 760 項目 0 失敗 |
| npm test（core の単体、FieldPolicy の新しい方針の試験を含む） | 72 合格 |
| 影響範囲の画面の試験 53 本・57 回（13 の道具・統計・換算・道具の CSV・数の書き方、ja と en を読むものは 2 回。サーバー 8920） | 55 回が終了コード 0。test-statfmt210 は SF10・SF11 が落ちた（FP-D1、下）→ 直して 12/12。test-intervalanswer210 は私の実行の道具が 3 つ目の引数に言語を渡し、模擬のサーバーの URL と読まれて止まった（時間切れ）。1 つで流し直して IA01〜IA06 6/6。IA07〜IA09（模擬のエンジンのサーバーが要る）は流していない（欄の読み方と関係のない本計算の経路）。合計 415 項目合格 |
| CI と同じ手順（20 段、check6-strict を含む） | fails=0 |
| mutate-core（core の numbers.ts を変えたので） | 576 の変異、526 を検出、50 は同値、見逃し 0 |
| ratchet | numbers 1185 → 1182（boxAmount を数える）、shared 637 → 636。上限を下げた |

## この作業の中で見つけて直した不具合

### FP-D1（中、原因の種類：主 O、副 T）古い統計の表の「1,234 は 1234 でよいですか」を聞かなくなった

1. 発生原因：動きを変えるコミットで、statPlain が const FP（0440 で作る）を使うようにした。起動の途中の 0050（数の書き方）が、書き方を持たない古い統計の表を statsAmbiguous → statVal → statPlain で読む。このとき FP はまだ作られておらず、ReferenceError が try/catch に吸われ、fmt も fmtAsk も書かれなかった。
2. 根本原因：部品は 1 つの関数の中に順につながる（R4）。const は書いた行より前では使えないが、部品の順と、起動中に呼ばれる関数の関係が型や検査で分からない。起動の try/catch が例外を黙って捨てる。
3. 既存の試験で見つからなかった理由：金の網（money-tools.cjs）は保存された統計の表のない状態から始まり、起動中の読み直しを通らない（M2 の型：初期状態の組み合わせが足りない）。画面の試験 test-statfmt210 の SF10・SF11 が見つけた（影響範囲の試験、統合の前）。
4. 暫定対策：statPlain と boxAmount と boxReading は FP でなく QalcCore.numbers.POLICY を直接読む（同じ物）。
5. 恒久対策：(a) 起動中に呼ばれうる関数は、後の部品の const を使わない（この記録と page/app/README.md の注意に書く）。(b) なし（起動の try/catch は前から）。(c) test-statfmt210 の SF10・SF11 を影響範囲の試験に入れ続ける。
6. 横展開：FP を使う所を確かめた。ほかは道具を開いてから動く所（13 の道具の run、欄の read:、feeOf、buyLine）だけで、起動中には呼ばれない。
7. 再発防止試験：tests/ui/test-statfmt210.js SF10・SF11（直す前 10/12、後 12/12）。
8. 効果確認：サーバー 8920（模擬エンジン x86、実画面 Chromium）。実機は未実施。
9. 残存リスク：ほかの部品にも、起動中に後の部品の const を読む所が残っているかもしれない（【３】で部品を本当の script にするときに、使う前の宣言を検査で見る）。

## 残り

- legacy.ts の boxNum はページから使われなくなった。消すかはオーナーの承認待ち（handoff/refactor/unused-request.md の 2 回目）。
- exprNum（173 か所）と exprIn（8）は残る（JavaScript の数を式に書く）。【２】で扱う。
- 13 の道具の計算は JavaScript の数のまま（20 万桁の対象ではない道具。値段と割り勘だけが core の 10 進）。
- 全体試験、800 問、20 万桁、実機は 2.2.0 の最後に 1 回。
