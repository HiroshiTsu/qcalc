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
// An error: {"id":2,"ok":false,"error":"..."}. A request that has not ended in its time (default 10 s, at most 600 s): Giac is
// asked to stop (ctrl_c, as Xcas does) and the reply has "timeout":true; one that has not stopped 2 s later: the reply also has
// "restart":true and the engine exits at once (its state may not be safe: the app starts a new one, as for qalc-engine).
// The numbers stay text both ways: nothing is turned into a double here.
#include "giac.h"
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
static bool rule_name(const giac::gen &n) {
	if(n.type != giac::_IDNT || !n._IDNTptr->id_name) return false;
	const char *s = n._IDNTptr->id_name;
	return !strncmp(s, "qr_", 3) || !strncmp(s, "qcalc_", 6);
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
	   || g.is_symb_of_sommet(giac::at_additionally)) return true;
	return keeps_something(g._SYMBptr->feuille, depth + 1);
}

static void run_job(Job &j) {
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
		write_line(out + "}");
	}
	fflush(proto);
	_exit(0);
}
