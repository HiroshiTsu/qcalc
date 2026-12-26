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
/** The long names of units made of others: no prefix before them. (Not cucm, cuin, cum, recf, recm, which the engine takes apart.) */
export const COMPOSITE: ReadonlySet<string> = set('millidarcy sqdeg sqft sqin sqkm sqm sqmi');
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
/** The names with a line in them, of the values, speed_of_light, k_B, and of the units, fl_oz (US_cup+|ft: US_cup, US_cups, US_ft); at the end !: not without the line; =: its case matters. */
export const LINED: readonly string[] = Object.freeze(('E_h= G_0= Ha_constant= Hz_to_J|to_K|to_kg|to_m J_to_Hz|to_K|to_kg|to_m K_J=|J90=|to_Hz|to_J|to_kg|to_m M_u= N_A= R_K=|K90= T_P= UK_bu!=|fl_dr!=|fl_oz!=|gal!=|gi!=|pt!=|qt!='
  + ' US_cent+|cup+|dessertspoon+|feet|foot|ft!=|in!=|inch|inches|mi!=|mile+|point+|rd!=|rod+|tablespoon+|teaspoon+ V_m=|m101!= Z_0= a_0=|g=|j=|t='
  + ' alpha_particle_eV|particle_mass|particle_u astronomical_unit+ ata_pica+!|point+!|pt!= atomic_mass_constant|mass_unit+ b_energy= bakers_dozen binary_digit+ bohr_magneton|radius|unit'
  + ' boltzmann_unit bp_tex= bu_UK= c_1=|1L=|2=|unit= cal_IT=|IUNS=|fifteen=|mean=|th= characteristic_impedance classical_electron_radius compton_wavelength|wavelength_2pi'
  + ' conductance_quantum coulombs_constant cup_US= d_220= decimal_digit+ deuteron_mass|u dry_pint+|pt=|qt=|quart+ eV_constant= e_charge=|unit= electric_constant electron_eV|mass|u|unit'
  + ' electronvolt_constant elementary_charge epsilon_0!= fermi_coupling fine_structure first_radiation|radiation_sr fl_dr=|dr_UK=|oz=|oz_UK= fluid_drachm+|ounce+ foot_candle+|lambert+'
  + ' ft_US= g_0= gal_UK= gas_constant gi_UK= great_gross|hundred gregorian_year+ hartree_constant helion_mass|u hex_digit+ hexadecimal_digit+ higgs_boson'
  + ' ideal_gas|gas_molar|gas_molar_100|gas_molar_101!|gas_molar_atm imperial_bushel+|fluid_drachm+|fluid_ounce+|fluid_scruple+|fluid_scuple!|gallon+|gill+|minim+|pint+|quart+ in_US='
  + ' inverse_conductance_quantum johnson_pica josephson_conventional k_B=|Bunit=|e= kg_to_Hz|to_J|to_K|to_m klitzing_conventional l_N=|P=|cwt=|ton= lambda_C!='
  + ' lattice_parameter_Si|spacing_Si220 lb_t= light_hour+|minute+|second+ liq_pt=|qt= liquid_pint+|quart+ long_hundred|hundredweight+|thousand|ton+ loschmidt_100|atm'
  + ' m_P=|alpha!=|e=|eunit=|h=|mu!=|n=|p=|tau!=|to_Hz|to_J|to_K|to_kg|u=|µ!=|μ= magnetic_constant|flux_quantum mi_US= minus_infinity molar_mass|planck mu_0!=|B!=|N!='
  + ' muon_compton_wavelength|compton_wavelength_2pi|eV|mass|u n_0!=|0100!= nautical_mile+ neutron_compton_wavelength|compton_wavelength_2pi|eV|mass|u new_didot newtonian_constant'
  + ' nuclear_magneton octal_digit+ ounce_force oz_t= pauli_0|1|2|3 phi_0!= pied_du_roi pieds_du_roi planck_charge|length|mass|temperature|time|unit plus_infinity pound_force'
  + ' proton_compton_wavelength|compton_wavelength_2pi|eV|mass|u pt_TeX=|UK=|US= q_A=|P=|e= qt_UK= quantum_circulation|circulation_2 quark_b|c|d|s|t|u r_e= rack_unit+ rad_radioactivity'
  + ' rd_US= rem_radioactivity! rydberg_unit s_ton= sackur_tetrode|tetrode_100|tetrode_101!|tetrode_atm second_radiation short_ton+ sigma_t!= sin2_theta_W!= solar_luminosity|mass|radius'
  + ' sp_TeX= speed_of_light standard_gravity|gravity_unit t_P= tau_compton_wavelength|compton_wavelength_2pi|eV|mass|u tbsp_US= ternary_digit+ tex_bp!=|point+|pt!=|scaled_point+|sp!='
  + ' therm_ISO|US therms_ISO|US thm_ISO=|US= thomson_cross_section ton_refrigaration trinary_digit+ triton_mass|u tropical_year+ troy_ounce+|pound+ tsp_US='
  + ' vacuum_permeability|permittivity w_boson|z_ratio weak_mixing_angle wien_displacement|frequency z_boson µ_0!=|B!=|N!= μ_0=|B=|N=').split(' ').flatMap((g) => { const at = g.indexOf('_') + 1; return g.slice(at).split('|').flatMap((n) => (n.includes('+') ? [n.replace('+', ''), n.replace('+', 's')] : [n])).map((n) => g.slice(0, at) + n); }));
export const LONG_PREFIXES: readonly string[] = Object.freeze(['atto', 'centi', 'deca', 'deci', 'exa', 'exbi', 'femto', 'gibi', 'giga', 'hecto', 'kibi', 'kilo', 'mebi', 'mega', 'micro', 'milli', 'nano', 'pebi', 'peta', 'pico', 'quebi', 'quecto', 'quetta', 'robi', 'ronna', 'ronto', 'tebi', 'tera', 'yobi', 'yocto', 'yotta', 'zebi', 'zepto', 'zetta']);
export const SHORT_PREFIXES: readonly string[] = Object.freeze(['E', 'Ei', 'G', 'Gi', 'Ki', 'M', 'Mi', 'P', 'Pi', 'Q', 'Qi', 'R', 'Ri', 'T', 'Ti', 'Y', 'Yi', 'Z', 'Zi', 'a', 'c', 'd', 'da', 'f', 'h', 'k', 'm', 'n', 'p', 'q', 'r', 'u', 'y', 'z', 'µ', 'μ']);
/** A name of the engine with a line in it, US_gal, or the same without it. */
const LINES = new Set<string>(), LOW = new Set<string>();
for (const g of LINED) { const n = g.replace(/[!=]+$/, ''), all = [n].concat(g.includes('!') || /_[A-Za-z]$|^c_/.test(n) ? [] : [n.replace(/_/g, '')]); for (const w of all) { LINES.add(w); if (!g.includes('=')) LOW.add(w.toLowerCase()); } }
export const isLined = (w: string): boolean => LINES.has(w) || LOW.has(w.toLowerCase());
/** What the engine reads in any case (Psi, MPG), and the money by its three letters (usd). */
const ANY_CASE = /^(?:amp|hbar|au|bar|bit|cf[ms]|erg|gp[hm]|[gt]tnt|km?ph|ksi|mp[gh]|ohm|pp[bmt]|[km]?psi|torr|tsubo)$/i;
export const anyCase = (w: string): boolean => ANY_CASE.test(w);
export const isCode = (w: string): boolean => /^[A-Za-z]{3}$/.test(w) && FIXED.has(w.toUpperCase());
