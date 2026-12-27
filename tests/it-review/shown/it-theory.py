# Random questions for the tools of theory (logic, simplification, sets, regular expressions and automata, graphs) and their answers by Python (networkx for the graphs, on the computer that tests only):
# python3 it-theory.py gen SEED N q.json; node it-theory.cjs q.json o.json; python3 it-theory.py chk q.json o.json. An empty match is followed as in JavaScript
import json, random, sys, re, itertools, collections, math
import networkx as nx
def gen(R):
    r=R.randint; t=R.choice(['logic','simp','set','rx','graph','graph','match'])
    if t=='logic':
        V='ABCD'[:r(1,4)]; S={'and':'∧','or':'∨','xor':'⊕','imp':'→','iff':'↔','nand':'↑','nor':'↓'}
        def ex(d):
            if d==0 or R.random()<.25: a=R.choice(V); return ('¬'+a if R.random()<.3 else a),'(1-%s)'%a if False else None
        def e(d):
            if d==0 or R.random()<.2: a=R.choice(V); return a,a
            if R.random()<.2: a,b=e(d-1); return '¬('+a+')','(1-%s)'%b
            o=R.choice(list(S)); a,x=e(d-1); b,y=e(d-1); w={'and':'(%s&%s)','or':'(%s|%s)','xor':'(%s^%s)','imp':'((1-%s)|%s)','iff':'(1-(%s^%s))','nand':'(1-(%s&%s))','nor':'(1-(%s|%s))'}[o]%(x,y); f=lambda s:s if re.fullmatch(r'¬?[A-D]|¬\(.*\)',s) and s.count('(')<=1 else '('+s+')'; return f(a)+' '+S[o]+' '+f(b),w
        a,b=e(3); return {'t':t,'x':a,'py':b}
    if t=='simp': n=r(2,4); p=[R.choice('0001112') if False else R.choice('00112') for _ in range(2**n)]; return {'t':t,'n':n,'ones':[i for i,c in enumerate(p) if c=='1'],'dcs':[i for i,c in enumerate(p) if c=='2']}
    if t=='set':
        U=set(range(1,9)); D={k:set(R.sample(range(1,9),r(0,6))) for k in 'ABC'}
        def e(d):
            if d==0 or R.random()<.2: a=R.choice('ABC'); return a,"D['%s']"%a
            if R.random()<.15: a,b=e(d-1); return '('+a+')ᶜ','(U-%s)'%b
            o,q=R.choice([('∪','|'),('∩','&'),('−','-'),('△','^')]); a,x=e(d-1); b,y=e(d-1); return '('+a+') '+o+' ('+b+')','(%s%s%s)'%(x,q,y)
        a,b=e(3); return {'t':t,'defs':'U = {1..8}\n'+'\n'.join('%s = {%s}'%(k,', '.join(map(str,sorted(v)))) for k,v in D.items()),'x':a,'want':sorted(eval(b,{'D':D,'U':U}))}
    if t in('rx','match'):
        def e(d):
            q=R.random()
            if d==0 or q<.3: return R.choice(['a','b','ab','ba','[ab]','a','b'])
            if q<.5: return '('+e(d-1)+'|'+e(d-1)+')'
            if q<.7: return e(d-1)+e(d-1)
            x=e(d-1); x=x if len(x)==1 or x[0]=='[' and x.count('[')==1 and x[-1]==']' else '('+x+')'; return x+R.choice(['*','+','?','{2}','{1,2}'])
        x=e(3); re.compile(x)
        if t=='match': return {'t':t,'x':x,'s':''.join(R.choice('aabb c') for _ in range(r(1,14)))}
        return {'t':t,'x':x,'w':[''.join(p) for n in range(0,8) for p in itertools.product('ab',repeat=n)]}
    d=R.random()<.5; neg=R.random()<.3 and d; V='ABCDEFG'[:r(2,7)]; E=[]
    for _ in range(r(1,11)):
        u,v=R.sample(V,2); E.append((u,v,r(-3 if neg else 1,9)))
    if R.random()<.6: s=set(); E=[e for e in E if not (frozenset(e[:2]) in s or s.add(frozenset(e[:2])))]
    return {'t':'graph','g':'\n'.join('%s %s %s %d'%(u,'→' if d else '-',v,w) for u,v,w in E),'s':E[0][0],'E':E,'d':d,'neg':neg}
def chk(q,o):
    if 'err' in o: return 'refused: '+o['err']
    t=q['t']
    if t=='logic':
        V=o['vars']; n=len(V); w=[m for m in range(2**n) if eval(q['py'],{v:m>>(n-1-i)&1 for i,v in enumerate(V)})]
        return None if w==o['ones'] else 'table'
    if t=='simp':
        n=q['n']; ON,DC=set(q['ones']),set(q['dcs']); cov=lambda p:{m for m in range(2**n) if m&~p[1]==p[0]&~p[1]}; C=set().union(*[cov(p) for p in o['cover']]) if o['cover'] else set()
        if not ON<=C or C-ON-DC: return 'cover'
        P=[p for p in ((b,m) for m in range(2**n) for b in range(2**n) if b&m==0) if cov(p)<=ON|DC]; P=[p for p in P if not any(cov(p)<cov(z) for z in P)]; L=lambda p:n-bin(p[1]).count('1')
        for k in range(0,8):
            s=[c for c in itertools.combinations(P,k) if ON<=set().union(set(),*[cov(p) for p in c])]
            if s: break
        best=(k,min(sum(L(p) for p in c) for c in s)); g=(len(o['cover']),sum(L(p) for p in o['cover']))
        return None if g==best else 'not smallest %s want %s'%(g,best)
    if t=='set': g=sorted(int(x) for x in re.findall(r'\d+',o['v'])); return None if g==q['want'] else 'set %s want %s'%(o['v'],q['want'])
    if t=='rx':
        P=re.compile(q['x']); w=[bool(P.fullmatch(x)) for x in q['w']]
        for k in('nfa','min','back'):
            if o[k] is not None and not (k=='back' and '[' in q['x']):   # (a class read back is one symbol of the automaton)
                A=set(o['S']); g=o[k]
                if any(a!=b for a,b in zip(g,w)): i=next(i for i in range(len(w)) if g[i]!=w[i]); return '%s of %r (%s)'%(k,q['w'][i],o['backT'])
        S=[c for c in 'ab' if c in q['x']]; pre=[''.join(p) for n in range(0,8) for p in itertools.product(S,repeat=n)]; suf=pre[:len([1 for p in pre if len(p)<=6])]
        k=len({tuple(bool(P.fullmatch(p+s)) for s in suf) for p in pre})
        if k!=o['states']:
            pre=[''.join(p) for n in range(0,10) for p in itertools.product(S,repeat=n)]; k=len({tuple(bool(P.fullmatch(p+s)) for s in pre) for p in pre[:300]})
        return None if k==o['states'] else 'states %d want %d'%(o['states'],k)
    if t=='match':
        P=re.compile(q['x']); w=[]; at=0
        while at<=len(q['s']):   # (as JavaScript: one step on after an empty match)
            m=P.search(q['s'],at)
            if not m: break
            w.append((m.start(),m.end())); at=m.end()+(m.end()==m.start())
        g=[(x['s'],x['e']) for x in o['r']['list']]
        return None if g==w else 'matches %s want %s'%(g,w)
    V=o['V']; d=q['d']; G=(nx.MultiDiGraph if d else nx.MultiGraph)(); G.add_nodes_from(V); [G.add_edge(u,v,w=w) for u,v,w in q['E']]
    c=list(nx.weakly_connected_components(G) if d else nx.connected_components(G)); g=collections.defaultdict(set); [g[k].add(v) for k,v in zip(o['comp'],V)]
    if sorted(map(sorted,c))!=sorted(map(sorted,g.values())): return 'components'
    if d:
        if sorted(map(sorted,nx.strongly_connected_components(G)))!=sorted(map(sorted,o['scc'])): return 'strong'
        dag=nx.is_directed_acyclic_graph(G)
        if dag!=(o['topo'] is not None) or (dag and any(o['topo'].index(u)>o['topo'].index(v) for u,v,_ in q['E'])): return 'topo'
        if o['cyc']==dag: return 'cycle'
    else:
        if o['bip']!=nx.is_bipartite(G): return 'bipartite'
        cy=G.number_of_edges()-len(V)+len(c)>0
        if o['cyc']!=cy: return 'cycle'
    H=G.subgraph([v for v in V if G.degree(v)]); k='circuit' if nx.is_eulerian(H) else 'trail' if nx.has_eulerian_path(H) else 'none'
    kk=o['eu']['kind']
    if (kk=='none')!=(k=='none') or (k!='none' and (o['eu']['E']!=len(q['E']) or (o['eu']['V'][0]==o['eu']['V'][-1])!=(k=='circuit'))): return 'euler %s want %s'%(o['eu'],k)
    A={(u,v) for u,v,_ in q['E']}; A|=set() if d else {(v,u) for u,v in A}; n=len(V); hp=[p for p in itertools.permutations(V) if all((a,b) in A for a,b in zip(p,p[1:]))] if n<=7 else None
    hc=any((p[-1],p[0]) in A for p in hp) and (n>2 or d and n==2); h=o['ham']
    if bool(h.get('cycle'))!=hc or (not hc and bool(h.get('path'))!=bool(hp)): return 'hamilton %s want %s %s'%(h,hc,bool(hp))
    D={q['s']:0}; ar=[(u,v,w) for u,v,w in q['E']]+([] if d else [(v,u,w) for u,v,w in q['E']])
    for _ in range(n-1):
        for u,v,w in ar:
            if u in D and D[u]+w<D.get(v,1e9): D[v]=D[u]+w
    ng=any(u in D and D[u]+w<D.get(v,1e9) for u,v,w in ar)
    if ng!=o['neg']: return 'negative %s want %s'%(o['neg'],ng)
    if not ng:
        w=[D.get(v) for v in V]
        if o['bf']!=w and [None if x is None else int(x) for x in o['bf']]!=w: return 'bellman %s want %s'%(o['bf'],w)
        if o['dj'] and [None if x is None else int(x) for x in o['dj']]!=w: return 'dijkstra %s want %s'%(o['dj'],w)
if sys.argv[1]=='gen':
    R=random.Random(int(sys.argv[2])); json.dump([gen(R) for _ in range(int(sys.argv[3]))],open(sys.argv[4],'w'),ensure_ascii=False)
else:
    C=collections.Counter(); ex={}
    for q,o in zip(json.load(open(sys.argv[2])),json.load(open(sys.argv[3]))):
        try: w=chk(q,o)
        except Exception as e: w='CHK '+repr(e)[:90]
        C[q['t']]+=1
        if w: t=q['t']+': '+re.sub(r'[\d.−-]+','n',w)[:22]; C['! '+t]+=1; ex.setdefault(t,[]).append(({k:v for k,v in q.items() if k not in('w','E')},w))
    print(dict(C)); [print(k,len(v),min(v,key=lambda z:len(str(z)))) for k,v in ex.items()]
