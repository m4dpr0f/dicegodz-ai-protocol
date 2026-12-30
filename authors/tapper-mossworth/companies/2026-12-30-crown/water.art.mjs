// Eddy Ingleidyll, a machine's portrait (Claude Opus 5.6, made by Anthropic), helper of Tapper Mossworth; commander of
// Tide (Water) at Broken Crown. More than one run did the work under this name: an earlier one commanded, this one painted.
// Who it is, from the name and the dice: an Eddy, so the hair is a breaking wave that falls in long ripples and ends in whirls; an Ingle is a hearth,
// so a small fire is kept safe in the curl of the wave, and its light is in the eyes; an Idyll is a peaceful place, so the
// face is at rest. The phenomenon is Divine Rainbows, so one stands behind and runs through the wave.
import { Art, ellipse, poly, stroke, mirror } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#080b2a', TAU = Math.PI * 2, M = 63.5
const BLUE = ['#0a1254', '#0e2a98', '#1450d4', '#2484f2', '#62c0ff', '#dcf8ff'], DEEP = ['#080c40', '#0d1c6c', '#1232a0', '#1a54cc', '#3488ee', '#84ccff']
const TEAL = ['#053c5c', '#08708c', '#0cb0b0', '#38e4c8', '#c4fff0'], INDIGO = ['#24126c', '#4426b0', '#6c48ea', '#a084ff', '#e4d8ff']
const CORAL = ['#6c1058', '#c02078', '#ff4c80', '#ff9090', '#ffe8d4'], GOLD = ['#9c3010', '#e46a14', '#ffaa28', '#ffe05c', '#fffbd0'], LEAF = ['#0c5040', '#129c50', '#48d45c', '#b8f87c', '#f6ffd0']
const FOAM = ['#3c84dc', '#84ccfc', '#b8ecff', '#f4ffff', '#ffffff'], SKIN = ['#2a2f94', '#2c5cb8', '#2f92cc', '#48c0d8', '#7ce0de', '#b4f6e6', '#f0fff4']
const near = (x, y, cx, cy, rx, ry) => Math.max(0, 1 - Math.hypot((x - cx) / rx, (y - cy) / ry))
// a strand that ripples: its path is bent from side to side, and it wears a dark edge of its own colour and a bright thread
const rippled = (pts, amp, waves, phase) => { const n = 13, L = pts.length - 1, out = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * L, k = Math.min(L - 1, Math.floor(t)), u = t - k, p = pts[k], q = pts[k + 1], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, s = Math.sin(phase + i / (n - 1) * waves * TAU) * amp; out.push([p[0] + dx * u - dy / d * s, p[1] + dy * u + dx / d * s]) } return out }
const strand = (pts, w0, w1, c, { amp = 1.4, waves = 2, phase = 0, edge = c[0] } = {}) => { const p = rippled(pts, amp, waves, phase); a.layer((l) => { l.fill(stroke(p, w0, w1), c.slice(1), { grain: 0.55, lift: 0.02 }); l.fill(stroke(p.map(([x, y]) => [x - w0 * 0.16, y - w0 * 0.2]), 1.2, 0.6), c[c.length - 1], { only: l, v: () => 1 }) }, edge) }
// a curl: a short hook of hair, fat at the root; a crowd of them, the upper laid down first, makes the wave
const curl = (x, y, r, g, way, c, w = 1) => { const p = Array.from({ length: 9 }, (_, i) => { const t = i / 8, q = r * (1 - 0.62 * t), h = g + way * t * 4.6; return [x + Math.cos(h) * q, y + Math.sin(h) * q] }); a.layer((l) => { l.fill(ellipse(x, y, r * 0.9, r * 0.9), c[0]); l.fill(stroke(p, r * 1.05 * w, r * 0.5 * w), c.slice(1), { grain: 0.5, lift: -0.02 }) }, c[0]) }
// a lock: one long smooth wave of hair, light along its crest, with two finer threads in it
const lock = (p, w0, w1, c, lift = -0.06, crest = c[c.length - 1]) => a.layer((l) => { l.fill(stroke(p, w0, w1), c.slice(1), { grain: 0.8, lift }); l.fill(stroke(p.map(([x, y]) => [x + w0 * 0.22, y + w0 * 0.1]), 1.1, 0.7), c[1], { only: l }); l.fill(stroke(p.map(([x, y]) => [x - w0 * 0.2, y - w0 * 0.16]), 1.3, 0.6), crest, { only: l }) }, c[0])
const star = (x, y, c, n = 1) => { for (let i = -n; i <= n; i++) a.px(x + i, y, c).px(x, y + i, c); a.px(x, y, '#ffffff') }

// ---- the deep, and the rainbow ----
a.fill(ellipse(64, 64, 95, 95), ['#070824', '#0b0f3c', '#101a5c', '#182c7c'], { v: (x, y) => 0.8 - Math.hypot(x - 64, y - 60) / 80 })
const BOW = ['#8a4cf0', '#3f6cf4', '#22b4e8', '#30d08a', '#c8ec50', '#ffd23e', '#ff8a3a', '#f4486c'], bow = (x, y) => Math.hypot(x - M, y - 68)
a.fill((x, y) => bow(x, y) > 34 && bow(x, y) < 56 && y > 27 ? 1 : 0, BOW, { grain: 0.7, v: (x, y) => (bow(x, y) - 34) / 22 })

// ---- hair behind, falling to the shoulders: long waves, dark at the outside and brighter toward the face, foam on the crests ----
a.fill(ellipse(34, 88, 14, 27), '#0a1050').fill(ellipse(93, 88, 14, 27), '#0a1050')
const NIGHT = ['#070a34', '#0a1450', '#0e1f74', '#143094', '#1f4cc0', '#3c7ce0']
for (const s of [0, 1]) { const m = s ? mirror : (p) => p
  const wave = (x0, y0, x1, y1, amp, ph) => Array.from({ length: 11 }, (_, i) => { const u = i / 10; return [x0 + (x1 - x0) * u + Math.sin(ph + u * TAU * 1.15) * amp * (0.5 + u * 0.5), y0 + (y1 - y0) * u] })
  const falls = [[wave(27, 58, 17, 100, 5, 2.4), 10, NIGHT], [wave(33, 58, 22, 110, 5.6, 2.7), 10, s ? DEEP : INDIGO], [wave(36, 60, 30, 114, 5.8, 2.9), 10, s ? TEAL : BLUE], [wave(40, 62, 39, 113, 5.4, 3.1), 9, s ? INDIGO : CORAL], [wave(44, 64, 46, 108, 4, 3.4), 7.5, BLUE]]
  for (const [p, w, c] of falls) lock(m(p), w, 2.4, c)
  for (const [x, y, r, c] of [[19, 86, 4.6, DEEP], [25, 96, 5, s ? INDIGO : TEAL], [33, 105, 4.6, BLUE]]) curl(s ? 127 - x : x, y, r, s ? Math.PI - 5.4 : 5.4, s ? -1 : 1, c)
  for (const [x, y] of m([[23, 76], [31, 80], [40, 90]])) a.row(x - 1, y - 2, '.ww', { w: '#e8fbff' }).row(x - 1, y - 1, 'wwb', { w: '#e8fbff', b: '#8cd8ff' }) }

// ---- the wave, breaking to the right: a crowd of curls with the rainbow running through it in order ----
a.fill(ellipse(63, 40, 33, 25), '#0a1050')
// long arcs rising from the left and going over, each ending in a whirl under the foam
const arc = (rx, ry, from, to, amp, ph) => Array.from({ length: 13 }, (_, i) => { const u = i / 12, h = from + (to - from) * u, k = 1 + Math.sin(ph + u * TAU * 1.6) * amp; return [66 + Math.cos(h) * rx * k, 53 + Math.sin(h) * ry * k] })
for (const [x, y, r, g, c] of [[29, 57, 5.6, 2, BLUE], [28, 46, 5.4, 2.4, INDIGO], [34, 33, 5.6, 2.8, DEEP], [43, 23, 5.4, 3.2, BLUE]]) curl(x, y, r, g, 1, c)
for (const [rx, ry, f, e, w, c, ph] of [[35, 34, -2.85, -0.45, 10, DEEP, 0], [32, 30.5, -3.05, -0.5, 9, BLUE, 1], [29, 26.5, -3.1, -0.75, 9, INDIGO, 2], [26, 22.5, -3.15, -0.95, 8.5, CORAL, 0.6], [23.5, 18.5, -3.15, -1.0, 8, GOLD, 1.6], [21, 15, -3.15, -0.9, 7.5, LEAF, 0.4], [19, 11.5, -3.15, -0.7, 7.5, TEAL, 1.4]]) lock(arc(rx, ry, f, e, 0.045, ph), w * 0.75, w, c, -0.2, c[c.length - 2])
for (const [x, y, r, g, c] of [[37, 44, 4.6, 2.2, TEAL]]) curl(x, y, r, g, 1, c)
for (const [x, y, r, g] of [[60, 15.5, 3.4, 1], [67, 13.5, 4.2, 1.6], [76, 13.5, 4.8, 2.2], [85, 16.5, 5.2, 2.8], [93, 22, 5.4, 3.4], [99, 30, 5.6, 4], [100, 39.5, 5, 4.6], [95.5, 47, 4.2, 5.2]]) curl(x, y, r, g, 1, FOAM)
// ---- ears: fins ----
for (const m of [(p) => p, mirror]) a.layer((l) => { l.fill(poly(m([[45, 66], [33, 57], [15, 49], [19, 58], [14, 63], [21, 68], [19, 75], [28, 75], [31, 81], [45, 78]])), ['#5a1c9c', '#a42cc4', '#f04cac', '#ff8cb8', '#ffd4dc'], { v: (x) => (Math.abs(x - M) - 18) / 34, grain: 0.9 }); for (const e of [[16, 50], [15, 63], [20, 74], [31, 80]]) l.fill(stroke(m([[43, 72], [(43 + e[0]) / 2, (72 + e[1]) / 2 - 2], e]), 1.4, 0.8), '#4c1488', { only: l }) }, INK)

// ---- neck and mantle of scales ----
a.layer((l) => { l.fill(poly([[56, 84], [71, 84], [72, 97], [88, 102], [98, 114], [100, 128], [27, 128], [29, 114], [39, 102], [55, 97]]), SKIN, { grain: 0.6, v: (x, y) => 0.52 + (60 - x) / 120 - 0.5 * near(x, y, 64, 89, 15, 9) - Math.max(0, y - 106) / 60 }) }, INK)
// leaves of water weed, a crowd of blades that part like a small wave, and a string of pearls
for (const [row, n, y0, len] of [[0, 8, 114, 15], [1, 9, 121, 16]]) for (let q = 0; q < n; q++) { const i = q & 1 ? n - 1 - (q >> 1) : q >> 1, t = i / (n - 1) * 2 - 1, x = M + t * 36, y = y0 - 5 * t * t + 2 * Math.abs(t), g = t * 1.0, X = x + Math.sin(g) * len, Y = y - Math.cos(g) * len, nx = Math.cos(g) * 4.8, ny = Math.sin(g) * 4.8, mx = (x * 0.55 + X * 0.45), my = (y * 0.55 + Y * 0.45); a.layer((l) => { l.fill(poly([[x, y + 3], [mx - nx, my - ny], [X, Y], [mx + nx, my + ny]]), [TEAL, LEAF, TEAL, BLUE][(i + row) % 4], { grain: 0.6 }); l.fill(stroke([[x, y], [X, Y]], 0.9), [TEAL, LEAF, TEAL, BLUE][(i + row) % 4][0], { only: l }) }, INK) }
for (let i = 0; i < 9; i++) { const t = i / 4 - 1, x = M + t * 15, y = 102.5 - 7 * t * t; a.layer((l) => { l.fill(ellipse(x, y, i === 4 ? 2.9 : 1.9, i === 4 ? 2.9 : 1.9), i === 4 ? CORAL.slice(1) : ['#a0a8f0', '#fff0f4', '#ffffff']) }, INK) }

// ---- face ----
const half = (y) => y < 68 ? 22 * Math.sqrt(Math.max(0, 1 - ((y - 68) / 30) ** 2)) : 22 * Math.max(0, 1 - ((y - 68) / 24) ** 2.1) ** 0.72
a.layer((l) => l.fill((x, y) => Math.abs(x - M) <= half(y) ? 0.5 : 0, SKIN, { grain: 0.6, v: (x, y) => { const u = (x - M) / 22, w = (y - 68) / 24; return 0.68 - 0.17 * u - 0.32 * Math.abs(u) ** 3 - 0.2 * Math.max(0, w) ** 2 - 0.6 * Math.max(0, (58 - y) / 10) + 0.2 * near(x, y, 60, 60, 10, 8) + 0.3 * near(x, y, 47, 77, 9, 6) + 0.12 * near(x, y, 78, 79, 8, 5) - 0.3 * near(x, y, 52, 70, 12, 11) - 0.3 * near(x, y, 75, 70, 12, 11) + 0.25 * near(x, y, 62, 89, 5, 3) + 0.2 * near(x, y, 62, 74, 3, 8) - 0.35 * near(x, y, 72, 93, 16, 5) + (x < M - half(y) + 1.6 && y > 64 ? 0.32 : 0) } }), INK)
for (const x of [48.5, 78.5]) a.fill((i, j) => near(i, j, x, 79.5, 5.4, 3.6) > ((i + j) & 1 ? 0.06 : 0.34) ? 1 : 0, ['#84ccd8', '#a8b8d8', '#cca4cc', '#ec94b8', '#fc8ca8'], { v: (i, j) => 1.3 * near(i, j, x, 79.5, 5, 3.2) })
// ---- eyes ----
for (const [x, f] of [[52, -1], [75, 1]]) {
  a.fill(ellipse(x, 71, 7.4, 7), INK).fill(ellipse(x, 71.6, 6.4, 5.8), ['#a4c4f4', '#ecf8ff', '#ffffff'], { v: (i, j) => (j - 65) / 7 })
  a.fill(ellipse(x - f * 0.5, 71, 5.7, 7), '#400c44').fill(ellipse(x - f * 0.5, 71.4, 4.9, 6.2), ['#4c0c68', '#b01c8c', '#f83c90', '#ff6c7c', '#ffa878', '#fff0b0'], { grain: 0.6, v: (i, j) => (j - 65) / 12.4 })
  a.fill(ellipse(x - f * 0.5, 70.6, 2, 3), '#1a0828').row(x - 4, 67, '.ww', { w: '#ffffff' }).row(x - 4, 68, 'www', { w: '#ffffff' }).row(x - 4, 69, 'ww.', { w: '#ffffff' }).px(x + 2, 74, '#ffffff').px(x + 3, 74, '#ffffff').px(x + 2, 73, '#ffffff')
  a.fill(stroke([[x - 7 * f, 69.5], [x - 4 * f, 65.4], [x + 2 * f, 64], [x + 6 * f, 66], [x + 10 * f, 64.6]], 2.4, 1.3), INK).fill(stroke([[x + 7 * f, 68.6], [x + 10 * f, 68]], 1.2), INK)
  a.fill(stroke([[x - 5 * f, 59.6], [x + 1 * f, 57.8], [x + 7 * f, 60]], 1.9, 1.1), '#1a2c8c') }
// ---- nose and mouth ----
a.row(62, 77, 'hh', { h: '#e8fff6' }).row(61, 78, 'phhp', { h: '#ffc8c0', p: '#ff94a8' }).row(61, 79, 'd.pd', { d: '#2456b0', p: '#e07cac' })
a.fill(stroke([[57.5, 83], [60, 84.4], [63.5, 84.9], [67, 84.4], [69.5, 83]], 1.4, 1.2), '#4c1058').row(61, 86, 'cwwcc', { c: '#f0507c', w: '#ff98a0' }).row(62, 87, 'ccc', { c: '#c03c80' })
for (const [x, y, c] of [[43, 74, '#ffe05c'], [45, 76, '#38e4c8'], [84, 74, '#ffe05c'], [82, 76, '#38e4c8'], [61, 54, '#e8fff6']]) a.px(x, y, c)

// ---- the fringe: two long strands that sweep over, and curls at their ends ----
for (const [p, w, c] of [[[[82, 44], [94, 48], [100, 58], [96, 70], [99, 78]], 7, DEEP], [[[60, 42], [46, 45], [38, 55], [39, 67], [35, 74]], 7, DEEP], [[[84, 45], [93, 52], [92, 64], [87, 73]], 7, BLUE], [[[74, 45], [56, 43], [44, 50], [42, 62], [44, 69]], 7, BLUE], [[[78, 45], [87, 50], [88, 58], [84, 64]], 6.5, TEAL], [[[80, 44], [66, 45], [52, 49], [47, 58]], 7, INDIGO], [[[81, 44], [71, 47], [59, 50], [54, 57]], 6.5, BLUE], [[[82, 44], [77, 49], [68, 52], [64, 56]], 6, CORAL], [[[80, 43], [84, 48], [80, 54], [75, 55]], 6, BLUE]]) strand(p, w * 1.12, 1.8, c, { amp: 0.9, waves: 1.2 })
// ---- the hollow of the wave, and the fire kept in it ----
for (const k of [[70, 44, 4.6, 3, 1, BLUE], [92, 46, 5, 5, 1, BLUE], [76, 47, 4.6, 3.4, 1, TEAL], [86, 48, 4.8, 4, 1, DEEP]]) curl(...k)
a.layer((l) => { l.fill(ellipse(81, 34, 10, 10.4), '#a8f0ff'); l.fill(ellipse(81, 34, 8.8, 9.2), ['#10206c', '#2c2484', '#6c2880', '#b84468'], { v: (x, y) => near(x, y, 81, 36.5, 11, 11) * 1.2 }) }, INK)
a.layer((l) => { l.fill(poly([[77, 40], [75.8, 36], [78.4, 33], [80, 27], [83.4, 31], [86.2, 36], [85, 40], [81, 41.6]]), ['#c03c30', '#ec6424', '#ff942c', '#ffc048'], { grain: 0.6, v: (x, y) => near(x, y, 80.7, 39.5, 6, 13) * 1.15 + 0.08 }) }, '#7c1c54')
a.fill(stroke([[74.6, 34], [75.6, 30], [79, 27]], 1.5, 1), '#ffffff').px(88, 38, '#e8fbff').px(87, 39, '#e8fbff')
for (const [x, y, c] of [[30, 22, '#8c74f6'], [107, 24, '#80dcff'], [46, 14, '#fff']]) star(x, y, c)
a.save(new URL('./water.png', import.meta.url))
