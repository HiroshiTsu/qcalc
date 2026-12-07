# tests/ar — the arithmetic of AR measuring

**English** | [日本語](#日本語)

`ArGeomTest.java` checks `app/src-ar/…/ArGeom.java`, the arithmetic of the AR screen (2.0.0, item 33), on a computer without a phone
or ARCore: the inverse of the camera's matrices, a point of the world on the screen and the ray through its middle, a segment cut
behind the camera, the height on the vertical line of a point on the floor (against a search of the nearest point), the floor's area,
length around and crossing sides, the depth of a box, and the values as they are shown (metric, imperial, the decimal comma). 7 checks.

```
javac -d /tmp/argeom app/src-ar/io/github/hiroshitsu/qcalc/ArGeom.java tests/ar/ArGeomTest.java
java -cp /tmp/argeom io.github.hiroshitsu.qcalc.ArGeomTest
```

The page's side of AR measuring is checked by `tests/ui/test-ar200.js`.

---

## 日本語

`ArGeomTest.java` は、AR の画面の計算 `app/src-ar/…/ArGeom.java`（2.0.0、項目 33）を、端末も ARCore もないパソコンで確かめます：
カメラの行列の逆行列、世界の点の画面での位置と画面の真ん中を通る線、カメラの後ろで切る線分、床の点の鉛直線上の高さ（いちばん近い点を
探した値と比べる）、床の面積・周の長さ・辺の交わり、箱の奥行き、表示する値（メートル法、ヤード・ポンド法、小数点のコンマ）。7 項目。
動かし方は上のとおりです。ページ側は `tests/ui/test-ar200.js` で確かめます。
