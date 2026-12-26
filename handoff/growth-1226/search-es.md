# スペイン語で開かれない理由：検索の調査（12-26、QCalc実装6）

分かった所まで。「未確認」と書いた物は、確かめていない。名前・短い説明・説明の文は QCalc実装2 の担当なので、ここには材料だけを置く。

## 1. メキシコの Google Play で「calculadora científica」を探した並び

12-26 21:37、Web の Play（`hl=es-419`、`gl=MX`、サインインなし）。電話のアプリの中の並びとは違うことがある（未確認）。アルゼンチン・ペルー・スペインは見ていない（この検索のページは、自動の読み取りを断っているので、1 回だけで止めた。見るなら人が開く）。

- **見えた 30 件の中に QCalc はない。** QCalc の名前には「Calculadora científica」が正しく入っているので、名前が足りないのではなく、並びの下にいる。
- 上の 8 件：

| 順 | 名前 | 星 | ダウンロード | 見た目 |
|---|---|---|---|---|
| 1 | HiPER Calculadora Científica | 4.8（約 26 万件） | 1,000 万以上 | 本物の関数電卓の液晶とキー |
| 2 | Calculadora cientifica 991 82 | 4.9（約 57 万件） | 5,000 万以上 | 本物の関数電卓の形 |
| 3 | Calculadora cientifica fx-991 | 4.8（約 9.7 万件） | 500 万以上 | 本物の関数電卓の形。絵の中に「pasos para la solución」 |
| 4 | Calculadora científica Calc300 | 4.8 | 未確認 | 関数電卓とグラフ |
| 5 | Calculadora（Google） | 4.5 | 未確認 | + − × = |
| 6 | ClevCalc - Calculadora | 4.7 | 未確認 | 「Calculadora」の文字 |
| 7 | Scientific Calculator :Calcora | **なし** | 未確認 | |
| 8 | Calculadora Científica Scalar | 4.8 | 未確認 | 動画 |

- 30 件のうち、名前に「científica」があるのは 16 件。2 位と 3 位は、アクセント記号なしの「cientifica」。
- 星のないアプリも 6 件ある（7 位の Calcora など）。**星がないと並びに出ない、とは言えない**。ただし上の 6 件は全部 4.5 以上。
- 並びでは、**一番大きく見えるのはフィーチャーグラフィック（1024×500）**。その下に小さなアイコン、名前、星。上の 4 件の絵は、どれも電卓の形とキーが見える。

## 2. 利用者が使う言葉

| 言葉 | 見た所 |
|---|---|
| calculadora científica | 上のアプリの名前の半分以上。比べる記事の題も同じ |
| paso a paso | fx-991 の説明「Modo paso a paso」と絵。比べる記事（tuapppara.com、2026）の読者の質問「問題を途中の式で説明するアプリはあるか」 |
| ecuaciones、derivadas、integrales、matrices | HiPER、fx-991、991 82 の説明 |
| gráfica / gráficos | 同じ。質問「グラフのアプリはあるか」 |
| estudiantes、ingeniería、universidad、bachillerato | 991 82 の説明、比べる記事の場面 |
| conversión de unidades | 上の 3 件の説明 |
| sin conexión / sin internet | ソフトの一覧の選び方の説明（softonic） |

- 本物の電卓は、カシオの fx-991・fx-82 が強い（メキシコの通販の売れ筋、カシオのメキシコの案内）。**ほかの会社の名前と型番は、QCalc の名前・説明・絵に入れない。**
- 検索の回数、候補に出る言葉（打っている途中の候補）は未確認。

## 3. 開かれない理由の見立て（確かさ）

1. **関数電卓に見えない（たぶん）。** スペイン語のアイコンは虫めがねと 3D のグラフのまま。上のアプリは全部、電卓の形。英国英語も古いアイコンで 4.2 % なので、これだけが理由とは言えない。
2. **いちばん求められる「paso a paso」が、名前・短い説明・最初の絵のどこにもない（確か）。** 2.3.0 には途中式がある：分数、1 次と 2 次の方程式、微分、積分、多項式で「Pasos」のボタンが出ることを、画面で確かめた。連立方程式・極限・行列式では出なかった物がある（極限と行列式は出ない。連立は未確認）。
3. **表示の多くは検索ではなく「おすすめ」かもしれない（未確認）。** 「calculadora científica」の 30 件に入っていないのに、表示は 10 日で 3,757 ある。スペイン語の表示がどの画面から来ているかを、Play Console の「検索」と「探索」の内訳（言語ごと）で見たい。電卓を探していない人に出ているなら、0.8 % は絵だけでは上がらない。
4. QCalc のスペイン語の公開ページには「似たアプリ」が 1 つも出ていなかった（英語のページには 4 つ）。理由は未確認。

## 4. 入れた後に分かった、スペイン語だけの問題（2.3.0 を動かして確かめた）

英語では普通の言い方が読めるのに、スペイン語では読めない。

| 打った式 | 答え |
|---|---|
| `sen(30)`、`tg(45)`、`arcsen(0.5)` | 「sen は関数ではありません」 |
| `raíz(9)` | 「関数ではありません」 |
| `5 pulgadas a cm` | でたらめな単位の答え（≈ 2,171,472… × ln(1 fs·m²)…） |
| `10 kg a lb` | `4.535 923 7 Ma·g²` |
| `100 USD a MXN` | `4.348… a·€²` |
| `15% de 200` | `rem(15, 543.6… d)` |
| 英語の `15% of 200`、`5 inches to cm`、`100 dollars to euros` | 正しく 30、12.7 cm、€87.89 |

- 「Precio: descuento e impuesto」の税率は、メキシコの設定（es-MX）でも、スペインの 21 %・10 %・4 % が出る（メキシコの IVA は 16 %）。
- 方程式の答えが、スペイン語でも `x = 3 or x = 2` と英語の「or」で出る（途中式の中は「o」）。
- ポルトガル語（`sen`、`15% de 200`）、イタリア語（`sen`、`15% di 200`）、フランス語（`15% de 200`）、ドイツ語（`15% von 200`、`5 Zoll in cm`）も同じ。日本語の「200の15%」は読めるが、「5 インチ to cm」は読めない。
- 2.3.1 の D-184 は「知らない言葉は知らせて止まる」なので、でたらめな答えは減るはず（2.3.1 では未確認）。ただし、読めるようにはならない。
- **案（まだ実装しない）**：その言語の関数の名前（sen、tg、arcsen、raíz）、単位の名前（pulgadas、millas…。換算の一覧には、もう訳がある）、「a」「de」を、答えが 1 つに決まる時だけ読む。

## 出どころ

- Google Play：検索の画面（メキシコ、上に書いた条件）、cz.hipercalc・advanced.scientific.calculator.calc991.plus・com.buta.caculator・io.github.hiroshitsu.qcalc の公開ページ（es-419、MX）。
- 比べる記事：https://tuapppara.com/aplicaciones/android/calculadora-cientifica/ 、https://www.softonic.com/descargas/calculadora-cientifica-gratuita-para-android/2
- 売れ筋：https://www.mercadolibre.com.mx/mas-vendidos/MLM1060 、https://www.publimetro.com.mx/plus/2026/08/02/regreso-a-clases-que-calculadora-necesita-cada-estudiante-y-como-elegirla/
- アプリの答え：release/2.3.0（730dbd4f）を試験用のサーバーで動かした。
