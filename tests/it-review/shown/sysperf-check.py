import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shown import *; from math import comb
L=json.load(open(sys.argv[1])); O=json.load(open(sys.argv[2])); c=C(); errs=collections.Counter(); ex={}
F=lambda x:mpf(x.numerator)/x.denominator; TU={'s':Fr(1),'ms':Fr(1,1000),'min':Fr(60),'h':Fr(3600),'µs':Fr(1,10**6),'ns':Fr(1,10**9),'d':Fr(86400)}
BY={'B':1,'kB':1000,'KB':1000,'MB':10**6,'GB':10**9,'TB':10**12,'KiB':1024,'MiB':2**20,'GiB':2**30,'TiB':2**40}; SP={'kbps':10**3,'Mbps':10**6,'Gbps':10**9,'MB/s':8*10**6}
def rel(s):
    s=s.strip(); tok=re.findall(r'\d+/\d+\(|\(|\)|\||[\d.]+',s); p=[0]
    def par():
        r=[ser()]
        while p[0]<len(tok) and tok[p[0]]=='|': p[0]+=1; r.append(ser())
        q=Fr(1)
        for x in r: q*=1-x
        return 1-q
    def ser():
        r=Fr(1)
        while p[0]<len(tok) and tok[p[0]] not in(')','|'):
            t=tok[p[0]]; p[0]+=1
            if t=='(' : r*=par(); p[0]+=1
            elif t.endswith('('): k,n=map(int,t[:-1].split('/')); x=Fr(tok[p[0]]); p[0]+=2; r*=sum(comb(n,i)*x**i*(1-x)**(n-i) for i in range(k,n+1))
            else: r*=Fr(t)
        return r
    return par()
def tm(s):
    g=s.replace('≈','').strip(); v,u=val(g); return v,u
for (t,m,v),r in zip(L,O):
    if 'err' in r or 'none' in r: errs[m,r.get('err','none')[:70]]+=1; ex.setdefault((m,r.get('err','none')[:70]),v); continue
    rows=r['rows']; rec=(v,r['ans'],r['sub'],r['copy'],rows)
    if m=='mm1':
        a=v['lam']; w=Fr(a.split('/')[0])/{'h':3600,'min':60,'s':1}[a.split('/')[1]] if '/' in a else 1/(Fr(a.split()[0])*TU[a.split()[1]]) if ' ' in a else Fr(a); b=v['ts'].split(); ts=Fr(b[0])*(TU[b[1]] if len(b)>1 else 1); rho=w*ts
        W=ts/(1-rho); Wq=W-ts; g=re.search(r'W = (.*?), ρ = (.*?)\)',r['sub'])
        def T(s,x):
            z,u=val(s.replace('≈','')); return near(s.replace('≈','').replace(u,'') if u else s.replace('≈',''),x/(TU[u] if u else 1),6)
        c(m,T(r['ans'].split('=',1)[1],Wq) and T(g[1],W) and one(g[2],rho,6),'Wq W ρ',rec,(float(Wq),float(W),float(rho)))
    elif m=='erl':
        a=mpf(v['a']); cc=int(v['c'])
        def B(n):
            b=mpf(1)
            for i in range(1,n+1): b=a*b/(i+a*b)
            return b
        c(m,one(r['ans'].split('=',1)[1],B(cc),6),'B',rec,B(cc))
        for R in rows:
            n=int(R[0]); b=B(n); c(m,one(R[1].split(' (')[0],b,5),'B row',(v,R),b); C_=b/(1-a/n*(1-b)) if n>a else None; c(m,(R[2]=='—')==(C_ is None) and (C_ is None or one(R[2],C_,5)),'C row',(v,R),C_)
        if v['tgt']:
            n=1; tg=mpf(v['tgt'].split()[0])/100
            while B(n)>tg: n+=1
            g=re.search(r'c for ≤ .*?: (\d+)$',r['copy']); c(m,bool(g) and int(g[1])==n,'needed',rec[:4],n)
    elif m=='rel': x=rel(v['s']); c(m,one(r['ans'].split('=',1)[1],x,8),'A',rec,float(x))
    elif m=='mtbf':
        if v['log']: q=[tuple(map(int,l.split())) for l in v['log'].split('\n')]; A=Fr(sum(x for x,_ in q),sum(x+y for x,y in q))
        else:
            A=Fr(1)
            for x,y in zip(v['mtbf'].split(),v['mttr'].split()): A*=Fr(int(x),int(x)+int(y))
        c(m,one(r['ans'].split('=',1)[1],A,10),'A',rec,float(A))
    elif m=='cpu':
        f=Fr(v['f'].split()[0])*{'GHz':10**9,'MHz':10**6}[v['f'].split()[1]]; cp=sum(Fr(l.split()[0])*int(l.split()[1]) for l in v['mix'].split('\n')); c(m,one(r['ans'].split('=',1)[1],f/cp/10**6,6),'mips',rec,float(f/cp/10**6)); g=re.search(r'CPI = (.*?), an instruction (.*?)\)',r['sub']); z,u=val(g[2].replace('≈','')); c(m,one(g[1],cp,6) and abs(z*mpf(TU[u].numerator)/TU[u].denominator-F(cp/f))<F(cp/f)*mpf('6e-6'),'cpi',rec,(float(cp),float(cp/f)))
    elif m=='cache':
        h,a,b=Fr(v['h']),Fr(v['tc']),Fr(v['tm']); x=h*a+(1-h)*b if not v['h2'] else h*a+(1-h)*(Fr(v['h2'])*Fr(v['t2'])+(1-Fr(v['h2']))*b); c(m,one(r['ans'].split('=',1)[1].replace(' ns',''),x,8),'t',rec,float(x))
    elif m=='disk':
        la=Fr(60000,int(v['rpm']))/2; tr=Fr(int(v['size']),int(v['tr']))*2*la if v['by']=='track' else Fr(int(v['size']),int(v['tr'])*1000); x=Fr(v['seek'])+la+tr; c(m,one(r['ans'].split('=',1)[1].replace(' ms',''),x,8) or one(r['ans'].split('=',1)[1].replace(' ms',''),x,6),'t',rec,float(x))
    elif m=='raid':
        n=int(v['n']); s,u=v['size'].split(); k={'0':n,'1':1,'5':n-1,'6':n-2,'10':n//2}[v['lv']]; z,w=val(r['ans'].replace('Usable ','')); c(m,z*BY[w]==k*int(s)*BY[u],'usable',rec,k*int(s)); p=Fr(v['r']); A={'0':p**n,'1':1-(1-p)**n,'5':sum(comb(n,i)*p**i*(1-p)**(n-i) for i in range(n-1,n+1)),'6':sum(comb(n,i)*p**i*(1-p)**(n-i) for i in range(n-2,n+1)),'10':(1-(1-p)**2)**(n//2)}[v['lv']]; al=' '.join(str(b) for b in r['blocks'])+' '.join(r['steps'])+str(rows); vs=[z for z in re.findall(r'0\.[\d\u202f]+',al)]; c(m,any(near(z,A,k_) for z in vs for k_ in (4,5,6,8,10)),'reliability',(v,al[:300]),float(A))
    elif m=='xfer':
        a,b=v['size'].split(),v['speed'].split(); x=Fr(a[0])*BY[a[1]]*8/(Fr(b[0])*SP[b[1]]*Fr(v['eff'].split()[0])/100); z,u=val(r['ans'].split('=',1)[1].replace('≈','')); c(m,abs(z*mpf(TU[u].numerator)/TU[u].denominator-F(x))<=F(x)*mpf('6e-10'),'t',rec,float(x))
    elif m=='util':
        a=v['size'].split(); n,u=v['cnt'].split('/'); b=v['speed'].split(); x=Fr(a[0])*(BY[a[1]] if len(a)>1 else 1)*8*int(n)/{'s':1,'min':60,'h':3600}[u]/(Fr(b[0])*SP[b[1]]); c(m,one(r['ans'].split('=',1)[1].replace(' %',''),x*100,6),'ρ',rec,float(x*100))
    elif m=='media':
        x=Fr(int(v['w'])*int(v['h'])*int(v['bits']),8)*(int(v['fps'])*int(v['sec']) if v['fps'] else 1)*(Fr(v['ratio']) if v['ratio'] else 1); z=r['ans'].replace(' B',''); c(m,one(z,x,10) or abs(val(z.replace('≈',''))[0]-F(x))<=1,'bytes',rec,float(x))
c.end(4); print('errors:'); [print('  ',n,k,ex[k] if k in ex else '') for k,n in errs.most_common(14)]
sys.exit(1 if any(c.bad.values()) else 0)
