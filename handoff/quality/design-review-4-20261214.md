# 設計の見直し 4 回目（2026-12-14 17:2x、指示役）：最新のソフトウェア工学の調査と第 5 版

> **第 7 版に 1 本にまとめた（12-15）**：この見直しの中身は [refactor-design.md](refactor-design.md) の第 7 版に入れた。**読むのは第 7 版だけでよい**（食い違う所は第 7 版が優先）。この文書は記録として残す。下の「最新」の印は書いた時のもの。

> **第 6 版（12-14 17:3x、最新）**：道具で測り試作で確かめた [design-review-5-20261214.md](design-review-5-20261214.md) を優先する（140 の共有の変数の棚卸しと設定の写し、数を読む呼び出しの点検表、作り方は tsc の出力）。

オーナーの依頼（12-14 17:07）「最新のソフトフェアエンジニアリングを調査し、再度設計の徹底見直しをお願いします」。設計の判断を変えうる 8 つの点を調べ（2026-12 時点、出典は最後）、第 4 版（[design-review-3-20261214.md](design-review-3-20261214.md)）を直した。食い違う所はこの文書を優先する。

## 1. 調べたことと、設計への影響

| # | 調べたこと | わかったこと | 設計への影響 |
|---|---|---|---|
| 1 | JavaScript の標準の 10 進数（TC39 Decimal） | まだ Stage 1。2026-07 の会議でも、プリミティブにする案に実装側の反対が大きい。数量と単位を持つ Amount の提案は Stage 2 | 当分は使えない。**自前の QNumber（BigInt の上）で正しい**。標準の Decimal が来たら差し替えられるよう、QNumber の外に BigInt の書き方を漏らさない |
| 2 | 正確な足し算の標準（Math.sumPrecise） | Chrome に出す意向が 2026-02 に出た | 古い WebView にはない。**今の補正つきの足し算（statSum）のまま**。あれば使う、の切り替えも要らない（答えが端末で変わるのを避ける） |
| 3 | TypeScript 7（Go で作り直した版、2026-07 公開） | 型チェックが約 10 倍速い。ただし JavaScript と JSDoc の型の扱いは「完成だが、一部の機能はわざと入れていない」。6.0 は橋渡しの版 | 第 4 版の「JavaScript に JSDoc で型」だけに頼ると、7 で効かない所が出るおそれ。**新しい core は TypeScript のファイル（.ts）で書き、消すだけで JavaScript になる書き方（erasableSyntaxOnly）に限る**案を勧める（§3 の決めること） |
| 4 | Node.js で TypeScript をそのまま動かす（type stripping） | Node 24.12・25.2 から安定。型の部分を空白に置き換えて動かす（型チェックはしない） | core の .ts のユニット試験を、作る手順なしに node --test で流せる。型チェックは CI で tsc |
| 5 | Android 7 の WebView | Chrome 119 が Android 7 で動く最後の版。Android 7〜9 では WebView は Chrome の一部 | 更新している Android 7 の端末でも WebView は 119 まで。119 は `?.`・`??`・`#` を使える。**今の app.js の書き方の水準（それらを使わない）は、WebView を一度も更新していない端末のためだけ**になる。水準を「Chrome 119 で動く」に上げるかはオーナーが決める（§3） |
| 6 | 日付の標準（Temporal） | Chrome 144（2026-01）から。Firefox 139 から | 119 の端末にはない。日付の道具（date、time）の計算は **Clock と日付の部品の後ろに隠し**、将来 Temporal に替えられるようにする。今は使わない（新しいライブラリになるため、ポリフィルも入れない） |
| 7 | AI を使う開発の研究（DORA 2025） | AI は組織の強みも弱みも大きくする。AI で速く出せるが、不安定さも増える。土台（試験、小さい単位の変更、版の管理、内部の基盤）が大事 | この作り直しの方針（網を先に、小さく、CI）は合っている。**1 回の変更を小さく**（1 つの道具、1 つの部品）を関門に入れる |
| 8 | AI の開発チャットへの指示（AGENTS.md、仕様から作る開発） | AGENTS.md は短く、そのプロジェクトだけの具体的な決まりにする。「〜しない」には「代わりに〜する」を付ける。大きな作り直しは、仕様 → 計画 → 小さな作業 → 試験の順 | 第 4 版の「AGENTS.md に節を足す」案（rules-proposal）は長い。**AGENTS.md には短い決まりと文書へのリンクだけ**、詳しい手順は handoff/quality/ に置く。移し替えは道具ごとに「仕様（記録した答えと意図した変更の一覧）→ 計画 → 作業 → 試験」 |
| 9 | CI の安全（GitHub Actions） | 2025-03 に tj-actions/changed-files の版の札が書き換えられ、多くのリポジトリが悪いコードを動かした。版の札ではなく、コミットの番号（SHA 全桁）で固定するのが勧め。リポジトリの設定に「SHA で固定していない部品を止める」がある | **SHA 全桁で固定**し、その設定もオンにする（オーナーと）。権限は読み取りだけ。部品の更新は待ち期間を置いて人が確かめる |

## 2. 第 5 版で変えること

| # | 第 4 版 | 第 5 版 |
|---|---|---|
| 1 | 型は JavaScript ＋ JSDoc（D-045） | **新しい core は .ts（消すだけで JavaScript になる書き方だけ）**。WebView 用の .js は tsc で作ってリポジトリに入れ、CI で .ts と .js が合っているかを確かめる（Android のビルドの手順は変えない）。app.js などの古いファイルは JavaScript のまま。ユニット試験は node --test で .ts をそのまま流す。**D-045 の「ファイルは JavaScript のまま」を変えるので、オーナーの判断が要る** |
| 2 | 文法の水準は今のまま（`?.` などなし） | 調べた事実を添えて、**オーナーに決めてもらう**：(a) 今のまま、(b) 「Chrome 119 で動く」まで上げる（WebView を一度も更新していない古い端末では動かなくなるおそれ）。勧めは (b)。.ts から作る .js は、どちらでも決めた水準に合わせて出す |
| 3 | 日付は特に決めていない | 日付の計算は Clock と日付の部品の後ろに。Temporal は WebView の水準が上がるまで使わない |
| 4 | QNumber は BigInt で | そのまま。外に BigInt を見せず、将来の標準の Decimal に替えられる形 |
| 5 | AGENTS.md に節を足す（rules-proposal、D-043） | **短くする**：AGENTS.md には 6 行ほど（9 項目の記録、チェックリスト、数の読み方、保存の形、試験の判定、移し替えの手順）と handoff/quality/ へのリンク。「しない」には「代わりに」を付ける。D-043 の中身は同じで、書き方を短くするだけ |
| 6 | 関門 | 「1 回の変更は 1 つの道具か 1 つの部品」「仕様（記録した答えと意図した変更の一覧）を先に書く」を足す |
| 7 | CI | 部品を SHA 全桁で固定、リポジトリの「SHA で固定していない部品を止める」設定をオン、権限は読み取りだけ、部品の更新は待ち期間を置いて確かめる |

パイロットから始める進め方、範囲（危ない所から）、日数（28〜43 日）は第 4 版のまま。

## 3. オーナーに決めてもらうこと（2.1.0 の公開の後、パイロットの前）

**決まった（12-14 17:11、D-046）：2 つとも勧めどおり。文法の水準は、上げる前に Play Console の数を確かめる。**

1. 新しい core を TypeScript のファイル（.ts）で書くか（勧め：書く）。
2. 文法の水準を「Chrome 119 で動く」に上げるか（勧め：上げる。古い端末の割合は Play Console の数で確かめてから）。

## 4. 出典

- TC39 Decimal：https://github.com/tc39/proposal-decimal 、2026-07 の TC39 の会議のまとめ（scrapbox.io/petamoriken）
- Math.sumPrecise：https://groups.google.com/a/chromium.org/g/blink-dev/c/u-efLrJfh6g
- TypeScript 7：https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ 、https://github.com/microsoft/typescript-go
- Node.js の type stripping：https://nodejs.org/api/typescript.html
- Android 7 と Chrome 119：https://ghacks.net/2023/11/04/google-chrome-120-wont-run-on-android-7-nougat-devices/ 、Chromium の android_webview/docs/legacy-os-behavior.md
- Temporal：https://developer.chrome.com/release-notes/144
- DORA 2025：https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- AGENTS.md と仕様から作る開発：https://addyosmani.com/blog/good-spec/ 、https://www.augmentcode.com/guides/how-to-build-agents-md
- GitHub Actions の安全：https://docs.github.com/en/actions/reference/security/secure-use 、https://github.blog/changelog/2025-08-15-github-actions-policy-now-supports-blocking-and-sha-pinning-actions/
