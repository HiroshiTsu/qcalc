# PoC：QNumber を TypeScript で書き、WebView のふつうの script にする（spike/qnum-ts、2026-12-14、指示役）

目的：設計の第 5 版（handoff/quality/design-review-4-20261214.md、D-046）の技術の組み合わせが、実際に動くかを確かめる。製品には入れない（spike/）。

## 作ったもの（spike/qnum-ts/）

- qnum.ts：QNumber（有限の 10 進の数、BigInt）、readNumber（空欄・数・数でないの 3 つの答え）、toEngine、format、compare、add、isMultipleOf、toFloatForDrawing。消すだけで JavaScript になる書き方だけ。`?.`・`??`・`#` なし。
- qnum.test.ts：node:test の試験 8 本（R6-12、R6-15、H09、R6-02、R6-01、A03、R6-07、A07、R6-14 の型と、性質の試験：3 つの数の書き方 × 3,000 個で「書く → 読む」で同じ、2,000 組で大小の比較が Number と同じ）。乱数の生成器は自前（ライブラリなし）。
- build-core.mjs：型を消して（Node の stripTypeScriptTypes）、export を外し、window.QalcCore.qnum に出すふつうの script（qnum.webview.js）を作る。acorn で ES2020 として読み、`?.`・`??`・`#` がないことを確かめ、vm でふつうの script として動かす。
- analyze-appjs.cjs：app.js を構文の木で測る道具（下の結果）。

## 結果（PC、Node v22.23.4、TypeScript 6.0.3）

| 確かめたこと | 結果 |
|---|---|
| Node が .ts をそのまま動かして試験 | 8/8 合格、0.25 秒（性質の試験 1 万 4 千件を含む） |
| 型チェック（strict、erasableSyntaxOnly、target es2020） | 誤り 0。ただし試験のファイルには Node の型定義（@types/node、開発用）が要る。package.json に "type": "module" が要る |
| WebView 用のふつうの script を作る | 作れた（106 行）。文法の水準の検査で問題 0、ふつうの script として動いた |
| 注意 | Node 22 の stripTypeScriptTypes は「実験的」の警告が出る。本番の作り方は tsc の出力（安定）にするか、Node の版を固定する |

## app.js の測定（analyze-appjs.cjs）

- 関数 5,795。100 行以上 61（100〜299 行 51、300〜999 行 7、1,000 行以上 3）。
- 33,703 行（255 行目から）が 1 つの関数の中にあり、その中の書き換えられる共有の変数（let）は 140。662 の関数がそれを読み書きする。多いもの：S（設定）191 関数、history 102、kept 80、NF（数の書き方）66、commaMode 57、histEdit 43。
- 形が同じ関数（8 行以上、名前と値を除く）は 1 組だけ。重複は「写し」ではなく「同じことを違う書き方で」。写しを探す道具では見つからない。
- 数を読む呼び出し：Number( 283、boxNum 76、statVal 27、parseFloat 12、statPlain 7、numOf 2。
