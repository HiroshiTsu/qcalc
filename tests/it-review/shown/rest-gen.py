import random,json,sys
R=random.Random(int(sys.argv[1])); N=int(sys.argv[2]); L=[]
I=lambda a,b:str(R.randint(a,b)); S=' '.join; A=lambda *x:L.append(list(x))
def ex(d,V):
    if d==0 or R.random()<.25: return R.choice(V)
    o=R.choice('+-*/^') ; l,r=ex(d-1,V),ex(d-1,V); q='%s %s %s'%(l,o,r); return '('+q+')' if R.random()<.55 else q
def bx(d,V):
    if d==0: return R.choice(V)
    k=R.random()
    if k<.2: return 'not '+R.choice(V)
    return '('+bx(d-1,V)+R.choice([' and ',' or '])+bx(d-1,V)+')'
ip=lambda:'.'.join(I(0,255) for _ in range(4))
for i in range(N):
    k=R.randint(3,9); m=R.choice([7,11,13,10]); ks=R.sample(range(1,99),min(k,m-1)); A('algo','hash',{'k':S(map(str,ks)),'m':str(m),'w':R.choice(['lin','chain'])})
    ks=R.sample(range(1,99),R.randint(3,12)); f=R.choice(ks+[R.randint(1,99)]); A('algo','bst',{'k':S(map(str,ks)),'f':str(f),'d':''}); A('algo','bst',{'k':S(map(str,ks)),'f':'','d':str(R.choice(ks))})
    A('algo','heap',{'k':S(I(1,99) for _ in range(R.randint(2,12))),'mx':R.choice(['min','max']),'w':R.choice(['insert','heapify'])})
    A('algo','btree',{'k':S(map(str,R.sample(range(1,99),R.randint(3,20)))),'m':I(3,6)}); A('algo','rec',{'f':R.choice(['hanoi','fib','fact']),'n':I(1,12)})
    A('algo','knap',{'it':'\n'.join(I(1,9)+' '+I(1,60) for _ in range(R.randint(2,7))),'c':I(3,25)}); A('algo','lcs',{'a':''.join(R.choice('ABCD') for _ in range(R.randint(1,12))),'b':''.join(R.choice('ABCD') for _ in range(R.randint(1,12)))})
    A('algo','greedy',{'c':S(map(str,sorted({1}|set(R.sample(range(2,30),R.randint(1,4)))))),'x':I(1,99)})
    n=R.randint(3,6); V='ABCDEF'[:n]; E=[(V[j],V[R.randrange(j)],R.randint(1,20)) for j in range(1,n)]+[(a,b,R.randint(1,20)) for a in V for b in V if a<b and R.random()<.3]; seen=set(); E=[e for e in E if not (frozenset(e[:2]) in seen or seen.add(frozenset(e[:2])))]
    A('algo','mst',{'g':'\n'.join('%s - %s %d'%e for e in E),'w':R.choice(['kruskal','prim'])}); E=[(a,b,R.randint(-4,15)) for a in V for b in V if a!=b and R.random()<.45] or [('A','B',1)]; A('algo','bf',{'g':'\n'.join('%s → %s %d'%e for e in E),'s':E[0][0]})
    p=[R.randint(1,9) for _ in range(R.randint(2,6))]; A('coding','info',{'p':'\n'.join('ABCDEF'[j]+' '+str(x) for j,x in enumerate(p)),'src':'list'}); A('coding','sum',{'x':S('%02X'%R.getrandbits(8) for _ in range(2*R.randint(1,12))),'m':R.choice(['mod256','twos','inet'])})
    A('coding','cd',R.choice([{'x':''.join(I(0,9) for _ in range(12)),'w':'ean'},{'x':''.join(I(0,9) for _ in range(9)),'w':'isbn'},{'x':''.join(I(0,9) for _ in range(R.randint(5,18))),'w':'luhn'}]))
    v=S([I(1,999),R.choice(['+','-','×']),I(1,999),R.choice(['+','-','×']),I(1,99)]); A('ntheory','mod',{'x':R.choice([v,I(2,50)+'^'+I(1,300),'-'+I(1,9999)]),'n':I(2,97),'b':''}); A('ntheory','cong',{'x':'\n'.join('%dx ≡ %d (mod %d)'%(R.choice([1,1,R.randint(2,9)]),R.randint(0,20),R.randint(2,20)) for _ in range(R.randint(1,3)))})
    A('ntheory','pow',{'a':I(2,10**6),'e':I(1,10**12),'n':I(2,10**12)}); P=[p for p in range(11,400) if all(p%q for q in range(2,int(p**.5)+1))]; p,q=R.sample(P,2); A('ntheory','rsa',{'p':str(p),'q':str(q),'e':R.choice(['3','5','7','17','65537','11']),'m':I(2,p*q-1)}); A('ntheory','dh',{'p':str(R.choice(P)),'g':I(2,9),'a':I(2,200),'b':I(2,200)})
    b=R.randint(1,12); A('circuit','adder',{'a':I(0,2**b-1),'b':I(0,2**b-1),'base':'10'}); t=R.choice(['sr','d','jk','t']); A('circuit','ff',{'t':t,'s':S((R.choice(['00','10','01'] if t=='sr' else ['00','10','01','11']) if t in('sr','jk') else I(0,1)) for _ in range(R.randint(2,9))),'q':I(0,1)})
    base=R.randint(16,24); net='10.%d.0.0/%d'%(R.randint(0,255),base); A('prac','v4s',{'net':net,'need':R.choice([I(2,16),'/%d'%R.randint(base+1,min(30,base+6)),'\n'.join('N%d %d'%(j,R.randint(1,60 if base>22 else 400)) for j in range(R.randint(1,4)))])})
    q=R.randrange(2**32); A('prac','v4a',{'x':'\n'.join((lambda x,p:'.'.join(str((x>>s)&255) for s in(24,16,8,0))+'/%d'%p)(((q+R.randrange(4096))>>(32-p)<<(32-p))&0xffffffff,p) for p in [R.randint(20,32) for _ in range(R.randint(1,8))])})
    A('prac','perm',{'x':'%o'%R.getrandbits(R.choice([9,12])),'um':''}); w=R.choice([8,16,32]); op=R.choice(['and','or','xor','clr','shl','shr','sar']); A('prac','mask',{'a':'0x%X'%R.getrandbits(w),'op':op,'b':I(0,w-1) if op in('shl','shr','sar') else '0x%X'%R.getrandbits(w),'w':str(w),'fl':''})
    A('prac','sla',R.choice([{'a':'%.*f %%'%(R.randint(1,4),R.uniform(95,99.999)),'parts':''},{'a':'','parts':' '.join('%.2f %%'%R.uniform(98,99.99) for _ in range(R.randint(2,4)))}])); A('prac','mmc',{'lam':I(10,400)+'/h','ts':'%.1f min'%R.uniform(1,10),'goal':R.choice(['sl','wq','pw']),'t':I(5,60)+' s','p':R.choice(['80 %','90 %','5 %'])})
    if L[-1][2]['goal']=='pw': L[-1][2]['p']='5 %'
    A('prac','backup',{'size':I(1,9)+' TB','chg':I(1,15)+' %','rate':I(100,900)+' MB/s','type':R.choice(['inc','diff']),'win':'6 h','keep':I(1,8),'comp':''})
    x=ex(3,['1','2','3','4','5']); A('syntax','rpn',{'x':x,'dir':'in'}); y=ex(3,list('ABCDE')); A('syntax','tree',{'x':y})
    VV=['a','b','c','d'][:R.randint(2,4)]; A('testd','cov',{'e':bx(2,VV),'t':''}); A('testd','pw',{'p':'\n'.join('PQRST'[j]+': '+', '.join('uvwxy'[:R.randint(2,4)]) for j in range(R.randint(3,5))),'c':'','t':R.choice(['2','2','3'])})
json.dump(L,open(sys.argv[3],'w'))
