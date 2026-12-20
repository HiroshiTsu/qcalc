# QCalc のコードの形（2.2.0、R1〜R4 の後、12-19）

新しい開発チャットが最初に読む 1 枚。詳しい設計は [../quality/refactor-design.md](../quality/refactor-design.md)（第 7 版は docs/design-v7）、関数の場所は [function-map.md](function-map.md)。

## 1. 置き場

| 所 | 中身 | 作り方 |
|---|---|---|
| page/app/NNNN-名前.js | 画面のコード（58 の部品、1 つ 1,500 行以下）。ページの関数 start() の中の一続きの行 | 手で直す |
| app/assets/app.js | 上の部品をつないだもの（WebView が読む 1 つの script） | `npm run build:app`（CI が同じか確かめる） |
| core/src/*.ts | 画面に触らない部品（下の表）。TypeScript、`?.`・`??`・`#` なし | 手で直す |
| app/assets/qalc-core.js | core を window.QalcCore.<名前> にした script | `npm run build:core`（CI が同じか確かめる） |
| app/assets/it*.js、cad.js ほか | 道具の script（開いた時に読む） | 手で直す |
| bridge/*.cc | エンジン（libqalculate、Giac）とのつなぎ | 手で直す（エンジンとパッチの変更はオーナーの判断） |

## 2. core の部品（window.QalcCore）

| 名前 | 役目 | 決まり（中に閉じ込めたもの） |
|---|---|---|
| numbers | 10 進の数（Dec）、分数、欄の読み取り readAmount（空欄／数／数でない）、FieldPolicy | 数は文字か BigInt。上限 LIMITS（20 万桁の入力は読む） |
| shop | 値段・割り勘の計算 | お金は最小の単位の整数で |
| legacy | Number を返す古い読み方（boxNum ほか） | 新しいコードは使わない（ラチェットで数える） |
| settings | SettingsSnapshot：1 回の計算・読み取り・保存の設定の凍った写し | core は S・NF を読まない。表示と計算の設定を分ける |
| history | 履歴の行の型 HistoryRow、checkRow | 行の形の版 FORMAT.history |
| codec | 保存の形（Codec）：saveChecked（書いて読み戻して同じ時だけ）、restoreSafely（全部読めた時だけ） | 比べるのは文字（Number にしない） |
| result | 表示の数の読み方 shownDec、isShownRounded、valueForNext（#n・ans の値） | 表示の文字から値を取らない |
| engine | エンジンの答えの門：settlePM、pmRight、raiseDigits（桁を上げてやり直す） | エンジンは渡す（試験では偽物） |
| async | latest（最新の依頼だけ生かす世代）、once（一度だけ読み込む） | 手で世代を数えない |

app.js の中の 1 か所だけの入口：`settingsNow()`（設定の写し）、`histStore`（履歴の行の並びを変えるのはここだけ）、`CODECS`（保存の形の登録、今は HIST_CSV）。

## 3. 確かめる仕組み（CI：.github/workflows/check.yml、push のたび）

- 型（tsc strict）、core と app.js が作り直したものと同じか、core の単体と性質の試験（1〜20 万桁の乱数）、変異の試験。
- ラチェット（core/tools/ratchet.mjs、上がれば落とす、下がれば上限を下げる）：Number への変換 1,185、文法の水準 0、共有の設定 S・NF・commaMode の使い手 637、histStore の外の履歴の書き込み 0、手で数える世代 39、訳のない文 100。
- 網：値段と割り勘 1,345 件（golden と承認した差）、履歴の CSV（古い版の見本と行き帰り）、20 万桁の行（時間の上限つき）、正規表現の 2 乗の時間。
- 全体試験（約 3,000 項目）は GitHub の full-test（オーナーが Run workflow）。800 問と 20 万桁の精度は開発チャットで（数と計算に触れた時）。

## 4. 直す時の順

1. function-map.md で関数の場所（ファイル）と、書く共有の変数を見る。
2. 不具合なら、直す前に落ちる試験を書く（9 項目の記録：../quality/defect-record-template.md）。
3. 移すだけのコミットと動きを変えるコミットを分ける。数・保存・エンジンの決まりは core に足し、画面は部品で直す。
4. `npm run build:core`・`npm run build:app`、`node core/tools/ratchet.mjs`、影響範囲の試験（変えた関数を呼ぶ所の試験、D-050）。

## 5. まだのこと（次の版以降）

- 部品を本当の別 script にする：共有の変数 133（function-map.md）を減らし、外に出せる部品から名前空間 QC へ。
- FieldPolicy・Result・Codec を残りの道具へ（お金の道具 13、統計、計算メモ、道具の CSV、バックアップ）、EngineGate を道具の問い合わせへ、Clock。
- 型を厳しく（JSDoc と checkJs を app.js に）、legacy.ts を 0 に、使われない関数を消す（オーナーの承認）、訳を文の ID に、C++ の検査（サニタイザー）。
