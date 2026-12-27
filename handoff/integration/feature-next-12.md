# feature/next-12：学校の関数を各国の名前で、2 か所ある時刻の名前（QCalc実装、2026-12-27）

- 頼み：QUEUE-231.md の 12・13（次の版。2.3.1 には入れない）。基点：feature/next-17（4c811850）。fix/own-names-231（f154d276）を合わせた。
- 12 の `sen`・`tg`・`cotg`・`arcsen`・`arctg` と、13 の `now to JST` は、2.3.1 にもう入っていた。そこで、同じ種類の残りを直した。

## 変わった事

| 打った物 | 前 | 今 |
|---|---|---|
| mcd・mdc・pgcd・ggT・FPB (12, 8) | 「関数ではありません」 | 4 |
| mcm・mmc・ppcm・kgV・KPK (4, 6) | 同じ | 12 |
| raíz・raiz・racine・radice・Wurzel・akar (9) | 同じ | 3 |
| máx(3, 4)・mín(3, 4) | 同じ | 4・3 |
| choose(5, 2) | 「関数ではありません」（5 choose 2 は 10） | 10 |
| now to CST（IST・BST・PST・MST・AST も） | 知らない名前 | 「2 つの読み方があります。utc-6 か utc+8 と入れてください」 |

## 決めた事・理由・別の案（D-203）

| 決めた事 | 理由 | 別の案 |
|---|---|---|
| 値が 2 つ以上ある時だけ読む。`mcm(5)`・`5 mcm` は今までどおり単位 | mcm は電線の太さの単位でもある | いつも最小公倍数 |
| `raíz(8, 3)` は断る | 国によって順番がちがい、3 乗根か 8 乗根か分からない | root(8, 3) と読む |
| 自分で決めた変数・関数の名前が先 | 前から使っている人の答えを変えない | — |
| CST などは、国から決めずに、打ち方を 2 つ知らせる | 同じ端末で旅行先の時刻も見る。違うと何時間もずれる | 端末の国で選ぶ |

## 試験

- known.test.ts KN31・KN32、tests/ui/test-schoolnames.js（en・es・fr・de、17 項目。前の先端では不合格）。
- npm test 665、型・部品・写し・ratchet・正規表現は合格。accepted 12,518 のうち、変わりは 2 つ（COMMA ggT(12; 8) と kgV(4; 6) が、断る → 正しい値）。読んで確かめて、受け入れた。
- words-known・function-names・names-put・decided・still-read・defs-texts は合格。
- 未実施：全体試験、実機。説明書には書いていない（関数の一覧の文を 10 言語で足す時に一緒に）。
