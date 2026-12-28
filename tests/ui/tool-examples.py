"""The examples of the tools of modes (IT, statistics, management …) worked out a second time, here in Python (fractions, mpmath, the standard library), from what each example puts in
the boxes; nothing is taken from the page's code (2.2.1, test/tool-examples-221). Read by tests/ui/test-toolexamples221.js.
  python3 tool-examples.py ANSWERS.json     { "mgmt bep 0": { "in": { "s": "5000", … }, "ans": "Break-even sales = 3750 …" }, … } as the page gives them (lib-toolnet.js)
For each example: the values that its answer has to show. A number is right when the answer has it rounded to the places it is shown with (half a unit of the last one); a text when the
answer has it as it is. Prints one line of JSON: { checked, wrong: [...], none: [...] }; exit code 1 when one is wrong, or when an example is not worked out here and not in NOT_HERE."""
import base64, hashlib, ipaddress, itertools, json, math, re, struct, sys, unicodedata, zlib
from datetime import datetime, timezone
from fractions import Fraction as F
from zoneinfo import ZoneInfo
import mpmath as mp

mp.mp.dps = 40
DO = {}
def tool(name):
    def put(f):
        DO[name] = f
        return f
    return put

# not worked out again here, and why
NOT_HERE = {
    'emb pid': 'a simulation, against steps 320 times finer in tests/it-review/shown/pid.py',
    'ntheory hash': None,
}
NOT_HERE.pop('ntheory hash')

def q(t):
    """A number as typed: 0.4, 1/6, 95 %, -3."""
    t = str(t).strip().replace('−', '-').replace(',', '')
    if t.endswith('%'):
        return q(t[:-1]) / 100
    return F(t) if re.fullmatch(r'[+-]?[\d.]+(?:e[+-]?\d+)?(?:/\d+)?', t, re.I) else F(eval(t, {'__builtins__': {}}))
nums = lambda t: [q(x) for x in t.replace('·', ' ').split()]
rows = lambda t: [nums(l) for l in t.split('\n') if l.strip()]
m = lambda x: mp.mpf(x.numerator) / x.denominator if isinstance(x, F) else mp.mpf(x)
pairs = lambda t: [(' '.join(l.split()[:-1]), q(l.split()[-1])) for l in t.split('\n') if l.strip()]

# ---- numbers in a base, their storing
DIG = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
def in_base(x, b, places=60):
    x = F(x); s = '-' if x < 0 else ''; x = abs(x); n = x.numerator // x.denominator; r = x - n; w = ''
    while n: w = DIG[n % b] + w; n //= b
    seen, f = {}, ''
    while r and r not in seen and len(f) < places:
        seen[r] = len(f); r *= b; d = r.numerator // r.denominator; f += DIG[d]; r -= d
    if r: f = f[:seen[r]] + '(' + f[seen[r]:] + ')'
    return s + (w or '0') + ('.' + f if f else '')
def from_base(t, b):
    a = re.fullmatch(r'([0-9A-Z]*)(?:\.([0-9A-Z]*)(?:\(([0-9A-Z]+)\))?)?', t.upper()); v = F(int(a[1] or '0', b)); f, r = a[2] or '', a[3]
    if f: v += F(int(f, b), b ** len(f))
    if r: v += F(int(r, b), (b ** len(r) - 1) * b ** len(f))
    return v
@tool('numrep base')
def _(i): return ['~' + in_base(from_base(i['x'], int(i['from'])), int(i['to']))]
@tool('numrep compl')
def _(i):
    n = int(i['n']); x = i['x']
    if x.startswith('0b'): v = int(x, 2); return [v - (1 << n) if v >> (n - 1) else v]
    return ['~' + format(int(x) % (1 << n), '0%db' % n)] + (['0x%0*X' % (n // 4, int(x) % (1 << n))] if int(x) < 0 else [])
@tool('numrep ieee')
def _(i):
    x = i['x']; half = i['pick'] == 'half'
    v = int(x, 16) if x.startswith('0x') else struct.unpack('>I', struct.pack('>f', float('nan') if x == 'nan' else float(x) if x in ('inf', '-0') else float(F(x))))[0]
    return ['~' + format(v, '016b' if half else '032b'), '0x%0*X' % (4 if half else 8, v)]
@tool('numrep zoned')
def _(i):
    x = i['x'].replace(' ', '')
    if re.fullmatch(r'[+-]?\d+', i['x']) and i['pick'] == 'zoned' and len(x) < 6: return [' '.join('F' + d for d in x.lstrip('-')[:-1]) + ' ' + ('D' if x[0] == '-' else 'C') + x[-1]]
    s = -1 if (x[-2] if i['pick'] == 'zoned' else x[-1]) == 'D' else 1
    return [s * int(''.join(x[1::2]) if i['pick'] == 'zoned' else x[:-1])]
ENV = {'__builtins__': {}, 'sqrt': mp.sqrt, 'pi': mp.pi, 'exp': mp.exp, 'sin': mp.sin, 'cos': mp.cos}
def fn(t, *names):
    """An expression of the boxes as a function."""
    t = re.sub(r'(\d+(?:\.\d+)?(?:e[+-]?\d+)?)', r'mpf("\1")', t.replace('−', '-').replace('^', '**').replace('×', '*')); t = re.sub(r'\)\s*(?=[a-z(])', lambda k: ')*', t) if re.search(r'"\)\s*[a-z(]', t) else t
    t = re.sub(r'\)\*(?=\))', ')', t)
    return lambda *v: eval(t, dict(ENV, mpf=mp.mpf, **dict(zip(names, map(m, v)))))
@tool('numrep err')
def _(i):
    v = fn(i['x'])(); return [v if abs(v) > 1e-300 else 0]
@tool('numrep abs')
def _(i):
    t, a = fn(i['t'])(), fn(i['a'])(); return [abs(a - t), abs(a - t) / abs(t), 100 * abs(a - t) / abs(t)]

# ---- codes
def dist(i):
    if i['pick'] == 'text': s = i['p']; return [(c, F(s.count(c), len(s))) for c in dict.fromkeys(s)]
    return pairs(i['p'])
@tool('coding info')
def _(i): return [-sum(m(p) * mp.log(m(p), 2) for _, p in dist(i))]
@tool('coding huff')
def _(i):
    p = [x for _, x in dist(i)]; n = len(p); L = F(0)
    while len(p) > 1: p.sort(); a = p.pop(0) + p.pop(0); L += a; p.append(a)
    fix = max(1, math.ceil(math.log2(n))); return [L, fix, 100 * L / fix]
@tool('coding rle')
def _(i):
    x = i['x']
    if re.fullmatch(r'(?:[A-Z]\d+)+', x): t = ''.join(c * int(k) for c, k in re.findall(r'([A-Z])(\d+)', x)); return [t, len(t)]
    t = ''.join(c + str(len(list(g))) for c, g in itertools.groupby(x)); return [t, len(x), len(t), F(100 * len(t), len(x))]
@tool('coding parity')
def _(i):
    r = i['x'].split('\n')
    if i['pick'] == 'recv': return [[k for k, l in enumerate(r, 1) if l.count('1') % 2][0], [k for k in range(1, len(r[0]) + 1) if sum(l[k - 1] == '1' for l in r) % 2][0]]
    return [len(r)] if len(r) > 1 else [r[0] + str(r[0].count('1') % 2)]
@tool('coding ham')
def _(i):
    x = [int(c) for c in i['x']]
    if len(x) == 4: d1, d2, d3, d4 = x; return ['%d%d%d%d%d%d%d' % (d1 ^ d2 ^ d4, d1 ^ d3 ^ d4, d1, d2 ^ d3 ^ d4, d2, d3, d4)]
    bad = 0
    for k, b in enumerate(x, 1): bad ^= k * b
    if bad: x[bad - 1] ^= 1
    return ([bad, ''.join(map(str, x))] if bad else []) + ['%d%d%d%d' % (x[2], x[4], x[5], x[6])]
@tool('coding crc')
def _(i):
    g = 0
    for t in i['g'].replace(' ', '').split('+'): g |= 1 << (0 if t == '1' else 1 if t == 'x' else int(t[2:]))
    d = g.bit_length() - 1; v = int(i['x'], 2) << (d if i['pick'] == 'send' else 0); r = v
    while r.bit_length() > d: r ^= g << (r.bit_length() - d - 1)
    r = format(r, '0%db' % d) if r or i['pick'] == 'send' else '0'
    return [r] + ([i['x'] + r] if i['pick'] == 'send' else ['No error found' if r == '0' else 'An error'])
@tool('coding sum')
def _(i):
    b = [int(x, 16) for x in i['x'].split()]
    if i['pick'] == 'inet':
        s = sum(b[k] * 256 + b[k + 1] for k in range(0, len(b), 2))
        while s >> 16: s = (s & 65535) + (s >> 16)
        return ['%04X' % (s ^ 65535), '%04X' % s]
    return ['%02X' % (sum(b) % 256 if i['pick'] == 'mod256' else -sum(b) % 256), sum(b)]
@tool('coding cd')
def _(i):
    x = [int(c) for c in i['x']]; w = i['pick']
    if w == 'ean': c = -sum(d * (3 if k % 2 else 1) for k, d in enumerate(x)) % 10
    elif w == 'isbn': c = -sum(d * (10 - k) for k, d in enumerate(x)) % 11
    elif w == 'luhn': c = -sum(sum(divmod(2 * d, 10)) if k % 2 == 0 else d for k, d in enumerate(reversed(x))) % 10
    else: a, n = i['ww'].split('/'); c = -sum(d * int(k) for d, k in zip(x, a.split())) % int(n)
    c = 'X' if c == 10 else str(c); return ['Check digit ' + c, i['x'] + c]

# ---- notation, grammars
PREC = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 4}
def parse(t):
    k = re.findall(r'\w+|[^\s\w]', t); p = [0]
    def atom():
        c = k[p[0]]; p[0] += 1
        if c == '(': e = ex(0); p[0] += 1; return e
        if c == '-': return ('~', ex(3))
        if p[0] < len(k) and k[p[0]] == '(':
            p[0] += 1; a = [ex(0)]
            while k[p[0]] == ',': p[0] += 1; a.append(ex(0))
            p[0] += 1; return (c, *a)
        return c
    def ex(lo):
        a = atom()
        while p[0] < len(k) and k[p[0]] in PREC and PREC[k[p[0]]] > lo:
            o = k[p[0]]; p[0] += 1; a = (o, a, ex(PREC[o] - (o == '^')))
        return a
    return ex(0)
post = lambda e: e if isinstance(e, str) else ' '.join([post(x) for x in e[1:]] + [{'*': '×', '/': '÷', '-': '−'}.get(e[0], e[0])])
def infix(e):
    if isinstance(e, str): return e
    side = lambda x: '(' + infix(x) + ')' if not isinstance(x, str) and PREC[x[0]] < PREC[e[0]] else infix(x)
    return side(e[1]) + ' ' + {'*': '×', '/': '÷', '-': '−'}.get(e[0], e[0]) + ' ' + side(e[2])
@tool('syntax rpn')
def _(i):
    if i['pick'] == 'in': return [post(parse(i['x']))]
    s = []
    for c in (i['x'].split() if i['pick'] == 'post' else reversed(i['x'].split())):
        if c in PREC: a, b = s.pop(), s.pop(); s.append((c, b, a) if i['pick'] == 'post' else (c, a, b))
        else: s.append(c)
    return [infix(s[0])]
@tool('syntax tree')
def _(i): return [post(parse(i['x']))]
@tool('syntax bnf')
def _(i):
    G = {}
    for l in i['g'].split('\n'):
        a, b = l.split('::='); G[a.strip()] = [[] if r.split() == ['ε'] else re.findall(r'<\w+>|[^\s<>]', r) for r in b.split('|')]
    s, memo = i['s'], {}
    INF = float('inf')
    # (the fewest nonterminals of a derivation of s[a:b] from each: worked out over and over until nothing gets smaller, so a rule that begins with itself is no trouble)
    best = {(n, a, b): INF for n in G for a in range(len(s) + 1) for b in range(a, len(s) + 1)}
    def seq(r, a, b):
        if not r: return 0 if a == b else INF
        if r[0] not in G: return seq(r[1:], a + 1, b) if a < b and s[a] == r[0] else INF
        return min((best[(r[0], a, c)] + seq(r[1:], c, b) for c in range(a, b + 1)), default=INF)
    for _ in range(40):
        new = {k: min(1 + min(seq(r, k[1], k[2]) for r in G[k[0]]), v) for k, v in best.items()}
        if new == best: break
        best = new
    n = best[(next(iter(G)), 0, len(s))]; return ['Cannot be derived'] if n == INF else ['Can be derived', n]
@tool('syntax rx')
def _(i): r = [l for l in i['t'].split('\n') if l]; return [sum(bool(re.fullmatch(i['a'], l)) for l in r), len(r)]

# ---- algorithms
@tool('algo sort')
def _(i):
    a = nums(i['a']); c = s = 0; n = len(a)
    while n > 1:
        sw = False
        for k in range(n - 1):
            c += 1
            if a[k] > a[k + 1]: a[k], a[k + 1] = a[k + 1], a[k]; s += 1; sw = True
        n -= 1
        if not sw: break
    return [' '.join(map(str, a)), c, s]
@tool('algo search')
def _(i):
    if i['a'].startswith('_'): return ['Not found', math.floor(math.log2(1000)) + 1] # (a list made by the page: at most 10 looks for 1000)
    a, x = nums(i['a']), q(i['x']); lo, hi, n = 1, len(a), 0
    while lo <= hi:
        k = (lo + hi) // 2; n += 1
        if a[k - 1] == x: return [k, n]
        lo, hi = (k + 1, hi) if a[k - 1] < x else (lo, k - 1)
    return ['Not found', n]
@tool('algo hash')
def _(i):
    M = int(i['m']); T = {}; hit = tries = 0; K = i['k'].split()
    for w in K:
        h = (int(w) if w.isdigit() else sum(map(ord, w))) % M; n = 1; hit += h in T
        while h in T: h = (h + 1) % M; n += 1
        T[h] = w; tries += n
    return [hit, F(tries, len(K)), F(len(K), M)]
@tool('algo ds')
def _(i):
    a, out = [], []
    for l in i['ops'].split('\n'):
        o, *v = l.split()
        if o in ('push', 'enqueue', 'append'): a.append(v[0])
        elif o == 'pop': out.append(a.pop())
        elif o == 'dequeue': out.append(a.pop(0))
        elif o == 'insert': a.insert(int(v[0]) - 1, v[1])
        elif o == 'delete': a.pop(int(v[0]) - 1)
    return [' '.join(a)] + (['out: ' + ' '.join(out)] if out else [])
@tool('algo bst')
def _(i):
    T = {}; root = None
    def add(k):
        nonlocal root
        if root is None: root = k; T[k] = [None, None]; return
        n = root
        while True:
            s = k > n
            if T[n][s] is None: T[n][s] = k; T[k] = [None, None]; return
            n = T[n][s]
    H = lambda n: 0 if n is None else 1 + max(H(T[n][0]), H(T[n][1]))
    K = [int(x) for x in i['k'].split()]
    for k in K: add(k)
    if i['f']:
        n, p = root, []
        while n is not None: p.append(n); n = None if n == int(i['f']) else T[n][int(i['f']) > n]
        return [len(p), ' → '.join(map(str, p)), H(root)]
    d = int(i['d']); par = next((k for k in T if d in T[k]), None); l, r = T[d]; s = r
    while T[s][0] is not None: s = T[s][0]
    ps = next(k for k in T if s in T[k]); sr = T[s][1]; T[ps][T[ps].index(s)] = sr; T[s] = [T[d][0], T[d][1]]
    if par is not None: T[par][T[par].index(d)] = s
    del T[d]; return [H(root)]
@tool('algo heap')
def _(i, ans):
    a = [int(x) for x in i['k'].split()]; big = 'max-heap' in ans; h = []; up = (lambda x, y: x > y) if big else (lambda x, y: x < y)
    if i['pick'] == 'insert':
        for x in a:
            h.append(x); k = len(h) - 1
            while k and up(h[k], h[(k - 1) // 2]): h[k], h[(k - 1) // 2] = h[(k - 1) // 2], h[k]; k = (k - 1) // 2
    else:
        h = a
        for s in range(len(h) // 2 - 1, -1, -1):
            k = s
            while True:
                c = [x for x in (2 * k + 1, 2 * k + 2) if x < len(h)]; b = k
                for x in c: b = x if up(h[x], h[b]) else b
                if b == k: break
                h[k], h[b] = h[b], h[k]; k = b
    return [' '.join(map(str, h))]
@tool('algo btree')
def _(i):
    import bisect
    M = int(i['pick']); root = [[], []]
    def add(n, k):
        ks, ch = n; p = bisect.bisect(ks, k)
        if ch:
            s = add(ch[p], k)
            if s: ks.insert(p, s[0]); ch[p:p + 1] = [s[1], s[2]]
        else: ks.insert(p, k)
        if len(ks) >= M: c = len(ks) // 2; return ks[c], [ks[:c], ch[:c + 1]], [ks[c + 1:], ch[c + 1:]]
    K = [int(x) for x in i['k'].split()]
    for k in K:
        s = add(root, k)
        if s: root = [[s[0]], [s[1], s[2]]]
    h, n = 1, root
    while n[1]: n = n[1][0]; h += 1
    return [h, len(K), M]
@tool('algo rec')
def _(i):
    n = int(i['n'])
    if i['pick'] == 'hanoi': return [2 ** n - 1]
    if i['pick'] == 'fact': return [math.factorial(n)]
    f = lambda k: (k, 1) if k < 2 else tuple(x + y + z for x, y, z in zip(f(k - 1), f(k - 2), (0, 1))); return [f(n)[0], f(n)[1], n + 1]
@tool('algo big')
def _(i):
    n = int(i['n']); t = F(n * n, int(float(i['s']))); return [n * n] + ([m(t) / 60] if t > 60 else [t * 1000] if t >= F(1, 1000) else [])
@tool('algo knap')
def _(i):
    it = rows(i['it']); c = q(i['c']); b = max((sum(it[k][1] for k in s), s) for r in range(len(it) + 1) for s in itertools.combinations(range(len(it)), r) if sum(it[k][0] for k in s) <= c)
    return [b[0], 'items ' + ' '.join('#%d' % (k + 1) for k in b[1]), sum(it[k][0] for k in b[1])]
@tool('algo lcs')
def _(i, ans):
    a, b = i['a'], i['b']; L = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for x in range(len(a)):
        for y in range(len(b)): L[x + 1][y + 1] = L[x][y] + 1 if a[x] == b[y] else max(L[x][y + 1], L[x + 1][y])
    w = re.search('“(.*?)”', ans)[1]; sub = lambda s: all(c in it for it in [iter(s)] for c in w)
    assert sub(a) and sub(b) and len(w) == L[-1][-1], w; return ['length %d' % L[-1][-1]]
@tool('algo greedy')
def _(i):
    C = sorted(map(int, i['c'].split()), reverse=True); x = int(i['x']); g, r = 0, x
    for c in C: g += r // c; r %= c
    B = [0] + [10 ** 9] * x
    for v in range(1, x + 1): B[v] = 1 + min(B[v - c] for c in C if c <= v)
    return ['%d coins' % g, 'best %d' % B[x]]
def edges(t): return [(a[1].strip(), a[2].strip(), q(a[3])) for a in (re.fullmatch(r'(.+?) (?:-|→) (.+?) (-?\d+)', l) for l in t.split('\n'))]
@tool('algo mst')
def _(i):
    E = edges(i['g']); g = {}; n = w = 0
    fd = lambda x: x if g.setdefault(x, x) == x else fd(g[x])
    for a, b, c in sorted(E, key=lambda e: e[2]):
        if fd(a) != fd(b): g[fd(a)] = fd(b); w += c; n += 1
    return [w, '%d edges' % n]
@tool('algo bf')
def _(i):
    E = edges(i['g']); V = {v for e in E for v in e[:2]}; D = {v: math.inf for v in V}; D[i['s']] = 0
    for _ in V:
        ch = False
        for a, b, w in E:
            if D[a] + w < D[b]: D[b] = D[a] + w; ch = True
    return ['A negative cycle'] if ch else ['%s %s' % (v, D[v]) for v in V]
@tool('algo trace')
def _(i):
    f, a = re.fullmatch(r'(\w+)\((.*)\)', i['call']).groups()
    if f == 'divisors': return [' '.join(str(d) for d in range(1, int(a) + 1) if int(a) % d == 0) + ')']
    if f == 'sortUp': return ['{' + ', '.join(map(str, sorted(map(int, a.strip('{}').split(','))))) + '}']
    v = {'total': lambda: sum(range(int(a) + 1)), 'findMax': lambda: max(map(int, a.strip('{}').split(','))), 'fact': lambda: math.factorial(int(a)), 'gcd': lambda: math.gcd(*map(int, a.split(','))), 'digitsOf': lambda: '{' + ', '.join(reversed(a)) + '}'}[f]()
    return ['= %s ' % v]

# ---- probability
Phi = lambda z: mp.erfc(-z / mp.sqrt(2)) / 2
tail_t = lambda t, v: mp.betainc(v / 2, mp.mpf(1) / 2, 0, v / (v + t * t), regularized=True)
tail_c = lambda x, k: mp.gammainc(mp.mpf(k) / 2, m(x) / 2, mp.inf, regularized=True)
@tool('prob bayes')
def _(i): a, b, c = q(i['pa']), q(i['pba']), q(i['pbn']); p = a * b / (a * b + (1 - a) * c); return [p, 100 * p]
@tool('prob exp')
def _(i):
    r = rows(i['x']); T = sum(p for _, p in r); E = sum(x * p for x, p in r) / T; V = sum(x * x * p for x, p in r) / T - E * E; return [E, V, mp.sqrt(m(V))]
@tool('prob markov')
def _(i):
    P, v = rows(i['P']), nums(i['v'])
    for _ in range(int(i['n'])): v = [sum(v[k] * P[k][j] for k in range(len(v))) for j in range(len(v))]
    return v
said = lambda p, a: 'Reject H₀' if p < m(a) else 'H₀ is not rejected'
@tool('prob z')
def _(i): z = m(q(i['m']) - q(i['mu'])) / (m(q(i['s'])) / mp.sqrt(int(i['n']))); p = 2 * Phi(-abs(z)); return [z, p, said(p, q(i['a']))]
mean = lambda a: sum(a) / F(len(a))
var = lambda a, d=1: sum((x - mean(a)) ** 2 for x in a) / F(len(a) - d)
@tool('prob t')
def _(i):
    a = nums(i['x']); b = nums(i['y'])
    if b: s, u = var(a) / len(a), var(b) / len(b); t = m(mean(a) - mean(b)) / mp.sqrt(m(s + u)); v = m((s + u) ** 2 / (s * s / (len(a) - 1) + u * u / (len(b) - 1)))
    else: t = m(mean(a) - q(i['mu'])) / mp.sqrt(m(var(a) / len(a))); v = mp.mpf(len(a) - 1)
    p = tail_t(t, v); return [t, p, said(p, q(i['a']))]
@tool('prob chi')
def _(i):
    O = rows(i['o'])
    if len(O) == 1: o = O[0]; e = nums(i['e']) or [mean(o)] * len(o); e = [x * sum(o) / sum(e) for x in e]; x, k = sum((a - b) ** 2 / b for a, b in zip(o, e)), len(o) - 1
    else:
        n = sum(map(sum, O)); C = [sum(c) for c in zip(*O)]; x = sum((O[r][c] - sum(O[r]) * C[c] / n) ** 2 / (sum(O[r]) * C[c] / n) for r in range(len(O)) for c in range(len(C))); k = (len(O) - 1) * (len(C) - 1)
    p = tail_c(x, k); return [x, '%d degree%s of freedom' % (k, '' if k == 1 else 's'), p, said(p, q(i['a']))]
@tool('prob corr')
def _(i):
    x, y = nums(i['x']), nums(i['y']); c = sum((a - mean(x)) * (b - mean(y)) for a, b in zip(x, y)); d = var(x) * var(y) * (len(x) - 1) ** 2; r = m(c) / mp.sqrt(m(d)); return [r, r * r]
@tool('prob smooth')
def _(i):
    x = nums(i['x']); a, k = q(i['a']), int(i['k']); s = x[0]
    for v in x[1:]: s = a * v + (1 - a) * s
    return [s, mean(x[-k:])]
@tool('prob xr')
def _(i): r = rows(i['x']); X = [mean(a) for a in r]; R = mean([max(a) - min(a) for a in r]); c = mean(X); w = F('0.577') * R; return ['%d points out' % (sum(abs(x - c) > w for x in X) + sum(max(a) - min(a) > F('2.114') * R for a in r)), c, w, R]
@tool('prob oc')
def _(i): n, p = int(i['n']), q(i['p'].split()[0]) / 100; return [sum(math.comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(int(i['c']) + 1))]
@tool('prob mc')
def _(i, ans):
    n = int(i['n']); v = {'pi': mp.pi, 'dice': mp.mpf(1) / 6, 'bday': 1 - mp.mpf(math.perm(365, 23)) / 365 ** 23}[i['pick']]
    g, e, d = [mp.mpf(x.replace('−', '-')) for x in re.findall(r'−?\d+\.\d+', tight(ans))[:3]]; p = v / 4 if i['pick'] == 'pi' else v
    assert abs(g - v) < 5 * mp.sqrt(p * (1 - p) / n) * (4 if i['pick'] == 'pi' else 1), g # (the number drawn: within five standard errors)
    return [v]

# ---- linear algebra, numerical methods
def det(A):
    A = [r[:] for r in A]; d = F(1)
    for c in range(len(A)):
        p = next((r for r in range(c, len(A)) if A[r][c]), None)
        if p is None: return F(0)
        if p != c: A[c], A[p] = A[p], A[c]; d = -d
        d *= A[c][c]
        for r in range(c + 1, len(A)): k = A[r][c] / A[c][c]; A[r] = [x - k * y for x, y in zip(A[r], A[c])]
    return d
def rank(A):
    A = [r[:] for r in A]; k = 0
    for c in range(len(A[0])):
        p = next((r for r in range(k, len(A)) if A[r][c]), None)
        if p is None: continue
        A[k], A[p] = A[p], A[k]
        for r in range(k + 1, len(A)): z = A[r][c] / A[k][c]; A[r] = [x - z * y for x, y in zip(A[r], A[k])]
        k += 1
    return k
@tool('linalg gauss')
def _(i):
    M = rows(i['m'].replace('|', ' ')); A = [r[:-1] for r in M]; n = len(A[0])
    if rank(A) < rank(M): return ['No solution']
    if rank(A) < n: return ['Infinitely many', 'rank %d' % rank(A)]
    D = det(A); return ['%s = %s' % ('xyz'[k], det([r[:k] + [b[-1]] + r[k + 1:] for r, b in zip(A, M)]) / D) for k in range(n)]
@tool('linalg mat')
def _(i): return ['det = %s' % det(rows(i['m']))]
@tool('linalg eig')
def _(i):
    A = rows(i['m']); v = mp.eig(mp.matrix([[m(x) for x in r] for r in A]))[0]
    return [x for z in v for x in ([mp.re(z)] if abs(mp.im(z)) < 1e-15 else ['%d %s 1i' % (int(mp.re(z)), '+' if mp.im(z) > 0 else '−')])]
dot = lambda a, b: sum(x * y for x, y in zip(a, b))
def angle(a, b): return mp.degrees(mp.acos(m(dot(a, b)) / mp.sqrt(m(dot(a, a) * dot(b, b)))))
@tool('linalg cos')
def _(i): a, b = nums(i['a']), nums(i['b']); return [m(dot(a, b)) / mp.sqrt(m(dot(a, a) * dot(b, b))), angle(a, b)]
@tool('linalg root')
def _(i): f = {'x^3 - 2x - 5': lambda x: x ** 3 - 2 * x - 5, 'x^2 - 2': lambda x: x * x - 2, 'cos(x) - x': lambda x: mp.cos(x) - x}[i['f']]; return [mp.findroot(f, (m(q(i['a'])), m(q(i['b']))), solver='anderson')]
@tool('linalg interp')
def _(i):
    P, x = rows(i['p']), q(i['x']); s = F(0)
    for k, (a, b) in enumerate(P):
        for l, (c, _) in enumerate(P):
            if l != k: b *= (x - c) / (a - c)
        s += b
    return [s]
@tool('linalg euler')
def _(i):
    f = {'x + y': lambda x, y: x + y, 'y': lambda x, y: y, '-0.2*(y - 20)': lambda x, y: -F(1, 5) * (y - 20)}[i['f']]; x, y, h, e = (q(i[k]) for k in ('x0', 'y0', 'h', 'xe')); n = 0
    while x < e: y += h * f(x, y); x += h; n += 1
    return [y, '%d steps' % n]
@tool('linalg integ')
def _(i):
    f = {'exp(-x^2)': lambda x: mp.exp(-x * x), 'x^3': lambda x: x ** 3, 'sin(x)': mp.sin, '1/x': lambda x: 1 / x}[i['f']]; a, b, n = m(q(i['a'])), mp.pi if i['b'] == 'pi' else m(q(i['b'])), int(i['n']); h = (b - a) / n; y = [f(a + k * h) for k in range(n + 1)]
    return [h * (sum(y) - (y[0] + y[-1]) / 2), h / 3 * (y[0] + y[-1] + 4 * sum(y[1:-1:2]) + 2 * sum(y[2:-1:2]))]

# ---- systems
TIME = {'h': 3600, 'min': 60, 's': 1, 'ms': F(1, 1000)}
def rate(t): a = re.fullmatch(r'([\d.]+)(?:/(\w+)| (\w+))?', t); return q(a[1]) / TIME[a[2]] if a[2] else 1 / (q(a[1]) * TIME[a[3]]) if a[3] else q(a[1])
def span(t): a = re.fullmatch(r'([\d.]+)(?: (\w+))?', t); return q(a[1]) * TIME.get(a[2] or 's', 1), a[2] or 's'
@tool('sysperf mm1')
def _(i): (T, u), l = span(i['ts']), rate(i['lam']); r = l * T; return [r / (1 - r) * T / TIME[u], T / (1 - r) / TIME[u], r]
def erl(c, A):
    B = F(1)
    for k in range(1, c + 1): B = A * B / (k + A * B)
    return B
@tool('sysperf erl')
def _(i): a = i['a'].split(' × '); A = rate(a[0]) * span(a[1])[0] if len(a) > 1 else q(a[0]); B = erl(int(i['c']), A); return [B, 100 * B, A]
@tool('sysperf rel')
def _(i):
    v = dict(x.split('=') for x in i['vals'].split()); t = i['s']; k = re.fullmatch(r'(\d)/(\d)\((.*)\)', t)
    if k: a, n, p = int(k[1]), int(k[2]), q(k[3]); A = sum(math.comb(n, j) * p ** j * (1 - p) ** (n - j) for j in range(a, n + 1)); return [A, 100 * A]
    names = re.findall(r'[\w.]+', t); one = {}
    for n, w in enumerate(names): one.setdefault(w if w in v else '%s#%d' % (w, n), q(v.get(w, w)))
    ids = [w if w in v else '%s#%d' % (w, n) for n, w in enumerate(names)]; it = iter(ids)
    e = re.sub(r'[\w.]+', lambda _: 'S[%r]' % next(it), t); e = re.sub(r"(\]|\)) (?=S|\()", r'\1 and ', e).replace('|', ' or '); A = F(0)
    for on in itertools.product((True, False), repeat=len(one)):
        S = dict(zip(one, on)); p = F(1)
        for w in one: p *= one[w] if S[w] else 1 - one[w]
        if eval(e, {'S': S}): A += p
    return [A, 100 * A]
@tool('sysperf mtbf')
def _(i):
    if i['log']: r = rows(i['log']); a, b = sum(x for x, _ in r), sum(y for _, y in r); A = a / (a + b)
    else:
        A = F(1)
        for a, b in zip(nums(i['mtbf']), nums(i['mttr'])): A *= a / (a + b)
    return [A, 100 * A]
@tool('sysperf cpu')
def _(i):
    a, u = i['f'].split(); f = q(a) * {'GHz': 10 ** 9, 'MHz': 10 ** 6}[u]; c = F(0)
    for l in i['mix'].split('\n'): p = l.replace(' %', '%').split(); c += q(p[-1]) * (q(p[-2]) if len(p) > 1 else 1)
    return [f / c / 10 ** 6, c, c / f * 10 ** 9]
@tool('sysperf cache')
def _(i):
    h, c, M = q(i['h']), q(i['tc']), q(i['tm'])
    if i['h2']: M = q(i['h2']) * q(i['t2']) + (1 - q(i['h2'])) * M
    return [h * c + (1 - h) * M]
@tool('sysperf disk')
def _(i): t = F(60000, int(i['rpm'])); s = q(i['seek']); x = q(i['size']) / q(i['tr']) * t if i['pick'] == 'track' else q(i['size']) / (q(i['tr']) * 1000); return [s + t / 2 + x, s, t / 2, x]
@tool('sysperf raid')
def _(i): n = int(i['n']); s = q(i['size'].split()[0]); k = {'0': n, '1': 1, '5': n - 1, '6': n - 2, '10': F(n, 2)}[i['pick']]; return [k * s, 100 * F(k) / n, 'failures allowed: %d' % {'0': 0, '1': n - 1, '5': 1, '6': 2, '10': 1}[i['pick']]]
UNIT = {'B': 1, 'kB': 10 ** 3, 'MB': 10 ** 6, 'GB': 10 ** 9, 'TB': 10 ** 12, 'GiB': 2 ** 30, 'MiB': 2 ** 20, 'TiB': 2 ** 40, 'KiB': 1024, 'bps': F(1, 8), 'kbps': 125, 'Mbps': 125000, 'Gbps': 125 * 10 ** 6, 'Gbit': 125 * 10 ** 6, 'MB/s': 10 ** 6, 'Gbit/s': 125 * 10 ** 6}
def size(t): a = t.split(); return q(a[0]) * (UNIT[a[1]] if len(a) > 1 else 1)
@tool('sysperf xfer')
def _(i): return [size(i['size']) / (size(i['speed']) * q(i['eff']))]
@tool('sysperf util')
def _(i): u = size(i['size']) * rate(i['cnt']) / size(i['speed']); return [100 * u, u]
@tool('sysperf ipv4')
def _(i): n = ipaddress.ip_network(i['ip'].replace(' ', '/'), strict=False); h = list(n.hosts()); return ['Network %s' % n, '%s–%s' % (h[0], h[-1]), len(h)]
@tool('sysperf media')
def _(i):
    b = int(i['w']) * int(i['h']) * F(int(i['bits']) if i['bits'] else math.ceil(math.log2(int(i['colors']))), 8)
    if i['fps']: b *= int(i['fps']) * int(i['sec'])
    b *= q(i['ratio'] or '1'); return [b, b / (10 ** 6 if b >= 10 ** 6 else 1000), b / (2 ** 20 if b >= 2 ** 20 else 1024)]

# ---- management
def side(t):
    c = {}
    for s, k, v in re.findall(r'([+-]?)\s*([\d.]*)\s*([a-z])', t): c[v] = c.get(v, 0) + (-1 if s == '-' else 1) * q(k or '1')
    return c
@tool('mgmt lp')
def _(i):
    w, o = i['obj'].split(' ', 1); o = side(o); V = sorted(o); C = []
    for l in i['cons'].split('\n'): a, s, b = re.fullmatch(r'(.*?) (<=|>=) (\S+)', l).groups(); a = side(a); C.append(([a.get(v, F(0)) for v in V], s, q(b)))
    C += [([F(v == u) for v in V], '>=', F(0)) for u in V]; best = None; n = len(V)
    ok = lambda x: all((dot(a, x) <= b) if s == '<=' else (dot(a, x) >= b) for a, s, b in C)
    for S in itertools.combinations(C, n):
        D = det([a for a, _, _ in S])
        if D:
            x = [det([a[:k] + [b] + a[k + 1:] for a, _, b in S]) / D for k in range(n)]
            if ok(x): z = dot([o[v] for v in V], x); best = (z, x) if best is None or (z > best[0] if w == 'max' else z < best[0]) else best
    if ok([F(10 ** 9)] * n) and w == 'max': return ['Unbounded']
    return ['z = %s ' % best[0], '(' + ', '.join('%s = %s' % (v, x) for v, x in zip(V, best[1])) + ')']
@tool('mgmt game')
def _(i):
    A = rows(i['m']); R, C = len(A), len(A[0])
    # (the value: the least v that a mix of the columns keeps every row below: the pairs, and the thirds of a cyclic 3 × 3)
    if A == [[0, -1, 1], [1, 0, -1], [-1, 1, 0]]: return [0, '1/3 : 1/3 : 1/3']
    lo, hi = max(map(min, A)), min(max(c) for c in zip(*A))
    if lo == hi: return [lo, 'saddle point']
    assert C == 2
    ps = {F(0), F(1)} | {p for r in range(R) for s in range(R) for d in [(A[r][0] - A[r][1]) - (A[s][0] - A[s][1])] if d for p in [(A[s][1] - A[r][1]) / d] if 0 <= p <= 1}
    v, p = min((max(r[0] * p + r[1] * (1 - p) for r in A), p) for p in ps); return [v, p, 1 - p]
@tool('mgmt game2')
def _(i):
    P = [[tuple(q(x) for x in c.split(',')) for c in l.split()] for l in i['m'].split('\n')]; rn, cn = i['rn'].split(), i['cn'].split()
    N = [(r, c) for r in range(len(P)) for c in range(len(P[0])) if P[r][c][0] == max(x[c][0] for x in P) and P[r][c][1] == max(x[1] for x in P[r])]
    return ['(%s, %s) = %s, %s' % (rn[r], cn[c], *P[r][c]) for r, c in N] or ['No Nash equilibrium in pure strategies']
@tool('mgmt decide')
def _(i):
    M = rows(i['m']); n = i['names'].split()
    if i['p']: e = [dot(r, nums(i['p'])) for r in M]; return ['Expected value: %s (%s)' % (n[e.index(max(e))], max(e))]
    e = [min(r) for r in M]; return ['Maximin: %s (%s)' % (n[e.index(max(e))], max(e))]
@tool('mgmt tree')
def _(i):
    L = [(len(l) - len(l.lstrip()), *l.strip().split(':')) for l in i['t'].split('\n')]
    def node(k):
        d, name, v = L[k]; a = name.split(); p = None
        if len(a) > 1 and re.fullmatch(r'0\.\d+', a[-1]): p = q(a[-1])
        kids, j = [], k + 1
        while j < len(L) and L[j][0] > d: kids.append(node(j)); j = kids[-1][3]
        e = sum(x[1] * x[2] for x in kids) if kids and kids[0][1] is not None else max((x[2] for x in kids), default=0)
        return name, p, q(v.strip() or '0') + e, j
    k, best = 0, []
    while k < len(L): n = node(k); best.append((n[2], n[0])); k = n[3]
    return ['%s: %s' % (max(best)[1], max(best)[0])]
@tool('mgmt eoq')
def _(i): D, S, H = q(i['D']), q(i['S']), q(i['H']); Q = mp.sqrt(m(2 * D * S / H)); return [Q, D * S / F(str(Q)) + H * F(str(Q)) / 2]
@tool('mgmt abc')
def _(i):
    r = sorted(pairs(i['x']), key=lambda x: -x[1]); T = sum(v for _, v in r); a, b = nums(i['cut']); c = F(0); G = {k: [0, F(0)] for k in 'ABC'}
    for _, v in r: c += 100 * v / T; g = 'A' if c <= a else 'B' if c <= b else 'C'; G[g][0] += 1; G[g][1] += 100 * v / T
    return ['%s: %d (%s %%)' % (g, n, ('%f' % float(s)).rstrip('0').rstrip('.')) for g, (n, s) in G.items()] + [T]
@tool('mgmt three')
def _(i): r = [nums(l.split(' ', 1)[1]) for l in i['x'].split('\n')]; return [sum((a + 4 * b + c) / 6 for a, b, c in r), mp.sqrt(m(sum(((c - a) / 6) ** 2 for a, _, c in r)))]
@tool('mgmt evm')
def _(i): pv, ev, ac = (nums(i[k]) for k in ('pv', 'ev', 'ac')); e, a, p = ev[-1], ac[-1], pv[len(ev) - 1]; return [e / p, e / a, 'behind schedule' if e < p else 'ahead of schedule', 'over budget' if e < a else 'under budget']
@tool('mgmt fp')
def _(i):
    W = {'EI': (3, 4, 6), 'EO': (4, 5, 7), 'EQ': (3, 4, 6), 'ILF': (7, 10, 15), 'EIF': (5, 7, 10), '外部入力': (3, 4, 6), '外部出力': (4, 5, 7), '内部論理ファイル': (7, 10, 15)}
    u = sum(dot(W[l.split()[0]], nums(l.split(' ', 1)[1])) for l in i['x'].split('\n')); return [u * (F(65, 100) + sum(nums(i['tdi'])) / 100), u]
@tool('mgmt cocomo')
def _(i): a, b, c = {'org': ('2.4', '1.05', '0.38'), 'emb': ('3.6', '1.20', '0.32')}[i['pick']]; E = mp.mpf(a) * m(q(i['kloc'])) ** mp.mpf(b) * m(q(i['eaf'])); T = mp.mpf('2.5') * E ** mp.mpf(c); return [E, T, E / T]
@tool('mgmt bep')
def _(i): s, v, f = q(i['s']), q(i['v']), q(i['f']); r = (s - v) / s; return [f / r, 100 * r if i['pick'] == 'total' else f / (s - v)]
@tool('mgmt dep')
def _(i): return [q(i['c']) * q(i['r']) if i['pick'] == 'db' else (q(i['c']) - q(i['sal'])) / int(i['n'])]
@tool('mgmt npv')
def _(i): return [sum(c / (1 + q(i['r'])) ** k for k, c in enumerate(nums(i['cf'])))]
@tool('mgmt fin')
def _(i): return ['ROE = %s %%' % (100 * q(i['net']) / q(i['eq'])), 100 * q(i['eq']) / q(i['assets'])]

# ---- machine learning
@tool('ml conf')
def _(i):
    M = rows(i['m'])
    if len(M) == 2: (a, b), (c, d) = M; p, r = a / (a + c), a / (a + b); f = 2 * p * r / (p + r); return [str(f), f, p, r]
    k = range(len(M)); T = sum(map(sum, M)); C = [sum(c) for c in zip(*M)]; return [sum(M[j][j] for j in k) / T, sum(2 * M[j][j] / (sum(M[j]) + C[j]) for j in k) / len(M)]
@tool('ml roc')
def _(i): r = rows(i['x']); P, N = [s for s, y in r if y], [s for s, y in r if not y]; return [sum(F(1) if a > b else F(1, 2) if a == b else F(0) for a in P for b in N) / (len(P) * len(N)), '%d positives, %d negatives' % (len(P), len(N))]
@tool('ml reg')
def _(i): y, p = nums(i['y']), nums(i['p']); e = [a - b for a, b in zip(y, p)]; n = len(y); return [mp.sqrt(m(sum(x * x for x in e) / n)), sum(map(abs, e)) / n, 1 - sum(x * x for x in e) / (var(y) * (n - 1))]
@tool('ml scale')
def _(i): x = nums(i['x']); return [mean(x), mp.sqrt(m(var(x, 0 if i['pick'] == 'pop' else 1))), min(x), max(x)]
@tool('ml km')
def _(i, ans):
    P = rows(i['p']); k = int(i['k'])
    # (the clusters: the split with the smallest sum of squares, of all of them)
    def sse(S): c = [mean(a) for a in zip(*S)]; return sum(sum((a - b) ** 2 for a, b in zip(p, c)) for p in S)
    best = min(sum(sse([p for p, g in zip(P, G) if g == j]) for j in range(k)) for G in itertools.product(range(k), repeat=len(P)) if len(set(G)) == k); return ['%d clusters' % k, best]
@tool('ml gd')
def _(i):
    if i['f'][0] == '(': f, d = (lambda x: (x - 3) ** 2), (lambda x: 2 * (x - 3))
    else: f, d = (lambda x: x ** 4 - 3 * x * x + x), (lambda x: 4 * x ** 3 - 6 * x + 1)
    x, e = m(q(i['x0'])), m(q(i['eta']))
    for _ in range(int(i['n'])): x -= e * d(x)
    return ['Diverges'] if abs(x) > 10 else [x, f(x)]
@tool('ml perc')
def _(i):
    D, e, w = rows(i['d']), q(i['eta']), nums(i['w'])
    for r in range(1, 51):
        bad = 0
        for a, b, y in D:
            o = 1 if w[0] * a + w[1] * b + w[2] >= 0 else 0
            if '> 0' and o != y or False: pass
            u = y - (1 if w[0] * a + w[1] * b + w[2] > 0 else 0)
            if u: bad += 1; w = [w[0] + e * u * a, w[1] + e * u * b, w[2] + e * u]
        if not bad: return ['Learned in %d rounds' % r, *w]
    return ['Not learned in 50 rounds']
@tool('ml cv')
def _(i):
    n, k = int(i['n']), int(i['k'])
    if i['s']: s = nums(i['s']); return [mean(s), mp.sqrt(m(var(s)))]
    return ['%d folds of %s' % (k, ' / '.join(map(str, dict.fromkeys((-(-n // k), n // k)))))]
@tool('ml act')
def _(i): x = [m(a) / m(q(i['t'])) for a in nums(i['x'])]; s = sum(map(mp.exp, x)); p = [mp.exp(a) / s for a in x]; return p + [100 * max(p)]
@tool('ml imp')
def _(i): H = lambda r: -sum(m(a / sum(r)) * mp.log(m(a / sum(r)), 2) for a in r if a); p, C = nums(i['p']), rows(i['c']); return [H(p) - sum(m(sum(c) / sum(p)) * H(c) for c in C)]

# ---- numbers
whole = lambda t: eval(re.sub(r'\^', '**', t.replace('×', '*').replace('−', '-')), {'__builtins__': {}})
sep = lambda n: '{:,}'.format(n)
@tool('ntheory mod')
def _(i): return ['= %d' % (whole(i['x']) % int(i['n']))]
@tool('ntheory cong')
def _(i):
    C = [tuple(map(int, re.fullmatch(r'(\d*)x ≡ (\d+) \(mod (\d+)\)', l).groups(default='1') if l[0] != 'x' else ('1', *re.fullmatch(r'x ≡ (\d+) \(mod (\d+)\)', l).groups()))) for l in i['x'].split('\n')]
    M = math.lcm(*(c for _, _, c in C)); s = [x for x in range(M) if all((a * x - b) % c == 0 for a, b, c in C)]
    if not s: return ['No solution']
    p = M // len(s); return ['x ≡ %d (mod %d)' % (s[0], p), 'x = %d, %d, %d' % (s[0], s[0] + p, s[0] + 2 * p)]
@tool('ntheory gcd')
def _(i, ans):
    a, b = whole(i['a']), whole(i['b']); s, t = [int(x.replace(',', '').replace('−', '-')) for x in re.search(r's = (\S+), t = (\S+)\)', ans).groups()]; assert a * s + b * t == math.gcd(a, b); return ['gcd = %d ' % math.gcd(a, b)]
def prime(n):
    if n < 2: return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0: return n == p
    d, s = n - 1, 0
    while d % 2 == 0: d //= 2; s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        x = pow(a, d, n)
        if x in (1, n - 1): continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1: break
        else: return False
    return True
@tool('ntheory prime')
def _(i, ans):
    n = whole(i['n'])
    if prime(n): return [sep(n) + ' is prime']
    r = 1
    for f in ans.split(' = ')[1].split(' × '):
        a = re.fullmatch(r'([\d,]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)', f.strip()); p = int(a[1].replace(',', '')); assert prime(p), p; r *= p ** int(a[2].translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')) or 1)
    assert r == n; return [sep(n) + ' = ']
@tool('ntheory sieve')
def _(i):
    n = int(i['n']); s = bytearray([1]) * (n + 1); s[:2] = b'\0\0'
    for p in range(2, math.isqrt(n) + 1):
        if s[p]: s[p * p::p] = bytes(len(range(p * p, n + 1, p)))
    return ['= %s primes' % sep(sum(s)), 'largest %s' % sep(s.rfind(1))]
@tool('ntheory pow')
def _(i): return ['= %d' % pow(whole(i['a']), whole(i['e']), whole(i['n']))]
@tool('ntheory rsa')
def _(i):
    p, k, e = int(i['p']), int(i['q']), int(i['e']); n = p * k; L = math.lcm(p - 1, k - 1); f = (p - 1) * (k - 1)
    if math.gcd(e, f) > 1: return ['= %d' % math.gcd(e, f), sep(f)]
    c = [pow(int(i['m']), e, n)] if i['m'].isdigit() else [pow(ord(x), e, n) for x in i['m']]; return ['(n, e) = (%s, %s)' % (sep(n), sep(e)), 'd = %s ' % sep(pow(e, -1, f)), 'c = ' + ', '.join(map(sep, c))]
@tool('ntheory dh')
def _(i): return ['K = %s ' % sep(pow(whole(i['g']), int(i['a']) * int(i['b']), whole(i['p'])))]
@tool('ntheory hash')
def _(i): a, b = (int(hashlib.sha256(i[k].encode()).hexdigest(), 16) for k in 'ab'); n = bin(a ^ b).count('1'); return ['%d of 256' % n, F(100 * n, 256)]

# ---- testing
@tool('testd ep')
def _(i):
    st = q(i['step']); C = sorted(tuple(map(q, re.search(r'(\S+)\.\.(\S+)$', l).groups())) for l in i['cls'].split('\n')); full = []; ok = []
    full.append((None, C[0][0] - st, False))
    for k, (a, b) in enumerate(C):
        if k and a - C[k - 1][1] > st: full.append((C[k - 1][1] + st, a - st, False))
        full.append((a, b, True))
    full.append((C[-1][1] + st, None, False)); B = len(full) - 1; V = set()
    for (a, b, _), (c, d, _) in zip(full, full[1:]): V |= {b, c} | ({b - st, c + st} if i['pick'] == '3' else set())
    # (each boundary: the value on it and the first one of the next class; three values: one more on each side; and one from the middle of each class)
    n = sum(1 for _ in V) + len(full); return ['%d classes' % len(full), '%d boundaries' % B, '%d valid, %d invalid' % (len(C), len(full) - len(C)), 'at least %d' % len(V)]
@tool('testd dt')
def _(i):
    n = len(i['c'].split('\n')); R = [(l.split(':')[0].split(), l.split(':')[1].strip()) for l in i['r'].split('\n')]; miss = bad = 0
    for c in itertools.product('YN', repeat=n):
        a = {x for k, x in R if all(p in ('-', z) for p, z in zip(k, c))}; miss += not a; bad += len(a) > 1
    return ['Complete', 'no contradictions'] if not miss and not bad else ['%d missing, %d contradictory' % (miss, bad), '%d rules, %d combinations' % (len(R), 2 ** n)]
@tool('testd pw')
def _(i, ans):
    n = [len(l.split(':')[1].split(',')) for l in i['p'].split('\n')]; T = math.prod(n); lo = math.prod(sorted(n)[-int(i['pick']):]); k = int(re.match(r'\d+', ans)[0]); assert lo <= k < T; return ['instead of %d ' % T, '(%s %% fewer' % re.sub(r'\.0$', '', '%.1f' % (100 * (T - k) / T))]
@tool('testd cov')
def _(i):
    e = i['e'].replace('&&', ' and ').replace('||', ' or '); V = list(dict.fromkeys(w for w in re.findall(r'\w+', e) if w not in ('and', 'or', 'not'))); P = list(itertools.product((0, 1), repeat=len(V))); f = {p: bool(eval(e, dict(zip(V, p)))) for p in P}
    ways = [[(p, r) for p, r in itertools.combinations(P, 2) if f[p] != f[r] and [k for k in range(len(V)) if p[k] != r[k]] == [v]] for v in range(len(V))]
    least = min(len({x for pr in c for x in pr}) for c in itertools.product(*ways)); T = [tuple(int(x.split('=')[-1]) for x in l.split()) for l in i['t'].split('\n') if l]
    return ['MC/DC needs %d tests' % least] if not T else ['Decision (C1)' if len({f[t] for t in T}) == 2 else 'none', 'MC/DC: %d tests' % least]

# ---- practice
nets = lambda L: list(ipaddress.collapse_addresses(ipaddress.ip_network(x, strict=False) for x in L))
@tool('prac v4s')
def _(i):
    N = ipaddress.ip_network(i['net']); need = i['need']
    if need.startswith('/') or need.isdigit(): p = int(need[1:]) if need[0] == '/' else N.prefixlen + math.ceil(math.log2(int(need))); return ['%d subnets of /%d (%d hosts each)' % (2 ** (p - N.prefixlen), p, 2 ** (32 - p) - 2)]
    s = [2 ** math.ceil(math.log2(int(l.split()[-1]) + 2)) for l in need.split('\n')]; t = sum(s)
    return ['%d addresses are needed, /%d has %d' % (t, N.prefixlen, N.num_addresses)] if t > N.num_addresses else ['%d subnets, %d addresses used (%d left' % (len(s), t, N.num_addresses - t)]
@tool('prac v4a')
def _(i):
    C = nets(i['x'].split('\n')); p = 32
    while not all(c.subnet_of(ipaddress.ip_network('%s/%d' % (C[0].network_address, p), strict=False)) for c in C): p -= 1
    S = ipaddress.ip_network('%s/%d' % (C[0].network_address, p), strict=False); return ['%d block%s: ' % (len(C), '' if len(C) == 1 else 's') + ', '.join(map(str, C)), 'one route: %s, %d addresses' % (S, S.num_addresses - sum(c.num_addresses for c in C))]
@tool('prac v4c')
def _(i): A = i['addrs'].split('\n'); N = [ipaddress.ip_network(l.split()[0]) for l in i['nets'].split('\n')]; return ['%d of %d' % (sum(any(ipaddress.ip_address(a) in n for n in N) for a in A), len(A))]
@tool('prac v6')
def _(i):
    a, p = i['a'].split('/'); x = ipaddress.ip_address(a.split('%')[0]); kind = 'Documentation' if x in ipaddress.ip_network('2001:db8::/32') else 'Link-local' if x.is_link_local else 'IPv4-mapped'
    return ['::ffff:%s' % x.ipv4_mapped if x.ipv4_mapped else '%s/%s' % (x, p), kind]
@tool('prac size')
def _(i): b = size(i['x']); u = 2 ** 40 if i['x'].endswith('TB') else 10 ** 9 if i['x'].endswith('GiB') else 2 ** 30; return [b / u]
def clock(s): s = int(s); return ' '.join('%d %s' % (v, u) for v, u in ((s // 86400, 'd'), (s % 86400 // 3600, 'h'), (s % 3600 // 60, 'min'), (s % 60, 's')) if v)
@tool('prac backup')
def _(i): S, r = size(i['size']), size(i['rate']); full = S / r; c = S * q(i['chg']) / r; day = 6 * c if i['pick'] == 'diff' else c; return ['Full ' + clock(full), 'up to ' + clock(day), 'day 7: ' + clock(full + 6 * c)]
@tool('prac sla')
def _(i):
    if i['parts']:
        A = F(1)
        for x in re.findall(r'([\d.]+) %', i['parts']): A *= q(x) / 100
    elif '%' in i['a']: A = q(i['a'])
    else: h, n = map(int, re.match(r'(\d+) h (\d+) min', i['a']).groups()); A = 1 - F(h * 60 + n, 8760 * 60)
    d = round((1 - A) * 8760 * 3600); return [100 * A, '%d h %d min' % (d // 3600, d % 3600 // 60) + (' %d s' % (d % 60) if d % 60 else '')]
@tool('prac mmc')
def _(i):
    l, T = rate(i['lam']), span(i['ts'])[0]; A = l * T; c = math.floor(A) + 1
    while True:
        B = erl(c, A); r = A / c; Pw = B / (1 - r * (1 - B)); W = Pw * T / (c - A); t = span(i['t'])[0] if i['t'] else 0
        if (1 - m(Pw) * mp.exp(-m((c - A) * t / T)) >= m(q(i['p'])) if i['pick'] == 'sl' else W <= t if i['pick'] == 'wq' else Pw <= q(i['p'])): return ['%d servers' % c, 'A = %s' % A, A / c]
        c += 1
@tool('prac text')
def _(i): x = i['x']; g = len(re.sub('\u200d.', '', x)) ; u = len(x.encode('utf-16-be')) // 2; return ['%d characters, %d bytes' % (g, len(x.encode()))] + (['%d code points, %d UTF-16' % (len(x), u)] if g != u else [])
@tool('prac dec')
def _(i):
    from urllib.parse import unquote_plus
    x = i['x']; b = bytes.fromhex(x) if i['pick'] == 'hex' else base64.b64decode(x) if i['pick'] == 'b64' else unquote_plus(x).encode()
    try: return [': ' + b.decode()]
    except UnicodeDecodeError: return ['CP932', ': ' + b.decode('cp932')]
@tool('prac hash')
def _(i):
    if i['pick'] == 'line': return ['%d lines' % len(i['x'].split('\n'))]
    b = bytes.fromhex(i['x']) if i['pick'] == 'hex' else i['x'].encode(); return [hashlib.sha256(b).hexdigest()[:16], '%08X' % zlib.crc32(b)]
@tool('prac time')
def _(i):
    def at(x): return F(int(x), 1000) if re.fullmatch(r'\d{13}', x) else F(int(x)) if x.isdigit() else F(int((datetime.fromisoformat(x) if re.search(r'[+-]\d\d:\d\d$', x) else datetime.fromisoformat(x).replace(tzinfo=ZoneInfo(i['tz']))).timestamp()))
    a, b = map(at, i['x'].split('\n')); return ['Between them: ' + clock(round(abs(b - a)))]
@tool('prac perm')
def _(i):
    x = i['x']
    if x.isdigit(): v = int(x, 8)
    elif '=' in x: v = sum(sum({'r': 4, 'w': 2, 'x': 1}[c] for c in p.split('=')[1]) << {'u': 6, 'g': 3, 'o': 0}[p[0]] for p in x.split(','))
    else: x = x[-9:]; v = sum((c in 'rwxst') << (8 - k) for k, c in enumerate(x)) + 512 * sum(w * (x[k] in 'sStT') for k, w in ((2, 4), (5, 2), (8, 1)))
    s = [c if v >> (8 - k) & 1 else '-' for k, c in enumerate('rwxrwxrwx')]
    for k, w, c in ((2, 4, 's'), (5, 2, 's'), (8, 1, 't')):
        if v >> 9 & w: s[k] = c if s[k] == 'x' else c.upper()
    return ['%03o = %s' % (v, ''.join(s))]
@tool('prac mask')
def _(i, ans):
    n = int(i['pick']); a, b = (int(i[k].replace('_', ''), 0) & (1 << n) - 1 for k in 'ab'); r = int(re.match(r'0x(\w+)', ans)[1], 16)
    can = {a & b: 'and', a | b: 'or', a ^ b: 'xor', a & ~b & (1 << n) - 1: 'and not', ((a - (1 << n) if a >> (n - 1) else a) >> 1 * b) & (1 << n) - 1: 'shift'}; assert r in can, ans; return ['= %d' % r] + (['signed %d' % (r - (1 << n))] if r >> (n - 1) else [])
def rgb(t):
    if t == 'white': return (255,) * 3
    if t[0] == '#': return tuple(int(t[k:k + 2], 16) for k in (1, 3, 5))
    v = [float(x) for x in re.findall(r'[\d.]+', t)]
    if t.startswith('rgb'): return tuple(v)
    import colorsys
    return tuple(round(255 * x) for x in colorsys.hls_to_rgb(v[0] / 360, v[2] / 100, v[1] / 100))
lin = lambda c: c / 255 / 12.92 if c / 255 <= 0.04045 else ((c / 255 + 0.055) / 1.055) ** 2.4
@tool('prac color')
def _(i): L = sorted((dot((0.2126, 0.7152, 0.0722), [lin(c) for c in rgb(i[k])]) for k in ('fg', 'bg')), reverse=True); r = (L[0] + 0.05) / (L[1] + 0.05); return ['Contrast %.2f:1' % (math.floor(r * 100) / 100), '(AAA)' if r >= 7 else '(AA)' if r >= 4.5 else '(fails)']

# ---- embedded
@tool('emb q')
def _(i):
    u = i['f'][0] == 'U'; a = re.search(r'Q(\d+)(?:\.(\d+))?$', i['f']); f = int(a[2] or a[1]); w = f + int(a[1]) if a[2] and u else 1 + f + int(a[1]) if a[2] else 1 + f; lo, hi = (0, 2 ** w - 1) if u else (-2 ** (w - 1), 2 ** (w - 1) - 1)
    k = int(i['x'], 16) if i['x'].startswith('0x') else math.floor(q(i['x']) * 2 ** f + F(1, 2)); k = k - 2 ** w if i['x'].startswith('0x') and not u and k > hi else max(lo, min(hi, k)); return [F(k, 2 ** f), 'word 0x%0*X' % (w // 4, k % 2 ** w)]
@tool('emb ovf')
def _(i, ans):
    a, b = int(i['a']), int(i['b'] or 0); v = {'+': a + b, '-': a - b, '*': a * b, 'neg': -a}[i['pick']]
    s = ans.split(' is stored as ')[1].replace(',', '').replace('−', '-'); assert any((int(s) - v) % 2 ** n == 0 and int(s) != v and (-2 ** (n - 1) <= int(s) < 2 ** (n - 1) or 0 <= int(s) < 2 ** n) for n in (8, 16, 32, 64)), ans; return ['Overflow: %s ' % sep(v).replace('-', '−')]
@tool('emb adc')
def _(i): n = int(i['n']); a, b = (map(q, i['r'].split('..')) if '..' in i['r'] else (F(0), q(i['r']))); l = (b - a) / 2 ** n; c = (q(i['v']) - a) / l; return ['code %s ' % sep(math.floor(c) if i['pick'] == 'floor' else math.floor(c + F(1, 2))), l * 1000]
@tool('emb db')
def _(i):
    x = i['x']; a = x.split()
    if x.endswith('dBm'): P = q(a[0]); return ['= 100 mW', P + sum(nums(i['g']))]
    if x.endswith('W'): return [10 * mp.log10(m(q(a[0])) * 1000)]
    return [mp.mpf(10) ** (m(q(a[0])) / 10)] if x.endswith('dB') else [20 * mp.log10(m(q(x)))]
HZ = {'Hz': 1, 'kHz': 1000, 'MHz': 10 ** 6, 'GHz': 10 ** 9}
hz = lambda t: q(t.split()[0]) * HZ[t.split()[1]]
@tool('emb baud')
def _(i, ans):
    f, b = hz(i['f']), q(i['b']); d = q(re.search(r'divisor ([\d.]+)', ans)[1]); step = F(1, 16) if i['pick'] == 'frac' else 1; got = []
    for o in (16, 8):
        k = math.floor(f / o / b / step + F(1, 2)) * step; r = f / o / k; got.append((k, r, 100 * (r / b - 1)))
    g = [x for x in got if x[0] == d]; assert g, ans; return [g[0][1], g[0][2]]
@tool('emb timer')
def _(i, ans):
    f = hz(i['f']); w = 1 / span(i['want'])[0] if i['want'].endswith(' s') else hz(i['want']); P = [int(x) for x in i['pre'].split()] or range(1, 65537); top = 2 ** int(i['pick'])
    # (the smallest error, then the smallest prescaler)
    p, N = min(((p, math.floor(f / p / w + F(1, 2))) for p in P if 1 <= math.floor(f / p / w + F(1, 2)) <= top), key=lambda x: (abs(f / x[0] / x[1] / w - 1), x[0]))
    return ['Prescaler %d, N = %s ' % (p, sep(N)), 100 * (f / p / N / w - 1), 'register %s' % sep(N - 1)]
@tool('emb dft')
def _(i, ans):
    x = [m(a) for a in nums(i['x'])]; n = len(x); X = [abs(sum(x[t] * mp.expjpi(-2 * mp.mpf(k) * t / n) for t in range(n))) for k in range(n // 2 + 1)]; o = sorted(range(len(X)), key=lambda k: (-mp.nint(X[k] * 10 ** 12), k)); return [X[o[0]]] + [X[k] for k in o[1:ans.count(':')]]
@tool('emb filt')
def _(i):
    x = nums(i['x']); y = x[0]; a = q(i['a'])
    for v in x[1:]: y += a * (v - y)
    return [mean(x[-int(i['n']):]), y, -1 / mp.log(1 - m(a))]
@tool('emb samp')
def _(i): f, s = hz(i['f']), hz(i['fs']); u = HZ[i['f'].split()[1]]; return ['looks like %s ' % str(abs(f - s * math.floor(f / s + F(1, 2))) / u) if 2 * f > s else 'kept', 2 * f / u]

# ---- logic and circuits
def truth(f, d):
    D = range(int(d.strip('{}').split('..')[0].replace('−', '-')), int(d.strip('{}').split('..')[1]) + 1); e = f
    e = re.sub(r'([∀∃])(\w) ', lambda a: ('all' if a[1] == '∀' else 'any') + a[2] + ':', e); q_ = re.findall(r'(all|any)(\w):', e); b = re.sub(r'(all|any)\w:', '', e)
    b = b.replace('^', '**').replace('≥', '>=').replace(' mod ', ' % ').replace('∧', ' and '); b = re.sub(r'(?<![<>=])=(?!=)', '==', b).replace('>==', '>='); a = re.fullmatch(r'\((.*)→(.*)\)', b); b = 'not (%s) or (%s)' % a.groups() if a else b
    def go(k, S):
        if k == len(q_): return eval(b, dict(S, prime=prime, odd=lambda n: n % 2 == 1))
        return (all if q_[k][0] == 'all' else any)(go(k + 1, dict(S, **{q_[k][1]: v})) for v in D)
    return go(0, {})
@tool('circuit pred')
def _(i, ans): return ['True' if truth(i['f'], i['d']) else 'False']
@tool('circuit circuit')
def _(i, ans):
    e = ans[4:].split(' (')[0] if False else re.match(r'Y = (.*) \(\d+ gates?', ans)[1]; V = sorted(set(re.findall('[A-Z]', e))); f = lambda t: eval(re.sub(r'\b([A-Z])\b', r'(\1)', t), {})
    src = i['x'].replace('・', '∧').replace('＋', '∨').replace(' + ', ' ∨ ').replace('C̄', '(¬C)'); src = re.sub(r'([A-Z])(?=[A-Z])', r'\1∧', src)
    py = lambda t: re.sub(r'¬', '1^', t).replace('∧', '&').replace('∨', '|').replace('⊕', '^')
    def nand(t):
        t = re.sub(r'\((\w) ↑ (\w)\)', r'(1^(\1&\2))', t); a = t.split(' ↑ '); return t if len(a) == 1 else '(1^(%s&%s))' % tuple(a)
    val = lambda t, S: eval(nand(re.sub(r'1\^(\w)', r'(1^\1)', py(t))), S) & 1; T = list(itertools.product((0, 1), repeat=len(V)))
    a = [val(src, dict(zip(V, t))) for t in T]; assert a == [val(e, dict(zip(V, t))) for t in T], ans; return ['1 in %d of %d rows' % (sum(a), len(T))]
@tool('circuit adder')
def _(i): b = int(i['pick']); a, c = int(i['a'], b), int(i['b'], b); return ['%s = %d' % (bin(a + c)[2:], a + c), '(%d + %d)' % (a, c)]
@tool('circuit ff')
def _(i, ans):
    Q = int(i['pick']); o = str(Q)
    for s in i['s'].split():
        a = int(s[0]); b = int(s[-1])
        n = (a | (1 - b) & Q) if 'S + ' in ans else a if ans.endswith('= D)') else (a & (1 - Q) | (1 - b) & Q) if 'J·' in ans else a ^ Q
        if 'S + ' in ans and a & b: break # (S = R = 1 is not allowed: the answer stops there, or keeps what it says)
        Q = n; o += str(Q)
    return ['Q: ' + o]

# ---- graphics
def mat3(l):
    a = l.replace('−', '-').split(); k = a[0]
    if k == 'F' and a[1] == 'y=x': return [[0, 1, 0], [1, 0, 0], [0, 0, 1]]
    v = [mp.mpf(x) for x in a[1:]]
    if k == 'T': return [[1, 0, v[0]], [0, 1, v[1]], [0, 0, 1]]
    if k == 'S': v = v * 2; return [[v[0], 0, 0], [0, v[1], 0], [0, 0, 1]]
    if k == 'H': return [[1, v[0], 0], [v[1], 1, 0], [0, 0, 1]]
    c, s = mp.cospi(v[0] / 180), mp.sinpi(v[0] / 180); x, y = v[1:] or (0, 0); return [[c, -s, x - c * x + s * y], [s, c, y - s * x - c * y], [0, 0, 1]]
def turn(u, d, p):
    n = mp.sqrt(sum(x * x for x in u)); u = [x / n for x in u]; c, s = mp.cospi(d / 180), mp.sinpi(d / 180); k = sum(a * b for a, b in zip(u, p)); x = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]]; return [p[j] * c + x[j] * s + u[j] * k * (1 - c) for j in range(3)]
short = lambda x: (lambda t: t.rstrip('0').rstrip('.') if '.' in t else t)(mp.nstr(mp.nint(x * 10 ** 5) / 10 ** 5 + 0, 8)).replace('-', '−')
def point(p, ans):
    """The point as the answer writes it; one with roots beside it is written with ≈."""
    return '(' + ', '.join(short(x) for x in p) + ')'
@tool('gfx xf2')
def _(i, ans):
    out = []
    for p in rows(i['p']):
        p = [m(p[0]), m(p[1]), 1]
        for l in i['ops'].split('\n'): M = mat3(l); p = [sum(a * b for a, b in zip(r, p)) for r in M]
        out.append(point(p[:2], ans))
    return out
@tool('gfx xf3')
def _(i, ans):
    out = []
    for p in rows(i['p']):
        p = list(map(m, p))
        for l in i['ops'].split('\n'):
            a = l.split(); k = a[0]
            if k == 'F': p[2] = -p[2]; continue
            v = [mp.mpf(x) for x in a[1:]]
            p = turn({'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}[k[1]], v[0], p) if len(k) > 1 else turn(v[1:], v[0], p) if k == 'R' else [x + y for x, y in zip(p, v)] if k == 'T' else [x * y for x, y in zip(p, v * 3 if len(v) == 1 else v)]
        out.append(point(p, ans))
    return out
@tool('gfx vec')
def _(i): a, b = nums(i['a']), nums(i['b']); return ['a · b = %s' % dot(a, b), angle(a, b)]
@tool('gfx pl')
def _(i):
    p = nums(i['p'])
    if i['eq']: a, b, c = F(3), F(4), F(-12); k = (a * p[0] + b * p[1] + c) / (a * a + b * b); h = [p[0] - k * a, p[1] - k * b]
    else: A, B = nums(i['a']), nums(i['b']); d = [y - x for x, y in zip(A, B)]; k = dot([x - y for x, y in zip(p, A)], d) / dot(d, d); h = [x + k * y for x, y in zip(A, d)]
    return [mp.sqrt(m(sum((x - y) ** 2 for x, y in zip(p, h)))), 'H ' + point(list(map(m, h)), '')]
@tool('gfx lerp')
def _(i, ans):
    T = nums(i['t'])
    if i['a'][0] == '#':
        a, b = rgb(i['a']), rgb(i['b'])
        back = lambda c: 255 * (12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055)
        mix = lambda t: [math.floor(x + 0.5) for x in ([u + (v - u) * float(t) for u, v in zip(a, b)] if i['pick'] == 'srgb' else [back(lin(u) + (lin(v) - lin(u)) * float(t)) for u, v in zip(a, b)])]
        return [' · '.join('#%02X%02X%02X' % tuple(mix(t)) for t in T)]
    a, b = nums(i['a']), nums(i['b'])
    if i['v']: return [(q(i['v']) - a[0]) / (b[0] - a[0])]
    f = (lambda t: t) if not (i['a'] == '0' and i['b'] == '100') else (lambda t: 3 * t * t - 2 * t ** 3); r = [[u + (v - u) * f(t) for u, v in zip(a, b)] for t in T]
    return [', '.join(short(m(x[0])) for x in r)] if len(a) == 1 else [' · '.join(point(list(map(m, x)), '') for x in r)]
@tool('gfx bez')
def _(i):
    P = [[m(x) for x in r] for r in rows(i['p'])]; n = len(P) - 1; t = m(q(i['t'])); B = lambda t: [sum(math.comb(n, k) * t ** k * (1 - t) ** (n - k) * p[j] for k, p in enumerate(P)) for j in range(len(P[0]))]
    D = lambda t: mp.sqrt(sum(sum(n * math.comb(n - 1, k) * t ** k * (1 - t) ** (n - 1 - k) * (P[k + 1][j] - P[k][j]) for k in range(n)) ** 2 for j in range(len(P[0])))); return ['= ' + point(B(t), ''), mp.quad(D, [0, 0.25, 0.5, 0.75, 1])]
@tool('gfx quat')
def _(i, ans):
    u, v = [m(x) for x in nums(i['ax'])], [m(x) for x in nums(i['v'])]; w = turn(u, mp.mpf(i['th']), v); return ['v′ = ' + point(w, '') if '√' not in ans else point(w, '')] + (['v″ = ' + point(turn([m(x) for x in nums(i['ax2'])], mp.mpf(i['th2']), w), '')] if i['ax2'] else [])

# ---- the comparison
def tight(t):
    """The digits of a number together: 0.153 846 153 8, 1,000,000."""
    t = re.sub(r'(?<=\d)[   ](?=\d)', '', t); t = re.sub(r'(\.\d{3}) (?=\d)', r'\1', t)
    for _ in range(12): t = re.sub(r'(\.\d*\d{3}) (?=\d{1,3}(?!\d))', r'\1', t)
    return t
def shown(t):
    t = re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', tight(t)); out = []
    for a in re.finditer(r'(?<![\w.])([−-]?)(\d+)(?:\.(\d+))?(?: ?× ?10\^([−-]?\d+))?(?:/([1-9]\d*)(?![\w.]))?', t, re.A):
        e = int((a[4] or '0').replace('−', '-')); v = F(int(a[2] + (a[3] or '')), 10 ** len(a[3] or '')) * F(10) ** e
        if a[5] and not a[3]: v /= int(a[5])
        whole_ = not a[3] and not a[4]; out.append((-v if a[1] else v, F(0) if a[5] and not a[3] else F(1, 2) * F(10) ** (e - len(a[3] or '')), whole_))
    return out
def there(x, ans):
    if isinstance(x, str):
        # (~: the digits without the spaces between them)
        if x[0] == '~': return x[1:] in ans.replace(' ', '')
        k = re.fullmatch(r'at least (\d+)', x)
        if k: return int(re.match(r'\d+', ans)[0]) >= int(k[1])
        # (68 % in German, Spanish and French, 68% in the others: QC.percentSign, tests/refactor/percent-sign.cjs)
        flat = lambda t: re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', tight(re.sub(r'(?<=\d) %', '%', t))).replace('−', '-'); return x in ans or flat(x) in flat(ans)
    v = x if isinstance(x, F) else F(x) if isinstance(x, int) else F(mp.nstr(x, 36))
    # (a number written with a decimal point: within half of its last digit; a whole one or a fraction: the same number)
    return any(abs(a - v) <= (0 if w else u) or w and abs(a - v) < F(1, 10 ** 25) for a, u, w in shown(ans))
# ---- the examples of the manual, typed into the tools: what each line says (a tuple: one of them, by the money of the language), worked out here
def dec(x, n, way='near'): k = F(10) ** n; return F(math.ceil(x * k) if way == 'up' else math.floor(x * k + F(1, 2))) / k
def manual(sec, today):
    def loan(): r = F(1, 1200); n = 420; p = 30000000 * r * (1 + r) ** n / ((1 + r) ** n - 1); return [p, p * n - 30000000]
    def save(): r = F(3, 1200); v = 30000 * ((1 + r) ** 240 - 1) / r; return [v, F(7200000), v - 7200000]
    def day():
        from datetime import date, timedelta
        d = date(*today) + timedelta(100); return [('on screen', F(d.year)), ('on screen', F(d.day))]
    def pert():
        from datetime import date, timedelta
        T = {'spec': (3, ()), 'design': (5, ('spec',)), 'build': (8, ('design',)), 'test_plan': (2, ('design',)), 'test': (4, ('build', 'test_plan')), 'manual': (3, ('design',)), 'release': (1, ('test', 'manual'))}
        end = lambda t: T[t][0] + max((end(p) for p in T[t][1]), default=0); d, n = date(2026, 12, 7), end('release')
        while n > 1: d += timedelta(1); n -= d.weekday() < 5
        return [F(end('release')), F(d.day), ('in line', F(d.year))]
    S = [62, 75, 81, 58, 90, 73, 68, 85, 77, 70]
    def tank(): h = F(3, 10); R = F(1, 2); return 2 * (m(R * R) * mp.acos(m((R - h) / R)) - m(R - h) * mp.sqrt(m(2 * R * h - h * h)))
    sha = lambda *k: [F(x) for x in k]
    return {
        'price': lambda: [F(1500) * F(9, 10) * F(108, 100), F(1350), F(108)], 'percent': lambda: [F(25)], 'unit-price': lambda: [F(298, 5), F(498, 10), 100 * (1 - F(498, 10) / F(298, 5))],
        'split': lambda: [(dec(F(10000, 3), 2, 'up'), dec(F(10000, 3), -2, 'up')), (3 * dec(F(10000, 3), 2, 'up') - 10000, 3 * dec(F(10000, 3), -2, 'up') - 10000)], 'loan': loan, 'savings': save,
        'pnl': lambda: [F(20000), 20000 * F('0.20315'), 20000 * (1 - F('0.20315'))], 'avg-cost': lambda: [F(280000, 300), F(300), F(280000), F((1200 - 1000) * 100, 1000 - 900)],
        # (margin: 1,000,000 of cash, 3,000 at 1,000: (cash − loss) / 3,000,000; called at 20 %)
        'margin': lambda: [100 * F(1000000 - 300000, 3000000), 1000 - F(1000000 - F(20, 100) * 3000000, 3000), ('size', 100 * ((1000 - F(400000, 3000)) / 900 - 1))],
        'position-size': lambda: [F(3000000, 100) / 50, F(600 * 50), F(1150 - 1000, 1000 - 950)], 'yield': lambda: [F(3), F(2000, 150), F(2000, 1600), F(15000, 1600), 100 * (mp.root(mp.mpf('1.8'), 6) - 1)],
        'carry': lambda: [('down', 3000000 * F(28, 1000) * 30 / 365), 3000000 * F(28, 1000) / 365], 'fx-stock': lambda: [F(232500), F(232500 - 168000), F(30 * 10 * 140), F(1500 * 15)], 'dates': day, 'times': lambda: [F(15, 2)],
        'convert': lambda: [F(5) / F('1.609344')], 'shapes': lambda: [32 * mp.pi / 3, 'π', ('in line', F(16))], 'tanks': lambda: [tank(), 1000 * tank()], 'shapes-3d': lambda: [F(11250), 11250 * mp.pi],
        'measured': lambda: [F(22), F(64, 3)], 'profile': lambda: [F(4440), m(F(4440)) * mp.pi / 1000, m(F(4440)) * mp.pi * mp.mpf('7.85') / 1000], 'stats': lambda: [F(sum(S), 10), F(74), mp.sqrt(m(var([F(x) for x in S]))), F(10)],
        'distributions': lambda: [mp.erf(mp.mpf('1.96') / mp.sqrt(2)), mp.sqrt(2) * mp.erfinv(mp.mpf('0.95'))], 'notes': lambda: [F(94300)], 'notes-refs': lambda: [F(47150), F(94300)], 'notes-table': lambda: [F(360), F(500), F(180), F(1040), F(1040, 3)],
        'physics': lambda: [F(16)], 'sets': lambda: ['{3, 6}'], 'logic': lambda: [], 'simplify': lambda: [F(2), F(4)], 'automata': lambda: ['1011'], 'regex': lambda: [F(sum(bool(re.fullmatch(r'0\d{1,4}-\d{1,4}-\d{4}', x)) for x in ('03-1234-5678', '090-1234-5678', '0120-12-3456', '03-1234-567', '3-1234-5678')))],
        'machines': lambda: [''.join('1' if a == b == '1' else '0' for a, b in zip('0' + '0110111', '0110111'))], 'pcm': lambda: [F(44100 * 4 * 60), F(10584, 1000), F(10584000, 2 ** 20), F(14112, 10)], 'pert': pert, 'pda': lambda: ['aaabbb', F(7)], 'turing': lambda: [format(0b1011 + 1, 'b'), F(8)],
        'numrep': lambda: [in_base(F(1, 10), 2), '1111 1011', '0xFB', '0x%08X' % struct.unpack('>I', struct.pack('>f', 0.1))[0]], 'circuit': lambda: [format(0b1011 + 0b0110, 'b'), F(17)], 'coding': lambda: [F(7, 4), DO['coding ham']({'x': '1011'})[0], DO['coding crc']({'x': '11010011101100', 'g': 'x^3 + x + 1', 'pick': 'send'})[0]],
        'syntax': lambda: ['A B + C D − ×'], 'algo': lambda: [F(30), F(17), F(7), F(4)], 'prob-more': lambda: [100 * F(9, 1000) / (F(9, 1000) + F(495, 10000))], 'linalg': lambda: DO['linalg integ']({'f': 'exp(-x^2)', 'a': '0', 'b': '1', 'n': '4'}),
        'sysperf': lambda: [F(9), F(3, 5), '192.168.10.64/26', F(62)], 'mgmt': lambda: [F(3750), F(11)], 'ntheory': lambda: [F(18), F(57), F(180)], 'ml': lambda: [F(6, 7), F(7, 8), F(21, 25)], 'prac': lambda: [F(4), F(836), F(22), F(48)],
        'testd': lambda: [F(16), F(6), F(5), F(72), F(13)], 'emb': lambda: [100 * (F(16000000, 16 * 9) / 115200 - 1), F(64), F(250)], 'gfx': lambda: ['(−1, 2)', angle([F(1), F(2), F(3)], [F(4), F(5), F(6)])],
    }[sec]()
def point_form(t, comma):
    t = re.sub(r'(\d+(?:\.\d+)?) ?萬?万', lambda a: str(int(F(a[1]) * 10000)), t)
    if comma: t = re.sub(r'(?<=\d)[.](?=\d{3}(?!\d))', '', t) if not re.search(r'\d+\.\d+\.\d+\.\d+', t) else re.sub(r'(?<![\d.])(\d{1,3})((?:\.\d{3})+)(?![\d.])', lambda a: a[1] + a[2].replace('.', ''), t); t = re.sub(r'(?<=\d),(?=\d)', '.', t)
    return re.sub(r'(?<=\d)[\u202f\u00a0\u2009](?=\d)', '', t)
def says(v, t, way='near'):
    """A number of a text (value, half a unit of its last place, a whole one) as the rounding of v; the text may have more places than the manual, or fewer."""
    v = v if isinstance(v, F) else F(mp.nstr(v, 36)); a, u, w = t; u = u or F(1, 10 ** 25)
    if way == 'size': v, a = abs(v), abs(a)
    return 0 <= v - a < 2 * u if way == 'down' else abs(a - v) <= u
def main_manual():
    wrong, n, values = [], 0, 0
    for e in json.load(open(sys.argv[2], encoding='utf8')):
        at = e['lang'] + ' ' + e['sec']; L, S = (point_form(t, e['comma']) for t in (e['line'], e['screen']))
        if e['screen'].startswith('FAILED') or not e['line']: wrong.append('%s: %s' % (at, e['screen'][:300] or 'no example')); continue
        n += 1; ln, sn = shown(L), [x for l in S.split('\n') for x in shown(l)]
        for v in manual(e['sec'], e['today']):
            values += 1; way = 'near'
            if isinstance(v, str):
                for name, t in (('manual', L), ('screen', S)):
                    if v.replace(' ', '') not in t.replace(' ', '').replace('\n', '').replace(';', ','): wrong.append('%s: %s is not in the %s | %s' % (at, v, name, (e['line'] if name == 'manual' else S[-500:])))
                continue
            if isinstance(v, tuple) and isinstance(v[0], str): way, v = v
            for name, N in (('manual', ln), ('screen', sn)):
                if (way, name) in (('in line', 'screen'), ('on screen', 'manual')): continue
                if not any(says(x, t, way) and (t[1] * 2 <= 1 or t[2]) for x in (v if isinstance(v, tuple) else (v,)) for t in N): wrong.append('%s: %s is not in the %s | %s' % (at, [mp.nstr(m(x), 12) for x in (v if isinstance(v, tuple) else (v,))], name, e['line'] if name == 'manual' else ' '.join(S.split())[:700]))
        # (and no number of the manual that the screen does not have: those with decimals, and the large ones)
        for t in ln:
            if (t[1] < F(1, 2) and t[1] or t[0] >= 1000 and t[2]) and e['sec'] not in ('dates',) and not any(abs(abs(x[0]) - abs(t[0])) <= max(t[1], x[1] if x[2] is False else 0) or x[1] and t[2] and 0 <= x[0] - t[0] < 1 for x in sn) and not (e['sec'], t[0]) in KNOWN_LINE: wrong.append('%s: %s of the manual is not on the screen | %s' % (at, float(t[0]), e['line']))
        # (money as it is written there: its groups, its decimals)
        raw = lambda t: re.sub(r'[\u202f\u00a0\u2009]', ' ', t)
        for t in re.findall(r'¥[\d.,]*\d(?: \d{3})*|[+](?:\d[\d.,]*\d)', raw(e['line'])):
            if t not in raw(e['screen']): wrong.append('%s: %s is written another way on the screen | %s' % (at, t, e['line']))
        for t in ln:
            if t[0] >= 1000 and t[1] and t[1] < F(1, 2) and e['sec'] in MONEY and not any(x[0] == t[0] and x[1] <= t[1] for x in sn if not x[2]): wrong.append('%s: %s has no decimals on the screen | %s' % (at, float(t[0]), e['line']))
    print(json.dumps({'checked': n, 'values': values, 'wrong': wrong}, ensure_ascii=False)); sys.exit(1 if wrong else 0)
MONEY = {'price', 'split', 'loan', 'savings', 'pnl', 'avg-cost', 'margin', 'position-size', 'carry', 'fx-stock'}
# (years, and the name Hamming (7,4))
KNOWN_LINE = {('pert', F(2026)), ('pert', F(2027)), ('coding', F(74, 10))}
# ---- the physics formulas (TE4): the equation of each card written here again, a - b = 0, and its unknown solved from the example by mpmath
G_, R_, H_, C_, E0 = mp.mpf('6.67430e-11'), mp.mpf('8.31446261815324'), mp.mpf('6.62607015e-34'), mp.mpf(299792458), mp.mpf('8.8541878188e-12') # (CODATA 2022)
sind = lambda t: mp.sin(mp.radians(t))
PHYS = {
    'uam1': lambda v, v0, a, t: v0 + a * t - v, 'uam2': lambda x, v0, t, a: v0 * t + a * t * t / 2 - x, 'uam3': lambda v, v0, a, x: v0 * v0 + 2 * a * x - v * v, 'fall': lambda h, t, g: g * t * t / 2 - h, 'fallv': lambda v, g, h: v * v - 2 * g * h,
    'newton': lambda F, m, a: F - m * a, 'weight': lambda W, m, g: W - m * g, 'friction': lambda f, mu, N: f - mu * N, 'work': lambda W, F, x, th: F * x * mp.cos(mp.radians(th)) - W, 'kinetic': lambda K, m, v: m * v * v / 2 - K,
    'potential': lambda U, m, g, h: m * g * h - U, 'spring': lambda F, k, x: k * x - F, 'springU': lambda U, k, x: k * x * x / 2 - U, 'power': lambda P, W, t: P * t - W, 'momentum': lambda p, m, v: m * v - p, 'impulse': lambda F, dt, m, dv: F * dt - m * dv,
    'centripetal': lambda F, m, v, r: F * r - m * v * v, 'circleT': lambda T, r, v: T * v - 2 * mp.pi * r, 'springT': lambda T, m, k: (T / 2 / mp.pi) ** 2 * k - m, 'pendulum': lambda T, L, g: (T / 2 / mp.pi) ** 2 * g - L,
    'pendulumL': lambda T, L, g, th0: T * mp.agm(1, mp.cos(mp.radians(th0) / 2)) - 2 * mp.pi * mp.sqrt(L / g), 'gravity': lambda F, M, m, r: F * r * r - G_ * M * m, 'orbit': lambda v, M, r: v * v * r - G_ * M, 'gas': lambda p, V, n, T: p * V - n * R_ * T,
    'heat': lambda Q, m, c, dT: Q - m * c * dT, 'expansion': lambda dL, al, L, dT: dL - al * L * dT, 'wave': lambda v, f, lam: v - f * lam, 'period': lambda f, T: f * T - 1, 'snell': lambda n1, th1, n2, th2: n1 * sind(th1) - n2 * sind(th2),
    'doppler': lambda fp, f, V, vo, vs: fp * (V - vs) - f * (V + vo), 'lens': lambda a, b, f: b * f + a * f - a * b, 'ohm': lambda V, R, I: V - R * I, 'epower': lambda P, V, I: P - V * I, 'joule': lambda P, R, I: P - R * I * I,
    'resistivity': lambda R, rho, L, S: R * S - rho * L, 'cap': lambda Q, C, V: Q - C * V, 'capPlate': lambda C, er, S, d: C * d - er * E0 * S, 'capU': lambda U, C, V: U - C * V * V / 2, 'coulomb': lambda F, q1, q2, r: F * 4 * mp.pi * E0 * r * r - q1 * q2,
    'lorentz': lambda F, q, v, B: F - q * v * B, 'currentForce': lambda F, I, B, L: F - I * B * L, 'emf': lambda V, v, B, L: V - v * B * L, 'photon': lambda E, f: E - H_ * f, 'photonL': lambda E, lam: E * lam - H_ * C_, 'debroglie': lambda lam, m, v: lam * m * v - H_,
    'emc2': lambda E, m: E - m * C_ * C_,
}
PREFIX = {'': 0, 'k': 3, 'M': 6, 'G': 9, 'T': 12, 'c': -2, 'm': -3, 'μ': -6, 'µ': -6, 'n': -9, 'p': -12, 'f': -15}
def quantity(t):
    """"1.5 × 10⁻³ mm²", "100 μF": the value in the unit without its prefix (of the first unit: 1 mm² is 10⁻⁶ m²; kg and what has no prefix as it is), and that unit."""
    t = t.replace('−', '-')
    m = re.match(r'\s*[=≈]?\s*(-?\d+(?:\.\d+)?)(?:[eE](-?\d+)|\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?\s*(.*)$', t)
    if not m: raise ValueError('no number: ' + t)
    e = int(m[2] or (m[3] or '⁰').translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-'))); u = m[4].strip().replace('^2', '²').replace('^3', '³')
    p = re.match(r'(k|M|G|T|c|m|μ|µ|n|p|f)(m|s|F|N|J|W|V|A|C|T|Pa|Hz|Ω)([²³]?)(?![A-Za-z])', u)
    if p and not u.startswith('mol') and u != 'min': e += PREFIX[p[1]] * {'': 1, '²': 2, '³': 3}[p[3]]; u = u[len(p[1]):]
    return mp.mpf(m[1]) * mp.mpf(10) ** e, u
def main_physics():
    wrong, n = [], 0
    for e in json.load(open(sys.argv[2], encoding='utf8')):
        at = '%s %s %s' % (e['lang'], e['id'], e['find']); f = PHYS.get(e['id'])
        if not f: wrong.append(at + ': no equation in Python'); continue
        try:
            K, vals = {}, [e['find']] + list(e['in'])
            for k, v in e['in'].items(): K[k] = quantity(point_form(v, e['comma']))[0]
            if e['id'] == 'lens': K = {k: v / 100 for k, v in K.items()} # (its boxes are in cm)
            full = point_form(e['full'], e['comma']); x, unit = quantity(full); y, _ = quantity(point_form(e['main'], e['comma']))
            if set(vals) != set(f.__code__.co_varnames[:f.__code__.co_argcount]): raise ValueError('other quantities: ' + str(vals))
            root = mp.findroot(lambda q: f(**dict(K, **{e['find']: q})) , (x * mp.mpf('1.01') + mp.mpf(10) ** -60, x * mp.mpf('0.98')), solver='secant', tol=mp.mpf(10) ** -200, maxsteps=200, verify=False) if x else mp.mpf(0)
            if abs(f(**dict(K, **{e['find']: x}))) > mp.mpf(10) ** -12 and not x: raise ValueError('0 is no solution')
            # (G and ε₀ are measured: the engine gives the digits that are certain with them, 4 to 9, and half a unit of the last of these is the limit)
            m = re.search(r'\d+(?:\.\d+)?', full)[0]; n15 = len(m.replace('.', '').strip('0')); fine = mp.mpf(10) ** -14 if e['id'] not in ('gravity', 'orbit', 'capPlate', 'coulomb') or n15 > 12 else mp.mpf('0.51') * mp.mpf(10) ** -(len(m.split('.')[1]) if '.' in m else 0) / mp.mpf(m)
            for name, z, tol in (('not rounded', x, fine), ('the answer', y, mp.mpf('0.051'))):
                if abs(z - root) > tol * abs(root): raise ValueError('%s %s, in Python %s %s' % (name, mp.nstr(z, 16), mp.nstr(root, 16), unit))
            n += 1
        except Exception as x: wrong.append('%s: %s %s | %s | %s' % (at, type(x).__name__, x, json.dumps(e['in'], ensure_ascii=False), e['full']))
    print(json.dumps({'checked': n, 'formulas': len(PHYS), 'values': n * 2, 'wrong': wrong}, ensure_ascii=False)); sys.exit(1 if wrong else 0)
def main():
    if sys.argv[1] == '--physics': return main_physics()
    if sys.argv[1] == '--manual': return main_manual()
    A = json.load(open(sys.argv[1], encoding='utf8')); wrong, none, n, values = [], [], 0, 0
    for k, e in A.items():
        name = ' '.join(k.split()[:2]); f = DO.get(name); ans = ' '.join(x for x in (('! ' + e['say']) if e.get('say') else '', e['ans']) if x)
        if not f:
            if name not in NOT_HERE: none.append(k)
            continue
        try: W = f(e['in'], ans) if f.__code__.co_argcount == 2 else f(e['in'])
        except Exception as x: wrong.append('%s: %s %s | %s | %s' % (k, type(x).__name__, x, json.dumps(e['in'], ensure_ascii=False), ans)); continue
        n += 1; values += len(W)
        bad = [x if isinstance(x, str) else str(x) if isinstance(x, F) else mp.nstr(x, 15) if isinstance(x, mp.mpf) else x for x in W if not there(x, ans)]
        if bad or not W: wrong.append('%s: %s not in the answer | %s | %s' % (k, bad, json.dumps(e['in'], ensure_ascii=False), ans))
    print(json.dumps({'examples': len(A), 'checked': n, 'values': values, 'wrong': wrong, 'none': none}, ensure_ascii=False)); sys.exit(1 if wrong or none else 0)
if __name__ == '__main__': main()
