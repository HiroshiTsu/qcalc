# The short description (at most 80 characters, counted as Play Console counts: one per character) and the first three lines of the
# full description, in the 10 languages of the listing (store/growth-2612, 12-16). Run: python3 store/growth-2612/listing/texts.py
# It counts, checks the words that must not be used (free, No.1, best, …, in each language) and that the search words are in, and writes
# listing-texts.md. Every claim is of 2.1.1: exact fractions, √ and π; decimals up to 1,000 digits, 200,000 with QCalc Pro (12-16, ChatGPT's
# point: the number is said with Pro); QCalc Pro is a one-time purchase; numbered answers (#4 + 10%);
# units and currencies (rates need the network); equations, calculus, statistics; 2D graphs, and 3D graphs in QCalc Pro; offline.
import re, sys, pathlib
T = {
 'ja': ('分数・√・π のまま正確な関数電卓。高精度の計算、単位換算、グラフ、表のように使える履歴。',
  ['QCalc は、分数・√・π のまま正確に答える関数電卓です。小数は 1,000 桁まで、QCalc Pro では最大 20 万桁まで高精度に計算できます。',
   '答えには番号が付き、#4 + 10% のように前の答えを式の中でそのまま使えます。履歴を表計算のように使えます。',
   '単位・通貨の換算、方程式・微積分・統計、2D と 3D のグラフ（3D は QCalc Pro。買い切り）まで。計算はネットなしでできます。'],
  ['関数電卓', '分数', '単位換算', 'グラフ', '高精度']),
 'en': ('Scientific calculator: exact fractions, √ and π, high precision, units, graphs',
  ['QCalc is a scientific calculator that keeps fractions, √ and π exact. In high precision, decimals go to 1,000 digits, and to 200,000 with QCalc Pro.',
   'Every answer gets a number, so #4 + 10% reuses an earlier answer: the history works like a table.',
   'Convert units and currencies, solve equations, do calculus and statistics, and draw 2D and 3D graphs (3D: QCalc Pro, a one-time purchase). Calculations work offline.'],
  ['scientific calculator', 'fractions', 'units', 'graphs', 'high precision']),
 'de': ('Wissenschaftlicher Taschenrechner: exakte Brüche, √ und π, Einheiten, Graphen',
  ['QCalc ist ein wissenschaftlicher Taschenrechner, der Brüche, √ und π exakt lässt. Als Dezimalzahl rechnet er mit hoher Genauigkeit bis 1.000 Stellen, mit QCalc Pro bis 200.000.',
   'Jedes Ergebnis bekommt eine Nummer, sodass #4 + 10% ein früheres Ergebnis wiederverwendet: Der Verlauf funktioniert wie eine Tabelle.',
   'Einheiten und Währungen umrechnen, Gleichungen lösen, Analysis und Statistik, 2D- und 3D-Graphen (3D: QCalc Pro, einmaliger Kauf). Rechnen geht ohne Internet.'],
  ['Taschenrechner', 'Brüche', 'Einheiten', 'Graphen', 'Genauigkeit']),
 'es': ('Calculadora científica: fracciones exactas, √ y π, unidades, gráficas, precisión',
  ['QCalc es una calculadora científica que mantiene exactas las fracciones, √ y π. Si prefieres decimales, calcula con alta precisión hasta 1.000 dígitos, y hasta 200.000 con QCalc Pro.',
   'Cada resultado recibe un número, así que #4 + 10% reutiliza un resultado anterior: el historial funciona como una tabla.',
   'Conversión de unidades y monedas, ecuaciones, cálculo y estadística, y gráficas 2D y 3D (3D: QCalc Pro, pago único). Los cálculos funcionan sin internet.'],
  ['Calculadora científica', 'fracciones', 'unidades', 'gráficas', 'precisión']),
 'fr': ('Calculatrice scientifique : fractions exactes, √ et π, unités, graphiques',
  ['QCalc est une calculatrice scientifique qui garde les fractions, √ et π exacts. En décimal, elle calcule en haute précision jusqu’à 1 000 chiffres, et 200 000 avec QCalc Pro.',
   'Chaque résultat reçoit un numéro : #4 + 10% réutilise un résultat précédent, et l’historique fonctionne comme un tableau.',
   'Conversion d’unités et de devises, équations, analyse et statistiques, graphiques 2D et 3D (3D : QCalc Pro, achat unique). Les calculs marchent hors ligne.'],
  ['Calculatrice scientifique', 'fractions', 'unités', 'graphiques', 'précision']),
 'id': ('Kalkulator ilmiah: pecahan eksak, √, π, presisi tinggi, konversi satuan, grafik',
  ['QCalc adalah kalkulator ilmiah yang menjaga pecahan, √, dan π tetap eksak. Jika ingin desimal, QCalc menghitung dengan presisi tinggi hingga 1.000 digit, dan 200.000 digit dengan QCalc Pro.',
   'Setiap hasil mendapat nomor, sehingga #4 + 10% memakai lagi hasil sebelumnya: riwayatnya bekerja seperti tabel.',
   'Konversi satuan dan mata uang, persamaan, kalkulus dan statistik, serta grafik 2D dan 3D (3D: QCalc Pro, sekali beli). Perhitungan bisa tanpa internet.'],
  ['Kalkulator ilmiah', 'pecahan', 'konversi satuan', 'grafik', 'presisi tinggi']),
 'it': ('Calcolatrice scientifica: frazioni esatte, √, π, alta precisione, unità, grafici',
  ['QCalc è una calcolatrice scientifica che mantiene esatti frazioni, √ e π. Se vuoi i decimali, calcola ad alta precisione fino a 1.000 cifre, e fino a 200.000 con QCalc Pro.',
   'Ogni risultato riceve un numero, così #4 + 10% riusa un risultato precedente: la cronologia funziona come una tabella.',
   'Conversione di unità e valute, equazioni, analisi e statistica, grafici 2D e 3D (3D: QCalc Pro, acquisto unico). I calcoli funzionano senza internet.'],
  ['Calcolatrice scientifica', 'frazioni', 'unità', 'grafici', 'alta precisione']),
 'ko': ('분수·√·π를 그대로 정확하게 계산하는 공학용 계산기. 고정밀 계산, 단위 변환, 그래프, 표처럼 쓰는 기록.',
  ['QCalc는 분수·√·π를 그대로 정확하게 답하는 공학용 계산기입니다. 소수로 보고 싶을 때는 1,000자리까지, QCalc Pro에서는 최대 20만 자리까지 고정밀로 계산합니다.',
   '답마다 번호가 붙어 #4 + 10%처럼 이전 답을 식 안에서 그대로 쓸 수 있습니다. 기록을 표처럼 쓸 수 있습니다.',
   '단위·통화 환산, 방정식·미적분·통계, 2D와 3D 그래프(3D는 QCalc Pro, 한 번 구매)까지. 계산은 인터넷 없이 할 수 있습니다.'],
  ['공학용 계산기', '분수', '단위 변환', '그래프', '고정밀']),
 'pt-BR': ('Calculadora científica: frações exatas, √ e π, alta precisão, unidades, gráficos',
  ['O QCalc é uma calculadora científica que mantém frações, √ e π exatos. Quando você quer decimais, ele calcula com alta precisão até 1.000 dígitos, e até 200.000 com o QCalc Pro.',
   'Cada resultado recebe um número, então #4 + 10% reutiliza um resultado anterior: o histórico funciona como uma tabela.',
   'Conversão de unidades e moedas, equações, cálculo e estatística, e gráficos 2D e 3D (3D: QCalc Pro, compra única). Os cálculos funcionam sem internet.'],
  ['Calculadora científica', 'frações', 'unidades', 'gráficos', 'alta precisão']),
 'zh-TW': ('分數、√ 與 π 都保持精確的工程計算機。高精度計算、單位換算、繪圖，歷史紀錄像表格一樣用。',
  ['QCalc 是一款讓分數、√ 與 π 保持精確的工程計算機。需要小數時，可高精度計算到 1,000 位，QCalc Pro 最多可到 20 萬位。',
   '每個答案都有編號，可以用 #4 + 10% 這樣的寫法直接使用先前的答案，歷史紀錄就像表格一樣。',
   '單位與貨幣換算、方程式、微積分與統計、2D 與 3D 圖形（3D 為 QCalc Pro，一次購買）。計算不需要網路。'],
  ['工程計算機', '分數', '單位換算', '圖形', '高精度']),
}
BANNED = r'free|gratis|gratuit|kostenlos|grátis|無料|免費|무료|no\.? ?1|#1 |best|mejor|meilleur|beste|migliore|melhor|最高|最佳|최고|terbaik|download now|今すぐ'
out = ['# 短い説明と、説明の最初の 3 行（10 言語の案、store/growth-2612、12-16）', '',
       'Play Console の数え方（1 文字 1 つ）で数えた。使わない言葉（無料・Free・No.1・最高・Best など、各言語）は入っていないことを確かめた。',
       '検索される言葉は、言語ごとの欄に書いたものを自然な文の中に入れた。主張はすべて 2.1.1 にあるもの（通貨のレートの更新にはネットが要るので、「計算は」ネットなしと書いた）。', '']
bad = 0
for lang, (short, lines, words) in T.items():
    n = len(short); hit = [w for w in words if w.lower() in (short + ' '.join(lines)).lower()]
    ban = re.findall(BANNED, (short + ' '.join(lines)).lower())
    ok = n <= 80 and not ban and len(hit) == len(words)
    bad += 0 if ok else 1
    out += [f'## {lang}', '', f'短い説明（{n} / 80）：{short}', '', '説明の最初の 3 行：', ''] + [f'{i + 1}. {l}' for i, l in enumerate(lines)] + ['',
            f'検索の言葉：{"、".join(words)}（入っている：{len(hit)} / {len(words)}）。使わない言葉：{"なし" if not ban else ban}。' + ('' if ok else ' **要確認**'), '']
    print(f'{lang:6} short {n:3}/80  words {len(hit)}/{len(words)}  banned {ban or "-"}  {"OK" if ok else "CHECK"}')
pathlib.Path(__file__).with_name('listing-texts.md').write_text('\n'.join(out), encoding='utf-8')
sys.exit(1 if bad else 0)
