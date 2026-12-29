// qalc-engine: a small line-based JSON bridge between the Android UI and
// libqalculate (the official Qalculate! calculation engine).
//
// Protocol: one JSON object per line on stdin, one JSON object per line on stdout.
//   {"id":1,"cmd":"calc","expr":"5 km to mi","opts":{...},"timeout":5000,"store":true}
//   {"id":2,"cmd":"plot","exprs":["sin(x)"],"min":"-10","max":"10","steps":300,"var":"x"}
//   {"id":11,"cmd":"plot3d","exprs":["sin(x) cos(y)"],"xmin":"-5","xmax":"5","ymin":"-5","ymax":"5","nx":41,"ny":41}
//   {"id":3,"cmd":"catalog","kind":"functions"|"variables"|"units"}
//   {"id":4,"cmd":"rates_info"} / {"id":5,"cmd":"rates_reload"}
//   {"id":6,"cmd":"define_var","name":"r","value":"5 cm"}
//   {"id":7,"cmd":"define_func","name":"f","expr":"x^2 + y"}
//   {"id":8,"cmd":"delete_def","kind":"variable"|"function","name":"r"}
//   {"id":9,"cmd":"user_defs"}
//   {"id":10,"cmd":"set_ans","expr":"1/3","precision":200000}   (the app restores "ans" in a new engine process; "precision":
//                                                the digits of that line, 2.0.1; "approx":true for the decimal of an approximate
//                                                line without an exact form, 2.1.0; "keep":true: the event "ans" follows, as after
//                                                a calculation, 2.1.0)
//   {"id":12,"cmd":"unstore"}  (2.1.0, B-10 H08: the value the last calculation with "store" kept taken back, ans … ans5 as they were
//                                before it; once, and not after a set_ans. Reply "unstored":true or false; the event "ans" follows)
//   "input":true in calc: the reply has "input", the text to insert the result (1.15.0, a line of the history edited)
//
// After a calculation with "store":true, an event line follows the reply:
//   {"event":"ans","id":<id of that calculation>,"value":"<ans, re-readable>","input":"<text to insert>"}
//
// License: GPL-2.0-or-later (same as libqalculate).

#include <algorithm>
#include <functional>
#include <memory>
#include <libqalculate/qalculate.h>
#include <libxml/parser.h>

#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <ctime>
#include <fcntl.h>
#include <iostream>
#include <map>
#include <string>
#include <sys/stat.h>
#include <sys/types.h>
#include <unistd.h>
#include <vector>
#include <gmp.h>
#include <atomic>
#include <mutex>
#include <thread>
#include <exception>

#ifndef QALC_ENGINE_VERSION
#define QALC_ENGINE_VERSION "unknown"
#endif

using std::string;
using std::vector;

// libqalculate helpers that are exported by the library but not declared in the installed headers
void fix_user_function_expression(std::string &str, const EvaluationOptions &eo);
bool convert_for_time_format(MathStructure &m, const EvaluationOptions &eo, bool top);
int has_information_unit(const MathStructure &m, bool top);

static long now_ms() {
	struct timespec ts;
	clock_gettime(CLOCK_MONOTONIC, &ts);
	return (long) ts.tv_sec * 1000L + ts.tv_nsec / 1000000L;
}

// ------------------------------------------------------------ output/watchdog
// Some libqalculate operations (huge GMP/MPFR computations) never check the abort flag,
// so a time limit alone cannot guarantee an answer. The watchdog answers the pending
// request itself and exits; the app starts a fresh engine for the next request.
static std::mutex out_mutex;
static std::atomic<long> wd_deadline(0);
static string wd_id = "null";
// ((2.2.0, SAN-01, D-060) the error of the reply for a command that is not a calculation (empty: the reply of a calculation stopped)
static string wd_error;
// Replies go to a private copy of stdout; anything libqalculate prints by itself (it has a few
// debug prints) goes to stderr instead, so that it can never mix with the replies (see main()).
static FILE *proto = stdout;

static void write_line(const string &s) {
	std::lock_guard<std::mutex> lock(out_mutex);
	fwrite(s.data(), 1, s.size(), proto);
	fputc('\n', proto);
	fflush(proto);
	wd_deadline = 0;
}

// An exception that escapes (also from libqalculate's calculation thread, e.g. std::bad_alloc
// for a gigantic matrix) answers the pending request instead of killing the engine silently,
// so that the app does not resend the same request to a fresh engine.
static void on_terminate() {
	if(out_mutex.try_lock()) {
		string s = "{\"id\":" + wd_id + ",\"ok\":false,\"error\":\"Not enough memory for the calculation\",\"restart\":true}\n";
		fwrite(s.data(), 1, s.size(), proto);
		fflush(proto);
	}
	_exit(5);
}

// (2.3.0, NG-445) The memory of a calculation that never stops asking for more: Android ends the engine, or the app, when the phone has none left, and nothing says why. The engine
// ends itself first, with the same words. (GMP, which MPFR and Arb use too, only aborts when it is given none.)
static void *gmp_new(size_t n) { void *p = malloc(n); if(!p) on_terminate(); return p; }
static void *gmp_more(void *old, size_t, size_t n) { void *p = realloc(old, n); if(!p) on_terminate(); return p; }
static void gmp_free(void *p, size_t) { free(p); }

// a third of the phone's memory, 1 to 3 GB (QALC_MEMORY_MB: for the tests)
static size_t memory_limit() {
	const char *mb = getenv("QALC_MEMORY_MB");
	if(mb && atoi(mb) > 0) return (size_t) atoi(mb) << 20;
	const size_t all = (size_t) sysconf(_SC_PHYS_PAGES) * (size_t) sysconf(_SC_PAGESIZE), gb = (size_t) 1 << 30;
	return all / 3 < gb ? gb : (all / 3 > 3 * gb ? 3 * gb : all / 3);
}
static size_t number_after(const char *file, const char *word, int nth) {
	char b[512];
	int f = open(file, O_RDONLY);
	if(f < 0) return 0;
	ssize_t n = read(f, b, sizeof(b) - 1);
	close(f);
	if(n <= 0) return 0;
	b[n] = 0;
	const char *p = word ? strstr(b, word) : b;
	if(!p) return 0;
	if(word) p += strlen(word);
	char *e = NULL;
	for(; nth > 0; nth--) { strtoull(p, &e, 10); if(e == p) return 0; p = e; }
	return (size_t) strtoull(p, NULL, 10);
}
static bool memory_used_up() {
	static const size_t limit = memory_limit(), page = (size_t) sysconf(_SC_PAGESIZE);
	const size_t used = number_after("/proc/self/statm", NULL, 1) * page;
	if(used > limit) return true;
	if(used < limit / 2) return false;
	// (large, and the phone has less than 150 MB for all the others)
	const size_t left = number_after("/proc/meminfo", "MemAvailable:", 0);
	return left > 0 && left < 150 * 1024;
}

static void watchdog() {
	while(true) {
		usleep(50000);
		long d = wd_deadline.load();
		if(d > 0 && memory_used_up()) {
			std::lock_guard<std::mutex> lock(out_mutex);
			if(wd_deadline.load() != d) continue;
			string s = "{\"id\":" + wd_id + ",\"ok\":false,\"error\":\"Not enough memory for the calculation\",\"restart\":true}\n";
			fwrite(s.data(), 1, s.size(), proto);
			fflush(proto);
			_exit(5);
		}
		if(d <= 0 || now_ms() < d) continue;
		std::lock_guard<std::mutex> lock(out_mutex);
		if(wd_deadline.load() != d) continue;
		string s = wd_error.empty()
		           ? "{\"id\":" + wd_id + ",\"ok\":true,\"result\":\"\",\"parsed\":\"\",\"approx\":false,\"comparison\":false,\"timeout\":true,\"restart\":true,\"messages\":[]}\n"
		           : "{\"id\":" + wd_id + ",\"ok\":false,\"error\":\"" + wd_error + "\",\"code\":\"timeout\",\"timeout\":true,\"restart\":true}\n";
		fwrite(s.data(), 1, s.size(), proto);
		fflush(proto);
		_exit(3);
	}
}


// ---------------------------------------------------------------- JSON input
struct JVal {
	enum Type { NUL, BOOL, NUM, STR, ARR, OBJ } t = NUL;
	bool b = false;
	double n = 0;
	string s;
	vector<JVal> a;
	std::map<string, JVal> o;
	const JVal *get(const string &k) const {
		if(t != OBJ) return NULL;
		std::map<string, JVal>::const_iterator it = o.find(k);
		return it == o.end() ? NULL : &it->second;
	}
	string str(const string &k, const string &def = "") const {
		const JVal *v = get(k);
		return (v && v->t == STR) ? v->s : def;
	}
	double num(const string &k, double def) const {
		const JVal *v = get(k);
		return (v && v->t == NUM) ? v->n : def;
	}
	bool boolean(const string &k, bool def) const {
		const JVal *v = get(k);
		return (v && v->t == BOOL) ? v->b : def;
	}
	// double -> int without undefined behaviour for NaN/huge values
	int integer(const string &k, int def, int lo, int hi) const {
		double d = num(k, def);
		if(!(d == d)) return def;
		if(d < lo) return lo;
		if(d > hi) return hi;
		return (int) d;
	}
};

struct JParser {
	const char *p, *e;
	bool ok;
	JParser(const string &s) : p(s.c_str()), e(s.c_str() + s.size()), ok(true) {}
	void ws() { while(p < e && (*p == ' ' || *p == '\t' || *p == '\r' || *p == '\n')) p++; }
	static void put_utf8(string &out, unsigned long cp) {
		if(cp < 0x80) out += (char) cp;
		else if(cp < 0x800) { out += (char) (0xC0 | (cp >> 6)); out += (char) (0x80 | (cp & 0x3F)); }
		else if(cp < 0x10000) { out += (char) (0xE0 | (cp >> 12)); out += (char) (0x80 | ((cp >> 6) & 0x3F)); out += (char) (0x80 | (cp & 0x3F)); }
		else { out += (char) (0xF0 | (cp >> 18)); out += (char) (0x80 | ((cp >> 12) & 0x3F)); out += (char) (0x80 | ((cp >> 6) & 0x3F)); out += (char) (0x80 | (cp & 0x3F)); }
	}
	bool hex4(unsigned long &v) {
		if(e - p < 4) return false;
		v = 0;
		for(int i = 0; i < 4; i++) {
			char c = *p++;
			v <<= 4;
			if(c >= '0' && c <= '9') v |= c - '0';
			else if(c >= 'a' && c <= 'f') v |= c - 'a' + 10;
			else if(c >= 'A' && c <= 'F') v |= c - 'A' + 10;
			else return false;
		}
		return true;
	}
	bool parse_string(string &out) {
		if(p >= e || *p != '"') return false;
		p++;
		while(p < e && *p != '"') {
			if(*p == '\\') {
				p++;
				if(p >= e) return false;
				char c = *p++;
				switch(c) {
					case '"': out += '"'; break;
					case '\\': out += '\\'; break;
					case '/': out += '/'; break;
					case 'b': out += '\b'; break;
					case 'f': out += '\f'; break;
					case 'n': out += '\n'; break;
					case 'r': out += '\r'; break;
					case 't': out += '\t'; break;
					case 'u': {
						unsigned long cp;
						if(!hex4(cp)) return false;
						if(cp >= 0xD800 && cp <= 0xDBFF) {
							unsigned long lo = 0;
							const char *save = p;
							if(e - p >= 6 && p[0] == '\\' && p[1] == 'u') { p += 2; if(!hex4(lo)) return false; }
							if(lo >= 0xDC00 && lo <= 0xDFFF) cp = 0x10000 + ((cp - 0xD800) << 10) + (lo - 0xDC00);
							else { cp = 0xFFFD; p = save; }  // unpaired: keep what follows
						} else if(cp >= 0xDC00 && cp <= 0xDFFF) {
							cp = 0xFFFD;
						}
						put_utf8(out, cp);
						break;
					}
					default: return false;
				}
			} else {
				out += *p++;
			}
		}
		if(p >= e) return false;
		p++;
		return true;
	}
	bool parse(JVal &v, int depth = 0) {
		if(depth > 32) return false;
		ws();
		if(p >= e) return false;
		if(*p == '{') {
			p++;
			v.t = JVal::OBJ;
			ws();
			if(p < e && *p == '}') { p++; return true; }
			while(true) {
				ws();
				string k;
				if(!parse_string(k)) return false;
				ws();
				if(p >= e || *p != ':') return false;
				p++;
				JVal child;
				if(!parse(child, depth + 1)) return false;
				v.o[k] = child;
				ws();
				if(p < e && *p == ',') { p++; continue; }
				if(p < e && *p == '}') { p++; return true; }
				return false;
			}
		} else if(*p == '[') {
			p++;
			v.t = JVal::ARR;
			ws();
			if(p < e && *p == ']') { p++; return true; }
			while(true) {
				JVal child;
				if(!parse(child, depth + 1)) return false;
				v.a.push_back(child);
				ws();
				if(p < e && *p == ',') { p++; continue; }
				if(p < e && *p == ']') { p++; return true; }
				return false;
			}
		} else if(*p == '"') {
			v.t = JVal::STR;
			return parse_string(v.s);
		} else if(e - p >= 4 && strncmp(p, "true", 4) == 0) {
			p += 4; v.t = JVal::BOOL; v.b = true; return true;
		} else if(e - p >= 5 && strncmp(p, "false", 5) == 0) {
			p += 5; v.t = JVal::BOOL; v.b = false; return true;
		} else if(e - p >= 4 && strncmp(p, "null", 4) == 0) {
			p += 4; v.t = JVal::NUL; return true;
		} else {
			// only the JSON number grammar (strtod would also accept 0x10, nan, inf)
			const char *q = p;
			if(q < e && *q == '-') q++;
			if(q >= e || *q < '0' || *q > '9') return false;
			while(q < e && ((*q >= '0' && *q <= '9') || *q == '.' || *q == 'e' || *q == 'E' || *q == '+' || *q == '-')) q++;
			string num(p, q - p);
			char *end = NULL;
			v.n = strtod(num.c_str(), &end);
			if(!end || *end != '\0' || !std::isfinite(v.n)) return false;
			p = q;
			v.t = JVal::NUM;
			return true;
		}
	}
};

// --------------------------------------------------------------- JSON output
static string jstr(const string &s) {
	string o = "\"";
	for(size_t i = 0; i < s.size(); i++) {
		unsigned char c = (unsigned char) s[i];
		switch(c) {
			case '"': o += "\\\""; break;
			case '\\': o += "\\\\"; break;
			case '\n': o += "\\n"; break;
			case '\r': o += "\\r"; break;
			case '\t': o += "\\t"; break;
			default:
				if(c < 0x20) {
					char buf[8];
					snprintf(buf, sizeof(buf), "\\u%04x", c);
					o += buf;
				} else if(c == 0xE2 && i + 2 < s.size() && (unsigned char) s[i + 1] == 0x80 && ((unsigned char) s[i + 2] == 0xA8 || (unsigned char) s[i + 2] == 0xA9)) {
					// U+2028 / U+2029 are not valid inside older JavaScript string literals
					o += ((unsigned char) s[i + 2] == 0xA8) ? "\\u2028" : "\\u2029";
					i += 2;
				} else {
					o += (char) c;
				}
		}
	}
	o += "\"";
	return o;
}

static string jnum(double d) {
	if(!std::isfinite(d)) return "null";
	char buf[40];
	snprintf(buf, sizeof(buf), "%.17g", d);
	return buf;
}

struct JOut {
	string s;
	bool first;
	JOut() : s("{"), first(true) {}
	JOut &raw(const string &k, const string &v) {
		if(!first) s += ",";
		first = false;
		s += jstr(k);
		s += ":";
		s += v;
		return *this;
	}
	JOut &str(const string &k, const string &v) { return raw(k, jstr(v)); }
	JOut &num(const string &k, double v) { return raw(k, jnum(v)); }
	JOut &boolean(const string &k, bool v) { return raw(k, v ? "true" : "false"); }
	string done() { return s + "}"; }
};

// ------------------------------------------------------------------ helpers
static KnownVariable *vans[5];

static void mkdirs(const string &path) {
	string cur;
	for(size_t i = 0; i < path.size(); i++) {
		cur += path[i];
		if((path[i] == '/' && i > 0) || i + 1 == path.size()) mkdir(cur.c_str(), 0700);
	}
}

// libqalculate 5.13.2 leaves one beginTemporaryStopMessages() open when it has solved a definite
// integral with an infinite limit (MathStructure::integrate(), the containsInfinity() branch
// returns without endTemporaryStopMessages()). From then on every warning and error would be held
// back for the rest of the session, in qalc as well: "integrate(e^(−x^2), −∞, ∞)", then "1/0"
// shows no "Division by zero". No stop is meant to be open between two commands or when the
// messages of a command are collected, so stops that are still open are closed here.
// release: hand the messages that were held back to the message list (they belong to the
// calculation that has just finished) instead of dropping them.
static void close_message_stops(bool release) {
	for(int i = 0; i < 100000; i++) {
		if(CALCULATOR->endTemporaryStopMessages(NULL, NULL, release ? MESSAGE_ERROR + 1 : -1) < 0) break;
	}
}

// (whole_words) a message of libqalculate that says that a word of the text was not read
static bool says_unread(const string &t) {
	return t.find("not a valid variable/function/unit") != string::npos || t.compare(0, 27, "Error(s) in unit expression") == 0;
}
// The refusal of a text with such a word. The page needs no message to be taken apart: "unread" of the reply is the word, "definition" the name of the definition it is in
// (none: the text itself). Nothing is answered, kept or defined.
static string g_unread, g_unread_in;
static string refuse_unread(const string &message, const string &definition = "") {
	const size_t a = message.find('"'), b = a == string::npos ? a : message.find('"', a + 1);
	g_unread = b == string::npos ? "?" : message.substr(a + 1, b - a - 1);  // (the unit after "to" is not always named)
	g_unread_in = definition;
	return definition.empty() ? message : "The definition of \"" + definition + "\" cannot be read: " + message;
}
// ((2.3.1) A message of libqalculate that has the type of an error with an answer that is right: the note on dB, bel and Np, given with every sum and product of them (warn_ratio_units). Taken as
// an error the page showed no answer to 5 dB, and ans stayed what it was before. It is a warning here
static bool is_error(CalculatorMessage *m) {
	return m->type() == MESSAGE_ERROR && m->message().compare(0, 29, "Logarithmic ratio units are t") != 0;
}
// unread: gets the first message that says that a word was not read; error: whether one of them is an error (the page shows no answer then, and keeps no line)
static string collect_messages(string *unread = nullptr, bool *error = nullptr) {
	close_message_stops(true);
	string out = "[";
	bool first = true;
	for(CalculatorMessage *m = CALCULATOR->message(); m; m = CALCULATOR->nextMessage()) {
		if(unread && unread->empty() && says_unread(m->message())) *unread = m->message();
		if(error && is_error(m)) *error = true;
		if(!first) out += ",";
		first = false;
		const char *type = is_error(m) ? "error" : (m->type() == MESSAGE_INFORMATION ? "info" : "warning");
		out += "{\"type\":\"";
		out += type;
		out += "\",\"text\":";
		out += jstr(m->message());
		out += "}";
	}
	out += "]";
	CALCULATOR->clearMessages();
	return out;
}

// Cut a UTF-8 string to at most max_bytes without splitting a character.
static bool truncate_utf8(string &s, size_t max_bytes) {
	if(s.size() <= max_bytes) return false;
	size_t n = max_bytes;
	while(n > 0 && ((unsigned char) s[n] & 0xC0) == 0x80) n--;
	s.resize(n);
	s += "…";
	return true;
}

// The end of a long text: at most max_bytes, starting at the beginning of a character.
static string utf8_tail(const string &s, size_t max_bytes) {
	if(s.size() <= max_bytes) return s;
	size_t from = s.size() - max_bytes;
	while(from < s.size() && ((unsigned char) s[from] & 0xC0) == 0x80) from++;
	return s.substr(from);
}

// How many characters (code points) and how many decimal digits a UTF-8 text has.
static size_t utf8_chars(const string &s) {
	size_t n = 0;
	for(size_t i = 0; i < s.size(); i++) if(((unsigned char) s[i] & 0xC0) != 0x80) n++;
	return n;
}
static size_t count_digits(const string &s) {
	size_t n = 0;
	for(size_t i = 0; i < s.size(); i++) if(s[i] >= '0' && s[i] <= '9') n++;
	return n;
}

// ((2.2.1, answer-text) The text of an answer that is read again (#n, ans, the memory, an answer put into the field) is not the text that
// is shown: no name in it may mean something else, or nothing, when it is read. The names of one sign that the page reads as a letter (γ, θ(, δ(, φ(, ℑ(, R_☉)
// are given by their own names: euler, heaviside(, im(, solar_radius. Until then the page had a table of them (fromAnswer in core/src/lex.ts, NG-113,
// NG-123), which is now only for the lines kept by 2.2.0 and before. arg: ° alone is not to be used either (x / °, where no number is before it).
static bool can_be_read(const char *name, void *arg) {
	static const char *const OF_A_LETTER[] = {"Γ", "Σ", "Π", "∑", "∏", "∫", "ℑ", "ℜ", "☉", "ℏ", "ƛ", "\xCC\x84", "primeπ"};
	for(const char *c : OF_A_LETTER) if(strstr(name, c)) return false;
	// (a small Greek letter: α is the fine-structure constant there, an unknown on the page; not μ, the prefix, nor π)
	for(const char *c = name; *c; c++) if((c[0] == '\xCE' && (unsigned char) c[1] >= 0xB1 && (unsigned char) c[1] <= 0xBF && c[1] != '\xBC') || (c[0] == '\xCF' && (unsigned char) c[1] >= 0x81 && (unsigned char) c[1] <= 0x89)) return false;
	return !arg || strcmp(name, "°") != 0;
}
// is there a unit in m whose name, as it is written, is that of something else? aC is read as abcoulomb, not attocoulomb; e as the number e, not the unit
static bool unit_name_taken(const MathStructure &m, bool abbreviated) {
	if(m.isUnit()) {
		const string name = m.unit()->preferredDisplayName(abbreviated, true, false, false, can_be_read, NULL).formattedName(TYPE_UNIT, true, true, false, true, true); // (as it is written: e of e_unit)
		string full = name;
		// (25 min: the name of a function is one only before a bracket)
		if(m.prefix()) full = m.prefix()->preferredDisplayName(abbreviated, true, false, false, can_be_read, NULL).name + name;
		const ExpressionItem *it = CALCULATOR->getActiveExpressionItem(full);
		if((it && it != m.unit() && it->type() != TYPE_FUNCTION) || CALCULATOR->getActiveVariable(full)) return true;
	}
	for(size_t i = 0; i < m.size(); i++) if(unit_name_taken(m[i], abbreviated)) return true;
	return false;
}
// ("x / °", "(°": a degree with no number before it)
static bool degree_alone(const string &t) {
	for(size_t i = t.find("°"); i != string::npos; i = t.find("°", i + 2)) {
		if(i + 2 < t.size() && (t[i + 2] == 'C' || t[i + 2] == 'F' || t[i + 2] == 'R')) continue;
		size_t j = i;
		while(j > 0 && t[j - 1] == ' ') j--;
		if(j == 0 || strchr("/(,;+[", t[j - 1]) || (j >= 2 && t.compare(j - 2, 2, "×") == 0) || (j >= 3 && t.compare(j - 3, 3, SIGN_MINUS) == 0)) return true;
	}
	return false;
}

// How many zeros the smallest number of a value has after the decimal point, at least (0: none is that small)
static int zeros_in(const Number &nr) {
	long e = 0; // (the power of two)
	if(nr.isRational()) {
		if(!nr.isZero()) e = (long) mpz_sizeinbase(mpq_numref(nr.internalRational()), 2) - (long) mpz_sizeinbase(mpq_denref(nr.internalRational()), 2) - 1;
	} else if(nr.isFloatingPoint()) {
		if(mpfr_regular_p(nr.internalLowerFloat())) e = mpfr_get_exp(nr.internalLowerFloat());
		if(mpfr_regular_p(nr.internalUpperFloat())) e = std::min(e, (long) mpfr_get_exp(nr.internalUpperFloat()));
	}
	const int n = e < 0 ? (int) std::min(-e * 0.30103 + 1, 1.99e9) : 0; // (max_decimals is an int)
	return nr.hasImaginaryPart() ? std::max(n, zeros_in(nr.imaginaryPart())) : n;
}
static int zeros_in(const MathStructure &m) {
	int n = m.isNumber() ? zeros_in(m.number()) : 0;
	for(size_t i = 0; i < m.size(); i++) n = std::max(n, zeros_in(m[i]));
	return n;
}

// A value as text that can be typed back into an expression: decimal, or a fraction when a
// decimal would not be exact, no digit grouping, and all digits of exact numbers.
static string print_input(const MathStructure &value) {
	// ((2.2.1, BR-3) an exact decimal that ends, with a denominator of more than 4,096 bits: its digits and the power of ten (7E−50000), exact
	// too. All its zeros were written (10^-300000: 300,000 characters, 4 s on a PC and 18 s under qemu, after the reply of =)
	if(value.isNumber() && value.number().isRational() && !value.number().isApproximate() && mpz_sizeinbase(mpq_denref(value.number().internalRational()), 2) > 4096) {
		const mpq_t &q = value.number().internalRational();
		mpz_t d, f;
		mpz_init_set(d, mpq_denref(q));
		mpz_init_set_ui(f, 2);
		const unsigned long twos = mpz_remove(d, d, f);
		mpz_set_ui(f, 5);
		const unsigned long fives = mpz_remove(d, d, f);
		const bool ends = mpz_cmp_ui(d, 1) == 0;
		string s;
		if(ends) {
			mpz_ui_pow_ui(f, twos > fives ? 5 : 2, twos > fives ? twos - fives : fives - twos);
			mpz_mul(f, f, mpq_numref(q));
			const bool minus = mpz_sgn(f) < 0;
			mpz_abs(f, f);
			char *c = mpz_get_str(NULL, 10, f);
			s = string(minus ? SIGN_MINUS : "") + c + "E" SIGN_MINUS + std::to_string(twos > fives ? twos : fives);
			free(c);
		}
		mpz_clear(d);
		mpz_clear(f);
		if(ends) return s;
	}
	PrintOptions po;
	po.base = 10;
	po.number_fraction_format = FRACTION_DECIMAL_EXACT; // 1.524 and 1/3, never rounded
	po.restrict_fraction_length = false;
	po.digit_grouping = DIGIT_GROUPING_NONE;
	po.interval_display = INTERVAL_DISPLAY_SIGNIFICANT_DIGITS;
	po.min_exp = value.isApproximate() ? EXP_PRECISION : EXP_NONE;
	po.exp_display = EXP_UPPERCASE_E;
	po.use_unicode_signs = true;
	po.multiplication_sign = MULTIPLICATION_SIGN_X;
	po.division_sign = DIVISION_SIGN_SLASH;
	po.spacious = true;
	po.short_multiplication = true;
	po.abbreviate_names = true;
	po.use_unit_prefixes = true;
	po.spell_out_logical_operators = true;
	po.can_display_unicode_string_function = &can_be_read;
	// (RT-3, 2.3.1: an amount of money that is approximate, by a rate, is written with 4 decimals at most where no limit of them is set: 5 JPY to USD went on as $0.0319, and #n × 3 was ¥15.0136)
	// ((2.3.1, D-228) the limit is past the last digit of the smallest number: π·10^-5030 kg went on without its last 26 digits of 6,000)
	po.use_max_decimals = true;
	po.max_decimals = CALCULATOR->getPrecision() + 5000 + zeros_in(value);
	MathStructure m(value);
	// (the constant of an integral is written 'C', and the coulomb C: ∫ (2 C) dx is 2x C + 'C', and #n and M+ use each as it is, 2.3.0, NG-576)
	Variable *vc = CALCULATOR->getVariableById(VARIABLE_ID_C);
	if(vc && m.contains(MathStructure(vc), true) > 0) m.replace(MathStructure(vc), MathStructure("C", true));
	m.format(po);
	if(unit_name_taken(m, true)) {
		po.abbreviate_names = false;
		if(unit_name_taken(m, false)) po.use_reference_names = true; // (e_unit, planck_unit: e and planck are constants)
	}
	string s = m.print(po);
	if(degree_alone(s)) {
		po.can_display_unicode_string_arg = (void*) "°";
		s = m.print(po);
	}
	return s;
}

// Highest precision (significant digits) the app can ask for: as high as works well on Android.
// Up to it pi, e, sqrt(2), sin(1), ln(2) take a few seconds at most, and a result of a real
// number (200000 digits, about 270000 characters with digit grouping) can still be copied:
// Android passes the clipboard text in one transaction of at most about 1 MB (UTF-16). Higher
// precisions make results that cannot be copied and calculations that exceed the time limits.
static const int MAX_PRECISION = 200000;
// Longest time limit of a calculation (the app's setting "Time limit" goes up to one hour).
// Graphs keep their own limit of two minutes.
static const int MAX_CALC_TIMEOUT = 3600000, MAX_PLOT_TIMEOUT = 120000;
// ((2.2.0, SAN-01, D-060【２】) Longest name, value or title of a definition, in characters (not bytes): the page's MAX_INPUT
// (page/app/0070-history.js; tests/phase1/engine-defs.py checks that they are the same). A function of 20,000 x (xxx…x) took 7.9 s
// on a computer to define, 100,000 took 160 s, the engine answering nothing else meanwhile; past the limit it is refused at once.
static const size_t MAX_DEF_INPUT = 20000;
// the time limit of the commands that are not calculations (define_var, define_func, catalog, user_defs, delete_def) when the
// request gives none: the watchdog answers 3 s after it, before the app's own limit of 30 s (Engine.java)
static const int DEF_TIMEOUT = 20000, MAX_DEF_TIMEOUT = 60000;
// ((2.2.1, K9) the time limit a request asks, within what the table of the commands allows (below, before main))
static int asked_timeout(const JVal &req, const char *cmd);

struct Opts {
	EvaluationOptions eo;
	PrintOptions po;
	AutomaticFractionFormat af;
	AutomaticApproximation aa;
};

// ((2.3.1, D-189: the second gate of handoff/plan/no-silent-reading.md) "whole_words" in the opts of a request: a word is one name (of a variable, a function, a unit, or a
// prefix and a unit) or it is an error. Without it libqalculate cuts a word it does not know into the names in it (sine: sin × e), and answers. The text of the user is
// read in calc, plot, plot3d, uses, set_ans, define_var and define_func: each takes its options from make_opts or plain_options, so that none of them can do without it.
// libqalculate goes on without the word (2 kWh is 2, sine(1) 0 × 1) and says it in a message; unread_word() makes of that message a refusal: no answer, nothing kept.
static void set_whole_words(EvaluationOptions &eo, const JVal *o) { eo.parse_options.limit_implicit_multiplication = o && o->boolean("whole_words", false); }
static bool whole_words(const EvaluationOptions &eo) { return eo.parse_options.limit_implicit_multiplication; }
// the options of a text that is read with the engine's own defaults (a definition, a value given back as ans)
static EvaluationOptions plain_options(const JVal &req) {
	EvaluationOptions eo = default_user_evaluation_options;
	eo.parse_options.comma_as_separator = false;
	set_whole_words(eo, req.get("opts"));
	if(whole_words(eo)) eo.parse_options.unknowns_enabled = false;  // (a word that is no name is not a new unknown either, as in calc)
	return eo;
}

static Opts make_opts(const JVal *o) {
	Opts r;
	// Start from the library's static defaults: some option fields (for example
	// ParseOptions::comma_as_separator) are not set by the constructors, so
	// objects built on the stack would contain garbage.
	r.eo = default_user_evaluation_options;
	r.po = default_print_options;
	EvaluationOptions &eo = r.eo;
	PrintOptions &po = r.po;
	eo.parse_options.comma_as_separator = false;
	eo.parse_options.dot_as_separator = false;
	set_whole_words(eo, o);
	eo.parse_options.parsing_mode = PARSING_MODE_ADAPTIVE;
	eo.parse_options.angle_unit = ANGLE_UNIT_RADIANS;
	eo.auto_post_conversion = POST_CONVERSION_OPTIMAL;
	eo.structuring = STRUCTURING_SIMPLIFY;
	eo.approximation = APPROXIMATION_TRY_EXACT;
	po.use_unicode_signs = true;
	po.multiplication_sign = MULTIPLICATION_SIGN_X;
	po.division_sign = DIVISION_SIGN_SLASH;
	po.spacious = true;
	po.short_multiplication = true;
	po.use_unit_prefixes = true;
	po.abbreviate_names = true;
	po.number_fraction_format = FRACTION_DECIMAL;
	po.interval_display = INTERVAL_DISPLAY_SIGNIFICANT_DIGITS;
	po.digit_grouping = DIGIT_GROUPING_NONE;
	po.base = 10;
	// same defaults as qalc's load_preferences()
	eo.parse_options.unknowns_enabled = false;        // typos are errors, not silent symbols
	eo.warn_about_denominators_assumed_nonzero = true;
	po.spell_out_logical_operators = true;            // "true"/"false", "and"/"or"
	po.base_display = BASE_DISPLAY_NORMAL;            // 0xFF, 0b..., 0o...: results can be pasted back
	po.exp_display = EXP_UPPERCASE_E;
	po.show_ending_zeroes = false;                    // (1.15.0) √2 ≈ 1.4142135623731, not …310
	r.af = AUTOMATIC_FRACTION_AUTO;
	r.aa = AUTOMATIC_APPROXIMATION_AUTO;
	int prec = 10;
	if(o) {
		string ap = o->str("approx", "auto");
		if(ap == "exact") { eo.approximation = APPROXIMATION_EXACT; r.aa = AUTOMATIC_APPROXIMATION_OFF; }
		else if(ap == "approx") { eo.approximation = APPROXIMATION_APPROXIMATE; r.aa = AUTOMATIC_APPROXIMATION_OFF; }
		else if(ap == "dual") r.aa = AUTOMATIC_APPROXIMATION_DUAL;
		string fr = o->str("fraction", "auto");
		if(fr == "decimal") { po.number_fraction_format = FRACTION_DECIMAL; r.af = AUTOMATIC_FRACTION_OFF; }
		else if(fr == "exact") { po.number_fraction_format = FRACTION_DECIMAL_EXACT; r.af = AUTOMATIC_FRACTION_OFF; }
		else if(fr == "fraction") { po.number_fraction_format = FRACTION_FRACTIONAL; po.restrict_fraction_length = true; r.af = AUTOMATIC_FRACTION_OFF; }
		else if(fr == "combined") { po.number_fraction_format = FRACTION_COMBINED; po.restrict_fraction_length = true; r.af = AUTOMATIC_FRACTION_OFF; }
		else if(fr == "dual") r.af = AUTOMATIC_FRACTION_DUAL;
		string ang = o->str("angle", "rad");
		if(ang == "deg") eo.parse_options.angle_unit = ANGLE_UNIT_DEGREES;
		else if(ang == "gra") eo.parse_options.angle_unit = ANGLE_UNIT_GRADIANS;
		else if(ang == "none") eo.parse_options.angle_unit = ANGLE_UNIT_NONE;
		int base = o->integer("base", 10, -100, 100);
		if(base == -1 || (base >= 2 && base <= 36)) po.base = base;
		int ibase = o->integer("input_base", 10, -100, 100);
		if(ibase >= 2 && ibase <= 36) eo.parse_options.base = ibase;
		prec = o->integer("precision", 10, 2, MAX_PRECISION);
		int maxdec = o->integer("max_decimals", -1, -1, 1000);
		if(maxdec >= 0) { po.use_max_decimals = true; po.max_decimals = maxdec; }
		string units = o->str("units", "optimal");
		if(units == "none") eo.auto_post_conversion = POST_CONVERSION_NONE;
		else if(units == "si") eo.auto_post_conversion = POST_CONVERSION_OPTIMAL_SI;
		else if(units == "base") eo.auto_post_conversion = POST_CONVERSION_BASE;
		if(o->boolean("grouping", false)) po.digit_grouping = DIGIT_GROUPING_STANDARD;
		string cplx = o->str("complex", "rect");
		if(cplx == "exp") eo.complex_number_form = COMPLEX_NUMBER_FORM_EXPONENTIAL;
		else if(cplx == "polar") eo.complex_number_form = COMPLEX_NUMBER_FORM_POLAR;
		else if(cplx == "cis") eo.complex_number_form = COMPLEX_NUMBER_FORM_CIS;
		string notation = o->str("notation", "auto");
		if(notation == "sci") po.min_exp = EXP_SCIENTIFIC;
		else if(notation == "eng") po.min_exp = EXP_BASE_3;
		else if(notation == "pure") po.min_exp = EXP_PURE;
		else if(notation == "none") po.min_exp = EXP_NONE;
		string st = o->str("structuring", "simplify");
		if(st == "factorize") eo.structuring = STRUCTURING_FACTORIZE;
		else if(st == "expand") eo.structuring = STRUCTURING_EXPAND;
		if(o->boolean("spread", false)) po.interval_display = INTERVAL_DISPLAY_PLUSMINUS;
		if(!o->boolean("mixed_units", true)) eo.mixed_units_conversion = MIXED_UNITS_CONVERSION_NONE;
	}
	if(prec < 2) prec = 2;
	if(prec > MAX_PRECISION) prec = MAX_PRECISION;
	if(CALCULATOR->getPrecision() != prec) CALCULATOR->setPrecision(prec);
	return r;
}

// (1.15.0) The significant digits of an exact result whose numbers are whole numbers or decimals that end (a
// denominator of only 2s and 5s), alone or with units: up to FULL_DIGITS they are all shown, even above the precision
// set (30! = 265252859812191058636308480000000, 1234567890.12 + 1 = 1234567891.12 at 10 digits); 0 for anything else
// (an approximation, a fraction such as 1/3 that does not end, a variable, a function).
static const int FULL_DIGITS = 60;
static int exact_full_digits(const MathStructure &m) {
	if(m.isApproximate()) return 0;
	if(m.isNumber()) {
		const Number &n = m.number();
		if(!n.isRational() || n.isApproximate()) return 0;
		// ((2.2.1, BR-3) a denominator of more than 4,096 bits (10^-1300) is not looked at: it was divided by 2 and 5 one at a time and all
		// its decimals printed to be counted (10^-300000 took 21 s), for a number that is shown as 1E−300000 all the same
		if(mpz_sizeinbase(mpq_denref(n.internalRational()), 2) > 4096) return 0;
		Number d(n.denominator());
		while(d.isEven()) d.divide(2);
		while(d.isIntegerDivisible(Number(5, 1))) d.divide(5);
		if(!d.isOne()) return 0;
		PrintOptions po;
		po.base = 10; po.number_fraction_format = FRACTION_DECIMAL_EXACT; po.min_exp = EXP_NONE;
		po.digit_grouping = DIGIT_GROUPING_NONE; po.restrict_fraction_length = false;
		string s = n.print(po);
		int digits = 0; bool lead = true;
		for(char c : s) { if(c < '0' || c > '9') continue; if(lead && c == '0') continue; lead = false; digits++; }
		return digits;
	}
	if(m.isUnit()) return 1;
	if(m.isMultiplication() || m.isPower() || m.isDivision() || m.isInverse() || m.isNegate()) {
		int most = 0;
		for(size_t i = 0; i < m.size(); i++) {
			if(m.isPower() && i == 1) { if(!m[1].isInteger()) return 0; continue; }
			int d = exact_full_digits(m[i]);
			if(d == 0) return 0;
			if(d > most) most = d;
		}
		return most;
	}
	return 0;
}

// ---------------------------------------------------------------- commands
static bool test_parsed_comparison(const MathStructure &m) {
	if(m.isComparison()) return true;
	if((m.isLogicalOr() || m.isLogicalAnd()) && m.size() > 0) {
		for(size_t i = 0; i < m.size(); i++) if(!test_parsed_comparison(m[i])) return false;
		return true;
	}
	return false;
}

// qalc: "x = 2" / "x = 2 || x = -2" are stored in ans as their solutions
static bool is_equation_solutions(const MathStructure &m) {
	if(m.isComparison()) return m.comparisonType() == COMPARISON_EQUALS && m[0].isUnknown();
	if(m.isLogicalAnd()) {
		bool b = false;
		for(size_t i = 0; i < m.size(); i++) {
			if(!m[i].isComparison()) return false;
			if(m[i].comparisonType() == COMPARISON_EQUALS) {if(b || !m[i][0].isUnknown()) return false; b = true;}
		}
		return b;
	}
	if(m.isLogicalOr()) {
		for(size_t i = 0; i < m.size(); i++) {
			if(m[i].isComparison()) {
				if(m[i].comparisonType() != COMPARISON_EQUALS || !m[i][0].isUnknown()) return false;
			} else if(m[i].isLogicalAnd()) {
				bool b = false;
				for(size_t i2 = 0; i2 < m[i].size(); i2++) {
					if(!m[i][i2].isComparison()) return false;
					if(m[i][i2].comparisonType() == COMPARISON_EQUALS) {if(b || !m[i][i2][0].isUnknown()) return false; b = true;}
				}
				if(!b) return false;
			} else {
				return false;
			}
		}
		return true;
	}
	return false;
}

// Set when "ans" gets a new value; the main loop then reports it to the app as an event line.
static bool g_ans_changed = false;

// same as qalc's "update ans variables"
// (1.16.0, fix/insert-exact) The text to insert a result: from its exact form when the value shown was approximated
// (√(8): "2 × √(2)", not "2.82842712474619", which the engine would then read as an exact decimal: (…)^2 gave
// "= 7.999 999 999 999 999 447…"), else from the value with all the digits of the precision set (print_input). The
// solutions of an equation are taken as values, as ans has them (store_ans).
static MathStructure as_answer(MathStructure m) {
	if(!is_equation_solutions(m)) return m;
	if(m.isLogicalAnd()) {
		for(size_t i = 0; i < m.size(); i++) if(m[i].comparisonType() == COMPARISON_EQUALS) return m[i][1];
		return m;
	}
	if(m.isLogicalOr()) {
		m.setType(STRUCT_VECTOR);
		for(size_t i = 0; i < m.size(); i++) {
			if(m[i].isLogicalAnd()) {
				for(size_t i2 = 0; i2 < m[i].size(); i2++) if(m[i][i2].comparisonType() == COMPARISON_EQUALS) {m[i].setToChild(i2 + 1); break;}
			}
			m[i].setToChild(2);
		}
		return m;
	}
	return m[1];
}
// ((2.2.1, NG-434) an answer that has ans in it (exact answers of an approximate ans: "2 ans") is kept with ans2 in its place. MathStructure::replace() does not see an ans inside the value of
// another variable of the answer (one made for an interval: limit((5 - ans)*interval(1, 2), infinity); "a" after a := ans + 1): ans was then a value with ans in it, and the engine ended by a
// segmentation fault at the next look into it. Such a variable is replaced by its value
static bool holds_variable(const MathStructure &m, const Variable *v) {
	if(m.isVariable()) return m.variable() == v || (m.variable()->isKnown() && holds_variable(((KnownVariable*) m.variable())->get(), v));
	for(size_t i = 0; i < m.size(); i++) if(holds_variable(m[i], v)) return true;
	return false;
}
static void put_for_variable(MathStructure &m, const Variable *v, const MathStructure &with) {
	while(m.isVariable() && m.variable() != v && m.variable()->isKnown() && holds_variable(m, v)) {
		MathStructure value(((KnownVariable*) m.variable())->get());
		m.set(value);
	}
	if(m.isVariable()) {
		if(m.variable() == v) m.set(with);
		return;
	}
	for(size_t i = 0; i < m.size(); i++) put_for_variable(m[i], v, with);
	if(m.size() > 0) m.childrenUpdated();
}
static bool g_ans_exact_set = false;
static MathStructure g_ans_exact;
// ((2.1.0, fix/cas-wrong, B-10 H08) ans … ans5 as they were before the last store_ans, for "unstore": the page's = keeps the engine's
// answer at once, and when that line is not recorded after all (Giac's answer did not pass its check, no answer, stopped) one = must
// have kept nothing. Until then only ans was set back (set_ans), and ans2 … ans5 stayed moved by one
static MathStructure g_prev_ans[5];
static bool g_prev_ok = false;
// (also at the start of a calculation whose answer is to be kept: when it has none, "unstore" takes back nothing, not the answer before it)
static void ans_as_it_is() {
	for(size_t i = 0; i < 5; i++) g_prev_ans[i] = vans[i]->get();
	g_prev_ok = true;
}
static void store_ans(MathStructure m) {
	ans_as_it_is();
	g_ans_changed = true;
	MathStructure m4(vans[3]->get()); put_for_variable(m4, vans[4], MathStructure(vans[4]->get())); vans[4]->set(m4);
	MathStructure m3(vans[2]->get()); put_for_variable(m3, vans[3], vans[4]); vans[3]->set(m3);
	MathStructure m2(vans[1]->get()); put_for_variable(m2, vans[2], vans[3]); vans[2]->set(m2);
	MathStructure m1(vans[0]->get()); put_for_variable(m1, vans[1], vans[2]); vans[1]->set(m1);
	put_for_variable(m, vans[0], vans[1]);
	if(is_equation_solutions(m)) {
		if(m.isLogicalAnd()) {
			for(size_t i = 0; i < m.size(); i++) {
				if(m[i].comparisonType() == COMPARISON_EQUALS) {vans[0]->set(m[i][1]); break;}
			}
		} else if(m.isLogicalOr()) {
			m.setType(STRUCT_VECTOR);
			for(size_t i = 0; i < m.size(); i++) {
				if(m[i].isLogicalAnd()) {
					for(size_t i2 = 0; i2 < m[i].size(); i2++) {
						if(m[i][i2].comparisonType() == COMPARISON_EQUALS) {m[i].setToChild(i2 + 1); break;}
					}
				}
				m[i].setToChild(2);
			}
			vans[0]->set(m);
		} else {
			vans[0]->set(m[1]);
		}
	} else {
		vans[0]->set(m);
	}
}

// qalc's "adaptive" interval display
static void adaptive_interval_display(PrintOptions &po, const string &expr, const MathStructure &parsed) {
	if(parsed.containsFunctionId(FUNCTION_ID_UNCERTAINTY) || expr.find("+/-") != string::npos || expr.find("+/" SIGN_MINUS) != string::npos || expr.find(SIGN_PLUSMINUS) != string::npos) po.interval_display = INTERVAL_DISPLAY_PLUSMINUS;
	else if(parsed.containsFunctionId(FUNCTION_ID_INTERVAL)) po.interval_display = INTERVAL_DISPLAY_INTERVAL;
	else if(po.interval_display != INTERVAL_DISPLAY_PLUSMINUS) po.interval_display = INTERVAL_DISPLAY_SIGNIFICANT_DIGITS; // (the option spread: a name in it has a ± of its own, 2 a with a = 5 ± 0.1 was 10, NG-577)
}

// (1.15.0) taylor(f, x = x, a = 0, n = 5): the Taylor polynomial of f about x = a, up to degree n (20 at most): the
// sum of f⁽ᵏ⁾(a)/k! · (x − a)ᵏ, the derivatives taken one after another by the engine and their values at a kept
// exact where they can be (fractions, roots, π). When a derivative has no finite value at a (√x at 0, 1/x at 0) it says
// so instead of giving a wrong polynomial. A calculation of taylor(…) alone prints its terms from the lowest degree
// up, with the remainder O((x − a)ⁿ⁺¹) at the end (calculate_once); its value (ans, insert) is the polynomial.
static const int TAYLOR_MAX = 20;
struct TaylorLast { bool valid = false; MathStructure x, a; int n = 0; vector<MathStructure> c; };
static TaylorLast g_taylor_last;
class TaylorFunction : public MathFunction {
  public:
	TaylorFunction() : MathFunction("taylor", 1, 4, "Calculus", "Taylor polynomial", "The Taylor polynomial of f about x = a, up to degree n (at most 20).") {
		setArgumentDefinition(2, new SymbolicArgument());
		setDefaultValue(2, "x");
		setDefaultValue(3, "0");
		IntegerArgument *iarg = new IntegerArgument("", ARGUMENT_MIN_MAX_NONNEGATIVE, true, true, INTEGER_TYPE_SINT);
		iarg->setHandleVector(false);
		setArgumentDefinition(4, iarg);
		setDefaultValue(4, "5");
	}
	TaylorFunction(const TaylorFunction *function) {set(function);}
	ExpressionItem *copy() const {return new TaylorFunction(this);}
	int calculate(MathStructure &mstruct, const MathStructure &vargs, const EvaluationOptions &eo) {
		const MathStructure &x = vargs[1], &a = vargs[2];
		int n = vargs[3].number().intValue();
		if(n > TAYLOR_MAX) {
			CALCULATOR->error(true, "Taylor series: the degree can be at most %s", i2s(TAYLOR_MAX).c_str(), NULL);
			return 0;
		}
		if(a.contains(x)) return 0;
		EvaluationOptions eo2 = eo;
		eo2.approximation = APPROXIMATION_EXACT;
		eo2.calculate_functions = true;
		EvaluationOptions eod = eo2;
		eod.calculate_functions = false;
		MathStructure d(vargs[0]), sum(m_zero);
		vector<MathStructure> cs;
		Number fact(1, 1);
		// a value of a derivative at a: substituted, or (0/0, as sin(x)/x at 0) its limit; NULL-like: false
		auto bad = [&](const MathStructure &v) { return v.contains(x) || v.containsInfinity(true) || v.contains(m_undefined, true) || v.containsFunctionId(FUNCTION_ID_DIFFERENTIATE) || v.containsFunctionId(FUNCTION_ID_LIMIT) || v.isAborted(); };
		for(int k = 0; k <= n; k++) {
			if(CALCULATOR->aborted()) return 0;
			if(k > 0) {
				// as diff() does between its steps: exact, functions kept, factorized (the derivatives stay small)
				if(!d.differentiate(x, eo2)) return 0;
				d.eval(eod);
				d.factorize(eod, false, 0, 0, false, 1, NULL, m_undefined, false, true);
				fact *= k;
			}
			MathStructure v(d);
			v.replace(x, a);
			int nmsg = 0, nwarn = 0;
			CALCULATOR->beginTemporaryStopMessages();
			v.eval(eo2);
			CALCULATOR->endTemporaryStopMessages(&nmsg, &nwarn);
			if(CALCULATOR->aborted()) return 0;
			if(nmsg > 0 || bad(v)) {
				v = d;
				CALCULATOR->beginTemporaryStopMessages();
				bool lim = v.calculateLimit(x, a, eo2);
				CALCULATOR->endTemporaryStopMessages(&nmsg, &nwarn);
				if(CALCULATOR->aborted()) return 0;
				if(!lim || nmsg > 0 || bad(v)) {
					if(k == 0) CALCULATOR->error(true, "Taylor series: the function has no finite value at %s = %s", x.print().c_str(), a.print().c_str(), NULL);
					else CALCULATOR->error(true, "Taylor series: the derivative of order %s has no finite value at %s = %s", i2s(k).c_str(), x.print().c_str(), a.print().c_str(), NULL);
					return 0;
				}
			}
			v.calculateDivide(fact, eo);
			if(eo.approximation != APPROXIMATION_EXACT && eo.approximation != APPROXIMATION_TRY_EXACT) v.eval(eo);
			cs.push_back(v);
			if(v.isZero()) continue;
			MathStructure term(v);
			if(k > 0) {
				MathStructure u(x);
				if(!a.isZero()) u.subtract(a);
				if(k > 1) u.raise(Number(k, 1));
				term.multiply(u);
			}
			sum.add(term, true);
		}
		g_taylor_last.valid = true; g_taylor_last.x = x; g_taylor_last.a = a; g_taylor_last.n = n; g_taylor_last.c = cs;
		mstruct = sum;
		return 1;
	}
};
static MathFunction *g_taylor = NULL;
// the polynomial of the last taylor() from its lowest degree up, and + O((x − a)ⁿ⁺¹)
static string taylor_ascending(const PrintOptions &po, const EvaluationOptions &eo) {
	const TaylorLast &T = g_taylor_last;
	string out;
	MathStructure u(T.x);
	if(!T.a.isZero()) u.subtract(T.a);
	for(size_t k = 0; k < T.c.size(); k++) {
		if(T.c[k].isZero()) continue;
		// (a negative coefficient: " − " and the term with the coefficient made positive)
		bool neg = T.c[k].representsNegative(true);
		MathStructure term(T.c[k]);
		if(neg) term.calculateNegate(eo);
		if(k > 0) {
			MathStructure p(u);
			if(k > 1) p.raise(Number((long) k, 1));
			term.multiply(p);
		}
		EvaluationOptions eo2 = eo;
		eo2.expand = false;
		eo2.approximation = APPROXIMATION_EXACT;
		if(T.a.isZero()) term.eval(eo2);
		PrintOptions po2 = po;
		if(!term.isApproximate()) {po2.number_fraction_format = FRACTION_FRACTIONAL; po2.restrict_fraction_length = false;}
		term.removeDefaultAngleUnit(eo);
		term.format(po2);
		string s = term.print(po2);
		if(neg) s = SIGN_MINUS + s;
		if(out.empty()) out = s;
		else if(s.compare(0, strlen(SIGN_MINUS), SIGN_MINUS) == 0) out += " " SIGN_MINUS " " + s.substr(strlen(SIGN_MINUS));
		else if(!s.empty() && s[0] == '-') out += " " SIGN_MINUS " " + s.substr(1);
		else out += " + " + s;
	}
	if(out.empty()) out = "0";
	MathStructure rem(u);
	if(T.n + 1 > 1) rem.raise(Number(T.n + 1, 1));
	PrintOptions po2 = po;
	rem.format(po2);
	out += " + O(" + rem.print(po2) + ")";
	return out;
}

// What an expression does through the definitions it uses ((2.2.1, BR-1, BR-2 and BR-4 of handoff/reviews/qcalc-impl-all.md) one walk:
// into the value of each variable of the user and the formula of each function too, each looked at once):
//   changes   a function that changes something (a definition, a file) instead of only computing a value. Until then only the text of a
//             function called directly was looked at: with zr = save(7, "zz") the preview of zr made zz, before =
//   circle    the name of a definition that comes back to itself (za = zb + 1, zb = za + 1): libqalculate follows it until the stack ends
//   ans       a save(…, "ans") … "ans5": the names of the last answers are the engine's own
//   made      the names that a save(…) in it gives something to (a1 := 5, f(x) := x, m[2] := 3)
//   unread    (whole_words) the text of a definition with a word that has no name now: k·rate after rate was deleted would be r × a × t × e. libqalculate reads the texts of
//             the definitions with its own options, whatever those of the request are
struct Walk {
	bool changes = false, whole = false;
	string circle, ans, unread, unread_in;
	vector<string> made;
	vector<const ExpressionItem *> path, seen;
	// the refusal of a text (read with whole_words) that uses such a definition, or that has such a word itself; ""
	string refusal(const string &text, const EvaluationOptions &eo) const;
};
static string unread_word(const string &text, const EvaluationOptions &eo);
static string argument_as_number(string text) {  // (\\x of the formula of a function: any value)
	for(size_t i = 0; (i = text.find('\\', i)) != string::npos; i++) if(i + 1 < text.size() && text[i + 1] >= 'a' && text[i + 1] <= 'z') text.replace(i, 2, "(1)");
	return text;
}
static bool ans_name(const string &n) { return n == "ans" || (n.size() == 4 && n.compare(0, 3, "ans") == 0 && n[3] >= '2' && n[3] <= '5'); }
static void walk(const MathStructure &m, Walk &w, int depth = 0) {
	if(depth > 400) return;
	const ExpressionItem *it = nullptr;
	string text;
	if(m.isFunction() && m.function()) {
		switch(m.function()->id()) {
			case FUNCTION_ID_SAVE:
				w.changes = true;
				if(m.size() > 1 && m[1].isSymbolic()) { const string &n = m[1].symbol(); const size_t e = n.find_last_not_of(SPACES, n.find_first_of("([", 1) == string::npos ? string::npos : n.find_first_of("([", 1) - 1); w.made.push_back(n.substr(0, e + 1)); }
				if(m.size() > 1 && m[1].isSymbolic() && ans_name(m[1].symbol())) w.ans = m[1].symbol();
				// ((2.3.0, NG-440) degrees and gradians are made of pi: pi = cot(y)^2 went round for ever at the next angle. A number is taken as before
				if(m.size() > 1 && m[1].isSymbolic() && (m[1].symbol() == "pi" || m[1].symbol() == "π") && (m[0].containsType(STRUCT_FUNCTION, true) || m[0].containsType(STRUCT_UNIT, true))) w.ans = m[1].symbol();
				break;
			case FUNCTION_ID_EXPORT: case FUNCTION_ID_COMMAND: case FUNCTION_ID_REGISTER: case FUNCTION_ID_STACK: case FUNCTION_ID_PLOT:
				w.changes = true;
				break;
		}
		if(m.function()->subtype() == SUBTYPE_USER_FUNCTION && m.function()->isLocal()) {
			it = m.function();
			text = ((const UserFunction*) m.function())->formula();
			if(text.find("save") != string::npos || text.find("export") != string::npos || text.find(":=") != string::npos) w.changes = true;
		}
	} else if(m.isVariable() && m.variable() && m.variable()->isKnown() && m.variable()->isLocal() && ((const KnownVariable*) m.variable())->isExpression()) {
		it = m.variable();
		text = ((const KnownVariable*) m.variable())->expression();
	}
	// ((2.3.0, NG-438) an answer kept is walked through as well: with exact answers ans may have a variable of the user in it (a*x), and a := sin(ans) after it goes round)
	const MathStructure *value = nullptr;
	if(!it && m.isVariable() && m.variable() && m.variable()->isKnown() && std::find(std::begin(vans), std::end(vans), m.variable()) != std::end(vans)) {
		it = m.variable();
		value = &((KnownVariable*) m.variable())->get();
	}
	if(it) {
		if(std::find(w.path.begin(), w.path.end(), it) != w.path.end()) {
			// (named by the definition that can be changed, not by ans)
			if(w.circle.empty()) for(size_t i = w.path.size(); i > 0 && (w.circle.empty() || ans_name(w.circle)); i--) w.circle = w.path[i - 1]->referenceName();
		} else if(value) {
			if(std::find(w.seen.begin(), w.seen.end(), it) == w.seen.end()) {
				w.path.push_back(it);
				walk(*value, w, depth + 1);
				w.path.pop_back();
				w.seen.push_back(it);
			}
		} else if(std::find(w.seen.begin(), w.seen.end(), it) == w.seen.end()) {
			w.path.push_back(it);
			EvaluationOptions eo = default_user_evaluation_options;
			eo.parse_options.comma_as_separator = false;
			MathStructure in;
			CALCULATOR->beginTemporaryStopMessages();
			CALCULATOR->parse(&in, text, eo.parse_options);
			CALCULATOR->endTemporaryStopMessages();
			if(w.whole && w.unread.empty()) {
				eo.parse_options.limit_implicit_multiplication = true;
				eo.parse_options.unknowns_enabled = false;
				const string no = unread_word(m.isFunction() ? argument_as_number(text) : text, eo);
				if(!no.empty()) {w.unread = no; w.unread_in = it->referenceName();}
			}
			walk(in, w, depth + 1);
			w.path.pop_back();
			w.seen.push_back(it);
		}
	}
	for(size_t i = 0; i < m.size(); i++) walk(m[i], w, depth + 1);
}
static bool changes_something(const MathStructure &m) { Walk w; walk(m, w); return w.changes; }
// (a run of more than 30 digits read as one digit: digits define nothing, and the parse of a value of 200,000 digits took 1.4 s on a PC)
static string short_digits(const string &text) {
	string t;
	t.reserve(text.size() < 4096 ? text.size() : 4096);
	for(size_t i = 0; i < text.size();) {
		size_t j = i;
		while(j < text.size() && text[j] >= '0' && text[j] <= '9') j++;
		if(j - i > 30) { t += '1'; i = j; }
		else if(j > i) { t.append(text, i, j - i); i = j; }
		else t += text[i++];
	}
	return t;
}
// "factor …" or "expand …" in front of an expression: taken away, and said which ("" for none)
static string take_command(string &str) {
	size_t i = str.find_first_of(SPACES);
	if(i == string::npos) return "";
	string w = str.substr(0, i);
	const char *command = w == "factor" || equalsIgnoreCase(w, "factorize") ? "factor" : (equalsIgnoreCase(w, "expand") ? "expand" : "");
	if(*command) str = str.substr(i + 1);
	return command;
}
// what libqalculate says of a word that it does not know (says_unread)
static string not_a_name(const string &word) { return "\"" + word + "\" is not a valid variable/function/unit."; }
// (whole_words) a word with a number run on to it that libqalculate takes for the word times the number (cm4: 4 cm, A4, g00, c250) or for a power of ten (E1), or "". Limited or not, it cuts there;
// what it has as a name (log10, c_2, a variable of the user) and a unit's square or cube (m2, cm3) are words. Not in quotes, after a "\\" (\x2 is an argument times 2) or in another base.
static string number_run_on(const string &t, const EvaluationOptions &eo) {
	if(eo.parse_options.base != BASE_DECIMAL) return "";
	auto digit = [&](size_t i) { return i < t.size() && t[i] >= '0' && t[i] <= '9'; };
	// (the bytes of a letter: A–Z, a–z, _, µ, and é, π, д …; no sign: × ÷ ¥ ° ² ′ ∠)
	auto letter = [&](size_t i) -> size_t {
		if(i >= t.size()) return 0;
		const unsigned char c = t[i], d = i + 1 < t.size() ? t[i + 1] : 0;
		if((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_') return 1;
		return (c == 0xc2 && d == 0xb5) || (c == 0xc3 && d != 0x97 && d != 0xb7) || (c >= 0xc4 && c <= 0xd3) ? 2 : 0;
	};
	vector<string> seen;
	for(size_t i = 0; i < t.size();) {
		if(t[i] == '"' || t[i] == '\'') { const size_t e = t.find(t[i], i + 1); if(e == string::npos) return ""; i = e + 1; continue; }
		if(t[i] == '\\') { for(i++; letter(i) || digit(i); i += digit(i) ? 1 : letter(i)) {} continue; }
		if(digit(i)) {
			if(t[i] == '0' && i + 1 < t.size() && strchr("xXbBoOdD", t[i + 1])) { for(i += 2; letter(i) || digit(i) || (i < t.size() && t[i] == '.'); i += letter(i) ? letter(i) : 1) {} continue; }  // (0x0.F7)
			while(digit(i) || (i < t.size() && t[i] == '.')) i++;
			if(i < t.size() && (t[i] == 'e' || t[i] == 'E') && (digit(i + 1) || (i + 1 < t.size() && (t[i + 1] == '-' || t[i + 1] == '+') && digit(i + 2)))) { for(i += 2; digit(i); i++) {} }
			continue;
		}
		if(!letter(i)) { i++; continue; }
		const size_t a = i;
		bool has = false;
		for(; letter(i) || digit(i); i += digit(i) ? 1 : letter(i)) if(digit(i)) has = true;
		if(!has) continue;
		const string w = t.substr(a, i - a);
		if(CALCULATOR->getActiveExpressionItem(w) || std::find(seen.begin(), seen.end(), w) != seen.end()) continue;
		seen.push_back(w);
		MathStructure m;
		vector<CalculatorMessage> said;
		CALCULATOR->beginTemporaryStopMessages();
		CALCULATOR->parse(&m, w, eo.parse_options);
		CALCULATOR->endTemporaryStopMessages(false, &said);
		bool named = false;
		for(const CalculatorMessage &c : said) if(says_unread(c.message())) named = true;  // (m2s, H2O: libqalculate says it itself, where it reads the text)
		if(!named && !m.isPower() && !m.isUnit()) return w;
	}
	return "";
}
// A text (already unlocalized) read as calc reads it, but nothing worked out: what libqalculate says of it, and its parts that are values (the name on the left of a definition is not:
// a1 := 5, a1 = 5, f2(x) := x). The part after "to" is read only when it is worked out: see calculate_once
struct Reading { vector<CalculatorMessage> said; string value, where; };
static Reading read_through(const string &text, const EvaluationOptions &eo) {
	Reading r;
	string from = short_digits(text), to, where;
	CALCULATOR->parseComments(from, eo.parse_options);
	CALCULATOR->separateToExpression(from, to, eo, true);
	take_command(from);
	MathStructure m, mwhere;
	CALCULATOR->beginTemporaryStopMessages();
	const string typed = from;
	const size_t is = typed.find(":=");
	const string made = transform_expression_for_equals_save(from, eo.parse_options) ? typed.substr(typed.find('=', 1) + 1) : (is == string::npos ? "" : typed.substr(is + 2));
	CALCULATOR->separateWhereExpression(from, where, eo);
	CALCULATOR->parseExpressionAndWhere(&m, &mwhere, from, where, eo.parse_options);
	CALCULATOR->endTemporaryStopMessages(false, &r.said);
	r.value = made.empty() ? from : made;
	if(made.empty()) r.where = where;
	return r;
}
// whether libqalculate says an error of the reading of a text (a word that is no name, a "where" without its name)
static bool misread(const string &text, const EvaluationOptions &eo) {
	const Reading r = read_through(text, eo);
	return std::any_of(r.said.begin(), r.said.end(), [](const CalculatorMessage &c) { return c.type() == MESSAGE_ERROR; });
}
// (whole_words) what libqalculate says of the first word of a text (already unlocalized) that it cannot read, or ""
static string unread_word(const string &text, const EvaluationOptions &eo) {
	if(!whole_words(eo)) return "";
	const Reading r = read_through(text, eo);
	for(const CalculatorMessage &c : r.said) if(says_unread(c.message())) return c.message();
	string cut = number_run_on(r.value, eo);
	if(cut.empty()) cut = number_run_on(r.where, eo);
	return cut.empty() ? "" : not_a_name(cut);
}
string Walk::refusal(const string &text, const EvaluationOptions &eo) const {
	if(!unread.empty()) return refuse_unread(unread, unread_in);
	const string no = unread_word(text, eo);
	return no.empty() ? "" : refuse_unread(no);
}
// (the text of a calculation, already unlocalized: the part before "to")
static Walk walk_text(const string &text, const EvaluationOptions &eo) {
	string from_str = short_digits(text), to_str;
	CALCULATOR->parseComments(from_str, eo.parse_options);
	CALCULATOR->separateToExpression(from_str, to_str, eo, true);
	Walk w;
	w.whole = whole_words(eo);
	MathStructure m;
	CALCULATOR->beginTemporaryStopMessages();
	transform_expression_for_equals_save(from_str, eo.parse_options);
	CALCULATOR->parse(&m, from_str, eo.parse_options);
	CALCULATOR->endTemporaryStopMessages();
	walk(m, w);
	return w;
}
// ((2.3.1, D-189, what was agreed in SOUDAN-231.md, 1: "when it stops, nothing is another") The definitions that a text is about to make, as they were: put back when the engine says an error of it.
// The page shows no answer then and keeps no line, but q9 := speed*2 where speed=kk left q9 as 2 "speed" and f(n) := n*f(n−1) left f as n × 0
class AsItWas {
	struct One { string name; std::unique_ptr<KnownVariable> v; std::unique_ptr<UserFunction> f; };
	vector<One> all;
	static KnownVariable *variable(const string &n) { Variable *v = CALCULATOR->getActiveVariable(n, true); return v && v->isLocal() && v->isKnown() ? (KnownVariable*) v : nullptr; }
	static UserFunction *function(const string &n) { MathFunction *f = CALCULATOR->getActiveFunction(n, true); return f && f->isLocal() && f->subtype() == SUBTYPE_USER_FUNCTION ? (UserFunction*) f : nullptr; }
  public:
	explicit AsItWas(const vector<string> &names) {
		for(const string &n : names) {
			KnownVariable *v = variable(n);
			UserFunction *f = function(n);
			all.push_back({n, std::unique_ptr<KnownVariable>(v ? new KnownVariable(v) : nullptr), std::unique_ptr<UserFunction>(f ? new UserFunction(f) : nullptr)});
		}
	}
	void put_back() {
		for(size_t i = all.size(); i-- > 0;) {
			if(KnownVariable *v = variable(all[i].name)) { if(all[i].v) v->set(all[i].v.get()); else v->destroy(); }  // (what it hid, a unit or a constant, is there again)
			if(UserFunction *f = function(all[i].name)) { if(all[i].f) f->set(all[i].f.get()); else f->destroy(); }
		}
	}
};
static string uses_itself(const string &name) { return "The definition of \"" + name + "\" uses itself"; }

// (libqalculate, Calculator-calculate.cc, not in its headers) an expression that must not be worked out a second time
// (save, plot, random numbers, time, …): used for the exact form of the text to insert a result (exact_again)
bool contains_no_recalculate_exact_object(const MathStructure &m, int dual_approx);

struct CalcResult {
	string result, parsed;
	bool approx = false, comparison = false, timed_out = false, forced = false, have_value = false, have_exact = false;
	MathStructure value;
	// (1.16.0, fix/insert-exact) the exact form of an approximate value (2 × √(2) for 2.828…, π, sin(1)), when the
	// automatic approximation found one: the text to insert the result is made from it (exact_input)
	MathStructure exact;
	// (the expression as it was evaluated, without "to …", and whether it may be worked out again exactly: nothing that
	// changes something, no random numbers or time, no "to …", bases or factors; exact_again)
	string evaluated;
	bool recalc_ok = false;
};
// Has it an integral, a derivative, a limit or an equation in it that was not worked out? Such a form is no exact answer beside the decimals.
static bool left_undone(const MathStructure &m) {
	static const int undone[] = {FUNCTION_ID_INTEGRATE, FUNCTION_ID_ROMBERG, FUNCTION_ID_MONTE_CARLO, FUNCTION_ID_DIFFERENTIATE, FUNCTION_ID_SOLVE,
	                             FUNCTION_ID_SOLVE_MULTIPLE, FUNCTION_ID_D_SOLVE, FUNCTION_ID_LIMIT, FUNCTION_ID_NEWTON_RAPHSON, FUNCTION_ID_SECANT_METHOD};
	for(int id : undone) if(m.containsFunctionId(id, true, true, true)) return true;
	return false;
}

// A variable of the user's that has a decimal for its value stays in an exact form: 2 q with q = sin(1). Kept so for the next calculations, the answer of the line was another one as soon as q
// was (2 q, 1.68, then q = 5: #n x 3 was 30, without a word), and with q deleted its letters were units (2 a: 2 ares). Its value is put in its place (2.3.0, NG-579)
static bool own_values(MathStructure &m) {
	if(m.isVariable()) {
		if(!m.variable()->isKnown() || !m.variable()->isLocal() || m.variable()->isBuiltin()) return false;
		MathStructure v(((KnownVariable*) m.variable())->get());
		m.set(v);
		own_values(m);
		return true;
	}
	bool found = false;
	for(size_t i = 0; i < m.size(); i++) if(own_values(m[i])) {found = true; m.childUpdated(i + 1);}
	return found;
}
static string input_of(MathStructure m) {
	if(own_values(m)) {
		EvaluationOptions eo;
		eo.approximation = APPROXIMATION_APPROXIMATE;
		eo.sync_units = false;
		eo.auto_post_conversion = POST_CONVERSION_NONE;
		eo.mixed_units_conversion = MIXED_UNITS_CONVERSION_NONE;
		eo.parse_options.unknowns_enabled = false;
		// (2.3.0, NG-465: the answer is given already and no limit of time holds here: gamma() of a value with 20,000 digits cannot be stopped, and the next calculation got no answer.
		// With many digits, or when it takes a second, the value stays in the expression as it is put in)
		if(CALCULATOR->getPrecision() <= 1000) {
			MathStructure m_in(m);
			bool controlled = CALCULATOR->isControlled();
			CALCULATOR->beginTemporaryStopMessages();
			if(!controlled) CALCULATOR->startControl(1000);
			m.eval(eo);
			if(CALCULATOR->aborted()) m = m_in;
			if(!controlled) CALCULATOR->stopControl();
			CALCULATOR->endTemporaryStopMessages();
		}
	}
	return print_input(m);
}
static string exact_input(const CalcResult &r) {
	return input_of(r.have_exact ? as_answer(r.exact) : as_answer(r.value));
}

// An expression without what is in its texts. libqalculate looks for a "." or a "±" in the whole of it to choose between fractions and decimals, and how an
// interval is shown: 1/3 "a.b" was 0.333333333333333 "a.b" (2.3.0, NG-712)
static string without_texts(const string &str) {
	string s = str;
	for(size_t i = s.find_first_of("\"'"); i != string::npos;) {
		size_t i2 = s.find(s[i], i + 1);
		if(i2 == string::npos) break;
		s.replace(i + 1, i2 - i - 1, i2 - i - 1, '_');
		i = s.find_first_of("\"'", i2 + 1);
	}
	return s;
}

// (2.3.1, D-197) The gray where nobody wrote of a dose: m²/s² and J/kg are its dimension, and libqalculate writes a speed squared, g·h and a heat of a mass in it, (5 m/s)² = 25 Gy. It stays where a
// dose is typed, or is in a value that is typed (ans, a variable, a function), or is asked for (to Gy: had_to). Elsewhere it is J/kg when an energy or a power is typed, 4186 J/(kg °C) × 5 K, and
// m²/s² when none is
// (gy, sv: which of the two is typed. unsure: too much to look at)
struct Typed { bool gy = false, sv = false, unsure = false, energy = false; int seen = 0; bool all() const { return unsure || (gy && sv); } bool dose() const { return unsure || gy || sv; } };
static bool is_unit_of(const Unit *u, const char *name) {
	Unit *v = CALCULATOR->getActiveUnit(name);
	return v && (u == v || u->isChildOf(v));
}
static void look_at_unit(const Unit *u, Typed &t) {
	if(is_unit_of(u, "Sv")) t.sv = true;
	else if(is_unit_of(u, "Gy")) t.gy = true;
	else if(is_unit_of(u, "J") || is_unit_of(u, "W")) t.energy = true;
	else if(u->subtype() == SUBTYPE_COMPOSITE_UNIT) for(size_t i = 1; i <= ((const CompositeUnit*) u)->countUnits(); i++) look_at_unit(((const CompositeUnit*) u)->get(i), t);
}
static void look_at_typed(const MathStructure &m, Typed &t, int deep = 0) {
	if(t.all()) return;
	if(deep > 50 || ++t.seen > 20000) { t.unsure = true; return; } // (too deep or too long to be sure: as libqalculate writes it)
	if(m.isUnit()) look_at_unit(m.unit(), t);
	else if(m.isVariable() && m.variable()->subtype() == SUBTYPE_KNOWN_VARIABLE) look_at_typed(((KnownVariable*) m.variable())->get(), t, deep + 1);
	else if(m.isFunction() && m.function()->subtype() == SUBTYPE_USER_FUNCTION) {
		MathStructure mf;
		CALCULATOR->beginTemporaryStopMessages();
		CALCULATOR->parse(&mf, ((UserFunction*) m.function())->formula());
		CALCULATOR->endTemporaryStopMessages();
		look_at_typed(mf, t, deep + 1);
	}
	for(size_t i = 0; i < m.size() && !t.all(); i++) look_at_typed(m[i], t, deep);
}
// (the values after where are not in what was parsed: 2x where x = 5 Gy was 10 m²/s², and ½ab² where a = 3 W 73.5 W·m²/s², typed with its values 73.5 J·W/kg. 2.3.1, D-228)
static void look_at_where(string str, const EvaluationOptions &eo, Typed &t) {
	string where;
	if(!CALCULATOR->separateWhereExpression(str, where, eo) || where.empty()) return;
	MathStructure m;
	CALCULATOR->beginTemporaryStopMessages();
	CALCULATOR->parse(&m, where, eo.parse_options);
	CALCULATOR->endTemporaryStopMessages();
	look_at_typed(m, t);
}
static bool has_unit(const MathStructure &m, const Unit *u) {
	if(m.isUnit() && m.unit() == u) return true;
	for(size_t i = 0; i < m.size(); i++) if(has_unit(m[i], u)) return true;
	return false;
}
static bool is_dose_rate(const MathStructure &m, const Unit *gy) { // (gray per second, with its number or without)
	const size_t n = m.isMultiplication() ? m.size() : 0;
	if(n < 2 || n > 3 || (n == 3 && has_unit(m[0], gy))) return false;
	const MathStructure &a = m[n - 2], &b = m[n - 1], *u = a.isUnit() ? &a : &b, *v = a.isUnit() ? &b : &a;
	return u->isUnit() && u->unit() == gy && v->isPower() && (*v)[0].isUnit() && (*v)[0].unit()->referenceName() == "s" && (*v)[1].isMinusOne();
}
static bool under_line(const MathStructure &m) { // (a gray or a sievert with a negative power in it)
	if(m.isPower() && m[0].isUnit() && m[1].isNumber() && m[1].number().isNegative() && (is_unit_of(m[0].unit(), "Gy") || is_unit_of(m[0].unit(), "Sv"))) return true;
	for(size_t i = 0; i < m.size(); i++) if(under_line(m[i])) return true;
	return false;
}
static void no_more_prefixes(MathStructure &m) { // (0.102 s²/m, not 102 s²/km; the mass in kg)
	if(m.isMultiplication()) for(size_t i = 0; i < m.size(); i++) {
		MathStructure &u = m[i].isPower() ? m[i][0] : m[i];
		if(!u.isUnit() || u.prefix() || u.unit()->referenceName() != "g" || (m[i].isPower() && !m[i][1].isInteger())) continue;
		Number by(1, 1000);
		if(m[i].isPower() && !by.raise(m[i][1].number())) continue;
		u.setPrefix(CALCULATOR->getExactDecimalPrefix(3));
		if(m[0].isNumber()) m[0].number() *= by;
		else m.insertChild(by, 1);
	}
	if(m.isUnit() && !m.prefix()) m.setPrefix(CALCULATOR->getDecimalNullPrefix());
	for(size_t i = 0; i < m.size(); i++) no_more_prefixes(m[i]);
}
static void instead_of_dose(MathStructure &m, const MathStructure &unit) {
	if(m.isUnit()) {
		if(m.unit() != CALCULATOR->getActiveUnit("Gy") && m.unit() != CALCULATOR->getActiveUnit("Sv")) return;
		const Prefix *p = m.prefix();
		const Number by = p && p->type() == PREFIX_DECIMAL ? ((const DecimalPrefix*) p)->value() : Number(1, 1);
		m = unit;
		if(!by.isOne()) m *= by;
		return;
	}
	for(size_t i = 0; i < m.size(); i++) { instead_of_dose(m[i], unit); m.childUpdated(i + 1); }
}
// (3 mSv/h × 5 h was 15 mGy: libqalculate takes the one for the other, the name is that of the typed one. 2.3.1)
static void name_dose(MathStructure &m, const Unit *from, const Unit *to) {
	if(m.isUnit() && m.unit() == from) m.setUnit((Unit*) to);
	for(size_t i = 0; i < m.size(); i++) name_dose(m[i], from, to);
}
// to: what each value was written in, one after the other, for the exact form of the same answer (4/3 kJ/kg ≈ 1.33… kJ/kg)
struct NoDose { vector<string> to; size_t at = 0; bool again = false; };
static void write_no_dose(MathStructure &m, bool energy, const Unit *gy, const EvaluationOptions &eo, NoDose &d) {
	// (each value of a row, a set, a solution by itself: beside a speed squared 3 kg was 3 J·s²/m²)
	if(m.isVector() || m.isLogicalAnd() || m.isLogicalOr() || m.isComparison()) {
		for(size_t i = 0; i < m.size(); i++) { write_no_dose(m[i], energy, gy, eo, d); m.childUpdated(i + 1); }
		return;
	}
	if(under_line(m)) {
		// (a gray or a sievert to divide by: 1/(9.8 m/s²) was 102 mm/Sv. In its place kg/J, or m²/s²; the other units stay as they are. 2.3.1, D-228)
		MathStructure mc = energy ? CALCULATOR->convert(m, "kg/J", eo) : m;
		if(!energy || has_unit(mc, gy) || under_line(mc)) {
			MathStructure mu;
			CALCULATOR->parse(&mu, "m^2/s^2", eo.parse_options);
			mc = m;
			instead_of_dose(mc, mu);
			EvaluationOptions eo2 = eo;
			eo2.auto_post_conversion = POST_CONVERSION_NONE;
			mc.eval(eo2);
		}
		if(!mc.isAborted() && !CALCULATOR->aborted() && !has_unit(mc, gy) && !under_line(mc)) { m = mc; no_more_prefixes(m); }
		return;
	}
	if(!has_unit(m, gy)) return;
	string unit = d.again && d.at < d.to.size() ? d.to[d.at] : "";
	d.at++;
	if(unit.empty()) {
		unit = "m^2/s^2";
		if(energy) {
			// (kJ/kg and MJ/kg from a thousand and a million on, as they are written of a heat: 334 kJ/kg; a power of a mass is W/kg)
			Number nr;
			if(m.isMultiplication() && m.size() >= 2 && m[0].isNumber()) nr = m[0].number();
			nr.abs();
			const bool rate = is_dose_rate(m, gy);
			unit = (m.size() > 2 && !rate) || nr.isLessThan(1000) ? "" : nr.isLessThan(1000000) ? "k" : "M";
			unit += rate ? "W/kg" : "J/kg";
		}
		if(!d.again) d.to.push_back(unit);
	}
	MathStructure mc = CALCULATOR->convert(m, unit, eo);
	if(has_unit(mc, gy)) mc = CALCULATOR->convertToBaseUnits(m, eo); // ((5 m/s)⁴, a gray times W·s/g: 625 m⁴/s⁴)
	if(!mc.isAborted() && !CALCULATOR->aborted() && !has_unit(mc, gy)) m = mc;
}
static void no_dose_unasked(MathStructure &m, const MathStructure &parsed, const string &typed, const EvaluationOptions &eo, NoDose *before = NULL) {
	if(eo.auto_post_conversion != POST_CONVERSION_OPTIMAL && eo.auto_post_conversion != POST_CONVERSION_OPTIMAL_SI) return;
	const Unit *gy = CALCULATOR->getActiveUnit("Gy");
	const Unit *sv = CALCULATOR->getActiveUnit("Sv");
	if(!gy || !sv || (!has_unit(m, gy) && !has_unit(m, sv) && !under_line(m))) return;
	Typed t;
	look_at_typed(parsed, t);
	look_at_where(typed, eo, t);
	if(t.dose()) {
		if(t.sv && !t.gy) name_dose(m, gy, sv);
		else if(t.gy && !t.sv) name_dose(m, sv, gy);
		return;
	}
	NoDose own, &d = before ? *before : own;
	d.again = !d.to.empty();
	d.at = 0;
	CALCULATOR->beginTemporaryStopMessages();
	write_no_dose(m, t.energy, gy, eo, d);
	CALCULATOR->endTemporaryStopMessages();
}

// The same steps as Calculator::calculateAndPrint(), but the expression is evaluated only once,
// in libqalculate's calculation thread (so that the time limit and abort() work), and the
// evaluated value is returned so that "ans" is exactly the value that was shown.
static void calculate_once(string str, int msecs, EvaluationOptions evalops, PrintOptions printops, AutomaticFractionFormat auto_fraction, AutomaticApproximation auto_approx, CalcResult &r) {
	long t0 = now_ms();
	bool is_approx = false;
	printops.is_approximate = &is_approx;
	if(auto_fraction != AUTOMATIC_FRACTION_OFF) printops.number_fraction_format = FRACTION_DECIMAL;
	if(auto_approx != AUTOMATIC_APPROXIMATION_OFF) evalops.approximation = APPROXIMATION_TRY_EXACT;

	string to_str = CALCULATOR->parseComments(str, evalops.parse_options);
	if(!to_str.empty() && str.empty()) return;

	// "to ..." directives: number bases, fractions, factors, time zones, units, ...
	string from_str = str;
	bool had_to = false, do_bases = false, do_calendars = false, do_factors = false, do_pfe = false, do_expand = false, caf = false, fraction_changed = false;
	int binary_prefixes = -1;
	Number custom_base;
	long int save_fden = CALCULATOR->fixedDenominator();
	int save_bin = CALCULATOR->usesBinaryPrefixes();
	Number save_cbase = CALCULATOR->customOutputBase();
	bool cbase_set = false;
	if(CALCULATOR->separateToExpression(from_str, to_str, evalops, true)) {
		had_to = true;
		NumberFractionFormat nff = printops.number_fraction_format;
		bool rfl = printops.restrict_fraction_length;
		string conv = CALCULATOR->parseToExpression(to_str, evalops, printops, &custom_base, &binary_prefixes, &caf, &do_factors, &do_pfe, &do_calendars, &do_bases);
		if(printops.number_fraction_format != nff || printops.restrict_fraction_length != rfl || to_str.find("decimals") != string::npos) {
			auto_fraction = AUTOMATIC_FRACTION_OFF;
			fraction_changed = true;
		}
		if(!custom_base.isZero()) {printops.base = BASE_CUSTOM; CALCULATOR->setCustomOutputBase(custom_base); cbase_set = true;}
		if(binary_prefixes == 0) CALCULATOR->useBinaryPrefixes(0);
		str = from_str;
		if(!conv.empty()) {str += " to "; str += conv;}
		if(whole_words(evalops)) {  // (the unit after "to": cm4 is 4 cm there too; said as libqalculate says it of a word, and refused by who collects the messages)
			const string cut = number_run_on(conv, evalops);
			if(!cut.empty()) CALCULATOR->error(true, "%s", not_a_name(cut).c_str(), NULL);
		}
	}

	const string command = take_command(str);
	if(command == "factor") {do_factors = true; evalops.structuring = STRUCTURING_FACTORIZE;}
	else if(command == "expand") {evalops.structuring = STRUCTURING_SIMPLIFY; do_expand = true;}
	transform_expression_for_equals_save(str, evalops.parse_options);

	MathStructure mstruct, parsed_struct;
	g_taylor_last.valid = false;
	bool finished = CALCULATOR->calculate(&mstruct, str, msecs, evalops, &parsed_struct);
	r.evaluated = str;
	r.recalc_ok = finished && !had_to && !do_bases && !do_calendars && !do_factors && !do_expand && !do_pfe && evalops.approximation != APPROXIMATION_EXACT
	              && !contains_no_recalculate_exact_object(parsed_struct, -1) && !parsed_struct.containsInterval(true, false, false, false, true) && !changes_something(parsed_struct);
	if(!finished) {
		r.timed_out = true;
		r.forced = mstruct.isAborted();  // the calculation thread had to be cancelled
	}
	long left = msecs - (now_ms() - t0);
	if(!r.forced) {
		CALCULATOR->startControl(left > 200 ? left : 200);
		if(finished) {
			if(!had_to && ((evalops.approximation == APPROXIMATION_EXACT && evalops.auto_post_conversion != POST_CONVERSION_NONE) || evalops.auto_post_conversion == POST_CONVERSION_OPTIMAL)) convert_unchanged_quantity_with_unit(parsed_struct, mstruct, evalops);
			NoDose no_dose;
			if(!had_to) no_dose_unasked(mstruct, parsed_struct, str, evalops, &no_dose);
			MathStructure mexact;
			mexact.setUndefined();
			if((!do_calendars || !mstruct.isDateTime()) && !do_bases && auto_approx != AUTOMATIC_APPROXIMATION_OFF && (auto_approx == AUTOMATIC_APPROXIMATION_DUAL || printops.base == BASE_DECIMAL) && now_ms() - t0 < msecs / 3) {
				// 5: as qalc does. In automatic mode an exact form that is a sum of more than 5 terms
				// (or very large) is not shown in front of the approximate result.
				calculate_dual_exact(mexact, &mstruct, str, &parsed_struct, evalops, auto_approx, 0, 5);
				// (NG-131: of a sum with i the integral stayed in it where the computer was fast enough, 6i + 3 × ∫(…) ≈ 1.17… + 6i)
				if(CALCULATOR->aborted() || (!mexact.isUndefined() && mstruct.isApproximate() && left_undone(mexact))) mexact.setUndefined();
			}
			if(!had_to && !mexact.isUndefined()) no_dose_unasked(mexact, parsed_struct, str, evalops, &no_dose);
			if(do_factors) {
				if((mstruct.isNumber() || mstruct.isVector()) && !fraction_changed) {
					auto_fraction = AUTOMATIC_FRACTION_OFF;
					printops.restrict_fraction_length = false;
					printops.number_fraction_format = FRACTION_FRACTIONAL;
				}
				mstruct.integerFactorize();
				mexact.integerFactorize();
			} else if(do_expand) {
				mstruct.expand(evalops, false);
				mexact.expand(evalops, false);
			}
			if(do_pfe) {
				mstruct.expandPartialFractions(evalops);
				mexact.expandPartialFractions(evalops);
			}
			r.value = mstruct;
			r.have_value = true;
			if(!mexact.isUndefined() && !CALCULATOR->aborted() && mstruct.isApproximate() && !mexact.isApproximate()) {r.exact = mexact; r.have_exact = true;}
			adaptive_interval_display(printops, without_texts(str), parsed_struct);
			printops.allow_factorization = printops.allow_factorization || evalops.structuring == STRUCTURING_FACTORIZE || do_factors;
			vector<string> alt_results;
			bool exact_comparison = false;
			string &result = r.result;
			// (1.15.0) an exact whole number or ending decimal of up to FULL_DIGITS digits: all its digits (the precision is
			// raised only while it is printed, and set back below)
			const int prec_set = CALCULATOR->getPrecision(), min_exp_set = printops.min_exp;
			if(printops.base == 10) {
				int full = exact_full_digits(mstruct);
				if(full > prec_set && full <= FULL_DIGITS) { CALCULATOR->setPrecision(full); printops.min_exp = EXP_NONE; }
			}
			if(do_calendars && mstruct.isDateTime()) {
				static const struct {const char *title; CalendarSystem c;} cal[] = {{"Gregorian:", CALENDAR_GREGORIAN}, {"Hebrew:", CALENDAR_HEBREW}, {"Islamic:", CALENDAR_ISLAMIC}, {"Persian:", CALENDAR_PERSIAN}, {"Indian national:", CALENDAR_INDIAN}, {"Chinese:", CALENDAR_CHINESE}, {"Julian:", CALENDAR_JULIAN}, {"Revised julian:", CALENDAR_MILANKOVIC}, {"Coptic:", CALENDAR_COPTIC}, {"Ethiopian:", CALENDAR_ETHIOPIAN}};
				for(size_t ic = 0; ic < sizeof(cal) / sizeof(cal[0]); ic++) {
					long int y, m, d;
					if(!result.empty()) result += "\n";
					result += cal[ic].title; result += " ";
					if(!dateToCalendar(*mstruct.datetime(), y, m, d, cal[ic].c)) {result += "failed"; continue;}
					result += i2s(d) + " " + monthName(m, cal[ic].c, true) + " " + i2s(y);
					if(cal[ic].c == CALENDAR_CHINESE) {
						long int cy, yc, st, br;
						chineseYearInfo(y, cy, yc, st, br);
						result += " (" + chineseStemName(st) + " " + chineseBranchName(br) + ")";
					}
				}
			} else if(do_bases) {
				int bases[] = {BASE_BINARY, BASE_OCTAL, BASE_DECIMAL, BASE_HEXADECIMAL};
				for(int ib = 0; ib < 4; ib++) {
					if(ib) result += " = ";
					printops.base = bases[ib];
					MathStructure m(mstruct);
					m.format(printops);
					result += m.print(printops);
				}
				if(caf) gsub(" cis ", "∠", result);
			} else {
				if(binary_prefixes == 2) {
					printops.use_unit_prefixes = true;
					int iu = has_information_unit(mstruct, true);
					CALCULATOR->useBinaryPrefixes(iu > 0 ? 1 : 2);
					if(iu == 1) printops.use_denominator_prefix = false;
					else if(iu > 1) printops.use_denominator_prefix = true;
					else {printops.use_prefixes_for_currencies = true; printops.use_prefixes_for_all_units = true;}
				}
				if(auto_fraction != AUTOMATIC_FRACTION_OFF || auto_approx != AUTOMATIC_APPROXIMATION_OFF) {
					print_dual(mstruct, without_texts(str), parsed_struct, mexact, result, alt_results, printops, evalops, auto_fraction, auto_approx, caf, &exact_comparison, true, false, 0, TAG_TYPE_HTML, -1, had_to);
					if(!alt_results.empty()) {
						bool use_par = mstruct.isComparison() || mstruct.isLogicalAnd() || mstruct.isLogicalOr();
						string last = result;
						result = "";
						size_t n = 0;
						for(size_t ia = 0; ia < alt_results.size(); ia++) {
							if(alt_results[ia] == CALCULATOR->timedOutString()) continue;
							if(n++ > 0) result += " = ";
							if(use_par) result += "(";
							result += alt_results[ia];
							if(use_par) result += ")";
						}
						if(n == 0) {
							result = last;
						} else {
							result += (mstruct.isApproximate() || is_approx) ? " " SIGN_ALMOST_EQUAL " " : " = ";
							if(use_par) result += "(";
							result += last;
							if(use_par) result += ")";
						}
					} else if(mstruct.isComparison() || mstruct.isLogicalOr() || mstruct.isLogicalAnd()) {
						r.comparison = true;
					}
				} else {
					if(printops.spell_out_logical_operators && test_parsed_comparison(parsed_struct)) {
						if(mstruct.isZero()) {Variable *v = CALCULATOR->getActiveVariable("false"); if(v) mstruct.set(v);}
						else if(mstruct.isOne()) {Variable *v = CALCULATOR->getActiveVariable("true"); if(v) mstruct.set(v);}
					}
					if(printops.base == BASE_TIME) convert_for_time_format(mstruct, evalops, true);
					if(mstruct.isComparison() || mstruct.isLogicalOr() || mstruct.isLogicalAnd()) r.comparison = true;
					mstruct.removeDefaultAngleUnit(evalops);
					mstruct.format(printops);
					mstruct.removeDefaultAngleUnit(evalops);
					result = mstruct.print(printops);
					if(caf) gsub(" cis ", "∠", result);
				}
			}
			r.approx = (exact_comparison || !alt_results.empty()) ? false : (is_approx || r.value.isApproximate());
			// (1.15.0) taylor(…) alone: its terms from the lowest degree up, and the remainder O(…)
			if(g_taylor && g_taylor_last.valid && !had_to && !do_bases && !do_factors && parsed_struct.isFunction() && parsed_struct.function() == g_taylor && !CALCULATOR->aborted()) {
				result = taylor_ascending(printops, evalops);
				r.approx = false;
				for(size_t ic = 0; ic < g_taylor_last.c.size(); ic++) if(g_taylor_last.c[ic].isApproximate()) r.approx = true;
			}
			if(CALCULATOR->getPrecision() != prec_set) CALCULATOR->setPrecision(prec_set);
			printops.min_exp = min_exp_set;
			if(CALCULATOR->aborted()) r.timed_out = true;
		}
		// parsed expression, printed as calculateAndPrint() does
		PrintOptions po_parsed;
		po_parsed.preserve_format = true;
		po_parsed.show_ending_zeroes = false;
		po_parsed.lower_case_e = printops.lower_case_e;
		po_parsed.lower_case_numbers = printops.lower_case_numbers;
		po_parsed.base_display = printops.base_display;
		po_parsed.twos_complement = printops.twos_complement;
		po_parsed.hexadecimal_twos_complement = printops.hexadecimal_twos_complement;
		po_parsed.base = evalops.parse_options.base;
		if(po_parsed.base == BASE_CUSTOM || (po_parsed.base < BASE_CUSTOM && !CALCULATOR->usesIntervalArithmetic() && po_parsed.base != BASE_UNICODE)) {
			po_parsed.base = 10;
			po_parsed.min_exp = 6;
			po_parsed.use_max_decimals = true;
			po_parsed.max_decimals = 5;
			po_parsed.preserve_format = false;
		}
		po_parsed.abbreviate_names = false;
		po_parsed.digit_grouping = printops.digit_grouping;
		po_parsed.use_unicode_signs = printops.use_unicode_signs;
		po_parsed.multiplication_sign = printops.multiplication_sign;
		po_parsed.division_sign = printops.division_sign;
		po_parsed.short_multiplication = false;
		po_parsed.excessive_parenthesis = true;
		po_parsed.improve_division_multipliers = false;
		po_parsed.restrict_to_parent_precision = false;
		po_parsed.spell_out_logical_operators = printops.spell_out_logical_operators;
		po_parsed.interval_display = INTERVAL_DISPLAY_PLUSMINUS;
		if(CALCULATOR->aborted()) {CALCULATOR->stopControl(); CALCULATOR->startControl(200);}
		parsed_struct.format(po_parsed);
		r.parsed = parsed_struct.print(po_parsed);
		CALCULATOR->stopControl();
	}
	if(cbase_set) CALCULATOR->setCustomOutputBase(save_cbase);
	CALCULATOR->useBinaryPrefixes(save_bin);
	CALCULATOR->setFixedDenominator(save_fden);
	if(r.timed_out) r.result = "";
}

// libqalculate parses and evaluates recursively; ~2000 nested calls overflow the stack (SIGSEGV)
static bool too_deeply_nested(const string &s, int max_depth = 300) {
	int depth = 0, powers = 0, open = 0;
	for(size_t i = 0; i < s.size(); i++) {
		// ((2.2.1, BR-5) and signs that take all that follows them, without a bracket: √√√…, ~~~…, |||…, ∑∑∑…, √2√2√2…; until then 6,000 √
		// ended the engine. Counted until a sign that ends what they take)
		if(s[i] == '~' || s[i] == '|' || s.compare(i, 3, "√") == 0 || s.compare(i, 3, "∛") == 0 || s.compare(i, 3, "∜") == 0 || s.compare(i, 3, "∑") == 0 || s.compare(i, 3, "∏") == 0
		   || s.compare(i, 3, "∫") == 0) { if(++open > max_depth) return true; }
		else if(s[i] == '+' || s[i] == '-' || s[i] == '/' || s[i] == ',' || s[i] == ';' || s[i] == ')' || s[i] == ']' || (s[i] == '*' && (i + 1 >= s.size() || s[i + 1] != '*') && (i == 0 || s[i - 1] != '*'))
		        || s.compare(i, 3, "−") == 0 || s.compare(i, 2, "×") == 0) open = 0;
		if(s[i] == '*' && i + 1 < s.size() && s[i + 1] == '*' && ++powers > 1000) return true;  // (a**b**c is a^b^c)
		if(s[i] == '(' || s[i] == '[' || s[i] == '{') {if(++depth > max_depth) return true;}
		else if((s[i] == ')' || s[i] == ']' || s[i] == '}') && depth > 0) depth--;
		else if(s[i] == '^' && ++powers > 1000) return true;  // a^b^c^... nests to the right
	}
	return false;
}

static bool restart_after_reply = false;
// ((2.2.1, BR-6) a calculation of a command other than calc (ans given back, the range of a graph) that did not end in its time and had to be
// stopped by force: libqalculate's state is not safe then, and the app starts a new engine, as after calc
static bool stopped_by_force(bool ended, const MathStructure &m) {
	if(!ended && m.isAborted()) restart_after_reply = true;
	return !ended;
}


// (1.16.0, fix/insert-exact) An approximate result whose exact form the automatic approximation did not give (π, e,
// 2^(1/3), ln(2), 1/3 + √(2), a matrix with √(2): the exact form is the expression itself, or it was not shown): worked out
// again exactly, briefly (400 ms), for the text to insert it. Kept only when it is exact, not long (60 parts, 2000
// characters) and not a calculation left undone (an integral, a solution or a limit the engine could only approximate).
// ((2.2.1, answer-text) a complex answer in another form than 3 + 4i: worked out again in that one, exact or not. Read again as it is written, its angle was
// another one: 5e^(i × arctan(4/3)) with the angles in degrees, where arctan gives 53.13…, and 36° was written 0.2π° (NG-128, NG-200)
static bool has_complex_form(const MathStructure &m) {
	if(m.isFunction() && m.function()->id() == FUNCTION_ID_CIS) return true;
	if((m.isNumber() && m.number().hasImaginaryPart()) || (m.isVariable() && m.variable()->id() == VARIABLE_ID_I)) return true;
	for(size_t i = 0; i < m.size(); i++) if(has_complex_form(m[i])) return true;
	return false;
}
static void exact_again(CalcResult &r, EvaluationOptions eo) {
	const bool turned = eo.complex_number_form != COMPLEX_NUMBER_FORM_RECTANGULAR && has_complex_form(r.have_exact ? r.exact : r.value);
	if(!r.recalc_ok || (!turned && (r.have_exact || !r.value.isApproximate()))) return;
	if(turned) {
		eo.complex_number_form = COMPLEX_NUMBER_FORM_RECTANGULAR;
		MathStructure mr;
		CALCULATOR->beginTemporaryStopMessages();
		MathStructure mr_typed;
		const bool done = CALCULATOR->calculate(&mr, r.evaluated, 2000, eo, &mr_typed);
		if(done && !mr.isAborted()) no_dose_unasked(mr, mr_typed, r.evaluated, eo);
		CALCULATOR->endTemporaryStopMessages();
		if(done && !mr.isAborted() && !mr.isUndefined()) { r.exact = mr; r.have_exact = true; }
	}
	eo.approximation = APPROXIMATION_EXACT;
	MathStructure mx, mx_typed;
	CALCULATOR->beginTemporaryStopMessages();
	bool ok = CALCULATOR->calculate(&mx, r.evaluated, 400, eo, &mx_typed);
	if(ok && !mx.isAborted()) no_dose_unasked(mx, mx_typed, r.evaluated, eo);
	CALCULATOR->endTemporaryStopMessages();
	if(!ok || mx.isAborted() || mx.isApproximate() || mx.isUndefined() || mx.countTotalChildren(false) > 60) return;
	if(left_undone(mx)) return;
	if(print_input(as_answer(mx)).size() > 2000) return;
	r.exact = mx; r.have_exact = true;
}

// ---- (1.18.0, ④ Check with units) The units of an answer, for the line under it: the answer in the SI base units (49 N → 49 kg·m/s²)
// and its dimension as the powers of the seven base units ("kg1 m1 s-2"), from which the page names the quantity (force); and a sum whose
// terms have units that do not match (1 m + 1 s, 1 m + 1, 1 m² + 1 m), which libqalculate leaves as it is without a message.
static const char *const SI_BASE[] = {"g", "m", "s", "A", "K", "mol", "cd"}; // (the gram is the base unit of mass in libqalculate: kg = k + g)
static int si_base_index(const Unit *u) {
	if(!u || u->subtype() != SUBTYPE_BASE_UNIT) return -1;
	const string &n = u->referenceName();
	for(int i = 0; i < 7; i++) if(n == SI_BASE[i]) return i;
	return -1;
}
// the powers of the base units in a value in base units (a number times units and their powers); false for anything else (an
// unknown, a function, a variable, a sum, a currency or a base unit that is not SI: rad, bit …)
static bool si_powers(const MathStructure &m, Number pw[7], int depth = 0) {
	if(depth > 40) return false;
	switch(m.type()) {
		case STRUCT_NUMBER: return true;
		case STRUCT_UNIT: {
			int i = si_base_index(m.unit());
			if(i < 0) return false;
			pw[i] += 1;
			return true;
		}
		case STRUCT_POWER: {
			if(!m[0].isUnit() || !m[1].isNumber() || !m[1].number().isRational()) return false;
			int i = si_base_index(m[0].unit());
			if(i < 0) return false;
			pw[i] += m[1].number();
			return true;
		}
		case STRUCT_MULTIPLICATION: {
			for(size_t k = 0; k < m.size(); k++) if(!si_powers(m[k], pw, depth + 1)) return false;
			return true;
		}
		case STRUCT_NEGATE: return si_powers(m[0], pw, depth + 1);
		default: return false;
	}
}
// "kg1 m2 s-2" (in the order kg m s A K mol cd; kg for the base of mass, as one says it); "" without a unit
static string si_dim(const Number pw[7]) {
	static const char *const SHOWN[] = {"kg", "m", "s", "A", "K", "mol", "cd"};
	string s;
	for(int i = 0; i < 7; i++) {
		if(pw[i].isZero()) continue;
		if(!s.empty()) s += " ";
		s += SHOWN[i];
		s += pw[i].print();
	}
	return s;
}
// the dimension of a term of a sum: false when it cannot be told (an unknown, a function …)
static bool term_dim(const MathStructure &t, const EvaluationOptions &eo, string &dim) {
	if(!t.containsType(STRUCT_UNIT, false, true, true)) {
		if(t.isNumber() || (t.isNegate() && t[0].isNumber())) { dim = ""; return true; }
		return false;
	}
	MathStructure b = CALCULATOR->convertToBaseUnits(t, eo);
	Number pw[7];
	if(!si_powers(b, pw)) return false;
	dim = si_dim(pw);
	return true;
}
// a sum anywhere in the answer whose terms do not have one dimension (each term in base units); a term that cannot be told
// (x + 1 m may be right) says nothing about its sum. a, b: the dimensions of two terms that differ ("" for a number)
static bool unit_mismatch(const MathStructure &m, const EvaluationOptions &eo, string &a, string &b, int depth = 0) {
	if(depth > 30 || CALCULATOR->aborted()) return false;
	if(m.isAddition() && m.containsType(STRUCT_UNIT, false, true, true)) {
		vector<string> dims;
		bool known = true;
		for(size_t k = 0; k < m.size() && known; k++) {
			string d;
			if(term_dim(m[k], eo, d)) dims.push_back(d);
			else known = false;
		}
		if(known) for(size_t k = 1; k < dims.size(); k++) if(dims[k] != dims[0]) { a = dims[0]; b = dims[k]; return true; }
	}
	for(size_t k = 0; k < m.size(); k++) if(unit_mismatch(m[k], eo, a, b, depth + 1)) return true;
	return false;
}
// an angle unit in a value (rad, °, gon …): libqalculate makes the radian m/m, so that 1 rad/s would be "1 m/(m·s)" in base units
static bool has_angle_unit(const MathStructure &m, int depth = 0) {
	if(depth > 40) return false;
	if(m.isUnit()) { Unit *u = m.unit(), *rad = CALCULATOR->getRadUnit(); return u == rad || (u && rad && u->baseUnit() == rad); }
	for(size_t k = 0; k < m.size(); k++) if(has_angle_unit(m[k], depth + 1)) return true;
	return false;
}
// the reply's "units": {"base": the answer in SI base units, "dim": its dimension, "approx": the base form is approximate}, for an
// answer with SI units only (no currency, no unknown); or "mismatch": {"a": a dimension, "b": another}
static void unit_info(const CalcResult &r, const EvaluationOptions &eo, PrintOptions po, JOut &out) {
	if(!r.have_value || r.timed_out || r.forced || r.result.size() > 4000 || !r.value.containsType(STRUCT_UNIT, false, true, true)) return;
	if(r.value.countTotalChildren(false) > 400) return;
	CALCULATOR->beginTemporaryStopMessages();
	string a, b;
	if(unit_mismatch(r.value, eo, a, b)) {
		CALCULATOR->endTemporaryStopMessages();
		out.raw("mismatch", "{\"a\":" + jstr(a) + ",\"b\":" + jstr(b) + "}");
		return;
	}
	if(has_angle_unit(r.value)) { CALCULATOR->endTemporaryStopMessages(); return; } // (no line: an angle has no SI dimension)
	MathStructure mb = CALCULATOR->convertToBaseUnits(r.value, eo);
	Number pw[7];
	string dim;
	bool ok = si_powers(mb, pw) && !(dim = si_dim(pw)).empty();
	// (1.18.1, the review of 11-30) only whole powers: (1 m)^(1/3) gave the line "m^3.333333333E−11·m^0.3333333333", a quantity
	// that has no name; a unit to a fractional power is not a quantity of physics, so it gets no line
	for(int i = 0; ok && i < 7; i++) if(!pw[i].isInteger()) ok = false;
	string base;
	bool ap = false;
	if(ok) {
		// printed in the units of SI themselves, without prefixes (kg for mass): 3.6E6 kg·m²/s², not 3.6 kg·m²/ms²; 1/s, not m/(m·s)
		static const char *const SHOWN[] = {"kg", "m", "s", "A", "K", "mol", "cd"};
		string to;
		for(int i = 0; i < 7; i++) {
			if(pw[i].isZero()) continue;
			if(!to.empty()) to += "*";
			to += SHOWN[i];
			if(!pw[i].isOne()) to += "^(" + pw[i].print() + ")";
		}
		MathStructure mc = CALCULATOR->convert(r.value, to, eo);
		Number pc[7];
		if(!mc.isAborted() && si_powers(mc, pc) && si_dim(pc) == dim) mb = mc;
		po.is_approximate = &ap;
		po.use_unit_prefixes = false;
		po.use_prefixes_for_all_units = false;
		po.use_prefixes_for_currencies = false;
		mb.format(po);
		base = mb.print(po);
	}
	CALCULATOR->endTemporaryStopMessages();
	if(!ok || base.empty()) return;
	out.raw("units", "{\"base\":" + jstr(base) + ",\"dim\":" + jstr(dim) + ",\"approx\":" + string(ap || mb.isApproximate() ? "true" : "false") + "}");
}

// ((2.2.0, ChatGPT's review QRF-41, the owner's decision of 12-20 11:05) The definitions a calculation makes have the limit of define_var and
// define_func (MAX_DEF_INPUT characters): "name := body", "name(args) := body", "name = body" at the start and every save(body, …), read from
// the text as the page reads them (definitionLength in core/src/engine.ts), so that a calculation that does not come through the page's
// check (a new caller, a bug) is held too. The text is read generously (a byte from 0x80 counts as a letter of a name); libqalculate's
// expression_contains_save_function then says whether the expression really defines something, so that an equation is never refused.
static bool name_byte(unsigned char c) { return c == '_' || (c < 0x80 && isalnum(c)) || c >= 0x80; }
static long first_arg_chars(const string &t, size_t from) {
	int depth = 0;
	char quote = 0;
	for(size_t i = from; i < t.size(); i++) {
		char c = t[i];
		if(quote) { if(c == quote) quote = 0; continue; }
		if(c == '"' || c == '\'') quote = c;
		else if(c == '(' || c == '[' || c == '{') depth++;
		else if(c == ')' || c == ']' || c == '}') { if(depth == 0) return -1; depth--; }
		else if(c == ',' && depth == 0) {
			size_t a = from, b = i;
			while(a < b && isspace((unsigned char) t[a])) a++;
			while(b > a && isspace((unsigned char) t[b - 1])) b--;
			return (long) utf8_chars(t.substr(a, b - a));
		}
	}
	return -1;
}
static long definition_chars(const string &e) {
	size_t a = 0, b = e.size();
	while(a < b && isspace((unsigned char) e[a])) a++;
	while(b > a && isspace((unsigned char) e[b - 1])) b--;
	const string t = e.substr(a, b - a);
	long longest = -1;
	size_t i = 0;
	if(!t.empty() && name_byte(t[0]) && !isdigit((unsigned char) t[0])) {
		while(i < t.size() && name_byte(t[i])) i++;
		const string name = t.substr(0, i);
		size_t j = i;
		while(j < t.size() && isspace((unsigned char) t[j])) j++;
		bool ok = true;
		if(j < t.size() && t[j] == '(') {
			size_t k = t.find_first_of("()", j + 1);
			if(k != string::npos && t[k] == ')') j = k + 1; else ok = false;
		}
		if(ok) {
			while(j < t.size() && isspace((unsigned char) t[j])) j++;
			if(j < t.size() && t[j] == ':') j++;
			bool ans = name == "ans" || (name.size() == 4 && name.compare(0, 3, "ans") == 0 && isdigit((unsigned char) name[3]));
			if(j < t.size() && t[j] == '=' && (j + 1 >= t.size() || t[j + 1] != '=') && !ans) {
				size_t c = j + 1, d = t.size();
				while(c < d && isspace((unsigned char) t[c])) c++;
				longest = (long) utf8_chars(t.substr(c, d - c));
			}
		}
	}
	char quote = 0;
	for(size_t p = 0; p < t.size(); p++) {
		char c = t[p];
		if(quote) { if(c == quote) quote = 0; continue; }
		if(c == '"' || c == '\'') { quote = c; continue; }
		// (a byte from 0x80 before "save" is not taken as a letter here: "×save(" is a save; the parse decides)
		if(c != 's' || (p > 0 && (unsigned char) t[p - 1] < 0x80 && name_byte(t[p - 1])) || t.compare(p, 4, "save") != 0) continue;
		size_t q = p + 4;
		while(q < t.size() && isspace((unsigned char) t[q])) q++;
		if(q >= t.size() || t[q] != '(') continue;
		long n = first_arg_chars(t, q + 1);
		if(n > longest) longest = n;
	}
	return longest;
}

static string cmd_calc(const JVal &req, JOut &out) {
	string expr = req.str("expr");
	int timeout = asked_timeout(req, "calc");
	int max_chars = req.integer("max_chars", 200000, 100, 10000000);
	// A result longer than max_chars is cut. With tail_chars (the live preview) its end is kept
	// too, so that the beginning and the end can be shown, with "chars" and "digits" of the whole.
	int tail_chars = req.integer("tail_chars", 0, 0, 1000000);
	bool store = req.boolean("store", false);
	bool preview = req.boolean("preview", !store);
	Opts op = make_opts(req.get("opts"));
	if(store) ans_as_it_is();
	CALCULATOR->clearMessages();
	if(too_deeply_nested(expr)) return "The expression is nested too deeply";
	string uexpr = CALCULATOR->unlocalizeExpression(expr, op.eo.parse_options);
	// ((2.2.0, QRF-41) a definition longer than MAX_DEF_INPUT: refused before it is worked out, as define_var and define_func refuse it.
	// Only when the calculation is run (not a preview, which changes nothing), and only when libqalculate's own test says that it defines
	// something (expression_contains_save_function: ":=", "name = …" or a save( that the parse finds), so that an equation is never refused)
	if(!preview && definition_chars(expr) > (long) MAX_DEF_INPUT && expression_contains_save_function(uexpr, op.eo.parse_options))
		return "The definition is too long (at most 20,000 characters)";
	// ((2.2.1, BR-1, BR-2) a definition that comes back to itself (kept by a version before; define_var and define_func refuse it now), and a
	// definition named ans … ans5: said, nothing worked out
	const Walk w = walk_text(uexpr, op.eo);
	if(!w.circle.empty()) return uses_itself(w.circle);
	if(!preview && !w.ans.empty()) return "\"" + w.ans + "\" is a built-in name and cannot be used";
	string unread = w.refusal(uexpr, op.eo);
	if(!unread.empty()) return unread;  // (before anything is worked out: a definition would keep the rest of its text)
	// A live preview must not change anything: while "a = a + 1" is being typed it would
	// otherwise run again after every key press. It runs when "=" is pressed.
	if(preview) {
		bool deferred = w.changes || expression_contains_save_function(uexpr, op.eo.parse_options);
		if(deferred) {
			CALCULATOR->clearMessages();
			out.str("result", "").str("parsed", "").boolean("approx", false).boolean("comparison", false)
			   .boolean("timeout", false).boolean("deferred", true).raw("messages", "[]");
			return "";
		}
	}
	CalcResult r;
	AsItWas defined(preview ? vector<string>() : w.made);
	calculate_once(uexpr, timeout, op.eo, op.po, op.af, op.aa, r);
	bool error = false;
	string msgs = collect_messages(whole_words(op.eo) ? &unread : nullptr, &error);
	if(r.forced) restart_after_reply = true;  // libqalculate state is not safe after a forced thread cancel
	else if(error) {  // (an answer with an error is none: ans stays, and what is defined; "kept" says so to the page)
		defined.put_back();
		CALCULATOR->clearMessages();
		if(store) out.boolean("kept", false);
		store = false;
	}
	if(!unread.empty()) return refuse_unread(unread);  // (the unit after "to", a text read by a function)
	if((store || req.boolean("input", false)) && r.have_value && !r.timed_out) exact_again(r, op.eo);
	if(store && r.have_value && !r.timed_out) {
		store_ans(r.value);
		// (1.16.0) the event "ans" gives the text to insert from the exact form, when there is one
		if(r.have_exact) {g_ans_exact = as_answer(r.exact); g_ans_exact_set = true;}
	}
	string tail;
	size_t full_chars = 0, full_digits = 0, head_bytes = (size_t) max_chars;
	if(r.result.size() > (size_t) max_chars) {
		full_chars = utf8_chars(r.result);
		full_digits = count_digits(r.result);
		if(tail_chars > 0 && tail_chars * 2 <= max_chars) {
			tail = utf8_tail(r.result, (size_t) tail_chars);
			head_bytes = (size_t) (max_chars - tail_chars);
		}
	}
	bool truncated = truncate_utf8(r.result, head_bytes);
	truncate_utf8(r.parsed, 2000);
	out.str("result", r.result).str("parsed", r.parsed).boolean("approx", r.approx)
	   .boolean("comparison", r.comparison).boolean("timeout", r.timed_out).boolean("truncated", truncated);
	if(truncated) {
		out.num("chars", (double) full_chars).num("digits", (double) full_digits);
		if(!tail.empty()) out.str("tail", tail);
	}
	out.raw("messages", msgs);
	// (1.18.0, ④) the units of the answer, or terms whose units do not match
	unit_info(r, op.eo, op.po, out);
	// (1.15.0) a line of the history worked out again in place ("input":true, without "store", so that ans stays): the
	// text to insert its result, as the event "ans" gives it after a calculation that is stored
	if(req.boolean("input", false) && r.have_value && !r.timed_out) out.str("input", exact_input(r));
	return "";
}

// The longest run of decimal digits in a text (how many digits a value was printed with).
static int longest_digit_run(const string &s) {
	int best = 0, n = 0;
	for(size_t i = 0; i < s.size(); i++) {
		if(s[i] >= '0' && s[i] <= '9') {if(++n > best) best = n;}
		else n = 0;
	}
	return best;
}

static bool is_digit(char c) { return c >= '0' && c <= '9'; }
static bool continues_name(char c) { return is_digit(c) || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_' || c == '.' || (unsigned char) c >= 0x80; }

// libqalculate reads a number one digit at a time, in time that grows with the square of its
// length: a saved ans of 200000 digits ("interval(3.14159…, 3.14159…)", 400000 characters) took
// 3.4 s on a PC. Decimal numbers of LONG_NUMBER digits or more are therefore read here with GMP
// (exactly, as libqalculate reads them: digits / 10^decimals × 10^exponent) and put into the
// expression as temporary variables, which are deleted again after the calculation.
static const size_t LONG_NUMBER = 2000;
static const long LONG_EXPONENT = 1000000; // (10^1,000,000 as a whole number: about 0.01 s and 0.4 MB)
static string read_long_numbers(const string &s, vector<KnownVariable*> &vars) {
	string out;
	size_t i = 0, n = s.size();
	while(i < n) {
		if(!is_digit(s[i]) || (i > 0 && continues_name(s[i - 1]))) {out += s[i++]; continue;}
		size_t j = i;
		while(j < n && is_digit(s[j])) j++;
		size_t int_end = j, frac_start = j, frac_end = j;
		if(j < n && s[j] == '.') {
			frac_start = ++j;
			while(j < n && is_digit(s[j])) j++;
			frac_end = j;
		}
		long exp10 = 0;
		if(j < n && s[j] == 'E') {
			size_t k = j + 1;
			bool neg = false;
			if(k < n && (s[k] == '-' || s[k] == '+')) {neg = s[k] == '-'; k++;}
			size_t k2 = k;
			while(k2 < n && is_digit(s[k2])) k2++;
			if(k2 > k && k2 - k < 10) {exp10 = strtol(s.substr(k, k2 - k).c_str(), NULL, 10); if(neg) exp10 = -exp10; j = k2;}
		}
		size_t ndigits = (int_end - i) + (frac_end - frac_start);
		long e = exp10 - (long) (frac_end - frac_start);
		// ((1.17.0, the ECC review of 1.16.5, HIGH) a huge power of ten is not built as a whole number: 10^999,997,000 took 36 s
		// and over a gigabyte for one number of a saved ans (3.14…E999999990 at a precision of 3000), and every new engine began
		// with it. libqalculate keeps such a number as digits × 10^exponent, at once)
		if(ndigits < LONG_NUMBER || (j < n && continues_name(s[j])) || e > LONG_EXPONENT || e < -LONG_EXPONENT) {out += s.substr(i, j - i); i = j; continue;}
		string digits = s.substr(i, int_end - i) + s.substr(frac_start, frac_end - frac_start);
		mpz_t p;
		mpq_t q;
		mpz_init(p);
		mpq_init(q);
		mpz_set_str(mpq_numref(q), digits.c_str(), 10);
		mpz_ui_pow_ui(p, 10, (unsigned long) (e < 0 ? -e : e));
		if(e >= 0) mpz_mul(mpq_numref(q), mpq_numref(q), p);
		else mpz_set(mpq_denref(q), p);
		mpq_canonicalize(q);
		Number nr;
		nr.setInternal(q);
		mpq_clear(q);
		mpz_clear(p);
		KnownVariable *v = new KnownVariable("", "qcalc_long_number_" + i2s((long) vars.size()), MathStructure(nr), "", false, true);
		CALCULATOR->addVariable(v);
		vars.push_back(v);
		out += v->referenceName();
		i = j;
	}
	return out;
}

// Restore "ans" (the app saves its value and gives it back to a new engine process). An
// approximate value is saved with all its digits ("interval(3.14159…, 3.14159…)"); it is read
// with at least that many digits of precision, otherwise the restored ans would keep only
// about 38 of them (a new engine starts with precision 10).
// ((1.17.1, item 11 of the list for 1.17, the ECC review of 1.16.4, LOW) the UTC offset of the phone now: the app gives it when it has
// changed since the engine started (summer time, another time zone), so that now and today follow without a new engine (which
// would lose the functions made with :=). Only "LOC+h:mm" / "LOC-h:mm" as Engine.posixTimeZone writes it.
static string cmd_set_tz(const JVal &req, JOut &out) {
	string tz = req.str("tz");
	bool ok = tz.size() >= 8 && tz.size() <= 10 && tz.compare(0, 3, "LOC") == 0 && (tz[3] == '+' || tz[3] == '-');
	size_t colon = tz.find(':');
	if(ok) ok = colon != string::npos && colon >= 5 && colon <= 6 && tz.size() == colon + 3;
	for(size_t i = 4; ok && i < tz.size(); i++) if(i != colon && (tz[i] < '0' || tz[i] > '9')) ok = false;
	if(ok) ok = atoi(tz.c_str() + 4) <= 14 && atoi(tz.c_str() + colon + 1) < 60;
	if(!ok) return "tz not valid";
	setenv("TZ", tz.c_str(), 1);
	tzset();
	out.boolean("set", true);
	return "";
}

// ((2.2.1, refactor/k2-engine-plot-221: WW-3 of QCalc実装2's whole review of 12-21, stage 1E of handoff/plan/refactor-prevention-221.md,
// the owner's decision; moved here for set_ans) a graph only computes. An expression of plot or plot3d, or a bound of its range, that defines or saves something
// is refused before any point is worked out, with the checks of calc's live preview: ":=" that libqalculate takes for a definition
// (expression_contains_save_function: "zv := x^2", "f(x) := x"), and save(…) and the other functions of changes_something, also inside a
// user function. Until then plot ["zv := x^2"] left zv the value of its last point, and plot ["x + save(7, \"zq\")"] made zq 7, with no
// word. An equation with "=" is not refused here: a plot works it out point by point as a comparison and defines nothing (zz2 = x: zz2
// stays undefined), and the page sends "x = 2" or "y = …" for lines of its own
// circle: the name of a definition it uses that comes back to itself (BR-2), or ""
// unread: (whole_words) what is said of a word of it, or of a definition it uses, that cannot be read
static bool text_changes_something(const string &text, const EvaluationOptions &eo, string &circle, string &unread) {
	if(too_deeply_nested(text)) return false;  // (refused by the command itself)
	string s = CALCULATOR->unlocalizeExpression(short_digits(text), eo.parse_options);  // ((N-1) a value of 200,000 digits given back as ans)
	if(s.find(":=") != string::npos && expression_contains_save_function(s, eo.parse_options)) return true;
	string from_str = s, to_str;
	CALCULATOR->parseComments(from_str, eo.parse_options);
	CALCULATOR->separateToExpression(from_str, to_str, eo, true);
	MathStructure m;
	CALCULATOR->beginTemporaryStopMessages();
	CALCULATOR->parse(&m, from_str, eo.parse_options);
	CALCULATOR->endTemporaryStopMessages();
	Walk w;
	w.whole = whole_words(eo);
	walk(m, w);
	circle = w.circle;
	unread = w.refusal(s, eo);
	return w.changes;
}

static string cmd_set_ans(const JVal &req, JOut &out) {
	string expr = req.str("expr");
	if(expr.empty()) return "expr missing";
	if(too_deeply_nested(expr)) return "The expression is nested too deeply";
	EvaluationOptions eo = plain_options(req);
	eo.parse_options.unknowns_enabled = false;  // (kk*2 is no value: it was 2 'k'², two unknowns)
	// ((2.2.1, N-1 of stage 0 (refactor/guards-221, I1-E4), the owner's decision of 12-21) the value given back as ans only computes, as a
	// graph (stage 1E): one that defines or saves something (":=", save(…) and the other functions of changes_something) is refused
	// before it is worked out. Until then set_ans "save(7, \"i1q\")" made i1q 7. The page gives it the values of its lines (numbers and
	// the expressions of their answers), which do neither: nothing it sends is refused
	// ((N-1, K9) a value that would define or save something is refused by the table of the commands before this runs)
	// ((2.1.0, fix/ans-restore) "approx": the decimal of an approximate line that has no exact form (ln 2 with 200,000 digits), as it was
	// shown: approximate again (a floating-point number), not an exact decimal (whose next answers, exact numbers of 200,000 digits, took
	// minutes) nor an interval (which shows one or two digits fewer)
	bool as_approx = req.boolean("approx", false);
	// ((2.1.0, fix/ans-restore) "keep": the event "ans" with the new value follows the reply, as after a calculation kept in the history,
	// so that the app keeps it for a new engine (Engine.java: after a calculation stopped by force, and for its next start). Without it
	// (the app's own restore, and the page before 2.1.0) a value given by the page was lost when the engine started again: a preview
	// that took too long, and ans was "undefined" (e^π with 200,000 digits under qemu), or the app started again with the ans from
	// before the newest line was edited.
	bool keep = req.boolean("keep", false);
	int save_prec = CALCULATOR->getPrecision();
	int need = longest_digit_run(expr) + 10;
	if(need > MAX_PRECISION + 10) need = MAX_PRECISION + 10;
	// ((2.0.1, fix/ans-precision, D-012) "precision": the digits the line was worked out with (the user's precision, as in the opts
	// of calc). Without it the value was worked out with the precision the engine had then (just started: about 40 digits), so
	// that the ans of a line of 200,000 digits had about 40 after the app started again. Exact values stay exact (1/3, the same
	// options as before); only the digits of an approximate value follow the line. Without "precision": as before.
	int want = req.integer("precision", 0, 0, MAX_PRECISION);
	if(want > 0) {
		if(need < want) need = want;
		if(need != save_prec) CALCULATOR->setPrecision(need);
	} else if(need > save_prec) CALCULATOR->setPrecision(need);
	vector<KnownVariable*> vars;
	string fast = read_long_numbers(expr, vars);
	MathStructure m, m_typed;
	// ((2.3.1, D-189) a value with a word that is no name now, or that is not read to its end, is not taken: ans stays as it was. It was worked out without the word until then, with nothing said)
	bool ok = !misread(fast, eo) && !stopped_by_force(CALCULATOR->calculate(&m, fast, 15000, eo, &m_typed), m) && !m.isAborted();
	if(ok) no_dose_unasked(m, m_typed, fast, eo);
	for(size_t i = 0; ok && i < vars.size(); i++) {
		// the value must not keep a reference to the temporary variables
		if(m.contains(MathStructure(vars[i]), true)) ok = false;
	}
	if(ok && as_approx && m.isNumber() && m.number().isReal()) {
		Number nr(m.number());
		if(nr.setToFloatingPoint()) {
			nr.setApproximate(true);
			nr.setPrecision(want > 0 ? want : need - 10);
			m.set(nr);
		}
	}
	if(ok) {
		put_for_variable(m, vans[0], MathStructure(vans[0]->get())); // ((NG-434) a value that has ans in it: not ans in itself)
		vans[0]->set(m);
		g_prev_ok = false; // ((B-10 H08) no "unstore" over a value the app gave
		if(keep) {
			g_ans_changed = true;
			g_ans_exact_set = false;
		}
	}
	for(size_t i = 0; i < vars.size(); i++) vars[i]->destroy();
	if(CALCULATOR->getPrecision() != save_prec) CALCULATOR->setPrecision(save_prec);
	CALCULATOR->clearMessages();
	out.boolean("set", ok);
	return "";
}

// ((2.1.0, fix/cas-wrong, B-10 H08) the value the last store_ans kept taken back: ans … ans5 as before it (once)
static string cmd_unstore(JOut &out) {
	bool ok = g_prev_ok;
	if(ok) {
		for(size_t i = 0; i < 5; i++) vans[i]->set(g_prev_ans[i]);
		g_prev_ok = false;
		g_ans_exact_set = false;
		g_ans_changed = true; // (the event "ans" with the value of ans again: Engine.java keeps it for its next start)
	}
	out.boolean("unstored", ok);
	return "";
}

static double to_double(const MathStructure &m, bool &ok) {
	ok = false;
	if(m.isNumber() && m.number().isReal()) {
		double d = m.number().floatValue();
		if(std::isfinite(d)) { ok = true; return d; }
	}
	return 0;
}

static string cmd_plot(const JVal &req, JOut &out) {
	const JVal *exprs = req.get("exprs");
	if(!exprs || exprs->t != JVal::ARR) return "exprs missing";
	string var = req.str("var", "x");
	int steps = req.integer("steps", 300, 10, 4000);
	int timeout = asked_timeout(req, "plot");
	if(exprs->a.size() > 12) return "too many expressions";
	Opts op = make_opts(req.get("opts"));
	EvaluationOptions eo = op.eo;
	eo.approximation = APPROXIMATION_APPROXIMATE;
	CALCULATOR->clearMessages();
	// ((WW-3, K9) nothing defined or saved by a graph: its fields are checked by the table of the commands before it runs)
	// the points are sent as doubles: do not compute them with up to 100000 digits
	int save_prec = CALCULATOR->getPrecision();
	if(save_prec > 20) CALCULATOR->setPrecision(20);
	long t0 = now_ms();
	// the range is user input too: evaluate it with a time limit
	MathStructure mmin, mmax;
	bool range_ok = !too_deeply_nested(req.str("min")) && !too_deeply_nested(req.str("max"))
	   && !stopped_by_force(CALCULATOR->calculate(&mmin, CALCULATOR->unlocalizeExpression(req.str("min", "-10"), eo.parse_options), 2000, eo), mmin)
	   && !stopped_by_force(CALCULATOR->calculate(&mmax, CALCULATOR->unlocalizeExpression(req.str("max", "10"), eo.parse_options), 2000, eo), mmax);
	bool ok1 = false, ok2 = false;
	double dmin = range_ok ? to_double(mmin, ok1) : 0, dmax = range_ok ? to_double(mmax, ok2) : 0;
	if(!ok1 || !ok2 || !(dmin < dmax)) { CALCULATOR->setPrecision(save_prec); collect_messages(); return "invalid range"; }
	string series = "[";
	for(size_t i = 0; i < exprs->a.size(); i++) {
		if(i) series += ",";
		string xs = "[", ys = "[";
		long left = timeout - (now_ms() - t0);  // one time budget for all series
		if(exprs->a[i].t == JVal::STR && !too_deeply_nested(exprs->a[i].s) && left >= 50) {
			MathStructure xv;
			MathStructure yv = CALCULATOR->expressionToPlotVector(CALCULATOR->unlocalizeExpression(exprs->a[i].s, eo.parse_options), mmin, mmax, steps, false, &xv, var, eo.parse_options, (int) left);
			if(yv.isVector() && xv.isVector()) {
				size_t n = yv.size() < xv.size() ? yv.size() : xv.size();
				for(size_t j = 0; j < n; j++) {
					bool okx, oky;
					double dx = to_double(xv[j], okx), dy = to_double(yv[j], oky);
					if(!okx) continue;
					if(xs.size() > 1) { xs += ","; ys += ","; }
					xs += jnum(dx);
					ys += oky ? jnum(dy) : "null";
				}
			}
		}
		xs += "]";
		ys += "]";
		series += "{\"x\":" + xs + ",\"y\":" + ys + "}";
	}
	series += "]";
	CALCULATOR->setPrecision(save_prec);
	out.raw("series", series).raw("messages", collect_messages());
	return "";
}

// A plotted value: a real number, also when rounding left a negligible imaginary part.
static bool plot_value(const MathStructure &m, double &d) {
	if(!m.isNumber() || m.number().includesInfinity()) return false;
	const Number &n = m.number();
	if(n.hasImaginaryPart()) {
		double re = n.realPart().floatValue(), im = n.imaginaryPart().floatValue();
		if(!std::isfinite(re) || !std::isfinite(im) || std::fabs(im) > 1e-12 * std::max(1.0, std::fabs(re))) return false;
		d = re;
		return true;
	}
	d = n.floatValue();
	return std::isfinite(d);
}

static string jnum12(double d) {
	if(!std::isfinite(d)) return "null";
	char buf[32];
	snprintf(buf, sizeof(buf), "%.12g", d);
	return buf;
}

// 3D plot: z = f(x, y) on a regular grid, nx columns (x) by ny rows (y). For each expression
// "z" holds the rows one after another (ny * nx values); a value that is not a real number
// (complex, undefined, infinite, with a unit) is null. One time budget for all expressions;
// when it runs out, the rest of the grid is null and "complete" is false.
static string cmd_plot3d(const JVal &req, JOut &out) {
	const JVal *exprs = req.get("exprs");
	if(!exprs || exprs->t != JVal::ARR || exprs->a.empty()) return "exprs missing";
	if(exprs->a.size() > 4) return "too many expressions";
	int nx = req.integer("nx", 41, 2, 121), ny = req.integer("ny", 41, 2, 121);
	int timeout = asked_timeout(req, "plot3d");
	Opts op = make_opts(req.get("opts"));
	EvaluationOptions eo = op.eo;
	eo.approximation = APPROXIMATION_APPROXIMATE;
	eo.interval_calculation = INTERVAL_CALCULATION_NONE;
	eo.allow_complex = true;
	eo.parse_options.read_precision = DONT_READ_PRECISION;
	CALCULATOR->clearMessages();
	// ((WW-3) nothing defined or saved by a graph: the expressions and the four bounds)
	// ((WW-3, K9) its fields are checked by the table of the commands before it runs)
	// the points are sent as doubles: do not compute them with up to 100000 digits
	int save_prec = CALCULATOR->getPrecision();
	if(save_prec > 20) CALCULATOR->setPrecision(20);
	long t0 = now_ms();
	// the ranges are user input too: evaluate them with a time limit
	const char *keys[4] = {"xmin", "xmax", "ymin", "ymax"};
	const char *defaults[4] = {"-5", "5", "-5", "5"};
	MathStructure lim[4];
	double d[4] = {0, 0, 0, 0};
	for(int k = 0; k < 4; k++) {
		string s = req.str(keys[k], defaults[k]);
		bool ok = false;
		if(!too_deeply_nested(s) && !stopped_by_force(CALCULATOR->calculate(&lim[k], CALCULATOR->unlocalizeExpression(s, eo.parse_options), 2000, eo), lim[k])) d[k] = to_double(lim[k], ok);
		if(!ok || (k % 2 == 1 && !(d[k - 1] < d[k]))) {
			CALCULATOR->setPrecision(save_prec);
			collect_messages();
			return k < 2 ? "invalid x range" : "invalid y range";
		}
	}
	Variable *vx = CALCULATOR->getActiveVariable("x"), *vy = CALCULATOR->getActiveVariable("y");
	MathStructure mx(vx ? vx : (Variable*) CALCULATOR->v_x), my(vy ? vy : (Variable*) CALCULATOR->v_y);
	// the grid: x values as generateVector() makes them, y values computed the same way
	MathStructure ystep(lim[3]);
	ystep.calculateSubtract(lim[2], eo);
	ystep.calculateDivide(ny - 1, eo);
	vector<MathStructure> yv(ny);
	string xs = "[", ys = "[";
	for(int i = 0; i < nx; i++) {
		if(i) xs += ",";
		xs += jnum12(i == nx - 1 ? d[1] : d[0] + (d[1] - d[0]) * i / (nx - 1));
	}
	for(int j = 0; j < ny; j++) {
		if(j == ny - 1) yv[j] = lim[3];
		else {
			yv[j] = ystep;
			yv[j].calculateMultiply(j, eo);
			yv[j].calculateAdd(lim[2], eo);
		}
		double y = 0;
		if(j) ys += ",";
		ys += plot_value(yv[j], y) ? jnum12(y) : "null";
	}
	xs += "]";
	ys += "]";
	string series = "[";
	for(size_t e = 0; e < exprs->a.size(); e++) {
		if(e) series += ",";
		string zs = "[";
		int done_rows = 0;
		long left = timeout - (now_ms() - t0);
		if(exprs->a[e].t == JVal::STR && !too_deeply_nested(exprs->a[e].s) && left >= 50) {
			MathStructure mparse;
			CALCULATOR->startControl((int) left);
			// syntax errors are reported; messages about single points are not
			CALCULATOR->parse(&mparse, CALCULATOR->unlocalizeExpression(exprs->a[e].s, eo.parse_options), eo.parse_options);
			CALCULATOR->beginTemporaryStopIntervalArithmetic();
			CALCULATOR->beginTemporaryStopMessages();
			for(int j = 0; j < ny && !CALCULATOR->aborted(); j++) {
				MathStructure row(mparse);
				row.replace(my, yv[j]);
				MathStructure zrow = row.generateVector(mx, lim[0], lim[1], nx, NULL, eo);
				if(CALCULATOR->aborted()) break;
				for(int i = 0; i < nx; i++) {
					double z = 0;
					if(j || i) zs += ",";
					zs += (zrow.isVector() && (size_t) i < zrow.size() && plot_value(zrow[i], z)) ? jnum12(z) : "null";
				}
				done_rows++;
			}
			CALCULATOR->endTemporaryStopMessages();
			CALCULATOR->endTemporaryStopIntervalArithmetic();
			CALCULATOR->stopControl();
		}
		for(int j = done_rows; j < ny; j++) {
			for(int i = 0; i < nx; i++) {
				if(j || i) zs += ",";
				zs += "null";
			}
		}
		zs += "]";
		series += "{\"z\":" + zs + ",\"complete\":" + (done_rows == ny ? "true" : "false") + "}";
	}
	series += "]";
	CALCULATOR->setPrecision(save_prec);
	out.raw("x", xs).raw("y", ys).raw("series", series).raw("messages", collect_messages());
	return "";
}

static string function_syntax(MathFunction *f) {
	string s = f->referenceName() + "(";
	int minargs = f->minargs(), maxargs = f->maxargs();
	int n = maxargs < 0 ? minargs + 1 : maxargs;
	if(n > 12) n = 12;
	for(int i = 1; i <= n; i++) {
		if(i > 1) s += ", ";
		Argument *arg = f->getArgumentDefinition(i);
		string an = arg ? arg->name() : "";
		if(an.empty()) an = "arg" + i2s(i);
		if(i > minargs) {
			string def = f->getDefaultValue(i);
			s += "[" + an;
			if(!def.empty() && def != "\"\"") s += "=" + def;
			s += "]";
		} else {
			s += an;
		}
	}
	if(maxargs < 0) s += ", …";
	s += ")";
	return s;
}

// The text that the unit list inserts into an expression. Composite units (km, km/h, kW·h, GB, …)
// are listed under internal names (km_c, km_p_h, kW_h, Gbyte_c) that the parser does not read as
// that unit, so their printed form is used instead, as Qalculate!'s own unit list does. Every text
// is checked: it must read back as the same unit ("Ha/e" would be Hartree divided by Euler's e).
// Returns false if the unit has no such text; it can then only be the target of a conversion.
static bool reads_back_as(const string &text, Unit *u, const EvaluationOptions &eo) {
	CALCULATOR->beginTemporaryStopMessages();
	MathStructure a = CALCULATOR->calculate("3 " + text, eo);
	MathStructure b(3, 1, 0);
	b.multiply(u);
	a = CALCULATOR->convertToBaseUnits(a, eo);
	a.eval(eo);
	b = CALCULATOR->convertToBaseUnits(b, eo);
	b.eval(eo);
	CALCULATOR->endTemporaryStopMessages();
	return a.equals(b, true);
}
static bool unit_input_text(Unit *u, string &text) {
	// Texts that were found to work are remembered. A failure is tried again the next time: it
	// may have been caused by a variable of the user that hid a unit ("m = 3").
	static std::map<string, string> cache;
	std::map<string, string>::const_iterator it = cache.find(u->referenceName());
	if(it != cache.end()) { text = it->second; return true; }
	EvaluationOptions eo = default_user_evaluation_options;
	eo.parse_options.comma_as_separator = false;
	eo.parse_options.unknowns_enabled = false;
	if(u->subtype() == SUBTYPE_COMPOSITE_UNIT) {
		PrintOptions po = default_print_options;
		po.use_unicode_signs = true;
		po.abbreviate_names = true;
		po.use_unit_prefixes = true;
		text = ((CompositeUnit*) u)->print(po, false, 0, true, false);
	} else {
		text = u->preferredInputName(true, false).name;
	}
	// (currencies are not tried: their names are plain codes or symbols, and the first use of a
	// currency gives the warning about old exchange rates, which must not be used up here)
	bool ok = u->isCurrency() || reads_back_as(text, u, eo);
	if(!ok && text != u->referenceName() && reads_back_as(u->referenceName(), u, eo)) { text = u->referenceName(); ok = true; }
	if(ok) cache[u->referenceName()] = text;
	else text = u->referenceName();
	return ok;
}

static string cmd_catalog(const JVal &req, JOut &out) {
	string kind = req.str("kind", "functions");
	string items = "[";
	bool first = true;
	if(kind == "functions") {
		for(size_t i = 0; i < CALCULATOR->functions.size(); i++) {
			MathFunction *f = CALCULATOR->functions[i];
			if(!f->isActive() || f->isHidden()) continue;
			if(!first) items += ",";
			first = false;
			JOut it;
			it.str("name", f->referenceName()).str("title", f->title(true)).str("category", f->category())
			  .str("description", f->description()).str("syntax", function_syntax(f)).boolean("local", f->isLocal());
			items += it.done();
		}
	} else if(kind == "variables") {
		for(size_t i = 0; i < CALCULATOR->variables.size(); i++) {
			Variable *v = CALCULATOR->variables[i];
			if(!v->isActive() || v->isHidden()) continue;
			if(!first) items += ",";
			first = false;
			JOut it;
			it.str("name", v->referenceName()).str("display", v->preferredDisplayName(false, true).name)
			  .str("title", v->title(true)).str("category", v->category()).str("description", v->description())
			  .boolean("local", v->isLocal());
			if(v->isKnown()) it.str("value", ((KnownVariable*) v)->expression());
			items += it.done();
		}
	} else if(kind == "units") {
		// (1.16.5) The texts of the units are checked at 20 digits (as the graphs are drawn), not at the precision of the
		// last calculation: at 200000 digits the list took 82 s on a computer and more on a phone, the engine answering
		// nothing else meanwhile, and the app stopped the engine after 30 s, so that the list never came
		int save_prec = CALCULATOR->getPrecision();
		if(save_prec > 20) CALCULATOR->setPrecision(20);
		for(size_t i = 0; i < CALCULATOR->units.size(); i++) {
			Unit *u = CALCULATOR->units[i];
			if(!u->isActive() || u->isHidden()) continue;
			if(!first) items += ",";
			first = false;
			JOut it;
			string text;
			bool can_insert = unit_input_text(u, text);
			bool composite = u->subtype() == SUBTYPE_COMPOSITE_UNIT;
			// "abbr" is what the list shows and inserts; "name" (the reference name) always works after "to"
			it.str("name", u->referenceName()).str("abbr", text)
			  .str("display", composite ? text : u->preferredDisplayName(true, true).name).str("title", u->title(true))
			  .str("category", u->category()).str("description", u->description())
			  .boolean("currency", u->isCurrency()).boolean("local", u->isLocal())
			  .boolean("composite", composite).boolean("insert", can_insert);
			items += it.done();
		}
		if(CALCULATOR->getPrecision() != save_prec) CALCULATOR->setPrecision(save_prec);
	} else {
		return "unknown catalog kind";
	}
	items += "]";
	out.raw("items", items);
	return "";
}

static string cmd_rates_info(JOut &out) {
	string list = "[";
	for(int i = 1; i <= 3; i++) {
		string url = CALCULATOR->getExchangeRatesUrl(i);
		if(url.empty()) break;
		if(i > 1) list += ",";
		JOut it;
		it.num("index", i).str("url", url).str("file", CALCULATOR->getExchangeRatesFileName(i))
		  .num("time", (double) CALCULATOR->getExchangeRatesTime(i));
		list += it.done();
	}
	list += "]";
	mkdirs(getLocalDataDir());
	out.raw("sources", list).num("time", (double) CALCULATOR->getExchangeRatesTime());
	return "";
}

static string cmd_rates_reload(JOut &out) {
	CALCULATOR->clearMessages();
	bool ok = CALCULATOR->loadExchangeRates();
	out.boolean("loaded", ok).num("time", (double) CALCULATOR->getExchangeRatesTime()).raw("messages", collect_messages());
	return "";
}

// Calculator::saveDefinitions() overwrites the files in place (a kill or a full disk leaves a
// truncated file, and it reports success even when writing fails). Write a temporary file,
// flush it to disk and rename it over the old one.
static bool save_atomic(int (Calculator::*save)(const char*, bool), const string &path) {
	// not inside definitions/: loadLocalDefinitions() loads every file in that directory
	string tmp = buildPath(getLocalDataDir(), "." + path.substr(path.rfind('/') + 1) + ".tmp");
	if((CALCULATOR->*save)(tmp.c_str(), false) <= 0) {unlink(tmp.c_str()); return false;}
	FILE *f = fopen(tmp.c_str(), "r+");
	if(!f) return false;
	bool ok = fflush(f) == 0 && fsync(fileno(f)) == 0;
	fclose(f);
	return ok && rename(tmp.c_str(), path.c_str()) == 0;
}
static bool save_definitions() {
	string dir = buildPath(getLocalDataDir(), "definitions");
	recursiveMakeDir(dir);
	bool ok = save_atomic(&Calculator::saveFunctions, buildPath(dir, "functions.xml"));
	if(!save_atomic(&Calculator::saveVariables, buildPath(dir, "variables.xml"))) ok = false;
	if(!save_atomic(&Calculator::saveUnits, buildPath(dir, "units.xml"))) ok = false;
	if(!save_atomic(&Calculator::saveDataSets, buildPath(dir, "datasets.xml"))) ok = false;
	return ok;
}
// A definitions file that cannot be parsed would be silently ignored and then overwritten by
// the next save; keep it aside instead and tell the app.
static string defs_problem;
static void check_local_definitions() {
	string dir = buildPath(getLocalDataDir(), "definitions");
	const char *names[] = {"functions.xml", "variables.xml", "units.xml", "datasets.xml"};
	for(size_t i = 0; i < 4; i++) {
		string path = buildPath(dir, names[i]);
		if(!fileExists(path)) continue;
		xmlDocPtr doc = xmlReadFile(path.c_str(), NULL, XML_PARSE_NOERROR | XML_PARSE_NOWARNING);
		if(doc) {xmlFreeDoc(doc); continue;}
		string bakdir = buildPath(getLocalDataDir(), "broken-definitions");
		recursiveMakeDir(bakdir);
		string bak = buildPath(bakdir, string(names[i]) + "." + i2s((long int) time(NULL)));
		rename(path.c_str(), bak.c_str());
		if(!defs_problem.empty()) defs_problem += ", ";
		defs_problem += bak;
	}
}

static bool comes_back(const MathStructure &m) { Walk w; walk(m, w); return !w.circle.empty(); }
static string cmd_define(const JVal &req, JOut &out, bool is_function) {
	string name = req.str("name");
	string value = req.str(is_function ? "expr" : "value");
	string title = req.str("title");
	if(utf8_chars(name) > MAX_DEF_INPUT || utf8_chars(value) > MAX_DEF_INPUT || utf8_chars(title) > MAX_DEF_INPUT) return "The definition is too long (at most 20,000 characters)";
	remove_blank_ends(name);
	remove_blank_ends(value);
	if(name.empty() || value.empty()) return "Enter a name and a value";
	CALCULATOR->clearMessages();
	EvaluationOptions eo = plain_options(req);
	if(too_deeply_nested(value)) return "The expression is nested too deeply";
	{
		// refuse a value that libqalculate cannot read ("5 +* 3", "sin(")
		MathStructure mtest;
		CALCULATOR->parse(&mtest, CALCULATOR->unlocalizeExpression(value, eo.parse_options), eo.parse_options);
		string problem;
		for(CalculatorMessage *m = CALCULATOR->message(); m; m = CALCULATOR->nextMessage()) {
			if(whole_words(eo) && says_unread(m->message())) {problem = m->message(); refuse_unread(problem); break;}
			if(problem.empty() && (m->type() == MESSAGE_ERROR || m->type() == MESSAGE_WARNING)) problem = m->message();
		}
		CALCULATOR->clearMessages();
		if(problem.empty() && whole_words(eo)) {
			problem = number_run_on(CALCULATOR->unlocalizeExpression(value, eo.parse_options), eo);
			if(!problem.empty()) refuse_unread(problem = not_a_name(problem));
		}
		if(!problem.empty()) return "Check the value (" + problem + ")";
	}
	if(is_function) {
		if(!CALCULATOR->functionNameIsValid(name)) return "The function name contains characters that cannot be used";
		// functions have their own name space (a function "g" does not hide the unit g)
		MathFunction *existing = CALCULATOR->getActiveFunction(name, true);
		if(existing && (!existing->isLocal() || existing->subtype() != SUBTYPE_USER_FUNCTION)) return "\"" + name + "\" is a built-in name and cannot be used";
		// same conversion as qalc's "function" command: 2x, πx, 2×x−y, √x ... -> \x, \y, \z
		string formula = value;
		fix_user_function_expression(formula, eo);
		if(CALCULATOR->hasToExpression(formula, false, eo)) return "\"to\" cannot be used in the expression of a function";
		// ((2.2.1, BR-2) put in, and taken back when it comes back to itself: f(x) = g(x) + 1 with g(x) = f(x) ended the engine when used)
		const string old = existing ? ((UserFunction*) existing)->formula() : "";
		MathFunction *f = existing;
		if(existing) ((UserFunction*) existing)->setFormula(formula);
		else f = CALCULATOR->addFunction(new UserFunction("User functions", name, formula, true, -1, title));
		if(comes_back(MathStructure(f, NULL))) {
			if(existing) ((UserFunction*) existing)->setFormula(old); else f->destroy();
			CALCULATOR->clearMessages();
			return uses_itself(name);
		}
		if(existing && !title.empty()) existing->setTitle(title);
	} else {
		if(ans_name(name)) return "\"" + name + "\" is a built-in name and cannot be used";  // ((2.2.1, BR-1) ans stayed that value for good)
		if(!CALCULATOR->variableNameIsValid(name)) return "The variable name contains characters that cannot be used";
		ExpressionItem *existing = CALCULATOR->getActiveVariable(name, true);
		if(!existing) existing = CALCULATOR->getActiveUnit(name, true);
		if(existing && (!existing->isLocal() || existing->type() != TYPE_VARIABLE || !((Variable*) existing)->isKnown())) return "\"" + name + "\" is a built-in name and cannot be used";
		string expr = CALCULATOR->unlocalizeExpression(value, eo.parse_options);
		if(existing) {
			KnownVariable *kv = (KnownVariable*) existing;
			const bool was_text = kv->isExpression();
			const string old = was_text ? kv->expression() : "";
			const MathStructure old_value = was_text ? MathStructure() : kv->get();
			kv->set(expr);
			if(comes_back(MathStructure(kv))) {  // ((BR-2) za = zb + 1 with zb = za + 1)
				if(was_text) kv->set(old); else kv->set(old_value);
				CALCULATOR->clearMessages();
				return uses_itself(name);
			}
			if(!title.empty()) existing->setTitle(title);
			if(existing->category() == CALCULATOR->temporaryCategory()) existing->setCategory("User variables");
		} else {
			Variable *v = CALCULATOR->addVariable(new KnownVariable("User variables", name, expr, title, true));
			if(comes_back(MathStructure(v))) { v->destroy(); CALCULATOR->clearMessages(); return uses_itself(name); }
		}
	}
	bool saved = save_definitions();
	out.boolean("saved", saved).raw("messages", collect_messages());
	return "";
}

static string cmd_delete(const JVal &req, JOut &out) {
	string name = req.str("name");
	string kind = req.str("kind", "variable");
	ExpressionItem *item = kind == "function" ? (ExpressionItem*) CALCULATOR->getActiveFunction(name) : (ExpressionItem*) CALCULATOR->getActiveVariable(name);
	if(!item || !item->isLocal()) return "There is no user definition \"" + name + "\"";
	item->destroy();
	bool saved = save_definitions();
	out.boolean("saved", saved);
	return "";
}

static string cmd_user_defs(JOut &out) {
	string vars = "[", funcs = "[";
	bool fv = true, ff = true;
	for(size_t i = 0; i < CALCULATOR->variables.size(); i++) {
		Variable *v = CALCULATOR->variables[i];
		// "x = 5" / save() create Temporary variables: listed (they hide built-in names such as
		// the unknown x until the app is closed) and marked, but not saved to disk
		if(!v->isLocal() || !v->isActive() || !v->isKnown()) continue;
		if(!fv) vars += ",";
		fv = false;
		KnownVariable *kv = (KnownVariable*) v;
		JOut it;
		it.str("name", v->referenceName()).str("value", kv->isExpression() ? kv->expression() : print_input(kv->get())).str("title", v->title(false))
		  .boolean("temporary", v->category() == CALCULATOR->temporaryCategory());
		vars += it.done();
	}
	for(size_t i = 0; i < CALCULATOR->functions.size(); i++) {
		MathFunction *f = CALCULATOR->functions[i];
		if(!f->isLocal() || !f->isActive() || f->subtype() != SUBTYPE_USER_FUNCTION || f->category() == CALCULATOR->temporaryCategory()) continue;
		if(!ff) funcs += ",";
		ff = false;
		string formula = ((UserFunction*) f)->formula();
		gsub("\\x", "x", formula);
		gsub("\\y", "y", formula);
		gsub("\\z", "z", formula);
		JOut it;
		it.str("name", f->referenceName()).str("expr", formula).str("title", f->title(false));
		funcs += it.done();
	}
	vars += "]";
	funcs += "]";
	out.raw("variables", vars).raw("functions", funcs);
	return "";
}

// Traditional Japanese units, which libqalculate's unit table does not have: "30 坪 to m²".
// They are added to the running calculator (not to libqalculate, and not saved to the user's
// files). The values are the exact ones of the Japanese Weights and Measures Act of 1891:
// 1 尺 = 10/33 m, 1 升 = 2401/1331 L, 1 貫 = 3.75 kg. Only 坪 also has a Latin name (tsubo);
// short names such as "ken", "go" or "tan" could be meant as something else in an expression.
// The relations of 寸 and 貫 are written as 10/330 and 7500/2 on purpose: "to mixed" in libqalculate
// (Calculator-convert.cc) also splits a value into alias units whose relation is written as a whole
// number or as 1/N, and would turn "1.5 m to mixed" into "16.5 寸 + 1 m" and "5 kg to mixed" into
// "1 貫 + 1.25 kg" where the official Qalculate! answers 1.5 m and 10 pfund. The values are the same.
static void add_japanese_units() {
	static const struct { const char *name, *latin, *title, *base; int exp; const char *relation, *description; } defs[] = {
		{"坪", "tsubo", "Tsubo (坪)", "m", 2, "400/121", "Area. 1 tsubo = 1 ken × 1 ken = 400/121 m² (about 3.3058 m²)"},
		{"反", "", "Tan (反)", "m", 2, "120000/121", "Area. 1 tan = 300 tsubo (about 991.74 m²)"},
		{"寸", "", "Sun (寸)", "m", 1, "10/330", "Length. 1 sun = 1/10 shaku (about 3.0303 cm)"},
		{"尺", "", "Shaku (尺)", "m", 1, "10/33", "Length. 1 shaku = 10/33 m (about 30.303 cm)"},
		{"間", "", "Ken (間)", "m", 1, "20/11", "Length. 1 ken = 6 shaku (about 1.8182 m)"},
		{"里", "", "Ri (里)", "m", 1, "43200/11", "Length. 1 ri = 36 chō = 2160 ken (about 3.9273 km)"},
		{"合", "", "Gō (合)", "L", 1, "2401/13310", "Volume. 1 gō = 1/10 shō (about 180.39 mL)"},
		{"升", "", "Shō (升)", "L", 1, "2401/1331", "Volume. 1 shō = 2401/1331 L (about 1.8039 L)"},
		{"匁", "", "Monme (匁)", "g", 1, "15/4", "Mass. 1 monme = 3.75 g"},
		{"貫", "", "Kan (貫)", "g", 1, "7500/2", "Mass. 1 kan = 1000 monme = 3.75 kg"},
	};
	for(size_t i = 0; i < sizeof(defs) / sizeof(defs[0]); i++) {
		Unit *base = CALCULATOR->getActiveUnit(defs[i].base);
		if(!base || CALCULATOR->getActiveUnit(defs[i].name) || CALCULATOR->getActiveVariable(defs[i].name)) continue;
		AliasUnit *u = new AliasUnit("Japanese Units", defs[i].name, "", defs[i].latin, defs[i].title, base, defs[i].relation, defs[i].exp, "", false, false, true);
		u->setDescription(defs[i].description);
		u->setChanged(false);
		CALCULATOR->addUnit(u);
	}
}

// trace(): the sum of the diagonal elements of a square matrix. libqalculate has det(), adj(),
// rk(), cofactor() … but no trace. Like the Japanese units it is added to the running calculator
// (not to libqalculate, and not saved to the user's files).
class TraceFunction : public MathFunction {
  public:
	TraceFunction() : MathFunction("trace", 1, 1, "Matrices & Vectors", "Trace", "Sum of the diagonal elements of a square matrix.") {
		MatrixArgument *marg = new MatrixArgument("Matrix");
		marg->setSquareDemanded(true);
		setArgumentDefinition(1, marg);
	}
	TraceFunction(const TraceFunction *function) {set(function);}
	ExpressionItem *copy() const {return new TraceFunction(this);}
	int calculate(MathStructure &mstruct, const MathStructure &vargs, const EvaluationOptions &eo) {
		const MathStructure &m = vargs[0];
		if(!m.isMatrix() || m.rows() != m.columns()) return 0;
		mstruct.clear();
		for(size_t i = 0; i < m.size(); i++) {
			if(CALCULATOR->aborted()) return 0;
			mstruct.calculateAdd(m[i][i], eo);
		}
		return 1;
	}
};

static void add_matrix_functions() {
	if(CALCULATOR->getActiveFunction("trace")) return;
	MathFunction *f = CALCULATOR->addFunction(new TraceFunction());
	if(f) f->setChanged(false);
	if(!CALCULATOR->getActiveFunction("taylor")) {
		g_taylor = CALCULATOR->addFunction(new TaylorFunction());
		if(g_taylor) g_taylor->setChanged(false);
	}
}

// ---------------------------------------------------------------------- (2.2.1, K9) the table of the commands
// What each command does with the user's text, the fields of that text, whether it may change the engine's state, and its time limit, in
// one place (refactor-prevention-221 K9, the owner's decision): the dispatch, the watchdog, the check of a text that would keep something
// and the command "commands" read it, and tests/phase1/engine-defs.py makes its cases from "commands" (SD26, SD27). Until then each
// command had its own: the list of the watchdog, the limits in each command and in the dispatch, and the checks of WW-3 (plot, plot3d) and
// N-1 (set_ans) written in each, so that a new command could do without one.
//   none     no text of the user is worked out
//   pure     the user's text is worked out and nothing may be kept: a field with ":=" or save(…) (text_changes_something) is refused with
//            the command's refusal before anything is worked out
//   calc     the calculation: its preview keeps nothing (deferred, cmd_calc), = may define
//   defines  a definition of the user's own (define_var, define_func)
enum CmdText { CT_NONE, CT_PURE, CT_CALC, CT_DEFINES };
static const char *const CT_NAMES[] = {"none", "pure", "calc", "defines"};
static string cmd_init(const JVal &, JOut &body) {
	body.str("engine", "libqalculate " QALC_ENGINE_VERSION).num("rates_time", (double) CALCULATOR->getExchangeRatesTime())
	    .boolean("ans_defined", !vans[0]->get().isUndefined());
	if(!defs_problem.empty()) body.str("defs_error", defs_problem);
	return "";
}
static string run_unstore(const JVal &, JOut &o) { return cmd_unstore(o); }
static string run_rates_info(const JVal &, JOut &o) { return cmd_rates_info(o); }
static string run_rates_reload(const JVal &, JOut &o) { return cmd_rates_reload(o); }
static string run_define_var(const JVal &r, JOut &o) { return cmd_define(r, o, false); }
static string run_define_func(const JVal &r, JOut &o) { return cmd_define(r, o, true); }
static string run_user_defs(const JVal &, JOut &o) { return cmd_user_defs(o); }
static string cmd_commands(const JVal &, JOut &o);
// ((2.2.1, T1 of refactor-prevention-221 appendix C, the owner's decision) "state": what a request could leave behind, for the tests to
// compare before and after (tests/phase1/engine-defs.py SD28): the calculator's settings, and the names of its variables, functions and
// units with their numbers (an inactive one marked). Not the values: ans and the definitions of calc are its job.
static string state_names(const char *key, size_t n, const std::function<ExpressionItem *(size_t)> &at, JOut &o) {
	string a = "[";
	for(size_t i = 0; i < n; i++) {
		ExpressionItem *it = at(i);
		if(a.size() > 1) a += ",";
		a += jstr(it->referenceName() + (it->isActive() ? "" : " (inactive)"));
	}
	JOut r;
	r.num("count", (double) n).raw("names", a + "]");
	o.raw(key, r.done());
	return "";
}
// ((2.2.1, T2b of refactor-prevention-221 appendix C, the owner's decision of 12-22: case (a)) "uses": the names a text uses as the engine
// reads it, its variables and functions with all their names, and ans … ans5 as their numbers. libqalculate reads a word it does not know
// as the known names in it (zqπ is zq × π, ansα ans × α: Calculator-parse.cc), which the page's lexer cannot read without the list of
// names: the page asks once when a line is kept, and works the lines out again after an edit with it (QalcCore.lex.lineUses). Read only,
// as calc reads its text (the part before "to"): nothing is worked out, nothing kept (a pure command: := and save(…) refused by the table;
// tests/phase1/engine-defs.py SD29, SD27, SD28).
static void uses_in(const MathStructure &m, vector<string> &names, vector<int> &ans, int depth) {
	if(depth > 400) return;
	ExpressionItem *it = m.isVariable() ? (ExpressionItem *) m.variable() : m.isFunction() ? (ExpressionItem *) m.function() : nullptr;
	if(it) {
		int a = 0;
		for(int i = 0; i < 5; i++) if(it == (ExpressionItem *) vans[i]) a = i + 1;
		if(a) { if(std::find(ans.begin(), ans.end(), a) == ans.end()) ans.push_back(a); }
		else for(size_t i = 1; i <= it->countNames(); i++) {
			const string &n = it->getName(i).name;
			if(!n.empty() && std::find(names.begin(), names.end(), n) == names.end()) names.push_back(n);
		}
	}
	for(size_t i = 0; i < m.size(); i++) uses_in(m[i], names, ans, depth + 1);
}
// ((2.3.1, D-189, the review of ChatGPT of 12-26, 3) "read": true: what the engine made of the text, for a check of the text that the tree wrote against it: each unit with its prefix, variable,
// function and unknown, all names of it and how many times it is there (5 uAh is {"unit", ["UAH", …], 1}: no name of it is uAh), and how many numbers. The part after "to" by itself: "unit" what is
// left of it for the units, "" where it is a form (hex, fraction). As the parse leaves it: the arguments that a function was not given are in it (diff(x^2): x)
struct Item { const char *kind; vector<string> names, prefix; int count; };
static void items_in(const MathStructure &m, vector<Item> &items, int &numbers, int depth = 0) {
	if(depth > 400) return;
	Item t = {nullptr, {}, {}, 1};
	const ExpressionItem *it = nullptr;
	if(m.isNumber()) numbers++;
	else if(m.isUnit()) {
		t.kind = "unit"; it = m.unit();
		if(const Prefix *p = m.prefix()) for(const string &n : {p->shortName(false), p->longName(false), p->unicodeName(false)}) if(!n.empty()) t.prefix.push_back(n);
	} else if(m.isVariable()) { t.kind = m.variable()->isKnown() ? "variable" : "unknown"; it = m.variable(); }
	else if(m.isFunction()) { t.kind = "function"; it = m.function(); }
	else if(m.isSymbolic()) { t.kind = "text"; t.names.push_back(m.symbol()); }
	if(it) for(size_t i = 1; i <= it->countNames(); i++) t.names.push_back(it->getName(i).name);
	if(t.kind) {
		auto same = std::find_if(items.begin(), items.end(), [&](const Item &o) { return !strcmp(o.kind, t.kind) && o.names == t.names && o.prefix == t.prefix; });
		if(same == items.end()) items.push_back(t); else same->count++;
	}
	for(size_t i = 0; i < m.size(); i++) items_in(m[i], items, numbers, depth + 1);
}
static string list_of(const vector<string> &l) { string a = "["; for(const string &x : l) a += (a.size() > 1 ? "," : "") + jstr(x); return a + "]"; }
static void read_items(const MathStructure &m, JOut &out) {
	vector<Item> items;
	int numbers = 0;
	items_in(m, items, numbers);
	string a = "[";
	for(const Item &t : items) {
		JOut o;
		o.str("kind", t.kind).raw("names", list_of(t.names));
		if(!t.prefix.empty()) o.raw("prefix", list_of(t.prefix));
		o.num("count", t.count);
		a += (a.size() > 1 ? "," : "") + o.done();
	}
	out.raw("items", a + "]").num("numbers", numbers);
}
static string cmd_uses(const JVal &req, JOut &out) {
	string expr = req.str("expr");
	if(too_deeply_nested(expr)) return "The expression is nested too deeply";
	int save_prec = CALCULATOR->getPrecision();  // (make_opts sets the precision: put back, as nothing is worked out)
	Opts op = make_opts(req.get("opts"));
	string from = CALCULATOR->unlocalizeExpression(expr, op.eo.parse_options), to;
	CALCULATOR->parseComments(from, op.eo.parse_options);
	CALCULATOR->separateToExpression(from, to, op.eo, true);
	MathStructure m;
	CALCULATOR->beginTemporaryStopMessages();
	CALCULATOR->parse(&m, from, op.eo.parse_options);
	CALCULATOR->endTemporaryStopMessages();
	if(CALCULATOR->getPrecision() != save_prec) CALCULATOR->setPrecision(save_prec);
	vector<string> names;
	vector<int> ans;
	uses_in(m, names, ans, 0);
	string n = "[", a = "[";
	for(const string &s : names) { if(n.size() > 1) n += ","; n += jstr(s); }
	for(int i : ans) { if(a.size() > 1) a += ","; a += std::to_string(i); }
	out.raw("names", n + "]").raw("ans", a + "]");
	if(req.boolean("read", false)) {
		string where;
		MathStructure mw, value;
		CALCULATOR->beginTemporaryStopMessages();
		CALCULATOR->separateWhereExpression(from, where, op.eo);
		CALCULATOR->parseExpressionAndWhere(&value, &mw, from, where, op.eo.parse_options);
		JOut r;
		read_items(value, r);
		if(!where.empty()) { JOut w; read_items(mw, w); r.raw("where", w.done()); }
		if(!to.empty()) {
			Opts o = make_opts(req.get("opts"));
			Number base;
			int binary = 0;
			bool b[5] = {false, false, false, false, false};
			const string unit = CALCULATOR->parseToExpression(to, o.eo, o.po, &base, &binary, &b[0], &b[1], &b[2], &b[3], &b[4]);
			MathStructure mu;
			if(!unit.empty()) CALCULATOR->parse(&mu, unit, op.eo.parse_options);
			JOut t;
			t.str("text", to).str("unit", unit);
			if(!unit.empty()) read_items(mu, t);
			r.raw("to", t.done());
		}
		CALCULATOR->endTemporaryStopMessages();
		if(CALCULATOR->getPrecision() != save_prec) CALCULATOR->setPrecision(save_prec);
		out.raw("read", r.done());
	}
	return "";
}
static string cmd_state(const JVal &, JOut &o) {
	JOut s;
	Assumptions *as = CALCULATOR->defaultAssumptions();
	s.num("precision", CALCULATOR->getPrecision()).boolean("interval", CALCULATOR->usesIntervalArithmetic())
	 .num("binary_prefixes", CALCULATOR->usesBinaryPrefixes()).num("temperature", CALCULATOR->getTemperatureCalculationMode())
	 .boolean("variable_units", CALCULATOR->variableUnitsEnabled()).boolean("concise_uncertainty", CALCULATOR->conciseUncertaintyInputEnabled())
	 .num("fixed_denominator", (double) CALCULATOR->fixedDenominator()).boolean("matlab_matrices", CALCULATOR->usesMatlabStyleMatrices())
	 .boolean("simplified_percentage", CALCULATOR->simplifiedPercentageUsed()).str("input_base", CALCULATOR->customInputBase().print())
	 .str("output_base", CALCULATOR->customOutputBase().print()).num("assume_type", as ? as->type() : -1).num("assume_sign", as ? as->sign() : -1)
	 .boolean("rates_warning", CALCULATOR->exchangeRatesWarningEnabled());
	o.raw("settings", s.done());
	state_names("variables", CALCULATOR->variables.size(), [](size_t i) { return (ExpressionItem *) CALCULATOR->variables[i]; }, o);
	state_names("functions", CALCULATOR->functions.size(), [](size_t i) { return (ExpressionItem *) CALCULATOR->functions[i]; }, o);
	state_names("units", CALCULATOR->units.size(), [](size_t i) { return (ExpressionItem *) CALCULATOR->units[i]; }, o);
	return "";
}
struct CmdRow {
	const char *name;
	string (*run)(const JVal &, JOut &);
	CmdText text;
	const char *fields[6];  // the fields of the user's text a "pure" command checks (strings, or arrays of strings); nullptr ends
	const char *refusal;    // the error of a "pure" command when a field would keep something
	bool user_opts;         // its text is read with the request's opts (make_opts), not the engine's defaults
	bool changes;           // it may change the engine's state (ans, a definition, the time zone, the rates)
	bool watched;           // under the watchdog
	bool answers_timeout;   // stopped by the watchdog: an answer that took too long (ok, "timeout"), not an error
	int def_ms, max_ms;     // its time limit when none is asked, and the most it may ask
	const char *stopped;    // its error when it is stopped (not answers_timeout)
};
static const char *const PLOT_DEFINES = "A graph cannot define or save anything: define it in the calculation field";
static const char *const ANS_DEFINES = "A value given back as ans cannot define or save anything";
static const char *const DEF_STOPPED = "The definition took too long and was stopped", *const LIST_STOPPED = "The calculation took too long and was stopped";
static const char *const USES_DEFINES = "The names a text uses are only read: it cannot define or save anything";
static const CmdRow COMMANDS[] = {
	{"calc", cmd_calc, CT_CALC, {nullptr}, nullptr, true, true, true, true, 3000, MAX_CALC_TIMEOUT, nullptr},
	{"set_ans", cmd_set_ans, CT_PURE, {"expr", nullptr}, ANS_DEFINES, false, true, true, true, 15000, MAX_PLOT_TIMEOUT, nullptr},
	{"unstore", run_unstore, CT_NONE, {nullptr}, nullptr, false, true, false, false, 0, 0, nullptr},
	{"set_tz", cmd_set_tz, CT_NONE, {nullptr}, nullptr, false, true, false, false, 0, 0, nullptr},
	{"plot", cmd_plot, CT_PURE, {"exprs", "min", "max", nullptr}, PLOT_DEFINES, true, false, true, true, 8000, MAX_PLOT_TIMEOUT, nullptr},
	{"plot3d", cmd_plot3d, CT_PURE, {"exprs", "xmin", "xmax", "ymin", "ymax", nullptr}, PLOT_DEFINES, true, false, true, true, 15000, MAX_PLOT_TIMEOUT, nullptr},
	{"catalog", cmd_catalog, CT_NONE, {nullptr}, nullptr, false, false, true, false, DEF_TIMEOUT, MAX_DEF_TIMEOUT, LIST_STOPPED},
	{"rates_info", run_rates_info, CT_NONE, {nullptr}, nullptr, false, false, false, false, 0, 0, nullptr},
	{"rates_reload", run_rates_reload, CT_NONE, {nullptr}, nullptr, false, true, false, false, 0, 0, nullptr},
	{"define_var", run_define_var, CT_DEFINES, {nullptr}, nullptr, false, true, true, false, DEF_TIMEOUT, MAX_DEF_TIMEOUT, DEF_STOPPED},
	{"define_func", run_define_func, CT_DEFINES, {nullptr}, nullptr, false, true, true, false, DEF_TIMEOUT, MAX_DEF_TIMEOUT, DEF_STOPPED},
	{"delete_def", cmd_delete, CT_NONE, {nullptr}, nullptr, false, true, true, false, DEF_TIMEOUT, MAX_DEF_TIMEOUT, LIST_STOPPED},
	{"user_defs", run_user_defs, CT_NONE, {nullptr}, nullptr, false, false, true, false, DEF_TIMEOUT, MAX_DEF_TIMEOUT, LIST_STOPPED},
	{"init", cmd_init, CT_NONE, {nullptr}, nullptr, false, false, false, false, 0, 0, nullptr},
	{"commands", cmd_commands, CT_NONE, {nullptr}, nullptr, false, false, false, false, 0, 0, nullptr},
	{"state", cmd_state, CT_NONE, {nullptr}, nullptr, false, false, false, false, 0, 0, nullptr},
	{"uses", cmd_uses, CT_PURE, {"expr", nullptr}, USES_DEFINES, false, false, true, false, 5000, MAX_DEF_TIMEOUT, LIST_STOPPED},
};
static const CmdRow *find_command(const string &name) {
	for(const CmdRow &c : COMMANDS) if(name == c.name) return &c;
	return nullptr;
}
static int asked_timeout(const JVal &req, const char *cmd) {
	const CmdRow *c = find_command(cmd);
	return req.integer("timeout", c->def_ms, 100, c->max_ms);
}
// the refusal of a "pure" command when a field of its text would keep something, or ""
static string keeps_something(const CmdRow &c, const JVal &req) {
	if(c.text != CT_PURE) return "";
	const EvaluationOptions eo = c.user_opts ? make_opts(req.get("opts")).eo : plain_options(req);
	for(int k = 0; k < 6 && c.fields[k]; k++) {
		const JVal *v = req.get(c.fields[k]);
		if(!v) continue;
		string circle, unread;
		if(v->t == JVal::STR && text_changes_something(v->s, eo, circle, unread)) return c.refusal;
		if(v->t == JVal::ARR) for(const JVal &e : v->a) {
			if(e.t == JVal::STR && circle.empty() && unread.empty() && text_changes_something(e.s, eo, circle, unread)) return c.refusal;
		}
		if(!circle.empty() && c.run != cmd_uses) return uses_itself(circle);  // (uses only reads the names)
		if(!unread.empty()) return unread;
	}
	return "";
}
static string cmd_commands(const JVal &, JOut &o) {
	string a = "[";
	for(const CmdRow &c : COMMANDS) {
		if(a.size() > 1) a += ",";
		JOut r;
		string f = "[";
		for(int k = 0; k < 6 && c.fields[k]; k++) { if(f.size() > 1) f += ","; f += jstr(c.fields[k]); }
		f += "]";
		r.str("name", c.name).str("text", CT_NAMES[c.text]).raw("fields", f).boolean("changes", c.changes).boolean("watched", c.watched)
		 .num("timeout", c.def_ms).num("max_timeout", c.max_ms);
		a += r.done();
	}
	o.raw("commands", a + "]");
	return "";
}

// --------------------------------------------------------------------- main
int main() {
	mp_set_memory_functions(gmp_new, gmp_more, gmp_free); // (before the first number)
	new Calculator(true);
	mkdirs(getLocalDir());
	mkdirs(getLocalDataDir());
	CALCULATOR->loadExchangeRates();
	CALCULATOR->loadGlobalDefinitions();
	add_japanese_units();
	add_matrix_functions();
	check_local_definitions();
	CALCULATOR->keepBuiltinNames(); // ((2.3.0, NG-442) e = 5: the functions, constants and units that are built in go on with their own e)
	CALCULATOR->loadLocalDefinitions();
	// ((2.2.1, BR-1) a variable ans … ans5 of the user's kept by a version before: not taken, the names are those of the last answers)
	for(size_t i = CALCULATOR->variables.size(); i-- > 0;) {
		Variable *v = CALCULATOR->variables[i];
		if(v->isLocal() && ans_name(v->referenceName())) v->destroy();
	}
	CALCULATOR->clearMessages();
	// The phone's currency (from the app; the engine itself runs without a locale): currency
	// results are shown in it, as Qalculate! does with the local currency (100 USD = ¥15 688).
	const char *currency = getenv("QALC_CURRENCY");
	if(currency && *currency) {
		Unit *u = CALCULATOR->getActiveUnit(currency);
		if(u && u->isCurrency()) CALCULATOR->setLocalCurrency(u);
	}

	string ans_title[5] = {"Last Answer", "Answer 2", "Answer 3", "Answer 4", "Answer 5"};
	for(int i = 0; i < 5; i++) {
		string name = i == 0 ? "ans" : "ans" + i2s(i + 1);
		vans[i] = (KnownVariable*) CALCULATOR->addVariable(new KnownVariable(CALCULATOR->temporaryCategory(), name, m_undefined, ans_title[i], false, true));
	}

	int proto_fd = dup(1);
	if(proto_fd >= 0 && dup2(2, 1) >= 0) {
		FILE *f = fdopen(proto_fd, "w");
		if(f) proto = f;
	}

	std::ios::sync_with_stdio(false);
	std::set_terminate(on_terminate);
	std::thread(watchdog).detach();
	string line;
	while(std::getline(std::cin, line)) {
		if(line.empty()) continue;
		JVal req;
		JParser jp(line);
		JOut out;
		bool parsed_ok = jp.parse(req);
		if(parsed_ok) { jp.ws(); parsed_ok = jp.p == jp.e; }  // nothing may follow the object
		string id_json = "null";
		if(!parsed_ok || req.t != JVal::OBJ) {
			out.raw("id", "null").boolean("ok", false).str("error", "bad request");
		} else {
			const JVal *id = req.get("id");
			id_json = id && id->t == JVal::NUM ? jnum(id->n) : (id && id->t == JVal::STR ? jstr(id->s) : "null");
			out.raw("id", id_json);
			string cmd = req.str("cmd");
			// ((1.17.0, the ECC review of 1.16.5) set_ans too: the value the app gives back to a new engine; Engine.java forgets it when
			// it is not set)
			const CmdRow *row = find_command(cmd);  // ((2.2.1, K9) the table of the commands
			if(row && row->watched) {
				// Time limit + 3 s. libqalculate's own abort() would wait 5 s + ∛precision s and then
				// cancel the calculation thread, after which the engine must be restarted anyway;
				// answering and restarting sooner keeps the app responsive.
				// ((2.2.0, SAN-01) a definition or a list stopped so is not a result: "ok" false, with its error; a definition stopped
				// is not saved, and the new engine reads the definitions from the file)
				std::lock_guard<std::mutex> lock(out_mutex);
				wd_id = id_json;
				wd_error = row->answers_timeout ? "" : row->stopped;
				wd_deadline = now_ms() + asked_timeout(req, row->name) + 3000;
			}
			string err;
			JOut body;
			close_message_stops(false);
			g_unread.clear();
			g_unread_in.clear();
			try {
				if(!row) err = "unknown command";
				else {
					err = keeps_something(*row, req);  // ((K9) a "pure" command's text that would define or save: refused, nothing worked out
					if(err.empty()) err = row->run(req, body);
				}
			} catch(const std::exception &e) {
				// e.g. std::bad_alloc for gigantic results; libqalculate may be inconsistent now
				err = string("engine error: ") + e.what();
				body = JOut();
				restart_after_reply = true;
			}
			if(err.empty()) {
				out.boolean("ok", true);
				string b = body.done();
				if(b.size() > 2) { out.s += ","; out.s += b.substr(1, b.size() - 2); }
			} else {
				out.boolean("ok", false).str("error", err);
				if(!g_unread.empty()) out.str("unread", g_unread);
				if(!g_unread_in.empty()) out.str("definition", g_unread_in);
			}
			// the app starts a new engine for the next request
			if(restart_after_reply) out.boolean("restart", true);
		}
		write_line(out.done());
		if(g_ans_changed) {
			// "value" restores ans in a new engine process; "input" is for inserting the result
			// into an expression; the id is that of the calculation that produced it
			g_ans_changed = false;
			string ev = "{\"event\":\"ans\",\"id\":" + id_json + ",\"value\":" + jstr(vans[0]->get().print(CALCULATOR->save_printoptions))
			            + ",\"input\":" + jstr(input_of(g_ans_exact_set ? g_ans_exact : vans[0]->get())) + "}";
			g_ans_exact_set = false;
			write_line(ev);
		}
		if(restart_after_reply) _exit(4);
	}
	// stdin closed: the app is gone. Exit at once without waiting for worker threads.
	fflush(proto);
	_exit(0);
}
