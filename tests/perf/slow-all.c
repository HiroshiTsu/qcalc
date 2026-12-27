/* Slows every process of a browser, not only the thread of the page (which is all that the browser's own throttling does): stopped for (n-1)/n of the time, in steps of 4 ms.
   gcc -O2 -o slow-all tests/perf/slow-all.c; ./slow-all PID n       (PID and all that it started; ends with it) */
#include <dirent.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <time.h>
static int pids[512], pp[4096], id[4096], n, m;
static void look(int root) { DIR *d = opendir("/proc"); struct dirent *e; m = 0; while ((e = readdir(d)) && m < 4096) { int p = atoi(e->d_name); if (!p) continue; char f[64], b[512]; snprintf(f, 64, "/proc/%d/stat", p); FILE *h = fopen(f, "r"); if (!h) continue; size_t k = fread(b, 1, 511, h); fclose(h); b[k] = 0; char *q = b + k; while (q > b && *q != ')') q--; int par = 0; char st; if (sscanf(q + 1, " %c %d", &st, &par) == 2) { id[m] = p; pp[m++] = par; } } closedir(d);
  n = 0; pids[n++] = root; for (int i = 0; i < n; i++) for (int j = 0; j < m && n < 512; j++) if (pp[j] == pids[i]) pids[n++] = id[j]; }
static void ms(double x) { struct timespec t = { 0, (long)(x * 1e6) }; nanosleep(&t, 0); }
static void all(int s) { for (int i = 0; i < n; i++) kill(pids[i], s); }
static void end(int s) { (void)s; all(SIGCONT); _exit(0); }
int main(int c, char **v) { int root = atoi(v[1]); double k = atof(v[2]); signal(SIGTERM, end); signal(SIGINT, end); for (int i = 0;; i++) { if (i % 8 == 0) { look(root); if (kill(root, 0)) return 0; } all(SIGSTOP); ms(4 * (k - 1)); all(SIGCONT); ms(4); } }
