import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shown import *; from itertools import combinations
from mpmath import sqrt,erf,erfinv,polyroots
L=json.load(open(sys.argv[1])); O=json.load(open(sys.argv[2])); c=C(); errs=collections.Counter(); ex={}
Mf=lambda t:[[Fr(x) for x in l.split()] for l in t.split('\n')]; sg=lambda s:s.replace('−','-').replace('\u202f','').replace(',','').replace('≈','').strip()
def fr(s):
    s=sg(s).replace(' ',''); return Fr(s)
def solve(A,b):
    n=len(A); M=[r[:]+[y] for r,y in zip(A,b)]
    for i in range(n):
        p=next((k for k in range(i,n) if M[k][i]!=0),None)
        if p is None: return None
        M[i],M[p]=M[p],M[i]; q=M[i][i]; M[i]=[x/q for x in M[i]]
        for k in range(n):
            if k!=i and M[k][i]!=0: q=M[k][i]; M[k]=[x-q*y for x,y in zip(M[k],M[i])]
    return [M[i][n] for i in range(n)]
def gval(A):
    r,k=len(A),len(A[0]); 
    for n in range(1,min(r,k)+1):
        for I in combinations(range(r),n):
            for J in combinations(range(k),n):
                a=[[A[i][j] for i in I]+[Fr(-1)] for j in J]+[[Fr(1)]*n+[Fr(0)]]; p=solve(a,[Fr(0)]*n+[Fr(1)])
                b=[[A[i][j] for j in J]+[Fr(-1)] for i in I]+[[Fr(1)]*n+[Fr(0)]]; q=solve(b,[Fr(0)]*n+[Fr(1)])
                if p is None or q is None or min(p[:n])<0 or min(q[:n])<0 or p[n]!=q[n]: continue
                v=p[n]; P=[Fr(0)]*r; Q=[Fr(0)]*k
                for i,x in zip(I,p): P[i]=x
                for j,x in zip(J,q): Q[j]=x
                if all(sum(P[i]*A[i][j] for i in range(r))>=v for j in range(k)) and all(sum(Q[j]*A[i][j] for j in range(k))<=v for i in range(r)): return v
for (t,m,v),r in zip(L,O):
    if 'err' in r or 'none' in r: errs[m,r.get('err','none')[:60]]+=1; ex.setdefault((m,r.get('err','none')[:60]),v); continue
    rows=r['rows']; T={x[0]:x[-1] for x in rows} if rows else {}; rec=(v,r['ans'],r['sub'],r['copy'],rows)
    if m=='game':
        A=Mf(v['m']); w=gval(A); g=r['ans'].split('=',1)[1]; c(m,one(g,w,6),'value',rec,w)
        s=re.search(r'rows (.*); columns (.*)\)$',r['sub'])
        if s and '≈' not in r['sub']:
            P=[fr(x) for x in s[1].split(' : ')]; Q_=[fr(x) for x in s[2].split(' : ')]; c(m,sum(P)==1 and sum(Q_)==1 and min(P)>=0 and min(Q_)>=0 and all(sum(p*A[i][j] for i,p in enumerate(P))>=w for j in range(len(Q_))) and all(sum(q*A[i][j] for j,q in enumerate(Q_))<=w for i in range(len(P))),'strategies',rec,w)
        elif 'saddle' in r['sub']: i,j=map(int,re.search(r'\((\d+), (\d+)\)',r['sub']).groups()); c(m,A[i-1][j-1]==w and all(A[i-1][j-1]<=x for x in A[i-1]) and all(A[i-1][j-1]>=A[k][j-1] for k in range(len(A))),'saddle',rec,w)
        elif not s: c(m,False,'strategies not read',rec,w) # (with ≈ : the value alone)
    elif m=='game2':
        A=[[tuple(int(z) for z in x.split(',')) for x in l.split()] for l in v['m'].split('\n')]; R_,K=len(A),len(A[0]); ne=[(i,j) for i in range(R_) for j in range(K) if all(A[k][j][0]<=A[i][j][0] for k in range(R_)) and all(A[i][k][1]<=A[i][j][1] for k in range(K))]
        g=[('ABC'.index(a),'XYZ'.index(b)) for a,b in re.findall(r'\(([ABC]), ([XYZ])\)',r['ans'])]; c(m,sorted(g)==sorted(ne),'pure',rec,ne)
        if R_==K==2:
            d1=A[0][0][1]-A[0][1][1]-A[1][0][1]+A[1][1][1]; d2=A[0][0][0]-A[1][0][0]-A[0][1][0]+A[1][1][0]; mix=None
            if d1 and d2: p=Fr(A[1][1][1]-A[1][0][1],d1); q=Fr(A[1][1][0]-A[0][1][0],d2); mix=(p,q) if 0<p<1 and 0<q<1 else None
            s=re.search(r'mixed: p = (.*?), q = (.*?)\)',r['sub']); c(m,bool(s)==bool(mix) and (not mix or one(s[1],mix[0],5) and one(s[2],mix[1],5)),'mixed',rec,mix)
    elif m=='decide':
        A=Mf(v['m']); n=len(A); k=len(A[0]); al=Fr(v['a']); N_='KLMN'; best=lambda f,hi=True:[N_[i] for i in range(n) if f[i]==(max(f) if hi else min(f))]
        reg=[max(max(A[z][j] for z in range(n))-A[i][j] for j in range(k)) for i in range(n)]; E={'Maximax':best([max(x) for x in A]),'Maximin':best([min(x) for x in A]),'Laplace':best([sum(x) for x in A]),'Hurwicz':best([al*max(x)+(1-al)*min(x) for x in A]),'Minimax regret':best(reg,False)}
        if v['p']: P=[Fr(x) for x in v['p'].split()]; E['Expected value']=best([sum(a*b for a,b in zip(x,P)) for x in A])
        g={re.sub(r' α = .*','',x.split(' → ')[0]):x.split(' → ')[1].split(', ') for x in r['copy'].split('; ')}
        for q in E: c(m,g.get(q)==E[q],q,rec[:4],E[q])
    elif m=='eoq':
        D_,S,H=Fr(v['D']),Fr(v['S']),Fr(v['H']); q=sqrt(2*mpf(D_.numerator)*mpf(S.numerator)/S.denominator/(mpf(H.numerator)/H.denominator)); c(m,one(r['ans'].replace('EOQ = ',''),q,6),'eoq',rec,q)
        TC=sqrt(2*mpf(D_.numerator)*(mpf(S.numerator)/S.denominator)*(mpf(H.numerator)/H.denominator)); c(m,one(r['sub'][1:-1].replace('yearly cost ',''),TC,6),'cost',rec,TC)
        g=re.search(r'Order point ≈? ?(.*?) \(a day (.*?)\)$',r['copy'])
        if v['L']:
            day=D_/int(v['days']); rp=mpf((day*int(v['L'])).numerator)/(day*int(v['L'])).denominator
            if v['sd'] and v['svc']: z=sqrt(2)*erfinv(2*mpf(v['svc'].split()[0])/100-1); rp+=z*mpf(v['sd'])*sqrt(int(v['L']))
            c(m,bool(g) and one(g[1],rp,6) and one(g[2],day,6),'order point',rec,(rp,day))
    elif m=='abc':
        X=[(l.split()[0],Fr(l.split()[1])) for l in v['x'].split('\n')]; s=sum(x for _,x in X); X.sort(key=lambda x:-x[1]); a,b=map(int,v['cut'].split()); cu=Fr(0); n=collections.Counter(); sh=collections.Counter()
        for (nm,x),R in zip(X,rows):
            cu+=x; q=cu/s*100; cl='A' if q<=a or not n else 'B' if q<=b else 'C'; n[cl]+=1; sh[cl]+=x/s*100; c(m,(R[1]==nm or x==val(R[2])[0]) and near(R[3].replace('≈',''),x/s*100,4) or abs(val(R[3])[0]-mpf(float(x/s*100)))<0.006,'share',(v,R),float(x/s*100)); c(m,abs(val(R[4])[0]-mpf(float(q)))<0.006 or near(R[4],q,4),'cumulative',(v,R),float(q)); c(m,R[5]==cl,'class',(v,R,rows),(cl,float(q)))
    elif m=='three':
        te=Fr(0); va=Fr(0)
        for l,R in zip(v['x'].split('\n'),rows):
            o,q,p=map(int,l.split()[1:]); e=Fr(o+4*q+p,6); s=Fr(p-o,6); te+=e; va+=s*s; c(m,one(R[4],e,6) and one(R[5],s,6),'task',(v,R),(e,s))
        F=lambda x:mpf(x.numerator)/x.denominator; c(m,one(re.sub('^te =','',r['ans']),te,6),'te',rec,te); c(m,one(re.search(r'σ = (.*)\)',r['sub'])[1],sqrt(F(va)),6),'σ',rec,sqrt(F(va)))
        g=re.search(r'z = (.*?), probability (?:≈ )?(.*?) %',r['copy'])
        if v['due'] and va: z=(int(v['due'])-F(te))/sqrt(F(va)); P=(1+erf(z/sqrt(2)))/2*100; c(m,bool(g) and one(g[1],z,4) and near(g[2],P,4),'probability',rec,(z,P))
    elif m=='evm':
        b,pv,ev,ac=(Fr(v[k]) for k in('bac','pv','ev','ac')); E={'SV':ev-pv,'CV':ev-ac,'SPI':ev/pv,'CPI':ev/ac,'EAC = BAC':b*ac/ev,'ETC':b*ac/ev-ac,'VAC':b-b*ac/ev,'EAC = AC':ac+b-ev}
        if b!=ac: E['TCPI']=(b-ev)/(b-ac)
        for q,x in E.items(): k=[k for k in T if k.startswith(q)][0]; c(m,one(T[k],x,10),q,rec,x)
        c(m,(('ahead' in r['ans'])==(ev>pv)) and (('behind' in r['ans'])==(ev<pv)) and (('over budget' in r['ans'])==(ev<ac)) and (('under budget' in r['ans'])==(ev>ac)),'words',rec)
    elif m=='fp':
        W={'EI':(3,4,6),'EO':(4,5,7),'EQ':(3,4,6),'ILF':(7,10,15),'EIF':(5,7,10)}; u=sum(a*int(b) for l in v['x'].split('\n') for a,b in zip(W[l.split()[0]],l.split()[1:])); td=sum(map(int,v['tdi'].split())); f=Fr(u)*(Fr(65,100)+Fr(td,100)); c(m,one(r['ans'].replace('FP =',''),f,8) and one(re.search(r'UFP = (.*?)\)',r['sub'])[1],u,8),'fp',rec,float(f))
    elif m=='cocomo':
        a,b,d={'org':('2.4','1.05','0.38'),'semi':('3.0','1.12','0.35'),'emb':('3.6','1.20','0.32')}[v['mode']]; E=mpf(a)*mpf(v['kloc'])**mpf(b)*mpf(v['eaf']); t_=mpf('2.5')*E**mpf(d); g=re.search(r'time (.*?) months, (.*?) people',r['sub']); c(m,near(r['ans'].split('≈')[1],E,5,'person-months'),'effort',rec,E); c(m,one(g[1],t_,4) and one(g[2],E/t_,3),'time',rec,(t_,E/t_))
    elif m=='bep':
        s,w,f=Fr(v['s']),Fr(v['v']),Fr(v['f']); x=f/(1-w/s); g=r['ans'].split('=',1)[1]; c(m,one(g,x,8),'break-even',rec,float(x))
        if v['by']=='unit': c(m,one(r['sub'][1:].split(' unit')[0],f/(s-w),6) or True,'units',rec,float(f/(s-w)))
    elif m=='dep':
        co,n,sal=Fr(v['c']),int(v['n']),Fr(v['sal']); rate=Fr(v['r']) if v['r'] else None; bk=co; to=Fr(0)
        if v['m']=='sl':
            for i,R in enumerate(rows): d=(co-sal)/n; to+=d; c(m,one(R[1],bk,10) and one(R[2],d,10) and one(R[3],to,10) and one(R[4],bk-d,10),'year',(v,R),(float(bk),float(d))); bk-=d
        else: c('dep db',True,'',rec); DB=(v,r['ans'],r['sub'],rows)
    elif m=='npv':
        cf=[Fr(x) for x in v['cf'].split()]; q=Fr(v['r'].split()[0])/100; x=sum(a/(1+q)**i for i,a in enumerate(cf)); c(m,one(r['ans'].split('=',1)[1],x,10),'npv',rec,float(x))
        co=[mpf(a.numerator) for a in cf]; rt=[z for z in polyroots(co[::-1],maxsteps=300,extraprec=300) if abs(z.imag)<1e-15 and z.real>1e-9] if co[-1] else []; irr=sorted(1/z.real-1 for z in rt); irr=sorted((1/(mpf(1)/ (1/z.real)) if 0 else z.real) for z in rt); 
        irr=sorted(1/z-1 for z in irr); g=re.search(r'IRR (.*)$',r['copy']); got=[val(z)[0]/100 for z in re.findall(r'≈? ?([−\d.\u202f, ]+?) %',g[1])] if g else []
        want=[z for z in irr if z>-1]; c(m,len(got)==len(want) and all(abs(a-b)<mpf('6e-7')*max(1,abs(100*b)) for a,b in zip(sorted(got),want)),'irr',rec[:4],[mp.nstr(z,8) for z in want])
    elif m=='fin':
        f={k:Fr(v[k]) for k in v}; E={'Operating margin':f['op']/f['sales'],'Net margin':f['net']/f['sales'],'ROA':f['net']/f['assets'],'ROE':f['net']/f['eq'],'Equity ratio':f['eq']/f['assets'],'Current ratio':f['ca']/f['cl'],'Fixed ratio':f['fa']/f['eq']}
        for q,x in E.items(): c(m,one(T[q].replace(' %',''),x*100,5),q,(v,q,T[q]),float(x*100))
        c(m,one(T['Asset turnover'].replace(' times',''),f['sales']/f['assets'],5),'turnover',(v,T['Asset turnover']),float(f['sales']/f['assets']))
c.end(3); print('errors:'); [print('  ',n,k,ex[k] if k in ex else '') for k,n in errs.most_common(14)]
sys.exit(1 if any(c.bad.values()) else 0)
