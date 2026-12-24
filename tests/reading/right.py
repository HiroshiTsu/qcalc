# An independent reading of plain expressions (no code of the app): the decisions as a table of strengths, worked out by mpmath at x = 1.7, y = 2.3. None: not for it.
import re,sys,json,math
from mpmath import mp,mpf,mpc
import mpmath as M
mp.dps=40
SUP=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻','0123456789-')
FN={'sin':M.sin,'cos':M.cos,'tan':M.tan,'ln':M.log,'log':M.log,'exp':M.exp,'sqrt':M.sqrt,'cbrt':lambda v:M.cbrt(v),'abs':abs,'gamma':M.gamma,'zeta':M.zeta,'cosec':M.csc,'cosech':M.csch,'arcsec':M.asec,'arcsech':M.asech,'floor':M.floor,'round':lambda v:M.sign(v)*M.floor(abs(v)+mpf(1)/2),'arctan':M.atan,'arcsin':M.asin,'arccos':M.acos,'sinh':M.sinh,'cosh':M.cosh,'tanh':M.tanh,'log2':lambda v:M.log(v,2),'log10':lambda v:M.log(v,10),'log3':lambda v:M.log(v,3),'exp2':lambda v:mpf(2)**v,
 'log₂':lambda v:M.log(v,2),'log₃':lambda v:M.log(v,3),'log₁₀':lambda v:M.log(v,10),'√':M.sqrt,'∛':M.cbrt,'∜':lambda v:M.root(v,4),
 'gcd':lambda *a:mpf(math.gcd(*[int(q) for q in a])),'lcm':lambda *a:mpf(math.lcm(*[int(q) for q in a])),'atan2':lambda a,b:M.atan2(a,b),'comb':lambda a,b:M.binomial(a,b),'beta':lambda a,b:M.beta(a,b),'min':min,'max':max}
class No(Exception):pass
def toks(s):
    out=[];i=0;sp=False
    while i<len(s):
        c=s[i]
        if c==' ':sp=True;i+=1;continue
        m=re.match(r'\d{1,3}(?: \d{3})+(?:\.\d+)?(?!\d)|(?:\d+\.?\d*|\.\d+)(?:[eE][+\-−]?\d+)?',s[i:])
        if m:out.append(('n',mpf(m[0].replace(' ','').replace('−','-').rstrip('.')),sp));i+=m.end();sp=False;continue
        m=re.match(r'log[₂₃]|log₁₀|(?:arcsech|arcsec|cosech|cosec|atan2|arctan|arcsin|arccos|gamma|floor|round|sqrt|cbrt|zeta|beta|comb|exp2(?![\d.])|log10(?![\d.])|log2(?![\d.])|log3(?![\d.])|sinh|cosh|tanh|sin|cos|tan|log|ln|exp|abs|gcd|lcm|min|max)(?![a-z])|[√∛∜]',s[i:])
        if m:out.append(('f',m[0],sp));i+=m.end();sp=False;continue
        m=re.match(r'(?:mod|rem|and|or|xor)(?![a-z])',s[i:])
        if m:raise No
        m=re.match(r'[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+',s[i:])
        if m:out.append(('s',mpf(m[0].translate(SUP)),sp));i+=m.end();sp=False;continue
        if c in 'xyπe' and not re.match(r'[a-zA-Z_]',s[i+1:i+2] or ' '):
            out.append(('v',{'x':mpf('1.7'),'y':mpf('2.3'),'π':mp.pi,'e':mp.e}[c],sp));i+=1;sp=False;continue
        if re.match(r'x(?=y|sin|ln|cos|sqrt|cosec)|y(?=ln|sin)',s[i:]):
            out.append(('v',mpf('1.7') if c=='x' else mpf('2.3'),sp));i+=1;sp=False;continue
        if s[i:i+2]=='**':out.append(('^','^',sp));i+=2;sp=False;continue
        if c in '+-−×*·/÷^!%‰()|,':out.append((('-' if c in '-−' else '*' if c in '×*·' else '/' if c in '/÷' else '%' if c in '%‰' else c),c,sp));i+=1;sp=False;continue
        raise No
    return out
class P:
    def __init__(z,t):z.t=t;z.i=0;z.bar=0
    def pk(z,k=0):return z.t[z.i+k] if z.i+k<len(z.t) else (None,None,False)
    def sum(z):
        l,p=z.prod()
        while z.pk()[0] in('+','-'):
            o=z.pk()[0];z.i+=1;r,q=z.prod()
            sg=1 if o=='+' else -1
            if q and not p:l=l*(1+sg*r)   # A + B%
            else:l=l+sg*r;p=p and q
        return l
    # a product: explicit signs, and factors side by side (a divisor side by side is one, 1/2x). The second value: whether it is a percentage of its own
    def prod(z):
        l,p=z.side(False)
        while z.pk()[0] in('*','/'):
            o=z.pk()[0];z.i+=1
            r,q=z.side(o=='/');p=False
            l=l*r if o=='*' else l/r
        return l,p
    def side(z,div):
        l,p,sp=z.unary();first=True
        if z.pk()[0]=='%':raise No
        n=1
        while z.start():
            if z.pk()[2]:
                if div or True:
                    pass
            r,q,_=z.unary(nosign=True);l=l*r;n+=1;p=False
            if z.space_div(div):raise No
        return l,p
    def space_div(z,div):return False
    def start(z):
        k=z.pk()[0]
        if k=='|':return z.bar==0
        return k in('n','v','f','(')
    def unary(z,nosign=False):
        if z.pk()[0] in('-','+') and not nosign:
            o=z.pk()[0];z.i+=1;v,p,s=z.unary();return(-v if o=='-' else v),p,s
        return z.post()
    def post(z):
        k,v,sp=z.pk()
        if k=='f':r=z.func();pc=False
        else:r=z.atom();pc=False
        paren=k=='('
        while True:
            q=z.pk()[0]
            if q=='s':r=r**z.pk()[1];z.i+=1;pc=False
            elif q=='^':
                z.i+=1;e,_,_=z.unary();r=r**e;pc=False
            elif q=='!':
                if z.pk(1)[0]=='!':z.i+=2;r=M.fac2(r)
                else:z.i+=1;r=M.gamma(r+1)
                pc=False
            elif q=='%':
                d=1000 if z.pk()[1]=='‰' else 100;z.i+=1;r=r/d;pc=True
                if z.start():raise No
            else:break
        return r,pc,sp
    def atom(z):
        k,v,sp=z.pk()
        if k in('n','v'):z.i+=1;return v
        if k=='(':
            z.i+=1;b=z.bar;z.bar=0;r=z.sum();z.bar=b
            if z.pk()[0]==')':z.i+=1
            elif z.pk()[0] is not None:raise No
            return r
        if k=='|':
            z.i+=1;z.bar+=1;r=abs(z.sum());z.bar-=1
            if z.pk()[0]!='|':raise No
            z.i+=1;return r
        raise No
    # a function: its brackets; or the factors after it up to a space, a sign, a comma; a power right after it is that of its value
    def func(z):
        k,name,sp=z.pk();z.i+=1;f=FN[name];pw=None
        if z.pk()[0]=='s':pw=z.pk()[1];z.i+=1
        if pw==-1:raise No # (sin⁻¹ is the arcsin, not 1/sin: not read here)
        if z.pk()[0]=='(' :
            z.i+=1;a=[z.sum()]
            while z.pk()[0]==',':z.i+=1;a.append(z.sum())
            if z.pk()[0]==')':z.i+=1
            elif z.pk()[0] is not None:raise No
            r=f(*a)
        else:
            if z.pk()[0] not in('n','v','f') and not(z.pk()[0]=='|' and z.bar==0):raise No
            root=name in'√∛∜'
            l=None;q0=z.i
            while l is None or(z.start() and not z.pk()[2]):
                if l is not None and z.pk()[0]=='f' and False:break
                if root:
                    # √5! is (√5)!: the root's operand ends at a !
                    k2=z.pk()[0]
                    if k2=='f':v=z.func()
                    else:v=z.atom()
                    while z.pk()[0] in('s','^'):
                        if z.pk()[0]=='s':v=v**z.pk()[1];z.i+=1
                        else:z.i+=1;e,_,_=z.unary();v=v**e
                    if z.pk()[0]=='%':v=v/100;z.i+=1
                    while z.pk()[0] in('s','^'):
                        if z.pk()[0]=='s':v=v**z.pk()[1];z.i+=1
                        else:raise No
                else:v,_,_=z.post()
                l=v if l is None else l*v
            r=f(l)
        return r**pw if pw is not None else r
def val(s):
    try:
        t=toks(s)
        if s.count('|')>2:return None
        p=P(t);v=p.sum()
        if p.i!=len(t):return None
        return v
    except (No,KeyError,TypeError,ValueError,ZeroDivisionError,OverflowError,IndexError):return None
if __name__=='__main__':
    for l in sys.stdin:
        t=json.loads(l);v=val(t);print(json.dumps(None if v is None else [M.nstr(M.re(v),18),M.nstr(M.im(v),18)]))
