# 度・グラードの式と、その答え（mpmath）。 python3 angle-corpus.py > corpus.json
import json,random,sys
from mpmath import *
mp.dps=30
def corpus(half,seed,n):
    u=mpf(half)/pi
    F={'sin':lambda v:sin(v/u),'cos':lambda v:cos(v/u),'tan':lambda v:tan(v/u),'cot':lambda v:cot(v/u),'sec':lambda v:sec(v/u),
       'asin':lambda v:asin(v)*u,'acos':lambda v:acos(v)*u,'atan':lambda v:atan(v)*u,'ln':log,'exp':exp,'sqrt':sqrt,'abs':abs}
    E=[];q=lambda f,a,b:quad(f,linspace(a,b,9))
    def add(k,e,v):
        try: v=v() if callable(v) else v
        except Exception: return
        if v is None: return
        if isinstance(v,mpc):
            if abs(v.imag)>1e-20: return
            v=v.real
        if isnan(v) or isinf(v) or abs(v)>1e12: return
        E.append({'k':k,'e':e,'v':nstr(v,20)})
    # 決めた式
    at=F['atan'];asn=F['asin'];s=F['sin'];c=F['cos'];t=F['tan'];H=mpf(half)
    for e,v in [('integrate(1/(1+x^2),0,1)',pi/4),('integrate(1/(4+x^2),0,2)',pi/8),('integrate(1/(x^2+x+1),0,1)',lambda:q(lambda x:1/(x*x+x+1),0,1)),('integrate(1/sqrt(1-x^2),0,1/2)',pi/6),
      ('integrate(atan(x),0,1)',lambda:q(at,0,1)),('integrate(asin(x),0,1)',lambda:q(asn,0,1)),('integrate(acos(x),0,1)',lambda:q(F['acos'],0,1)),('integrate(x atan(x),0,1)',lambda:q(lambda x:x*at(x),0,1)),('integrate(sqrt(1-x^2),0,1)',pi/4),
      ('integrate(sin(x),0,%d)'%(half/2),u),('integrate(x sin(x),0,%d)'%(half/2),u*u),('integrate(sin(x)^2,0,%d)'%half,H/2),('integrate(sin(x) atan(x),0,1)',lambda:q(lambda x:s(x)*at(x),0,1)),('integrate(1/(1+x^2),0,infinity)',pi/2),('integrate(1/(x^4+1),0,1)',lambda:q(lambda x:1/(x**4+1),0,1)),
      ('integrate(x,0,atan(1))',(H/4)**2/2),('integrate(tan(x),0,%d)'%(half/4),lambda:u*log(2)/2),('integrate(e^x sin(x),0,1)',lambda:q(lambda x:exp(x)*s(x),0,1)),
      ('limit(atan(x)/x,0)',u),('limit(sin(x)/x,0)',1/u),('limit(atan(x),infinity)',H/2),('limit((1-cos(x))/x^2,0)',1/(2*u*u)),('limit(tan(x)/x,0)',1/u),('limit(asin(x)/x,0)',u),('limit(x atan(1/x),infinity)',u),
      ('cauchydist(1,2,3,1)',lambda:mpf(1)/2+atan(mpf(-1)/3)/pi),('cauchydist(1,2,3)',lambda:1/(pi*3*(1+mpf(1)/9))),
      ('max(2,atan(2))',max(2,at(2))),('min(2,atan(2))',min(2,at(2))),('abs(2-atan(2))',abs(2-at(2))),('sqrt((2-atan(2))^2)',abs(2-at(2))),('median(2,atan(2),50)',sorted([2,at(2),50])[1]),
      ('arg(1+i)',H/4),('acot(2)',u*acot(2)),('asec(2)',H/3),('atan2(1,2)',at(mpf(1)/2)),('sin(asin(0.3))',mpf('.3')),('asin(1/2)',H/6),('acos(-1/2)',H*2/3),('sin(30°)',mpf('.5')),('cos(1 rad)',cos(1)),('sin(pi/6 rad)',mpf('.5')),
      ('ln(-1)/i',None),('sinh(1)',sinh(1)),('sum(sin(x),1,3,x)',s(1)+s(2)+s(3)),('sinc(1)',lambda:s(1)/1 if 0 else None),('tan(45°)',1),('taylor(atan(x),x,0,3) where x=0',0)]:
        if v is None: continue
        add('決めた式',e,v)
    R=random.Random(seed)
    P=[('x',lambda x:x),('2*x',lambda x:2*x),('x^2',lambda x:x*x),('x/3',lambda x:x/3),('(x+1)',lambda x:x+1),('(1-x^2)',lambda x:1-x*x),('x/(1+x)',lambda x:x/(1+x)),('1/(1+x^2)',lambda x:1/(1+x*x)),('sqrt(x+1)',lambda x:sqrt(x+1))]
    def g(d):
        if d<=0 or R.random()<.25: return R.choice(P)
        r=R.random()
        if r<.6:
            n=R.choice(['sin','cos','tan','atan','asin','acos','atan','ln','exp','abs']);e,f=g(d-1);h=F[n];return n+'('+e+')',(lambda x,h=h,f=f:h(f(x)))
        o=R.choice('+-*/');(a,f),(b,h)=g(d-1),g(d-1)
        return '('+a+')'+o+'('+b+')',{'+':lambda x:f(x)+h(x),'-':lambda x:f(x)-h(x),'*':lambda x:f(x)*h(x),'/':lambda x:f(x)/h(x)}[o]
    for i in range(n):
        e,f=g(2);k=i%5;x0=mpf(R.choice(['0.2','0.45','0.6']))
        if k==0: add('値',e.replace('exp','@').replace('x',nstr(x0,3)).replace('@','exp'),lambda:f(x0))
        elif k==1: add('微分','diff(%s,x,1,%s)'%(e,nstr(x0,3)),lambda:diff(f,x0))
        elif k==2: add('積分','integrate(%s,0.1,0.6)'%e,lambda:quad(f,linspace(mpf('.1'),mpf('.6'),7)) if all(abs(im(f(z)))<1e-20 for z in (mpf('.1'),mpf('.3'),mpf('.6'))) else nan)
        elif k==3: add('max・min','max(%s,%s)'%(e.replace('exp','@').replace('x',nstr(x0,3)).replace('@','exp'),R.choice(['2','0.5','30'])),None) if 0 else (lambda m:add('max・min','max(%s,%s)'%(e.replace('exp','@').replace('x',nstr(x0,3)).replace('@','exp'),m),lambda:max(re(f(x0)) if abs(im(f(x0)))<1e-20 else nan,mpf(m))))(R.choice(['2','0.5','30']))
        else: (lambda m:add('絶対値','abs(%s-(%s))'%(m,e.replace('exp','@').replace('x',nstr(x0,3)).replace('@','exp')),lambda:abs(mpf(m)-f(x0)) if abs(im(f(x0)))<1e-20 else nan))(R.choice(['2','0.5','30']))
    return E
json.dump({'deg':corpus(180,1,900),'gra':corpus(200,2,400)},sys.stdout)
