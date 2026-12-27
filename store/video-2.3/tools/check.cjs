// Are the numbers written in the subtitles the ones the app gave? And was every scene filmed?   Usage: node check.cjs <raw dir> <listing>
const fs = require('node:fs'), path = require('node:path'), [RAW, ID] = process.argv.slice(2), M = require('./more.cjs')[ID], { V } = require('./texts.cjs');
const A = JSON.parse(fs.readFileSync(path.join(RAW, ID, 'answers.json'))), J = JSON.parse(fs.readFileSync(path.join(RAW, ID, 'frames.json'))), bad = [], v = V[ID];
for (const k of ['open', 'work', 'school', 'steps', 'easy', 'history', 'units', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8']) if (!J[k] || !J[k].length || !A[k] || !A[k].length) bad.push('no scene ' + k);
const nums = (s) => (s.normalize('NFKC').match(/\d[\d.,\s'’]*\d|\d/g) || []).map((n) => n.replace(/[.,]0{1,2}$/, '').replace(/[^\d]/g, '')), has = (k, n) => A[k] && A[k].some((s) => nums(s).includes(n));
for (const k in A) for (const s of A[k]) if (/…\s*\d+\s*(?:s|秒|초|dtk|Sek)/.test(s)) bad.push(k + ': filmed before the answer came: ' + s.slice(0, 80));
if (!has('open', String(Math.round(1200 * (1 + parseFloat(v.vat) / 100))))) bad.push('open: not the answer: ' + (A.open || [])[0]);
for (const k in A) for (const s of A[k]) if (/^NOTICE ON THE SCREEN/.test(s)) bad.push(k + ': ' + s.slice(0, 90));
const last = (s) => nums(s.replace(/\b[1-9]0? ?%/g, '')).pop();
const total = last(M.say.d7[0]), each = nums(M.say.d7[1]).pop(), p = +(M.price || 1500) * .8 * (1 + parseFloat(v.vat) / 100);
if (+total !== Math.round(p) || !has('d7', total)) bad.push('d7 total ' + total + ', reckoned ' + p); if (+each !== Math.round(p / 4) || !has('d7', each)) bad.push('d7 each ' + each);
if (!M.say.history[0].includes('#4 + ' + v.vat)) bad.push('history: not the rate typed, ' + v.vat);
const said = nums(((A.d7 || [])[1] || '').split(': ').slice(1).join(': ').split(' | ')[0]).pop(); if (said !== each) bad.push('d7: the app says each pays ' + said + ' (its step of rounding), the words say ' + each);
const day = process.env.RATES && new Intl.DateTimeFormat('en', { day: '2-digit', timeZone: v.tz }).format(new Date(process.env.RATES)), rt = (A.d6 || []).find((s) => s.startsWith('rates: ')) || ''; if (day && !rt.split(/\D+/).includes(day)) bad.push('the day of the rates is not ' + day + ' on the screen: ' + rt);
if (M.long) { // (the scenes of 200,000 digits and of the IT tools: what the words say, in what the app answered)
  for (const k of ['d9', 'd10', 'd11', 'd12', 'd13', 'd14']) if (!J[k] || !A[k] || !A[k].length) bad.push('no scene ' + k);
  const t = (k) => (A[k] || []).join(' ¦ '), want = (k, re, what) => { if (!re.test(t(k))) bad.push(k + ': ' + what); };
  want('d9', /200000/, 'not 200000 digits set'); want('d9', /digits shown: (?:19999\d|2000\d\d)\b/, 'the digits of √2: ' + ((A.d9 || [])[1] || '').slice(0, 60)); want('d9', /10[^\d]?715[^\d]?086[^\d]?071[\s\S]*069[^\d]?376/, '2^1000 not whole');
  want('d10', /10\.20\.0\.0\/23[\s\S]*10\.20\.2\.0\/24[\s\S]*10\.20\.3\.0\/26/, 'the subnets'); want('d10', /SLA: .*4 h 22 min 48 s/, 'the SLA'); want('d11', /0[.,]0\(0011\)/, '0.1 in binary'); want('d11', /0x3FB999999999999A/, 'IEEE 754'); want('d12', /53\D+53[\s\S]*30\D+17/, 'the sort'); want('d14', /[−-]3[.,]549[\s\S]*[−-]0[.,]079/, 'the baud rates'); want('d13', /✓ 2026-12-06[\s\S]*✗ 2026-13-01/, 'the lines of the regular expression'); }
const kg = (A.d6 || [])[0] || ''; if (!/68[.,]038/.test(kg) || !/68[.,]04/.test(M.say.d6[0])) bad.push('d6 kg: ' + kg);
if (ID === 'ja' || !/en/.test(v.lang)) for (const k in A) for (const s of A[k]) if (/ or x|U\.S\. Dollar|Mexican Peso/.test(s)) console.log(ID, k, 'NOTE English words on the screen:', s.slice(0, 160));
if (ID === 'es-419') for (const k in A) for (const s of A[k]) if (/costes/.test(s)) console.log(ID, k, 'NOTE costes on the screen');
if (/es|de|fr|it|id|pt/.test(v.lang) && ID !== 'es-419' && !/,/.test(kg)) bad.push('the decimal sign is not a comma: ' + kg);
console.log(ID, bad.length ? 'CHECK FAILED ' + bad.join(' | ') : 'check ok (d7 ' + total + ' / ' + each + ')'); process.exit(bad.length ? 1 : 0);
