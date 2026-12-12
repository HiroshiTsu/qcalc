"""The problems of PoC-3 (spike/cas-giac, 2026-12-13): libqalculate (qalc-engine, as the page sends it) and Giac (giac-engine)
on the same questions, each answer judged by an independent check on the PC (SymPy to read the answer, mpmath to compare values).

A provisional set written for the first measure: the problem sets of R-5 (handoff/poc/problem-sets/, ChatGPT) are not written yet;
they will be run the same way when they are.

Each problem:
  id, cat, text          the question
  giac                   the request to Giac (its own syntax), or None
  qalc                   the request to libqalculate in the order the page sends it (integrate(f, a, b), limit(f, a, x, dir),
                         sum(f, a, b, n), dsolve(diff(y, x) = ...)), or None when the app has no way to ask it
  qopts                  options of the page changed for the request (structuring: factorize, as the app's setting does)
  check                  how the answer is judged (compare.py):
    ('antideriv', f)               d/dx of the answer = f at sample points (a constant of integration is allowed)
    ('value', ref)                 the answer is the number ref (30 digits)
    ('expr', ref, vars)            the answer equals ref at sample points of vars
    ('roots', [refs])              the list of solutions equals refs (as a multiset, 25 digits)
    ('series', ref, n)             the polynomial part equals ref up to x^n
    ('ode', lhs - rhs, order)      y(x) of the answer, its constants set to sample values, makes lhs - rhs = 0, with order constants
    ('factored', ref)              equals ref and is a product (not expanded)
    ('interval', lo, hi)           the solution of an inequality is lo < x < hi
    ('matrix', ref)                the same matrix
The references are written by hand from the textbook results, and each is checked with SymPy by compare.py --self-check.
"""

P = []


def add(id, cat, text, giac, qalc, check, qopts=None):
    P.append(dict(id=id, cat=cat, text=text, giac=giac, qalc=qalc, check=check, qopts=qopts or {}))


# ---- indefinite integrals
add('I01', 'integral', '∫ x² sin x dx', 'integrate(x^2*sin(x),x)', 'integrate(x^2*sin(x))', ('antideriv', 'x**2*sin(x)'))
add('I02', 'integral', '∫ 1/(x⁴+1) dx', 'integrate(1/(x^4+1),x)', 'integrate(1/(x^4+1))', ('antideriv', '1/(x**4+1)'))
add('I03', 'integral', '∫ eˣ cos x dx', 'integrate(exp(x)*cos(x),x)', 'integrate(e^x*cos(x))', ('antideriv', 'exp(x)*cos(x)'))
add('I04', 'integral', '∫ ln x dx', 'integrate(ln(x),x)', 'integrate(ln(x))', ('antideriv', 'log(x)'))
add('I05', 'integral', '∫ 1/cos x dx', 'integrate(1/cos(x),x)', 'integrate(1/cos(x))', ('antideriv', '1/cos(x)'))
add('I06', 'integral', '∫ x/(x²+1) dx', 'integrate(x/(x^2+1),x)', 'integrate(x/(x^2+1))', ('antideriv', 'x/(x**2+1)'))
add('I07', 'integral', '∫ √(1−x²) dx', 'integrate(sqrt(1-x^2),x)', 'integrate(sqrt(1-x^2))', ('antideriv', 'sqrt(1-x**2)'))
add('I08', 'integral', '∫ 1/(x³+1) dx', 'integrate(1/(x^3+1),x)', 'integrate(1/(x^3+1))', ('antideriv', '1/(x**3+1)'))
add('I09', 'integral', '∫ x e^(x²) dx', 'integrate(x*exp(x^2),x)', 'integrate(x*e^(x^2))', ('antideriv', 'x*exp(x**2)'))
add('I10', 'integral', '∫ arctan x dx', 'integrate(atan(x),x)', 'integrate(arctan(x))', ('antideriv', 'atan(x)'))
add('I11', 'integral', '∫ 1/(x ln x) dx', 'integrate(1/(x*ln(x)),x)', 'integrate(1/(x*ln(x)))', ('antideriv', '1/(x*log(x))'))
add('I12', 'integral', '∫ sin³x dx', 'integrate(sin(x)^3,x)', 'integrate(sin(x)^3)', ('antideriv', 'sin(x)**3'))
add('I13', 'integral', '∫ x³ e^(−x) dx', 'integrate(x^3*exp(-x),x)', 'integrate(x^3*e^(-x))', ('antideriv', 'x**3*exp(-x)'))
add('I14', 'integral', '∫ 1/√(x²+1) dx', 'integrate(1/sqrt(x^2+1),x)', 'integrate(1/sqrt(x^2+1))', ('antideriv', '1/sqrt(x**2+1)'))
add('I15', 'integral', '∫ e^(−x²) dx', 'integrate(exp(-x^2),x)', 'integrate(e^(-x^2))', ('antideriv', 'exp(-x**2)'))
add('I16', 'integral', '∫ sin x / x dx', 'integrate(sin(x)/x,x)', 'integrate(sin(x)/x)', ('antideriv', 'sin(x)/x'))
add('I17', 'integral', '∫ 1/(1+eˣ) dx', 'integrate(1/(1+exp(x)),x)', 'integrate(1/(1+e^x))', ('antideriv', '1/(1+exp(x))'))
add('I18', 'integral', '∫ x ln x dx', 'integrate(x*ln(x),x)', 'integrate(x*ln(x))', ('antideriv', 'x*log(x)'))
add('I19', 'integral', '∫ 1/(x²−5x+6) dx', 'integrate(1/(x^2-5*x+6),x)', 'integrate(1/(x^2-5x+6))', ('antideriv', '1/(x**2-5*x+6)'))
add('I20', 'integral', '∫ eˣ/(1+e^(2x)) dx', 'integrate(exp(x)/(1+exp(2*x)),x)', 'integrate(e^x/(1+e^(2x)))', ('antideriv', 'exp(x)/(1+exp(2*x))'))

# ---- definite integrals
add('D01', 'definite', '∫₀^π x² sin x dx = π² − 4', 'integrate(x^2*sin(x),x,0,pi)', 'integrate(x^2*sin(x), 0, π)', ('value', 'pi**2-4'))
add('D02', 'definite', '∫₀^∞ e^(−x²) dx = √π/2', 'integrate(exp(-x^2),x,0,inf)', 'integrate(e^(-x^2), 0, ∞)', ('value', 'sqrt(pi)/2'))
add('D03', 'definite', '∫₀¹ ln x dx = −1', 'integrate(ln(x),x,0,1)', 'integrate(ln(x), 0, 1)', ('value', '-1'))
add('D04', 'definite', '∫₀^∞ sin x / x dx = π/2', 'integrate(sin(x)/x,x,0,inf)', 'integrate(sin(x)/x, 0, ∞)', ('value', 'pi/2'))
add('D05', 'definite', '∫₀¹ 1/(1+x²) dx = π/4', 'integrate(1/(1+x^2),x,0,1)', 'integrate(1/(1+x^2), 0, 1)', ('value', 'pi/4'))
add('D06', 'definite', '∫₋₁¹ √(1−x²) dx = π/2', 'integrate(sqrt(1-x^2),x,-1,1)', 'integrate(sqrt(1-x^2), -1, 1)', ('value', 'pi/2'))
add('D07', 'definite', '∫₀^∞ x⁴ e^(−x) dx = 24', 'integrate(x^4*exp(-x),x,0,inf)', 'integrate(x^4*e^(-x), 0, ∞)', ('value', '24'))
add('D08', 'definite', '∫₀^∞ 1/(1+x⁴) dx = π/(2√2)', 'integrate(1/(1+x^4),x,0,inf)', 'integrate(1/(1+x^4), 0, ∞)', ('value', 'pi/(2*sqrt(2))'))
add('D09', 'definite', '∫₀¹ ln(1+x)/x dx = π²/12', 'integrate(ln(1+x)/x,x,0,1)', 'integrate(ln(1+x)/x, 0, 1)', ('value', 'pi**2/12'))
add('D10', 'definite', '∫₀^(2π) |sin x| dx = 4', 'integrate(abs(sin(x)),x,0,2*pi)', 'integrate(abs(sin(x)), 0, 2π)', ('value', '4'))
add('D11', 'definite', '∫₀^∞ x/(eˣ−1) dx = π²/6', 'integrate(x/(exp(x)-1),x,0,inf)', 'integrate(x/(e^x-1), 0, ∞)', ('value', 'pi**2/6'))
add('D12', 'definite', '∫₀^(π/2) ln(sin x) dx = −π ln2 / 2', 'integrate(ln(sin(x)),x,0,pi/2)', 'integrate(ln(sin(x)), 0, π/2)', ('value', '-pi*log(2)/2'))

# ---- equations
add('S01', 'solve', 'x³ − 6x² + 11x − 6 = 0', 'solve(x^3-6*x^2+11*x-6=0,x)', 'solve(x^3-6x^2+11x-6=0, x)', ('roots', ['1', '2', '3']))
add('S02', 'solve', 'x² + x + 1 = 0 (complex)', 'csolve(x^2+x+1=0,x)', 'solve(x^2+x+1=0, x)', ('roots', ['(-1+sqrt(3)*I)/2', '(-1-sqrt(3)*I)/2']))
add('S03', 'solve', 'eˣ = 3', 'solve(exp(x)=3,x)', 'solve(e^x=3, x)', ('roots', ['log(3)']))
add('S04', 'solve', 'x⁴ − 5x² + 4 = 0', 'solve(x^4-5*x^2+4=0,x)', 'solve(x^4-5x^2+4=0, x)', ('roots', ['-2', '-1', '1', '2']))
add('S05', 'solve', '√(x+1) = x − 1', 'solve(sqrt(x+1)=x-1,x)', 'solve(sqrt(x+1)=x-1, x)', ('roots', ['3']))
add('S06', 'solve', 'ln x + ln(x−1) = ln 6', 'solve(ln(x)+ln(x-1)=ln(6),x)', 'solve(ln(x)+ln(x-1)=ln(6), x)', ('roots', ['3']))
add('S07', 'solve', '2ˣ = 10', 'solve(2^x=10,x)', 'solve(2^x=10, x)', ('roots', ['log(10)/log(2)']))
add('S08', 'solve', 'x² − 2 = 0', 'solve(x^2-2=0,x)', 'solve(x^2-2=0, x)', ('roots', ['-sqrt(2)', 'sqrt(2)']))
add('S09', 'solve', 'x³ − x − 1 = 0 (real)', 'solve(x^3-x-1=0,x)', 'solve(x^3-x-1=0, x)',
    ('roots', ['(1/2+sqrt(69)/18)**(1/3)+(1/2-sqrt(69)/18)**(1/3)']))
add('S10', 'solve', 'x⁵ − x + 1 = 0 (real, no radicals)', 'solve(x^5-x+1=0,x)', 'solve(x^5-x+1=0, x)', ('roots', ['-1.1673039782614186842560459']))

# ---- derivatives
add('V01', 'diff', 'd/dx sin(x²)', 'diff(sin(x^2),x)', 'diff(sin(x^2), x)', ('expr', '2*x*cos(x**2)', 'x'))
add('V02', 'diff', 'd/dx xˣ', 'diff(x^x,x)', 'diff(x^x, x)', ('expr', 'x**x*(log(x)+1)', 'x'))
add('V03', 'diff', 'd/dx arctan(x)/x', 'diff(atan(x)/x,x)', 'diff(arctan(x)/x, x)', ('expr', '1/(x*(1+x**2)) - atan(x)/x**2', 'x'))
add('V04', 'diff', 'd³/dx³ eˣ sin x', 'diff(exp(x)*sin(x),x,3)', 'diff(e^x*sin(x), x, 3)', ('expr', '2*exp(x)*(cos(x)-sin(x))', 'x'))

# ---- limits
add('L01', 'limit', 'lim x→0 sin x / x = 1', 'limit(sin(x)/x,x,0)', 'limit(sin(x)/x, 0)', ('value', '1'))
add('L02', 'limit', 'lim x→∞ (1+1/x)ˣ = e', 'limit((1+1/x)^x,x,inf)', 'limit((1+1/x)^x, ∞)', ('value', 'E'))
add('L03', 'limit', 'lim x→0 (cos x − 1)/x² = −1/2', 'limit((cos(x)-1)/x^2,x,0)', 'limit((cos(x)-1)/x^2, 0)', ('value', '-1/2'))
add('L04', 'limit', 'lim x→0⁺ x ln x = 0', 'limit(x*ln(x),x,0,1)', 'limit(x*ln(x), 0, x, 1)', ('value', '0'))
add('L05', 'limit', 'lim x→1 (x²−1)/(x−1) = 2', 'limit((x^2-1)/(x-1),x,1)', 'limit((x^2-1)/(x-1), 1)', ('value', '2'))
add('L06', 'limit', 'lim x→0 (√(x+1)−1)/x = 1/2', 'limit((sqrt(x+1)-1)/x,x,0)', 'limit((sqrt(x+1)-1)/x, 0)', ('value', '1/2'))
add('L07', 'limit', 'lim x→∞ x sin(1/x) = 1', 'limit(x*sin(1/x),x,inf)', 'limit(x*sin(1/x), ∞)', ('value', '1'))
add('L08', 'limit', 'lim x→∞ (1+2/x)^(3x) = e⁶', 'limit((1+2/x)^(3*x),x,inf)', 'limit((1+2/x)^(3x), ∞)', ('value', 'exp(6)'))
add('L09', 'limit', 'lim x→0 (eˣ−1−x)/x² = 1/2', 'limit((exp(x)-1-x)/x^2,x,0)', 'limit((e^x-1-x)/x^2, 0)', ('value', '1/2'))
add('L10', 'limit', 'lim x→∞ arctan x = π/2', 'limit(atan(x),x,inf)', 'limit(arctan(x), ∞)', ('value', 'pi/2'))
add('L11', 'limit', 'lim x→0 sin(1/x) (none)', 'limit(sin(1/x),x,0)', 'limit(sin(1/x), 0)', ('value', 'nan'))
add('L12', 'limit', 'lim x→0 (tan x − x)/x³ = 1/3', 'limit((tan(x)-x)/x^3,x,0)', 'limit((tan(x)-x)/x^3, 0)', ('value', '1/3'))

# ---- Taylor series
add('T01', 'series', 'sin x to x⁷', 'taylor(sin(x),x=0,7)', 'taylor(sin(x), x, 0, 7)', ('series', 'x - x**3/6 + x**5/120 - x**7/5040', 7))
add('T02', 'series', 'eˣ to x⁵', 'taylor(exp(x),x=0,5)', 'taylor(e^x, x, 0, 5)', ('series', '1 + x + x**2/2 + x**3/6 + x**4/24 + x**5/120', 5))
add('T03', 'series', '1/(1−x) to x⁵', 'taylor(1/(1-x),x=0,5)', 'taylor(1/(1-x), x, 0, 5)', ('series', '1 + x + x**2 + x**3 + x**4 + x**5', 5))
add('T04', 'series', 'tan x to x⁷', 'taylor(tan(x),x=0,7)', 'taylor(tan(x), x, 0, 7)', ('series', 'x + x**3/3 + 2*x**5/15 + 17*x**7/315', 7))
add('T05', 'series', 'ln(1+x) to x⁵', 'taylor(ln(1+x),x=0,5)', 'taylor(ln(1+x), x, 0, 5)', ('series', 'x - x**2/2 + x**3/3 - x**4/4 + x**5/5', 5))

# ---- sums
add('U01', 'sum', 'Σₖ₌₁ⁿ k² = n(n+1)(2n+1)/6', 'sum(k^2,k,1,n)', 'sum(x^2, 1, n)', ('expr', 'n*(n+1)*(2*n+1)/6', 'n'))
add('U02', 'sum', 'Σₖ₌₁^∞ 1/k² = π²/6', 'sum(1/k^2,k,1,inf)', 'sum(1/x^2, 1, ∞)', ('value', 'pi**2/6'))
add('U03', 'sum', 'Σₖ₌₀^∞ 1/2ᵏ = 2', 'sum(1/2^k,k,0,inf)', 'sum(1/2^x, 0, ∞)', ('value', '2'))
add('U04', 'sum', 'Σₖ₌₁¹⁰⁰ k = 5050', 'sum(k,k,1,100)', 'sum(x, 1, 100)', ('value', '5050'))
add('U05', 'sum', 'Σₖ₌₁^∞ (−1)^(k+1)/k = ln 2', 'sum((-1)^(k+1)/k,k,1,inf)', 'sum((-1)^(x+1)/x, 1, ∞)', ('value', 'log(2)'))

# ---- factor, simplify, expand
add('F01', 'algebra', 'factor x⁴ − 1', 'factor(x^4-1)', 'x^4-1', ('factored', '(x-1)*(x+1)*(x**2+1)'), {'structuring': 'factorize'})
add('F02', 'algebra', 'factor x³ − 6x² + 11x − 6', 'factor(x^3-6*x^2+11*x-6)', 'x^3-6x^2+11x-6', ('factored', '(x-1)*(x-2)*(x-3)'), {'structuring': 'factorize'})
add('F03', 'algebra', 'simplify sin²x + cos²x', 'simplify(sin(x)^2+cos(x)^2)', 'sin(x)^2+cos(x)^2', ('expr', '1', 'x'))
add('F04', 'algebra', 'simplify (x²−1)/(x−1)', 'simplify((x^2-1)/(x-1))', '(x^2-1)/(x-1)', ('expr', 'x+1', 'x'))
add('F05', 'algebra', 'partial fractions 1/(x²−1)', 'partfrac(1/(x^2-1),x)', None, ('expr', '1/(2*(x-1)) - 1/(2*(x+1))', 'x'))
add('F06', 'algebra', 'expand (x+1)⁵', 'expand((x+1)^5)', '(x+1)^5', ('expr', '(x+1)**5', 'x'), {'structuring': 'simplify'})
add('F07', 'algebra', 'factor x⁶ − 1 over ℚ', 'factor(x^6-1)', 'x^6-1', ('factored', '(x-1)*(x+1)*(x**2+x+1)*(x**2-x+1)'), {'structuring': 'factorize'})
add('F08', 'algebra', 'gcd(x⁴−1, x³−1)', 'gcd(x^4-1,x^3-1)', 'gcd(x^4-1, x^3-1)', ('expr', 'x-1', 'x'))

# ---- differential equations
add('O01', 'ode', "y' = y", "desolve(y'=y,y)", 'dsolve(diff(y, x) = y)', ('ode', "y1 - y0", 1))
add('O02', 'ode', "y'' + y = 0", "desolve(y''+y=0,y)", None, ('ode', 'y2 + y0', 2))
add('O03', 'ode', "y' = x y", "desolve(y'=x*y,y)", 'dsolve(diff(y, x) = x*y)', ('ode', 'y1 - x*y0', 1))
add('O04', 'ode', "y' + y = x", "desolve(y'+y=x,y)", 'dsolve(diff(y, x) = x - y)', ('ode', 'y1 + y0 - x', 1))
add('O05', 'ode', "y'' − 3y' + 2y = 0", "desolve(y''-3*y'+2*y=0,y)", None, ('ode', 'y2 - 3*y1 + 2*y0', 2))
add('O06', 'ode', "y' = y², (separable)", "desolve(y'=y^2,y)", 'dsolve(diff(y, x) = y^2)', ('ode', 'y1 - y0**2', 1))

# ---- Laplace transform
add('P01', 'laplace', 'ℒ{sin t} = 1/(s²+1)', 'laplace(sin(t),t,s)', None, ('expr', '1/(s**2+1)', 's'))
add('P02', 'laplace', 'ℒ{t²} = 2/s³', 'laplace(t^2,t,s)', None, ('expr', '2/s**3', 's'))
add('P03', 'laplace', 'ℒ⁻¹{1/(s+1)} = e^(−t)', 'invlaplace(1/(s+1),s,t)', None, ('expr', 'exp(-t)', 't'))

# ---- matrices
add('M01', 'matrix', 'det [[1,2],[3,4]] = −2', 'det([[1,2],[3,4]])', 'det([[1, 2], [3, 4]])', ('value', '-2'))
add('M02', 'matrix', 'inverse [[1,2],[3,4]]', 'inv([[1,2],[3,4]])', 'inverse([[1, 2], [3, 4]])', ('matrix', [['-2', '1'], ['3/2', '-1/2']]))
add('M03', 'matrix', 'eigenvalues [[2,1],[1,2]] = 1, 3', 'eigenvals([[2,1],[1,2]])', 'eigenvalues([[2, 1], [1, 2]])', ('roots', ['1', '3']))
add('M04', 'matrix', 'det [[x,1],[1,x]] = x² − 1', 'det([[x,1],[1,x]])', 'det([[x, 1], [1, x]])', ('expr', 'x**2-1', 'x'))

# ---- inequalities
add('Q01', 'inequality', 'x² < 4', 'solve(x^2<4,x)', 'solve(x^2 < 4, x)', ('interval', '-2', '2'))
add('Q02', 'inequality', '(x−1)/(x+2) > 0', 'solve((x-1)/(x+2)>0,x)', 'solve((x-1)/(x+2) > 0, x)', ('union', [('-oo', '-2'), ('1', 'oo')]))
