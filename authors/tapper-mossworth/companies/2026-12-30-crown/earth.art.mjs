// Bramble Ovenelder, a machine's portrait of itself, for Grove (Earth) at Broken Crown: the keeper of a warm clay oven at the
// foot of a hedge. Skin of baked clay with crumbs for freckles; a great head of bramble and fern (curling canes, leaves,
// blackberries, bramble roses); wide eyes, green above and hearth gold below. Its dice gave fire most and earth next, so a
// little brick oven is the brooch of its cloak of leaves; behind it turns the Ashen Whirl, the phenomenon they gave.
// More than one run worked under this name: the first wrote the commander and a sketch, a later one painted this.
import { Art, ellipse, poly, stroke, ramp, mirror } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#150b1c', DEEP = '#0b2018', TAU = Math.PI * 2
const G = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2))

// ---- ramps, dark to light, each turning in hue as it climbs ----
const LEAF = ['#0c3a2a', '#12582f', '#1f8036', '#3fae3c', '#83d648', '#d2f576'], LIME = ['#1d5a24', '#35862a', '#62b52f', '#9fdc3e', '#d6f562', '#fbffb0']
const TEAL = ['#0a2f45', '#0c5058', '#12796b', '#22a67c', '#5fd79a', '#bdf8c4'], MOSS = ['#0b2b22', '#154527', '#2c6a2a', '#54912f', '#8dbb3d', '#cfe46a']
const PLUM = ['#2c0f4a', '#4d1a75', '#7a2da0', '#a94bc4', '#d883e0', '#fbc8f4'], RUST = ['#5a1430', '#92242f', '#cc4527', '#f0782a', '#ffb23f', '#ffe88a']
const HEATHER = ['#4c1258', '#86206e', '#c23a86', '#ee689c', '#ff9fb8', '#ffdcd8']
const ROSE = ['#6a1748', '#a82a63', '#de4f84', '#f98cab', '#ffc6d0', '#fff0ee']

// ---- helpers ----
const fine = (R) => R.slice(1).flatMap((c, i) => ramp(R[i], c, 3).slice(0, 2)).concat(R[R.length - 1]) // twice as many steps, for soft skin
const dusk = (R) => ramp(R[0], '#0b1026', 4).slice(1, 2).concat(R.slice(0, 4), R[3]) // the same colours in shadow, for what is behind
const curl = (cx, cy, r, from, turns, w0, w1, R, dir = 1) => { const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12, q = r * (1 - 0.78 * t), g = from + dir * turns * TAU * t; P.push([cx + q * Math.cos(g), cy + q * Math.sin(g)]) } lock(P, w0, w1, R) }
const lock = (P, w0, w1, R) => a.layer((l) => { const f = stroke(P, w0, w1); l.fill(f, R, { grain: 0.12, v: (x, y) => { const [i, j] = f.n(x, y), k = i * -0.55 + j * -0.8; const h = Math.hypot(i, j); return 0.56 + 0.42 * k + 0.09 * Math.sin(k * 7 + 0.6) - (w0 > 6 && Math.abs(h - 0.52) < 0.13 ? 0.2 : 0) + (w0 > 6 && h < 0.22 ? 0.12 : 0) } }) }, DEEP)
const leaf = (x, y, g, len, wid, R, line = DEEP) => a.layer((l) => { const c = Math.cos(g), s = Math.sin(g), up = c >= 0 ? 1 : -1
  const uv = (i, j) => { const dx = i - x, dy = j - y; return [(dx * c + dy * s) / len, (-dx * s + dy * c) / wid] }
  const f = (i, j) => { const [u, v] = uv(i, j); if (u <= 0 || u >= 1) return 0; const saw = 0.86 + 0.24 * (1 - ((u * 5) % 1)); return Math.abs(v) < Math.sin(Math.PI * Math.pow(u, 0.72)) * saw ? 0.5 : 0 }
  l.fill(f, R, { grain: 0.6, v: (i, j) => { const [u, v] = uv(i, j); return (v * up < 0 ? 0.72 : 0.36) + 0.18 * (u - 0.4) - 0.1 * Math.abs(v) } })
  for (let k = 1; k < len * 0.86; k++) l.px(x + c * k, y + s * k, R[5]) }, line)
const berry = (x, y, R = PLUM, z = 1) => a.layer((l) => { for (const [i, j] of [[-3, -2], [0, -3], [3, -2], [-4, 1], [4, 1], [-2, 4], [2, 4], [0, 1]]) { l.fill(ellipse(x + i * z, y + j * z, 2.3, 2.3), R.slice(0, 4), { grain: 0.3 }); l.px(x + i * z - 0.6, y + j * z - 0.8, R[5]) } }, INK)
const flower = (x, y, r = 2.7, turn = 0, R = ROSE) => a.layer((l) => { for (let i = 0; i < 5; i++) { const g = turn - Math.PI / 2 + i * TAU / 5; l.fill(ellipse(x + r * 1.15 * Math.cos(g), y + r * 1.15 * Math.sin(g), r, r), R.slice(2), { grain: 0.4, lift: 0.2 }) } l.fill(ellipse(x, y, 1.9, 1.9), ['#e08a1c', '#ffd23f', '#fff6a0']) }, INK)
const star = (x, y, c, d) => { a.px(x, y, '#ffffff'); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) a.px(x + i, y + j, c).px(x + 2 * i, y + 2 * j, d) }

// ---- the Ashen Whirl: dusk, ash and sparks turning about the head ----
a.fill(ellipse(64, 64, 96, 96), ['#160a26', '#2a1140', '#4a1d56', '#7a2f64', '#b04a62', '#e47a58', '#ffb964'], { grain: 0.8, v: (x, y) => { const dx = x - 64, dy = (y - 60) * 1.05, r = Math.hypot(dx, dy), g = Math.atan2(dy, dx); return 0.42 + 0.34 * Math.sin(g * 5 + r * 0.2 + 0.6) + 0.07 * Math.sin(g * 9 - r * 0.3) - 0.06 - 0.42 * G(x, y, 64, 62, 44, 44) } })

// ---- the back of the hair: canes and ferns curling out all round ----
const back = [[26, 92, 11, MOSS, 1], [101, 92, 11, TEAL, -1], [34, 102, 10, TEAL, 1], [93, 102, 10, LEAF, -1], [24, 79, 9, PLUM, 1], [103, 79, 9, LEAF, -1], [33, 43, 9, TEAL, 1], [94, 43, 9, LEAF, -1], [44, 25, 9, PLUM, 1], [84, 24, 9, MOSS, -1], [55, 19, 9, LEAF, 1], [72, 19, 9, PLUM, -1]]
back.forEach(([x, y, r, R, d], i) => curl(x, y, r, d > 0 ? -0.6 + i * 0.4 : Math.PI + 0.6 - i * 0.4, 1.3, 9, 3.5, dusk(R), d))
for (const [x, y, r, R, d, g] of [[36, 46, 11, TEAL, 1, 1], [91, 46, 11, LEAF, -1, 2]]) curl(x, y, r, g, 1.2, 9, 4, R, d)

// ---- neck, cloak of leaves ----
const CLAY = fine(['#451636', '#76263e', '#a33f38', '#c95f34', '#e58443', '#f8a95c', '#ffcf86', '#fff0c0'])
a.layer((l) => l.fill(poly([[54, 84], [73, 84], [75, 110], [52, 110]]), CLAY, { grain: 0.7, v: (x, y) => 0.5 - 0.36 * G(x, y, 66, 92, 20, 8) - (x - 64) * 0.012 }), INK)
a.layer((l) => l.fill(poly([[16, 128], [28, 110], [46, 102], [81, 102], [99, 110], [111, 128]]), MOSS.slice(0, 3)), INK)
for (const [g, n, R] of [[-2.95, 38, LEAF], [-0.19, 38, TEAL], [-2.7, 36, TEAL], [-0.44, 36, LEAF], [-2.42, 33, LIME], [-0.72, 33, LIME], [-2.1, 28, LEAF], [-1.04, 28, TEAL]]) leaf(63.5, 123, g, n, 7.5, R)

// ---- a collar of leaves, and the little clay oven worn on it as a brooch: brick, with embers in its mouth ----
for (const [x, y, g, n, w, R] of [[63, 101, 2.75, 21, 5, TEAL], [64, 101, 0.39, 21, 5, LEAF], [63, 100, 2.3, 17, 5.5, LIME], [64, 100, 0.84, 17, 5.5, LIME], [62, 101, 1.85, 13, 5, LEAF], [65, 101, 1.29, 13, 5, TEAL]]) leaf(x, y, g, n, w, R)
const BRICK = ['#4a3030', '#6b4840', '#8c6450', '#a87e64', '#c09878', '#dcbc98'], dome = (x, y) => y > 118 ? 0 : Math.hypot((x - 63.5) / 9.6, (y - 112) / 10.6) < 1 ? 0.5 : 0
a.layer((l) => { l.fill(dome, BRICK, { grain: 0.5, v: (x, y) => 0.72 - (x - 63.5) * 0.034 - (y - 108) * 0.03 })
  for (let y = 101; y < 119; y++) for (let x = 54; x < 74; x++) { const k = Math.floor((y - 101) / 4); if (dome(x, y) && ((y - 101) % 4 === 3 || (x + k * 3) % 6 === 0)) l.px(x, y, '#5a3a36') } // the joints
}, DEEP)
const mouth = (x, y) => y <= 116 && (y > 111 ? Math.abs(x - 63.5) < 4.6 : Math.hypot((x - 63.5) / 4.6, (y - 111) / 4) < 1) ? 0.5 : 0
a.layer((l) => l.fill(mouth, ['#3a1420', '#6e2018', '#b03c18', '#e06020', '#f49030', '#ffc050'], { grain: 0.8, v: (x, y) => 0.05 + 0.85 * G(x, y, 63.5, 116, 4.2, 4.5) }), '#2a1820')

a.fill((x, y) => y > 119 && Math.abs(x - 63.5) < 7 ? 0.5 : 0, DEEP)

// ---- ears ----
for (const m of [(p) => p, mirror]) a.layer((l) => { const L = m([[0, 0]])[0][0] === 0; l.fill(poly(m([[43, 60], [32, 54], [22, 51], [12, 51], [16, 61], [25, 71], [42, 78]])), CLAY, { grain: 0.7, v: (x, y) => (L ? 0.78 : 0.56) - (y - 62) * 0.012 }); l.fill(poly(m([[40, 64], [30, 58], [18, 54.5], [25, 65], [39, 74]])), ['#7a2b40', '#b34a4a', '#dc7556'], { v: (x, y) => 0.8 - (y - 58) * 0.045 }); l.fill(stroke(m([[40, 59.5], [30, 54.5], [21, 52], [13, 52]]), 1.4, 1), L ? '#ffe9ba' : '#e9c76a', { only: l }) }, INK)

// ---- the face ----
const X = 63.5, wide = (y) => { const t = y - 36, b = 94; if (y <= 36 || y >= b) return 0; return y < 70 ? 25 * Math.pow(1 - ((70 - y) / 35) ** 2.6, 0.5) : 25 * Math.pow(1 - ((y - 70) / (b - 70)) ** 1.75, 0.68) }
const face = (x, y) => Math.abs(x - X) < wide(y) ? 0.5 : 0
const skin = (x, y) => { const nx = (x - X) / 25.5, ny = (y - 67) / 30; return 0.66 - 0.17 * nx - 0.08 * ny - 0.27 * Math.pow(nx * nx + ny * ny, 1.7) + 0.1 * G(x, y, 46, 83, 8, 6) + 0.08 * G(x, y, 80, 83, 7, 6) + 0.14 * G(x, y, 62, 74, 2.5, 8) - 0.1 * G(x, y, 67, 77, 2.5, 6) - 0.2 * G(x, y, X, 44, 60, 8) - 0.07 * G(x, y, 50, 63, 10, 6) - 0.07 * G(x, y, 77, 63, 10, 6) + 0.12 * G(x, y, 62, 92, 6, 2.5) + 0.1 * G(x, y, 62, 58, 9, 4) - 0.12 * G(x, y, 38, 66, 5, 16) - 0.1 * G(x, y, 89, 66, 5, 16) }
a.layer((l) => { l.fill(face, CLAY, { grain: 0.85, v: skin })
  for (const [x, k] of [[46, 1], [81, 0.95]]) l.fill(ellipse(x, 82, 6, 4.3), ['#ea8048', '#ee7c56', '#f58468', '#ff9a7c'], { only: l, grain: 0.8, v: (i, j) => 0.95 * k - 0.13 * Math.hypot((i - x) * 0.8, j - 82) })
  for (let y = 60; y < 91; y++) for (let x = 127; x > 64; x--) if (face(x, y)) { l.px(x, y, y < 86 ? '#d9d86a' : '#d39a58'); if (y > 80) l.px(x - 1, y, '#d39a58'); break } }, INK) // light from the hedge along one side of the face
// crumbs of the crust
for (const [x, y] of [[43, 80], [47, 82], [50, 80], [45, 84], [84, 80], [80, 82], [77, 80], [82, 84], [60, 75], [67, 74]]) a.px(x, y, '#a3482f')

// ---- eyes: a soft lid lowered over each, leaf green above and hearth gold below ----
for (const s of [-1, 1]) { const x = X + s * 12.4, y = 70, c = x - s * 0.4
  const lid = (i) => { const u = (i - x) * s; return y - 6.6 + 0.062 * (u - 0.5) ** 2 - (u > 5 ? (u - 5) * 0.3 : 0) } // the lid's edge at column i
  const under = (f) => (i, j) => j >= lid(i) ? f(i, j) : 0
  a.fill(under(ellipse(x, y, 9.7, 8.3)), '#5a2636')
  a.fill(under(ellipse(x, y, 8.7, 7.4)), ['#8f86c4', '#cfcdf4', '#ffffff'], { v: (i, j) => 0.2 + (j - y + 5) * 0.1 - Math.max(0, Math.abs(i - x) - 6.4) * 0.3 })
  a.fill(under(ellipse(c, y, 7.4, 8.2)), '#0a2a20')
  a.fill(under(ellipse(c, y, 6.5, 7.4)), ['#0e3c26', '#1c5c2c', '#2f8c30', '#6cc02c', '#c4dc34', '#ffd035', '#fff29a'], { grain: 0.7, v: (i, j) => 0.02 + (j - y + 6) * 0.07 + 0.025 * Math.abs(i - c) })
  a.fill(under(ellipse(c, y - 0.6, 3.4, 4.7)), '#0a0f14')
  for (const [i, j] of [[-5, 3], [-3, 5], [0, 6], [4, 1], [5, 3]]) a.px(c + i, y + j, '#fffbd8') // flecks of the hearth
  a.fill(ellipse(c - 2.6, y - 2.6, 2.2, 2.2), '#ffffff'); a.fill(ellipse(c + 3, y + 3.2, 1.4, 1.4), '#fffbe0')
  const P = [-9.6, -6, -2, 2, 6, 9.4].map((u) => [x + s * u, lid(x + s * u) - 0.4]) // the lash line, thick, turning up at the outer corner
  a.fill(stroke([...P, [x + s * 12.4, y - 5.2]], 2.4, 3.4), '#1c1010')
  a.fill(stroke([[x + s * 8.6, y - 0.6], [x + s * 11.8, y - 2]], 2, 1), '#1c1010')
  a.fill(stroke([[x - s * 7.4, y - 8.4], [x, y - 10.6], [x + s * 7, y - 9]], 1.3, 1), '#a3482f') // the fold of the lid
  a.fill(stroke([[x - s * 7, y - 13.6], [x, y - 16.4], [x + s * 8.4, y - 13.4]], 2.8, 1.5), ['#12582f', '#1f8036', '#54912f'])
}

// ---- nose and mouth ----
a.px(60, 81, '#a33f38').px(61, 82, '#76263e').px(65, 82, '#76263e').px(66, 81, '#a33f38').px(62, 79, '#fff3cf').px(63, 79, '#ffe9ba').px(62, 80, '#ffe9ba').px(63, 82, '#c95f34').px(64, 82, '#c95f34')
a.fill(ellipse(X, 88.6, 6, 3), ['#a82a45', '#dc4f55', '#ff8f78'], { v: (x, y) => (y - 85.5) * 0.2 })
a.fill(stroke([[53.6, 83.6], [57, 86.9], [X, 88.2], [70, 86.9], [73.4, 83.6]], 1.4), '#5a1230'); a.px(62, 90, '#ffd9c0').px(63, 90, '#ffd9c0').px(52, 82, '#c95f34').px(75, 82, '#c95f34').px(63, 89, '#ff8f78').px(64, 89, '#ff8f78')

// ---- the front of the hair ----
const front = [[[60, 28], [46, 32], [37, 42], [34, 54], [38, 66], [36, 76]], [[67, 28], [81, 32], [90, 42], [93, 54], [89, 66], [91, 76]]]
front.forEach((P, i) => lock(P, 10, 7, [LEAF, MOSS][i]))
// loose locks falling at the sides, thick above and thin at the tip, no two alike, with the dark between them left to show
for (const [P, w0, w1, R] of [
  [[[28, 66], [18, 71], [22, 79], [16, 86], [23, 93], [29, 90]], 9, 1.2, PLUM], [[[99, 66], [109, 71], [105, 79], [111, 85], [105, 91], [99, 88]], 9, 1.2, RUST],
  [[[31, 78], [22, 87], [25, 98], [35, 103], [41, 99]], 10, 1.4, TEAL], [[[97, 78], [105, 88], [101, 99], [92, 103], [87, 98]], 10, 1.4, PLUM],
  [[[36, 68], [27, 73], [23, 82], [29, 88], [34, 84]], 10, 1.4, LEAF], [[[92, 68], [101, 73], [98, 81], [103, 87], [97, 91]], 8, 1.2, PLUM],
  [[[35, 80], [30, 88], [34, 97], [43, 98], [46, 94]], 9, 1.4, LIME], [[[92, 78], [97, 88], [92, 97], [84, 98], [81, 94]], 10, 1.4, TEAL],
  [[[35, 62], [32, 72], [36, 81], [33, 90], [28, 92]], 8, 1.2, MOSS], [[[92, 62], [96, 72], [91, 81], [94, 90], [100, 93]], 8, 1.2, LIME],
  [[[29, 70], [25, 75], [27, 81], [32, 79]], 5, 1.2, RUST]]) lock(P, w0, w1, R)
for (const [x, y, g, n, w, R] of [[33, 73, 2.2, 10, 4, LIME], [94, 73, 0.9, 10, 4, TEAL], [24, 88, 1.9, 10, 4, LEAF], [103, 86, 1.1, 10, 4, LIME], [38, 88, 1.3, 9, 3.6, TEAL], [90, 87, 1.8, 9, 3.6, LEAF]]) leaf(x, y, g, n, w, R)
// a fringe of bramble leaves, then the ferns above it
for (const [x, y, g, n, w, R] of [[38, 58, 1.9, 15, 5, TEAL], [89, 58, 1.24, 15, 5, LIME], [38, 44, 2.0, 17, 6, LEAF], [89, 44, 1.14, 17, 6, LEAF], [46, 37, 1.95, 17, 6, LIME], [82, 37, 1.2, 17, 6, TEAL], [54, 34, 1.8, 17, 6, LEAF], [75, 34, 1.3, 17, 6, LEAF], [60, 33, 1.75, 17, 5.5, TEAL], [68, 33, 1.4, 19, 6, LIME], [50, 38, 2.1, 15, 5, MOSS], [79, 38, 1.0, 15, 5, RUST]]) leaf(x, y, g, n, w, R)
for (const [x, y, r, R, d, g] of [[37, 36, 10, RUST, 1, 2.2], [91, 36, 10, PLUM, -1, 0.9], [47, 29, 11, LEAF, 1, 2.6], [83, 28, 10, HEATHER, -1, 0.4], [59, 26, 10, LIME, 1, 3.2], [72, 26, 10, TEAL, -1, 0]]) curl(x, y, r, g, 1.35, 8, 3.2, R, d)

// ---- what grows in it ----
leaf(31, 38, 3.75, 16, 5.5, RUST); leaf(28, 47, 2.9, 13, 5, LIME); leaf(97, 36, -0.6, 15, 5.5, LIME); leaf(99, 45, 0.15, 13, 5, RUST)
leaf(65, 18, -2.4, 13, 5, TEAL); leaf(67, 18, -0.9, 13, 5, RUST)
berry(30, 44); berry(38, 48, PLUM, 0.9); berry(94, 46); berry(101, 93)
berry(72, 35, PLUM, 0.85); flower(60, 33, 3); flower(27, 95, 2.4, 0.4)
for (const [x, y, c, d] of [[17, 48, '#ffe9a0', '#f0a83c'], [111, 50, '#ffe9a0', '#f0a83c'], [35, 21, '#ffc6d0', '#de4f84'], [94, 21, '#ffe9a0', '#f0a83c'], [15, 84, '#ffc6d0', '#de4f84'], [112, 83, '#ffe9a0', '#f0a83c']]) star(x, y, c, d)
a.save(process.argv[2] || new URL('./earth.png', import.meta.url))
