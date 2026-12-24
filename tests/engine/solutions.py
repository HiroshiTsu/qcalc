#!/usr/bin/env python3
"""(2.3.0, NG-447 to NG-454, NG-457 to NG-459) The solutions the engine gives, put back into what was asked, and looked for with numbers here (mpmath): none may be wrong, none missing.
  equations  equations and inequalities with x, made from a seed: at some 280 points and at the zeros of left - right found here the answer has to say what the numbers say
  pairs      two or three of them with "and" or "or", and a < f(x) < b
  powers     polynomials from the 3rd to the 7th power: the real solutions are those of mpmath
  systems    two or three equations made around a known solution, with multisolve() and with "and": every solution has to hold, and the known one is among them
  digits     x^4 = e^(x/4) and the like have as many solutions with every number of digits
Without --kind all of them, --n of each. What the engine leaves unsolved is counted, no error. Written for fix/solutions-230.
  python3 tests/engine/solutions.py [engine] [--n 150] [--seed 1] [--kind equations|pairs|powers|systems|digits] [--slow 5000]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when nothing is wrong and enough were compared.
"""
import json, os, random, re, subprocess, sys, tempfile
import mpmath as mp
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from app_engine import command
args = sys.argv[1:]


def opt(name, default):
    return args[args.index(name) + 1] if name in args else default


VALUED = ('--n', '--seed', '--kind', '--slow')
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in VALUED)]
CMD = command(free[0] if free else None)
N, SEED, KIND, SLOW = int(opt('--n', '150')), int(opt('--seed', '1')), opt('--kind', ''), int(opt('--slow', '5000'))
COUNT, BAD = {}, []


def note(w, *a):
    COUNT[w] = COUNT.get(w, 0) + 1
    if w not in ('ok', 'unsolved', 'late', 'unread'):
        BAD.append(' '.join(str(x) for x in (w,) + a)[:400]); print(BAD[-1], flush=True)


def unsolved(kind): COUNT['unsolved'] = COUNT.get('unsolved', 0) + 1


# ---- the engine, and its answers read as conditions
class Eng:
    def __init__(s): s.start()
    def start(s):
        h=tempfile.mkdtemp(prefix='sol-'); s.p=subprocess.Popen(CMD,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,cwd=h,env={**os.environ,'HOME':h,'QALCULATE_USER_DIR':h,'LANG':'C.UTF-8'}); s.ask({'cmd':'init'})
    def ask(s,q):
        try: s.p.stdin.write((json.dumps({'id':1,**q})+'\n').encode()); s.p.stdin.flush()
        except OSError: s.start(); return None
        while True:
            l=s.p.stdout.readline()
            if not l: s.start(); return None
            if l.startswith(b'{"event"'): continue
            r=json.loads(l)
            if r.get('restart'): s.p.kill(); s.start()
            return r
    def calc(s,x,t=SLOW,**o): return s.ask({'cmd':'calc','expr':x,'timeout':t,'preview':False,'store':False,'opts':{'angle':'rad','approx':'auto','precision':16,'base':10,**o}})
def lw(z,k=0): return mp.lambertw(z,int(mp.re(k)))
def cbrt(z):
    z=mp.mpmathify(z); return mp.sign(z)*mp.cbrt(abs(z)) if mp.im(z)==0 else z**(mp.mpf(1)/3)
F={'sin':mp.sin,'cos':mp.cos,'tan':mp.tan,'cot':mp.cot,'sec':mp.sec,'csc':mp.csc,'sinh':mp.sinh,'cosh':mp.cosh,'tanh':mp.tanh,'ln':mp.log,'exp':mp.exp,'sqrt':mp.sqrt,'abs':abs,'arcsin':mp.asin,'arccos':mp.acos,'arctan':mp.atan,'asin':mp.asin,'acos':mp.acos,'atan':mp.atan,'arsinh':mp.asinh,'arcosh':mp.acosh,'artanh':mp.atanh,'lambertw':lw,'cbrt':cbrt,'log10':lambda z:mp.log(z)/mp.log(10),'log2':lambda z:mp.log(z)/mp.log(2),'log':lambda z,b=mp.e:mp.log(z)/mp.log(b),'root':lambda z,n:cbrt(z) if n==3 else (mp.sign(z)*abs(z)**(1/mp.mpf(n)) if n%2 and mp.im(z)==0 else z**(1/mp.mpf(n))),'sgn':mp.sign,'gamma':mp.gamma,'erf':mp.erf,'pi':mp.pi,'e':mp.e,'floor':mp.floor,'ceil':mp.ceil,'erfinv':mp.erfinv,'i':mp.mpc(0,1),'mp':mp,'inf':mp.inf}
SUP=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻','0123456789-')
TOK=re.compile(r"\s*(?:((?:\d+(?:\.\d+)?|\.\d+)(?:E[+-]?\d+)?)|([A-Za-z_]\w*)|(\*\*|[-+*/(),|]))")
def py(t):
    t=re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+',lambda m:'**('+m[0].translate(SUP)+')',t)
    for a,b in (('−','-'),('×','*'),('·','*'),('÷','/'),('√','sqrt'),('∛','cbrt'),('π',' pi '),('^','**'),('\u2009',''),('\u202f',''),('∞','inf')): t=t.replace(a,b)
    T=[];p=0;t=t.strip()
    while p<len(t):
        m=TOK.match(t,p)
        if not m: raise ValueError('token '+t[p:p+10])
        p=m.end(); T.append(('n',m[1]) if m[1] else ('w',m[2]) if m[2] else ('o',m[3]))
    W=[]
    for k,w in T:   # xn, pix
        if k=='w' and w not in F and w not in('x','y','z','n','a','b','c') and re.fullmatch(r'(?:pi|[xyzne])+',w): W+=[('w',q) for q in re.findall('pi|[xyzne]',w)]
        else: W.append((k,w))
    out=[];bars=0
    for i,(k,w) in enumerate(W):
        prev=W[i-1] if i else None
        if w=='|':
            op=not prev or (prev[0]=='o' and prev[1] not in(')','|')) or (prev[1]=='|' and out[-1].endswith('abs('))
            if op and prev is not None or prev is None: out.append('abs('); bars+=1
            else: out.append(')')
            continue
        value=prev and (prev[0]=='n' or (prev[0]=='w' and not(prev[1] in F and callable(F[prev[1]]) and prev[1]!='mp')) or prev[1]==')' or (prev[1]=='|' and out[-1]==')'))
        if value and (k in'nw' or w=='('): out.append('*')
        out.append('mp.mpf("'+w.replace('E','e')+'")' if k=='n' else w)
    return ''.join(out)
cache={}
def val(t,**v):
    c=cache.get(t)
    if c is None: c=cache[t]=compile(py(t).strip(),t,'eval')
    return eval(c,{**F,**v})
# the answer as a condition
def split(t,w):
    out=[];d=0;a=0;i=0
    while i<len(t):
        if t[i] in '([': d+=1
        elif t[i] in ')]': d-=1
        elif d==0 and t.startswith(w,i): out.append(t[a:i]); i+=len(w); a=i; continue
        i+=1
    out.append(t[a:]); return out
def strip(t):
    t=t.strip()
    while t.startswith('('):
        d=0
        for i,c in enumerate(t):
            d+=(c=='(')-(c==')')
            if d==0: break
        if i==len(t)-1: t=t[1:-1].strip()
        else: break
    return t
OPS=['≤','≥','<','>','≠','=','≈']
def parse(t):
    t=strip(t)
    # "(A) = (B)" / "≈" of the whole: the last
    o=split(t,' or ')
    if len(o)>1: return ('or',[parse(x) for x in o])
    o=split(t,' and ')
    if len(o)>1: return ('and',[parse(x) for x in o])
    if t in('true','false'): return ('const',t=='true')
    parts=[];ops=[];d=0;a=0
    for i,c in enumerate(t):
        if c in '([': d+=1
        elif c in ')]': d-=1
        elif d==0 and c in '≤≥<>≠=≈': parts.append(t[a:i]);ops.append(c);a=i+1
    parts.append(t[a:]); parts=[p.strip() for p in parts]
    if len(parts)>1 and any(q in parts[0] for q in OPS): return parse(parts[-1])
    # x = exact ≈ num: num
    P=[parts[0]];O=[]
    for q,p in zip(ops,parts[1:]):
        if q in '=≈' and O and not(len(P)==1): P[-1]=p; continue   # another form of the same value
        P.append(p); O.append(q)
    return ('cmp',P,O)
def rl(z):
    z=mp.mpmathify(z)
    if mp.isnan(mp.re(z)): return None
    return mp.re(z) if abs(mp.im(z))<=1e-18*abs(mp.re(z)) or (abs(mp.re(z))<1e-20 and abs(mp.im(z))<1e-25) else None
def atoms(c):
    if c[0] in('or','and'): return [a for x in c[1] for a in atoms(x)]
    return [c] if c[0]=='cmp' else []

G=Eng()

# ---- equations and inequalities
r=random.Random(SEED)
C=['1','2','3','4','5','6','7','1/2','3/2','0.5','1.2','sqrt(2)','pi','e']
c=lambda:r.choice(C); k=lambda:str(r.randint(-6,9)); K=lambda:str(r.randint(1,6))
def lin(): return r.choice(['x','x','x',f'({K()}*x)',f'(x+{k()})',f'({K()}*x-{K()})',f'(x/{r.randint(2,5)})',f'({K()}-x)'])
def f1():
    a=lin()
    return r.choice([f'{a}^2',f'{a}^3',f'sqrt({a})',f'abs({a})',f'ln({a})',f'e^{a}',f'{r.choice("235")}^{a}',f'1/{a}',f'{a}/{lin()}',f'sin({a})',f'cos({a})',f'tan({a})',f'{a}^4',f'{a}*{lin()}',f'log10({a})',f'cbrt({a})',f'{a}^(1/2)',f'{a}^(2/3)',f'{a}^(-2)',f'atan({a})',f'cosh({a})',f'abs({a}^2-{K()})',f'x*ln({a})',f'x*e^{a}',a])
def side():
    q=r.random()
    if q<.35: return f1()
    if q<.6: return f1()+r.choice('+-')+c()
    if q<.8: return f1()+r.choice('+-')+f1()
    if q<.9: return K()+'*'+f1()+r.choice('+-')+f1()
    return f'({f1()})*({f1()})'
def rel(a,b,o):
    if a is None or b is None: return None
    return {'=':a==b,'<':a<b,'>':a>b,'<=':a<=b,'>=':a>=b,'!=':a!=b}[o]
U={'≤':'<=','≥':'>=','≠':'!=','≈':'='}
def close(a,b): return abs(a-b)<=mp.mpf(10)**-11*max(1,abs(a),abs(b))
def truth(cnd,x,ns):   # the answer at the point x (not a border)
    if cnd[0]=='const': return cnd[1]
    if cnd[0]=='or': return any(truth(q,x,ns) for q in cnd[1])
    if cnd[0]=='and': return all(truth(q,x,ns) for q in cnd[1])
    P,O=cnd[1:]; every='≠' in O; M=ns if any(re.search(r'(?<![a-z])n(?![a-z])',p) for p in P) else [0]
    for n in M:
        V=[rl(val(p,x=x,n=mp.mpf(n))) for p in P]
        if None in V: continue
        ok=True
        for a,b,o in zip(V,V[1:],O):
            o=U.get(o,o); q=close(a,b)
            if o in('=','<=','>=') and q: continue
            if o=='=' or (o in('<','>','!=') and q) or not rel(a,b,o): ok=False; break
        if ok!=every: return ok   # (x = πn: one of them; x ≠ πn: all of them)
    return every

def equations():
    n=0
    grid=[mp.mpf(i)/7+mp.mpf('0.0123') for i in range(-140,141)]
    while n<N:
        op=r.choice(['=','=','=','<','>','<=','>=','!=']) ; L,R=side(),r.choice([c(),k(),k(),'0',f1()]); L,R=(R,L) if r.random()<.4 else (L,R); t=L+op+R
        if 'x' not in t: continue
        if L in ('x','e','pi') and op=='=': L,R=R,L; t=L+op+R
        if L in ('x','e','pi') and op=='=': continue
        n+=1; pr=r.choice([14,16,16,16,18,19,23,31,42]); a=G.calc(t,precision=pr)
        if a is None: note('CRASH',t); continue
        if a.get('timeout'): note('late',t); continue
        if not a.get('ok'): note('unread',t,a.get('error')); continue
        res=a['result']; msgs=[m['text'][:60] for m in a.get('messages',[])]
        try: cnd=parse(res)
        except Exception as ex: note('unread',t,'|',res[:150]); continue
        A=atoms(cnd)
        # solved: every comparison has x alone somewhere
        if any('x' not in [p.strip() for p in q[1]] for q in A): unsolved('equations'); solved=False
        else: solved=True
        f=lambda x,s: rl(val(s,x=x))
        def true(x):
            try: u=f(x,L)
            except (ZeroDivisionError,ValueError,OverflowError): return None,None
            try: v=f(x,R)
            except (ZeroDivisionError,ValueError,OverflowError): return None,None
            if u is None or v is None: return None,None
            return u,v
        try:
            ns=range(-70,71)
            # points where the answer changes or is
            S=set()
            for q in A:
                for p in q[1]:
                    if re.search(r'(?<![a-z])x(?![a-z])',p): continue
                    for m in (ns if re.search(r'(?<![a-z])n(?![a-z])',p) else [0]):
                        try: z=rl(val(p,n=mp.mpf(m)))
                        except (ZeroDivisionError,ValueError): z=None
                        if z is not None and abs(z)<1e6: S.add(z)
            # roots of L-R found by numbers
            D=lambda x:(lambda u,v:None if u is None else u-v)(*true(x))
            gs=sorted(grid+[s+d for s in S for d in (mp.mpf('1e-6'),-mp.mpf('1e-6'))] if solved else grid); V=[(x,D(x)) for x in gs]; roots=[]
            for (x0,d0),(x1,d1) in zip(V,V[1:]):
                if d0 is None or d1 is None or d0*d1>0: continue
                if d0==0: roots.append(x0); continue
                lo,hi,dl=x0,x1,d0
                for _ in range(90):
                    m=(lo+hi)/2; dm=D(m)
                    if dm is None: break
                    if dm*dl<=0: hi=m
                    else: lo,dl=m,dm
                else:
                    if abs(D(lo) or 0)<1e-12: roots.append(lo)   # (not a pole)
            if op in('=','!='):
                for z in [z for z in roots if abs(z)<=21 and not any(0<abs(z-p)<2e-6 for p in S)]:
                    tr=truth(cnd,z,ns)
                    if tr!=(op=='='): note('MISSING',t,'| root',mp.nstr(z,15),'|',res[:160],msgs); break
                else:
                    if solved:
                        for s in S:
                            if not truth(cnd,s,ns) or op=='!=': continue
                            u,v=true(s)
                            # (near s: is there a root within 1e-10?)
                            if u is None or abs(u-v)>mp.mpf('1e-9')*max(1,abs(u),abs(v),abs(s)):
                                # complex: does it hold there?
                                try: w=abs(val(L,x=s)-val(R,x=s)); w=w<mp.mpf('1e-9')*max(1,abs(val(R,x=s)))
                                except Exception: w=False
                                if not w: note('EXTRA',t,'| x =',mp.nstr(s,15),u and mp.nstr(u,8),v and mp.nstr(v,8),'|',res[:160],msgs); break
                        else: note('ok')
            else:
                for x in grid+[(p+q)/2 for p,q in zip(sorted(S),sorted(S)[1:]) if q-p>1e-9]:
                    u,v=true(x); w=False if u is None else rel(u,v,op)
                    if u is None or close(u,v): continue   # (no real value here)
                    if any(close(x,s) for s in S): continue
                    g=truth(cnd,x,ns)
                    if g!=w: note('WRONG' if u is not None else 'UNDEF',t,'| at',mp.nstr(x,8),'is',w,'said',g,'|',res[:160],msgs); break
                else: note('ok')
        except Exception as ex: note('unread',t,'|',res[:120],type(ex).__name__,str(ex)[:80])


# ---- two or three conditions, with "and" or "or", and a < f(x) < b: at points, and at the borders of the answer
def one():
    op=r.choice(['=','<','>','<=','>=','!=']); a=r.choice([f1(),lin(),f1()+'+'+c()]); b=r.choice([c(),k(),k(),'0',lin()]); 
    if a=='x' and op=='=': a='2*x'
    return a,op,b
def pairs():
    n=0; grid=[mp.mpf(i)/7+mp.mpf('0.0123') for i in range(-100,101)]
    while n<N:
        if r.random()<.25: a,o1,b=k(),r.choice(['<','<=']),f1(); P=[(a,o1,b)]; o2,d=r.choice(['<','<=']),c(); P.append((b,o2,d)); t=a+o1+b+o2+d; w='and'
        else: w=r.choice(['and','and','or']); P=[one(),one()]+([one()] if r.random()<.2 else []); t=(' %s '%w).join(''.join(p) for p in P)
        n+=1; a=G.calc(t)
        if a is None: note('CRASH',t); continue
        if a.get('timeout'): note('late',t); continue
        try: cnd=parse(a['result']); A=atoms(cnd)
        except Exception as e: note('unread',t); continue
        S=set()
        for q in A:
            for p in q[1]:
                if re.search(r'(?<![a-z])[xn](?![a-z])',p): continue
                try: z=rl(val(p)); S.add(z) if z is not None else None
                except Exception: pass
        try:
            bad=None
            for x in grid+[(p+q)/2 for p,q in zip(sorted(S),sorted(S)[1:]) if q-p>1e-9]+sorted(S):
                V=[]; skip=False
                for L,o,R in P:
                    try: u,v=rl(val(L,x=x)),rl(val(R,x=x))
                    except Exception: skip=True; break
                    if u is None or v is None or mp.isinf(u) or mp.isinf(v): skip=True; break
                    q=abs(u-v)<=mp.mpf('1e-13')*max(abs(u),abs(v))
                    if x in S and not q and abs(u-v)<1e-7*max(1,abs(u)): skip=True; break
                    V.append(o in('=','<=','>=') if q else rel(u,v,o))
                if skip: continue
                t0=all(V) if w=='and' else any(V); g=truth(cnd,x,range(-70,71))
                if bool(g)!=t0: bad=(x,t0,g); break
            if bad: note('WRONG',t,'| at',mp.nstr(bad[0],9),'is',bad[1],'said',bad[2],'|',a['result'][:230],[m['text'][:60] for m in a.get('messages',[])])
            else: note('ok')
        except Exception as e: note('unread',t)


# ---- polynomials
def powers():
    for _ in range(N):
        d=r.choice([3,4,5,5,6,7]); M=r.choice([3,10,30]); co=[r.choice([1,1,1,-1,2,3])]+[r.randint(-M,M) for _ in range(d)]
        if not co[-1]: continue
        t='+'.join(f'({c})*x^{d-i}' for i,c in enumerate(co) if c)+'=0'
        with mp.workdps(60): z=mp.polyroots(co,maxsteps=500,extraprec=400); real=sorted(mp.re(q) for q in z if abs(mp.im(q))<mp.mpf(10)**-25)
        want=[q for i,q in enumerate(real) if not i or abs(q-real[i-1])>mp.mpf(10)**-20]
        a=G.calc(t)
        if a is None: note('CRASH',t); continue
        if a.get('timeout'): note('late',t); continue
        A=atoms(parse(a['result']))
        if any('x' not in [p.strip() for p in q[1]] for q in A): unsolved('powers'); continue
        got=[rl(val([p for p in q[1] if p.strip()!='x'][-1])) for q in A]; got=[g for g in got if g is not None]; near=lambda p,q:abs(p-q)<1e-11*max(1,abs(p))
        miss=[q for q in want if not any(near(q,g) for g in got)]; extra=[g for g in got if not any(near(q,g) for q in want)]
        note('MISSING' if miss else 'EXTRA' if extra else 'ok',t,[mp.nstr(q,12) for q in miss or extra],'|',a['result'][:120])


# ---- systems
c2=lambda:r.choice([1,1,1,2,3,-1,-2,4])
def term(V,nl):
    a,b=r.choice(V),r.choice(V)
    return r.choice([a,a,a,b,f'{a}^2',f'{a}*{b}',f'{a}^2',f'{a}/{b}' if a!=b else a,f'2^{a}',f'sqrt({a})',f'abs({a})',f'1/{a}',f'{a}^3',f'ln({a})'] if nl else [a,b])

def systems():
    n=0
    while n<N:
        k=r.choice([2,2,2,3]); V=['x','y','z'][:k]; nl=r.random()<.8
        P={v:r.choice([1,2,3,4,5,-1,-2,-3,0,mp.mpf('0.5')]) for v in V}
        E=[]
        for _ in range(k):
            t='';
            for j in range(r.randint(1,3)): q=c2(); t+=('+' if q>0 and j else '')+(f'{q}*' if abs(q)!=1 else '-' if q<0 else '')+term(V,nl)
            E.append(t)
        ev=lambda t,p: (eval(py(t.replace('^','**')) ,{**F,**p}))
        try: R=[ev(t,P) for t in E]
        except Exception: continue
        R=[rl(q) for q in R]
        if None in R or any(mp.isinf(q) or abs(q*2**10-round(q*2**10))>1e-15 for q in R): continue
        if not all(any(v in t.replace('sqrt','').replace('ln','').replace('abs','') for t in E) for v in V): continue
        num=lambda q: str(int(q)) if q==int(q) else mp.nstr(q,15)
        eqs=[(t+'='+num(q)) if t not in V else num(q)+'='+t for t,q in zip(E,R)]
        n+=1
        for form in ('multisolve([%s],[%s])'%(','.join(eqs),','.join(V)),' and '.join(eqs)):
            a=G.calc(form)
            if a is None: note('CRASH',form); continue
            if a.get('timeout'): note('late',form); continue
            t=a.get('result') or ''; M=[m['text'][:70] for m in a.get('messages',[])]
            try:
                if form[0]=='m' and form.startswith('multi'):
                    if 'multisolve' in t or not t: note('unsolved'); continue
                    t0=re.split(r' [≈=] ',t)[-1].strip()
                    rows=re.fullmatch(r'\[(.*)\]',t0)[1]
                    sp=lambda s:[q[1:-1] if q[0]=='(' and q[-1]==')' and q.count('(')==1 else q for q in re.split(r' {2,}',s.strip())]
                    if ';' in rows: S=list(zip(*[sp(q) for q in rows.split(';')]))
                    else: S=[sp(rows)]
                    S=[{v:val(q) for v,q in zip(V,s)} for s in S]
                else:
                    cnd=parse(t)
                    D=cnd[1] if cnd[0]=='or' else [cnd]; S=[]
                    if cnd[0]=='const': S=[] if not cnd[1] else None
                    else:
                        for d in D:
                            A=d[1] if d[0]=='and' else [d]; s={}
                            for q in A:
                                if q[1][0].strip() in V and len(q[1])>=2 and q[2][0] in('=','≈'): s[q[1][0].strip()]=rl(val(q[1][-1]))
                            if len(s)<k: S=None; break
                            S.append(s)
                if S is None: note('unsolved'); continue
            except Exception as ex: note('unread' if 'x' not in t and 'y' not in t else 'unsolved',form,'|',t[:200],str(ex)[:60]); continue
            for s in S:
                try: ok=all(v is not None for v in s.values()) and all((lambda u:u is not None and abs(u-q)<1e-7*max(1,abs(q)))(ev(e,s)) for e,q in zip(E,R))
                except Exception: ok=False
                if not ok: note('WRONG',form,'|',t[:200],M); break
            else:
                if not any(all(abs(s[v]-P[v])<1e-7 for v in V) for s in S): note('MISSING',form,'| wants',{v:str(q) for v,q in P.items()},'|',t[:200],M)
                else: note('ok')


# ---- the number of digits
def digits():
    for e,k in (('x^4=e^(x/4)',3),('x^4=2^x',3),('x^2=e^x',1),('x^3=2^x',2),('x^4=3e^x',3),('x^2=1.1^x',3),('x^6=1.3^x',3),('x^2=100^x',1),('x^4=1.001^x',3),('x*e^x=0.001',1),('x*e^x=-0.3',2),('x*e^x=5',1)):
        for d in r.sample(range(10,60),min(N,50)//3)+[10,14,17,18,19,42,56]:
            a=G.calc(e,precision=d); t=(a or {}).get('result') or ''
            note('ok' if '^x' not in t and t.count('x ')==k else 'DIGITS',e,d,'|',t[:200])


for kind, f in (('equations',equations),('pairs',pairs),('powers',powers),('systems',systems),('digits',digits)):
    if not KIND or KIND==kind: f()
G.p.kill()
print(json.dumps({'compared': COUNT.get('ok',0), 'wrong': len(BAD), **COUNT}))
sys.exit(1 if BAD or COUNT.get('ok',0)<N//2 else 0)
