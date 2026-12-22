// QCalc core: the names of the functions of one number that are read without brackets (ln x, sin² x), in one place (2.2.1, refactor/function-names-221,
// D-126). The readers make their lists from it: symbols.ts and forms.ts (what goes to the engine), app/assets/mathview.js (the drawing), the page.
// Until then each had its own copy, and a name added to one was missing in another (exp2 and exp10: exp10(2e-2) was read as exp(10(2e-2))).
// tests/refactor/function-names-221.cjs fails when a list is written by hand again, or when a reader that keeps its own table (app/assets/it.js FX_FN,
// mltex.js) has a name that is not here.

/** The functions of an angle; with h the hyperbolic ones; sin⁻¹ is the inverse of each. */
export const CIRCULAR: readonly string[] = Object.freeze(['sin', 'cos', 'tan', 'sec', 'csc', 'cot']);
const hyper = (l: readonly string[]): string[] => l.map((f) => f + 'h');
/** Those whose power before the argument the engine reads as a textbook does (sin² x is (sin x)²), and whose ⁻¹ is the inverse. */
export const POWERED_NAMES: readonly string[] = Object.freeze(CIRCULAR.concat(hyper(CIRCULAR)));
const INVERSE_NAMES = ['a', 'arc'].flatMap((p) => CIRCULAR.map((f) => p + f)).concat(['a', 'ar', 'arc'].flatMap((p) => hyper(CIRCULAR).map((f) => p + f)));
const PLAIN = ['ln', 'log', 'log2', 'log10', 'exp', 'exp2', 'exp10', 'sqrt', 'cbrt', 'abs', 'floor', 'ceil', 'round'];
/** All of them, the longest first (so that a pattern made of them takes log10, not log). */
export const BARE_NAMES: readonly string[] = Object.freeze(POWERED_NAMES.concat(INVERSE_NAMES, PLAIN).sort((a, b) => b.length - a.length));

/** What may stand right before a name of a function (a lookbehind): no letter, as of a longer name, but x, e, i, π and pi, which the engine takes as
 *  factors: xln(5) is x · ln(5) (and z before cos: zcos). Until 2.2.1 (BG-1) such a name was not seen: xln²(5) was x · ln(2 · 5). */
export const CALL_START = '(?<=(?:^|[^\\p{L}_\\\\])(?:(?:[xeiπ]|pi){1,8}|z(?=cos))?)';

/** A pattern (its source, no groups) that matches any of the names. */
export const oneOf = (names: readonly string[]): string => names.join('|');
const BARE_SET: ReadonlySet<string> = new Set(BARE_NAMES), POWERED_SET: ReadonlySet<string> = new Set(POWERED_NAMES);
/** Is it the name of a function read without brackets? */
export const isBare = (name: string): boolean => BARE_SET.has(name);
/** … whose power and inverse are written before the argument (sin², sin⁻¹)? */
export const isPowered = (name: string): boolean => POWERED_SET.has(name);

/** The other functions of the engine (libqalculate 5.13.2, data/functions.xml), with a name of two letters or more that is not a unit's or a constant's too (min² is
 *  minute²): read with brackets only, and with a power before them (gamma²(5) is gamma(5)²; the engine read gamma(2 · 5)). Kept to the data by
 *  tests/refactor/function-names-221.cjs. */
export const OTHER_NAMES: readonly string[] = Object.freeze(('Chi Ei FV GCD GCF HCF Li Shi Si accrint accrintm add addDays addMonths addTime addYears adj airy allroots arctan2 area arg atan2 average awg awgd base '
  + 'bcd bernoulli besselj bessely beta betadist betainc betaincinv bijective bin binomdist binomial bitcmp bitget bitrot bitset bmi cauchydist char '
  + 'characters chisqdist chisqdistinv circle circshift circumference cis clip code coeff cofactor colon column columns comb combine command compound '
  + 'concatenate cone cone_sa conj continuous cor correl coshint cosint count coupnum cov covar cross csum cube cube_sa cubicfit cylinder cylinder_sa date '
  + 'datetime daysInMonth dec decile deftorad denominator derangements derivative det diff digamma digitGet digitSet digitSum digitalRoot dimension disc '
  + 'div divide divisors dof dollarde dollarfr dot drillbit dsolve effect elasticity element elements entrywise erf erfc erfi erfinv error errorPart even '
  + 'expint expinv expondist export extremum factor factorial factorial2 fdist fdistinv fibonacci find flip float floatBits floatError floatParts '
  + 'floatValue for foreach frac fresnelc fresnels function fv g_duration gamma gammadist gammainc gcd gcf genvector geodistance geomean gpsdistance '
  + 'hadamard harmmean hcf heaviside hex horzcat hyperfactorial hypot identity if igamma im int integerDigits integral integrate intersect interval intrate '
  + 'inv inverse ipmt iqr isInteger isMember isNumber isRational isReal isSubset ispmt isprime kron kronecker kronecker_delta lambertw latex lcm lcoeff '
  + 'ldegree len level_coupon lg limit limits linearfit linearfunction load log_10 log_2 logint logistic logit lowerEndpoint lunarphase lxor magnitude '
  + 'matrix matrix2vector max mean meandev median mergevectors message midpoint mod mode montecarlo multifactorial multilimit multiples multiply multisolve '
  + 'neg newtonsolve nextlunarphase nextprime nominal norm normdist normdistinv nounit nper nthprime number numberDigit numerator oct odd parallel '
  + 'parallelogram parallelogram_perimeter pareto part pcontent pearson percentile perm permanent plot pmt poisson polylog poolvar popCount pow power '
  + 'power_mod powertower powmod ppmt prevprime pricedisc pricemat primePi prime_pi primes primpart probit process processm product productlog pttest punit '
  + 'pv pyramid qError qFormat quadraticfit quartile radtodef raid raise ramlatency ramp rand randbetween randexp randnorm randpoisson randrayleigh '
  + 'randuniform range rank rate rayleigh rayleightail rdivide re received rect rect_perimeter rectangular rectprism rectprism_sa register replace '
  + 'replacePart representsInteger representsNumber representsRational representsReal reshape rk rms roman romberg root row rows rref save secantsolve '
  + 'select setbits setdiff setxor sgn shift sigmoid sinc sinhint sinint slice sln solve solve2 sort spearman sphere sphere_sa sq sqpyramid '
  + 'sqpyramid_height sqpyramid_sa sqrtpi square square_perimeter stack stamptodate stderr stdev stdevp strcat string strip_units subtract sum '
  + 'superfactorial syd tbilleq tbillprice tbillyield tcoeff tdist tdistinv tetrahedron tetrahedron_height tetrahedron_sa time times timestamp timevalue '
  + 'title total totient transpose trapezoid triangle triangle_perimeter triangleprism triangular trimmean triple triple_product trunc ttest uncertainty '
  + 'union unique unix2date upperEndpoint valuePart var variations varp vector vertcat warning wblinv weekday weibulldist weighmean while winsormean xor '
  + 'yearday yearfrac ymd zero_coupon zeta').trim().split(/\s+/));
/** Those that are the name of a unit or a variable too (min: the minute), so not in the lists above, and the four that the engine has in its own code: a function right before brackets. */
export const CALL_NAMES: readonly string[] = Object.freeze(['Ci', 'day', 'days', 'degree', 'dirac', 'lb', 'li', 'min', 'month', 'phi', 'psi', 'rem', 'week', 'year', 'atom', 'planet', 'taylor', 'trace']);
/** Those that give a whole number for whole numbers: the factorial of such a value is left to the engine, which has all its digits. */
const WHOLE_NAMES = new Set('floor ceil round abs max min gcd gcf hcf GCD GCF HCF lcm comb perm binomial variations factorial factorial2 multifactorial mod rem div add subtract multiply times total sq square pow power raise int trunc sgn count totient fibonacci digitSum digitalRoot primePi prime_pi nthprime nextprime prevprime popCount xor'.split(' '));
export const isWhole = (n: string): boolean => WHOLE_NAMES.has(n);
/** Those of them that take one number and may take more (a branch, a base …): without brackets the engine takes what follows up to the next value, as after
 *  log (sgn 1.3 + 0.9 was sgn(1.3 +) · 0.9): found by asking the engine, tests/refactor/function-names-221.cjs. Not those of a text, a list or an
 *  expression (hex 1F, sort, integrate x). */
export const REST_NAMES: readonly string[] = Object.freeze(['sgn', 'zeta', 'lambertw', 'productlog', 'norm', 'normdist', 'normdistinv', 'punit', 'bernoulli', 'bitcmp', 'digitSum', 'digitalRoot']);
const OTHER_SET: ReadonlySet<string> = new Set(OTHER_NAMES);
/** Is it the name of another function of the engine, whose brackets are needed (gamma, max)? */
export const isOther = (name: string): boolean => OTHER_SET.has(name);
/** Names that stand between two values (x mod y): what follows is no argument of theirs. */
export const INFIX_NAMES: readonly string[] = Object.freeze(['mod', 'rem', 'div', 'and', 'or', 'xor', 'nand', 'nor', 'not', 'dot', 'cross', 'hadamard', 'to', 'where']);

/** The letters of a name that a number runs into, ln of ln2 (ln2|x| is ln(2|x|)); '' when it is no such name, or one of its own (log2). */
export function beforeNumber(name: string): string {
  const m = isBare(name) ? null : /^(\p{L}+)\d+$/u.exec(name);
  return m ? m[1] : '';
}
