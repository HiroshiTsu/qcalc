# Random programs of the pseudo-language of the FE exam: written as text for the tool (its signs in every form it reads), and run here by a second reading of the
# language (from the notation of IPA and the hint of the tool, not from its code): the value, the steps, the variables after every step, the line that stops.
#   python3 trace-gen.py SEED N a.json && node pure.cjs TREE a.json b.json && python3 trace-check.py a.json b.json 5      (TREE: the root of a checkout)
import random, json, sys, math
from decimal import Decimal, Context, ROUND_HALF_UP
R = random.Random(int(sys.argv[1])); N = int(sys.argv[2])
class Err(Exception):
    pass
U = object()   # undefined
class Stop(Exception): pass
# --- expressions: (kind, …), typed: 'i' int, 'r' real, 'b' bool, 's' string
PREC = {'or':1,'and':2,'≠':4,'≦':4,'≧':4,'<':4,'=':4,'>':4,'+':5,'-':5,'×':6,'÷':6,'mod':6,'商':6,'余り':6}
SAID = {'=': ['と等しい'], '≠': ['と等しくない'], '<': ['より小さい', '未満'], '>': ['より大きい'], '≦': ['以下'], '≧': ['以上']}
def text(e, up=0, right=False):
    k = e[0]
    if k == 'num': return e[2] if len(e) > 2 else str(e[1])
    if k == 'str': return '"%s"' % e[1]
    if k == 'bool': return 'true' if e[1] else 'false'
    if k == 'var': return e[1] + (R.choice(['の値', ' の値']) if R.random() < .04 else '')
    if k == 'idx': return '%s[%s]' % (e[1], (', ' if R.random()<.7 else ',').join(text(x) for x in e[2]))
    if k == 'len': return R.choice(['%s の要素数','%sの要素数']) % e[1]
    if k == 'len2': return '%s[%s]の要素数' % (e[1], text(e[2]))
    if k == 'call': return '%s(%s)' % (e[1], ', '.join(text(x) for x in e[2]))
    if k == 'arr': return '{' + ', '.join(text(x) for x in e[1]) + '}'
    if k == 'neg':
        t = R.choice(['−','-','－']) + text(e[1], 7); return '(' + t + ')' if up >= 7 or (up and R.random()<.3) else t
    if k == 'not':
        t = 'not ' + text(e[1], 7 if e[1][0] in ('bin',) else 3); return '(' + t + ')' if up > 3 else t
    if k == 'bin':
        op = e[1]; p = PREC[op]
        if op in ('商', '余り'): t = text(e[2], p) + sp('÷') + text(e[3], p, True) + R.choice([' の', 'の']) + op
        elif op in SAID and R.random() < .3: g = R.choice(['', ' ']); t = text(e[2], p) + R.choice([' が ', 'が', 'が ']) + text(e[3], p, True) + g + R.choice(SAID[op])
        else: t = text(e[2], p) + sp(op) + text(e[3], p, True)
        need = p < up or (p == up and right) or (p == 4 and up == 4)
        return '(' + t + ')' if need or R.random() < .05 else t
    raise Exception(k)
def sp(op):
    o = {'×':['×','*','＊'], '÷':['÷','/','／'], '≦':['≦','<=','＜＝'], '≧':['≧','>='], '≠':['≠','!=','<>'], '=':['=','＝','=='], '-':['-','−','－'], '+':['+','＋'], '<':['<','＜'], '>':['>','＞']}.get(op, [op])
    c = R.choice(o)
    return ' ' + c + ' ' if op in ('and','or','mod') or R.random() < .8 else c
def fmt(v):
    if v is U: return '未定義'
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, str): return '"' + v + '"'
    if isinstance(v, list): return '{' + ', '.join(fmt(x) for x in v[:40]) + (', …' if len(v) > 40 else '') + '}'
    if isinstance(v, int): return str(v).replace('-', '−')
    if v == int(v) and abs(v) < 2**53: return str(int(v)).replace('-', '−')
    d = Decimal(v); return js(float(d.quantize(Decimal(1).scaleb(d.adjusted() - 9), ROUND_HALF_UP, Context(prec=2000)))).replace('-', '−')
def js(x):   # a double as JavaScript writes it
    r = repr(x); sg = '-' if r[0] == '-' else ''; r = r.lstrip('-'); m, _, e = r.partition('e'); e = int(e or 0); a, _, b = m.partition('.'); b = '' if b == '0' else b
    dg = (a + b).lstrip('0'); pt = len(a) + e if a != '0' else e - (len(b) - len(b.lstrip('0'))); dg = dg.rstrip('0') or '0'
    if pt > 21 or pt < -5: return sg + dg[0] + ('.' + dg[1:] if len(dg) > 1 else '') + 'e' + ('+' if pt - 1 >= 0 else '-') + str(abs(pt - 1))
    if pt <= 0: return sg + '0.' + '0' * -pt + dg
    return sg + (dg + '0' * (pt - len(dg)) if len(dg) <= pt else dg[:pt] + '.' + dg[pt:])
class F: pass
def tdiv(a, b): q = abs(a) // abs(b); return q if (a < 0) == (b < 0) else -q
def tmod(a, b): return a - b * tdiv(a, b)
BRK = object()
class M:
    def __init__(s, prog): s.out = []; s.fn = prog['fn']; s.G = {}; s.rows = []; s.steps = 0; s.d = 0
    def log(s, ln, res, v):
        s.steps += 1
        if s.steps > 3000: raise Stop()
        o = {'大域 ' + k: fmt(x) for k, x in s.G.items()}
        if v is not None: o.update({k: fmt(x) for k, x in v.items()})
        if len(s.rows) < 400: s.rows.append([ln, res, s.d, o])
    def ev(s, e, v, ln):
        k = e[0]
        if k in ('num','str','bool'): return e[1]
        if k == 'var':
            return v[e[1]] if v is not None and e[1] in v else s.G[e[1]]
        if k == 'idx':
            a = v[e[1]] if v is not None and e[1] in v else s.G[e[1]]; ks = [s.ev(x, v, ln) for x in e[2]]
            for q in ks:
                if q is U or not isinstance(q, int) or q < 1 or q > len(a): raise Err('index', ln)
                a = a[q-1]
            return a
        if k == 'len': a = v[e[1]] if v is not None and e[1] in v else s.G[e[1]]; return len(a)
        if k == 'len2':
            a = v[e[1]] if v is not None and e[1] in v else s.G[e[1]]; q = s.ev(e[2], v, ln)
            if q < 1 or q > len(a): raise Err('index', ln)
            return len(a[q-1])
        if k == 'call': return s.call(e[1], [s.ev(x, v, ln) for x in e[2]], ln)
        if k == 'neg':
            x = s.ev(e[1], v, ln)
            if x is U: raise Err('undef', ln)
            return -x
        if k == 'not': return not s.ev(e[1], v, ln)
        op = e[1]
        if op == 'and': return s.ev(e[2], v, ln) and s.ev(e[3], v, ln)
        if op == 'or': return s.ev(e[2], v, ln) or s.ev(e[3], v, ln)
        a, b = s.ev(e[2], v, ln), s.ev(e[3], v, ln)
        if a is U or b is U:
            if op == '=': return a is b
            if op == '≠': return a is not b
            raise Err('undef', ln)
        if op == '=': return a == b
        if op == '≠': return a != b
        if op == '<': return a < b
        if op == '>': return a > b
        if op == '≦': return a <= b
        if op == '≧': return a >= b
        real = isinstance(a, float) or isinstance(b, float)
        if op == '+':
            r = a + b
        elif op == '-': r = a - b
        elif op == '×': r = a * b
        elif op in ('÷', '商'):
            if b == 0: raise Err('div', ln)
            r = a / b if real else tdiv(a, b)
        else:
            if b == 0: raise Err('div', ln)
            r = tmod(a, b)
        if isinstance(r, int) and abs(r) > 2**53 - 1: raise Err('large', ln)
        if isinstance(r, float) and (math.isinf(r) or r != r): raise Err('large', ln)
        if isinstance(r, str) and len(r) > 10000: raise Err('long', ln)
        return r
    def cp(s, x): return [s.cp(y) for y in x] if isinstance(x, list) else x
    def put(s, t, x, v):
        x = s.cp(x)
        if t[0] == 'var':
            if v is not None and t[1] in v: v[t[1]] = x
            else: s.G[t[1]] = x
            return
        a = v[t[1]] if v is not None and t[1] in v else s.G[t[1]]
        for q in t[3][:-1]:
            if not isinstance(q, int) or q < 1 or q > len(a): raise Err('index', t[4])
            a = a[q-1]
        q = t[3][-1]
        if not isinstance(q, int) or q < 1 or q > len(a): raise Err('index', t[4])
        a[q-1] = x
    def run(s, body, v):
        for st in body:
            k, ln = st[0], st[1]
            if k == 'decl':
                for name, ini, ty in st[2]:
                    x = s.conv(s.cp(s.ev(ini, v, ln)), ty) if ini is not None else ([] if ty[0] == 'a' else U)
                    v[name] = x; s.log(ln, [name, fmt(x)], v)
            elif k == 'set':
                x = s.conv(s.ev(st[3], v, ln), st[4]); t = st[2]
                if t[0] == 'idx': t = ('idx', t[1], t[2], [s.ev(q, v, ln) for q in t[2]], ln)
                s.put(t, x, v); s.log(ln, fmt(x), v)
            elif k == 'push':
                a = v[st[2]] if st[2] in v else s.G[st[2]]; a.append(s.conv(s.ev(st[3], v, ln), st[4])); s.log(ln, None, v)
            elif k == 'call': r = s.call(st[2], [s.ev(x, v, ln) for x in st[3]], ln); s.log(ln, None, v)
            elif k == 'brk': s.log(ln, '', v); return BRK
            elif k == 'out':
                t = st[3].join((lambda x: x if isinstance(x, str) else fmt(x))(s.ev(e, v, ln)) for e in st[2])
                if len(t) > 10000: raise Err('long', ln)
                s.out.append(t); s.log(ln, t, v)
            elif k == 'each':
                _, _, name, a, body2 = st; xs = list(s.ev(a, v, ln))
                if name not in v: v[name] = U
                if not xs: s.log(ln, None, v)
                for x in xs:
                    v[name] = x; s.log(ln, None, v); r = s.run(body2, v)
                    if r is BRK: break
                    if r: return r
            elif k == 'ret':
                x = s.ev(st[2], v, ln); s.log(ln, fmt(x), v); return (x,)
            elif k == 'if':
                done = False
                for c, b, l2 in st[2]:
                    x = s.ev(c, v, l2); s.log(l2, fmt(x), v)
                    if x:
                        r = s.run(b, v)
                        if r: return r
                        done = True; break
                if not done and st[3] is not None:
                    r = s.run(st[3], v)
                    if r: return r
            elif k == 'while':
                while True:
                    x = s.ev(st[2], v, ln); s.log(ln, fmt(x), v)
                    if not x: break
                    r = s.run(st[3], v)
                    if r is BRK: break
                    if r: return r
            elif k == 'do':
                while True:
                    r = s.run(st[3], v)
                    if r is BRK: break
                    if r: return r
                    x = s.ev(st[2], v, st[4]); s.log(st[4], fmt(x), v)
                    if not x: break
            elif k == 'for':
                _, _, name, a, b, c, down, body2 = st
                x = s.ev(a, v, ln); v[name] = x; s.log(ln, None, v)
                while True:
                    lim = s.ev(b, v, ln); ok = v[name] >= lim if down else v[name] <= lim; s.log(ln, None, v)
                    if not ok: break
                    r = s.run(body2, v)
                    if r is BRK: break
                    if r: return r
                    q = s.ev(c, v, ln) if c else 1
                    v[name] = v[name] - q if down else v[name] + q; s.log(ln, None, v)
        return None
    def conv(s, x, ty): return float(x) if ty == 'r' and isinstance(x, int) and not isinstance(x, bool) else [s.conv(y, 'r') for y in x] if ty in ('ar',) and isinstance(x, list) else x
    def call(s, name, args, ln):
        f = s.fn[name]
        if s.d >= 100: raise Err('depth', ln)
        v = {p: s.conv(a, t) if t != 'ar' else a for (p, t), a in zip(f['p'], args)}
        s.d += 1; s.log(f['ln'], None, v)
        r = s.run(f['body'], v)
        if f['ret'] and r is None: raise Err('noret', ln)
        s.d -= 1
        return s.conv(r[0], f['ret']) if r else None
# --- making a program
class G:
    def __init__(s): s.loops = 0; s.lines = []; s.fns = {}; s.glob = {}; s.n = 0
    def name(s, pre): s.n += 1; return R.choice([pre + str(s.n), pre + '_' + str(s.n), '変数' + str(s.n), pre.upper() + str(s.n)])
    def w(s, t, ind):
        t = R.choice(['  ', '\t', '　']) * ind + t
        if R.random() < .06: t += R.choice(['  // 注釈 "a" (b', '  /* 注釈 */'])
        s.lines.append(t); n = len(s.lines)
        if R.random() < .04: s.lines.append(R.choice(['', '// 注釈だけの行', '/* 2 行の', '  /* a */']));
        if s.lines[-1] == '/* 2 行の': s.lines.append('   注釈 */')
        return n
    def expr(s, ty, sc, d=0):
        # sc: name → type ('i','r','b','s','ai','ar','a2')
        vs = [k for k, t in sc.items() if t == ty]; r = R.random()
        if ty == 'i':
            ar = [k for k, t in sc.items() if t == 'ai']; a2 = [k for k, t in sc.items() if t == 'a2']
            if d > 2 or r < .3:
                if vs and R.random() < .7: return ('var', R.choice(vs))
                return ('num', R.choice([0,1,2,3,5,7,10,12,100, R.randint(0, 999)]))
            if ar and r < .42: a = R.choice(ar); return ('idx', a, [s.ix(sc, a, d)]) if R.random() < .7 else ('len', a)
            if a2 and r < .5: a = R.choice(a2); return R.choice([('idx', a, [('num', R.randint(1,2)), ('num', R.randint(1,3))]), ('len', a), ('len2', a, ('num', R.randint(1,2)))])
            if s.fns and r < .56:
                c = [k for k, f in s.fns.items() if f['ret'] == 'i']
                if c: f = R.choice(c); return ('call', f, [s.arg(t, sc, d) for _, t in s.fns[f]['p']])
            if r < .62: return ('neg', s.expr('i', sc, d + 1))
            return ('bin', R.choice(['+','-','×','÷','mod','+','-','×','商','余り']), s.expr('i', sc, d + 1), s.expr('i', sc, d + 1))
        if ty == 'r':
            ar = [k for k, t in sc.items() if t == 'ar']
            if d > 2 or r < .35:
                if vs and R.random() < .7: return ('var', R.choice(vs))
                x = R.choice(['0.5','2.0','1.25','3.14','10.0','0.1','100.0']); return ('num', float(x), x)
            if ar and r < .5: a = R.choice(ar); return ('idx', a, [s.ix(sc, a, d)])
            if r < .58: return ('neg', s.expr('r', sc, d + 1))
            a, b = s.expr('r', sc, d + 1), s.expr(R.choice(['i','r']), sc, d + 1)
            if R.random() < .4: a, b = b, a
            return ('bin', R.choice(['+','-','×','÷']), a, b)
        if ty == 'b':
            if d > 2 or r < .55:
                t = R.choice(['i','i','r','s']); return ('bin', R.choice(['≠','≦','≧','<','=','>'] if t != 's' else ['=','≠','<']), s.expr(t, sc, d + 1), s.expr(t, sc, d + 1))
            if vs and r < .65: return ('var', R.choice(vs))
            if r < .75: return ('not', s.expr('b', sc, d + 1))
            return ('bin', R.choice(['and','or']), s.expr('b', sc, d + 1), s.expr('b', sc, d + 1))
        if ty == 's':
            if vs and r < .5: return ('var', R.choice(vs))
            if r < .8 or d > 1: return ('str', R.choice(['a','b','ab','','x y','A','あ', 'a,b', '//']))
            return ('bin', '+', s.expr('s', sc, d + 1), s.expr('s', sc, d + 1))
        if ty == 'ai': return ('arr', [s.expr('i', sc, 2) for _ in range(R.randint(0, 6))])
        if ty == 'ar': return ('arr', [s.expr('r', sc, 2) for _ in range(R.randint(1, 5))])
    def ix(s, sc, a, d): return R.choice([('num', R.randint(1,4)), ('num', 1), ('bin', 'mod', s.expr('i', sc, d + 1), ('num', 3)) if R.random() < .3 else ('len', a), ('num', R.randint(1, 3))])
    def arg(s, t, sc, d):
        if t[0] == 'a': c = [k for k, q in sc.items() if q == t]; return ('var', R.choice(c)) if c else ('arr', [('num', 1), ('num', 2)] if t == 'ai' else [('num', 1.5, '1.5')])
        return s.expr(t, sc, max(d + 1, 2))
    def block(s, sc, ind, ret, depth, fresh):
        out = []
        for _ in range(R.randint(1, 4 if depth else 6)):
            r = R.random()
            if r < .4:
                c = [(k, t) for k, t in sc.items() if t in 'irbs' and k not in fresh]
                if not c: continue
                k, t = R.choice(c); e = s.expr(t if t != 'r' else R.choice(['r','r','i']), sc); ln = s.w(k + R.choice([' ← ','←',' <- ']) + text(e), ind); out.append(('set', ln, ('var', k), e, t))
            elif r < .52:
                c = [(k, t) for k, t in sc.items() if t in ('ai','ar','a2')]
                if not c: continue
                k, t = R.choice(c); ty = {'ai':'i','ar':'r','a2':'i'}[t]
                if t != 'a2' and R.random() < .4:
                    e = s.expr(ty, sc, 1); ln = s.w(k + R.choice([' の末尾 に ','の末尾に ']) + text(e) + R.choice([' を追加する',' の値を追加する']), ind); out.append(('push', ln, k, e, ty))
                else:
                    ks = [s.ix(sc, k, 1)] if t != 'a2' else [('num', R.randint(1,2)), ('num', R.randint(1,3))]; e = s.expr(ty, sc, 1); tg = ('idx', k, ks); ln = s.w(text(tg) + ' ← ' + text(e), ind); out.append(('set', ln, tg, e, ty))
            elif r < .7 and depth < 3:
                c = s.expr('b', sc); ln = s.w('if (' + text(c) + ')', ind); arms = [(c, s.block(sc, ind + 1, ret, depth + 1, fresh), ln)]
                while R.random() < .3: c = s.expr('b', sc); l2 = s.w('elseif (' + text(c) + ')', ind); arms.append((c, s.block(sc, ind + 1, ret, depth + 1, fresh), l2))
                els = None
                if R.random() < .5: s.w('else', ind); els = s.block(sc, ind + 1, ret, depth + 1, fresh)
                s.w('endif', ind); out.append(('if', ln, arms, els))
            elif r < .84 and depth < 3:
                v = s.name('i'); down = R.random() < .4; lo, hi = ('num', R.randint(0, 3)), s.expr('i', sc, 2) if R.random() < .3 else ('num', R.randint(0, 6))
                st = R.choice([None, None, ('num', 1), ('num', 2), ('num', 3)]); a, b = (hi, lo) if down else (lo, hi)
                ln = s.w('for (%s を %s から %s まで %s%s)' % (v, text(a), text(b), (text(st) + R.choice([' ずつ ','ずつ'])) if st else '', '減らす' if down else '増やす'), ind)
                s.loops += 1; body = s.block({**sc, v: 'i'}, ind + 1, ret, depth + 1, fresh | {v}); s.loops -= 1; s.w('endfor', ind); out.append(('for', ln, v, a, b, st, down, body))
            elif r < .93 and depth < 2:
                # a counted while / do
                v = s.name('w'); ln = s.w('整数型: %s ← 0' % v, ind); out.append(('decl', ln, [(v, ('num', 0), 'i')])); lim = R.randint(0, 5); c = ('bin', '<', ('var', v), ('num', lim))
                if R.random() < .4: c = ('bin', 'and', c, s.expr('b', sc))
                inc = lambda ind: ('set', s.w(v + ' ← ' + v + ' + 1', ind), ('var', v), ('bin', '+', ('var', v), ('num', 1)), 'i')
                if R.random() < .5:
                    ln = s.w('while (' + text(c) + ')', ind); s.loops += 1; body = [inc(ind + 1)] + s.block({**sc, v: 'i'}, ind + 1, ret, depth + 1, fresh | {v}); s.loops -= 1; s.w('endwhile', ind); out.append(('while', ln, c, body))
                else:
                    ln = s.w('do', ind); s.loops += 1; body = [inc(ind + 1)] + s.block({**sc, v: 'i'}, ind + 1, ret, depth + 1, fresh | {v}); s.loops -= 1; l2 = s.w('while (' + text(c) + ')', ind); out.append(('do', ln, c, body, l2))
            elif r < .945 and depth < 3 and [k for k, t in sc.items() if t in ('ai', 'ar')]:
                a = R.choice([k for k, t in sc.items() if t in ('ai', 'ar')]); v = s.name('e'); ln = s.w('for (%s に %s の要素を順に代入する)' % (v, a) if R.random() < .5 else 'for (%sに%sの要素を順に代入する)' % (v, a), ind)
                s.loops += 1; body = s.block({**sc, v: sc[a][1]}, ind + 1, ret, depth + 1, fresh | {v}); s.loops -= 1; s.w('endfor', ind); out.append(('each', ln, v, ('var', a), body))
            elif r < .955 and s.loops:
                out.append(('brk', s.w(R.choice(['繰返し処理を終了する', '繰り返し処理を終了する']), ind)))
            elif r < .97:
                es = [s.expr(R.choice('iisb'), sc, 2) for _ in range(R.randint(1, 3))]; q = R.choice([('コンマ', ','), ('空白', ' ')])
                out.append(('out', s.w(' と '.join(text(e) for e in es) + (R.choice([' を', 'を']) if len(es) == 1 else ' をこの順に%s区切りで' % q[0]) + '出力する', ind), es, q[1]))
            elif ret and depth and r < .985:
                e = s.expr(ret, sc); ln = s.w('return ' + text(e), ind); out.append(('ret', ln, e))
        return out
    def func(s, name, main):
        TN = {'i':'整数型','r':'実数型','b':'論理型','s':'文字列型','ai':'整数型の配列','ar':'実数型の配列','a2':'整数型の二次元配列'}
        ps = [(s.name('p'), R.choice(['i','i','i','r','ai','ar'])) for _ in range(R.randint(0, 3))]; ret = R.choice(['i','i','r','b','s'])
        ln = s.w(R.choice(['○','〇','◯']) + TN[ret] + R.choice([': ',':','： ']) + name + '(' + R.choice([', ','，','、']).join(TN[t] + ': ' + p for p, t in ps) + ')', 0)
        sc = dict(s.glob); sc.update(ps); body = []
        for t in ['i','i','r'] + R.sample(['b','s','ai','ar','a2'], 2):
            v = s.name('v'); ini = s.expr(t, sc, 1) if t not in ('a2','ai','ar') else None
            if t == 'a2': a = [[R.randint(-9, 99) for _ in range(3)] for _ in range(2)]; ln2 = s.w('%s: %s ← {%s}' % (TN[t], v, ', '.join('{' + ', '.join(map(str, x)) + '}' for x in a)), 1); body.append(('decl', ln2, [(v, ('lit', a), t)]))
            elif t in ('ai','ar'):
                a = [R.randint(-9, 99) if t == 'ai' else R.choice([0.5, 1.25, -2.5, 3.0]) for _ in range(R.randint(0, 5))]; ln2 = s.w('%s: %s ← {%s}' % (TN[t], v, ', '.join(map(str, a))), 1); body.append(('decl', ln2, [(v, ('lit', a), t)]))
            else: ln2 = s.w('%s: %s ← %s' % (TN[t], v, text(ini)), 1); body.append(('decl', ln2, [(v, ini, t)]))
            sc[v] = t
        body += s.block(sc, 1, ret, 0, set())
        e = s.expr(ret, sc); ln2 = s.w('return ' + text(e), 1); body.append(('ret', ln2, e))
        s.fns[name] = {'p': ps, 'ret': ret, 'body': body, 'ln': ln}
old = M.ev
def ev(s, e, v, ln): return s.cp(e[1]) if e[0] == 'lit' else [s.ev(x, v, ln) for x in e[1]] if e[0] == 'arr' else old(s, e, v, ln)
M.ev = ev
out = []
for _ in range(N):
    g = G(); gl = []
    if R.random() < .4:
        for t, w in R.sample([('i', '大域: 整数型: %s ← %d'), ('ai', '大域: 整数型の配列: %s ← {%d, 5}')], R.randint(1, 2)): v = g.name('g'); x = R.randint(0, 50); ln = g.w(w % (v, x), 0); g.glob[v] = t; gl.append((ln, v, x if t == 'i' else [x, 5]))
    names = ['f', 'g', '計算'][:R.randint(1, 3)]
    for n in names: g.func(n, n == names[-1])
    src = '\n'.join(g.lines); f = g.fns[names[-1]]
    args = [R.randint(-20, 99) if t == 'i' else R.choice([0.5, 2.25, -1.5, 10.0]) if t == 'r' else [R.randint(-9, 99) for _ in range(R.randint(0, 5))] if t == 'ai' else [R.choice([0.5, 1.5, 2.0]) for _ in range(R.randint(1, 4))] for _, t in f['p']]
    call = names[-1] + '(' + ', '.join('{' + ', '.join(map(str, a)) + '}' if isinstance(a, list) else str(a) for a in args) + ')'
    if len(g.lines) > 200: continue
    m = M({'fn': g.fns}); w = {}
    try:
        for ln, v, x in gl: m.G[v] = x; m.log(ln, [v, fmt(x)], None)
        r = m.call(names[-1], args, 0); w = {'v': fmt(r), 'out': m.out[:400]}
    except Err as e: w = {'err': list(e.args)}
    except Stop: w = {'stopped': True}
    w['steps'] = min(m.steps, 3000); w['rows'] = m.rows
    out.append({'src': src, 'call': call, 'want': w})
json.dump(out, open(sys.argv[3], 'w'), ensure_ascii=False)
