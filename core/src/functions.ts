// QCalc core: the names of the functions of one number that are read without brackets (ln x, sin² x), in one place (2.2.1, refactor/function-names-221,
// D-126). The readers make their lists from it: symbols.ts and forms.ts (what goes to the engine), app/assets/mathview.js (the drawing), the page.
// Until then each had its own copy, and a name added to one was missing in another (exp2 and exp10: exp10(2e-2) was read as exp(10(2e-2))).
// tests/refactor/function-names-221.cjs fails when a list is written by hand again, or when a reader that keeps its own table (app/assets/it.js FX_FN,
// mltex.js) has a name that is not here.

import { scan } from './lex.ts';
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
/** (2.3.1, D-186) The same functions as they are written elsewhere: sen, tg and cotg of the schools of Spain, Latin America, Brazil and Italy, ctg, cotan, cosec; senh, arcsen, asen, arctgh, argsinh; sh, ch, th and cth of France, Italy, Russia (U-03).
 *  sen(30) was s · e · n · 30, tg(45) 45 t·g, arccosec(2) arccos(ec(2)). A name of the user's comes first (tg = 5).
 *  tg after ctg: arctgh is arc + tg + h, artanh, not ar + ctg + h, and the last of the two stays (NG-382: arctgh(0.5) was arcoth(0.5), a complex number). */
export const SPELT: ReadonlyMap<string, string> = Object.freeze(new Map(Object.entries({ sen: 'sin', ctg: 'cot', tg: 'tan', cotg: 'cot', cotan: 'cot', cosec: 'csc' })
  .flatMap(([w, f]) => [[w, f], [w + 'h', f + 'h'], ['arc' + w, 'arc' + f], ['a' + w, 'a' + f], ['a' + w + 'h', 'a' + f + 'h']].concat(['ar', 'arc', 'arg'].map((p) => [p + w + 'h', 'ar' + f + 'h'])))
  .concat(CIRCULAR.map((f) => ['arg' + f + 'h', 'ar' + f + 'h']), [['ctan', 'cot'], ['sh', 'sinh'], ['ch', 'cosh'], ['th', 'tanh'], ['cth', 'coth'], ['sine', 'sin'], ['cosine', 'cos'], ['tangent', 'tan'], ['cotangent', 'cot'], ['secant', 'sec'], ['cosecant', 'csc'], ['arcsine', 'arcsin'], ['arccosine', 'arccos'], ['arctangent', 'arctan']]) as [string, string][]));
/** (Item 12) The functions of the lower school by the names of other languages, before their bracket only: mcd, mdc, pgcd, ggT, FPB and mcm, mmc, ppcm, kgV, KPK (Spain, Latin America, Brazil, Italy, France,
 *  Germany, Indonesia), raíz, racine, radice, Wurzel, akar, máx, mín. mcm with one value stays the unit; 5 mcm too. */
const SCHOOL: ReadonlyMap<string, string> = new Map(Object.entries({ gcd: 'mcd mdc pgcd ggt fpb', lcm: 'mcm mmc ppcm kgv kpk', sqrt: 'raíz raiz racine radice wurzel akar', max: 'máx', min: 'mín' }).flatMap(([f, w]) => w.split(' ').map((x) => [x, f] as [string, string])));
/** The function that word is, when what comes after it (after) is its bracket; '' when it is none. */
export function schoolName(word: string, after: string): string {
  const f = word.length < 3 ? undefined : SCHOOL.get(word.normalize('NFC').toLowerCase());
  return f && /^ ?\(/.test(after) && (f === 'sqrt') !== /^ ?\([^()]*(?:\([^()]*\)[^()]*)*[,;]/.test(after) ? f : ''; // (a root of one value, the others of two or more)
}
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
/** Those whose arguments are texts, taken as they are typed: len(2x) is 2, characters(1+2i) has four. */
export const TEXT_NAMES: readonly string[] = Object.freeze(['len', 'characters', 'code', 'concatenate', 'strcat']);
/** Those whose value is a text: code(char(87)) is of the text W, not of what is typed (NG-143). */
export const TEXT_GIVING: readonly string[] = Object.freeze(['char', 'characters', 'string', 'roman', 'bcd', 'bijective', 'concatenate', 'strcat']);
/** Those that read a value out of a text, in their own way: hex(20%) is 0x20 / 100, not 0x20 / 0x100. (As typed too, where no letter in it can be a name.) */
export const NUMBER_TEXTS: readonly string[] = Object.freeze(['hex', 'oct', 'bin', 'dec', 'base', 'bijective', 'bcd', 'float', 'latex', 'awg', 'awgd', 'raid']);
/** Those that read digits of a base, hex(1F), with the spaces of their groups too, bin(1010 1100). */
export const DIGIT_NAMES: Readonly<Record<string, RegExp>> = Object.freeze({ hex: /^[\dA-Fa-f]+$/, base: /^[\dA-Za-z]+$/, bin: /^[01]+$/, oct: /^[0-7]+$/ });
const TEXT_CALL = new RegExp('(?<![\\p{L}\\p{N}_])(?:' + TEXT_NAMES.concat(Object.keys(DIGIT_NAMES)).join('|') + ')(?:[⁰¹²³⁴-⁹]+|\\^\\d+)? *\\([^()]*\\)', 'gu');
/** t with a sign in the place of each call of a function of texts, or of the digits of a base. */
export const outsideTextCalls = (t: string, sign: string): string => t.replace(TEXT_CALL, sign);
/** Those that look an object up by its name, which may be written without brackets: atom Fe, planet Mars. */
export const OBJECT_NAMES: readonly string[] = Object.freeze(['atom', 'planet']);
/** Those of them that take one number and may take more (a branch, a base …): without brackets the engine takes what follows up to the next value, as after
 *  log (sgn 1.3 + 0.9 was sgn(1.3 +) · 0.9): found by asking the engine, tests/refactor/function-names-221.cjs. Not those of a text, a list or an
 *  expression (hex 1F, sort, integrate x). */
export const REST_NAMES: readonly string[] = Object.freeze(['sgn', 'zeta', 'lambertw', 'productlog', 'norm', 'normdist', 'normdistinv', 'punit', 'bernoulli', 'bitcmp', 'digitSum', 'digitalRoot']);
const OTHER_SET: ReadonlySet<string> = new Set(OTHER_NAMES);
/** Is it the name of another function of the engine, whose brackets are needed (gamma, max)? */
export const isOther = (name: string): boolean => OTHER_SET.has(name);
/** Names that stand between two values (x mod y): what follows is no argument of theirs. */
export const INFIX_NAMES: readonly string[] = Object.freeze(['mod', 'rem', 'div', 'and', 'or', 'xor', 'nand', 'nor', 'not', 'dot', 'cross', 'hadamard', 'to', 'where']);

/**
 * (2.2.1, NG-235) The functions that take the values after a comma when they stand without brackets, gcd 12, 18, as the engine of 2.2.0 had them (asked of it one by one,
 * tests/reading/bare-args.cjs keeps this to its answers), by how many they take (0: any number) and by what their first value is:
 *   all  their values are one list: max 3, 5
 *   one  one value is enough: log 8, 2 (log (8), 2 is a row: the call is closed)
 *   two  two or more are needed: gcd 12, 18, and gcd (4 + 4), 12
 * The others take one value, and a comma ends them: sin 1, 2 is a row.
 */
const TAKING: Readonly<Record<string, string>> = Object.freeze({
  'all 0': 'horzcat vector vertcat add average dimension geomean harmmean magnitude max min mean meandev median mode number range rms stderr stdev stdevp subtract total unique var varp',
  'one 0': 'combine concatenate cubicfit function hadamard linearfit mergevectors multiply quadraticfit strcat string times',
  'one 2': 'atom bernoulli bijective dec digitSum digitalRoot errorPart extremum flip iqr kronecker kronecker_delta lambertw latex lcoeff ldegree log '
    + 'nextlunarphase norm oct pcontent planet primpart productlog punit rand randexp randpoisson randrayleigh rank roman sgn solve sort tcoeff weekday zeta',
  'one 3': 'bcd bin bitcmp clip code dsolve hex integerDigits normdistinv randnorm round',
  'one 4': 'date derivative diff float floatBits floatError floatParts floatValue normdist taylor',
  'one 5': 'integral integrate',
  'one 6': 'datetime',
  'two 0': 'GCD GCF HCF cor correl cov covar cross csum dot entrywise gcd gcf hcf lcm matrix multilimit multisolve parallel pearson poolvar pttest spearman stack '
    + 'triple triple_product ttest weighmean',
  'two 2': 'Li addDays addMonths addTime addYears allroots arctan2 atan2 besselj bessely beta binomial bmi chisqdistinv column comb cone cone_sa count cylinder '
    + 'cylinder_sa div divide dollarde dollarfr effect expinv gammainc hypot igamma kron lxor mod multifactorial nominal parallelogram '
    + 'parallelogram_perimeter perm polylog pow power powertower raise rdivide rect rect_perimeter root row tdistinv triangle trimmean variations winsormean '
    + 'xor',
  'two 3': 'betainc betaincinv bitget chisqdist circshift coeff cofactor colon continuous decile digitGet elasticity element expondist fdistinv g_duration '
    + 'intersect interval isMember limits multiples numberDigit percentile poisson power_mod powmod pyramid qError quartile randbetween randuniform rayleigh '
    + 'rayleightail rectprism rectprism_sa reshape setdiff setxor shift slice sln tbilleq tbillprice tbillyield tdist trapezoid triangle_perimeter '
    + 'triangleprism uncertainty union wblinv ymd zero_coupon',
  'two 4': 'base betadist binomdist bitrot cauchydist compound coupnum digitSet dof fdist gammadist gpsdistance if isSubset ispmt limit linearfunction logistic '
    + 'pareto product qFormat raid ramlatency replace select solve2 sum syd weibulldist while yearfrac',
  'two 5': 'FV accrintm area bitset disc find foreach fv intrate level_coupon montecarlo newtonsolve nper part pmt pricedisc process pv received',
  'two 6': 'genvector ipmt ppmt pricemat processm rate replacePart romberg secantsolve setbits',
  'two 7': 'accrint for'
});
export type Taking = { readonly most: number; readonly kind: 'all' | 'one' | 'two' };
const TAKES: ReadonlyMap<string, Taking> = new Map(Object.entries(TAKING).flatMap(([k, l]) => { const [kind, n] = k.split(' '); return l.split(' ').map((f): [string, Taking] => [f, Object.freeze({ most: Number(n) || Infinity, kind: kind as Taking['kind'] })]); })); // num-ok: count
export const takingOf = (name: string): Taking | undefined => TAKES.get(name);
const OF_EXPRESSION: ReadonlySet<string> = new Set('sum product integrate integral romberg montecarlo diff derivative limit solve solve2 dsolve extremum newtonsolve secantsolve taylor if for foreach while'.split(' '));
/** Those whose first value is an expression, whatever signs and spaces are in it, not a number: sum x^2 + 1, 1, 5; limit sin(x)/x, 0; if 1 < 2, 3, 4. */
export const isOfExpression = (name: string): boolean => OF_EXPRESSION.has(name);

const CALLED: ReadonlySet<string> = new Set(CALL_NAMES);
/** The quantities of a formula of one's own (C = 2πr), with their places: every name but π, pi, e and the functions; π in a name is the number (2πr: r, NG-352), a function before a Greek
 * letter or a number is that function (sinθ₁: θ₁, sin2θ: θ), and m before brackets is a quantity times them, as in the field; \μ is μ. Asked for and put in by this one reading. */
export function quantities(t: string): { readonly name: string; readonly a: number; readonly b: number }[] {
  const out: { name: string; a: number; b: number }[] = [];
  for (const k of scan(t)) if (k.k === 'name') for (const m of t.slice(k.a, k.b).matchAll(/(?:_π|[^π])+/gu)) {
    const fn = /^([a-z]+)(?:(\d+)|[α-ωΑ-Ω])/u.exec(m[0]), skip = fn && isBare(fn[1]) ? (fn[1] + (fn[2] || '')).length : 0, name = m[0].slice(skip), a = k.a + m.index + skip, b = a + name.length;
    if (name && !isBare(name) && name !== 'pi' && name !== 'e' && !((isOther(name) || CALLED.has(name)) && /^\s*\(/.test(t.slice(b)))) out.push({ name, a: t[a - 1] === '\\' ? a - 1 : a, b });
  }
  return out;
}
