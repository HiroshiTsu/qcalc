# PERT by its definition with exact fractions, the dates by datetime: python3 pert.py SEED N out.json | check
import random, json, sys
from fractions import Fraction as Q
from datetime import date, timedelta
def solve(tasks):   # [(name, dur Q, preds)]
    n = len(tasks); ix = {t[0]: i for i, t in enumerate(tasks)}; pre = [sorted({ix[p] for p in t[2]}) for t in tasks]; suc = [[j for j in range(n) if i in pre[j]] for i in range(n)]
    ES = [None]*n
    def es(i):
        if ES[i] is None: ES[i] = max([es(p) + tasks[p][1] for p in pre[i]], default=Q(0))
        return ES[i]
    EF = [es(i) + tasks[i][1] for i in range(n)]; end = max(EF); LF = [None]*n
    def lf(i):
        if LF[i] is None: LF[i] = min([lf(s) - tasks[s][1] for s in suc[i]], default=end)
        return LF[i]
    LS = [lf(i) - tasks[i][1] for i in range(n)]; TF = [LS[i] - ES[i] for i in range(n)]; FF = [min([ES[s] for s in suc[i]], default=end) - EF[i] for i in range(n)]
    # every path of the network whose length is the whole project
    paths = set()
    def walk(i, acc, d):
        acc = acc + [i]; d += tasks[i][1]
        if not suc[i]:
            if d == end: paths.add(tuple(acc))
        for s in suc[i]:
            if TF[s] == 0: walk(s, acc, d)
    for i in range(n):
        if not pre[i] and TF[i] == 0 : walk(i, [], Q(0))
    return dict(ES=ES, EF=EF, LS=LS, LF=[lf(i) for i in range(n)], TF=TF, FF=FF, end=end, paths=paths)
def days(start, wk, hol, k):
    d = date.fromisoformat(start); c = -1
    while True:
        if (d.weekday() + 1) % 7 in wk and d.isoformat() not in hol: c += 1
        if c == k: return d.isoformat()
        d += timedelta(1)
if __name__ == '__main__':
    if sys.argv[1] == 'gen':
        R = random.Random(int(sys.argv[2])); out = []
        for _ in range(int(sys.argv[3])):
            n = R.randint(1, 14); L = []; T = []; kind = R.choice(['whole','whole','three','three','dec','mix'])
            order = list(range(n)); names = ['T%d' % i if R.random() < .8 else '作業%d' % i for i in range(n)]
            for i in order:
                k = kind if kind != 'mix' else R.choice(['whole','three','dec'])
                if k == 'whole': d = Q(R.randint(0, 9)); t = str(d)
                elif k == 'dec': d = Q(R.randint(0, 60), 10); t = str(float(d))
                else: a = R.randint(0, 5); m = a + R.randint(0, 4); b = m + R.randint(0, 6); d = Q(a + 4*m + b, 6); t = '%d/%d/%d' % (a, m, b)
                p = [names[j] for j in range(i) if R.random() < min(1, 2 / max(1, i))]
                T.append((names[i], d, p)); L.append(' '.join([names[i], t] + ([','.join(p)] if p and R.random() < .5 else p)))
            R.shuffle(L) if R.random() < .3 else None
            by = {l.split()[0]: l for l in L}; T2 = [next(t for t in T if t[0] == l.split()[0]) for l in L]
            wk = R.choice([[1,2,3,4,5],[1,2,3,4,5,6],[0,1,2,3,4,5,6],[1,3]]); st = (date(2026, 1, 1) + timedelta(R.randint(0, 500))).isoformat(); hol = [(date.fromisoformat(st) + timedelta(R.randint(0, 40))).isoformat() for _ in range(R.randint(0, 4))]
            out.append({'pert': '\n'.join(L), 'start': st, 'days': wk, 'hol': hol, 'T': [[a, str(b), c] for a, b, c in T2]})
        json.dump(out, open(sys.argv[4], 'w'), ensure_ascii=False)
    else:
        q = json.load(open(sys.argv[2])); a = json.load(open(sys.argv[3])); bad = {}; ex = {}
        for x, y in zip(q, a):
            w = solve([(n, Q(d), p) for n, d, p in x['T']])
            def note(k, s): bad[k] = bad.get(k, 0) + 1; ex.setdefault(k, (x['pert'].replace('\n', ' | '), s))
            if 'throw' in y: note('throw', y['throw']); continue
            for k in ['ES','EF','LS','LF','TF','FF']:
                if any(abs(float(u) - v) > 1.01e-6 for u, v in zip(w[k], y[k])): note(k, (list(map(float, w[k])), y[k]))
                elif any(abs(float(u) - v) > .51e-6 for u, v in zip(w[k], y[k])): note(k + ' last digit', '')
            if abs(float(w['end']) - y['end']) > .51e-6: note('end digit', (str(w['end']), y['end']))
            if [t == 0 for t in w['TF']] != y['crit']: note('critical', ([str(t) for t in w['TF']], y['TF']))
            if not y['cut'] and sorted(map(list, w['paths'])) != sorted(y['paths']): note('paths', (sorted(w['paths']), y['paths']))
            import math
            wd = [days(x['start'], x['days'], x['hol'], 0), days(x['start'], x['days'], x['hol'], max(0, math.ceil(w['end']) - 1))]
            if wd != y['wd']: note('date', (str(w['end']), y['end'], wd, y['wd']))
        print(len(q), 'projects', bad); [print('  ', k, v) for k, v in ex.items()]
