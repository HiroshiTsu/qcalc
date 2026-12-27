# fix/words-231（QCalc実装7、2026-12-28）

- 基点：e97ab228（feature/names-231）。担当：QCalc実装7。対象：core/src/localwords.ts、page/app/0090-elements-2.js（知らない語の知らせの 1 行）、試験、記録。
- 依頼：PT-1（um dólar を µm と読む）と同じ型を、10 言語で探して直す。

### WD-1（高、原因の種類：主 P、副 S）毎日の言葉の横の、表に無い短い語を単位や定数と読み、黙って違う値を出す

1. 発生原因：`o dólar em reais` は 5.20 B·BRL（o ＝ バイト）、`e 5 dólares en euros` は €11.95（e ＝ 2.718）、`no 5 dólares en euros` は €0、`10 dólares a hora` は a·$·h、`5 a 10 metros` は 5000 m³（a ＝ アール）、`일달러를 원` は d·₩、`3千5` は 310,005、`二萬五` は 20,005。core/src/localwords.ts の localExpr が、分かる語だけを記号に置き換え、残りの字をそのまま単位・定数として並べていた。
2. 根本原因：「言葉の文の中の、表に無い字」を、記号だけの式の字と同じに扱っていた。数が 2 つ並ぶ時は、字をつないで 1 つの数にしていた。
3. 既存の試験で見つからなかった理由：words-lang.cjs は「前から読めた物が変わらないか」を見る。新しく読めるようになった文の正しさは、表の語だけで見ていて、冠詞や前置詞を足した文が無かった。
4. 暫定対策：なし（下の直しだけ）。
5. 恒久対策：(a) 関数 stray：文の頭・単位の後・「換算」の後・数の後に、表に無い字の語が空白で並び、次が数か言葉の単位なら読まない。片方が漢数字などの、数と数の並びも読まない。中国語の 二萬五・三千五 は 2 通りに取れるので読まない。(b) 空白で区切る言語では、その語の後ろに印（ʼ、U+02BC）を付けて返し、木が「知らない名前」として断る。画面は印を取って「o は単位や名前にありません」と知らせる（ドイツ語は、木が in をインチと読んで別の値を出すので、空を返すだけでは足りなかった）。日・中・韓は木が断る。(c) 下の 7。
6. 横展開：英語（spoken.ts と木）の `a dollar to yen` → a·¥、`a million` → 1 Ma、`no 5 dollars` → 0 は 2.3.0 から同じなので 2.3.2（D-211）。独・仏・伊の同じ型は 2.3.0 からの物だが、同じ関数で一緒に止まる。
7. 再発防止試験：core/test/localwords.test.ts の WD1（止める文 45 前後と、今までどおり読む文）、tests/ui/test-stray231.js（SY01・SY02）。
8. 効果確認：この枝の画面（模擬の PC、実エンジン）で上の文がどれも値を出さない。localwords.test 32、npm test 677、words-lang.cjs（212,144 で違い 0）、words-signs.cjs（違い 0）、test-stray231 3/3、test-wordslang231 7/7、ratchet、typecheck（6.0.3）、check:core が合格。流していない：全体試験、実機。
9. 残存リスク：利用者が自分で決めた名前と、関数の名前（スペイン語の sin ＝「〜なしで」、Si、tan、total）は今までどおり読む。`2 mil 500` 型は SC-1（fix/scales-231）が直す。大文字の 1 字など（5 A dólares）は断る。

## 合流（2026-12-28 00:15）

- fix/scales-231 = 6cb437421（QCalc実装6、SC-1・SC-2・PT-2。中に names-231 = 02f2b612）を合わせた。`o dólar em reais`・`a hora em minutos` は 1 つの物として読み、`三千五`（中国語）は 3500 と読む（どちらも実装6 の決め方。上の WD-1 の説明のうち、この 2 つは「断る」から「読む」に変わった）。
- 合わせて見つけた物：PT-2 で `a hora` が語になったため、`10 dólares a hora` が 10 $·h（正しくは 1 時間あたり）になる。単位のすぐ後の `um・uma・o・a` は語の頭と見ず、断る（localwords.ts の tokens の 2 行）。
- 合流の後に流した試験：localwords.test、npm test 681、words-lang.cjs（212,144 で違い 0）、test-stray231 3/3、test-scales231 34/34、test-wordslang231 7/7、ratchet、typecheck（6.0.3）、check:core・app・map。core は 540,858 バイト。流していない：全体試験、実機、check.yml のほかの段。
