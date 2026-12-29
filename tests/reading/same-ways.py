# One meaning, a value with its unit worked out here with fractions, written in the many ways that people write it: tests/reading/same-ways.cjs asks the app for each (2.3.2, WR; VO-6 was the first
# of this kind: $100 ÷ $20/h was 5/h, and 100 $ ÷ 20 $/h 5 h). Money before and after its number, letters and signs of it, ½, 0.5 and 1/2, N·m, N*m and joules, W/(m·K) and W/m/K,
# /h, per hour, an hour and ·h⁻¹, ÷, / and divided by, % and percent; rows of up to four of them. What is read in one way by decision, and otherwise than some would, is written with
# its brackets: 9/2 g is (9/2) g, 60 km/h × 1/2 h by the 2 h (NG-314, NG-547); 10J/2N*m is from the left, 10 J / 2 N*m by the 2 N*m; and 1 1/2 is asked about.
#   python3 same-ways.py --seed 1 --n 100 [--ways 6] [--units 0.4: so many with units of more than one] [--words 0: in words only] [--long 0.5: rows] [--tex: as the textbook input's LaTeX]
# Prints a list of { want: the value for the engine, ways: the texts }.
import argparse, json, random, re
from fractions import Fraction as F
# unit: dimension, factor, ways to write it (one / many): signs first, then words
U = {
 'USD':('m',F(1),['$','USD','dollars'],'dollar'), 'EUR':('e',F(1),['€','EUR','euros'],'euro'),
 'h':('t',F(3600),['h','hr','hours'],'hour'), 'min':('t',F(60),['min','minutes'],'minute'), 's':('t',F(1),['s','sec','seconds'],'second'), 'd':('t',F(86400),['d','days'],'day'), 'week':('t',F(604800),['weeks'],'week'),
 'km':('l',F(1000),['km','kilometers','kilometres'],'kilometer'), 'm':('l',F(1),['m','meters','metres'],'meter'), 'cm':('l',F(1,100),['cm','centimeters'],'centimeter'), 'mi':('l',F(1609344,1000),['mi','miles'],'mile'), 'ft':('l',F(3048,10000),['ft','feet'],'foot'),
 'kg':('w',F(1),['kg','kilograms','kilos'],'kilo'), 'g':('w',F(1,1000),['g','grams'],'gram'), 'lb':('w',F(45359237,100000000),['lb','lbs','pounds'],'pound'),
 'L':('v',F(1,1000),['L','liters','litres'],'liter'), 'mL':('v',F(1,1000000),['mL','milliliters'],'milliliter'),
 'kW':('p',F(1000),['kW','kilowatts'],'kilowatt'), 'kWh':('j',F(3600000),['kWh'],'kWh'), 'GB':('b',F(1),['GB','gigabytes'],'gigabyte'), 'MB':('b',F(1,1000),['MB','megabytes'],'megabyte')}
A = argparse.ArgumentParser()
for k, d in (('seed', 1), ('n', 100), ('ways', 6)): A.add_argument('--' + k, type=int, default=d)
for k, d in (('units', 0.4), ('words', 0.0), ('long', 0.5)): A.add_argument('--' + k, type=float, default=d)
A.add_argument('--tex', action='store_true')
A = A.parse_args()
X={ # units of more than one: their ways, and what they are in base units
 'Nm':({'w':1,'l':2,'t':-2},F(1),['N·m','N·m','N*m','N m']), 'W/mK':({'w':1,'l':1,'t':-3,'K':-1},F(1),['W/(m·K)','W/(m K)','W·m⁻¹·K⁻¹','W/m/K','W m^-1 K^-1','W/(m*K)']),
 'J/kgK':({'l':2,'t':-2,'K':-1},F(1),['J/(kg·K)','J/(kg K)','J·kg⁻¹·K⁻¹','J/kg/K','J/(kg*K)']), 'kg/m3':({'w':1,'l':-3},F(1),['kg/m³','kg/m^3','kg·m⁻³','kg/m3','kg*m^-3','kg per m³']),
 'm2':({'l':2},F(1),['m²','m^2','m·m','square meters','sq m','meters squared']), 'm3':({'l':3},F(1),['m³','m^3','cubic meters','cu m']), 'm/s2':({'l':1,'t':-2},F(1),['m/s²','m/s^2','m/s/s','m·s⁻²','m/(s²)','m/(s·s)']), 'kgm/s2':({'w':1,'l':1,'t':-2},F(1),['N','kg·m/s²','kg*m/s^2','kg m/s²','kg·m·s⁻²','newtons']),
 'J':({'w':1,'l':2,'t':-2},F(1),['J','joules','N·m','kg·m²/s²','W·s','W*s']), 'W':({'w':1,'l':2,'t':-3},F(1),['W','watts','J/s','N·m/s','J·s⁻¹','J per second']), 'K':({'K':1},F(1),['K']), 'W/m2':({'w':1,'t':-3},F(1),['W/m²','W/m^2','W·m⁻²','W per m²']),
 'g/kWh':({'t':2,'l':-2},F(1,3600000000),['g/kWh','g/(kW·h)','g per kWh','g/kW/h'])}
for k,(d,f,w) in X.items(): U[k]=('X'+k,f,w,None)
BASE={'K':'K','m':'USD','e':'EUR','t':'s','l':'m','w':'kg','v':'L','p':'W','j':'J','b':'GB'}
R = random.Random(A.seed)
def dim(*l):
    d={}
    for u,e in l:
        for k,n in (X[u][0] if u in X else {'j':0,'w':1,'l':2,'t':-2} if U[u][0]=='j' else {'w':1,'l':2,'t':-3} if U[u][0]=='p' else {'l':3} if U[u][0]=='v' else {U[u][0]:1}).items():
            d[k]=d.get(k,0)+e*n
            if not d[k]: del d[k]
    return d
def dmul(a,b,s=1):
    d=dict(a)
    for k,e in b.items():
        d[k]=d.get(k,0)+s*e
        if not d[k]: del d[k]
    return d
def nt(x):   # a decimal that ends, else a fraction
    for k in range(5):
        if (x*10**k).denominator==1: s='%.*f'%(k,float(x)); return s
    return None
NUM=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,50,60,75,100,120,150,200,250,300,500,1000]+[F(1,2),F(3,2),F(5,2),F(1,4),F(3,4),F(6,5),F(25,2)]
ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TENS='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    if n<20: return ONES[n]
    if n<100: return TENS[n//10]+(R.choice(['-',' '])+ONES[n%10] if n%10 else '')
    if n<1000: return ONES[n//100]+' hundred'+(R.choice([' ',' and '])+words(n%100) if n%100 else '')
    return words(n//1000)+' thousand'
STYLE=['mix'] # (or 'words': twenty dollars an hour)
def number(x, frac=True):
    if STYLE[0]=='words' and x.denominator==1 and x>=1 and R.random()<.6: return words(int(x))
    if STYLE[0]=='words': return nt(x)
    w=[nt(x)]*3
    if x.denominator in(2,4) and frac:
        i,f=divmod(x,1); g={F(1,2):'½',F(1,4):'¼',F(3,4):'¾'}[f]; w+=[(str(i) if i else '')+g]
        if i: w+=['%d %d/%d'%(i,f.numerator,f.denominator)]
        else: w+=['%d/%d'%(f.numerator,f.denominator)]
    return R.choice(w)
def money(u): return U[u][0] in 'me'
def qty(x,u):   # 100 $, $100, 100 dollars
    if STYLE[0]=='words':
        l=[w for w in U[u][2] if w.replace(' ','').isalpha() and len(w)>4] or U[u][2]; w=R.choice(l); n=number(x)
        if x==1 and U[u][3]: w=U[u][3]
        elif x==1 and w=='newtons': w='newton'
        elif x==1 and w=='meters squared': w='meter squared'
        elif x==1 and w=='square meters': w='square meter'
        elif x==1 and w=='cubic meters': w='cubic meter'
        return n+' '+w, False
    s=R.choice(U[u][2]); n=number(x)
    if x==1 and U[u][3] and s.endswith('s') and U[u][3]+'s'==s: s=U[u][3]
    if s in('metres','kilometres','litres') and x==1: s=s[:-1]
    if money(u):
        if s in '$€':
            n=n if '/' not in n and not n[-1] in '½¼¾' else nt(x)
            c={'$':'USD','€':'EUR'}[s]
            return R.choice([s+n,s+n,n+' '+s,n+s,s+' '+n,s+n+' '+c,n+' '+s+' '+c,c+' '+s+n]+([s+n+' dollars','US$'+n,'US $'+n] if s=='$' else [])), False
        if s in('USD','EUR') and R.random()<.3: return s+' '+(nt(x) if '/' in n else n), False
    if len(s)<=3 and '/' not in n and R.random()<.35: return n+s, False
    if u in X and x==1 and s=='newtons': s='newton'
    return n+' '+s, '/' in n   # (True: 1/2 h, a fraction in it)
def rate(x,u,v):
    q,f=qty(x,u); one=U[v][3]; sg=U[v][2][0]
    if STYLE[0]=='words': return R.choice([q+' per '+one]+([q+(' an ' if one[0] in 'aeio' or one=='hour' else ' a ')+one] if v!='kWh' else [])), f
    w=[q+'/'+sg]*3+[q+'/'+one, q+' per '+one, q+' per '+sg, q+' / '+sg, q+'/'+R.choice(U[v][2])]
    if v!='kWh': w+=[q+(' an ' if one[0] in 'aeio' or one=='hour' else ' a ')+one, q+' each '+one]
    if not q[-1].isdigit(): w+=[q+'·'+sg+'⁻¹', q+'*'+sg+'^-1']
    return R.choice(w), f
# ---- the meanings
def val(t):
    k=t[0]
    if k=='n': return t[1],{}
    if k=='%': return t[1]/100,{}
    if k=='q': return t[1]*U[t[2]][1],dim((t[2],1))
    if k=='r': return t[1]*U[t[2]][1]/U[t[3]][1],dim((t[2],1),(t[3],-1))
    a,b=val(t[1]),val(t[2])
    if k=='*': return a[0]*b[0],dmul(a[1],b[1])
    if k=='/': return a[0]/b[0],dmul(a[1],b[1],-1)
    if k=='+%': return a[0]*(1+b[0]),a[1]
    if k=='-%': return a[0]*(1-b[0]),a[1]
    if k=='of': return a[0]*b[0],b[1]
    assert a[1]==b[1]; return (a[0]+b[0] if k=='+' else a[0]-b[0]),a[1]
PR={'+':1,'-':1,'+%':1,'-%':1,'*':2,'/':2,'of':2}
def write(t):   # text, precedence (3 a value of its own), has a slash of a fraction or of a rate
    k=t[0]
    if k=='n': n=number(t[1]); return n,(3 if '/' not in n else 2),False
    if k=='%' and STYLE[0]=='words': return number(t[1])+' percent',3,False
    if k=='%': n=nt(t[1]); return R.choice([n+'%',n+'%',n+' %',n+' percent']),3,False
    if k=='q': s,f=qty(t[1],t[2]); return s,3,f
    if k=='r': s,f=rate(*t[1:]); return s,3,f
    a,pa,fa=write(t[1]); b,pb,fb=write(t[2]); p=PR[k]; par=lambda s:'('+s+')'
    if STYLE[0]=='words':
        if pa<p: a=par(a)
        if pb<=p and k!='+': b=par(b)
        return a+{'+':' plus ','-':' minus ','+%':' plus ','-%':' minus ','*':' times ','/':R.choice([' divided by ',' divided by ',' over ']),'of':' of '}[k]+b,p,False
    if pa<p: a=par(a)
    if pb<p or (pb==p and k in '-/' and k!='+') or (pb==p and k=='*' and R.random()<.5) : b=par(b)
    if '/' in b and t[2][0]=='n' or (k=='*' and fb and re.search(r'[×*·÷]|times|divided',a)): b=par(b)
    if k in('/',) and (fb or pb<3): b=b if b[0]=='(' and b[-1]==')' and pb<p else par(b)
    if k=='*' and fb and t[1][0]!='n': b=par(b)
    if R.random()<.12 and a[0]!='(' : a=par(a)
    if R.random()<.12 and b[0]!='(' and k not in('+%','-%'): b=par(b)
    if k=='+%': return a+R.choice([' + ','+',' plus '])+b,1,False
    if k=='-%': return a+R.choice([' − ',' - ',' minus '])+b,1,False
    if k=='of': return a+' of '+b,2,fb
    if k=='+': return a+R.choice([' + ',' + ','+',' plus '])+b,1,False
    if k=='-': return a+R.choice([' − ',' - ',' minus '])+b,1,False
    if k=='*':
        w=[' × ',' × ',' * ','*','×',' · ',' times ',' × ']
        if a[-1]==')' and b[0]=='(' and '/' not in a and '÷' not in a and 'divided' not in a: w+=['']*3
        return a+R.choice(w)+b,2,fa
    return a+R.choice([' ÷ ',' ÷ ',' / ',' divided by ']+(['/','÷'] if (t[1][0] in 'nqr' or (t[2][0]=='n' and 'divided' not in a)) and '*' not in b else []))+b,2,fa
def make():
    if R.random()<A.long:
        a=make0()
        for _ in range(R.choice([1,1,2])):
            k=R.choice('***//+')
            if k=='+':
                v,d=val(a); us=[u for u in U if dim((u,1))==d]
                if not us: k='*'
                else: a=(R.choice('+-'),a,('q',F(R.choice(NUM)),R.choice(us))); continue
            b=make0() if R.random()<.35 else R.choice([('n',F(R.choice(NUM))),('q',F(R.choice(NUM)),R.choice(list(U)))])
            if val(b)[0]==0: b=('n',F(3))
            a=(k,a,b)
        return a
    return make0()
def make0():
    if R.random()<A.units:
        n=lambda:F(R.choice(NUM)); q=lambda u:('q',n(),u); c=R.choice('qrdafs');
        by={'Nm':['m','cm','W','J','kgm/s2','Nm'],'W/mK':['m','K','W/m2','W/mK'],'J/kgK':['kg','K','g','J/kgK'],'kg/m3':['m3','m2','kg/m3','kg'],'m/s2':['s','kg','m','min','m/s2'],'kgm/s2':['m','kg','m2','m/s2','kgm/s2'],'J':['s','kgm/s2','Nm','W','J','kg'],'W':['s','m2','J','W','h'],'W/m2':['m2','m','W/m2'],'g/kWh':['kWh','g/kWh'],'m2':['m','m2'],'m3':['m2','m','m3','L'],'K':['K']}
        a=R.choice(list(by)); b=R.choice(by[a])
        if c in 'qd': return ('/',q(a),q(b))
        if c=='r': return ('/',q(b),q(a))
        if c=='a': return (R.choice('+-'),q(a),q(a))
        if c=='f': return ('*',*R.sample([q(a),q(b)],2))
        if c=='s': return ('*',('/',q(a),q(b)),R.choice([('n',n()),q(R.choice(by[a]))]))
        return ('*',('n',n()),q(a))
    c=R.choice(['q/r','q/r','q/r','q/q','q/n','n*q','r*q','r*q','q+q','%of','q*%','q±%','f*q','r+r','r*n','r/r','chain','q/n*q','n*r*q'])
    rt=lambda:R.choice([('USD','h'),('EUR','h'),('USD','kg'),('USD','lb'),('EUR','kg'),('USD','L'),('EUR','L'),('USD','kWh'),('USD','GB'),('USD','d'),('km','h'),('mi','h'),('m','s'),('L','min'),('mL','min'),('g','L'),('kWh','d'),('MB','s'),('USD','m'),('EUR','km'),('kg','week'),('USD','min'),('ft','s'),('g','cm')])
    n=lambda:F(R.choice(NUM)); like=lambda u:R.choice([v for v in U if U[v][0]==U[u][0]])
    a,b=rt()
    if c=='q/r': return ('/',('q',n(),like(a)),('r',n(),a,b))
    if c=='q/q': return ('/',('q',n(),a),('q',n(),b))
    if c=='q/n': return ('/',('q',n(),a),('n',n()))
    if c=='n*q': return ('*',*R.sample([('n',n()),('q',n(),a)],2))
    if c=='r*q': return ('*',*R.sample([('r',n(),a,b),('q',n(),like(b))],2))
    if c=='q+q': u=R.choice([a,b]); return (R.choice('+-'),('q',n(),u),('q',n(),like(u)))
    if c=='%of': return ('of',('%',F(R.choice([5,8,10,15,20,25,50,75]))),('q',n(),a))
    if c=='q*%': return ('*',*R.sample([('%',F(R.choice([5,8,10,15,20,25,50,75]))),R.choice([('q',n(),a),('r',n(),a,b)])],2))
    if c=='q±%': return (R.choice(['+%','-%']),R.choice([('q',n(),a),('r',n(),a,b)]),('%',F(R.choice([5,8,10,15,20,25,50]))))
    if c=='f*q': return ('*',*R.sample([('n',F(R.choice([F(1,2),F(3,4),F(1,4),F(3,2)]))),('q',n(),a)],2))
    if c=='r+r': return (R.choice('+-'),('r',n(),a,b),('r',n(),a,b))
    if c=='r*n': return (R.choice('*/'),('r',n(),a,b),('n',n()))
    if c=='r/r': return ('/',('r',n(),a,b),('r',n(),a,R.choice([b,like(b)])))
    if c=='chain': return ('*',('/',('q',n(),like(a)),('r',n(),a,b)),R.choice([('n',n()),('r',n(),R.choice(['USD','km','L']),b)]))
    if c=='q/n*q': return ('*',('/',('q',n(),a),('n',n())),('n',n()))
    return ('*',('*',('n',n()),('r',n(),a,b)),('q',n(),like(b)))
# ---- the same as LaTeX
def utex(s):   # the sign of a unit
    s=s.replace('⁻¹','^{-1}').replace('⁻²','^{-2}').replace('⁻³','^{-3}').replace('²','^2').replace('³','^3'); s=re.sub(r'\^-(\d)',r'^{-\1}',s)
    s=re.sub(r'[A-Za-z]+',lambda m:'\\mathrm{'+m[0]+'}',s).replace('·','\\cdot').replace('*','\\cdot').replace(' ','\\,').replace('$','\\$')
    s=re.sub(r'\\\\mathrm\{(mathrm|cdot)\}',r'\\\1',s)
    return re.sub(r'\\\\?mathrm\{cdot\}',r'\\cdot',s)
def ntex(x):
    if x.denominator in(2,4) and R.random()<.4:
        i,f=divmod(x,1); return (str(i) if i else '')+'\\frac{%d}{%d}'%(f.numerator,f.denominator) if not i else nt(x)
    return nt(x)
def qtex(x,u):
    s=R.choice([w for w in U[u][2] if len(w)<14 and not re.search(r'per|squared|square|cubic|sq m|cu m|kg/m3',w)]); n=ntex(x); sp=R.choice(['','\\,'])
    if money(u) and s in '$€' and 'frac' not in n: return R.choice([utex(s)+n,n+utex(s)])
    m=re.fullmatch(r'([^/]+)/\(?([^/()]+)\)?',s)
    if m and R.random()<.5: return R.choice([n+'\\frac{'+utex(m[1])+'}{'+utex(m[2])+'}','\\frac{'+n+utex(m[1])+'}{'+utex(m[2])+'}'])
    return n+sp+utex(s)
def rtex(x,u,v):
    a=qtex(x,u); sg=utex(U[v][2][0])
    return R.choice([a+'/'+sg,a+'/'+sg,'\\frac{'+a+'}{'+sg+'}',a+'\\cdot'+sg+'^{-1}' if a[-1]=='}' else a+'/'+sg])
def tex(t):
    k=t[0]
    if k=='n': return ntex(t[1]),3
    if k=='%': return nt(t[1])+'\\%',3
    if k=='q': return qtex(t[1],t[2]),3
    if k=='r': return rtex(*t[1:]),3
    a,pa=tex(t[1]); b,pb=tex(t[2]); p=PR[k]; par=lambda s:'\\left('+s+'\\right)'
    if k=='/' and R.random()<.45: return '\\frac{'+a+'}{'+b+'}',3
    if pa<p: a=par(a)
    if pb<p or (pb==p and k in('-','/','-%','+%')): b=par(b)
    if R.random()<.12 and a[:5]!='\\left': a=par(a)
    if R.random()<.12 and b[:5]!='\\left' and '%' not in k: b=par(b)
    if k=='/' and re.search(r'[+*]|times',b) and b[:5]!='\\left': b=par(b)
    return a+{'+':'+','-':'-','+%':'+','-%':'-','*':R.choice(['\\times','\\times','\\cdot']),'/':'\\div','of':'\\times'}[k]+(' ' if b[0].isalpha() else '')+b,p
out=[]
for i in range(A.n):
    t=make(); v,d=val(t)
    if v==0: continue
    w=[]
    for _ in range(40):
        STYLE[0]='words' if R.random()<A.words else 'mix'
        s=(tex if A.tex else write)(t)[0]
        if s not in w: w.append(s)
        if len(w)>=A.ways: break
    out.append({'want':'(%d/%d)'%(v.numerator,v.denominator)+''.join('*(%s)^(%d)'%(BASE[k],p) for k,p in d.items()),'ways':w})
print(json.dumps(out,ensure_ascii=False))
