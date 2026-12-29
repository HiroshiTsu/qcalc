# feature/next-40b：40 番（英語と 7 言語の文）の読み合わせ（QCalc実装2、2026-12-27）

- 基点：feature/next-40 = 2eda8da1。feature/next-36b（6e49973c）とは衝突なしで合わさる（git merge-tree で確かめた）。**次の版（2.3.2）。**
- 読んだ物：40 番で変わったアプリの文を全部（英語 204・ドイツ語 171・フランス語 174・イタリア語 141・ポルトガル語 144・インドネシア語 145・韓国語 241・中国語 276）。40 番は、おおむね自然で、残してよい。
- 読んでいない物：説明書は英語の変わった行と、「曲線・ボタン」の言葉の所だけ。変わっていない文は、言葉の検索で見つけた所だけ。母語の人の読み合わせはまだ。

## 見つけた誤り（文の好みではない物）
1. **中国語の式の「·」が読点「、」になっていた：24 文。** 例：点と直線の距離 `|a、x₀ + b、y₀ + c|`、`a = q、b + r`、`(a、b ÷ |b|²) b`。12-07 に中国語の文から日本語の句読点「・」を消した時（d3c17b85）に、掛け算の「・」も読点になった。**公開した版と 2.3.1 の中にもある。** 40 番で入った物ではない。計算の値は正しい（説明の文だけ）。
2. **行列の「;」の説明**（フランス語・ポルトガル語）：「行列の**曲線**の終わり」。40 番で「線 → 曲線」と置き換えた時に、行列の「行（ligne・linha）」も変わった。40 番だけの物で、公開した版には無い。
3. **買う株数の説明**（ドイツ・フランス・イタリア・ポルトガル・インドネシア・スペインの 6 言語）：「100 株に切り上げ」と読めるのに、答えは 200。「100 株の倍数に」へ。
4. **年数の例に単位が無い**：「整数の月数に：35 か 2.5」。「35 か月」と読める。「年」を足した。

## 同じ誤りを防ぐ試験
- 新しい `tests/refactor/formula-signs.cjs`（check.yml に足した）：英語の文にある · × ÷ √ Σ ∫ ≡ ² ³ が、8 言語の訳にもあるかを数える（63,092 文、1 秒以内）。直す前の中国語では 24 件で落ち、直した後は合格。

## 決めたこと（残した物）
- **英語の「%」の前の空白**：英語の文は「100 %」62 と「100%」30 がまざっている。計算の答えはどの言語も「5.2 %」（空白あり）。文だけ直すと答えとずれるので、触っていない。直すなら、答えの書き方を 1 つの関数にまとめて、言語ごとに決めるのがよい（計算の見え方が変わるので、別の項目）。
- ドイツ語の「Rechenkern」（計算エンジン）：CPU のコアの意味もあるが、前からある言葉で、文の中では分かる。
- フランス語・スペイン語の説明書の 2.3.1 の所（35〜36 行）の「monnaies」：names-231 が同じ行を変えているので、触っていない。
- インドネシア語の説明書の「jawaban」：アプリの文だけ「hasil」にそろえた。

## 直した文（アプリ、168 文）

### 繁体字中国語（28 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 82681c | 點在曲線附近時取曲線上的點：x 依畫面取整，y 精確計算。答案由引擎計算：= 為精確值，≈ 為四捨五入。曲線長度與面積請用「面積與長度」。 | 點在曲線附近時取曲線上的點：x 依畫面四捨五入，y 精確計算。答案由引擎計算：= 為精確值，≈ 為四捨五入。曲線長度與面積請用「面積與長度」。 | 「取整」は整数にすること。画面に合わせて丸める事 |
| 9944ce | = T{0}、M、T{1} | = T{0} · M · T{1} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 8964cc | {0}′ = M、{1} = {2} = {3} | {0}′ = M · {1} = {2} = {3} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 0c0956 | a 在 b 上的正射影：(a、b ÷ \|b\|²) b = {0} × b = {1} | a 在 b 上的正射影：(a·b ÷ \|b\|²) b = {0} × b = {1} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 9815be | 其長度（a、b ÷ \|b\|） | 其長度（a·b ÷ \|b\|） | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 4b51e3 | 垂直：a、b = 0 | 垂直：a · b = 0 | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| bf9668 | t = AP、AB ÷ \|AB\|² = {0} ÷ {1} = {2}，垂足 H = A + t、AB = {3} | t = AP · AB ÷ \|AB\|² = {0} ÷ {1} = {2}，垂足 H = A + t·AB = {3} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 826289 | de Casteljau 第 {0} 層：(1 − t)、Pᵢ + t、Pᵢ₊₁ → {1} | de Casteljau 第 {0} 層：(1 − t)·Pᵢ + t·Pᵢ₊₁ → {1} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 90da0c | q = (cos(θ/2), sin(θ/2)、u) = (cos {0}°, sin {0}°、u) = {1} | q = (cos(θ/2), sin(θ/2)·u) = (cos {0}°, sin {0}° · u) = {1} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 17526a | q、(0, v) = {0} | q · (0, v) = {0} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 31c18f | (q、(0, v))、q* = (0, v′) → v′ = {0} | (q · (0, v)) · q* = (0, v′) → v′ = {0} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 943c54 | 用矩陣也相同：R(q)、v = {0} | 用矩陣也相同：R(q) · v = {0} | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 30aa00 | 接著 q₂ = {0}：q₂、q = {1}（q 先，在右邊） | 接著 q₂ = {0}：q₂ · q = {1}（q 先，在右邊） | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| eea69c | …（縮放）、H shx shy（剪切：x + shx、y、y + shy、x）、F x / y / o / y=x / y=−x（對 x 軸、y 軸、原點、對角線對稱）。依書寫順序套用，所以乘積為 M = Mk、…、M2、M1（先做的在右邊）；順序會影… | …（縮放）、H shx shy（剪切：x + shx·y、y + shy·x）、F x / y / o / y=x / y=−x（對 x 軸、y 軸、原點、對角線對稱）。依書寫順序套用，所以乘積為 M = Mk · … · M2 · M1（先做的在右邊）；順序會影… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| e3d7f4 | …/ zx / o（對平面或原點對稱）。M = Mk、…、M1（先做的在右邊）。圖為教科… | …/ zx / o（對平面或原點對稱）。M = Mk · … · M1（先做的在右邊）。圖為教科… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| b4978b | a、b = Σ aᵢbᵢ = \|a\| \|b\| cos θ：垂直時為 0，符號表示 b 在 a 的前方（+）或後方（−）。a × b（3D）與兩者垂直，長度 \|a\| \|b\| sin θ = 平行四邊形面積；2D 時 z 分量 ax、by − ay、bx 的符號表示左（+，逆時針）或右（−），遊戲用它轉向目標。a 在 b 上的正射影為 (a、b ÷ \|b\|²) b。分量 … | a · b = Σ aᵢbᵢ = \|a\| \|b\| cos θ：垂直時為 0，符號表示 b 在 a 的前方（+）或後方（−）。a × b（3D）與兩者垂直，長度 \|a\| \|b\| sin θ = 平行四邊形面積；2D 時 z 分量 ax·by − ay·bx 的符號表示左（+，逆時針）或右（−），遊戲用它轉向目標。a 在 b 上的正射影為 (a·b ÷ \|b\|²) b。分量 … | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 5fb88d | …x_B）；點 P (x₀, y₀) 的距離為 \|a、x₀ + b、y₀ + c\| ÷ √(a² + b²)。令 t = AP、AB ÷ \|AB\|²，垂足為 H = A + t、AB；若是線段 AB，t 限制… | …x_B）；點 P (x₀, y₀) 的距離為 \|a·x₀ + b·y₀ + c\| ÷ √(a² + b²)。令 t = AP·AB ÷ \|AB\|²，垂足為 H = A + t·AB；若是線段 AB，t 限制… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 3766a6 | …rp(a, b, t) = a + (b − a)、t = (1 − t)、a + t、b：t = 0 得 a，t =… | …rp(a, b, t) = a + (b − a)·t = (1 − t)·a + t·b：t = 0 得 a，t =… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 177b3e | …數 q = (cos(θ/2), sin(θ/2)、u) 是繞單位軸 u 旋轉 θ（右手定則）。向量 v 以 v′ = q (0, v) q* 旋轉，q* = (w, −x, −y, −z)，乘積為 (w₁w₂ − v₁、v₂, w₁v₂ + w₂v₁… | …數 q = (cos(θ/2), sin(θ/2)·u) 是繞單位軸 u 旋轉 θ（右手定則）。向量 v 以 v′ = q (0, v) q* 旋轉，q* = (w, −x, −y, −z)，乘積為 (w₁w₂ − v₁·v₂, w₁v₂ + w₂v₁… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| f2558e | xₙ₊₁ = xₙ − η、f′(xₙ)：沿斜率反方向往下走一步。η 小則慢，大則超過甚至發散（(x − 3)² 時 η > 1）。它找的是附近的極小值，不一定是最小值。導函數由引擎求出。 | xₙ₊₁ = xₙ − η·f′(xₙ)：沿斜率反方向往下走一步。η 小則慢，大則超過甚至發散（(x − 3)² 時 η > 1）。它找的是附近的極小值，不一定是最小值。導函數由引擎求出。 | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 0c2306 | 設 a = q、b + r，重複 (a, b) → (b, r) 直到 r = 0，最後的 b 即 gcd(a, b)。擴展歐幾里得演算法同時求出使 s、a + t、b = 餘數 的 s 與 t（貝祖等式）；gcd = 1 時 s 為 a 在 mod b 下的反元素。lcm = a、b ÷ gcd。 | 設 a = q·b + r，重複 (a, b) → (b, r) 直到 r = 0，最後的 b 即 gcd(a, b)。擴展歐幾里得演算法同時求出使 s·a + t·b = 餘數 的 s 與 t（貝祖等式）；gcd = 1 時 s 為 a 在 mod b 下的反元素。lcm = a·b ÷ gcd。 | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| c52e69 | …大的數：米勒–拉賓檢驗（寫成 n − 1 = 2ˢ、d，對底數 a，若 aᵈ ≡ 1 或持續平方的值 ≡ −1 皆不成立，則 n 為合數）；以前 13 個質數為底，3.3 × 10²⁴ 以下可確定。質因數：試除後用波拉德 rho 演算法。因數個數 τ(n) = Π(k + 1)，因數和 σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1)，歐拉函數 φ(n) = n、Π(1 − 1/p)。 | …大的數：米勒–拉賓檢驗（寫成 n − 1 = 2ˢ·d，對底數 a，若 aᵈ ≡ 1 或持續平方的值 ≡ −1 皆不成立，則 n 為合數）；以前 13 個質數為底，3.3 × 10²⁴ 以下可確定。質因數：試除後用波拉德 rho 演算法。因數個數 τ(n) = Π(k + 1)，因數和 σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1)，歐拉函數 φ(n) = n·Π(1 − 1/p)。 | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 74c902 | … ÷ Σₖ₌₀ᶜ Aᵏ/k!（以 B(k) = A、B(k−1) ÷ (k + A、B(k−1)) 計算）。爾朗 C 公式：會等候時（M/M/c，A < c）需要等候的機率 C = c、B ÷ (c − A(1 − … | … ÷ Σₖ₌₀ᶜ Aᵏ/k!（以 B(k) = A·B(k−1) ÷ (k + A·B(k−1)) 計算）。爾朗 C 公式：會等候時（M/M/c，A < c）需要等候的機率 C = c·B ÷ (c − A(1 − … | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| fbbf4b | … k 台：k 台以上運作的機率 Σ C(n, i)、pⁱ、(1 − p)ⁿ⁻ⁱ（i ≥ … | … k 台：k 台以上運作的機率 Σ C(n, i)·pⁱ·(1 − p)ⁿ⁻ⁱ（i ≥ … | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| c0b010 | …憶體的存取時間（h 為命中率）。有二級快取時：h₁、t₁ + (1 − h₁)、(h₂、t₂ + (1 − h₂)、t主記憶體)（h₂ 為一級未命… | …憶體的存取時間（h 為命中率）。有二級快取時：h₁·t₁ + (1 − h₁)·(h₂·t₂ + (1 − h₂)·t主記憶體)（h₂ 為一級未命… | **式の誤り**：掛け算の「·」が読点「、」になっていた |
| 36fc9b | 此版本沒有App 內評論（Google Play 版有） | 此版本沒有 App 內評論（Google Play 版有） | 英字の前後の空き |
| bac5b7 | QCalc 未獲得相機權限。若要用 AR 測量，請在App 設定（權限 → 相機）中允許。 | QCalc 未獲得相機權限。若要用 AR 測量，請在 App 的設定（權限 → 相機）中允許。 | 同じ |
| bf0a6a | 線與軸之間的區域 | 曲線與軸之間的區域 | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### フランス語（10 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| ; | Point-virgule (fin d’une courbe de la matrice) | Point-virgule (fin d’une ligne de la matrice) | 意味の誤り：行列の「行」まで「曲線」に置き換わっていた |
| 223282 | arrondi au supérieur, à {0} actions | arrondi au multiple supérieur de {0} actions | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| b76661 | …e fois autour de l’axe : une courbe ouverte avec l’axe, une courbe fermée son intérieur (des deux côtés … | …e fois autour de l’axe : pour une courbe ouverte, la région entre elle et l’axe ; pour une courbe fermée, son intérieur (si elle est des deux côtés … | 文法：「閉じた曲線をその内側」のように、文がつながっていない |
| c54603 | La durée doit faire un nombre entier de mois : 35 ou 2,5 | La durée doit faire un nombre entier de mois : 35 ou 2,5 ans | 年数の例に単位が無く、「35 か月」と読める |
| 09bff3 | La durée doit faire un nombre entier de mois : 20 ou 2,5 | La durée doit faire un nombre entier de mois : 20 ou 2,5 ans | 年数の例に単位が無く、「35 か月」と読める |
| 92bc43 | …at (il serait infini ou non numérique : une division par 0, ou trop grande en cours de route). Vérifiez les… | …at (il serait infini ou ne serait pas un nombre : une division par 0, ou une valeur trop grande en cours de calcul). Vérifiez les… | 文法：grande が何にかかるか分からない |
| 674ad9 | Réglé une fois avec une pièce ; mesurez une longueur ou un angle et utilisez-le dans Formes, cuves, notes ou l’historique | Réglez-la une fois avec une pièce, mesurez une longueur ou un angle et utilisez la mesure dans les formes, les cuves, les notes ou l’historique | 文法：Réglé の主語が無く、冠詞もそろっていない |
| 815308 | …résultat (ans) ; ⌫ ou un toucher sur l’expressi… | …résultat (ans) ; ⌫ ou un appui sur l’expressi… | ほかの文と同じ「appui」に |
| 482eab | Sinus d’un angle (radians ou degrés : la puce du haut) | Sinus d’un angle (radians ou degrés : le bouton du haut) | 上のボタン（angle・AUTO など）はほかの文で「ボタン」になっている |
| bf0a6a | La région entre la ligne et l’axe | La région entre la courbe et l’axe | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### ポルトガル語（19 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| ; | Ponto e vírgula (fim de uma curva da matriz) | Ponto e vírgula (fim de uma linha da matriz) | 意味の誤り：行列の「行」まで「曲線」に置き換わっていた |
| 223282 | arredondado para cima a {0} ações | arredondado para cima, a um múltiplo de {0} ações | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| b76661 | …ma vez em torno do eixo: uma curva aberta com o eixo, uma curva fechada por dentro (nos dois lados do eixo, a metade de um lado, o lado que contém o outro ao dobrar). To… | …ma vez em torno do eixo: em uma curva aberta, a região entre ela e o eixo; em uma curva fechada, o interior dela (se está nos dois lados do eixo, a metade de um lado, a que contém a outra ao dobrar). To… | 文法：「閉じた曲線をその内側」のように、文がつながっていない |
| c54603 | A duração deve dar um número inteiro de meses: 35 ou 2,5 | A duração deve dar um número inteiro de meses: 35 ou 2,5 anos | 年数の例に単位が無く、「35 か月」と読める |
| 09bff3 | A duração deve dar um número inteiro de meses: 20 ou 2,5 | A duração deve dar um número inteiro de meses: 20 ou 2,5 anos | 年数の例に単位が無く、「35 か月」と読める |
| ee303c | …mos significativos quanto os valores digitados têm (os menos numerosos). | …mos significativos quantos tem o valor digitado que tem menos. | 文法：「入力した値が持つ桁（いちばん少ない）」がつながっていない |
| 92bc43 | …o: uma divisão por 0, ou grande demais no caminho). Verifique o… | …o: uma divisão por 0, ou um valor grande demais no meio do cálculo). Verifique o… | 「no caminho」は直訳 |
| 36b94f | …uena abaixo do resultado que está sendo digitado e do resultado mantido depois de =: o… | …uena abaixo do resultado enquanto você digita e do resultado que fica depois de =: o… | 「入力中の答え」は直訳（答えは打ち込む物ではない） |
| 482eab | Seno de um ângulo (radianos ou graus: o chip no topo) | Seno de um ângulo (radianos ou graus: o botão no topo) | 上のボタン（angle・AUTO など）はほかの文で「ボタン」になっている |
| aa7172 | Os modelos STL, OBJ e PLY abrem na visão 3D: gire e amplie com os dedos, e corte com «Corte». | Os modelos STL, OBJ e PLY abrem na visão 3D: gire e amplie com os dedos, e corte com “Corte”. | この言語の引用符は “ ” |
| d7ddb9 | Os valores do arquivo. Corte com «Corte» abaixo da vista. | Os valores do arquivo. Corte com “Corte” abaixo da visão. | 同じ・ほかの文と同じ「visão」に |
| 553dec | Arquivos DWG não podem ser lidos: salve o desenho como DXF no seu programa CAD («Salvar como» → DXF) e abra esse | Arquivos DWG não podem ser lidos: salve o desenho como DXF no seu programa CAD (“Salvar como” → DXF) e abra esse | 同じ |
| e14b3f | Vista 3D realista | Visão 3D realista | 同じ |
| dd7254 | …ar no máximo cerca de 2–4 % (o receptor a… | …ar no máximo cerca de 2–4% (o receptor a… | % の前の空白（ほかの文は空白なしに直っていた） |
| 254ef3 | 1000^{0} = {1}, 1024^{0} = {2}: {3} % a mais | 1000^{0} = {1}, 1024^{0} = {2}: {3}% a mais | % の前の空白（ほかの文は空白なしに直っていた） |
| ec700e | Compressão: 2:1 ou 50 % (o tamanho depois) | Compressão: 2:1 ou 50% (o tamanho depois) | % の前の空白（ほかの文は空白なしに直っていた） |
| 53c29c | …aponesas do método de 200 % (taxa garanti… | …aponesas do método de 200% (taxa garanti… | % の前の空白（ほかの文は空白なしに直っていた） |
| 9f6c1c | Marcas: liquidez ◎ a partir de 200%, ○ a partir de 100%; imobilização ○ até 100 % (regras práticas comuns) | Marcas: liquidez ◎ a partir de 200%, ○ a partir de 100%; imobilização ○ até 100% (regras práticas comuns) | % の前の空白（ほかの文は空白なしに直っていた） |
| bf0a6a | A região entre a linha e o eixo | A região entre a curva e o eixo | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### ドイツ語（15 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 223282 | auf {0} Aktien aufgerundet | auf ein Vielfaches von {0} Aktien aufgerundet | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| b76661 | …al um die Achse gedreht: eine offene Kurve mit der Achse, eine geschlossene Kurve ihr Inneres (auf beiden Seiten der Achse die Hälfte auf… | …al um die Achse gedreht: bei einer offenen Kurve der Bereich zwischen ihr und der Achse, bei einer geschlossenen ihr Inneres (liegt sie auf beiden Seiten der Achse, die Hälfte auf… | 文法：「閉じた曲線をその内側」のように、文がつながっていない |
| c54603 | Die Laufzeit muss volle Monate ergeben: 35 oder 2,5 | Die Laufzeit muss volle Monate ergeben: 35 oder 2,5 Jahre | 年数の例に単位が無く、「35 か月」と読める |
| 09bff3 | Die Laufzeit muss volle Monate ergeben: 20 oder 2,5 | Die Laufzeit muss volle Monate ergeben: 20 oder 2,5 Jahre | 年数の例に単位が無く、「35 か月」と読める |
| 0f1fcd | …QCalc gebaut ist und was dieses Handy davon nutzen lässt. „Angaben kopi… | …QCalc gebaut ist und was es davon auf diesem Handy nutzen kann. „Angaben kopi… | 文法：lässt の使い方 |
| 47c18f | Konnte nicht gespeichert werden: Der Speicher des Handys ist vielleicht voll | Speichern nicht möglich: Der Speicher des Handys ist vielleicht voll | 主語の無い「Konnte nicht …」（計算の方は直っていた） |
| 8bcc87 | Konnte nicht gespeichert werden | Speichern nicht möglich | 同じ |
| 87fa13 | Konnte nicht berechnet werden | Nicht berechenbar | ほかの 20 文と同じ言い方に |
| 15db10 | Konnte nicht geprüft werden | Prüfung nicht möglich | 主語の無い「Konnte nicht …」 |
| bc341e | Konnte nicht zum Speicher addiert werden | Addieren zum Speicher nicht möglich | 同じ |
| c61fa8 | {0} Punkte ohne reellen Wert wurden weggelassen (der Wert ist näherungsweise) | {0} Punkte ohne reellen Wert wurden weggelassen (der Wert ist ein Näherungswert) | 文法：näherungsweise は副詞（1 点の文は 44 番で直した） |
| d84d33 | Die Antwort verwenden | Das Ergebnis verwenden | 計算の答えは「Ergebnis」（ほかの言語は直っていた） |
| 346e2c | Die Antwort kopieren | Das Ergebnis kopieren | 同じ |
| 482eab | Sinus eines Winkels (Bogenmaß oder Grad: der Chip oben) | Sinus eines Winkels (Bogenmaß oder Grad: die Schaltfläche oben) | 上のボタン（angle・AUTO など）はほかの文で「ボタン」になっている |
| bf0a6a | Der Bereich zwischen der Linie und der Achse | Der Bereich zwischen der Kurve und der Achse | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### イタリア語（13 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 223282 | arrotondato per eccesso a {0} azioni | arrotondato per eccesso a un multiplo di {0} azioni | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| b76661 | … volta attorno all’asse: una curva aperta con l’asse, una curva chiusa al suo interno (sui due lati dell’asse, la metà su un lato, quello che contiene l’altro quando si pieg… | … volta attorno all’asse: per una curva aperta, la regione tra essa e l’asse; per una curva chiusa, il suo interno (se sta sui due lati dell’asse, la metà su un lato, quella che contiene l’altra quando si pieg… | 文法：「閉じた曲線をその内側」のように、文がつながっていない |
| c54603 | La durata deve dare un numero intero di mesi: 35 o 2,5 | La durata deve dare un numero intero di mesi: 35 o 2,5 anni | 年数の例に単位が無く、「35 か月」と読める |
| 09bff3 | La durata deve dare un numero intero di mesi: 20 o 2,5 | La durata deve dare un numero intero di mesi: 20 o 2,5 anni | 年数の例に単位が無く、「35 か月」と読める |
| ee303c | …ignificative quante ne hanno i valori scritti (le meno numerose). | …ignificative quante ne ha il valore scritto che ne ha di meno. | 文法：「入力した値が持つ桁（いちばん少ない）」がつながっていない |
| 92bc43 | …: una divisione per 0, o troppo grande lungo il calcolo). Controllare i valori. | …: una divisione per 0, o un valore troppo grande durante il calcolo). Controlla i valori. | ほかの文と同じ呼びかけの形に（Controllare は命令書の形） |
| 36b94f | … riga sotto il risultato in scrittura e il risultato tenuto dopo =: che co… | … riga sotto il risultato mentre scrivi e sotto quello che resta dopo =: che co… | 「risultato in scrittura」は直訳で意味が通らない |
| 482eab | Seno di un angolo (radianti o gradi: il chip in alto) | Seno di un angolo (radianti o gradi: il pulsante in alto) | 上のボタン（angle・AUTO など）はほかの文で「ボタン」になっている |
| ec700e | Compressione: 2:1 o 50 % (la dimensione dopo) | Compressione: 2:1 o 50% (la dimensione dopo) | % の前の空白（ほかの文は空白なしに直っていた） |
| 793e95 | Limite del compleanno: {0} elementi in 2^{1}: P ≈ {2}; 50 % a circa {3} elementi | Limite del compleanno: {0} elementi in 2^{1}: P ≈ {2}; 50% a circa {3} elementi | % の前の空白（ほかの文は空白なしに直っていた） |
| 53c29c | …pponesi del metodo al 200 % (tasso garant… | …pponesi del metodo al 200% (tasso garant… | % の前の空白（ほかの文は空白なしに直っていた） |
| 9f6c1c | Segni: liquidità ◎ da 200%, ○ da 100%; copertura ○ fino a 100 % (regole pratiche comuni) | Segni: liquidità ◎ da 200%, ○ da 100%; copertura ○ fino a 100% (regole pratiche comuni) | % の前の空白（ほかの文は空白なしに直っていた） |
| bf0a6a | La regione tra la linea e l’asse | La regione tra la curva e l’asse | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### インドネシア語（34 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 223282 | dibulatkan ke atas menjadi {0} lembar | dibulatkan ke atas ke kelipatan {0} lembar | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| b76661 | …kali mengelilingi sumbu: kurva terbuka bersama sumbu, kurva tertutup di bagian dalamnya (di kedua sisi sumbu, separuh di satu sisi, sisi yang memu… | …kali mengelilingi sumbu: untuk kurva terbuka, daerah antara kurva dan sumbu; untuk kurva tertutup, bagian dalamnya (jika berada di kedua sisi sumbu, separuh di satu sisi, yaitu sisi yang memu… | 文法：「閉じた曲線をその内側」のように、文がつながっていない |
| c54603 | Jumlah tahun harus berupa bulan yang utuh: 35 atau 2,5 | Jangka waktu harus tepat dalam hitungan bulan: 35 atau 2,5 tahun | 年数の例に単位が無く、「35 か月」と読める |
| 09bff3 | Jumlah tahun harus berupa bulan yang utuh: 20 atau 2,5 | Jangka waktu harus tepat dalam hitungan bulan: 20 atau 2,5 tahun | 年数の例に単位が無く、「35 か月」と読める |
| ee303c | …atkan ke angka penting sebanyak yang dimiliki nilai yang diketik (yang paling sedikit). | …atkan ke angka penting sesuai nilai yang diketik dengan angka penting paling sedikit. | 文法：「入力した値が持つ桁（いちばん少ない）」がつながっていない |
| 36b94f | …ris kecil di bawah hasil yang sedang diketik dan hasil yang disimpan setelah =: bes… | …ris kecil di bawah hasil saat Anda mengetik dan hasil yang tetap tampil setelah =: bes… | 「入力中の答え」は直訳（答えは打ち込む物ではない） |
| 482eab | Sinus sudut (radian atau derajat: chip di atas) | Sinus sudut (radian atau derajat: tombol di atas) | 上のボタン（angle・AUTO など）はほかの文で「ボタン」になっている |
| 07f132 | Beberapa jawaban sesi ini dihitung dengan ini | Beberapa hasil sesi ini dihitung dengan ini | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 842820 | di jawaban | di hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| d84d33 | Gunakan jawaban | Gunakan hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 346e2c | Salin jawaban | Salin hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 150a8a | Dibuat dengan QCalc; setiap jawaban dihitung dengan mesin hitungnya | Dibuat dengan QCalc; setiap hasil dihitung dengan mesin hitungnya | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| b21aef | Tidak ada jawaban: {0}. Periksa nilai dan tandanya | Tidak ada hasil: {0}. Periksa nilai dan tandanya | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 89cdbe | Tidak ada jawaban real untuk nilai-nilai ini | Tidak ada hasil real untuk nilai-nilai ini | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 61c6f6 | Tidak dapat dihitung: tidak ditemukan jawaban | Tidak dapat dihitung: tidak ditemukan hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 827f32 | Belum ada jawaban untuk “{0}” | Belum ada hasil untuk “{0}” | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 92bc43 | …nghasilkan angka sebagai jawaban (akan tak hing… | …nghasilkan angka sebagai hasil (akan tak hing… | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 46a185 | Jawabannya bukan angka: {0} | Hasilnya bukan angka: {0} | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| ea802d | {0} langkah pertama bisa dilihat satu per satu; jawabannya setelah semua {1}. | {0} langkah pertama bisa dilihat satu per satu; hasilnya setelah semua {1}. | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| af220e | Ketuk elemen, wilayah, atau bagian jawaban: semuanya menyala bersama. | Ketuk elemen, wilayah, atau bagian hasil: semuanya menyala bersama. | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 3842ee | tidak di jawaban | tidak di hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 062072 | bagian dari jawaban | bagian dari hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 141bd2 | bukan bagian dari jawaban | bukan bagian dari hasil | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 351c25 | Ketuk suku jawaban atau sel: bingkai, suku, dan minterm menyala bersama. | Ketuk suku hasil atau sel: bingkai, suku, dan minterm menyala bersama. | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 2f5449 | Bingkai per detik (kosong: gambar diam) | Frame per detik (kosong: gambar diam) | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 810b6d | Diarsir: jawabannya. Anggota jawaban ditulis tebal. | Diarsir: hasilnya. Anggota hasil ditulis tebal. | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 577bc7 | Anggota jawaban ditulis tebal. | Anggota hasil ditulis tebal. | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 83295a | …tiap jalur kritis ada di jawaban; dengan yang t… | …tiap jalur kritis ada di hasil; dengan yang t… | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 06c810 | …is 0. Setiap langkah dan jawaban diperiksa pada… | …is 0. Setiap langkah dan hasil diperiksa pada… | 同じ画面の「hasil」「frame」とそろえる（練習問題の答えは jawaban のまま） |
| 553dec | File DWG tidak dapat dibaca: simpan gambar sebagai DXF di program CAD Anda („Simpan sebagai“ → DXF) lalu buka itu | File DWG tidak dapat dibaca: simpan gambar sebagai DXF di program CAD Anda (“Simpan sebagai” → DXF) lalu buka itu | ドイツ語の引用符 |
| dd7254 | …paling banyak sekitar 2–4 % (penerima men… | …paling banyak sekitar 2–4% (penerima men… | % の前の空白（ほかの文は空白なしに直っていた） |
| ec700e | Kompresi: 2:1 atau 50 % (ukuran sesudahnya) | Kompresi: 2:1 atau 50% (ukuran sesudahnya) | % の前の空白（ほかの文は空白なしに直っていた） |
| 53c29c | …n pajak Jepang metode 200 % (tarif jamina… | …n pajak Jepang metode 200% (tarif jamina… | % の前の空白（ほかの文は空白なしに直っていた） |
| bf0a6a | Daerah antara garis dan sumbu | Daerah antara kurva dan sumbu | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### 韓国語（25 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| d54276 | 배당·EPS·BPS 중 하나도 입력하세요 | 배당·EPS·BPS 중 하나도 함께 입력하세요 | 「하나도」だけだと「1 つも」と読みかける |
| 36b94f | 입력 중인 답과 = 뒤에 남은 답 아래에 작은 한 줄: 어떤 양인지(힘)와 SI 기본 단위로 나타낸 답(49 kg·m/s²). 단위가 맞지 않는 덧셈(1 m + 1 s)은 이 설정이 꺼져 있어도 알려 줍니다 | 입력하는 동안의 답과 = 뒤에 남은 답 아래에 작은 한 줄: 어떤 양인지(힘)와 SI 기본 단위로 나타낸 답(49 kg·m/s²). 단위가 맞지 않는 덧셈(1 m + 1 s)은 이 설정이 꺼져 있어도 알려 줍니다 | 「入力中の答え」は直訳 |
| d64e92 | 되돌리지 못한 변수·함수: {0}. 목록 › 내 정의에서 다시 만들어 주세요. | 되돌리지 못한 변수·함수: {0}. 목록 › 내 정의에서 다시 만드세요. | ほかの文と同じ「〜하세요」に |
| 290f98 | 넣지 않았습니다: 소수점이 {0}에서는 ‘,’, {1}에서는 ‘.’입니다. 먼저 한 가지로 맞춰 주세요 | 넣지 않았습니다: 소수점이 {0}에서는 ‘,’, {1}에서는 ‘.’입니다. 먼저 한 가지로 맞추세요 | ほかの文と同じ「〜하세요」に |
| f727ba | {0}: 0보다 크게 해 주세요 | {0}: 0보다 크게 입력하세요 | ほかの文と同じ「〜하세요」に |
| 823642 | 모든 행을 같은 개수로 해 주세요 | 모든 행을 같은 개수로 하세요 | ほかの文と同じ「〜하세요」に |
| 409baa | a와 b의 개수를 맞춰 주세요({0}와 {1}) | a와 b의 개수를 맞추세요({0}와 {1}) | ほかの文と同じ「〜하세요」に |
| 186dbe | f(a)와 f(b)를 다른 부호로 해 주세요(지금 {0}와 {1}) | f(a)와 f(b)를 다른 부호로 하세요(지금 {0}와 {1}) | ほかの文と同じ「〜하세요」に |
| 0f4ae1 | h는 x₀에서 끝으로 향하는 값으로 해 주세요 | h는 x₀에서 끝으로 향하는 값으로 하세요 | ほかの文と同じ「〜하세요」に |
| a5495a | {0}행의 합계를 1로 해 주세요(지금 {1}) | {0}행의 합계를 1로 하세요(지금 {1}) | ほかの文と同じ「〜하세요」に |
| 6d09f9 | 처음 분포의 합계를 1로 해 주세요 | 처음 분포의 합계를 1로 하세요 | ほかの文と同じ「〜하세요」に |
| 57e7c7 | 모든 행을 같은 개수로 해 주세요 | 모든 행을 같은 개수로 하세요 | ほかの文と同じ「〜하세요」に |
| f14245 | x와 y의 개수를 맞춰 주세요({0}와 {1}) | x와 y의 개수를 맞추세요({0}와 {1}) | ほかの文と同じ「〜하세요」に |
| 62f0f5 | 모든 군을 같은 크기(2~10)로 해 주세요 | 모든 군을 같은 크기(2~10)로 하세요 | ほかの文と同じ「〜하세요」に |
| 511b88 | 너무 오래 걸립니다: 시행 횟수를 줄여 주세요 | 너무 오래 걸립니다: 시행 횟수를 줄이세요 | ほかの文と同じ「〜하세요」に |
| 0bcda7 | 모든 행을 같은 비트 수로 해 주세요 | 모든 행을 같은 비트 수로 하세요 | ほかの文と同じ「〜하세요」に |
| 4139d7 | 경우가 너무 많습니다({0}번 또는 {1}초 초과): 범위를 줄여 주세요 | 경우가 너무 많습니다({0}번 또는 {1}초 초과): 범위를 줄이세요 | ほかの文と同じ「〜하세요」に |
| 814e2a | {0}: {1} 이상으로 해 주세요 | {0}: {1} 이상으로 하세요 | ほかの文と同じ「〜하세요」に |
| 839543 | {0}: {1} 이하로 해 주세요 | {0}: {1} 이하로 하세요 | ほかの文と同じ「〜하세요」に |
| d0eccf | {0}: 정수로 해 주세요 | {0}: 정수로 하세요 | ほかの文と同じ「〜하세요」に |
| e38de8 | 매수의 익절 주가는 진입보다 위로 입력하세요 | 매수의 익절 주가는 진입가보다 높게 입력하세요 | 「위로 入力」は不自然 |
| 540d0b | 매도의 익절 주가는 진입보다 아래로 입력하세요 | 매도의 익절 주가는 진입가보다 낮게 입력하세요 | 同じ |
| 4a1eab | 대용 증권은 수로 입력하세요 | 대용 증권의 금액은 수로 입력하세요 | 英語・日本語と同じく金額の事 |
| ec700e | 압축: 2:1 또는 50 %(압축 후 크기) | 압축: 2:1 또는 50%(압축 후 크기) | % の前の空白（ほかの文は空白なしに直っていた） |
| bf0a6a | 선과 축 사이의 영역 | 곡선과 축 사이의 영역 | 関数のグラフの線（ほかの 23 文は直っていて、この 1 文だけ残っていた） |

### スペイン語（24 文）

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 223282 | redondeado hacia arriba a {0} acciones | redondeado hacia arriba a un múltiplo de {0} acciones | 意味の誤り：「{0} 株になるまで切り上げ」と読める（{0} 株の倍数に切り上げ） |
| 9d61a4 | La línea se corta a sí misma sobre el eje: se divide ahí en lazos, se gira cada uno y se suman los sólidos | La curva se corta a sí misma sobre el eje: se divide ahí en lazos, se gira cada uno y se suman los sólidos | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 3b72bd | La línea se corta a sí misma sobre el eje: se divide ahí en lazos y se gira cada uno; los lazos forman el mismo sólido, que se cuenta una vez | La curva se corta a sí misma sobre el eje: se divide ahí en lazos y se gira cada uno; los lazos forman el mismo sólido, que se cuenta una vez | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| af4782 | La línea pasa sobre sí misma, así que la región interior no está clara | La curva pasa sobre sí misma, así que la región interior no está clara | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| b76661 | La región de la línea gira una vez alrededor del eje: una línea abierta con el eje, una línea cerrada su interior (a ambos lados d… | La región de la curva gira una vez alrededor del eje: en una curva abierta, la región entre ella y el eje; en una curva cerrada, su interior (si está a ambos lados d… | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 94c690 | La línea paramétrica o polar no tiene puntos en su intervalo: revisa el intervalo | La curva paramétrica o polar no tiene puntos en su intervalo: revisa el intervalo | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 06b55d | Para una línea paramétrica o… | Para una curva paramétrica o… | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 23bb69 | Una línea implícita no se puede convertir en sólido: dibuja y = f(x), o una línea paramétrica o polar | Una curva implícita no se puede convertir en sólido: dibuja y = f(x), o una curva paramétrica o polar | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 8fb39f | Las herramientas de área son para líneas y = f(x): una línea implícita no tiene | Las herramientas de área son para curvas y = f(x): una curva implícita no tiene | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 5f4360 | Dibuja primero una línea: y = f(x), o una línea paramétrica o polar | Dibuja primero una curva: y = f(x), o una curva paramétrica o polar | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| c13436 | La línea tiene huecos (sin valores reales en una parte de su intervalo): no se puede convertir en sólido | La curva tiene huecos (sin valores reales en una parte de su intervalo): no se puede convertir en sólido | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 66b2b5 | La línea está sobre el eje: al girarla no forma un sólido | La curva está sobre el eje: al girarla no forma un sólido | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 91dc25 | La línea va y vuelve a lo largo del eje, así que la región entre ella y el eje no está clara. Gira una línea cerrada, o un… | La curva va y vuelve a lo largo del eje, así que la región entre ella y el eje no está clara. Gira una curva cerrada, o un… | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 79323f | La línea se corta a sí misma, así que la región interior no está clara | La curva se corta a sí misma, así que la región interior no está clara | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 6e55be | Las secciones se levantan sobre una región entre líneas y = f(x). Para una línea paramétrica o polar, elige «Revolución». | Las secciones se levantan sobre una región entre curvas y = f(x). Para una curva paramétrica o polar, elige «Revolución». | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 2a6699 | A lo largo de la línea: V = π\|∫u² dw\| (u: distancia de la línea al eje, w: po… | A lo largo de la curva: V = π\|∫u² dw\| (u: distancia de la curva al eje, w: po… | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| bf0a6a | La región entre la línea y el eje | La región entre la curva y el eje | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| dc5d40 | La región dentro de la línea (a un lado del eje) | La región dentro de la curva (a un lado del eje) | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 830b64 | La línea está a ambos lados del eje y, al doblarla, los dos lados se cruzan: los dos juntos, a partir de la línea dibujada | La curva está a ambos lados del eje y, al doblarla, los dos lados se cruzan: los dos juntos, a partir de la curva dibujada | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 7e8076 | La línea está a ambos lados del eje: la mitad de un lado, que contiene al otro lado al doblarla | La curva está a ambos lados del eje: la mitad de un lado, que contiene al otro lado al doblarla | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 8e3efb | Estas herramientas son para líneas y = f(x): dibuja una primero (no para curvas paramétricas, polares o implícitas) | Estas herramientas son para curvas y = f(x): dibuja una primero (no para curvas paramétricas, polares o implícitas) | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 35b156 | Las herramientas de abajo son para líneas y = f(x); la longitud y el área de las curvas paramétricas y polares están arriba | Las herramientas de abajo son para curvas y = f(x); la longitud y el área de las curvas paramétricas y polares están arriba | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 831f50 | Las herramientas de abajo son para líneas y = f(x), no para curvas paramétricas, polares o implícitas | Las herramientas de abajo son para curvas y = f(x), no para curvas paramétricas, polares o implícitas | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |
| 079247 | Área: la línea se corta a sí misma, así que no se da el área | Área: la curva se corta a sí misma, así que no se da el área | 関数のグラフは「curva」（英語とほかの 7 言語は 40 番で直った。同じ文の中で línea と curva がまざっていた） |

### 英語（5 文）

| 前 | 後 | 理由 |
|---|---|---|
| an open curve with the axis, a closed curve inside it (…) | for an open curve, the region between it and the axis; for a closed curve, the region inside it (…) | 文がつながっていない |
| The region between the line and the axis | The region between the curve and the axis | ほかの文は curve に直っていた |
| Zoned: a byte a digit | Zoned: one byte per digit | 同じ文の Packed は「per byte」に直っていた |
| Tap point A on the graph (a curve or anywhere) | Tap point A on the graph (on a curve or anywhere) | 文法 |
| roughly a computer of today | roughly what a computer of today does | 1 秒の回数の事 |

## 説明書（アプリの文に合わせた）
- ドイツ・フランス・スペイン・韓国・中国語：グラフの「線」を「曲線」に（回転体と媒介変数・極座標の行）。「格子の線」「文の行」は残した。
- ドイツ・フランス・イタリア・ポルトガル・インドネシア語：上の「chip・puce」を「ボタン」に。
- フランス語：「monnaie」を「devise」に（35〜36 行を除く）。ドイツ語：残っていた「Telefone」を「Handys」に。

## 期待値を変えた試験
money-tools 6 件（理由 W40b：「100 株の倍数に」の文だけ。式と値は同じ）。

## 試験（流したものだけ）
- 短い検査：check.yml の node と python の段のうち 44 段が合格（型、単体 686 件、price-split、i18n-ids・meanings・forms、one-next8、formula-signs、説明書、ratchet）。money-tools は直した後に流し直して 10,613 件が合格。
- 画面：gfx200 10・algo200 10・previeweq210 7・caswrong210 5・link200 9・tablemonths210 6・last8231（ドイツ・フランス語）35・next8（ドイツ・中国語）13、すべて合格。Giac と エンジンは PC の qemu の上。
- **流していない・終わっていない物**：ratchet-guard（途中で止めた。`--ids` の分は合格）、mutate-core（分け方の指定が要るので、手元では流していない）、avgtarget210（300 秒で時間切れ。結果なし）、全体試験、20 万桁、実機。直した中国語の式を画面で目で見ることもしていない（文と試験だけ）。

## 12-27 23:18 の頼み：合流（追記）
- feature/next-40 の 69edf6a7c と、2.3.1 の最後の版 e97ab228 を合流した。ぶつかったのは、訳 7 ファイル・説明書 2 つ・core/src/tree.ts と、作り直す物。
- 決めた所：`tree.ts` は両方を残す（時刻の略と、NPR を断らない CU-1）。フランス語の「148 monnaies」は、40 番でそろえた「devises」に（新しい機能の文と説明書の 3 行）。中国語 lerp の「線性亮度」は実装8 の「線性光」に。ほかは、片方だけが変えた物をそのまま。
- 「%」の前の空白は feature-next-40b-percent.md。
