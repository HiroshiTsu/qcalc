// Is a function's time in proportion to the length of what it reads? Asked by the ratio of two lengths, one 4 times the other, not by a number of
// seconds: 2 s in all failed on a busy machine (3 runs of 14, 12-22) with nothing changed in the core. The time is the processor's of this process, not
// the clock's, which goes on while other programs run. In proportion the ratio is about 4, for a time that grows with the square 16.
import assert from 'node:assert/strict';

const cpu = (f: () => void): number => { const a = process.cpuUsage(); f(); const b = process.cpuUsage(a); return (b.user + b.system) / 1000; };
/** Fails when run(4n) takes more than 9 times run(n), the best of up to 5 times each. n: a quarter of the length that shows it (a time under 60 ms for 4n is too short to compare, and is well). */
export function linear(name: string, n: number, run: (n: number) => void): void {
  let small = Infinity, large = Infinity;
  for (let i = 0; i < 5; i++) {
    large = Math.min(large, cpu(() => run(4 * n)));
    if (large < 60) return;
    small = Math.min(small, cpu(() => run(n)));
    if (large <= 9 * small) return;
  }
  assert.fail(name + ': ' + n + ' long in ' + small.toFixed(1) + ' ms, ' + 4 * n + ' in ' + large.toFixed(1) + ' ms');
}
