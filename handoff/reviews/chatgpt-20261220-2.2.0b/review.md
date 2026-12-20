読んだコミット　[**4fde20c520c6536f412b2ba2a562a0b018b0b08b**](https://github.com/HiroshiTsu/qcalc/tree/4fde20c520c6536f412b2ba2a562a0b018b0b08b)　｜　integration/2.2.0　｜　2026年12月20日 12:19（日本時間）

# QCalc 2.2.0　入力欄・履歴・履歴の表計算の独立レビュー

**判定は「直してから出す」です。** 履歴を使うと、式の文字が同じでも別の数を使う場合があります。とくに、全消去後の Ctrl+Z、編集時のプレビュー、CSV 復元、再計算中の行削除で確認しました。修正時期の判断はオーナーに委ねます。対象ブランチ、製品コード、生成物、進行中の全体試験には変更を加えていません。

| 重要度 | 件数 | 該当番号 | 判定の目安 |
|---|---:|---|---|
| CRITICAL | 0 | — | 通常の短い操作でアプリ全体が回復不能になる等 |
| HIGH | 10 | QRF-52〜61 | 気付かない参照先の変更、誤差の消失、データの不整合、保存値による起動障害 |
| MEDIUM | 14 | QRF-62〜75 | 特定操作・形式での入力や値の変化、保存漏れ、処理の中断 |
| LOW | 3 | QRF-76〜78 | 検索・表示・文字の大きさ |
| 合計 | **27** | **QRF-52〜78** | 同じ原因を複数の方法で再現した場合はまとめて集計 |

## 先に判断したいこと

1. **どの行を使ったかを保持する。** QRF-52〜56 では、表示中の行番号や答えが残っていても、取り消し、再編集、再読み込み後に参照先が変わります。利用者が正しい値と見分けにくい箇所です。
2. **同じ値は同じ精度で計算する。** QRF-57・58 では、編集前の情報や合計方法の違いで誤差が消えます。選択欄と「合計を式で入力欄に入れる」を同じ行で比較する試験が有効です。
3. **途中の状態を正しく扱う。** QRF-59〜61 では、空欄、確認待ち、壊れたメタデータが、別の列との組み合わせや永続化された不整合を生みます。

## 読み方と検証範囲

A は入力欄、B は履歴、C は履歴の表計算です。行番号はすべて修正前の対象コミットに固定しました。各項目の「確認」は実行した処理の観察結果です。「試験案」には未実行の端末試験も含めました。

| 実行したもの | 対象コミット | 差分案をメモリ上で読み込んだ場合 |
|---|---:|---:|
| コアの既存試験 7 ファイル | 92 件合格、0 件失敗 | コアの変更なし |
| 問題を再現する試験 | 33 件が期待条件を満たさず | 33 件合格 |
| 正常な動きを守る対照試験 | 13 件合格 | 13 件合格 |
| 差分の適用可能性と空白検査 | git apply --check --whitespace=error-all が成功 | 適用していない |

Node.js v24.24.0 で page/app の部品を名前順に連結し、core/src の TypeScript と既存の tests/lib/page-vm.cjs を読みました。レビューと差分に関係する 28 ファイルは GitHub の対象コミットの内容と照合しました。式の展開、入力、履歴、CSV、参照の付け替えとページ側の計算要求を調べました。画面は模擬 DOM を使い、計算応答、遅延、失敗、ダイアログの選択は試験で与えました。たとえば 102 と 4 は送信された式から分かる算術上の差です。Android の画面で両方の数字を観測したという意味ではありません。

対照試験には keep_eq の再度の ＝、全消去の取り消しと新しい行の採番、1 行削除の取り消しと ★・メモ、ans2〜ans5、★ をまたぐ範囲、K-A、K-B とまとめて取り消す操作、通貨と単位、20 桁の文字列、64 ビット整数、ギリシャ文字・全角、教科書の分数変換、20 万桁の文字列と fitHistory、旧 CSV と小数コンマの CSV、定数の長いべき乗を含めました。

## 判定に使った記録

- [AGENTS.md](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/AGENTS.md)、[CLAUDE.md](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/CLAUDE.md)、[部品の決まり](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/README.md)、[日本語説明書](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/manual/src/ja.txt#L197) の basics・履歴とメモリ・keys。
- 対象コミットの決定記録は D-051 まででした。[D-054〜068](https://github.com/HiroshiTsu/qcalc/blob/e5c0bfcc0371882a11aa64bbc9ebd8d40b1355a7/handoff/plan/decisions.md#L60) は integration/2.0.1-codex の e5c0bfcc、[QRF-31〜51](https://github.com/HiroshiTsu/qcalc/blob/f95d456c6ff455bcf8871ca5e37787e62e6b786c/handoff/reviews/chatgpt-20261220-2.2.0/review.md) は review/chatgpt-220 の f95d456c で読みました。
- [履歴表の既存レビュー](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/handoff/reviews/coordinator-20261220-histtable/review.md)、[HT-1〜6](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/handoff/integration/fix-hist-table-220.md)、[K-A・K-B・L-1](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/handoff/integration/feature-hist-table-k.md) を照合しました。既存の修正自体は再掲していません。対象コミットに問題があるかを調べたため、全件が 2.2.0 で入り込んだとは限りません。
- 依頼末尾が「小さいギリシャ文字は、π」で途切れていたため、D-058・061・067 と実装の試験を基準にしました。小文字の原則と定義済みの名前・関数の例外、nCr の区切り制限、全消去時の番号リセット、近似参照の ±、変数が残る際の通知は意図した動作として扱いました。

## HIGH　10件

### QRF-52　全消去後の Ctrl+Z で、以前の式が新しい #1 を参照する

**A・B**　[page/app/0090-elements-2.js 41行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0090-elements-2.js#L41)・[56行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0090-elements-2.js#L56)　[page/app/0150-a-line-of-the.js 720行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L720)・[751行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L751)

- **確認**　#1 の答えを 2 とする。「#1+1」を入力し、0.7 秒以上空けて欄を空にする。全消去し、道具から 9 を新しい #1 に残して Ctrl+Z を押すと、欄に「#1+1」が戻り、展開結果は「(9)+1」。元は 2 を指した式が、警告なしに 9 を使う。
- **既存の対策を通る理由**　全消去は入力中の式、AC の取り消し用文字列、フォーム下書きの番号を変更する。キーボードの取り消し・やり直しに使う fieldSteps.past、future、last は対象外。
- **修正案**　全消去とその取り消しで、3 つの編集状態にも同じ番号対応表を適用する。連続タップの記録も破棄する。
- **試験案**　現行欄が空のまま全消去し、新 #1 ができてから Ctrl+Z で「#?+1」に戻ることを確認する。Ctrl+Y と全消去の取り消しでも番号を追う。（差分内の試験開始行 69）

### QRF-53　編集中のプレビューと桁数変更が、現在の ans を使ってしまう

**A・B**　[page/app/0090-elements-2.js 293行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0090-elements-2.js#L293)・[325行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0090-elements-2.js#L325)　[page/app/0150-a-line-of-the.js 301行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L301)・[332行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L332)　[page/app/0500-lists.js 45行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0500-lists.js#L45)　[page/app/0080-elements-1.js 931行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L931)

- **確認**　#1 は 2、#2 は「ans+1」で 3、#3 は 100。#2 を「ans+2」に直すと、プレビュー送信式は「ans+2」、確定は「(2)+2」。現在の ans が 100 なら計算上は 102 と 4。さらに #1 を削除し #2 を「桁数を変えて計算し直す」と、元の「ans+1」をそのまま送る。
- **既存の対策を通る理由**　確定時は ansAt を使って置換し、削除も調べる。プレビューは #n だけを展開する。桁数変更では、置換できなかった ans を withAns が残す。
- **修正案**　編集行を基準にした参照解決を共有し、見つからない行は送信前に止める。プログラマー表示用の十進再計算にも同じ角度と参照を渡す。
- **試験案**　送信式が両方とも「(2)+2」になり、削除後の桁数変更は送信ゼロになること。ans2～ans5、別の行で同じ文字列を編集中の応答も確認する。（差分内の試験開始行 75、80）

### QRF-54　CSV で削除済みの ans が別の行に結び付き、角度設定も変わる

**B**　[page/app/0550-export.js 26行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L26)・[208行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L208)・[244行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L244)・[298行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L298)・[329行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L329)　[page/app/0070-history.js 95行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0070-history.js#L95)　[page/app/0150-a-line-of-the.js 58行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L58)

- **確認**　#1 は 2、#2 は 100、#3 は「ans+1」で 101。#2 を消すと #3 は参照切れ。書き出し検査は成功するが、空の履歴へ読み込むと元 #3 は #2 になり、再計算式は「(2)+1」。別の例で、度で計算した sin(30) の答え 0.5 をラジアン設定で取り込むと行の angle が rad になる。読み込んだ直後の表示値は変わらない。
- **既存の対策を通る理由**　CSV に ansAt と角度がなく、復元時に ansAt を消去する。ansOf は直前の計算行に戻り、angle は現在設定で埋まる。書き出し前後の比較キーにも両項目がない。
- **修正案**　末尾に版付きの文脈列を追加する。ansAt の最大 5 枠を検査し、存在する番号だけ付け替え、欠落は 0 とする。角度と丸めの区別も保存し、重複判定と往復検査に含める。列のない旧形式は従来どおり読む。
- **試験案**　削除後に空の履歴と既存 #7 の後ろへ取り込み、ans は参照切れ、ans2 は元 #1 の値、度は deg と確認する。小数コンマ、同じ CSV の再追加、旧形式の #? も確認する。（差分内の試験開始行 84、91）

### QRF-55　長い答えの #n が、後から変えた変数を再び読む

**B**　[page/app/0120-giac-3.js 280行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L280)・[570行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L570)・[602行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L602)・[629行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L629)・[633行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L633)

- **確認**　v が 2 のときの「v^100000」を長い答えの行にし、同じ答えを返す再計算で照合を通す。次回の #1 は再照合なしで「(v^100000)」に展開される。この間に v を 3 にすると、参照式は 3 の 100000 乗を求める式になる。30,103 桁の整数と短い表示の両方で、変数名が残ることを確認した。
- **既存の対策を通る理由**　bigExact が記憶するのは計算元の式。bigGet は行の result だけを照合する。乱数・日時の除外は定義の変更を検出しない。
- **修正案**　検証できた整数はその文字列を保持する。式をそのまま再利用できるのは、2^100000 のように外部状態を読まない演算に限定する。証明できないものは既存の誤差付き参照か使用不可に戻す。
- **試験案**　再度 #1 を展開して v が残らないことを確認する。定数式「2^100000」はそのまま使えること。ネイティブ側では v の変更前後に #1 mod 7 を比較する。（差分内の試験開始行 95、312）

### QRF-56　上の行を削除すると、再計算に失敗した行の古い値で次の行が進む

**B**　[page/app/0150-a-line-of-the.js 494行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L494)・[502行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L502)・[513行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L513)・[525行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L525)

- **確認**　#1 は無関係な 9、#2 は 2、#3 は「1/#2」で 0.5、#4 は「ans+1」で 1.5。#2 を 0 に変更し全行を再計算する。#3 の応答待ちに #1 を削除し、#3 にエラーを返すと、#4 へ「(0.5)+1」を送る。#4 に失敗の注意は付かない。
- **既存の対策を通る理由**　HT-5 は処理する行をオブジェクトで保持する。失敗の伝播判定だけが、待つ前の配列位置を保存し、削除後の位置と照合する。
- **修正案**　失敗集合にも行オブジェクトを入れる。待機後は対象行が残っているか、どの位置にあるかを調べ直し、原因の行番号を引き継ぐ。
- **試験案**　上記の応答順で計算要求が #3 の 1 回にとどまり、#4 に #3 起因の notAgain が付くこと。成功・中止・まとめて取り消す操作も試す。（差分内の試験開始行 101）

### QRF-57　道具から残した行を編集すると、元の丸め情報が新しい答えに効く

**B**　[page/app/0510-result-actions.js 72行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0510-result-actions.js#L72)・[89行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0510-result-actions.js#L89)　[page/app/0150-a-line-of-the.js 321行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L321)・[323行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L323)　[page/app/0120-giac-3.js 584行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L584)

- **確認**　道具から残した「1/3 → 0.33」の行に shownRound がある状態で、通常の式に編集し、近似小数 1.414 を保存する。#1 に展開すると「(1.414)」。同じ小数の通常行は「(1.414±5E-4)」となる。新しい応答の input も小数である場合の再現。
- **既存の対策を通る理由**　putEntry が入れ替える項目に shownRound がない。refApprox は丸め前の値があるとみなして誤差を付けない。元の丸め方向や回帰式の情報も残る。
- **修正案**　shownRound、shownHow、round、formula を編集と取り消しの対象に加え、以前の計算のキャッシュを破棄する。★、メモ、noans は維持する。
- **試験案**　編集後は ± が付き、取り消すと元の丸め情報に戻ること。CSV 経由でも近似と表示だけの丸めを区別する。（差分内の試験開始行 115）

### QRF-58　選択欄の合計と平均が #n の式で使う誤差を捨てる

**C**　[page/app/0400-history-search-selection.js 126行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L126)・[135行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L135)・[146行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L146)・[206行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L206)　[page/app/0120-giac-3.js 383行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L383)

- **確認**　近似 1.414 と正確な −1.4141 を選ぶ。選択欄の送信式は「(1.414) + (-1.4141)」。同じ行を合計式にすると「(1.414±5E-4) + (-1.4141)」。差の大きさ 0.0001 は元の誤差 0.0005 より小さい。誤差付きの応答を与えても選択欄は平均の要求まで進む。
- **既存の対策を通る理由**　選択欄は insertText をつないで直接計算し、refApprox と settleUnc を通らない。通貨・単位の判定は誤差を扱わない。
- **修正案**　合計・平均とも、近似小数の誤差を #n と同じ規則で付ける。確かな桁を失った応答では理由を表示し、合計で止まったら平均を送らない。
- **試験案**　両経路の送信式を比較する。「−0.0001±0.0005」なら 1 回で止まること。正確な分数、単位、通貨、0±幅の扱いも確認する。（差分内の試験開始行 120、124）

### QRF-59　貼り付けた表の空欄で列がずれ、別のデータが組になる

**A・C**　[page/app/0110-giac-2.js 1107行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1107)・[1135行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1135)・[1138行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1138)・[1143行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1143)

- **確認**　表の 1 行目を「1、空欄、3」、2 行目を「4、5、6」としてタブ区切りで貼る。統計に渡る組は (1,3) と (4,5)。行列に渡る式は「[1, 3, 0; 4, 5, 6]」。3 が第 3 列から第 2 列へ移る。
- **既存の対策を通る理由**　行ごとに空欄・文字セルを取り除いてから先頭 2 個を取り、行列は足りない個数を末尾で 0 埋めする。
- **修正案**　数値列は表全体で決める。統計は同じ列のペアだけを使い、片方が欠けたら除外を知らせる。行列は元の位置に空欄を残し、従来の 0 補完をその位置に適用する案。
- **試験案**　上の例なら統計は (4,5) だけ、行列は「[1, 0, 3; 4, 5, 6]」。列見出し、行ラベル、実際のゼロ、数値のない列も比較する。（差分内の試験開始行 129）

### QRF-60　再計算を選ぶ前に、新しい親行と古い子行を保存する

**B**　[page/app/0150-a-line-of-the.js 443行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L443)・[448行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L448)・[459行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L459)・[466行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L466)・[482行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L482)

- **確認**　#1 が 2、#2 が「#1+1」で 3。#1 を 4 に直し、下の行を再計算するかの質問を表示したまま保存内容を読む。#1 は既に 4、#2 は 3 で古い値の注意もない。この状態で処理が終了すると、再開時に 4 と 3 が残り得る。
- **既存の対策を通る理由**　saveHistoryNow が質問より先に走る。キャンセルによる復旧や古い値の印は、回答後にしか動かない。
- **修正案**　依存行を先に調べて選択を待つ。確定後は親行と、未計算の印を付けた子行をまとめて保存する。成功した行だけ印を消す。
- **試験案**　質問中の保存値は 2 と 3、キャンセル後の編集欄は 4。全行再計算中の中断、完了、中止・取り消しの各時点で保存値と印を確認する。（差分内の試験開始行 134）

### QRF-61　壊れた最終番号は起動処理を止め、壊れた行の付属情報は履歴描画を止める

**B**　[page/app/0070-history.js 45行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0070-history.js#L45)・[62行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0070-history.js#L62)　[page/app/0570-back-pause.js 254行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0570-back-pause.js#L254)・[261行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0570-back-pause.js#L261)　[page/app/0120-giac-3.js 827行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L827)・[841行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L841)・[848行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L848)　[page/app/0580-boot.js 251行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0580-boot.js#L251)

- **確認**　保存済みの qalc.histno が {"toString":0} だと、ページ初期化で TypeError。別のケースで msgs が [null]、fs が同じ不正オブジェクト、または ans の行の ansAt が不正オブジェクトを含むと、バックアップの行検査を通って historyItem が例外になる。
- **既存の対策を通る理由**　QRF-39 で直った各行の n とは別の項目。最終番号は型を見る前に数へ変換し、メッセージは配列の中身を調べない。boot の段階別の例外処理は履歴描画の失敗を隔離するが、最終番号は boot より前に読む。
- **修正案**　最終番号は許された型だけ数に変換する。起動とバックアップで同じ追加検査を使い、壊れた注意・倍率を外し、壊れた ans の枠は位置を保って参照切れとする。
- **試験案**　4 種のデータで初期化と行描画を試し、正常な式・答え・★・メモを維持する。端末でのプロセス起動試験は別途必要。（差分内の試験開始行 141、145）

## MEDIUM　14件

### QRF-62　選択範囲を答えで置き換えた後、別の答えをタップすると元の数字が復活する

**A・B**　[page/app/0120-giac-3.js 680行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L680)・[683行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L683)・[694行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L694)

- **確認**　「12 + 3」の 12 を選び、答え 5、続けて答え 7 をタップ。「5 + 3」の次が「7×12 + 3」になる。期待は「7 + 3」。
- **既存の対策を通る理由**　連続タップ時に挿入前の文字列を戻すが、選択範囲の先頭だけを保存する。戻った 12 の直前に乗算を補う。
- **修正案**　先頭と末尾を一緒に保存し、2 回目も同じ範囲を置き換える。
- **試験案**　値のタップと番号のタップで確認する。選択なし、式の途中、全選択も試す。（差分内の試験開始行 153）

### QRF-63　行の計算を待つ間に打った新しい入力が消える

**A**　[page/app/0100-giac-1.js 1036行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1036)・[1073行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1073)・[1114行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1114)　[page/app/0150-a-line-of-the.js 445行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L445)

- **確認**　2 の行を 4 に編集して確定し、応答を待つ間に欄を 99 に変更する。4 の応答を返すと欄は空になり、99 は残らない。
- **既存の対策を通る理由**　編集先は計算開始時に決まる。通常の新規計算には応答時の入力一致判定があるが、編集側は無条件に applyHistEdit を呼ぶ。
- **修正案**　応答時に行の同一性・存在・入力を再確認する。差分案は入力が進んだら古い編集結果を採用せず、元の履歴と最新の入力を保つ。
- **試験案**　応答を遅らせて文字を追加し、最後に打った 99 が残ること。同じ式で別行へ移った場合、対象行削除、定義を含む場合も端末で試す。（差分内の試験開始行 160）

### QRF-64　引用符の中の #n と ans が書き換わる

**A・B**　[page/app/0120-giac-3.js 249行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L249)・[255行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L255)　[page/app/0150-a-line-of-the.js 294行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L294)・[313行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L313)・[751行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L751)　[page/app/0550-export.js 242行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L242)

- **確認**　#1 が 23 のとき、次の行で「"ans" + "#1" + #1」を再計算用に展開すると「"(23)" + "(23)" + (23)」となる。「"#99"」だけでも未発行番号エラーになる。
- **既存の対策を通る理由**　記号変換が引用部を保護していても、履歴の参照走査・置換が文字列全体にかかる。キーボードの自動置換を直した QRF-50 とは別の経路。
- **修正案**　閉じた一重・二重引用符に囲まれた箇所を外し、参照の検出、置換、削除表示、取り消し、CSV の付け替えで同じ規則を使う。
- **試験案**　引用内を保ち最後の #1 だけが (23) になること。引用内の 10 桁番号、シングルクォート、CSV、計算メモにも適用する。（差分内の試験開始行 166）

### QRF-65　RPN の取り消し後、履歴行を消すとスタックが古い値に戻る

**A・B**　[page/app/0080-elements-1.js 730行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L730)・[761行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L761)・[857行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L857)・[868行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L868)

- **確認**　#1 の 2 をスタックに積み、ドロップする。#1 を 7 に編集して RPN の ↶ を押すと表示は 7。#1 を削除すると表示も演算に使う値も 2 に戻る。
- **既存の対策を通る理由**　rpnFill は現スタックを更新する。ドロップ前の取り消し用記録は 2 のまま。行が存在する間だけ表示も演算も履歴の値を優先する。
- **修正案**　↶ でスタックを復元する際、番号と時刻が一致する行から予備の値・正確な式・近似の情報を作り直す。
- **試験案**　復元直後と行削除後で表示と rpnArg がともに 7 であること。番号の付け直しと起動し直しも確認する。（差分内の試験開始行 171）

### QRF-66　既存の式の中へ貼った合計の一部だけが乗算される

**A**　[page/app/0110-giac-2.js 1128行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1128)・[1130行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1130)　[page/app/0400-history-search-selection.js 208行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L208)

- **確認**　「2×」の末尾で 3 と 4 の 2 行を貼り「＋でつないで合計」を選択すると「2×3 + 4」になる。算術上は 10。2 と合計 7 の積なら 14。
- **既存の対策を通る理由**　貼り付けは和をそのまま挿入する。K-A の選択合計は同じ場面で和をかっこでまとめる。
- **修正案**　選択範囲の外に式が残る場合、合計全体をかっこで囲む。
- **試験案**　「2×(3 + 4)」と、空欄・全選択時の「3 + 4」を確認する。割り算と負値も試す。（差分内の試験開始行 176）

### QRF-67　行内の入力箱では複数セルの貼り付けが空白区切りに変わる

**A**　[page/app/0080-elements-1.js 1375行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L1375)　[page/app/0150-a-line-of-the.js 197行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L197)・[202行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L202)

- **確認**　編集中の行内に 12 と 345 の 2 行を貼ると「12 345」が入る。下の欄では 2 個の値として使い方を選べる。
- **既存の対策を通る理由**　行内は改行とタブを空白にして insert に渡す。そこでセルの境目が失われる。
- **修正案**　選択範囲を同期した後、下の欄と同じ pastedValues と pasteChoice に渡す。編集中の履歴一括追加は引き続き隠す。
- **試験案**　両方の欄で合計を選ぶと「12 + 345」になること。タブ、キャンセル、単一式も確認する。（差分内の試験開始行 180）

### QRF-68　履歴への一括貼り付けで全角数字を飛ばし、集合式を別の経路で処理する

**A**　[page/app/0110-giac-2.js 1085行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1085)・[1173行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1173)・[1190行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1190)　[page/app/0100-giac-1.js 1002行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1002)　[page/app/0480-tools-1.js 423行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0480-tools-1.js#L423)

- **確認**　全角の「１２」「３４」は 2 個の値と認識されるが、履歴用の pastedExpr はどちらも null。別の例で「1 ∈ {1,2}」「2 ∈ {1,2}」は、通常の ＝ で選ばれる sets を通らず、両方とも通常の calc へ渡る。
- **既存の対策を通る理由**　履歴用の抽出だけ数字の判定が全角変換より先。commit に式を指定した場合は集合・論理の振り分けが働かない。
- **修正案**　全角をそろえてから式を抽出する。履歴追加でも itKindOf を使い、道具の行として保存しつつ元の入力欄を維持する。
- **試験案**　上記の数字が 12 と 34 になり、集合 2 行が calc に送られないこと。実際の集合と論理の答えは通常の ＝ と端末で照合する。（差分内の試験開始行 186、189）

### QRF-69　300 行すべてを固定すると、新しい行を捨てても成功を知らせる

**B**　[page/app/0070-history.js 141行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0070-history.js#L141)　[page/app/0120-giac-3.js 1184行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L1184)　[page/app/0510-result-actions.js 89行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0510-result-actions.js#L89)・[94行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0510-result-actions.js#L94)　[page/app/0100-giac-1.js 1176行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1176)・[1180行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1180)

- **確認**　★ 300 行の履歴で、道具から 3 を残す。「履歴に残しました」と出るが、件数は 300 のまま、末尾も元の #300。3 の行はない。
- **既存の対策を通る理由**　trimHistory が最初の未固定行を捨てる。この場合は新しい行自身。追加側は採用結果を確認しない。
- **修正案**　全行固定なら保存処理の前に上限と固定解除を案内する。差分案は履歴に入らない通常計算も開始前に止め、エンジンの ans だけが進む状況を避ける。
- **試験案**　299 固定＋1 未固定、300 固定、固定解除後で確認する。Pro 失効時の解除導線は方針決定と実機確認が必要。（差分内の試験開始行 194）

### QRF-70　最終番号が 999999999 のとき、消した番号が復活し CSV では 10 桁になる

**B**　[core/src/history.ts 90行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/core/src/history.ts#L90)　[page/app/0070-history.js 66行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0070-history.js#L66)　[page/app/0120-giac-3.js 252行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L252)　[page/app/0550-export.js 238行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L238)　[page/app/0150-a-line-of-the.js 726行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0150-a-line-of-the.js#L726)

- **確認**　保存・復元で有効な #999999999 の行を「#1+1」とし、#1 は既に消えている状態にする。新たに 9 を残すと #1 が再発行され、参照切れが (9) に変わる。さらに CSV で 1 行追加すると #1000000000 が付く。
- **既存の対策を通る理由**　nextNumber の上限時の代替処理は現存番号だけを見る。CSV と全消去取り消しは別の加算処理を使う。式側は 10 桁を拒否する。
- **修正案**　上限を超える一括操作は採番前に止める。空き番号の再利用を避け、明示的な全消去だけで #1 に戻す。既存の上限時の代替規則を変更する提案。
- **試験案**　上限直前・上限・CSV 追加・全消去後の取り消しを確認する。この例は復元した番号で再現した。（差分内の試験開始行 198）

### QRF-71　⌫ が未入力の第 1 引数と一緒に入力済みの後続引数まで消す

**A**　[page/app/0080-elements-1.js 1244行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L1244)・[1245行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L1245)・[1246行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L1246)

- **確認**　自然表示をオフにし「1+comb(, 123)」の開きかっこ直後で ⌫ を押すと「1+」だけが残る。123 も消える。
- **既存の対策を通る理由**　空テンプレートをまとめて消す正規表現が、区切りの後ろの文字列を何でも許す。
- **修正案**　まとめて消せる箇所を空白、区切り、未入力の箱だけに絞る。入力済みなら通常の 1 文字削除にする。
- **試験案**　123 が残ること。「1+comb(, )」なら「1+」まで消えること。小数コンマの言語の区切りも試す。（差分内の試験開始行 203）

### QRF-72　表でコピーすると「× 100」が指数ゼロに変わる

**C**　[page/app/0400-history-search-selection.js 254行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L254)・[265行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L265)・[287行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L287)・[294行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L294)

- **確認**　答え欄に「1.5 × 100 m」を持つ行を tableAnswer に渡すと「1.5E+0 m」。1 列と 2 列がこの関数を共用する。表示文字列を保持する行を使った変換試験。
- **既存の対策を通る理由**　「× 10」の後の ^ が省略可能で、普通の数字も指数として受けるため、100 の最後の 0 を指数と読む。
- **修正案**　通常の桁は ^ がある時だけ指数にする。上付き数字は引き続き指数として扱う。
- **試験案**　100 と 1000 の乗算は保持する。「1.5 × 10^3」「1.5 × 10³」はどちらも「1.5E+3」とする。（差分内の試験開始行 207）

### QRF-73　参照切れの #? を計算メモへ式のまま送る

**C**　[page/app/0400-history-search-selection.js 222行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L222)・[225行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L225)　[page/app/0550-export.js 242行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0550-export.js#L242)

- **確認**　元の参照先がない CSV から、式「#?+1」、保存済みの答え 7 の行を取り込む。計算メモへ送る配列は「#?+1」で、7 が使われない。
- **既存の対策を通る理由**　参照を含む式は答えを送る規則だが、メモ転送専用の照合は # の後に数字を要求する。
- **修正案**　履歴と同じ lineRefs と ansUses を使う。参照切れでも保存した答えを挿入できるなら使い、渡せない行があれば除外を知らせる。
- **試験案**　メモに渡す配列が「7」になること。通常の #n、ans2、引用符付きの文字、長くて送れない行を混ぜて試す。（差分内の試験開始行 211）

### QRF-74　短い値を大量に貼ると、選択肢を出す前に例外になる

**A**　[page/app/0110-giac-2.js 1078行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1078)・[1108行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1108)・[1111行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1111)・[1115行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0110-giac-2.js#L1115)

- **確認**　「1」と改行を 13 万回並べて pastedValues に渡すと、Node 24 では pastedDecimals で RangeError が発生する。1 行は 1 桁。
- **既存の対策を通る理由**　配列の行を関数の位置引数に展開している。行列や統計の件数制限に到達する前に実行環境の引数上限に達する。
- **修正案**　flat と行ごとの集計で処理する。件数と列の最大値を得るための引数展開をなくす。
- **試験案**　同じ入力で n が 130000 になること。これは引数上限の試験であり、Android の処理時間・貼り付け上限は未測定。（差分内の試験開始行 214）

### QRF-75　RPN で履歴から離れた E+ 表記の近似値が誤差を失う

**A・B**　[page/app/0080-elements-1.js 761行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L761)・[772行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0080-elements-1.js#L772)　[page/app/0120-giac-3.js 351行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L351)・[369行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L369)　[page/app/0100-giac-1.js 1052行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L1052)

- **確認**　履歴行がもうないスタック要素の v と x を「1.23E+4」、近似フラグを真とする。rpnArg は誤差の対象として返すが、applyUnc の結果は「1.23E+4」のまま。E-4 には ± が付く。
- **既存の対策を通る理由**　小数の検査は E+ を許す。一方、元の式から該当する小数を探す処理は点だけをエスケープするため、+ が正規表現の繰り返しになる。
- **修正案**　受け付けた小数全体を既存の escRe でエスケープして照合する。
- **試験案**　「(1.23E+4±5E1)」となること。E4、E-4、負の仮数、より長い数の部分一致も確認する。保存済みスタックを想定した入力で、自然発生頻度は未測定。（差分内の試験開始行 264）

## LOW　3件

### QRF-76　道具の行に表示される入力が検索と表の式列から抜ける

**B・C**　[page/app/0120-giac-3.js 824行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L824)　[page/app/0400-history-search-selection.js 40行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L40)・[271行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L271)・[294行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0400-history-search-selection.js#L294)　[page/app/0480-tools-1.js 411行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0480-tools-1.js#L411)

- **確認**　集合の行で tin が「1 ∈ {1,2}」、答えが true の場合、1 で検索しても非表示。表で 2 列をコピーすると、先頭はタブで式列が空。
- **既存の対策を通る理由**　道具の行には expr として空文字を保存し、表示時には tin を使う。検索と表のコピーは expr しか読まない。
- **修正案**　道具の行だけ tin を使い、改行・タブ整形と表計算ソフト用の文字処理を通す。
- **試験案**　入力だけに含まれる語で検索し、2 列の先頭に入力、末尾に答えがあること。通常行の検索も維持する。（差分内の試験開始行 217）

### QRF-77　文字の大きさを開いて閉じるだけで、選択行が同じ倍率になる

**C**　[page/app/0120-giac-3.js 1081行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L1081)・[1083行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L1083)・[1093行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L1093)・[1097行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0120-giac-3.js#L1097)

- **確認**　倍率 90% と 110% の 2 行を選択し、「文字の大きさ」を開き、動かさずに閉じる。保存値は 90% と 90%。
- **既存の対策を通る理由**　スライダーの初期表示に全行を書き換える set を使い、閉じる時に保存する。
- **修正案**　初期化は操作部の表示に限定する。実際にスライダーを動かした時とリセット時だけ全行に適用する。
- **試験案**　開閉だけなら [0.9,1.1] のまま。操作した場合は 2 行に反映され、リセットで両方の個別倍率が外れること。（差分内の試験開始行 302）

### QRF-78　プレビューエラー時に前の式の読み方が残る

**A**　[page/app/0100-giac-1.js 876行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L876)・[879行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L879)・[880行](https://github.com/HiroshiTsu/qcalc/blob/4fde20c520c6536f412b2ba2a562a0b018b0b08b/page/app/0100-giac-1.js#L880)

- **確認**　前の応答で読み方「2 × 3」を表示させる。次の入力の応答を ok=false、error=probe とすると、エラー欄は probe に変わるが読み方の textContent は「2 × 3」のまま。
- **既存の対策を通る理由**　空入力と計算待ちの一部は parsedEl を消すが、失敗時の早期 return は答えとメッセージだけを更新する。
- **修正案**　失敗時も parsedEl を空にする。
- **試験案**　前回と違う式の失敗応答を順に与えて、エラーだけが残ることを確認する。自然表示などで非表示になる条件は別途確認する。（差分内の試験開始行 307）


## 差分案の扱い

同梱の QCalc-4fde20c5-proposal.patch は、page/app の 15 部品の提案と tests/refactor/history-review-220.cjs の追加案です。後者だけを取り出すと現行版の再現試験になります。試験の実行位置はリポジトリ直下です。テスト名の先頭の数は QRF 番号、control は対照試験を表します。生成済みの app.js、qalc-core.js は含めていません。変更案の部品の最大行数は 1,496 行です。表示文は既存の翻訳 ID を使っています。

```sh
git apply --check --whitespace=error-all QCalc-4fde20c5-proposal.patch
node --test tests/refactor/history-review-220.cjs
node --test core/test/histtable.test.ts core/test/numbers.test.ts core/test/r1.test.ts core/test/r2.test.ts core/test/r3.test.ts core/test/rounding.test.ts core/test/symbols.test.ts
```

最初のコマンドは適用前の検査です。2 番目のコマンドは試験ファイルを取り出した後に使います。今回の検証はファイル読み込み時に差分案の文字列へ差し替えて実行しました。実装に採用する際は部品からの再生成、既存の品質検査と実機試験が残ります。

### 仕様として選択が必要な点

- **CSV の互換性**　既存の 10 列を保ち、末尾に QCalc 2.2 context 列を追加する案です。旧 CSV には当時の角度・参照先がないため、欠落した情報そのものは回復できません。旧版や列数を固定した外部処理との相互運用は実際のファイルで確認が必要です。
- **貼り付け**　表全体から数値列を決め、統計では欠けたペアを除外し、行列では元の位置を 0 で補う案です。欠損をゼロと区別したい用途では、行列への変換を止めて場所を知らせる選択肢もあります。
- **上限と編集の競合**　全行固定と採番上限では新しい記録を伴う処理を止める案です。編集の応答が遅れた場合は、最新の入力を維持して再確定を待ちます。実機では Pro 失効後の固定解除、限界時の全消去取り消し、定義を含む編集の中止も確認が必要です。
- **長い答え**　外部状態に依存する式の再利用は制限します。元の値を正確に復元できない場合、以前より誤差付き・使用不可になる場面があります。定数の長いべき乗は対照試験に含めました。

## 実装時の確認順

1. 参照の解決と再計算を先に確認します。編集、プレビュー、桁数変更、途中削除、取り消しで、同じ行と同じ誤差が選ばれることを調べます。
2. 次に保存の境目を確認します。確認ダイアログ中と再計算中にアプリを閉じて開き、CSV の追記・置換と JSON 復元を両方試します。
3. 最後に入力と転送を実機で確認します。日本語 IME、教科書入力、RPN、各言語の小数点、表計算ソフトとの往復、20 万桁のネイティブ計算、無料・Pro の境界が対象です。

未読・未実施　生成済み JS、MathLive 本体の圧縮済みコード・フォント、翻訳・辞典データの全件、ネイティブエンジン内部の全面監査、Android 16 実機・AAB・全体試験・ネイティブ 20 万桁計算　｜　**判定　直してから出す**
