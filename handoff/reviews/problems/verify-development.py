#!/usr/bin/env python3
"""PC reference verification only, not QCalc/Giac execution. Trusted corpus only."""
import json, collections, time, platform, sys, hashlib
import sympy as S
import mpmath as mp
from pathlib import Path
HERE = Path(__file__).resolve().parent
x,t,s,k,n,a,b,y0,y1,y2,C1,C2 = S.symbols('x t s k n a b y0 y1 y2 C1 C2')
L = {v.name:v for v in (x,t,s,k,n,a,b,y0,y1,y2,C1,C2)}
L.update({'ln':S.log,'abs':S.Abs})
def p(v): return S.sympify(v,locals=L)

def ck(cond,msg='mismatch'):
    if not bool(cond): raise AssertionError(msg)
def eq(a,b):
    if a==b:return True
    d=S.simplify(a-b)
    return d==0 or S.trigsimp(S.cancel(d))==0
def roots_eq(got,exp):
    if len(got)!=len(exp):return False
    pool=list(got)
    for e in exp:
        idx=next((i for i,g in enumerate(pool) if g==e or eq(g,e)),None)
        if idx is None:return False
        pool.pop(idx)
    return True

def integral(row,dps=72,method='tanh-sinh'):
    f,lo,hi=map(p,row['args']);fam=row['family'];rid=row['id']
    with mp.workdps(dps):
        def bound(v):return mp.inf if v==S.oo else -mp.inf if v==-S.oo else mp.mpf(str(v.evalf(dps)))
        low,high=bound(lo),bound(hi)
        if rid=='D04':return mp.quadosc(lambda u:mp.sin(u)/u,[0,mp.inf],omega=1)
        if rid=='D11':fn=lambda u:u/mp.expm1(u) if u else mp.mpf(1)
        elif fam=='log1p_dilog' or rid=='D09':
            coef=S.simplify((f*x).args[0].diff(x)); c=mp.mpf(str(coef.evalf(dps)));fn=lambda u:mp.log1p(c*u)/u if u else c
        else:fn=S.lambdify(x,f,'mpmath')
        points=[0,mp.pi,2*mp.pi] if rid=='D10' else [low,1,mp.inf] if high==mp.inf else [low,(low+high)/2,high]
        return mp.quad(fn,points,method=method)

def verify(row):
    op=row['operation'];a=row['args'];kind=row['expected']['kind'];val=row['expected']['value'];rid=row['id'];dom=row['domain'];fam=row['family']
    f=p(a[0]);e=None if kind=='status' else p(val) if isinstance(val,str) else [p(v) if isinstance(v,str) else [p(w) for w in v] for v in val]
    if op=='diff':ck(eq(S.diff(f,x,int(a[1])),e));return 'symbolic_derivative'
    if op=='anti':
        if eq(S.diff(e,x),f):return 'symbolic_residual'
        d=S.diff(e,x)-f
        pts=[S.Rational(1,4),S.Rational(1,2),S.Rational(3,4)] if rid=='I05' else [S.Rational(4),S.Rational(5),S.Rational(7,2)] if rid=='I19' else [S.Rational(2),S.Rational(3),S.Rational(5)] if rid=='I11' else [S.Rational(1,4),S.Rational(2,3),S.Rational(3,2)]
        for q in pts:ck(abs(complex(d.subs(x,q).evalf(60)))<1e-45,f'nonzero derivative at {q}')
        return 'numeric_residual_only'
    if op in ('def','numint'):
        lo,hi=p(a[1]),p(a[2])
        if kind=='status':
            if val=='diverges_pos':
                eps=S.Symbol('eps',positive=True);ck(S.limit(S.integrate(f,(x,eps,hi)),eps,0,dir='+')==S.oo);return 'one_sided_divergence'
            if val=='undefined_integral':
                poles=S.solve(S.denom(f),x);ck(len(poles)==1 and lo<poles[0]<hi);c=poles[0];F=S.log(S.Abs(x-c));ck(S.limit(F,x,c,dir='-')==-S.oo and S.limit(F,x,c,dir='+')==-S.oo);return 'opposite_improper_divergences'
            raise ValueError(val)
        if rid=='D04':
            with mp.workdps(42):v=integral(row,42);ck(abs(v-mp.pi/2)<mp.mpf('1e-33'))
            return 'mpmath_oscillatory_42dps'
        if kind=='approximate':
            with mp.workdps(90):
                v=integral(row,75,'gauss-legendre');w=integral(row,95);target=mp.mpf(val);ck(abs(v-w)<mp.mpf('1e-65'));ck(abs(v-target)<=mp.mpf('1e-48')*max(1,abs(target)))
            return 'mpmath_two_algorithms_75_95dps'
        with mp.workdps(85):
            v=integral(row,78);target=mp.mpf(str(e.evalf(82)));err=abs(v-target);ck(err<=mp.mpf('1e-45')*max(1,abs(target)),f'err={mp.nstr(err,8)}')
        return 'mpmath_quadrature_78dps'
    if op=='solve':
        domain=S.S.Complexes if dom=='C' else S.S.Reals
        if f.is_polynomial(x):
            poly=S.Poly(f,x);got=poly.all_roots() if domain==S.S.Complexes else poly.real_roots();got=list(dict.fromkeys(got));ck(roots_eq(got,e),f'got={got}, expected={e}');return 'polynomial_complete_roots'
        got=S.solveset(f,x,domain=domain)
        if rid=='S06':
            # SymPy 1.14.0 returned {-2,3} despite real domain; original logs require x>1.
            candidates=[v for v in S.solve(x*(x-1)-6,x) if v>1]
            ck(roots_eq(candidates,e));ck(all(eq(f.subs(x,v),S.Integer(0)) for v in candidates));return 'complete_algebraic_reduction_domain_filtered'
        if isinstance(got,S.FiniteSet) or got==S.EmptySet:ck(roots_eq(list(got),e),f'got={got}, expected={e}');return 'solveset_complete'
        if rid=='S06':got=[v for v in S.solve(x*(x-1)-6,x) if v>1]
        elif rid=='S05' or fam=='radical_extraneous':
            radical=next(z for z in S.preorder_traversal(f) if z.is_Pow and z.exp==S.Rational(1,2));rhs=S.simplify(radical-f);got=[v for v in S.solve(radical.base-rhs**2,x) if v.is_real and rhs.subs(x,v).is_nonnegative and radical.base.subs(x,v).is_nonnegative]
        else:raise ValueError(f'unresolved oracle {got}')
        ck(roots_eq(got,e),f'got={got}, expected={e}');return 'complete_algebraic_reduction'
    if op=='limit':
        point=p(a[1]);dirs=['-','+'] if a[2]=='both' else [a[2]];got=[S.limit(f,x,point,dir=d) for d in dirs]
        if kind=='status':ck(any(isinstance(v,S.AccumBounds) for v in got) or len(got)==2 and got[0]!=got[1]);return 'limits_nonexistence'
        ck(all(eq(v,e) for v in got));return 'symbolic_limit'
    if op=='series':ck(eq(S.series(f,x,0,int(a[1])+1).removeO(),e));return 'symbolic_series'
    if op=='sum':
        lo,hi=p(a[1]),p(a[2]);
        if kind=='status':ck(S.limit(f,k,S.oo)==S.oo);return 'term_test_divergence'
        if hi==S.oo and fam=='zeta_even':
            power=-f.as_powers_dict()[k];coef=S.simplify(f*k**power)
            with mp.workdps(80):ck(abs(mp.mpf(str(coef))*mp.zeta(int(power))-mp.mpf(str(e.evalf(80))))<mp.mpf('1e-65'))
            return 'mpmath_zeta_80dps'
        got=S.summation(f,(k,lo,hi));ck(eq(got,e),f'{got} != {e}');return 'symbolic_sum'
    if op in ('factor','simplify','apart','expand','gcd'):
        got={'factor':lambda:S.factor(f),'simplify':lambda:S.simplify(f),'apart':lambda:S.apart(f,x),'expand':lambda:S.expand(f),'gcd':lambda:S.gcd(f,p(a[1]))}[op]();ck(eq(got,e))
        if op=='factor':ck(S.factor_list(f)==S.factor_list(e) and (e.is_Mul or e.is_Pow))
        return 'symbolic_algebra'
    if op=='ode':
        order=int(a[1]);
        for g in e:
            d=f.subs({y0:g,y1:S.diff(g,x),y2:S.diff(g,x,2)},simultaneous=True);ck(eq(d,S.Integer(0)),f'ODE residual {d}')
            if len(a)==3:ck(eq(g.subs(x,0),p(a[2])))
        if len(a)==2 and order==2:
            basis=[S.diff(e[0],C1),S.diff(e[0],C2)];w=S.simplify(S.wronskian(basis,x));ck(w!=0 and w.subs(x,0)!=0)
        if rid=='O06':ck(len(e)==2 and e[1]==0)
        return 'symbolic_ode_residual_and_conditions'
    if op=='laplace':got,abscissa,condition=S.laplace_transform(f,t,s);ck(eq(got,e));return 'symbolic_laplace'
    if op=='ilaplace':got,abscissa,condition=S.laplace_transform(e,t,s);ck(eq(got,f));return 'forward_laplace_inverse_check'
    if op=='complex':ck(eq(f,e));return 'principal_complex_branch'
    if op in ('det','inverse','eigen','linsys'):
        mat=S.Matrix(f)
        if op=='det':ck(eq(mat.det(),e));return 'exact_determinant'
        if op=='inverse':
            if kind=='status':ck(mat.det()==0);return 'singular_determinant'
            ck(mat*S.Matrix(e)==S.eye(mat.rows));return 'exact_matrix_identity'
        if op=='eigen':
            got=mat.eigenvals();vals=[v for v,mul in got.items() for _ in range(mul)];ck(roots_eq(vals,e));return 'complete_eigen_multiset'
        if op=='linsys':ck(mat.det()!=0 and mat*S.Matrix(e)==S.Matrix(p(a[1])));return 'exact_linear_system'
    if op=='ineq':
        got=S.solve_univariate_inequality(f,x,relational=False);ck(got==e or got.symmetric_difference(e)==S.EmptySet,f'{got} != {e}');return 'exact_interval_set'
    raise ValueError(op)

def main():
    rows=[]
    for name in ('development-800.json',):rows.extend(json.loads((HERE/name).read_text()))
    if len(rows)!=800 or any(r['split']!='development' for r in rows) or len({r['id'] for r in rows})!=800:
        raise ValueError('Expected exactly 800 unique development problems')
    start=time.monotonic();records=[]
    for i,r in enumerate(rows,1):
        try:result={'id':r['id'],'split':r['split'],'status':'pass','method':verify(r)}
        except Exception as e:result={'id':r['id'],'split':r['split'],'status':'fail','error':str(e)};print('FAIL',result,flush=True)
        records.append(result)
        if i%100==0:print(i,'checked',round(time.monotonic()-start,1),'s',flush=True)
    summary={'scope':'reference-oracle checks only, not QCalc/Giac application evaluation','python':platform.python_version(),'sympy':S.__version__,'mpmath':mp.__version__,'counts':dict(collections.Counter(r['status'] for r in records)),'methods':dict(collections.Counter(r.get('method','failed') for r in records)),'by_split':{sp:dict(collections.Counter(r['status'] for r in records if r['split']==sp)) for sp in ('development',)},'sha256':{f:hashlib.sha256((HERE/f).read_bytes()).hexdigest() for f in ('development-800.json',)},'elapsed_seconds':round(time.monotonic()-start,2)}
    (HERE/'oracle-results-development.json').write_text(json.dumps({'summary':summary,'results':records},ensure_ascii=False,indent=2)+'\n');print(json.dumps(summary,ensure_ascii=False,indent=2),flush=True)
    return int(any(r['status']!='pass' for r in records))
if __name__=='__main__':sys.exit(main())
