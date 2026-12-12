#!/usr/bin/env python3
"""R-10 preliminary independent checks, not the Android/Giac implementation."""
import json, platform
from pathlib import Path
import sympy as S
import mpmath as mp
P=Path(__file__).resolve().parent
x=S.symbols('x',real=True); k=S.symbols('k',positive=True); a=S.symbols('a',real=True)
mp.mp.dps=90
checks=[]
def run(name,method,fn):
    try:
        v=fn(); assert v is not False
        checks.append(dict(name=name,method=method,status='pass',detail=str(v)))
    except Exception as e:checks.append(dict(name=name,method=method,status='fail',detail=repr(e)))
def mcompare(f,interval,answer):
    with mp.workdps(85):
        v=mp.quad(f,interval); y=answer() if callable(answer) else answer; err=abs(v-y)
        assert err<mp.mpf('1e-65'),str(err)
        return 'value='+mp.nstr(v,70)+'; abs_delta='+mp.nstr(err,8)
def sym_eq(a,b):
    d=S.simplify(a-b);assert d==0,str(d);return 'residual=0'
for r in ['-1','-0.9','-0.5','0','0.125','0.5','1','2','7']:
    def test(r=r):
        with mp.workdps(85):
            z=mp.mpf(r); fn=lambda u:mp.log1p(z*u)/u if u else z
            expected=lambda:mp.pi**2/6+mp.log(z)**2/2+mp.polylog(2,-1/z) if z>1 else -mp.polylog(2,-z)
            return mcompare(fn,[0,mp.mpf('.5'),1],expected)
    run('A-log1p z='+r,'mpmath quadrature vs dilog',test)
run('D09 exact form','SymPy special value',lambda:sym_eq(-S.polylog(2,-1),S.pi**2/12))
run('A inversion derivative','SymPy differentiation',lambda:sym_eq(S.expand_log(S.diff(S.polylog(2,-k)+S.polylog(2,-1/k)+S.log(k)**2/2,k).replace(lambda z:z.func==S.polylog and z.args[0]==1,lambda z:-S.log(1-z.args[1])),force=True),0))
for m in [1,2,3,5,12,25]:
    def test(m=m):
        with mp.workdps(85):
            h=sum((mp.mpf((-1)**(m-1-r))/(r+1) for r in range(m)),mp.mpf(0))
            return mcompare(lambda u:u**(m-1)*mp.log1p(u),[0,1],lambda:((1-(-1)**m)*mp.log(2)-h)/m)
    run('A moment m='+str(m),'mpmath quadrature vs finite sum',test)
for scale in [S.Rational(1,2),S.Integer(1),S.Integer(2),S.Integer(7)]:
    def test(scale=scale):
        with mp.workdps(85):
            z=mp.mpf(str(scale.evalf(85)))
            return mcompare(lambda u:mp.log(mp.sin(z*u)),[0,mp.pi/(4*z),mp.pi/(2*z)],lambda:-mp.pi*mp.log(2)/(2*z))
    run('B logsin scale='+str(scale),'mpmath quadrature vs symmetry formula',test)
for p,q in [(0,0),(2,0),(4,0),(0,2),(2,4),(S.Rational(1,2),S.Rational(3,2)),(20,4)]:
    def test(p=p,q=q):
        with mp.workdps(85):
            pp,qq=mp.mpf(str(S.N(p,85))),mp.mpf(str(S.N(q,85)));A=(pp+1)/2;B=(qq+1)/2
            return mcompare(lambda u:mp.sin(u)**pp*mp.cos(u)**qq*mp.log(mp.sin(u)),[0,mp.pi/4,mp.pi/2],lambda:mp.beta(A,B)/4*(mp.digamma(A)-mp.digamma(A+B)))
    run(f'C beta derivative p={p},q={q}','mpmath quadrature vs beta/digamma',test)
run('D12 exact beta special value','SymPy exact digamma',lambda:sym_eq(S.pi/4*(S.digamma(S.Rational(1,2))-S.digamma(1)),-S.pi*S.log(2)/2))
run('C squared log','mpmath quadrature vs trigamma formula',lambda:mcompare(lambda u:mp.log(mp.sin(u))**2,[0,mp.pi/4,mp.pi/2],lambda:mp.pi/2*(mp.log(2)**2+mp.pi**2/12)))
run('B quarter interval counterexample','mpmath quadrature vs Catalan',lambda:mcompare(lambda u:mp.log(mp.sin(u)),[0,mp.pi/4],lambda:-mp.pi*mp.log(2)/4-mp.catalan/2))
run('C q=-2 finite outside beta rule','mpmath quadrature vs parts',lambda:mcompare(lambda u:mp.log1p(-mp.cos(u)**2)/(2*mp.cos(u)**2) if u>mp.pi/4 else mp.log(mp.sin(u))/mp.cos(u)**2,[0,mp.pi/4,mp.pi/2],lambda:-mp.pi/2))
run('A p=-1 divergence','SymPy endpoint comparison',lambda:sym_eq(S.limit(S.log(1+x)/x,x,0,dir='+'),1))
run('A real-domain crossing','SymPy domain',lambda: S.calculus.util.continuous_domain(S.log(1-2*x),x,S.S.Reals)==S.Interval.open(-S.oo,S.Rational(1,2)))
run('C p=-1 divergence','SymPy endpoint comparison',lambda:sym_eq(S.limit(x/S.sin(x),x,0,dir='+'),1))
run('PV not improper integral','SymPy one-sided limits',lambda: S.limit(S.log(S.Abs(x)),x,0,dir='+')==-S.oo and S.limit(S.log(S.Abs(x)),x,0,dir='-')==-S.oo)
run('root residual insufficient: x²=4','SymPy complete root set',lambda: (2**2-4==0) and S.solveset(x*x-4,x,domain=S.S.Reals)==S.FiniteSet(-2,2) and S.FiniteSet(2)!=S.FiniteSet(-2,2))
run('S06 domain/extraneous root','SymPy domain and substitution',lambda: S.solveset(x*(x-1)-6,x,domain=S.S.Reals)==S.FiniteSet(-2,3) and S.simplify(S.log(3)+S.log(2)-S.log(6))==0 and -2<1)
run('cancellation hole at x=1','SymPy denominator on original expression',lambda: S.denom((x*x-1)/(x-1)).subs(x,1)==0 and S.cancel((x*x-1)/(x-1))==x+1)
run('eigen multiplicity','SymPy characteristic polynomial',lambda: S.diag(2,2,3).eigenvals()=={S.Integer(2):2,S.Integer(3):1})
run('ODE zero solution not captured by division','SymPy residual',lambda: sym_eq(S.diff(S.Integer(0),x)-S.Integer(0)**2,0))
run('ODE initial condition rejects residual-only answer','SymPy substitution',lambda: S.diff(S.exp(x),x)-S.exp(x)==0 and S.exp(x).subs(x,0)!=2)
run('ODE independence test','SymPy Wronskian',lambda: S.wronskian([S.cos(x),2*S.cos(x)],x)==0 and S.simplify(S.wronskian([S.cos(x),S.sin(x)],x))==1)
# Results refer to mathematical references and adversarial conditions, not product behavior.
summary=dict(scope='preliminary mathematical oracle checks; product PoC-10/11 not run',python=platform.python_version(),sympy=S.__version__,mpmath=mp.__version__,passed=sum(c['status']=='pass' for c in checks),failed=sum(c['status']=='fail' for c in checks))
(P/'rules-check-results.json').write_text(json.dumps(dict(summary=summary,checks=checks),ensure_ascii=False,indent=2)+'\n')
print(summary)
for c in checks:
    if c['status']=='fail':print(c)
raise SystemExit(summary['failed']!=0)
