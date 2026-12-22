// The random numbers of the tests (2.2.1, fix/seeded-tests-221): always from a seed, so that what failed once can be made again. CV03 of
// tests/ui/test-conv200.js failed once in the full test, on an expression that nobody could make again. Not a test by itself.
//   const { seedOf, rng, seedPage } = require('../lib/seeded.js');
//   const SEED = seedOf('graph200');         said in the log; TEST_SEED=7 node tests/ui/test-graph200.js … for others (the same ones without it)
//   const R = rng(SEED); R()                 0 ≤ R() < 1, as Math.random()
//   await seedPage(page, SEED);              then RND() in the page, from the start of the seed again
// tests/refactor/seeded-tests.cjs stops a random number without a seed.
'use strict';
/** @param {number} seed @returns {() => number} */
function rng(seed) {
  let a = (Math.imul(seed | 0, 2654435761 | 0) ^ 0x9E3779B9) >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** @param {string} name */
function seedOf(name) {
  const t = process.env.TEST_SEED, n = t === undefined || t === '' ? 1 : Number(t);
  if (!Number.isInteger(n)) throw new Error('TEST_SEED is a whole number: ' + t);
  console.log('random numbers of ' + name + ': seed ' + n + ' (again: TEST_SEED=' + n + ')');
  return n;
}
/** @param {any} page @param {number} seed */
const seedPage = (page, seed) => page.evaluate('window.__rng = ' + rng.toString() + '; window.RND = window.__rng(' + (seed | 0) + '); 0');
module.exports = { rng, seedOf, seedPage };
