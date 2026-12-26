# fix/english-us-231：画面の英語をアメリカ式に（QCalc実装2、2026-12-27、D-195）

- 基点：feature/names-231 = f1c37c6c に fix/tests-2-231 を合流した所
- 直した物：画面の英語 73 文（center、meter、liter、color、gray、aluminum、fiber、behavior、neighbor、traveled、toward、backward、forward）と、英語の説明書 17 行。
- 変えていない物：文の ID、日本語とほかの 8 言語の文、入力で読む言葉（metre・litre など。core/src/spellings.ts と units.ts）、道具の検索の語。
- 見張り：`tests/refactor/i18n-forms.cjs`（CI の check で流れる）に、画面と説明書の英語 約 11,900 の文にイギリス式の綴りがないかの決まり（6）を足した。直す前の英語では落ちる。
- 期待値を変えた試験：test-gfx200.js（two colors）と test-prac200.js（Nearest text color）。綴りだけ。

## 試験

i18n-forms、i18n-ids --check、i18n-meanings、ratchet、money-tools、test-gfx200（10）、test-prac200（16）：合格。
未実施：英語の画面の幅（文字数は同じか短い）、全体試験、実機。

## 前と後（変わった所の近くだけ）

| ID の終わり | 前 | 後 |
|---|---|---|
| `587429` |  to the ends, middles and centres of the shapes) |  to the ends, middles and centers of the shapes) |
| `2bd5fb` | centre | center |
| `138ed9` | centre {0} | center {0} |
| `16e544` | Centre | Center |
| `cec092` |  overflow is undefined behaviour (the compiler may assume it |  overflow is undefined behavior (the compiler may assume it  |
| `1e255d` | ed overflow: undefined behaviour in C and C++ | ed overflow: undefined behavior in C and C++ |
| `c25152` | umbers, two points or two colours (#FF8800) | umbers, two points or two colors (#FF8800) |
| `032ac9` | The colours | The colors |
| `e3d7f4` | looking from the + side towards the origin: the right-hand r | looking from the + side toward the origin: the right-hand ru |
| `b4978b` | ), as games use to turn towards a target. The projection of  | ), as games use to turn toward a target. The projection of a |
| `92454c` | Colours mixed in | Colors mixed in |
| `eb4e91` | Colours | Colors |
| `d35892` | Colours in linear light | Colors in linear light |
| `3766a6` | s, points (each part) and colours (#RRGGBB, each of R G B) g | s, points (each part) and colors (#RRGGBB, each of R G B) go |
| `bf5aaf` | Colours can also be mixed in linea | Colors can also be mixed in linear |
| `355fc2` | gain: each level mixes neighbours by t until one point is le | gain: each level mixes neighbors by t until one point is lef |
| `4a107c` | Underlined: a best reply. Coloured: a Nash equilibrium. P: P | Underlined: a best reply. Colored: a Nash equilibrium. P: Pa |
| `764027` | First centres (x y; x y …; empty: the fa | First centers (x y; x y …; empty: the fa |
| `9f2252` | Centres given | Centers given |
| `afe3f9` | each point to its nearest centre. 2. Move each centre to the | each point to its nearest center. 2. Move each center to the |
| `8fd5e7` | {0} centres of x y | {0} centers of x y |
| `14f547` | int is nearest to its own centre | int is nearest to its own center |
| `db9272` | Centres | Centers |
| `8cba15` | n are needed. The grid is coloured by the prime that crossed | n are needed. The grid is colored by the prime that crossed  |
| `dd9aa6` | {0}: a colour (#1b2130, rgb(27, 33, 48),  | {0}: a color (#1b2130, rgb(27, 33, 48), h |
| `56848b` | Call centre 80/20 | Call center 80/20 |
| `9fef0f` | Colours and contrast | Colors and contrast |
| `d16059` | Text colour | Text color |
| `1876e3` | Background colour | Background color |
| `9e6e12` | Grey on light grey | Gray on light gray |
| `7a20cd` | he lighter and the darker colour (sRGB made linear, 0.2126 R | he lighter and the darker color (sRGB made linear, 0.2126 R  |
| `bcf236` | Nearest text colour with 4.5:1: {0} ({1}:1) | Nearest text color with 4.5:1: {0} ({1}:1) |
| `43293e` |  mean x̄ and the range R. Centre lines: the mean of the x̄ a |  mean x̄ and the range R. Center lines: the mean of the x̄ a |
| `daad05` | sions” shows the parts in colours, the diagram, the automata | sions” shows the parts in colors, the diagram, the automata  |
| `8f9463` | Call centre | Call center |
| `193623` | Bits a pixel (24 = full colour) | Bits a pixel (24 = full color) |
| `3e9bfd` | Or the number of colours (256) | Or the number of colors (256) |
| `447aaa` | 256 colours | 256 colors |
| `d1edad` | bits a pixel ÷ 8 bytes (n colours need ⌈log₂ n⌉ bits). Video | bits a pixel ÷ 8 bytes (n colors need ⌈log₂ n⌉ bits). Video: |
| `fcef49` | {0} colours: 2^{1} ≥ {0}, so {1} bits  | {0} colors: 2^{1} ≥ {0}, so {1} bits a |
| `19b7e5` | test each edge and its neighbour (2 values: the edge and the | test each edge and its neighbor (2 values: the edge and the  |
| `ed4646` | aper: A4, A3, B5, Letter\nColour: colour, mono\nSides: one,  | aper: A4, A3, B5, Letter\nColor: color, mono\nSides: one, tw |
| `f364d3` | ues after it (a change in colour); a row lights up its line. | ues after it (a change in color); a row lights up its line.  |
| `69ffe1` | A range written backwards: {0} | A range written backward: {0} |
| `8bec98` | {0} components in colours | {0} components in colors |
| `510180` | y connected components in colours | y connected components in colors |
| `e90388` | two colours with no edge inside a colo | two colors with no edge inside a color |
| `32180f` | The two colours | The two colors |
| `a5a5eb` | Put the centre on the corner and the two a | Put the center on the corner and the two a |
| `a085ea` | 30 tsubo in square metres | 30 tsubo in square meters |
| `4e5dbf` | ese units: tsubo to square metres (see "Japanese Units" in t | ese units: tsubo to square meters (see "Japanese Units" in t |
| `e574ec` | ea, d the distance of its centre from the axis). In the 3D v | ea, d the distance of its center from the axis). In the 3D v |
| `fb8670` |  c ≤ y ≤ d, a disk with a centre, a ring, a sector (in degre |  c ≤ y ≤ d, a disk with a center, a ring, a sector (in degre |
| `0b7f50` | Disk with a centre | Disk with a center |
| `36c00b` | centre ( | center ( |
| `4af5c3` | Metres to stop from x km/h: wet r | Meters to stop from x km/h: wet r |
| `853752` | A box for 1 litre: x and y are the sides of i | A box for 1 liter: x and y are the sides of i |
| `46399a` | Aluminium 2.70 g/cm³ (typical) | Aluminum 2.70 g/cm³ (typical) |
| `3c74d5` | Millimetres for one unit | Millimeters for one unit |
| `3ce2aa` | A closed mesh in millimetres (ASCII STL). Check the siz | A closed mesh in millimeters (ASCII STL). Check the siz |
| `5ef488` | Enter the millimetres for one unit (a positive n | Enter the millimeters for one unit (a positive n |
| `99cd14` | strings with the parts in colours, the railroad diagram and  | strings with the parts in colors, the railroad diagram and t |
| `fd635f` | wn, one step at a time forwards and backwards; deterministic | wn, one step at a time forward and backward; deterministic o |
| `23646c` | wn, one step at a time forwards and backwards, a limit of st | wn, one step at a time forward and backward, a limit of step |
| `7f1064` |  complements, IEEE 754 in colours, zoned and packed decimals |  complements, IEEE 754 in colors, zoned and packed decimals, |
| `9b74a3` | mod and umask, bit masks, colours and contrast ratio | mod and umask, bit masks, colors and contrast ratio |
| `9fd958` | sign), not the distance travelled | sign), not the distance traveled |
| `ba6651` | he real forces toward the centre, not another force | he real forces toward the center, not another force |
| `4ca3c1` | r between the centres of the two bodies (spheres | r between the centers of the two bodies (spheres |
| `6fa7d9` | he surface instead of the centre (add the radius of the Eart | he surface instead of the center (add the radius of the Eart |
| `733ec9` | ivative of the distance travelled is the speed. | ivative of the distance traveled is the speed. |
| `435427` | ated gives the distance travelled. | ated gives the distance traveled. |
| `569cc9` | d as closed meshes in millimetres | d as closed meshes in millimeters |
