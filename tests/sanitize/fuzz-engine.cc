// The engine's one entry, the line of JSON it reads, given random requests (2.2.1, D-154): libFuzzer (coverage) with AddressSanitizer and UndefinedBehaviorSanitizer, for the PC only,
// never in the app. The engine is the app's own source as it is, its main in a thread: the requests go in by its standard input and the replies come back by its standard output.
// A unit: one byte that says what is asked (KINDS), then the text. Built and run by tests/sanitize/fuzz.sh.
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <thread>
#include <unistd.h>
#include <sys/stat.h>
[[noreturn]] static void engine_ends(int code);
#define main engine_main
#define _exit engine_ends
#include "../../bridge/qalc-engine.cc"
#undef main
#undef _exit

static int to_engine = -1, from_engine = -1, own_out = 2;
static string now_asked;  // (the request that is worked out)

// The engine ends itself by design when a calculation does not stop in its time (3), when there is no memory (5) or its state is not sure (4); the app starts it again. Here the process ends without a
// fault, and libFuzzer (-fork) starts another; what did not stop is kept in the folder FUZZ_SLOW to be looked at
static void engine_ends(int code) {
	const char *d = getenv("FUZZ_SLOW");
	if(d && code == 3) {
		string f = string(d) + "/slow-" + std::to_string(getpid()) + ".json";
		if(FILE *o = fopen(f.c_str(), "w")) { fwrite(now_asked.data(), 1, now_asked.size(), o); fclose(o); }
	}
	::_exit(0);
}

// the bytes that are UTF-8 (the app sends nothing else), no line ends, at most 400
static string text_of(const uint8_t *d, size_t n) {
	string s;
	for(size_t i = 0; i < n && s.size() < 400;) {
		unsigned char c = d[i];
		size_t l = c < 0x80 ? 1 : c >= 0xC2 && c < 0xE0 ? 2 : c >= 0xE0 && c < 0xF0 ? 3 : c >= 0xF0 && c < 0xF5 ? 4 : 0;
		bool ok = l > 0 && i + l <= n;
		for(size_t k = 1; ok && k < l; k++) ok = (d[i + k] & 0xC0) == 0x80;
		if(ok && l == 3 && ((c == 0xE0 && d[i + 1] < 0xA0) || (c == 0xED && d[i + 1] > 0x9F))) ok = false;
		if(ok && l == 4 && ((c == 0xF0 && d[i + 1] < 0x90) || (c == 0xF4 && d[i + 1] > 0x8F))) ok = false;
		if(!ok) { i++; continue; }
		if(c >= 0x20) s.append((const char*) d + i, l);
		i += l;
	}
	return s;
}
static const char *const OPTS[] = {
	"\"angle\":\"rad\",\"approx\":\"auto\",\"precision\":15,\"base\":10,\"units\":\"auto\"", "\"angle\":\"deg\",\"approx\":\"exact\",\"fraction\":\"fraction\",\"precision\":15,\"base\":10",
	"\"angle\":\"rad\",\"approx\":\"approx\",\"precision\":60,\"base\":10,\"complex\":\"polar\"", "\"angle\":\"gra\",\"approx\":\"auto\",\"precision\":15,\"base\":16", "\"angle\":\"rad\",\"approx\":\"auto\",\"precision\":15,\"base\":2,\"structuring\":\"factorize\"",
	"\"angle\":\"rad\",\"approx\":\"auto\",\"fraction\":\"mixed\",\"precision\":15,\"base\":10,\"structuring\":\"expand\",\"notation\":\"sci\""
};
static string request(const uint8_t *d, size_t n) {
	unsigned k = d[0] % 16;
	string t = text_of(d + 1, n - 1), o = string(",\"opts\":{") + OPTS[k % 6] + "},\"timeout\":400,\"id\":1}";
	if(k == 15) return t; // (as it is: the reader of JSON)
	if(k == 14) return "{\"cmd\":\"set_ans\",\"value\":" + jstr(t) + ",\"expr\":" + jstr(t) + o;
	if(k == 13) return "{\"cmd\":\"define_func\",\"name\":\"fuzzf\",\"expr\":" + jstr(t) + o;
	if(k == 12) return "{\"cmd\":\"define_var\",\"name\":\"fuzzv\",\"expr\":" + jstr(t) + o;
	if(k == 11) return "{\"cmd\":\"uses\",\"expr\":" + jstr(t) + o;
	if(k == 10) return "{\"cmd\":\"plot\",\"exprs\":[" + jstr(t) + "],\"min\":\"-3\",\"max\":\"3\",\"steps\":20,\"var\":\"x\"" + o;
	return "{\"cmd\":\"calc\",\"expr\":" + jstr(t) + ",\"input\":true,\"store\":" + (k & 1 ? "true" : "false") + o;
}
static string read_line() {
	static string buf;
	for(;;) {
		size_t p = buf.find('\n');
		if(p != string::npos) { string l = buf.substr(0, p); buf.erase(0, p + 1); return l; }
		char b[65536];
		ssize_t r = read(from_engine, b, sizeof b);
		if(r <= 0) { pause(); }  // (the engine is ending the process)
		buf.append(b, (size_t) r);
	}
}
static string ask(const string &q) {
	now_asked = q;
	string l = q + "\n";
	for(size_t i = 0; i < l.size();) { ssize_t w = write(to_engine, l.data() + i, l.size() - i); if(w <= 0) abort(); i += (size_t) w; }
	string a;
	do a = read_line(); while(a.compare(0, 9, "{\"event\":") == 0);
	if(a.find("\"restart\":true") != string::npos) pause();  // (it ends itself now)
	return a;
}
extern "C" int LLVMFuzzerInitialize(int*, char***) {
	char home[] = "/tmp/fuzz-engine-XXXXXX";
	if(!mkdtemp(home)) abort();
	setenv("HOME", home, 1); setenv("QALCULATE_USER_DIR", home, 1); setenv("LANG", "C.UTF-8", 1); setenv("TZ", "JST-9", 1); setenv("QALC_CURRENCY", "JPY", 1);
	int in[2], out[2];
	if(pipe(in) || pipe(out)) abort();
	own_out = dup(1);
	dup2(in[0], 0); dup2(out[1], 1);
	to_engine = in[1]; from_engine = out[0];
	// (the end of a run: the C library would wait for ever for the streams that the engine's threads read)
	atexit([] { ::_exit(0); });
	std::thread([] { engine_main(); }).detach();
	ask("{\"cmd\":\"init\",\"id\":0}");
	return 0;
}
extern "C" int LLVMFuzzerTestOneInput(const uint8_t *d, size_t n) {
	if(n < 2) return -1;
	string q = request(d, n);
	if(q.empty()) return -1;
	string a = ask(q);
	// what must hold for any request: one object that a reader of JSON takes, with "ok"
	JVal v;
	JParser jp(a);
	if(!jp.parse(v) || v.t != JVal::OBJ || !v.get("ok")) { fprintf(stderr, "no reply that can be read: %s\n  to %s\n", a.substr(0, 400).c_str(), q.c_str()); abort(); }
	unsigned k = d[0] % 16;
	if(k == 12 || k == 13) ask("{\"cmd\":\"delete_def\",\"name\":\"fuzzv\",\"id\":2}"), ask("{\"cmd\":\"delete_def\",\"name\":\"fuzzf\",\"kind\":\"function\",\"id\":3}");
	if(k & 1) ask("{\"cmd\":\"unstore\",\"id\":4}");
	return 0;
}
