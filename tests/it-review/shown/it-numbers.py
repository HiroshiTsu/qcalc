# Random values for the tools of IT, and their answers worked out here another way: python3 it-numbers.py gen SEED N q.json; node ask.cjs q.json o.json (its head says how); python3 it-numbers.py chk q.json o.json
import json, random, sys, re, math, struct, collections
from fractions import Fraction as F
N=lambda t:int(re.sub(r'[,\u202f ]','',t).replace('−','-'))
def dec(t):
    t=re.sub(r'[,\u202f ]','',t).replace('−','-').replace('≈','').replace('×','*'); m=re.fullmatch(r'(-?[\d.]+)\*10\^(-?\d+)',t); return float(m.group(1))*10**int(m.group(2)) if m else float(t)
def fac(n):
    f={}; p=2
    while p*p<=n:
        while n%p==0: f[p]=f.get(p,0)+1; n//=p
        p+=1
    if n>1: f[n]=f.get(n,0)+1
    return f
sup=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹','0123456789')
D='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
def frac(x,b):   # Fraction → digits in base b with (period)
    s='-' if x<0 else ''; x=abs(x); i=x.numerator//x.denominator; r=x-i; h=''
    while True:
        h=D[i%b]+h; i//=b
        if not i: break
    if not r: return s+h
    seen={}; o=''
    while r and r not in seen: seen[r]=len(o); r*=b; d=r.numerator//r.denominator; o+=D[d]; r-=d
    if r: o=o[:seen[r]]+'('+o[seen[r]:]+')'
    return s+h+'.'+o
def ctx(R):
    k=R.choice(['mod','cong','gcd','prime','sieve','pow','rsa','dh','base','compl','ieee','zoned','adder','ff','rpn','tree'])
    big=R.random()<.3; r=lambda a,b:R.randint(a,b)
    if k=='mod':
        x=str(r(-50,9999)); 
        for _ in range(r(0,3)): x+=R.choice([' + ',' − ',' × ',' * ',' - '])+str(r(0,99999 if big else 200))
        if R.random()<.2: x=str(r(2,30))+'^'+str(r(0,300))
        return ['ntheory',k,{'x':x,'n':str(r(1,500)),'b':str(r(-20,500)) if R.random()<.5 else ''}]
    if k=='cong':
        L=[]; 
        for _ in range(r(1,3)):
            a=1 if R.random()<.6 else r(2,12); L.append(('' if a==1 else str(a))+'x ≡ %d (mod %d)'%(r(-5,30),r(2,20)))
        return ['ntheory',k,{'x':'\n'.join(L)}]
    if k=='gcd': m=10**r(2,18) if big else 3000; return ['ntheory',k,{'a':str(r(-m if R.random()<.2 else 1,m)),'b':str(r(1,m))}]
    if k=='prime': return ['ntheory',k,{'n':str(r(1,10**r(2,11)))}]
    if k=='sieve': return ['ntheory',k,{'n':str(r(1,3000))}]
    if k=='pow': m=10**r(1,25) if big else 5000; return ['ntheory',k,{'a':str(r(-m if R.random()<.2 else 0,m)),'e':str(r(0,m)),'n':str(r(1,m))}]
    if k in('rsa','dh'):
        pr=[p for p in range(11,400) if len(fac(p))==1 and sum(fac(p).values())==1]
        if k=='rsa':
            while True:
                p,q=R.sample(pr,2); e=R.choice([3,5,7,11,13,17]); 
                if math.gcd(e,(p-1)*(q-1))==1: break
            return ['ntheory',k,{'p':str(p),'q':str(q),'e':str(e),'m':str(r(0,p*q-1))}]
        p=R.choice(pr); return ['ntheory',k,{'p':str(p),'g':str(r(2,p-2)),'a':str(r(1,p-2)),'b':str(r(1,p-2))}]
    if k=='base':
        f,t=r(2,36),r(2,36)
        if R.random()<.5: f,t=R.choice([2,8,10,16]),R.choice([2,8,10,16])
        i=''.join(R.choice(D[:f]) for _ in range(r(1,8))); z=''.join(R.choice(D[:f]) for _ in range(r(0,3)))
        return ['numrep',k,{'x':R.choice(['','-'])+i+('.'+z if z else ''),'from':str(f),'to':str(t)}]
    if k=='compl': n=R.choice([4,8,12,16,32,64]); return ['numrep',k,{'x':str(r(-2**(n-1),2**(n-1)-1)),'n':str(n)} if R.random()<.6 else {'x':'0b'+''.join(R.choice('01') for _ in range(n)),'n':str(n)}]
    if k=='ieee':
        f=R.choice(['half','single','double']); 
        if R.random()<.3: b={'half':16,'single':32,'double':64}[f]; x='0x%0*X'%(b//4,R.getrandbits(b))
        else: x=R.choice(['%d'%r(-3000,3000),'%.3f'%R.uniform(-100,100),'%de%d'%(r(1,99),r(-12,12)),'%d/%d'%(r(1,20),r(1,20)),'%.6fe%d'%(R.uniform(1,10),r(-46,38))])
        return ['numrep',k,{'x':x,'f':f}]
    if k=='zoned':
        if R.random()<.6: return ['numrep',k,{'x':str(r(-99999,99999)),'sg':'yes','k':'zoned'}]
        z=r(0,99999); d=str(z); d='0'+d if len(d)%2==0 else d; h=d+R.choice('CD'); return ['numrep',k,{'x':' '.join(h[i:i+2] for i in range(0,len(h),2)),'sg':'yes','k':'packed'}]
    if k=='adder':
        if R.random()<.5: return ['circuit',k,{'a':bin(r(0,255))[2:],'b':bin(r(0,255))[2:],'base':'2'}]
        return ['circuit',k,{'a':str(r(0,999)),'b':str(r(0,999)),'base':'10'}]
    if k=='ff': t=R.choice(['sr','d','jk','t']); n=r(1,10); return ['circuit',k,{'t':t,'s':' '.join((R.choice('01') if t in'dt' else R.choice(['00','01','10','11'] if t=='jk' else ['00','01','10'])) for _ in range(n)),'q':R.choice('01')}]
    def ex(d):
        if d==0 or R.random()<.25: return R.choice(['A','B','C','x','7','12','3']),9
        op=R.choice(['+','-','*','/','^']); a,pa=ex(d-1); b,pb=ex(d-1); p={'+':1,'-':1,'*':2,'/':2,'^':3}[op]
        if pa<p or (pa==p and op=='^'): a='('+a+')'
        if pb<p or (pb==p and op!='^'): b='('+b+')'
        return a+' '+op+' '+b,p
    return ['syntax',k,{'x':ex(3)[0],'dir':'in'} if k=='rpn' else {'x':ex(3)[0],'ord':R.choice(['pre','in','post'])}]
def parse(x):
    t=re.findall(r'\w+|[-+*/^()]',x); 
    def e(p):
        nonlocal t
        a=t.pop(0)
        if a=='(': a=e(0); t.pop(0)
        while t and t[0] in '+-*/^':
            q={'+':1,'-':1,'*':2,'/':2,'^':3}[t[0]]
            if q<p: break
            o=t.pop(0); a=(o,a,e(q if o=='^' else q+1))
        return a
    return e(0)
def order(n,w):
    if isinstance(n,str): return [n]
    a,b=order(n[1],w),order(n[2],w); return {'pre':[n[0]]+a+b,'in':a+[n[0]]+b,'post':a+b+[n[0]]}[w]
S2=lambda t:t.replace('×','*').replace('÷','/').replace('−','-')
def chk(k,v,o):
    if 'err' in o: 
        if k in('gcd','pow','prime') : pass
        return 'refused: '+o['err']
    if 'ans' not in o: return 'none'
    A,S,W=[o.get(x) or '' for x in('ans','sub','warn')]
    if k=='mod':
        n=int(v['n']); x=eval(v['x'].replace('−','-').replace('×','*').replace('^','**')); 
        if N(A.split('= ')[-1])!=x%n: return '%s want %d'%(A,x%n)
        if v['b'] and ('≢' in W)==((x-int(v['b']))%n==0): return 'congruent '+W
    elif k=='cong':
        L=[(int(a or 1),int(b),int(m)) for a,b,m in re.findall(r'(\d*)x ≡ (-?\d+) \(mod (\d+)\)',v['x'])]; M=math.lcm(*[m for *_,m in L]); s=[x for x in range(M) if all((a*x-b)%m==0 for a,b,m in L)]
        if not s: return None if 'No solution' in A else 'none: '+A
        d=s[1]-s[0] if len(s)>1 else M
        if s!=list(range(s[0],M,d)): return 'odd'
        g=re.search(r'x ≡ ([\d,−]+) \(mod ([\d,]+)\)',A)
        if d==1: return None if not g or N(g.group(2))==1 else 'all '+A
        if not g or N(g.group(1))!=s[0] or N(g.group(2))!=d: return '%s want %d mod %d'%(A,s[0],d)
    elif k=='gcd':
        a,b=int(v['a']),int(v['b']); g=math.gcd(a,b); m=re.search(r's = ([−\d,\u202f]+), t = ([−\d,\u202f]+)',S)
        if N(A.split('= ')[1])!=g: return A+' want %d'%g
        if m and N(m.group(1))*a+N(m.group(2))*b!=g: return 'bezout '+S
        l=re.search(r'lcm = ([\d,\u202f]+)',W)
        if l and N(l.group(1))!=abs(a*b)//g: return 'lcm '+W
        i=re.search(r'(−?[\d,]+)⁻¹ ≡ ([\d,]+)',W) or re.search(r'nverse of .* mod [\d,]+[^\d]+([\d,]+)',W)
        if g==1 and b>1 and i and (N(i.group(i.lastindex))*a-1)%b: return 'inverse '+W
    elif k=='prime':
        n=int(v['n']); f=fac(n)
        if n==1: return None if 'not' in A or 'neither' in A or '1' in A else A
        if ('is prime' in A)!=(sum(f.values())==1): return A
        if 'is prime' not in A:
            g={}; 
            for t in A.split('= ')[1].split(' × '): m=re.fullmatch(r'([\d,\u202f]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)',t); g[N(m.group(1))]=int((m.group(2) or '¹').translate(sup))
            if g!=f: return A+' want %s'%f
        t=[N(x) for x in re.findall(r'[τσφ] = ([\d,\u202f]+)',W)]; w=[math.prod(e+1 for e in f.values()),math.prod((p**(e+1)-1)//(p-1) for p,e in f.items()),math.prod(p**(e-1)*(p-1) for p,e in f.items())]
        if t!=w: return 'functions %s want %s'%(W,w)
    elif k=='sieve':
        n=int(v['n']); p=[x for x in range(2,n+1) if all(x%d for d in range(2,math.isqrt(x)+1))]
        if N(re.search(r'= ([\d,]+)',A).group(1))!=len(p): return A+' want %d'%len(p)
        if p and N(re.search(r'largest ([\d,]+)',S).group(1))!=p[-1]: return S
    elif k=='pow':
        w=pow(int(v['a']),int(v['e']),int(v['n']))
        if N(A.split('= ')[-1])!=w: return A+' want %d'%w
    elif k=='rsa':
        p,q,e,m=[int(v[x]) for x in'pqem']; ph=(p-1)*(q-1); d=pow(e,-1,ph); g=re.search(r'\(n, e\) = \(([\d,]+), (\d+)\); private d = ([\d,]+)',A)
        if N(g.group(1))!=p*q: return A
        dd=N(g.group(3))
        if dd!=d and (dd*e-1)%math.lcm(p-1,q-1): return A+' want %d'%d
        if N(re.search(r'c = ([\d,]+)',S).group(1))!=pow(m,e,p*q): return S
    elif k=='dh':
        p,g,a,b=[int(v[x]) for x in'pgab']; w=pow(g,a*b,p)
        if N(A.split('= ')[1])!=w: return A+' want %d'%w
        od=next(i for i in range(1,p) if pow(g,i,p)==1)
        if ('is a primitive root' in W)!=(od==p-1) or not re.search(r'(?:order|is) %d\b'%od,W.replace(',','')): return 'order '+W+' want %d'%od
    elif k=='base':
        x=v['x'].lstrip('-'); f,t=int(v['from']),int(v['to']); i,_,z=x.partition('.'); val=F(int(i,f))+(F(int(z,f),f**len(z)) if z else 0); val=-val if v['x'][0]=='-' else val
        w=frac(val,t); g=A.split(' ₍')[0].replace('−','-').replace(' ','').replace('\u202f','').replace(',','')
        if g!=w and not(val==0 and g=='0'): 
            return None if len(w)>150 and ('…' in g or '...' in g) else '%s want %s'%(A[:200],w[:200])
    elif k=='compl':
        n=int(v['n']); r={x[0]:x[1].replace(' ','').replace('−','-').replace(',','') for x in o['rows']}
        if v['x'].startswith('0b'):
            b=v['x'][2:]; u=int(b,2); s=b[0]=='1'; w={'Unsigned':u,'2’s complement':u-(2**n if s else 0),'1’s complement':-(2**n-1-u) if s else u,'Sign and magnitude':-int(b[1:] or '0',2) if s else u}
            for a,c in w.items():
                if int(r[a].replace('±','').replace('\u202f','') or 0)!=c: return '%s %s want %d'%(a,r[a],c)
        else:
            x=int(v['x']); w={'Unsigned':format(x,'0%db'%n) if x>=0 else '—','2’s complement':format(x%2**n,'0%db'%n),'1’s complement':format(x if x>=0 else 2**n-1+x,'0%db'%n) if x>-2**(n-1) else '—','Sign and magnitude':('1'+format(-x,'0%db'%(n-1)) if x<0 else format(x,'0%db'%n)) if x>-2**(n-1) else '—'}
            for a,c in w.items():
                if r[a]!=c: return '%s %s want %s'%(a,r[a],c)
    elif k=='ieee':
        f=v['f']; eb,mb={'half':(5,10),'single':(8,23),'double':(11,52)}[f]; n=eb+mb+1; bias=2**(eb-1)-1; r={x[0]:x[1] for x in o['rows']}
        if v['x'].startswith('0x'): bits=int(v['x'],16); typed=None
        else:
            typed=F(v['x']) if 'e' not in v['x'] else F(v['x']); s=typed<0; y=abs(typed)
            if y==0: bits=0
            else:
                e=0
                while y>=F(2)**(e+1): e+=1
                while y<F(2)**e: e-=1
                e=max(e,1-bias); q=y/F(2)**(e-mb); m=q.numerator//q.denominator; rr=q-m
                if rr>F(1,2) or (rr==F(1,2) and m%2): m+=1
                if m==2**(mb+1): m//=2; e+=1
                bits=((e+bias)<<mb)+(m-(1<<mb)) if m>=2**mb else m
                if e>bias: bits=((1<<eb)-1)<<mb
            if s: bits|=1<<(n-1)
        if A!=format(bits,'0%db'%n): return '%s want %s'%(A,format(bits,'0%db'%n))
        ex=(bits>>mb)&((1<<eb)-1); ma=bits&((1<<mb)-1)
        if ex<(1<<eb)-1:
            val=(F(ma,2**mb)+(1 if ex else 0))*F(2)**((ex or 1)-bias)*(-1 if bits>>(n-1) else 1); t=r['Value kept'].replace('−','-').replace('\u202f','').replace(',','').replace(' ','')
            if '≈' not in t and '…' not in t and '10^' not in t and F(t)!=val: return 'kept %s want %s'%(t,float(val))
            if ('≈' in t or '10^' in t) and '…' not in t and abs(dec(t)-float(val))>1e-6*abs(float(val)): return 'kept %s want %s'%(t,float(val))
            if typed is not None:
                er=val-typed; t=r.get('Error (kept − typed)','0')
                if t[:2]=='0' or t=='0' : g=0.0
                else: g=dec(t)
                if abs(g-float(er))>1e-6*abs(float(er)): return 'error %s want %s'%(t,float(er))
    elif k=='zoned':
        if v['k']=='zoned':
            x=int(v['x']); d=str(abs(x)); s='D' if x<0 else 'C'; w=' '.join('F'+c for c in d[:-1])+(' ' if len(d)>1 else '')+s+d[-1]; p=d+s; p='0'+p if len(p)%2 else p; p=' '.join(p[i:i+2] for i in range(0,len(p),2)); r={x[0]:x[1] for x in o['rows']}
            if A!=w or r['Packed']!=p: return '%s %s want %s %s'%(A,r['Packed'],w,p)
        else:
            h=v['x'].replace(' ',''); w=int(h[:-1])*(-1 if h[-1]=='D' else 1)
            if N(A)!=w: return A+' want %d'%w
    elif k=='adder':
        a,b=int(v['a'],int(v['base'])),int(v['b'],int(v['base'])); 
        if int(A.replace(' ',''),2)!=a+b or '= %d '%(a+b) not in S.replace(',',''): return A+S+' want %d'%(a+b)
    elif k=='ff':
        q=int(v['q']); w=str(q)
        for x in v['s'].split():
            t=v['t']; q=(int(x) if t=='d' else q^int(x) if t=='t' else ({'10':1,'01':0,'00':q,'11':1-q}[x])); w+=str(q)
        if A!='Q: '+w: return A+' want '+w
    elif k=='rpn':
        w=order(parse(v['x']),'post')
        if S2(A).split()!=w: return '%s want %s'%(A,' '.join(w))
    elif k=='tree':
        r={x[0].lower():S2(x[1]).split() for x in o['rows']}; n=parse(v['x'])
        for a,b in(('preorder','pre'),('inorder','in'),('postorder','post')):
            if r[a]!=order(n,b): return '%s %s want %s'%(a,r[a],order(n,b))
if sys.argv[1]=='gen':
    R=random.Random(int(sys.argv[2])); json.dump([ctx(R) for _ in range(int(sys.argv[3]))],open(sys.argv[4],'w'),ensure_ascii=False)
else:
    C=collections.Counter(); ex={}
    for q,o in zip(json.load(open(sys.argv[2])),json.load(open(sys.argv[3]))):
        try: w=chk(q[1],q[2],o)
        except Exception as e: w='CHK '+repr(e)[:90]
        C[q[1]]+=1
        if w: t=q[1]+': '+re.sub(r'[\dA-Z.−-]+','n',w)[:26]; C['! '+t]+=1; ex.setdefault(t,[]).append((q[2],w,{x:str(o.get(x))[:200] for x in('ans','sub','warn')}))
    print(dict(C)); [print(k,len(v),v[0]) for k,v in ex.items()]
