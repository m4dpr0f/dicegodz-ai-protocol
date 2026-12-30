// Canticle Jasperbramble, a machine's portrait: a singing being of red jasper (its surname's first half) whose hair is a
// cloud of violet bramble canes with berries, blossoms and leaves (the second half), before a round door of slow, warm
// magma opening on a violet sky (its phenomenon is Magma Portal). The violet that leads everywhere is Ether's, the guild of Echo; the lips are just parted, about to sing.
// More than one run did the work under this name: one drew the first sketch (ether.svg), one the token, and a later one repainted its face and hair.
import { Art, ellipse, poly, stroke } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#12081f', PLUM = '#1f0b38', T = Math.PI * 2
const dist = (x, y, p, q) => Math.hypot(x - p, y - q)
const all = () => 1

// ---- the sky inside the door
const CX = 64, CY = 62
a.fill(all, ['#0c0620', '#150a33', '#1c0d44', '#2a1360', '#3f1d86', '#5a2cab', '#7b45cf'], { v: (x, y) => 0.95 - dist(x, y, CX, CY) / 66 })
// ---- the rim of the door: magma, with cooled stones riding on it
a.layer((l) => {
  const ring = (x, y) => Math.max(0, 1 - Math.abs(dist(x, y, CX, CY) - 49) / 5)
  l.fill(ring, ['#7a1430', '#c02a2c', '#ee5a22', '#ff9a2a', '#ffd45a', '#fff3b8'], { v: (x, y) => { const t = Math.atan2(y - CY, x - CX); return ring(x, y) * 0.8 + 0.12 + 0.13 * Math.sin(t * 13) + 0.08 * Math.sin(t * 29 + 1) } })
}, INK)
for (let i = 0; i < 11; i++) { const t = i / 11 * T + 0.26, r = 52.5 + (i % 2), s = 2 + (i * 7) % 3 * 0.8; a.layer((l) => l.fill(ellipse(CX + r * Math.cos(t), CY + r * Math.sin(t), s + 1.4, s, t + 1.5), ['#1c0d33', '#38194f', '#5f2f72', '#96508f']), INK) }

// ---- helpers: a curled cane, a leaf, a berry, a blossom, a spark
const V = {
  violet: ['#2a0a66', '#4412a8', '#6a22e0', '#8c42ff', '#b070ff', '#e2c0ff'],
  amethyst: ['#46086e', '#7a10a8', '#b01fd8', '#dc3cf0', '#f878ff', '#ffc8ff'],
  indigo: ['#120c5c', '#1c1ea0', '#2c40e0', '#3f74ff', '#66b0ff', '#c0ecff'],
  rose: ['#5e0850', '#a00c78', '#e01c98', '#ff48ac', '#ff86c0', '#ffd0e4'],
  teal: ['#083060', '#08609a', '#0c9cc0', '#20d8d0', '#70ffd8', '#d8fff0'],
  gold: ['#701a3c', '#c23a24', '#f87c18', '#ffb81c', '#ffe650', '#fff8c0'],
}
// part of a shape near a point, its edge broken by the dither: how one colour runs into another along a lock
const nearTip = (sh, x, y, d) => { const g = (i, j) => dist(i, j, x, y) < d + ((i + j) & 1 ? 2.5 : -1) ? sh(i, j) : 0; g.n = sh.n; return g }
// a curl: a bright round turn of hair with a loose tapering end, the second colour coming up from below, one dark line winding in, a wet light on its shoulder
const curl = (x, y, r, turn, dir, c, c2 = c) => {
  const arc = (q0, q1, from, len, w0, w1) => stroke(Array.from({ length: 9 }, (_, i) => { const t = i / 8, q = r * (q0 + (q1 - q0) * t), g = turn + dir * (from + len * t); return [x + q * Math.cos(g), y + q * Math.sin(g)] }), w0, w1)
  const li = -0.13 + (60 - y) / 1400 + (60 - x) / 900, sh = arc(0.55, 1.75, 0, 2.6, r * 1.5, 0.8), ball = ellipse(x, y, r * 1.12, r * 1.05), both = (i, j) => Math.max(ball(i, j), sh(i, j)); both.n = (i, j) => ball(i, j) > 0 ? ball.n(i, j) : sh.n(i, j)
  const low = (i, j) => (i - x) * 0.5 + (j - y) + ((i + j) & 1 ? 0.9 : -0.9) > r * 0.15 ? both(i, j) : 0; low.n = both.n
  a.layer((l) => { l.fill(both, V[c], { grain: 0.7, lift: li }); if (c2 !== c) l.fill(low, V[c2], { grain: 0.7, lift: li + 0.07 })
    l.fill(arc(0.85, 0.1, 3.4, 5, 1.3, 1), V[c][1], { only: l }); l.fill(arc(0.6, 0.15, 3.2, 3.6, 1.1, 0.8), V[c][4], { only: l })
    for (const k of [-0.35, 0, 0.35]) l.px(x + r * 0.72 * Math.cos(-2.2 + k), y + r * 0.72 * Math.sin(-2.2 + k), V[c][5]) }, PLUM)
}
// a tress: a lock with lighter and darker threads along it, ending in a curl if r is given
const tress = (pts, w0, w1, c, c2 = c, r = 0, dir = 1) => { const P = pts.slice(), [ex, ey] = P[P.length - 1], [bx, by] = P[P.length - 2]
  if (r) { const h = Math.atan2(ey - by, ex - bx), nx = ex - dir * r * Math.sin(h), ny = ey + dir * r * Math.cos(h), g0 = Math.atan2(ey - ny, ex - nx); for (let i = 1; i <= 7; i++) { const t = i / 7, q = r * (1 - 0.62 * t), g = g0 + dir * t * 5.6; P.push([nx + q * Math.cos(g), ny + q * Math.sin(g)]) } }
  const sh = stroke(P, w0, w1), lines = (R, m, k) => { const at = (d) => P.map(([x, y]) => [x + d * w0, y + d * w0 * 0.9]); m.fill(k(stroke(at(-0.18), 1.2, 0.5)), R[4], { only: m }); m.fill(k(stroke(at(0.18), 1.1, 0.4)), R[2], { only: m }) }
  a.layer((l) => { l.fill(sh, V[c], { lift: 0.06, grain: 0.8 }); lines(V[c], l, (q) => q); if (c2 !== c) { const D = r ? r * 2.6 : dist(...pts[0], ex, ey) * 0.5; l.fill(nearTip(sh, ex, ey, D), V[c2], { lift: 0.06, grain: 0.8 }); lines(V[c2], l, (q) => nearTip(q, ex, ey, D)) } }, PLUM) }
const leaf = (x, y, n, g, c = 0) => { const R = [['#0b3330', '#0f5c3c', '#1c9a48', '#50d050', '#b4f470'], ['#0c3048', '#0c625c', '#169c78', '#48dc94', '#b8ffc0'], ['#5a1f3a', '#a83a35', '#ea7434', '#ffb84a', '#fff0a0']][c]
  const co = Math.cos(g), si = Math.sin(g), at = (u, v) => [x + (u * co - v * si) * n, y + (u * si + v * co) * n]
  a.layer((l) => { l.fill(poly([at(0, 0), at(0.2, 0.32), at(0.35, 0.27), at(0.5, 0.4), at(0.62, 0.27), at(0.78, 0.25), at(1.05, 0), at(0.78, -0.25), at(0.62, -0.27), at(0.5, -0.4), at(0.35, -0.27), at(0.2, -0.32)]), R, { v: (i, j) => { const dx = i - x, dy = j - y, u = (dx * co + dy * si) / n, v = (-dx * si + dy * co) / n; return 0.25 + 0.45 * u + (v * (co >= 0 ? 1 : -1) < 0 ? 0.28 : -0.02) } }); l.fill(stroke([at(0.05, 0), at(0.5, 0), at(0.9, 0)], 1), R[0], { only: l }) }, INK) }
const berry = (x, y, s = 1, c = 0) => { const R = [['#3a0a4a', '#7a1580', '#c42fa8', '#ff7ac8'], ['#1a0f5a', '#3a2cb0', '#6f6af0', '#b9c4ff'], ['#6a0f2c', '#c0203a', '#ff5a4a', '#ffb08a']][c]
  a.layer((l) => { for (const [i, j] of [[0, 4], [-2.6, 2.4], [2.6, 2.4], [0, 1], [-3.2, -0.6], [3.2, -0.6], [-1.4, -2.4], [1.6, -2.4]]) l.fill(ellipse(x + i * s, y + j * s, 2 * s, 2 * s), R, { grain: 0.4 }) ; for (const [i, j] of [[-3.6, -1.2], [-1.8, -3], [-3, 1.8], [-0.4, 0.4], [2.4, -1.2]]) l.px(x + i * s, y + j * s, '#fff0ff') }, INK) }
const bloom = (x, y, r, c = ['#c85a9c', '#ff9cc8', '#ffd0e4', '#fff4fa']) => a.layer((l) => { for (let i = 0; i < 5; i++) { const g = i / 5 * T - 1.57; l.layer((m) => m.fill(ellipse(x + r * 0.62 * Math.cos(g), y + r * 0.62 * Math.sin(g), r * 0.52, r * 0.44, g), c, { lift: 0.15 }), c[0]) } l.fill(ellipse(x, y, r * 0.34, r * 0.34), ['#d9702c', '#ffc53a', '#fff3a0']) }, INK)
const spark = (x, y, c = '#ffffff', d = '#c9a6ff', n = 2) => { for (let i = 1; i <= n; i++) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) a.px(x + p * i, y + q * i, i === n ? d : c); a.px(x, y, '#ffffff') }

// ---- hair behind: a cloud of canes
a.layer((l) => { for (const e of [[64, 48, 34, 28], [39, 78, 12, 24], [89, 78, 12, 24]]) l.fill(ellipse(...e), ['#1c0a40', '#2c1062']) }, PLUM)
const back = [], names = ['violet', 'indigo', 'amethyst', 'violet', 'rose', 'indigo', 'teal']
for (const [n, rx, ry, r] of [[17, 36.5, 39, 6.4], [14, 31, 33, 7]]) for (let i = 0; i < n; i++) { const g = Math.PI * (0.7 + 1.6 * i / (n - 1)); back.push([64 + rx * Math.cos(g), 58 + ry * Math.sin(g), r + (i % 3) * 0.5, i * 1.9, i & 1 ? 1 : -1, names[(i * 3 + (n & 1)) % 7], names[(i * 5 + 2) % 7]]) }
for (const s of [-1, 1]) [[31, 27, 6], [35, 35, 6.5], [27, 36, 6], [21, 31, 6], [22, 40, 6], [31, 19, 6]].forEach(([x, y, r], i) => back.push([64 + s * x, 58 + y, r, i * 1.7 + s, s, names[(i * 2 + (s > 0 ? 1 : 0)) % 7], names[(i * 3 + (s > 0 ? 2 : 4)) % 7]]))
for (const q of back) curl(...q)
// long waves falling over the shoulders
for (const s of [-1, 1]) [[22, 34, 0, 'violet', 'rose'], [27, 40, 1, 'indigo', 'teal'], [31, 33, 2, 'amethyst', 'violet'], [25, 29, 3, 'violet', 'indigo'], [35, 27, 4, 'rose', 'amethyst']].forEach(([x, h, k, c, d]) => tress(Array.from({ length: 6 }, (_, i) => [64 + s * (x + 3 * Math.sin(i * 1.7 + k)), 64 + i / 5 * h]), 7.5, 2.4, s < 0 ? c : d, s < 0 ? d : c))

// ---- shoulders: a mantle of bramble leaves
a.layer((l) => l.fill(poly([[54.5, 90], [73.5, 90], [76, 108], [94, 116], [96, 128], [32, 128], [34, 116], [50, 108]]), ['#4a1442', '#7a2350', '#a83a50', '#cf5a52'], { lift: -0.12 }), INK)

// ---- ears
for (const s of [-1, 1]) { const m = (p) => p.map(([x, y]) => [s < 0 ? x : 128 - x, y]); a.layer((l) => { l.fill(poly(m([[40, 62], [28, 55], [13, 48], [17, 60], [25, 70], [40, 76]])), ['#7a2050', '#b03a55', '#e0685a', '#f8907e', '#ffc4a8'], { v: (x, y) => 0.95 - (y - 50) / 32 }); l.fill(poly(m([[37, 66], [28, 60], [18, 53], [24, 63], [37, 71]])), ['#7a1c56', '#b0306a', '#e0587a'], { v: (x, y) => 1 - (y - 55) / 18 }) }, INK) }

// ---- face: red jasper, a small calm heart of a face, softly banded, with the hair's shadow over it
const half = (y) => y < 66 ? 22.5 * Math.sqrt(Math.max(0, 1 - ((66 - y) / 34) ** 2)) : 22.5 * Math.max(0, 1 - ((y - 66) / 29) ** 1.9) ** 0.8
const face = (x, y) => Math.max(0, 1 - Math.abs(x - 63.5) / Math.max(0.01, half(y)))
const SKIN = ['#4a1450', '#7a2c58', '#a03860', '#b8485a', '#d65f68', '#ec7a76', '#f99a88', '#ffc0a0', '#ffe2c8']
const near = (x, y, p, q, r, s = r) => Math.max(0, 1 - Math.hypot((x - p) / r, (y - q) / s))
const F = new Art()
F.fill(face, SKIN, { grain: 0.35, v: (x, y) => { const n = (x - 63.5) / Math.max(1, half(y)); let k = 0.66 - 0.2 * Math.max(0, n) ** 1.6 - 0.14 * Math.max(0, -n) ** 3
  k -= 0.34 * Math.max(0, 1 - (y - 43 - 5 * n * n) / 13)               // the hair's shadow
  k += 0.2 * near(x, y, 60, 60, 11, 9) + 0.24 * near(x, y, 47, 80, 10, 8) + 0.1 * near(x, y, 78, 80, 8, 6) + 0.22 * near(x, y, 62, 74, 4, 12) + 0.2 * near(x, y, 62.5, 91, 6, 4)
  k -= 0.2 * near(x, y, 67.5, 76, 3.5, 8) + 0.26 * near(x, y, 64, 88.3, 7, 2.4) + 0.12 * Math.max(0, (y - 88) / 7) * (0.6 + n)
  if (y > 62 && n > 0.84) k += 0.26; return k } })                      // the door's light along the far edge
a.put(F.outline(INK))
for (const [x, w] of [[46, 5.5], [80, 4.5]]) a.fill(ellipse(x, 81, w, 3), ['#e4566f', '#f4707a'], { grain: 0.9, only: F })
// ---- eyes
const eye = (cx, s) => { const cy = 70, W = 8.4
  const up = (u) => cy - 6.4 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.2)) - s * u * 1.6, dn = (u) => cy + 6.2 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2)) - s * u * 1.6, IR = ['#2a0a5e', '#4310a0', '#6a24dc', '#a03cff', '#e050ff', '#ff70d0', '#ffb060', '#ffec90']
  a.fill(ellipse(cx + s, cy - 1, W + 2.6, 9), ['#8c2c5e', '#b8485a'], { grain: 1, only: F })
  a.layer((l) => { for (let y = cy - 10; y <= cy + 9; y++) for (let x = Math.round(cx - W); x <= cx + W; x++) { const u = (x - cx) / W; if (Math.abs(u) > 1 || y < up(u) || y > dn(u)) continue
    const dx = x - cx + s * 0.8, dy = (y - cy + 0.3) * 0.92, d = Math.hypot(dx, dy); let c = y < up(u) + 2.5 ? '#a58fdc' : y < up(u) + 4 ? '#dccdf6' : '#fff6fb'
    if (d < 6.6) c = '#1a0838'; if (d < 5.7) { const k = 0.4 + dy / 10.5 + ((x + y) & 1 ? 0.05 : -0.05); c = IR[Math.max(0, Math.min(7, Math.floor(k * 8)))] } if (Math.hypot(dx, dy + 0.3) < 2.5) c = '#150428'
    l.px(x, y, c) } }, INK)
  const o = -s; for (const [i, j] of [[-3, -4], [-2, -4], [-1, -4], [-3, -3], [-2, -3], [-1, -3], [-3, -2], [-2, -2]]) a.px(cx + i + o, cy + j, '#ffffff')
  for (const [i, j] of [[3, 2], [2, 3], [3, 3]]) a.px(cx + i + o, cy + j, '#ffffff')
  const Y = (u, d) => cy + d - s * u * 1.6
  a.fill(stroke([[cx - W - 0.5, Y(-1, 0)], [cx - 6, Y(-0.7, -5)], [cx, cy - 7], [cx + 6, Y(0.7, -5)], [cx + W + 0.5, Y(1, 0)]], 2.6), INK)
  for (const [p, q, r, t] of [[8, -4, 12, -7], [6, -6, 8.5, -9], [9, -1.5, 12.5, -3.5]]) a.fill(stroke([[cx + s * p, cy + q], [cx + s * (p + r) / 2, cy + (q + t) / 2 + 0.4], [cx + s * r, cy + t]], 1.8, 1), INK)
  a.fill(stroke([[cx - s * 6, 59.5], [cx + s, 56.6], [cx + s * 8, 58.6]], 2.2, 1), '#5c1a70') }
eye(51.5, -1); eye(75.5, 1)
// nose, and a small mouth just parted, about to sing
a.row(61, 80, 'aa.a', { a: '#8c2856' }).row(62, 77, 'hh', { h: '#ffeed8' }).row(62, 78, 'h', { h: '#ffe2bc' })
;['.....u...u.....', 'd..uUUUuUUUu..d', '.dddDDDDDDDddd.', '...dtWWWWWtd...', '....lltttll....', '.....lhhll.....'].forEach((r, i) => a.row(56, 83 + i, r, { u: '#b83a60', U: '#d2506c', d: '#5a1a3c', D: '#4a1034', W: '#ffe6e0', t: '#a82e58', l: '#e8687c', h: '#ffd0d0' }))
// freckles of gold in the stone
for (const [x, y] of [[43, 79], [46, 78], [45, 81], [49, 80], [79, 79], [82, 80], [77, 81]]) a.px(x, y, '#ffc98a')

// ---- hair before: fine tresses from the parting, and curls falling past the face
for (const s of [-1, 1]) { const m = (p) => p.map(([x, y]) => [64 + s * x, y]), K = s < 0 ? ['violet', 'amethyst', 'indigo', 'rose', 'teal'] : ['amethyst', 'violet', 'rose', 'indigo', 'gold']
  for (const [p, w0, w1, c, d] of [
    [[[8, 30], [24, 38], [28, 52], [25, 66], [29, 80], [24, 95]], 7, 2.2, 2, 1], [[[8, 30], [26, 36], [32, 52], [29, 68], [34, 82], [31, 96]], 7, 2.2, 0, 3],
    [[[6, 28], [22, 36], [25, 50], [23, 62], [26, 72]], 7, 2, 1, 0], [[[4, 27], [20, 34], [24, 46], [22, 60]], 7, 2, 0, 2], [[[4, 27], [18, 35], [22, 46], [21, 55]], 6.5, 1.8, 3, 1],
    [[[3, 27], [15, 35], [20, 44], [21, 51]], 6.5, 1.8, 1, 0], [[[2, 27], [12, 35], [17, 43], [20, 48]], 6.5, 1.8, 0, 4]]) tress(m(p), w0, w1, K[c], K[d]) }
for (const [p, w, c, d] of [[[[66, 27], [62, 36], [55, 43], [45, 47]], 5.5, 'indigo', 'violet'], [[[67, 27], [65, 37], [59, 45], [50, 49]], 5.5, 'violet', 'rose'], [[[68, 27], [72, 36], [78, 43], [84, 46]], 5.5, 'violet', 'indigo'], [[[69, 27], [69, 37], [66, 45], [58, 51]], 5, 'amethyst', 'teal'], [[[70, 28], [73, 38], [77, 45], [83, 49]], 5, 'rose', 'gold']]) tress(p, w, 1, c, d)
for (const s of [-1, 1]) for (const [p, w, c, d, r, k] of [
  [[[27, 66], [31, 74], [27, 83], [31, 91]], 7.5, 'indigo', 'teal', 4, 1], [[[25, 58], [23, 66], [27, 75], [24, 84]], 7, 'violet', 'rose', 3.6, 1],
  [[[28, 38], [33, 45], [29, 53], [31, 60]], 8, 'amethyst', 'teal', 4, 1], [[[24, 38], [27, 46], [24, 54], [26, 62]], 7, 'indigo', 'violet', 3, -1], [[[24, 80], [28, 87], [25, 95]], 7, 'amethyst', 'rose', 3.6, 1]])
  for (const o of [2.4, -1.6]) tress(p.map(([x, y], i) => [64 + s * (x + o * (1 - i * 0.12)), y + (s > 0 ? 2 : 0) + (o > 0 ? -2 : 1)]), w * 0.66, 0.9, o > 0 ? d : s < 0 ? c : { indigo: 'violet', violet: 'indigo', amethyst: 'rose' }[c], o > 0 ? c : s < 0 ? d : { teal: 'amethyst', rose: 'gold', violet: 'teal' }[d], r * (o > 0 ? 0.6 : 0.85), k * -s)
// ---- the crown: a cane of bramble in leaf and in flower, with a berry or two
for (let i = 0; i < 13; i++) { const t = i / 12, g = Math.PI * (1.04 + 0.92 * t), x = 64 + 31 * Math.cos(g), y = 40 + 17 * Math.sin(g); leaf(x, y, 8 + (i * 5) % 3, g + (i & 1 ? 0.75 : -0.6), i % 3 === 1 ? 1 : 0) }
berry(55, 23.5, 0.8, 0); berry(94, 36, 0.75, 1); bloom(33.5, 37, 4.6, ['#a86ad0', '#d9a8ff', '#efd8ff', '#ffffff']); bloom(43, 27.5, 7); bloom(67.5, 21.5, 5.6, ['#a86ad0', '#d9a8ff', '#efd8ff', '#ffffff']); bloom(83, 27, 6.4)
// ---- the mantle's leaves
for (const [x, y, n, g, c] of [[36, 108, 17, 2.9, 1], [92, 108, 17, 0.24, 0], [38, 110, 17, 2.4, 0], [90, 110, 17, 0.74, 1], [44, 106, 17, 2.1, 1], [84, 106, 17, 1.04, 0], [49, 104, 17, 1.95, 0], [79, 104, 17, 1.19, 1], [53, 105, 16, 1.8, 0], [75, 105, 16, 1.34, 1], [59, 106, 15, 1.65, 1], [69, 106, 15, 1.49, 0], [64, 106, 14, 1.57, 2]]) leaf(x, y, n, g, c)
berry(64, 107, 0.8, 0)
for (const [x, y, c, d] of [[17, 72, '#fff3b8', '#ffb04a'], [111, 72, '#fff3b8', '#ffb04a'], [32, 19, '#fff', '#8ff5e0'], [98, 20, '#fff', '#ffa0cc'], [27, 88, '#fff', '#c9a6ff'], [101, 58, '#fff', '#c9a6ff']]) spark(x, y, c, d, 1)
a.save(process.argv[2] || new URL('./ether.png', import.meta.url))
