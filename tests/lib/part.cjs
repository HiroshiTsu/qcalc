// A part of a list (2.3.2, fix/more-5d-232): by what the line says, not by its place. A line put into a list moves no other line to another part.
// (2026-12-28, version 61: six lines put into people.txt moved everything after them, and the first of five parts of screen-old.cjs, the only one that is run, had other texts in it: three of
// them had never been asked, and the full test failed for a change that had nothing to do with them.)
//   inPart(text, 1, 5)    is this text in the first of five parts?          eachOf(text, 8, 0)  = inPart(text, 1, 8): one in 8, from which
//   tests/refactor/parts-by-text.cjs: no test takes a part by the place in the list
'use strict';
// (FNV-1a over the UTF-16 units, and its bits mixed: the remainder of the plain one is uneven for short texts)
function hashOf(text) {
  let h = 0x811c9dc5; const t = String(text);
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}
const inPart = (text, part, of) => !(of > 1) || hashOf(text) % of === part - 1; // part-ok: the text
const eachOf = (text, every, from = 0) => inPart(text, (from % every) + 1, every); // part-ok: which of the parts
module.exports = { hashOf, inPart, eachOf };
