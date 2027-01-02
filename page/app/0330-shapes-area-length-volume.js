  // ------------------------------------------- shapes: area, length, volume
  // Menu "Shapes": choose a shape, type its sizes, and its area, lengths, volume and surface area
  // are shown at once, with a picture that names the sizes. Every value is calculated by the engine
  // from a formula with the sizes put in ({r} and so on), so exact values (4π), units (2 cm gives
  // cm²) and the precision of the settings work as on the calculator. A circle, an ellipse and a
  // sphere can also be shown in the graph, where the same values come from integrals.
  // A shape: k key, d 2 (flat) or 3 (solid), name, p sizes [key, label, kind, symbol] (kind: '' a
  // length, 'deg' an angle in degrees, 'n' a count), def the first values, out results [label,
  // formula as shown, expression, power of the length (1 a length, 2 an area, 3 a volume), true: a
  // number only], pic the picture (SVG, 160 × 110), graph: it can be drawn.
  const GEO_TRI = '<path class="g" d="M20 90H140L95 20Z"/>';
  const GEO_S = '(({a} + {b} + {c}) / 2)';
  const GEO = [
    { k: 'circle', d: 2, name: tr('t.circle.1cc782', 'Circle', '円'), graph: true, p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')]], def: ['2'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'π r²', 'π × {r}^2', 2], [tr('t.circumference.7851ea', 'Circumference', '円周'), '2π r', '2π × {r}', 1], [tr('t.diameter.8314fd', 'Diameter', '直径'), '2 r', '2 × {r}', 1]],
      pic: '<circle class="g" cx="80" cy="55" r="42"/><path class="d" d="M80 55H122"/><circle class="c" cx="80" cy="55" r="2.5"/><text x="97" y="49">r</text>' },
    { k: 'ellipse', d: 2, name: tr('t.ellipse.8580e3', 'Ellipse', '楕円'), graph: true, p: [['a', tr('t.half-width.876c27', 'Half width', '横の半径')], ['b', tr('t.half-height.bcbb52', 'Half height', '縦の半径')]], def: ['3', '2'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'π a b', 'π × {a} × {b}', 2],
        [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), tr('t.no-simple-formula-by-a-sum.a9548a', 'no simple formula: by a sum', '簡単な公式がないため数値で計算'), 'sum(√({a}^2 × sin(\\k × {turn}/360)^2 + {b}^2 × cos(\\k × {turn}/360)^2), 1, 360, \\k) × 2π/360', 1, true, '', thinEllipse]],
      pic: '<ellipse class="g" cx="80" cy="55" rx="62" ry="38"/><path class="d" d="M80 55H142M80 55V17"/><circle class="c" cx="80" cy="55" r="2.5"/><text x="108" y="50">a</text><text x="66" y="38">b</text>' },
    { k: 'sector', d: 2, name: tr('t.sector.39fd20', 'Sector', '扇形'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['t', tr('t.angle-degrees.f961ef', 'Angle (degrees)', '中心角（度）'), 'deg', 'θ']], def: ['3', '60'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'π r² × θ/360', 'π × {r}^2 × {t} / 360', 2], [tr('t.arc-length.a38527', 'Arc length', '弧の長さ'), '2π r × θ/360', '2π × {r} × {t} / 360', 1], [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), tr('t.arc-2-r.652b7e', 'arc + 2 r', '弧 + 2 r'), '2π × {r} × {t} / 360 + 2 × {r}', 1]],
      pic: '<path class="g" d="M36 92H132A96 96 0 0 0 97.7 18.5Z"/><path class="d" d="M62 92A26 26 0 0 0 52.7 72.1"/><text x="80" y="106">r</text><text x="66" y="80">θ</text>' },
    { k: 'rect', d: 2, name: tr('t.rectangle.c15869', 'Rectangle', '長方形'), p: [['a', tr('t.width.a58ddf', 'Width', '横')], ['b', tr('t.height.3f608b', 'Height', '縦')]], def: ['4', '3'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'a b', '{a} × {b}', 2], [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), '2 (a + b)', '2 × ({a} + {b})', 1], [tr('t.diagonal.a5ecd2', 'Diagonal', '対角線'), '√(a² + b²)', '√({a}^2 + {b}^2)', 1]],
      pic: '<rect class="g" x="24" y="22" width="108" height="62"/><path class="d" d="M24 84L132 22"/><text x="76" y="100">a</text><text x="139" y="58">b</text>' },
    { k: 'tri', d: 2, name: tr('t.triangle-base-height.2e2f44', 'Triangle (base, height)', '三角形（底辺と高さ）'), p: [['b', tr('t.base.077fe9', 'Base', '底辺')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['4', '3'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'b h / 2', '{b} × {h} / 2', 2]],
      pic: GEO_TRI + '<path class="d" d="M95 20V90"/><text x="74" y="105">b</text><text x="101" y="62">h</text>' },
    { k: 'tri3', d: 2, name: tr('t.triangle-3-sides.ffa2f7', 'Triangle (3 sides)', '三角形（3 辺）'), p: [['a', tr('t.side.265283', 'Side', '辺')], ['b', tr('t.side.265283', 'Side', '辺')], ['c', tr('t.side.265283', 'Side', '辺')]], def: ['3', '4', '5'],
      out: [[tr('t.area.2745de', 'Area', '面積'), tr('t.heron-s-formula.f97700', "Heron's formula", 'ヘロンの公式') + ' √(s(s−a)(s−b)(s−c))', `√(${GEO_S} × (${GEO_S} − {a}) × (${GEO_S} − {b}) × (${GEO_S} − {c}))`, 2], [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), 'a + b + c', '{a} + {b} + {c}', 1]],
      pic: GEO_TRI + '<text x="46" y="52">a</text><text x="123" y="54">b</text><text x="76" y="105">c</text>' },
    { k: 'rtri', d: 2, name: tr('t.right-triangle.65aac7', 'Right triangle', '直角三角形'), p: [['a', tr('t.base.077fe9', 'Base', '底辺')], ['b', tr('t.height.3f608b', 'Height', '高さ')]], def: ['3', '4'],
      out: [[tr('t.hypotenuse-c.b50897', 'Hypotenuse c', '斜辺 c'), '√(a² + b²)', '√({a}^2 + {b}^2)', 1], [tr('t.area.2745de', 'Area', '面積'), 'a b / 2', '{a} × {b} / 2', 2], [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), 'a + b + c', '{a} + {b} + √({a}^2 + {b}^2)', 1]],
      pic: '<path class="g" d="M30 90H135L30 22Z"/><path class="e" d="M30 79H41V90"/><text x="78" y="105">a</text><text x="15" y="60">b</text><text x="88" y="50">c</text>' },
    { k: 'trap', d: 2, name: tr('t.trapezoid.474643', 'Trapezoid', '台形'), p: [['a', tr('t.top.cae043', 'Top', '上底')], ['b', tr('t.bottom.cce7f2', 'Bottom', '下底')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['2', '4', '3'],
      out: [[tr('t.area.2745de', 'Area', '面積'), '(a + b) h / 2', '({a} + {b}) × {h} / 2', 2]],
      pic: '<path class="g" d="M20 90H140L112 28H52Z"/><path class="d" d="M52 28V90"/><text x="78" y="22">a</text><text x="76" y="105">b</text><text x="58" y="64">h</text>' },
    { k: 'poly', d: 2, name: tr('t.regular-polygon.f74670', 'Regular polygon', '正多角形'), p: [['n', tr('t.number-of-sides.5be761', 'Number of sides', '辺の数'), 'n'], ['a', tr('t.side.265283', 'Side', '1 辺の長さ')]], def: ['6', '2'],
      out: [[tr('t.area.2745de', 'Area', '面積'), 'n a² / (4 tan(180°/n))', '{n} × {a}^2 / (4 × tan({turn} / (2 × {n})))', 2], [tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), 'n a', '{n} × {a}', 1]],
      pic: (v) => {
        const n = /^\d+$/.test(v.n) && +v.n >= 3 && +v.n <= 24 ? +v.n : 6, pt = [];
        for (let i = 0; i < n; i++) { const t = Math.PI / 2 + Math.PI / n + i * 2 * Math.PI / n; pt.push((80 + 44 * Math.cos(t)).toFixed(1) + ' ' + (52 + 44 * Math.sin(t)).toFixed(1)); }
        return `<path class="g" d="M${pt.join('L')}Z"/><text x="76" y="${(52 + 44 * Math.cos(Math.PI / n) + 13).toFixed(0)}">a</text>`;
      } },
    { k: 'sphere', d: 3, name: tr('t.sphere.0446c3', 'Sphere', '球'), graph: true, p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')]], def: ['2'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), '4/3 π r³', '4/3 × π × {r}^3', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), '4π r²', '4π × {r}^2', 2]],
      pic: '<circle class="g" cx="80" cy="55" r="44"/><path class="e" d="M36 55A44 13 0 0 0 124 55"/><path class="e h" d="M36 55A44 13 0 0 1 124 55"/><path class="d" d="M80 55H124"/><circle class="c" cx="80" cy="55" r="2.5"/><text x="98" y="49">r</text>' },
    { k: 'cyl', d: 3, name: tr('t.cylinder.817b35', 'Cylinder', '円柱'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['2', '5'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'π r² h', 'π × {r}^2 × {h}', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), '2π r (r + h)', '2π × {r} × ({r} + {h})', 2], [tr('t.side-area.1e4170', 'Side area', '側面積'), '2π r h', '2π × {r} × {h}', 2]],
      pic: '<path class="g" d="M38 24V88A42 12 0 0 0 122 88V24"/><ellipse class="g" cx="80" cy="24" rx="42" ry="12"/><path class="e h" d="M38 88A42 12 0 0 1 122 88"/><path class="d" d="M80 24H122"/><text x="96" y="20">r</text><text x="128" y="62">h</text>' },
    { k: 'cone', d: 3, name: tr('t.cone.90bd7b', 'Cone', '円錐'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['3', '4'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'π r² h / 3', 'π × {r}^2 × {h} / 3', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), 'π r (r + s)', 'π × {r} × ({r} + √({r}^2 + {h}^2))', 2], [tr('t.side-area.1e4170', 'Side area', '側面積'), 'π r s', 'π × {r} × √({r}^2 + {h}^2)', 2], [tr('t.slant-height-s.42ec40', 'Slant height s', '母線 s'), '√(r² + h²)', '√({r}^2 + {h}^2)', 1]],
      pic: '<path class="g" d="M34 88L80 12L126 88A46 12 0 0 1 34 88"/><path class="e h" d="M34 88A46 12 0 0 1 126 88"/><path class="d" d="M80 12V88H126"/><text x="85" y="54">h</text><text x="99" y="82">r</text><text x="110" y="46">s</text>' },
    { k: 'box', d: 3, name: tr('t.box.239ca5', 'Box', '直方体'), p: [['a', tr('t.width.a58ddf', 'Width', '横')], ['b', tr('t.depth.df0e29', 'Depth', '奥行き')], ['c', tr('t.height.3f608b', 'Height', '高さ')]], def: ['4', '3', '2'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'a b c', '{a} × {b} × {c}', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), '2 (a b + b c + c a)', '2 × ({a} × {b} + {b} × {c} + {c} × {a})', 2], [tr('t.diagonal.a5ecd2', 'Diagonal', '対角線'), '√(a² + b² + c²)', '√({a}^2 + {b}^2 + {c}^2)', 1]],
      pic: '<path class="g" d="M22 42H112V94H22ZM22 42L48 20H138L112 42M138 20V72L112 94"/><text x="62" y="108">a</text><text x="130" y="94">b</text><text x="144" y="50">c</text>' },
    { k: 'pyr', d: 3, name: tr('t.square-pyramid.c2e4ec', 'Square pyramid', '正四角錐'), p: [['a', tr('t.side-of-the-base.79246e', 'Side of the base', '底面の 1 辺')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['4', '3'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'a² h / 3', '{a}^2 × {h} / 3', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), 'a² + 2 a √((a/2)² + h²)', '{a}^2 + 2 × {a} × √(({a} / 2)^2 + {h}^2)', 2]],
      pic: '<path class="g" d="M22 88H104L136 66L80 12Z"/><path class="g" d="M80 12L104 88"/><path class="e h" d="M22 88L54 66H136M80 12L54 66"/><path class="d" d="M80 12V77"/><text x="58" y="103">a</text><text x="85" y="52">h</text>' },
    { k: 'torus', d: 3, name: tr('t.torus-ring.5fe8f8', 'Torus (ring)', 'トーラス（輪）'), p: [['R', tr('t.radius-of-the-ring.567d2f', 'Radius of the ring', '輪の半径'), '', 'R', tr('t.diameter-of-the-ring.f7dd73', 'Diameter of the ring', '輪の直径')], ['r', tr('t.radius-of-the-tube.145819', 'Radius of the tube', '管の半径'), '', 'r', tr('t.diameter-of-the-tube.e87350', 'Diameter of the tube', '管の直径')]], def: ['3', '1'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), '2π² R r²', '2π^2 × {R} × {r}^2', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), '4π² R r', '4π^2 × {R} × {r}', 2]],
      pic: '<ellipse class="g" cx="80" cy="55" rx="66" ry="38"/><path class="g hole" d="M52 52Q80 72 108 52Q80 38 52 52Z"/><path class="d" d="M80 55H127"/><path class="d r" d="M127 55H146"/><text x="98" y="49">R</text><text x="133" y="49">r</text>' },
    // 1.11.0: more solids, for real containers and parts: a frustum of a cone (a bucket, a pot), a
    // hemisphere, a spherical cap, an ellipsoid, prisms and a pipe
    { k: 'frustum', d: 3, name: tr('t.frustum-of-a-cone.f9e532', 'Frustum of a cone', '円錐台'), p: [['R', tr('t.radius-at-the-bottom.f6b1f3', 'Radius at the bottom', '下の半径'), '', 'R', tr('t.diameter-at-the-bottom.0ec977', 'Diameter at the bottom', '下の直径')], ['r', tr('t.radius-at-the-top.509434', 'Radius at the top', '上の半径'), '', 'r', tr('t.diameter-at-the-top.7ee558', 'Diameter at the top', '上の直径')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['3', '1', '4'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'π h (R² + R r + r²) / 3', 'π × {h} × ({R}^2 + {R} × {r} + {r}^2) / 3', 3],
        [tr('t.surface-area.412007', 'Surface area', '表面積'), 'π (R + r) s + π (R² + r²)', 'π × ({R} + {r}) × √(({R} − {r})^2 + {h}^2) + π × ({R}^2 + {r}^2)', 2],
        [tr('t.side-area.1e4170', 'Side area', '側面積'), 'π (R + r) s', 'π × ({R} + {r}) × √(({R} − {r})^2 + {h}^2)', 2],
        [tr('t.slant-height-s.42ec40', 'Slant height s', '母線 s'), '√((R − r)² + h²)', '√(({R} − {r})^2 + {h}^2)', 1]],
      pic: '<path class="g" d="M30 90L54 22H106L130 90A50 12 0 0 1 30 90"/><ellipse class="g" cx="80" cy="22" rx="26" ry="7"/><path class="e h" d="M30 90A50 12 0 0 1 130 90"/><path class="d" d="M80 22H106M80 22V90H130"/><text x="88" y="17">r</text><text x="102" y="84">R</text><text x="66" y="60">h</text>' },
    { k: 'hemi', d: 3, name: tr('t.hemisphere.351d5a', 'Hemisphere', '半球'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')]], def: ['2'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), '2/3 π r³', '2/3 × π × {r}^3', 3], [tr('t.curved-surface.e93a50', 'Curved surface', '曲面の面積'), '2π r²', '2π × {r}^2', 2], [tr('t.whole-surface.25ba87', 'Whole surface', '表面積（全体）'), '3π r²', '3π × {r}^2', 2]],
      pic: '<path class="g" d="M34 78A46 46 0 0 1 126 78A46 12 0 0 1 34 78"/><path class="e h" d="M34 78A46 12 0 0 1 126 78"/><path class="d" d="M80 78H126"/><circle class="c" cx="80" cy="78" r="2.5"/><text x="98" y="72">r</text>' },
    { k: 'cap', d: 3, name: tr('t.spherical-cap.1a4491', 'Spherical cap', '球欠'), p: [['r', tr('t.radius-of-the-sphere.10cdf1', 'Radius of the sphere', '球の半径'), '', 'r', tr('t.diameter-of-the-sphere.dc4e06', 'Diameter of the sphere', '球の直径')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['5', '2'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'π h² (3r − h) / 3', 'π × {h}^2 × (3 × {r} − {h}) / 3', 3], [tr('t.curved-surface.e93a50', 'Curved surface', '曲面の面積'), '2π r h', '2π × {r} × {h}', 2],
        [tr('t.radius-of-the-base-a.9ca9ad', 'Radius of the base a', '底面の半径 a'), '√(h (2r − h))', '√({h} × (2 × {r} − {h}))', 1], [tr('t.whole-surface.25ba87', 'Whole surface', '表面積（全体）'), '2π r h + π a²', '2π × {r} × {h} + π × {h} × (2 × {r} − {h})', 2]],
      pic: '<path class="e h" d="M22 80A58 58 0 0 1 138 80"/><path class="g" d="M40 52A58 58 0 0 1 120 52A40 9 0 0 1 40 52"/><path class="e h" d="M40 52A40 9 0 0 1 120 52"/><path class="d" d="M80 23V52H120"/><path class="d r" d="M80 81H138"/><circle class="c" cx="80" cy="81" r="2.5"/><text x="85" y="42">h</text><text x="98" y="66">a</text><text x="104" y="97">r</text>' },
    { k: 'ellipsoid', d: 3, name: tr('t.ellipsoid.4e8a87', 'Ellipsoid', '楕円体'), p: [['a', tr('t.half-axis.8bcbea', 'Half axis', '半軸')], ['b', tr('t.half-axis.8bcbea', 'Half axis', '半軸')], ['c', tr('t.half-axis.8bcbea', 'Half axis', '半軸')]], def: ['3', '2', '1'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), '4/3 π a b c', '4/3 × π × {a} × {b} × {c}', 3], [tr('t.surface-area.412007', 'Surface area', '表面積'), tr('t.no-exact-formula-by-a-double.c09ae7', 'no exact formula: by a double integral', '厳密な公式がないため数値で計算'), ellipsoidArea, 2, true]],
      pic: '<ellipse class="g" cx="80" cy="55" rx="62" ry="38"/><path class="e" d="M18 55A62 12 0 0 0 142 55"/><path class="e h" d="M18 55A62 12 0 0 1 142 55"/><path class="d" d="M80 55H142M80 55V17M80 55L62 66"/><text x="108" y="50">a</text><text x="66" y="36">c</text><text x="58" y="80">b</text>' },
    { k: 'nprism', d: 3, name: tr('t.regular-prism.11aa70', 'Regular prism', '正 n 角柱'), p: [['n', tr('t.number-of-sides.5be761', 'Number of sides', '辺の数'), 'n'], ['a', tr('t.side.265283', 'Side', '1 辺の長さ')], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['6', '2', '5'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'n a² h / (4 tan(180°/n))', '{n} × {a}^2 × {h} / (4 × tan({turn} / (2 × {n})))', 3],
        [tr('t.surface-area.412007', 'Surface area', '表面積'), tr('t.2-base-n-a-h.01a196', '2 × base + n a h', '2 × 底面積 + n a h'), '2 × {n} × {a}^2 / (4 × tan({turn} / (2 × {n}))) + {n} × {a} × {h}', 2],
        [tr('t.area-of-the-base.028644', 'Area of the base', '底面積'), 'n a² / (4 tan(180°/n))', '{n} × {a}^2 / (4 × tan({turn} / (2 × {n})))', 2]],
      pic: '<path class="g" d="M38 30L59 18H101L122 30V84L101 96H59L38 84Z"/><path class="e" d="M38 30L59 42H101L122 30M59 42V96M101 42V96"/><path class="e h" d="M38 84L59 72H101L122 84M59 72V18M101 72V18"/><text x="74" y="110">a</text><text x="128" y="60">h</text>' },
    { k: 'prism', d: 3, name: tr('t.prism-base-area-height.03837f', 'Prism (base area × height)', '角柱（底面積 × 高さ）'), p: [['A', tr('t.area-of-the-base.028644', 'Area of the base', '底面積'), 'a2', 'A'], ['h', tr('t.height.3f608b', 'Height', '高さ')]], def: ['6', '5'],
      out: [[tr('t.volume.3b18e8', 'Volume', '体積'), 'A h', '{A} × {h}', 3]],
      pic: '<path class="g" d="M30 34L70 20L130 30L118 46L46 50ZM30 34V84L46 100H118L130 80V30M46 50V100M118 46V100"/><path class="e h" d="M30 84L70 70L130 80M70 20V70"/><text x="74" y="40">A</text><text x="136" y="66">h</text>' },
    { k: 'pipe', d: 3, name: tr('t.pipe.00dae0', 'Pipe', 'パイプ（管）'), p: [['R', tr('t.outer-radius.63bda8', 'Outer radius', '外側の半径'), '', 'R', tr('t.outer-diameter.b36c7f', 'Outer diameter', '外径')], ['r', tr('t.inner-radius.1cd0ac', 'Inner radius', '内側の半径'), '', 'r', tr('t.inner-diameter.da2d5e', 'Inner diameter', '内径')], ['L', tr('t.length.3bade3', 'Length', '長さ'), '', 'L']], def: ['3', '2', '10'],
      out: [[tr('t.volume-of-the-wall.735c0e', 'Volume of the wall', '管の材料の体積'), 'π (R² − r²) L', 'π × ({R}^2 − {r}^2) × {L}', 3], [tr('t.volume-inside.0168f3', 'Volume inside', '中の容積'), 'π r² L', 'π × {r}^2 × {L}', 3],
        [tr('t.outer-surface.fb5995', 'Outer surface', '外側の面積'), '2π R L', '2π × {R} × {L}', 2], [tr('t.inner-surface.add4b3', 'Inner surface', '内側の面積'), '2π r L', '2π × {r} × {L}', 2]],
      pic: '<path class="g" d="M34 24A16 30 0 0 0 34 84H126A16 30 0 0 0 126 24Z"/><ellipse class="g" cx="34" cy="54" rx="16" ry="30"/><ellipse class="g hole" cx="34" cy="54" rx="10" ry="19"/><path class="d" d="M34 54V24M34 54H44"/><text x="16" y="42">R</text><text x="44" y="68">r</text><text x="78" y="100">L</text>' },
    // the amount in a tank from the height of the liquid (1.11.0): lying cylinder, standing cylinder,
    // sphere, cone with its point down. The picture shows the liquid; the amount can also be turned
    // into the height (tankHeight)
    { k: 'htank', d: 4, name: tr('t.cylinder-lying-down.575e9f', 'Horizontal cylinder', '横置きの円筒'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['L', tr('t.length.3bade3', 'Length', '長さ'), '', 'L'], ['h', tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ'), '', 'h']], def: ['1', '2', '1/2'],
      out: [[tr('t.liquid.4ad3e2', 'Liquid', '液量'), 'L (r² acos((r − h)/r) − (r − h) √(2rh − h²))', '{L} × ({r}^2 × acos(({r} − {h}) / {r}) × 2π / {turn} − ({r} − {h}) × √(2 × {r} × {h} − {h}^2))', 3],
        [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), '({L} × ({r}^2 × acos(({r} − {h}) / {r}) × 2π / {turn} − ({r} − {h}) × √(2 × {r} × {h} − {h}^2))) / (π × {r}^2 × {L}) × 100', 0, true, '%'],
        [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), 'π r² L', 'π × {r}^2 × {L}', 3]],
      pic: (v) => tankPic('h', v) },
    { k: 'vtank', d: 4, name: tr('t.cylinder-standing.b91448', 'Vertical cylinder', '縦置きの円筒'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['H', tr('t.height-of-the-tank.b134ff', 'Height of the tank', 'タンクの高さ'), '', 'H'], ['h', tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ'), '', 'h']], def: ['1', '3', '1'],
      out: [[tr('t.liquid.4ad3e2', 'Liquid', '液量'), 'π r² h', 'π × {r}^2 × {h}', 3], [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), '{h} / {H} × 100', 0, true, '%'], [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), 'π r² H', 'π × {r}^2 × {H}', 3]],
      pic: (v) => tankPic('v', v) },
    { k: 'stank', d: 4, name: tr('t.sphere.0446c3', 'Sphere', '球形'), p: [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], ['h', tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ'), '', 'h']], def: ['1', '1/2'],
      out: [[tr('t.liquid.4ad3e2', 'Liquid', '液量'), 'π h² (3r − h) / 3', 'π × {h}^2 × (3 × {r} − {h}) / 3', 3], [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), '({h}^2 × (3 × {r} − {h}) / 4) / {r}^3 × 100', 0, true, '%'], [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), '4/3 π r³', '4/3 × π × {r}^3', 3]],
      pic: (v) => tankPic('s', v) },
    { k: 'ctank', d: 4, name: tr('t.cone-point-down.cfb2f9', 'Cone, point down', '下向きの円錐'), p: [['R', tr('t.radius-at-the-top.509434', 'Radius at the top', '上の半径'), '', 'R', tr('t.diameter-at-the-top.7ee558', 'Diameter at the top', '上の直径')], ['H', tr('t.height-of-the-cone.655836', 'Height of the cone', '円錐の高さ'), '', 'H'], ['h', tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ'), '', 'h']], def: ['1', '3', '3/2'],
      out: [[tr('t.liquid.4ad3e2', 'Liquid', '液量'), 'π R² h³ / (3 H²)', 'π × {R}^2 × {h}^3 / (3 × {H}^2)', 3], [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), '({h} / {H})^3 × 100', 0, true, '%'], [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), 'π R² H / 3', 'π × {R}^2 × {H} / 3', 3]],
      pic: (v) => tankPic('c', v) }
  ];
  // ---- the heads of tanks (1.12.0, D1; QCalc Pro): a lying or standing cylinder with two heads of the
  // same kind: hemispherical, semi-elliptical 2:1, torispherical (ASME F&D: crown radius = diameter,
  // knuckle radius = 6 % of the diameter) or semi-elliptical of a depth typed. L or H is the length of
  // the cylinder itself (between the heads). The lying ones with hemispherical or semi-elliptical heads
  // are worked out exactly by the engine (the two heads together hold π a h² (3r − h) / (3r)); the
  // others numerically here (Gauss–Legendre), shown with ≈.
  const HEAD_TYPES = () => [['flat', tr('t.flat.79c9e1', 'Flat', '平板')], ['hemi', tr('t.hemispherical.42be18', 'Hemispherical', '半球')], ['ell', tr('t.semi-elliptical-2-1.953bf5', 'Semi-elliptical 2:1', '半楕円 2:1')]];
  const HEAD_MORE = () => [['fd', tr('t.dished-asme-f-d.58622d', 'Dished (ASME F&D)', '皿形（ASME F&D）')], ['eld', tr('t.semi-elliptical-depth-typed.0e0b4c', 'Semi-elliptical, depth typed', '半楕円（深さを入れる）')]];
  // the shape of one head of radius r: depth a and the radius at the height z above its base (0 ≤ z ≤ a)
  function headGeo(type, r, a) {
    if (type === 'fd') {
      const Rc = 2 * r, rk = 0.12 * r, c = Math.sqrt((Rc - rk) * (Rc - rk) - (r - rk) * (r - rk)), depth = Rc - c, zt = -c + Rc * c / (Rc - rk);
      return { a: depth, breaks: [0, zt, depth], prof: (z) => (z <= zt ? (r - rk) + Math.sqrt(Math.max(0, rk * rk - z * z)) : Math.sqrt(Math.max(0, Rc * Rc - (z + c) * (z + c)))) };
    }
    const d = type === 'hemi' ? r : type === 'ell' ? r / 2 : a;
    return { a: d, breaks: [0, d], prof: (z) => r * Math.sqrt(Math.max(0, 1 - (z / d) * (z / d))) };
  }
  // ∫ f over [lo, hi] (and over the pieces between the points pts) with n Gauss–Legendre points each
  const glPiece = (f, lo, hi, n) => { const { x, w } = gaussLegendre(n || 24); const m = (lo + hi) / 2, hw = (hi - lo) / 2; let s = 0; for (let j = 0; j < x.length; j++) s += w[j] * f(m + hw * x[j]); return s * hw; };
  const glSum = (f, pts, n) => { let s = 0; for (let i = 1; i < pts.length; i++) if (pts[i] > pts[i - 1]) s += glPiece(f, pts[i - 1], pts[i], n); return s; };
  // the area of the part of a circle of radius q below a chord at the height d above its bottom
  // ((2.4.0) by the angle at the middle, w: q² (w − sin w) / 2, and by its series where w and sin w are nearly the same: with very little in the tank the difference of two
  // rounded numbers was 0 or below 0)
  const circleSeg = (q, d) => {
    if (d <= 0) return 0;
    if (d >= 2 * q) return Math.PI * q * q;
    const w = 4 * Math.asin(Math.sqrt(d / (2 * q))), s = w * w;
    return q * q / 2 * (w < 0.5 ? w * s / 6 * (1 - s / 20 * (1 - s / 42 * (1 - s / 72 * (1 - s / 110)))) : w - Math.sin(w));
  };
  // the volume of one head, and the liquid in it: standing (the head at the bottom, filled to the height
  // y above its lowest point) or lying (the liquid at the height h above the bottom of the tank)
  function headVolume(g) { return glSum((z) => Math.PI * g.prof(z) * g.prof(z), g.breaks, 32); }
  function headStanding(g, y) {
    if (y <= 0) return 0;
    if (y >= g.a) return headVolume(g);
    const lo = g.a - y;
    return glSum((z) => Math.PI * g.prof(z) * g.prof(z), [lo].concat(g.breaks.filter((b) => b > lo)), 32);
  }
  function headLying(g, r, h) {
    if (h <= 0) return 0;
    if (h >= 2 * r) return headVolume(g);
    // (the depth in each cross section changes its form where the radius there is |r − h|: a break)
    const t = Math.abs(r - h);
    let lo = 0, hi = g.a;
    if (g.prof(0) > t) { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (g.prof(m) > t) lo = m; else hi = m; } }
    const pts = Array.from(new Set(g.breaks.concat([(lo + hi) / 2]))).sort((p, q) => p - q);
    return glSum((z) => { const q = g.prof(z); return circleSeg(q, h - (r - q)); }, pts, 40);
  }
  // the volume at the height h for each tank with heads (numbers in one unit): s = { r, L or H, h, a }
  function headTank(k) { const m = /^(h|v)tank_(\w+)$/.exec(k); return m ? { lying: m[1] === 'h', type: m[2] } : null; }
  function headTankV(k, s, h) {
    const t = headTank(k), g = headGeo(t.type, s.r, s.a);
    if (t.lying) {
      const cyl = s.L * circleSeg(s.r, h);
      // (the two heads together: exactly π a h² (3r − h) / (3r) for the hemispherical and semi-elliptical ones)
      return cyl + (t.type === 'fd' ? 2 * headLying(g, s.r, h) : Math.PI * g.a * h * h * (3 * s.r - h) / (3 * s.r));
    }
    const H = s.H, a = g.a;
    if (h <= a) return headStanding(g, h);
    const v1 = headVolume(g);
    if (h <= a + H) return v1 + Math.PI * s.r * s.r * (h - a);
    return v1 + Math.PI * s.r * s.r * H + (v1 - headStanding(g, Math.max(0, 2 * a + H - h)));
  }
  const headTankTop = (k, s) => { const t = headTank(k), g = headGeo(t.type, s.r, s.a); return t.lying ? 2 * s.r : s.H + 2 * g.a; };
  for (const [base, lying] of [['htank', true], ['vtank', false]]) {
    for (const [type] of HEAD_TYPES().slice(1).concat(HEAD_MORE())) {
      const k = base + '_' + type, A = type === 'hemi' ? '{r}' : type === 'ell' ? '({r} / 2)' : '{a}';
      const p = [['r', tr('t.radius.e5aaea', 'Radius', '半径'), '', 'r', tr('t.diameter.8314fd', 'Diameter', '直径')], lying ? ['L', tr('t.length-of-the-cylinder.a57d21', 'Length of the cylinder', '胴の長さ'), '', 'L'] : ['H', tr('t.height-of-the-cylinder.ca61e6', 'Height of the cylinder', '胴の高さ'), '', 'H'], ['h', tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ'), '', 'h']];
      if (type === 'eld') p.push(['a', tr('t.depth-of-a-head.b113c9', 'Depth of a head', '鏡板の深さ'), '', 'a']);
      const def = lying ? ['1', '2', '1/2'] : ['1', '3', '1'];
      if (type === 'eld') def.push('1/3');
      // the rows: exact (lying, hemispherical or semi-elliptical) or worked out here
      const seg = '{r}^2 × acos(({r} − {h}) / {r}) × 2π / {turn} − ({r} − {h}) × √(2 × {r} × {h} − {h}^2)';
      const liq = `{L} × (${seg}) + π × ${A} × {h}^2 × (3 × {r} − {h}) / (3 × {r})`, cap = `π × {r}^2 × {L} + 4/3 × π × {r}^2 × ${A}`;
      const exact = lying && type !== 'fd';
      const num = (what, dim, pct) => (v, ctx) => headRow(k, what, v, ctx, dim, pct);
      const out = exact ? [
        [tr('t.liquid.4ad3e2', 'Liquid', '液量'), tr('t.cylinder-a-h-3r-h-3r-for-the.6695a8', 'cylinder + π a h² (3r − h) / (3r) for the two heads', '胴 + 鏡板 2 つ π a h² (3r − h) / (3r)'), liq, 3],
        [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), `(${liq}) / (${cap}) × 100`, 0, true, '%'],
        [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), 'π r² L + 4/3 π r² a', cap, 3],
        [tr('t.one-head.89b8c9', 'One head', '鏡板 1 つの容積'), '2/3 π r² a', `2/3 × π × {r}^2 × ${A}`, 3],
        [tr('t.overall-length.deb6fb', 'Overall length', '全体の長さ'), 'L + 2a', `{L} + 2 × ${A}`, 1]
      ] : [
        [tr('t.liquid.4ad3e2', 'Liquid', '液量'), tr('t.worked-out-numerically.f78014', 'worked out numerically', '数値積分'), num('liq', 3), 3],
        [tr('t.full.10b28a', 'Full', '満杯に対して'), tr('t.liquid-capacity.027ec9', 'liquid ÷ capacity', '液量 ÷ 満杯の量'), num('pct', 0, true), 0],
        [tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量'), lying ? 'π r² L + 2 V₁' : 'π r² H + 2 V₁', num('cap', 3), 3],
        [tr('t.one-head.89b8c9', 'One head', '鏡板 1 つの容積'), 'V₁', num('head', 3), 3],
        [type === 'fd' ? tr('t.depth-of-a-head.b113c9', 'Depth of a head', '鏡板の深さ') : (lying ? tr('t.overall-length.deb6fb', 'Overall length', '全体の長さ') : tr('t.overall-height.2fa4cb', 'Overall height', '全体の高さ')), type === 'fd' ? tr('t.crown-d-knuckle-0-06-d.d2608a', 'crown D, knuckle 0.06 D', '皿の半径 D、ナックル 0.06 D') : (lying ? 'L + 2a' : 'H + 2a'), num(type === 'fd' ? 'depth' : 'all', 1), 1]
      ];
      if (type === 'fd') out.push([lying ? tr('t.overall-length.deb6fb', 'Overall length', '全体の長さ') : tr('t.overall-height.2fa4cb', 'Overall height', '全体の高さ'), lying ? 'L + 2a' : 'H + 2a', num('all', 1), 1]);
      GEO.push({ k, d: 4, head: type, base, name: GEO.find((x) => x.k === base).name, p, def, out, pic: (v) => tankHeadPic(lying, type, v) });
    }
  }
  // a row of a tank with heads worked out here: the sizes as numbers in the unit of the panel (or the
  // unit they have), then the volume; ≈ with 10 digits, in the volume unit chosen
  const headCache = Bridge.fresh.derivedCache('tankHead', { defs: true });
  async function headSizes(k, v, ctx) {
    const key = JSON.stringify([k, v, ctx.unit, ctx.base]);
    if (headCache.has(key)) return headCache.get(key);
    const s = {};
    for (const n of Object.keys(v)) {
      const e = ctx.base ? `(${geoValue(v[n], '', ctx.unit)}) / (1 ${QalcCore.vars.unitsKept(ctx.base)})` : geoValue(v[n], '', ''); // (BG22: a number without a unit)
      s[n] = numberOr(await askNumber(e), NaN, () => NaN);
    }
    // ((2.2.1, PG-4) a size with no value (the engine did not answer, or a text half typed) is not kept: asked again
    if (!Object.keys(s).every((n) => isFinite(s[n]))) return s;
    if (headCache.size > 40) headCache.clear(); // await-ok: the cache's own size kept down; its entries are keyed by the sizes and units
    headCache.set(key, s);
    return s;
  }
  async function headRow(k, what, v, ctx, dim, pct) {
    const s = await headSizes(k, v, ctx);
    if (!(s.r > 0) || !((s.L || s.H) > 0) || !(s.h >= 0) || (headTank(k).type === 'eld' && !(s.a > 0))) return null;
    const top = headTankTop(k, s);
    if (s.h > top * (1 + 1e-12)) return null;
    const g = headGeo(headTank(k).type, s.r, s.a), full = headTankV(k, s, top);
    const x = what === 'liq' ? headTankV(k, s, s.h) : what === 'cap' ? full : what === 'head' ? headVolume(g) : what === 'pct' ? headTankV(k, s, s.h) / full * 100 : what === 'depth' ? g.a : headTank(k).lying ? s.L + 2 * g.a : top;
    if (!isFinite(x)) return null;
    let val = x, unit = '';
    if (dim === 3 && ctx.base) {
      unit = ' ' + ctx.base + '³';
      if (ctx.vu) { const f = numberOr(await askNumber(`(1 ${QalcCore.vars.unitsKept(ctx.base)}^3) / (1 ${QalcCore.vars.unitsKept(ctx.vu)})`), NaN, () => NaN); if (f > 0) { val = x * f; unit = ' ' + (VOL_UNITS.find((u) => u[0] === ctx.vu) || [0, ctx.vu])[1]; } }
    } else if (dim === 1 && ctx.base) unit = ' ' + ctx.base;
    if (pct) unit = QC.PCT;
    // (the number worked out here: rounded from all its digits for the shared digits, its kind by its power)
    const t = String(+val.toPrecision(10)), text = '≈ ' + t + unit, kind = pct ? 'pct' : dim === 3 ? 'vol' : dim === 2 ? 'area' : 'len';
    return { result: text, shown: '≈ ' + rowDigits('shapes', val, kind) + unit, num: val, expr: t + (dim === 3 && ctx.base ? (ctx.vu ? ' ' + ctx.vu : ' ' + ctx.base + '^3') : dim === 1 && ctx.base ? ' ' + ctx.base : ''),
      vol: what === 'liq' && ctx.base ? `(${+x.toPrecision(12)} ${QalcCore.vars.unitsKept(ctx.base)}^3)` : '' };
  }
  // the picture of a tank with heads, filled to the level typed
  function tankHeadPic(lying, type, v) {
    const V = v || {}, r = V.r, ratio = type === 'hemi' ? 1 : type === 'ell' ? 0.5 : type === 'fd' ? 0.339 : Math.min(1.2, V.a / r) || 0.5;
    const id = 'qtkh-' + (lying ? 'h' : 'v') + type;
    if (lying) {
      const R = 34, d = +(R * ratio).toFixed(1), x0 = 40, x1 = 120, top = 21, bot = 89;
      let f = V.h / (2 * r); if (!(f >= 0 && f <= 1)) f = 0.5;
      const y = +(bot - (bot - top) * f).toFixed(1), mid = +((bot + y) / 2 + 4).toFixed(1);
      const path = `M${x0} ${top}H${x1}A${d} ${R} 0 0 1 ${x1} ${bot}H${x0}A${d} ${R} 0 0 1 ${x0} ${top}Z`;
      return `<defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs><path class="g" d="${path}"/><rect class="liq" x="0" y="${y}" width="160" height="${+(bot - y).toFixed(1)}" clip-path="url(#${id})"/>`
        + `<path class="e" d="M${x0} ${top}V${bot}M${x1} ${top}V${bot}"/><path class="d" d="M100 ${bot}V${y}"/><text x="104" y="${mid}">h</text><path class="d r" d="M${x0} 100H${x1}"/><text x="76" y="108">L</text>`;
    }
    const R = 26, d = +(R * ratio).toFixed(1), y0 = 22, y1 = 78, cx = 80;
    const total = V.H + 2 * r * ratio; let f = V.h / total; if (!(f >= 0 && f <= 1)) f = 0.4;
    const yl = +((y1 + d) - ((y1 + d) - (y0 - d)) * f).toFixed(1), mid = +((y1 + d + yl) / 2 + 4).toFixed(1);
    const path = `M${cx - R} ${y0}A${R} ${d} 0 0 1 ${cx + R} ${y0}V${y1}A${R} ${d} 0 0 1 ${cx - R} ${y1}Z`;
    return `<defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs><path class="g" d="${path}"/><rect class="liq" x="0" y="${yl}" width="160" height="${+(y1 + d - yl).toFixed(1)}" clip-path="url(#${id})"/>`
      + `<path class="e" d="M${cx - R} ${y0}H${cx + R}M${cx - R} ${y1}H${cx + R}"/><path class="d" d="M${cx + R + 10} ${y1 + d}V${yl}"/><text x="${cx + R + 14}" y="${mid}">h</text><path class="d r" d="M${cx - R - 12} ${y1}V${y0}"/><text x="${cx - R - 26}" y="54">H</text>`;
  }
  // ---- containers and more solids (1.11.0)
  // the picture of a tank with the liquid up to its height (kind h: a cylinder lying down, v: standing,
  // s: a sphere, c: a cone with its point down); v: the sizes typed (the level is shown halfway when
  // they are not plain numbers)
  function tankPic(kind, v) {
    const V = v || {};
    let f = kind === 'h' || kind === 's' ? V.h / (2 * V.r) : V.h / V.H;
    if (!(f >= 0 && f <= 1)) f = 0.5;
    const id = 'qtk-' + kind, y = +(95 - 80 * f).toFixed(1), mid = +((95 + y) / 2 + 4).toFixed(1);
    if (kind === 'h') {
      return `<defs><clipPath id="${id}"><circle cx="46" cy="55" r="40"/></clipPath></defs><path class="g" d="M46 15H140V95H46"/><rect class="liq" x="46" y="${y}" width="94" height="${95 - y}"/>`
        + `<circle class="g" cx="46" cy="55" r="40"/><rect class="liq" x="6" y="${y}" width="80" height="${+(95 - y).toFixed(1)}" clip-path="url(#${id})"/><path class="e" d="M46 ${y}H140"/>`
        + `<path class="d" d="M100 95V${y}"/><text x="104" y="${mid}">h</text><path class="d" d="M46 55H86"/><text x="60" y="50">r</text>`;
    }
    if (kind === 'v') {
      return `<path class="g" d="M50 18V92A30 7 0 0 0 110 92V18"/><rect class="liq" x="50" y="${y}" width="60" height="${+(92 - y).toFixed(1)}"/><ellipse class="liq" cx="80" cy="92" rx="30" ry="7"/>`
        + `<ellipse class="liq" cx="80" cy="${y}" rx="30" ry="7"/><ellipse class="g" cx="80" cy="18" rx="30" ry="7"/><path class="d" d="M118 92V${y}"/><text x="122" y="${mid}">h</text><path class="d r" d="M136 92V18"/><text x="140" y="58">H</text>`;
    }
    if (kind === 's') {
      return `<defs><clipPath id="${id}"><circle cx="80" cy="55" r="40"/></clipPath></defs><circle class="g" cx="80" cy="55" r="40"/><rect class="liq" x="40" y="${y}" width="80" height="${+(95 - y).toFixed(1)}" clip-path="url(#${id})"/>`
        + `<path class="d" d="M128 95V${y}"/><text x="132" y="${mid}">h</text><path class="d r" d="M80 55H120"/><text x="96" y="50">r</text>`;
    }
    const w = 40 * f;
    return `<path class="g" d="M40 15H120L80 95Z"/><path class="liq" d="M${80 - w} ${y}H${80 + w}L80 95Z"/><path class="d" d="M128 95V${y}"/><text x="132" y="${mid}">h</text><path class="d r" d="M80 15H120"/><text x="96" y="11">R</text><path class="d r" d="M140 95V15"/><text x="144" y="58">H</text>`;
  }
  // the nodes and weights of the Gauss–Legendre rule with n points on [−1, 1]
  const glCache = {}; // cache-ok: math (the nodes and weights of the rule, the same for every n)
  function gaussLegendre(n) {
    if (glCache[n]) return glCache[n];
    const x = [], w = [];
    for (let i = 1; i <= n; i++) {
      let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), dp = 0;
      for (let it = 0; it < 100; it++) {
        let p0 = 1, p1 = z;
        for (let k = 2; k <= n; k++) { const p2 = ((2 * k - 1) * z * p1 - (k - 1) * p0) / k; p0 = p1; p1 = p2; }
        dp = n * (z * p1 - p0) / (z * z - 1);
        const dz = p1 / dp;
        z -= dz;
        if (Math.abs(dz) < 1e-16) break;
      }
      x.push(z); w.push(2 / ((1 - z * z) * dp * dp));
    }
    return (glCache[n] = { x, w });
  }
  // ((2.3.0, NG-742) Carlson's integral R_G(x, y, z) (numbers ≥ 0, at most one of them 0) by his duplication theorem, about 15 digits whatever
  // the proportions are: the surface of an ellipsoid is 4π R_G(a²b², a²c², b²c²), the perimeter of an ellipse 8 R_G(a², b², 0). Until then
  // the surface was summed over 48 × 96 points, with only 3 digits left for a flat one (39.96, 418.7, 380.6 m: ≈ 1030000 m² for 1031547)
  function carlsonG(p, q, r) {
    const [X, Z, Y] = [p, q, r].sort((a, b) => b - a); // (the middle one as the third: no digits are lost in the last line)
    let x = X, y = Y, z = Z, sum = 0, f = 1;
    for (let n = 0; n < 200; n++) {
      const a = Math.sqrt(x), b = Math.sqrt(y), c = Math.sqrt(z), l = a * b + a * c + b * c;
      sum += f / (c * (z + l)); f /= 4;
      x = (x + l) / 4; y = (y + l) / 4; z = (z + l) / 4;
      if (Math.max(x, y, z) - Math.min(x, y, z) < 1e-3 * Math.min(x, y, z)) break; // (the series below leaves the 6th power of it)
    }
    const A = (x + y + z) / 3, d = 1 - x / A, e = 1 - y / A, g = -d - e, e2 = d * e - g * g, e3 = d * e * g;
    const F = (1 - e2 / 10 + e3 / 14 + e2 * e2 / 24 - 3 * e2 * e3 / 44) / Math.sqrt(A);
    const B = (x + y + 3 * z) / 5, h = 1 - x / B, k = 1 - y / B, m = -(h + k) / 3, hk = h * k, mm = m * m;
    const s2 = hk - 6 * mm, s3 = (3 * hk - 8 * mm) * m, s4 = 3 * (hk - mm) * mm, s5 = hk * mm * m;
    const D = 3 * sum + f * (1 - 3 * s2 / 14 + s3 / 6 + 9 * s2 * s2 / 88 - 3 * s4 / 22 - 9 * s2 * s3 / 52 + 3 * s5 / 26) / (B * Math.sqrt(B));
    return (Z * F + (X - Z) * (Z - Y) / 3 * D + Math.sqrt(X * Y / Z)) / 2;
  }
  // the surface area of an ellipsoid with half axes a, b, c (numbers): { v, digits } (the largest as 1, so that nothing overflows)
  function ellipsoidAreaNum(a, b, c) {
    const m = Math.max(a, b, c), p = (a / m) ** 2, q = (b / m) ** 2, r = (c / m) ** 2;
    return { v: 4 * Math.PI * carlsonG(p * q, p * r, q * r) * m * m, digits: 10 };
  }
  // a size of a shape as a number, in the unit of the panel (or in metres when the sizes have units of their own); NaN when it is none
  async function geoNumber(t, ctx) {
    const e = ctx.base ? `(${geoValue(t, '', ctx.unit)}) / (1 ${QalcCore.vars.unitsKept(ctx.base)})` : geoValue(t, '', ''); // (BG22: a number without a unit)
    return numberOr(await askNumber(e), NaN, () => NaN);
  }
  // the row "Surface area" of the ellipsoid: the sizes as numbers in the unit of the panel (or in
  // metres when they have units of their own), then the rule above: { result, shown } or null
  async function ellipsoidArea(v, ctx) {
    const nums = [];
    for (const n of ['a', 'b', 'c']) {
      const x = await geoNumber(v[n], ctx);
      if (!(x > 0)) return null;
      nums.push(x);
    }
    const r = ellipsoidAreaNum(nums[0], nums[1], nums[2]);
    if (!isFinite(r.v)) return null;
    const t = String(+r.v.toPrecision(Math.min(10, r.digits))), unit = ctx.base ? ' ' + ctx.base + '²' : '', text = '≈ ' + t + unit;
    return { result: text, shown: valueShown(text, 'shapes', 'area', true), num: r.v, expr: t + (ctx.base ? ' ' + ctx.base + '^2' : '') };
  }
  // ((2.3.0, NG-742) the perimeter of a thin ellipse. The sum of 360 points in the row "Perimeter" has more than 12 right digits while one
  // half axis is not over 12 times the other; at 100 : 1 its 6th digit was wrong (400.109389, 400.109833 is right) and nothing said so
  const ellipsePerimeterNum = (a, b) => { const m = Math.max(a, b); return 8 * carlsonG((a / m) ** 2, (b / m) ** 2, 0) * m; };
  async function thinEllipse(v, ctx) {
    const nums = [];
    for (const n of ['a', 'b']) nums.push(await geoNumber(v[n], ctx));
    const [a, b] = nums;
    if (!(a > 0 && b > 0) || Math.max(a, b) <= 12 * Math.min(a, b)) return null; // (null: the sum of the row)
    const r = ellipsePerimeterNum(a, b);
    if (!isFinite(r)) return null;
    const t = String(+r.toPrecision(14)), unit = ctx.base ? ' ' + ctx.base : '', text = '≈ ' + t + unit; // num-ok: approx
    return { result: text, shown: valueShown(text, 'shapes', 'len', true), num: r, expr: t + unit };
  }
  // ((2.4.0, fix/review-graph-240) an answer whose digits were lost in a difference of two large numbers comes with ± (the liquid 0.5 m high in a
  // tank of the radius 1E30 m was −1.4E26 ± 1.4E27): asked again with more digits, until there is none. (A ± typed stays: the first answer)
  Bridge.calcSure = async (/** @type {any} */ p) => {
    const r = await Bridge.send('calc', p), lost = (q) => q.ok && /±|interval\(/.test(String(q.result)); // reply-ok: whether it has a ±
    for (const precision of lost(r) ? [60, 150, 400] : []) { const q = await Bridge.send('calc', Object.assign({}, p, { opts: Object.assign({}, p.opts, { precision }) })); if (!lost(q)) return q.ok ? q : r; }
    return r;
  };
  // the volume of the liquid in a tank at height h (numbers in one unit), for the height from an amount
  const TANK_V = {
    // (the angle a of the segment from h/2r and, when it is small, a − sin a from its series: the difference of the two large parts lost the digits of a low level)
    htank: (s, h) => { const a = 4 * Math.asin(Math.sqrt(Math.max(0, Math.min(1, h / (2 * s.r))))), q = a * a; return s.L * s.r * s.r / 2 * (a < 0.1 ? a * q / 6 * (1 - q / 20 * (1 - q / 42 * (1 - q / 72))) : a - Math.sin(a)); },
    vtank: (s, h) => Math.PI * s.r * s.r * h,
    stank: (s, h) => Math.PI * h * h * (3 * s.r - h) / 3,
    ctank: (s, h) => Math.PI * s.R * s.R * h * h * h / (3 * s.H * s.H)
  };
  const tankTop = (k, s) => (headTank(k) ? headTankTop(k, s) : k === 'htank' || k === 'stank' ? 2 * s.r : s.H);
  // (1.12.0, D1) the tanks with heads
  for (const g of GEO) if (g.head) TANK_V[g.k] = (s, h) => headTankV(g.k, s, h);
  // the density of a material: [key, label, value with its unit] (typical values, said so)
  const DENSITIES = [
    ['water', tr('t.water-1-000-g-cm.2fdb0d', 'Water 1.000 g/cm³', '水 1.000 g/cm³'), '1.000 g/cm^3'],
    ['sea', tr('t.seawater-1-025-g-cm-typical.32037f', 'Seawater 1.025 g/cm³ (typical)', '海水 1.025 g/cm³（目安）'), '1.025 g/cm^3'],
    ['kerosene', tr('t.kerosene-about-0-80-g-cm.a83b41', 'Kerosene about 0.80 g/cm³ (typical)', '灯油 約 0.80 g/cm³（目安）'), '0.80 g/cm^3'],
    ['gasoline', tr('t.gasoline-about-0-75-g-cm.465a70', 'Gasoline about 0.75 g/cm³ (typical)', 'ガソリン 約 0.75 g/cm³（目安）'), '0.75 g/cm^3'],
    ['concrete', tr('t.concrete-about-2-3-t-m.4c19f8', 'Concrete about 2.3 t/m³ (typical)', 'コンクリート 約 2.3 t/m³（目安）'), '2.3 t/m^3'],
    ['wood', tr('t.wood-about-0-5-g-cm-typical.b3f7f0', 'Wood about 0.5 g/cm³ (typical; 0.3 to 0.9 by species and dryness)', '木 約 0.5 g/cm³（目安。種類と乾き具合で 0.3〜0.9）'), '0.5 g/cm^3'],
    ['iron', tr('t.iron-7-85-g-cm-typical.eccd7c', 'Iron 7.85 g/cm³ (typical)', '鉄 7.85 g/cm³（目安）'), '7.85 g/cm^3'],
    ['stainless', tr('t.stainless-steel-sus304-7-93.8eb034', 'Stainless steel (SUS304) 7.93 g/cm³ (typical)', 'ステンレス（SUS304）7.93 g/cm³（目安）'), '7.93 g/cm^3'],
    ['aluminium', tr('t.aluminium-2-70-g-cm-typical.46399a', 'Aluminum 2.70 g/cm³ (typical)', 'アルミニウム 2.70 g/cm³（目安）'), '2.70 g/cm^3'],
    ['copper', tr('t.copper-8-96-g-cm-typical.e4b428', 'Copper 8.96 g/cm³ (typical)', '銅 8.96 g/cm³（目安）'), '8.96 g/cm^3'],
    ['brass', tr('t.brass-8-5-g-cm-typical.9903c7', 'Brass 8.5 g/cm³ (typical)', '真ちゅう 8.5 g/cm³（目安）'), '8.5 g/cm^3'],
    ['pla', tr('t.pla-3d-printing-1-24-g-cm.1fd7ab', 'PLA (3D printing) 1.24 g/cm³ (typical)', 'PLA（3D プリンター）1.24 g/cm³（目安）'), '1.24 g/cm^3'],
    ['abs', tr('t.abs-1-05-g-cm-typical.4cccc4', 'ABS 1.05 g/cm³ (typical)', 'ABS 1.05 g/cm³（目安）'), '1.05 g/cm^3'],
    ['acrylic', tr('t.acrylic-1-19-g-cm-typical.d637e5', 'Acrylic 1.19 g/cm³ (typical)', 'アクリル 1.19 g/cm³（目安）'), '1.19 g/cm^3']
  ];
  // the units a volume or an area can be shown in
  const VOL_UNITS = [['L', 'L'], ['mL', 'mL'], ['m^3', 'm³'], ['cm^3', 'cm³'], ['gal', 'US gal'], ['ft^3', 'ft³']];
  const AREA_UNITS = [['m^2', 'm²'], ['cm^2', 'cm²'], ['mm^2', 'mm²'], ['ft^2', 'ft²'], ['in^2', 'in²']];
  const GEO_UNITS = ['', 'mm', 'cm', 'm', 'km', 'in', 'ft'];
  // a size as it goes into an expression: with the unit of the panel when it has none of its own
  // ((2.2.1, fix/random-walk-221, RW-16) whether it has one: QalcCore.box.unitWords, not every letter; 2e3 was 2000 of the unit e, the area 4.9 × 10⁴⁴ e²)
  function geoValue(v, kind, unit) {
    v = QalcCore.vars.unitsBeside(normalizeExpr(v)); // ((2.3.0, NG-364) with m := 2 a side of 3 m was 6, without a word)
    v += ')'.repeat(scanBox(v).open); // a "(" that was not closed
    unit = unit && QalcCore.vars.unitsKept(unit);
    // ((GE-1, 2.3.1) an expression in brackets of its own: with "m", 1 + 1/2 went as 1 + 1/2 m and 3 / 2 as 3 ÷ (2 m), so that the volume in L and the area in cm² were
    // none ("—"), the heads of a tank typed by its diameter (3 / 2) too, and the line kept in the history had another value than the one shown)
    const whole = /^[\d.]+$/.test(v) ? v : `(${v})`;
    if (!kind && unit && !QalcCore.box.unitWords(v).length) return `(${whole} ${unit})`;
    if (kind === 'a2' && unit && !QalcCore.box.unitWords(v).length) return `(${whole} ${unit}^2)`; // (an area, 1.11.0)
    return /^[\d.]+$/.test(v) ? v : `(${v})`;
  }
  // A size that is not a plain number (√2, 1/3, 2 cm, −2, abc): the engine works it out. It must
  // be a positive number, or (a length) a positive number with a unit of length. Returns what is
  // wrong, or ''. (Without this, a negative radius gave an area, and letters were read as units.)
  async function geoSizeProblem(t, kind) {
    const sc = scanBox(t);
    if (sc.extra || sc.comma || sc.bracket) return commaMode ? tr('t.a-size-is-one-number-or.50e5f0', 'A size is one number or expression (the decimal sign is ",")', '大きさは 1 つの数か式で入れてください（小数点は「,」）') : tr('t.a-size-is-one-number-or.9610c9', 'A size is one number or expression (the decimal point is ".")', '大きさは 1 つの数か式で入れてください（小数点は「.」）');
    if (/^[\d.]+$/.test(t)) return '';
    const txt = t + ')'.repeat(sc.open);
    const val = async (e) => {
      const k = await askEngine(e, engineOpts.value({ approx: 'approx', precision: 12, grouping: false, base: 10 }), 1500);
      if (k.kind === 'absent') return { n: NaN, unit: '', gone: Bridge.noAnswer(k.why) }; // ((NG-303) the size may be right)
      const m = k.kind === 'value' ? /^([−-]?(?:\d+\.?\d*|\.\d+)(?:E[−+-]?\d+)?)\s*(.*)$/.exec(k.last.replace(/[\u202f\u2009]/g, '')) : null;
      return m ? { n: Number(m[1].replace(/−/g, '-')), unit: m[2].trim(), gone: '' } : null;
    };
    const check = tr('t.check-the-sizes-a-size-is-a.dd12e6', 'Check the sizes: a size is a positive number, such as 2, 1/3 or √2', '大きさを確認してください（2、1/3、√2 のような正の数で入れます）');
    const a = QalcCore.box.unread(t) ? null : await val(txt); // ((2.2.1, RW-10) "5 +" was 5, with no word)
    if (a && a.gone) return a.gone;
    if (!a || !isFinite(a.n)) return check;
    if (!(a.n > 0)) return tr('t.the-sizes-must-be-positive.8772b4', 'The sizes must be positive numbers', '大きさは正の数にしてください');
    if (!a.unit) return '';
    if (kind === 'a2') { const b = await val(`(${txt}) to m^2`); return b && b.gone ? b.gone : b && b.unit === 'm²' && b.n > 0 ? '' : tr('t.an-area-with-a-unit-needs-a.037dff', 'An area with a unit needs a unit of area, such as cm² or m²', '面積に単位を付けるときは、cm²・m² のような面積の単位にしてください'); }
    if (kind) return check;
    // with a unit: it must be a length (2 cm, 1 in), not a mass or letters read as units
    const b = await val(`(${txt}) to m`);
    return b && b.gone ? b.gone : b && b.unit === 'm' && b.n > 0 ? '' : tr('t.a-size-with-a-unit-needs-a.ca47e3', 'A size with a unit needs a unit of length, such as cm, m or in', '単位を付けるときは、cm・m・in のような長さの単位にしてください');
  }
  // the sizes that are plain numbers (radii, also where a diameter is typed): of the limits below and of the pictures of the tanks. ((fix/screens-words-260, 11) a picture read what was
  // typed by itself, a diameter as the radius: a full tank was drawn half full beside "100 %")
  function geoPlain(sh, v, dia) {
    /** @type {Record<string, number>} */
    const num = {};
    for (const [n, , , , dl] of sh.p) {
      const m = /^([\d.]+)(?:\/([\d.]+))?$/.exec(v[n]);
      if (m) num[n] = Number(m[1]) / (m[2] ? Number(m[2]) : 1) / (dia && dl ? 2 : 1);
    }
    return num;
  }
  // what is wrong with the sizes that are plain numbers (the others: geoSizeProblem), or ''
  function geoProblem(sh, v, dia) {
    const num = geoPlain(sh, v, dia);
    for (const [n] of sh.p) {
      if (n in num && !(num[n] > 0)) return tr('t.the-sizes-must-be-positive.8772b4', 'The sizes must be positive numbers', '大きさは正の数にしてください');
    }
    return geoLimits(sh, num, 0);
  }
  // what is wrong with the sizes as numbers in one unit (radii, not diameters), or ''; one that is not known (NaN, left out) is not judged.
  // ((2.2.1, GR-20) also for the sizes with their own units and the expressions, once the engine has worked them out: until then only plain
  // numbers were looked at: 4 m in a tank 3 m high was 133.3 % full. tol: how far such a value may be off, so that h = 2 × √2 in r = √2 is full)
  function geoLimits(sh, num, tol) {
    const up = 1 + tol;
    for (const [n, , kind] of sh.p) {
      if (!isFinite(num[n])) continue;
      if (!(num[n] > 0)) return tr('t.the-sizes-must-be-positive.8772b4', 'The sizes must be positive numbers', '大きさは正の数にしてください'); // ((2.3.1, T-04) first: −5 was "higher than the tank")
      if (kind === 'n' && (num[n] < 3 - tol || Math.abs(num[n] - Math.round(num[n])) > tol * num[n])) return tr('t.the-number-of-sides-is-a.2a3de3', 'The number of sides is a whole number from 3', '辺の数は 3 以上の整数にしてください');
      if (kind === 'deg' && num[n] > 360 * up) return tr('t.the-angle-is-from-0-to-360.60a8a6', 'The angle is from 0 to 360 degrees', '中心角は 0〜360 度にしてください');
    }
    const { a, b, c } = num;
    if (sh.k === 'tri3' && [a, b, c].every(isFinite) && (a + b <= c * up || b + c <= a * up || c + a <= b * up)) return tr('t.these-three-sides-do-not.be161d', 'These three sides do not make a triangle (each side must be shorter than the other two together)', 'この 3 辺では三角形になりません（どの辺も、ほかの 2 辺の和より短くします）');
    if (sh.k === 'torus' && isFinite(num.R) && isFinite(num.r) && num.r > num.R * up) return tr('t.the-tube-must-not-be-wider.2c20d3', 'The tube must not be wider than the ring (r ≤ R)', '管の半径は輪の半径以下にしてください（r ≤ R）');
    // (1.11.0)
    if (sh.k === 'cap' && num.h > 2 * num.r * up) return tr('t.the-height-of-the-cap-is-at.8f7a11', 'The height of the cap is at most the diameter of the sphere (h ≤ 2r)', '球欠の高さは球の直径以下にしてください（h ≤ 2r）');
    if (sh.k === 'pipe' && num.r * up >= num.R) return tr('t.the-inner-size-must-be.98cf23', 'The inner size must be smaller than the outer one', '内側の大きさは外側より小さくしてください');
    if ((sh.k === 'htank' || sh.k === 'stank') && num.h > 2 * num.r * up) return tr('t.the-liquid-cannot-be-higher.570615', 'The liquid cannot be higher than the tank (h ≤ 2r)', '液面はタンクの高さ以下にしてください（h ≤ 2r）');
    if ((sh.k === 'vtank' || sh.k === 'ctank') && num.h > num.H * up) return tr('t.the-liquid-cannot-be-higher.46e485', 'The liquid cannot be higher than the tank (h ≤ H)', '液面はタンクの高さ以下にしてください（h ≤ H）');
    // (1.12.0, D1) tanks with heads
    if (sh.head && sh.base === 'htank' && num.h > 2 * num.r * up) return tr('t.the-liquid-cannot-be-higher.570615', 'The liquid cannot be higher than the tank (h ≤ 2r)', '液面はタンクの高さ以下にしてください（h ≤ 2r）');
    if (sh.head && sh.base === 'vtank' && isFinite(num.h) && isFinite(num.H) && isFinite(num.r)) {
      const a = sh.head === 'eld' ? num.a : headGeo(sh.head, num.r).a;
      if (isFinite(a) && num.h > num.H + 2 * a * (1 + 1e-12)) return tr('t.the-liquid-cannot-be-higher.6b46e9', 'The liquid cannot be higher than the tank (h ≤ H + 2a, with the heads)', '液面はタンクの高さ以下にしてください（h ≤ H + 2a、鏡板を含む）');
    }
    return '';
  }
  // the shapes shown first in each kind (1.12.0); the others are behind "More shapes"
  const GEO_COMMON = { 2: ['circle', 'rect', 'tri', 'trap', 'ellipse', 'sector'], 3: ['sphere', 'cyl', 'cone', 'box', 'pyr', 'hemi'] };
  // kind (from "Tools", 1.12.0): 2 flat shapes, 3 solids, 4 tanks; without it the last one used
  function openShapes(kind) {
    const p = panel('shapes', tr('t.shapes-area-length-volume.572616', 'Shapes: area, length, volume', '図形：面積・長さ・体積'), (p) => {
      const saved = store.kept('qalc.shapes', {}) || {};
      // (1.11.0: dia, sizes of round shapes typed as diameters; vu and au, the units of the volumes and
      // areas shown; dens, the material for the weight (dv: its density when typed); amt, an amount
      // of liquid whose height is found)
      const savedShape = GEO.find((s) => s.k === saved.k);
      const G = { k: savedShape ? (savedShape.head && PRO_GATES.tank_heads === 'pro' && !hasPro() ? savedShape.base : saved.k) : 'circle', unit: GEO_UNITS.indexOf(saved.unit) >= 0 ? saved.unit : '', vals: saved.v || {}, gen: QalcCore.async.latest('shapes'), last: {},
        dia: !!saved.dia, vu: VOL_UNITS.some((u) => u[0] === saved.vu) ? saved.vu : '', au: AREA_UNITS.some((u) => u[0] === saved.au) ? saved.au : '',
        dens: saved.dens === 'own' || DENSITIES.some((d) => d[0] === saved.dens) ? saved.dens : '', dv: saved.dv || '', amt: saved.amt || {}, more: {} };
      const cur = () => GEO.find((s) => s.k === G.k);
      const save = () => store.persist('qalc.shapes', { k: G.k, unit: G.unit, v: G.vals, dia: G.dia, vu: G.vu, au: G.au, dens: G.dens, dv: G.dv, amt: G.amt, q: G.q, step: G.qs });
      const b2 = el('button', { text: tr('t.flat-shapes.1dc81f', 'Flat shapes', '平面の図形') }), b3 = el('button', { text: tr('t.solids.5cbc19', 'Solids', '立体の図形') }), b4 = el('button', { text: tr('t.tanks.ffdb1d', 'Tanks', '容器の液量') });
      // radius or diameter for round shapes (on site a diameter is what is measured)
      const bRad = tapButton({ text: tr('t.radius.e5aaea', 'Radius', '半径') }, () => { if (G.dia) { typed(); G.dia = false; choose(G.k); } });
      const bDia = tapButton({ text: tr('t.diameter.8314fd', 'Diameter', '直径') }, () => { if (!G.dia) { typed(); G.dia = true; choose(G.k); } });
      const rdSeg = el('div', { class: 'seg mini geo-rd', role: 'group', 'aria-label': tr('t.round-sizes-are-typed-as.2453f5', 'Round sizes are typed as', '丸い形の大きさの入れ方') }, bRad, bDia);
      // the units of the volumes and areas shown (when the lengths have a unit), the material and the
      // weight, and the height from an amount of liquid (tanks)
      const vUnit = el('select', { 'aria-label': tr('t.unit-of-the-volumes.671b6a', 'Unit of the volumes', '体積の単位') }), aUnit = el('select', { 'aria-label': tr('t.unit-of-the-areas.6a4259', 'Unit of the areas', '面積の単位') });
      vUnit.append(el('option', { value: '', text: tr('t.volume-auto.1a6582', 'Volume: auto', '体積：自動') }));
      for (const [u, s] of VOL_UNITS) vUnit.append(el('option', { value: u, text: s }));
      aUnit.append(el('option', { value: '', text: tr('t.area-auto.adf91e', 'Area: auto', '面積：自動') }));
      for (const [u, s] of AREA_UNITS) aUnit.append(el('option', { value: u, text: s }));
      vUnit.value = G.vu; aUnit.value = G.au;
      // (1.12.0, D7: the digits of the results were beside the units; feature/screen-digits: ⋯ of the tool)
      const outUnits = el('div', { class: 'geo-units' }, vUnit, aUnit);
      const dens = el('select', { 'aria-label': tr('t.material-density.9890dd', 'Material (density)', '材料（密度）') });
      dens.append(el('option', { value: '', text: tr('t.weight-choose-a-material.78b1cd', 'Weight: choose a material', '重さ：材料を選ぶ') }));
      for (const [k, s] of DENSITIES) dens.append(el('option', { value: k, text: decSign(s) })); // (BG13: 1.000 g/cm³ with a decimal comma)
      dens.append(el('option', { value: 'own', text: tr('t.another-density.99ee86', 'Another density…', 'ほかの密度…') }));
      dens.value = G.dens; QC.ui.wholeChoice(dens); // (UL-02)
      const densIn = el('input', { 'data-bk': 'cunit', 'data-bk-more': 'g/cm³ kg/m³', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', placeholder: decSign(tr('t.e-g-0-9-g-cm.3c06a5', 'e.g. 0.9 g/cm³', '例：0.9 g/cm³')), value: G.dv, 'aria-label': tr('t.density.f9160c', 'Density', '密度') });
      // (1.16.0, fix/geo-weight: the owner looked for the weight) the weight is the last row of the results, as the others
      // are (its formula, its value; a tap gives the sheet of a result), with the material and a density typed just
      // under it; without a unit or a material its value says what to do, and a tap does it (the units in a sheet, or
      // the material chosen)
      const wVal = el('span', { class: 'geo-val' });
      const wName = el('span', { class: 'geo-name' }), wRow = { state: '', expr: '', shown: '', copy: '' };
      wRow.node = tapButton({ class: 'geo-row geo-wrow' }, () => weightTap());
      wRow.node.append(wName, wVal);
      const weightRow = el('div', { class: 'geo-weight' }, dens, densIn);
      const amtIn = el('input', { 'data-bk': 'cunit', 'data-bk-more': 'L mL m³ cm³ %', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', placeholder: tr('t.e-g-1000-l.094626', 'e.g. 1000 L', '例：1000 L'), 'aria-label': tr('t.amount-of-liquid.3272ab', 'Amount of liquid', '液量') });
      const amtVal = el('span', { class: 'geo-val' });
      const amtRow = el('label', { class: 'geo-amt' }, el('span', { class: 'geo-lbl', text: tr('t.height-for-the-amount.eee4c8', 'Height for the amount', '液量から高さ') }), amtIn, amtVal);
      const chips = el('div', { class: 'geo-chips', role: 'group', 'aria-label': tr('t.shape.ea5c1a', 'Shape', '図形') });
      const pic = el('div', { class: 'geo-pic' }), sizes = el('div', { class: 'geo-sizes' });
      // 1.12.0 (D6): "⟳ 3D" beside the picture of a solid or a tank: the shape in the 3D graph with these sizes,
      // growing (a solid turned from 0° to 360°, the liquid rising), with its values large above it (QCalc Pro;
      // without it, the row "Turn it in 3D (QCalc Pro)" above the results)
      const view3d = el('button', { class: 'rev3d geo-3d', type: 'button', 'aria-label': tr('t.view-in-3d.53967f', 'View in 3D', '3D で見る') },
        el('span', { class: 'rev3d-i', 'aria-hidden': 'true', text: '⟳' }), el('small', { 'aria-hidden': 'true', text: '3D' }));
      const picBox = el('div', { class: 'geo-pic-box' }, pic, view3d);
      const proRow3d = tapButton({ class: 'rev-pro-row', hidden: true, 'aria-label': tr('t.turn-it-in-3d-qcalc-pro.f215b1', 'Turn it in 3D (QCalc Pro)', '3D で回して見る（QCalc Pro）') }, () => proPrompt(tr('t.turning-the-solid-in-3d-is-a.af3c16', 'Turning the solid in 3D is a QCalc Pro feature', '3D で回して見るのは QCalc Pro の機能です'), '3d'));
      proRow3d.append(el('span', { class: 'rev-pro-i', 'aria-hidden': 'true', text: '🧊' }), el('span', { class: 'rev-pro-t', text: tr('t.turn-it-in-3d-qcalc-pro.f215b1', 'Turn it in 3D (QCalc Pro)', '3D で回して見る（QCalc Pro）') }), el('span', { class: 'rev-pro-go', 'aria-hidden': 'true', text: '›' }));
      // the note under the results (A7): tanks (the shape is the ideal one), and the weight (a typical density)
      const cautionTank = cautionLine(tr('t.assumes-the-ideal-shape-of.181fb1', 'Assumes the ideal shape of the picture (no tilt, dents or fittings).', '前提：図のとおりの理想的な形（傾き・へこみ・付属物は含みません）。'));
      // (1.12.0, D1; QCalc Pro) the heads of a lying or a standing cylinder, and the quick-reference
      // table of every tank (the volume for each height, or the height for each volume)
      const cautionHead = cautionLine(tr('t.inside-sizes-the-thickness.3a4a82', 'Inside sizes (the thickness of the plates is not counted). Dished heads: ASME F&D, crown radius = diameter, knuckle radius = 6% of the diameter.', '内側の寸法です（板の厚さは含みません）。皿形は ASME F&D（皿の半径 = 直径、ナックルの半径 = 直径の 6%）。'));
      const headSeg = el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.heads.33e36a', 'Heads', '鏡板') });
      const headMoreRow = el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.other-heads.4bb704', 'Other heads', 'ほかの鏡板') });
      const headMore = el('details', { class: 'sec-more head-more' }, el('summary', { text: tr('t.other-heads.d1c427', 'Other heads ▾', 'ほかの鏡板 ▾') }), headMoreRow);
      const headRow = el('div', { class: 'head-row' }, el('div', { class: 'geo-size tool-choice' }, el('span', { class: 'geo-lbl', text: tr('t.heads.33e36a', 'Heads', '鏡板') }), headSeg), headMore);
      const setHead = (type) => {
        const sh = cur(), base = sh.base || sh.k, k = type === 'flat' ? base : base + '_' + type;
        if (k === sh.k) return;
        if (type !== 'flat' && !proGate('tank_heads')) return;
        typed();
        // the sizes they have in common stay (radius, length, level)
        const to = GEO.find((x) => x.k === k), old = G.vals[sh.k] || [], prev = G.vals[k] || to.def.map(() => '');
        G.vals[k] = to.p.map(([n], i) => { const j = sh.p.findIndex((q) => q[0] === n); return j >= 0 && old[j] !== undefined ? old[j] : prev[i]; });
        G.amt[k] = G.amt[k] || G.amt[sh.k] || '';
        choose(k);
      };
      const showHeads = (sh) => {
        const base = sh.base || sh.k;
        headRow.hidden = !(base === 'htank' || base === 'vtank');
        if (headRow.hidden) return;
        const now = sh.head || 'flat', lock = PRO_GATES.tank_heads === 'pro' && !hasPro();
        headSeg.textContent = ''; headMoreRow.textContent = '';
        const add = (box, [t, label]) => box.append(tapButton({ class: now === t ? 'on' : '', 'aria-pressed': String(now === t), text: label + (t !== 'flat' && lock ? '  ⭐' : '') }, () => setHead(t)));
        HEAD_TYPES().forEach((x) => add(headSeg, x));
        HEAD_MORE().forEach((x) => add(headMoreRow, x));
        if (HEAD_MORE().some(([t]) => t === now)) headMore.open = true;
      };
      const quickBox = el('div', { class: 'quick-box' });
      G.qs = saved.step !== undefined ? saved.step : saved.qs || ''; // (qs: until 2.3.1 kept as typed, without its number format: 1.250 was 1250 on a phone with the decimal comma)
      const qStep = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: G.qs, placeholder: tr('t.auto.0d612c', 'auto', '自動'), 'aria-label': tr('t.step-of-the-table.b8f486', 'Step of the table', '早見表の刻み') });
      const qUnit = el('span', { class: 'geo-unit' });
      const qByH = tapButton({ text: tr('t.height-amount.84aa06', 'Height → amount', '高さ → 液量') }, () => setQ('h')), qByV = tapButton({ text: tr('t.amount-height.526583', 'Amount → height', '液量 → 高さ') }, () => setQ('v'));
      const quick = el('details', { class: 'sec-more quick-tank' }, el('summary', { text: tr('t.quick-reference-table.1ea613', 'Quick-reference table ▾', '早見表 ▾') + (PRO_GATES.tank_heads === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }),
        el('div', { class: 'geo-size tool-choice' }, el('span', { class: 'geo-lbl', text: tr('t.table.0424f6', 'Table', '表') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.table.0424f6', 'Table', '表') }, qByH, qByV)),
        el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.step.dc416e', 'Step', '刻み') }), qStep, qUnit), quickBox);
      G.q = saved.q === 'v' ? 'v' : 'h';
      const setQ = (m, init) => { G.q = m; for (const [b, x] of [[qByH, 'h'], [qByV, 'v']]) { b.classList.toggle('on', m === x); b.setAttribute('aria-pressed', String(m === x)); } if (init) return; qStep.value = ''; G.qs = ''; save(); run(); };
      setQ(G.q, true);
      quick.addEventListener('toggle', () => { if (quick.open && !proGate('tank_heads')) { quick.open = false; return; } if (quick.open) run(); });
      qStep.addEventListener('input', () => { G.qs = qStep.value; save(); run(); });
      const quickTable = async (sh, v, base, seq) => {
        const s = {};
        for (const [n, , kind, , dl] of sh.p) {
          if (n === 'h') continue;
          const e = geoValue(v[n], kind, G.unit || baseOf(sh, v).target), x = numberOr(await askNumber(base ? `(${e}) / (1 ${QalcCore.vars.unitsKept(base)})` : e), NaN, () => NaN);
          if (!G.gen.current(seq)) return;
          s[n] = x / (G.dia && dl ? 2 : 1);
        }
        quickBox.textContent = '';
        if (!Object.values(s).every((x) => x > 0)) return;
        const top = tankTop(sh.k, s), full = TANK_V[sh.k](s, top);
        let f = 1, vName = base ? base + '³' : '';
        if (base && G.vu) { const x = numberOr(await askNumber(`(1 ${QalcCore.vars.unitsKept(base)}^3) / (1 ${QalcCore.vars.unitsKept(G.vu)})`), NaN, () => NaN); if (!G.gen.current(seq)) return; if (x > 0) { f = x; vName = (VOL_UNITS.find((u) => u[0] === G.vu) || [0, G.vu])[1]; } }
        // (the steps as typed or chosen; the heights, the amounts and the % with the shared digits of their kind)
        const n6 = (x) => statNum(x, 6), pct = (x) => fmtDigits('shapes', x / full * 100, null, 'pct'), nh = (x) => fmtDigits('shapes', x, null, 'len'), nv = (x) => fmtDigits('shapes', x, null, 'vol');
        const nice = (span) => { const raw = span / 10, p = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 2.5, 5]) if (m * p >= raw * 0.999) return m * p; return 10 * p; };
        const heightOf = (want) => { let lo = 0, hi = top; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (TANK_V[sh.k](s, m) < want) lo = m; else hi = m; } return (lo + hi) / 2; };
        const span = G.q === 'h' ? top : full * f;
        let step = boxAmount(G.qs, QalcCore.numbers.POLICY.money), note = '';
        if (!(step > 0)) step = nice(span);
        if (span / step > 200) { step = nice(span / 20); note = trf('t.up-to-200-rows-the-step-is.64a2a1', 'Up to 200 rows: the step is {0}', '200 行までにするため、刻みを {0} にしました', n6(step)); }
        // (D7: the heights, the amounts and the % with the digits set; raw: all their digits, for CSV)
        const rows = [], raw = [];
        for (let i = 0; i * step < span * (1 - 1e-9); i++) {
          const q = i * step;
          if (G.q === 'h') { const vol = TANK_V[sh.k](s, q); rows.push([n6(q), nv(vol * f), pct(vol)]); raw.push([q, vol * f, vol / full * 100]); } else { const hq = heightOf(q / f); rows.push([n6(q), nh(hq), pct(q / f)]); raw.push([q, hq, q / f / full * 100]); }
        }
        // the last row: the full tank
        rows.push(G.q === 'h' ? [n6(top), nv(full * f), pct(full)] : [n6(full * f), nh(top), pct(full)]);
        raw.push(G.q === 'h' ? [top, full * f, 100] : [full * f, top, 100]);
        qUnit.textContent = G.q === 'h' ? base : vName;
        const hName = tr('t.height-h.d23147', 'Height h', '液面の高さ h') + (base ? ' (' + base + ')' : ''), vCol = tr('t.liquid.4ad3e2', 'Liquid', '液量') + (vName ? ' (' + vName + ')' : '');
        showTable(quickBox, { title: G.q === 'h' ? tr('t.the-amount-for-each-height.989761', 'The amount for each height', '高さごとの液量') : tr('t.the-height-for-each-amount.85a3b6', 'The height for each amount', '液量ごとの高さ'), head: G.q === 'h' ? [hName, vCol, '%'] : [vCol, hName, '%'], rows, raw, name: 'tank' });
        if (note) quickBox.append(el('div', { class: 'form-hint', text: note }));
      };
      const cautionWeight = cautionLine(tr('t.the-densities-of-the-list.e6ad59', 'The densities of the list are typical values.', '前提：一覧の密度は代表的な値です。'));
      const outs = el('div', { class: 'geo-out', 'aria-live': 'polite' });
      const unit = el('select', { 'aria-label': tr('t.unit-of-the-lengths.5cf9f2', 'Unit of the lengths', '長さの単位') });
      for (const u of GEO_UNITS) unit.append(el('option', { value: u, text: u || tr('t.no-unit.2d85d8', 'no unit', '単位なし') }));
      unit.value = G.unit;
      const graph = tapButton({ class: 'btn geo-graph', text: tr('t.show-in-a-graph.9bddf6', '📈 Show in a graph', '📈 グラフで見る') }, () => {
        const sh = cur(), v = values();
        if (sh.p.some(([n]) => !v[n] || QalcCore.box.unitWords(v[n]).length)) { toast(tr('t.the-graph-is-drawn-from.7cac9e', 'The graph is drawn from sizes that are numbers without units', 'グラフは、単位のない数の大きさで描きます'), 2600); return; }
        if (sh.k === 'sphere') showSphere(v.r); else drawShape2d(sh.k, v);
      });
      let inputs = {}, rows = [];
      // 1.12.0 (F, task 3): a size not typed yet is its example, shown in gray in the field (the placeholder),
      // and the results use it: nothing to delete before typing, and still a result at once
      const values = () => { const v = {}; for (const [n, , kind] of cur().p) { const t = normalizeExpr.typed(inputs[n].value || inputs[n].placeholder); v[n] = kind === 'deg' && /°/.test(t) ? '((' + t + ') / (1°))' : t; } return v; }; // (L77: 35°41′22″ in a box of degrees: how many of them)
      // the height of the liquid for the amount typed (tanks): the sizes as numbers in one unit, the
      // amount in that unit cubed, and the height found by halving the range (the amount grows with the height)
      const tankHeight = async (sh, v, base, seq) => {
        const a = normalizeExpr.typed(amtIn.value);
        amtVal.textContent = '';
        if (!a) return;
        const s = {};
        for (const [n, , kind, , dl] of sh.p) {
          if (n === 'h') continue;
          const e = geoValue(v[n], kind, G.unit || baseOf(sh, v).target), x = numberOr(await askNumber(base ? `(${e}) / (1 ${QalcCore.vars.unitsKept(base)})` : e), NaN, Bridge.noAnswer);
          if (!G.gen.current(seq)) return;
          if (typeof x === 'string') { amtVal.textContent = x; return; } // (NG-303)
          s[n] = x / (G.dia && dl ? 2 : 1);
        }
        const withUnit = QalcCore.box.unitWords(a).length > 0, ve = withUnit && base ? `(${a}) / (1 ${QalcCore.vars.unitsKept(base)}^3)` : !withUnit && base && G.vu ? `(${a} ${QalcCore.vars.unitsKept(G.vu)}) / (1 ${QalcCore.vars.unitsKept(base)}^3)` : a;
        const want = numberOr(await askNumber(ve), NaN, Bridge.noAnswer);
        if (!G.gen.current(seq)) return;
        if (typeof want === 'string') { amtVal.textContent = want; return; } // (NG-303)
        const top = tankTop(sh.k, s), full = TANK_V[sh.k](s, top);
        if (!(want >= 0) || !Object.values(s).every((x) => x > 0)) { amtVal.textContent = tr('t.enter-an-amount-such-as-1000.4aa8ce', 'Enter an amount, such as 1000 L', '1000 L のように液量を入れてください'); return; }
        if (want > full * (1 + 1e-12)) { amtVal.textContent = tr('t.more-than-the-tank-holds.12afae', 'More than the tank holds', 'タンクに入る量より多いです'); return; }
        let lo = 0, hi = top;
        for (let i = 0; i < 200 && hi - lo > top * 1e-15; i++) { const m = (lo + hi) / 2; if (TANK_V[sh.k](s, m) < want) lo = m; else hi = m; }
        const h = (lo + hi) / 2;
        amtVal.textContent = 'h ≈ ' + fmtDigits('shapes', h, null, 'len') + (base ? ' ' + base : '') + tr('t.x.d21048', ' (', '（') + fmtDigits('shapes', want / full * 100, null, 'pct', true) + QC.PCT + tr('t.full.0c4d94', ' full)', '）');
      };
      // the weight of the first volume of the list (the liquid of a tank) with the density chosen
      const wTitle = () => (cur().d === 4 ? tr('t.weight-of-the-liquid.dc1d84', 'Weight of the liquid', '液の重さ') : tr('t.weight.69c0b8', 'Weight', '重さ'));
      const showWeight = (state, text, extra) => {
        wRow.state = state; wVal.classList.toggle('geo-todo', state !== 'ok' && state !== 'busy' && state !== '');
        wVal.textContent = text;
        if (wVal.classList.contains('geo-todo')) wVal.append(el('span', { class: 'geo-todo-go', 'aria-hidden': 'true', text: ' ›' }));
        if (extra) wVal.append(el('small', { class: 'geo-wt', text: extra }));
        // (said whole by a screen reader: the name, the value, and what a tap does when it shows no value)
        wRow.node.setAttribute('aria-label', wTitle() + ': ' + text + (extra || '') + (state === 'unit' ? tr('t.tap-to-choose-a-unit.a2aa35', ' — tap to choose a unit', '。押すと単位を選べます') : state === 'mat' ? tr('t.tap-to-choose-a-material.ac36dd', ' — tap to choose a material', '。押すと材料を選べます') : state === 'own' || state === 'dens' ? tr('t.tap-to-type-the-density.2377f0', ' — tap to type the density', '。押すと密度を入れられます') : ''));
      };
      const weight = async (rows, seq) => {
        wRow.expr = ''; wRow.shown = ''; wRow.copy = '';
        const d = G.dens === 'own' ? normalizeExpr.typed(densIn.value) : (DENSITIES.find((x) => x[0] === G.dens) || [])[2];
        const row = rows.find((r) => r.def[3] === 3 && r.vol);
        if (!G.dens) { showWeight('mat', tr('t.choose-a-material-just-below.983c3e', 'Choose a material just below', 'すぐ下で材料を選ぶと表示されます')); return; }
        if (!d) { showWeight('own', tr('t.type-the-density-just-below.8db8c3', 'Type the density just below', 'すぐ下の欄に密度を入れると表示されます')); return; }
        if (!row) { showWeight('unit', tr('t.shown-when-the-lengths-have.b98490', 'Shown when the lengths have a unit', '単位を付けると表示されます')); return; }
        showWeight('busy', '…');
        const expr = `(${row.vol}) × (${d}) to kg`;
        const r = await Bridge.calcSure({ expr, opts: engineOpts.tool({ approx: 'approx', precision: digitsPrecision('shapes', null, null, 'mass') }), timeout: 4000 });
        if (!G.gen.current(seq)) return;
        const k = kindOf(r);
        if (k.kind === 'absent') { showWeight('dens', Bridge.noAnswer(k.why)); return; } // ((NG-303) the density may be right)
        if (k.kind !== 'value' || !k.last.endsWith(' kg')) { showWeight('dens', decSign(tr('t.check-the-density-for.ad4eb2', 'Check the density (for example 0.9 g/cm³)', '密度を確かめてください（例：0.9 g/cm³）'))); return; }
        const kg = Number(numberPart(k.last.slice(0, -3)));
        // (D7: the weight with the digits set for weights; feature/screen-digits: the engine's answer rounded as a string)
        const wtxt = resultText(roundedResult('shapes', r, 'mass'));
        const tons = kg >= 1000 ? ' = ' + fmtDigits('shapes', kg / 1000, null, 'mass') + ' t' : '';
        const typical = G.dens !== 'own' && G.dens !== 'water' ? tr('t.typical.ef0c1b', ' (typical)', '（目安）') : '';
        wRow.expr = expr; wRow.shown = wtxt + tons + typical; wRow.copy = wtxt.replace(/^[=≈]\s*/, '');
        showWeight('ok', wtxt + tons, typical);
      };
      // a tap on the weight row: its sheet (into the input field, kept in the history, copied), or what it needs
      const weightTap = async () => { // await-ok(1): the unit the user chose in the sheet
        if (wRow.state === 'ok' && wRow.expr) { resultSheet({ title: wTitle(), expr: wRow.expr, shown: wRow.shown, copy: wRow.copy, value: { ask: wRow.expr, near: true } }); return; } // ((2.2.1, SH-2) not the text: #n of "90.4779 kg (typical)" read "typical" as units, and × 2 was 0.766 ng²·m⁴)
        if (wRow.state === 'mat') { dens.scrollIntoView({ block: 'center' }); dens.focus(); try { dens.showPicker(); } catch (e) { } return; }
        if (wRow.state === 'own' || wRow.state === 'dens') { densIn.hidden = false; densIn.scrollIntoView({ block: 'center' }); densIn.focus(); return; }
        if (wRow.state === 'unit') {
          // the units of the lengths in a sheet (one tap; the sizes keep their numbers in the unit chosen)
          const k = await sheet(tr('t.the-unit-of-the-lengths-the.6d739c', 'The unit of the lengths (the weight is shown with it)', '長さの単位（選ぶと重さが出ます）'), GEO_UNITS.filter((u) => u).map((u) => [u, u]));
          if (!k) return;
          unit.value = k; G.unit = k; typed(); choose(G.k);
        }
      };
      const svg = (sh, v, small) => {
        let t = typeof sh.pic === 'function' ? sh.pic(v || {}) : sh.pic;
        if (small) t = t.replace(/<text[^>]*>[^<]*<\/text>/g, '').replace(/<path class="d[^>]*>/g, '').replace(/<circle class="c"[^>]*>/g, '');
        // (fix/screens-words-260, 11: with "Diameter" the boxes say d, and the picture r: the line of the picture is half of it)
        else if (G.dia) t = t.replace(/>([rR])<\/text>/g, (m, n) => (sh.p.some((q) => q[0] === n && q[4]) ? (n === 'R' ? '>D/2</text>' : '>d/2</text>') : m));
        return `<svg viewBox="0 0 160 110" ${small ? 'aria-hidden="true"' : 'role="img" aria-label="' + sh.name + '"'}>${t}</svg>`;
      };
      // the results: one request for each, in the order of the list; an older run is given up
      // (D6: runNow at once, for the level dragged in the 3D graph; G.done: the sizes of the results shown)
      const runNow = async () => {
        const sh = cur(), v = values(), seq = G.gen.next();
        G.done = null;
        G.vals[sh.k] = sh.p.map(([n]) => inputs[n].value);
        exNote.hidden = !sh.p.some(([n]) => !inputs[n].value.trim());
        save();
        if (typeof sh.pic === 'function') pic.innerHTML = svg(sh, geoPlain(sh, v, G.dia));
        let problem = sh.p.some(([n]) => !v[n]) ? tr('t.enter-the-sizes.6112b0', 'Enter the sizes', '大きさを入れてください') : geoProblem(sh, v, G.dia);
        if (!problem) {
          for (const [n, , kind] of sh.p) {
            problem = await geoSizeProblem(v[n], kind);
            if (!G.gen.current(seq)) return;
            if (problem) break;
          }
        }
        // ((2.2.1, GR-20) the limits between the sizes, for those that are not plain numbers too)
        if (!problem && !sh.p.every(([n]) => /^[\d.]+$/.test(v[n]))) {
          const s = await sizesNum(sh, v);
          if (!G.gen.current(seq)) return;
          problem = typeof s === 'string' ? s : geoLimits(sh, s, 1e-12);
          if (!problem && typeof sh.pic === 'function') pic.innerHTML = svg(sh, s); // (the level of 1.2 m in a tank 120 cm wide)
        }
        outs.classList.toggle('bad', !!problem);
        msg.textContent = problem;
        for (const row of rows) { row.expr = ''; row.vol = ''; row.result = ''; row.node.dataset.value = ''; if (problem) { row.val.textContent = '—'; row.val.classList.remove('math'); } }
        if (problem) { showWeight('', '—'); amtVal.textContent = ''; return; }
        // Units: sizes that are plain numbers are calculated as numbers, so that exact values stay
        // (12π), and the unit of the panel is written after the result (cm³). Sizes with units of
        // their own are calculated with them; the result is asked for in their unit when they all
        // have the same one (else the engine chooses, and "2π × 2 in" would come out in feet and inches).
        // (1.11.0: the length unit the sizes are turned into for a row worked out here, and for the height)
        const { own, target, base } = baseOf(sh, v);
        for (const row of rows) {
          const pow = row.def[3], to = (u) => ' to ' + u + (pow > 1 ? '^' + pow : '');
          // a diameter is halved where a radius goes (1.11.0)
          const sub = (unit) => row.def[2].replace(/\{(\w+)\}/g, (m, n) => { if (n === 'turn') return fullTurn(); const q = sh.p.find((x) => x[0] === n) || [], g = geoValue(v[n], q[2], unit); return G.dia && q[4] ? `(${g} / 2)` : g; });
          // a row worked out by the page itself (the surface of an ellipsoid, 1.11.0)
          const own2 = typeof row.def[2] === 'function' ? row.def[2] : row.def[6]; // (def[6], 2.3.0: tried first; null: the expression of the row)
          if (own2) {
            const rr = await own2(G.dia ? Object.keys(v).reduce((o, n) => { o[n] = (sh.p.find((q) => q[0] === n) || [])[4] ? `(${v[n]}) / 2` : v[n]; return o; }, {}) : v, { unit: G.unit || target, base, vu: G.vu });
            if (!G.gen.current(seq)) return;
            if (!rr && own2 === row.def[2]) { row.val.textContent = '—'; row.val.classList.remove('math'); continue; }
            if (rr) {
              row.expr = rr.expr; row.result = rr.result; row.shown = rr.shown; row.vol = rr.vol || ''; row.num = rr.num;
              row.node.dataset.value = row.shown; showResult(row.val, row.shown);
              continue;
            }
          }
          let expr = sub(''), full = expr, suffix = row.def[5] === '%' ? QC.PCT : '';
          // the unit chosen for volumes or areas (1.11.0), when the lengths have one
          const ru = pow === 3 ? G.vu : pow === 2 ? G.au : '';
          if (ru && (G.unit || own.length)) { expr = `(${sub(G.unit || target)}) to ${ru}`; full = expr; }
          else if (!own.length && G.unit) { if (pow) { full = `(${sub(G.unit)})` + to(G.unit); suffix = ' ' + G.unit + ['', '', '²', '³'][pow]; } }
          else if (own.length && pow) { expr = sub(G.unit || target); if (target) expr = `(${expr})` + to(target); full = expr; } // "2 in" and "4": both in inches
          else if (own.length) { expr = sub(G.unit || target); full = expr; }
          // ((2.3.1, T-05, T-11) a % (a ratio × 100): the line kept is the ratio in %, 21.6 % and not 21.6 (#n was 100 times the share), and no fraction
          // beside it (= 108/5 = 21+3/5 = 21.6 %)
          const pct = row.def[5] === '%'; if (pct) full = `(${expr.replace(/ × 100$/, '')}) to %`;
          // ((2.2.1, SH-1) max_decimals: every one, then the digits of the tool: with 0 decimal places a circle of the radius 0.3 m had the area 0 m²)
          const kind = geoKind(row.def);
          const r0 = await Bridge.calcSure({ expr, opts: engineOpts.tool({ precision: digitsPrecision('shapes', null, null, kind) }, row.def[4] ? { approx: 'approx' } : {}, pct ? { fraction: 'decimal' } : {}), timeout: 4000 });
          if (!G.gen.current(seq)) return;
          const k = kindOf(r0);
          if (k.kind === 'absent') { row.val.textContent = Bridge.noAnswer(k.why); row.val.classList.remove('math'); continue; } // ((NG-303) "—" is no value)
          if ((k.kind !== 'value' && k.kind !== 'form') || /(^|[^\p{L}])i($|[^\p{L}])|undefined/u.test(k.text)) { row.val.textContent = '—'; row.val.classList.remove('math'); continue; }
          // (the shared digits of its kind: 6 significant digits after "≈" when recommended, % with 1 decimal)
          const r = roundedResult('shapes', r0, kind);
          row.expr = full; row.vol = pow === 3 && (G.unit || own.length) ? `(${sub(G.unit || target)})` : ''; row.result = r.result + suffix; row.shown = resultText(r) + suffix;
          row.num = NaN;
          row.node.dataset.value = row.shown;
          showResult(row.val, row.shown);
        }
        // (1.11.0) the weight, and the height for an amount of liquid
        await weight(rows, seq);
        if (!G.gen.current(seq)) return;
        if (sh.d === 4) await tankHeight(sh, v, base, seq);
        if (sh.d === 4 && quick.open) await quickTable(sh, v, base, seq);
        if (!G.gen.current(seq)) return;
        G.done = { k: sh.k, key: JSON.stringify(v) };
        if (G.link3d) modelValuesChanged(G.link3d);
      };
      const run = QC.fn.answersOf([outs, amtVal], runNow, 220, G.gen);
      const choose = (k) => {
        G.k = k;
        const sh = cur();
        G.last[sh.d] = k;
        b2.classList.toggle('on', sh.d === 2); b3.classList.toggle('on', sh.d === 3); b4.classList.toggle('on', sh.d === 4);
        b2.setAttribute('aria-pressed', String(sh.d === 2)); b3.setAttribute('aria-pressed', String(sh.d === 3)); b4.setAttribute('aria-pressed', String(sh.d === 4));
        const round = sh.p.some((q) => q[4]);
        rdSeg.hidden = !round; bRad.classList.toggle('on', !G.dia); bDia.classList.toggle('on', G.dia);
        bRad.setAttribute('aria-pressed', String(!G.dia)); bDia.setAttribute('aria-pressed', String(G.dia));
        vUnit.hidden = aUnit.hidden = sh.d === 2 && !sh.out.some((o) => o[3] === 2); weightRow.hidden = sh.d === 2; amtRow.hidden = sh.d !== 4;
        densIn.hidden = G.dens !== 'own'; amtIn.value = G.amt[k] || '';
        showCaution();
        chips.textContent = '';
        // 1.12.0: the six most used shapes of a kind first, the others behind "More shapes" (and the
        // one chosen, wherever it is), so that no more than about seven are offered at once
        const all = GEO.filter((x) => x.d === sh.d && !x.head), common = GEO_COMMON[sh.d], bk = sh.base || k;
        const shown = common && !G.more[sh.d] ? all.filter((x) => common.indexOf(x.k) >= 0 || x.k === bk) : all;
        for (const s of shown) {
          chips.append(tapButton({ class: 'geo-chip' + (s.k === bk ? ' on' : ''), 'aria-pressed': String(s.k === bk), html: svg(s, null, true) + '<span></span>' }, () => { if (s.k !== bk) { typed(); choose(s.k); } }));
          chips.lastChild.lastChild.textContent = s.name;
        }
        if (shown.length < all.length) {
          chips.append(tapButton({ class: 'geo-chip geo-more', 'aria-expanded': 'false', text: trf('t.more-shapes.19c605', 'More shapes ({0}) ▾', 'ほかの形（{0}）▾', all.length - shown.length) }, () => { G.more[sh.d] = true; choose(G.k); }));
        } else if (common && G.more[sh.d]) {
          chips.append(tapButton({ class: 'geo-chip geo-more', 'aria-expanded': 'true', text: tr('t.fewer.3b283d', 'Fewer ▴', '閉じる ▴') }, () => { G.more[sh.d] = false; choose(G.k); }));
        }
        showHeads(sh);
        const old = G.vals[k] || [];
        inputs = {}; sizes.textContent = '';
        sh.p.forEach(([n, label0, kind, sym0, dl], i) => {
          // (a size of a round shape typed as a diameter: its label and its letter, D for R and d for r)
          const label = G.dia && dl ? dl : label0, sym = G.dia && dl ? ((sym0 || n) === 'R' ? 'D' : 'd') : sym0;
          inputs[n] = el('input', { 'data-bk': 'cval', 'data-bk-only': kind === 'a2' ? 'cm² m² mm²' : kind === 'deg' ? '° ′ ″ e' : kind ? 'e' : 'mm cm m in \' "', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: old[i] !== undefined ? old[i] : '', placeholder: toDisplay(sh.def[i]), 'aria-label': label, 'data-p': n });
          inputs[n].addEventListener('input', run);
          inputs[n].addEventListener('focus', () => inputs[n].select());
          sizes.append(el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl' }, label, kind === 'n' ? '' : el('i', { text: ' ' + (sym || n) })), inputs[n],
            el('span', { class: 'geo-unit', text: kind === 'a2' ? (G.unit ? G.unit + '²' : '') : kind ? (kind === 'deg' ? '°' : '') : G.unit })));
        });
        pic.innerHTML = svg(sh, geoPlain(sh, values(), G.dia));
        rows = sh.out.map((def) => {
          const val = el('span', { class: 'geo-val', text: '…' });
          const row = { def, val, expr: '', result: '' };
          row.node = tapButton({ class: 'geo-row' }, async () => {
            if (!row.expr) return;
            resultSheet({ title: def[0], expr: row.expr, shown: row.shown || valueShown(row.result, 'shapes', geoKind(def)), value: { ask: row.expr, near: true } });
          });
          row.node.append(el('span', { class: 'geo-name' }, def[0], el('small', { text: def[1] })), val);
          return row;
        });
        outs.textContent = '';
        for (const row of rows) outs.append(row.node);
        if (sh.d >= 3) {
          wName.textContent = '';
          wName.append(wTitle(), el('small', { text: sh.d === 4 ? tr('t.liquid-density.31fc82', 'liquid × density', '液量 × 密度') : tr('t.volume-density.c8a004', 'volume × density', '体積 × 密度') }));
          showWeight('busy', '…');
          outs.append(wRow.node);
        }
        graph.hidden = !sh.graph;
        if (sh.k === 'sphere') graph.dataset.pro = ''; else delete graph.dataset.pro;
        // (D6) "⟳ 3D" for solids and tanks
        view3d.hidden = sh.d < 3; proRow3d.hidden = true; picBox.classList.toggle('has3d', sh.d >= 3);
        if (hasPro()) delete view3d.dataset.pro; else view3d.dataset.pro = '';
        run();
      };
      // ---- (D6) the shape in the 3D graph
      // the unit the sizes are turned into (as for the results: run), and the sizes as numbers in it (a diameter
      // halved where a radius goes)
      const baseOf = (sh, v) => {
        const own = Array.from(new Set([].concat(...sh.p.map(([n, , kind]) => (kind && kind !== 'a2' ? [] : QalcCore.box.unitWords(v[n]))))));
        const target = own.length === 1 ? own[0] : G.unit;
        return { own, target, base: G.unit || (own.length ? target || 'm' : '') };
      };
      // (a size without a unit has the unit of the others, as in the results: "2 in" and "4" are both in inches)
      const sizesNum = async (sh, v) => {
        /** @type {Record<string, number>} */
        const s = {}, { target, base } = baseOf(sh, v);
        for (const [n, , kind, , dl] of sh.p) {
          const e = geoValue(v[n], kind, G.unit || target), pw = kind === 'a2' ? 2 : 1;
          const x = numberOr(await askNumber(base && kind !== 'n' && kind !== 'deg' ? `(${e}) / (1 ${QalcCore.vars.unitsKept(base)}${pw > 1 ? '^' + pw : ''})` : e), NaN, Bridge.noAnswer);
          if (typeof x === 'string') return x; // ((NG-303) no answer came: why, in words)
          s[n] = x / (G.dia && dl ? 2 : 1);
        }
        return s;
      };
      // the labels of the sizes on the solid ("r = 15 cm", "d = 30 cm" for a diameter): the letter, the number in
      // the unit of the sizes (written with the digits of the 3D picture, D7) and the unit
      const labelsOf = (sh, s, base) => {
        const lab = { dia: G.dia };
        for (const [n, , kind, sym0, dl] of sh.p) {
          if (kind === 'n' || kind === 'deg') continue;
          const d2 = G.dia && dl, sym = d2 ? ((sym0 || n) === 'R' ? 'D' : 'd') : (sym0 || n);
          lab[n] = { sym, val: d2 ? 2 * s[n] : s[n], unit: base ? base + (kind === 'a2' ? '²' : '') : '' };
        }
        return lab;
      };
      // the number of a result as the tool shows it (the part after ≈, without "≈")
      const approxOf = (t) => { const s = String(t || ''), i = s.lastIndexOf('≈'); return (i >= 0 ? s.slice(i + 1) : s).replace(/^\s*=\s*/, '').trim(); };
      const rowOf = (pred) => rows.find(pred);
      const FULL = () => tr('t.full.10b28a', 'Full', '満杯に対して'), CAP = () => tr('t.capacity-full.36b30f', 'Capacity (full)', '満杯の量');
      let liveT = 0, liveAt = 0;
      const show3d = async () => { // await-ok(2): the 3D view of the sizes the button was pressed for
        const sh = cur();
        if (sh.d < 3) return;
        if (!may3d()) {
          proRow3d.hidden = false;
          if (!store.get('qalc.shape3dfree', false)) { store.persist('qalc.shape3dfree', true); toast(tr('t.turning-the-solid-in-3d-is-a.0638eb', 'Turning the solid in 3D is a QCalc Pro feature.', '3D で回して見るのは QCalc Pro の機能です'), 4000); }
          return;
        }
        const v = values();
        if (msg.textContent) { toast(msg.textContent, 2600); return; }
        const { own, base } = baseOf(sh, v), s = await sizesNum(sh, v);
        if (G.k !== sh.k) return;
        if (typeof s === 'string') { toast(s, 2600); return; }
        const model = Object.values(s).every((x) => isFinite(x)) ? shapeModel(sh.k, s, labelsOf(sh, s, base)) : null;
        if (!model) { toast(tr('t.these-sizes-cannot-be-drawn.d5f630', 'These sizes cannot be drawn in 3D', 'この大きさでは 3D で描けません'), 2600); return; }
        // (feature/3d-view, with WebGL 2: the look of the material chosen for the weight; a solid of that material, a
        // tank's liquid of water, seawater, kerosene or gasoline; other choices keep the app's colors)
        const look = matLook(G.dens, G.dens === 'own' ? pfDensity('own', G.dv) : null);
        if (model.tank) model.liquidMat = look && LIQUID_KEYS.includes(look.key) ? look : null;
        else model.mat = look;
        // a tank: the volume scale (round amounts in the unit of the results; about 3 with their numbers)
        let scale = null;
        if (model.tank) {
          let f = 1, unit = base ? base + '³' : '';
          if (base && G.vu) { const x = numberOr(await askNumber(`(1 ${QalcCore.vars.unitsKept(base)}^3) / (1 ${QalcCore.vars.unitsKept(G.vu)})`), NaN, () => NaN); if (x > 0) { f = x; unit = (VOL_UNITS.find((u) => u[0] === G.vu) || [0, G.vu])[1]; } }
          const span = model.tank.full * f, raw = span / 10, p10 = Math.pow(10, Math.floor(Math.log10(raw)));
          let step = 10 * p10;
          for (const m of [1, 2, 2.5, 5]) if (m * p10 >= raw * 0.999) { step = m * p10; break; }
          const n = Math.ceil(span / step - 1e-9) - 1, nice = (x) => { const q = x / Math.pow(10, Math.floor(Math.log10(x) + 1e-9)); return [1, 2, 2.5, 5, 10].some((m) => Math.abs(q - m) < 1e-6); };
          let every = 1, best = Infinity;
          for (const m of [1, 2, 4, 5, 10]) { const sc = Math.abs(Math.floor(n / m) - 3) + (nice(step * m) ? 0 : 0.5); if (Math.floor(n / m) >= 1 && sc < best) { best = sc; every = m; } }
          scale = { step, every, f, unit };
          model.vf = f; model.vunit = unit;
        }
        // the amount at the level and how full, from the tool's rows when they are for these sizes; while the
        // engine works (the level being dragged), from the page's own formulas (TANK_V)
        const fresh = () => G.done && G.done.k === sh.k && G.done.key === JSON.stringify(values());
        const tankNow = () => {
          const T = model.tank, liq = rowOf((r) => r.def[3] === 3), pc = rowOf((r) => r.def[0] === FULL()), cap = rowOf((r) => r.def[0] === CAP());
          if (fresh() && liq && liq.result && pc && pc.result) return { amount: approxOf(liq.shown), pct: approxOf(pc.shown), liq: liq.shown, cap: cap && cap.result ? cap.shown : '' };
          // (while the level is dragged, before the tool has worked its rows out: the numbers written as the tool
          // writes them (the shared digits of their kind), and the capacity, which does not change, as the tool
          // has it; D6P)
          const asRow = (v, kind) => rowDigits('shapes', v, kind);
          const x = T.V(T.h) * model.vf, u = model.vunit ? ' ' + model.vunit : '', pq = asRow(T.V(T.h) / T.full * 100, 'pct') + QC.PCT;
          return { amount: asRow(x, 'vol') + u, pct: pq, liq: '≈ ' + asRow(x, 'vol') + u, cap: cap && cap.result ? cap.shown : '≈ ' + asRow(T.full * model.vf, 'vol') + u };
        };
        const link = G.link3d = {
          model, title: sh.name, scale,
          lines: () => {
            if (model.tank) { const q = tankNow(); return [tr('t.liquid.6b7c97', 'Liquid ', '液量 ') + q.liq + tr('t.x.d21048', ' (', '（') + q.pct + tr('t.x.e7064f', ')', '）'), q.cap ? tr('t.capacity.50197f', 'Capacity ', '満杯の量 ') + q.cap : '']; }
            const vol = rowOf((r) => r.def[3] === 3), ar = rowOf((r) => r.def[3] === 2);
            return [vol && vol.result ? vol.def[0] + ' ' + vol.shown : '', ar && ar.result ? ar.def[0] + ' ' + ar.shown : ''];
          },
          rows: () => rows.map((q) => ({ name: q.def[0], small: typeof q.def[1] === 'string' ? q.def[1] : '', result: q.result, expr: q.expr, text: q.result ? '' : q.val.textContent })),
          // (the amount at the level in the 3D picture: rounded for reading, with the digits of the picture (D7: auto, 3
          // significant digits, % with one decimal); the exact values stay above the graph and in the tool)
          levelText: () => { const T = model.tank, u = model.vunit ? ' ' + model.vunit : ''; return digPic(T.V(T.h) * model.vf, 'amount') + u + tr('t.x.d21048', ' (', '（') + digPic(T.V(T.h) / T.full * 100, 'pct') + QC.PCT + tr('t.x.e7064f', ')', '）'); },
          // the height dragged into the tool's field (in the unit of the sizes, rounded as the slider is)
          setLevel: (h, final) => {
            const inp = inputs.h;
            if (!inp || G.k !== sh.k) return;
            const st = levelStep(model.tank), dec = Math.max(0, -Math.floor(Math.log10(st) + 1e-9)), num = String(+h.toFixed(dec));
            const ownU = own.length && !G.unit ? ' ' + base : '';
            inp.value = toDisplay(num) + ownU;
            model.lab.h = { sym: 'h', val: +num, unit: base };
            G.vals[sh.k] = sh.p.map(([n]) => inputs[n].value);
            G.done = null;
            clearTimeout(liveT);
            if (final) { run(); return; }
            const now = clock.now();
            if (now - liveAt > 160) { liveAt = now; runNow(); } else liveT = setTimeout(() => { liveAt = clock.now(); runNow(); }, 160 - (now - liveAt));
          }
        };
        openSolid3d(link);
      };
      view3d.addEventListener('click', show3d);
      const msg = el('div', { class: 'geo-msg', role: 'status' });
      const exNote = el('div', { class: 'form-hint geo-ex-note', text: tr('t.gray-numbers-are-examples.ef6d19', 'Gray numbers are examples: the results use them until you type your own sizes.', '薄い字は例です。大きさを入れるまでは、例の値で計算しています。'), hidden: true });
      const typed = () => { G.vals[G.k] = cur().p.map(([n]) => inputs[n].value); };
      // ((2.2.1, stage 3, K4) another number format: the sizes, the amounts and the density typed, written in it (as they are kept)
      store.onFormat('qalc.shapes', () => { typed(); return { v: G.vals, amt: G.amt, dv: G.dv, step: G.qs }; }, (v) => { G.vals = v.v || {}; G.amt = v.amt || {}; G.dv = v.dv || ''; G.qs = qStep.value = v.step || ''; densIn.value = G.dv; save(); choose(G.k); });
      unit.addEventListener('change', () => { G.unit = unit.value; typed(); choose(G.k); });
      b2.addEventListener('click', () => { if (cur().d !== 2) { typed(); choose(G.last[2] || 'circle'); } });
      b3.addEventListener('click', () => { if (cur().d !== 3) { typed(); choose(G.last[3] || 'sphere'); } });
      b4.addEventListener('click', () => { if (cur().d !== 4 && proGate('tanks')) { typed(); choose(G.last[4] || 'htank'); } });
      p.showKind = (d) => { const b = { 2: b2, 3: b3, 4: b4 }[d]; if (b && cur().d !== d) b.click(); };
      p.help = () => (cur().d === 4 ? 'tanks' : 'shapes'); // "?" (1.12.0, H)
      p.card = () => ({ 2: 'flat', 3: 'solids', 4: 'tanks' })[cur().d]; // ((1.18.0, ⑥) the card of the kind of shape)
      vUnit.addEventListener('change', () => { G.vu = vUnit.value; save(); run(); });
      aUnit.addEventListener('change', () => { G.au = aUnit.value; save(); run(); });
      const showCaution = () => { const d = cur().d; cautionTank.hidden = d !== 4; cautionWeight.hidden = d !== 3 || !G.dens; cautionHead.hidden = !cur().head; };
      dens.addEventListener('change', () => { G.dens = dens.value; densIn.hidden = G.dens !== 'own'; showCaution(); save(); run(); if (G.dens === 'own') densIn.focus(); });
      densIn.addEventListener('input', () => { G.dv = densIn.value; save(); run(); });
      amtIn.addEventListener('input', () => { G.amt[G.k] = amtIn.value; save(); run(); });
      p.body.append(el('div', { class: 'seg', role: 'group', 'aria-label': tr('t.kind-of-shape.fa6b34', 'Kind of shape', '図形の種類') }, b2, b3, b4), chips, headRow,
        el('div', { class: 'geo-main' }, picBox, el('div', { class: 'geo-side' }, rdSeg, sizes,
          el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.unit.f6b935', 'Unit', '単位') }), unit))),
        outUnits, msg, exNote, proRow3d, outs, weightRow, cautionWeight, amtRow, quick, cautionTank, cautionHead, graph,
        // 1.11.0: the volume from measured values (a table of cross sections, a grid of heights)
        tapButton({ class: 'btn geo-link', text: tr('t.volume-from-measured-values.c821dc', 'Volume from measured values (cross sections, grid of heights) ›', '測った値から体積（断面積の表・点高法）›') }, () => openSections()),
        el('div', { class: 'form-hint', text: tr('t.the-results-follow-the-sizes.ee8055', 'The results follow the sizes as you type. A size can be an expression or have its own unit (1/3, √2, 2 cm, 5 in). Tap a result to put its expression into the input field or to copy it.', '大きさを入れると、結果がすぐに出ます。大きさには式や単位も使えます（1/3、√2、2 cm、5 in）。結果をタップすると、その式を入力欄に入れたり、結果をコピーしたりできます。') }));
      p.run = run;
      digRuns.add(() => run()); // (D7: worked out again when the digits change)
      digitsButton(p, 'shapes');
      // (D6: a solid of the examples of the 3D graph: its sizes typed here (as radii), and shown in 3D once its
      // values are there)
      p.setShape = (k, vals) => { typed(); G.dia = false; G.vals[k] = vals.map((x) => toDisplay(x)); choose(k); };
      // ((2.0.0, group 2, item 10) a length measured on the screen: into the size typed last, else the first empty length (with its unit)
      let lastSize = null;
      sizes.addEventListener('focusin', (e) => { const k = Object.keys(inputs).find((n) => inputs[n] === e.target); if (k) lastSize = k; });
      p.putLength = (v, u) => {
        if (GEO_UNITS.indexOf(u) >= 0 && G.unit !== u) { unit.value = u; G.unit = u; typed(); choose(G.k); }
        const lens = cur().p.filter((x) => !x[2] || x[2] === 'r').map((x) => x[0]).filter((n) => inputs[n]);
        const n = lastSize && lens.indexOf(lastSize) >= 0 ? lastSize : lens.find((x) => !inputs[x].value.trim()) || lens[0];
        if (!n) return false;
        inputs[n].value = toDisplay(String(v)); lastSize = n; run();
        toast(tr('t.put-into.adf098', 'Put into: ', '入れた所：') + (cur().p.find((x) => x[0] === n) || [n, n])[1], 2000);
        return true;
      };
      p.view3d = async () => { await runNow(); show3d(); };
      choose(G.k);
    });
    // opened again: the precision or the angle unit of the settings may have changed
    if (p.run) p.run();
    if (kind && p.showKind) p.showKind(kind);
    return p;
  }
