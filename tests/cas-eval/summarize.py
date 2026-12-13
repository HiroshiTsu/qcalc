# (2.1.0, spike/cas-eval, PoC-12, B-9) The tables of handoff/poc/cas-eval/README.md from grade.py's verdicts and run-eval.js's times
# and memory: the rates over all the problems (800), by category, by family and by kind; the time from = to the answer; the memory of
# the engines' processes.
# Usage: python3 -I tests/cas-eval/summarize.py grade.json run.json > tables.md
import json, sys, statistics
from collections import Counter, defaultdict

G = json.load(open(sys.argv[1], encoding='utf-8'))
R = json.load(open(sys.argv[2], encoding='utf-8'))
# (未解答率: no answer shown (unanswered) and no expression to type (none); 誤答率: wrong)
ORDER = ['correct', 'approx', 'form', 'incomplete', 'wrong', 'unanswered', 'none', 'unread']
JA = {'correct': '正答', 'approx': '近似だけ', 'form': '形が違う', 'incomplete': '不完全', 'wrong': '誤答', 'unanswered': '未解答',
      'none': '式なし', 'unread': '読めない'}
N = len(G)
pct = lambda a, b: f'{100 * a / b:.1f}%' if b else '—'

def table(key, title):
    groups = defaultdict(Counter)
    for o in G: groups[key(o)][o['verdict']] += 1
    cols = [v for v in ORDER if any(c[v] for c in groups.values())]
    print(f'| {title} | 問題 | ' + ' | '.join(JA[v] for v in cols) + ' | 正答率 | 誤答率 | 未解答率 |')
    print('|---|---:|' + '---:|' * len(cols) + '---:|---:|---:|')
    rates = lambda c, m: f' | {pct(c["correct"], m)} | {pct(c["wrong"], m)} | {pct(c["unanswered"] + c["none"], m)} |'
    for g in sorted(groups, key=lambda g: (-sum(groups[g].values()), g)):
        c = groups[g]; m = sum(c.values())
        print(f'| {g} | {m} | ' + ' | '.join(str(c[v]) if c[v] else '' for v in cols) + rates(c, m))
    c = Counter(o['verdict'] for o in G)
    print(f'| 計 | {N} | ' + ' | '.join(str(c[v]) for v in cols) + rates(c, N))
    print()

c = Counter(o['verdict'] for o in G)
print('| 判定 | 問題 | 800 問に対して |')
print('|---|---:|---:|')
for v in ORDER:
    if c[v]: print(f'| {JA[v]}（{v}） | {c[v]} | {pct(c[v], N)} |')
print()
table(lambda o: o['category'], '分野')
table(lambda o: o['family'], '族')
table(lambda o: f"{o['operation']} / {o['kind']}", '計算 / 答えの種類')

# time: from = to the line or the message (run-eval.js polls every 100 ms)
res = [r for r in R['results'] if r.get('candidate')]
ms = sorted(r['ms'] for r in res if r.get('ms') is not None)
q = lambda p: ms[min(len(ms) - 1, int(p * len(ms)))]
print(f"打った式 {len(res)} 問、全体 {R['seconds']:.0f} 秒（40 問ごとにページを開き直す時間を含む）。")
print()
print('| ＝から答えまで | ミリ秒 |')
print('|---|---:|')
for name, v in [('中央値', statistics.median(ms)), ('90%', q(0.9)), ('99%', q(0.99)), ('最大', ms[-1])]: print(f'| {name} | {v:.0f} |')
print()
by = defaultdict(list)
for r in res:
    o = next(o for o in G if o['id'] == r['id'])
    by[o['operation']].append(r)
print('| 計算 | 問題 | 中央値（ms） | 最大（ms） | 最大のとき | Giac が答えた | エンジンの RSS 最大（kB） | Giac の RSS 最大（kB） |')
print('|---|---:|---:|---:|---|---:|---:|---:|')
for op in sorted(by, key=lambda op: -len(by[op])):
    L = by[op]; m = sorted(r['ms'] for r in L)
    worst = max(L, key=lambda r: r['ms'])
    eng = max((r.get('memKB') or {}).get('engine') or 0 for r in L); gi = max((r.get('memKB') or {}).get('giac') or 0 for r in L)
    print(f"| {op} | {len(L)} | {statistics.median(m):.0f} | {m[-1]:.0f} | {worst['id']} | {sum(1 for r in L if r.get('giac'))} | {eng} | {gi} |")
print()
print(f"プロセスの最大の RSS（VmHWM、実行の終わりに読む）：エンジン {R['peakKB']['engine']} kB、Giac {R['peakKB']['giac']} kB。ページのエラー {len(R['pageErrors'])} 件。")
print()
print('| 問題 | 族 | 判定 | 打った式 | QCalc の表示 |')
print('|---|---|---|---|---|')
for o in G:
    if o['verdict'] != 'correct':
        cell = lambda t: str(t or '').replace('|', '\\|')
        typed = '`' + cell(o['candidate']) + '`' if o['candidate'] else '（なし）'
        print(f"| {o['id']} | {o['family']} | {JA[o['verdict']]} | {typed} | {cell(o['shown'])[:160]} |")
