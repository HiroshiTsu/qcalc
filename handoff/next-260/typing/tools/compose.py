import json,base64,html,subprocess
from after import R
C=[l.split('|') for l in open('/tmp/ty/cases.js').read().split('`')[1].strip().split('\n')]; name={int(c[0]):c[2] for c in C}
P={1:("単位の札","数を打つと、欄の上に「単位…」が出る。一度使った単位と「→ cm」が次から前に並ぶ",[("now","今：⌨ に切り替え、ft と in をつづりで打つ"),("a","案：数の後に「単位…」"),("b","案：組から選ぶ（数のキーの所に開く）"),("c","案：次は 1 回で「→ cm」")]),
2:("べき乗の札","xʸ を押すと ² ³ が出る。1 回で入り、枠の外へ出る ▶ が要らない",[("now","今：▶ で √ の外まで出て 19 になる"),("a","案：xʸ の後に ² を押す"),("b","案：続けて打てば 5")]),
3:("関数の札","「関数」のページに、今は記号のページの奥にある log₂・nCr・mod・gcd・round などの列を足す",[("now","今：記号 → 分野の一覧 → 場合の数 → ₙCᵣ"),("a","案：「関数」を開くだけで見える"),("b","案：10 nCr 3 の順で打てる")]),
4:("式に合わせた札","x を打つと x²・y・＝・≤、式ができると「＝ 0 を解く」「グラフ」。{ } の後は ∪ ∩ も",[("now","今：「関数」の solve から欄の画面を開く"),("a","案：x を打った時"),("b","案：式ができた時")]),
5:("万・億・割の札","大きな数の 0 を数えなくてよい。割引は「3 割」とそのまま。英語などでは thousand・million にする",[("now","今：0 を 8 個打つ"),("a","案：5 の後に「億」"),("b","案：5億×3% と打てた（答えは本物）")]),
6:("「％で」の札","割り算の答えの下に、% で見た値を出す。× 100 を打たなくてよい",[("now","今：× 100 を打ち足す"),("a","案：答えの後に 1 回")]),
7:("数に触れて打ち直す","式の中の数に触れると、その数を丸ごと選ぶ。続けて打てば入れ替わる",[("now","今：◀ を 7 回押して、⌫、9"),("a","案：1234 に触れて、1934 と打つ")]),
8:("キーボードの時の青い ＝","スマホのキーボードを出している間も、計算する ＝ を見える所に置く",[("now","今：列の = を押すと、方程式の = が入るだけ"),("a","案：帯の左に「＝ 計算」")])}
b64=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
out=[]
for k,(t,d,sh) in P.items():
    r=R[k]; a=sum(x[0] for x in r.values()); b=sum(x[1] for x in r.values())
    fig=''.join(f'<figure class="{"now" if s=="now" else "new"}"><figcaption>{html.escape(c)}</figcaption><img src="{b64(f"shots/{k}-{s}.png")}"></figure>' for s,c in sh)
    row=''.join(f'<tr><td>{html.escape(name[i])}</td><td>{x[0]}</td><td class="n">{x[1]}</td></tr>' for i,x in r.items())
    sumt=f'{len(r)} 個の合計 {a} 手 → {b} 手' if a!=b else '手数は同じ。迷いが減る'
    page=f'''<meta charset=utf-8><style>body{{margin:0;padding:28px;background:#fff;font-family:"Noto Sans CJK JP","Noto Sans JP",sans-serif;color:#111827;display:inline-block}}h1{{font-size:30px;margin:0 0 6px}}p{{font-size:19px;margin:0 0 18px;max-width:1500px}}.w{{display:flex;gap:22px;align-items:flex-start}}figure{{margin:0;width:360px}}img{{width:360px;border:2px solid #cbd5e1;border-radius:14px;display:block}}.new img{{border-color:#2563eb}}figcaption{{font-size:17px;font-weight:600;min-height:52px;display:flex;align-items:flex-end;margin-bottom:8px}}.new figcaption{{color:#1d4ed8}}table{{border-collapse:collapse;font-size:17px;width:390px}}td,th{{padding:8px 6px;border-bottom:1px solid #e5e7eb;text-align:right}}td:first-child,th:first-child{{text-align:left}}.n{{color:#1d4ed8;font-weight:700}}.s{{font-size:20px;font-weight:700;margin:14px 0 0}}small{{display:block;margin-top:10px;color:#4b5563;font-size:14px}}</style><h1>案 {k}　{t}</h1><p>{html.escape(d)}</p><div class=w>{fig}<div><table><tr><th>打つ物</th><th>今</th><th>案</th></tr>{row}</table><div class=s>{sumt}</div><small>今：実際に画面を押して数えた手数。<br>案：絵のとおりに押した時の手数（見込み）。</small></div></div>'''
    open(f'page{k}.html','w').write(page); out.append(k)
json.dump({k:{'t':P[k][0],'d':P[k][1]} for k in P},open('props.json','w'),ensure_ascii=False)
