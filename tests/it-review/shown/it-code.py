# Random values for the tools of IT, and their answers worked out here another way: python3 it-code.py gen SEED N q.json; node ask.cjs q.json o.json (its head says how); python3 it-code.py chk q.json o.json
import json, random, sys, re, math, heapq, collections
from fractions import Fraction as F
def num(t): return float(t.replace('−','-').replace(',','').replace('\u202f','').replace(' ',''))
P={ 'x^3 + x + 1':'1011','x^4 + x + 1':'10011','x^8 + x^2 + x + 1':'100000111','x^5 + x^2 + 1':'100101','x^2 + 1':'101','x + 1':'11','x^16 + x^12 + x^5 + 1':'10001000000100001'}
def rem(b,g):
    b=list(map(int,b)); g=list(map(int,g))
    for i in range(len(b)-len(g)+1):
        if b[i]:
            for j in range(len(g)): b[i+j]^=g[j]
    return ''.join(map(str,b[len(b)-len(g)+1:]))
def huff(ps):
    h=[(p,i) for i,p in enumerate(ps)]; heapq.heapify(h); t=F(0); n=len(ps)
    if len(ps)==1: return F(ps[0])
    while len(h)>1: a=heapq.heappop(h); b=heapq.heappop(h); t+=a[0]+b[0]; heapq.heappush(h,(a[0]+b[0],n)); n+=1
    return t
def gen(R):
    k=R.choice(['info','huff','rle','parity','ham','crc','sum','cd'])
    bits=lambda n:''.join(R.choice('01') for _ in range(n))
    if k in('info','huff'):
        n=R.randint(2,8); m=R.choice(['count','prob','frac','text']); S='ABCDEFGH'
        if m=='text': return [k,{'p':''.join(R.choice('ab cde') for _ in range(R.randint(2,30))).strip() or 'ab','src':'text','msg':''}]
        w=[R.randint(1,40) for _ in range(n)]
        if m=='count': v=[str(x) for x in w]
        elif m=='frac': v=['%d/%d'%(x,sum(w)) for x in w]
        else:
            q=[R.randint(1,20) for _ in range(n)]; s=sum(q); q=[x*100//s or 1 for x in q]; q[0]+=100-sum(q); v=['%.2f'%(x/100) for x in q]
            if q[0]<=0: return gen(R)
        return [k,{'p':'\n'.join(S[i]+' '+v[i] for i in range(n)),'src':'list','msg':''.join(R.choice(S[:n]) for _ in range(R.randint(0,10)))}]
    if k=='rle':
        t=''.join(R.choice('ABC01 あ')*R.choice([1,1,2,3,12]) for _ in range(R.randint(1,6))); return [k,{'x':t.strip() or 'A'}]
    if k=='parity':
        n,m=R.randint(1,8),R.randint(1,5); return [k,{'x':'\n'.join(bits(n) for _ in range(m)),'rx':R.choice(['data','recv']),'eo':R.choice(['even','odd'])}]
    if k=='ham': return [k,{'x':bits(R.choice([4,7]))}]
    if k=='crc': g=R.choice(list(P)); return [k,{'x':bits(R.randint(len(P[g]),24)),'g':g if R.random()<.7 else P[g],'rx':R.choice(['send','recv'])}]
    if k=='sum': return [k,{'x':' '.join('%02X'%R.randint(0,255) for _ in range(R.randint(1,20))),'m':R.choice(['mod256','twos','inet'])}]
    w=R.choice(['ean','isbn','luhn','own']); d=lambda n:''.join(R.choice('0123456789') for _ in range(n))
    if w=='own': n=R.randint(3,10); return [k,{'x':d(n),'w':w,'ww':' '.join(str(R.randint(1,9)) for _ in range(n))+' / '+str(R.choice([10,11,7,9]))}]
    return [k,{'x':d({'ean':R.choice([12,7]),'isbn':9,'luhn':R.randint(5,18)}[w]),'w':w,'ww':''}]
def chk(k,v,o):
    if 'err' in o: return 'refused: '+o['err']
    if 'ans' not in o: return 'none'
    A,S,C,W=[o.get(x) or '' for x in('ans','sub','copy','warn')]
    if k in('info','huff'):
        if v['src']=='text': c=collections.Counter(v['p']); L=[(a,F(n)) for a,n in c.items()]
        else: L=[(l.split()[0],F(l.split()[1])) for l in v['p'].split('\n')]
        t=sum(p for _,p in L); L=[(a,p/t) for a,p in L]; H=-sum(float(p)*math.log2(p) for _,p in L)
        if k=='info':
            if abs(num(re.search(r'[\d.,\u202f]+',A).group())-H)>1e-4*max(H,1): return 'entropy %s want %f'%(A,H)
            return
        av=huff([p for _,p in L]); g=num(re.search(r'[\d.,]+',A).group())
        if abs(g-float(av))>1e-3*float(av): return 'average %s want %f'%(A,float(av))
        codes={r[0]:r[2] for r in o['rows']}; ls=[x for x in codes.values()]
        if len(codes)!=len(L): return 'codes %d want %d'%(len(codes),len(L))
        if any(a!=b and b.startswith(a) for a in ls for b in ls) and len(ls)>1: return 'prefix'
        if v['src']=='list' and v['msg']:
            enc=''.join(codes[c] for c in v['msg']); txt=re.sub(r'\s','',' '.join(map(str,[A,S,C,W,o.get('blocks'),o.get('steps')])))
            if enc not in txt: return 'message '+enc
    elif k=='rle':
        x=v['x']; 
        if re.fullmatch(r'(?:[^\d]\d+)+',x): return
        e=[]; 
        for c in x:
            if e and e[-1][0]==c: e[-1][1]+=1
            else: e.append([c,1])
        w=''.join(c+str(n) for c,n in e)
        if A.replace(' ','')!=w.replace(' ',''): return 'rle %s want %s'%(A,w)
    elif k=='parity':
        X=v['x'].split('\n'); od=v['eo']=='odd'; p=lambda s:str((s.count('1')+od)%2)
        if v['rx']=='data':
            T=re.sub(r'\s','',str(o)); 
            for r in X:
                if (r+p(r)) not in T: return 'row parity '+r
        else:
            if len(X)==1: return None if (A=='No error found')==((X[0].count('1')+od)%2==0) else 'one row '+A
            br=[i for i,r in enumerate(X) if (r.count('1')+od)%2]; bc=[j for j in range(len(X[0])) if (sum(r[j]=='1' for r in X)+od)%2]
            if len(br)==1 and len(bc)==1:
                if 'row %d, column %d'%(br[0]+1,bc[0]+1) not in A: return 'where '+A+' want %d,%d'%(br[0]+1,bc[0]+1)
            elif not br and not bc:
                if 'wrong' in A.lower() : return 'no error, said '+A
            elif 'No error' in A: return 'missed '+A
    elif k=='ham':
        x=list(map(int,v['x']))
        if len(x)==4: d1,d2,d3,d4=x; w=[d1^d2^d4,d1^d3^d4,d1,d2^d3^d4,d2,d3,d4]; return None if ''.join(map(str,w)) in A else 'ham '+A
        s=0
        for i,b in enumerate(x):
            if b: s^=i+1
        if s: x[s-1]^=1
        d=''.join(str(x[i]) for i in(2,4,5,6))
        if (s and 'Bit %d '%s not in A) or d not in A.split('data')[-1]: return 'ham %s want bit %d data %s'%(A,s,d)
    elif k=='crc':
        g=P.get(v['g'],v['g'])
        if v['rx']=='send':
            r=rem(v['x']+'0'*(len(g)-1),g)
            if A!='CRC = '+r or v['x']+r not in S.replace(' ',''): return 'crc %s %s want %s'%(A,S,r)
        else:
            r=rem(v['x'],g)
            if ('1' in r)!=('error' in A.lower() and 'No error' not in A) or ('1' in r and r not in A): return 'crc recv %s want %s'%(A,r)
    elif k=='sum':
        b=[int(x,16) for x in v['x'].split()]
        if v['m']=='inet':
            if len(b)%2: b.append(0)
            s=sum(b[i]*256+b[i+1] for i in range(0,len(b),2))
            while s>>16: s=(s&65535)+(s>>16)
            w='%04X'%(65535-s)
        else: w='%02X'%((sum(b)%256) if v['m']=='mod256' else -sum(b)%256)
        if A!=w: return 'sum %s want %s'%(A,w)
    elif k=='cd':
        d=list(map(int,v['x'])); w=v['w']
        if w=='ean': s=sum(x*(3 if (len(d)-i)%2 else 1) for i,x in enumerate(d)); c=str(-s%10)
        elif w=='isbn': s=sum((10-i)*x for i,x in enumerate(d)); c=-s%11; c='X' if c==10 else str(c)
        elif w=='luhn': s=sum(sum(divmod(x*(2 if (len(d)-i)%2 else 1),10)) for i,x in enumerate(d)); c=str(-s%10)
        else:
            ws,m=v['ww'].split('/'); s=sum(a*int(b) for a,b in zip(d,ws.split())); c=str(-s%int(m))
        if not re.search(r'digit '+c+r'\b',A): return '%s %s want %s'%(w,A,c)
if __name__=='__main__':
    if sys.argv[1]=='gen':
        R=random.Random(int(sys.argv[2])); json.dump([['coding']+gen(R) for _ in range(int(sys.argv[3]))],open(sys.argv[4],'w'),ensure_ascii=False)
    else:
        C=collections.Counter(); ex={}
        for q,o in zip(json.load(open(sys.argv[2])),json.load(open(sys.argv[3]))):
            try: w=chk(q[1],q[2],o)
            except Exception as e: w='CHK '+repr(e)[:80]
            C[q[1]]+=1
            if w: t=q[1]+': '+re.sub(r'[\d.−-]+','n',w)[:40]; C['! '+t]+=1; ex.setdefault(t,[]).append((q[2],w,{x:str(o.get(x))[:240] for x in('ans','sub','warn','copy')}))
        print(dict(C)); [print(k,len(v),v[0]) for k,v in ex.items()]
