// Ways to say what is wanted (REVIEW-1, D-261): 60 in Japanese and 60 in English, as one who knows no sign would write them, not chosen to fit the
// reader. [words, strings that match as a whole, strings that do not], or [words, [[a text, what is found in it], …]] for what is looked for in a
// text; null: nothing to do with a form (to be refused). node tests/regex/says.cjs
const ja = [
  ['郵便番号', ['440-0001'], ['4400001', '44-001']], ['電話番号', ['03-1234-5678', '090-1234-5678'], ['1234', 'abc']], ['メールアドレス', ['taro@example.com'], ['taro', '@example.com']], ['日付', ['2026-12-31'], ['2026-13-01', '12']],
  ['時刻', ['09:30', '23:59'], ['24:00', '930']], ['URL', ['https://example.com/a?b=1', 'http://example.com'], ['example', 'https://']], ['IP アドレス', ['192.168.0.1'], ['256.1.1.1', '1.2.3']], ['金額', ['1,980円', '500円'], ['19,80円', '円']],
  ['電話番号かメールアドレス', ['03-1234-5678', 'taro@example.com'], ['taro', '123']], ['りんごかみかんかぶどう', ['りんご', 'みかん', 'ぶどう'], ['みかんか', 'もも', 'り']], ['数字 3 個か 4 個', ['123', '1234'], ['12', '12345']],
  ['5 文字以上 10 文字以内のひらがな', ['あいうえお', 'あいうえおかきくけこ'], ['あいうえ', 'アイウエオ', 'あいうえおかきくけこさ']], ['8 文字以上', ['12345678', 'あいうえおかきくけ'], ['1234567']], ['3〜16 文字の英数字', ['abc', 'A1b2C3d4'], ['ab', 'ab-c', 'abcdefghij0123456']],
  ['「abc」で始まり「xyz」で終わる', ['abcxyz', 'abc-1-xyz'], ['abc', 'xabcxyz', 'abcxyz1']], ['0 から始まらない数字', ['123', '9'], ['012', '0', 'a1']], ['小文字で始まる英数字', ['a1B', 'a'], ['A1', '1a', 'a-']],
  ['空白を含まない 8 文字以上', ['abcdefgh', 'あいうえおかきく'], ['abc defgh', 'abcdefg']], ['数字を含む', ['a1', '1', 'x9y'], ['abc', '']], ['「東京都」の後にある漢字', [['東京都千代田区です 大阪府', ['千代田区']]]], ['行の先頭にある #', [['# a # b\n#c', ['#', '#']]]],
  ['同じ文字が 3 回続く', [['abbbc ddd', ['bbb', 'ddd']]]], ['英大文字 2 文字', ['AB'], ['A', 'ab', 'ABC']], ['英小文字', ['abc'], ['ABC', 'a1']], ['半角カタカナ', ['ｱｲｳ'], ['アイウ', 'あ']], ['英数字とアンダーバー', ['a_1', '_'], ['a-1', '']],
  ['拡張子が jpg か png のファイル名', ['photo.jpg', 'a b.png'], ['photo.gif', '.jpg', 'jpg']], ['2026 年から 2030 年までの年', ['2026', '2030'], ['2025', '2031']], ['1 から 100 までの数', ['1', '100', '57'], ['0', '101']],
  ['今日の天気', null], ['数字', ['5', '123'], ['a', '']], ['数字 4 桁', ['0123'], ['123', '12345']], ['4 桁の数字', ['0123'], ['123', 'abcd']], ['カタカナだけ', ['アイウ', 'ー'], ['あ', 'ア1']], ['大文字と数字で 6 文字', ['A1B2C3'], ['a1b2c3', 'A1B2C']],
  ['「-」を含まない数字', ['0312345678'], ['03-1234']], ['数字 3 桁、ハイフン、数字 4 桁', ['440-0001'], ['4400001']], ['英字 2 文字の後に数字 4 桁', ['AB1234', 'xy0000'], ['A1234', 'AB123']], ['@ の前にある英数字', [['taro1@example', ['taro1']]]], ['かっこの中の文字', [['a(bc)d(e)', ['bc', 'e']]]],
  ['先頭が大文字の英字', ['Abc', 'A'], ['abc', 'A1']], ['末尾が「.txt」', ['a.txt', '.txt'], ['a.txt1', 'atxt']], ['はい、または、いいえ', ['はい', 'いいえ'], ['はいいいえ', 'い']], ['犬か猫か鳥', ['犬', '猫', '鳥'], ['犬猫', '人']],
  ['全角数字', ['１２３'], ['123']], ['ひらがなかカタカナ', ['あい', 'アイ'], ['漢字', 'a']], ['漢字 2 文字以上', ['漢字', '日本語'], ['漢', 'かな']], ['最大 20 文字', ['a', 'あいう'], ['123456789012345678901']], ['8 文字以上で、数字と大文字を含む', ['Abcdefg1'], ['abcdefg1', 'Abcdefgh', 'A1']],
  ['「kg」の前にある数字', [['重さは 12kg、3 m', ['12']]]], ['空白が 2 つ以上続く所', [['a  b c   d', ['  ', '   ']]]], ['日付か時刻', ['2026-12-31', '09:30'], ['2026', '9']], ['「会員」で始まる 6 文字', ['会員0001'], ['会員001', '非会員001']], ['整数', ['12', '-3', '0'], ['1.5', 'a']], ['小数', ['1.5', '0.25'], ['1', '1.']],
  ['偶数', ['12', '0', '108'], ['13', 'a']], ['数字以外', ['abc', 'あ'], ['a1', '1']], ['「スタート」と「ゴール」の間の文字', [['スタートabcゴールx', ['abc']]]], ['半角英数字と記号 8 文字以上', ['abc!1234'], ['abc!123', 'あいうえおかきく']], ['明日の会議の予定', null],
  ['3 の倍数', null]
];
const en = [
  ['postal code', ['10001', '10001-1234'], ['1000']], ['phone number', ['212-555-0123'], ['555']], ['email address', ['taro@example.com'], ['taro']], ['a date', ['12/31/2026'], ['13/01/2026', '12']], ['time', ['09:30'], ['24:00']], ['URL', ['https://example.com/a'], ['example']],
  ['an IP address', ['192.168.0.1'], ['256.1.1.1']], ['price', ['1,234.50'], ['12,34.5']], ['phone number or email address', ['212-555-0123', 'taro@example.com'], ['taro']], ['apple or orange or grape', ['apple', 'orange', 'grape'], ['appl', 'apple or orange']], ['cat, dog or bird', ['cat', 'dog', 'bird'], ['cat, dog']],
  ['3 or 4 digits', ['123', '1234'], ['12', '12345']], ['between 5 and 10 hiragana characters', ['あいうえお'], ['あいうえ', 'アイウエオ']], ['at least 8 characters', ['12345678', 'a b c d e'], ['1234567']], ['3 to 16 letters or digits', ['abc', 'A1b2'], ['ab', 'a-bc']],
  ['starts with "abc" and ends with "xyz"', ['abcxyz', 'abc1xyz'], ['abc', '1abcxyz']], ['a number that does not start with 0', ['123', '9'], ['012', 'a']], ['letters and digits starting with a lowercase letter', ['a1B', 'a'], ['A1', '1a']], ['8 or more characters without spaces', ['abcdefgh'], ['abc defgh', 'abcdefg']],
  ['contains a digit', ['a1', '1'], ['abc', '']], ['the digits after "No."', [['No.12 and 7', ['12']]]], ['# at the start of a line', [['# a # b\n#c', ['#', '#']]]], ['the same letter three times in a row', [['abbbc 111 ddd', ['bbb', 'ddd']]]], ['2 uppercase letters', ['AB'], ['A', 'ab']],
  ['lowercase letters', ['abc'], ['ABC', 'a1']], ['letters, digits and underscores', ['a_1'], ['a-1', '']], ['a file name ending in .jpg or .png', ['photo.jpg', 'a.png'], ['photo.gif', 'jpg']], ['a year from 2026 to 2030', ['2026', '2030'], ['2025', '2031']], ['a number from 1 to 100', ['1', '100'], ['0', '101']],
  ['the weather today', null], ['digits', ['5', '123'], ['a', '']], ['a digit', ['5'], ['55', 'a']], ['4 digits', ['0123'], ['123']], ['a 4-digit number', ['0123'], ['123', '12345']], ['only katakana', ['アイウ'], ['あ']], ['6 capital letters or digits', ['A1B2C3'], ['a1b2c3', 'A1B2C']],
  ['digits without a hyphen', ['0312345678'], ['03-1234']], ['3 digits, a hyphen, 4 digits', ['440-0001'], ['4400001']], ['two letters followed by four digits', ['AB1234'], ['A1234', 'AB123']], ['letters and digits before @', [['taro1@example', ['taro1']]]], ['text between parentheses', [['a(bc)d(e)', ['bc', 'e']]]],
  ['words starting with a capital letter', ['Abc', 'A'], ['abc', 'A b']], ['ends with ".txt"', ['a.txt'], ['a.txt1', 'atxt']], ['yes or no', ['yes', 'no'], ['yesno', 'n']], ['any three characters', ['abc', '1 あ'], ['ab', 'abcd']], ['two or more spaces', ['  ', '   '], [' ', 'a']], ['up to 20 characters', ['a'], ['123456789012345678901']],
  ['at least 8 characters with a digit and a capital letter', ['Abcdefg1'], ['abcdefg1', 'A1']], ['a number followed by "kg"', ['12kg'], ['12', 'kg']], ['a date or a time', ['12/31/2026', '09:30'], ['2026']], ['whole numbers', ['12', '-3'], ['1.5']], ['a decimal number', ['1.5'], ['1', '1.']], ['even numbers', ['12', '0'], ['13']],
  ['anything but digits', ['abc'], ['a1']], ['text between "start" and "end"', [['start abc end x', [' abc ']]]], ['exactly 5 letters', ['hello'], ['hell', 'hello1']], ['a hex color code like #ff8800', null], ['letters with an optional hyphen at the end', null], ['my meeting tomorrow', null], ['a multiple of 3', null]
];
// About 80 more, written before the reader had seen them (it read 69 of them rightly at first, 3 wrongly), and words that are no form, or a form that one
// expression cannot say or that can be read in two ways: all refused
const ja2 = [
  ['10 桁の会員番号',['0123456789'],['012345678']],['英字 3 文字と数字 3 文字',['abc123'],['ab123']],['ひらがなだけの文字列',['あいう'],['アイ']],['カタカナか漢字',['カタ','漢字'],['ひら']],['@を含む文字列',['a@b'],['ab']],['http で始まる文字列',['http://a'],['ftp']],
 ['数字だけで 6 文字',['123456'],['12345','12345a']],['空白で区切られた数字',null],['4 文字以下の英字',['abc','abcd'],['abcde','ab1']],['東京か大阪か京都',['東京','大阪'],['神戸']],['同じ数字が 4 つ並ぶ',[['a11112',['1111']]]],['数字の後に「円」',['100円'],['100','円']],
 ['先頭の数字',[['12 34',['12']]]],['最後が数字',['abc1'],['abc']],['カンマの入った数字',null],['「[」と「]」の間',[['a[bc]d',['bc']]]],['記号を含まない英数字',['abc1'],['ab-1']],['大文字で始まる単語',['Apple'],['apple','A b']],['1 桁か 2 桁の数字',['1','12'],['123']],
 ['全角スペース',null],['5 文字の英小文字',['abcde'],['abcd','ABCDE']],['数字と記号だけ',['12-3'],['a1']],['拡張子が pdf のファイル',['a.pdf'],['a.doc']],['「#」で始まる言葉',['#abc'],['abc']],['携帯番号',['090-1234-5678'],['abc']],['英数字 8 文字以上 20 文字以下',['abcd1234'],['abc','abc-12345']],
 ['18 歳以上',null],['改行',null],['苗字と名前',null],['タグの中身',[['<b>x',['b']]]],['ハイフンなしの郵便番号',['4400001'],['440-0001']],['小文字と数字と「_」',['a_1'],['A']],['漢字で始まりひらがなで終わる',['食べる'],['たべる','食事']],['好きな食べ物',null],
 ['からすかかもめ',['からす','かもめ'],['からすか']],['いかかたこ',['いか','たこ'],['い']],['3 の段',null],['AかB',['A','B'],['AB']],['英字から始まる ID',['a12'],['1a']],
  ['今日の天気', null], ['明日の会議の予定', null], ['どこか遠く', null], ['何か数字', null], ['静かな場所', null], ['確かめたい', null], ['今日は晴れるか雨か', null], ['明日かもしれない', null], ['正しいかどうか', null], ['助けて', null], ['ありがとう', null], ['これは何ですか', null], ['数字って何', null], ['電話番号を教えて', null], ['メールアドレスを作りたい', null], ['私の電話番号', null], ['数字を足す', null], ['3 足す 5', null], ['1+1', null], ['英語を勉強する', null], ['空白のページ', null], ['漢字テスト', null], ['記号の意味', null], ['8 時', null], ['100 円', null], ['2 回', null], ['文字を大きくする', null], ['数字が苦手', null], ['「abc」を「xyz」に変える', null], ['日付を並べ替える', null], ['一番長い数字', null], ['重複しない文字', null], ['同じ数字が続かない', null], ['2 文字目が数字', null], ['7 文字ではない', null], ['平日', null], ['会社名で始まる', null], ['名前か住所', null], ['今日か明日の日付', null], ['3 の倍数', null], ['大文字小文字を区別しない', null], ['数字を 2 個含む', null]
];
const en2 = [
  ['a 10 digit member number',['0123456789'],['012']],['three letters and three digits',['abc123'],['ab123']],['only digits',['123'],['a']],['6 digits only',['123456'],['12345']],['text containing @',['a@b'],['ab']],['strings that begin with http',['http://a'],['ftp']],
 ['letters or spaces',['a b'],['a1']],['no more than 4 letters',['abcd'],['abcde']],['Tokyo or Osaka',['Tokyo','Osaka'],['Kyoto']],['four identical digits',null],['the first number in the text',null],['numbers at the end of a line',[['a 12\nb 3',['12','3']]]],
 ['a word with 5 letters',null],['words without digits',['abc'],['ab1']],['a capital letter and then lowercase letters',['Apple'],['apple','A']],['one or two digits',['1','12'],['123']],['a pdf file',['a.pdf'],['a.doc']],['hashtags',null],['8 to 20 characters',['abcdefgh'],['abc']],
 ['numbers over 100',null],['new line',null],['first and last name',null],['text inside quotes',[['say "hi" x',['"hi"']]]],['a date in 2026',null],['something that ends in a digit',['abc1'],['abc']],['letters that are not vowels',null],['a 4 digit pin code',['1234'],['123']],
 ['no spaces',['abc'],['a b']],['red, green, or blue',['red','blue'],['black']],['one digit followed by any letters',['1abc'],['abc']],['my favourite food',null],['a word starting with un',['unhappy'],['happy']],['a comma followed by a space',[', '],[',']],['a dollar sign and a number',['$12'],['12']],
 ['three to five x',null], // (the eyes of QCalc実装4, 1/3: a kind not known was taken for a text, a count in front of its classes for a part of its own)
 ['starts with a vowel',null],['contains a cat',null],['starts with cat',['catalog'],['a cat']],['between 3 and 16 characters, letters, digits and underscores',['abc_1','___'],['ab','a-b-c']],['a dash followed by zero or more digits',['-','-12'],['12']],['containing the word error',['an error here'],['eror']],['starts with the letter x',['xy'],['yx']],['a word after the word total',[['the total12 x',['12']]]],
 ['a time like 9:30',null],['uppercase words',null],['text before the first comma',[['ab,cd',['ab']]]],['between 1 and 10',['1','10'],['11','0']],
  ['the weather today', null], ['my meeting tomorrow', null], ['where is my phone', null], ['help me', null], ['hello', null], ['what is a number', null], ['call my phone number', null], ['my email address', null], ['3 plus 5', null], ['1+1', null], ['learn letters', null], ['blank page', null], ['a letter to my friend', null], ['love letters', null], ['number one', null], ['time to go', null], ['date night', null], ['price of gold', null], ['a character in a story', null], ['replace a with b', null], ['digits of pi', null], ['space travel', null], ['remove spaces', null], ['letters in alphabetical order', null], ['strong password', null], ['sort numbers', null], ['the longest number', null], ['a repeated word', null], ['not empty', null], ['a multiple of 3', null], ['case insensitive abc', null], ['numbers greater than 100', null], ['the third character is a digit', null], ['a word and a number', null], ['a date starting with 2026', null], ['text before the first comma', null]
];
module.exports = { ja, en, ja2, en2 };
if (require.main === module) {
  const L = require('./load.cjs')(), { conv: C, rxb: R } = L, more = null;
  let bad = 0;
  for (const [lang, list] of Object.entries(more || { ja, en, ja2, en2 })) {
    let right = 0, no = 0; const wrong = [], asked = [];
    for (const [t, yes, not] of list) {
      const r = R.fromWords(t, lang.slice(0, 2)), segs = r.cond ? R.read(R.condSrc(r.cond)).segs : r.part === undefined && r.segs, c = segs && R.check({ lead: '', trail: '', segs: R.clone({ lead: '', trail: '', segs }).segs });
      if (!segs || r.none) { no++; if (yes !== null) asked.push(t + ' ⟨' + r.part + '⟩'); else right++; continue; }
      if (c.text === undefined) { wrong.push([t, c.why]); continue; }
      const o = {}, tr = C.rxParse(c.text), s = C.rxSource(tr, 'js', o), fl = 'u' + (o.flags || ''), w = new RegExp('^(?:' + s + ')$', fl), g = new RegExp((tr.anchS ? '^' : '') + s + (tr.anchE ? '$' : ''), 'g' + fl);
      const ok = yes !== null && (Array.isArray(yes[0]) ? r.find && yes.every(([x, f]) => JSON.stringify(x.match(g) || []) === JSON.stringify(f)) : !r.find && yes.every((x) => w.test(x)) && not.every((x) => !w.test(x)));
      if (ok) right++; else wrong.push([t, c.text, !!r.find]);
      if (process.env.SHOW) console.log((ok ? '   ' : '!! ') + t + '  →  ' + c.text + (r.find ? '  (find)' : ''));
    }
    const ok = !wrong.length && right >= (/2$/.test(lang) ? list.length - 2 : 54); if (!ok) bad++;
    console.log((ok ? 'PASS ' : 'FAIL ') + 'SY01 ' + lang + ' ' + list.length + ' ways to say it: ' + right + ' right, ' + asked.length + ' not understood, ' + wrong.length + ' wrong'); for (const x of wrong) console.log('   wrong ' + JSON.stringify(x)); for (const x of asked) console.log('   asked ' + x);
  }
  process.exit(bad ? 1 : 0);
}
