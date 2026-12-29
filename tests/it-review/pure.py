# The lines of pure.cjs, each worked out here by another way; says what is not the same (exit code 1). mpmath, and scipy for the linear programs (without it they are counted as not asked).
import sys, json, math, struct, ipaddress, binascii, colorsys, zoneinfo, heapq, itertools
from fractions import Fraction as Fr
from datetime import datetime, timedelta, timezone
from collections import Counter
import mpmath as mp
mp.mp.dps = 40
try: from scipy.optimize import linprog
except ImportError: linprog = None
D = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
def near(a, b, rel=1e-9, ab=1e-300): return abs(mp.mpf(a) - mp.mpf(b)) <= max(rel * abs(mp.mpf(b)), ab)
def num(x): return float(x)
def prime(n):
    if n < 2: return False
    i = 2
    while i * i <= n:
        if n % i == 0: return False
        i += 1 if i == 2 else 2
    return True
def rank(M):
    M = [r[:] for r in M]; r = 0
    for c in range(len(M[0])):
        p = next((i for i in range(r, len(M)) if M[i][c]), None)
        if p is None: continue
        M[r], M[p] = M[p], M[r]
        for i in range(r + 1, len(M)):
            f = M[i][c] / M[r][c]; M[i] = [x - f * y for x, y in zip(M[i], M[r])]
        r += 1
    return r
def det(M):
    n = len(M); s = Fr(0)
    for p in itertools.permutations(range(n)):
        v = Fr(1); inv = sum(p[i] > p[j] for i in range(n) for j in range(i + 1, n))
        for i in range(n): v *= M[i][p[i]]
        s += -v if inv % 2 else v
    return s
def check(k, a, r):
    if k == 'powmod': return int(r) == pow(int(a[0]), int(a[1]), int(a[2]))
    if k == 'egcd': x, y = int(a[0]), int(a[1]); g, s, t = map(int, r); return g == math.gcd(x, y) and s * x + t * y == g
    if k == 'isqrt': return int(r) == math.isqrt(int(a[0]))
    if k == 'factor':
        p = 1
        for q, e in r: p *= int(q) ** e
        return p == int(a[0]) and all(prime(int(q)) for q, e in r)
    if k == 'prime': return r == prime(int(a[0])) if int(a[0]) < 10 ** 13 else None
    if k == 'base':
        t, B, C = a; neg = t.startswith('-'); t = t.lstrip('-'); w, _, f = t.partition('.')
        v = Fr(int((w + f) or '0', B), B ** len(f)); n, W, pre, rep, cut = r
        if n != (neg and v != 0): return False
        x = Fr(int(W, C)) + (Fr(int(pre, C), C ** len(pre)) if pre else 0)
        if rep: x += Fr(int(rep, C), C ** len(pre) * (C ** len(rep) - 1))
        return abs(x - v) < Fr(1, C ** 990) if cut else x == v
    if k == 'compl':
        v, n = int(a[0]), a[1]; M = 1 << n; H = 1 << (n - 1); b = lambda x: format(x, '0%db' % n)
        return r == [b(v) if 0 <= v < M else None, b(v % M) if -H <= v < H else None, b(v if v >= 0 else ~(-v) % M) if -H < v < H else None, (b(v) if v >= 0 else b(H + -v)) if -H < v < H else None, b(v % M)]
    if k == 'complread':
        s = a[0]; n = len(s); u = int(s, 2); H = 1 << (n - 1); neg = u >= H
        return list(map(int, r)) == [u, u - 2 * H if neg else u, -(2 * H - 1 - u) if neg else u, -(u - H) if neg else u]
    if k == 'ieee':
        t, F = a; e, f = {'half': (5, 10), 'single': (8, 23), 'double': (11, 52)}[F]; neg = t.startswith('-'); v = abs(Fr(t)) # (rounded here to the nearest of all patterns)
        lo, hi = 0, ((1 << e) - 1) << f
        def val(p):
            E, M = p >> f, p & ((1 << f) - 1); bias = (1 << (e - 1)) - 1
            return Fr(M + ((1 << f) if E else 0)) * Fr(2) ** ((E or 1) - bias - f)
        while hi - lo > 1:
            m = (lo + hi) // 2
            if val(m) <= v: lo = m
            else: hi = m
        d = v - val(lo), val(hi) - v
        p = lo if d[0] < d[1] or (d[0] == d[1] and lo % 2 == 0) else hi
        w = r[1:]; ok = int(w, 2) == p and (r[0] == '1') == neg
        if F == 'double' and ok: ok = struct.unpack('>Q', struct.pack('>d', float(Fr(t)) if v < Fr(2) ** 1024 else math.inf * (-1 if neg else 1)))[0] == int(r, 2) or v == 0 or (p == ((1 << e) - 1) << f)
        return ok
    if k == 'ieeeval':
        h, F = a; x = struct.unpack({'half': '>e', 'single': '>f', 'double': '>d'}[F], int(h, 2).to_bytes(len(h) // 8, 'big'))[0]
        if r[1] == 'nan': return x != x
        if r[1] == 'inf': return math.isinf(x) and (x < 0) == r[0]
        return Fr(x) == Fr(int(r[1]), int(r[2])) * (-1 if r[0] else 1)
    if k == 'zoned':
        t = a[0]; d = t.lstrip('-'); s = 'D' if t[0] == '-' else 'C'; pk = d + s; pk = pk if len(pk) % 2 == 0 else '0' + pk
        return r == [''.join('F' + c for c in d[:-1]) + s + d[-1], pk, t, t]
    if k == 'net4':
        n = ipaddress.ip_network(a[0] + '/' + str(a[1]), strict=False); lo, hi = int(n.network_address), int(n.broadcast_address); p = a[1]
        return r == [lo, hi, int(n.netmask), n.num_addresses if p >= 31 else n.num_addresses - 2, lo if p >= 31 else lo + 1, hi if p >= 31 else hi - 1]
    if k == 'blocks': return r == [[int(n.network_address), n.prefixlen] for n in ipaddress.summarize_address_range(ipaddress.ip_address(a[0]), ipaddress.ip_address(a[1]))]
    if k == 'net6':
        n = ipaddress.ip_network(a[0] + '/' + str(a[1]), strict=False); v = ipaddress.ip_address(a[0])
        return (r[0] == v.compressed or v.ipv4_mapped is not None) and r[1:] == [v.exploded, str(int(n.network_address)), str(int(n.broadcast_address)), 'true']
    if k == 'time':
        z, s = a; tz = zoneinfo.ZoneInfo(z) if '/' in z or z == 'UTC' else timezone(timedelta(minutes=-210 if z == '-03:30' else 540)); t = datetime.fromtimestamp(0, timezone.utc) + timedelta(seconds=s); u = t.astimezone(tz); o = u.utcoffset().total_seconds()
        if o % 60: return None
        return r[0] == o / 60 and r[1].replace('Z', '+00:00') == u.isoformat() and r[2] == str(s)
    if k == 'intin':
        t, w = a; v = int(t, 0) if not t.lstrip('-').isdigit() else int(t); ok = -(1 << (w - 1)) <= v < (1 << w)
        return (isinstance(r, dict) and 'fit' in r['error']) if not ok else r == str(v % (1 << w))
    if k == 'crc32': return r == binascii.crc32(bytes(a))
    if k == 'colour':
        lin = lambda x: x / 255 / 12.92 if x / 255 <= 0.04045 else ((x / 255 + 0.055) / 1.055) ** 2.4
        L = lambda c: 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); x, y = L(a[0]), L(a[1]); h, l, s = colorsys.rgb_to_hls(*(v / 255 for v in a[0]))
        return near(r[0], (max(x, y) + .05) / (min(x, y) + .05)) and min(abs(r[1] - h * 360), 360 - abs(r[1] - h * 360)) < 1e-9 and abs(r[2] - s) < 1e-9 and abs(r[3] - l) < 1e-9
    if k == 'crc':
        d, g = a; n = len(g) - 1; v = int(d, 2) << n; G = int(g, 2)
        while v.bit_length() > n: v ^= G << (v.bit_length() - n - 1)
        return r == format(v, '0%db' % n)
    if k == 'ham': d = list(map(int, a[0])); c = [d[0] ^ d[1] ^ d[3], d[0] ^ d[2] ^ d[3], d[0], d[1] ^ d[2] ^ d[3], d[1], d[2], d[3]]; return r == [''.join(map(str, c)), a[0], a[1]]
    if k == 'huff':
        c = Counter(a[0]); n = len(a[0]); H = -sum(v / n * math.log2(v / n) for v in c.values()); h = sorted(c.values()); cost = 0
        while len(h) > 1: x = heapq.heappop(h); y = heapq.heappop(h); cost += x + y; heapq.heappush(h, x + y)
        cs = r[1]; got = sum(c[s] * len(w) for s, w in cs.items())
        return abs(r[0] - H) < 1e-9 and dict(map(tuple, r[2])) == dict(c) and got == (cost or n) and not any(x != y and y.startswith(x) for x in cs.values() for y in cs.values())
    if k == 'rle': return r == a[0]
    if k == 'luhn': s = a[0] + r; return sum(sum(divmod(int(x) * (1 + i % 2), 10)) for i, x in enumerate(reversed(s))) % 10 == 0
    if k == 'parity': return r == [[], [], [a[2]], [a[3]]]
    if k == 'det': M = [[Fr(x) for x in q] for q in a]; d = det(M); return Fr(int(r[0]), int(r[1])) == d and r[2] == rank(M)
    if k == 'normal': z, p, q = a; P = lambda x: mp.erfc(-mp.mpf(x) / mp.sqrt(2)) / 2; return near(r[0], mp.erfc(z), 1e-7) and near(r[1], P(z), 1e-7) and near(P(r[2]), p, 1e-8) and near(P(r[3]), q, 1e-8)
    if k == 'binom': c, n, p = a; q = mp.mpf(p); v = mp.betainc(n - c, c + 1, 0, 1 - q, regularized=True) if c < n else 1; return near(r, v, 1e-7) or (v < 1e-290 and float(r) < 1e-290)
    if k == 'erlang':
        c, x = a; t = [mp.mpf(x) ** k / mp.factorial(k) for k in range(c + 1)]; B = t[-1] / sum(t); C = 1 if x >= c else t[-1] * c / (c - x) / (sum(t[:-1]) + t[-1] * c / (c - x)); return near(r[0], B, 1e-9) and near(r[1], C, 1e-9)
    if k == 'markov': return abs(sum(r) - 1) < 1e-9 and all(abs(sum(r[i] * a[i][j] for i in range(len(a))) - r[j]) < 1e-9 for j in range(len(a)))
    if k == 'irr': cf = list(map(int, a)); return len(r) == 1 and abs(sum(c / (1 + r[0]) ** t for t, c in enumerate(cf))) < 1e-5 * max(map(abs, cf)) # (one change of sign: one root)
    if k == 'lp':
        if linprog is None: return None
        s, c, cons = a; sg = -1 if s == 'max' else 1; A, b, E, f = [], [], [], []
        for v, o, x in cons: (E if o == '=' else A).append(v if o != '>=' else [-y for y in v]); (f if o == '=' else b).append(x if o != '>=' else -x)
        q = linprog([sg * v for v in c], A or None, b or None, E or None, f or None, method='highs')
        if q.status == 4: q = linprog([sg * v for v in c], A or None, b or None, E or None, f or None, method='highs', options={'presolve': False})
        return r == {2: 'infeasible', 3: 'unbounded'}.get(q.status) if q.status else isinstance(r, list) and abs(Fr(int(r[0]['n']), int(r[0]['d'])) - Fr(sg * q.fun)) < 1e-6
    if k == 'qm':
        n, on, dc = a; im = r['cover']; hit = lambda i: set(m for m in range(1 << n) if (m & ~i['m']) == i['b']); al = set(on) | set(dc); cov = set().union(*map(hit, im))
        every = [q for q in ({'b': b, 'm': m} for m in range(1 << n) for b in range(1 << n) if not b & m) if hit(q) <= al]; every = [q for q in every if not any(hit(q) < hit(w) for w in every)]
        less = any(set(on) <= set().union(*map(hit, c)) for c in itertools.combinations(every, len(im) - 1)) if len(im) > 1 else False
        return set(on) <= cov <= al and not less
    raise KeyError(k)
n, bad, no = Counter(), Counter(), Counter()
for l in sys.stdin:
    o = json.loads(l); k = o['name']; n[k] += 1
    try: ok = check(k, o['args'], o['r'])
    except Exception as e: ok = False; o['exc'] = repr(e)
    if ok is None: no[k] += 1
    elif not ok:
        bad[k] += 1
        if bad[k] <= 4: print('NOT THE SAME', json.dumps(o)[:600])
print(json.dumps({'asked': dict(n), 'notAsked': dict(no), 'wrong': dict(bad)}))
sys.exit(1 if bad else 0)
