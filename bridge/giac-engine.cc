// giac-engine: Giac, the computer algebra system of Xcas (GPL v3 or later), as a child process of the app, as qalc-engine is for
// libqalculate (2.1.0: spike/cas-giac, PoC-3 of handoff/plan/next-gen-plan.md; in the app from feature/cas-giac, D-018 to D-020:
// app/jniLibs/arm64-v8a/libgiacengine.so, made by build-giac.sh, run by GiacEngine.java).
//
// One JSON object per line on stdin, one reply per line on stdout (nothing else is written there: what Giac prints goes to stderr).
//   {"id":1,"cmd":"init"}                       -> {"id":1,"ok":true,"engine":"Giac (geogebra/giac e6a23b06)"}
//   {"id":2,"cmd":"eval","expr":"integrate(x^2*sin(x),x)","timeout":5000,"tex":true}
//        -> {"id":2,"ok":true,"result":"...","tex":"...","ms":12,"messages":"..."}
//   {"id":3,"cmd":"approx","expr":"exp(pi*sqrt(163))","digits":1000,"timeout":5000}
//        -> evalf with that many decimal digits (MPFR): {"id":3,"ok":true,"result":"2.6253741264...e17","ms":3}
//   {"id":4,"cmd":"reset"}                      -> a new Giac context (the variables and functions defined are gone)
//   {"id":5,"cmd":"state"}                      -> (the tests, 2.2.1 T1) the settings, the variables and the mark of what the process keeps
//   {"id":6,"cmd":"functions"}                  -> (the tests, 2.2.1 T1) the names of Giac's built-in functions
// A request keeps nothing but the rules of the page (2.2.1, K9, R1, T1: below): a store is refused, the settings and the variables are
// put back after it, and one that changed what the whole process keeps is answered with "restart":true (the engine then exits).
// An error: {"id":2,"ok":false,"error":"..."}. A request that has not ended in its time (default 10 s, at most 600 s): Giac is
// asked to stop (ctrl_c, as Xcas does) and the reply has "timeout":true; one that has not stopped 2 s later: the reply also has
// "restart":true and the engine exits at once (its state may not be safe: the app starts a new one, as for qalc-engine).
// The numbers stay text both ways: nothing is turned into a double here.
#include "giac.h"
#include "input_lexer.h"
#include <pthread.h>
#include <unistd.h>
#include <cstdio>
#include <cstring>
#include <cstdlib>
#include <sstream>
#include <string>
#include <map>
#include <chrono>
#include <mutex>
#include <condition_variable>
#include <algorithm>
#include <vector>

#ifndef GIAC_ENGINE_SOURCE
#define GIAC_ENGINE_SOURCE "geogebra/giac e6a23b06"
#endif

using std::string;

// ---------------------------------------------------------------- JSON (a flat object: strings, numbers, true/false/null)
struct Req {
	std::map<string, string> s;
	std::map<string, double> n;
	std::map<string, bool> b;
	string id = "null";  // the id as it came, to be written back as it was
	bool ok = false;
};

static void put_utf8(string &o, unsigned c) {
	if(c < 0x80) o += (char) c;
	else if(c < 0x800) { o += (char) (0xC0 | (c >> 6)); o += (char) (0x80 | (c & 0x3F)); }
	else if(c < 0x10000) { o += (char) (0xE0 | (c >> 12)); o += (char) (0x80 | ((c >> 6) & 0x3F)); o += (char) (0x80 | (c & 0x3F)); }
	else { o += (char) (0xF0 | (c >> 18)); o += (char) (0x80 | ((c >> 12) & 0x3F)); o += (char) (0x80 | ((c >> 6) & 0x3F)); o += (char) (0x80 | (c & 0x3F)); }
}

static bool read_string(const string &t, size_t &i, string &out) {
	if(i >= t.size() || t[i] != '"') return false;
	i++;
	while(i < t.size()) {
		char c = t[i++];
		if(c == '"') return true;
		if(c != '\\') { out += c; continue; }
		if(i >= t.size()) return false;
		char e = t[i++];
		switch(e) {
			case '"': out += '"'; break;
			case '\\': out += '\\'; break;
			case '/': out += '/'; break;
			case 'b': out += '\b'; break;
			case 'f': out += '\f'; break;
			case 'n': out += '\n'; break;
			case 'r': out += '\r'; break;
			case 't': out += '\t'; break;
			case 'u': {
				if(i + 4 > t.size()) return false;
				unsigned c1 = (unsigned) strtoul(t.substr(i, 4).c_str(), NULL, 16);
				i += 4;
				if(c1 >= 0xD800 && c1 < 0xDC00 && i + 6 <= t.size() && t[i] == '\\' && t[i + 1] == 'u') {
					unsigned c2 = (unsigned) strtoul(t.substr(i + 2, 4).c_str(), NULL, 16);
					if(c2 >= 0xDC00 && c2 < 0xE000) { i += 6; c1 = 0x10000 + ((c1 - 0xD800) << 10) + (c2 - 0xDC00); }
				}
				put_utf8(out, c1);
				break;
			}
			default: return false;
		}
	}
	return false;
}

static void skip_ws(const string &t, size_t &i) { while(i < t.size() && (t[i] == ' ' || t[i] == '\t' || t[i] == '\r' || t[i] == '\n')) i++; }

static Req parse(const string &t) {
	Req r;
	size_t i = 0;
	skip_ws(t, i);
	if(i >= t.size() || t[i] != '{') return r;
	i++;
	skip_ws(t, i);
	if(i < t.size() && t[i] == '}') { r.ok = true; return r; }
	while(i < t.size()) {
		skip_ws(t, i);
		string k;
		if(!read_string(t, i, k)) return r;
		skip_ws(t, i);
		if(i >= t.size() || t[i] != ':') return r;
		i++;
		skip_ws(t, i);
		if(i >= t.size()) return r;
		size_t v0 = i;
		if(t[i] == '"') {
			string v;
			if(!read_string(t, i, v)) return r;
			r.s[k] = v;
			if(k == "id") r.id = t.substr(v0, i - v0);
		} else if(t.compare(i, 4, "true") == 0) { r.b[k] = true; i += 4; }
		else if(t.compare(i, 5, "false") == 0) { r.b[k] = false; i += 5; }
		else if(t.compare(i, 4, "null") == 0) { i += 4; }
		else {
			char *end = NULL;
			double d = strtod(t.c_str() + i, &end);
			if(end == t.c_str() + i) return r;
			i = end - t.c_str();
			r.n[k] = d;
			if(k == "id") r.id = t.substr(v0, i - v0);
		}
		skip_ws(t, i);
		if(i < t.size() && t[i] == ',') { i++; continue; }
		if(i < t.size() && t[i] == '}') { r.ok = true; return r; }
		return r;
	}
	return r;
}

// the length of the UTF-8 sequence at s[i], or 0 when the bytes there are not one (overlong, a surrogate, past U+10FFFF, cut)
static size_t utf8_at(const string &s, size_t i) {
	const unsigned char c = (unsigned char) s[i];
	size_t n = c < 0x80 ? 1 : c >= 0xc2 && c < 0xe0 ? 2 : c >= 0xe0 && c < 0xf0 ? 3 : c >= 0xf0 && c < 0xf5 ? 4 : 0;
	if(n <= 1 || i + n > s.size()) return i + n > s.size() ? 0 : n;
	for(size_t k = 1; k < n; k++) if(((unsigned char) s[i + k] & 0xc0) != 0x80) return 0;
	const unsigned char d = (unsigned char) s[i + 1];
	if((c == 0xe0 && d < 0xa0) || (c == 0xed && d >= 0xa0) || (c == 0xf0 && d < 0x90) || (c == 0xf4 && d >= 0x90)) return 0;
	return n;
}
// ((R1-a forms, 12-22) a JSON string. A byte that is not UTF-8 (read(…), a binary file Giac read) is written U+FFFD: the reply was
// not UTF-8 then, and a reader of it (Java, Python) took it apart or stopped)
static string jstr(const string &s) {
	string o = "\"";
	for(size_t i = 0; i < s.size();) {
		const unsigned char c = (unsigned char) s[i];
		const size_t n = utf8_at(s, i);
		if(!n) { o += "\\ufffd"; i++; continue; }
		if(n > 1) { o.append(s, i, n); i += n; continue; }
		if(c == '"') o += "\\\"";
		else if(c == '\\') o += "\\\\";
		else if(c == '\n') o += "\\n";
		else if(c == '\r') o += "\\r";
		else if(c == '\t') o += "\\t";
		else if(c < 0x20 || c == 0x7f) { char b[8]; snprintf(b, sizeof b, "\\u%04x", c); o += b; }
		else o += (char) c;
		i++;
	}
	return o + "\"";
}

// ---------------------------------------------------------------- the protocol's own stream
static FILE *proto = NULL;
static void write_line(const string &s) {
	fwrite(s.data(), 1, s.size(), proto);
	fputc('\n', proto);
	fflush(proto);
}

// ---------------------------------------------------------------- Giac in a worker thread with a big stack
static giac::context *ctx = NULL;
static const size_t STACK = 256u << 20;  // 256 MB of address space; Giac's own check stops at 250 MB (a deep recursion: an error)

struct Job {
	string cmd, expr;
	int digits = 0;
	bool tex = false;
	// results
	bool ok = false;
	string result, texout, error, messages;
	long ms = 0;
	bool renew = false;  // the request changed what the process keeps (below): answered, then the engine ends
	string code, name;   // (refused: a function of GIAC_REFUSED, its name)
};

static std::mutex mu;
static std::condition_variable cv;
static Job *job = NULL;   // the job to do (worker takes it)
static bool done = false; // the job's results are ready

static long now_ms() {
	return (long) std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now().time_since_epoch()).count();
}

// ((2.2.1, K9 of refactor-prevention-221, the owner's decision) Giac keeps nothing but the rules of the page: the functions of
// app/assets/cas.js RULES, named qr_… and qcalc_…, sent before a call that needs them. Any other store in a request (:=, =>, a
// function defined, =<, purge, assume, additionally), also inside an expression, is refused before Giac works it out, and the
// session stays as it was (tests/phase1/giac-store.py). Until then a request could leave a value behind (RF-1: 3 => k, then k*t was 3 t;
// the page refuses such text since fix/giac-store-221). A rule's own body (its local variables) is not looked into.
static const char *const GIAC_KEEPS = "A calculation in Giac cannot define or save anything";
namespace giac { extern const unary_function_ptr *const at_RandSeed; }  // (ti89.cc defines it; no header of giac.h names it)
// ((R1-a, 12-22) values of the whole process no header of giac.h names, found by tests/phase1/giac-order.py: the folder of SetFold, the
// ranges of ZoomSto, the last field of plotfield, the block sizes and the mode of gbasis; and the pixels of pixon … (misc.cc))
namespace giac {
	extern vecteur zoom_save;
	extern gen lastplotode0, lastplotode1;
	extern int invd_blocksize;
	extern bool gbasis_grobx_default;
	void pixel_v_clear();
	void pixel_v_push_back(const gen &b);
	void clear_pixel_buffer();
}
static bool rule_name(const char *s);
static bool rule_name(const giac::gen &n) { return n.type == giac::_IDNT && rule_name(n._IDNTptr->id_name); }
// ((2.2.1, the owner's decision of 12-22 08:2x) the functions of Giac QCalc does not use: refused at once in any request, whatever its
// form or place (by the function itself, so also under another of its names), each with why:
//   ends   the engine ends (DROP, SWAP … read an empty RPN stack, read … a file, VAS_positive(0), hadamard(x) …)
//   waits  it never ends (input, getKey … wait for a key, draw_pixel … a screen): stopped only by ending the engine 2 s after its time
//   keeps  ((R1-a) it keeps a value the engine cannot put back (polygone_rempli: the fill colour in its own static variables)
// Found by tests/phase1/giac-store.py GS07 (every built-in function as name(0), name(1), name(x)): 68 requests on a PC (37 ended the
// engine, 31 did not stop), 70 under qemu (draw_pixel(x), set_pixel(x) ended it). ((R1-a of the review b, 12-22) GS07 with two
// arguments, 13 numbers and a list found 27 more requests of 18 functions on a PC (23 ended it: proot, revert, conic(1, 2) …; 4 did not
// stop: interactive_odeplot, interactive_plotode). None of these is one the page asks Giac for (cas.js MAP, SPECIAL).) tests/phase1/
// giac-order.py (GS07 in both orders, a request that answered differently asked again in new engines) found heappop([…]) (it reads freed
// memory: an answer of another request, or the engine ended) and polygone_rempli. GS07: none any more; GS11: the table.
//   files  ((the owner's decision of 12-22 12:20) it changes the files or gives their names: rm("d") removed a folder with what was in it, in
//          Giac's secure mode too (that refuses cp, write, cd, more and fopen). The page never sent them (cas.js)
// (set_timeout, 12-22, found by giac-order.py: Giac's own time limit, of the whole process; the requests after set_timeout(1, 2) were
// "User interrupt" now and then. The engine has a limit of its own for each request)
// ((GT-b of the review 221g, 12-22) locate walks every file under the parent folder and never looks at the stop: as long as the files there
// take (1.8 s in one folder, past the limit in another). RANDSEED is srand by another name, with a function of its own, so that
// keeps_something, which looks for srand and RandSeed, let it pass: the numbers drawn after it were those of its seed)
struct Refused { const char *name, *why; };
static const Refused GIAC_REFUSED[] = {
	{"DROP", "ends"}, {"DUP", "ends"}, {"OVER", "ends"}, {"PICK", "ends"}, {"POLYROOT", "ends"}, {"RPN_CASE", "ends"}, {"RPN_FOR", "ends"},
	{"RPN_LOCAL", "ends"}, {"RPN_WHILE", "ends"}, {"SWAP", "ends"}, {"VAS_positive", "ends"}, {"conic", "ends"},
	{"conjugate_gradient", "ends"}, {"galoisconj", "ends"}, {"gauss_seidel_linsolve", "ends"}, {"hadamard", "ends"}, {"heappop", "ends"},
	{"implicitplot", "ends"}, {"implicitplot3d", "ends"}, {"jacobi_linsolve", "ends"}, {"moyal", "ends"}, {"plotimplicit", "ends"},
	{"proot", "ends"}, {"quadric", "ends"}, {"ramene", "ends"}, {"read", "ends"}, {"read16", "ends"}, {"read32", "ends"},
	{"realproot", "ends"}, {"revert", "ends"}, {"spread2mathml", "ends"}, {"write16", "ends"}, {"write32", "ends"}, {"znprimroot", "ends"},
	{"GETKEY", "waits"}, {"Input", "waits"}, {"InputStr", "waits"}, {"click", "waits"}, {"debut_enregistrement", "waits"},
	{"draw_pixel", "waits"}, {"fin_enregistrement", "waits"}, {"getKey", "waits"}, {"get_key", "waits"}, {"input", "waits"},
	{"interactive_odeplot", "waits"}, {"interactive_plotode", "waits"}, {"lis", "waits"}, {"lis_phrase", "waits"}, {"set_pixel", "waits"},
	{"textinput", "waits"}, {"locate", "waits"}, {"polygone_rempli", "keeps"}, {"RANDSEED", "keeps"}, {"set_timeout", "keeps"},
	{"ls", "files"}, {"mkdir", "files"}, {"pwd", "files"}, {"rm", "files"},
};
static const size_t N_REFUSED = sizeof GIAC_REFUSED / sizeof GIAC_REFUSED[0];
static std::map<const void *, size_t> refused_fn;  // Giac's function (its unary_function_abstract) → its row; made once at the start
static std::vector<string> refused_unknown;        // (a name of the table that is no function of this Giac: "functions" says it)
static void make_refused(giac::context *c) {
	for(size_t i = 0; i < N_REFUSED; i++) {
		giac::gen f(string(GIAC_REFUSED[i].name), c);  // (each name is one of Giac's functions: name(0) only for one that is not)
		giac::gen call = f.type == giac::_FUNC ? f : giac::gen(string(GIAC_REFUSED[i].name) + "(0)", c);
		const void *p = f.type == giac::_FUNC ? (const void *) f._FUNCptr->ptr()
		                : call.type == giac::_SYMB && !call.is_symb_of_sommet(giac::at_of) ? (const void *) call._SYMBptr->sommet.ptr() : nullptr;
		if(p) refused_fn.emplace(p, i); else refused_unknown.push_back(GIAC_REFUSED[i].name);
	}
}
// the row of the first refused function in g, or -1
static long refused_in(const giac::gen &g, int depth = 0) {
	if(depth > 300) return -1;  // (keeps_something refuses what is nested so deep)
	if(g.type == giac::_FUNC) { auto r = refused_fn.find((const void *) g._FUNCptr->ptr()); return r == refused_fn.end() ? -1 : (long) r->second; }
	if(g.type == giac::_VECT) { for(const giac::gen &e : *g._VECTptr) { long k = refused_in(e, depth + 1); if(k >= 0) return k; } return -1; }
	if(g.type != giac::_SYMB) return -1;
	auto r = refused_fn.find((const void *) g._SYMBptr->sommet.ptr());
	if(r != refused_fn.end()) return (long) r->second;
	return refused_in(g._SYMBptr->feuille, depth + 1);
}

static bool keeps_something(const giac::gen &g, int depth = 0) {
	if(depth > 300) return true;  // (nested past what the page sends: refused rather than walked)
	if(g.type == giac::_VECT) {
		for(const giac::gen &e : *g._VECTptr) if(keeps_something(e, depth + 1)) return true;
		return false;
	}
	if(g.type != giac::_SYMB) return false;
	if(g.is_symb_of_sommet(giac::at_sto)) {
		const giac::gen &f = g._SYMBptr->feuille;
		return !(f.type == giac::_VECT && f._VECTptr->size() == 2 && rule_name((*f._VECTptr)[1]));
	}
	if(g.is_symb_of_sommet(giac::at_array_sto) || g.is_symb_of_sommet(giac::at_purge) || g.is_symb_of_sommet(giac::at_assume)
	   || g.is_symb_of_sommet(giac::at_additionally) || g.is_symb_of_sommet(giac::at_srand) || g.is_symb_of_sommet(giac::at_RandSeed)) return true;
	return keeps_something(g._SYMBptr->feuille, depth + 1);
}

// ((2.2.1, R1 of handoff/reviews/qcalc-impl2-221.md and T1 of refactor-prevention-221 appendix C, the owner's decisions) nor its
// settings, nor a variable: what a request leaves is put back, not only the forms above refused. Before each request the settings and the
// variables of the session are kept, and when it ends (also after an error or a stop) they are put back as they were, but for the rules
// (qr_…, qcalc_…: a rule defined or defined again stays). A function of the settings inside a request (DIGITS and Digits:=, angle_radian,
// complex_mode, approx_mode, cas_setup, maple_mode, python_compat, epsilon, …) works in that request only; until then evalf(pi) after
// laplace(t,t,s)+DIGITS(25)*0 had 25 digits, sin(90) after angle_radian(0) was 1 (tests/phase1/giac-store.py GS05 to GS10; GS07 asks
// every built-in function of Giac, "functions", and compares the "state" before and after). The settings: the values of the context's
// giac::global (all but its pointers, the parser's state, the time and the random generator), those Giac keeps for the whole process
// (GIAC_PROCESS: the threads, the recursion, max_alg_ext_order_size …), and how a power prints (printpow, for the whole process). What Giac keeps for the whole process and that cannot be put back from here (the languages of its keywords, add_language: then
// "vector" was printed "vecteur"; the functions the lexer knows, the translations) is compared before and after: when it changed, the
// reply has "restart":true and the engine ends after it, and the next request has a new one (GiacEngine.java, dev_server.py). A new
// random seed (srand, randseed, RandSeed: the C one too) is refused above, as a store: the generator itself is not put back, or each
// request would draw the same numbers.
#define GIAC_SETTINGS(X) X(_xcas_mode_) X(_calc_mode_) X(_decimal_digits_) X(_minchar_for_quote_as_string_) X(_scientific_format_) \
	X(_integer_format_) X(_latex_format_) X(_expand_re_im_) X(_do_lnabs_) X(_eval_abs_) X(_eval_equaltosto_) X(_integer_mode_) \
	X(_complex_mode_) X(_escape_real_) X(_complex_variables_) X(_increasing_power_) X(_approx_mode_) X(_variables_are_files_) \
	X(_local_eval_) X(_withsqrt_) X(_show_point_) X(_io_graph_) X(_all_trig_sol_) X(_ntl_on_) X(_lexer_close_parenthesis_) X(_rpn_mode_) \
	X(_try_parse_i_) X(_specialtexprint_double_) X(_atan_tan_no_floor_) X(_keep_acosh_asinh_) X(_keep_algext_) X(_auto_assume_) \
	X(_parse_e_) X(_convert_rootof_) X(_python_compat_) X(_angle_mode_) X(_bounded_function_no_) X(_series_flags_) X(_step_infolevel_) \
	X(_default_color_) X(_epsilon_) X(_proba_epsilon_) X(_show_axes_) X(_spread_Row_) X(_spread_Col_) X(_printcell_current_row_) \
	X(_printcell_current_col_) X(_prog_eval_level_val) X(_eval_level) X(_language_) X(_max_sum_sqrt_) X(_max_sum_add_) X(_turtle_) \
	X(_turtle_stack_) X(_autoname_) X(_format_double_) X(_autosimplify_) X(_series_variable_name_) X(_series_default_order_)
// ((2.2.1, the owner's decision of 12-22 08:2x: found when the functions that ended the engine were refused) and the settings Giac keeps
// for the whole process (global.h): max_alg_ext_order_size(1) made normald(0) 1/(2*pi)^(1/2) for every later request (until then the
// engine ended soon after, on moyal, which hid it). All of them, kept and put back as those of the context
#define GIAC_PROCESS(X) X(printprog) X(threads) X(GIAC_PADIC) X(CAN_USE_LAPACK) X(simplify_sincosexp_pi) X(CALL_LAPACK) X(FACTORIAL_SIZE_LIMIT) \
	X(GAMMA_LIMIT) X(LIST_SIZE_LIMIT) X(ABERTH_NMAX) X(ABERTH_NBITSMAX) X(NEWTON_DEFAULT_ITERATION) X(NEWTON_MAX_RANDOM_RESTART) \
	X(DEFAULT_EVAL_LEVEL) X(PARENTHESIS_NWAIT) X(MAX_PROD_EXPAND_SIZE) X(MAX_SIMPLIFIER_VECTSIZE) X(TEST_PROBAB_PRIME) X(GCDHEU_MAXTRY) \
	X(GCDHEU_DEGREE) X(MODFACTOR_PRIMES) X(NTL_MODGCD) X(NTL_RESULTANT) X(NTL_XGCD) X(MODRESULTANT) X(HGCD) X(HENSEL_QUADRATIC_POWER) \
	X(KARAMUL_SIZE) X(INT_KARAMUL_SIZE) X(FFTMUL_SIZE) X(FFTMUL_INT_MAXBITS) X(MAX_ALG_EXT_ORDER_SIZE) X(MAX_COMMON_ALG_EXT_ORDER_SIZE) \
	X(LAZY_ALG_EXT) X(ALG_EXT_DIGITS) X(TRY_FU_UPRIME) X(TRY_FU_UPRIME_MAXLEAFSIZE) X(SOLVER_MAX_ITERATE) X(MAX_PRINTABLE_ZINT) \
	X(MAX_RECURSION_LEVEL) X(GBASIS_DETERMINISTIC) X(GBASIS_DETERMINISTIC_TERMS) X(GBASISF4_MAX_TOTALDEG) X(GBASISF4_MAXITER) \
	X(GBASIS_COEFF_STRATEGY) X(GBASIS_COEFF_MAXLOGRATIO) X(RUR_PARAM_MAX_DEG) X(max_pairs_by_iteration) X(simult_primes) X(simult_primes2) \
	X(simult_primes_seuil2) X(simult_primes3) X(simult_primes_seuil3) X(gbasis_reinject_ratio) X(gbasis_reinject_speed_ratio) \
	X(gbasis_logz_age_sort) X(gbasis_stop) X(rur_do_gbasis) X(rur_do_certify) X(rur_certify_maxthreads) X(rur_error_ifnot0dimensional) \
	X(PROOT_FACTOR_MAXDEG) X(ABS_NBITS_EVALF) X(debug_infolevel) X(threads_allowed) X(mpzclass_allowed) X(secure_run) \
	X(gnuplot_xmin) X(gnuplot_xmax) X(gnuplot_ymin) X(gnuplot_ymax) X(gnuplot_zmin) X(gnuplot_zmax) X(gnuplot_tmin) X(gnuplot_tmax) \
	X(gnuplot_tstep) X(global_window_xmin) X(global_window_xmax) X(global_window_ymin) X(global_window_ymax) X(x_tick) X(y_tick) \
	X(class_minimum) X(class_size) X(autoscale) X(gnuplot_pixels_per_eval) \
	X(modgcd_cachesize) X(heap_mult) \
	X(current_folder_name) X(zoom_save) X(lastplotode0) X(lastplotode1) X(strassen_limit) X(invd_blocksize) X(gbasis_grobx_default) \
	X(pixon_size)
// ((R1-a of QCalc実装2's review b, 12-22) and the state of Giac's debugger in the context (debug(1), breakpoint, watch …: its notes came
// with the next requests)
#define GIAC_DEBUG(X) X(indent_spaces) X(args_stack) X(debug_breakpoint) X(debug_watch) X(debug_mode) X(sst_mode) X(sst_in_mode) \
	X(debug_allowed) X(current_instruction_stack) X(current_instruction) X(sst_at_stack) X(sst_at)
struct Settings {
#define FIELD(f) decltype(giac::global::f) f;
	GIAC_SETTINGS(FIELD)
#undef FIELD
#define PFIELD(f) decltype(giac::f) p_##f;
	GIAC_PROCESS(PFIELD)
#undef PFIELD
#define DFIELD(f) decltype(giac::debug_struct::f) d_##f;
	GIAC_DEBUG(DFIELD)
#undef DFIELD
	giac::vecteur pixels, plots;  // ((R1-a) the pixels the process keeps (pixon, show), the plots the context keeps (show after plotfield))
	giac::global *g;
	giac::unary_function_abstract *pw;  // (how a power prints: printpow(0) made the rules print pow(x,2) for the whole process)
	decltype(pw->printsommet) pw_print;
	const char *pw_s;
	explicit Settings(giac::context *c) : g(c->globalptr), pw(const_cast<giac::unary_function_abstract *>(giac::at_pow->ptr())) {
#define SAVE(f) f = g->f;
		GIAC_SETTINGS(SAVE)
#undef SAVE
#define PSAVE(f) p_##f = giac::f;
		GIAC_PROCESS(PSAVE)
#undef PSAVE
		if(g->_debug_ptr) {
#define DSAVE(f) d_##f = g->_debug_ptr->f;
			GIAC_DEBUG(DSAVE)
#undef DSAVE
		}
		pixels = giac::get_pixel_v(); plots = giac::history_plot(ctx);
		pw_print = pw->printsommet; pw_s = pw->s;
	}
	~Settings() {
#define BACK(f) g->f = f;
		GIAC_SETTINGS(BACK)
#undef BACK
#define PBACK(f) giac::f = p_##f;
		GIAC_PROCESS(PBACK)
#undef PBACK
		if(g->_debug_ptr) {
#define DBACK(f) g->_debug_ptr->f = d_##f;
			GIAC_DEBUG(DBACK)
#undef DBACK
		}
		// (the pixels: set_pixel, also through draw_line, draw_rectangle …, writes the screen of the process (pixel_buffer, 1024 × 768)
		// and adds to the list; the screen was white before each request (cleared at the start and after each that drew), so a list
		// that changed makes it white again)
		if(giac::get_pixel_v() != pixels) {
			giac::clear_pixel_buffer();
			giac::pixel_v_clear();
			for(const giac::gen &p : pixels) giac::pixel_v_push_back(p);
		}
		giac::history_plot(ctx) = plots;
		pw->printsommet = pw_print; pw->s = pw_s;
	}
};
static bool rule_name(const char *s) { return s && (!strncmp(s, "qr_", 3) || !strncmp(s, "qcalc_", 6)); }
struct Variables {
	giac::context *c;
	giac::sym_tab before;
	explicit Variables(giac::context *x) : c(x), before(*x->tabptr) {}
	~Variables() {
		giac::sym_tab back = before;  // (a rule the request removed comes back too)
		for(const auto &v : *c->tabptr) if(rule_name(v.first)) back[v.first] = v.second;
		c->tabptr->swap(back);
	}
};

// what the process keeps (all the contexts): compared before and after each request
static string process_mark() {
	string o = std::to_string(giac::lexer_functions().size()) + " " + std::to_string(giac::registered_lexer_functions().size()) + " "
	           + std::to_string(giac::lexer_translator().size()) + " " + std::to_string(giac::library_functions().size()) + " "
	           + std::to_string(giac::lexer_localization_map().size()) + " " + std::to_string(giac::back_lexer_localization_map().size()) + " [";
	for(int l : giac::lexer_localization_vector()) o += std::to_string(l) + ",";
	return o + "]";
}

// "state" (the tests): the settings, the variables and the functions the lexer knows, as text
static string shown(int v) { return std::to_string(v); }
static string shown(bool v) { return v ? "1" : "0"; }
static string shown(char v) { return std::to_string((int) v); }
static string shown(unsigned short v) { return std::to_string(v); }
static string shown(unsigned v) { return std::to_string(v); }
static string shown(double v) { char b[40]; snprintf(b, sizeof b, "%.17g", v); return b; }
static string shown(float v) { return shown((double) v); }
static string shown(const giac::vecteur &v) { return giac::gen(v).print(ctx); }
static string shown(const giac::gen &v) { return v.print(ctx); }
static string shown(const std::vector<int> &v) { string o; for(int i : v) o += std::to_string(i) + ","; return o; }
static string shown(const std::vector<std::vector<int> > &v) { string o; for(const std::vector<int> &w : v) o += "[" + shown(w) + "]"; return o; }
static string shown(const string &v) { return v; }
static string shown(const giac::logo_turtle &u) {
	return shown(u.x) + " " + shown(u.y) + " " + shown(u.theta) + " " + shown(u.visible) + shown(u.mark) + shown(u.direct) + " " + shown(u.color)
	       + " " + shown(u.turtle_width) + " " + shown(u.radius) + " " + shown(u.s);
}
static string shown(const std::vector<giac::logo_turtle> &v) {
	string o = std::to_string(v.size());
	for(const giac::logo_turtle &u : v) o += ";" + shown(u);
	return o;
}
static string state_json() {
	giac::global *g = ctx->globalptr;
	string o = "\"settings\":{";
#define SHOW(f) o += jstr(#f) + ":" + jstr(shown(g->f)) + ",";
	GIAC_SETTINGS(SHOW)
#undef SHOW
#define PSHOW(f) o += jstr("process." #f) + ":" + jstr(shown(giac::f)) + ",";
	GIAC_PROCESS(PSHOW)
#undef PSHOW
	if(g->_debug_ptr) {
#define DSHOW(f) o += jstr("debug." #f) + ":" + jstr(shown(g->_debug_ptr->f)) + ",";
		GIAC_DEBUG(DSHOW)
#undef DSHOW
	}
	o += jstr("process.pixels") + ":" + jstr(shown(giac::get_pixel_v())) + "," + jstr("context.plots") + ":" + jstr(shown(giac::history_plot(ctx))) + ",";
	o.pop_back();
	const giac::unary_function_abstract *pw = giac::at_pow->ptr();
	char pp[32];
	snprintf(pp, sizeof pp, "%p", (void *) pw->printsommet);
	o += ",\"pow\":" + jstr(string(pw->s ? pw->s : "") + " " + pp) + "},\"variables\":{";
	bool first = true;
	for(const auto &v : *ctx->tabptr) {
		string s = v.second.print(ctx);
		if(s.size() > 2000) s = s.substr(0, 2000) + "…";
		o += string(first ? "" : ",") + jstr(v.first) + ":" + jstr(s);
		first = false;
	}
	return o + "},\"process\":" + jstr(process_mark());
}
// "functions" (the tests): the names of Giac's built-in functions and their other names (randseed for srand…)
static string functions_json() {
	std::vector<string> names;
	for(giac::charptr_gen *f = giac::builtin_lexer_functions_begin(); f != giac::builtin_lexer_functions_end(); ++f) if(f->first) names.push_back(f->first);
	for(const auto &a : giac::lexer_translator()) names.push_back(a.first);
	std::sort(names.begin(), names.end());
	names.erase(std::unique(names.begin(), names.end()), names.end());
	string o = "\"functions\":[";
	for(size_t i = 0; i < names.size(); i++) o += (i ? "," : "") + jstr(names[i]);
	o += "],\"refused\":[";  // ((2.2.1) the table of the functions refused: [name, why]; and its names that are no function here)
	for(size_t i = 0; i < N_REFUSED; i++) o += string(i ? "," : "") + "[" + jstr(GIAC_REFUSED[i].name) + "," + jstr(GIAC_REFUSED[i].why) + "]";
	o += "],\"refused_unknown\":[";
	for(size_t i = 0; i < refused_unknown.size(); i++) o += (i ? "," : "") + jstr(refused_unknown[i]);
	return o + "]";
}

static void run_job(Job &j) {
	Settings kept(ctx);       // put back when the job ends, whatever way
	Variables vars(ctx);      // (those of the rules kept as the job left them)
	string mark = process_mark();
	std::ostringstream log;
	giac::logptr(&log, ctx);
	long t0 = now_ms();
	try {
		giac::ctrl_c = false;
		giac::interrupted = false;
		giac::first_error_line(0, ctx);
		giac::gen g(j.expr, ctx);
		if(giac::first_error_line(ctx) > 0) {
			j.error = "Syntax error at line " + std::to_string(giac::first_error_line(ctx)) + " near " + giac::error_token_name(ctx);
		} else if(refused_in(g) >= 0) {
			long k = refused_in(g);
			j.code = "refused";
			j.name = GIAC_REFUSED[k].name;
			j.error = "The function " + j.name + " cannot be used in QCalc";
		} else if(keeps_something(g)) {
			j.error = GIAC_KEEPS;
		} else {
			giac::gen r;
			if(j.cmd == "approx") {
				int save = giac::decimal_digits(ctx);
				giac::decimal_digits(j.digits > 0 ? j.digits : 15, ctx);
				try { r = giac::evalf(giac::eval(g, 1, ctx), 1, ctx); } catch(...) { giac::decimal_digits(save, ctx); throw; }
				j.result = r.print(ctx);
				giac::decimal_digits(save, ctx);
			} else {
				r = giac::eval(g, 1, ctx);
				j.result = r.print(ctx);
			}
			if(giac::is_undef(r) && r.type == giac::_STRNG) { j.error = j.result; j.result.clear(); }
			else {
				j.ok = true;
				if(j.tex) j.texout = giac::gen2tex(r, ctx);
			}
		}
	} catch(const std::exception &e) {
		j.error = e.what();
	} catch(...) {
		j.error = "unknown error";
	}
	j.ms = now_ms() - t0;
	j.messages = log.str();
	giac::logptr(NULL, ctx);
	j.renew = process_mark() != mark;
}

static void *worker(void *) {
	giac::stack_check_init(STACK - (6u << 20));
	for(;;) {
		Job *j;
		{
			std::unique_lock<std::mutex> lk(mu);
			cv.wait(lk, [] { return job != NULL && !done; });
			j = job;
		}
		run_job(*j);
		{
			std::lock_guard<std::mutex> lk(mu);
			done = true;
		}
		cv.notify_all();
	}
	return NULL;
}

static bool start_worker() {
	pthread_attr_t a;
	pthread_attr_init(&a);
	pthread_attr_setstacksize(&a, STACK);
	pthread_t t;
	bool ok = pthread_create(&t, &a, worker, NULL) == 0;
	pthread_attr_destroy(&a);
	if(ok) pthread_detach(t);
	return ok;
}

// runs the job in the worker; false when it did not stop (the engine must exit)
static bool run_with_timeout(Job &j, long timeout_ms, bool &timed_out) {
	timed_out = false;
	std::unique_lock<std::mutex> lk(mu);
	job = &j;
	done = false;
	cv.notify_all();
	if(!cv.wait_for(lk, std::chrono::milliseconds(timeout_ms), [] { return done; })) {
		timed_out = true;
		giac::ctrl_c = true;
		giac::interrupted = true;
		if(!cv.wait_for(lk, std::chrono::milliseconds(2000), [] { return done; })) return false;
	}
	job = NULL;
	giac::ctrl_c = false;
	giac::interrupted = false;
	return true;
}

int main() {
	// stdout is the protocol's: whatever Giac prints to stdout goes to stderr
	int pfd = dup(1);
	dup2(2, 1);
	proto = fdopen(pfd, "w");
	if(!proto) return 1;
	ctx = new giac::context;
	make_refused(ctx);
	if(!start_worker()) { write_line("{\"id\":null,\"ok\":false,\"error\":\"no worker thread\"}"); return 1; }
	string line;
	char buf[1 << 16];
	for(;;) {
		line.clear();
		bool eof = true;
		while(fgets(buf, sizeof buf, stdin)) {
			eof = false;
			line += buf;
			if(!line.empty() && line.back() == '\n') break;
		}
		if(eof && line.empty()) break;
		while(!line.empty() && (line.back() == '\n' || line.back() == '\r')) line.pop_back();
		if(line.empty()) continue;
		Req r = parse(line);
		string head = "{\"id\":" + r.id;
		if(!r.ok) { write_line(head + ",\"ok\":false,\"error\":\"bad request\"}"); continue; }
		string cmd = r.s.count("cmd") ? r.s["cmd"] : "";
		if(cmd == "init") { write_line(head + ",\"ok\":true,\"engine\":" + jstr(string("Giac (") + GIAC_ENGINE_SOURCE + ")") + "}"); continue; }
		if(cmd == "reset") { delete ctx; ctx = new giac::context; write_line(head + ",\"ok\":true}"); continue; }
		if(cmd == "exit") { write_line(head + ",\"ok\":true}"); break; }
		if(cmd == "state") { write_line(head + ",\"ok\":true," + state_json() + "}"); continue; }
		if(cmd == "functions") { write_line(head + ",\"ok\":true," + functions_json() + "}"); continue; }
		if(cmd != "eval" && cmd != "approx") { write_line(head + ",\"ok\":false,\"error\":\"unknown command\"}"); continue; }
		Job j;
		j.cmd = cmd;
		j.expr = r.s.count("expr") ? r.s["expr"] : "";
		j.tex = r.b.count("tex") && r.b["tex"];
		j.digits = r.n.count("digits") ? (int) r.n["digits"] : 0;
		if(j.digits > 200000) j.digits = 200000;
		long timeout = r.n.count("timeout") ? (long) r.n["timeout"] : 10000;
		if(timeout < 50) timeout = 50;
		if(timeout > 600000) timeout = 600000;
		if(j.expr.empty()) { write_line(head + ",\"ok\":false,\"error\":\"expr missing\"}"); continue; }
		bool timed_out = false;
		bool stopped = run_with_timeout(j, timeout, timed_out);
		string out = head;
		if(!stopped) {
			write_line(out + ",\"ok\":false,\"error\":\"timeout\",\"timeout\":true,\"restart\":true}");
			fflush(proto);
			_exit(4);
		}
		if(timed_out) out += ",\"ok\":false,\"error\":\"timeout\",\"timeout\":true";
		else if(j.ok) {
			out += ",\"ok\":true,\"result\":" + jstr(j.result);
			if(j.tex) out += ",\"tex\":" + jstr(j.texout);
		} else {
			out += ",\"ok\":false,\"error\":" + jstr(j.error);
			if(!j.code.empty()) out += ",\"code\":" + jstr(j.code) + ",\"name\":" + jstr(j.name);
		}
		out += ",\"ms\":" + std::to_string(j.ms);
		if(!j.messages.empty()) out += ",\"messages\":" + jstr(j.messages.size() > 4000 ? j.messages.substr(0, 4000) : j.messages);
		if(j.renew) {  // (what the process keeps changed: a new engine for the next request)
			write_line(out + ",\"restart\":true}");
			fflush(proto);
			_exit(0);
		}
		write_line(out + "}");
	}
	fflush(proto);
	_exit(0);
}
