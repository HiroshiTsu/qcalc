// Unit tests of core/src/clock.ts (R5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { system, fixed } from '../src/clock.ts';

test('system: the time of the phone', () => {
  const c = system(), a = Date.now(), n = c.now(), d = c.date().getTime(), b = Date.now();
  assert.ok(a <= n && n <= b && a <= d && d <= b);
  assert.ok(Object.isFrozen(c));
});

test('fixed: the time it is given, moved and set; whole ms only', () => {
  const c = fixed(1765000000000);
  assert.equal(c.now(), 1765000000000);
  assert.equal(c.date().getTime(), 1765000000000);
  c.by(60000);
  assert.equal(c.now(), 1765000060000);
  c.to(5);
  assert.equal(c.date().getTime(), 5);
  assert.throws(() => fixed(1.5), TypeError);
  assert.throws(() => c.by(0.5), TypeError);
  assert.throws(() => c.to(Number.NaN), TypeError);
  assert.ok(Object.isFrozen(c));
});
// ((2.2.1, the review of 12-21 18:26, K10) the day on the user's own calendar, whatever the zone the test runs in
test('localDay: the day of the date on the calendar of its own zone, YYYY-MM-DD', async () => {
  const { localDay } = await import('../src/clock.ts');
  assert.equal(localDay(new Date(2026, 11, 21, 8, 30)), '2026-12-21');
  assert.equal(localDay(new Date(2026, 0, 5, 0, 1)), '2026-01-05');
  assert.equal(localDay(new Date(2026, 0, 5, 23, 59, 59)), '2026-01-05');
  assert.equal(localDay(new Date(999, 2, 9, 12)), '0999-03-09');
  for (const tz of ['Asia/Tokyo', 'America/Lima']) {
    const d = new Date(Date.UTC(2026, 11, 20, 23, 30));
    const want = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === tz) assert.equal(localDay(d), want, tz);
  }
});
