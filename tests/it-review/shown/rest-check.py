import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shown import *; import itertools, heapq, ipaddress
from mpmath import log, factorial, exp
L=json.load(open(sys.argv[1])); O=json.load(open(sys.argv[2])); c=C(); errs=collections.Counter(); ex={}
sg=lambda s:s.replace('−','-').replace('\u202f','').replace(',',''); num=lambda s:[int(x) for x in re.findall(r'-?\d+',sg(s))]
def hms(s): return sum(int(float(a)*0) or float(a)*{'d':86400,'h':3600,'min':60,'s':1,'ms':.001}[u] for a,u in re.findall(r'([\d.]+) (d|h|min|ms|s)\b',s.replace('\u202f','')))
def pyx(t): return t.replace('×','*').replace('÷','/').replace('−','-').replace('^','**')
def tok(t): return re.findall(r'\d+|[A-Z]|[-+*/^()]',t)
P={'+':1,'-':1,'*':2,'/':2,'^':3}
def tree(t):
    t=tok(t); i=[0]
    def e(m):
        x=t[i[0]]; i[0]+=1
        if x=='(': l=e(0); i[0]+=1
        else: l=x
        while i[0]<len(t) and t[i[0]] in P and P[t[i[0]]]>=m: o=t[i[0]]; i[0]+=1; r=e(P[o]+(0 if o=='^' else 1)); l=(o,l,r)
        return l
    return e(1)
post=lambda n:[n] if isinstance(n,str) else post(n[1])+post(n[2])+[n[0]]; pre=lambda n:[n] if isinstance(n,str) else [n[0]]+pre(n[1])+pre(n[2])
def ev(n):
    if isinstance(n,str): return Fr(int(n))
    a,b=ev(n[1]),ev(n[2]); 
    if n[0]=='^':
        if b.denominator!=1 or abs(b)>400: raise OverflowError
        return a**int(b)
    return {'+':a+b,'-':a-b,'*':a*b}[n[0]] if n[0]!='/' else a/b
sh=lambda l:' '.join({'*':'×','/':'÷','-':'−'}.get(x,x) for x in l)
for (t,m,v),r in zip(L,O):
    if 'err' in r or 'none' in r: errs[m,r.get('err','none')[:60]]+=1; ex.setdefault((m,r.get('err','none')[:60]),v); continue
    rows=r['rows']; rec=(v,r['ans'],r['sub'],r['copy'],str(rows)[:500]); A=r['ans']
    if m=='hash':
        ks=list(map(int,v['k'].split())); M=int(v['m'])
        if v['w']=='lin' :
            T=[None]*M; col=0; tr=0; kc=0
            for k in ks:
                j=k%M; tr+=1; kc+=T[j] is not None
                while T[j] is not None: j=(j+1)%M; col+=1; tr+=1
                T[j]=k
            c(m,[x[1] for x in rows]==[str(x) if x is not None else '—' for x in T],'table',rec,T); c(m,num(A)[0]==kc,'collisions',rec,col); c(m,one(re.search('average (.*?) tr',r['sub'])[1],Fr(tr,len(ks)),4),'tries',rec,tr/len(ks))
        else:
            T=[[k for k in ks if k%M==j] for j in range(M)]; g=[[int(z) for z in re.findall(r'\d+',x[1])] for x in rows]; c(m,[sorted(x) for x in g]==[sorted(x) for x in T],'chains',rec,T); c(m,num(A)[0]==sum(max(0,len(x)-1) for x in T) or num(A)[0]==sum(len(x)*(len(x)-1)//2 for x in T),'collisions',rec,T)
    elif m=='bst':
        ks=list(map(int,v['k'].split()))
        def ins(n,k): return (k,None,None) if n is None else (n[0],ins(n[1],k),n[2]) if k<n[0] else (n[0],n[1],ins(n[2],k)) if k>n[0] else n
        n=None
        for k in ks: n=ins(n,k)
        H=lambda n:0 if n is None else 1+max(H(n[1]),H(n[2]))
        if v['f']:
            f=int(v['f']); p=[]; q=n
            while q: p.append(q[0]); q=None if q[0]==f else q[1] if f<q[0] else q[2]
            c(m,num(A.split(':')[1])==p if ':' in A else False,'path',rec,p) if f in ks else c(m,'Not found' in A or 'not' in A.lower(),'not found',rec,p); c(m,num(r['sub'])[0]==H(n),'height',rec,H(n))
        else:
            d=int(v['d']); b=' '.join(r['blocks']); io=' '.join(map(str,sorted(set(ks)-{d}))); c(m,'Inorder'+io+'Pre' in b,'inorder after delete',(v,b[:300]),io)
    elif m=='heap':
        a=list(map(int,A.replace('\u202f','').split())); s=1 if v['mx']=='min' else -1; ks=[s*int(x) for x in v['k'].split()]
        if v['w']=='heapify': h=ks[:]; heapq.heapify(h)
        else:
            h=[]
            for k in ks: heapq.heappush(h,k)
        valid=all(s*a[(i-1)//2]<=s*a[i] for i in range(1,len(a))); c(m,valid and sorted(a)==sorted(s*k for k in ks),'heap',rec,[s*x for x in h])
        if v['w']!='heapify': c(m,a==[s*x for x in h],'same array',rec,[s*x for x in h])
    elif m=='btree':
        ks=list(map(int,v['k'].split())); g=r['blocks']; c(m,num(r['sub'])[0]==len(ks),'keys',rec)
        # height by the textbook: insert, split when m keys, the middle goes up
        M=int(v['m'])
        class N_:
            def __init__(s,k,ch): s.k,s.c=k,ch
        import bisect
        def add(n,k):
            i=bisect.bisect(n.k,k)
            if n.c:
                u=add(n.c[i],k)
                if u: n.k.insert(i,u[0]); n.c[i:i+1]=[u[1],u[2]]
            else: n.k.insert(i,k)
            if len(n.k)>=M: j=(M-1)//2; alt=M//2; return (n.k[j],N_(n.k[:j],n.c[:j+1]),N_(n.k[j+1:],n.c[j+1:]))
        root=N_([],[])
        for k in ks:
            u=add(root,k)
            if u: root=N_([u[0]],[u[1],u[2]])
        h=0; q=root
        while q: h+=1; q=q.c[0] if q.c else None
        c('btree height (lower middle)',num(A)[0]==h,'height',rec,h)
    elif m=='rec':
        n=int(v['n']); 
        if v['f']=='hanoi': c(m,num(A)[0]==2**n-1,'hanoi',rec)
        elif v['f']=='fact': c(m,num(A)[-1]==int(factorial(n)),'fact',rec)
        else:
            a,b=0,1; 
            for _ in range(n): a,b=b,a+b
            c(m,num(A)[-1]==a and num(r['sub'])[0]==2*b-1,'fib',rec,(a,2*b-1))
    elif m=='knap':
        it=[tuple(map(int,l.split())) for l in v['it'].split('\n')]; C_=int(v['c']); best=max(sum(x[1] for x in s) for k in range(len(it)+1) for s in itertools.combinations(it,k) if sum(x[0] for x in s)<=C_); ch=[int(x) for x in re.findall(r'#(\d+)',r['sub'])]; c(m,num(A)[0]==best and sum(it[i-1][1] for i in ch)==best and sum(it[i-1][0] for i in ch)<=C_,'best',rec,best)
    elif m=='lcs':
        a,b=v['a'],v['b']; D=[[0]*(len(b)+1) for _ in range(len(a)+1)]
        for i in range(len(a)):
            for j in range(len(b)): D[i+1][j+1]=D[i][j]+1 if a[i]==b[j] else max(D[i][j+1],D[i+1][j])
        n=D[-1][-1]; s=re.search('“(.*)”',A); s=s[1] if s else ''; sub=lambda s,t:all(ch in it for it in [iter(t)] for ch in s); c(m,len(s)==n and sub(s,a) and sub(s,b),'lcs',rec,n)
    elif m=='greedy':
        cs=list(map(int,v['c'].split())); x=int(v['x']); g=0; q=x
        for z in sorted(cs)[::-1]: g+=q//z; q%=z
        D=[0]+[10**9]*x
        for i in range(1,x+1): D[i]=min(D[i-z]+1 for z in cs if z<=i)
        c(m,num(A)[0]==g and num(r['sub'])[0]==D[x],'coins',rec,(g,D[x]))
    elif m=='mst':
        E=sorted((int(l.split()[3]),l.split()[0],l.split()[2]) for l in v['g'].split('\n')); p={}; f=lambda x:x if p.setdefault(x,x)==x else f(p[x]); w=0
        for q,a,b in E:
            if f(a)!=f(b): p[f(a)]=f(b); w+=q
        c(m,num(A)[0]==w,'weight',rec,w)
    elif m=='bf':
        E=[(l.split()[0],l.split()[2],int(l.split()[3])) for l in v['g'].split('\n')]; V=sorted({x for e in E for x in e[:2]}); D={x:None for x in V}; D[v['s']]=0; neg=False
        for k in range(len(V)):
            ch=False
            for a,b,w in E:
                if D[a] is not None and (D[b] is None or D[a]+w<D[b]): D[b]=D[a]+w; ch=True
            if not ch: break
        else: neg=True
        if neg: c(m,'negative cycle' in A,'negative',rec,D)
        else: g=dict(x.split(' ') for x in sg(A.replace(', ',';')).split(';')); c(m,all(g[x]==(str(D[x]) if D[x] is not None else '∞') for x in V),'distances',rec,D)
    elif m=='info':
        p=[int(l.split()[1]) for l in v['p'].split('\n')]; s=sum(p); H=-sum(mpf(x)/s*log(mpf(x)/s,2) for x in p); c(m,one(A.replace(' bit',''),H,10),'entropy',rec,H)
    elif m=='sum':
        b=bytes.fromhex(v['x']); 
        if v['m']=='mod256': w='%02X'%(sum(b)%256)
        elif v['m']=='twos': w='%02X'%(-sum(b)%256)
        else:
            s=sum(b[i]<<8|b[i+1] for i in range(0,len(b),2)); 
            while s>>16: s=(s&0xffff)+(s>>16)
            w='%04X'%(~s&0xffff)
        c(m,A==w,v['m'],rec,w)
    elif m=='cd':
        x=v['x']; d=[int(z) for z in x]; w=str(-sum(a*(3 if i%2 else 1) for i,a in enumerate(d))%10) if v['w']=='ean' else 'X' if v['w']=='isbn' and -sum(a*(10-i) for i,a in enumerate(d))%11==10 else str(-sum(a*(10-i) for i,a in enumerate(d))%11) if v['w']=='isbn' else str(-sum(sum(divmod(a*(2 if i%2==0 else 1),10)) for i,a in enumerate(d[::-1]))%10); c(m,A.split()[-1]==w and r['copy'].endswith(x+w),v['w'],rec,w)
    elif m=='mod': c(m,num(A)[-1]==eval(pyx(v['x']))%int(v['n']),'mod',rec,eval(pyx(v['x']))%int(v['n']))
    elif m=='cong':
        q=[tuple(map(int,re.findall(r'\d+',l))) for l in v['x'].split('\n')]; import math; M=1
        for _,_,n in q: M=M*n//math.gcd(M,n)
        S_=[x for x in range(M) if all((a*x-b)%n==0 for a,b,n in q)]
        if not S_: c(m,'No solution' in A,'none',rec)
        else: per=M//len(S_); c(m,num(A)==[S_[0],per],'solution',rec,(S_[0],per))
    elif m=='pow': c(m,num(A)[-1]==pow(int(v['a']),int(v['e']),int(v['n'])),'pow',rec)
    elif m=='rsa':
        p,q,e=int(v['p']),int(v['q']),int(v['e']); n=p*q; import math; ph=(p-1)*(q-1); la=ph//math.gcd(p-1,q-1); g=num(A); c(m,g[0]==n and g[1]==e and g[2]in(pow(e,-1,ph),pow(e,-1,la)) and num(r['sub'])[0]==pow(int(v['m']),e,n),'rsa',rec,(pow(e,-1,ph),pow(int(v['m']),e,n)))
    elif m=='dh': p=int(v['p']); c(m,num(A)[0]==pow(int(v['g']),int(v['a'])*int(v['b']),p),'dh',rec)
    elif m=='adder':
        a,b=int(v['a']),int(v['b']); c(m,int(A,2)==a+b and num(r['sub'])[0]==a+b,'sum',rec); w=len(rows); cy=0; ok=True
        for R in rows[::-1]:
            i=int(R[0]); x,y=a>>i&1,b>>i&1; s=x+y+cy; ok&=[int(z) for z in R[1:]]==[x,y,cy,s&1,s>>1]; cy=s>>1
        c(m,ok,'rows',rec)
    elif m=='ff':
        q=int(v['q']); Q=[q]
        for z in v['s'].split(): q={'sr':lambda:1 if z=='10' else 0 if z=='01' else q,'jk':lambda:{'00':q,'10':1,'01':0,'11':1-q}[z],'d':lambda:int(z),'t':lambda:q^int(z)}[v['t']](); Q.append(q)
        c(m,A=='Q: '+''.join(map(str,Q)),'Q',rec,Q)
    elif m=='v4s':
        N_=ipaddress.ip_network(v['net']); nd=v['need']
        if nd.startswith('N'):
            q=sorted(((int(l.split()[1]),i,l.split()[0]) for i,l in enumerate(nd.split('\n'))),key=lambda z:-z[0]); g=[ipaddress.ip_network(R[3]) for R in rows]; c(m,all(x.subnet_of(N_) for x in g) and all(not a.overlaps(b) for a,b in itertools.combinations(g,2)),'fit',rec); D=dict((z,k) for k,_,z in q); c(m,all(2**(32-x.prefixlen)-2>=D[R[1]]>2**(31-x.prefixlen)-2 and int(sg(R[7]))==2**(32-x.prefixlen)-2-D[R[1]] and R[4]==str(x[1]) and R[5]==str(x[-2]) and R[6]==str(x[-1]) for x,R in zip(g,rows)),'rows',rec,q)
        else:
            pf=int(nd[1:]) if nd[0]=='/' else N_.prefixlen+max(0,(int(nd)-1).bit_length()); g=list(N_.subnets(new_prefix=pf)); c(m,all(R[1]==str(x) and R[2]==str(x[1]) and R[3]==str(x[-2]) and R[4]==str(x[-1]) for x,R in zip(g,rows)) and num(A)[0]==len(g),'split',rec,(pf,len(g)))
    elif m=='v4a':
        w=[str(x) for x in ipaddress.collapse_addresses(ipaddress.ip_network(z) for z in v['x'].split('\n'))]; c(m,[R[0] for R in rows]==w,'blocks',rec,w); lo=min(int(ipaddress.ip_network(x)[0]) for x in w); hi=max(int(ipaddress.ip_network(x)[-1]) for x in w); pf=32-(lo^hi).bit_length(); one_=ipaddress.ip_network((lo>>(32-pf)<<(32-pf) if pf<32 else lo,pf)); g=re.search(r'one route: (\S+), ([\d,]+)',r['sub']); c(m,(not g and len(w)==1) or (g and g[1]==str(one_) and int(sg(g[2]))==one_.num_addresses-sum(ipaddress.ip_network(x).num_addresses for x in w)),'route',rec,one_)
    elif m=='perm':
        n=int(v['x'],8); import stat; s=stat.filemode(n)[1:]; c(m,A.split(' = ')[1]==s,'perm',rec,s)
    elif m=='mask':
        w=int(v['w']); M=2**w-1; a=int(v['a'],16)&M; b=int(v['b'],16) if v['b'].startswith('0x') else int(v['b']); sa=a-2**w if a>>(w-1) else a; q={'and':lambda:a&b,'or':lambda:a|b,'xor':lambda:a^b,'clr':lambda:a&~b,'shl':lambda:a<<b,'shr':lambda:a>>b,'sar':lambda:sa>>b}[v['op']]()&M; c(m,int(A.split(' = ')[0],16)==q and num(A.split(' = ')[1])[0]==q,v['op'],rec,hex(q))
    elif m=='sla':
        x=Fr(v['a'].split()[0]) if v['a'] else None
        if x is None:
            x=Fr(1)
            for z in v['parts'].split(' % '): x*=Fr(z.replace(' %','').replace('%',''))/100
            x*=100
        c(m,one(A.replace('Availability ','').replace(' %',''),x,8),'A',rec,float(x)); c(m,abs(hms(rows[0][1])-float((100-x)/100*365*86400))<=(31 if ' d ' in rows[0][1] else 0.51) and abs(hms(rows[1][1])-float((100-x)/100*30*86400))<=(31 if ' d ' in rows[1][1] else 0.51) and abs(hms(rows[2][1])-float((100-x)/100*7*86400))<=0.51,'down',rec,float((100-x)/100*365*86400))
    elif m=='mmc':
        lam=mpf(v['lam'].split('/')[0])/3600; ts=mpf(v['ts'].split()[0])*60; a=lam*ts; T=mpf(v['t'].split()[0]); p=mpf(v['p'].split()[0])/100
        def st(n):
            b=mpf(1)
            for i in range(1,n+1): b=a*b/(i+a*b)
            pw=b/(1-a/n*(1-b)); return pw,pw*ts/(n-a),1-pw*exp(-(n-a)*T/ts)
        n=int(a)+1
        while not (st(n)[2]>=p if v['goal']=='sl' else st(n)[1]<=T if v['goal']=='wq' else st(n)[0]<=p): n+=1
        c(m,num(A)[0]==n,'servers',rec,n)
        for R in rows: k=int(R[0]); s=st(k); c(m,near(R[1],a/k,4) and near(R[2],s[0]*100,4,'%') and (R[4]=='—' or near(R[4],s[2]*100,4,'%')),'row',(v,R),s)
    elif m=='backup':
        s=int(v['size'].split()[0])*10**12; ch=Fr(v['chg'].split()[0])/100; ra=int(v['rate'].split()[0])*10**6; D=[s]+[s*ch*(1 if v['type']=='inc' else i) for i in range(1,7)]; c(m,all(abs(hms(R[3])-float(Fr(x)/ra))<=0.51 for R,x in zip(rows,D)),'times',rec,[float(Fr(x)/ra) for x in D]); g=re.search(r'Storage for (\d+) weeks?: ([\d.,\u202f ]+) (TB|PB|GB)',r['copy']); c(m,bool(g) and near(g[2],sum(map(Fr,D))*int(v['keep'])/{'GB':10**9,'TB':10**12,'PB':10**15}[g[3]],4),'storage',rec,float(sum(map(Fr,D))*int(v['keep'])))
    elif m=='rpn':
        n=tree(v['x']); w=sh(post(n)); c(m,A==w,'rpn',rec,w); g=r['copy'].split(' = '); 
        try: q=ev(n)
        except (OverflowError,ZeroDivisionError): q=None
        if q is not None and len(g)>1: c(m,one(g[1],q,10),'value',rec,float(q) if abs(q)<1e300 else q)
    elif m=='tree': n=tree(v['x']); c(m,rows[0][1]==sh(pre(n)) and rows[2][1]==sh(post(n)),'orders',rec,(sh(pre(n)),sh(post(n))))
    elif m=='pw':
        par=[[x.strip() for x in l.split(':')[1].split(',')] for l in v['p'].split('\n')]; T=[R[1:] for R in rows]; k=int(v['t']); miss=[(I_,vs) for I_ in itertools.combinations(range(len(par)),k) for vs in itertools.product(*[par[i] for i in I_]) if not any(all(R[i]==x for i,x in zip(I_,vs)) for R in T)]; c(m,not miss,'covers',rec,miss[:3])
    elif m=='cov':
        e=v['e']; V=list(dict.fromkeys(re.findall(r'\b[a-d]\b',e))); f=lambda b:bool(eval(e,dict(zip(V,b)))); al=list(itertools.product([False,True],repeat=len(V))); pr={i:[(b,b[:i]+(not b[i],)+b[i+1:]) for b in al if not b[i] and f(b)!=f(b[:i]+(True,)+b[i+1:])] for i in range(len(V))}
        g=[x for x in rows if x[0]=='MC/DC'][0][2]; n=num(g)[0] if re.match(r'\d+:',g) else None; st=[tuple(z=='1' for z in q.split()) for q in g.split(': ',1)[1].split(' | ')] if n and '…' not in g else None
        if all(pr.values()):
            best=next(k for k in range(1,2**len(V)+1) for s in itertools.combinations(al,k) if all(any(a in s and b in s for a,b in pr[i]) for i in pr)); c(m,n==best,'MC/DC min',rec,best)
            if st: c(m,all(any(a in st and b in st for a,b in pr[i]) for i in pr),'MC/DC set',rec)
        else: c('cov without influence',True,'',rec); W=(v,A,r['sub'],g); ex.setdefault(('cov','no influence'),W)
c.end(3); print('errors:'); [print('  ',n,k,ex[k] if k in ex else '') for k,n in errs.most_common(14)]; print(ex.get(('cov','no influence')))
sys.exit(1 if any(c.bad.values()) else 0)
