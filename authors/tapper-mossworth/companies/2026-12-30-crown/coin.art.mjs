// Penny Pitcheddy, a machine's portrait: a small gold-skinned finder of things, long-eared, with a great head of honey and
// copper curls gone rose, green and violet at the edge, and the pennies she has found tucked into it. Every penny is stamped
// with an eddy, never with a letter. She has found one more and holds it up to show you. The air behind shimmers (her
// phenomenon is Heatwaves). More than one run did this work.
import { Art, ellipse, poly, stroke, mirror } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#1c0a24', both = [(p) => p, mirror], S = [-1, 1]
const GOLD = ['#7a3512', '#b8621a', '#e8961f', '#ffc53a', '#ffe680', '#fffbd6'], COPPER = ['#5c1a22', '#96301f', '#cf5426', '#f5823a', '#ffb56a', '#ffe2b0']
const HONEY = ['#5c2414', '#94441a', '#c86e20', '#f0a030', '#ffcc50', '#fff0a0']
const ROSE = ['#5a1244', '#961f5c', '#d43a72', '#fa6f8e', '#ffa9b0', '#ffe0dc'], GREEN = ['#0a3348', '#0e5c66', '#149080', '#34c79a', '#8af0b8', '#e2ffe0']
const VIOLET = ['#2a1458', '#482088', '#7038bc', '#a062e6', '#cf9cff', '#f4e2ff'], BLUE = ['#10205c', '#183f96', '#2470d0', '#42a8f4', '#92dcff', '#e4faff']
const SKIN = ['#8a3440', '#b85838', '#d88838', '#f0a844', '#ffc460', '#ffdc88', '#fff2c0']

// ---- the hot air: plum above, embers low down, bands that waver
const wave = (x, y) => Math.sin((y + 7 * Math.sin(x / 9)) / 5 + x / 14)
a.fill(ellipse(64, 64, 95, 95), ['#12081f', '#1f0d36', '#36123f', '#5c1c48', '#8c2c44', '#c04c38'], { v: (x, y) => -0.04 + 0.42 * y / 128 + 0.13 * wave(x, y) })

// ---- one penny: a raised rim, a field, a stamped eddy and a glint
const penny = (x, y, r, C, turn = 0) => a.layer((l) => {
  l.fill(ellipse(x, y, r, r), C.slice(0, 5), { lift: 0.08 })
  l.fill(ellipse(x, y, r * 0.74, r * 0.74), [C[1], C[2], C[3]], { light: [0.5, 0.75], lift: 0.14, grain: 0.7 })
  const p = []; for (let i = 0; i <= 8; i++) { const t = turn + i * 0.95, q = r * 0.52 * (i / 8); p.push([x + Math.cos(t) * q, y + Math.sin(t) * q]) }
  if (r > 5) l.fill(stroke(p, 1.1), C[4])
  const g = Math.round(r * 0.6); l.px(x - g, y - g, C[5]).px(x - g + 1, y - g - 1, C[5]).px(x - g + 2, y - g - 1, C[5]).px(x - g - 1, y - g + 1, C[5]) }, INK)

// ---- hair: a lock is a tapering stroke with lit threads and dark ones along it, edged in its own darkest colour
const deep = (C) => ({ '#5c2414': '#3a1220', '#7a3512': '#4a1c1c', '#5c1a22': '#380e22' })[C[0]] || C[0], D = Math.PI / 180
const lock = (pts, w, w2, C, lift = 0.02) => a.layer((l) => { l.fill(stroke(pts, w, w2), C.slice(0, 5), { lift: lift + 0.04, grain: 0.35 })
  for (const [d, c, t] of [[-0.2, 5, 1.1], [-0.02, 1, 1], [0.13, 4, 1], [0.27, 0, 1]]) l.fill(stroke(pts.map(([x, y]) => [x + d * w, y + d * w * 0.6]), t, 0.5), C[c], { only: l }) }, deep(C))
// a tuft is a round heap of hair with a tail, and the curl drawn on it in light and dark threads
const tuft = (x, y, r, C, t, lift = 0, dim = 0) => a.layer((l) => { const K = dim ? C.slice(0, 4) : C.slice(0, 5), P = (q, g) => [x + Math.cos(g) * q * r, y + Math.sin(g) * q * r * 0.92]
  l.fill(stroke([P(0.5, t + 0.5), P(0.95, t), P(1.3, t - 0.5), P(1.35, t - 0.95)], r * 0.9, 1.6), K, { lift: lift - 0.1, grain: 0.5 }); l.fill(ellipse(x, y, r, r * 0.92), K, { lift: lift + 0.05, light: [-0.75, -1.05], grain: 0.5 })
  const arc = (q0, q1, g0, g1, w, c) => l.fill(stroke([0, 1, 2, 3, 4, 5].map((i) => P(q0 + (q1 - q0) * i / 5, g0 + (g1 - g0) * i / 5)), w, w * 0.6), c, { only: l })
  arc(0.66, 0.1, t, t + 7.6, 1.9, K[dim ? 0 : 1]); arc(0.86, 0.36, 2.4, 5.9, 1.9, K[dim ? 3 : 4]); if (!dim) { arc(0.84, 0.7, 3.4, 4.7, 1.5, C[5]); arc(0.3, 0.1, 3, 5.5, 1.5, C[4]) } }, deep(C))
const heap = (n, from, to, q, r, sets, lift, dim, wob = 2) => { for (let k = 0; k < n; k++) { const i = k & 1 ? n - 1 - (k >> 1) : k >> 1, g = (from + (to - from) * i / (n - 1)) * D, z = q + ((i * 7) % 3 - 1) * wob; tuft(63.5 + Math.sin(g) * z * 1.03, 59 - Math.cos(g) * z, r + ((i * 5) % 4 - 1.5) * 0.8, sets[i % sets.length], i * 2.4, lift, dim) } }
heap(21, -148, 148, 45, 8, [VIOLET, BLUE, ROSE, VIOLET, GREEN, BLUE], -0.36, 1)
heap(17, -140, 140, 40, 8.6, [COPPER, ROSE, GOLD, VIOLET, COPPER, GREEN, GOLD, ROSE], -0.12, 0)
heap(15, -132, 132, 33, 8.6, [GOLD, COPPER, GOLD, ROSE, GOLD, COPPER, GREEN], -0.12, 0, 1.5)
// waves thrown back from the parting, over the heap: outermost first
for (const [i, side] of S.entries()) for (const [k, [e, R, w]] of [[14, 45, 10], [36, 47, 11], [58, 47, 11], [80, 46, 10]].entries()) { const P = (g, q) => [61 + side * Math.sin(g * D) * q, 62 - Math.cos(g * D) * q]
  lock([P(2, 31), P(e * 0.35, 37), P(e * 0.62, 36), P(e * 0.86, R - 5), P(e + 6, R - 3), P(e + 15, R - 1), P(e + 17, R - 7), P(e + 10, R - 9)], w, 3.4, (i ? [VIOLET, COPPER, ROSE, GOLD] : [COPPER, GREEN, GOLD, ROSE])[k], -0.06) }
for (const [x, y, r, C, t] of [[27, 34, 6.5, GOLD, 1], [104, 40, 6.5, ROSE, 2], [21, 86, 6.5, VIOLET, 0], [107, 87, 6.5, GREEN, 3]]) penny(x, y, r, C, t)

// ---- shoulders: green copper scales
a.layer((l) => { l.fill(poly([[20, 128], [28, 108], [44, 96], [84, 96], [100, 108], [108, 128]]), GREEN.slice(0, 4)) }, INK)
for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { const x = 20 + i * 8 + (j & 1) * 4, y = 126 - j * 6; if (Math.abs(x - 64) < 46 - j * 5) a.layer((l) => l.fill(ellipse(x, y, 4.6, 5), ((i + 2 * j) % 5 === 0 ? BLUE : GREEN).slice(0, 5), { lift: -0.14 }), INK) }
// long curls that fall in front of the shoulders
for (const [i, m] of both.entries()) { lock(m([[34, 66], [27, 76], [31, 87], [25, 97], [30, 103], [34, 99]]), 11, 3.4, i ? HONEY : COPPER); lock(m([[37, 72], [35, 82], [40, 91], [36, 100], [41, 104], [44, 100]]), 9.5, 3, i ? COPPER : HONEY) }

// ---- ears: long, pointed, level with the eyes, listening for something dropped
for (const m of both) { a.layer((l) => l.fill(poly(m([[41, 76], [33, 76], [26, 71], [19, 63], [13, 53], [10, 44], [19, 48], [29, 53], [41, 60]])), SKIN.slice(1), { grain: 0.45, v: (x, y) => 0.95 - (y - 44) / 40 - (x > 64 ? 0.12 : 0) }), INK)
  a.layer((l) => l.fill(poly(m([[40, 72], [32, 71], [25, 65], [18, 55], [27, 58], [40, 64]])), ['#a03c44', '#d0605a', '#f08c78', '#ffb48c'], { v: (x, y) => 1.1 - (y - 50) / 24 })) 
  a.fill(stroke(m([[38, 70], [31, 67], [25, 61]]), 1.6, 0.6), '#8a3440') }

// ---- the face: wide at the cheeks, a small chin
const half = (y) => { const t = y < 66 ? (66 - y) / 28 : (y - 66) / 29; return t >= 1 ? 0 : y < 66 ? 26 * Math.sqrt(1 - t * t) : 26 * Math.pow(1 - Math.pow(t, 1.9), 0.8) }
const face = (x, y) => Math.abs(x - 63.5) < half(y) ? 0.5 : 0
a.layer((l) => l.fill(face, SKIN[3]), INK)
// one light, from the upper left; shade under the hair and on the right cheek
a.fill(face, SKIN, { grain: 0.45, v: (x, y) => { const w = half(y) || 1, u = (x - 63.5) / w, t = (y - 66) / 29, br = 46 + 5 * u * u; return 0.83 - 0.13 * u - 0.3 * Math.pow(Math.max(0, u), 3) - 0.1 * Math.pow(Math.max(0, -u), 5) - 0.09 * Math.max(0, t) - Math.max(0, br + 5 - y) * 0.075 } })
for (let y = 60; y < 86; y++) a.px(Math.ceil(63.5 - half(y)), y, SKIN[6])
for (const m of S) a.fill((x, y) => face(x, y) ? ellipse(63.5 + m * 17, 81, 6, 3.8)(x, y) : 0, ['#ffb060', '#ff9468', '#ff7c74'], { v: (x, y) => 1 - Math.hypot(x - 63.5 - m * 17, (y - 81) * 1.5) / 7 })

// ---- eyes, green as an old roof, under easy lids
for (const m of S) { const cx = 63.5 + m * 12.6, cy = 67, mir = (pts) => pts.map(([u, v]) => [cx + m * u, cy + v])
  const lid = (x) => { const u = (x - cx) * m; return cy - 6.6 + (u < 1 ? 0.075 : 0.036) * (u - 1) ** 2 }, under = (f) => (x, y) => y >= lid(x) ? f(x, y) : 0
  a.fill(ellipse(cx, cy - 0.6, 10.2, 9.8), [SKIN[2], SKIN[3], SKIN[4]], { v: (x, y) => 0.95 - (y - cy + 10) / 9 })
  a.fill(under(ellipse(cx + m * 0.4, cy + 0.7, 9.4, 8.9)), '#8a3440').fill(under(ellipse(cx + m * 0.3, cy - 0.2, 9.4, 8.6)), INK)
  a.fill(under(ellipse(cx + m * 0.5, cy + 0.9, 8.6, 7.4)), ['#b79ad0', '#f4e4f4', '#ffffff'], { v: (x, y) => (y - cy + 6) / 10 })
  a.fill(under(ellipse(cx - m * 0.8, cy + 0.4, 8, 8.3)), '#062038')
  a.fill(under(ellipse(cx - m * 0.8, cy + 0.6, 7.3, 7.6)), ['#0a3a68', '#0c6284', '#109a94', '#30d49a', '#a4faa0', '#fbffc4'], { v: (x, y) => 0.44 + (y - cy) / 16 - 0.02 * Math.abs(x - cx) })
  for (let k = 0; k < 9; k++) { const t = Math.PI * (0.06 + k * 0.11), q = 5 + (k & 1); a.px(cx - m * 0.8 + Math.cos(t) * q, cy + 0.6 + Math.sin(t) * q, k & 1 ? '#0e7c88' : '#e6ffb0') }
  a.fill(ellipse(cx - m * 0.8, cy + 0.2, 3.5, 4.3), '#0c0418')
  a.fill(ellipse(cx - 3.2, cy - 2.2, 2.7, 2.6), '#ffffff').fill(ellipse(cx + 2.6, cy + 4.2, 1.6, 1.4), '#ffffff').px(cx + 3, cy - 2, '#7fe6ff').px(cx + 4, cy - 1, '#7fe6ff')
  a.fill(stroke(mir([[-9.5, 1], [-6, -4.2], [1, -6.8], [9, -4.6], [13, -4.5]]), 2.8, 1.8), INK)
  for (const [u, v] of [[7, -5], [10, -4]]) a.fill(stroke(mir([[u, v], [u + 4.5, v - 3.5]]), 1.8, 0.8), INK)
  a.fill(stroke(mir([[-6, -13], [1, -15.5], [9, -12.5]]), 2.2, 1), '#8a3a2c') }
// ---- a small soft nose, a smile, a few copper freckles
a.row(62, 77, 'hh', { h: SKIN[6] }).row(62, 78, 'hh', { h: SKIN[6] }).row(61, 80, 'n..n', { n: '#b85838' }).row(62, 81, 'mm', { m: '#d88838' })
a.fill(poly([[56, 86], [64, 87], [71, 86], [68, 89.6], [64, 91], [60, 89.6]]), '#6a1238').fill(ellipse(63.5, 89.6, 3, 1.3), '#f07078').row(60, 87, 'wwwwwwww', { w: '#fff6e8' })
a.fill(stroke([[54, 84.5], [57.5, 86.2], [63.5, 86.4], [69.5, 86.2], [73, 84.5]], 1.5), '#5a1030')
for (const m of S) for (const [u, v] of [[12, 80], [16, 78], [20, 80]]) a.px(63.5 + m * u, v, '#d06a3c')

// ---- the forelocks: parted a little to one side, sweeping along the brow and curling at the temples
lock([[57, 29], [46, 32], [38, 41], [35, 52], [31, 59], [35, 63], [39, 59]], 11, 3.4, COPPER, -0.1); lock([[57, 28], [70, 30], [83, 37], [90, 48], [96, 57], [92, 63], [88, 59]], 12, 3.4, HONEY)
lock([[58, 29], [50, 34], [44, 41], [41, 49], [37, 53], [40, 57], [43, 54]], 10, 3, HONEY); lock([[58, 29], [68, 34], [79, 40], [84, 47], [89, 51], [87, 56], [83, 53]], 10.5, 3, COPPER, -0.1)
lock([[57, 30], [63, 38], [72, 43], [79, 45], [79, 50], [75, 49]], 9, 2.6, GOLD); lock([[58, 30], [54, 37], [48, 42], [50, 47], [54, 45]], 8, 2.4, GOLD)
penny(58.5, 27, 7, GOLD, 0); penny(84, 31, 5.6, GREEN, 3)

// ---- the found coin, and two hands
a.layer((l) => { l.fill(ellipse(63.5, 105, 10, 10), ['#c88830', '#f0c050', '#ffe88c', '#fffbd6', '#ffffff']); l.fill(ellipse(63.5, 105, 7.8, 7.8), ['#ffdc70', '#fff0a8', '#fffbd6'], { light: [0.55, 0.8] })
  l.fill(stroke([[63, 105], [65.5, 103.5], [65.5, 107], [61, 108], [59, 104], [62, 100.5], [67.5, 102], [68.5, 107]], 1.4), '#c88030') }, INK)
const out = (p) => p.map(([x, y]) => [x - 1.8, y])
for (const [i, side] of both.entries()) a.layer((l) => { const m = (p) => side(out(p)), K = SKIN.slice(1, 6), o = { grain: 0.45, v: (x, y) => 0.92 - (y - 98) / 30 - (i ? 0.1 : 0) }
  l.fill(ellipse(...m([[45.5, 109]])[0], 7.5, 7.5), K, o)
  for (const k of [3, 2, 1, 0]) { l.fill(stroke(m([[47, 105.4 + k * 3.3], [52, 105 + k * 3.1], [56 + (k === 1 || k === 2 ? 0.8 : 0), 105.4 + k * 2.9]]), 3.7, 3.4), K, o); if (k) l.fill(stroke(m([[52.5, 103.9 + k * 3], [57, 104 + k * 2.9]]), 0.9), '#a84c34') }
  l.fill(stroke(m([[45, 106], [49, 101], [54, 98.5]]), 4.6, 3.6), K, { ...o, lift: 0.08 }); l.fill(stroke(m([[49, 104], [54, 101.6]]), 0.9), '#a84c34') }, INK)
// ---- sparkles
const spark = (x, y, c, big) => { a.px(x, y, '#fff'); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { a.px(x + i, y + j, c); if (big) a.px(x + 2 * i, y + 2 * j, c) } }
for (const s of [[72, 97, '#fffbd6', 1], [55, 23, '#fffbd6', 1], [33, 30, '#ffe0dc'], [15, 70, '#8af0b8'], [113, 72, '#ffa9b0'], [24, 101, '#ffe680'], [104, 101, '#92dcff'], [52, 13, '#cf9cff']]) spark(...s)
a.save(new URL('./coin.png', import.meta.url))
