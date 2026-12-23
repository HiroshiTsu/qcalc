// The text of an expression as the page sends it to the engine, compared without its brackets and spaces (2.2.1). The one parser writes every bracket and every ×
// (core/src/write.ts: x^2 + 1.5 is sent (x^2)+1.5), and how many it writes is not what a screen test is about: a test that compared the text letter by letter fell
// each time that changed. What stands where is looked at by core/test/tree.test.ts and tests/reading; the value by the test itself.
//   const { bare, sameSent } = require('../lib/sent.cjs');   sameSent(asked.expr, 'x^2 + 1.5')
//   in the page: await page.evaluate(BARE_IN_PAGE) (or addInitScript): window.__bare(text)
'use strict';
const bare = (t) => String(t == null ? '' : t).replace(/[()\s]/g, '');
const sameSent = (a, b) => bare(a) === bare(b);
const BARE_IN_PAGE = 'window.__bare = ' + bare.toString();
module.exports = { bare, sameSent, BARE_IN_PAGE };
