// giac-engine: Giac, the computer algebra system of Xcas (GPL v3 or later), as a child process of the app, as qalc-engine is for
// libqalculate (2.1.0: spike/cas-giac, PoC-3 of handoff/plan/next-gen-plan.md; in the app from feature/cas-giac, D-018 to D-020:
// app/jniLibs/arm64-v8a/libgiacengine.so, made by build-giac.sh, run by GiacEngine.java).
//
// One JSON object per line on stdin, one reply per line on stdout (nothing else is written there: what Giac prints goes to stderr).
//   {"id":1,"cmd":"init"}                       -> {"id":1,"ok":true,"engine":"Giac (geogebra/giac 0e1782df)"}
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
#define GIAC_ENGINE_SOURCE "geogebra/giac 0e1782df"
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

static string jstr(const string &s) {
	string o = "\"";
	for(unsigned char c : s) {
		if(c == '"') o += "\\\"";
		else if(c == '\\') o += "\\\\";
		else if(c == '\n') o += "\\n";
		else if(c == '\r') o += "\\r";
		else if(c == '\t') o += "\\t";
		else if(c < 0x20) { char b[8]; snprintf(b, sizeof b, "\\u%04x", c); o += b; }
		else o += (char) c;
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
static bool rule_name(const char *s);
static bool rule_name(const giac::gen &n) { return n.type == giac::_IDNT && rule_name(n._IDNTptr->id_name); }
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
// giac::global (all but its pointers, the parser's state, the time and the random generator), those of the process that cas_setup also
// sets, and how a power prints (printpow, for the whole process). What Giac keeps for the whole process and that cannot be put back from here (the languages of its keywords, add_language: then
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
struct Settings {
#define FIELD(f) decltype(giac::global::f) f;
	GIAC_SETTINGS(FIELD)
#undef FIELD
	int threads, recursion, debug, eval_level;
	giac::global *g;
	giac::unary_function_abstract *pw;  // (how a power prints: printpow(0) made the rules print pow(x,2) for the whole process)
	decltype(pw->printsommet) pw_print;
	const char *pw_s;
	explicit Settings(giac::context *c) : g(c->globalptr), pw(const_cast<giac::unary_function_abstract *>(giac::at_pow->ptr())) {
#define SAVE(f) f = g->f;
		GIAC_SETTINGS(SAVE)
#undef SAVE
		threads = giac::threads; recursion = giac::MAX_RECURSION_LEVEL; debug = giac::debug_infolevel; eval_level = giac::DEFAULT_EVAL_LEVEL;
		pw_print = pw->printsommet; pw_s = pw->s;
	}
	~Settings() {
#define BACK(f) g->f = f;
		GIAC_SETTINGS(BACK)
#undef BACK
		giac::threads = threads; giac::MAX_RECURSION_LEVEL = recursion; giac::debug_infolevel = debug; giac::DEFAULT_EVAL_LEVEL = eval_level;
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
static string shown(double v) { char b[40]; snprintf(b, sizeof b, "%.17g", v); return b; }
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
	o += "\"threads\":" + jstr(shown(giac::threads)) + ",\"recursion\":" + jstr(shown(giac::MAX_RECURSION_LEVEL)) + ",\"debug\":"
	     + jstr(shown(giac::debug_infolevel)) + ",\"eval_level\":" + jstr(shown(giac::DEFAULT_EVAL_LEVEL));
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
		} else out += ",\"ok\":false,\"error\":" + jstr(j.error);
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
