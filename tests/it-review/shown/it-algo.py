# Random values for the tools of IT, and their answers worked out here another way: python3 it-algo.py gen SEED N q.json; node ask.cjs q.json o.json (its head says how); python3 it-algo.py chk q.json o.json
import json, random, sys, re, itertools
from fractions import Fraction as F
from decimal import Decimal as D
def num(t): return F(t.replace('−','-').replace(',','').replace('\u202f','').replace(' ',''))
def sorts(a, k):
    a=a[:]; n=len(a); c=[0,0]
    def less(i,j): c[0]+=1; return a[i]<a[j]
    def sw(i,j):
        if i!=j: a[i],a[j]=a[j],a[i]; c[1]+=1
    if k=='Bubble':
        for e in range(n-1,0,-1):
            any_=False
            for j in range(e):
                if less(j+1,j): sw(j,j+1); any_=True
            if not any_: break
    elif k=='Selection':
        for i in range(n-1):
            m=i
            for j in range(i+1,n):
                if less(j,m): m=j
            sw(i,m)
    elif k=='Insertion':
        inv=sum(a[i]>a[j] for i in range(n) for j in range(i+1,n)); cm=0; b=a[:]
        for i in range(1,n):
            s=sorted(b[:i]); g=sum(x>b[i] for x in s); cm+= g+(1 if g<i else 0)
        return [cm,inv]
    elif k=='Merge':
        def ms(x):
            if len(x)<2: return x
            m=(len(x)+1)//2; l,r=ms(x[:m]),ms(x[m:]); o=[]
            while l and r: c[0]+=1; o.append(r.pop(0) if r[0]<l[0] else l.pop(0))
            c[1]+=len(o)+len(l)+len(r); return o+l+r
        ms(a)
    else: return None
    return c
def gen(R):
    k=R.choice(['sort','search','hash','bst','heap','btree','knap','lcs','greedy','mst','bf','ds','rec'])
    dec=R.random()<.35
    nu=lambda lo,hi: str(R.randint(lo,hi)) if not dec else '%.*f'%(R.randint(1,2),R.uniform(lo,hi))
    if k=='sort': return [k,{'a':' '.join(nu(-50,99) for _ in range(R.randint(1,14))),'alg':R.choice(['bubble','select','insert','shell','merge','quick','heap'])}]
    if k=='search':
        a=[nu(-50,99) for _ in range(R.randint(1,14))]; m=R.choice(['bin','lin'])
        if m=='bin': a.sort(key=F)
        return [k,{'a':' '.join(a),'x':R.choice(a+[nu(-50,99)]),'m':m}]
    if k=='hash':
        m=R.randint(3,17); return [k,{'k':' '.join(str(R.randint(-99,999)) if R.random()<.7 else R.choice(['ab','cat','東京','z','ba']) for _ in range(R.randint(1,m))),'m':str(m),'w':R.choice(['open','chain'])}]
    if k=='bst': a=[R.randint(-20,60) for _ in range(R.randint(1,14))]; return [k,{'k':' '.join(map(str,a)),'f':str(R.choice(a+[R.randint(-20,60)])) if R.random()<.7 else '','d':str(R.choice(a)) if R.random()<.5 else ''}]
    if k=='heap': return [k,{'k':' '.join(nu(-50,99) for _ in range(R.randint(1,14))),'mx':R.choice(['max','min']),'w':R.choice(['insert','heapify'])}]
    if k=='btree': return [k,{'k':' '.join(str(R.randint(0,99)) for _ in range(R.randint(1,25))),'m':R.choice('345')}]
    if k=='knap': return [k,{'it':'\n'.join('%d %s'%(R.randint(1,9),nu(0,30)) for _ in range(R.randint(1,8))),'c':str(R.randint(1,25))}]
    if k=='lcs': al=R.choice(['ab','ACGT','あいうえ','0123']); return [k,{'a':''.join(R.choice(al) for _ in range(R.randint(1,12))),'b':''.join(R.choice(al) for _ in range(R.randint(1,12)))}]
    if k=='greedy': c=sorted(R.sample(range(1,30),R.randint(1,4))); return [k,{'c':' '.join(map(str,c)),'x':str(R.randint(1,90))}]
    if k in('mst','bf'):
        V='ABCDEFGH'[:R.randint(2,8)]; E=[]
        for _ in range(R.randint(1,12)):
            u,v=R.sample(V,2); E.append((u,v,nu(1,20) if k=='mst' else nu(-4,20)))
        ar=' - ' if k=='mst' else ' → '; t='\n'.join(u+ar+v+' '+w for u,v,w in E); vs=[]
        for u,v,w in E:
            for z in (u,v):
                if z not in vs: vs.append(z)
        return [k,{'g':t,'w':R.choice(['kruskal','prim'])} if k=='mst' else {'g':t,'s':R.choice(vs)}]
    if k=='ds':
        kd=R.choice(['stack','queue','list']); ops=[]; n=0
        for _ in range(R.randint(1,12)):
            if kd=='list':
                r=R.random()
                if r<.4 or not n: ops.append('append %d'%R.randint(0,99)); n+=1
                elif r<.7: ops.append('insert %d %d'%(R.randint(1,n+1),R.randint(0,99))); n+=1
                else: ops.append('delete %d'%R.randint(1,n)); n-=1
            elif n and R.random()<.4: ops.append('pop' if kd=='stack' else 'dequeue'); n-=1
            else: ops.append(('push ' if kd=='stack' else 'enqueue ')+str(R.randint(0,99))); n+=1
        return [k,{'kind':kd,'ops':'\n'.join(ops)}]
    return [k,{'f':R.choice(['hanoi','fib','fact']),'n':str(R.randint(0,20))}]
def chk(k,v,o):
    if 'err' in o: return 'refused: '+o['err'] if not(k=='x') else None
    if 'ans' not in o: return 'none' 
    A=o['ans']; S=o.get('sub') or ''
    if k=='sort':
        a=[F(x) for x in v['a'].split()]
        if [num(x) for x in A.split()]!=sorted(a): return 'order'
        for r in o['rows']:
            c=sorts(a,r[0])
            if c and [int(r[1]),int(r[2])]!=c: return r[0]+' counts %s want %s'%(r[1:],c)
    elif k=='search':
        a=[F(x) for x in v['a'].split()]; x=F(v['x']); m=re.search(r'place (\d+)',A); L=int(re.search(r'\((\d+) look',S).group(1))
        if (x in a)!=bool(m) or (m and a[int(m.group(1))-1]!=x): return 'found?'
        if v['m']=='lin' and L!=(a.index(x)+1 if x in a else len(a)): return 'looks'
        if v['m']=='bin':
            lo,hi,c=0,len(a)-1,0
            while lo<=hi:
                mid=(lo+hi)//2; c+=1
                if a[mid]==x: break
                if a[mid]<x: lo=mid+1
                else: hi=mid-1
            if c!=L: return 'looks bin %d want %d'%(L,c)
    elif k=='hash':
        m=int(v['m']); K=v['k'].split(); T=[[] for _ in range(m)]; col=0; pr=0
        for x in K:
            h=(int(x) if re.fullmatch(r'-?\d+',x) else sum(map(ord,x)))%m
            if v['w']=='chain': col+=bool(T[h]); T[h].append(x); pr+=1
            else:
                i=0
                while T[(h+i)%m]: i+=1
                T[(h+i)%m]=[x]; col+=i>0; pr+=i+1
        if [' → '.join(t) if t else '—' for t in T]!=[r[1] for r in o['rows']]: return 'table'
        if int(re.match(r'\d+',A).group())!=col if A[0].isdigit() else col: return 'collisions '+A
        if abs(float(re.search(r'([\d.]+) tr',S).group(1))-pr/len(K))>6e-4*pr/len(K): return 'average '+S
    elif k=='bst':
        a=[]; [a.append(int(x)) for x in v['k'].split() if int(x) not in a]
        if v['d'] and int(v['d']) in a: gone=int(v['d'])
        else: gone=None
        B=o['blocks'][-1]; ino=re.search(r'Inorder(.*?)Preorder',B); want=sorted(x for x in a if x!=gone)
        if want and [int(x.replace('−','-')) for x in ino.group(1).split()]!=want: return 'inorder %s want %s'%(ino.group(1),want)
        if v['f'] and not A.startswith('Empty'):
            f=int(v['f'])
            if (f in want)!=A.startswith('Found'): return 'found '+A
    elif k=='heap':
        a=[num(x) for x in A.split()]
        if sorted(a)!=sorted(F(x) for x in v['k'].split()): return 'keys'
        if any((a[(i-1)//2]<a[i]) if v['mx']=='max' else (a[(i-1)//2]>a[i]) for i in range(1,len(a))): return 'heap'
    elif k=='btree':
        ks={int(x) for x in v['k'].split()}; M=int(v['m'])
        root=None
        def ins(n,x):
            i=sum(y<x for y in n[0])
            if n[1]:
                u=ins(n[1][i],x)
                if u: n[0].insert(i,u[0]); n[1][i:i+1]=[u[1],u[2]]
            else: n[0].insert(i,x)
            if len(n[0])>M-1:
                mi=(len(n[0])-1)//2; return n[0][mi],[n[0][:mi],n[1][:mi+1]],[n[0][mi+1:],n[1][mi+1:]]
        seen=set()
        for x in map(int,v['k'].split()):
            if x in seen: continue
            seen.add(x)
            if not root: root=[[x],[]]; continue
            u=ins(root,x)
            if u: root=[[u[0]],[u[1],u[2]]]
        h=1; n=root
        while n[1]: h+=1; n=n[1][0]
        if A!='Height %d'%h or '(%d key'%len(ks) not in S: return '%s %s want %d %d'%(A,S,h,len(ks))
    elif k=='knap':
        it=[(int(a),F(b)) for a,b in (l.split() for l in v['it'].split('\n'))]; c=int(v['c']); best=max(sum(x[1] for x in s) for r in range(len(it)+1) for s in itertools.combinations(it,r) if sum(x[0] for x in s)<=c)
        g=A.replace('Best value ','')
        if num(g)!=best: return 'best %s want %s'%(g,float(best))
        t=[int(x)-1 for x in re.findall(r'#(\d+)',S)]
        if sum(it[i][1] for i in t)!=best or sum(it[i][0] for i in t)>c or (t and 'weight %d'%sum(it[i][0] for i in t) not in S): return 'items '+S
    elif k=='lcs':
        a,b=v['a'],v['b']; L=[[0]*(len(b)+1) for _ in range(len(a)+1)]
        for i in range(len(a)):
            for j in range(len(b)): L[i+1][j+1]=L[i][j]+1 if a[i]==b[j] else max(L[i][j+1],L[i+1][j])
        s=A.strip('“”') if '“' in A else ''
        sub=lambda s,t:(lambda it: all(c in it for c in s))(iter(t))
        if len(s)!=L[-1][-1] or not sub(s,a) or not sub(s,b): return 'lcs %s want %d'%(A,L[-1][-1])
    elif k=='greedy':
        c=[int(x) for x in v['c'].split()]; x=int(v['x']); B=[0]+[None]*x
        for i in range(1,x+1): z=[B[i-q] for q in c if q<=i and B[i-q] is not None]; B[i]=min(z)+1 if z else None
        r=x; g=0
        for q in sorted(c,reverse=True): g+=r//q; r%=q
        w=str(g) if r==0 else '—'; m=re.search(r'best (\d+)',S)
        if not (A.startswith(w+' coin') if r==0 else 'cannot pay' in A): return 'greedy %s want %s'%(A,w)
        if B[x] is None and (m or 'not the best' in (o.get('warn') or '')): return 'impossible, said: '+S+(o.get('warn') or '')
        if B[x] is not None and (int(m.group(1)) if m else g)!=B[x]: return 'best %s want %d'%(S,B[x])
    elif k=='mst':
        E=[(F(w),u,x) for u,_,x,w in (l.split() for l in v['g'].split('\n'))]; P={}
        def f(z):
            P.setdefault(z,z)
            while P[z]!=z: z=P[z]
            return z
        t=0; n=0
        for w,u,x in sorted(E): 
            if f(u)!=f(x): P[f(u)]=f(x); t+=w; n+=1
        if num(A.split()[-1])!=t or '(%d edge'%n not in S: return '%s %s want %s %d (%s)'%(A,S,float(t),n,v['w'])
    elif k=='bf':
        E=[(u,x,F(w)) for u,_,x,w in (l.split() for l in v['g'].split('\n'))]; V={z for e in E for z in e[:2]}; d={v['s']:F(0)}
        for _ in range(len(V)-1):
            for u,x,w in E:
                if u in d and (x not in d or d[u]+w<d[x]): d[x]=d[u]+w
        neg=any(u in d and d[u]+w<d[x] for u,x,w in E)
        if neg!=('negative cycle' in A): return 'neg '+A
        if not neg:
            g=dict(p.rsplit(' ',1) for p in A.split(', '))
            for z in V:
                if (g[z]=='∞')!=(z not in d) or (z in d and num(g[z])!=d[z]): return '%s: %s want %s'%(z,g[z],float(d[z]) if z in d else None)
    elif k=='ds':
        L=[]; out=[]
        for l in v['ops'].split('\n'):
            w=l.split()
            if w[0] in('push','append','enqueue'): L.append(w[1])
            elif w[0]=='pop': out.append(L.pop())
            elif w[0]=='dequeue': out.append(L.pop(0))
            elif w[0]=='insert': L.insert(int(w[1])-1,w[2])
            else: L.pop(int(w[1])-1)
        a=A.split() if A and A[0].isdigit() else []
        if a!=L and a!=L[::-1]: return 'left %s want %s'%(A,L)
        if out and out!=re.search(r'out: ([\d ,]+)',S).group(1).replace(',',' ').split(): return 'out '+S
    elif k=='rec':
        n=int(v['n'])
        import math
        fib=lambda n:(lambda a,b,n:[(a:=b,b:=a+b) for _ in range(0)])
        x,y=0,1
        for _ in range(n): x,y=y,x+y
        w={'hanoi':2**n-1,'fact':math.factorial(n),'fib':x}[v['f']]
        g=re.search(r'= ([\d,]+)',A) if v['f']!='hanoi' else re.match(r'([\d,]+)',A)
        if int(g.group(1).replace(',',''))!=w: return A+' want %d'%w
if sys.argv[1]=='gen':
    R=random.Random(int(sys.argv[2])); json.dump([['algo']+gen(R) for _ in range(int(sys.argv[3]))],open(sys.argv[4],'w'),ensure_ascii=False)
else:
    import collections
    C=collections.Counter(); ex={}
    for q,o in zip(json.load(open(sys.argv[2])),json.load(open(sys.argv[3]))):
        try: w=chk(q[1],q[2],o)
        except Exception as e: w='CHK '+repr(e)[:80]
        C[q[1]]+=1
        if w: t=q[1]+': '+re.sub(r'[\d.−-]+','n',w)[:50]; C['! '+t]+=1; ex.setdefault(t,[]).append((q[2],w,{x:str(o.get(x))[:200] for x in('ans','sub','warn')}))
    print(dict(C)); [print(k,len(v),v[0]) for k,v in ex.items()]
