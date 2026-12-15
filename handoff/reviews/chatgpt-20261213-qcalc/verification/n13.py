"""Check six N13 analytic forms independently, without calling the native engine."""
from fractions import Fraction as F
import mpmath as mp
mp.mp.dps=90
terms={8:(1879,22680),10:(20417,304920),12:(263111,4684680),14:(52279,1081080),16:(1768477,41657616),18:(33464927,884611728)}
for m,(p,q) in terms.items():
    # Integration by parts and polynomial division of x^(m+1)/(1+x)
    c=sum((F((-1)**k,k+1) for k in range(m+1)),F(0))/(m+1)
    assert c==F(p,q)
    exact=(2*mp.log(2)/(m+1))-mp.mpf(p)/q
    actual=mp.quad(lambda x:x**m*mp.log1p(x),[0,mp.mpf('0.5'),1])
    err=abs(exact-actual)
    assert err<mp.mpf('1e-80')
    print(f'N13-{m:02}  2/{m+1} ln(2) - {p}/{q}',mp.nstr(actual,20),'abs diff',mp.nstr(err,6))
print('PASS N13 6 numerical checks and 6 rational coefficients')
