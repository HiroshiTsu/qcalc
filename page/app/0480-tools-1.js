  // ---------------------------------------------------------------- tools
  // "Tools" (1.12.0): every tool in one place, found by what one wants to do. A search box on top
  // (the words of all ten languages find a tool, whatever the language of the page: VAT,
  // Mehrwertsteuer, IVA …), the tools used last, then the tools by purpose. A group without tools
  // yet is not shown. Each tool: [id, group, icon, name, what it does (one line), words to find it by,
  // how to open it]. Graph tools are listed too, so that "volume" also finds the solid of revolution.
  const TOOL_GROUPS = [['shop', tr('t.shopping.96a0dc', 'Shopping', '買い物')], ['money', tr('t.money.1dc043', 'Money', 'お金')], ['invest', tr('t.stocks-and-investing.93f54d', 'Stocks and investing', '株・投資')], ['time', tr('t.dates-and-times.4fae1a', 'Dates and times', '日付と時間')],
    ['convert', tr('t.conversion.9151f8', 'Conversion', '換算')], ['geo', tr('t.shapes-and-volumes.31fa72', 'Shapes and volumes', '図形と体積')], ['data', tr('t.data.e5e429', 'Data', 'データ')], ['learn', tr('t.study.14143a', 'Study', '学習')],
    ['it', tr('t.it-and-computing.ec669b', 'IT and computing', 'IT・情報')]]; // ((2.0.0) the math of IT exams and of work in IT: it.js)
  const TOOLS = [
    // 1.12.0 (C2): conversion
    ['convert', 'convert', '⇄', tr('t.convert-units-and-currencies.7e4c55', 'Convert units and currencies', '単位・通貨の換算'), tr('t.length-weight-volume.8348cf', 'Length, weight, volume, temperature, fuel economy, currencies…', '長さ・重さ・体積・温度・燃費・通貨など'),
      'convert conversion unit units currency exchange mile km inch feet pound kg celsius fahrenheit fuel mpg 換算 変換 単位 通貨 為替 マイル インチ フィート ポンド 摂氏 華氏 燃費 尺 坪 升 かんさん たんい umrechnen Einheit Währung convertir unidad moneda convertir unité devise 변환 단위 환율 통화 換算 單位 貨幣 匯率 convertire conversione unità valuta cambio pollici converter conversão unidade moeda câmbio polegada konversi ubah satuan mata uang kurs inci gasoline petrol calorie calories energy tatami ガソリン カロリー エネルギー 畳 Benzin Kalorien gasolina calorías essence 휘발유 칼로리 汽油 卡路里 benzina calorias bensin kalori',
      () => openConverter()],
    // ((1.22.0, 6) the programmer's page of keys: turned on (it is a setting) and opened)
    ['prog', 'convert', '⌗', tr('t.programmer-keys-bits.8af075', 'Programmer keys (bits)', 'プログラマー向けのキー（ビット）'), tr('t.and-or-xor-not-shifts-the.edd8f0', 'AND, OR, XOR, NOT, shifts; the answer in 16, 10, 8 and 2 with its bits', 'AND・OR・XOR・NOT・シフト。答えを 16・10・8・2 進とビットで'),
      'programmer bits bit binary hexadecimal hex octal and or xor not shift complement mask 2進 16進 8進 ビット プログラマー 論理演算 シフト 補数 マスク Bits binär hexadezimal Verschiebung binario hexadecimal desplazamiento binaire hexadécimal décalage binario esadecimale binário hexadecimal biner heksadesimal 비트 2진수 16진수 시프트 位元 二進位 十六進位 移位',
      () => openProgKeys()],
    // 1.12.0 (C4): statistics
    // 1.12.0 (D5): calculation notes (the tool is free; more memos and saving them: the gate 'notes')
    ['memo', 'data', '📝', tr('t.calculation-notes.3f9344', 'Calculation notes', '計算メモ'), tr('t.a-calculation-on-each-line.4752f6', 'A calculation on each line with its result; names, totals, units and currencies', '1 行ずつ計算し、結果を右に表示。名前・合計・単位・通貨も使えます'),
      'notes memo notepad calculation sheet lines budget total sum variables names list 計算メモ メモ 計算 合計 名前 変数 家計 予算 一覧 めも けいさん Notizen Rechenblatt Summe notas cálculo suma notes calcul somme 계산 메모 합계 計算筆記 備忘 總計 appunti note somma anotações soma notas catatan hitungan jumlah',
      () => openNotesTool()],
    ['stats', 'data', '📊', tr('t.statistics.2086b2', 'Statistics', '統計'), tr('t.mean-standard-deviation.462824', 'Mean, standard deviation, histogram; regression; probability distributions', '平均・標準偏差・ヒストグラム、回帰、確率分布'),
      'distribution normal binomial poisson student chi square probability density cumulative quantile percentile histogram box plot whisker outlier csv polynomial fit 確率分布 正規分布 二項分布 ポアソン分布 t分布 カイ二乗分布 確率 密度 累積 分位点 ヒストグラム 度数分布 箱ひげ図 外れ値 多項式 近似曲線 Verteilung Normalverteilung Binomialverteilung Wahrscheinlichkeit Histogramm Boxplot Ausreißer distribución normal binomial probabilidad histograma diagrama de caja atípico distribution loi normale binomiale probabilité histogramme boîte à moustaches aberrant 분포 정규분포 이항분포 확률 히스토그램 상자그림 이상치 分佈 常態分佈 二項分佈 機率 直方圖 盒鬚圖 離群值 statistics stats mean average median mode standard deviation variance quartile regression correlation trend least squares data 統計 平均 中央値 最頻値 標準偏差 分散 四分位 回帰 相関 決定係数 最小二乗 データ 散布図 へいきん ちゅうおうち とうけい Statistik Mittelwert Durchschnitt Median Standardabweichung Varianz Quartil Regression Korrelation Daten estadística media promedio mediana moda desviación varianza cuartil regresión correlación datos statistiques moyenne médiane mode écart-type variance quartile régression corrélation données 통계 평균 중앙값 최빈값 표준편차 분산 사분위 회귀 상관 데이터 統計 平均 中位數 眾數 標準差 變異數 四分位 迴歸 相關 資料 statistica media mediana deviazione standard varianza regressione distribuzione probabilità istogramma estatística média desvio padrão variância regressão distribuição probabilidade statistik rata-rata simpangan baku varians regresi distribusi peluang grades marks scores test score 成績 テスト 点数 平均点 Noten calificaciones notas notes scolaires 성적 voti escolares nilai rapor',
      () => openStatsTool()],
    // 1.12.0 (C1): everyday calculations
    ['price', 'shop', '🏷', tr('t.price-discount-and-tax.5d36b8', 'Price: discount and tax', '値段：割引と税'), tr('t.tax-included-or-not-a.4d8660', 'Tax included or not, a discount (also two), rounding', '税込・税抜、割引（2 回も）、端数の扱い'),
      'price tax vat sales discount off percent sale shopping 値段 消費税 税込 税抜 税 割引 値引き 割 セール ぜいこみ わりびき Preis Mehrwertsteuer MwSt Steuer Rabatt precio IVA impuesto descuento prix TVA taxe remise réduction 가격 부가세 세금 할인 價格 營業稅 稅 折扣 prezzo sconto imposta tassa saldi preço desconto imposto promoção harga diskon pajak PPN half 50% 半額 定価 値下げ zum halben mitad de moitié 반값 半價 metà metade do setengah',
      () => openPriceTool()],
    ['percent', 'shop', '%', tr('t.percentages.8c2dd5', 'Percentages', '割合'), tr('t.a-is-what-of-b-the-change.8d3b8c', 'A is what % of B, the change from A to B', 'A は B の何 %、増減率'),
      'percent percentage ratio change increase decrease rate 割合 パーセント 何% 増減率 増加率 比率 わりあい Prozent Anteil Änderung porcentaje cambio pourcentage variation 퍼센트 비율 증감률 百分比 比例 增減率 percentuale aumento diminuzione variazione porcentagem percentual redução variação persen persentase kenaikan penurunan perubahan tip gratuity markup margin チップ 心付け 利益率 粗利 粗利率 原価率 Trinkgeld Marge propina margen pourboire marge 팁 마진 小費 毛利 mancia margine gorjeta margem',
      () => openPercentTool()],
    ['unitprice', 'shop', '⚖', tr('t.unit-price-which-is-cheaper.5580c5', 'Unit price: which is cheaper', '単価の比較'), tr('t.price-per-100-g-100-ml-or.6c8c00', 'Price per 100 g, 100 mL or piece', '100 g・100 mL・1 個あたりの値段で比べる'),
      'unit price cheaper compare per gram kilogram litre 単価 比較 どっちが安い グラム たんか Grundpreis Preisvergleich precio unitario comparar prix unitaire comparer 단가 비교 單價 比較 prezzo unitario al chilo confrontare preço unitário por quilo comparar mais barato harga satuan per kilo bandingkan lebih murah',
      () => openUnitPriceTool()],
    ['split', 'shop', '👥', tr('t.split-the-bill.44f815', 'Split the bill', '割り勘'), tr('t.each-person-s-share-rounded.e4dbca', 'Each person’s share, rounded', '1 人分（端数の扱い）'),
      'split bill share people each restaurant 割り勘 わりかん 人数 1人あたり Rechnung teilen dividir la cuenta partager l’addition 더치페이 분담 平分 AA 分攤 dividere il conto a testa dividir a conta rachar por pessoa bagi tagihan patungan per orang tip チップ Trinkgeld propina pourboire 팁 小費 mancia gorjeta',
      () => openSplitTool()],
    ['loan', 'money', '🏠', tr('t.loan.36c71e', 'Loan', 'ローン'), tr('t.monthly-payment-interest-in.285b76', 'Monthly payment, total interest, table', '毎月の返済額、利息の合計、返済表'),
      'loan mortgage payment monthly interest repayment ローン 住宅ローン 返済 毎月 利息 元利均等 元金均等 ろーん Kredit Darlehen Rate Zinsen préstamo hipoteca cuota intereses prêt crédit mensualité intérêts 대출 상환 이자 貸款 房貸 還款 利息 prestito mutuo rata interessi rimborso empréstimo financiamento parcela prestação juros pinjaman kredit cicilan angsuran bunga KPR',
      () => openLoanTool()],
    ['savings', 'money', '🐷', tr('t.savings-and-compound.b04ce3', 'Savings and compound interest', '積立と複利'), tr('t.what-a-monthly-saving-grows.0affde', 'What a monthly saving grows to', '毎月の積立がいくらになるか'),
      'savings compound interest deposit invest grow 積立 複利 貯金 預金 利息 つみたて Sparen Zinseszins ahorro interés compuesto épargne intérêts composés 적금 복리 저축 儲蓄 複利 存款 risparmio interesse composto deposito poupança juros compostos investimento tabungan bunga majemuk investasi',
      () => openSavingsTool()],
    // 1.16.0 (feature/trading-tools): stocks and investing; [7]: the key of QCalc Pro when it is not the tool's own
    ['pnl', 'invest', '💹', tr('t.stock-profit-and-loss.806fd9', 'Stock profit and loss', '株の損益と税'), tr('t.profit-or-loss-with-the-fees.853803', 'Profit or loss with the fees and the tax (tax-free too)', '手数料と税（NISA も）を入れた損益'),
      'stock stocks share shares profit loss gain trade fee commission tax nisa capital gains break even 株 損益 利益 損失 売買 手数料 税 譲渡益 nisa ニーサ 損益分岐 かぶ そんえき Aktie Gewinn Verlust Gebühr Steuer Abgeltungsteuer acción ganancia pérdida comisión impuesto action gain perte frais impôt plus-value 주식 손익 수익 수수료 세금 股票 損益 獲利 手續費 稅 azioni guadagno perdita plusvalenza commissione imposta ações lucro prejuízo corretagem imposto saham untung rugi laba biaya pajak',
      () => openPnlTool()],
    ['avgcost', 'invest', '➗', tr('t.average-cost.8b719d', 'Average cost', '平均取得単価'), tr('t.the-average-of-several-buys.b7780b', 'The average of several buys, and how to reach a target average', '何回かの買いの平均と、目標の平均にする買い方'),
      'average cost price shares buys dollar cost averaging down up target 平均取得単価 取得単価 平均 買い増し ナンピン 難平 目標 へいきん なんぴん Durchschnittskurs Einstandskurs Nachkauf precio medio promedio compra coût moyen prix de revient 평단가 평균단가 물타기 平均成本 均價 攤平 prezzo medio di carico azioni preço médio ações compra harga rata-rata saham pembelian',
      () => openAvgCostTool()],
    ['margin', 'invest', '🛡', tr('t.margin-maintenance-ratio.75d12a', 'Margin: maintenance ratio', '信用取引：維持率と追証'), tr('t.the-maintenance-ratio-and.01d4ea', 'The maintenance ratio and the price of a margin call', '委託保証金維持率と、追証になる株価'),
      'margin trading account maintenance ratio call collateral short long leverage 信用取引 信用 維持率 委託保証金 保証金 追証 追加保証金 代用 建玉 買建 売建 空売り しんよう ついしょう Margin Nachschuss Sicherheiten Leerverkauf margen llamada de margen garantía venta en corto marge appel de marge garantie vente à découvert 신용거래 증거금 유지율 마진콜 반대매매 融資 融券 保證金 維持率 追繳 margine conto a margine vendita allo scoperto margem venda a descoberto akun margin jual kosong',
      () => openMarginTool(), 'trading'],
    ['possize', 'invest', '🎯', tr('t.position-size-from-a-stop.65a900', 'Position size from a stop', '損切りから株数'), tr('t.shares-for-the-loss-you.2c2739', 'Shares for the loss you allow, and risk:reward', '許す損失からの株数とリスクリワード'),
      'position size sizing risk stop loss cut reward ratio shares lot trading 損切り ロスカット 株数 資金管理 リスク リスクリワード 利確 単元 そんぎり Positionsgröße Risiko Stop-Loss tamaño de posición riesgo stop taille de position risque stop 손절 포지션 리스크 손익비 停損 部位 風險 報酬 dimensione della posizione rischio tamanho da posição risco ukuran posisi risiko',
      () => openPosSizeTool(), 'trading'],
    ['yield', 'invest', '📈', tr('t.yield-per-pbr-growth.00136d', 'Yield, PER, PBR, growth', '利回り・PER・PBR・複利'), tr('t.dividend-yield-per-pbr.168046', 'Dividend yield, PER, PBR, compound growth and saving', '配当利回り・PER・PBR、複利と積立の伸び'),
      'dividend yield per pbr pe ratio p/e p/b roe eps bps book value compound growth cagr invest saving 配当 利回り 株価収益率 株価純資産倍率 自己資本利益率 複利 積立 年平均成長率 はいとう りまわり Dividende Rendite KGV KBV Zinseszins Wachstum dividendo rentabilidad crecimiento interés compuesto dividende rendement croissance intérêts composés 배당 수익률 복리 성장률 股利 殖利率 本益比 股價淨值比 複利 成長率 dividendo rendimento crescita crescimento dividen imbal hasil pertumbuhan',
      () => openYieldTool()],
    ['carry', 'invest', '📆', tr('t.margin-interest-and-lending.738625', 'Margin interest and lending fee', '金利・貸株料（日割り）'), tr('t.the-cost-of-holding-a-margin.a644b4', 'The cost of holding a margin position, by the day', '信用取引の建玉を持つ費用を日割りで'),
      'margin interest lending fee borrow short cost days daily carry 金利 買方金利 貸株料 日歩 日割り 信用 費用 きんり かしかぶりょう Sollzins Leihgebühr Zinsen interés préstamo de valores comisión intérêts frais d\'emprunt 이자 대주 수수료 融資利息 借券費 利息 interessi prestito titoli commissione juros aluguel de ações taxa bunga pinjam saham biaya',
      () => openCarryTool(), 'trading'],
    ['fxstock', 'invest', '💱', tr('t.foreign-stocks-in-your-money.633222', 'Foreign stocks in your money', '外国株を自国通貨で'), tr('t.value-and-profit-with-the.b4e79a', 'Value and profit with the exchange rate, split into price and rate', '為替レートで評価額と損益（株価と為替の分）'),
      'foreign stock us stocks exchange rate currency dollar profit fx 外国株 米国株 海外株 為替 円 ドル 為替差益 為替差損 がいこくかぶ かわせ ausländische Aktien Wechselkurs acciones extranjeras tipo de cambio actions étrangères taux de change 해외주식 미국주식 환율 外國股票 美股 匯率 azioni estere cambio valuta ações estrangeiras câmbio saham luar negeri kurs',
      () => openFxStockTool()],
    ['date', 'time', '📅', tr('t.dates.842b7b', 'Dates', '日付'), JA ? '日数の差、○日後、年齢、和暦・干支' : tr('t.days-between-n-days-after.3247c2', 'Days between, n days later, age', '日数の差、○日後、年齢'),
      'date days between after before age birthday calendar weekday 日付 日数 何日後 何日前 年齢 誕生日 曜日 和暦 西暦 元号 干支 ひづけ Datum Tage Alter fecha días edad date jours âge 날짜 일수 나이 日期 天數 年齡 data giorni età compleanno calendario dias idade aniversário calendário tanggal hari umur usia ulang tahun kalender deadline due countdown 締切 締め切り 期限 あと何日 記念日 Frist límite cuenta atrás échéance 마감 截止 scadenza prazo tenggat',
      () => openDateTool()],
    ['time', 'time', '⏱', tr('t.times.4b0f91', 'Times', '時間'), tr('t.h-mm-plus-or-minus-hours.3b69de', 'h:mm plus or minus, hours worked and pay', '時:分の足し引き、勤務時間と給料'),
      'time hours minutes add work shift wage pay hourly 時間 時刻 勤務時間 時給 給料 休憩 じかん Zeit Stunden Arbeitszeit Stundenlohn tiempo horas jornada salario temps heures travail salaire 시간 근무 시급 時間 工時 時薪 ora ore minuti turno paga hora horas minutos jornada salário waktu jam menit kerja upah gaji overtime payroll 残業 残業代 給与 バイト代 Überstunden extra supplémentaires 야근 加班 straordinari extras lembur',
      () => openTimeTool()],
    ['flat', 'geo', '📐', tr('t.flat-shapes.1dc81f', 'Flat shapes', '平面の図形'), tr('t.area-and-perimeter-of-a.677aff', 'Area and perimeter of a circle, rectangle, triangle, trapezoid…', '円・長方形・三角形・台形などの面積と周の長さ'),
      'area perimeter circle rectangle triangle trapezoid ellipse sector polygon 面積 周 円 長方形 三角形 台形 楕円 扇形 めんせき えん さんかくけい Fläche Umfang Kreis Rechteck Dreieck Trapez área perímetro círculo rectángulo triángulo aire périmètre cercle rectangle triangle 넓이 둘레 원 직사각형 삼각형 面積 周長 圓 長方形 三角形 梯形 perimetro cerchio rettangolo triangolo trapezio perímetro círculo retângulo triângulo trapézio luas keliling lingkaran persegi panjang segitiga trapesium land lot 土地 敷地 Grundstück terreno terrain 땅 tanah',
      () => openShapes(2)],
    ['solids', 'geo', '🧊', tr('t.solids.5cbc19', 'Solids', '立体の図形'), tr('t.volume-and-surface-of-a.5632f9', 'Volume and surface of a sphere, cylinder, cone, box, pyramid…', '球・円柱・円錐・直方体・角錐などの体積と表面積'),
      'volume surface sphere cylinder cone cube box pyramid frustum torus pipe weight density 体積 表面積 球 円柱 円錐 直方体 立方体 角錐 円錐台 パイプ 重さ 密度 たいせき Volumen Oberfläche Kugel Zylinder Kegel Quader Pyramide Gewicht volumen superficie esfera cilindro cono pirámide peso volume surface sphère cylindre cône pyramide poids 부피 겉넓이 구 원기둥 원뿔 무게 體積 表面積 球 圓柱 圓錐 重量 sfera cilindro cono cubo piramide superficie peso esfera pirâmide superfície bola tabung silinder kerucut kubus limas luas permukaan berat',
      () => openShapes(3)],
    ['tanks', 'geo', '🛢', tr('t.tanks-liquid-and-level.8102de', 'Tanks: liquid and level', '容器の液量'), tr('t.amount-of-liquid-from-its.947b50', 'Amount of liquid from its height in a tank, and the height for an amount', 'タンクの液面の高さから液量、液量から高さ'),
      'tank liquid level height amount litre liter fuel water oil container タンク 容器 液量 液面 水位 灯油 たんく えきりょう Tank Füllstand Flüssigkeit Liter tanque depósito nivel líquido litros réservoir cuve niveau liquide litres 탱크 용기 수위 액량 油槽 水塔 液位 容量 serbatoio cisterna livello liquido litri tanque reservatório nível líquido litros tangki tandon cairan gasoline petrol ガソリン Benzin gasolina essence 휘발유 汽油 benzina bensin',
      () => openShapes(4)],
    ['sections', 'geo', '📏', tr('t.volume-from-measured-values.19beec', 'Volume from measured values', '測った値から体積'), tr('t.cross-sections-or-a-grid-of.205271', 'Cross sections or a grid of heights (earthwork, ponds)', '断面積の表や、格子の点の高さから（土量・池など）'),
      'cross section measured earthwork soil grid heights simpson average end area 断面 土量 点高法 平均断面法 シンプソン 盛土 切土 どりょう Querschnitt Erdmasse Aushub sección transversal movimiento de tierras profil en travers cubature terrassement 단면 토량 斷面 土方 sezione trasversale volume di terra scavo seção transversal terraplenagem escavação penampang melintang volume tanah galian',
      () => openSections()],
    ['revolution', 'geo', '🔄', tr('t.solid-of-revolution-graph.a453a4', 'Solid of revolution (graph)', '回転体（グラフ）'), tr('t.turn-the-region-between-two.1d9937', 'Turn the region between two curves around an axis', '2 つの曲線の間を軸のまわりに回した立体'),
      'revolution solid rotate axis washer shell volume make 回転体 回転 体積 軸 立体 立体にする かいてんたい りったい Rotationskörper Drehkörper Körper Volumen sólido de revolución sólido volumen solide de révolution solide volume 회전체 입체 부피 旋轉體 立體 體積 solido di rotazione sólido de revolução benda putar',
      () => openRevolutionTool()],
    // 1.12.0 (D2, QCalc Pro): a solid from a measured profile
    // (2.0.0, group 4) CAD drawings and models
    // ((2.0.0, items 28–31) its gate is the tool's own: QCalc Pro, tried once for free (cadOk); the key 'cad_tool' is not a gate)
    ['cad', 'geo', '🗂', tr('t.cad-drawings-and-models.90db13', 'CAD drawings and models', 'CAD の図面とモデル'), tr('t.open-dxf-svg-stl-obj-ply.804c8e', 'Open DXF, SVG, STL, OBJ, PLY, STEP and IGES files: layers, 3D, cuts, measuring', 'DXF・SVG・STL・OBJ・PLY・STEP・IGES を開く：レイヤー、3D、断面、計測'),
      'cad dxf svg stl obj ply step stp iges igs mesh model 3d drawing drawings plan blueprint layer layers units insunits autocad librecad jw_cad inkscape fusion freecad blender 3d printer vector open file measure measuring distance diameter hole area volume weight section cut 図面 製図 CAD レイヤー 単位 ベクター ファイルを開く 3D モデル メッシュ 3D プリンター 計測 寸法 距離 直径 穴 面積 体積 重さ 断面 Zeichnung Modell plano dibujo modelo dessin plan modèle 도면 모델 圖面 模型 disegno modello desenho modelo planta gambar model',
      () => openCAD(), 'cad_tool'],
    // ((2.0.0, item 33) AR measuring with the camera (ARCore): the distance and the height free; floors and boxes QCalc Pro ('ar_work', 12-07 23:58)
    ['ar', 'geo', '📷', tr('t.ar-measuring-camera.fe2c6d', 'AR measuring (camera)', 'AR 計測（カメラ）'), tr('t.distance-height-floor-area.33ec31', 'Distance, height, floor area and boxes (volume, weight) with the camera', 'カメラで距離・高さ・床の面積・箱（体積・重さ）を測る'),
      'ar augmented reality arcore camera measure measuring tape measure distance length height floor area room box volume weight size dimensions width depth 拡張現実 AR カメラ 計測 測る 巻き尺 メジャー 距離 長さ 高さ 床 面積 部屋 箱 体積 重さ 寸法 幅 奥行き かくちょうげんじつ けいそく Kamera messen Maßband Entfernung Höhe Bodenfläche Raum Kiste Volumen realidad aumentada cámara medir cinta métrica distancia altura superficie habitación caja réalité augmentée caméra mesurer mètre ruban distance hauteur surface pièce boîte 증강현실 카메라 측정 줄자 거리 높이 바닥 면적 상자 부피 擴增實境 相機 測量 捲尺 距離 高度 地板 面積 箱子 體積 realtà aumentata fotocamera misurare metro distanza altezza superficie scatola realidade aumentada câmera medir trena distância altura área caixa realitas tertambah kamera mengukur meteran jarak tinggi luas lantai kotak',
      () => openAR(), 'ar'],
    ['profile', 'geo', '🏺', tr('t.solid-from-a-profile.6abbc0', 'Solid from a profile', '輪郭から回転体'), tr('t.positions-and-diameters.04141a', 'Positions and diameters along an axis: volume, capacity, weight, surface', '軸に沿った位置と直径から：体積・容量・重さ・表面積'),
      'profile solid revolution turned part shaft vase pot cup capacity weight lathe pottery shrinkage 輪郭 回転体 旋盤 軸 段付き 花瓶 壺 コップ 器 容量 重さ 陶芸 収縮 りんかく Profil Drehteil Welle Vase Topf Volumen Gewicht Töpfern Schwindung perfil pieza torneada eje jarrón vasija capacidad peso cerámica contracción profil pièce tournée arbre vase pot capacité poids poterie retrait 윤곽 회전체 선반 축 꽃병 도자기 용량 무게 수축 輪廓 旋轉體 車床 軸 花瓶 陶藝 容量 重量 收縮 profilo pezzo tornito albero vaso perfil peça torneada eixo profil benda bubut poros vas',
      () => openProfileTool()],
    // ((2.0.0, group 2, item 10) a ruler and a protractor on the screen, set with a coin (free)
    ['ruler', 'geo', '📏', tr('t.ruler-and-protractor-on-the.209062', 'Ruler and protractor on the screen', '画面の定規・分度器'), tr('t.set-once-with-a-coin-measure.674ad9', 'Set once with a coin; measure a length or an angle and use it in Shapes, tanks, the notes or the history', '硬貨で一度大きさを合わせれば、長さや角度を測って、図形・容器・メモ・履歴で使えます'),
      'ruler protractor screen measure length angle mm cm inch coin calibrate on screen tape measure scale 定規 ものさし 分度器 画面 測る 長さ 角度 ミリ センチ インチ 硬貨 1円玉 合わせる じょうぎ ぶんどき Lineal Winkelmesser Bildschirm messen regla transportador pantalla règle rapporteur écran 자 각도기 화면 尺 量角器 螢幕 righello goniometro schermo régua transferidor tela penggaris busur derajat layar',
      () => openIT('ruler')],
    ['area2d', 'geo', '📈', tr('t.area-and-length-in-a-graph.7ad0f3', 'Area and length in a graph', 'グラフの面積・長さ'), tr('t.area-between-curves-and-the.e371c0', 'Area between curves and the length of a curve', '曲線の間の面積、曲線の長さ'),
      'area integral between curves length curve graph 面積 積分 曲線 長さ めんせき Fläche Integral Kurvenlänge área integral longitud de curva gráfica gráfico aire intégrale longueur 넓이 적분 곡선 길이 面積 積分 曲線 長度 area integrale tra curve lunghezza área entre curvas comprimento luas integral kurva panjang',
      () => openAreaTool()],
    // 1.18.0 (②): physics formulas (free; your own formulas saved: the key physics_own)
    ['physics', 'learn', '⚛', tr('t.physics-formulas.bb972f', 'Physics formulas', '物理の公式'), tr('t.46-formulas-the-quantity-you.c4c075', '46 formulas: the quantity you want from the others, with units and checks', '46 の公式：分かっている値から知りたい量を求めます。単位つきで、検算もします'),
      'physics formula formulas mechanics velocity acceleration force energy work power momentum pendulum gravity gas heat wave frequency refraction doppler lens ohm voltage current resistance capacitor coulomb lorentz photon 物理 公式 力学 速度 加速度 力 運動方程式 エネルギー 仕事 仕事率 運動量 振り子 万有引力 気体 熱量 波 振動数 屈折 ドップラー レンズ オーム 電圧 電流 抵抗 コンデンサー クーロン ローレンツ 光子 ぶつり こうしき Physik Formel Kraft Energie física fórmula fuerza energía fricción rozamiento capacitor condensador voltaje tensión physique formule force énergie 물리 공식 힘 에너지 物理 公式 力 能量 fisica formula forza energia tensione resistenza física fórmula força tensão resistência fisika rumus gaya energi tegangan hambatan',
      () => openPhysicsTool()],
    // 1.18.0 (⑤): practice problems (free; printing them for a class: the key practice_print)
    ['practice', 'learn', '✏️', tr('t.practice-problems.deb54a', 'Practice problems', '練習問題'), tr('t.equations-derivatives-and-it.2f49fe', 'Equations, derivatives and IT math (bases, two’s complement, probability, availability, subnets, queues) at three levels: the engine checks your answer', '方程式・微分・IT の数学（基数変換・2 の補数・確率・稼働率・サブネット・待ち行列）を 3 段階で：答えはエンジンが確かめます'),
      'binary decimal hexadecimal base conversion two’s complement probability dice bayes availability mtbf subnet hosts broadcast queue m/m/1 utilization 基数変換 2 進数 16 進数 補数 確率 さいころ ベイズ 稼働率 サブネット ホスト数 ブロードキャスト 待ち行列 利用率 practice problems exercise quiz drill test homework equation linear quadratic derivative differentiate solve answer check hint teacher print worksheet 練習 問題 練習問題 ドリル テスト 宿題 方程式 一次方程式 二次方程式 微分 導関数 答え合わせ ヒント 先生 プリント れんしゅう もんだい Übung Aufgaben Gleichung Ableitung práctica ejercicios ecuación derivada exercices entraînement équation dérivée 연습 문제 방정식 미분 練習 題目 方程式 微分 esercizi equazione derivata exercícios equação latihan soal persamaan turunan',
      () => openPracticeTool()],
    // ((2.0.0, group 1) IT and computing: it.js, free (the reviewer's rules of 12-06: what is learnt is free)
    // (2.0.0, item 27) the index of IT math
    ['itmath', 'it', '🗺', tr('t.it-math-the-index.386fba', 'IT math: the index', 'IT の数学：目次'), tr('t.the-fields-of-computing-each.c1d3f0', 'The fields of computing, each with its tools, the cards of its math and practice problems', '情報の分野ごとに、道具・数学のカード・練習問題'),
      'it math index fields contents syllabus computing information technology exam fundamental applied information technology engineer study map 目次 分野 IT の数学 情報 数学 基本情報 応用情報 情報処理 試験 勉強 学習 一覧 Informatik Mathematik informática matemáticas informatique mathématiques 정보 수학 資訊 數學 informatica matematica matemática informatika matematika',
      () => openITIndex()],
    ['sets', 'it', '∪', tr('t.sets-and-venn-diagrams.40815d', 'Sets and Venn diagrams', '集合とベン図'), tr('t.complement-power-set-and.70cf72', '∪ ∩ − Δ, complement, ∈ ⊆, power set and product, with a Venn diagram', '∪・∩・差・対称差・補集合・∈・⊆・べき集合・直積とベン図'),
      'set sets union intersection difference symmetric complement venn diagram subset element power product cardinality 集合 和集合 積集合 共通部分 差集合 対称差 補集合 ベン図 部分集合 真部分集合 要素 べき集合 直積 要素の数 しゅうごう べんず Menge Vereinigung Schnittmenge Differenz Komplement Venn-Diagramm Teilmenge Potenzmenge conjunto unión intersección diferencia complemento diagrama de Venn subconjunto ensemble union intersection différence complémentaire diagramme de Venn sous-ensemble 집합 합집합 교집합 차집합 여집합 벤다이어그램 부분집합 集合 聯集 交集 差集 補集 文氏圖 子集 insieme unione intersezione differenza complemento diagramma di Venn conjunto união interseção diferença complemento diagrama de Venn himpunan gabungan irisan selisih komplemen diagram Venn',
      () => openIT('sets')],
    ['logic', 'it', '∧', tr('t.logic-and-truth-tables.b0e102', 'Logic and truth tables', '論理と真理値表'), tr('t.truth-tables-with-the.614df6', 'Truth tables with the columns between, tautologies, arguments, converse and contrapositive', '途中の列つきの真理値表、恒真式、推論、逆・裏・対偶'),
      'logic truth table tautology contradiction argument valid premise conclusion converse inverse contrapositive and or not xor nand nor implies iff boolean proposition 論理 真理値表 恒真式 トートロジー 矛盾 推論 妥当 前提 結論 逆 裏 対偶 論理積 論理和 否定 排他的論理和 否定論理積 否定論理和 ならば 同値 命題 ろんり しんりちひょう Logik Wahrheitstabelle Tautologie Widerspruch Schluss Kontraposition lógica tabla de verdad tautología contradicción argumento contrarrecíproco logique table de vérité tautologie contradiction raisonnement contraposée 논리 진리표 항진명제 모순 추론 대우 역 이 邏輯 真值表 恆真式 矛盾 推論 逆命題 否命題 逆否命題 logica tabella di verità tautologia contraddizione contronominale lógica tabela verdade tautologia contradição contrapositiva logika tabel kebenaran tautologi kontradiksi kontraposisi',
      () => openIT('logic')],
    ['simplify', 'it', '▦', tr('t.simplifying-logic-karnaugh.814613', 'Simplifying logic: Karnaugh map', '論理式の簡略化：カルノー図'), tr('t.the-smallest-sum-of-products.6dc48c', 'The smallest sum of products (Quine–McCluskey), steps with the laws, canonical forms', '最小の積和形（クワイン・マクラスキー法）、法則つきの途中式、標準形'),
      'karnaugh map kmap simplify minimize boolean logic quine mccluskey prime implicant essential minterm maxterm sum of products product of sums canonical don\'t care カルノー図 簡略化 簡単化 最小化 論理式 クワイン マクラスキー 主項 必須主項 最小項 最大項 積和形 和積形 主加法標準形 主乗法標準形 ドントケア かるのーず Karnaugh-Veith-Diagramm vereinfachen Primimplikant Minterm mapa de Karnaugh simplificar implicante primo minitérmino tableau de Karnaugh simplifier impliquant premier minterme 카르노 맵 간소화 주항 최소항 卡諾圖 化簡 質蘊涵項 最小項 mappa di Karnaugh semplificare implicante primo mapa de Karnaugh simplificar implicante primo peta Karnaugh penyederhanaan implikan prima minterm',
      () => openIT('simplify')],
    ['automata', 'it', '◎', tr('t.finite-automata-dfa-nfa.7343ea', 'Finite automata (DFA, NFA)', '有限オートマトン（DFA・NFA）'), tr('t.a-k-q-f-the-state-diagram.ad86dc', 'A = ⟨K, Σ, δ, q₀, F⟩, the state diagram, run a string one symbol at a time', 'A = ⟨K, Σ, δ, q₀, F⟩、状態遷移図、文字列を 1 文字ずつ動かす'),
      'automaton automata finite state machine dfa nfa epsilon transition diagram state accept reject tape alphabet delta regular language オートマトン 有限オートマトン 状態遷移図 状態遷移表 決定性 非決定性 受理 状態 遷移 初期状態 受理状態 テープ 正規言語 おーとまとん じょうたいせんいず Automat endlicher Automat Zustandsdiagramm Übergang akzeptieren autómata finito diagrama de estados transición aceptar automate fini diagramme d’états transition accepter 오토마타 유한 오토마톤 상태 전이도 수락 自動機 有限自動機 狀態轉移圖 接受 automa a stati finiti diagramma degli stati transizione autômato finito diagrama de estados transição aceitar automata hingga diagram keadaan transisi diterima',
      () => openIT('automata')],
    ['regex', 'it', '⇆', tr('t.regular-expressions.3172c4', 'Regular expressions', '正規表現'), tr('t.test-strings-with-the-parts.99cd14', 'Test strings with the parts in colors, the railroad diagram and the meanings, every match, replace; NFA, DFA, the smallest DFA', '文字列を試す（部品ごとに色）、構文図と意味、すべての一致、置換、NFA・DFA・最小 DFA'),
      'regular expression regex tester test match matches replace extract grep pattern railroad syntax diagram capture group digit phone postal code date email 正規表現 テスト 試す 一致 置換 抽出 パターン 構文図 線路図 グループ 電話番号 郵便番号 日付 メール regex tester expresión regular probar coincidencia reemplazar expression régulière tester correspondance remplacer regulärer Ausdruck testen Treffer ersetzen 정규식 테스트 일치 치환 正規表示式 測試 比對 取代 regular expression thompson nfa dfa subset construction powerset minimize minimization state elimination equivalent language grep 正規表現 トンプソン 部分集合構成法 最小化 状態消去 同値 言語 せいきひょうげん regulärer Ausdruck Teilmengenkonstruktion Minimierung expresión regular construcción de subconjuntos minimización expression régulière construction des sous-ensembles minimisation 정규 표현식 부분집합 구성 최소화 正規表示式 子集構造 最小化 espressione regolare costruzione dei sottoinsiemi minimizzazione expressão regular construção de subconjuntos minimização ekspresi reguler konstruksi subhimpunan minimisasi',
      () => openIT('regex')],
    ['machines', 'it', '↻', tr('t.sequential-machines-mealy.d971dd', 'Sequential machines (Mealy, Moore)', '順序機械（ミーリー型・ムーア型）'), tr('t.the-state-table-b-1-the.a9d0cd', 'The state table (B/1), the diagram (1/0), the outputs of an input string step by step', '状態遷移表（B/1）、状態遷移図（1/0）、入力の列から出力の列を 1 手ずつ'),
      'sequential machine mealy moore finite state machine transducer output state table transition diagram input output trace flip flop 順序機械 順序回路 ミーリー ムーア ミーリー型 ムーア型 状態遷移表 状態遷移図 出力 入力系列 出力系列 じゅんじょきかい みーりー むーあ Mealy-Automat Moore-Automat Zustandstabelle Schaltwerk máquina de Mealy máquina de Moore tabla de estados machine de Mealy machine de Moore table d’états 밀리 머신 무어 머신 순차 회로 상태표 米利機 摩爾機 循序機 狀態表 macchina di Mealy macchina di Moore máquina de Mealy máquina de Moore mesin Mealy mesin Moore',
      () => openIT('machines')],
    ['pcm', 'it', '∿', tr('t.pcm-the-amount-of-data-of.bf6519', 'PCM: the amount of data of sound', 'PCM（音のデータ量）'), tr('t.sampling-frequency-bits-and.37a955', 'Sampling frequency, bits and channels: the amount of data, the bit rate, 2ⁿ, the sampling theorem', '標本化周波数・量子化ビット数・チャンネル数からデータ量、ビットレート、2ⁿ、標本化定理'),
      'pcm sound audio data amount size sampling frequency rate quantization bits channels stereo mono bit rate sampling theorem nyquist aliasing period cd telephone wav 音 音声 データ量 標本化 サンプリング 標本化周波数 量子化 量子化ビット数 チャンネル ステレオ モノラル ビットレート 標本化定理 ナイキスト エイリアシング 周期 おと ひょうほんか りょうしか Abtastrate Abtastfrequenz Quantisierung Bittiefe Datenmenge Abtasttheorem frecuencia de muestreo cuantificación cantidad de datos teorema de muestreo fréquence d’échantillonnage quantification quantité de données théorème d’échantillonnage 표본화 양자화 데이터양 샘플링 정리 取樣頻率 量化 資料量 取樣定理 frequenza di campionamento quantizzazione quantità di dati teorema del campionamento frequência de amostragem quantização quantidade de dados teorema da amostragem frekuensi sampling kuantisasi jumlah data teorema sampling',
      () => openIT('pcm')],
    // ((2.0.0, group 2, item 8) graph theory (the review of 12-06, 12:04): free (learnt), the CSV saved as the other tables (Pro)
    ['graph', 'it', '⬡', tr('t.graph-theory.cfb9a1', 'Graph theory', 'グラフ理論'), tr('t.kinds-with-reasons-four.dedac5', 'Kinds with reasons, four representations, walks by Mᵏ, Dijkstra step by step, Euler and Hamilton played', '種類と理由、4 つの表し方、Mᵏ で歩道、ダイクストラ法を 1 手ずつ、オイラー路とハミルトン閉路を再生'),
      'graph theory vertex vertices edge edges directed undirected weighted adjacency matrix incidence list degree path walk trail cycle circuit euler hamilton bipartite complete tree forest connected component dag topological sort shortest path dijkstra bellman ford bfs dfs breadth depth search network route task dependency screen transition csv グラフ理論 グラフ 頂点 辺 有向グラフ 無向グラフ 重み 隣接行列 接続行列 隣接リスト 次数 道 歩道 小道 閉路 回路 オイラー ハミルトン 2部グラフ 完全グラフ 木 森 連結 成分 トポロジカルソート 最短経路 ダイクストラ ベルマンフォード 幅優先 深さ優先 ネットワーク 経路 作業 依存 画面遷移 ぐらふりろん ちょうてん へん Graphentheorie Graph Knoten Kante gerichtet Adjazenzmatrix Inzidenzmatrix Grad Weg Kreis Euler Hamilton bipartit kürzester Weg Dijkstra Breitensuche Tiefensuche teoría de grafos grafo vértice arista matriz de adyacencia camino ciclo camino más corto théorie des graphes graphe sommet arête matrice d\'adjacence chemin cycle plus court chemin 그래프 이론 그래프 꼭짓점 변 인접 행렬 최단 경로 다익스트라 圖論 圖 頂點 邊 鄰接矩陣 最短路徑 戴克斯特拉 teoria dei grafi grafo vertice arco cammino minimo teoria dos grafos grafo vértice aresta caminho mínimo teori graf simpul sisi lintasan terpendek',
      () => openIT('graph')],
    ['pert', 'it', '⧗', tr('t.pert-the-critical-path-on.54513c', 'PERT: the critical path on working days', 'PERT：稼働日でクリティカルパス'), tr('t.earliest-and-latest-times.a0b4fe', 'Earliest and latest times, floats, the critical path, dates on working days, a Gantt chart', '最早・最遅の日程、余裕日数、クリティカルパス、稼働日の日付、ガントチャート'),
      'pert cpm critical path method project schedule task tasks dependency predecessor duration earliest latest start finish float slack total free gantt chart working days holidays milestone three point estimate クリティカルパス パート PERT アローダイアグラム 日程 工程 作業 先行作業 所要日数 最早開始 最遅開始 余裕日数 全余裕 自由余裕 ガントチャート 稼働日 休日 マイルストーン 三点見積り くりてぃかるぱす Netzplan kritischer Pfad Puffer Gantt Arbeitstage ruta crítica holgura diagrama de Gantt chemin critique marge diagramme de Gantt 주공정 크리티컬 패스 간트 차트 要徑 甘特圖 percorso critico margine diagramma di Gantt caminho crítico folga gráfico de Gantt jalur kritis',
      () => openIT('pert')],
    // ((2.0.0, group 2, item 9) pushdown automata and Turing machines: the stack and the tape drawn, step by step (free)
    ['pda', 'it', '⊻', tr('t.pushdown-automata-pda.816568', 'Pushdown automata (PDA)', 'プッシュダウン・オートマトン（PDA）'), tr('t.the-stack-drawn-one-step-at.fd635f', 'The stack drawn, one step at a time forward and backward; deterministic or not, the strings accepted', 'スタックを絵で、1 手ずつ進む・戻る。決定性かどうか、受理する文字列'),
      'pushdown automaton automata pda dpda stack context free language push pop epsilon accept empty stack final state anbn parentheses palindrome プッシュダウン オートマトン スタック 文脈自由 言語 積む 降ろす 受理 空 ぷっしゅだうん Kellerautomat Stapel kontextfrei autómata de pila pila autómate à pile pile 푸시다운 오토마타 스택 下推自動機 堆疊 automa a pila pilha autômato de pilha automata pushdown tumpukan',
      () => openIT('pda')],
    ['turing', 'it', '▭', tr('t.turing-machines.dfd94c', 'Turing machines', 'チューリング機械'), tr('t.the-tape-and-the-head-drawn.23646c', 'The tape and the head drawn, one step at a time forward and backward, a limit of steps', 'テープとヘッドを絵で、1 手ずつ進む・戻る、手数の上限'),
      'turing machine tm tape head state move left right blank halt accept reject computation algorithm binary increment addition palindrome チューリング機械 チューリングマシン テープ ヘッド 状態 停止 受理 拒否 計算 ちゅーりんぐ Turingmaschine Band Kopf máquina de Turing cinta cabezal machine de Turing ruban tête 튜링 기계 테이프 헤드 圖靈機 紙帶 讀寫頭 macchina di Turing nastro testina máquina de Turing fita cabeçote mesin Turing pita kepala',
      () => openIT('turing')],
    // ((2.0.0, group 3) the math of IT, each tool in a file of its own (it-*.js); what is learnt is free
    ['numrep', 'it', '⒉', tr('t.number-representation-and.2f678c', 'Number representation and errors', '数値表現と誤差'), tr('t.bases-2-36-with-fractions.7f1064', 'Bases 2–36 with fractions, complements, IEEE 754 in colors, zoned and packed decimals, the errors of floating point', '基数変換（小数も）、補数、IEEE 754 を色分けで、ゾーン・パック 10 進数、浮動小数点の誤差'),
      'number representation base radix conversion binary octal decimal hexadecimal fraction recurring complement two\'s one\'s ieee 754 floating point float double single half precision exponent mantissa fraction bias subnormal denormal nan infinity zoned packed decimal bcd error cancellation loss rounding truncation overflow underflow absolute relative 基数変換 進数 2進数 16進数 小数 循環小数 補数 2の補数 1の補数 浮動小数点 単精度 倍精度 半精度 指数部 仮数部 バイアス 非正規化数 ゾーン10進数 パック10進数 誤差 桁落ち 情報落ち 丸め誤差 打切り誤差 オーバーフロー アンダーフロー 絶対誤差 相対誤差 きすうへんかん ふどうしょうすうてん ごさ Zahlendarstellung Basis Zweierkomplement Gleitkomma Fehler Auslöschung representación base complemento coma flotante error représentation base complément virgule flottante erreur rappresentazione complemento virgola mobile errore representação complemento ponto flutuante erro representasi basis komplemen floating point galat 진법 변환 보수 부동소수점 오차 基數轉換 補數 浮點數 誤差',
      () => openIT('numrep')],
    ['circuit', 'it', '⊐', tr('t.predicate-logic-and-logic.a3fed2', 'Predicate logic and logic circuits', '述語論理と論理回路'), tr('t.and-with-counterexamples.8ee0e0', '∀ and ∃ with counterexamples, gates, a circuit from an expression with switches, adders, flip-flops with a timing chart', '∀・∃と反例、ゲート、式から回路（スイッチつき）、加算器、フリップフロップとタイミングチャート'),
      'predicate logic quantifier for all there exists forall exists counterexample witness negation de morgan logic circuit gate and or not nand nor xor xnor symbol mil ansi truth table half adder full adder ripple carry flip flop sr d jk t latch clock timing chart counter 述語論理 全称 存在 量化子 すべての ある 反例 否定 論理回路 ゲート 論理ゲート MIL記号 半加算器 全加算器 加算器 フリップフロップ SRフリップフロップ JKフリップフロップ タイミングチャート クロック じゅつごろんり ろんりかいろ Prädikatenlogik Quantor Gegenbeispiel Logikgatter Schaltung Halbaddierer Volladdierer Flipflop lógica de predicados cuantificador contraejemplo puerta lógica circuito sumador biestable logique des prédicats quantificateur contre-exemple porte logique circuit additionneur bascule logica dei predicati quantificatore controesempio porta logica circuito sommatore lógica de predicados quantificador contraexemplo porta lógica circuito somador logika predikat kuantor gerbang logika rangkaian penjumlah 술어 논리 양화사 반례 논리 회로 게이트 반가산기 전가산기 플립플롭 述詞邏輯 量詞 反例 邏輯閘 邏輯電路 半加器 全加器 正反器',
      () => openIT('circuit')],
    ['coding', 'it', '⊛', tr('t.information-theory-and-codes.61223e', 'Information theory and codes', '情報理論と符号'), tr('t.entropy-huffman-codes-with.7fb40e', 'Entropy, Huffman codes with the tree, run-length, parity, Hamming (7,4), CRC by long division, checksums, check digits', 'エントロピー、ハフマン符号と木、ランレングス、パリティ、ハミング符号 (7,4)、CRC の筆算、チェックサム、チェックディジット'),
      'information theory entropy amount of information bit huffman code tree prefix average code length compression ratio run length encoding rle parity even odd horizontal vertical hamming code 7 4 syndrome error correction detection crc cyclic redundancy check generator polynomial checksum internet check digit jan ean isbn luhn mod 10 mod 11 weight 情報量 エントロピー 情報理論 ハフマン符号 ハフマン木 平均符号長 圧縮率 ランレングス 連長圧縮 パリティ 偶数パリティ 奇数パリティ 垂直水平パリティ ハミング符号 シンドローム 誤り訂正 誤り検出 CRC 巡回冗長検査 生成多項式 チェックサム チェックディジット 検査数字 モジュラス10 モジュラス11 じょうほうりょう ふごう Informationstheorie Entropie Huffman Lauflängenkodierung Parität Hamming-Code Prüfsumme Prüfziffer teoría de la información entropía código de Huffman paridad código de Hamming suma de comprobación dígito de control théorie de l’information entropie code de Huffman parité code de Hamming somme de contrôle chiffre de contrôle teoria dell’informazione entropia codice di Huffman parità codice di Hamming checksum cifra di controllo teoria da informação entropia código de Huffman paridade código de Hamming soma de verificação dígito verificador teori informasi entropi kode Huffman paritas kode Hamming checksum digit pemeriksa 정보 이론 엔트로피 허프만 부호 패리티 해밍 부호 체크섬 검사 숫자 資訊理論 熵 霍夫曼編碼 同位 漢明碼 檢查碼',
      () => openIT('coding')],
    ['syntax', 'it', '⊢', tr('t.formal-languages-and-syntax.593009', 'Formal languages and syntax', '形式言語と構文'), tr('t.infix-reverse-polish-and.f6ae08', 'Infix, reverse Polish and Polish with the stack, the syntax tree and its orders, BNF derivations and trees, regular expression tests', '中置・逆ポーランド・ポーランド記法とスタック、構文木となぞる順、BNF の導出と木、正規表現の一致テスト'),
      'reverse polish notation rpn postfix prefix polish infix stack shunting yard conversion syntax tree parse tree preorder inorder postorder traversal bnf backus naur grammar derivation leftmost context free regular expression match formal language 逆ポーランド記法 逆ポーランド 後置記法 前置記法 ポーランド記法 中置記法 スタック 構文木 行きがけ順 通りがけ順 帰りがけ順 前順 間順 後順 BNF バッカスナウア記法 文法 導出 導出木 形式言語 正規表現 ぎゃくぽーらんど umgekehrte polnische Notation Postfix Präfix Syntaxbaum Traversierung Grammatik Ableitung notación polaca inversa árbol sintáctico gramática derivación notation polonaise inverse arbre syntaxique grammaire dérivation notazione polacca inversa albero sintattico grammatica derivazione notação polonesa reversa árvore sintática gramática derivação notasi Polandia terbalik pohon sintaks tata bahasa derivasi 역폴란드 표기법 후위 표기 구문 트리 순회 문법 유도 逆波蘭表示法 後序 語法樹 走訪 文法 推導',
      () => openIT('syntax')],
    ['algo', 'it', '⇅', tr('t.algorithms-and-data.d28558', 'Algorithms and data structures', 'アルゴリズムとデータ構造'), tr('t.seven-sorts-step-by-step.a45b7e', 'Seven sorts step by step, searching, hashing, stacks and queues, trees and heaps, B-trees, recursion, O( ) in seconds, DP, greedy, spanning trees', '整列 7 種を 1 手ずつ、探索、ハッシュ、スタック・キュー、木とヒープ、B 木、再帰、計算量と時間、DP、貪欲法、全域木'),
      'algorithm data structure sort sorting bubble selection insertion shell quick merge heap sort comparison swap search linear binary hash table collision open addressing chaining stack queue list linked binary search tree bst heap priority queue b tree recursion hanoi fibonacci factorial complexity big o order time dynamic programming dp knapsack lcs longest common subsequence greedy coin change minimum spanning tree kruskal prim bellman ford アルゴリズム データ構造 整列 ソート バブルソート 選択ソート 挿入ソート シェルソート クイックソート マージソート ヒープソート 探索 線形探索 2分探索 二分探索 ハッシュ 衝突 オープンアドレス チェイン法 スタック キュー リスト 2分探索木 二分探索木 ヒープ B木 再帰 ハノイの塔 計算量 オーダー 動的計画法 ナップサック問題 最長共通部分列 貪欲法 最小全域木 クラスカル法 プリム法 ベルマンフォード法 Algorithmus Datenstruktur Sortieren Suche Hashtabelle Stapel Warteschlange Suchbaum Heap Rekursion Komplexität dynamische Programmierung Rucksack Spannbaum algoritmo estructura de datos ordenación búsqueda tabla hash pila cola árbol montículo recursión complejidad programación dinámica algorithme structure de données tri recherche table de hachage pile file arbre tas récursivité complexité programmation dynamique algoritmo struttura dati ordinamento ricerca tabella hash pila coda albero heap ricorsione complessità algoritmo estrutura de dados ordenação busca tabela hash pilha fila árvore heap recursão complexidade algoritma struktur data pengurutan pencarian tabel hash tumpukan antrean pohon rekursi kompleksitas 알고리즘 자료 구조 정렬 탐색 해시 스택 큐 이진 탐색 트리 힙 재귀 계산 복잡도 동적 계획법 演算法 資料結構 排序 搜尋 雜湊 堆疊 佇列 二元搜尋樹 堆積 遞迴 複雜度 動態規劃',
      () => openIT('algo')],
    ['prob', 'data', '🎲', tr('t.probability-and-statistics.e9e969', 'Probability and statistics (more)', '確率・統計（追加）'), tr('t.bayes-with-a-tree-expected.acc44a', 'Bayes with a tree, expected values, Markov chains, z, t and χ² tests with p-values, correlation, smoothing, control charts, OC curves, Monte Carlo', 'ベイズと確率の木、期待値、マルコフ連鎖、z・t・χ² 検定と p 値、相関、平滑化、管理図、OC 曲線、モンテカルロ法'),
      'probability conditional bayes posterior prior sensitivity false positive tree expected value variance markov chain transition matrix stationary distribution hypothesis test z test t test welch chi square goodness of fit independence p value significance type i ii error power correlation coefficient r squared determination moving average exponential smoothing forecast control chart xbar r ucl lcl quality oc curve sampling inspection acceptance monte carlo simulation random 条件付き確率 ベイズの定理 事前確率 事後確率 期待値 分散 マルコフ連鎖 推移行列 定常分布 仮説検定 検定 z検定 t検定 カイ二乗検定 適合度 独立性 p値 有意水準 第1種の誤り 第2種の誤り 検出力 相関係数 決定係数 移動平均 指数平滑法 予測 管理図 xbar-R管理図 管理限界 OC曲線 抜取検査 モンテカルロ法 シミュレーション 乱数 Wahrscheinlichkeit Bayes Erwartungswert Markow-Kette Hypothesentest Signifikanz Korrelation gleitender Durchschnitt Regelkarte Monte-Carlo probabilidad Bayes esperanza cadena de Markov prueba de hipótesis correlación media móvil gráfico de control Montecarlo probabilité Bayes espérance chaîne de Markov test d’hypothèse corrélation moyenne mobile carte de contrôle Monte-Carlo probabilità Bayes valore atteso catena di Markov test d’ipotesi correlazione media mobile carta di controllo probabilidade Bayes valor esperado cadeia de Markov teste de hipótese correlação média móvel gráfico de controle peluang Bayes nilai harapan rantai Markov uji hipotesis korelasi rata-rata bergerak 확률 베이즈 기댓값 마르코프 연쇄 가설 검정 상관 이동 평균 관리도 몬테카를로 機率 貝氏 期望值 馬可夫鏈 假設檢定 相關 移動平均 管制圖 蒙地卡羅',
      () => openIT('prob')],
    ['linalg', 'learn', '⊞', tr('t.linear-algebra-and-numerical.c19695', 'Linear algebra and numerical analysis', '線形代数と数値解析'), tr('t.gauss-jordan-with-fractions.3b6332', 'Gauss–Jordan with fractions, determinants and inverses, eigenvalues, cosine similarity, bisection and Newton, interpolation, Euler, trapezoid and Simpson', '分数で掃き出し法、行列式と逆行列、固有値、コサイン類似度、二分法とニュートン法、補間、オイラー法、台形とシンプソン'),
      'linear algebra matrix gauss jordan elimination row echelon system of equations determinant sarrus inverse transpose rank eigenvalue eigenvector characteristic polynomial cosine similarity dot product numerical analysis bisection newton raphson root finding interpolation lagrange linear euler method differential equation heun trapezoidal rule simpson numerical integration error 線形代数 行列 掃き出し法 ガウスジョルダン 連立方程式 行列式 サラス 逆行列 転置 階数 ランク 固有値 固有ベクトル 固有多項式 コサイン類似度 内積 数値解析 二分法 ニュートン法 補間 ラグランジュ補間 線形補間 オイラー法 微分方程式 台形公式 シンプソンの公式 数値積分 誤差 lineare Algebra Matrix Gauß Determinante Inverse Eigenwert Kosinus-Ähnlichkeit Bisektion Newton Interpolation Euler Trapez Simpson álgebra lineal matriz determinante inversa valor propio similitud coseno bisección Newton interpolación Euler trapecio Simpson algèbre linéaire matrice déterminant inverse valeur propre similarité cosinus dichotomie Newton interpolation Euler trapèzes Simpson algebra lineare matrice determinante inversa autovalore similarità del coseno bisezione Newton interpolazione Eulero trapezi Simpson álgebra linear matriz determinante inversa autovalor similaridade de cosseno bisseção Newton interpolação Euler trapézio Simpson aljabar linear matriks determinan invers nilai eigen kemiripan kosinus biseksi Newton interpolasi Euler trapesium Simpson 선형대수 행렬 가우스 조르당 행렬식 역행렬 고윳값 코사인 유사도 이분법 뉴턴법 보간 오일러법 사다리꼴 심프슨 線性代數 矩陣 高斯消去 行列式 反矩陣 特徵值 餘弦相似度 二分法 牛頓法 內插 歐拉法 梯形法 辛普森',
      () => openIT('linalg')],
    ['sysperf', 'it', '⏱', tr('t.queues-reliability.081f9b', 'Queues, reliability, performance and networks', '待ち行列・信頼性・性能・ネットワーク'), tr('t.m-m-1-erlang-b-and-c.faaffc', 'M/M/1, Erlang B and C, availability of series, parallel and k-of-n systems with the diagram, MTBF and MTTR, CPI and MIPS, cache and disk access times, RAID, transfer time, line utilization, IPv4 subnets in binary, image and video sizes', 'M/M/1、アーラン B・C、直列・並列・k-out-of-n の稼働率と図、MTBF・MTTR、CPI・MIPS、キャッシュとディスクのアクセス時間、RAID、伝送時間、回線利用率、IPv4 サブネットを 2 進で、画像・動画のデータ量'),
      'queue queueing m/m/1 waiting time response time utilization traffic erlang b c loss probability m/m/c call center reliability availability mtbf mttr failure rate series parallel k out of n redundancy block diagram cpi mips clock frequency cycle instruction mix cache hit rate miss effective access time memory disk seek time rotational latency rpm transfer raid 0 1 5 6 10 parity mirroring striping capacity transmission time transfer time bandwidth line speed efficiency mbps line utilization subnet ipv4 ip address netmask subnet mask cidr prefix network address broadcast hosts private address image size video data size resolution colour depth frame rate compression 待ち行列 待ち時間 応答時間 利用率 窓口 到着率 サービス時間 アーラン 呼量 呼損率 回線数 信頼性 稼働率 MTBF MTTR 平均故障間隔 平均修理時間 故障率 信頼度 直列 並列 冗長化 二重化 CPI MIPS クロック周波数 クロック サイクル 命令ミックス キャッシュ ヒット率 実効アクセス時間 主記憶 磁気ディスク シーク時間 回転待ち時間 平均アクセス時間 RAID パリティ ミラーリング ストライピング 伝送時間 転送時間 回線速度 伝送効率 回線利用率 サブネット サブネットマスク IPアドレス ネットワークアドレス ブロードキャストアドレス ホスト数 プライベートアドレス 画像 データ量 動画 解像度 色数 フレームレート 圧縮率 Warteschlange Wartezeit Auslastung Erlang Verfügbarkeit Zuverlässigkeit Ausfallrate seriell parallel Taktfrequenz Cache Trefferquote Zugriffszeit Festplatte Zugriffszeit Übertragungszeit Leitungsauslastung Subnetz Subnetzmaske Netzadresse Broadcast Bilddatei Datenmenge cola tiempo de espera utilización Erlang disponibilidad fiabilidad tasa de fallos serie paralelo frecuencia de reloj caché tasa de aciertos tiempo de acceso disco tiempo de transmisión subred máscara de subred file d’attente temps d’attente taux d’utilisation Erlang disponibilité fiabilité taux de défaillance série parallèle fréquence d’horloge cache taux de succès temps d’accès disque temps de transmission sous-réseau masque de sous-réseau coda tempo di attesa utilizzo Erlang disponibilità affidabilità tasso di guasto serie parallelo frequenza di clock cache tasso di successo tempo di accesso disco tempo di trasmissione sottorete maschera di sottorete fila tempo de espera utilização Erlang disponibilidade confiabilidade taxa de falhas série paralelo frequência de clock cache taxa de acerto tempo de acesso disco tempo de transmissão sub-rede máscara de sub-rede antrean waktu tunggu utilisasi Erlang ketersediaan keandalan laju kegagalan seri paralel frekuensi clock cache hit rate waktu akses disk waktu transmisi subnet subnet mask 대기행렬 대기 시간 이용률 얼랑 가용성 신뢰성 고장률 직렬 병렬 클럭 캐시 적중률 접근 시간 디스크 전송 시간 회선 이용률 서브넷 서브넷 마스크 等候理論 等待時間 使用率 爾朗 可用率 可靠度 故障率 串聯 並聯 時脈 快取 命中率 存取時間 磁碟 傳輸時間 線路使用率 子網路 子網路遮罩',
      () => openIT('sysperf')],
    ['mgmt', 'it', '♟', tr('t.or-projects-and-accounting.c96d19', 'OR, projects and accounting', 'OR・プロジェクト・会計'), tr('t.linear-programming-drawn-and.6a5529', 'Linear programming drawn and by the simplex table, games, decisions under uncertainty, decision trees, EOQ, ABC analysis, three-point estimates, EVM, function points, COCOMO, break-even, depreciation, NPV and IRR, financial ratios', '線形計画法（図とシンプレックス表）、ゲーム理論、不確実性下の意思決定、デシジョンツリー、経済的発注量、ABC 分析、三点見積り、EVM、ファンクションポイント、COCOMO、損益分岐点、減価償却、NPV・IRR、財務指標'),
      'operations research or linear programming lp simplex feasible region objective constraint game theory zero sum saddle point maximin minimax mixed strategy decision under uncertainty maximax laplace hurwicz minimax regret expected value decision tree inventory eoq economic order quantity order point reorder point safety stock lead time service level abc analysis pareto three point estimate pert expected time evm earned value pv ev ac spi cpi eac bac function point ifpug cocomo effort estimate break even point contribution margin variable cost fixed cost margin of safety depreciation straight line declining balance npv net present value irr internal rate of return payback period discount financial ratios roe roa equity ratio current ratio オペレーションズリサーチ 線形計画法 シンプレックス法 実行可能領域 目的関数 制約条件 ゲーム理論 ゼロ和 鞍点 マクシミン ミニマックス 混合戦略 意思決定 マクシマックス ラプラス ハーヴィッツ ミニマックスリグレット 機会損失 期待値 デシジョンツリー 決定木 在庫管理 経済的発注量 EOQ 発注点 安全在庫 調達期間 リードタイム サービス率 ABC分析 パレート図 三点見積り PERT EVM アーンドバリュー 出来高 計画価値 実コスト SPI CPI EAC BAC ファンクションポイント FP法 COCOMO 工数見積り 損益分岐点 限界利益 限界利益率 変動費 固定費 安全余裕率 減価償却 定額法 定率法 正味現在価値 NPV 内部収益率 IRR 回収期間法 割引率 財務指標 ROE ROA 自己資本比率 流動比率 固定比率 総資産回転率 lineare Optimierung Simplex Spieltheorie Sattelpunkt Entscheidungsbaum Bestellmenge Meldebestand Sicherheitsbestand ABC-Analyse Dreipunktschätzung Earned Value Funktionspunkte Break-even Deckungsbeitrag Abschreibung Kapitalwert interner Zinsfuß Amortisationszeit Kennzahlen Eigenkapitalquote programación lineal símplex teoría de juegos punto de silla árbol de decisión cantidad económica de pedido stock de seguridad análisis ABC estimación de tres puntos valor ganado puntos de función punto de equilibrio margen de contribución amortización VAN TIR periodo de recuperación ratios financieros programmation linéaire simplexe théorie des jeux point selle arbre de décision quantité économique de commande stock de sécurité analyse ABC estimation à trois points valeur acquise points de fonction seuil de rentabilité marge sur coûts variables amortissement VAN TRI délai de récupération ratios financiers programmazione lineare simplesso teoria dei giochi punto di sella albero decisionale lotto economico scorta di sicurezza analisi ABC stima a tre punti valore guadagnato punti funzione punto di pareggio margine di contribuzione ammortamento VAN TIR tempo di recupero indici di bilancio programação linear simplex teoria dos jogos ponto de sela árvore de decisão lote econômico estoque de segurança análise ABC estimativa de três pontos valor agregado pontos de função ponto de equilíbrio margem de contribuição depreciação VPL TIR payback indicadores financeiros pemrograman linear simpleks teori permainan titik pelana pohon keputusan EOQ stok pengaman analisis ABC estimasi tiga titik nilai hasil titik fungsi titik impas margin kontribusi penyusutan NPV IRR periode pengembalian rasio keuangan 선형계획법 심플렉스 게임 이론 안장점 의사결정나무 경제적 주문량 안전 재고 ABC 분석 3점 추정 획득 가치 기능 점수 손익분기점 공헌 이익 감가상각 순현재가치 내부수익률 회수 기간 재무 비율 線性規劃 單形法 賽局理論 鞍點 決策樹 經濟訂購量 安全存量 ABC分析 三點估計 實獲值 功能點 損益兩平點 邊際貢獻 折舊 淨現值 內部報酬率 回收期間 財務比率',
      () => openIT('mgmt')],
    ['ntheory', 'it', '≡', tr('t.number-theory-and.34d9a1', 'Number theory and cryptography', '整数論と暗号'), tr('t.mod-with-a-clock-congruences.ccd167', 'Mod with a clock, congruences and the Chinese remainder theorem, Euclid’s algorithm and inverses, primes and factors, the sieve, powers mod n by squaring, small RSA, Diffie–Hellman, hashing (SHA-256, birthday bound)', '時計で mod、合同式と中国剰余定理、互除法と逆元、素数判定と素因数分解、ふるい、べき乗の mod、小さな RSA、ディフィー・ヘルマン、ハッシュ（SHA-256、誕生日の上限）'),
      'number theory modular arithmetic mod modulo remainder congruence chinese remainder theorem crt linear congruence euclid euclidean algorithm gcd lcm extended euclid bezout modular inverse prime primality test miller rabin factorization factor pollard rho divisors totient euler phi sieve of eratosthenes power mod modular exponentiation square and multiply fermat little theorem carmichael rsa public key private key encryption decryption diffie hellman key exchange discrete logarithm primitive root hash sha-256 avalanche collision birthday bound cryptography 整数論 合同式 剰余 余り 中国剰余定理 1次合同式 ユークリッドの互除法 最大公約数 最小公倍数 拡張ユークリッド ベズー 逆元 素数 素数判定 ミラーラビン 素因数分解 ポラードのロー法 約数 オイラー関数 エラトステネスのふるい べき乗剰余 フェルマーの小定理 カーマイケル数 RSA 公開鍵暗号 秘密鍵 暗号化 復号 ディフィーヘルマン 鍵交換 離散対数 原始根 ハッシュ関数 雪崩効果 衝突 誕生日攻撃 暗号 Zahlentheorie Kongruenz chinesischer Restsatz euklidischer Algorithmus ggT kgV modulares Inverses Primzahltest Primfaktorzerlegung Sieb des Eratosthenes Potenzmodulo kleiner fermatscher Satz RSA Diffie-Hellman Hashfunktion Kryptographie teoría de números congruencia teorema chino del resto algoritmo de Euclides mcd mcm inverso modular test de primalidad factorización criba de Eratóstenes exponenciación modular RSA Diffie-Hellman función hash criptografía théorie des nombres congruence théorème des restes chinois algorithme d’Euclide pgcd ppcm inverse modulaire test de primalité factorisation crible d’Ératosthène exponentiation modulaire RSA Diffie-Hellman fonction de hachage cryptographie teoria dei numeri congruenza teorema cinese del resto algoritmo di Euclide MCD mcm inverso modulare test di primalità fattorizzazione crivello di Eratostene esponenziazione modulare RSA Diffie-Hellman funzione hash crittografia teoria dos números congruência teorema chinês do resto algoritmo de Euclides MDC MMC inverso modular teste de primalidade fatoração crivo de Eratóstenes exponenciação modular RSA Diffie-Hellman função hash criptografia teori bilangan kongruensi teorema sisa Tiongkok algoritma Euklides FPB KPK invers modular uji prima faktorisasi saringan Eratosthenes perpangkatan modular RSA Diffie-Hellman fungsi hash kriptografi 정수론 합동식 중국인의 나머지 정리 유클리드 호제법 최대공약수 최소공배수 모듈러 역원 소수 판정 소인수분해 에라토스테네스의 체 거듭제곱 나머지 페르마의 소정리 RSA 디피-헬먼 해시 함수 암호 數論 同餘 中國剩餘定理 輾轉相除法 最大公因數 最小公倍數 模反元素 質數判定 質因數分解 埃拉托斯特尼篩法 模冪 費馬小定理 RSA 迪菲-赫爾曼 雜湊函數 密碼學',
      () => openIT('ntheory')],
    ['ml', 'data', '🤖', tr('t.ai-and-machine-learning.1743b5', 'AI and machine learning', 'AI・機械学習'), tr('t.confusion-matrix-measures.a177ed', 'Confusion matrix measures, ROC and AUC, regression errors and R², standardization, k-means, gradient descent, the perceptron, cross-validation, activations and softmax with temperature, entropy and Gini', '混同行列の指標、ROC と AUC、回帰の誤差と R²、標準化・正規化、k-means、勾配降下法、パーセプトロン、交差検証、活性化関数と温度つきソフトマックス、エントロピーとジニ'),
      'ai artificial intelligence machine learning ml confusion matrix accuracy precision recall sensitivity specificity f1 score true positive false positive roc curve auc regression metrics mae mse rmse mape r squared standardization standardize z-score normalization min max scaling k-means clustering centroid gradient descent learning rate perceptron neural network weights cross validation k-fold leave one out activation function sigmoid tanh relu softmax temperature entropy gini impurity information gain decision tree 人工知能 AI 機械学習 混同行列 正解率 適合率 再現率 感度 特異度 F値 F1 真陽性 偽陽性 ROC曲線 AUC 回帰 MAE MSE RMSE MAPE 決定係数 標準化 正規化 zスコア k平均法 クラスタリング 勾配降下法 学習率 パーセプトロン ニューラルネットワーク 重み 交差検証 k分割 活性化関数 シグモイド ReLU ソフトマックス 温度 エントロピー ジニ不純度 情報利得 決定木 künstliche Intelligenz maschinelles Lernen Konfusionsmatrix Genauigkeit Präzision Sensitivität ROC AUC Standardisierung Normalisierung k-Means Gradientenverfahren Perzeptron Kreuzvalidierung Aktivierungsfunktion Softmax Entropie Gini Informationsgewinn inteligencia artificial aprendizaje automático matriz de confusión exactitud precisión exhaustividad ROC AUC estandarización normalización k-medias descenso de gradiente perceptrón validación cruzada función de activación softmax entropía Gini ganancia de información intelligence artificielle apprentissage automatique matrice de confusion exactitude précision rappel ROC AUC standardisation normalisation k-moyennes descente de gradient perceptron validation croisée fonction d’activation softmax entropie Gini gain d’information intelligenza artificiale apprendimento automatico matrice di confusione accuratezza precisione richiamo ROC AUC standardizzazione normalizzazione k-means discesa del gradiente percettrone validazione incrociata funzione di attivazione softmax entropia Gini guadagno di informazione inteligência artificial aprendizado de máquina matriz de confusão acurácia precisão revocação ROC AUC padronização normalização k-médias gradiente descendente perceptron validação cruzada função de ativação softmax entropia Gini ganho de informação kecerdasan buatan pembelajaran mesin matriks kebingungan akurasi presisi recall ROC AUC standardisasi normalisasi k-means penurunan gradien perceptron validasi silang fungsi aktivasi softmax entropi Gini perolehan informasi 인공지능 머신러닝 혼동 행렬 정확도 정밀도 재현율 ROC AUC 표준화 정규화 k-평균 경사 하강법 퍼셉트론 교차 검증 활성화 함수 소프트맥스 엔트로피 지니 정보 이득 人工智慧 機器學習 混淆矩陣 準確率 精確率 召回率 ROC AUC 標準化 正規化 k平均 梯度下降 感知器 交叉驗證 活化函數 softmax 熵 吉尼 資訊增益',
      () => openIT('ml')],
    ['prac', 'it', '🛠', tr('t.practical-it-calculations.590897', 'Practical IT calculations', '実務の IT 計算'), tr('t.ipv4-subnets-split-vlsm.9b74a3', 'IPv4 subnets split (VLSM), aggregated and looked up, IPv6, KB and KiB, backup windows, SLA and downtime, servers needed (M/M/c), text as UTF-8, UTF-16 and Shift_JIS, bytes to text, CRC-32 and SHA, UNIX time and ISO 8601, chmod and umask, bit masks, colors and contrast ratio', 'IPv4 サブネットの分割（VLSM）・集約・検索、IPv6、KB と KiB、バックアップ時間、SLA と停止時間、必要な台数（M/M/c）、文字の UTF-8・UTF-16・Shift_JIS、バイトから文字、CRC-32 と SHA、UNIX 時間と ISO 8601、chmod と umask、ビットマスク、色とコントラスト比'),
      'ipv4 ipv6 subnet subnetting split vlsm cidr prefix netmask supernet aggregate summarize route summarization longest prefix match acl routing table eui-64 mac address kb kib mb mib gb gib tb tib binary prefix decimal prefix byte bit backup window incremental differential full backup restore retention sla availability uptime downtime nines m/m/c servers staffing call centre call center service level erlang c queue unicode code point utf-8 utf-16 surrogate shift_jis sjis euc-jp mojibake encoding decode base64 url encode percent encoding hex dump crc32 crc-32 sha-1 sha-256 sha-512 checksum hash unix time epoch timestamp iso 8601 time zone 2038 chmod umask permissions rwx setuid sticky bit mask bitmask flags and or xor shift colour color hex rgb hsl contrast ratio wcag accessibility サブネット 分割 集約 経路集約 ルート集約 最長一致 ルーティングテーブル プレフィックス サブネットマスク IPv6 アドレス 省略 EUI-64 キロバイト キビバイト 2進接頭語 バックアップ 増分 差分 フルバックアップ 復元 世代 稼働率 停止時間 SLA ナイン 窓口数 台数 コールセンター サービスレベル アーラン 文字コード コードポイント サロゲートペア シフトJIS 文字化け デコード エンコード Base64 URLエンコード 16進ダンプ CRC32 ハッシュ値 SHA-256 UNIX時間 エポック秒 タイムスタンプ タイムゾーン 2038年問題 パーミッション 権限 ビットマスク フラグ 論理積 論理和 排他的論理和 シフト 色 カラーコード コントラスト比 アクセシビリティ Subnetz Subnetting Routenzusammenfassung Präfix Netzmaske Verfügbarkeit Ausfallzeit Datensicherung inkrementell differenziell Zeichenkodierung Zeitstempel Zeitzone Berechtigungen Bitmaske Farbe Kontrastverhältnis subred división agregación de rutas máscara de red disponibilidad tiempo de inactividad copia de seguridad incremental diferencial codificación marca de tiempo zona horaria permisos máscara de bits color contraste sous-réseau agrégation de routes masque disponibilité temps d’arrêt sauvegarde incrémentale différentielle encodage horodatage fuseau horaire permissions masque de bits couleur contraste sottorete aggregazione maschera disponibilità tempo di fermo backup incrementale differenziale codifica marca temporale fuso orario permessi maschera di bit colore contrasto sub-rede agregação de rotas máscara disponibilidade tempo de inatividade backup incremental diferencial codificação carimbo de tempo fuso horário permissões máscara de bits cor contraste subnet agregasi rute netmask ketersediaan waktu henti cadangan inkremental diferensial pengodean stempel waktu zona waktu izin bitmask warna kontras 서브넷 분할 경로 요약 넷마스크 가용성 다운타임 백업 증분 차등 문자 인코딩 타임스탬프 시간대 권한 비트마스크 색상 명암비 子網路 子網切割 路由彙總 網路遮罩 可用率 停機時間 備份 增量 差異 字元編碼 時間戳記 時區 權限 位元遮罩 顏色 對比度',
      () => openIT('prac')],
    ['testd', 'it', '🧪', tr('t.test-design.7b32da', 'Test design', 'テスト設計'), tr('t.equivalence-classes-and.48dde1', 'Equivalence classes and boundary values on a number line, decision tables checked for contradictions and missing rules, pairwise tests with constraints, the coverage of a decision (C1, C2, MC/DC) with the smallest sets', '数直線で同値分割と境界値、デシジョンテーブルの矛盾と抜け、制約つきのペアワイズ、判定の網羅（C1・C2・MC/DC）と最小のテストの組'),
      'test design test case equivalence partitioning equivalence class boundary value analysis bva decision table cause effect contradiction missing rules pairwise all pairs orthogonal array combinatorial testing t-wise constraints coverage statement coverage c0 branch coverage decision coverage c1 condition coverage c2 condition decision coverage mc/dc mcdc modified condition multiple condition coverage black box white box テスト設計 テストケース 同値分割 同値クラス 境界値分析 境界値 デシジョンテーブル 決定表 原因結果グラフ 矛盾 抜け ペアワイズ オールペア 直交表 組合せテスト 制約 網羅率 カバレッジ 命令網羅 分岐網羅 判定網羅 条件網羅 判定条件網羅 複数条件網羅 MC/DC ブラックボックス ホワイトボックス Testentwurf Testfall Äquivalenzklassen Grenzwertanalyse Entscheidungstabelle paarweises Testen Überdeckung Anweisungsüberdeckung Zweigüberdeckung Bedingungsüberdeckung diseño de pruebas caso de prueba partición de equivalencia valores límite tabla de decisión pruebas por pares cobertura de sentencias cobertura de decisión cobertura de condición conception de tests cas de test partitionnement en classes d’équivalence valeurs limites table de décision tests par paires couverture des instructions couverture des décisions couverture des conditions progettazione dei test caso di test classi di equivalenza valori limite tabella delle decisioni test a coppie copertura delle istruzioni copertura delle decisioni copertura delle condizioni projeto de testes caso de teste partição de equivalência valor limite tabela de decisão teste em pares cobertura de comandos cobertura de decisão cobertura de condição desain pengujian kasus uji partisi ekuivalensi analisis nilai batas tabel keputusan pengujian berpasangan cakupan pernyataan cakupan keputusan cakupan kondisi 테스트 설계 테스트 케이스 동등 분할 경곗값 분석 결정 테이블 페어와이즈 커버리지 구문 커버리지 분기 커버리지 조건 커버리지 測試設計 測試案例 等價類劃分 邊界值分析 決策表 成對測試 覆蓋率 敘述覆蓋 分支覆蓋 條件覆蓋',
      () => openIT('testd')],
    ['emb', 'it', '📟', tr('t.embedded-control-and-signals.2b40fd', 'Embedded, control and signals', '組込み・制御・信号'), tr('t.q-format-fixed-point-integer.be5b0c', 'Q-format fixed point, integer overflow, A/D and D/A LSB, dB and dBm, baud rate error, timer prescalers, DFT and FFT, moving average and IIR, sampling and aliasing, PID response', 'Q 形式の固定小数点、整数のあふれ、A/D・D/A の LSB、dB と dBm、ボーレート誤差、タイマーの分周、DFT と FFT、移動平均と IIR、標本化とエイリアス、PID の応答'),
      'embedded fixed point q format q15 q31 qm.n integer overflow wraparound int8 int16 int32 int64 uint8 uint16 uint32 uint64 two’s complement adc dac analog to digital converter lsb quantization resolution db dbm dbw decibel gain loss power ratio voltage ratio uart baud rate error divisor oversampling timer prescaler counter overflow pwm frequency dft fft fourier transform spectrum moving average iir low pass filter exponential smoothing sampling theorem nyquist aliasing pid controller control loop step response overshoot settling time first order plant dead time 組込み 固定小数点 Q形式 オーバーフロー 桁あふれ 2の補数 AD変換 DA変換 分解能 量子化 デシベル dBm 利得 損失 ボーレート 分周 オーバーサンプリング タイマー プリスケーラー PWM 離散フーリエ変換 高速フーリエ変換 スペクトル 移動平均 ローパスフィルター 指数平滑 標本化定理 ナイキスト エイリアシング PID制御 ステップ応答 行き過ぎ量 整定時間 むだ時間 一次遅れ eingebettet Festkomma Überlauf AD-Wandler DA-Wandler Dezibel Baudrate Teiler Vorteiler Fourier-Transformation gleitender Mittelwert Abtasttheorem Aliasing PID-Regler Sprungantwort sistemas embebidos punto fijo desbordamiento convertidor AD decibelio velocidad en baudios preescalador transformada de Fourier media móvil teorema de muestreo aliasing controlador PID respuesta al escalón systèmes embarqués virgule fixe dépassement convertisseur analogique-numérique décibel débit en bauds prédiviseur transformée de Fourier moyenne mobile théorème d’échantillonnage repliement régulateur PID réponse indicielle sistemi embedded virgola fissa overflow convertitore AD decibel baud rate prescaler trasformata di Fourier media mobile teorema del campionamento aliasing regolatore PID risposta al gradino sistemas embarcados ponto fixo estouro conversor AD decibel taxa de baud prescaler transformada de Fourier média móvel teorema da amostragem aliasing controlador PID resposta ao degrau sistem tertanam titik tetap luapan konverter AD desibel laju baud prescaler transformasi Fourier rata-rata bergerak teorema pencuplikan aliasing pengendali PID respons undak 임베디드 고정소수점 오버플로 AD 변환 데시벨 보레이트 분주 프리스케일러 푸리에 변환 이동 평균 표본화 정리 에일리어싱 PID 제어 계단 응답 嵌入式 定點數 溢位 類比數位轉換 分貝 鮑率 預除頻器 傅立葉轉換 移動平均 取樣定理 混疊 PID 控制 步階響應',
      () => openIT('emb')],
    ['gfx', 'it', '🎮', tr('t.graphics-and-games.c227ca', 'Graphics and games', 'グラフィックス・ゲーム'), tr('t.2d-and-3d-transforms-in.7462c8', '2D and 3D transforms in homogeneous coordinates, vectors (dot and cross products, angle), distance from a point to a line, lerp and easing, Bézier curves, quaternions', '2D・3D の同次座標の変換、ベクトル（内積・外積・角度）、点と直線の距離、lerp とイージング、ベジェ曲線、クォータニオン'),
      'graphics games game math computer graphics cg homogeneous coordinates transformation matrix affine translate rotate rotation scale scaling shear reflect reflection mirror 2d 3d 4x4 3x3 rodrigues vector vectors dot product inner product cross product outer product scalar product norm length magnitude angle between vectors projection unit vector normal parallelogram area distance point line segment perpendicular foot collision lerp linear interpolation inverse lerp remap easing smoothstep ease in ease out color gradient bezier bézier curve control point de casteljau bernstein tangent arc length quaternion slerp axis angle euler angles gimbal lock unity unreal 同次座標 座標変換 変換行列 アフィン変換 平行移動 回転 拡大 縮小 せん断 対称移動 鏡映 ベクトル 内積 外積 なす角 正射影 単位ベクトル 法線 面積 点と直線の距離 垂線 当たり判定 線形補間 補間 イージング ベジェ曲線 ベジエ 制御点 接線 曲線の長さ クォータニオン 四元数 ゲーム グラフィックス cg',
      () => openIT('gfx')]
  ];
  function toolMatches(t, q) {
    // ((2.4.0, TL-7) 円の面積, 部屋の広さを測る: the words of a phrase of Japanese are parted by の, を, に, で, は … between them; area of a circle: the small words are not looked for)
    const said = toolNorm(q), words = said.replace(/([\p{Script=Han}\p{Script=Katakana}ー\d%])[のをにではが](?=[\p{Script=Han}\p{Script=Katakana}])/gu, '$1 ').split(' ').filter((w, i, all) => w && (all.length < 2 || !/^(?:a|an|the|of|in|to|for|de|du|des|la|le|les|el|los|del|di|il|do|da|der|die|das|von|ein|eine|un|una|une|um|uma)$/.test(w)));
    if (!words.length) return false;
    const hay = toolNorm(t[3] + ' ' + t[4] + ' ' + t[5]);
    return words.every((w) => hay.indexOf(w) >= 0);
  }
  // ((2.0.0) the tools of IT and computing are in it.js, read when one of them is opened (the start stays as fast); what they use of the
  // page is given to them (itApi)
  // ((2.0.0, the review of 12-07 14:38, item 8) the texts of the tools of IT, CAD and AR are in i18n-<lang>-tools.js, read before the first
  // of them opens (the start reads only the texts of the page: 385 KB of German instead of 711 KB); without it the tools are in English
  let toolTextsLoading = null;
  function toolTexts() {
    if (JA || LANG === 'en' || !Object.prototype.hasOwnProperty.call(I18N_FILE, LANG)) return Promise.resolve();
    if (!toolTextsLoading) toolTextsLoading = new Promise((res) => {
      const add = () => { try { const f = window.QCALC_I18N_TOOLS && window.QCALC_I18N_TOOLS[LANG]; if (typeof f === 'function') Object.assign(TEXTS, f()); } catch (e) { /* (English then) */ } res(); };
      if (window.QCALC_I18N_TOOLS && window.QCALC_I18N_TOOLS[LANG]) { add(); return; }
      const s = document.createElement('script');
      s.src = 'i18n-' + LANG + '-tools.js';
      s.onload = add;
      s.onerror = () => { s.remove(); toolTextsLoading = null; res(); };
      document.head.append(s);
    });
    return toolTextsLoading;
  }
  function loadIT() { return toolTexts().then(loadIT0); }
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const itLoading = QalcCore.async.once(() => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'it.js';
    s.onload = () => (window.QIT ? resolve(window.QIT) : reject(new Error('it.js')));
    s.onerror = () => { s.remove(); reject(new Error('it.js')); };
    document.head.append(s);
  }));
  function loadIT0() {
    if (window.QIT) return Promise.resolve(window.QIT);
    return itLoading();
  }
  // ((2.0.1, the review of 12-08 14:54) a result of the tools of IT, CAD and AR used (copied, kept in the history, put into the notes) or a
  // value measured (a measurement of CAD, of AR, of the ruler or the protractor): a moment that worked, for the review, as with the other
  // tools; until then the copyText and keepLine given to these tools did not go through reviewMoment. Its conditions and when it is not
  // asked are as they were (reviewWhy). A table saved as CSV was one already (fileSaved), the sheet of a value too (resultSheet); these
  // tools share nothing of their own (a picture of the 3D view shared is one already: 'share')
  const toolMoment = () => reviewMoment('tool');
  const toolCopy = (text) => { copyText(text); toolMoment(); };
  const toolKeep = (o) => { if (QC.ui.twice('line ' + JSON.stringify([o.tool, o.input, o.answer]))) return; addToolLine(o); toolMoment(); };
  // (the notes: only when the lines went into a memo; not when the sheet of the notes was closed or a Pro feature was asked for)
  const toolMemo = async (lines, title) => { const np = openNotesTool(); if (np.importLines && await np.importLines({ lines, csv: '', rows: null, title: title || '', name: '' })) toolMoment(); };
  const toolMemoTable = async (head, rows, title) => { const np = openNotesTool(); if (np.importLines && await np.importLines({ lines: [head].concat(rows).map((r) => r.join(', ')), csv: 'first', rows: [head].concat(rows), title: title || '', name: '', direct: 'table' })) toolMoment(); };
  function itApi() {
    return { el, $, tr, trf, JA, LANG, PCT: QC.PCT, S, store, toast, noAnswer: Bridge.noAnswer, copyText: toolCopy, tapButton, panel, closePanel, sheet, Bridge, debounce, answersOf: QC.fn.answersOf, vibrate, clip, NF: () => NF, commaMode: () => commaMode,
      decSign, toInternal, toDisplay, normalizeExpr, groupText, displayText, resultText, setExpr, focusExpr, commit, openProgKeys, proGate, hasPro, openManual,
      settingsChanged, engineOpts, keepLine: toolKeep, saveTableCsv, proMark: (k) => (PRO_GATES[k] === 'pro' && !hasPro() ? '  ⭐ Pro' : ''),
      toMemo: toolMemo, toMemoTable: toolMemoTable, measured: toolMoment,
      sym: () => (S.it_sym === 'exam' || S.it_sym === 'math' ? S.it_sym : JA ? 'exam' : 'math'),
      toShapes: (v, u) => { const sp = openShapes(); if (sp && sp.putLength) sp.putLength(v, u); } };
  }
  // ---- (2.0.0, group 4) CAD drawings and models: cadp.js (the readers, also run in a worker) and cad.js (the tool), read when it opens
  function loadCAD() { return toolTexts().then(loadCAD0); }
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const cadLoading = QalcCore.async.once(() => {
    const one = (src, ok) => new Promise((res, rej) => { if (ok()) { res(); return; } const sc = document.createElement('script'); sc.src = src; sc.onload = () => (ok() ? res() : rej(new Error(src))); sc.onerror = () => { sc.remove(); rej(new Error(src)); }; document.head.append(sc); });
    return one('cadp.js', () => !!window.CADP).then(() => one('cad.js', () => !!window.QCAD)).then(() => window.QCAD);
  });
  function loadCAD0() {
    if (window.QCAD && window.CADP) return Promise.resolve(window.QCAD);
    return cadLoading();
  }
  function cadApi() {
    return { el, tr, trf, PCT: QC.PCT, tapButton, panel, closePanel, toast, store, groupText, toDisplay, toInternal, commit, proGate, hasPro, engineOpts, Bridge,
      pickCad, saveTableCsv, keepLine: toolKeep, proMark: (k) => (PRO_GATES[k] === 'pro' && !hasPro() ? '  ⭐ Pro' : ''),
      // ((2.0.0, item 29) a mesh of the tool in the 3D view, as a solid of "Shapes"; the gate of the tool was passed when it opened)
      view3d: (link) => openSolid3d(Object.assign({ gated: true }, link)), colors: modelColors, redraw3d: () => requestDraw3d(), turning: () => !!Q3.turning,
      // ((2.0.0, item 30) a value measured: its sheet (into the input field, kept in the history with a note, copied); the materials
      resultSheet, copyText: toolCopy, densities: () => DENSITIES, density: pfDensity, measured: toolMoment,
      // ((2.0.0, item 31) the trial of the tool: going on (a line at its top), and ended when the tool is closed; the note of the tools whose
      // results may be used for work (design, construction)
      trialOn: () => TRYCAD.on, cadClosed: () => endTrycad(), cautionLine,
      toMemoTable: toolMemoTable };
  }
  function openCAD(arg) {
    if (!cadOk()) return Promise.resolve(null);
    const here = QC.ui.stay(); return loadCAD().then((Q) => (here() ? Q.open(cadApi(), arg) : null)).catch((e) => { try { console.error('cad.js', e); } catch (e2) { } toast(tr('t.could-not-open-the-tool.49e0c8', 'Could not open the tool', '道具を開けませんでした'), 2500); });
  }
  // a CAD file chosen: in the browser (and the test page) the browser's picker; the bytes go to cad.js
  let cadPicker = null;
  function pickCad() {
    // ((2.0.0, item 31) on the phone: Android's file picker, as the calculation notes open a file (no permission); the file comes as the
    // event "cadfile" and is taken in parts (cadArrived)
    if (TRYCAD.on) trycadMark();
    if (window.QalcNative && QalcNative.openCadFile) { try { QalcNative.openCadFile(); } catch (e) { if (window.QCAD) window.QCAD.error({ code: 'read' }); } return; }
    if (!cadPicker) {
      cadPicker = el('input', { type: 'file', accept: '.dxf,.svg,.stl,.obj,.ply,.dwg,.step,.stp,.iges,.igs', hidden: '', 'aria-hidden': 'true' });
      cadPicker.addEventListener('change', async () => {
        const f = cadPicker.files && cadPicker.files[0];
        cadPicker.value = '';
        if (!f) return;
        if (f.size > 64 * 1024 * 1024) { if (window.QCAD) window.QCAD.error({ code: 'too-big' }); return; }
        let bytes;
        try { bytes = new Uint8Array(await f.arrayBuffer()); } catch (e) { if (window.QCAD) window.QCAD.error({ code: 'read' }); return; }
        if (window.QCAD) window.QCAD.load(f.name, bytes);
      });
      document.body.append(cadPicker);
    }
    cadPicker.click();
  }
  // ((2.0.0, item 31) a file for the CAD tool read by the phone (CadImport): its parts taken one by one (Base64 of 1 MB each), a part a
  // moment so that the screen goes on (the tool says how much is read), then given to the tool; the phone lets its bytes go
  const cadGen = QalcCore.async.latest('cad');
  // ((2.0.0, the review of 12-07 14:38, 2) the tool opened first when it is not (the page loaded again while the picker was open), as the
  // calculation notes are for a file shared: the trial that was going on goes on (trycadWasOn); then the file given to it
  async function cadTool() {
    const Q = await loadCAD().catch(() => null);
    if (!Q) return null;
    if (Q.isOpen()) return Q;
    if (!hasPro() && !TRYCAD.on && trycadWasOn()) { TRYCAD.on = true; trycadMark(); } // await-ok: the mark of the trial, set once the CAD tool is loaded
    const p = await openCAD();
    return p ? Q : null;
  }
  async function cadArrived(ev) {
    if (!ev) return;
    const Q = await cadTool();
    if (!Q || ev.cancelled) return;
    if (ev.error) { Q.error({ code: ev.error === 'too-big' ? 'too-big' : 'read' }); return; }
    const size = Number(ev.size), parts = Number(ev.parts), my = cadGen.next();
    if (!(size > 0) || !(parts > 0) || size > 64 * 1024 * 1024 || !window.QalcNative || !QalcNative.cadPart) { Q.error({ code: 'read' }); return; }
    let bytes;
    try { bytes = new Uint8Array(size); } catch (e) { Q.error({ code: 'too-big' }); return; }
    let at = 0;
    for (let k = 0; k < parts; k++) {
      if (!cadGen.current(my)) return;
      Q.progress(trf('t.reading-of-mb.9a3293', 'Reading… {0} of {1} MB', '読み込み中… {1} MB のうち {0} MB', Math.round(at / 1048576), Math.max(1, Math.round(size / 1048576))));
      await new Promise((r) => setTimeout(r, 0));
      let b64 = '';
      try { b64 = String(QalcNative.cadPart(k) || ''); } catch (e) { b64 = ''; }
      let bin = '';
      try { bin = b64 ? atob(b64) : ''; } catch (e) { bin = ''; }
      if (!bin || at + bin.length > size) { try { QalcNative.cadDone(); } catch (e) { } Q.error({ code: 'read' }); return; }
      for (let i = 0; i < bin.length; i++) bytes[at + i] = bin.charCodeAt(i);
      at += bin.length;
    }
    try { QalcNative.cadDone(); } catch (e) { }
    if (at !== size) { Q.error({ code: 'read' }); return; }
    Q.load(String(ev.name || 'file').slice(0, 200), bytes);
  }
  // ---- (2.0.0, item 33) AR measuring: ar.js, read when the tool opens; the AR screen is the phone's (ArMeasureActivity)
  function loadAR() { return toolTexts().then(loadAR0); }
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const arLoading = QalcCore.async.once(() => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'ar.js'; sc.onload = () => (window.QAR ? res(window.QAR) : rej(new Error('ar.js'))); sc.onerror = () => { sc.remove(); rej(new Error('ar.js')); }; document.head.append(sc); }));
  function loadAR0() {
    if (window.QAR) return Promise.resolve(window.QAR);
    return arLoading();
  }
  // ((2.1.0, feature/ar-filament) what drew the AR screen the last time in this session ('filament' or 'gles'), for "Technologies in use"
  let arDrawnLast = '';
  function arApi() {
    return { el, tr, trf, tapButton, panel, toast, store, proGate, proMark: (k) => (PRO_GATES[k] === 'pro' && !hasPro() ? '  ⭐ Pro' : ''), resultSheet, copyText: toolCopy, cautionLine, openUrl,
      densities: () => DENSITIES, density: pfDensity, dec: () => NF.dec, openRuler: () => openIT('ruler'), measured: toolMoment,
      // ((2.1.0, feature/ar-filament, D-026) the settings of the AR screen, and what drew it
      arDraw: () => (S.ar_filament === false ? 'gles' : 'filament'), arFps: () => S.ar_fps === true,
      arDrawn: (d) => { if (d === 'filament' || d === 'gles') arDrawnLast = d; } };
  }
  function openAR() {
    const here = QC.ui.stay(); return loadAR().then((Q) => (here() ? Q.open(arApi()) : null)).catch((e) => { try { console.error('ar.js', e); } catch (e2) { } toast(tr('t.could-not-open-the-tool.49e0c8', 'Could not open the tool', '道具を開けませんでした'), 2500); });
  }
  // ((2.1.0, feature/tech-status) the list "Technologies in use" (tech.js, read when it is opened, with the texts of the tools)
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const techLoading = QalcCore.async.once(() => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'tech.js'; sc.onload = () => (window.QTECH ? res(window.QTECH) : rej(new Error('tech.js'))); sc.onerror = () => { sc.remove(); rej(new Error('tech.js')); }; document.head.append(sc); }));
  function loadTech() {
    if (window.QTECH) return Promise.resolve(window.QTECH);
    return techLoading();
  }
  const jsonOf = (f) => { try { const t = f(); return t ? JSON.parse(t) : null; } catch (e) { return null; } };
  function techApi() {
    const N = window.QalcNative || null, D = window.QalcDev || null;
    return { el, tr, trf, panel, copyText,
      licenses: loadLicenses,
      engine: () => ({ ready: engineReady, name: engineName, error: engineError }),
      giac: () => ({ present: casOn(), used: casUsed }), // ((2.1.0, feature/cas-giac)
      mathView: () => S.math_view !== false,
      // ((2.1.0, feature/math-display) MathJax: how many formulas it drew in this session, whether it could not be read, the setting of long lines
      mathJax: () => ({ used: MJ.used, error: MJ.error, edge: wrapMode() === 'edge' }),
      // ((2.1.0, feature/mathlive) the textbook input: on, made, or why it could not be read
      mathLive: () => ({ on: !!S.textbook, ready: !!ML.el, error: ML.error }),
      // (WebGL 2 tried here if the 3D view has not been opened yet: what this phone can do)
      gl3d: () => { if (gl3dWanted()) gl3dReady(); else if (GL3D.state === 0) gl3dInit(); return { state: GL3D.state, renderer: GL3D.renderer || '', error: GL3D.error || '', wanted: gl3dWanted(), used: GL3D.used || '' }; },
      arState: () => { try { return N && N.arState ? String(N.arState()) : D && D.arState ? String(D.arState()) : 'absent'; } catch (e) { return 'error'; } },
      // ((2.1.0, feature/ar-filament) the drawing of the AR screen: the setting, what drew it last in this session
      arDraw: () => ({ filament: S.ar_filament !== false, drawn: arDrawnLast }),
      // ((2.1.0, feature/filament-viewer) the realistic view: the setting, and what drew it the last time in this session
      real: () => ({ vulkan: S.real_vulkan !== false, last: realLast }),
      appInfo: () => jsonOf(() => (N && N.appInfo ? N.appInfo() : D && D.appInfo ? D.appInfo() : '')),
      techInfo: () => jsonOf(() => (N && N.techInfo ? N.techInfo() : D && D.techInfo ? D.techInfo() : '')),
      occtLoaded: () => { try { return !!(window.QCAD && window.QCAD.occtLoaded && window.QCAD.occtLoaded()); } catch (e) { return false; } },
      now: () => fmtTime(clock.now() / 1000) };
  }
  function openTech() {
    const here = QC.ui.stay(); return toolTexts().then(loadTech).then((Q) => (here() ? Q.open(techApi()) : null)).catch((e) => { try { console.error('tech.js', e); } catch (e2) { } toast(tr('t.could-not-open-the-list.8ba805', 'Could not open the list', '一覧を開けませんでした'), 2500); });
  }
  // ((2.2.1, M4-7) what was put in, kept with its number format as the tool keeps it, read in that of now (a line of 2.2.0: as it was)
  function openToolLine(h) { openIT(h.tool, { state: store.saved.decode('qalc.it.' + h.tool, h.state, store.form()) }); }
  // ((2.0.0, the review of 12-06, 4) the input field: an expression of sets or of logic is worked out by the tools of IT, not by the engine
  // (which read {1,2,3} ∪ {3,4} as vectors and spoke of cross()). Sets: ∪ ∩ ∈ ∉ ⊆ ⊂ ⊇ ⊃ ᶜ, Δ between two sets, − between two { }, |{…}|,
  // P({…}), and Name = {…} (a set kept for the next expressions). Logic: ∧ ∨ ¬ ⊕ ↔ ⇔ ⇒ ↑ ↓ with names or only 0 and 1, and p → q of single
  // letters (→ otherwise converts units, as before)
  function itKindOf(raw) {
    const t = String(raw || '');
    if (!t.trim() || t.length > 2000) return null;
    if (/[∪∩∈∉⊆⊂⊇⊃ᶜ]/.test(t) || /[}\p{L})]\s*Δ\s*[{(\p{L}]/u.test(t) || /\}\s*[−-]\s*\{/.test(t) || /^\s*\|\s*\{.*\}\s*\|\s*$/.test(t) || /^\s*P\(\s*\{/.test(t) ||
      /^\s*[\p{L}_][\p{L}\p{N}_]*\s*=\s*\{[^{}]*\}\s*$/u.test(t)) return 'sets';
    const words = t.replace(/\b(and|or|not|xor|nand|nor|AND|OR|NOT|XOR|NAND|NOR)\b/g, '');
    // ((2.2.0, QRF-36 of ChatGPT's review) comparisons (π > 2, 1 ≦ 2) are worked out by the engine, which reads ¬ ∧ ∨ with them; the tool
    // could not read > and said so. π and ℯ are numbers, not names of propositions. Only 0 and 1: joined by an operator of logic, an
    // expression of logic (1 ∧ 0); ¬ alone before them is the inversion of the bits, as before any number (D-059 ②: ¬1 = −2, ¬(10) = −11),
    // the tool had read 1 as true and 10 as two bits)
    if (/[<>≤≥≦≧≠=]/.test(t.replace(/[⇔⇒↔→]/g, ''))) return null;
    if (/[∧∨¬⊕↔⇔⇒↑↓]/.test(t) && (/\p{L}/u.test(words.replace(/[πℯ]/g, '')) || (/^[\s01()∧∨¬⊕↔⇔⇒↑↓→]+$/.test(t) && /[∧∨⊕↔⇔⇒↑↓→]/.test(t)))) return 'logic';
    // ((2.3.1, T-13) 0 and 1 joined by → alone: p → q of values, as 1 ⇒ 0; it was a conversion "to 0", and 1 → 0 was 1)
    if (/^[\s01()→]+$/.test(t) && /[01)]\s*→\s*[01(]/.test(t) && !/[01]\s*[01]/.test(t)) return 'logic';
    if (/→/.test(t) && /^[\s()A-Za-z¬→↔∧∨]+$/.test(t) && !/[A-Za-z]{2}/.test(t)) return 'logic';
    return null;
  }
  async function itWork(kind, raw, dry) {
    const IT = await loadIT();
    try { return { ok: true, r: IT.calc(kind, raw, itApi(), dry) }; } catch (e) { return { ok: false, error: IT.errText(e, itApi()) }; }
  }
  const itGen = QalcCore.async.latest('itPreview');
  async function itPreview(kind, raw) {
    const my = itGen.next(), fg = exprEl.gen.now();
    const w = await itWork(kind, raw, true);
    if (!itGen.current(my) || !exprEl.gen.current(fg)) return;
    showPreview(null);
    if (w.ok) { previewEl.textContent = (/=/.test(w.r.answer) ? '' : '= ') + w.r.answer; msgEl.textContent = w.r.note || ''; msgEl.className = 'msg'; }
    else { msgEl.textContent = w.error; msgEl.className = 'msg error'; }
  }
  // ((2.2.0, QRF-68) keep: a line pasted into the history, the field and its message left as they are; a failure is counted by the paste)
  async function itCommit(kind, raw, keep) { // await-ok(2): part of = (committing): the field is emptied only when its lane did not move (CW-3)
    const edits = exprEl.gen.now(), w = await itWork(kind, raw, false);
    if (!w.ok) { if (!keep) { msgEl.textContent = w.error; msgEl.className = 'msg error'; } return; }
    // ((2.3.0, NG-735) its answer a number (1 (true), |{1, 2, 3}| = 3): the engine keeps it as ans, as of any line; until then ans × 3 after it went on
    // from the line before it, and #n of it could not be used
    const line = Object.assign({}, w.r, { again: (st) => window.QIT.again(kind, st, itApi()) }), passed = toolLinePassed(line); // (before ans is given it)
    if (QalcCore.gate.isStop(passed)) { toast(passed.what, 5000); return; } // (not in msgEl: the live answer that comes a moment later empties it)
    const kept1 = w.r.value !== undefined && histStore.room() ? await Bridge.eqCalc(w.r.value, engineOpts.value(), 0, true) : null;
    addToolLine(Object.assign({}, line, { mini: w.r.mini || null, value: came(kept1) ? w.r.value : undefined }));
    // ((2.2.1, fix/review7-it, CW-3 of the reviewer's whole review of 12-21) the field emptied only when it was not edited while it.js
    // loaded (its edits counted as for RPN's ENTER, A9): until then what was typed meanwhile was lost, also the same text typed again
    if (!keep) { if (exprEl.gen.current(edits)) { exprEl.value = ''; exprChanged(); QC.steps.begin(); showPreview(null); } msgEl.textContent = ''; }
  }
  // the band of the signs of sets or of logic above the field, while such an expression is typed
  // (made when first needed: exprChanged may come before this part of the file has run)
  let itBand = null, itBandKind = null;
  function updateItBand() {
    const k = itKindOf(exprEl.value);
    if (!itBand) { if (!k) return; itBand = el('div', { class: 'it-band', role: 'group' }); exprEl.parentNode.insertBefore(itBand, exprEl); }
    itBand.hidden = !k;
    if (!k || k === itBandKind) return;
    itBandKind = k;
    itBand.textContent = '';
    itBand.setAttribute('aria-label', k === 'sets' ? tr('t.signs-of-sets.3903e6', 'Set symbols', '集合の記号') : tr('t.signs-of-logic.e217c3', 'Logic symbols', '論理の記号'));
    const signs = k === 'sets' ? ['∪', '∩', '−', 'Δ', 'ᶜ', '∈', '⊆', '{ }', '|'] : ['¬', '∧', '∨', '⊕', '→', '↔', '( )'];
    for (const sg of signs) itBand.append(tapButton({ class: 'chip it-band-b', type: 'button', text: sg }, () => { const pair = { '{ }': '{}', '( )': '()' }; if (pair[sg]) insert(pair[sg], 1); else insert(sg); exprChanged(true); }));
    itBand.append(tapButton({ class: 'chip it-band-b it-band-open', type: 'button', text: k === 'sets' ? tr('t.sets-and-venn-diagrams.40815d', 'Sets and Venn diagrams', '集合とベン図') + ' ›' : tr('t.logic-and-truth-tables.b0e102', 'Logic and truth tables', '論理と真理値表') + ' ›' }, async () => {
      // the tool opened with the expression (the sets written in it named as in the line of the history)
      const raw = exprEl.value.trim(), kk = itKindOf(raw) || k, w = await itWork(kk, raw, true);
      openIT(kk, { state: w.ok ? w.r.state : kk === 'sets' ? { defs: '', ex: raw } : { ex: raw, arg: '' } });
    }));
  }
  function openIT(id, arg) {
    const here = QC.ui.stay(); return loadIT().then((IT) => (here() ? IT.open(id, arg, Object.assign(itApi(), { here })) : null)) /* ((L70) not when the user has gone back meanwhile) */.catch((e) => { try { console.error('it.js', e); } catch (e2) { } toast(tr('t.could-not-open-the-tool.49e0c8', 'Could not open the tool', '道具を開けませんでした'), 2500); });
  }
  function useTool(t) {
    const gate = t[7] || t[0];
    if (PRO_GATES[gate] && !proGate(gate)) return; // a tool made a Pro feature asks first (1.12.0; 1.16.0: by the key t[7] when it has one)
    if ((t[1] === 'shop' || t[1] === 'money' || t[1] === 'time') && !proGate('everyday')) return;
    const recent = (store.get('qalc.tools.recent', []) || []).filter((id) => id !== t[0] && TOOLS.some((x) => x[0] === id));
    recent.unshift(t[0]);
    store.persist('qalc.tools.recent', recent.slice(0, 4));
    QC.now.way('tool', t[0]);
    t[6]();
    // "Used last" is up to date when Tools is seen again (after the tool's panel has covered it)
    setTimeout(() => { if (panels.tools && panels.tools.refresh) panels.tools.refresh(); }, 400);
  }
  function toolRow(t) {
    return tapButton({ class: 'tool-row', 'data-tool': t[0] }, () => useTool(t))
      .appendChild(el('span', { class: 'ico', text: t[2] })).parentNode
      .appendChild(el('span', { class: 'tool-t' }, el('span', { class: 'n', text: t[3] }), el('span', { class: 'd', text: t[4] }))).parentNode;
  }
  QC.give.tools = () => openTools();
  function openTools() {
    const left = document.querySelector('.panel[data-panel="tools"]:not(.open) input.search'); if (left instanceof HTMLInputElement) left.value = ''; // ((2.3.2, SC-5) opened again from the menu: the whole list, not what was searched for before)
    const p = panel('tools', tr('t.tools.4fa8cc', 'Tools', '道具'), (p) => {
      const search = el('input', { class: 'search', type: 'search', autocomplete: 'off', spellcheck: 'false',
        placeholder: tr('t.what-do-you-want-to-do.8d4f6e', 'What do you want to do?', 'やりたいことで探す'), 'aria-label': tr('t.find-a-tool-by-what-you-want.4e2066', 'Find a tool by what you want to do', 'やりたいことで道具を探す') });
      const found = el('div', { class: 'tool-found', 'aria-live': 'polite' });
      const lists = el('div', { class: 'tool-lists' });
      // ((2.2.1, IM-01) the groups in one row that stays at the top: a tap goes to the group. 57 tools are 8 screens of 360 × 740: "Graphics and
      // games" took 8 swipes. The group in sight is marked; not shown while a word is searched
      const jump = el('div', { class: 'tool-jump', role: 'group', 'aria-label': tr('t.tools.4fa8cc', 'Tools', '道具') });
      const heads = new Map(); // cache-ok: state (the headings now in the list)
      const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const gap = () => jump.offsetHeight + 4;
      const goTo = (g) => { const h = heads.get(g); if (h) p.body.scrollTo({ top: p.body.scrollTop + h.getBoundingClientRect().top - p.body.getBoundingClientRect().top - gap(), behavior: calm() ? 'auto' : 'smooth' }); };
      for (const [g, name] of TOOL_GROUPS) jump.append(tapButton({ class: 'area-chip', text: name, 'data-group': g }, () => goTo(g)));
      const mark = () => {
        const y = p.body.getBoundingClientRect().top + gap() + 24, end = p.body.scrollTop + p.body.clientHeight >= p.body.scrollHeight - 2;
        let on = null;
        for (const [g, h] of heads) if (end || h.getBoundingClientRect().top <= y) on = g;
        for (const b of jump.children) {
          const is = b.dataset.group === on;
          if (is === b.classList.contains('on')) continue;
          b.classList.toggle('on', is); b.setAttribute('aria-pressed', String(is));
          if (is) jump.scrollTo({ left: b.offsetLeft - (jump.clientWidth - b.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' });
        }
      };
      let due = 0;
      p.body.addEventListener('scroll', () => { if (!due) due = requestAnimationFrame(() => { due = 0; mark(); }); }, { passive: true });
      p.body.append(search, el('div', { class: 'form-hint tool-eg', text: tr('t.for-example-tax-loan-days.575c55', 'For example: tax, loan, days, tank, volume', '例：消費税、ローン、日数、タンク、体積') }), QC.ui.band(jump, [tr('t.all-categories.060be0', 'All categories', '全分類'), tr('t.close.bbfa77', 'Close', '閉じる')]), found, lists);
      const fill = () => {
        lists.textContent = '';
        const recent = (store.get('qalc.tools.recent', []) || []).map((id) => TOOLS.find((t) => t[0] === id)).filter(Boolean);
        if (recent.length) lists.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.used-last.49defc', 'Recently used', '最近使った道具') }), el('div', { class: 'card tool-list' }, ...recent.map(toolRow)));
        for (const [g, name] of TOOL_GROUPS) {
          const in_ = TOOLS.filter((t) => t[1] === g);
          const head = el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: name });
          heads.set(g, head);
          if (in_.length) lists.append(head, el('div', { class: 'card tool-list' }, ...in_.map(toolRow)));
        }
        // 1.12.0 (C3): in the app, the widget and the tile
        if (quickApi()) lists.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.home-screen.b6716b', 'Home screen', 'ホーム画面') }), el('div', { class: 'card tool-list' }, quickRow()));
      };
      const find = () => {
        const q = search.value;
        found.textContent = '';
        lists.hidden = jump.hidden = !!q.trim();
        if (!q.trim()) return;
        const hit = TOOLS.filter((t) => toolMatches(t, q)), own1 = hit.find((t) => toolNorm(t[3]) === toolNorm(q)); // (the tool called so first)
        const hits = (own1 ? [own1].concat(hit.filter((t) => t !== own1)) : hit).map(toolRow);
        if (quickMatches(q)) hits.push(quickRow());
        const typed = Bridge.typedForms(q, toolMatches, hits.length > 0);
        if (hits.length) found.append(el('div', { class: 'card tool-list' }, ...hits));
        if (typed) found.append(typed);
        else if (!hits.length) found.append(el('div', { class: 'card muted', text: tr('t.no-tool-was-found-for-this.672ad8', 'No tool was found for this. Try another word, or choose from the list below the search box after clearing it. Many calculations can also be typed directly, for example 5 km to mi.', 'この言葉では道具が見つかりませんでした。別の言葉で探すか、検索欄を空にして一覧から選んでください。5 km to mi のように、計算画面に直接入れて計算できることも多くあります。') }));
      };
      search.addEventListener('input', find);
      p.refresh = () => { fill(); find(); mark(); };
    });
    p.refresh();
    return p;
  }
  // ---- (1.18.0, ② Physics formulas; free, your own formulas saved: QCalc Pro, the key 'physics_own') 46 formulas of high-school physics
  // (mechanics, heat, waves and light, electricity and magnetism, atoms). Choose a formula and the quantity to find; the others are
  // typed with any unit (72 km/h, 30 cm, 2 eV; a number alone has the unit shown). The answer: the formula changed for it (written by
  // hand, checked in the tests: each one put back into the formula), the value worked out by the engine and given in the unit shown,
  // rounded to the significant digits of the values typed, the check of its units (the dimension the engine gives, ④), when the formula
  // may be used and a mistake often made. Temperatures are made kelvins first (27 °C → 300.15 K), a difference of temperature counts
  // °C as K. The constants are those of the engine (CODATA 2022: G, h, c, ε₀, R); g is a box (9.8 m/s² at first, as in school).
  // Your own formula (F = m a): the unknown becomes x and the engine solves for it (solve(…, x)): the letters of a formula would be
  // read as units (a: are, v: volt), x is an unknown to the engine; saving it in the list is QCalc Pro.
  const PH_CATS = () => [['mech', tr('t.mechanics.d4a20d', 'Mechanics', '力学')], ['thermo', tr('t.heat.64c6ca', 'Heat', '熱')], ['wave', tr('t.waves-and-light.215c2e', 'Waves and light', '波と光')],
    ['em', tr('t.electricity-and-magnetism.fb51c1', 'Electricity and magnetism', '電気と磁気')], ['modern', tr('t.atoms-and-photons.8c5fb4', 'Atoms and photons', '原子と光子')]];
  // the names of the quantities
  const PV = () => ({
    v: tr('t.speed.92b632', 'speed', '速さ'), v0: tr('t.initial-speed.64f885', 'initial speed', '初速度'), a: tr('t.acceleration.80879c', 'acceleration', '加速度'), t: tr('t.time.714eea', 'time', '時間'), x: tr('t.displacement.c38690', 'displacement', '変位'),
    h: tr('t.height.73e7e5', 'height', '高さ'), hf: tr('t.height-fallen.8797fe', 'height fallen', '落ちた高さ'), g: tr('t.gravitational-acceleration.bd2961', 'gravitational acceleration', '重力加速度'), F: tr('t.force.fafec1', 'force', '力'), m: tr('t.mass.96dcf3', 'mass', '質量'),
    W: tr('t.weight.afe044', 'weight', '重さ（重力）'), f: tr('t.friction.ded4dd', 'friction', '摩擦力'), mu: tr('t.coefficient-of-friction.86dcbe', 'coefficient of friction', '摩擦係数'), N: tr('t.normal-force.a999bc', 'normal force', '垂直抗力'),
    work: tr('t.work.e274ee', 'work', '仕事'), dist: tr('t.distance-moved.1d556a', 'distance moved', '移動距離'), th: tr('t.angle.11a921', 'angle', '角度'), K: tr('t.kinetic-energy.3ea71d', 'kinetic energy', '運動エネルギー'),
    U: tr('t.potential-energy.f310fe', 'potential energy', '位置エネルギー'), k: tr('t.spring-constant.66ac19', 'spring constant', 'ばね定数'), ext: tr('t.extension.f98961', 'extension', '伸び'), Fs: tr('t.spring-force.8c39b6', 'spring force', '弾性力'),
    Us: tr('t.elastic-energy.eb3c99', 'elastic energy', '弾性エネルギー'), P: tr('t.power.b573f2', 'power', '仕事率'), p: tr('t.momentum.503c4a', 'momentum', '運動量'), Fa: tr('t.average-force.61e98c', 'average force', '平均の力'),
    dv: tr('t.change-of-velocity.b5bae2', 'change of velocity', '速度の変化'), Fc: tr('t.centripetal-force.10733b', 'centripetal force', '向心力'), r: tr('t.radius.ef7eea', 'radius', '半径'), T: tr('t.period.54235b', 'period', '周期'),
    L: tr('t.length-of-the-string.ba31bd', 'length of the string', '糸の長さ'), th0: tr('t.amplitude-angle.cd2cca', 'amplitude (angle)', '振れ幅（角度）'), Fg: tr('t.gravitational-force.b70b28', 'gravitational force', '万有引力'),
    M: tr('t.mass-of-the-large-body.5c85b6', 'mass of the large body', '大きい物体の質量'), m2: tr('t.mass-of-the-small-body.8e2105', 'mass of the small body', '小さい物体の質量'), d: tr('t.distance.104082', 'distance', '距離'),
    vo: tr('t.orbital-speed.ddfc1b', 'orbital speed', '軌道の速さ'), pr: tr('t.pressure.3b4c0c', 'pressure', '圧力'), V: tr('t.volume.d387fc', 'volume', '体積'), n: tr('t.amount-of-substance.42442a', 'amount of substance', '物質量'), Tk: tr('t.temperature.7033e9', 'temperature', '温度'),
    Q: tr('t.heat.853911', 'heat', '熱量'), c: tr('t.specific-heat.8c609a', 'specific heat', '比熱'), dT: tr('t.change-of-temperature.03bef5', 'change of temperature', '温度変化'), dL: tr('t.change-of-length.32f627', 'change of length', '伸び'),
    al: tr('t.linear-expansion-coefficient.cac663', 'linear expansion coefficient', '線膨張率'), L0: tr('t.length.3d5497', 'length', '長さ'), vw: tr('t.wave-speed.d9d0e6', 'wave speed', '波の速さ'), fr: tr('t.frequency.48a883', 'frequency', '振動数'),
    lam: tr('t.wavelength.0d053a', 'wavelength', '波長'), n1: tr('t.refractive-index-1.ee4502', 'refractive index 1', '屈折率 1'), th1: tr('t.angle-1.c17895', 'angle 1', '角度 1'), n2: tr('t.refractive-index-2.99bb47', 'refractive index 2', '屈折率 2'),
    th2: tr('t.angle-2.e43420', 'angle 2', '角度 2'), fp: tr('t.frequency-heard.f98a8a', 'frequency heard', '聞こえる振動数'), fs: tr('t.frequency-of-the-source.c96421', 'frequency of the source', '音源の振動数'), Vs: tr('t.speed-of-sound.7f5e33', 'speed of sound', '音の速さ'),
    vob: tr('t.speed-of-the-observer-toward.523b1c', 'speed of the observer (toward: +)', '観測者の速さ（近づく向きが ＋）'), vsr: tr('t.speed-of-the-source-toward.5a76ef', 'speed of the source (toward: +)', '音源の速さ（近づく向きが ＋）'),
    la: tr('t.distance-to-the-object.eaf794', 'distance to the object', '物体までの距離'), lb: tr('t.distance-to-the-image.833975', 'distance to the image', '像までの距離'), lf: tr('t.focal-length.2c4f5d', 'focal length', '焦点距離'),
    Ve: tr('t.voltage.cb8dbf', 'voltage', '電圧'), R: tr('t.resistance.181efe', 'resistance', '抵抗'), I: tr('t.current.405ab5', 'current', '電流'), Pe: tr('t.electric-power.c04a06', 'electric power', '電力'), rho: tr('t.resistivity.43230c', 'resistivity', '抵抗率'),
    S: tr('t.cross-sectional-area.df2762', 'cross-sectional area', '断面積'), Sp: tr('t.area-of-a-plate.dfd217', 'area of a plate', '極板の面積'), dp: tr('t.gap-between-the-plates.315673', 'gap between the plates', '極板の間隔'), q: tr('t.charge.5ea9c3', 'charge', '電気量'),
    C: tr('t.capacitance.7e1acc', 'capacitance', '電気容量'), er: tr('t.relative-permittivity.f3151e', 'relative permittivity', '比誘電率'), Uc: tr('t.energy-stored.fa6e80', 'energy stored', '静電エネルギー'), Fe: tr('t.electric-force.9afc40', 'electric force', '静電気力'),
    q1: tr('t.charge-1.841532', 'charge 1', '電気量 1'), q2: tr('t.charge-2.eb31a7', 'charge 2', '電気量 2'), B: tr('t.magnetic-flux-density.6559b9', 'magnetic flux density', '磁束密度'), Lw: tr('t.length-of-the-wire.ae257c', 'length of the wire', '導線の長さ'),
    emf: tr('t.induced-voltage.4f9a6b', 'induced voltage', '誘導起電力'), E: tr('t.energy.173d91', 'energy', 'エネルギー'), Ep: tr('t.energy-of-a-photon.069116', 'energy of a photon', '光子のエネルギー')
  });
  // [id, category, name, formula, [[key, symbol, name, unit, first value]], { key: [the formula for it, its calculation ({key}: a value)] },
  //  when it may be used, a mistake often made, example values]
  const PHYS = () => [
    ['uam1', 'mech', tr('t.uniform-acceleration.7d7345', 'Uniform acceleration: velocity', '等加速度運動：速度'), 'v = v₀ + at', [['v', 'v', 'v', 'm/s'], ['v0', 'v₀', 'v0', 'm/s'], ['a', 'a', 'a', 'm/s^2'], ['t', 't', 't', 's']],
      { v: ['v = v₀ + at', '{v0} + {a}*{t}'], v0: ['v₀ = v − at', '{v} - {a}*{t}'], a: ['a = (v − v₀) / t', '({v} - {v0})/{t}'], t: ['t = (v − v₀) / a', '({v} - {v0})/{a}'] },
      tr('t.a-straight-line-with-a.cb4d27', 'A straight line with a constant acceleration', '一直線上で、加速度が一定のとき'), tr('t.choose-the-positive.584208', 'Choose the positive direction first: slowing down is a negative a', '先に正の向きを決めます。減速なら a は負'), { v0: '10', a: '2', t: '3', v: '16' }],
    ['uam2', 'mech', tr('t.uniform-acceleration.b1e071', 'Uniform acceleration: displacement', '等加速度運動：変位'), 'x = v₀t + ½at²', [['x', 'x', 'x', 'm'], ['v0', 'v₀', 'v0', 'm/s'], ['t', 't', 't', 's'], ['a', 'a', 'a', 'm/s^2']],
      { x: ['x = v₀t + ½at²', '{v0}*{t} + {a}*{t}^2/2'], v0: ['v₀ = x/t − ½at', '{x}/{t} - {a}*{t}/2'], a: ['a = 2(x − v₀t) / t²', '2*({x} - {v0}*{t})/{t}^2'],
        // ((2.3.1, T-06) the first time from 0 on, whatever the signs, and with a = 0: (−v₀ + √…)/a was the second one when v₀ and a are opposed (thrown up
        // from a cliff: −1.24 s). A time before 0 (the third entry) is no answer
        t: ['t = 2x / (v₀ ± √(v₀² + 2ax))', '2*{x}/({v0} + sgn({x})*sqrt({v0}^2 + 2*{a}*{x}))', (t) => (t < 0 ? tr('t.it-is-not-at-x-at-any-time.7c5c19', 'It is not at x at any time from 0 on', '0 秒より後に x に着くことはありません') : '')] },
      tr('t.a-constant-acceleration-t-is.130355', 'A constant acceleration; t is the first time from 0 on at which it is at x (± is + for x > 0, − for x < 0)', '加速度が一定。t は 0 秒から後で x に初めて着く時刻（± は x > 0 なら +、x < 0 なら −）'), tr('t.x-is-the-displacement-from.9fd958', 'x is the displacement (from the start, with its sign), not the distance traveled', 'x は変位（出発点からの位置、向きも含む）で、道のりではありません'), { v0: '10', t: '4', a: '2', x: '56' }],
    ['uam3', 'mech', tr('t.uniform-acceleration-without.2ad446', 'Uniform acceleration: without the time', '等加速度運動：時間を使わない式'), 'v² − v₀² = 2ax', [['v', 'v', 'v', 'm/s'], ['v0', 'v₀', 'v0', 'm/s'], ['a', 'a', 'a', 'm/s^2'], ['x', 'x', 'x', 'm']],
      { v: ['v = √(v₀² + 2ax)', 'sqrt({v0}^2 + 2*{a}*{x})'], v0: ['v₀ = √(v² − 2ax)', 'sqrt({v}^2 - 2*{a}*{x})'], a: ['a = (v² − v₀²) / (2x)', '({v}^2 - {v0}^2)/(2*{x})'], x: ['x = (v² − v₀²) / (2a)', '({v}^2 - {v0}^2)/(2*{a})'] },
      tr('t.a-constant-acceleration-v.15afe3', 'A constant acceleration; v and v₀ here are speeds (√ gives the positive one)', '加速度が一定。ここでの v・v₀ は速さ（√ は正の値）'), tr('t.forgetting-the-square-of-v.6eceab', 'Forgetting the square of v₀, or the 2 of 2ax', 'v₀ の 2 乗や 2ax の 2 を忘れる'), { v0: '10', a: '2', x: '75', v: '20' }],
    ['fall', 'mech', tr('t.free-fall-height-and-time.97d7b3', 'Free fall: height and time', '自由落下：高さと時間'), 'h = ½gt²', [['h', 'h', 'hf', 'm'], ['t', 't', 't', 's'], ['g', 'g', 'g', 'm/s^2', '9.8']],
      { h: ['h = ½gt²', '{g}*{t}^2/2'], t: ['t = √(2h / g)', 'sqrt(2*{h}/{g})'], g: ['g = 2h / t²', '2*{h}/{t}^2'] },
      tr('t.dropped-from-rest-no-air.0fa9de', 'Dropped from rest, no air resistance', '静かに落とす（初速度 0）、空気の抵抗なし'), tr('t.h-is-the-height-fallen-not.077508', 'h is the height fallen, not the height above the ground', 'h は落ちた高さで、地面からの高さではありません'), { t: '2', h: '19.6' }],
    ['fallv', 'mech', tr('t.free-fall-speed-and-height.a4b3a4', 'Free fall: speed and height', '自由落下：速さと高さ'), 'v = √(2gh)', [['v', 'v', 'v', 'm/s'], ['g', 'g', 'g', 'm/s^2', '9.8'], ['h', 'h', 'hf', 'm']],
      { v: ['v = √(2gh)', 'sqrt(2*{g}*{h})'], h: ['h = v² / (2g)', '{v}^2/(2*{g})'], g: ['g = v² / (2h)', '{v}^2/(2*{h})'] },
      tr('t.from-rest-no-air-resistance.b63259', 'From rest, no air resistance (energy: mgh = ½mv²)', '静かに落とす、空気の抵抗なし（エネルギー：mgh = ½mv²）'), tr('t.the-speed-does-not-depend-on.b39741', 'The speed does not depend on the mass', '速さは質量によりません'), { h: '10', v: '14' }],
    ['newton', 'mech', tr('t.equation-of-motion.376c1e', 'Equation of motion', '運動方程式'), 'F = ma', [['F', 'F', 'F', 'N'], ['m', 'm', 'm', 'kg'], ['a', 'a', 'a', 'm/s^2']],
      { F: ['F = ma', '{m}*{a}'], m: ['m = F / a', '{F}/{a}'], a: ['a = F / m', '{F}/{m}'] },
      tr('t.f-is-the-sum-of-all-the.4e8267', 'F is the sum of all the forces on the body', 'F は物体にはたらく力の合力'), tr('t.using-one-force-instead-of.f20508', 'Using one force instead of the sum, or grams instead of kilograms', '合力でなく 1 つの力を使う、kg でなく g を使う'), { m: '2', a: '3', F: '6' }],
    ['weight', 'mech', tr('t.weight.69c0b8', 'Weight', '重力（重さ）'), 'W = mg', [['W', 'W', 'W', 'N'], ['m', 'm', 'm', 'kg'], ['g', 'g', 'g', 'm/s^2', '9.8']],
      { W: ['W = mg', '{m}*{g}'], m: ['m = W / g', '{W}/{g}'], g: ['g = W / m', '{W}/{m}'] },
      tr('t.near-the-surface-of-the.b7f741', 'Near the surface of the Earth', '地表の近く'), tr('t.mass-kg-and-weight-n-are.d7c3e8', 'Mass (kg) and weight (N) are different quantities', '質量（kg）と重さ（N）は別の量'), { m: '5', W: '49' }],
    ['friction', 'mech', tr('t.friction.6498f7', 'Friction', '摩擦力'), 'f = μN', [['f', 'f', 'f', 'N'], ['mu', 'μ', 'mu', ''], ['N', 'N', 'N', 'N']],
      { f: ['f = μN', '{mu}*{N}'], mu: ['μ = f / N', '{f}/{N}'], N: ['N = f / μ', '{f}/{mu}'] },
      tr('t.sliding-friction-or-the.1e4b5a', 'Sliding friction, or the largest static friction; μ has no unit', '動摩擦力、または最大摩擦力。μ に単位はありません'), tr('t.n-is-the-normal-force-not.d5952e', 'N is the normal force, not always mg (a slope: mg cos θ)', 'N は垂直抗力で、いつも mg ではありません（斜面なら mg cos θ）'), { mu: '0.3', N: '20', f: '6' }],
    ['work', 'mech', tr('t.work.00040b', 'Work', '仕事'), 'W = Fx cos θ', [['W', 'W', 'work', 'J'], ['F', 'F', 'F', 'N'], ['x', 'x', 'dist', 'm'], ['th', 'θ', 'th', '°', '0']],
      { W: ['W = Fx cos θ', '{F}*{x}*cos({th})'], F: ['F = W / (x cos θ)', '{W}/({x}*cos({th}))'], x: ['x = W / (F cos θ)', '{W}/({F}*cos({th}))'], th: ['θ = arccos(W / (Fx))', 'acos({W}/({F}*{x}))'] },
      tr('t.a-constant-force-is-the.d5553c', 'A constant force; θ is the angle between the force and the motion', '力が一定。θ は力と移動の向きのなす角'), tr('t.a-force-at-right-angles-to.91ff42', 'A force at right angles to the motion does no work (cos 90° = 0)', '移動に垂直な力は仕事をしません（cos 90° = 0）'), { F: '10', x: '5', th: '60', W: '25' }],
    ['kinetic', 'mech', tr('t.kinetic-energy.732827', 'Kinetic energy', '運動エネルギー'), 'K = ½mv²', [['K', 'K', 'K', 'J'], ['m', 'm', 'm', 'kg'], ['v', 'v', 'v', 'm/s']],
      { K: ['K = ½mv²', '{m}*{v}^2/2'], m: ['m = 2K / v²', '2*{K}/{v}^2'], v: ['v = √(2K / m)', 'sqrt(2*{K}/{m})'] },
      tr('t.speeds-much-less-than-light.af94c4', 'Speeds much less than light', '光より十分遅いとき'), tr('t.twice-the-speed-is-four.4837fd', 'Twice the speed is four times the energy', '速さが 2 倍になると、エネルギーは 4 倍'), { m: '2', v: '3', K: '9' }],
    ['potential', 'mech', tr('t.gravitational-potential.e54755', 'Gravitational potential energy', '重力による位置エネルギー'), 'U = mgh', [['U', 'U', 'U', 'J'], ['m', 'm', 'm', 'kg'], ['g', 'g', 'g', 'm/s^2', '9.8'], ['h', 'h', 'h', 'm']],
      { U: ['U = mgh', '{m}*{g}*{h}'], m: ['m = U / (gh)', '{U}/({g}*{h})'], g: ['g = U / (mh)', '{U}/({m}*{h})'], h: ['h = U / (mg)', '{U}/({m}*{g})'] },
      tr('t.near-the-surface-of-the.0f7355', 'Near the surface of the Earth; h from the level you choose as 0', '地表の近く。h は基準に選んだ高さから'), tr('t.the-level-of-h-0-can-be.974355', 'The level of h = 0 can be chosen; only differences of U matter', 'h = 0 の高さは選べます。意味があるのは U の差'), { m: '2', h: '5', U: '98' }],
    ['spring', 'mech', tr('t.hooke-s-law.556f54', 'Hooke’s law', 'フックの法則'), 'F = kx', [['F', 'F', 'Fs', 'N'], ['k', 'k', 'k', 'N/m'], ['x', 'x', 'ext', 'm']],
      { F: ['F = kx', '{k}*{x}'], k: ['k = F / x', '{F}/{x}'], x: ['x = F / k', '{F}/{k}'] },
      tr('t.a-spring-stretched-or.cd5f3f', 'A spring stretched or pressed within its limit', 'ばねの弾性の範囲内'), tr('t.x-is-the-extension-from-the.5fa1b5', 'x is the extension from the natural length, not the length', 'x は自然の長さからの伸びで、ばねの長さではありません'), { k: '200', x: '0.05', F: '10' }],
    ['springU', 'mech', tr('t.elastic-energy-of-a-spring.dcb0ea', 'Elastic energy of a spring', 'ばねの弾性エネルギー'), 'U = ½kx²', [['U', 'U', 'Us', 'J'], ['k', 'k', 'k', 'N/m'], ['x', 'x', 'ext', 'm']],
      { U: ['U = ½kx²', '{k}*{x}^2/2'], k: ['k = 2U / x²', '2*{U}/{x}^2'], x: ['x = √(2U / k)', 'sqrt(2*{U}/{k})'] },
      tr('t.within-the-limit-of-the.2be5e2', 'Within the limit of the spring', 'ばねの弾性の範囲内'), tr('t.forgetting-the.e71b54', 'Forgetting the ½', '½ を忘れる'), { k: '200', x: '0.1', U: '1' }],
    ['power', 'mech', tr('t.power.7548ab (physics)', 'Power', '仕事率'), 'P = W / t', [['P', 'P', 'P', 'W'], ['W', 'W', 'work', 'J'], ['t', 't', 't', 's']],
      { P: ['P = W / t', '{W}/{t}'], W: ['W = Pt', '{P}*{t}'], t: ['t = W / P', '{W}/{P}'] },
      tr('t.the-average-power-over-the.5098b8', 'The average power over the time t', '時間 t の間の平均の仕事率'), tr('t.the-watt-w-a-unit-is-not-the.17b790', 'The watt W (a unit) is not the work W (a quantity)', '単位のワット W と、量の仕事 W を取り違える'), { W: '600', t: '30', P: '20' }],
    ['momentum', 'mech', tr('t.momentum.c29791', 'Momentum', '運動量'), 'p = mv', [['p', 'p', 'p', 'kg*m/s'], ['m', 'm', 'm', 'kg'], ['v', 'v', 'v', 'm/s']],
      { p: ['p = mv', '{m}*{v}'], m: ['m = p / v', '{p}/{v}'], v: ['v = p / m', '{p}/{m}'] },
      tr('t.momentum-has-a-direction-as.e4111b', 'Momentum has a direction, as velocity', '運動量は速度と同じく向きを持ちます'), tr('t.adding-momenta-of-opposite.988ad9', 'Adding momenta of opposite directions without their signs', '逆向きの運動量を符号なしで足す'), { m: '0.5', v: '4', p: '2' }],
    ['impulse', 'mech', tr('t.impulse-and-momentum.f5cea2', 'Impulse and momentum', '力積と運動量'), 'FΔt = mΔv', [['F', 'F', 'Fa', 'N'], ['dt', 'Δt', 't', 's'], ['m', 'm', 'm', 'kg'], ['dv', 'Δv', 'dv', 'm/s']],
      { F: ['F = mΔv / Δt', '{m}*{dv}/{dt}'], dt: ['Δt = mΔv / F', '{m}*{dv}/{F}'], m: ['m = FΔt / Δv', '{F}*{dt}/{dv}'], dv: ['Δv = FΔt / m', '{F}*{dt}/{m}'] },
      tr('t.f-is-the-average-force.1e774a', 'F is the average force during Δt', 'F は Δt の間の平均の力'), tr('t.a-bounce-v-is-the-final.c0145e', 'A bounce: Δv is the final minus the first velocity, with signs (10 → −8: Δv = −18)', 'はね返り：Δv は後の速度 − 前の速度（符号つき。10 → −8 なら −18）'), { m: '0.15', dv: '30', dt: '0.01', F: '450' }],
    ['centripetal', 'mech', tr('t.centripetal-force.547862', 'Centripetal force', '向心力'), 'F = mv² / r', [['F', 'F', 'Fc', 'N'], ['m', 'm', 'm', 'kg'], ['v', 'v', 'v', 'm/s'], ['r', 'r', 'r', 'm']],
      { F: ['F = mv² / r', '{m}*{v}^2/{r}'], m: ['m = Fr / v²', '{F}*{r}/{v}^2'], v: ['v = √(Fr / m)', 'sqrt({F}*{r}/{m})'], r: ['r = mv² / F', '{m}*{v}^2/{F}'] },
      tr('t.uniform-circular-motion-also.b6f185', 'Uniform circular motion (also F = mrω²)', '等速円運動（F = mrω² とも書けます）'), tr('t.the-centripetal-force-is-the.ba6651', 'The centripetal force is the sum of the real forces toward the center, not another force', '向心力は中心向きの力の合力で、別の新しい力ではありません'), { m: '1', v: '4', r: '2', F: '8' }],
    ['circleT', 'mech', tr('t.circular-motion-period.401890', 'Circular motion: period', '円運動の周期'), 'T = 2πr / v', [['T', 'T', 'T', 's'], ['r', 'r', 'r', 'm'], ['v', 'v', 'v', 'm/s']],
      { T: ['T = 2πr / v', '2*pi*{r}/{v}'], r: ['r = vT / (2π)', '{v}*{T}/(2*pi)'], v: ['v = 2πr / T', '2*pi*{r}/{T}'] },
      tr('t.uniform-circular-motion.c4f179', 'Uniform circular motion', '等速円運動'), tr('t.2-t-is-the-angular-velocity.874d89', 'ω = 2π / T is the angular velocity, not the frequency 1/T', 'ω = 2π / T は角速度で、振動数 1/T とは違います'), { r: '2', v: '4', T: '3.14' }],
    ['springT', 'mech', tr('t.spring-oscillation-period.792dcb', 'Spring oscillation: period', 'ばね振り子の周期'), 'T = 2π√(m / k)', [['T', 'T', 'T', 's'], ['m', 'm', 'm', 'kg'], ['k', 'k', 'k', 'N/m']],
      { T: ['T = 2π√(m / k)', '2*pi*sqrt({m}/{k})'], m: ['m = k (T / 2π)²', '{k}*({T}/(2*pi))^2'], k: ['k = m (2π / T)²', '{m}*(2*pi/{T})^2'] },
      tr('t.simple-harmonic-motion-of-a.252d60', 'Simple harmonic motion of a mass on a spring (no friction); the period does not depend on the amplitude', 'ばねにつけた物体の単振動（摩擦なし）。周期は振幅によりません'), tr('t.using-g-the-period-of-a.8923a0', 'Using g: the period of a spring does not depend on g', 'g を使う：ばね振り子の周期は g によりません'), { m: '0.5', k: '50', T: '0.63' }],
    ['pendulum', 'mech', tr('t.pendulum-period-small-swings.d527c3', 'Pendulum: period (small swings)', '単振り子の周期（小さい振れ）'), 'T = 2π√(L / g)', [['T', 'T', 'T', 's'], ['L', 'L', 'L', 'm'], ['g', 'g', 'g', 'm/s^2', '9.8']],
      { T: ['T = 2π√(L / g)', '2*pi*sqrt({L}/{g})'], L: ['L = g (T / 2π)²', '{g}*({T}/(2*pi))^2'], g: ['g = L (2π / T)²', '{L}*(2*pi/{T})^2'] },
      tr('t.small-swings-sin-10-makes.b94b9c', 'Small swings (sin θ ≈ θ): 10° makes the period 0.19% longer, 30° 1.7%, 60° 7.3%; see the next formula for large swings', '振れが小さいとき（sin θ ≈ θ）。10° で周期は 0.19%、30° で 1.7%、60° で 7.3% 長くなります。大きい振れは次の公式で'), tr('t.the-period-does-not-depend.338687', 'The period does not depend on the mass', '周期は質量によりません'), { L: '1', T: '2' }],
    ['pendulumL', 'mech', tr('t.pendulum-exact-period-large.c42ea3', 'Pendulum: exact period (large swings)', '単振り子の正確な周期（大きい振れ）'), 'T = 4√(L / g) K(sin²(θ₀/2))', [['T', 'T', 'T', 's'], ['L', 'L', 'L', 'm'], ['g', 'g', 'g', 'm/s^2', '9.8'], ['th0', 'θ₀', 'th0', '°']],
      { T: ['T = 4√(L / g) K(sin²(θ₀/2))', '4*sqrt({L}/{g})*integrate(1/sqrt(1 - sin({th0}/2)^2*sin(x)^2), 0, pi/2)'],
        L: ['L = g (T / (4K))²', '{g}*({T}/(4*integrate(1/sqrt(1 - sin({th0}/2)^2*sin(x)^2), 0, pi/2)))^2'], g: ['g = L (4K / T)²', '{L}*(4*integrate(1/sqrt(1 - sin({th0}/2)^2*sin(x)^2), 0, pi/2)/{T})^2'] },
      tr('t.any-swing-below-180-a-string.24d6fc', 'Any swing below 180°, a string that does not stretch, no air; K(m) = ∫₀^{π/2} dφ / √(1 − m sin²φ), worked out by the engine', '180° 未満のどんな振れでも（糸は伸びない、空気なし）。K(m) = ∫₀^{π/2} dφ / √(1 − m sin²φ) はエンジンが数値で計算'), tr('t.is-the-amplitude-the-largest.5306f2', 'θ₀ is the amplitude (the largest angle from the vertical), not the whole swing', 'θ₀ は振れ幅（鉛直からいちばん開いた角）で、端から端の角ではありません'), { L: '1', th0: '60', T: '2.2' }],
    ['gravity', 'mech', tr('t.universal-gravitation.29d1b6', 'Universal gravitation', '万有引力'), 'F = GMm / r²', [['F', 'F', 'Fg', 'N'], ['M', 'M', 'M', 'kg'], ['m', 'm', 'm2', 'kg'], ['r', 'r', 'd', 'm']],
      { F: ['F = GMm / r²', 'G*{M}*{m}/{r}^2'], M: ['M = Fr² / (Gm)', '{F}*{r}^2/(G*{m})'], m: ['m = Fr² / (GM)', '{F}*{r}^2/(G*{M})'], r: ['r = √(GMm / F)', 'sqrt(G*{M}*{m}/{F})'] },
      tr('t.r-between-the-centres-of-the.4ca3c1', 'r between the centers of the two bodies (spheres or points); G from the engine (CODATA 2022)', 'r は 2 つの物体の中心の間の距離（球か点）。G はエンジンの値（CODATA 2022）'), tr('t.r-from-the-surface-instead.6fa7d9', 'r from the surface instead of the center (add the radius of the Earth, 6.37 × 10⁶ m)', '中心でなく地表からの距離を使う（地球の半径 6.37 × 10⁶ m を足す）'), { M: '5.97E24', m: '1', r: '6.37E6', F: '9.8' }],
    ['orbit', 'mech', tr('t.circular-orbit-speed.9cc3d6', 'Circular orbit: speed', '円軌道の速さ'), 'v = √(GM / r)', [['v', 'v', 'vo', 'm/s'], ['M', 'M', 'M', 'kg'], ['r', 'r', 'r', 'm']],
      { v: ['v = √(GM / r)', 'sqrt(G*{M}/{r})'], M: ['M = v²r / G', '{v}^2*{r}/G'], r: ['r = GM / v²', 'G*{M}/{v}^2'] },
      tr('t.a-circular-orbit-around-a.ac865f', 'A circular orbit around a much heavier body', 'ずっと重い物体のまわりの円軌道'), tr('t.the-speed-does-not-depend-on.f3e013', 'The speed does not depend on the mass of the satellite', '速さは衛星の質量によりません'), { M: '5.97E24', r: '6.77E6', v: '7670' }],
    ['gas', 'thermo', tr('t.ideal-gas.73d70f', 'Ideal gas', '理想気体の状態方程式'), 'pV = nRT', [['p', 'p', 'pr', 'Pa'], ['V', 'V', 'V', 'm^3'], ['n', 'n', 'n', 'mol'], ['T', 'T', 'Tk', 'K']],
      { p: ['p = nRT / V', '{n}*gas_constant*{T}/{V}'], V: ['V = nRT / p', '{n}*gas_constant*{T}/{p}'], n: ['n = pV / (RT)', '{p}*{V}/(gas_constant*{T})'], T: ['T = pV / (nR)', '{p}*{V}/({n}*gas_constant)'] },
      tr('t.a-gas-at-low-pressure-and.a7ed5f', 'A gas at low pressure and not too cold; R = 8.314 J/(mol·K) (the engine)', '圧力が低く、低すぎない温度の気体。R = 8.314 J/(mol·K)（エンジンの値）'), tr('t.temperature-in-kelvins-27-c.ee96d5', 'Temperature in kelvins: 27 °C is 300.15 K (typed in °C, it is changed to K here)', '温度は K で：27 °C は 300.15 K（°C で入れると、ここで K にします）'), { n: '1', T: '273.15', p: '101325', V: '0.0224' }],
    ['heat', 'thermo', tr('t.heat-and-temperature.982744', 'Heat and temperature', '熱量と温度変化'), 'Q = mcΔT', [['Q', 'Q', 'Q', 'J'], ['m', 'm', 'm', 'kg'], ['c', 'c', 'c', 'J/(kg*K)'], ['dT', 'ΔT', 'dT', 'K']],
      { Q: ['Q = mcΔT', '{m}*{c}*{dT}'], m: ['m = Q / (cΔT)', '{Q}/({c}*{dT})'], c: ['c = Q / (mΔT)', '{Q}/({m}*{dT})'], dT: ['ΔT = Q / (mc)', '{Q}/({m}*{c})'] },
      tr('t.no-change-of-state-no.144c35', 'No change of state (no melting or boiling) and c constant; water: c = 4.19 × 10³ J/(kg·K)', '状態が変わらない（とけない・沸とうしない）、c が一定。水は c = 4.19 × 10³ J/(kg·K)'), tr('t.t-is-a-difference-10-c.350e3e', 'ΔT is a difference: 10 °C warmer is ΔT = 10 K', 'ΔT は差：10 °C 上がったら ΔT = 10 K'), { m: '0.2', c: '4190', dT: '30', Q: '25000' }],
    ['expansion', 'thermo', tr('t.thermal-expansion.6c4b15', 'Thermal expansion', '線膨張'), 'ΔL = αLΔT', [['dL', 'ΔL', 'dL', 'm'], ['al', 'α', 'al', 'K^-1'], ['L', 'L', 'L0', 'm'], ['dT', 'ΔT', 'dT', 'K']],
      { dL: ['ΔL = αLΔT', '{al}*{L}*{dT}'], al: ['α = ΔL / (LΔT)', '{dL}/({L}*{dT})'], L: ['L = ΔL / (αΔT)', '{dL}/({al}*{dT})'], dT: ['ΔT = ΔL / (αL)', '{dL}/({al}*{L})'] },
      tr('t.a-small-change-of-length-t-1.bbaaf3', 'A small change of length (αΔT ≪ 1); iron: α ≈ 1.2 × 10⁻⁵ /K', '伸びが小さいとき（αΔT ≪ 1）。鉄は α ≈ 1.2 × 10⁻⁵ /K'), tr('t.t-is-a-difference-of.153614', 'ΔT is a difference of temperature', 'ΔT は温度の差'), { al: '1.2E-5', L: '100', dT: '40', dL: '0.048' }],
    ['wave', 'wave', tr('t.wave-speed.c5a501', 'Wave speed', '波の速さ'), 'v = fλ', [['v', 'v', 'vw', 'm/s'], ['f', 'f', 'fr', 'Hz'], ['lam', 'λ', 'lam', 'm']],
      { v: ['v = fλ', '{f}*{lam}'], f: ['f = v / λ', '{v}/{lam}'], lam: ['λ = v / f', '{v}/{f}'] },
      tr('t.any-wave-sound-light-a.081c4f', 'Any wave (sound, light, a string)', 'どんな波でも（音・光・弦）'), tr('t.going-into-another-medium-f.cb2fc8', 'Going into another medium, f stays and v and λ change', '別の物質に入ると、f は変わらず v と λ が変わります'), { f: '440', lam: '0.77', v: '340' }],
    ['period', 'wave', tr('t.frequency-and-period.ffa00d', 'Frequency and period', '振動数と周期'), 'f = 1 / T', [['f', 'f', 'fr', 'Hz'], ['T', 'T', 'T', 's']],
      { f: ['f = 1 / T', '1/{T}'], T: ['T = 1 / f', '1/{f}'] },
      tr('t.a-repeating-motion.2bd990', 'A repeating motion', 'くり返す運動'), tr('t.the-angular-frequency-is-2-f.8fbb2a', 'The angular frequency is ω = 2πf, not f', '角振動数は ω = 2πf で、f ではありません'), { T: '0.02', f: '50' }],
    ['snell', 'wave', tr('t.refraction-snell-s-law.4aa10f', 'Refraction (Snell’s law)', '屈折の法則'), 'n₁ sin θ₁ = n₂ sin θ₂', [['n1', 'n₁', 'n1', '', '1'], ['th1', 'θ₁', 'th1', '°'], ['n2', 'n₂', 'n2', '', '1.33'], ['th2', 'θ₂', 'th2', '°']],
      { n1: ['n₁ = n₂ sin θ₂ / sin θ₁', '{n2}*sin({th2})/sin({th1})'], th1: ['θ₁ = arcsin(n₂ sin θ₂ / n₁)', 'asin({n2}*sin({th2})/{n1})'],
        n2: ['n₂ = n₁ sin θ₁ / sin θ₂', '{n1}*sin({th1})/sin({th2})'], th2: ['θ₂ = arcsin(n₁ sin θ₁ / n₂)', 'asin({n1}*sin({th1})/{n2})'] },
      tr('t.angles-from-the-normal-the.bf465a', 'Angles from the normal (the line at right angles to the surface); no answer when the light is totally reflected', '角度は面の法線（面に垂直な線）から。全反射のときは答えがありません'), tr('t.angles-from-the-surface.8b74d1', 'Angles from the surface instead of the normal', '面からの角度を使う（法線からが正しい）'), { th1: '45', th2: '32' }],
    ['doppler', 'wave', tr('t.doppler-effect-sound.93c70d', 'Doppler effect (sound)', 'ドップラー効果（音）'), 'f′ = f (V + v₀) / (V − vₛ)', [['fp', 'f′', 'fp', 'Hz'], ['f', 'f', 'fs', 'Hz'], ['V', 'V', 'Vs', 'm/s', '340'], ['vo', 'v₀', 'vob', 'm/s', '0'], ['vs', 'vₛ', 'vsr', 'm/s', '0']],
      { fp: ['f′ = f (V + v₀) / (V − vₛ)', '{f}*({V} + {vo})/({V} - {vs})'], f: ['f = f′ (V − vₛ) / (V + v₀)', '{fp}*({V} - {vs})/({V} + {vo})'],
        vo: ['v₀ = f′ (V − vₛ) / f − V', '{fp}*({V} - {vs})/{f} - {V}'], vs: ['vₛ = V − f (V + v₀) / f′', '{V} - {f}*({V} + {vo})/{fp}'] },
      tr('t.moving-along-the-line.9362ee', 'Moving along the line between them, slower than sound; toward each other is +, away is −', '2 つを結ぶ直線上を動き、音より遅いとき。近づく向きが ＋、遠ざかる向きが −'), tr('t.the-signs-a-source-coming.5d9681', 'The signs: a source coming nearer makes the frequency higher', '符号の取り違え：近づく音源では高く聞こえます'), { f: '500', vs: '20', fp: '531' }],
    ['lens', 'wave', tr('t.thin-lens.c8783b', 'Thin lens', 'レンズの式'), '1/a + 1/b = 1/f', [['a', 'a', 'la', 'cm'], ['b', 'b', 'lb', 'cm'], ['f', 'f', 'lf', 'cm']],
      { a: ['a = 1 / (1/f − 1/b)', '1/(1/{f} - 1/{b})'], b: ['b = 1 / (1/f − 1/a)', '1/(1/{f} - 1/{a})'], f: ['f = 1 / (1/a + 1/b)', '1/(1/{a} + 1/{b})'] },
      tr('t.a-thin-lens-a-convex-lens.3d656e', 'A thin lens; a convex lens has f > 0, a concave one f < 0; b < 0 is a virtual image', '薄いレンズ。凸レンズは f > 0、凹レンズは f < 0。b < 0 は虚像'), tr('t.adding-a-b-instead-of-1-a-1.b55a19', 'Adding a + b instead of 1/a + 1/b', '1/a + 1/b でなく a + b を足す'), { a: '30', f: '10', b: '15' }],
    ['ohm', 'em', tr('t.ohm-s-law.7888f9', 'Ohm’s law', 'オームの法則'), 'V = RI', [['V', 'V', 'Ve', 'V'], ['R', 'R', 'R', 'Ω'], ['I', 'I', 'I', 'A']],
      { V: ['V = RI', '{R}*{I}'], R: ['R = V / I', '{V}/{I}'], I: ['I = V / R', '{V}/{R}'] },
      tr('t.a-resistor-at-a-constant.61ee8f', 'A resistor at a constant temperature', '温度が一定の抵抗'), tr('t.milliamperes-20-ma-is-0-02-a.5f7ed7', 'Milliamperes: 20 mA is 0.02 A', 'mA の換算：20 mA は 0.02 A'), { R: '100', I: '0.02', V: '2' }],
    ['epower', 'em', tr('t.electric-power.f56cc4', 'Electric power', '電力'), 'P = VI', [['P', 'P', 'Pe', 'W'], ['V', 'V', 'Ve', 'V'], ['I', 'I', 'I', 'A']],
      { P: ['P = VI', '{V}*{I}'], V: ['V = P / I', '{P}/{I}'], I: ['I = P / V', '{P}/{V}'] },
      tr('t.direct-current-or-effective.3e4b88', 'Direct current (or effective values of alternating current with a resistor)', '直流（交流で抵抗なら実効値）'), tr('t.energy-is-power-time-1-kwh-3.e8182f', 'Energy is power × time: 1 kWh = 3.6 × 10⁶ J', 'エネルギーは電力 × 時間：1 kWh = 3.6 × 10⁶ J'), { V: '100', I: '2', P: '200' }],
    ['joule', 'em', tr('t.power-in-a-resistor.18482d', 'Power in a resistor', '抵抗での電力（ジュール熱）'), 'P = RI²', [['P', 'P', 'Pe', 'W'], ['R', 'R', 'R', 'Ω'], ['I', 'I', 'I', 'A']],
      { P: ['P = RI²', '{R}*{I}^2'], R: ['R = P / I²', '{P}/{I}^2'], I: ['I = √(P / R)', 'sqrt({P}/{R})'] },
      tr('t.a-resistor-also-p-v-r.1654be', 'A resistor; also P = V² / R', '抵抗。P = V² / R とも書けます'), tr('t.twice-the-current-is-four.70fb64', 'Twice the current is four times the heat', '電流が 2 倍になると、発熱は 4 倍'), { R: '10', I: '2', P: '40' }],
    ['resistivity', 'em', tr('t.resistance-of-a-wire.30bd56', 'Resistance of a wire', '導線の抵抗'), 'R = ρL / S', [['R', 'R', 'R', 'Ω'], ['rho', 'ρ', 'rho', 'Ω*m'], ['L', 'L', 'Lw', 'm'], ['S', 'S', 'S', 'm^2']],
      { R: ['R = ρL / S', '{rho}*{L}/{S}'], rho: ['ρ = RS / L', '{R}*{S}/{L}'], L: ['L = RS / ρ', '{R}*{S}/{rho}'], S: ['S = ρL / R', '{rho}*{L}/{R}'] },
      tr('t.a-uniform-wire-copper-1-7-10.8f0e23', 'A uniform wire; copper: ρ ≈ 1.7 × 10⁻⁸ Ω·m', '太さが一様な導線。銅は ρ ≈ 1.7 × 10⁻⁸ Ω·m'), tr('t.mm-to-m-1-mm-10-m.b15613', 'mm² to m²: 1 mm² = 10⁻⁶ m²', 'mm² と m² の換算：1 mm² = 10⁻⁶ m²'), { rho: '1.7E-8', L: '10', S: '1 mm^2', R: '0.17' }],
    ['cap', 'em', tr('t.capacitor-charge.4bf88f', 'Capacitor: charge', 'コンデンサーの電気量'), 'Q = CV', [['Q', 'Q', 'q', 'C'], ['C', 'C', 'C', 'F'], ['V', 'V', 'Ve', 'V']],
      { Q: ['Q = CV', '{C}*{V}'], C: ['C = Q / V', '{Q}/{V}'], V: ['V = Q / C', '{Q}/{C}'] },
      tr('t.any-capacitor.0dcdf3', 'Any capacitor', 'どんなコンデンサーでも'), tr('t.microfarads-10-f-is-10-10-f.f06125', 'Microfarads: 10 μF is 10 × 10⁻⁶ F', 'μF の換算：10 μF は 10 × 10⁻⁶ F'), { C: '10 μF', V: '12', Q: '0.00012' }],
    ['capPlate', 'em', tr('t.parallel-plate-capacitor.90477f', 'Parallel-plate capacitor', '平行板コンデンサー'), 'C = εᵣε₀S / d', [['C', 'C', 'C', 'F'], ['er', 'εᵣ', 'er', '', '1'], ['S', 'S', 'Sp', 'm^2'], ['d', 'd', 'dp', 'm']],
      { C: ['C = εᵣε₀S / d', '{er}*ε_0*{S}/{d}'], er: ['εᵣ = Cd / (ε₀S)', '{C}*{d}/(ε_0*{S})'], S: ['S = Cd / (εᵣε₀)', '{C}*{d}/({er}*ε_0)'], d: ['d = εᵣε₀S / C', '{er}*ε_0*{S}/{C}'] },
      tr('t.plates-much-wider-than-the.562ba5', 'Plates much wider than the gap; ε₀ from the engine; air: εᵣ ≈ 1', '極板の広さが間隔より十分大きいとき。ε₀ はエンジンの値。空気は εᵣ ≈ 1'), tr('t.cm-to-m-100-cm-0-01-m.acd054', 'cm² to m²: 100 cm² = 0.01 m²', 'cm² と m² の換算：100 cm² = 0.01 m²'), { S: '0.01', d: '0.001', C: '8.85E-11' }],
    ['capU', 'em', tr('t.energy-of-a-capacitor.e299ec', 'Energy of a capacitor', 'コンデンサーのエネルギー'), 'U = ½CV²', [['U', 'U', 'Uc', 'J'], ['C', 'C', 'C', 'F'], ['V', 'V', 'Ve', 'V']],
      { U: ['U = ½CV²', '{C}*{V}^2/2'], C: ['C = 2U / V²', '2*{U}/{V}^2'], V: ['V = √(2U / C)', 'sqrt(2*{U}/{C})'] },
      tr('t.any-capacitor-also-u-qv-2-q.92b9ae', 'Any capacitor (also U = QV / 2 = Q² / 2C)', 'どんなコンデンサーでも（U = QV / 2 = Q² / 2C とも）'), tr('t.forgetting-the-the-battery.cad492', 'Forgetting the ½ (the battery gives QV, half is stored)', '½ を忘れる（電池がした仕事 QV の半分がたくわえられる）'), { C: '100 μF', V: '10', U: '0.005' }],
    ['coulomb', 'em', tr('t.coulomb-s-law.dee9d3', 'Coulomb’s law', 'クーロンの法則'), 'F = q₁q₂ / (4πε₀r²)', [['F', 'F', 'Fe', 'N'], ['q1', 'q₁', 'q1', 'C'], ['q2', 'q₂', 'q2', 'C'], ['r', 'r', 'd', 'm']],
      { F: ['F = q₁q₂ / (4πε₀r²)', '{q1}*{q2}/(4*pi*ε_0*{r}^2)'], q1: ['q₁ = 4πε₀r²F / q₂', '4*pi*ε_0*{r}^2*{F}/{q2}'], q2: ['q₂ = 4πε₀r²F / q₁', '4*pi*ε_0*{r}^2*{F}/{q1}'], r: ['r = √(q₁q₂ / (4πε₀F))', 'sqrt({q1}*{q2}/(4*pi*ε_0*{F}))'] },
      tr('t.point-charges-in-vacuum-or.d49dae', 'Point charges in vacuum (or air); 1/(4πε₀) ≈ 8.99 × 10⁹ N·m²/C²; F > 0 pushes apart', '真空中（空気中）の点電荷。1/(4πε₀) ≈ 8.99 × 10⁹ N·m²/C²。F > 0 は反発'), tr('t.forgetting-the-square-of-r.e3347d', 'Forgetting the square of r', 'r の 2 乗を忘れる'), { q1: '1E-6', q2: '2E-6', r: '0.1', F: '1.8' }],
    ['lorentz', 'em', tr('t.lorentz-force.4f14e8', 'Lorentz force', 'ローレンツ力'), 'F = qvB', [['F', 'F', 'F', 'N'], ['q', 'q', 'q', 'C'], ['v', 'v', 'v', 'm/s'], ['B', 'B', 'B', 'T']],
      { F: ['F = qvB', '{q}*{v}*{B}'], q: ['q = F / (vB)', '{F}/({v}*{B})'], v: ['v = F / (qB)', '{F}/({q}*{B})'], B: ['B = F / (qv)', '{F}/({q}*{v})'] },
      tr('t.the-velocity-at-right-angles.33e273', 'The velocity at right angles to the magnetic field (otherwise × sin θ)', '速度が磁場に垂直なとき（そうでなければ × sin θ）'), tr('t.the-direction-fleming-s-left.4add29', 'The direction (Fleming’s left hand) for a negative charge is the other way', '負の電荷では力の向き（フレミングの左手）が逆'), { q: '1.6E-19', v: '1E6', B: '0.5', F: '8E-14' }],
    ['currentForce', 'em', tr('t.force-on-a-current.7c4ba2', 'Force on a current', '電流が磁場から受ける力'), 'F = IBL', [['F', 'F', 'F', 'N'], ['I', 'I', 'I', 'A'], ['B', 'B', 'B', 'T'], ['L', 'L', 'Lw', 'm']],
      { F: ['F = IBL', '{I}*{B}*{L}'], I: ['I = F / (BL)', '{F}/({B}*{L})'], B: ['B = F / (IL)', '{F}/({I}*{L})'], L: ['L = F / (IB)', '{F}/({I}*{B})'] },
      tr('t.a-straight-wire-at-right.cfd657', 'A straight wire at right angles to the field', '磁場に垂直なまっすぐな導線'), tr('t.l-is-the-length-in-the-field.3ce9fa', 'L is the length in the field only', 'L は磁場の中にある部分の長さだけ'), { I: '2', B: '0.3', L: '0.5', F: '0.3' }],
    ['emf', 'em', tr('t.voltage-induced-in-a-moving.0294c9', 'Voltage induced in a moving rod', '動く導体の誘導起電力'), 'V = vBL', [['V', 'V', 'emf', 'V'], ['v', 'v', 'v', 'm/s'], ['B', 'B', 'B', 'T'], ['L', 'L', 'Lw', 'm']],
      { V: ['V = vBL', '{v}*{B}*{L}'], v: ['v = V / (BL)', '{V}/({B}*{L})'], B: ['B = V / (vL)', '{V}/({v}*{L})'], L: ['L = V / (vB)', '{V}/({v}*{B})'] },
      tr('t.the-rod-its-motion-and-the.f9afb8', 'The rod, its motion and the field at right angles to each other', '導体・動き・磁場がたがいに垂直なとき'), tr('t.the-direction-of-the-current.f129bb', 'The direction of the current (Lenz’s law) opposes the change', '電流の向きは変化をさまたげる向き（レンツの法則）'), { v: '2', B: '0.5', L: '0.2', V: '0.2' }],
    ['photon', 'modern', tr('t.energy-of-a-photon.98cab2', 'Energy of a photon', '光子のエネルギー'), 'E = hf', [['E', 'E', 'Ep', 'J'], ['f', 'f', 'fr', 'Hz']],
      { E: ['E = hf', 'planck*{f}'], f: ['f = E / h', '{E}/planck'] },
      tr('t.h-from-the-engine-6-62607015.f7bfc8', 'h from the engine (6.62607015 × 10⁻³⁴ J·s, exact by definition)', 'h はエンジンの値（6.62607015 × 10⁻³⁴ J·s、定義で決まった値）'), tr('t.h-not-h-2.f8ef86', 'h, not ħ = h / 2π', 'ħ = h / 2π でなく h'), { f: '5E14', E: '3.3E-19' }],
    ['photonL', 'modern', tr('t.photon-energy-from-the.d86168', 'Photon energy from the wavelength', '波長から光子のエネルギー'), 'E = hc / λ', [['E', 'E', 'Ep', 'J'], ['lam', 'λ', 'lam', 'm']],
      { E: ['E = hc / λ', 'planck*c/{lam}'], lam: ['λ = hc / E', 'planck*c/{E}'] },
      tr('t.in-vacuum-1-ev-1-602-10-j.b365e3', 'In vacuum; 1 eV = 1.602 × 10⁻¹⁹ J (type 2 eV in the box)', '真空中。1 eV = 1.602 × 10⁻¹⁹ J（欄に 2 eV と入れられます）'), tr('t.nm-to-m-500-nm-5-10-m.b7379e', 'nm to m: 500 nm = 5 × 10⁻⁷ m', 'nm と m の換算：500 nm = 5 × 10⁻⁷ m'), { lam: '500 nm', E: '4E-19' }],
    ['debroglie', 'modern', tr('t.de-broglie-wavelength.a7aed2', 'de Broglie wavelength', 'ド・ブロイ波長'), 'λ = h / (mv)', [['lam', 'λ', 'lam', 'm'], ['m', 'm', 'm', 'kg'], ['v', 'v', 'v', 'm/s']],
      { lam: ['λ = h / (mv)', 'planck/({m}*{v})'], m: ['m = h / (λv)', 'planck/({lam}*{v})'], v: ['v = h / (λm)', 'planck/({lam}*{m})'] },
      tr('t.speeds-much-less-than-light.af94c4', 'Speeds much less than light', '光より十分遅いとき'), tr('t.using-the-mass-in-grams.6e5161', 'Using the mass in grams', '質量を g で入れる（kg が正しい）'), { m: '9.109E-31', v: '1E6', lam: '7.3E-10' }],
    ['emc2', 'modern', tr('t.mass-and-energy.9ce260', 'Mass and energy', '質量とエネルギー'), 'E = mc²', [['E', 'E', 'E', 'J'], ['m', 'm', 'm', 'kg']],
      { E: ['E = mc²', '{m}*c^2'], m: ['m = E / c²', '{E}/c^2'] },
      tr('t.the-energy-of-a-mass-at-rest.e8a26b', 'The energy of a mass at rest; c from the engine (exact)', '静止した質量のエネルギー。c はエンジンの値（正確な値）'), tr('t.c-is-about-9-10-m-s-1-g-is.d52db5', 'c² is about 9 × 10¹⁶ m²/s²: 1 g is about 9 × 10¹³ J', 'c² は約 9 × 10¹⁶ m²/s²：1 g で約 9 × 10¹³ J'), { m: '0.001', E: '9E13' }]
  ];
  // the significant digits of a value as typed ("0.050" 2, "1.20E3" 3, "1500" 4, "7.5 m/s" 2); 0 when there is no number
  // ((2.3.2) its own name: as sigDigits it took the place of that of 0120, of the engine's decimals, which had the same name)
  function typedSig(t) {
    const m = /[−-]?(\d[\d\s .,]*)(?:[eE][−+-]?\d+)?/.exec(String(t || '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)));
    if (!m) return 0;
    let s = m[1].replace(/[\s ]/g, '');
    s = commaMode ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    const d = s.replace('.', '').replace(/^0+/, '');
    return d.length || 1;
  }
  // a value rounded to n significant digits, in the number format: 2.0, 0.0031, 2.5 × 10⁴ (an integer part longer than the digits, or
  // a very large or small value, with a power of ten); trim: no zeros at the end (the value not rounded)
  // ((2.3.1, T-12) x may be the engine's decimal (a text): beyond the numbers of JavaScript (1.2E999, 1E-999) it is written from its digits; v = 10^999 was
  // shown as "v =  m/s")
  function sigRound(x, n, trim) {
    const far = QC.fn.farNumber(x, n, trim);
    if (far) return decSign(far.m).replace(/^-/, '−') + ' × 10' + supNum(far.e);
    // ((fix/more-7b-231) rounded on the decimal, half away from 0: 0.175 with 2 digits was 0.17, as its number in JavaScript is a hair below, and 0.125 was 0.13)
    if (typeof x === 'string') x = QC.fn.near(QalcCore.numbers.sigText(x.replace(/−/g, '-'), n));
    if (!isFinite(x)) return '';
    if (x === 0) return '0';
    const t = Number(x).toPrecision(n), m = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(t);
    let e = Math.floor(Math.log10(Math.abs(Number(t))));
    const cut = (v) => (trim && v.indexOf('.') >= 0 ? QalcCore.numbers.cutZeros(v).replace(/\.$/, '') : v);
    if (m) e = Number(m[4]);
    if (e >= n || e >= 6 || e <= -4) {
      const mant = (Number(t) / Math.pow(10, e)).toFixed(Math.max(0, n - 1));
      return decSign(cut(mant)).replace(/^-/, '−') + ' × 10' + supNum(e);
    }
    return decSign(cut(Number(t).toFixed(Math.max(0, n - 1 - e)))).replace(/^-/, '−');
  }
  // a unit as written for the engine, as shown: m/s^2 → m/s², J/(kg*K) → J/(kg·K)
  const unitShow = (u) => (u === '°' ? '°' : toDisplay(String(u || '')).replace(/\^\(?-1\)?/g, '⁻¹').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\s*[*×]\s*/g, '·'));
  const supNum = (e) => String(e).replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  // the dimension of a unit as the engine gives it (cached): "m/s^2" → "m1 s-2"
  const unitDims = Bridge.fresh.derivedCache('unitDims', { defs: true }); // (a unit of the user's, or the rates read again)
  async function unitDim(u) {
    if (!u) return '';
    if (unitDims.has(u)) return unitDims.get(u);
    const r = await Bridge.send('calc', { expr: '1 ' + QalcCore.vars.unitsKept(u), opts: engineOpts.shown({ units: 'none' }), timeout: 1500 }); // shown-only: only the dimension of the unit is used
    const d = r.ok && r.units ? String(r.units.dim || '') : null;
    if (d !== null) unitDims.set(u, d); // await-ok: the dimension of a unit, the same whenever it is asked
    return d;
  }
  // a value typed for a quantity → an expression for the engine: a number alone gets the unit shown; a temperature is made kelvins
  // first (27 °C → 300.15 K; a difference of temperature counts °C as K); the angle unit "°" written without a space
  // ((2.3.0, NG-243) a "(" left open is closed, as in the calculator and in the sizes of a shape: (2+3 took the ") to m/s" of the formula into its bracket)
  const closedExpr = (t) => { const e = normalizeExpr(t); return e + ')'.repeat(scanBox(e).open); };
  function physValue(t, unit, key) {
    const raw = QalcCore.vars.unitsBeside(String(t || '').trim()); // (NG-364)
    const u = unit && QalcCore.vars.unitsKept(unit);
    // (a number alone, also with a power of ten: 5.97E24, 1.2e-5, 6.02 × 10^23)
    const ex = /^([−-]?[\d.,\s\u202f]+?)\s*(?:[eE]([−+-]?\d+)|[×x*]\s*10\s*\^\s*\(?([−+-]?\d+)\)?)$/.exec(raw);
    // ((2.2.1, NG-710) the digits typed go to the engine: 5.97E24 kg was 5.969999999999999E+24, 5.97 × 10²⁴ in JavaScript's numbers, in the formula and in the line kept)
    const n = readBox(ex ? ex[1] : raw, QalcCore.numbers.POLICY.money); // ((2.3.0, NG-751) not any: 5 % was read as 5, and x + 1 with it was 6)
    if (n.kind === 'num') return { e: '(' + n.dec + (ex ? 'E' + String(ex[2] || ex[3]).replace('−', '-') : '') + (unit ? (unit === '°' ? '°' : ' ' + u) : '') + ')', assumed: !!unit };
    let e = closedExpr(raw);
    if (key === 'dT') e = e.replace(/°C|℃/g, 'K').replace(/°F|℉/g, '* (5/9) K');
    else if (unit === 'K' && /°C|℃|°F|℉/.test(e)) e = '((' + e + ') to K)';
    // ((2.2.1, fix/random-walk-221, RW-13) an expression of numbers alone (1/3, √2, 2 × 3) is a number alone too: in the unit shown beside the box,
    // as the size of a shape. It had none, and the formula said "No real answer for these values"
    else if (unit && QalcCore.box.numbersOnly(e)) return { e: '((' + e + ')' + (unit === '°' ? '°' : ' ' + u) + ')', assumed: true };
    return { e: '(' + e + ')', assumed: false };
  }
  // the result of the engine: { num, unit (as shown), shown (the whole), approx }
  function physParse(r) {
    const s = lastForm(' ' + String(r.result || '')).replace(/^[≈=]\s*/, '').replace(/[  ]/g, '').trim(); // reply-ok: the number and its unit, shown
    const m = /^([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?)\s*(.*)$/.exec(s);
    if (!m) return null;
    return { num: Number(m[1].replace('−', '-').replace(/E−/, 'E-')), dec: m[1].replace(/−/g, '-'), unit: m[2], shown: s, approx: !!r.approx };
  }
  // a temperature in kelvins, worked out by the engine (null: it is none); the converter and the formulas ask whether it is below 0 (NG-755)
  Bridge.kelvins = async (/** @type {string} */ expr) => {
    const r = await Bridge.send('calc', { expr: expr + ' to K', opts: engineOpts.value({ approx: 'approx', precision: 20, grouping: false, fraction: 'decimal', notation: 'auto', base: 10 }), timeout: 2000 }), k = r.ok && r.result ? physParse(r) : null;
    return k && k.unit === 'K' ? k : null;
  };
  // the answer of a formula: rows, or a message
  // ---- (2.3.1, the gate of the answers, D-189) an answer is shown only when the engine finds that it belongs to the values typed: put back into the
  // formula as it is written (the two sides within 10^-9 of each other: the answer itself, not its rounded number), and every quantity, typed or
  // found, one that can be (PH_RANGE). The form for the unknown is not trusted: a period of −2 s gave a pendulum of 0.99 m
  // (the formula, where it is not "first quantity = its form": squares, so that a speed typed with a sign is the speed)
  const PH_EQ = { uam3: ['{v}^2 - {v0}^2', '2*{a}*{x}'], fallv: ['{v}^2', '2*{g}*{h}'], lens: ['1/{a} + 1/{b}', '1/{f}'] };
  // (the least and the most of a quantity, by its name in PV: a mass, a length, a period … not below 0; the angles of a ray and of a pendulum)
  const PH_RANGE = Object.assign(Object.fromEntries('m M m2 K r T L k Us Fc d Fg vo pr V n Tk c L0 vw fr lam n1 n2 fp fs Vs R rho S Sp dp C er Uc Lw E Ep mu N hf'.split(' ').map((k) => [k, [0]])), { th0: [0, 180], th1: [0, 90], th2: [0, 90] });
  const physAsk = (/** @type {string} */ expr, /** @type {object} */ more) => Bridge.calcSure({ expr, opts: engineOpts.value(Object.assign({ approx: 'approx', grouping: false, fraction: 'decimal', complex: 'rect' }, more)), timeout: 6000 });
  // the answer (found, worked out by calc) when it passes, else a Stop: what is told instead of it; first: the quantity it is about, when it was typed
  async function physGate(F, find, known, calc, found) {
    // (an angle found: asin(…) in radians, with its unit, so that it is compared with 90°. A formula with an integral: the answer's 15 digits, not its
    // expression, which has the integral again, squared: too long)
    const [id, , , , vars, forms] = F, unit = (vars.find((v) => v[0] === find) || vars[0])[3], long = /integrate/.test(forms[vars[0][0]][1]);
    const all = Object.assign({}, known, { [find]: long ? `(${found.dec} ${unit})` : unit === '°' ? `((${calc}) × 1 rad)` : '(' + calc + ')' }), put = (e) => QalcCore.vars.constantsKept(QalcCore.angles.radians(e, 'rad')).replace(/\{(\w+)\}/g, (m, k) => all[k]);
    const [a, b] = (PH_EQ[id] || ['{' + vars[0][0] + '}', forms[vars[0][0]][1]]).map(put), asks = [['', !PH_EQ[id] && find === vars[0][0] ? '0' : `sgn(abs((${a}) − (${b})) − 10^(−9) × ` + (long ? `abs(${a}))` : `(abs(${a}) + abs(${b})))`), 0]];
    for (const v of vars) { const q = PH_RANGE[v[2]]; if (q) { asks.push([v[0], `sgn(${all[v[0]]})`, 1]); if (q[1]) asks.push([v[0], `sgn((${q[1]}°) − (${all[v[0]]}))`, 1]); } }
    // ((2.4.0, fix/review-graph-240) not equal with 30 digits: asked with more, as a small part beside a large one is lost (v₀ = 1E30 m/s, its square beside 2ax)
    let got = /** @type {string[]} */ ([]);
    for (const precision of long ? [15] : [30, 150, 400]) {
      const k = kindOf(await physAsk('[' + asks.map((x) => x[1]).concat('1').join(', ') + ']', { angle: 'rad', precision, units: 'base' }));
      if (k.kind === 'absent') return { gate: 'answer', what: Bridge.noAnswer(k.why) };
      got = k.kind === 'value' ? k.text.replace(/^[≈=]\s*|[[\]]/g, '').replace(/−/g, '-').trim().split(/\s+|;|,/).filter(Boolean) : [];
      if (/^(?:0|-1)$/.test(got[0])) break;
    }
    const name = (key) => { const v = vars.find((x) => x[0] === key) || vars[0]; return v[1] + ' (' + PV()[v[2]] + ')'; };
    return QalcCore.gate.gate('answer', found, () => {
      const whole = got.length === asks.length + 1, i = whole ? asks.findIndex((x, n) => n > 0 && got[n] === '-1') : -1;
      if (i > 0) {
        const key = String(asks[i][0]), q = PH_RANGE[(vars.find((x) => x[0] === key) || vars[0])[2]], can = q[1] ? trf('t.must-be-from-0-to.a43961', '{0} must be from 0° to {1}°', '{0} は 0° から {1}° までです', name(key), q[1]) : trf('t.cannot-be-negative.cb80eb', '{0} cannot be negative', '{0} は負にできません', name(key));
        return key === find ? { what: trf('t.no-answer-check-the-values.b21aef', 'No answer: {0}. Check the values and their signs', '答えがありません：{0}。値と符号を確かめてください', can) } : { what: can, first: key };
      }
      return whole && /^(?:0|-1)$/.test(got[0]) && got.slice(1).every((x) => /^[01]$/.test(x)) ? null : { what: tr('t.no-answer-the-value-found.3e0b6b', 'No answer: the value found does not give the values typed when it is put back into the formula', '答えがありません：求めた値を元の公式に入れても、入れた値に戻りません') };
    });
  }
  async function physSolve(F, find, vals) {
    const PVn = PV();
    const [, , , , vars, forms] = F;
    const known = {};
    let digits = 99;
    const assumed = [];
    for (const [k, sym, nk, unit] of vars) {
      if (k === find) continue;
      const t = String(vals[k] === undefined ? '' : vals[k]).trim();
      if (!t) return { msg: trf('t.enter.5323b4', 'Enter {0}', '{0} を入れてください', sym + ' (' + PVn[nk] + ')'), bad: k };
      if (QalcCore.box.unread(normalizeExpr(t))) return { msg: sym + ': ' + trf('t.cannot-be-read-as-a-value.ab783c', 'Cannot be read as a value: “{0}”', '値として読めません：「{0}」', clip(t, 30)), bad: k }; // ((2.2.1, RW-10) a = "(" was 0, and v = 10 m/s)
      const v = physValue(t, unit, k);
      // (a temperature in °C or °F: made kelvins by the engine first, 27 °C → 300.15 K; "to" works only for a whole expression)
      if (unit === 'K' && k !== 'dT' && /°C|℃|°F|℉/.test(t)) {
        const pk = await Bridge.kelvins('(' + closedExpr(t) + ')');
        if (!pk) return { msg: tr('t.write-the-temperature-as-300.41aba7', 'Write the temperature as 300 K or 27 °C', '温度は 300 K や 27 °C のように書いてください'), bad: k };
        v.e = '(' + pk.dec + ' K)';
      }
      // ((2.3.0, NG-755) below absolute zero: −300 °C was −26.85 K, and the pressure of a gas negative)
      if (unit === 'K' && k !== 'dT') {
        const pk = await Bridge.kelvins(v.e);
        if (pk && pk.num < 0) return { msg: Bridge.tooColdText(), bad: k };
      }
      known[k] = v.e;
      if (v.assumed) assumed.push(sym + ' = ' + decSign(t) + (unit === '°' ? '°' : ' ' + unitShow(unit)));
      const d = typedSig(t);
      if (d) digits = Math.min(digits, d);
    }
    const target = vars.find((v) => v[0] === find), unit = target[3];
    // (G and c of a formula are the engine's constants, whatever the user has given)
    const calc = QalcCore.vars.constantsKept(QalcCore.angles.radians(forms[find][1], '')).replace(/\{(\w+)\}/g, (m, k) => known[k]);
    const expr = unit ? '(' + calc + ') to ' + unit : calc;
    // (a quantity without a unit, as a refractive index: its units cancel in the base units, εᵣ = C d / (ε₀ S))
    const r = await physAsk(expr, { precision: 15, units: unit ? 'none' : 'base' });
    const k = kindOf(r);
    if (k.kind === 'absent') return { msg: Bridge.noAnswer(k.why) };
    if (k.kind === 'novalue' && /^(?:error|refused|empty)$/.test(k.why)) return { msg: localMessage(k.message || '') || tr('t.could-not-calculate-this.f27a9a', 'Could not calculate this', '計算できませんでした') };
    const pr = physParse(r);
    const want = await unitDim(unit), got = r.units ? String(r.units.dim || '') : '';
    // (a value that is not a real number, as arcsin of more than 1: no answer, as for total reflection)
    if (!pr || k.kind !== 'value' || /(?:^|[^A-Za-z])i(?![A-Za-z])|∞|undefined/.test(k.text)) return { msg: F[0] === 'snell' ? tr('t.no-angle-the-light-is.377bfb', 'No angle: the light is totally reflected (sin would be more than 1)', '角度がありません：全反射です（sin が 1 をこえます）') : tr('t.no-real-answer-for-these.89cdbe', 'No real answer for these values', 'この値では実数の答えがありません') };
    if (unit === 'K' && find !== 'dT' && pr.unit === 'K' && pr.num < 0) return { msg: Bridge.tooColdText() };
    const never = forms[find][2] ? forms[find][2](pr.num) : '';
    if (never) return { msg: never };
    // (an angle: the engine gives no dimension for it, ④; it is right when the answer is in degrees)
    const okUnit = unit === '°' ? /°$/.test(pr.unit) && !r.mismatch : unit ? (want !== null && got === want && !r.mismatch) : (!r.units && !r.mismatch && !pr.unit);
    // (an answer of another dimension is shown as such, not compared)
    const passed = okUnit ? await physGate(F, find, known, calc, pr) : pr;
    if (QalcCore.gate.isStop(passed)) return { msg: passed.what, bad: passed.first };
    const nd = Math.max(2, Math.min(6, digits === 99 ? 3 : digits));
    return { r, expr, pr, nd, okUnit, want, got, assumed, unit };
  }
  function openPhysicsTool() {
    const p = panel('physics', tr('t.physics-formulas.bb972f', 'Physics formulas', '物理の公式'), (p) => {
      const saved = store.kept('qalc.tool.physics', null) || {};
      const st = { id: typeof saved.id === 'string' ? saved.id : 'uam3', find: saved.find && typeof saved.find === 'object' ? saved.find : {}, vals: saved.vals && typeof saved.vals === 'object' ? saved.vals : {} };
      const save = () => store.persist('qalc.tool.physics', st);
      // ((2.2.1, stage 3, K4) another number format: the values and the own formula typed, written in it (as they are kept)
      store.onFormat('qalc.tool.physics', () => st, (v) => { Object.assign(st, v); save(); fill(); build(); run(); });
      const sel = el('select', { class: 'phys-sel', 'aria-label': tr('t.formula.720f58', 'Formula', '公式') });
      const fill = () => {
        sel.textContent = '';
        for (const [c, name] of PH_CATS()) {
          const g = el('optgroup', { label: name });
          for (const F of PHYS().filter((x) => x[1] === c)) g.append(el('option', { value: F[0], text: F[2] + tr('t.x.a16e53', ' — ', '　') + F[3] }));
          sel.append(g);
        }
        const own = ownFormulas();
        if (own.length) { const g = el('optgroup', { label: tr('t.my-formulas.71f2f7', 'My formulas', '自分の公式') }); own.forEach((o, i) => g.append(el('option', { value: 'own:' + i, text: o.name + tr('t.x.a16e53', ' — ', '　') + o.eq }))); sel.append(g); }
        sel.append(el('option', { value: 'own:new', text: tr('t.my-own-formula.b99037', 'My own formula…', '自分の公式を使う…') }));
        sel.value = st.id;
        if (sel.value !== st.id) { st.id = 'uam3'; sel.value = 'uam3'; }
      };
      const eqEl = el('div', { class: 'phys-eq', 'aria-live': 'off' });
      const findRow = el('div', { class: 'geo-size tool-choice phys-find' });
      const fields = el('div', { class: 'tool-fields' });
      const exBtn = tapButton({ class: 'area-chip phys-ex', text: tr('t.put-in-an-example.2963f3', 'Put in an example', '例を入れる') }, () => {
        const F = cur(); if (!F) return;
        const f = findOf(F);
        for (const [k, v] of Object.entries(F[8] || {})) if (k !== f && inputs[k]) { inputs[k].value = decSign(v); vals()[k] = decSign(v); }
        save(); run();
      });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const notes = el('div', { class: 'phys-notes' });
      const ownBox = el('div', { class: 'phys-own', hidden: true });
      let inputs = {};
      const cur = () => PHYS().find((F) => F[0] === st.id) || null;
      const findOf = (F) => (F[5][st.find[F[0]]] ? st.find[F[0]] : F[4][0][0]);
      const vals = () => (st.vals[st.id] = st.vals[st.id] && typeof st.vals[st.id] === 'object' ? st.vals[st.id] : {});
      const build = () => {
        inputs = {};
        fields.textContent = ''; findRow.textContent = ''; outs.textContent = ''; notes.textContent = ''; msg.textContent = '';
        const isOwn = /^own:/.test(st.id);
        ownBox.hidden = !isOwn;
        eqEl.hidden = findRow.hidden = fields.hidden = exBtn.hidden = isOwn;
        if (isOwn) { buildOwn(); return; }
        const F = cur(); if (!F) return;
        const PVn = PV(), f = findOf(F);
        eqEl.textContent = F[3];
        const btns = F[4].filter((v) => F[5][v[0]]).map(([k, sym, nk]) => tapButton({ text: sym, title: PVn[nk], 'aria-label': trf('t.find.3ea8af', 'Find {0} ({1})', '{0}（{1}）を求める', sym, PVn[nk]), 'aria-pressed': String(k === f), class: k === f ? 'on' : '' }, () => {
          st.find[F[0]] = k; save(); build(); run();
        }));
        findRow.append(el('span', { class: 'geo-lbl', text: tr('t.find.df251b', 'Find', '求める量') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.find.df251b', 'Find', '求める量') }, ...btns));
        const v = vals();
        for (const [k, sym, nk, unit, def] of F[4]) {
          if (k === f) continue;
          if (v[k] === undefined && def !== undefined) v[k] = decSign(def);
          const label = sym + '　' + PVn[nk];
          const inp = el('input', { 'data-bk': 'cunit', 'data-bk-more': QC.kinds.units(unit) || (unit && unit !== '°' ? unitShow(unit).replace(/\s/g, '␣') : 'e'), type: 'text', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: v[k] || '', placeholder: unit ? trf('t.e-g-2.cc7167', 'e.g. 2 {0}', '例：2 {0}', unitShow(unit)) : tr('t.a-number.c37f5d', 'a number', '数'), 'aria-label': label + (unit ? ' (' + unitShow(unit) + ')' : '') });
          inp.addEventListener('input', () => { inp.removeAttribute('aria-invalid'); vals()[k] = inp.value; save(); run(); });
          inputs[k] = inp;
          fields.append(el('label', { class: 'geo-size phys-field', 'data-k': k }, el('span', { class: 'geo-lbl', text: label }), inp, el('span', { class: 'phys-unit', text: unit ? unitShow(unit) : '' })));
        }
        notes.append(el('div', { class: 'phys-cond' }, el('b', { text: tr('t.when-it-may-be-used.3068d2', 'When it applies: ', '使える条件：') }), F[6]), el('div', { class: 'phys-err' }, el('b', { text: tr('t.a-mistake-often-made.f03bb9', 'Common mistake: ', 'よくある間違い：') }), F[7]));
      };
      const physGen = QalcCore.async.latest('physics');
      const run = QC.fn.answersOf([outs], async () => {
        const my = physGen.next();
        if (/^own:/.test(st.id)) { await runOwn(my); return; }
        const F = cur(); if (!F) return;
        const f = findOf(F), PVn = PV();
        let res;
        try { res = await physSolve(F, f, vals()); } catch (e) { res = { msg: tr('t.could-not-calculate-this.f27a9a', 'Could not calculate this', '計算できませんでした') }; }
        if (!physGen.current(my)) return;
        outs.textContent = ''; msg.textContent = '';
        const ask = Object.values(inputs).every((x) => !x.value.trim()); // ((2.2.1, UI-03) nothing typed yet: asked in gray, not marked wrong)
        msg.classList.toggle('ask', ask && !!res.msg);
        if (res.msg) { msg.textContent = res.msg; outs.hidden = true; if (!ask && res.bad && inputs[res.bad]) inputs[res.bad].setAttribute('aria-invalid', 'true'); return; }
        outs.hidden = false;
        const target = F[4].find((x) => x[0] === f), name = target[1] + '（' + PVn[target[2]] + '）';
        const unitShown = res.pr.unit ? ' ' + res.pr.unit : '';
        const value = sigRound(res.pr.dec, res.nd) + unitShown;
        const main = tapButton({ class: 'geo-row tool-main geo-out-main' }, () => resultSheet({ title: name, expr: res.expr, engine: (res.pr.approx ? '≈ ' : '= ') + res.pr.shown, value: { ask: res.expr, near: true } })); // ((2.2.1, PF-1) the engine's text, said so: with "," set 0.048 m was read as shown and kept as 48 m)
        main.append(el('span', { class: 'geo-name' }, JA ? name : target[1] + ' (' + PVn[target[2]] + ')', el('small', { text: trf('t.significant-digits-as-the.bc50c1', '{0} significant digits, as the values typed', '有効数字 {0} 桁（入れた値に合わせて）', res.nd) })), el('span', { class: 'geo-val', text: target[1] + ' = ' + value }));
        main.dataset.value = value;
        outs.append(main, el('div', { class: 'tool-acts' },
          tapButton({ class: 'btn', text: tr('t.keep-in-the-history.6677fd', 'Keep in the history', '履歴に残す') }, () => { keepResult({ expr: res.expr, engine: (res.pr.approx ? '≈ ' : '= ') + res.pr.shown, value: { ask: res.expr, near: true } }); reviewMoment('tool'); }),
          tapButton({ class: 'btn', text: tr('t.copy.af74f7', 'Copy', 'コピー') }, () => { copyText(ungroupText(value)); reviewMoment('tool'); })));
        const row = (n, v, cls) => { const r = el('div', { class: 'geo-row phys-row' + (cls ? ' ' + cls : '') }, el('span', { class: 'geo-name', text: n }), el('span', { class: 'geo-val', text: v })); outs.append(r); return r; };
        row(tr('t.the-formula-for-it.c67f60', 'The formula for it', '変形した式'), F[5][f][0]);
        const q = res.got ? quantityName(res.got) : '';
        const sameUnit = res.unit && res.got && dimText(res.got) === (res.pr.unit || unitShow(res.unit));
        row(tr('t.units.127482 (CAD)', 'Units', '単位の確かめ'), res.okUnit ? '✓ ' + (res.unit ? (res.pr.unit || unitShow(res.unit)) + (res.got && !sameUnit ? ' = ' + dimText(res.got) : '') + (q ? tr('t.x.d21048', ' (', '（') + q + tr('t.x.e7064f', ')', '）') : '') : tr('t.no-unit.2d85d8', 'no unit', '単位なし'))
          : '✗ ' + tr('t.the-units-of-the-values-do.a2527d', 'the units of the values do not give this quantity: check them', '入力した値の単位では、この量を計算できません。単位を確認してください'), res.okUnit ? 'phys-ok' : 'phys-bad');
        if (!res.okUnit) msg.textContent = tr('t.check-the-units-of-the.84717e', 'Check the units of the values: they do not give this quantity', '入力した値の単位を確認してください（この量を計算できません）');
        row(tr('t.not-rounded.8e61fe', 'Not rounded', '丸める前'), (res.pr.approx ? '≈ ' : '= ') + sigRound(res.pr.dec, 15, true) + unitShown);
        if (res.assumed.length) row(tr('t.taken-in-the-units-shown.cd6c9b', 'Taken in the units shown', '単位を補ったもの'), res.assumed.join(tr('t.x.d3bc9a', ', ', '、')));
        // ((1.18.0, 11-30 06:43) the same calculation in the input field at once (units after the numbers, "to" for the unit of the answer)
        outs.append(howRow(res.expr, trf('t.to-the-unit-of-the-answer.53ef45', '{0} (to: the unit of the answer)', '{0}（to：答えの単位）', keyWhere('→')), 'physics'));
      }, 150, physGen);
      // ---- your own formula: the unknown becomes x for the engine (solve(…, x)); saving it in the list: QCalc Pro
      const ownEq = el('input', { 'data-bk': 'ceq', type: 'text', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-words': '', spellcheck: 'false', placeholder: tr('t.e-g-f-m-a.6abcb0', 'e.g. F = m a', '例：F = m a'), 'aria-label': tr('t.your-formula.b8466d', 'Your formula', '自分の公式') });
      const ownName = el('input', { 'data-bk': 'words', type: 'text', inputmode: 'text', autocapitalize: 'off', placeholder: tr('t.name-to-save-it.579f27', 'Name (to save it)', '名前（保存するとき）'), 'aria-label': tr('t.name-of-the-formula.546959', 'Name of the formula', '公式の名前') });
      const ownFind = el('div', { class: 'geo-size tool-choice phys-find' });
      const ownFields = el('div', { class: 'tool-fields' });
      const ownSave = tapButton({ class: 'btn', text: tr('t.save-in-the-list.385841', 'Save in the list', '一覧に保存') + (PRO_GATES.physics_own === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }, () => saveOwn());
      const ownDel = tapButton({ class: 'btn', text: tr('t.remove-from-the-list.f059d5', 'Remove from the list', '一覧から外す'), hidden: true }, () => { const i = Number(st.id.slice(4)); const l = ownFormulas(); if (l[i]) { l.splice(i, 1); store.persist('qalc.physics.own', l); st.id = 'own:new'; save(); fill(); build(); run(); } });
      ownBox.append(el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.formula.720f58', 'Formula', '公式') }), ownEq), ownFind, ownFields, el('div', { class: 'tool-acts phys-own-acts' }, ownName, ownSave, ownDel),
        el('div', { class: 'form-hint', text: tr('t.letters-and-names-are.537da9', 'Letters and names are quantities (v0, mu); sin, cos, sqrt, ln, pi and e keep their meaning. Values can have units. The engine solves the formula for the quantity you choose.', '文字や名前が量です（v0、mu など）。sin・cos・sqrt・ln・pi・e はそのままの意味です。値には単位もつけられます。選んだ量について、エンジンが式を解きます。') }));
      const ownVars = (eq) => [...new Set(QalcCore.functions.quantities(String(eq)).map((q) => q.name))].slice(0, 8);
      const ownState = () => (st.own = st.own && typeof st.own === 'object' ? st.own : { eq: '', vals: {}, find: '' });
      const buildOwn = () => {
        const o = ownState();
        const i = st.id === 'own:new' ? -1 : Number(st.id.slice(4)), L = ownFormulas();
        if (i >= 0 && L[i] && o.from !== i) { o.eq = L[i].eq; o.find = ''; o.vals = {}; o.from = i; ownName.value = L[i].name; }
        if (i < 0 && o.from !== undefined) { o.from = undefined; }
        ownDel.hidden = i < 0;
        ownEq.value = o.eq || '';
        buildOwnFields();
      };
      const buildOwnFields = () => {
        const o = ownState(), names = ownVars(o.eq);
        ownFind.textContent = ''; ownFields.textContent = '';
        if (!names.length || (o.eq.match(/=/g) || []).length !== 1) return;
        if (!names.includes(o.find)) o.find = names[0];
        const btns = names.map((w) => tapButton({ text: w, 'aria-pressed': String(w === o.find), class: w === o.find ? 'on' : '' }, () => { o.find = w; save(); buildOwnFields(); run(); }));
        ownFind.append(el('span', { class: 'geo-lbl', text: tr('t.find.df251b', 'Find', '求める量') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.find.df251b', 'Find', '求める量') }, ...btns));
        for (const w of names) {
          if (w === o.find) continue;
          const inp = el('input', { 'data-bk': 'cunit', 'data-bk-more': 'm s kg N m/s e', type: 'text', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: o.vals[w] || '', placeholder: tr('t.a-value-units-allowed.13aff6', 'a value (units allowed)', '値（単位も可）'), 'aria-label': w });
          inp.addEventListener('input', () => { o.vals[w] = inp.value; save(); run(); });
          ownFields.append(el('label', { class: 'geo-size phys-field' }, el('span', { class: 'geo-lbl', text: w }), inp));
        }
      };
      ownEq.addEventListener('input', () => { const o = ownState(); o.eq = ownEq.value; save(); buildOwnFields(); run(); });
      const runOwn = async (my) => {
        const o = ownState(), names = ownVars(o.eq);
        outs.textContent = ''; msg.textContent = ''; outs.hidden = true;
        if (!o.eq.trim()) return;
        const parts = o.eq.split('=');
        if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) { msg.textContent = tr('t.write-one-in-the-formula-f-m.77d10b', 'Write one "=" in the formula: F = m a', '式には「=」を 1 つ書いてください（例：F = m a）'); return; }
        const sub = {};
        for (const w of names) {
          if (w === o.find) continue;
          const t = String(o.vals[w] || '').trim();
          if (!t) { msg.textContent = trf('t.enter.5323b4', 'Enter {0}', '{0} を入れてください', w); return; }
          // ((2.3.0, NG-752) the unknown is x for the engine: a value with an x of its own was taken for it (y = 2x with "x" typed: 0))
          if (QalcCore.functions.quantities(normalizeExpr(t)).some((q) => q.name === 'x')) { msg.textContent = trf('t.cannot-be-read-as-a-value.ab783c', 'Cannot be read as a value: “{0}”', '値として読めません：「{0}」', clip(t, 30)); return; }
          sub[w] = physValue(t, '', w).e;
        }
        const expr = Bridge.formulaOf(o.eq, o.find, sub);
        const r = await Bridge.send('calc', { expr, opts: engineOpts.tool({ approx: 'approx', precision: 15, grouping: false, units: 'optimal', base: 10, notation: 'auto' }), timeout: 6000 }); // ((2.2.1, OF-1) 15 digits, as the other formulas: with 0 decimal places 3.5175 was 4, and so was #n of it)
        if (!physGen.current(my)) return;
        const k = kindOf(r);
        if (k.kind !== 'value' && k.kind !== 'form') { msg.textContent = (k.kind === 'absent' ? Bridge.noAnswer(k.why) : k.kind === 'novalue' && localMessage(k.message || '')) || tr('t.the-engine-could-not-solve.ff7a4d', 'The engine could not solve it for this quantity', 'この量についてエンジンで解けませんでした'); return; }
        outs.hidden = false;
        const shown = k.text.replace(/^[≈=]\s*/, '');
        const main = tapButton({ class: 'geo-row tool-main geo-out-main' }, () => resultSheet({ title: o.find, expr, engine: (r.approx ? '≈ ' : '= ') + shown, value: { ask: expr, near: true } })); // (PF-1)
        main.append(el('span', { class: 'geo-name', text: o.find }), el('span', { class: 'geo-val', text: o.find + ' = ' + groupText(displayText(shown)) }));
        main.dataset.value = shown;
        outs.append(main, el('div', { class: 'tool-acts' },
          tapButton({ class: 'btn', text: tr('t.keep-in-the-history.6677fd', 'Keep in the history', '履歴に残す') }, () => { keepResult({ expr, engine: (r.approx ? '≈ ' : '= ') + shown, value: { ask: expr, near: true } }); reviewMoment('tool'); }),
          tapButton({ class: 'btn', text: tr('t.copy.af74f7', 'Copy', 'コピー') }, () => { copyText(ungroupText(shown)); reviewMoment('tool'); })));
        if (r.units && r.units.dim) outs.append(el('div', { class: 'geo-row phys-row' }, el('span', { class: 'geo-name', text: tr('t.units.127482 (CAD)', 'Units', '単位の確かめ') }), el('span', { class: 'geo-val', text: dimText(r.units.dim) + (quantityName(r.units.dim) ? tr('t.x.d21048', ' (', '（') + quantityName(r.units.dim) + tr('t.x.e7064f', ')', '）') : '') })));
        if (r.mismatch) msg.textContent = mismatchNote(r.mismatch);
        outs.append(howRow(expr, keyWhere('solve'), 'eqlin'));
      };
      const saveOwn = () => {
        const o = ownState();
        if (!o.eq.trim() || (o.eq.match(/=/g) || []).length !== 1) { toast(tr('t.write-a-formula-with-one.93df95', 'Write a formula with one "=" first', '先に「=」が 1 つの式を書いてください'), 2000); return; }
        if (!proGate('physics_own')) return;
        const L = ownFormulas(), name = ownName.value.trim() || o.eq.trim().slice(0, 24);
        const i = st.id === 'own:new' ? -1 : Number(st.id.slice(4));
        if (i >= 0 && L[i]) L[i] = { name, eq: o.eq.trim() }; else L.push({ name, eq: o.eq.trim() });
        store.persist('qalc.physics.own', L.slice(0, 50));
        st.id = 'own:' + (i >= 0 ? i : L.length - 1); o.from = i >= 0 ? i : L.length - 1;
        save(); fill(); build(); run();
        toast(tr('t.saved-in-the-list-of.805905', 'Saved in the list of formulas', '公式の一覧に保存しました'), 1800);
      };
      sel.addEventListener('change', () => { st.id = sel.value; save(); build(); run(); });
      fill();
      p.body.append(el('label', { class: 'geo-size phys-pick' }, el('span', { class: 'geo-lbl', text: tr('t.formula.720f58', 'Formula', '公式') }), sel), eqEl, findRow, fields, exBtn, ownBox, msg, outs, notes,
        el('div', { class: 'form-hint', text: tr('t.values-can-be-typed-with-any.ee303c', 'Values can be typed with any unit (72 km/h, 30 cm, 2 eV, 27 °C); a number alone has the unit shown beside its box. The answer is in that unit, rounded to as many significant digits as the values typed have (the fewest).', '値はどの単位でも入れられます（72 km/h、30 cm、2 eV、27 °C など）。数だけなら欄の右の単位です。答えはその単位で、入れた値のいちばん少ない有効数字の桁に丸めます。') }));
      build();
      p.run = run;
      run();
    });
    p.run && p.run();
    return p;
  }
  // ---- (1.18.0, ⑤ Practice problems; free, a set of problems and their answers printed for a class: QCalc Pro, the key
  // 'practice_print') The request of 11-29 19:40 and the owner's choice of 11-30 (three levels): a unit (linear equations,
  // quadratic equations, derivatives) and a level (easy, medium, hard); the answers are whole numbers or simple fractions
  // (a derivative: f′(x) with whole numbers, or at the hard level the value f′(a)); the engine says whether the answer
  // typed is the same value (a solution put in as it is typed, 6/4 for 3/2; a derivative at three values of x against
  // diff(f, x, 1, a)). A wrong answer: the first line of the steps (①, checked by the engine) as a hint, and the steps
  // and the answer on a tap; the problem is kept on this device and asked again later (every third problem, or "Try the
  // ones I got wrong"), until it is answered right.
  const PR_UNITS = () => [['lin', tr('t.linear-equations.80538f', 'Linear equations', '一次方程式')], ['quad', tr('t.quadratic-equations.960916', 'Quadratic equations', '二次方程式')], ['diff', tr('t.derivatives.c69b8c', 'Derivatives', '微分')]];
  const PR_LEVELS = () => [[1, tr('t.easy.00f031', 'Easy', 'やさしい')], [2, tr('t.medium.d40496', 'Medium', 'ふつう')], [3, tr('t.hard.20a899', 'Hard', 'むずかしい')]];
  const PR_REDO = 'qalc.practice.redo', PR_REDO_MAX = 40;
  // a random number generator with a seed (the tests), else Math.random
  function prRng(seed) {
    if (seed === undefined || seed === null) return Math.random;
    let a = (Number(seed) >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const prGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const prQ = (n, d) => { const g = prGcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g, s * d / g]; };
  const prQtext = (q) => (q[0] < 0 ? '−' : '') + Math.abs(q[0]) + (q[1] === 1 ? '' : '/' + q[1]);
  const PR_SUP = { 2: '²', 3: '³', 4: '⁴', 5: '⁵' };
  // a sum of terms c·v with their signs ("x² − 5x + 6"); the terms that are 0 left out
  function prPoly(cs) {
    let out = '';
    for (const [c, v] of cs) {
      if (!c) continue;
      const n = Math.abs(c), body = v ? (n === 1 ? v : n + v) : String(n);
      out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
    }
    return out || '0';
  }
  // one problem: { u, lv, expr (the equation, or f), ask ('x' | 'fx' | 'fa'), ans (the solutions or f′(a), exact), a (the x of f′(a)) }
  function prMake(u, lv, R) {
    if (prIsIT(u)) return prMakeIT(u, lv, R);
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
    const pick = (l) => l[Math.floor(R() * l.length)];
    if (u === 'lin') {
      if (lv === 1) { const a = ri(2, 9), x = nz(-9, 9), b = nz(-15, 15); return { u, lv, ask: 'x', expr: prPoly([[a, 'x'], [b, '']]) + ' = ' + (a * x + b < 0 ? '−' + Math.abs(a * x + b) : a * x + b), ans: [[x, 1]] }; }
      if (lv === 2) {
        const x = nz(-9, 9);
        if (R() < 0.5) { const a = ri(2, 5), p = nz(-6, 6); let c = a; while (c === a) c = ri(1, 9); const d = a * (x + p) - c * x; return { u, lv, ask: 'x', expr: a + '(' + prPoly([[1, 'x'], [p, '']]) + ') = ' + prPoly([[c, 'x'], [d, '']]), ans: [[x, 1]] }; }
        let a = 0, c = 0;
        while (a === c) { a = nz(-9, 9); c = nz(-9, 9); }
        const b = nz(-12, 12), d = a * x + b - c * x;
        return { u, lv, ask: 'x', expr: prPoly([[a, 'x'], [b, '']]) + ' = ' + prPoly([[c, 'x'], [d, '']]), ans: [[x, 1]] };
      }
      if (R() < 0.5) {
        // x/p + q = x/r + s (a whole number for x)
        let p = 0, r = 0;
        while (p === r) { p = ri(2, 6); r = ri(2, 6); }
        const L = p * r / prGcd(p, r), x = nz(-4, 4) * L, q = nz(-9, 9), s = x / p + q - x / r;
        const side = (dd, k) => 'x/' + dd + (k ? (k < 0 ? ' − ' : ' + ') + Math.abs(k) : '');
        return { u, lv, ask: 'x', expr: side(p, q) + ' = ' + side(r, s), ans: [[x, 1]] };
      }
      // a(x − p) = c x + d, x = N / D (a fraction)
      const D = ri(2, 5);
      let N = 0;
      while (N % D === 0) N = nz(-20, 20);
      const c = ri(1, 5), a = c + D, p = nz(-5, 5), d = N - a * p;
      return { u, lv, ask: 'x', expr: a + '(' + prPoly([[1, 'x'], [-p, '']]) + ') = ' + prPoly([[c, 'x'], [d, '']]), ans: [prQ(N, D)] };
    }
    if (u === 'quad') {
      let q1 = 1, q2 = 1, p1, p2;
      if (lv === 1) {
        if (R() < 0.2) { const m = ri(2, 9); return { u, lv, ask: 'x', expr: 'x² = ' + m * m, ans: [[-m, 1], [m, 1]] }; }
        p1 = nz(-6, 6); p2 = p1;
        while (p2 === p1) p2 = nz(-6, 6);
      } else if (lv === 2) {
        p1 = ri(-9, 9); p2 = R() < 0.15 ? p1 : ri(-9, 9);
        if (!p1 && !p2) p2 = 3;
      } else {
        q1 = pick([1, 2, 3]); q2 = pick([2, 3]);
        p1 = 0; while (!p1 || prGcd(p1, q1) !== 1) p1 = nz(-5, 5);
        p2 = 0; while (!p2 || prGcd(p2, q2) !== 1) p2 = nz(-5, 5);
      }
      // (q1 x − p1)(q2 x − p2) = A x² + B x + C
      const A = q1 * q2, B = -(q1 * p2 + q2 * p1), C = p1 * p2;
      const r1 = prQ(p1, q1), r2 = prQ(p2, q2), ans = r1[0] * r2[1] === r2[0] * r1[1] ? [r1] : [r1, r2].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
      let expr = prPoly([[A, 'x²'], [B, 'x'], [C, '']]) + ' = 0';
      if (lv === 2 && C && R() < 0.5) expr = R() < 0.5 || !B ? prPoly([[1, 'x²'], [B, 'x']]) + ' = ' + (C > 0 ? '−' + C : -C) : 'x(' + prPoly([[1, 'x'], [B, '']]) + ') = ' + (C > 0 ? '−' + C : -C);
      return { u, lv, ask: 'x', expr, ans };
    }
    // derivatives
    if (lv === 1) {
      const n = ri(2, 4), m = ri(1, n - 1), a = nz(-6, 6), b = nz(-9, 9), c = ri(-9, 9);
      return { u, lv, ask: 'fx', expr: prPoly([[a, 'x' + PR_SUP[n]], [b, m === 1 ? 'x' : 'x' + PR_SUP[m]], [c, '']]) };
    }
    if (lv === 2) {
      const a = ri(2, 5), b = nz(-6, 6), n = ri(2, 4), k = ri(1, 3), t = ri(0, 6);
      const f = [() => '(' + prPoly([[a, 'x'], [b, '']]) + ')' + PR_SUP[n], () => 'sin(' + a + 'x)', () => 'cos(' + a + 'x)', () => 'e^(' + a + 'x)',
        () => (k === 1 ? 'x' : 'x' + PR_SUP[k]) + ' sin(x)', () => (k === 1 ? 'x' : 'x' + PR_SUP[k]) + ' e^x', () => 'x cos(x)', () => '(x² + ' + Math.abs(b) + ')' + PR_SUP[3]][t]();
      return { u, lv, ask: 'fx', expr: f };
    }
    // the hard level: f′(a), a fraction
    const t = ri(0, 3), x0 = ri(0, 3);
    if (t === 0) {
      let a = 0, b = 0, c = 0, d = 0;
      while (a * d - b * c === 0 || c * x0 + d === 0) { a = nz(-5, 5); b = nz(-6, 6); c = ri(1, 3); d = nz(-6, 6); }
      return { u, lv, ask: 'fa', a: x0, expr: '(' + prPoly([[a, 'x'], [b, '']]) + ') / (' + prPoly([[c, 'x'], [d, '']]) + ')', ans: [prQ(a * d - b * c, (c * x0 + d) * (c * x0 + d))] };
    }
    if (t === 1) { const k = ri(1, 9), x1 = x0 || 1; return { u, lv, ask: 'fa', a: x1, expr: 'ln(x² + ' + k + ')', ans: [prQ(2 * x1, x1 * x1 + k)] }; }
    if (t === 2) { const [x1, k, s] = pick([[3, 16, 5], [4, 9, 5], [5, 144, 13], [12, 25, 13], [8, 36, 10], [6, 64, 10]]); return { u, lv, ask: 'fa', a: x1, expr: '√(x² + ' + k + ')', ans: [prQ(x1, s)] }; }
    let c = 0;
    while (!c || x0 + c === 0) c = nz(-4, 4);
    return { u, lv, ask: 'fa', a: x0, expr: 'x² / (' + prPoly([[1, 'x'], [c, '']]) + ')', ans: [prQ(x0 * x0 + 2 * c * x0, (x0 + c) * (x0 + c))] };
  }
  // what is asked, and the expression of the steps (①)
  const prSteps = (P) => (P.u === 'diff' ? 'diff(' + P.expr + ')' : P.expr);
  function prAsk(P) {
    if (prIsIT(P.u)) return prAskIT(P);
    if (P.ask === 'x') return { what: tr('t.solve-the-equation.a1768b', 'Solve the equation', '方程式を解きなさい'), math: P.expr };
    if (P.ask === 'fx') return { what: tr('t.find-the-derivative-f-x.0eeee4', 'Find the derivative f′(x)', '導関数 f′(x) を求めなさい'), math: 'f(x) = ' + P.expr };
    return { what: trf('t.find-f.84e3e8', 'Find f′({0})', 'f′({0}) を求めなさい', P.a), math: 'f(x) = ' + P.expr };
  }
  // the answer as shown: x = 2, 3; f′(x) = …; f′(1) = 3/4
  function prAnswer(P) {
    if (prIsIT(P.u)) return prAnswerIT(P);
    if (P.ask === 'x') { const l = P.ans.map(prQtext); return l.length === 1 ? 'x = ' + l[0] : trf('t.x-or-x.a2318d', 'x = {0} or x = {1}', 'x = {0}, {1}', l[0], l[1]); }
    if (P.ask === 'fa') return 'f′(' + P.a + ') = ' + prQtext(P.ans[0]);
    const b = STEPS.build(STEPS.command(prSteps(P)) || { kind: 'none' });
    const L = b && b.methods.diff ? b.methods.diff.find((x) => x.ans) : null;
    return 'f′(x) = ' + (L ? STEPS.lineText(L) : '');
  }
  // the parts of an answer typed: "2, −1/2", "x = 2 or x = 3", "2; 3" (the decimal comma read first)
  function prParts(t) {
    return toInternal(String(t || '')).split(/\s*(?:,|、|，|;|\bor\b|\boder\b|\boppure\b|\batau\b|\bou\b|\bo\b|\by\b|\band\b|\bund\b|\bet\b|또는|或|または|と)\s*/i)
      .map((s) => s.replace(/^\s*x\s*=\s*/i, '').trim()).filter(Boolean)
      // ((1.18.1, the review of 11-30) "±3" and "(5 ± 1)/2", as the two solutions are written in the textbooks, are both solutions: the
      // engine ignored the ± of "±3" (3 alone: "one of the two") and read "5 ± 1" as 5 with an uncertainty of 1)
      .flatMap((s) => { const pm = s.replace(/\+\s*\/\s*[-−]/g, '±'); return pm.indexOf('±') >= 0 ? [pm.replace(/±/g, '+'), pm.replace(/±/g, '-')] : [s]; });
  }
  // whether the answer typed is right: { ok, some (one of two solutions), msg (it cannot be read), empty }
  async function prJudge(P, text) {
    if (prIsIT(P.u)) return prJudgeIT(P, text);
    // ("f′(x) = …", "y′ = …", "f′(1) = …" and "x = …" in front are left out)
    const raw = String(text || '').trim().replace(/^\s*(?:f\s*['′’]?\s*\(\s*[\dx.\/−-]*\s*\)|y\s*['′’]?)\s*=\s*/i, '');
    if (!raw) return { empty: true };
    if (/(?:^|[^A-Za-z_])(?:diff|deriv|derivative|integrate|solve|dsolve|taylor|limit)\s*\(/i.test(raw) || /['′’]/.test(raw)) return { msg: tr('t.write-the-answer-itself.a153a5', 'Write the answer itself, without diff() or solve()', '答えそのものを書いてください（diff や solve は使わずに）') };
    if (P.ask === 'fx') {
      const t = toInternal(raw);
      const pts = ['0.37', '1.29', '2.63'];
      const vs = await stepValues(pts.map((p) => `replace(${t}, x, ${p})`).concat(pts.map((p) => `diff(${P.expr}, x, 1, ${p})`)));
      if (vs.slice(0, 3).some((v) => !v)) return { msg: tr('t.check-the-expression-write.763f0e', 'Check the expression (write it with x)', '式を確かめてください（x を使って書きます）') };
      return { ok: pts.every((p, j) => { const a = vs[j], b = vs[j + 3]; return !!b && Math.abs(a.re - b.re) + Math.abs(a.im - b.im) <= 1e-9 * Math.max(1, Math.abs(b.re)); }) };
    }
    const parts = prParts(raw);
    if (!parts.length || parts.length > 4 || parts.some((s) => QalcCore.vars.uses(s, 'x'))) return { msg: tr('t.write-the-answer-as-numbers.bc0234', 'Write the answer as numbers (2, or 2, 3 for two solutions)', '答えは数で書いてください（2 つなら「2, 3」のように）') };
    const vs = await stepValues(parts.map((s) => '(' + s + ')'));
    if (vs.some((v) => !v)) return { msg: tr('t.check-the-answer-it-could.745fdf', 'Check the answer: it could not be read as a number', '答えを確かめてください（数として読めませんでした）') };
    const want = P.ans.map((q) => q[0] / q[1]);
    const near = (v, w) => Math.abs(v.re - w) + Math.abs(v.im) <= 1e-9 * Math.max(1, Math.abs(w));
    const uniq = vs.filter((v, j) => !vs.slice(0, j).some((w) => Math.abs(w.re - v.re) + Math.abs(w.im - v.im) < 1e-12));
    const ok = uniq.length === want.length && want.every((w) => uniq.some((v) => near(v, w)));
    return { ok, some: !ok && want.length > 1 && uniq.some((v) => want.some((w) => near(v, w))) };
  }
  // the hint: the first line of the steps after the problem (①), only when the engine agrees with it
  async function prHint(P) {
    if (prIsIT(P.u)) return prHintIT(P);
    const expr = prSteps(P), cmd = STEPS.command(expr), b = cmd && STEPS.build(cmd);
    if (!b) return null;
    const lines = b.head.concat(b.methods[b.order[0]]).slice(0, 2);
    if (lines.length < 2) return null;
    const job = stepJob({ expr, result: 'x', base: 10, msgs: [] });
    if (!job) return null;
    const ok = await stepCheck(job, lines, () => true);
    return ok && ok[1] ? { why: lines[1].why, text: STEPS.lineText(lines[1]) } : null;
  }
  const prRedo = () => { const l = store.get(PR_REDO, null); return Array.isArray(l) ? l.filter((P) => P && typeof P.expr === 'string' && P.u && P.ask) : []; };
  function prRedoAdd(P) { const l = prRedo().filter((x) => x.expr !== P.expr); const o = Object.assign({}, P); delete o.redo; l.push(o); store.persist(PR_REDO, l.slice(-PR_REDO_MAX)); }
  function prRedoDel(P) { store.persist(PR_REDO, prRedo().filter((x) => x.expr !== P.expr)); }
  // ---- (2.0.0, group 3, item 27) practice problems of IT math: bases, two's complement, probability, availability, subnets and M/M/1
  // queues at three levels. Each answer is exact (a whole number, a fraction or a decimal; bases in their digits), the answer typed is
  // checked by the engine, and "Steps" opens the tool that works the problem out (the test itmath200 checks every kind with the engine).
  const PR_IT_UNITS = () => [['bin', tr('t.bases.4994cc', 'Bases', '基数変換')], ['cmp', tr('t.two-s-complement.531157', 'Two’s complement', '2 の補数')], ['prob', tr('t.probability.d9fdae', 'Probability', '確率')], ['avl', tr('t.availability.681b5b', 'Availability', '稼働率')],
    ['net', tr('t.subnets.967ffc', 'Subnets', 'サブネット')], ['que', tr('t.queues-m-m-1.79edc8', 'Queues (M/M/1)', '待ち行列（M/M/1）')]];
  const prIsIT = (u) => ['bin', 'cmp', 'prob', 'avl', 'net', 'que'].indexOf(u) >= 0;
  const prSub = (b) => String(b).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const prGroup4 = (s) => { const [i, f] = String(s).split('.'); return i.replace(GROUP4_HEX_END, ' ') + (f !== undefined ? '.' + f : ''); };
  function prMakeIT(u, lv, R) {
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const pick = (l) => l[Math.floor(R() * l.length)];
    const B = (n, b) => n.toString(b).toUpperCase();
    const P0 = (o) => Object.assign({ u, lv }, o);
    const nb = (x, from, to) => ['numrep', { m: 'base', v: { x, from: String(from), to: String(to) } }];
    if (u === 'bin') {
      if (lv === 1) {
        const n = ri(20, 255), b = B(n, 2);
        return R() < 0.5 ? P0({ ask: 'n', q: 'tod', expr: prGroup4(b) + '₂', ans: [[n, 1]], how: '0b' + b, tool: nb(b, 2, 10), card: 'base' })
          : P0({ ask: 'b', base: 2, q: 'tob', expr: String(n), ans: [[n, 1]], how: n + ' to bin', tool: nb(String(n), 10, 2), card: 'base' });
      }
      if (lv === 2) {
        const n = ri(256, 65535), h = B(n, 16), k = ri(0, 2);
        if (k === 0) return P0({ ask: 'n', q: 'tod', expr: h + '₁₆', ans: [[n, 1]], how: '0x' + h, tool: nb(h, 16, 10), card: 'base' });
        if (k === 1) return P0({ ask: 'b', base: 16, q: 'toh', expr: String(n), ans: [[n, 1]], how: n + ' to hex', tool: nb(String(n), 10, 16), card: 'base' });
        const b = B(n, 2).padStart(16, '0');
        return P0({ ask: 'b', base: 16, q: 'toh', expr: prGroup4(b) + '₂', ans: [[n, 1]], how: '0b' + b + ' to hex', tool: nb(b, 2, 16), card: 'base' });
      }
      // a whole part and 4 bits after the point: 5.375 = 101.011₂
      const ip = ri(1, 31), f = ri(1, 15), num = ip * 16 + f, fb = QalcCore.numbers.cutZeros(B(f, 2).padStart(4, '0')), dec = String(ip + f / 16);
      return R() < 0.5 ? P0({ ask: 'n', q: 'tod', expr: B(ip, 2) + '.' + fb + '₂', ans: [prQ(num, 16)], dec: true, how: '0b' + B(ip, 2) + '.' + fb, tool: nb(B(ip, 2) + '.' + fb, 2, 10), card: 'base' })
        : P0({ ask: 'b', base: 2, q: 'tob', expr: dec, ans: [prQ(num, 16)], how: dec + ' to bin', tool: nb(dec, 10, 2), card: 'base' });
    }
    if (u === 'cmp') {
      const cp = (x, n) => ['numrep', { m: 'compl', v: { x, n: String(n) } }];
      if (lv === 1) { const x = ri(1, 127); return P0({ ask: 'b', base: 2, bits: 8, q: 'tc', p: [8], expr: '−' + x, ans: [[256 - x, 1]], how: '0b' + B(256 - x, 2), tool: cp('-' + x, 8), card: 'base' }); }
      if (lv === 2) { const x = ri(1, 128), pat = B(256 - x, 2); return P0({ ask: 'n', q: 'tcr', p: [8], expr: prGroup4(pat) + '₂', ans: [[-x, 1]], how: '0b' + pat + ' - 256', tool: cp('0b' + pat, 8), card: 'base' }); }
      const x = ri(129, 32768), h = B(65536 - x, 16);
      return P0({ ask: 'n', q: 'tcr', p: [16], expr: h + '₁₆', ans: [[-x, 1]], how: '0x' + h + ' - 65536', tool: cp('0b' + B(65536 - x, 2), 16), card: 'base' });
    }
    if (u === 'prob') {
      if (lv === 1) {
        const ge = R() < 0.4, s = ge ? ri(8, 11) : ri(3, 11);
        let c = 0;
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (ge ? a + b >= s : a + b === s) c++;
        return P0({ ask: 'n', q: 'dice', expr: 'P(X ' + (ge ? '≥' : '=') + ' ' + s + ')', ans: [prQ(c, 36)], how: c + '/36', lhs: 'P = ', card: 'comb' });
      }
      if (lv === 2) {
        if (R() < 0.5) { const n = ri(6, 12), d = ri(1, 3), g = n - d; return P0({ ask: 'n', q: 'good', p: [n, d], expr: 'P = ?', ans: [prQ(g * (g - 1), n * (n - 1))], how: 'comb(' + g + ', 2)/comb(' + n + ', 2)', lhs: 'P = ', card: 'comb' }); }
        const k = ri(2, 4);
        return P0({ ask: 'n', q: 'six', p: [k], expr: 'P = ?', ans: [prQ(6 ** k - 5 ** k, 6 ** k)], how: '1 - (5/6)^' + k, lhs: 'P = ', card: 'comb' });
      }
      const k = pick([1, 2, 5, 10]), a = pick([90, 95, 99]), b = pick([5, 10]);
      return P0({ ask: 'n', q: 'bayes', p: [k, a, b], expr: 'P = ?', ans: [prQ(k * a, k * a + (100 - k) * b)], tol: 0.0005, lhs: 'P = ',
        how: '(' + k + '/100*' + a + '/100)/(' + k + '/100*' + a + '/100 + ' + (100 - k) + '/100*' + b + '/100)', tool: ['prob', { m: 'bayes', v: { pa: String(k / 100), pba: String(a / 100), pbn: String(b / 100) } }] });
    }
    if (u === 'avl') {
      const L = [0.8, 0.85, 0.9, 0.95, 0.98, 0.99], a = pick(L), b = pick(L);
      const rel = (s) => ['sysperf', { m: 'rel', v: { s, vals: '' } }], q8 = (v) => prQ(Math.round(v * 1e8), 1e8);
      if (lv === 1) {
        const par = R() < 0.5, s = par ? '(' + a + ' | ' + b + ')' : a + ' ' + b;
        return P0({ ask: 'n', q: 'sys', expr: s, ans: [q8(par ? 1 - (1 - a) * (1 - b) : a * b)], dec: true, how: par ? '1 - (1 - ' + a + ')*(1 - ' + b + ')' : a + '*' + b, lhs: 'A = ', tool: rel(s) });
      }
      if (lv === 2) {
        if (R() < 0.5) { const s = a + ' (' + b + ' | ' + b + ')'; return P0({ ask: 'n', q: 'sys', expr: s, ans: [q8(a * (1 - (1 - b) * (1 - b)))], dec: true, how: a + '*(1 - (1 - ' + b + ')^2)', lhs: 'A = ', tool: rel(s) }); }
        const [mb, mr] = pick([[450, 50], [950, 50], [990, 10], [1990, 10], [380, 20], [480, 20]]);
        return P0({ ask: 'n', q: 'mtbf', p: [mb, mr], expr: 'A = ?', ans: [prQ(mb, mb + mr)], dec: true, how: mb + '/(' + mb + ' + ' + mr + ')', lhs: 'A = ', tool: ['sysperf', { m: 'mtbf' }] });
      }
      return P0({ ask: 'n', q: 'k23', p: [a], expr: '2/3(' + a + ')', ans: [q8(3 * a * a - 2 * a ** 3)], dec: true, how: '3*' + a + '^2 - 2*' + a + '^3', lhs: 'A = ', tool: rel('2/3(' + a + ')') });
    }
    if (u === 'net') {
      const v4 = (ip) => ['sysperf', { m: 'ipv4', v: { ip, test: '' } }];
      if (lv === 1) { const n = ri(20, 30); return P0({ ask: 'n', q: 'hosts', expr: '/' + n, raw: true, ans: [[2 ** (32 - n) - 2, 1]], how: '2^(32 - ' + n + ') - 2', tool: v4('192.168.0.0/' + n) }); }
      if (lv === 2) { const n = ri(16, 24), m = n + ri(2, 6); return P0({ ask: 'n', q: 'subs', p: [m, n], expr: '/' + n + ' → /' + m, raw: true, ans: [[2 ** (m - n), 1]], how: '2^(' + m + ' - ' + n + ')', tool: ['prac', { m: 'v4s' }] }); }
      const n = ri(25, 30), blk = 2 ** (32 - n), c = ri(0, 255), d = ri(1, 254), net = Math.floor(d / blk) * blk, bc = R() < 0.5, ip = '192.168.' + c + '.' + d + '/' + n;
      return P0({ ask: 'n', q: bc ? 'bcast' : 'netad', expr: ip, raw: true, ans: [[bc ? net + blk - 1 : net, 1]], how: 'floor(' + d + '/' + blk + ')*' + blk + (bc ? ' + ' + (blk - 1) : ''), tool: v4(ip) });
    }
    // M/M/1: λ an hour and Ts in minutes with ρ = λ·Ts/60 one of 0.5, 0.6, 0.75, 0.8 (and λ whole)
    const C = [];
    for (const ts of [2, 3, 4, 5, 6, 8, 10, 12, 15]) for (const rho of [0.5, 0.6, 0.75, 0.8]) { const lam = rho * 60 / ts; if (Number.isInteger(lam)) C.push([lam, ts, rho]); }
    const [lam, ts, rho] = pick(C), tool = ['sysperf', { m: 'mm1', v: { lam: lam + '/h', ts: ts + ' min' } }];
    if (lv === 1) return P0({ ask: 'n', q: 'rho', p: [lam, ts], expr: 'ρ = ?', ans: [prQ(Math.round(rho * 100), 100)], dec: true, how: lam + '/60*' + ts, lhs: 'ρ = ', tool });
    if (lv === 2) return P0({ ask: 'n', q: 'wq', p: [lam, ts], expr: 'Wq = ?', ans: [prQ(Math.round(rho / (1 - rho) * ts * 100), 100)], dec: true, how: '(' + lam + '/60*' + ts + ')/(1 - ' + lam + '/60*' + ts + ')*' + ts, lhs: 'Wq = ', unit: ' min', tool });
    return P0({ ask: 'n', q: 'w', p: [lam, ts], expr: 'W = ?', ans: [prQ(Math.round(ts / (1 - rho) * 100), 100)], dec: true, how: ts + '/(1 - ' + lam + '/60*' + ts + ')', lhs: 'W = ', unit: ' min', tool });
  }
  function prAskIT(P) {
    const p = P.p || [], d = (x) => toDisplay(String(x));
    const W = {
      tod: () => tr('t.write-it-in-decimal.b037b5', 'Write it in decimal', '10 進数で表しなさい'),
      tob: () => tr('t.write-it-in-binary.2b8d6b', 'Write it in binary', '2 進数で表しなさい'),
      toh: () => tr('t.write-it-in-hexadecimal.c308d3', 'Write it in hexadecimal', '16 進数で表しなさい'),
      tc: () => trf('t.write-it-in-bit-two-s.33459a', 'Write it in {0}-bit two’s complement', '{0} ビットの 2 の補数で表しなさい', p[0]),
      tcr: () => trf('t.a-signed-number-in-bit-two-s.1f7113', 'A signed number in {0}-bit two’s complement: write it in decimal', '{0} ビットの 2 の補数で表した符号付きの数です。10 進数で表しなさい', p[0]),
      dice: () => tr('t.two-dice-are-rolled-and-x-is.f2c95d', 'Two dice are rolled and X is the sum of the two. Find the probability', 'さいころを 2 つ振り、出た目の和を X とします。確率を求めなさい'),
      good: () => trf('t.items-of-them-faulty-2-are.bdf333', '{0} items, {1} of them faulty; 2 are taken at random. Find the probability that both are good', '{0} 個のうち {1} 個が不良品です。2 個を無作為に取り出すとき、2 個とも良品である確率を求めなさい', p[0], p[1]),
      six: () => trf('t.a-die-is-rolled-times-find.c2beff', 'A die is rolled {0} times. Find the probability of at least one 6', 'さいころを {0} 回振るとき、6 が少なくとも 1 回出る確率を求めなさい', p[0]),
      bayes: () => trf('t.have-an-illness-a-test-is.f789e8', '{0}% have an illness. A test is positive for {1}% of them and for {2}% of the others. Find the probability of the illness when the test is positive (a fraction, or 3 decimals)',
        '{0}% の人が病気です。検査は病気の人の {1}%、病気でない人の {2}% で陽性になります。陽性のとき病気である確率を求めなさい（分数か小数第 3 位まで）', p[0], p[1], p[2]),
      sys: () => tr('t.find-the-availability-of-the.93917d', 'Find the availability of the system (written as in the tool: a space is in series, | in parallel)', 'システムの稼働率を求めなさい（道具と同じ書き方：空白は直列、| は並列）'),
      mtbf: () => trf('t.mtbf-hours-mttr-hours-find.f6394c', 'MTBF {0} hours, MTTR {1} hours. Find the availability', 'MTBF {0} 時間、MTTR {1} 時間です。稼働率を求めなさい', p[0], p[1]),
      k23: () => trf('t.three-devices-of.172d2a', 'Three devices of availability {0}; the system works when 2 of the 3 work. Find its availability', '稼働率 {0} の装置 3 台のうち 2 台が動けば動くシステムです。稼働率を求めなさい', d(p[0])),
      hosts: () => tr('t.how-many-hosts-can-a-subnet.d08cbe', 'How many hosts can a subnet with this prefix have?', 'このプレフィックスのサブネットに割り当てられるホストはいくつですか'),
      subs: () => trf('t.how-many-subnets-fit-in-one.eb1fb1', 'How many /{0} subnets fit in one /{1} network?', '/{1} のネットワークに /{0} のサブネットはいくつ作れますか', p[0], p[1]),
      bcast: () => tr('t.find-the-last-number-of-the.878163', 'Find the last number of the broadcast address', 'ブロードキャストアドレスの最後の数を求めなさい'),
      netad: () => tr('t.find-the-last-number-of-the.fdf19a', 'Find the last number of the network address', 'ネットワークアドレスの最後の数を求めなさい'),
      rho: () => trf('t.arrive-an-hour-and-each-is.da5f93', '{0} arrive an hour, and each is served in {1} minutes on average (M/M/1). Find the utilization ρ', '1 時間に {0} 人が到着し、平均サービス時間は {1} 分です（M/M/1）。利用率 ρ を求めなさい', p[0], p[1]),
      wq: () => trf('t.arrive-an-hour-and-each-is.e6273e', '{0} arrive an hour, and each is served in {1} minutes on average (M/M/1). Find the mean wait in the queue Wq in minutes', '1 時間に {0} 人が到着し、平均サービス時間は {1} 分です（M/M/1）。平均待ち時間 Wq を分で求めなさい', p[0], p[1]),
      w: () => trf('t.arrive-an-hour-and-each-is.cdaf5d', '{0} arrive an hour, and each is served in {1} minutes on average (M/M/1). Find the mean time in the system W in minutes', '1 時間に {0} 人が到着し、平均サービス時間は {1} 分です（M/M/1）。平均応答時間 W を分で求めなさい', p[0], p[1])
    };
    return { what: (W[P.q] || W.tod)(), math: P.expr };
  }
  function prAnswerIT(P) {
    const q = P.ans[0], v = q[0] / q[1];
    if (P.ask === 'b') {
      let s = Math.floor(v).toString(P.base).toUpperCase();
      if (P.bits) s = s.padStart(P.bits, '0');
      let f = v - Math.floor(v), fb = '';
      while (f > 1e-12 && fb.length < 16) { f *= 2; const bit = Math.floor(f); fb += bit; f -= bit; }
      return (P.base === 2 ? prGroup4(s + (fb ? '.' + fb : '')) : s) + prSub(P.base);
    }
    const body = P.dec ? String(Number(v.toPrecision(12))) : prQtext(q) + (q[1] === 1 ? '' : ' ≈ ' + Number(v.toPrecision(3)));
    return (P.lhs || '') + body + (P.unit || '');
  }
  async function prJudgeIT(P, text) {
    const raw = String(text || '').trim().replace(/^\s*(?:[A-Za-zρ]{1,2}\s*=\s*)/, '').replace(/\s*(?:min|minutes?|分)\s*$/i, '').trim();
    if (!raw) return { empty: true };
    if (P.ask === 'b') {
      let s = toInternal(raw.replace(/[\s_]/g, '').replace(/[₀-₉]+$/, '').replace(/\((?:2|16)\)$/, ''));
      s = P.base === 2 ? s.replace(/^0b/i, '').replace(/b$/i, '') : s.replace(/^0x/i, '').replace(/h$/i, '');
      if (!(P.base === 2 ? /^[01]+(?:\.[01]+)?$/ : /^[0-9A-F]+$/i).test(s)) return { msg: P.base === 2 ? tr('t.write-the-answer-in-binary.e249bb', 'Write the answer in binary digits (0 and 1)', '答えは 2 進数（0 と 1）で書いてください') : tr('t.write-the-answer-in.33dc2b', 'Write the answer in hexadecimal digits (0 to 9 and A to F)', '答えは 16 進数（0〜9 と A〜F）で書いてください') };
      const vs = await stepValues([(P.base === 2 ? '0b' : '0x') + s]);
      if (!vs[0]) return { msg: tr('t.check-the-answer-it-could.745fdf', 'Check the answer: it could not be read as a number', '答えを確かめてください（数として読めませんでした）') };
      const w = P.ans[0][0] / P.ans[0][1];
      return { ok: Math.abs(vs[0].re - w) <= 1e-9 * Math.max(1, Math.abs(w)) };
    }
    if (/[^\d\s.,/+\-−×*()%:]/.test(raw)) return { msg: tr('t.write-the-answer-as-a-number.464a3f', 'Write the answer as a number (0.72, 5/36)', '答えは数で書いてください（0.72、5/36）') };
    const vs = await stepValues(['(' + toInternal(raw) + ')']);
    if (!vs[0]) return { msg: tr('t.check-the-answer-it-could.745fdf', 'Check the answer: it could not be read as a number', '答えを確かめてください（数として読めませんでした）') };
    const w = P.ans[0][0] / P.ans[0][1];
    return { ok: Math.abs(vs[0].re - w) + Math.abs(vs[0].im) <= (P.tol || 1e-9 * Math.max(1, Math.abs(w))) };
  }
  // the hint after a wrong answer: the rule in words and its formula
  function prHintIT(P) {
    const H = {
      tod: [tr('t.add-up-each-digit-times-the.5722b6', 'Add up each digit times the weight of its place', '各桁 × 位の重みを足します'), P.expr.indexOf('₁₆') >= 0 ? '… + d₂×16² + d₁×16 + d₀' : '… + d₂×4 + d₁×2 + d₀ + d₋₁×0.5 + d₋₂×0.25 …'],
      tob: [tr('t.divide-by-2-again-and-again.45ad92', 'Divide by 2 again and again and read the remainders from the bottom (after the point: multiply by 2 and take the whole parts)', '2 で割り続けて余りを下から読みます（小数部は 2 を掛けて整数部を取る）'), 'n = 2q + r'],
      toh: [tr('t.group-the-bits-by-4-from-the.2f898d', 'Group the bits by 4 from the right, or divide by 16 again and again', '2 進数を右から 4 桁ずつ区切るか、16 で割り続けます'), '1111₂ = F₁₆'],
      tc: [tr('t.turn-every-bit-over-and-add.c868fc', 'Invert every bit and add 1 (that is 2ⁿ − x)', '全ビットを反転して 1 を足します（2ⁿ − x）'), '2⁸ − x'],
      tcr: [tr('t.the-top-bit-1-means-negative.f2c745', 'The top bit 1 means negative: the value as unsigned minus 2ⁿ', '先頭のビットが 1 なら負：符号なしの値 − 2ⁿ'), P.p && P.p[0] === 16 ? 'v − 2¹⁶' : 'v − 2⁸'],
      dice: [tr('t.count-the-pairs-out-of-6-6.73ddfe', 'Count the pairs out of 6 × 6 = 36', '6 × 6 = 36 通りのうち何通りか数えます'), 'P = n / 36'],
      good: [tr('t.ways-to-take-2-good-ones.a5fc8f', 'Ways to take 2 good ones ÷ ways to take any 2', '良品 2 個の選び方 ÷ 2 個の選び方'), 'C(good, 2) ÷ C(all, 2)'],
      six: [tr('t.1-minus-the-probability-of.19044f', '1 minus the probability of no 6 at all', '1 から「一度も 6 が出ない確率」を引きます'), '1 − (5/6)ⁿ'],
      bayes: [tr('t.the-positives-who-are-ill.f6f80e', 'The positives who are ill ÷ all the positives (Bayes)', '病気で陽性 ÷ 陽性全体（ベイズ）'), 'P(A)P(B|A) ÷ (P(A)P(B|A) + P(¬A)P(B|¬A))'],
      sys: [tr('t.in-series-multiply-in.23407a', 'In series multiply; in parallel 1 − (1 − a)(1 − b)', '直列は掛け算、並列は 1 − (1 − a)(1 − b)'), 'a × b  /  1 − (1 − a)(1 − b)'],
      mtbf: [tr('t.the-share-of-the-time-it.ed4f9f', 'The share of the time it works', '動いている時間の割合'), 'A = MTBF ÷ (MTBF + MTTR)'],
      k23: [tr('t.2-or-all-3-of-the-3-working.e4d5c7', '2 or all 3 of the 3 working', '3 台中 2 台か 3 台が動く'), 'A = 3a² − 2a³'],
      hosts: [tr('t.the-host-part-has-32-prefix.ab7afb', 'The host part has 32 − prefix bits; all 0 (the network) and all 1 (the broadcast) are not given to hosts', 'ホスト部は 32 − プレフィックスのビット。全部 0（ネットワーク）と全部 1（ブロードキャスト）は使えません'), '2^(32 − n) − 2'],
      subs: [tr('t.each-bit-more-in-the-prefix.242d9a', 'Each bit more in the prefix halves the subnet', 'プレフィックスが 1 ビット増えるごとに半分'), '2^(m − n)'],
      bcast: [tr('t.blocks-of-2-32-prefix.260dd4', 'Blocks of 2^(32 − prefix) addresses: the broadcast is the last of the block', '2^(32 − プレフィックス) 個ずつのブロック：ブロードキャストはブロックの最後'), 'block × ⌊d ÷ block⌋ + block − 1'],
      netad: [tr('t.blocks-of-2-32-prefix.69a441', 'Blocks of 2^(32 − prefix) addresses: the network is the first of the block', '2^(32 − プレフィックス) 個ずつのブロック：ネットワークはブロックの最初'), 'block × ⌊d ÷ block⌋'],
      rho: [tr('t.arrivals-service-time-in-the.17103b', 'Arrivals × service time, in the same unit of time', '到着率 × サービス時間（時間の単位をそろえる）'), 'ρ = λ × Ts'],
      wq: [tr('t.first-then-the-mean-wait-in.43ed8e', 'ρ first, then the mean wait in the queue', '先に ρ、それから平均待ち時間'), 'Wq = ρ ÷ (1 − ρ) × Ts'],
      w: [tr('t.the-wait-in-the-queue-plus.1779e9', 'The wait in the queue plus the service', '待ち時間 + サービス時間'), 'W = Ts ÷ (1 − ρ)']
    };
    const h = H[P.q] || H.tod;
    return { why: h[0], text: h[1] };
  }
  // ---- (2.0.0, group 3, item 27) "IT math": the fields of computing (named by field, not by exam), each with its tools and the
  // calculations in them, the cards of its math and its practice problems; from Tools, from Learn (a tab of its own) and from 📖 of a
  // practice problem of IT
  const IT_FIELDS = () => [
    { id: 'num', t: tr('t.numbers-and-their.a9d7a7', 'Numbers and their representation', '数と表現'), one: tr('t.bases-complements-floating.a26251', 'Bases, complements, floating point and its errors, fixed point, sizes in bytes', '基数、補数、浮動小数点と誤差、固定小数点、バイト数'),
      go: ['numrep.base', 'numrep.compl', 'numrep.ieee', 'numrep.err', 'numrep.abs', 'emb.q', 'emb.ovf', 'prac.size', 'prac.mask'], cards: ['base', 'sci', 'round'], pr: ['bin', 'cmp'] },
    { id: 'logic', t: tr('t.logic-and-sets.ee5254', 'Logic and sets', '論理と集合'), one: tr('t.sets-and-venn-diagrams-truth.5ed5c9', 'Sets and Venn diagrams, truth tables, Karnaugh maps, predicates, gates and flip-flops', '集合とベン図、真理値表、カルノー図、述語、論理回路とフリップフロップ'),
      go: ['sets', 'logic', 'simplify', 'circuit.pred', 'circuit.gates', 'circuit.adder', 'circuit.ff'], cards: [], pr: [] },
    { id: 'lang', t: tr('t.automata-and-formal.fed6e1', 'Automata and formal languages', 'オートマトンと形式言語'), one: tr('t.state-machines-regular.8e561f', 'State machines, regular expressions, grammars, Polish notation and syntax trees', '状態遷移、正規表現、文法、ポーランド記法と構文木'),
      go: ['automata', 'regex', 'machines', 'pda', 'turing', 'syntax.rpn', 'syntax.tree', 'syntax.bnf'], cards: [], pr: [] },
    { id: 'algo', t: tr('t.algorithms-and-data.d28558', 'Algorithms and data structures', 'アルゴリズムとデータ構造'), one: tr('t.sorting-and-searching.9f1f0a', 'Sorting and searching, hashing, trees and heaps, the order O( ), dynamic programming, graphs', '整列と探索、ハッシュ、木とヒープ、計算量 O( )、動的計画法、グラフ'),
      go: ['algo.sort', 'algo.search', 'algo.hash', 'algo.bst', 'algo.heap', 'algo.big', 'algo.knap', 'algo.mst', 'algo.trace', 'graph', 'pert'], cards: [], pr: [] },
    { id: 'prob', t: tr('t.probability-and-statistics.c94658', 'Probability and statistics', '確率と統計'), one: tr('t.counting-bayes-expected.afe62e', 'Counting, Bayes, expected values, Markov chains, tests, correlation, control charts', '場合の数、ベイズ、期待値、マルコフ連鎖、検定、相関、管理図'),
      go: ['prob.bayes', 'prob.exp', 'prob.markov', 'prob.z', 'prob.chi', 'prob.corr', 'prob.xr', 'prob.mc'], cards: ['comb', 'fact', 'stats'], pr: ['prob'] },
    { id: 'la', t: tr('t.linear-algebra-and-numerical.0bb420', 'Linear algebra and numerical methods', '線形代数と数値解析'), one: tr('t.matrices-eigenvalues-vectors.bfb167', 'Matrices, eigenvalues, vectors, equations solved step by step, interpolation and integration', '行列、固有値、ベクトル、方程式の数値解法、補間と数値積分'),
      go: ['linalg.gauss', 'linalg.mat', 'linalg.eig', 'linalg.cos', 'linalg.root', 'linalg.interp', 'linalg.integ', 'gfx.vec'], cards: ['matrix', 'det', 'inverse', 'eigen', 'vec'], pr: [] },
    { id: 'code', t: tr('t.information-theory-and-codes.61223e', 'Information theory and codes', '情報理論と符号'), one: tr('t.information-and-entropy.bfd03d', 'Information and entropy, Huffman, error detection and correction, check digits, text as bytes', '情報量とエントロピー、ハフマン、誤り検出・訂正、チェックディジット、文字コード'),
      go: ['coding.info', 'coding.huff', 'coding.parity', 'coding.ham', 'coding.crc', 'coding.cd', 'pcm', 'prac.text', 'prac.hash'], cards: ['log'], pr: [] },
    { id: 'sys', t: tr('t.queues-reliability-and.7b30c2', 'Queues, reliability and performance', '待ち行列・信頼性・性能'), one: tr('t.m-m-1-and-erlang.96b1a2', 'M/M/1 and Erlang, availability, MTBF, CPU, cache and disk times, RAID, SLAs', 'M/M/1 とアーラン、稼働率、MTBF、CPU・キャッシュ・ディスクの時間、RAID、SLA'),
      go: ['sysperf.mm1', 'sysperf.erl', 'sysperf.rel', 'sysperf.mtbf', 'sysperf.cpu', 'sysperf.cache', 'sysperf.disk', 'sysperf.raid', 'prac.mmc', 'prac.sla'], cards: [], pr: ['avl', 'que'] },
    { id: 'net', t: tr('t.networks.e931cb', 'Networks', 'ネットワーク'), one: tr('t.ipv4-and-ipv6-subnets.05f8a5', 'IPv4 and IPv6 subnets, transfer times and line use, backups', 'IPv4・IPv6 のサブネット、伝送時間と回線利用率、バックアップ'),
      go: ['sysperf.ipv4', 'prac.v4s', 'prac.v4a', 'prac.v4c', 'prac.v6', 'sysperf.xfer', 'sysperf.util', 'prac.backup'], cards: [], pr: ['net'] },
    { id: 'nt', t: tr('t.number-theory-and.34d9a1', 'Number theory and cryptography', '整数論と暗号'), one: tr('t.remainders-euclid-primes.87f7d4', 'Remainders, Euclid, primes, powers mod n, RSA and Diffie–Hellman, hashes', '余り、互除法、素数、べき乗の余り、RSA と DH、ハッシュ'),
      go: ['ntheory.mod', 'ntheory.gcd', 'ntheory.prime', 'ntheory.pow', 'ntheory.rsa', 'ntheory.dh', 'ntheory.hash'], cards: ['mod', 'gcd', 'factors'], pr: [] },
    { id: 'mgmt', t: tr('t.or-management-and-accounting.598cab', 'OR, management and accounting', 'OR・マネジメント・会計'), one: tr('t.linear-programming-games-and.732dd0', 'Linear programming, games and decisions, stock, estimates, EVM, break-even, depreciation, NPV', '線形計画法、ゲームと意思決定、在庫、見積もり、EVM、損益分岐点、減価償却、NPV'),
      go: ['mgmt.lp', 'mgmt.game', 'mgmt.game2', 'mgmt.tree', 'mgmt.eoq', 'mgmt.three', 'mgmt.evm', 'mgmt.fp', 'mgmt.bep', 'mgmt.dep', 'mgmt.npv'], cards: ['loan'], pr: [] },
    { id: 'ml', t: tr('t.ai-and-machine-learning.1743b5', 'AI and machine learning', 'AI・機械学習'), one: tr('t.confusion-matrices-and-roc.dcae80', 'Confusion matrices and ROC, errors of regression, k-means, gradient descent, activations, entropy', '混同行列と ROC、回帰の誤差、k-means、勾配降下法、活性化関数、エントロピー'),
      go: ['ml.conf', 'ml.roc', 'ml.reg', 'ml.km', 'ml.gd', 'ml.perc', 'ml.act', 'ml.imp'], cards: ['exp', 'stats'], pr: [] },
    { id: 'test', t: tr('t.test-design.7b32da', 'Test design', 'テスト設計'), one: tr('t.equivalence-classes-and.660e41', 'Equivalence classes and boundaries, decision tables, pairwise, coverage', '同値分割と境界値、デシジョンテーブル、ペアワイズ、網羅率'),
      go: ['testd.ep', 'testd.dt', 'testd.pw', 'testd.cov'], cards: [], pr: [] },
    { id: 'emb', t: tr('t.embedded-control-and-signals.2b40fd', 'Embedded, control and signals', '組込み・制御・信号'), one: tr('t.a-d-db-baud-rates-and-timers.3ad8bb', 'A/D, dB, baud rates and timers, DFT, filters, sampling, PID', 'A/D、dB、ボーレートとタイマー、DFT、フィルター、標本化、PID'),
      go: ['emb.adc', 'emb.db', 'emb.baud', 'emb.timer', 'emb.dft', 'emb.filt', 'emb.samp', 'emb.pid'], cards: ['log', 'complex'], pr: [] },
    { id: 'gfx', t: tr('t.graphics-and-games.c227ca', 'Graphics and games', 'グラフィックス・ゲーム'), one: tr('t.transforms-vectors-distances.1c4dc5', 'Transforms, vectors, distances, lerp, Bézier curves, quaternions', '座標変換、ベクトル、距離、lerp、ベジェ曲線、クォータニオン'),
      go: ['gfx.xf2', 'gfx.xf3', 'gfx.pl', 'gfx.lerp', 'gfx.bez', 'gfx.quat'], cards: ['vec', 'matrix', 'sin'], pr: [] }
  ];
