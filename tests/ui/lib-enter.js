// (2.6.0, L62) The Enter key (or =) pressed in the box of the calculator, and its end waited for: a line more or another last line, the answer kept in the box, a question, or something wrong said. Until then the tests
// slept 0.5 to 1.8 s after it: enough on a free computer, and now and then not on a busy one (test-input250 IN08, 12-30), where the next step was then read, or typed, before the answer.
// A wait that finds nothing goes on after its limit: the test says itself what it then sees.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// what Enter leaves, as one text: the last line of the history, the answer kept in the box, a question, something wrong said. (Not the other words under the box: they go when = is pressed, before the answer)
const state = (page) => page.evaluate(() => {
  const raw = localStorage.getItem('qalc.history') || '', m = /^\u0001g\d+\u0001/.exec(raw), msg = document.getElementById('msg'); let l = [];
  try { l = JSON.parse(m ? raw.slice(m[0].length) : raw || '[]'); } catch (e) { /* (being written) */ }
  const z = l[l.length - 1] || {};
  return JSON.stringify([l.length, z.n, z.expr, z.result, z.t, !!document.querySelector('.entry.kept'), !!document.querySelector('#sheet.open [data-key]'), msg && /\berror\b/.test(msg.className) ? msg.textContent : '']);
});
/** press: what is done (Enter in the box when left out); after: a moment for what comes with the line; true when something came of it */
async function enter(page, { press, after = 300, limit = 30000 } = {}) {
  const was = await state(page), t = Date.now();
  await (press ? press() : page.locator('#expr').press('Enter'));
  let came = false;
  while (!(came = await state(page) !== was) && Date.now() - t < limit) await sleep(60);
  await sleep(after); return came;
}
module.exports = { enter };
