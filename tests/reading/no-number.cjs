// The functions of the core's lists that node tests/reading/reading-cross.cjs --names does not compare, by why. A function of the engine that is in no
// list here and has no number for the arguments tried there stops the test: write it here with why, or give it arguments there (ARGS).
// ("!": it may have a number, but not one to compare: another each time, or of what is written, not of its value)
'use strict';
module.exports = {
  '!another number each time': 'rand randbetween randexp randnorm randpoisson randrayleigh randuniform montecarlo time',
  '!of the text written, not of its value': 'hex oct len',
  '!of an expression with an unknown of its own, x here': 'elasticity foreach limit',
  '!the unit arcsecond for the engine without brackets: arcsec 2': 'arcsec',
  '!after a letter another name: xpttest': 'pttest',
  '!a list or a vector for an answer, no product of two': 'vector',
  'a date or a time': 'day days month week year addDays addMonths addTime addYears date datetime daysInMonth lunarphase nextlunarphase stamptodate timestamp timevalue unix2date weekday yearday yearfrac ymd',
  'a security, by its dates': 'accrint accrintm coupnum disc intrate level_coupon pricedisc pricemat received tbilleq tbillprice tbillyield',
  'an answer with a unit': 'awg awgd bmi dof drillbit geodistance gpsdistance ramlatency',
  'a list, a vector or a matrix': 'allroots area cofactor colon column cross csum divisors element export extremum floatParts genvector identity intersect load matrix part register replacePart reshape row save setbits setxor stack triple triple_product union',
  'a fit or an expression for an answer': 'cubicfit linearfit linearfunction quadraticfit plot',
  'an equation or an expression with an unknown': 'dsolve multilimit multisolve newtonsolve secantsolve solve solve2',
  'a program or a message': 'command compound error for process processm while',
  'an interval or an uncertainty': 'interval uncertainty',
  'a list of numbers of several places or of their multiples': 'bijective multiples',
  'of an expression: a series': 'taylor',
  'a text': 'planet bcd bin char characters concatenate roman strcat string title',
};
