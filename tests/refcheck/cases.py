# QCalc refcheck: the expressions, and their values worked out by mpmath (the reference).
#
# Each case is written as it is typed into QCalc. "ref" is an mpmath expression for the value under QCalc's rules
# (the rules are libqalculate's, as the manual says: "書き方は Qalculate! と同じです"); it is evaluated by refcheck.py
# with `from mpmath import *` at a precision well above the one asked of QCalc.
#
# Fields:
#   id      the name of the case (the first letter is its group)
#   expr    the expression as typed
#   ref     the value (mpmath), or None for kind "none"
#   kind    num: a real or complex number; unit: a number and the unit in "unit"; none: there is no value
#           (division by zero, a pole), and QCalc must not show one
#   prec    QCalc's precision setting (significant digits; 15 is QCalc's default)
#   angle   QCalc's angle setting (rad, deg, gra)
#   parsed  the reading QCalc must make of the expression (its "parsed" text), for the expressions whose answer depends
#           on a rule
#   rule    the rule, in words, for the report
#   fewer   True when QCalc may rightly show fewer digits than the precision: a physical constant known to fewer digits
#           (CODATA uncertainty): only the digits shown are checked
#   app     False: the expression relies on what the app does before the engine (engineForm in app.js), so it is checked
#           only through the app, not with the engine alone
#   note    anything the report should say
import random
import re

import mpmath

# the names the references may use: mpmath's, and the real cube root (mpmath's cbrt of a negative number is the principal
# complex root; QCalc's cbrt is the real one)
NS = dict(vars(mpmath))
NS['rcbrt'] = lambda x: mpmath.sign(x) * mpmath.cbrt(abs(x))

CASES = []


def C(cid, expr, ref, kind='num', prec=15, angle='rad', unit=None, parsed=None, rule=None, fewer=False, app=True, note=None):
    CASES.append(dict(id=cid, expr=expr, ref=ref, kind=kind, prec=prec, angle=angle, unit=unit, parsed=parsed, rule=rule,
                      fewer=fewer, app=app, note=note, group=cid[0]))


# ---------------------------------------------------------------- A: arithmetic, fractions, powers, roots
C('A01', '0.1+0.2', "mpf('0.3')")
C('A02', '1−0.9', "mpf('0.1')")
C('A03', '0.1×3', "mpf('0.3')")
C('A04', '1/3×3', "mpf(1)")
C('A05', 'floor((0.1+0.7)×10)', "mpf(8)")
C('A06', '√2^2', "mpf(2)")
C('A07', '7/3', "mpf(7)/3")
C('A08', '22/7', "mpf(22)/7")
C('A09', '355/113', "mpf(355)/113")
C('A10', '1/7', "mpf(1)/7")
C('A11', '123456789×987654321', "mpf(123456789)*987654321")
C('A12', '2^64', "mpf(2)**64")
C('A13', '2^100', "mpf(2)**100")
C('A14', '3^200', "mpf(3)**200")
C('A15', '(−2)^3', "mpf(-8)")
C('A16', '2^−10', "mpf(2)**-10")
C('A17', '10^−20', "mpf(10)**-20")
C('A18', '8^(1/3)', "mpf(2)")
C('A19', '27^(2/3)', "mpf(9)")
C('A20', '16^0.25', "mpf(2)")
C('A21', '√(1E10)', "mpf(100000)")
C('A22', 'cbrt(−27)', "mpf(-3)")
C('A23', 'root(32, 5)', "mpf(2)")
C('A24', '5!', "mpf(120)")
C('A25', '20!', "factorial(20)")
C('A26', '25!', "factorial(25)")
C('A27', '30!', "factorial(30)")
C('A28', '100!', "factorial(100)")
C('A29', '1.5^2.5', "mpf('1.5')**mpf('2.5')")
C('A30', '0.000123×0.000456', "mpf('0.000123')*mpf('0.000456')")
C('A31', '1E15+1', "mpf(10)**15+1")
C('A32', '9007199254740993', "mpf(9007199254740993)")
C('A33', '1/998001', "mpf(1)/998001")
C('A34', '(1+1E−15)−1', "mpf(10)**-15")
C('A35', '4.35×100', "mpf(435)")
C('A36', '1.1^10', "mpf('1.1')**10")
C('A37', '√(1E−30)', "mpf(10)**-15")
C('A38', '12345678901234567890+1', "mpf(12345678901234567891)")
C('A39', '0.1^20', "mpf(10)**-20")
C('A40', '2^(1/12)', "mpf(2)**(mpf(1)/12)")
C('A41', '√3×√12', "mpf(6)")
C('A42', '√8', "2*sqrt(2)")
C('A43', '(2/3)^−3', "mpf(27)/8")
C('A44', '1/(1/3+1/6)', "mpf(2)")
C('A45', 'mod(3.7, 1.2)', "mpf('0.1')")
C('A46', 'abs(−3.5)', "mpf('3.5')")
C('A47', 'floor(−2.5)', "mpf(-3)")
C('A48', 'ceil(−2.5)', "mpf(-2)")
C('A49', 'trunc(−2.7)', "mpf(-2)")
C('A50', 'comb(50, 25)', "binomial(50, 25)")
C('A51', 'perm(10, 3)', "mpf(720)")
C('A52', 'gcd(462, 1071)', "mpf(21)")
C('A53', 'lcm(4, 6, 10)', "mpf(60)")
C('A54', 'fibonacci(80)', "fib(80)")
C('A55', '2^0.5×2^0.5', "mpf(2)")
C('A56', '(1+√5)/2', "(1+sqrt(5))/2")
C('A57', '1E−5/3', "mpf(10)**-5/3")
C('A58', '1/81', "mpf(1)/81")
C('A59', '999999999999999999/3', "mpf(333333333333333333)")
C('A60', '17/12+5/18', "mpf(17)/12+mpf(5)/18")
C('A61', '√(2)/2', "sqrt(2)/2")
C('A62', '(√5−1)×(√5+1)', "mpf(4)")
C('A63', '2^0.1', "mpf(2)**mpf('0.1')")
C('A64', '0.3−0.1−0.2', "mpf(0)")
C('A65', '1/3+1/3+1/3', "mpf(1)")

# ---------------------------------------------------------------- B: trigonometry in radians, degrees and gradians
C('B01', 'sin(1)', "sin(1)")
C('B02', 'cos(1)', "cos(1)")
C('B03', 'tan(1)', "tan(1)")
C('B04', 'sin(1E−10)', "sin(mpf(10)**-10)")
C('B05', 'sin(100)', "sin(100)")
C('B06', 'sin(1E6)', "sin(mpf(10)**6)")
C('B07', 'cos(1E10)', "cos(mpf(10)**10)")
C('B08', 'sin(π/7)', "sin(pi/7)")
C('B09', 'cos(π/3)', "mpf(1)/2")
C('B10', 'tan(π/4)', "mpf(1)")
C('B11', 'asin(0.5)', "pi/6")
C('B12', 'acos(−0.3)', "acos(mpf('-0.3'))")
C('B13', 'atan(1E6)', "atan(mpf(10)**6)")
C('B14', 'atan(1/3)', "atan(mpf(1)/3)")
C('B15', 'sinh(1)', "sinh(1)")
C('B16', 'cosh(2)', "cosh(2)")
C('B17', 'tanh(5)', "tanh(5)")
C('B18', 'asinh(1)', "asinh(1)")
C('B19', 'acosh(2)', "acosh(2)")
C('B20', 'atanh(0.5)', "atanh(mpf('0.5'))")
C('B21', 'sec(1)', "sec(1)")
C('B22', 'csc(1)', "csc(1)")
C('B23', 'cot(1)', "cot(1)")
C('B24', 'atan2(1, 2)', "atan2(1, 2)", note='atan2(y, x)')
C('B25', 'sin(2)^2+cos(2)^2', "mpf(1)")
C('B26', 'sin(355)', "sin(355)", note='355 is close to 113π: cancellation')
C('B27', 'tan(1.5707963)', "tan(mpf('1.5707963'))")
C('B28', 'cos(1E−8)', "cos(mpf(10)**-8)")
C('B29', 'sin(2^100)', "sin(mpf(2)**100)")
C('B30', 'tan(10^20)', "tan(mpf(10)**20)")
C('B31', 'sin(30)', "mpf(1)/2", angle='deg')
C('B32', 'sin(1)', "sin(pi/180)", angle='deg')
C('B33', 'cos(89.999)', "cos(mpf('89.999')*pi/180)", angle='deg')
C('B34', 'tan(45)', "mpf(1)", angle='deg')
C('B35', 'sin(37)', "sin(37*pi/180)", angle='deg')
C('B36', 'asin(0.5)', "mpf(30)", angle='deg')
C('B37', 'atan(1)', "mpf(45)", angle='deg')
C('B38', 'acos(−1)', "mpf(180)", angle='deg')
C('B39', 'sin(120)', "sqrt(3)/2", angle='deg')
C('B40', 'cos(1000000)', "cos(1000000*pi/180)", angle='deg')
C('B41', 'tan(89.9)', "tan(mpf('89.9')*pi/180)", angle='deg')
C('B42', 'atan(2)', "atan(2)*180/pi", angle='deg')
C('B43', 'sin(30°)', "mpf(1)/2")
C('B44', 'cos(60°)', "mpf(1)/2")
C('B45', 'sin(50)', "sqrt(2)/2", angle='gra')
C('B46', 'sin(1E−7)', "sin(mpf(10)**-7*pi/180)", angle='deg')

# ---------------------------------------------------------------- C: exponentials and logarithms
C('C01', 'e^1', "e")
C('C02', 'exp(10)', "exp(10)")
C('C03', 'exp(−50)', "exp(-50)")
C('C04', 'exp(100)', "exp(100)")
C('C05', 'exp(700)', "exp(700)")
C('C06', 'ln(2)', "ln(2)")
C('C07', 'ln(10)', "ln(10)")
C('C08', 'log10(2)', "log10(2)")
C('C09', 'log2(10)', "log(10, 2)")
C('C10', 'log(8, 2)', "mpf(3)")
C('C11', 'ln(1E−300)', "ln(mpf(10)**-300)")
C('C12', 'exp(ln(5))', "mpf(5)")
C('C13', '10^0.3', "mpf(10)**mpf('0.3')")
C('C14', 'e^π', "exp(pi)")
C('C15', 'π^e', "pi**e")
C('C16', '2^π', "mpf(2)**pi")
C('C17', 'ln(1+1E−15)', "ln(1+mpf(10)**-15)")
C('C18', 'log10(1E−5)', "mpf(-5)")
C('C19', 'exp(0.5)', "exp(mpf('0.5'))")
C('C20', 'ln(0.5)', "ln(mpf('0.5'))")
C('C21', 'log(1000, 10)', "mpf(3)")
C('C22', 'e^(−1/2)', "exp(-mpf(1)/2)")
C('C23', 'ln(ln(10))', "ln(ln(10))")
C('C24', 'exp(exp(1))', "exp(e)")
C('C25', 'log(2, 3)', "ln(2)/ln(3)")
C('C26', 'exp(1E−20)', "exp(mpf(10)**-20)")
C('C27', 'ln(123456789)', "ln(123456789)")
C('C28', 'exp(−700)', "exp(-700)")
C('C29', 'log10(2^100)', "100*log10(2)")
C('C30', 'ln(2)/ln(10)', "log10(2)")

# ---------------------------------------------------------------- D: special functions
C('D01', 'gamma(0.5)', "sqrt(pi)")
C('D02', 'gamma(1/3)', "gamma(mpf(1)/3)")
C('D03', 'gamma(5.5)', "gamma(mpf('5.5'))")
C('D04', 'gamma(−0.5)', "gamma(mpf('-0.5'))")
C('D05', 'gamma(100)', "factorial(99)")
C('D06', 'gamma(0.001)', "gamma(mpf('0.001'))")
C('D07', 'gamma(20.5)', "gamma(mpf('20.5'))")
C('D08', 'gamma(−1.5)', "gamma(mpf('-1.5'))")
C('D09', 'digamma(1)', "-euler")
C('D10', 'digamma(0.25)', "digamma(mpf('0.25'))")
C('D11', 'zeta(2)', "pi**2/6")
C('D12', 'zeta(3)', "zeta(3)")
C('D13', 'zeta(0.5)', "zeta(mpf('0.5'))")
C('D14', 'zeta(−1)', "-mpf(1)/12")
C('D15', 'zeta(1.5)', "zeta(mpf('1.5'))")
C('D16', 'zeta(10)', "zeta(10)")
C('D17', 'zeta(−2)', "mpf(0)")
C('D18', 'erf(1)', "erf(1)")
C('D19', 'erf(0.1)', "erf(mpf('0.1'))")
C('D20', 'erf(3)', "erf(3)")
C('D21', 'erfc(5)', "erfc(5)")
C('D22', 'erfinv(0.5)', "erfinv(mpf('0.5'))")
C('D23', 'erf(1E−5)', "erf(mpf(10)**-5)")
C('D24', 'erfc(10)', "erfc(10)")
C('D25', 'besselj(0, 1)', "besselj(0, 1)")
C('D26', 'besselj(1, 10)', "besselj(1, 10)")
C('D27', 'besselj(5, 2.5)', "besselj(5, mpf('2.5'))")
C('D28', 'besselj(0, 2.404825557695773)', "besselj(0, mpf('2.404825557695773'))", note='close to the first zero')
C('D29', 'bessely(0, 1)', "bessely(0, 1)")
C('D30', 'bessely(2, 5)', "bessely(2, 5)")
C('D31', 'besselj(0, 100)', "besselj(0, 100)")
C('D32', 'besselj(3, 0.01)', "besselj(3, mpf('0.01'))")
C('D33', 'airy(1)', "airyai(1)")
C('D34', 'airy(−5)', "airyai(-5)")
C('D35', 'polylog(2, 0.5)', "polylog(2, mpf('0.5'))")
C('D36', 'polylog(3, 0.5)', "polylog(3, mpf('0.5'))")
C('D37', 'Ei(1)', "ei(1)")
C('D38', 'Ei(−1)', "ei(-1)")
C('D39', 'li(10)', "li(10)")
C('D40', 'li(1E6)', "li(mpf(10)**6)")
C('D41', 'Si(1)', "si(1)")
C('D42', 'Si(10)', "si(10)")
C('D43', 'Ci(1)', "ci(1)")
C('D44', 'Ci(10)', "ci(10)")
C('D45', 'Shi(1)', "shi(1)")
C('D46', 'Chi(1)', "chi(1)")
C('D47', 'beta(2, 3)', "mpf(1)/12")
C('D48', 'beta(0.5, 0.5)', "pi")
C('D49', 'lambertw(1)', "lambertw(1).real")
C('D50', 'lambertw(−0.2)', "lambertw(mpf('-0.2')).real")
C('D51', 'lambertw(10)', "lambertw(10).real")
C('D52', 'gamma(1/4)', "gamma(mpf(1)/4)")
C('D53', 'erfinv(0.999)', "erfinv(mpf('0.999'))")
C('D54', 'digamma(10)', "digamma(10)")
C('D55', 'Si(100)', "si(100)")
C('D56', 'gamma(171.5)', "gamma(mpf('171.5'))")
C('D57', 'zeta(1.0001)', "zeta(mpf('1.0001'))")
C('D58', 'erf(0.5)+erfc(0.5)', "mpf(1)")
C('D59', 'besselj(10, 10)', "besselj(10, 10)")
C('D60', 'Ei(10)', "ei(10)")

# ---------------------------------------------------------------- E: constants
C('E01', 'π', "pi")
C('E02', 'e', "e")
C('E03', 'euler', "euler")
C('E04', 'catalan', "catalan")
C('E05', 'golden', "phi")
C('E06', 'π', "pi", prec=50)
C('E07', 'e', "e", prec=50)
C('E08', '√2', "sqrt(2)", prec=50)
C('E09', 'ln(2)', "ln(2)", prec=50)
C('E10', 'euler', "euler", prec=50)
C('E11', 'c to m/s', "mpf(299792458)", kind='unit', unit='m/s')
C('E12', 'planck to J*s', "mpf('6.62607015e-34')", kind='unit', unit='J·s')
C('E13', 'elementary_charge to C', "mpf('1.602176634e-19')", kind='unit', unit='C')
C('E14', 'avogadro to 1/mol', "mpf('6.02214076e23')", kind='unit', unit='mol^−1')
C('E15', 'boltzmann to J/K', "mpf('1.380649e-23')", kind='unit', unit='J/K')
C('E16', 'G to m^3/(kg*s^2)', "mpf('6.67430e-11')", kind='unit', unit='m³/(kg·s²)', fewer=True, note='CODATA 2022: 6.674 30(15)e−11')
C('E17', 'electron_mass to kg', "mpf('9.1093837139e-31')", kind='unit', unit='kg', fewer=True, note='CODATA 2022: 9.109 383 7139(28)e−31')
C('E18', 'proton_mass to kg', "mpf('1.67262192595e-27')", kind='unit', unit='kg', fewer=True, note='CODATA 2022: 1.672 621 925 95(52)e−27')
C('E19', 'fine_structure', "mpf('7.2973525643e-3')", fewer=True, note='CODATA 2022: 7.297 352 5643(11)e−3')
C('E20', 'standard_gravity to m/s^2', "mpf('9.80665')", kind='unit', unit='m/s²')
C('E21', 'catalan', "catalan", prec=50)
C('E22', 'golden', "phi", prec=50)

# ---------------------------------------------------------------- F: integrals and sums
C('F01', 'integrate(x^2, 0, 1)', "mpf(1)/3")
C('F02', 'integrate(sin(x), 0, π)', "mpf(2)")
C('F03', 'integrate(e^(−x^2), −infinity, infinity)', "sqrt(pi)")
C('F04', 'integrate(1/(1+x^2), 0, 1)', "pi/4")
C('F05', 'integrate(ln(x), 0, 1)', "mpf(-1)")
C('F06', 'integrate(√(1−x^2), 0, 1)', "pi/4")
C('F07', 'integrate(x^x, 0, 1)', "quad(lambda x: x**x, [0, 1])", note="Sophomore's dream")
C('F08', 'integrate(sin(x)/x, 0, 10)', "si(10)")
C('F09', 'integrate(cos(x^2), 0, 1)', "quad(lambda x: cos(x**2), [0, 1])")
C('F10', 'integrate(1/x, 1, e)', "mpf(1)")
C('F11', 'integrate(x^2×sin(x), 0, π)', "pi**2-4")
C('F12', 'integrate(e^(−x)×x^3, 0, infinity)', "mpf(6)")
C('F13', 'integrate(1/√x, 0, 1)', "mpf(2)")
C('F14', 'integrate(sin(x)^2, 0, 2π)', "pi")
C('F15', 'integrate(e^(x^2), 0, 1)', "quad(lambda x: exp(x**2), [0, 1])")
C('F16', 'sum(1/x^2, 1, 100, x)', "nsum(lambda k: 1/k**2, [1, 100])")
C('F17', 'sum(x, 1, 100, x)', "mpf(5050)")
C('F18', 'sum(1/x!, 0, 20, x)', "nsum(lambda k: 1/factorial(k), [0, 20])")
C('F19', 'product(x, 1, 10, x)', "mpf(3628800)")
C('F20', 'sum(1/2^x, 0, 50, x)', "2-mpf(2)**-50")
C('F21', 'sum(1/k^2, k, 1, 100)', "nsum(lambda k: 1/k**2, [1, 100])", app=False, note='the variable second: the app reorders it')
C('F22', 'sum(k, k, 1, 10)', "mpf(55)", app=False, note='the example of the manual')
C('F23', 'integrate(1/(x^4+1), 0, infinity)', "pi/(2*sqrt(2))")
C('F24', 'integrate(sin(x)×e^(−x), 0, infinity)', "mpf(1)/2")
C('F25', 'integrate(abs(x−1), 0, 3)', "mpf('2.5')")
C('F26', 'product(1+1/x^2, 1, 30, x)', "nprod(lambda k: 1+mpf(1)/k**2, [1, 30])")
C('F27', 'integrate(x×e^(−x^2), 0, 2)', "(1-exp(-4))/2")
C('F28', 'integrate(1/(1+x^3), 0, 1)', "quad(lambda x: 1/(1+x**3), [0, 1])")
C('F29', 'integrate(t^2, t, 0, 3)', "mpf(9)", app=False, note='the variable second: the app reorders it')

# ---------------------------------------------------------------- G: units
C('G01', '1 mile to km', "mpf('1.609344')", kind='unit', unit='km')
C('G02', '1 inch to mm', "mpf('25.4')", kind='unit', unit='mm')
C('G03', '100 °F to °C', "(mpf(100)-32)*5/9", kind='unit', unit='°C')
C('G04', '0 °C to °F', "mpf(32)", kind='unit', unit='°F')
C('G05', '1 lb to kg', "mpf('0.45359237')", kind='unit', unit='kg')
C('G06', '1 gallon to L', "mpf('3.785411784')", kind='unit', unit='L')
C('G07', '1 nmi to m', "mpf(1852)", kind='unit', unit='m')
C('G08', '1 ly to km', "mpf(299792458)*31557600/1000", kind='unit', unit='km')
C('G09', '1 au to km', "mpf('149597870.7')", kind='unit', unit='km')
C('G10', '1 eV to J', "mpf('1.602176634e-19')", kind='unit', unit='J')
C('G11', '1 cal to J', "mpf('4.184')", kind='unit', unit='J')
C('G12', '1 atm to Pa', "mpf(101325)", kind='unit', unit='Pa')
C('G13', '1 mmHg to Pa', "mpf('13.5951')*mpf('9.80665')", kind='unit', unit='Pa',
  note='conventional mmHg = 13.5951 g/cm³ × 9.80665 m/s² × 1 mm = 133.322 387 415 Pa (NIST SP 811); 1 Torr = 101325/760 Pa')
C('G14', '1 hp to W', "550*mpf('0.3048')*mpf('0.45359237')*mpf('9.80665')", kind='unit', unit='W',
  note='mechanical horsepower = 550 ft·lbf/s = 745.699 871 582 270 22 W (exact)')
C('G15', '60 mph to m/s', "mpf('26.8224')", kind='unit', unit='m/s')
C('G16', '1 tsubo to m^2', "mpf(400)/121", kind='unit', unit='m²', note='1 tsubo = (6 shaku)² = (20/11 m)²')
C('G17', '1 kWh to J', "mpf(3600000)", kind='unit', unit='J')
C('G18', '1 acre to m^2', "mpf('4046.8564224')", kind='unit', unit='m²')
C('G19', '1 ft^3 to L', "mpf('28.316846592')", kind='unit', unit='L')
C('G20', '1 knot to km/h', "mpf('1.852')", kind='unit', unit='km/h')
C('G21', '1 year to s', "mpf(31557600)", kind='unit', unit='s', note='a Julian year (365.25 d)')
C('G22', '1 parsec to ly', "(648000/pi*149597870700)/(299792458*mpf(31557600))", kind='unit', unit='ly')
C('G23', '1 psi to kPa', "mpf('0.45359237')*mpf('9.80665')/mpf('0.0254')**2/1000", kind='unit', unit='kPa')
C('G24', '1 bar to psi', "100000/(mpf('0.45359237')*mpf('9.80665')/mpf('0.0254')**2)", kind='unit', unit='psi')
C('G25', '25 °C to K', "mpf('298.15')", kind='unit', unit='K')
C('G26', '1° to rad', "pi/180", kind='unit', unit='rad')
C('G27', '1 d to s', "mpf(86400)", kind='unit', unit='s')
C('G28', '72 km/h to m/s', "mpf(20)", kind='unit', unit='m/s')
C('G29', '1 oz to g', "mpf('28.349523125')", kind='unit', unit='g')
C('G30', '1 kgf to N', "mpf('9.80665')", kind='unit', unit='N')
C('G31', '1 Wh to kJ', "mpf('3.6')", kind='unit', unit='kJ')
C('G32', '98.6 °F to K', "(mpf('98.6')-32)*5/9+mpf('273.15')", kind='unit', unit='K')
C('G33', '1 ft to m', "mpf('0.3048')", kind='unit', unit='m')
C('G34', '5 km to mi', "5/mpf('1.609344')", kind='unit', unit='mi', app=False,
  note='the app asks for one unit after "to" (mixed_units false); the engine alone gives 3 mi + 188 yd + 2.39… in')

# ---------------------------------------------------------------- H: very large and very small numbers
C('H01', '10^100', "mpf(10)**100")
C('H02', '1E300×1E10', "mpf(10)**310")
C('H03', '1E−300/1E10', "mpf(10)**-310")
C('H04', '2^10000', "mpf(2)**10000")
C('H05', '1000!', "factorial(1000)")
C('H06', 'exp(1000)', "exp(1000)")
C('H07', '1/10^200', "mpf(10)**-200")
C('H08', '2^127−1', "mpf(2)**127-1")
C('H09', '1+10^−15', "1+mpf(10)**-15")
C('H10', 'factorial(10000)', "factorial(10000)")
C('H11', '7^777 mod 1000', "mpf(pow(7, 777, 1000))")
C('H12', '2^(2^20)', "mpf(2)**(2**20)")
C('H13', '√(10^−100)', "mpf(10)**-50")
C('H14', '1E−20+1', "1+mpf(10)**-20")
C('H15', '10^20/3', "mpf(10)**20/3")
C('H16', '0.1^300', "mpf(10)**-300")
C('H17', '1.000000000000001^1000000', "mpf('1.000000000000001')**1000000")
C('H18', '(1+1/10^10)^(10^10)', "(1+mpf(10)**-10)**(10**10)", note='e, approached')
C('H19', '9^9^9', "mpf(9)**(9**9)")
C('H20', '1E−320×1E−320', "mpf(10)**-640")
C('H21', '123456789^5', "mpf(123456789)**5")
C('H22', '10^308×10', "mpf(10)**309")

# ---------------------------------------------------------------- I: 50 digits (QCalc's own algorithms below 100 digits)
for cid, ex, rf in [('I01', 'π', "pi"), ('I02', 'e', "e"), ('I03', '√2', "sqrt(2)"), ('I04', 'ln(2)', "ln(2)"),
                    ('I05', 'gamma(1/3)', "gamma(mpf(1)/3)"), ('I06', 'zeta(3)', "zeta(3)"), ('I07', 'erf(0.5)', "erf(mpf('0.5'))"),
                    ('I08', 'besselj(0, 2.4)', "besselj(0, mpf('2.4'))"), ('I09', 'sin(1)', "sin(1)"), ('I10', 'atan(1/5)', "atan(mpf(1)/5)"),
                    ('I11', 'exp(1/3)', "exp(mpf(1)/3)"), ('I12', '1/7', "mpf(1)/7"), ('I13', 'lambertw(1)', "lambertw(1).real"),
                    ('I14', 'Si(1)', "si(1)"), ('I15', 'polylog(2, 0.5)', "polylog(2, mpf('0.5'))"), ('I16', 'cos(10^10)', "cos(mpf(10)**10)"),
                    ('I17', 'integrate(e^(−x^2), 0, 1)', "sqrt(pi)/2*erf(1)"), ('I18', 'digamma(0.25)', "digamma(mpf('0.25'))"),
                    ('I19', 'erfinv(0.3)', "erfinv(mpf('0.3'))"), ('I20', 'airy(0.5)', "airyai(mpf('0.5'))"), ('I21', 'Ei(2)', "ei(2)"),
                    ('I22', 'bessely(1, 3)', "bessely(1, 3)"), ('I23', 'zeta(0.5)', "zeta(mpf('0.5'))"), ('I24', 'gamma(5.5)', "gamma(mpf('5.5'))"),
                    ('I25', 'tan(1.5)', "tan(mpf('1.5'))"), ('I26', '2^(1/3)', "cbrt(2)"), ('I27', 'asinh(10)', "asinh(10)"),
                    ('I28', 'Ci(3)', "ci(3)"), ('I29', 'erfc(2)', "erfc(2)"), ('I30', 'li(100)', "li(100)")]:
    C(cid, ex, rf, prec=50)

# ---------------------------------------------------------------- J: 120 digits (special functions of real numbers with Arb from 100 digits)
for cid, ex, rf in [('J01', 'gamma(1/3)', "gamma(mpf(1)/3)"), ('J02', 'zeta(3)', "zeta(3)"), ('J03', 'erf(1)', "erf(1)"),
                    ('J04', 'besselj(1, 5)', "besselj(1, 5)"), ('J05', 'polylog(2, 0.5)', "polylog(2, mpf('0.5'))"), ('J06', 'Ei(2)', "ei(2)"),
                    ('J07', 'Si(3)', "si(3)"), ('J08', 'Ci(3)', "ci(3)"), ('J09', 'digamma(0.25)', "digamma(mpf('0.25'))"),
                    ('J10', 'airy(0.5)', "airyai(mpf('0.5'))"), ('J11', 'erfinv(0.3)', "erfinv(mpf('0.3'))"), ('J12', 'li(100)', "li(100)"),
                    ('J13', 'Shi(2)', "shi(2)"), ('J14', 'Chi(2)', "chi(2)"), ('J15', 'erfc(2)', "erfc(2)"), ('J16', 'bessely(1, 3)', "bessely(1, 3)"),
                    ('J17', 'zeta(0.5)', "zeta(mpf('0.5'))"), ('J18', 'gamma(5.5)', "gamma(mpf('5.5'))"), ('J19', 'π', "pi"),
                    ('J20', 'exp(1)', "e"), ('J21', 'lambertw(1)', "lambertw(1).real"), ('J22', 'sin(1)', "sin(1)"),
                    ('J23', 'gamma(0.001)', "gamma(mpf('0.001'))"), ('J24', 'zeta(1.5)', "zeta(mpf('1.5'))"), ('J25', 'besselj(5, 2.5)', "besselj(5, mpf('2.5'))")]:
    C(cid, ex, rf, prec=120)
C('J26', 'π', "pi", prec=1000)
C('J27', 'zeta(3)', "zeta(3)", prec=300)
C('J28', 'gamma(1/3)', "gamma(mpf(1)/3)", prec=300)
C('J29', 'erf(1/3)', "erf(mpf(1)/3)", prec=200)
C('J30', 'e', "e", prec=1000)

# ---------------------------------------------------------------- L: rules (the answer depends on how the expression is read)
C('L01', '-2^2', "mpf(-4)", parsed='−(2²)', rule='the minus sign is applied after the power: −(2²)')
C('L02', '2^3^2', "mpf(512)", parsed='2^(3^2)', rule='powers from the right: 2^(3^2)')
C('L03', '6÷2(1+2)', "mpf(1)", parsed='6 / (2 × (1 + 2))', rule='a multiplication without a sign before a parenthesis is done before the division (QCalc warns that it is ambiguous)')
C('L04', '6/2×(1+2)', "mpf(9)", parsed='(6 / 2) × (1 + 2)', rule='with the sign ×, from the left')
C('L05', '1/2π', "1/(2*pi)", parsed='1 / (2 × pi)', rule='2π without a space is one factor')
C('L06', '1/2 π', "pi/2", parsed='(1 / 2) × pi', rule='with a space, (1/2) × π')
C('L07', '50+10%', "mpf(55)", rule='A + B% = A × (1 + B/100)')
C('L08', '100−25%', "mpf(75)", rule='A − B% = A × (1 − B/100)')
C('L09', '200×15%', "mpf(30)", rule='B% = B/100')
C('L10', '10%', "mpf('0.1')", rule='B% = B/100')
C('L11', 'log(100)', "ln(100)", parsed='log(100, e)', rule='log with one argument is the natural logarithm (QCalc warns: use ln or log10)')
C('L12', '−7 mod 3', "mpf(2)", parsed='mod(−7, 3)', rule='mod has the sign of the divisor')
C('L13', 'rem(−7, 3)', "mpf(-1)", rule='rem has the sign of the dividend')
C('L14', 'round(2.5)', "mpf(3)", rule='round half away from zero')
C('L15', 'round(−2.5)', "mpf(-3)", rule='round half away from zero')
C('L16', '(−8)^(1/3)', "mpc(1, sqrt(3))", rule='a fractional power of a negative number is the principal value')
C('L17', 'cbrt(−8)', "mpf(-2)", rule='cbrt is the real cube root')
C('L18', '0.5!', "gamma(mpf('1.5'))", app=False, rule='the factorial of a decimal is Γ(x + 1) (the app; the engine leaves factorial(0.5))')
C('L19', '√(−1)', "mpc(0, 1)", rule='complex numbers are on')
C('L20', '0^0', None, kind='none', rule='0^0 is left as it is (libqalculate)')
C('L21', '1/0', None, kind='none', rule='division by zero')
C('L22', '0/0', None, kind='none', rule='division by zero')
C('L23', 'tan(π/2)', None, kind='none', rule='a pole of tan')
C('L24', 'sin(30)', "sin(30)", rule='radians are the default angle')
C('L25', '2^−1', "mpf('0.5')")
C('L26', '−3^(1/2)', "-sqrt(3)", rule='the minus sign is applied after the power')
C('L27', '30% of 200', "mpf(60)", app=False, rule='"A% of B" = A/100 × B (the app)')
C('L28', '1/inf', "mpf(0)", app=False, rule='inf is ∞ (the app; for the engine "inf" is the inch)')
C('L29', '2E3', "mpf(2000)", rule='E is the exponent of 10')
C('L30', '2e3', "mpf(2000)", parsed='2 × 10³', rule='e between digits is the exponent of 10, not Euler’s number')
C('L31', '3!^2', "mpf(36)", rule='! before ^')
C('L32', '2^3!', "mpf(64)", rule='! before ^: 2^(3!)')
C('L33', '−2^−2', "-mpf(1)/4")
C('L34', '8/2/2', "mpf(2)", rule='division from the left')

# ---------------------------------------------------------------- M: complex numbers
C('M01', '√(−4)', "mpc(0, 2)")
C('M02', 'e^(i×π)', "mpf(-1)")
C('M03', '(1+2i)×(3−i)', "mpc(5, 5)")
C('M04', 'ln(−1)', "mpc(0, pi)")
C('M05', 'i^i', "exp(-pi/2)")
C('M06', '√i', "sqrt(mpc(0, 1))")
C('M07', 'asin(2)', "asin(mpc(2, 0))", note='on the branch cut: the sign of the imaginary part is a convention')
C('M08', '(1+i)^10', "mpc(0, 32)")
C('M09', 'abs(3+4i)', "mpf(5)")
C('M10', 'arg(−1)', "pi")
C('M11', 'exp(i)', "exp(mpc(0, 1))")
C('M12', '(2+3i)/(4−5i)', "mpc(2, 3)/mpc(4, -5)")
C('M13', 'ln(i)', "mpc(0, pi/2)")
C('M14', 'acosh(0.5)', "acosh(mpc('0.5', 0))", note='on the branch cut')
C('M15', 'sin(1+i)', "sin(mpc(1, 1))")
C('M16', 'gamma(1+i)', "gamma(mpc(1, 1))")
C('M17', '(−1)^0.5', "mpc(0, 1)")
C('M18', 'sqrt(−2)×sqrt(−3)', "-sqrt(6)", note='√a √b is not √(ab) for negative numbers')


# ---------------------------------------------------------------- R: random expressions (seeded)
# Each expression is built together with its mpmath form, and kept only when every part has a real value of a reasonable
# size (no domain errors, no overflow). The seed is in the report.
def random_cases(seed, n15=200, n50=50, ndeg=30):
    rnd = random.Random(seed)
    mp = mpmath.mp

    def num():
        k = rnd.random()
        if k < 0.45:
            v = rnd.randint(1, 99)
            return str(v), f"mpf({v})"
        if k < 0.8:
            a, b = rnd.randint(0, 99), rnd.randint(1, 99)
            s = f"{a}.{b:02d}"
            return s, f"mpf('{s}')"
        a, b = rnd.randint(1, 30), rnd.randint(2, 30)
        return f"({a}/{b})", f"(mpf({a})/{b})"

    FUN = [  # name in QCalc, name in mpmath, a test of the argument's value
        ('√', 'sqrt', lambda v: v > 0), ('exp', 'exp', lambda v: abs(v) < 20), ('ln', 'ln', lambda v: v > 0),
        ('sin', 'sin', lambda v: abs(v) < 1e4), ('cos', 'cos', lambda v: abs(v) < 1e4), ('atan', 'atan', lambda v: True),
        ('sinh', 'sinh', lambda v: abs(v) < 20), ('tanh', 'tanh', lambda v: True), ('gamma', 'gamma', lambda v: 0.05 < v < 30),
        ('erf', 'erf', lambda v: True), ('abs', 'fabs', lambda v: True), ('cbrt', 'rcbrt', lambda v: True),
        ('log10', 'log10', lambda v: v > 0), ('cosh', 'cosh', lambda v: abs(v) < 20), ('asinh', 'asinh', lambda v: True)]

    def val(m):
        mp.dps = 40
        return eval(m, NS)

    def expr(depth, notrig=False):
        if depth <= 0 or rnd.random() < 0.25:
            return num()
        k = rnd.random()
        if k < 0.55:
            a, am = expr(depth - 1, notrig)
            b, bm = expr(depth - 1, notrig)
            op = rnd.choice(['+', '−', '×', '/'])
            pm = {'+': '+', '−': '-', '×': '*', '/': '/'}[op]
            return f"({a}{op}{b})", f"({am}{pm}{bm})"
        if k < 0.7:
            a, am = expr(depth - 1, notrig)
            p = rnd.choice(['2', '3', '0.5', '(1/3)', '1.5', '−1'])
            try:
                if p in ('0.5', '(1/3)', '1.5') and not val(am) > 0:  # (a fractional power of a negative number is complex)
                    p = rnd.choice(['2', '3'])
            except Exception:
                return num()
            pm = {'2': '2', '3': '3', '0.5': "mpf('0.5')", '(1/3)': '(mpf(1)/3)', '1.5': "mpf('1.5')", '−1': '-1'}[p]
            return f"({a})^{p}", f"(({am})**{pm})"
        f, fm, ok = rnd.choice([x for x in FUN if not (notrig and x[0] in ('sin', 'cos', 'atan'))])
        a, am = expr(depth - 1, notrig)
        try:
            v = val(am)
        except Exception:
            return num()
        if not isinstance(v, mpmath.mpf) or not ok(v):
            return num()
        return (f"√({a})" if f == '√' else f"{f}({a})"), f"{fm}({am})"

    def good(m):
        try:
            v = val(m)
        except Exception:
            return False
        return isinstance(v, mpmath.mpf) and v != 0 and mpmath.mpf(10)**-30 < abs(v) < mpmath.mpf(10)**30

    out = []
    for group, n, prec, angle in [('R', n15, 15, 'rad'), ('S', n50, 50, 'rad'), ('T', ndeg, 15, 'deg')]:
        k = 0
        while k < n:
            if angle == 'deg':
                a, am = expr(2, True)  # (in degrees, QCalc reads a function of an angle inside in degrees too: none inside)
                f = rnd.choice(['sin', 'cos', 'tan'])
                e, m = f"{f}({a})", f"{f}(({am})*pi/180)"
            else:
                e, m = expr(rnd.randint(2, 4))
            if len(e) > 160 or re.fullmatch(r'\(?\d+(?:\.\d+)?(?:/\d+)?\)?', e) or not good(m):  # (not a lone number)
                continue
            k += 1
            out.append(dict(id=f"{group}{k:03d}", expr=e, ref=m, kind='num', prec=prec, angle=angle, unit=None, parsed=None, rule=None,
                            fewer=False, app=True, note=None, group=group))
    return out
