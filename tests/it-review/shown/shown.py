"""What the tools for IT show, against Python's own answers (fix/more-3c-231, 12-27). The numbers and the forms of the page read back (2.732 05, 16√22/77, × 10^−9, −) and compared with
the digits shown: near() a decimal of D figures, one() an exact form with its decimal, vec() a point. Used by the *-check.py beside it.

  python3 tests/server/dev_server.py 8787 &
  cd tests/it-review/shown
  python3 emb-gen.py 1 60 /tmp/a.json                          seed, how many of each calculation (emb, gfx, mgmt, sysperf, rest)
  BASE=http://127.0.0.1:8787/ node ask.cjs /tmp/a.json /tmp/b.json   the texts that the page gives (its own compute(), with its engine)
  python3 emb-check.py /tmp/a.json /tmp/b.json                 exit code 1 when a value is not the one shown
  BASE=… python3 pid.py                                        the PID response against steps 320 times finer (pid.c)
"""
import re, json, random, math, collections
from fractions import Fraction as Fr
from mpmath import mp, mpf
mp.dps=40
def val(s):
    "the number shown: spaces between digits out, the minus sign, ×10ⁿ"
    t=str(s).replace('\u2212','-').replace('\u202f','').replace('\u2009','').replace('\u00a0','').replace('≈','').strip()
    t=re.sub(r'(?<=\d) (?=\d)','',t); t=re.sub(r'(?<=\d),(?=\d{3}(\D|$))','',t); t=re.sub(r'(?<=\d),(?=\d{3}(\D|$))','',t)
    sup=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻','0123456789-'); t=re.sub(r'\s*×\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)',lambda m:'e'+m.group(1).translate(sup),t); t=re.sub(r'\s*×\s*10\^\(?(-?\d+)\)?',r'e\1',t)
    m=re.match(r'^[+-]?\d+(\.\d+)?(e-?\d+)?',t)
    if not m: raise ValueError('no number: '+str(s))
    return mpf(m.group(0)), t[m.end():].strip()
def ulp(x,D):
    x=abs(mpf(x)); 
    return mpf(0) if x==0 else mpf(10)**(mp.floor(mp.log10(x))-D+1)
def near(s,x,D,rest=None):
    "the text s shows x rounded to D digits"
    try: v,r=val(s)
    except ValueError: return False
    if rest is not None and r!=rest: return False
    x=mpf(x.numerator)/x.denominator if isinstance(x,Fr) else mpf(x)
    if x==0: return v==0
    return abs(v-x)<=ulp(x,D)*mpf('0.5001')
U={'GHz':9,'MHz':6,'kHz':3,'Hz':0,'s':0,'ms':-3,'µs':-6,'ns':-9,'kW':3,'W':0,'mW':-3,'µW':-6,'nW':-9,'V':0,'mV':-3}
def nearu(s,x,D):
    try: v,r=val(s)
    except ValueError: return False
    if r not in U: return False
    v=v*mpf(10)**U[r]; x=mpf(x.numerator)/x.denominator if isinstance(x,Fr) else mpf(x)
    return v==0 if x==0 else abs(v-x)<=ulp(x,D)*mpf('0.5001')
class C:
    def __init__(s): s.n=collections.Counter(); s.bad=collections.defaultdict(list)
    def __call__(s,mode,ok,what,rec,want=None):
        s.n[mode]+=1
        if not ok: s.bad[mode].append((what,rec,want))
    def end(s,k=6):
        for m in s.n: print(m,'checked',s.n[m],'not the same',len(s.bad[m]))
        for m,l in s.bad.items():
            for w,r,x in l[:k]: print('  ✗',m,w,'| want',str(x)[:60],'|',str(r)[:420])
from mpmath import sqrt as _sq, pi as _pi
def evx(s):
    "an exact form as shown: 16√22/77, √3 + 1, −3√6/2, 1/3"
    t=str(s).replace('\u2212','-').replace('\u202f','').replace('·','*').replace('×','*').replace('²','**2')
    t=re.sub(r'(?<=\d) (?=\d{3}(\D|$))','',t); t=re.sub(r'(?<=\d),(?=\d{3}(\D|$))','',t)
    t=re.sub(r'√\(([^()]*)\)',r'S(\1)',t); t=re.sub(r'√(\d+(\.\d+)?)',r'S(\1)',t); t=re.sub(r'(?<=[\d)])\s*(?=[S(π])','*',t); t=re.sub(r'(?<=π)(?=[\dS(])','*',t); t=t.replace('π','P')
    if not re.fullmatch(r'[\d\s+\-*/().SPe]*',t): raise ValueError(t)
    t=re.sub(r'(\d+(\.\d+)?(e-?\d+)?)',r"M('\1')",t)
    return eval(t,{'S':lambda x:_sq(x),'M':mpf,'P':_pi})
def one(s,x,D):
    "one value shown: exact ≈ decimal, exact alone, or a decimal"
    s=s.strip(); x=mpf(x.numerator)/x.denominator if isinstance(x,Fr) else mpf(x)
    if '≈' in s:
        a,b=s.rsplit('≈',1); ok=near(b,x,D) or (abs(x)<1e-12 and abs(val(b)[0])<1e-11)
        a=a.strip().rstrip('=').strip()
        if a:
            try: ok=ok and abs(evx(a)-x)<=mpf('1e-9')*max(1,abs(x))
            except Exception as e: return False
        return ok
    try:
        v=evx(s); return abs(v-x)<=mpf('1e-9')*max(1,abs(x)) or near(s,x,D)
    except Exception: 
        try: return near(s,x,D)
        except Exception: return False
def vec(s,X,D):
    "(a, b, c) ≈ (…)"
    for part in s.split('≈'):
        part=part.strip().rstrip('=').strip()
        if not part: continue
        m=re.match(r'^\((.*)\)$',part)
        if not m: return False
        g=m[1].split(', ')
        if len(g)!=len(X): return False
        for a,b in zip(g,X):
            b=mpf(b)
            if abs(b)<mpf('1e-15'):
                if not abs(evx(a))<mpf('1e-12'): return False
            elif not one(a,b,D): return False
    return True
