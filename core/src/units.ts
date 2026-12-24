// QCalc core: the names of the units and of the prefixes, as the engine has them. Made by core/tools/unit-table.mjs from libqalculate's data with the patches: not by hand.
const set = (s: string): ReadonlySet<string> => Object.freeze(new Set(s.split(' ').flatMap((n) => (n.endsWith('+') ? [n.slice(0, -1), n.slice(0, -1) + 's'] : [n]))));
// (acre+: acre and acres)
/** The long names (3 letters or more, whatever their case), but the currencies: a long prefix may stand before them (picosecond). */
export const LONG: ReadonlySet<string> = set('abampere+ abcoulomb+ abhenry+ abohm+ abvolt+ acre+ agate+ ampere+ angstrom annus arcminute+ arcsecond+ are+ atmosphere+ bar+ barn+ barrel+ barye becquerel+ bel+ biot bit+ bushel+'
  + ' byte+ calorie+ candela+ carat+ celsius cental+ centigrade+ chain+ cicero cmil+ coulomb+ cumec+ cup+ curie+ cycle+ dalton+ daraf+ darcy+ day+ debye+ decare+ decibel+ declet+ degree+'
  + ' dessertspoon+ didot dit+ dram+ dyne+ einstein+ electronvolt+ erg+ fahrenheit farad+ fathom+ feet foe+ foot fortnight+ franklin+ furlong+ galileo+ gallon+ gauss gee+ gill+ gon+'
  + ' gradian+ grain+ gram+ gramtnt gray+ hand+ hartley+ hartree hectare+ henry+ hertz horsepower+ hour+ hundredweight+ inch inches joule+ katal+ kayser+ kcmil kelvin+ knot+ lambert+'
  + ' lightyear+ ligne+ link+ liter+ litre+ lumen+ lux maxwell+ mcm meter+ metre+ micron+ mil+ mile+ minim+ minute+ molar mole+ month+ nat+ neper+ newton+ nibble+ nonet+ nybble+ octet+'
  + ' oersted+ ohm+ ounce+ parsec+ pascal+ peck+ pennyweight+ pferdestärke pfund phot+ pica+ point+ poise+ pond+ pouce+ pound+ poundal+ radian+ rankine revolution+ rod+ roentgen+ rood+'
  + ' rutherford+ second+ section+ semioctet+ shannon+ siemens sievert+ slug+ statcoulomb+ statohm+ statvolt+ steradian+ stilb+ stokes stone+ sverdrup tablespoon+ teaspoon+ tesla+ therm+'
  + ' thermie+ thou toise+ ton+ tonne+ tontnt torr+ township+ tribble+ trit+ turn+ twip+ volt+ watt+ weber+ week+ word+ yard+ year+ zentner ångström');
/** The long names of units made of others: no prefix before them. */
export const COMPOSITE: ReadonlySet<string> = set('cucm cuin cum millidarcy recf recm sqdeg sqft sqin sqkm sqm sqmi');
/** The short names that a short prefix may stand before (μBa, kpsi): letter for letter. One letter: only those that are not a to z. */
export const SHORT: ReadonlySet<string> = set('AMU Ba Bi Bq Btu CC Ci Da Fr Gal Gy Ha Hart Hz Mx Np Oe PS Pa RU Rd Ry Sh St Sv TOR Torr Wb abA abC abH abV abΩ amp arcmin arcsec atm au bbl bu cal cc cd cfm cfs ch cwt cyc dB dBW'
  + ' dBm da dd deg dr dyn eV esu fc ft fur gTNT gal gf gi gph gpm gr gra ha hp hr hrs in inHg inWC iwg kat kmph kph ksi lb lbf li lm lx ly mHg mWC mi min mmHg mol mpg mph mwg nmi oC oF'
  + ' oR oRa oz ozf pc pdl ph pk pla psi pt pts pwt rad rd rem rev rpm sb sr statC statV statΩ tTNT tbsp th thm tr tsp yd yr Å Ω ℓ Ω K Å');
/** The names that no prefix stands before and that are no long names above, letter for letter: the codes of the currencies, the short names of units made of others (ksi). */
export const FIXED: ReadonlySet<string> = set('AED AFN ALL AMD ANG AOA ARS ATS AUD AWG AZN BAM BBD BDT BEF BGN BHD BIF BMD BND BOB BRL BSD BTC BWP BYN BYR BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CYP CZK DEM DJF DKK DOP DZD EEK'
  + ' EGP ERN ESP ETB EUR FIM FJD FKP FRF GBP GEL GGP GHS GIP GMD GNF GRD GTQ GYD HKD HNL HRK HTG HUF IDR IEP ILS INR IQD IRR ISK ITL JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT Kč'
  + ' LAK LBP LKR LRD LSL LTL LUF LVL LYD MAD MDL MGA MKD MMK MNT MOP MRU MTL MUR MVR MWK MXN MYR MZN NAD NGN NIO NLG NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PTE PYG QAR RON RSD RUB RWF'
  + ' SAR SBD SCR SDG SEK SGD SIT SKK SLE SOS SRD STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV XAF XAG XAU XBT XCD XOF XPD XPF XPT YER ZAR ZMW myr'
  + ' zł');
/** The names of the currencies, whatever their case. */
export const MONEY: ReadonlySet<string> = set('bitcoin+ cent+ dollar+ euro+ eurocent+ forint lev ruble rupee rupiah sheqel won yen zloty');
/** The names that begin with k and are no kilo-, though the rest is a unit: riel, Cayman dollar, km/h. */
export const K_WHOLE: ReadonlySet<string> = set('khr kmph kph kyd');
export const LONG_PREFIXES: readonly string[] = Object.freeze(['atto', 'centi', 'deca', 'deci', 'exa', 'exbi', 'femto', 'gibi', 'giga', 'hecto', 'kibi', 'kilo', 'mebi', 'mega', 'micro', 'milli', 'nano', 'pebi', 'peta', 'pico', 'quebi', 'quecto', 'quetta', 'robi', 'ronna', 'ronto', 'tebi', 'tera', 'yobi', 'yocto', 'yotta', 'zebi', 'zepto', 'zetta']);
export const SHORT_PREFIXES: readonly string[] = Object.freeze(['E', 'Ei', 'G', 'Gi', 'Ki', 'M', 'Mi', 'P', 'Pi', 'Q', 'Qi', 'R', 'Ri', 'T', 'Ti', 'Y', 'Yi', 'Z', 'Zi', 'a', 'c', 'd', 'da', 'f', 'h', 'k', 'm', 'n', 'p', 'q', 'r', 'u', 'y', 'z', 'µ', 'μ']);
