# D-054（記号の入力と辞典、S1〜S4）のレビュー（QCalc実装、2026-12-20）

- 依頼：レビュー担当 12-20 08:19【３】。同じ時に ChatGPT にも頼む（レビュー担当）。
- **12-20 09:01 から（レビュー担当【１】）：お互いのレビューはやめた。ChatGPT のレビュー（review/chatgpt-220 の handoff/reviews/chatgpt-20261220-2.2.0/review.md）にないものだけを残す。** SY-1 は ChatGPT の QRF-51 と同じなので外した。残したのは SB-D1・SY-2（どちらも直した）と、SY-3・SY-4（ChatGPT にない）。
- 対象：QCalc実装2 の feature/symbols-d054 が integration/2.2.0 に入れたもの。S1 は review/coordinator-220（H1・M1・L1、直し済み）の後なので、主に **D-061 ①②③（4f787cf）、S2（c09e051）、S3・S4（ea55cf5）**。
- 読んだ所：core/src/symbols.ts の S2・S3 の差分（typedReplace、candidates、useDefined、keysOf・used・pinned、FIELD_NAMES、findSymbols の順位）、page/app の 0080（記号のページ、置き換え）、0090・0100（useDefined）、0170（名前の候補）、0420（D-061 ②）、0490（辞典、カードの練習、スライダー）、0520（設定の行）、0570（データのファイル。S2 では触っていない）、試験 test-symkeys220・test-symdict220・test-names220・dict-examples.mjs の見出し。
- 自分で確かめたこと（実行した）：
  - core の typedReplace と candidates を 10 言語で動かした。置き換えは `<= >= != ->` の 4 つだけ（台帳の ascii の全部）。
  - `5 m → ft` がエンジン（hostengine の qalc）で換算として読まれることを確かめた。
  - readSymbols・readings を 2 万文字の 9 通り（入れ子 5,000 段、ギリシャ文字 18,000 字、₅C₂ の繰り返しなど）で測った。どれも 25 ms 以下で、例外はない。
  - candidates は、初回 2 ms、2 回目から 0.01 ms。
  - store.set のキー 79 個を、データのファイルとリセットの一覧と比べた（SB-D1、下）。
- 読んだだけのもの：画面の見た目、TalkBack、実機。

## 指摘（重さの順）

### SY-1（外した：ChatGPT の QRF-51 と同じ。QCalc実装2 が直した、473bcebd）

### [M] SB-D1 記号のページの設定が、データのファイルに入らず、リセットでも消えなかった（**直した**：fix/symbol-settings-backup）

- qalc.symfield・sympins・symrecent・symreplace（S2）と qalc.symlearned（S3）は、resetKeys の一覧にないので、「データを書き出す」に入らず、読み込みでも捨てられ、「すべてリセット」でも残っていた。機種を替えると、留めた記号・置き換えの設定・覚えた記号が消える。
- 直したもの：
  - 一覧に足し、読み込みでは型と長さを確かめるようにした。留めた記号と最近の記号は、core の keysOf が同じ並びを返すものだけを取る。
  - 同じ表を見ていて見つけた 1.x の qalc.prog（プログラマーのキー）も足した。
  - qalc.rpn（RPN のスタック）は、どの部分に入れるかをオーナーに聞く。
- 試験：tests/refactor/backup-symbols.cjs 5/5（直す前は 2/4）。CI に足した。記録は handoff/integration/fix-symbol-settings-backup.md（9 項目）。
- 再発の防ぎ：新しい保存のキーを作る時に、resetKeys の一覧へ足すか、足さない理由を書く。この問いを新しい機能のチェックリストに足すよう、レビュー担当に提案する。

### [L] SY-2 「今日の記号」が、日本では 9 時に変わる（**直した**：QCalc実装2 の fix/symdict-practice、473bcebd）

- 場所：0490-tools-2.js の symDictInto、`Math.floor(clock.now() / 86400000) % days.length`。
- 起きる場面：clock.now() は UTC の時刻なので、日の区切りは UTC の 0 時になる。日本では朝 9 時に変わり、夜 0 時には変わらない。「今日の」と合わない。
- 直し方：その地域の日付で数える。例：`const d = clock.date(); Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)`。数は ratchet の num-ok: index のまま。
- 試験の案：時計を 2026-12-20 08:59 と 09:01（JST）にして同じ記号か、23:59 と 0:01 で変わるか。

### [L] SY-3 core に、ページが渡した関数を持つ状態ができた（useDefined）

- 場所：core/src/symbols.ts:590 の `useDefined(f)`（namesOf）。readSymbols と readings の答えが、ページが前に渡したものに左右される。
- 起きる場面：
  - 今の使い方では正しい（0100 が 1 回だけ渡す）。FP-D1（0090 が後の部品の const を読む）を避けた理由も記録にある。
  - ただ、core は「渡したものだけで答えが決まる」が今までの形だった。core の試験や別の画面（辞典の例、cardExample）から readSymbols を呼ぶと、前の試験やページの状態で答えが変わる。
- 直し方（次の版でよい）：
  - core の試験は、毎回 useDefined(null) から始める（今そうなっているかを確かめる）。
  - 長い目では、読む時に defined を引数で渡す形（SettingsSnapshot と同じ考え）に戻し、ページの側で FP-D1 を避ける。
- 今の版で直す必要はない。設計の記録として残す。

### [L] SY-4 `a!=b`（空白なし）は置き換えず、階乗と = として読む

- 場所：core/src/symbols.ts typedReplace。`!=` の前が文字か `)` か `]` なら置き換えない。
- 起きる場面：
  - プログラムに慣れた人が `x!=3` と打つと、≠ にならない。エンジンは `x! = 3`（階乗の式）として読む。
  - 設定の説明に「5!=120 は階乗と = のまま」とあり、決めたとおりの動き。数のあとは、5!=120 の書き方と区別できない。
  - ただ、名前のあと（`x!=`）は、階乗のつもりで打つ人の方が少ない。
- 直し方の案（オーナーの判断）：
  - 数と `)` のあとだけを階乗とみなし、名前のあとは ≠ にする。
  - または今のまま、読み方の 1 行（式をどう読んだか）に「x! = 3（階乗）」と出ることを確かめておく。

### [Info] よかった所

- 置き換えは台帳の ascii（4 つ）だけから作り、`pi` などは置き換えない。
- 候補は計算に使える記号だけ出し、∇ のような書くだけの記号は出さない（SK04）。
- 留めた記号・最近の記号は、core が「台帳にあってキーのある ID、重なりなし、上限つき」に整えてから使う。その形のおかげで、データのファイルの確かめ（SB-D1 の直し）は keysOf に渡すだけで済んだ。
- 辞典のデータ（symdict/<言語>.js、各 20 kB 前後）は、開いた時に初めて読む。起動は重くならない。
- ドイツ語 360 px で横にはみ出さないこと、キーの高さ 44〜48 px を、試験で数えている。
- 2 万文字の入力でも、readSymbols・readings は速い（上の測定）。

## まとめ

| 重さ | 件数 | 項目 |
| --- | --- | --- |
| CRITICAL | 0 | |
| HIGH | 0 | |
| MEDIUM | 1 | SB-D1（直した、QCalc実装） |
| LOW | 3 | SY-2（直した、QCalc実装2）、SY-3、SY-4 |

（SY-1 は ChatGPT の QRF-51 として数える。）

- 判定：**APPROVE**（MEDIUM 以上で直していないものはない）。
- 次の版に回してよいもの：SY-3（設計）。SY-4 はオーナーの判断。
