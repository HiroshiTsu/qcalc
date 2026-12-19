# fix/symbol-settings-backup：記号のページの設定を、データのファイルとリセットに入れる（QCalc実装、2026-12-20）

- 担当：QCalc実装。依頼：レビュー担当 12-20 08:19【２】（オーナーの「待たせないで」08:18）。基点：integration/2.2.0 ea55cf5（S3・S4 が入った後）。
- 状態：済み（このブランチ）。integration へは check が通ってから。担当解除は入れた後。

## 直したこと

- page/app/0570-back-pause.js
  - resetKeys('settings') に `qalc.symfield`、`qalc.sympins`、`qalc.symrecent`、`qalc.symreplace` を足した。これで「データを書き出す」（backupData は resetKeys の設定の部分を書く）と「データを読み込む」（backupPartOf が設定の部分と見る）に入り、「すべてリセット › 設定」でも消える（ほかの設定と同じ。初めて開いたときの状態に）。
  - backupValue に 4 つの確かめを足した（読み込みで、型と長さが違う値は入れず、ここの設定をそのまま残す。ほかの設定と同じ扱い）。
    - symfield：KEY_FIELDS（mine と 17 の分野）のどれかの文字だけ。
    - sympins：20 個まで、recent：12 個まで。どちらも 40 字までの文字の並びで、core が持つ形と同じもの（keysOf に渡して同じ並びが返る：台帳にあってキーのある ID、重なりなし、同じ順）。
    - symreplace：true か false だけ。
- tests/refactor/backup-symbols.cjs（新、CI に足した）：BS01〜BS04。
- .github/workflows/check.yml：その 1 段。

## 不具合の記録

### SB-D1（中、原因の種類：主 P、副 S）記号のページの設定が、データのファイルに入らず、リセットでも消えなかった

1. 発生原因：D-054 S2 で、記号のページの分野・留めた記号・最近の記号・<= → ≤ の置き換えを、S（設定）ではなく自分の保存のキー（qalc.symfield など 4 つ）に置いた。データのファイル（backupData）とリセットは resetKeys('settings') の一覧のキーだけを扱うので、この 4 つは書き出されず、読み込みでも捨てられ、「すべてリセット › 設定」でも残った。機種を替えてデータを読み込むと、留めた記号と置き換えの設定が消えていた。
2. 根本原因：新しい保存のキーを作る時に、データのファイルとリセットの一覧へ足す決まり（どこに書くか）が、チェックリストの言葉になっていなかった。S2 の予告には「新しい保存のキー：qalc.symrecent、qalc.sympins、qalc.symfield、qalc.symreplace。S の項目は足さない」とあり、ratchet の shared を増やさないためにキーを分けたが、そのキーをファイルとリセットに入れることは誰の作業にもなっていなかった。
3. 既存の試験で見つからなかった理由：M2 の型（新しいものが全体の一覧に入っているかを見る試験がない）。backup210・codec-tools は、決まったキーの往復を確かめるが、「保存のキー全部がどれかの部分に入っているか」は確かめていない。
4. 暫定対策：このブランチのコミット（4 つを設定の部分に入れ、型と長さを確かめる）。
5. 恒久対策：
   (a) 新しい保存のキーは、resetKeys の一覧に入れる（または入れない理由を書く）ことを、新しい機能のチェックリストの「保存」の問いに足すよう提案する（handoff/quality/checklist-new-feature.md はレビュー担当の持ち場なので、ここでは提案だけ）。
   (b) 読み込みでは、型と長さの違う値を入れない（ほかの設定と同じ backupValue）。
   (c) tests/refactor/backup-symbols.cjs を CI に入れた。
6. 横展開：page/app の store.set('qalc.…') のキー 79 個を、0570 の一覧と比べた（下の表）。データのファイルにもリセットにも入らないキーが 21 個あり、そのうち 2 つは同じ不具合だったので、ここで直した：`qalc.symlearned`（辞典の「わかった」の記号、D-054 S3：勉強の記録に）、`qalc.prog`（プログラマーのキーの入力の基数・幅・符号、1.x から：設定に）。`qalc.rpn`（RPN のスタック：値を持つデータで、どの部分に入れるかを決める必要がある）は、オーナーの判断に回す（次の版の候補）。残りは入れない理由のあるもの（見た印・お試し・移行の印・一時のもの）。
7. 再発防止試験：BS05（symlearned と prog：書き出し → 読み込み、悪い値 4 通り、リセット）も直す前は落ち、後は通る。backup-symbols.cjs の BS01（4 つが設定の部分にあり、リセットの一覧にある）と BS02（書き出し → 読み込みで同じ）は、直す前は落ち、後は通る。BS03（10 通りの悪い値は入れず、ほかは読む）と BS04（2.1 のファイル）は正常な対照で、前も後も通る。
8. 効果確認：PC の Node vm（page-vm）で backup-symbols 5/5（直す前 2/4、BS05 は後から足した）、codec-tools 27/27、check6-strict exit 0、UI の test-backup210 14/14（試験のサーバー 8944、実エンジン）。実機は見ていない。
9. 残存リスク：ほかの人が新しい保存のキーを足した時に、また漏れうる（5 の (a) がチェックリストに入るまで）。全部の保存のキーを一覧と比べる試験は、まだない（次の版の候補）。

## 横展開の表（store.set のキー 79 個、12-20）

| キー | 部分 |
| --- | --- |
| qalc.symfield、qalc.sympins、qalc.symrecent、qalc.symreplace、qalc.prog | 設定（このブランチから） |
| qalc.symlearned | 勉強の記録（このブランチから） |
| qalc.settings、qalc.lang、qalc.tool.*、qalc.digits.*、qalc.plot.*、qalc.stats など | 設定（前から） |
| qalc.history、qalc.histno、qalc.draft、qalc.memory、qalc.ansnos | 履歴（前から） |
| qalc.rpn | **オーナーの判断**：RPN のスタック（値の並び）。データのファイルにもリセットにも入らない。どの部分か（履歴か設定か）を決めてから |
| qalc.news、qalc.hedittip、qalc.skintip、qalc.revhint、qalc.review、qalc.rev、qalc.rev3dfree、qalc.mark122 | 入れない（見た印・評価の頼み） |
| qalc.try3d、qalc.trycad、qalc.trycadon、qalc.shape3dfree、qalc.rates.try | 入れない（お試し・為替を取った時刻） |
| qalc.defaults115、qalc.moved112、qalc.natural122、qalc.langinit | 入れない（版を上げた時の移行の印） |
| qalc.ansFromPage | 入れない（ans をページが持っているかの一時の状態） |

## リリースノート（D-054 の記号の入力と辞典、12-20 08:3x、別のコミット）

- store/release-notes-2.2.0.txt の 15 の掲載（en-US・en-GB・en-AU、ja-JP、de-DE、es-ES・es-419、fr-FR・fr-CA、ko-KR、zh-TW・zh-HK、it-IT、pt-BR、id）を書き直した。上の 3 つの行が D-054：分野ごとの記号のキーと「よく使う記号」（留めた記号・最近の記号）、名前を打つと記号の候補（integral → ∫）と <= → ≤、学ぶ › 記号の辞典。
- 言葉はアプリの訳にそろえた：「よく使う記号」は core の fieldName('mine', 言語)（Meine Zeichen、Mis símbolos、Mes symboles、Miei simboli、Meus símbolos、Simbolku、내 기호、我的符號）、「学ぶ」はメニューの訳（Lernen、Lección、Leçon、Impara、Aprender、Belajar、배우기、學習）。integral → ∫ と <= → ≤ は、10 言語とも core の candidates と typedReplace で確かめた。
- 500 文字に収めるため、前の版の「統計：回帰の実測と予測の表」「表・CSV・データのファイルを保存の前に確かめる」の行は「そのほか多くの修正」にまとめた（日本語だけは道具の欄のボタンの行を残した）。文字数：211〜466（スクリプト /home/claude/work220/rn/notes2.py で数えた。Play の「新機能」は 500 まで）。
- ストアへの入力はオーナーが行う。
