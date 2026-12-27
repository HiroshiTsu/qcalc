// Where a line must not end: between a number and what it counts, after an article or a preposition; and, in Japanese and Chinese, before a particle or a mark.
// bad(a, b): a is the line that ends, b the next one. Used by srt.cjs (where to break) and captions.cjs (how the browser broke the titles: a break that is bad stops the making).
const WORD = /(?:^|[\s(])(?:[Uu]n|una|[Ee]l|[Ll]os|[Ll]as?|al|del?|en|con|por|para|a|y|o|e|que|se|mil|cada|the|an|of|to|from|with|by|and|or|in|i|il|lo|gli|le|di|da|dello|della|un[oa]|per|os?|as?|do|dos|das|com|ou|uma?|der|die|den|dem|ein|eine|mit|und|oder|zu|bei|von|auf|les|du|des|une?|avec|et|à|sur|faites|yang|dan|atau|dan|dengan|ke|dari)$/;
const NUM = /\d(?:[\d.,/\u00a0\u202f]*\d)?$/;
// (the spaces where a line must not end, made into spaces that hold)
exports.bind = (s) => s.split(/(?<= )/).reduce((o, w) => { const last = o.length ? o[o.length - 1] : ''; if (last && / $/.test(last) && exports.bad(last.split(/[ \u00a0]/).slice(-2).join(' '), w)) o[o.length - 1] = last.slice(0, -1) + '\u00a0' + w; else o.push(w); return o; }, []).join('');
exports.bad = (a, b) => { a = a.trim(); b = b.trim(); if (!a || !b) return '';
  if (NUM.test(a) && /^[\p{L}\p{N}%°]/u.test(b) || /\d\s*(?:万|萬|만|mil)$/u.test(a)) return 'a number and what it counts: “' + a.slice(-14) + ' / ' + b.slice(0, 14) + '”';
  if (WORD.test(a)) return 'after a small word: “' + a.slice(-14) + ' / ' + b.slice(0, 14) + '”';
  if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]$/u.test(a) && /^(?:[、。，：・）」]|(?:が|を|に|は|で|と|も|の|へ|から|まで|的|與|和)(?=[\p{L}\p{N}\s]|$))/u.test(b)) return 'before a particle: “' + a.slice(-10) + ' / ' + b.slice(0, 10) + '”';
  return ''; };
