# feature/next-36：アプリの中の文を自然な言い方に（日本語・スペイン語、列の 36 番、QCalc実装2、2026-12-27）

- 基点：feature/next-232 = 48fa7d6c（列の決まりは names-231 の先端だが、同じ行に触る枝が枠に入っているので、枠を基点にした）。**次の版。** 文だけで、文の番号・動き・計算は変えていない。
- 直した文：日本語 138（ほかに「要ります」→「必要です」など、IT・CAD の道具の決まった言い方 24 行）、スペイン語 66。2 回目に道具の文を読み、日本語 23・スペイン語 23 を足した（下の「2 回目」）。説明書の中の同じ名前（設定の 4 つ、知らせの引用）もそろえた。

## 読んだ所と、読んでいない所
| | 日本語 | スペイン語 |
|---|---|---|
| 計算画面・履歴・メモ・グラフ・図形・統計・毎日の道具・公式・学ぶ・設定・Pro・データ・知らせ（page/app） | 1,815（14 字以上）と、短い文 469 | 2,200（23 字以上） |
| 使い方の例と一覧（0160・0170） | 読んだ | 読んだ（2 語以上の 207。直す物なし） |
| IT の道具・CAD・AR・使っている技術（約 3,700） | 読んだ。ただし後半（線形代数から後）は、かなが 7 文字以上の文だけ。短い用語は **まだ** | 読んだ。ただし 5 語以上の文だけ。短い用語は **まだ** |
| 同じ番号で、場所によって文が違う物（重なり 369 か所） | **まだ**（1 つ目の文だけ見た） | **まだ** |

書いた人と読んだ人が同じ。別の人の読み合わせは、まだ。

## 意味が違っていた物（3 つ。害は小さい）
- 日本語「何も変えていません（直している途中に戻しました）」：英語は「まだ編集中」。「変更はありません（行の編集を続けています）」に。
- スペイン語「un resultado exacto, entero」：「整数」と読める。「se muestra completo」（全部の桁）に。
- 日本語「単位ごと計算して」：「単位別に」と読める。「単位をつけたまま計算して」に。

## 直す時に見つけた自分の誤り
同じ番号「Paid in all」は、ローンでは「返す額の合計」、平均取得単価では「取得額の合計」と、2 つの日本語を持つ。初めは両方を「返済額の合計」にしてしまい、お金の道具の試験（money-tools）で見つけた。元の文が一致する所だけを変えるようにして、やり直した。

## 期待値を変えた試験（どれも文だけ。値は同じ）
money-tools（229 件を理由 D-205 で承認。違いが上の 2 つの文の置き換えだけである事を機械で確かめた）、vtable200、trace200、intervalanswer210、arfil210、upgrade221（日本語の 3 つの文を読み替え）。

## 試験（流したものだけ）
npm test 679・不合格 0、ratchet、parts、i18n-ids、説明書の --check、money-tools 10,613 件：合格。画面：vtable200 3・trace200 4・arfil210 6・intervalanswer210 10（Giac あり。直す前の版も 10）・prac200 16、すべて合格（前の 4 つは道具の文を直す前に流した）。更新の試験 upgrade221（2.3.0 から、QUICK、小数点が「.」と「,」）14 合格（1 回目は、私が付けた 10 分の制限で止まったので流し直した）。道具の例 toolexamples221（TE1・TE2、485 の例、en・ja・es）合格。残り 7 言語と TE3〜TE5 は未実施（10 言語の全部は 20 分を超えたので止めた）。設定・計算メモ・統計・グラフを、幅 360 の日本語とスペイン語で開き、はみ出しと切れがない事を機械で見て、日本語の設定は絵でも見た。未実施：全体試験、実機、説明書の PDF の作り直し。

## 日本語

| 前 | 後 | 理由 |
|---|---|---|
| 「{0}」の所に数や式が足りません | 「{0}」の部分に、数か式が足りません | 言葉 |
| 「{0}」の所が読めません。書き方を確かめてください | 「{0}」の部分を読み取れません。書き方を確認してください | 言葉 |
| 描きません：{0}。グラフでは名前を定義したり、何かを変えたりできません。定義は計算の欄でして、ここには関数だけを書いてください | 描画できません：{0}。グラフの欄では、名前の定義や値の変更はできません。定義は計算の入力欄で行い、ここには関数だけを書いてください | 「計算の欄でして」が話し言葉 |
| ENTER：数をスタックに（空欄なら X をもう一度） | ENTER：数をスタックに入れる（空欄なら X をもう一度入れる） | 文が途中で切れていた |
| x・ans・矢印・キーボードの段を出す | x・ans・矢印・キーボードの段を表示 | 画面の事は「表示」 |
| スタックに値が 2 つ必要です：数を入れて ENTER | スタックに値が 2 つ必要です。数を入力して ENTER を押してください | 文が途中で切れていた |
| スタックに値が必要です：数を入れて ENTER | スタックに値が必要です。数を入力して ENTER を押してください | 同じ |
| スタックの値が長すぎて、履歴の行がないので使えません（ドロップで取り除けます） | 履歴から消えた行の値が長すぎるため、スタックから計算に使えません（ドロップで取り除けます） | 「履歴の行がないので」では何の事か分からない |
| ビットのページを出しました（設定 › 詳しい設定） | ビットのページを表示しました（設定 › 詳しい設定） | 画面の事は「表示」 |
| {0} だけでは計算できません。微分する式も書きます。例：d/dx (x^2) | {0} だけでは計算できません。微分する式も入力してください。例：d/dx (x^2) | 頼む形に |
| 「{0}」は単位や名前にありません。つづりを確かめてください。掛け算なら {1} と書きます | 「{0}」という単位や名前は見つかりません。つづりを確認してください。掛け算なら {1} と書きます | 「名前にありません」がねじれている |
| 「{0}」は単位や名前にありません。つづりを確かめてください | 「{0}」という単位や名前は見つかりません。つづりを確認してください | 同じ |
| 「{0}」が値ではありません | 「{0}」は値ではありません | 助詞 |
| #{0} は変える前の設定で計算しました。もう一度 = で今の設定で計算します | #{0} は、変更前の設定で計算しました。もう一度 = を押すと、今の設定で計算します | 「変える前の」 |
| 長すぎて、端末に渡せません | 長すぎるため、端末の機能に渡せません | 理由と結果の順 |
| 端末でできませんでした | この端末では実行できませんでした | 「端末でできませんでした」は主語と動詞がない |
| 中心 x = a のまわりの n 次までの多項式を、できるだけ正確な係数で出します（次数は 20 まで） | 中心 x = a のまわりの n 次までの多項式を、できるだけ正確な係数で求めます（次数は 20 まで） | 「係数で出します」 |
| 入れていません：小数点が {0} では「,」、{1} では「.」です。どちらかにそろえてから入れてください | 入力しませんでした：小数点が {0} では「,」、{1} では「.」です。どちらかにそろえてから入れてください | 「入れていません」は結果に読めない |
| コピーした中に数がありません | コピーした内容に数がありません | 「コピーした中に」 |
| 空欄のある行は入れていません（{0} 行）。同じ行の 2 つの値を組にします | 空欄のある行は除きました（{0} 行）。同じ行の 2 つの値を組にします | 「入れていません」 |
| 入りきらない分は入れていません | 入りきらない分は除きました | 同じ |
| {0} 行は計算できなかったので入れていません（{1} 行目{2}） | 計算できなかった {0} 行は除きました（{1} 行目{2}） | 同じ |
| 式は {0} つまでです（残りは入れていません） | 式は {0} つまでです（残りは除きました） | 同じ |
| 確かな桁が残りませんでした（{0} は近似値で、この計算でその桁が失われました。{0} の ⋯ ›「桁数を変えて計算し直す」で出ることがあります） | 正しいと言える桁が残りませんでした（{0} は近似値なので、この計算で桁が失われました。{0} の ⋯ ›「桁数を変えて計算し直す」で求められることがあります） | 「確かな桁」「出ることがあります」 |
| {0} は {1} 桁で計算した値なので、答えは約 {2} 桁まで正しい | {0} は {1} 桁で計算した値なので、答えが正しいのは約 {2} 桁までです | 文末がそろっていない |
| 正確に計算できませんでした（{0} 桁まで上げても、確かな桁が残りませんでした） | 正確に計算できませんでした（{0} 桁まで上げても、正しいと言える桁が残りませんでした） | 「確かな桁」 |
| 結果をタップで式に挿入、長押しでコピーできます。 | 結果をタップすると式に挿入、長押しするとコピーできます。 | 「結果をタップで」 |
| （「…」の {0} 行は時間がかかるので止めました） | （「…」の {0} 行は、時間がかかるため計算を中止しました） | 「止めました」 |
| この結果について出せるものはありません | この結果について表示できる内容はありません | 「出せるものはありません」 |
| この式の途中式は出せませんでした | この式の途中式は表示できませんでした | 「出せませんでした」 |
| 途中式をエンジンで確かめられなかったので、出していません | エンジンで確認できなかったため、途中式は表示していません | 「出していません」 |
| （確かめられなかった {0} 行は出していません） | （確認できなかった {0} 行は表示していません） | 同じ |
| 直すのをやめる（何も変わりません） | 編集をやめる（何も変わりません） | メニューの「式を編集」と同じ言葉に |
| 式のタップはその行を直します。= で置き換わります。やめる・戻る・AC・Esc でやめられます（履歴は変わりません）。 | 式をタップすると、その行を編集できます。= を押すと置き換わります。やめる・戻る・AC・Esc で編集をやめられます（履歴は変わりません）。 | 「式のタップはその行を直します」がねじれている |
| 履歴の行を直しています。= で、その行を新しい式と答えに置き換えます | 履歴の行を編集しています。= を押すと、その行が新しい式と答えに置き換わります | 同じ |
| #{0} の式（直しています） | #{0} の式（編集中） | 同じ |
| 直すのをやめました（何も変わりません） | 編集をやめました（何も変わりません） | 同じ |
| 「{0}」に入る前の答えがまだありません | 「{0}」に使う前の答えが、まだありません | 「入る前の答え」は「入る前」と読める |
| 何も変えていません（直している途中に戻しました） | 変更はありません（行の編集を続けています） | **意味の直し**：英語は「まだ編集中」。前の文は「戻しました」で違う意味 |
| 止めました（下の 1 行は計算し直していません。答えは古いかもしれません） | 中止しました（下の 1 行は計算し直していないため、答えが古いかもしれません） | 「止めました」 |
| 止めました（下の {0} 行は計算し直していません。答えは古いかもしれません） | 中止しました（下の {0} 行は計算し直していないため、答えが古いかもしれません） | 同じ |
| この行は何かを変える式なので、ここでは計算し直せません | この行は値や定義を変える式なので、ここでは計算し直せません | 「何かを変える式」 |
| 単位ごと計算して、別の単位で表示 | 単位をつけたまま計算して、別の単位で表示 | 「単位ごと計算」は「単位別に計算」と読める |
| 2D グラフの右の丸いボタン「⟳ 3D」で、色の付いた部分を x 軸のまわりに回した立体が 3D ですぐに出て、体積も出ます（QCalc Pro。無料では 2D のグラフに立体の形と体積が出ます）。「← 2D に戻る」で 2D に戻り、y 軸（または x 軸）の線をタップすると、その軸のまわりに回します。y = k・x = k は線をドラッグして動かせます。軸の反対側に薄く映った形が、立体を軸で切った形です。変えたあとのメッセージの「↶ 元に戻す」で戻せます。 | 2D グラフの右の丸いボタン「⟳ 3D」を押すと、色の付いた部分を x 軸のまわりに回した立体が 3D で表示され、体積も分かります（QCalc Pro。無料版では、2D のグラフに立体の形と体積を表示します）。「← 2D に戻る」で 2D に戻り、y 軸（または x 軸）の線をタップすると、その軸のまわりに回します。y = k・x = k は線をドラッグして動かせます。軸の反対側に薄く映った形が、立体を軸で切った形です。変更した後は、メッセージの「↶ 元に戻す」で戻せます。 | 「すぐに出て、体積も出ます」 |
| 「立体にする ▾」→「断面の立体」では、色の付いた部分の上に、x 軸に垂直に正方形 □・正三角形 △・半円 ◠ を立てた立体の体積 V = ∫ A(s(x)) dx を出します（s は底面の幅。ほかの形は「詳しく：ほかの形 ▾」）。 | 「立体にする ▾」→「断面の立体」では、色の付いた部分の上に、x 軸に垂直に正方形 □・正三角形 △・半円 ◠ を立てた立体の体積 V = ∫ A(s(x)) dx を求めます（s は底面の幅。ほかの形は「詳しく：ほかの形 ▾」）。 | 「体積を出します」 |
| 「立体にする」の「方法を線で見せる」では、体積を足し合わせる薄い円板・穴のあいた円板（軸に垂直）か、殻（軸に平行）を n 本の線で描きます。領域が軸の片側にあるときは、パップス・ギュルダンの定理 V = 2π d A（A は面積、d は重心から軸までの距離）も出します。3D で見るときは「角度」のスライダーで 0° から 360° まで回せます（180° で半分に切った形）。▶ でもう一度回ります。 | 「立体にする」の「方法を線で見せる」では、体積を足し合わせる薄い円板・穴のあいた円板（軸に垂直）か、殻（軸に平行）を n 本の線で描きます。領域が軸の片側にあるときは、パップス・ギュルダンの定理 V = 2π d A（A は面積、d は重心から軸までの距離）も表示します。3D で見るときは「角度」のスライダーで 0° から 360° まで回せます（180° で半分に切った形）。▶ でもう一度回ります。 | 「出します」 |
| 3D グラフの「体積・表面積」を開くと、いま描いている曲面の下（曲面が 2 つならその間）の体積と表面積がすぐに出ます。範囲は長方形か円 x² + y² ≤ R² です。2D グラフ（⟳ 3D）や「輪郭から回転体」、「図形」（⟳ 3D）で作った立体では、そこで出した値が出ます。下の「図形の例」では、「図形」のすべての立体を、その値のまま 3D で描けます（「数を変える」で「図形」が開きます）。 | 3D グラフの「体積・表面積」を開くと、いま描いている曲面の下（曲面が 2 つならその間）の体積と表面積が表示されます。範囲は長方形か円 x² + y² ≤ R² です。2D グラフ（⟳ 3D）や「輪郭から回転体」、「図形」（⟳ 3D）で作った立体では、そこで求めた値を表示します。下の「図形の例」では、「図形」のすべての立体を、その値のまま 3D で描けます（「数を変える」で「図形」が開きます）。 | 「そこで出した値が出ます」 |
| 範囲の「囲まれた部分」は、一方の曲面がもう一方より上にある部分（または z = 0 より上の部分）を、交線から自動で見つけます。例：z = x² + y² と z = 4 なら 8π。範囲を式（x² + y² ≤ 4）で示して床に輪郭を描き、部分が複数あれば部分ごとに出します。 | 範囲の「囲まれた部分」は、一方の曲面がもう一方より上にある部分（または z = 0 より上の部分）を、交線から自動で見つけます。例：z = x² + y² と z = 4 なら 8π。範囲を式（x² + y² ≤ 4）で示して床に輪郭を描き、部分が複数あれば部分ごとに求めます。 | 「出します」 |
| 言語（メニューか設定）：「端末の設定に合わせる」にすると、スマホの言語に合わせます（変えたときも）。端末の言語に QCalc がないときは英語になります。一覧から言語を選ぶと、スマホの言語を変えてもその言語のままです。 | 言語（メニューか設定）：「端末の設定に合わせる」にすると、スマホの言語に合わせて変わります。スマホの言語に QCalc が対応していないときは英語になります。一覧から選んだ言語は、スマホの言語を変えても変わりません。 | 「（変えたときも）」が何の事か分からない |
| 道具 →「統計」：値を 1 行に 1 つ入れる（表計算ソフトから貼り付けもできる）と、平均・中央値・標準偏差・四分位数。x と y の 2 列なら、回帰直線・相関係数・決定係数と、点と直線のグラフ。 | 道具 →「統計」：値を 1 行に 1 つ入力すると（表計算ソフトから貼り付けもできます）、平均・中央値・標準偏差・四分位数を表示します。x と y の 2 列なら、回帰直線・相関係数・決定係数と、点と直線のグラフを表示します。 | 文が名詞で切れていた |
| 「道具」の「立体の図形」には円錐台・半球・球欠・楕円体・角柱・パイプもあります。「容器の液量」では、横置き・縦置きの円筒、球形、下向きの円錐のタンクの液面の高さから液量（満杯に対する割合も）を出し、液量（1000 L など）から高さも出します。丸い形の大きさは直径でも入れられ、体積は L・mL・m³・cm³・US gal・ft³ で表示でき、材料（水・コンクリート・鉄など）を選ぶと重さも出ます。 | 「道具」の「立体の図形」には円錐台・半球・球欠・楕円体・角柱・パイプもあります。「容器の液量」では、横置き・縦置きの円筒、球形、下向きの円錐のタンクについて、液面の高さから液量（満杯に対する割合も）、液量（1000 L など）から高さを求められます。丸い形の大きさは直径でも入力できます。体積は L・mL・m³・cm³・US gal・ft³ で表示でき、材料（水・コンクリート・鉄など）を選ぶと重さも分かります。 | 「出し、出します、出ます」が続く |
| 図形の面積・長さ・体積は、メニューの「道具」で求められます。やりたいこと（例：「タンク」「体積」）で探すか、まとまりから道具を選び、大きさを入れると結果がすぐに出ます。結果をタップすると、式を入力欄に入れる・履歴に残す・コピーができます。グラフでは「面積・長さ」で面積に色が付き、両端をドラッグして範囲を変えられます。 | 図形の面積・長さ・体積は、メニューの「道具」で求められます。やりたいこと（例：「タンク」「体積」）で探すか、まとまりから道具を選び、大きさを入力すると、すぐに結果が表示されます。結果をタップすると、式を入力欄に入れる・履歴に残す・コピーができます。グラフでは「面積・長さ」で面積に色が付き、両端をドラッグして範囲を変えられます。 | 「すぐに出ます」 |
| 2D グラフの「面積・長さ」では、切り替えで面積か長さ（2 つの関数の間なら周の長さ）を出し、範囲を変えると計算し直します。「立体にする ▾」では、色の付いた部分を x 軸・y 軸・y = k・x = k のまわりに 1 回転させた立体の体積、曲面の面積、端の面を含む表面積を出します（できるときは厳密な値）。使った式（薄い円板・穴のあいた円板・薄い円筒を重ねる方法）も示し、3D でも見られます。領域が軸の両側にあるときは、重なる部分を 1 回だけ数えます。 | 2D グラフの「面積・長さ」では、切り替えで面積か長さ（2 つの関数の間なら周の長さ）を求め、範囲を変えると計算し直します。「立体にする ▾」では、色の付いた部分を x 軸・y 軸・y = k・x = k のまわりに 1 回転させた立体の体積、曲面の面積、端の面を含む表面積を求めます（できるときは厳密な値）。使った式（薄い円板・穴のあいた円板・薄い円筒を重ねる方法）も示し、3D でも見られます。領域が軸の両側にあるときは、重なる部分を 1 回だけ数えます。 | 「出し、出します」 |
| 「道具」の「測った値から体積」では、断面積の表から平均断面法とシンプソンの公式（使えないときは理由も）、格子の角の高さから点高法（V = ab/4 (Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)）で体積を出します。表は表計算ソフトから貼り付けられ、結果は m³ と L で出ます。 | 「道具」の「測った値から体積」では、断面積の表から平均断面法とシンプソンの公式（使えないときは理由も）、格子の角の高さから点高法（V = ab/4 (Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)）で体積を求めます。表は表計算ソフトから貼り付けられ、結果は m³ と L で表示します。 | 同じ |
| データのその割合（%）が下にある値 | データを小さい順に並べて、下からその割合（%）の位置にある値 | 「その割合が下にある値」がねじれている |
| 動く画像が大きくなりすぎます | 動画（GIF）が大きくなりすぎます | 「動く画像」 |
| 面積：線が自分と交わるので出しません | 面積：曲線が自分自身と交わるため、求められません | 「線が自分と交わるので出しません」 |
| 線が自分と重なるので、内側の領域が決まりません | 曲線が自分自身と重なるため、内側の領域が決まりません | 同じ |
| {0}は値が出ません。式と範囲を確認してください | {0}は値を計算できません。式と範囲を確認してください | 「値が出ません」 |
| 線の近くをタップすると線の上の点になり、x は表示に合わせて丸め、y は正確に計算します。答えはエンジンで計算します（= は正確、≈ は丸めた値）。曲線の長さと面積は「面積・長さ」で。 | 線の近くをタップすると線の上の点になり、x は表示に合わせて丸め、y は正確に計算します。答えはエンジンで計算します（= は正確、≈ は丸めた値）。曲線の長さと面積は「面積・長さ」で求められます。 | 文が途中で切れていた |
| 2D で立体の形と体積を出しました。3D で回して見るのは QCalc Pro の機能です | 2D のグラフに立体の形と体積を表示しました。3D で回して見るのは QCalc Pro の機能です | 「出しました」 |
| 線が自分と交わるので、内側の領域が決まりません | 線が自分自身と交わるため、内側の領域が決まりません | 「自分と交わる」 |
| この形では表面積を出せません | この形では表面積を求められません | 「出せません」 |
| {0}は値が出ません。式と範囲を確認してください（変数は {1}） | {0}は値を計算できません。式と範囲を確認してください（変数は {1}） | 「値が出ません」 |
| すぐ下で密度を入れると出ます | すぐ下の欄に密度を入れると表示されます | 「出ます」 |
| {0} 行目：位置を数で入れてください | {0} 行目：位置には数を入れてください | 「位置を数で入れて」 |
| {0} 行目：大きさを数で入れてください | {0} 行目：大きさには数を入れてください | 同じ |
| {0} 行目：直径・半径は負にできません | {0} 行目：直径・半径に負の数は使えません | 「負にできません」 |
| 1 単位あたりの mm を正の数で入れてください（例：10） | 1 単位が何 mm かを、正の数で入れてください（例：10） | 「1 単位あたりの mm を」 |
| {0} 行目：距離を数で入れてください | {0} 行目：距離には数を入れてください | 「距離を数で入れて」 |
| {0} 行目：断面積を数で入れてください | {0} 行目：断面積には数を入れてください | 同じ |
| {0} 行目：断面積は負にできません | {0} 行目：断面積に負の数は使えません | 「負にできません」 |
| 間隔 a を正の数で入れてください | 間隔 a には正の数を入れてください | 「正の数で入れて」 |
| 間隔 b を正の数で入れてください | 間隔 b には正の数を入れてください | 同じ |
| {0} 行 {1} 列：高さを数で入れてください | {0} 行 {1} 列：高さには数を入れてください | 同じ |
| 名前は文字・数字・_ で、数字で始めません | 名前に使えるのは文字・数字・_ です（数字で始めることはできません） | 「名前は…で、数字で始めません」がねじれている |
| まだ変数・関数はありません。k := 2（関数は f(x) := x^2 + 1）のように計算すると、ここに出ます。下の欄で保存することもできます。 | まだ変数・関数はありません。k := 2（関数は f(x) := x^2 + 1）のように計算すると、ここに表示されます。下の欄で保存することもできます。 | 「ここに出ます」 |
| 道具の行は入れていません（答えが文字のため）：{0} | 道具の行は除きました（答えが文字のため）：{0} | 「入れていません」 |
| 数でない答え {0} 個は入れていません | 数ではない答え {0} 個は除きました | 同じ |
| 描くには 2 行以上を選んでください | グラフを描くには、2 行以上を選んでください | 何を描くか |
| {0} 個の答えを 1 列でコピーしました（表計算ソフトに貼れます） | {0} 個の答えを 1 列でコピーしました（表計算ソフトに貼り付けられます） | 言葉をそろえる |
| {0} 行を表としてコピーしました（表計算ソフトに貼れます） | {0} 行を表としてコピーしました（表計算ソフトに貼り付けられます） | 同じ |
| 小数 3 桁（末尾の 0 は出さない） | 小数 3 桁（末尾の 0 は表示しない） | 「出さない」 |
| 有効 8 桁（ぴったりの答えは全部）、通貨は最小の単位 ＋ 2 桁、燃費は小数 2 桁 | 有効 8 桁（割り切れる答えはすべての桁）、通貨は最小の単位 ＋ 2 桁、燃費は小数 2 桁 | 「ぴったりの答えは全部」 |
| 1 人分を単位で切り上げた額と、集めすぎた額を出します（切り捨てたときに 1 人が多く払う額も）。 | 1 人分を選んだ単位で切り上げた額と、集めすぎになる額を計算します（切り捨てたときに 1 人が多く払う額も表示します）。 | 「集めすぎた額を出します」 |
| 年数は 35 や 2.5 のように、月の数になる値にしてください | 年数は 35 や 2.5 のように、ちょうど何か月かになる値にしてください | 「月の数になる値」 |
| 返す額の合計 | 返済額の合計 | 「返す額の合計」 |
| 年数は 20 や 2.5 のように、月の数になる値にしてください | 年数は 20 や 2.5 のように、ちょうど何か月かになる値にしてください | 「月の数になる値」 |
| このファイルの {0} 行目は、書き換わっていて読めません。何も読み込みませんでした | このファイルの {0} 行目は、内容が書き換えられているため読めません。何も読み込みませんでした | 「書き換わっていて」 |
| そのあと行が変わったので、元に戻していません | その後に行が変わったため、元に戻しませんでした | 「戻していません」 |
| {0} 行目：行を入れる・移す・消す、#{0} として使う | {0} 行目：行の挿入・移動・削除、#{0} として使う | 「行を入れる・移す・消す」 |
| 描くには値が 2 つ以上要ります | グラフを描くには、値が 2 つ以上必要です | 「要ります」 |
| 「{0}」は式の列なので、そこに貼った値は入れていません | 「{0}」は式の列なので、貼り付けた値は入れませんでした | 「貼った値は入れていません」 |
| 表は {0} 列・{1} 行までです。入りきらない分は入れていません | 表は {0} 列・{1} 行までです。入りきらない分は除きました | 「入れていません」 |
| 列「{0}」：名前・式・列を入れる・移す・消す | 列「{0}」：名前・式、列の挿入・移動・削除 | 「列を入れる・移す・消す」 |
| {0} 行目：行を入れる・移す・消す | {0} 行目：行の挿入・移動・削除 | 同じ |
| セルには単位や通貨も書けます（3 kg、120 JPY）。列の名前をタップすると式（「数量 × 単価」）、行の番号や列の名前で行・列を入れる・移す・消す。結果や合計をタップすると 3 つの操作。言葉（品目の名前など）は合計に入りません。 | セルには単位や通貨も書けます（3 kg、120 JPY）。列の名前をタップすると式（「数量 × 単価」）を入力でき、行の番号や列の名前から行・列の挿入・移動・削除ができます。結果や合計をタップすると、3 つの操作を選べます。文字（品目の名前など）は合計に含まれません。 | 文が名詞で切れていた |
| この列には計算できる数がありません（空のセルと言葉は入りません） | この列には計算できる数がありません（空のセルと文字は除きます） | 「言葉は入りません」 |
| 単位のちがう値が混じっています | 単位の違う値が混じっています | 表記 |
| 1 行に 1 つの計算。「名前 = 式」で下の行で使える名前（このメモの中だけ）、「ans」は上の行の値、「#3」は 3 行目の結果、「合計」で上の行を足します。行の番号をタップすると行を入れる・移す・消す、結果をタップすると 3 つの操作。 | 1 行に 1 つの計算を書きます。「名前 = 式」と書くと、下の行でその名前を使えます（このメモの中だけ）。「ans」は上の行の値、「#3」は 3 行目の結果、「合計」は上の行の合計です。行の番号をタップすると行の挿入・移動・削除ができ、結果をタップすると 3 つの操作を選べます。 | 文が名詞で切れていた |
| 空か数でないので除く行：{0} 行目 | 空欄か、数ではないため除く行：{0} 行目 | 「空か数でないので」 |
| 1 行ずつ計算して結果を右に。名前・合計・単位・通貨も | 1 行ずつ計算し、結果を右に表示。名前・合計・単位・通貨も使えます | 文が途中で切れていた |
| 硬貨で一度合わせて、長さや角度を測り、図形・容器・メモ・履歴で使う | 硬貨で一度大きさを合わせれば、長さや角度を測って、図形・容器・メモ・履歴で使えます | 「一度合わせて」 |
| 46 の公式：分かっている値から知りたい量を、単位と確かめつきで | 46 の公式：分かっている値から知りたい量を求めます。単位つきで、検算もします | 「確かめつきで」 |
| 速さが 2 倍でエネルギーは 4 倍 | 速さが 2 倍になると、エネルギーは 4 倍 | 助詞 |
| 電流が 2 倍で熱は 4 倍 | 電流が 2 倍になると、発熱は 4 倍 | 同じ |
| 入れた値の単位からは、この量になりません。単位を確かめてください | 入力した値の単位では、この量を計算できません。単位を確認してください | 「この量になりません」 |
| 入れた値の単位を確かめてください（この量になりません） | 入力した値の単位を確認してください（この量を計算できません） | 同じ |
| 国や分野で読み方が分かれます。QCalc は 1 つに決めて、どう読んだかを出します | 国や分野によって読み方が違う記号です。QCalc は読み方を 1 つに決め、どう読んだかを表示します | 「どう読んだかを出します」 |
| QCalc ならこう打つ（タップで入力欄へ） | QCalc での入力例（タップで入力欄へ） | 「こう打つ」 |
| 名前は ⌨ で打つか、「一覧」から入れます | 名前は ⌨ で入力するか、「一覧」から選びます | 「打つ」 |
| 「123」のページのキーで打てます | 「123」のページのキーで入力できます | 同じ |
| うしろに「to 単位」を打つ（→） | 後ろに「to 単位」と入力（→） | 同じ |
| 長さ・重さ・温度・通貨などを換算。入力欄でも 5 km to mi のように打てます。 | 長さ・重さ・温度・通貨などを換算。入力欄でも 5 km to mi のように入力できます。 | 同じ |
| 入力欄で := と打つ。入力欄の上の「変数」 | 入力欄で := と入力。入力欄の上の「変数」 | 同じ |
| 入力中の答えと ＝ のあとの答えの下に、何の量か（力）と SI の基本の単位で表した答え（49 kg·m/s²）を 1 行で出します。単位の合わない足し算（1 m + 1 s など）は、オフでも知らせます | 入力中の答えと ＝ のあとの答えの下に、何の量か（力）と、SI の基本単位で表した答え（49 kg·m/s²）を 1 行で表示します。単位の合わない足し算（1 m + 1 s など）は、オフでも知らせます | 「1 行で出します」 |
| AR 計測：カメラの絵を Filament で描く | AR 計測：カメラの映像を Filament で描く | 「カメラの絵」 |
| AR 計測：1 秒あたりのコマ数（FPS）を出す | AR 計測：1 秒あたりのコマ数（FPS）を表示 | 「出す」 |
| AR の画面の隅のラベルに、1 秒に描いた絵の数・カメラの絵の数（かっこの中）・1 コマの時間を出します | AR の画面の隅のラベルに、1 秒あたりの描画回数・カメラの映像のコマ数（かっこの中）・1 コマの時間を表示します | 「描いた絵の数」 |
| リアル表示：1 秒あたりのコマ数（FPS）を出す | リアル表示：1 秒あたりのコマ数（FPS）を表示 | 「出す」 |
| リアル表示の隅のラベルと、閉じた後の 3D の表示の下に、1 秒に描いた絵の数と開くまでの時間を出します | リアル表示の隅のラベルと、閉じた後の 3D の表示の下に、1 秒あたりの描画回数と、開くまでの時間を表示します | 同じ |
| 続けて数字や関数を打つと新しい計算、演算子を打つと答え（ans）から続けます。⌫ や式のタップで直せます。オフにすると、1.17.0 までのように ＝ のあと入力欄を空にします | 続けて数字や関数を入力すると新しい計算になり、演算子を入力すると答え（ans）から計算を続けます。⌫ を押すか式をタップすると、式を直せます。オフにすると、1.17.0 までと同じように、＝ のあと入力欄が空になります | 「打つと」。文が途中で切れていた |
| xʸ・√・∛・eˣ・｜x｜ で、埋める箱 □ ができます（分数は ÷ の長押し）。入力欄の上に、式を書いたとおりの形で、カーソルと今の箱を出します。◀ ▶ で箱から箱へ動きます | xʸ・√・∛・eˣ・｜x｜ で、埋める箱 □ ができます（分数は ÷ の長押し）。入力欄の上に、式を書いたとおりの形で、カーソルと今の箱を表示します。◀ ▶ で箱から箱へ動きます | 「出します」 |
| 入力欄の上で、式を教科書の形のままキーで入れます（分数は ÷ の長押し、◀ ▶ で中を動きます）。下の入力欄に、計算する式を出します。自然表示の代わりに使います | 入力欄の上で、式を教科書の形のままキーで入力します（分数は ÷ の長押し、◀ ▶ で中を動きます）。下の入力欄に、計算する式を表示します。自然表示の代わりに使います | 「入れます」「出します」 |
| 「関数」のページで、かっこが開くキーを押したとき、次に打つ数字のページに戻ります。横向きや、2 ページ並ぶ画面では変わりません | 「関数」のページで、かっこが開くキーを押したとき、次に入力する数字のページに戻ります。横向きや、2 ページ並ぶ画面では変わりません | 「打つ数字」 |
| メモリーキー（M+ M− MR MC）を出す | メモリーキー（M+ M− MR MC）を表示 | 「出す」 |
| = が ENTER に。+ − × ÷ xʸ は最後の 2 つの数に、関数は最後の数に。スタック（X・Y・Z・T …）を入力欄の上に、x↔y・ドロップ・↶ と出します。1 回ごとに履歴の行になります | = キーが ENTER になります。+ − × ÷ xʸ は最後の 2 つの数、関数は最後の数を計算します。スタック（X・Y・Z・T …）と、x↔y・ドロップ・↶ を、入力欄の上に表示します。計算は 1 回ごとに履歴の行になります | 文が助詞で切れていた |
| ビットのページ（プログラマー向けのキー）を出す | ビットのページ（プログラマー向けのキー）を表示 | 「出す」 |
| 6 つ目のタブ：AND・OR・XOR・NOT・シフトと A〜F。答えを 16・10・8・2 進とビットの並びで（8〜64 ビット、符号あり・なし） | 6 つ目のタブに、AND・OR・XOR・NOT・シフトと A〜F のキーを表示します。答えは 16・10・8・2 進とビットの並びで表示します（8〜64 ビット、符号あり・なし） | 文が途中で切れていた |
| 次の操作の候補を出す | 次の操作の候補を表示 | 「出す」 |
| いちばん新しい答えの下に、次によく使う操作（詳しく・グラフ・因数分解・微分など）のボタンを出します | いちばん新しい答えの下に、次によく使う操作（詳しく・グラフ・因数分解・微分など）のボタンを表示します | 「出します」 |
| スマホのキーボードで打ったとき。5!=120 は階乗と = のまま | スマホのキーボードで入力したときの設定です。5!=120 は、階乗と = のまま変わりません | 文が途中で切れていた |
| 関数の引数のヒントを出す | 関数の引数のヒントを表示 | 「出す」 |
| 関数の名前と「(」のあとに、キーの上に引数（入力中の引数は太字）・説明・例を出します | 関数の名前と「(」を入力すると、キーの上に引数（入力中の引数は太字）・説明・例を表示します | 「のあとに…出します」 |
| 履歴・計算メモ・変数・設定・勉強の記録から選べます。QCalc Pro はそのまま | 履歴・計算メモ・変数・設定・勉強の記録から選べます。QCalc Pro の購入は消えません | 「そのまま」 |
| 履歴・計算メモ・変数と関数・設定・勉強の記録を 1 つのファイルに。入れ直しや機種変更の前に | 履歴・計算メモ・変数と関数・設定・勉強の記録を、1 つのファイルに保存します。アプリの入れ直しや機種変更の前に使います | 文が助詞で切れていた |
| 「データを書き出す…」で作ったファイルから。選んだものは今のデータと置き換わります | 「データを書き出す…」で作ったファイルを読み込みます。選んだものは今のデータと置き換わります | 同じ |
| データの控えを取っておけます | データをバックアップできます | 「控えを取っておけます」 |

## スペイン語

| 前 | 後 | 理由 |
|---|---|---|
| ENTER: el número a la pila (campo vacío: X otra vez) | ENTER: pasa el número a la pila (con el campo vacío, repite X) | frase sin verbo |
| Fijado en Mis símbolos: {0} | Fijado en «Mis símbolos»: {0} | comillas como en el otro aviso |
| Hacen falta dos valores en la pila: escribe un número y ENTER | Hacen falta dos valores en la pila: escribe un número y presiona ENTER | faltaba el verbo |
| Hace falta un valor en la pila: escribe un número y ENTER | Hace falta un valor en la pila: escribe un número y presiona ENTER | igual |
| Escribe un número y luego ENTER | Escribe un número y luego presiona ENTER | igual |
| No se pudo calcular: !! es solo para enteros desde −1 | No se pudo calcular: !! solo admite enteros a partir de −1 | «para enteros desde −1» |
| Aún se calcula lo anterior: presiona = otra vez cuando termine | Todavía se está calculando lo anterior: presiona = otra vez cuando termine | «Aún se calcula» |
| #{0} se calculó con los ajustes anteriores al cambio; = lo calcula de nuevo | #{0} se calculó con los ajustes anteriores; presiona = para calcularlo de nuevo con los actuales | «anteriores al cambio; = lo calcula» |
| El orden es un número entero desde 1 | El orden es un número entero a partir de 1 | «entero desde 1» |
| No se ingresó: el separador decimal es «,» en {0} y «.» en {1}. Escribe antes los números de una sola forma | No se ingresó: el separador decimal es «,» en {0} y «.» en {1}. Escribe primero todos los números con el mismo separador | «de una sola forma» |
| Ninguna cifra de este resultado es segura: {0} es un valor aproximado y este cálculo perdió sus cifras (⋯ de {0} › Recalcular con otras cifras puede darlas) | Ninguna cifra de este resultado es segura: {0} es un valor aproximado y este cálculo perdió sus cifras (prueba con ⋯ de {0} › Recalcular con otras cifras) | «puede darlas» |
| {0} se calculó con {1} dígitos, así que el resultado es correcto hasta unos {2} dígitos | {0} se calculó con {1} cifras, así que el resultado es correcto hasta unas {2} cifras | dígitos y cifras mezclados |
| No se pudo calcular con exactitud: la respuesta perdió sus dígitos, y el cálculo con más dígitos tardó más que el límite de tiempo | No se pudo calcular con exactitud: el resultado perdió sus cifras, y el cálculo con más cifras tardó más que el tiempo límite | igual |
| No se pudo calcular con exactitud: la respuesta perdió sus dígitos, también con {0} dígitos | No se pudo calcular con exactitud: el resultado perdió sus cifras, también con {0} cifras | igual |
| Las matemáticas de esto: {0} | Las matemáticas de este cálculo: {0} | «de esto» |
| Escribe las fracciones con el denominador común {0} | Escribir las fracciones con el denominador común {0} | los pasos, todos en infinitivo |
| Suma y resta los numeradores | Sumar y restar los numeradores | igual |
| Simplifica: divide el numerador y el denominador entre {0} | Simplificar: dividir el numerador y el denominador entre {0} | igual |
| Multiplica los numeradores entre sí y los denominadores entre sí | Multiplicar los numeradores entre sí y los denominadores entre sí | igual |
| Escribe la potencia {0} como un cuadrado por el resto | Escribir la potencia {0} como un cuadrado por el resto | igual |
| Agrupa los términos semejantes | Agrupar los términos semejantes | igual |
| Multiplica cada término del paréntesis (propiedad distributiva) | Multiplicar cada término del paréntesis (propiedad distributiva) | igual |
| Multiplica dentro del primer paréntesis (propiedad distributiva) | Multiplicar dentro del primer paréntesis (propiedad distributiva) | igual |
| Multiplica cada término por cada término (propiedad distributiva) | Multiplicar cada término por cada término (propiedad distributiva) | igual |
| Quita los paréntesis y agrupa los términos semejantes | Quitar los paréntesis y agrupar los términos semejantes | igual |
| Desarrolla y agrupa los términos | Desarrollar y agrupar los términos | igual |
| Saca el factor común {0} | Sacar el factor común {0} | igual |
| Desarrolla primero la función | Desarrollar primero la función | igual |
| Sustituye los límites: F({1}) − F({0}), con F = {2} | Sustituir los límites: F({1}) − F({0}), con F = {2} | igual |
| Edición terminada, no cambió nada | Edición terminada; no cambió nada | dos frases unidas con coma |
| Editada; la línea de abajo calculada de nuevo | Editada. La línea de abajo también se calculó de nuevo | participios sueltos |
| Editada; {0} líneas de abajo calculadas de nuevo | Editada. Las {0} líneas de abajo también se calcularon de nuevo | igual |
| Las matemáticas de esto y cómo se usa | Las matemáticas de este cálculo y cómo se usa | «de esto» |
| Escribe una función (por ejemplo sin(x)), o toca una muestra | Escribe una función (por ejemplo sin(x)), o toca un ejemplo | «muestra» suena a muestra gratuita o estadística |
| Muestras | Ejemplos | igual |
| Muestras (toca una para dibujarla) | Ejemplos (toca uno para dibujarlo) | igual |
| a > 0: abre hacia arriba | a > 0: se abre hacia arriba | falta el pronombre |
| a < 0: abre hacia abajo | a < 0: se abre hacia abajo | igual |
| Amplitud {0}, período 2π/ω = {1}, desplazada −φ/ω = {2} | Amplitud {0}, período 2π/ω = {1}, desplazamiento −φ/ω = {2} | participio suelto |
| Línea de arriba: a cada mes al r % anual, después de x años. Línea recta: lo que pusiste | Línea de arriba: lo que tienes después de x años si ahorras a cada mes al r % anual. Línea recta: lo que aportaste | frase sin verbo; «lo que pusiste» |
| {0} al mes al {1} %: después de 30 años {2} (puesto: {3}, ganancia: {4}) | {0} al mes al {1} %: después de 30 años {2} (aportado: {3}, ganancia: {4}) | «puesto» |
| Trabajo y vida diaria (toca uno para dibujarlo) | Trabajo y vida diaria (toca una gráfica para dibujarla) | «uno» sin nombre al que referirse |
| Trabajo y vida diaria (toca uno y mueve los deslizadores) | Trabajo y vida diaria (toca una gráfica y mueve los deslizadores) | igual |
| Aprender moviendo (toca uno y mueve sus controles deslizantes) | Aprender moviendo (toca una gráfica y mueve los deslizadores) | igual; un solo nombre para el control |
| Escribe una función (por ejemplo sin(x) cos(y)), o toca una muestra | Escribe una función (por ejemplo sin(x) cos(y)), o toca un ejemplo | «muestra» |
| sin fórmula sencilla: con una suma | sin fórmula sencilla: calculado numéricamente | «con una suma» |
| El número de lados es un entero desde 3 | El número de lados es un entero de 3 o más | «entero desde 3» |
| Al tocar un nombre se pone en el campo de entrada; ⋯ lo cambia, lo renombra o lo borra. Lo que define k := 2 o f(x) := … es temporal: desaparece al cerrar la app. Lo que se guarda aquí se queda. | Al tocar un nombre se pone en el campo de entrada; ⋯ lo cambia, lo renombra o lo borra. Lo que define k := 2 o f(x) := … es temporal: desaparece al cerrar la app. Lo que guardas aquí se conserva. | «se queda» |
| 8 cifras significativas (un resultado exacto, entero); monedas: la unidad más pequeña + 2 decimales; consumo: 2 decimales | 8 cifras significativas (un resultado exacto se muestra completo); monedas: la unidad más pequeña + 2 decimales; consumo: 2 decimales | **significado**: «un resultado exacto, entero» se lee como número entero |
| Los años deben ser meses enteros: 35 o 2,5 | Los años deben equivaler a un número entero de meses, como 35 o 2,5 | «deben ser meses enteros» |
| Los años deben ser meses enteros: 20 o 2,5 | Los años deben equivaler a un número entero de meses, como 20 o 2,5 | igual |
| Precio actual (en ella) | Precio actual (en esa moneda) | «en ella» |
| Precio de compra (en ella) | Precio de compra (en esa moneda) | igual |
| Algunos valores solo difieren más allá de los 15 a 17 dígitos con los que trabaja este cálculo, por lo que no puede distinguirlos: no se muestran la recta, r ni R² (—) | Algunos valores solo difieren más allá de las 15 a 17 cifras con las que trabaja este cálculo, por lo que no puede distinguirlos: no se muestran la recta, r ni R² (—) | dígitos y cifras |
| El dinero se duplica al 7 % anual en ln 2 / ln 1,07 ≈ 10,2 años. | El dinero al 7 % anual se duplica en ln 2 / ln 1,07 ≈ 10,2 años. | orden |
| 0! es 1, no 0 (hay una forma de ordenar nada). | 0! es 1, no 0 (solo hay una forma de no ordenar nada). | «ordenar nada» |
| 12800 entre 6: 2133,3…, así 2200 cada uno sobran 400. | 12800 entre 6: 2133,3…; con 2200 cada uno, sobran 400. | sin conector |
| Mueve el control: el área bajo y = x² de 0 a b | Mueve el deslizador: el área bajo y = x² de 0 a b | un solo nombre para el control |
| Mueve el control: 1² + 2² + … + n² apilados | Mueve el deslizador: 1² + 2² + … + n² apilados | igual |
| Se lee distinto según el país o el área: QCalc elige una lectura y dice cómo lo leyó | Se lee distinto según el país o el área: QCalc elige una lectura y muestra cómo lo leyó | «dice» |
| La ganancia o pérdida de una acción con su impuesto, el costo medio, el margen, el tamaño de posición, el rendimiento y las acciones extranjeras. | La ganancia o pérdida de una acción con su impuesto, el precio promedio, el margen, el tamaño de posición, la rentabilidad y las acciones extranjeras. | nombres como en las herramientas |
| Resultados exactos y dígitos | Resultados exactos y cifras | dígitos y cifras |
| Los chips de la parte superior: ángulo, exacto o aproximado, base, dígitos | Los chips de la parte superior: ángulo, exacto o aproximado, base, cifras | igual |
| Sobre el campo, la expresión se escribe con las teclas en su forma de libro de texto (fracción: mantén presionado ÷; ◀ ▶ se mueven por ella); el campo de abajo muestra lo que se calcula. Se usa en lugar de la presentación natural | Sobre el campo, la expresión se escribe con las teclas en su forma de libro de texto (fracción: mantén presionado ÷; ◀ ▶ se mueven por ella); el campo de abajo muestra lo que se calcula. Se usa en lugar de la visualización natural | dos nombres para un ajuste |
| Historial, notas, variables, ajustes, registros de estudio: tú eliges; QCalc Pro se queda | Historial, notas, variables, ajustes, registros de estudio: tú eliges; la compra de QCalc Pro se conserva | «se queda» |
| Exportar datos… crea un archivo (JSON) que lo recupera todo: el historial con los valores guardados desde las herramientas, las notas, las variables y funciones, y los ajustes con los dígitos mostrados. Úsalo al reinstalar QCalc o al cambiar de teléfono. El historial como archivo CSV (🕘 → Exportar el historial) es para una hoja de cálculo: solo el historial. | Exportar datos… crea un archivo (JSON) que lo recupera todo: el historial con los valores guardados desde las herramientas, las notas, las variables y funciones, y los ajustes con las cifras mostradas. Úsalo al reinstalar QCalc o al cambiar de teléfono. El historial como archivo CSV (🕘 → Exportar el historial) es para una hoja de cálculo: solo el historial. | dígitos y cifras |

## 道具の文（IT・CAD・AR）：2 回目

### 日本語（20）
| 前 | 後 | 理由 |
|---|---|---|
| その材料が詰まった塊として、密度の目安から出した値です | 中身がすべてその材料で詰まっているものとして、密度の目安から計算した値です | 「塊として出した値」は意味が取りにくい |
| この OBJ は、ない頂点を使っています | この OBJ は、存在しない頂点を参照しています | 「ない頂点を使う」は不自然 |
| 三角形の誤差の中なので | 三角形で表したときの誤差の範囲内なので | 「誤差の中」は不自然 |
| 値は近い値（≈）です | 値は近似値（≈）です | ふつうの用語 |
| 三角形から求めた近い値です | 三角形から求めた近似値です | 同じ |
| （先に整列を） | （先に整列してください） | 文が途中で終わっている |
| h が x₀ から終わりまでの長さより大きいです | h が x₀ から終わりまでの長さを超えています | 「大きいです」は幼い言い方 |
| 利益 {0} に要る売上高 | 利益 {0} に必要な売上高 | 「要る」は話し言葉 |
| これから要る効率 | これから必要な効率 | 同じ |
| 残存価額が取得価額より大きいです | 残存価額が取得価額を超えています | 「大きいです」は幼い言い方 |
| 分割の価値は下げた量です | 分割の良さは、不純度をどれだけ下げたかで測ります | 何を下げたのかが分からない |
| {0} 秒で分解しきれません | {0} 秒では分解しきれませんでした | 終わった事なので過去形 |
| このアドレスは入るか（なくてもよい） | 含まれるかを調べるアドレス（なくてもよい） | 欄の名前が問いになっている |
| （窓口を増やすかサービスを速く） | （窓口を増やすか、サービスを速くしてください） | 文が途中で終わっている |
| 目標の時間 T に要るヒット率 | 目標の時間 T に必要なヒット率 | 話し言葉 |
| {0} ns にするヒット率はありません | 平均が {0} ns になるヒット率はありません | 何が {0} ns なのかが分からない |
| 回線が運べません | 回線で送りきれません | 「回線が運ぶ」は直訳 |
| そういう Unicode の分類はありません | その名前の Unicode の分類はありません | 話し言葉 |
| 計算できません（大きすぎませんか） | 計算できません（値が大きすぎる可能性があります） | 何が大きいのかが分からない |
| 作業が輪になって待っています | 先行作業が循環しています | 直訳 |

### スペイン語（21）
| 前 | 後 | 理由 |
|---|---|---|
| Demasiado oscuro: agrega más luz | Demasiado oscuro: hace falta más luz | 「agrega luz」は直訳 |
| así que AR no puede medir | así que no se puede medir con AR | AR は測る主語にならない |
| así que AR no puede medir | así que no se puede medir con AR | 同じ |
| Ninguna celda en la que ambos respondan lo mejor | Ninguna celda es la mejor respuesta de los dos a la vez | 文になっていない |
| es mejor para alguien y peor para nadie | es mejor para alguien y no es peor para nadie | 文法（二重否定が要る） |
| Cada jugador juega seguro | Cada jugador va a lo seguro | 決まった言い方 |
| una celda en la que ambos responden lo mejor es un equilibrio | una celda que es la mejor respuesta de los dos es un equilibrio | 不自然 |
| sobrecoste | sobrecosto | ほかの文は costo（中南米の語） |
| Marcas: liquidez | Referencias: liquidez | 「目安」の意味 |
| 0,5 es adivinar | 0,5 equivale a adivinar | 文法 |
| (empates a medias) | (un empate cuenta la mitad) | 意味が取りにくい |
| Cada mensaje se descifró de vuelta | Al descifrar, cada mensaje volvió a ser el original | 直訳 |
| por la línea abierta | por un canal público | ふつうの用語 |
| Un resto vuelve: las cifras | Un resto aparece otra vez: las cifras | 直訳 |
| Los bytes escritos (hexadecimal) se leen de vuelta. | Si escribes los bytes (en hexadecimal), se obtiene el número original. | 直訳 |
| Se leyó como {0}: los paréntesis lo aseguran. | Se leyó como {0}. Con paréntesis no queda duda. | 直訳 |
| No válido: la conclusión no se sigue | No válido: la conclusión no se sigue de las premisas | 文が途中（7191 とそろえる） |
| Escribe la tarea, sus días y lo que espera: B 2 A | Escribe la tarea, sus días y las tareas previas: B 2 A | 「待つ物」は直訳 |
| {0} espera a {1}, que no es una tarea | {0} depende de {1}, que no es una tarea | 同じ |
| Las tareas se esperan en círculo | Las tareas dependen unas de otras en círculo | 同じ |
| (una por línea: tarea, días, lo que espera) | (una por línea: tarea, días, tareas previas) | 同じ |

### 例のとおり打つと断られた欄（SLA と停止時間）
| | 前 | 後 |
|---|---|---|
| 日本語の欄の名前 | 停止時間（年 4 h） | 停止時間（4 h / 年） |
| 日本語の知らせ | 4 h a year、20 min / month | 4 h / 年、20 min / 月 |
| 日本語の知らせ | 停止時間が期間より長いです | 停止時間が期間を超えています |
| スペイン語の欄と知らせ | 4 h a year、20 min / month | 4 h al año、20 min / mes |

画面で確かめた：「年 4 h」は断られる（前の欄の例のとおり）。「4 h / 年」「20 min / 月」「4 h al año」「20 min / mes」は計算できる。
残り 8 言語の例も「4 h a year」のまま（計算はできるが英語）。40 番の人へ。「年 4 h」も読めるようにするかは、動作の変更なので別にする。

### 同じ型（欄の名前の例が、その欄で読めない）を探した
形を選ぶ IT の道具 15 個の欄の名前から例を取り出し、その欄にそのまま打った（日本語 34・スペイン語 25・英語 25）。断られたのは、「1 行に 1 つ」のような説明の言葉まで拾った物だけで、上の停止時間のほかに誤りはなかった。残り 7 言語と、ほかの道具の欄は未実施。

承認の一覧 tests/refactor/money-tools.approved.json は 1.2 MB から 3.5 MB に増えた（文 2 つの違いで 229 件の表を丸ごと書く作りのため）。
